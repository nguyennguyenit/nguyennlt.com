---
title: Chatbot Messenger — chọn nền tảng, kết nối API hai chiều và tự động trả lời comment
domain: ai
site_pillar: ai
aliases: [chatbot, chatbot Messenger, Smax, Smax.ai, JsonAPI, Bot API, trả lời comment tự động, chatbot thuần, chatbot AI]
applies_as_of: 2026-04
reviewed:
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-23-gioi-thieu-ve-chatbot-chatbot-dung-de-lam-gi-hieu-dung-ve-chatbot.md: 682eb5425fbb
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-24-lua-chon-nen-tang-va-tieu-chi-lua-chon-chatbot-phu-hop-va-toi-uu-nhat.md: 9c7e853cbcb3
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-25-huong-dan-tinh-nang-co-ban-cua-chatbot.md: 0f2625f14af2
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-26-huong-dan-tinh-nang-json-api-tinh-nang-nang-cao-ket-noi-cac-nen-tang-voi-chatbot-rat-quan-trong.md: 47072bc002ed
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-27-huong-dan-tinh-nang-bot-api-tinh-nang-nang-cao-ket-noi-cac-nen-tang-voi-chatbot-rat-quan-trong.md: 0cb16488ab2e
  marketing/sources/stttv4-automation-va-ai/notes/bai-06-gioi-thieu-ve-chatbot-automation-trong-stttv4.md: 3eff2547f927
  marketing/sources/stttv4-automation-va-ai/notes/bai-07-huong-dan-setup-workflow-tu-dong-tra-loi-tin-nhan-hoac-cmt-bang-ai.md: f787e51a686f
  marketing/sources/stttv4-automation-va-ai/notes/bai-08-test-workflow-da-setup-va-mot-so-chu-y.md: c244a47f39e2
  marketing/sources/stttv4-automation-va-ai/notes/bai-37-huong-dan-tu-a-z-lay-case-thu-thong-tin-khach-hang-tren-san-tmdt.md: 4bb249cfb1ff
---

# Chatbot Messenger — chọn nền tảng, kết nối API hai chiều và tự động trả lời comment

> Chatbot (ở đây là bot kịch bản dạng block/thẻ gắn vào Fanpage) là lớp trả lời và dẫn dắt khách tự động trên Messenger. Giá trị thật của nó nằm ở việc nối với hệ thống ngoài (n8n, Google Sheet, CRM, database) qua API hai chiều, chứ không phải ở chuyện "nhắn tin cho khách cũ". Topic này gom: chatbot làm được và không làm được gì, tiêu chí chọn nền tảng, hai cổng API, và công thức tự động trả lời comment bằng tin nhắn.

## Cốt lõi

### 1. Chatbot dùng để làm gì và hiểu sai ở đâu

- Năm nhóm việc chatbot làm tốt: hỗ trợ khách 24/24 (trả lời câu hỏi sản phẩm đã soạn sẵn, thu thập khiếu nại/thông tin); tự động hoá marketing–bán hàng (khuyến mãi, thu thông tin khách cần chăm sóc, dẫn funnel tới mua); chăm sóc sau bán (hướng dẫn sử dụng, nhắc bảo trì, upsell/cross-sell); giữ chân (minigame, đăng ký nhận thông tin); kết nối hệ thống ngoài (CRM/phần mềm bán hàng tra đơn, thanh toán QR, API mở rộng). Giảng viên nhận xét phần lớn nhu cầu thực tế chỉ dừng ở nhóm đầu — trả lời và cung cấp thông tin ([DMT bài 23](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-23-gioi-thieu-ve-chatbot-chatbot-dung-de-lam-gi-hieu-dung-ve-chatbot.md)).
- Chatbot không chỉ ở Facebook: cùng một tư duy chạy được trên Zalo OA, Zalo cá nhân, Instagram; Smax liệt kê thêm Telegram, Website, Shopee, TikTok Shop, WhatsApp khi thêm kênh ([STTTv4 bài 6](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-06-gioi-thieu-ve-chatbot-automation-trong-stttv4.md)). Phần Zalo xem [Zalo OA và ZNS](../../../marketing/topics/zalo/zalo-oa-zns.md).
- Hiểu sai phổ biến nhất (theo giảng viên): "chatbot gửi được tin cho mọi khách cũ". Thực tế bot chỉ gửi trong các điều kiện Meta cho phép; muốn nhắn khách đã lâu không tương tác phải dùng công cụ không đi qua API chính thức, và đánh đổi bằng rủi ro bị hạn chế/khoá page. Lời khuyên quản lý: gọi đúng tên ("tool", không phải "bot") khi giao việc để người nhận hiểu đúng mục đích ([DMT bài 23](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-23-gioi-thieu-ve-chatbot-chatbot-dung-de-lam-gi-hieu-dung-ve-chatbot.md)).
- Chatbot không thay được phần mềm chat page của sale/CS: bot chạy ngầm cho việc lặp lại theo quy trình, không tự chốt/lên đơn, không xử lý tiền. Cả hai khoá cùng nhận định tiếng Việt khó (sai chính tả, dữ liệu khách nhập không chuẩn) nên bot AI tự chốt đơn chưa đáng tin; giảng viên nêu đây là kinh nghiệm cá nhân, không có số liệu ([STTTv4 bài 6](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-06-gioi-thieu-ve-chatbot-automation-trong-stttv4.md), [DMT bài 24](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-24-lua-chon-nen-tang-va-tieu-chi-lua-chon-chatbot-phu-hop-va-toi-uu-nhat.md)).
- Phân biệt hai loại: **chatbot thuần** (kịch bản block/thẻ, điều kiện rõ ràng) và **chatbot AI** (khách nhắn gì bot tự hiểu và đáp). Hướng dẫn trong khoá là loại thuần, ghép AI ở những điểm cần hiểu ngôn ngữ (ví dụ phân loại ý định comment) qua n8n — xem [AI trong workflow](../ai-api/ai-trong-workflow.md).

### 2. Quy tắc gửi tin của Meta (chuẩn đối chiếu)

Các note khoá học đã đối chiếu với tài liệu Meta; điểm cần nhớ khi viết hay dựng bot:

| Tình huống | Quy tắc theo Meta | Ghi chú |
|---|---|---|
| Nhắn trong lúc khách vừa tương tác | Cuộc hội thoại phải do người dùng khởi tạo; cửa sổ chuẩn thường 24 giờ, có thể kéo dài tới 7 ngày sau khi khách nhắn từ quảng cáo Click-to-Messenger/Direct; trong cửa sổ được gửi cả nội dung quảng cáo | Giảng viên chỉ nói 24h, không nhắc 7 ngày |
| Nhắn sau khi hết cửa sổ | Marketing Messages (khách đã đồng ý nhận), One-Time Notification, Sponsored Messages, Utility Messages (mẫu duyệt trước cho đơn hàng/tài khoản/lịch hẹn), tag Human Agent (nhân viên trả lời thủ công, 7 ngày) | Danh sách "chỉ có 3 trường hợp" của giảng viên là thiếu |
| Trả lời comment bằng inbox | Private Replies: một tin duy nhất cho mỗi comment, trong 7 ngày; chỉ khi khách trả lời mới tiếp tục trong cửa sổ 24h | Xem mục 5 |
| Bot tự động | Phải đáp mọi input trong 30 giây; nên báo cho khách biết đang nói chuyện với dịch vụ tự động | Policy Messenger |

Nguồn chính thức: [Meta — Send Messages](https://developers.facebook.com/documentation/business-messaging/messenger-platform/send-messages), [Messenger Platform Policy](https://developers.facebook.com/documentation/business-messaging/messenger-platform/policy), [Private Replies](https://developers.facebook.com/documentation/business-messaging/messenger-platform/discovery/private-replies), [Conversation Routing](https://developers.facebook.com/documentation/business-messaging/messenger-platform/conversation-routing).

### 3. Tiêu chí chọn nền tảng chatbot

- Giảng viên nhấn đây là tiêu chí cá nhân của người làm thương mại và hay "vọc", không phải chuẩn chung ([DMT bài 24](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-24-lua-chon-nen-tang-va-tieu-chi-lua-chon-chatbot-phu-hop-va-toi-uu-nhat.md)). Thứ tự ưu tiên: (1) tính năng đủ dùng; (2) chi phí trên tính năng; (3) **kết nối mở** — API vừa để bot gửi dữ liệu ra, vừa để hệ thống ngoài bắn dữ liệu vào bot; (4) tính năng cơ bản bắt buộc (gửi ảnh, video, tạo luồng đơn giản); (5) tính năng mở rộng riêng của từng bot.
- Lập luận "nền tảng đáp ứng được nhu cầu khó nhất thì phủ được phần lớn doanh nghiệp" (80–90% theo lời giảng) là nhận định chủ quan, chưa có số liệu.
- Cả hai khoá chọn **Smax.ai** (tiền thân Smaxbot) vì giá và tính năng; ưu điểm nêu ra: một kịch bản chạy cho nhiều page cùng lúc, có AI nhận diện nội dung quan tâm ([STTTv4 bài 6](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-06-gioi-thieu-ve-chatbot-automation-trong-stttv4.md)). Đánh đổi giảng viên thừa nhận: phát triển nhanh nên ổn định chưa bằng các nền tảng quốc tế như Chatfuel hay ManyChat. Khoá không so sánh với các bot nội địa khác; ai muốn chọn theo tiêu chí trên phải tự chấm.
- Cấu hình ban đầu trên Smax (STTTv4): đăng nhập bằng Facebook → tạo Business → vào Nhắn tin → thêm kênh (chọn Fanpage). Phần thao tác cơ bản (block, thẻ, trigger) đã có video hướng dẫn tiếng Việt của chính nền tảng, khoá chỉ dạy phần nâng cao ([DMT bài 25](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-25-huong-dan-tinh-nang-co-ban-cua-chatbot.md)).
- Về chi phí, gói cước Smax tính theo số kênh, thành viên, khách hàng và số "sendcard"; vượt hạn mức khách hoặc sendcard thì chatbot dừng (theo tài liệu Smax đọc trong note bài 24). Chính sách miễn phí và mã giảm giá giảng viên nhắc chưa xác minh được từ nguồn chính thức.

### 4. Hai cổng API: JsonAPI (bot gọi ra) và Bot API (hệ thống ngoài gọi vào)

Đây là phần giảng viên coi là quan trọng nhất của chatbot nâng cao, dùng lặp lại ở nhiều bài sau.

| | Thẻ JsonAPI | Trigger Bot API |
|---|---|---|
| Hướng | Bot gọi một URL ngoài rồi nhận lại response | Hệ thống ngoài gọi vào Smax để kích hoạt một block cho một khách |
| Cấu hình chính | Phương thức GET/POST/PUT/DELETE, URL, Headers, Body (PARAMS hoặc JSON, chỉ cho POST/PUT), ánh xạ đường dẫn JSON → thuộc tính | Tạo trigger (chọn kênh, loại token, block đích) → Smax cấp URL, header Authorization và body mẫu |
| Dữ liệu chủ chốt | Response JSON được lưu vào thuộc tính (ví dụ `ketqua`) | Body có `customer.pid`, `customer.page_pid` (xác định khách và page) và mảng `attrs` gồm cặp tên/giá trị thuộc tính |
| Dùng khi | Khách nhập thông tin → bot hỏi n8n/API → hiển thị kết quả | Khách mua trên web/landing → n8n bắn tin báo đơn, thông tin đăng ký về Messenger |

Kinh nghiệm thực hành từ các bài demo:

- **JsonAPI với n8n:** tạo node Webhook trong n8n (POST), dán URL production vào thẻ, thêm tham số ở Body, chạy thử bằng nút "Chạy thử API" (chọn page + nhập pid). Mặc định `Respond: Immediately` chỉ trả báo workflow đã chạy; muốn Smax nhận dữ liệu thật thì đặt Respond là "When Last Node Finishes" với Response Data "First Entry JSON", rồi map đường dẫn JSON sang thuộc tính ([DMT bài 26](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-26-huong-dan-tinh-nang-json-api-tinh-nang-nang-cao-ket-noi-cac-nen-tang-voi-chatbot-rat-quan-trong.md)). Bài đó thấy ở màn hình đúng cấu hình này nhưng lời giảng gọi nhầm là node Respond to Webhook.
- **Giới hạn độ dài:** giảng viên cắt kết quả còn khoảng 600 ký tự bằng hàm `LEFT` vì tin Messenger Text hiển thị khoảng 640 ký tự (số do giảng viên quan sát, chưa có tài liệu xác nhận). Với kết quả dài (ví dụ báo cáo thần số học), mô hình chuyển sang: Smax gửi dữ liệu kèm `id` khách → n8n gọi API → n8n bắn kết quả ngược về bằng Broadcast API của Smax vào một block hiển thị `{{ketqua}}` ([STTTv4 bài 37](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-37-huong-dan-tu-a-z-lay-case-thu-thong-tin-khach-hang-tren-san-tmdt.md)). Lý do "JsonAPI không nhận nổi kết quả dài" là nhận định của giảng viên; tài liệu Smax không nêu giới hạn.
- **Bot API với n8n:** node HTTP Request POST, dán URL, header `Authorization: Bearer …` và body JSON; `pid`/`page_pid` lấy từ thông tin khách trong khung chat. Tin nhắn trong block hiện ở live chat và Messenger ngay; thuộc tính chưa đăng ký vẫn được ghi và hiển thị, nhưng giảng viên khuyên đăng ký thuộc tính trước cho chắc ([DMT bài 27](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-27-huong-dan-tinh-nang-bot-api-tinh-nang-nang-cao-ket-noi-cac-nen-tang-voi-chatbot-rat-quan-trong.md)).
- **Quy ước phản hồi lỗi:** trong case kiểm tra mã đơn, n8n trả `error = 0` (hợp lệ) hoặc `error = -1` (không tồn tại); Smax dùng thẻ Go To Block để rẽ nhánh theo `error`. Node truy vấn database phải bật "Always Output Data" thì nhánh "không tìm thấy" mới chạy ([STTTv4 bài 37](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-37-huong-dan-tu-a-z-lay-case-thu-thong-tin-khach-hang-tren-san-tmdt.md)). Chi tiết case xem [đồng bộ đơn hàng và webhook](../data-pipeline/dong-bo-don-hang-va-webhook.md).
- **Thẻ User Input:** nên chọn kiểu kiểm tra phù hợp dữ liệu (mã đơn TikTok Shop có chữ nên dùng Text chứ không phải Number), đặt số lần lặp và thời gian chờ; các thẻ nằm dưới User Input không chạy cho đến khi khách trả lời xong. Đặt Go To Block ở đầu block để khách đã xác thực nhảy thẳng sang bước sau, và dùng thẻ Set Attributes để xoá kết quả cũ trước khi bắt đầu luồng mới.
- Phía n8n: [n8n cơ bản](../n8n/n8n-co-ban.md) (node Webhook, HTTP Request), [thiết kế và vận hành workflow](../n8n/thiet-ke-va-van-hanh-workflow.md).

### 5. Công thức tự động trả lời comment bằng tin nhắn

Case của STTTv4 (một luồng cho một hoặc mọi page trong business) — kết quả dựng theo [STTTv4 bài 7](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-07-huong-dan-setup-workflow-tu-dong-tra-loi-tin-nhan-hoac-cmt-bang-ai.md) và kiểm thử ở [bài 8](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-08-test-workflow-da-setup-va-mot-so-chu-y.md):

1. **Ba quy tắc nền:** mỗi bài đăng phải kèm hashtag là mã sản phẩm (cách rẻ nhất để bot biết khách đang hỏi sản phẩm nào); có bảng quản lý mã sản phẩm kèm thông tin trả lời sẵn (trạng thái ON/OFF, tồn kho, giá, phí ship, thời gian giao, chất liệu…); mọi bài đăng tuân thủ chuẩn đó.
2. **Trigger Posts Comment:** áp dụng cho một page hoặc toàn bộ kênh, mọi bài viết; lưu hashtag bài viết và nội dung comment vào thuộc tính; hành động gồm thích comment và trả lời trong tin nhắn (có thêm lựa chọn trả lời công khai).
3. **Block xử lý:** nếu hashtag rỗng → block "bot rỗng" (im lặng). Gọi API AI phân loại vấn đề quan tâm của comment (giá, tồn kho, chất liệu, ship…) — bản chất là webhook n8n gọi Gemini, xem [AI trong workflow](../ai-api/ai-trong-workflow.md). Vấn đề rỗng → bot rỗng; có vấn đề → Go To Block theo từng giá trị.
4. **Block từng vấn đề:** thẻ Google Sheet tìm dòng theo mã sản phẩm (cột tìm kiếm = hashtag), lấy trạng thái và cột câu trả lời; nếu trạng thái OFF → trả "tạm ngừng kinh doanh"; ngược lại gửi nội dung ô tương ứng. Có thể clone block để thêm vấn đề mới.
5. **Mẹo bài nhiều ảnh:** mỗi ảnh là một liên kết riêng nên gắn hashtag vào từng ảnh. Hashtag nên viết thường. Câu trả lời nên soạn tay trong Sheet; khi làm nhiều thì đồng bộ tồn kho từ phần mềm quản lý bán hàng về Sheet (hướng chỉ nêu ý tưởng, xem [đồng bộ đơn hàng](../data-pipeline/dong-bo-don-hang-va-webhook.md)).
6. Kiểm thử thực tế: bài chưa có hashtag chỉ bị "thích" comment; thêm hashtag thì hỏi giá/tồn kho đều nhận đúng ô từ Sheet; đổi trạng thái sang OFF thì bot trả lời ngừng kinh doanh.

Giới hạn Meta cần nhớ: Private Replies chỉ cho một tin cho mỗi comment, nên đừng thiết kế gửi nhiều tin liên tiếp (ví dụ vừa giá vừa tồn kho) mà chưa có phản hồi của khách; nên gộp thành một tin. Smax cũng cảnh báo trả lời lặp một mẫu câu dễ bị coi là spam: soạn ít nhất ba mẫu, chèn tên khách, dùng biến thể lời chào.

## Các nguồn nói khác nhau / đã lỗi thời

- **Gửi sau 24 giờ cho cập nhật đơn/thanh toán (DMT bài 23, giảng viên nói năm 2025):** theo tài liệu Meta hiện hành, các tag cũ `CONFIRMED_EVENT_UPDATE`, `ACCOUNT_UPDATE`, `POST_PURCHASE_UPDATE` bị trả lỗi từ 27/04/2026. Khuyến nghị hiện tại: dùng Utility Messages cho thông báo giao dịch, Marketing Messages khi khách đã đồng ý nhận quảng bá, tag Human Agent cho nhân viên trả lời thủ công. Các luồng "báo đơn/đăng ký" qua Bot API ngoài cửa sổ 24h trong video cần thiết kế lại ([DMT bài 27](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-27-huong-dan-tinh-nang-bot-api-tinh-nang-nang-cao-ket-noi-cac-nen-tang-voi-chatbot-rat-quan-trong.md)).
- **Danh sách "chỉ gửi được 3 trường hợp":** thiếu One-Time Notification, Sponsored Messages, Private Replies, Utility Messages; kết luận gốc (không có đường chính thống để nhắn hàng loạt khách đã nguội nếu chưa opt-in) vẫn đúng.
- **Bot API "chủ động nhắn không cần khách nhắn trước":** theo tài liệu Smax; Meta là chuẩn, nên dù có API vẫn phải nằm trong cửa sổ hoặc dùng loại tin hợp lệ. Demo gửi về chính nick giảng viên vì nick đó đã chat với page.
- **Lệch body mẫu Bot API:** trigger trong video sinh body phẳng `customer.pid/page_pid`, hình tài liệu Smax lại dùng `customer.system.*` — dùng đúng mẫu do trigger của bạn sinh ra và đối chiếu lại tài liệu hiện hành.
- **"Die page" khi dùng tool ngoài API chính thức:** là cảnh báo kinh nghiệm của giảng viên; tài liệu chỉ xác nhận ở mức nguyên tắc rằng vi phạm chính sách có thể bị hạn chế gửi tin.
- **Bảo mật:** các demo dán token và để Authentication None trong n8n, mà token có hiện trên màn hình quay; coi token đã lộ là phải tạo lại, lưu trong credential. Demo STTTv4 còn gửi khoá Gemini qua webhook bên thứ ba — tài liệu Google yêu cầu giữ khoá bí mật.
- Chưa xác minh: "Smax mạnh nhất Việt Nam", "ổn định kém Chatfuel/ManyChat", số 640 ký tự, mã giảm giá, việc thuộc tính chưa đăng ký vẫn ghi được là "cơ chế mới".

## Gợi ý góc viết blog

- "Chatbot gửi được tin cho khách cũ không?" — giải thích cửa sổ 24h/7 ngày, opt-in và các loại tin hợp lệ, phân biệt bot với tool (MOFU, giải ngộ).
- "Chọn nền tảng chatbot theo tiêu chí nào: tính năng, chi phí, API mở" — bảng tiêu chí cho chủ shop, không đưa mã giảm giá (TOFU/MOFU).
- "Tự động trả lời comment hỏi giá bằng inbox mà không bị coi là spam" — quy trình hashtag + bảng sản phẩm, giới hạn một tin Private Reply (MOFU/BOFU).
- "Nối chatbot với n8n: bot gọi ra và hệ thống gọi vào" — giải thích hai hướng API bằng ví dụ báo đơn, chú ý bảo mật token (BOFU, bài kỹ thuật).

## Liên quan

- [Phân tích hội thoại và cuộc gọi](phan-tich-hoi-thoai-va-cuoc-goi.md)
- [Đồng bộ đơn hàng và webhook](../data-pipeline/dong-bo-don-hang-va-webhook.md)
- [AI trong workflow](../ai-api/ai-trong-workflow.md)
- [n8n cơ bản](../n8n/n8n-co-ban.md)
- [Sự kiện Messenger gửi lên dataset](../../../marketing/topics/dataset-capi/su-kien-messenger.md)
- [Zalo OA và ZNS](../../../marketing/topics/zalo/zalo-oa-zns.md)

## Nguồn

| Note | Vai trò |
|---|---|
| [DMT — Bài 23: Giới thiệu chatbot, hiểu đúng](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-23-gioi-thieu-ve-chatbot-chatbot-dung-de-lam-gi-hieu-dung-ve-chatbot.md) | gốc |
| [DMT — Bài 24: Lựa chọn nền tảng, tiêu chí](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-24-lua-chon-nen-tang-va-tieu-chi-lua-chon-chatbot-phu-hop-va-toi-uu-nhat.md) | gốc |
| [DMT — Bài 25: Tính năng cơ bản](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-25-huong-dan-tinh-nang-co-ban-cua-chatbot.md) | định hướng |
| [DMT — Bài 26: Tính năng JSON API](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-26-huong-dan-tinh-nang-json-api-tinh-nang-nang-cao-ket-noi-cac-nen-tang-voi-chatbot-rat-quan-trong.md) | gốc |
| [DMT — Bài 27: Tính năng BOT API](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-27-huong-dan-tinh-nang-bot-api-tinh-nang-nang-cao-ket-noi-cac-nen-tang-voi-chatbot-rat-quan-trong.md) | gốc |
| [STTTv4 — Bài 6: Giới thiệu chatbot automation](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-06-gioi-thieu-ve-chatbot-automation-trong-stttv4.md) | bổ sung |
| [STTTv4 — Bài 7: Workflow tự động trả lời tin nhắn/comment bằng AI](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-07-huong-dan-setup-workflow-tu-dong-tra-loi-tin-nhan-hoac-cmt-bang-ai.md) | gốc |
| [STTTv4 — Bài 8: Test workflow và chú ý](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-08-test-workflow-da-setup-va-mot-so-chu-y.md) | bổ sung |
