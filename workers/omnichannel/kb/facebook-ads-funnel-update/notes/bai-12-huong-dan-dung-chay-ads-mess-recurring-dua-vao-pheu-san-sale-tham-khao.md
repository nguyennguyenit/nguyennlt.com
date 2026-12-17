# Bài 12 — FB Funnel: Hướng dẫn dùng chạy Ads Mess Recurring đưa vào phễu săn sale (tham khảo)

> Nguồn: `videos/Bài 12 FB Funnel – Hướng dẫn dùng chạy Ads Mess Recurring đưa vào phễu săn sale (tham khảo).mp4` (02:55). Transcript: `transcripts/bai-12.md`. Ảnh màn hình: `frames/bai-12/` (9 khung hình: block Recurring trên Smax, Ads Manager — Mẫu tin nhắn "Gửi tin nhắn marketing", "Chỉnh sửa mẫu", khung chat Messenger nhận tin).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **Meta** (Marketing Messages on Messenger, Messenger Platform), **lấy tài liệu Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 08](bai-08-gui-tin-nhan-hang-ngay-cho-khach-hang-da-dat-hang-noi-dung-da-outdate.md) (Recurring/N-Time trên Smax, Broadcast — đối chiếu chi tiết Recurring đã ngừng), [Bài 09](bai-09-nguyen-tac-mix-ads-chuyen-doi-ads-mess-tham-khao.md) (MIX).

## 1. Tóm tắt

- Theo giảng viên: Facebook cho phép **thu những người muốn nhận tin khuyến mãi** (Recurring) qua **quảng cáo tin nhắn** [00:02–00:34].
- Ads Manager → chiến dịch tin nhắn → **Mẫu tin nhắn** → chọn **"Gửi tin nhắn marketing"**; phần **Chủ đề** chính là nội dung đã tạo (import) cho Recurring [00:37–01:03].
- Content quảng cáo nhắm người **muốn săn sale** (ví dụ "săn siêu giá 1k, 10k, 20k, 99k dịp Tết") để họ bấm **"Nhận tin nhắn"** [01:03–01:31].
- Người bấm được lưu lại để về sau **gửi chương trình khuyến mãi** — "phễu một tầng" [01:31–02:24].
- Cách setup Recurring xem lại [Bài 08](bai-08-gui-tin-nhan-hang-ngay-cho-khach-hang-da-dat-hang-noi-dung-da-outdate.md) [02:24–02:45].

```mermaid
flowchart LR
  AD["Quảng cáo tin nhắn: 'săn sale 1k–99k'"] --> T["Mẫu tin nhắn: Gửi tin nhắn marketing"]
  T --> BTN["Khách bấm 'Nhận tin nhắn'"]
  BTN --> SUB["Danh sách người đồng ý nhận khuyến mãi"]
  SUB -->|"gửi khuyến mãi định kỳ"| SALE["Phễu săn sale (1 tầng)"]
  SUB -.->|"⚠ Recurring cũ đã ngừng ở VN; nay là Marketing Messages"| MM["Marketing Messages (tính phí, qua đối tác)"]
```

## 2. Block Recurring trên Smax [00:04–00:40] (frame 001–002)

- Block **Recurring** (group RECURRING: Recurring, ok, stop, upsale): text "Chúng tôi sẽ gửi tình trạng đơn hàng (thời gian, địa điểm, quá trình đơn hàng) cho bạn qua tin nhắn. Để nhận thông tin này, bạn vui lòng ấn vào nút NHẬN TIN NHẮN bên dưới nhé."
- Thẻ **N-Time**: Option "Don't Use Template"; ảnh; **Title** "Nhận thông tin cập nhật đơn hàng bạn ấn vào nút NHẬN TIN NHẮN nhé"; **Re-Optin** ENABLED; **Save N-Time Token to** `{{send-daily-messenger}}`; **Send Block after click button** "ok"; **Send Block if customer stops notifications** "stop".

## 3. Quảng cáo tin nhắn với mẫu "Gửi tin nhắn marketing" [00:40–01:36] (frame 003–007)

- Ads Manager → chiến dịch/nhóm/quảng cáo "Lượt tương tác mới" → **Mẫu tin nhắn** (nguyên văn): "Hãy khuyến khích mọi người bắt đầu trò chuyện với doanh nghiệp của bạn trong Messenger sau khi họ nhấp vào quảng cáo…"; lựa chọn **Bắt chuyện** / **Gửi tin nhắn marketing** ("Đề nghị mọi người nhận tin nhắn marketing để bạn có thể gửi cho họ thông tin…") / **Thiết lập nâng cao** [00:44–00:54].
- **Chỉnh sửa mẫu** (frame 004–007): **Tin nhắn chào mừng** — "[Tên], ơi, chúng tôi biết bạn thích nhận được ưu đãi và thông tin mới từ [Tên Trang Facebook]"; **Yêu cầu đồng ý** — "Những người tương tác với quảng cáo của bạn sẽ thấy được yêu cầu đồng ý cùng tin nhắn chào mừng của bạn"; **Chủ đề**: "Nhận thông tin cập nhật đơn hàng bạn ấn vào nút NHẬN TIN NHẮN…"; ghi chú "Mở ứng dụng nhắn tin của đối tác để thay đổi chủ đề này hoặc tạo chủ đề mới"; xem trước có nút **"Thu hút tin nhắn"** ⚠ (đọc mờ) [00:54–01:36].
- Theo giảng viên: Chủ đề chính là phần đã "import" từ Recurring trên Smax; content quảng cáo nên nói về **săn sale** để thu người muốn nhận ưu đãi [00:57–01:26].

## 4. Kết quả phía khách [01:36–02:53] (frame 006–009)

- Khung chat Messenger của page nhận tin: "… muốn gửi tin nhắn cho bạn. Đây là tin nhắn quảng cáo." + thẻ có tiêu đề "Nhận thông tin cập nhật đơn hàng bạn ấn vào nút NHẬN TIN NHẮN nhé", "Bạn muốn nhận thêm tin nhắn từ chúng tôi ư? …" và nút **"Nhận tin nhắn"** [01:31–01:58].
- Bấm nút tương tự bấm nút Recurring → lưu khách để gửi khuyến mãi [01:58–02:12].
- Theo giảng viên: đây là "phễu một tầng" — cứ gửi chương trình khuyến mãi cho khách [02:12–02:24]; áp dụng để "thu khách hàng nhiều nhất có thể" [02:36–02:45].

## 5. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức Meta | Kết luận |
|---|---|---|
| Thu người nhận khuyến mãi qua quảng cáo tin nhắn | Grow your Audience for Marketing Message API: "Customers or potential customers who click and respond to Click to Messenger ads are automatically subscribed to receive marketing messages; no additional opt-in flow is needed" | **Khớp** về hướng (quảng cáo tin nhắn là một cách tăng người đăng ký nhận tin marketing) |
| Lưu vào **Recurring** (N-Time token trên Smax) để gửi sau | Marketing Message API FAQ: Recurring Notifications bị thu hẹp từ 01/09/2025 và "On February 10th, 2026, Recurring Notifications on the Messenger API will be discontinued … globally, except for the AU, EU, JP, KR, and UK geos" | ⚠ **Outdate**: ở Việt Nam luồng Recurring/N-Time không còn dùng được; thay bằng **Marketing Messages** (xem [Bài 08](bai-08-gui-tin-nhan-hang-ngay-cho-khach-hang-da-dat-hang-noi-dung-da-outdate.md) mục 7) |
| Gửi khuyến mãi định kỳ cho danh sách | Marketing Messages (đối chiếu ở Bài 08): tính phí từng tin, chỉ qua tech provider, tối đa 1 tin/ngày/người | **Bổ sung**: "cứ thế gửi khuyến mãi" phải tuân theo hạn mức và chi phí của Marketing Messages |
| Chủ đề opt-in "Nhận thông tin cập nhật đơn hàng…" nhưng mục đích là săn sale | Grow audience: "To send marketing messages you need people who have agreed to receive marketing communication from your business" | ⚠ **Lệch mục đích** [INFERENCE]: chủ đề nói về cập nhật đơn hàng trong khi quảng cáo/mục đích là khuyến mãi — nên đặt chủ đề đúng là ưu đãi/khuyến mãi |
| Mẫu "Gửi tin nhắn marketing" trong Ads Manager | Hiện trên màn hình (frame 003–005) | **Khớp** với tính năng đang có trong Ads Manager (thời điểm quay) |

Nguồn: [Meta — Grow your Audience for Marketing Message API](https://developers.facebook.com/documentation/business-messaging/messenger-platform/marketing-messages-on-messenger/grow-marketing-messages-audience); [Meta — Marketing Message API FAQ](https://developers.facebook.com/documentation/business-messaging/messenger-platform/marketing-messages-on-messenger/faq).

## 6. Nội dung xác nhận hoặc bổ sung từ màn hình

- Cấu hình N-Time, các lựa chọn Mẫu tin nhắn, "Chỉnh sửa mẫu", tin nhận được trong khung chat chỉ có trên màn hình.
- **Không chép:** ID tài khoản quảng cáo (thanh trên Ads Manager), URL ảnh trên máy chủ Smax, ID bot/page, tên người/nhóm/page khác trên newsfeed và cột trái Facebook (frame 006–009).
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 7. Điểm đã xác minh / cần xem lại

- ASR: "Recruiting/recording" = Recurring; "tài khoản đảng cáo" = tài khoản quảng cáo; "giam sale" = săn sale; "phân đồ" = phễu; "gắn mãi" = khuyến mãi.
- ⚠ Video không cho thấy cách gửi khuyến mãi cho danh sách đã thu (chỉ dẫn về Bài 08).
- ⚠ Không có số liệu chi phí/kết quả — bài "(tham khảo)".
- ⚠ Chưa rõ danh sách opt-in tạo từ quảng cáo nằm ở Smax hay ở Meta (Marketing Messages) — giảng viên coi như cùng Recurring [INFERENCE].
