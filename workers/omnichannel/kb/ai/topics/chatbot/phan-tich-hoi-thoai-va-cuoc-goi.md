---
title: Phân tích hội thoại và cuộc gọi bằng AI (tracking vấn đề khách quan tâm)
domain: ai
site_pillar: ai
aliases: [tracking vấn đề khách hàng, phân tích tin nhắn bằng AI, insight từ hội thoại, speech to text cuộc gọi, call center AI, Deepgram, Smax n8n webhook]
applies_as_of: 2025-02
reviewed:
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-38-chuan-bi-he-thong-cho-luong-tin-nhan-mess.md: 5d96e4149cb6
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-39-doc-ket-qua-cua-luong-tin-nhan-mess.md: 4cac844d45b0
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-40-setup-he-thong-cho-luong-cuoc-goi-call-center.md: 476dcc1d9e9f
  marketing/sources/stttv4-automation-va-ai/notes/bai-09-tracking-van-de-trong-du-lieu-hoi-thoai.md: 829b6e45a436
---

# Phân tích hội thoại và cuộc gọi bằng AI

> Biến tin nhắn chat và file ghi âm cuộc gọi thành dữ liệu có cấu trúc: mỗi hội thoại thuộc chủ đề gì, khách quan tâm vấn đề nào, thái độ ra sao. Kết quả làm đầu vào cho content, kịch bản bán hàng và insight. Cần khi bạn đã có lượng chat/cuộc gọi đủ lớn mà không ai đọc hết bằng mắt.

## Cốt lõi

### 1. Hai cách dựng, cùng một ý

| | Cách A: bot chat tự gọi API AI dựng sẵn | Cách B: bot chat bắn dữ liệu sang n8n, n8n gọi model |
|---|---|---|
| Luồng | Trigger "tin nhắn mặc định" → block có thẻ JsonAPI → API phân loại vấn đề → lưu vào thuộc tính khách | Bot chat → webhook n8n → Basic LLM Chain (+ parser) → Google Sheets |
| Ưu | Ít bước, chạy ngay trong bot | Tự chủ prompt/model, ghi được vào Sheet/DB, mở rộng sang cuộc gọi |
| Nhược | Phụ thuộc API riêng của một bên, phải gửi khoá Gemini cho bên đó | Phải biết n8n |
| Nguồn | [STTTv4 bài 9](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-09-tracking-van-de-trong-du-lieu-hoi-thoai.md) | [DMT bài 38](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-38-chuan-bi-he-thong-cho-luong-tin-nhan-mess.md), [bài 39](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-39-doc-ket-qua-cua-luong-tin-nhan-mess.md) |

Cách A (khoá cũ hơn, 2024): block trong nhóm riêng, trigger mặc định gắn vào page, thẻ JsonAPI gửi nội dung tin nhắn cuối của khách (`last_content_by_user`) cùng danh sách vấn đề cần nhận diện, rồi ánh xạ kết quả vào một thuộc tính để dùng cho bước tạo nội dung. Giảng viên nhấn mạnh phải chọn đúng biến "tin nhắn cuối từ khách" chứ không phải comment hay biến user input ([STTTv4 bài 9](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-09-tracking-van-de-trong-du-lieu-hoi-thoai.md)).

Cách B (khoá mới, 2025) là hướng được dựng đầy đủ hơn nên các mục sau theo cách B.

### 2. Chuẩn bị luồng tin nhắn (bot chat là "hub", n8n là bộ xử lý)

- Ý tưởng: dùng **một hub** kết nối mọi kênh chat (page Facebook, Zalo OA, Zalo cá nhân), rồi từ hub chuyển dữ liệu sang n8n; đây là cách giảng viên cho là nhanh, gọn, dễ bảo trì nhất ([DMT bài 38](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-38-chuan-bi-he-thong-cho-luong-tin-nhan-mess.md)).
- Mỗi kênh một trigger mặc định (Default Reply / Group Default Reply cho Zalo cá nhân) gắn vào block có thẻ JsonAPI, **POST** tới Webhook n8n với hai tham số: `text` (tin nhắn cuối của khách) và `source` (định danh kênh/người gửi, để biết dữ liệu đến từ đâu).
- Phía n8n: node Webhook (POST, trả lời ngay), workflow đặt trạng thái Active thì dùng URL production và xem từng lần chạy ở tab Executions. Test bằng URL test trước; bài không quay lúc đổi sang URL thật.
- Luồng chỉ **một chiều**: không trả lời lại khách, chỉ ghi nhận.
- Với Zalo cá nhân, nên cài cả trigger tin nhắn cá nhân và tin trong nhóm nếu cần cả hai. Tài liệu bot chat cảnh báo Zalo cá nhân đăng nhập bằng QR sẽ bị đăng xuất ở Zalo Web (điện thoại và PC không ảnh hưởng); chính sách Zalo về tài khoản cá nhân xem [Zalo OA/ZNS](../../../marketing/topics/zalo/zalo-oa-zns.md).
- Webhook mà bài để ở chế độ không xác thực chỉ ổn khi thử. Chạy thật nên bật xác thực (header auth), đặt path khó đoán, vì ai biết URL cũng POST được (khuyến nghị của note, đánh dấu suy luận).

### 3. Đọc kết quả: phân loại vấn đề rồi ghi Sheet

1. Lấy một tin mẫu đủ dữ liệu từ lần chạy webhook (tin chào chung chung không có vấn đề để phân tích), sửa/pin để dựng bước tiếp theo.
2. **Basic LLM Chain** với model Gemini, temperature 0. Prompt gồm: câu cần phân tích (biểu thức lấy `body.text`) + danh sách vấn đề muốn theo dõi (tồn kho, màu sắc, giá, bảo hành, đổi trả, phí ship, kích cỡ…) + chỉ dẫn "có vấn đề thì xuất". Danh sách vấn đề do bạn tự định nghĩa; nhãn trùng nghĩa (kích cỡ và size) làm kết quả lẫn.
3. Bật *Require Specific Output Format* + **Structured Output Parser** (mẫu JSON một khoá `vande`). Ban đầu là mảng; để ghi gọn vào Sheet, đổi khoá thành chuỗi các vấn đề cách nhau dấu phẩy. Cách khác là thêm node Edit Fields nối mảng thành chuỗi (giảng viên thử cả hai, giữ cách đổi schema).
4. **Google Sheets → Append Row** (chỉ thêm dòng, không cập nhật) vào bảng ba cột: nguồn, nội dung tin, vấn đề. Biểu thức lấy nguồn và text từ node Webhook, vấn đề từ output của chain.
5. Lợi ích: mỗi tin thành một dòng có nhãn; bảng này làm nguyên liệu để viết nội dung theo vấn đề khách hay hỏi ([Content và insight](../../../marketing/topics/content/content-va-insight.md)).

Giới hạn đã lộ ra trong bài:

- Mỗi tin là **một item riêng**, chưa gom theo cuộc hội thoại của cùng khách.
- Chưa có node lọc tin không có vấn đề. Hơn nữa, với schema mà mọi trường bắt buộc (xem [AI trong workflow](../ai-api/ai-trong-workflow.md)), model luôn phải điền `vande`, nên câu "không có vấn đề thì thôi" không dừng được luồng; muốn bỏ tin trống cần node IF.
- Mẫu test làm cho cột `text` và `vấn đề` ở dòng minh hoạ đến từ hai tin khác nhau (dữ liệu pin/sửa tay); cần chạy end-to-end bằng tin thật từ bot chat để kiểm.
- Chỉ test một vài câu, không đo độ chính xác.

### 4. Luồng cuộc gọi: ghi âm → chữ → AI đọc

Giảng viên coi tin nhắn là phần dễ, **cuộc gọi khó hơn**; điều kiện đầu tiên là phải có **file ghi âm** ([DMT bài 40](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-40-setup-he-thong-cho-luong-cuoc-goi-call-center.md)).

- **Kho file**: bài dùng thư mục trên hosting qua FTP (hệ thống ghi âm của giảng viên tự đẩy file lên). Có thể thay bằng Google Drive, hoặc lấy file trực tiếp từ tổng đài nếu tổng đài lưu ghi âm. Cách lấy từ API/webhook của tổng đài không được trình bày.
- **n8n**: FTP (List) → Filter theo đuôi file (mp3/m4a) → Loop Over Items → HTTP Request tới dịch vụ speech-to-text → Basic LLM Chain + Structured Output Parser → (dự kiến) ghi Sheet và FTP Delete để xoá file sau xử lý.
- **Speech-to-text (Deepgram)**: POST tới endpoint `/v1/listen` với header `Authorization: Token …`, body JSON chứa URL công khai của file, query gồm `language`, `model`, `smart_format`, `punctuate`, `paragraphs`. Phải đặt `language=vi` vì mặc định là tiếng Anh; transcript nằm ở `results.channels[0].alternatives[0].transcript` ([Deepgram — Pre-Recorded Audio](https://developers.deepgram.com/docs/pre-recorded-audio), [Models & Languages](https://developers.deepgram.com/docs/models-languages-overview)). Gói trả theo mức dùng, có tín dụng miễn phí ban đầu (giảng viên nói khoảng 200 USD, đúng với trang giá lúc ghi chú).
- **Prompt phân tích**: đưa transcript vào, yêu cầu trả lời tiếng Việt theo bốn mục: chủ đề, tóm tắt, vấn đề chính, thái độ khách. Parser trả bốn trường tương ứng; demo cho ra một cuộc gọi khiếu nại về nhận hàng, khách không hài lòng.
- File `.m4a` nặng (~29 MB, ~31 phút) làm test lâu, giảng viên đổi sang file mp3 nhỏ để chạy thử.

### 5. Điều kiện vận hành nên có

- Ghi âm và gửi nội dung cuộc gọi tới Deepgram, Google Gemini là xử lý dữ liệu cá nhân qua bên thứ ba: cần thông báo/đồng ý theo quy định bảo vệ dữ liệu cá nhân (xem [AI trong workflow](../ai-api/ai-trong-workflow.md) về Luật 91/2025/QH15). Đây là nhận định của người ghi chú, bài không nêu.
- File ghi âm đặt ở URL công khai thì ai biết link đều nghe được; tên file lại có thể chứa số điện thoại khách. Nên dùng SFTP và đường dẫn không đoán được.
- Xoá file chỉ sau khi ghi kết quả thành công, nếu không lỗi API sẽ làm mất dữ liệu (suy luận của note).
- Kiểm thủ công vài mẫu trước khi tin kết quả: transcript tiếng Việt qua một model có nhiều chỗ lặp, lệch ngữ pháp, chất lượng chưa được kiểm chứng.

## Các nguồn nói khác nhau / đã lỗi thời

- **"Toàn bộ chat trên page sẽ được ghi vào Sheet"** (giảng viên, 2025): tài liệu bot chat ghi trigger mặc định chỉ chạy khi tin **không khớp trigger khác** (welcome, keyword, comment…). Khuyến nghị hiện tại: coi luồng này là ghi nhận phần tin còn lại; muốn log đủ phải tạo thêm đường khác ([Smax — Messenger Default](https://tailieu.smax.ai/bot-auto/trigger/facebook/messenger-default.md), [Zalo Web Default](https://tailieu.smax.ai/bot-auto/trigger/zalo-ca-nhan/zalo-web-default.md)). Docs cũng cảnh báo trigger này có thể kích hoạt liên tục; ở đây block chỉ gọi API, không nhắn lại khách nên rủi ro spam thấp.
- **"Chính xác ~99% bằng AI, keyword chỉ 70–80%"** (STTTv4 bài 9): số của giảng viên, video không có phép đo. Đừng trích như thống kê.
- **Tên model**: bài 39 dùng `gemini-1.5-flash-latest` rồi `gemini-2.0-flash-exp`; theo note, trang deprecations của Google không liệt kê hai tên này và ghi `gemini-2.0-flash` có ngày ngừng hỗ trợ 01/06/2026. Chọn model hiện còn trong danh sách của node.
- **Tham số Deepgram**: `smart_format=true` đã bao gồm dấu câu/đoạn văn nên `punctuate` và `paragraphs` thừa; `nova-2` có `vi`, và docs hiện ví dụ dùng `nova-3` (nên thử so chất lượng, đánh dấu suy luận). File xử lý quá 10 phút có thể trả 504; docs có tham số `callback` cho file dài.
- **Webhook**: header thực tế n8n nhận là `application/x-www-form-urlencoded` dù tài liệu bot chat ghi multipart/form-data; không ảnh hưởng việc đọc `body.text`.
- **Tên "Messenger Default"** theo docs, trên màn hình đặt tên "Default Reply": chỉ là tên người dùng đặt.
- Workflow luồng cuộc gọi chưa hoàn chỉnh khi nộp: node ghi Sheet chưa nối, FTP Delete chưa có đường dẫn.

## Gợi ý góc viết blog

- "Khách hàng hay hỏi gì nhất? Cách để AI đọc tin nhắn page và đếm giúp bạn" → luồng chat → webhook → LLM → bảng vấn đề. MOFU.
- "Phân tích cuộc gọi bán hàng bằng AI: cần gì ngoài file ghi âm?" → speech-to-text, tóm tắt, thái độ khách; điều kiện ghi âm và đồng ý. MOFU/BOFU.
- "Gán nhãn hội thoại bằng AI: danh sách nhãn nên viết thế nào cho ra kết quả ổn định?" → nhãn không trùng nghĩa, ép định dạng, kiểm mẫu. MOFU.
- "Dữ liệu chat của bạn đi đâu khi đưa qua AI? Checklist quyền riêng tư" → thông báo, đồng ý, link công khai, xoá file. TOFU.
- Không giới thiệu template, API hay bảng của khoá; không nêu tên khoá/giảng viên trong bài public.

## Liên quan

- [AI trong workflow](../ai-api/ai-trong-workflow.md) (node AI, Structured Output Parser, nguyên tắc người duyệt và data)
- [Chatbot Messenger](chatbot-messenger.md) (JsonAPI, Bot API, trigger)
- [n8n cơ bản](../n8n/n8n-co-ban.md) (Webhook, Loop Over Items, Filter)
- [Đồng bộ đơn hàng và webhook](../data-pipeline/dong-bo-don-hang-va-webhook.md)
- [Content và insight](../../../marketing/topics/content/content-va-insight.md)

## Nguồn

| Note | Vai trò |
|---|---|
| [DMT — Bài 38: Chuẩn bị hệ thống cho luồng tin nhắn](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-38-chuan-bi-he-thong-cho-luong-tin-nhan-mess.md) | gốc |
| [DMT — Bài 39: Đọc kết quả luồng tin nhắn](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-39-doc-ket-qua-cua-luong-tin-nhan-mess.md) | gốc |
| [DMT — Bài 40: Setup luồng cuộc gọi](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-40-setup-he-thong-cho-luong-cuoc-goi-call-center.md) | gốc |
| [STTTv4 — Bài 9: Tracking vấn đề trong dữ liệu hội thoại](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-09-tracking-van-de-trong-du-lieu-hoi-thoai.md) | bổ sung (cách làm bằng API dựng sẵn, khoá trước) |
