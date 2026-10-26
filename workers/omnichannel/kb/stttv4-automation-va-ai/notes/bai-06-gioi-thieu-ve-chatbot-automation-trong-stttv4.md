# Bài 06 — STTTv4: Giới thiệu về chatbot automation trong STTTv4

> Nguồn: `videos/Bài 06 STTTv4 – Giới thiệu về chatbot automation trong STTTv4.mp4` (07:03). Transcript: `transcripts/bai-06.md`. Ảnh màn hình: `frames/bai-06/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của công cụ (n8n, Zalo OA/ZNS, Meta), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.

## 1. Tóm tắt

- 5 điều "thống nhất" về chatbot trong STTTv4 (mind map trên Lark, frame 001) [00:03–04:11].
- Chatbot **chạy ngầm**, gắn vào page, **không can thiệp** việc sale/CS nhắn với khách [00:17–00:44].
- Dùng cho **việc lặp đi lặp lại**: trả lời comment, báo giá trên bài chạy quảng cáo; bot nhận diện **vấn đề của comment** (giá, tồn kho, size…) + **bài viết** khách comment → biết sản phẩm → trả lời bằng **comment hoặc tin nhắn** [00:44–02:14].
- Theo giảng viên: bot **không thay được phần mềm chat page**, không tự chốt/lên đơn; tiếng Việt khó, AI sai nhiều [02:57–03:51].
- Công cụ chọn: **Smax.Ai** (giá rẻ + tính năng tốt nhất); **một kịch bản chạy cho nhiều page** [04:11–05:38].
- Demo: đăng nhập bằng Facebook → tạo **Business** → **Thêm kênh** (Facebook page; còn có Zalo OA, Zalo User, Instagram, Telegram, Website, Shopee, Tiktok Shop, WhatsApp) [04:24–07:02].

## 2. Mind map "Chatbot được hướng dẫn trong STTTv4" (frame 001, chép nguyên văn)

```mermaid
flowchart LR
  C["Chatbot được hướng dẫn trong STTTv4"] --> A["Chatbot và phần mềm chatbot có thể hoạt động độc lập (chạy ngầm) mà không xảy ra xung đột các phần mềm chatpage"]
  C --> B["Hỗ trợ các công việc lập đi lập lại theo quy trình"]
  C --> D["Giảm thiểu nhân lực làm việc tăng độ chính xác"]
  C --> E["Không thể thay thế được các phần mềm chatpage dù có được tích hợp AI"]
  C --> F["Giá rẻ + tính năng tốt nhất trên thị trường ( tính năng trên chi phí hợp lý nhất)"]
```

## 3. Giải thích từng ý [00:03–04:11]

### 3.1. Chạy ngầm, độc lập [00:17–00:44]
- Bot gắn vào page, chạy ngầm trên hệ thống, **không xung đột** với phần mềm chat khác và không can thiệp việc sale/CS nhắn tin với khách [00:17–00:44].

### 3.2. Việc lặp lại theo quy trình [00:44–02:14]
- Ví dụ: trả lời comment, báo giá, rep comment trên page khi chạy quảng cáo [00:44–01:02].
- Không có bot: mỗi comment trên bài quảng cáo, sale phải vào xem khách hỏi gì rồi trả lời [01:04–01:18].
- Có bot: tự xác định **vấn đề của comment** (giá, tồn kho, size, số…), kết hợp **bài viết** khách comment để biết khách cần **sản phẩm nào**, rồi tự lấy thông tin trả lời **bằng comment hoặc tin nhắn** [01:18–01:48].
- Ví dụ flow: khách hỏi "còn không" → bot trả lời "sản phẩm này hiện tại bên em vẫn còn ạ"; khách hỏi giá → **inbox giá** cho khách [01:48–02:14].
- Nhận diện vấn đề dùng **API AI "Vấn đề quan tâm trong đoạn hội thoại"** ở [Bài 03 mục 4.2](bai-03-cac-api-ai-danh-cho-stttv4.md) [05:09–05:22].

### 3.3. Giảm nhân lực, tăng chính xác [02:14–02:57]
- Automation chạy thì năng suất tăng nhiều, giảm người ngồi trả lời tin nhắn page; càng nhiều page/bài viết càng giảm được nhiều nhân sự; nhân sự tập trung trả lời khách thay vì việc lặp lại [02:20–02:50].
- Bot giúp **tăng độ chính xác** [02:51–02:57].

### 3.4. Không thay được phần mềm chat page [02:57–03:51]
- Bot **không** tự chốt đơn, tự lên đơn hay tự xử lý việc liên quan **đơn hàng / số tiền** [02:57–03:11].
- Theo giảng viên: thị trường "phô" chatbot AI tự lên đơn, tự chốt đơn, nhưng **tiếng Việt khó** (sai chính tả, tư vấn nhiều) nên AI sai nhiều; giảng viên "khẳng định hiện tại và tương lai gần chưa có con bot làm được" [03:11–03:51].

### 3.5. Giá rẻ + tính năng tốt nhất [03:51–04:11]
- Chọn công cụ **chi phí hợp lý nhất, nhiều và hợp lý tính năng nhất** → **Smax.Ai** [03:51–04:15] (tiêu chí chung ở [Bài 05](bai-05-chu-y-quan-trong-truoc-khi-hoc.md)).

## 4. Demo Smax.Ai [04:15–07:02] (frame 002–008)

1. Vào link giảng viên đưa → trang Smax.Ai "**Welcome back**" (Live Chat · Chatbot · Automation · AI Platforms) → **Sign in with Facebook** [04:18–04:32].
2. Tạo **Business** ("bit" = business): form **Create Your First Business** — Name, Alias, Phone number, Email, Industry (Retail & E-commerce), Company size (1-30), Website, Logo, Description [04:37–05:06]. Demo tạo "Demo-STTTv4".
3. Ưu điểm theo giảng viên: kết hợp AI nhận diện nội dung khách quan tâm; **một kịch bản chạy cho tất cả page** (2–4 hay 10–20 page cùng sản phẩm) [05:00–05:38].
4. Vào business → **Nhắn tin** → **+ Thêm kênh** → chọn **Facebook** → chọn page → **Kết nối** [05:55–06:26].
5. Popup **Thêm kênh** liệt kê nguồn: Facebook, Zalo OA, Zalo User, Instagram, Telegram, Website, Shopee, Tiktok Shop, WhatsApp; tab "Đã chọn" / "Đã kích hoạt trong biz" (frame 007) [06:26–06:36].
6. Bài này hướng dẫn trên **Facebook page** trước [06:36–07:02].

- Trang chủ Smax liệt kê tài liệu (frame 004): Phần 1 Hướng dẫn sử dụng nhanh Smax.Ai; Phần 2 Hướng dẫn xây dựng kịch bản Chatbot cơ bản trên SmaxAi; Phần 3 Giới thiệu và hướng dẫn sử dụng tính năng Marketing Message trên SmaxAi; Phần 5 Hướng dẫn tạo Dataset và gửi sự kiện mua hàng qua Meta Conversion API; Phần 6 Hướng dẫn sử dụng module Follow Up bám đuổi thông minh; Tài liệu hướng dẫn sử dụng Smax.Ai; Cài ứng dụng chat Smax.Ai trên Mobile; Hướng Dẫn Cài Đặt Extension Smax.

## 5. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Bot thấy comment hỏi giá → **inbox giá** cho khách | Meta **Private Replies**: Page gửi được **một tin nhắn duy nhất** cho người comment, trong **7 ngày** kể từ khi comment; tin tự kèm link tới comment; chỉ khi khách **trả lời** mới tiếp tục hội thoại trong **cửa sổ 24 giờ** | Bot chỉ được inbox **1 lần/comment**, trong 7 ngày; muốn nhắn tiếp phải chờ khách phản hồi |
| Bot "chạy ngầm, không xung đột" với phần mềm chat page khác | Meta **Conversation Routing** (thay Handover Protocol): khi nhiều app cùng gắn page, quyền điều khiển hội thoại được định tuyến; có thể đặt **default app**; inbox trả lời thì inbox lấy quyền | Không xung đột chỉ khi cấu hình định tuyến hợp lý; hai app cùng tự trả lời một hội thoại vẫn có thể chồng nhau — kiểm tra cài đặt routing của page |
| Bot gắn vào page, chạy cho nhiều page bằng một kịch bản | — | Tính năng của Smax.Ai; chưa có tài liệu Smax để đối chiếu trong bài |

Nguồn: [Meta — Private Replies](https://developers.facebook.com/documentation/business-messaging/messenger-platform/discovery/private-replies); [Meta — Conversation Routing](https://developers.facebook.com/documentation/business-messaging/messenger-platform/conversation-routing); [Meta — Send messages (24h window)](https://developers.facebook.com/documentation/business-messaging/messenger-platform/send-messages).

## 6. Nội dung xác nhận hoặc bổ sung từ màn hình

- Mind map 5 ý (mục 2), trang đăng nhập Smax.Ai, form tạo Business, danh sách tài liệu Smax, popup Thêm kênh — chỉ có trên màn hình.
- **Không chép:** link đăng ký Smax giảng viên đưa, email/số điện thoại trong form, ID page/kênh trong popup.
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 7. Điểm đã xác minh / cần xem lại

- "ảnh cáo" = quảng cáo; "bóp" = bot; "bộ follow", "con lâu" = flow/luồng; "tết" = page; "chắc tết" = chat page.
- "S-Max AI" = **Smax.Ai**; "bit" = business; "teleweb" = Telegram, Website.
- "độ sáng" [02:30] ⚠ — có thể là "năng suất".
- "kẻ tình án khai hại" [02:50] ⚠ — không rõ.
- "phong ba bão táp không bằng ngữ pháp Việt Nam" [03:20] — câu đùa; "Đông Lạc" [03:42] ⚠.
- "mỗi tháng Tết" [06:41] = Facebook page ⚠.
