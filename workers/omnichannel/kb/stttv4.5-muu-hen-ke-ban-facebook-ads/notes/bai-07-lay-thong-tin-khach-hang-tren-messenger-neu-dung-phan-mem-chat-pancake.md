# Bài 07 — STTTv4.5: Lấy thông tin khách hàng trên Messenger nếu dùng phần mềm chat Pancake

> Nguồn: `videos/Bài 07 STTTv4.5 – Lấy thông tin khách hàng trên Messenger nếu dùng phần mềm chat Pancake.mp4` (09:24). Transcript: `transcripts/bai-07.md`. Ảnh màn hình: `frames/bai-07/`.
> **Trùng nội dung:** video này là **cùng bản ghi** với [Super Ads v1 — Bài 10 "HD tải data khách hàng cũ trên pancake và mindset maping"](../../super-ads-v1/notes/bai-10-hd-tai-data-khach-hang-cu-tren-pancake-va-mindset-maping.md) (cùng độ dài 09:24, lời giảng trùng ~97% từ, mốc thời gian trùng khớp; chỉ khác bản encode). Ghi chú dưới đây lấy từ bản v1 (đã đối chiếu Meta), giữ nguyên mốc thời gian; số frame tham chiếu theo `super-ads-v1/frames/bai-10/` (frame của bài này ở `frames/bai-07/` lệch ±1).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Meta:** = đối chiếu tài liệu chính thức của Meta. Khi lời giảng/slide khác tài liệu Meta, **lấy Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan trong STTTv4.5: [Bài 02](bai-02-noi-dung-khoa-hoc.md) (dữ liệu tin nhắn: mess_id/PSID, page_id, money), [Bài 06](bai-06-gioi-thieu-so-qua-cac-chuc-nang-cua-meta-dataset-tren-noti.md) (node Meta Dataset: Page ID, Page Scoped User ID).

## 1. Tóm tắt

- Bài dành cho người **chat bằng Pancake**: cách lấy data khách hàng cũ trên mess để chuẩn bị đẩy lên dataset (bài sau hướng dẫn upload) [00:03–00:15; 02:30–02:54].
- **Lên đơn bằng POS cake** và đã **kết nối dataset (Meta CAPI)** trong POS cake → khi lên đơn, sự kiện **tự động** đẩy lên dataset [00:15–02:10].
- **Chưa kết nối** → tải danh sách khách hàng từ **Botcake** (đồng bộ từ Pancake), rồi upload qua tool của giảng viên [02:10–05:22].
- **Lên đơn tay trên phần mềm quản lý bán hàng khác** → tải data từ cả hai nơi, **mapping theo số điện thoại** để lấy **số tiền đơn hàng** [06:36–07:56].
- Thông số bắt buộc của file để đẩy qua cổng mess: **PSID, page ID, money** [08:20–08:45].

## 2. Sơ đồ "Tải data khách hàng cũ trên mess nếu bạn dùng pancake" (frame 005, 019, 022)

```mermaid
flowchart LR
  PC["Pancake để chat"] -- "lên đơn" --> POS["POS cake"] -- "auto sync" --> DS[("Dataset")]
  PC --> TD["Tải data"] -- "upload qua tools" --> DS
  PC2["Pancake để chat"] -- "lên đơn tay" --> QL["QLBH khác"]
  PC2 --> D1["Data (SĐT)"]
  QL --> D2["Data (SĐT)"]
  D1 <-->|"mapping"| D2
  D1 --> F["pid, page_pid, money"]
```

## 3. Trường hợp 1 — Pancake chat + POS cake lên đơn [00:15–02:30] (frame 002–004)

- Nếu POS cake **đã nối dataset** thì khi lên đơn hệ thống **tự đẩy** sự kiện lên dataset [00:38–01:08].
- Chưa nối thì tự vào nối: **POS cake → Cấu hình → Cửa hàng → Sự kiện chuyển đổi** [01:24–01:41]:
  - Bật **"Đồng bộ sự kiện Facebook"** (có thêm tuỳ chọn "Đồng bộ sự kiện Storecake / Webcake").
  - **Sự kiện Online**: bật **"Purchase (Mua hàng)"** (trạng thái "Đã nhận"); có nút "Thêm sự kiện tuỳ chỉnh".
  - **Danh sách Dataset** → **"Kết nối Meta CAPI"**; **Sự kiện Tại quầy** → **Dataset ID** (Cấu hình).
  - Tuỳ chọn "Đồng bộ sự kiện chuyển đổi ngoại tuyến Google".
- Kết nối xong, lên đơn thì POS cake tự đẩy lên dataset theo cấu hình sự kiện [01:48–02:10].
- Giảng viên **không dùng POS cake** nên **không chắc** nối xong có đẩy được đơn **cũ** lên không; nếu không thì tải data về và upload qua tool [02:16–02:46].

## 4. Trường hợp 2 — tải danh sách khách hàng từ Botcake [02:54–05:22] (frame 006–015)

1. Vào **Botcake**, thêm/kích hoạt trang (Danh sách trang → Thêm trang mới → "Kết nối vào trang Facebook của bạn") [03:03–03:43].
2. Vào **Khách hàng** → **Đồng bộ** ("đồng bộ thẻ và khách hàng từ Pancake"), đợi tải dữ liệu về [03:43–04:10]. Ví dụ một trang demo: **5.749 khách hàng**.
3. Bấm **Tải về** → hộp "Tải xuống danh sách khách hàng" → chọn thông số (Số điện thoại, Ad_ID, PSID, Lần tương tác cuối, Email, Trạng thái, Tên, Feedbacks, Nguồn, Ngày giờ đăng ký, Giới tính, Tags; Custom Fields) hoặc **"Tải tất cả thông số"** → **Tải danh sách** → file Excel [04:12–05:12].
4. Quan trọng nhất là **PSID** (ID khách theo page) [04:37–04:42].

## 5. Chuẩn bị file: chỉ giữ cột cần thiết [05:12–06:30] (frame 015–020)

- Chỉ quan tâm **số điện thoại** và một số thông tin khách; bỏ các cột khác [05:14–05:28].
- Chỉ lấy khách **có số điện thoại** (dấu hiệu đã mua hàng) [05:28–05:34].
- Tải data từ phần mềm bán hàng, **mapping theo số điện thoại** để lấy **số tiền đơn hàng**, cập nhật vào file [05:34–05:49].
- Thêm cột **page ID** (copy ID trang) [05:49–06:03].
- File mẫu sau khi lọc (frame 016–018): cột `psid`, `Số điện thoại`, `số tiền`, `page_id`.
- Lưu ý từ màn hình: ô `page_id` hiển thị dạng **`1.00771E+14`** — Excel tự đổi số dài sang dạng khoa học; một ô có **hai số điện thoại** (`<sđt 1>, <sđt 2>`).

## 6. Trường hợp 3 — lên đơn tay trên phần mềm quản lý bán hàng khác [06:30–08:20] (frame 019–022)

- Chat bằng Pancake nhưng lên đơn **tay** trên phần mềm bán hàng khác (không dùng POS cake) [06:36–07:04].
- Có **2 nguồn data**: data từ chat (có số điện thoại) và data từ phần mềm bán hàng (cũng có số điện thoại) → **mapping hai bên theo số điện thoại** để ra file hoàn thiện có **số tiền đơn hàng** [07:09–07:48].
- Các thông số khác sẽ hướng dẫn khi upload [07:48–07:56].
- Phần mềm này có thể dùng **automation** để tự đồng bộ — có thể hướng dẫn ở phần sau [07:56–08:05].
- Muốn đẩy dữ liệu khách cũ trong mess lên qua cổng mess thì **bắt buộc** làm như vậy, vì file cần các thông số: **PSID**, **page ID**, **money** (số tiền đơn) [08:14–08:45].
- Hệ thống chat không bắt được **money**; khi chốt đơn thường có số điện thoại → dùng cơ chế **match số điện thoại** để lấy money; làm bằng **Excel** khá nhanh [08:45–09:06].

## 7. Meta (chuẩn)

- **PSID + page ID khớp tài liệu Meta.** Với sự kiện nhắn tin qua Conversions API, Meta dùng `page_id` (ID page gắn với bot) và `page_scoped_user_id` (PSID — ID người dùng theo page) để nhận diện người dùng (không băm). Nguồn: [Meta — Customer information parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/customer-information-parameters).
- **POS cake "Kết nối Meta CAPI"** là đẩy sự kiện qua Conversions API; sự kiện đơn mới gửi ngay khi lên đơn là đúng khuyến nghị gửi **realtime**. Nguồn: [Meta — Conversions API Best Practices](https://developers.facebook.com/documentation/ads-commerce/conversions-api/best-practices).
- **Data cũ vẫn chịu giới hạn 7 ngày:** sự kiện gửi qua Conversions API phải có `event_time` là **lúc mua thật**, không cũ quá **7 ngày** — file khách hàng cũ tải từ Botcake chỉ dùng được thành **sự kiện** cho các đơn trong 7 ngày gần nhất; còn lại dùng để tạo **tệp đối tượng từ danh sách khách hàng** (xem Bài 05, Bài 08). Nguồn: [Meta — Server event parameters (`event_time`)](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event); [Meta — Customer File Custom Audiences](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/custom-audiences).
- **Số điện thoại** nếu gửi kèm phải bỏ số 0 đầu và **có mã quốc gia** (`84…`); ô chứa hai số phải tách riêng. Nguồn: [Meta — Customer information parameters (`ph`)](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/customer-information-parameters).
- **Lưu ý dữ liệu (không phải quy định Meta):** PSID/page ID là chuỗi số dài; Excel chỉ giữ chính xác **15 chữ số** khi coi là số và hiển thị dạng `1.00771E+14` — định dạng các cột ID là **Text** trước khi dán/lưu để không sai ID.

## 8. Nội dung xác nhận hoặc bổ sung từ màn hình

- Tiêu đề Lark: **"Tải data khách hàng cũ trên mess nếu bạn dùng pancake"** và toàn bộ sơ đồ (mục 2).
- Màn hình **POS cake → Cấu hình → Cửa hàng → Sự kiện chuyển đổi** (mục 3) và **Botcake → Khách hàng → Tải xuống danh sách khách hàng** (mục 4) — chữ trên màn hình.
- File Excel mẫu với cột `psid`, `Số điện thoại`, `số tiền`, `page_id` (frame 016–020).
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 9. Điểm đã xác minh / cần xem lại

- "MAP" [00:03] = mess; "Pod", "PodCache", "podcast", "phát kích" = **POS cake**; "package", "ban kết", "fan cách" = Pancake; "bắt cách" [03:10] = **Botcake** (theo màn hình).
- "Metacarp" [01:48] = Meta CAPI.
- "Pet ID", "PESID" [04:41; 08:30] = **PSID**; "tết ai đi", "tên ai đi" [05:49–05:56] = page ID.
- "thẻ mét" [08:20] = cổng mess (business_messaging).
- "pid, page_pid, money" trên sơ đồ (frame 022) = PSID, page ID, số tiền.
