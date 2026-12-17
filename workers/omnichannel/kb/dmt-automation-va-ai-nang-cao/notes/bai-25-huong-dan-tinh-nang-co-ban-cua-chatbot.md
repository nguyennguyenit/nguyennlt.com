# Bài 25 — DMT: Hướng dẫn tính năng cơ bản của Chatbot

> Nguồn: `videos/Bài 25 DMT – Hướng dẫn tính năng cơ bản của Chatbot.mp4` (02:40). Transcript: `transcripts/bai-25.md`. Ảnh màn hình: `frames/bai-25/` (10 khung hình: mindmap, dashboard Smax.AI, playlist YouTube "Đào tạo SmaxAi").
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức (**Smax.AI**, **n8n**), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 23](bai-23-gioi-thieu-ve-chatbot-chatbot-dung-de-lam-gi-hieu-dung-ve-chatbot.md) (chatbot dùng để làm gì), [Bài 24](bai-24-lua-chon-nen-tang-va-tieu-chi-lua-chon-chatbot-phu-hop-va-toi-uu-nhat.md) (tiêu chí chọn nền tảng — chọn smax.ai).

## 1. Tóm tắt

- Chatbot dùng trong khoá là **Smax.AI**. Vì Smax đã làm **hướng dẫn đầy đủ bằng tiếng Việt**, giảng viên **không làm lại phần cơ bản** [00:02–00:58].
- Cách xem: đăng nhập Smax → tạo business/bot → menu **Tài liệu → Video hướng dẫn** → playlist YouTube **"Đào tạo SmaxAi"**; học viên **phải xem hết** phần cơ bản mới làm được bài sau [00:58–01:31].
- Sau đó giảng viên sẽ hướng dẫn làm bot gửi tin nhắn tự động và giao **bài tập** để nắm tính năng cơ bản [01:31–01:47].
- Khoá chỉ dạy **phần nâng cao** của chatbot; khác với n8n — vì n8n ở Việt Nam chưa có hướng dẫn tiếng Việt nên giảng viên phải tự làm phần cơ bản [01:47–02:29].

```mermaid
flowchart LR
  L["Đăng nhập smax.ai"] --> B["Tạo business / bot"]
  B --> T["Menu Tài liệu → Video hướng dẫn"]
  T --> P["Playlist YouTube 'Đào tạo SmaxAi'"]
  P --> X["Xem hết phần cơ bản"]
  X --> N["Bài sau: bot gửi tin tự động + bài tập (nâng cao)"]
```

## 2. Mindmap nhánh "Chatbot cơ bản" (frame 001, 007, 010 — nguyên văn)

- **Tiêu chí lựa chọn nền tảng phù hợp và tối ưu nhất** → tính năng; chi phí; **Với mình** → Kết nối mở (API (bot gửi và nhận dữ liệu); Bắn được dữ liệu vào bot); Giá phải tốt; Tính năng cơ bản phải có; Tính năng mở rộng của bot (Mỗi 1 con bot sẽ có các tính năng mở rộng khác nhau); Đánh giá: nhu cầu của mình khá cao và khó trong việc lựa chọn nền tảng chatbot.
- **chatbot sẽ hướng dẫn trong khoá học** → **smax.ai** (tiền thân: smaxbot; phát triển khá nhanh); Chatbot thuần.
- **Các nội dung sẽ hướng dẫn về chatbot trong khoá học này (chỉ bản về chatbot không bàn về chatpage)** → Giới thiệu về tính năng có trong chatbot; **Cách thao tác với chatbot → hoạt động theo dạng block và thẻ**.

## 3. Tài liệu và video của Smax [00:02–01:31] (frame 002–008)

- Dashboard Smax (frame 002/005): menu **Trang chủ / Hỗ trợ / Tin tức / Tài liệu / Mẫu / Ứng dụng**; menu **Tài liệu** có **Tài liệu kỹ thuật** và **Video hướng dẫn**; màn **Danh sách Business** (số Channels, chủ sở hữu) và cột tin tức bên phải [00:20–00:30].
- Cột tin tức (frame 002, nguyên văn các tiêu đề): "OFFLINE CATALOG & DATASET: TỐI ƯU QUẢNG CÁO MESSENGER"; "Ra mắt nền tảng quản lý bán hàng của Smax."; "Phần 1: Hướng dẫn sử dụng nhanh Smax.Ai"; "Phần 2: Hướng dẫn xây dựng kịch bản Chatbot cơ bản trên SmaxAi"; "Phần 3: Giới thiệu và hướng dẫn sử dụng tính năng Marketing Message trên SmaxAi"; "Phần 5: Hướng dẫn tạo Dataset và gửi sự kiện mua hàng qua Meta Conversion API"; "Phần 6: Hướng dẫn sử dụng module Follow Up bám đuổi thông minh"; "Tài liệu hướng dẫn sử dụng Smax.Ai"; "Cài ứng dụng chat Smax.AI trên Mobile".
- **Video hướng dẫn** mở playlist YouTube kênh **Smax Video** — **"Đào tạo SmaxAi"** (frame 004/008): Phần 1: Giới thiệu các tính năng của SmaxAi và Hướng dẫn sử dụng module Nhắn tin; Phần 2: Hướng dẫn xây dựng kịch bản Chatbot cơ bản…; Phần 3: Giới thiệu và Hướng dẫn sử dụng tính năng…; Phần 4: Hướng dẫn tạo kịch bản báo giá, xin thông tin…; Phần 5: Hướng dẫn tạo Dataset và gửi sự kiện mua…; Phần 6: Hướng dẫn sử dụng module Follow Up bám đuổi…; Phần 9: Hướng dẫn tạo minigame bằng module Luck…; Phần 10: Hướng dẫn xây dựng kịch bản Chatbot bám đuổi 7…; Phần 11… [00:26–00:47].
- Theo giảng viên: hướng dẫn là của **chính nền tảng**, bằng **tiếng Việt** — "nền tảng thì người ta biết cần làm gì"; link playlist để ở phần trên video [00:40–01:22].
- **Phải xem hết** phần cơ bản thì mới làm được [01:04–01:28].

## 4. Định hướng phần chatbot [01:29–02:29]

- Sau phần cơ bản: giảng viên hướng dẫn làm **bot gửi tin nhắn tự động** và có **bài tập** để nắm tính năng cơ bản [01:29–01:47].
- Khoá này về **technical nâng cao** của digital marketing → chỉ dạy phần **nâng cao** của chatbot [01:58–02:11].
- Khác với n8n: theo giảng viên, n8n ở Việt Nam **chưa có hướng dẫn tiếng Việt**, nên phải tự làm phần cơ bản (Bài 02–21); chatbot đã có nên học viên tự xem [02:12–02:29].

## 5. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Smax có tài liệu và video hướng dẫn tiếng Việt | Trang **docs.smax.ai** ("Tìm kiếm tài liệu…", mục Trang chủ, Khóa…) và kênh YouTube **Smax Video** | **Khớp** (tài liệu chính thức của nền tảng) |
| Smax gửi sự kiện mua hàng qua Meta Conversion API (tiêu đề video Phần 5) | Meta CAPI for Business Messaging (xem các bài Dataset/STTTv4.5) | Chỉ là tiêu đề trên màn hình; không giảng trong bài này |
| "Marketing Message" trên Smax (tiêu đề Phần 3) | Meta **Marketing Messages** — chỉ gửi cho người đã đồng ý nhận (xem [Bài 23](bai-23-gioi-thieu-ve-chatbot-chatbot-dung-de-lam-gi-hieu-dung-ve-chatbot.md)) | **Khớp** tên tính năng Meta |
| "n8n ở Việt Nam chưa có hướng dẫn tiếng Việt" | — | Nhận định của giảng viên, không có tài liệu để đối chiếu |

Nguồn: [Smax.AI](https://smax.ai/); [Smax — Tài liệu](https://docs.smax.ai/); [YouTube — Smax Video](https://www.youtube.com/@SmaxVideo).

## 6. Nội dung xác nhận hoặc bổ sung từ màn hình

- Menu Smax, tiêu đề tin tức và danh sách video playlist chỉ có trên màn hình.
- **Không chép:** tên các business khác trong danh sách Business (trừ tên giảng viên), chủ sở hữu, số channel, avatar, tài khoản YouTube/Gmail.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 7. Điểm đã xác minh / cần xem lại

- ASR: "em mắc/S-MAC/AdMob" = Smax; "bit" = bot (business); "đi tổng marketing" = digital marketing; "N8N" = n8n.
- ⚠ Link playlist giảng viên nói "để ở phần trên video" — không có trong file video.
- ⚠ Bài này không demo thao tác chatbot nào; nội dung cơ bản nằm trong playlist của Smax.
