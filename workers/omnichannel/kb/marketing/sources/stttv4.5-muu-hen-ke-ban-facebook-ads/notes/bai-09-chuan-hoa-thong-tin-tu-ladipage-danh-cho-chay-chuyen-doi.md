# Bài 09 — STTTv4.5: Chuẩn hóa thông tin từ Ladipage dành cho chạy chuyển đổi

> Nguồn: `videos/Bài 09 STTTv4.5 – Chuẩn hóa thông tin từ Ladipage dành cho chạy chuyển đổi.mp4` (03:26). Transcript: `transcripts/bai-09.md`. Ảnh màn hình: `frames/bai-09/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức (LadiPage Help Center, Meta Conversions API), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 02](bai-02-noi-dung-khoa-hoc.md) (dữ liệu chuyển đổi cần IP, user_agent, fbc, fbp), [Bài 06](bai-06-gioi-thieu-so-qua-cac-chuc-nang-cua-meta-dataset-tren-noti.md) (node Meta Dataset); Super Ads v1 [Bài 17 — cấu hình LadiPage](../../super-ads-v1/notes/bai-17-cau-hinh-tools-template-landipage.md).

## 1. Tóm tắt

- Giảng viên hay dùng **LadiPage**; khoá làm cho cả **Webcake** và **LadiPage** — LadiPage **đơn giản hơn nhiều** [00:03–00:31].
- Cách làm: Form → thêm các trường cần thiết → **Lưu data** → thêm tài khoản liên kết **Google Sheets** → chọn/tạo bảng tính, trang tính → **bật "Lưu dữ liệu tracking"** → Tiếp tục → đặt tên → Hoàn tất/Cập nhật [00:31–01:43].
- Bật tracking thì **User Agent, fbc, fbp, event_id** tự lưu về sheet, **không cần code** để lấy [01:12–01:35], [02:07–02:14].
- Theo giảng viên: tính năng có từ khoảng **tháng 7** (⚠); Webcake vẫn phải dùng code (video sau); LadiPage hoạt động **ổn định hơn** [01:59–03:10].
- Đối chiếu: tracking LadiPage **không có IP** — Meta khuyên gửi cả `client_ip_address` và `client_user_agent`; `event_id` dùng để **khử trùng** với Pixel.

## 2. Sơ đồ

```mermaid
flowchart LR
  F["LadiPage Form: họ tên, email, SĐT, địa chỉ…"] --> L["Lưu data → Google Sheets"]
  L -->|"bật Lưu dữ liệu tracking"| S["Sheet: dữ liệu form + User Agent, fbc, fbp, event_id"]
  S -->|"node Meta Dataset (bài sau)"| D["Dataset — sự kiện website"]
```

## 3. Các bước [00:31–01:43] (frame 001–007)

1. Chọn **Form** trên trang (ví dụ trường: Họ và tên, Email, Số điện thoại, Địa chỉ nhận chứng chỉ; nút "Đặt ngay") → điền các trường cần [00:31–00:40] (frame 001).
2. Thanh công cụ form → **Lưu data** → hộp **"Cấu hình FORM2"** → "1. CẤU HÌNH FORM" → chọn/**Thêm** tài khoản liên kết [00:41–00:58] (frame 002).
3. Hộp **"Tạo cấu hình Form"** (2 bước: Chọn tài khoản liên kết → Điền cấu hình Form) (frame 003–004, 007):
   - Loại tài khoản liên kết: **Google Sheets**
   - Bảng tính: "Chọn hoặc tạo bảng tính mới" / "Nhập ID bảng tính"; "+ Tạo bảng tính mới"
   - Trang tính: `LadiPage`
   - **Lưu dữ liệu tracking** (bật). Chú thích nguyên văn: "Khi bật tuỳ chọn này, các thông số User Agent, fbc, fbp, event_id sẽ được lưu về trang tính. Bạn có thể sử dụng các thông số này cho sự kiện chuyển đổi CAPI của Meta để tối ưu quảng cáo." — `✓ User Agent ✓ Fbc (Meta) ✓ Fbp (Meta) ✓ Event_id`
   - **Tiếp tục** → đặt tên → hoàn tất → **Cập nhật** [00:58–01:43].
4. Form gửi về → dữ liệu xuất lên Google Sheets **kèm các thông số chuẩn**, không cần thêm bước [01:43–01:59].

## 4. Lưu ý của giảng viên [01:59–03:12]

- Trước khi LadiPage có tính năng này, giảng viên phải dùng **code** để lấy fbc/fbp; nay không cần [02:01–02:14].
- **Webcake** vẫn phải dùng code (hướng dẫn video sau) [01:17–01:21], [02:14–02:18].
- "Chú ý rất nhiều": **bật Lưu dữ liệu tracking** (frame 006–007) [02:25–02:43].
- Vì là tính năng có sẵn của LadiPage nên form chạy **ổn định hơn** Webcake (phải dùng code, có lúc "trục trặc"); giảng viên đã test nhiều trường hợp [02:43–03:10].

## 5. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Bật "Lưu dữ liệu tracking" để lưu user agent, fbc, fbp, event_id | LadiPage Help "Lưu data về Google Sheet": hỗ trợ lưu tracking **user-agent, fbc, fbp, event-id**; bật tính năng thì các thông tin trả về kênh lưu trữ | **Khớp** |
| Dữ liệu chuyển đổi cần IP (Bài 02) — LadiPage "trả về IP" | Màn hình tracking chỉ có User Agent, fbc, fbp, event_id; Meta: `client_user_agent` **bắt buộc** với sự kiện website; khuyên gửi **cả** `client_ip_address` và `client_user_agent` để tăng khả năng khớp | ⚠ **Thiếu IP** trong tracking LadiPage ở bài này — nếu cần IP phải lấy cách khác [INFERENCE] |
| Dùng fbc, fbp cho CAPI | Meta: luôn nên gửi `_fbc`/`_fbp` vào tham số `fbc`/`fbp` (không băm) | **Khớp** |
| event_id | Meta dedup: `event_id` của CAPI phải **trùng** `eventID` của Pixel cho cùng sự kiện; chỉ khử trùng khi trình duyệt gửi trước, cửa sổ **48 giờ** | Bổ sung: event_id do LadiPage sinh chỉ có tác dụng nếu Pixel trên trang dùng **cùng** eventID |

Nguồn: [LadiPage Help — Lưu data về Google Sheet](https://help.ladipage.vn/luu-data-ve-google-sheet); [Meta — Customer information parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/customer-information-parameters); [Meta — fbp and fbc parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/fbp-and-fbc); [Meta — Deduplicate Pixel and server events](https://developers.facebook.com/documentation/ads-commerce/conversions-api/deduplicate-pixel-and-server-events).

## 6. Nội dung xác nhận hoặc bổ sung từ màn hình

- Các hộp cấu hình form/Google Sheets và chú thích tracking chỉ có trên màn hình.
- **Không chép:** ID/tên bảng tính, tên tài khoản liên kết.
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 7. Điểm đã xác minh / cần xem lại

- "webcage/WebCache" = Webcake; "LivePage/Linepad/Lightpeer/Lanipad/Lanin" = LadiPage; "user angle" = user agent; "MPC, MPP" = fbc, fbp; "Vue Data" ⚠ = lưu data.
- ⚠ [02:01–02:05] "tính năng ra từ tháng 7" — chưa xác minh mốc thời gian.
