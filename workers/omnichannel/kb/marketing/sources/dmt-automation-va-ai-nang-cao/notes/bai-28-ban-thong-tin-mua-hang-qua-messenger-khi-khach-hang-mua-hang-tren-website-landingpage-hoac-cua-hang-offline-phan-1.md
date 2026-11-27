# Bài 28 — DMT: Bắn thông tin mua hàng qua Messenger khi khách hàng mua hàng trên Website/Landingpage hoặc cửa hàng Offline – Phần 1

> Nguồn: `videos/Bài 28 DMT – Bắn thông tin mua hàng qua Messenger khi khách hàng mua hàng trên Website-Landingpage hoặc cửa hàng Offline – Phần 1.mp4` (08:21). Transcript: `transcripts/bai-28.md`. Ảnh màn hình: `frames/bai-28/` (12 khung hình: trang khoá học, thanh toán, Messenger, Smax, sơ đồ Lark).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **Meta** (Messenger Platform), **lấy tài liệu Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 27](bai-27-huong-dan-tinh-nang-bot-api-tinh-nang-nang-cao-ket-noi-cac-nen-tang-voi-chatbot-rat-quan-trong.md) (Bot API), [Bài 18](bai-18-datatable-ket-hop-voi-n8n.md) (NocoDB tra cứu theo phone), [Bài 23](bai-23-gioi-thieu-ve-chatbot-chatbot-dung-de-lam-gi-hieu-dung-ve-chatbot.md) (quy định 24h/tag); khoá [STTTv4.5 Bài 19](../../stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-19-meo-1.md) (luồng lấy key qua Messenger).

## 1. Tóm tắt

- Demo: mua khoá trên website giảng viên → thanh toán (chuyển khoản QR) → kích hoạt đơn → vài giây sau page gửi **tin nhắn Messenger** có thông tin đơn hàng đến nick Facebook cá nhân của người mua; ngoài ra còn gửi qua **Zalo cá nhân** (nối qua Smax) [00:02–03:47].
- Áp dụng cho e-learning hoặc e-commerce [00:32–00:37].
- Mindset (sơ đồ): **SĐT/Email** từ đơn website phải **ứng với nick Facebook nào** → phải **thu thông tin khách trên page trước** (khách chủ động điền SĐT trong tin nhắn) → **lưu vào Datatable** (Phone, MessID (pid), Page_id, họ tên…) → khi có đơn, **n8n** tra SĐT trong datatable → gửi tin đến đúng nick [03:49–06:50].
- Chỉ dùng cho khách **đã từng thao tác** trên page; "mưu hèn kế bẩn" để khách điền SĐT trên page: minigame, đăng ký bảo hành… [04:48–05:28, 07:20–07:52].
- Hướng dẫn chi tiết ở video sau; Zalo cá nhân hướng dẫn sau [06:50–08:17].
- ⚠ Đối chiếu Meta: gửi thông báo đơn hàng cho người đã nhắn page **ngoài 24 giờ** phải dùng **Utility Messages** (mẫu được duyệt); các tag `POST_PURCHASE_UPDATE`/`ACCOUNT_UPDATE`… bị trả lỗi từ **27/04/2026**.

## 2. Sơ đồ (Lark, frame 011–012; nguyên văn)

```mermaid
flowchart LR
  W["Website/landingpage"] -->|"user"| DK["Đăng ký/mua hàng"]
  DK --> SE["SĐT/Email"]
  SE --> N8N{"n8n"}
  N8N --> FB["Ứng với nick Facebook nào"]
  P["Thu thông tin khách hàng ở trên page trước"] --> KH["Khách hàng chủ động điền SĐT trong tin nhắn"]
  KH --> DT["Lưu thông tin khách hàng này vào Datatable"]
  DT --> N8N
  DT --> F["Phone, MessId (pid), Page_id, họ tên ..."]
```

## 3. Demo trên website [00:02–03:47] (frame 001–010)

- Nếu đã mua khoá trên website của giảng viên thì sẽ nhận tin nhắn Messenger sau khi đăng ký — trên trang web không có thông tin gì về việc này [00:02–00:28].
- Đăng ký 1 khoá → giỏ hàng → **Enter Customer Information** (Email, Họ, Tên, SĐT) → **Select Payment Method: Chuyển khoản ngân hàng (Quét mã QR)** → **Confirm Your Order** (frame 002–003) [00:31–00:59].
- Trang thanh toán: QR **SePay**, nội dung chuyển khoản có mã đơn, "Trạng thái: Chờ thanh toán" (frame 004) → giảng viên kích hoạt đơn trong quản trị → **"Cám ơn …! Đơn hàng #… của bạn đã được tạo…"**, "Đơn hàng sẽ tự động hủy sau 6 tiếng nếu không thanh toán!", **Thanh toán thành công** (frame 009) [00:59–01:16].
- Tin nhắn Messenger từ page (frame 005–007, nguyên văn mẫu): "Chào [Tên]. Bạn vừa thanh toán thành công cho đơn hàng trên Noti Education. Dưới đây là thông tin đơn hàng của bạn: ⏰ Time: … 📍 OrderID: … 📞 Phone: … 📧 Email: … 📦 Product: … 💵 Total Money: …đ. Xem chi tiết tại đây: <link dashboard khoá học>" [01:16–02:52].
- Số tiền hiển thị 0đ do giảng viên chỉnh trong quản trị [02:36–02:42].
- Trên **Smax** (nối Messenger và Zalo cá nhân) cũng thấy tin gửi đến **Zalo cá nhân** (frame 008) — gần đây giảng viên dùng Zalo cá nhân gửi thông tin thanh toán [02:57–03:22].
- Mục tiêu bài: khách đặt hàng trên website/landing (hoặc cửa hàng) → hệ thống dùng **fanpage** gửi thông báo hoá đơn về **nick Facebook cá nhân**, hoặc dùng **Zalo cá nhân** [03:22–03:47].

## 4. Mindset xử lý [03:49–06:50] (frame 011–012)

- Thông tin đăng ký trên website gồm **SĐT, email** → câu hỏi: SĐT/email này **ứng với nick Facebook nào**? [04:15–04:48].
- Theo giảng viên: chỉ dùng cho khách **đã mua và có thao tác trên hệ thống** [04:48–04:54].
- "Mưu hèn kế bẩn": **thu thông tin khách trên page trước** — cho khách **chủ động điền SĐT trong tin nhắn**; page phát hiện khách điền SĐT thì **lưu vào Datatable** (phần datatable đã học ở n8n) với **Phone**, **Mess ID (PID)**, **Page ID**, **họ tên**… [04:54–06:14].
- Khi khách đặt hàng trên website: **n8n nhận thông tin** → **tìm SĐT trong datatable** → biết SĐT ứng với ai → **gửi tin nhắn đến nick đó** [06:14–06:47].
- Theo giảng viên: gửi như vậy "quan hệ với khách tốt hơn", khách mua lần 2 sẽ ngạc nhiên vì mua trên web lại nhận tin từ page [06:53–07:18].

## 5. Cách để khách điền SĐT trên page [07:20–08:17]

- Ví dụ: **minigame** (điền SĐT để xác minh), **nhận bảo hành** (điền SĐT trên page) → lưu thông tin khách → khi đặt hàng thì đối chiếu SĐT để gửi [07:20–07:52].
- Theo giảng viên: khi triển khai trên website của mình, nhiều người hỏi cách làm; cơ chế này cũng dùng được cho **Zalo cá nhân** (hướng dẫn sau) [07:55–08:17].

## 6. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức Meta | Kết luận |
|---|---|---|
| Page gửi tin cho người mua (đã từng nhắn page) | Gửi tin trong **cửa sổ nhắn tin tiêu chuẩn** (thường 24 giờ từ hành động của người dùng; tới 7 ngày sau Click-to-Messenger) | **Khớp** nếu khách vừa nhắn page gần đây; nếu khách nhắn từ lâu → cần cơ chế ngoài cửa sổ |
| Thông báo đơn hàng ngoài 24h | **Utility Messages**: "a message, created from a template, sent to your customers that contain **order or account status updates**…"; Send Messages: "Effective April 27th, 2026, all API requests containing the Message Tags CONFIRMED_EVENT_UPDATE, ACCOUNT_UPDATE, and POST_PURCHASE_UPDATE will receive error code 100" | ⚠ **Bổ sung quan trọng**: bài chưa nói cơ chế gửi; ngoài 24h phải dùng **Utility Messages theo mẫu** (không dùng tag cũ) [INFERENCE: video Phần 2 sẽ dùng Bot API của Smax — xem Bài 27] |
| Tin có link xem chi tiết khoá học | Utility message chỉ chứa cập nhật giao dịch, **không quảng bá** | **Khớp** nếu chỉ là thông tin đơn; không chèn khuyến mãi |
| Thu SĐT qua minigame/bảo hành để ghép với nick | Messenger Platform Policy: thu thập dữ liệu người dùng phải minh bạch, đúng mục đích đã nêu | **Bổ sung**: nói rõ cho khách SĐT dùng để làm gì (bảo hành, xác minh, gửi thông tin đơn) [INFERENCE] |

Nguồn: [Meta — Send Messages](https://developers.facebook.com/documentation/business-messaging/messenger-platform/send-messages); [Meta — Utility Messages](https://developers.facebook.com/documentation/business-messaging/messenger-platform/send-messages/utility-messages); [Meta — Messenger Platform Policy](https://developers.facebook.com/documentation/business-messaging/messenger-platform/policy).

## 7. Nội dung xác nhận hoặc bổ sung từ màn hình

- Luồng đặt hàng, trang thanh toán, mẫu tin Messenger và sơ đồ chỉ có trên màn hình.
- **Không chép:** email, SĐT, số tài khoản ngân hàng/tên chủ tài khoản, mã QR, mã đơn và nội dung chuyển khoản, link dashboard, danh sách hội thoại trên Smax (tên khách, nội dung tin), số Zalo hỗ trợ trên trang.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 8. Điểm đã xác minh / cần xem lại

- ASR: "noity.edu.vn/Nauti EduVN" = website đào tạo của giảng viên; "kế hoạch khoa học" = đăng ký khoá học; "MET" = Messenger; "NETMARK AI" = Smax AI ⚠; "gia lô" = Zalo; "Paid/PES" = page; "N88N/nền tấm n" = n8n; "mét ID/PID" = Mess ID (PSID).
- ⚠ [01:26–02:26] đoạn chờ tin nhắn không có lời; tin đến lúc ~02:26.
- ⚠ Bài chưa cho thấy node/công cụ gửi tin (hẹn Phần 2).
