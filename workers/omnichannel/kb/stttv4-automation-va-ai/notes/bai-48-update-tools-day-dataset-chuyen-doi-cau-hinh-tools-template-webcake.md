# Bài 18 — Super Ads: Cấu hình Tools + Template (Webcake)

> STTTv4 bài 48 dùng **cùng video** với Super Ads v1 Bài 18 (mã video Bunny `3808c7a7-0ed5-4c61-b8b3-c726e7a4532a`). Nội dung dưới đây chép từ [ghi chú Super Ads](../../super-ads-v1/notes/bai-18-cau-hinh-tools-template-webcake.md); timestamp giữ nguyên.

> Nguồn: `Bài 18 Super Ads – Cấu hình Tools + Template (Webcake).mp4` (07:20). Transcript: `transcripts/bai-48.md`. Ảnh màn hình: `frames/bai-48/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Meta:** = đối chiếu tài liệu chính thức của Meta. Khi lời giảng/slide khác tài liệu Meta, **lấy Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Bài này là bản **Webcake** của bộ tool [Bài 16](../../super-ads-v1/notes/bai-16-tools-day-dataset-chuyen-doi-landingpage-chuan-p1.md) / [Bài 17](../../super-ads-v1/notes/bai-17-cau-hinh-tools-template-landipage.md) (bản LadiPage). Các đối chiếu Meta ở Bài 16 mục 6 và Bài 17 mục 8 **vẫn áp dụng**, không lặp lại.

## 1. Tóm tắt

- Nhiều học viên dùng **Webcake** hỏi cách dùng tool; giảng viên **không dùng Webcake** nhưng thấy cấu hình **tương tự LadiPage** nên làm thêm 2 template Webcake [00:03–00:39].
- Vẫn **2 cơ chế**: (1) **tự động điền form** bằng script, (2) **redirect URL** gắn `fbp`, `fbc`, `user_agent` [00:39–03:26].
- Template redirect: sau khi xuất bản phải **thay link trang của mình** vào biến `redirectUrl` trong code (phần **trước dấu `?`**) rồi lưu và xuất bản lại [02:35–03:21].
- Theo giảng viên, cơ chế **tự điền form hay bị Facebook cảnh báo spam hơn**; **redirect** ổn hơn, chỉ "nháy trang" một chút [03:47–04:07].
- Phần Google Sheet + Apps Script **giống hệt** bản LadiPage (xem "video số 2" = Bài 17). Chỉ cần **đổi tên cột** cho khớp dữ liệu Webcake đổ về, cột IP đặt tên **`ip`**, số điện thoại **giữ số 0 ở đầu** [04:19–06:58].

## 2. Sơ đồ hai cơ chế (tổng hợp từ lời giảng, không phải slide)

```mermaid
flowchart LR
  QC["Khách bấm quảng cáo (URL có fbclid)"] --> T1["Template điền form"]
  QC --> T2["Template redirectUrl"]
  T1 -->|"script tự điền fbp, fbc, user_agent vào form"| F["Form Webcake"]
  T2 -->|"redirect sang URL có ?fbp=…&fbc=…&user_agent=…"| F
  F -->|"đổ dữ liệu"| GS["Google Sheet + Apps Script (như Bài 17)"]
  GS -->|"status = mua hàng"| DS["Dataset"]
```

## 3. Hai template Webcake [00:39–03:26] (frame 001–007, 009)

- Trang **"Quản lý Landing Pages"** của Webcake có 2 trang (frame 001):

| Tên trang | Truy cập | Submit | Chuyển đổi |
|---|---|---|---|
| Template demo1 (redirectUrl) | 16 | 0 | 0% (0%) |
| Template demo1 (điền form) | 55 | 0 | 0% (0%) |

- Form mẫu có 5 ô: `name`, `phone`, `fbc`, `fbp`, `user_agent` + nút **"Register now"** (frame 002, 006).
- Giảng viên đăng cả 2 link lên một bài viết Facebook để test (frame 005) [01:01–01:31].
- **Template điền form**: URL chỉ có **`fbclid`**, script tự điền thông tin vào các ô [01:31–02:13].
- **Template redirect**: trang chuyển sang link khác, URL có **`fbp`**, **`fbc`**, **`user_agent`**; giá trị hiện trong form (frame 004, 009) [02:13–02:35].
  - ⚠ Lời giảng gọi lẫn "link 1/link 2"; tên trang trên màn hình là "(điền form)" và "(redirectUrl)" — notes theo tên trên màn hình.

### 3.1. Thay link trong template redirect [02:35–03:21] (frame 003, 007, 008)

1. Xuất bản → hộp **"Xuất bản Landing Page"** báo "Trang của bạn đã được xuất bản thành công!" → **Copy link** trang [02:43–02:53].
2. Vào **Cài đặt → HTML/JavaScript → ô "Trước thẻ `</body>`"**, kéo xuống tìm **`redirectUrl`** [02:53–03:09].
3. **Thay link trang của bạn**, chỉ thay phần **trước dấu `?`** → **Lưu** → **xuất bản** lại [03:09–03:21].

Đoạn code nhìn thấy (frame 008, dòng 38–44, chép nguyên văn phần đọc được; URL demo bỏ bớt):

```js
// Kiểm tra số lần tải lại trang
var reloadCount = sessionStorage.getItem('reloadCount') || 0;

// Kiểm tra và chuyển hướng nếu tìm thấy fbp và fbc, và URL chưa chứa tham số fbp hoặc fbc
if (fbpValue && fbcValue && !urlHasFbpFbcParams()) {
    // Chuyển hướng với fbp, fbc và user-agent
    const redirectUrl = `https://www.webcake.me/demo/v4/…?fbp=${encodeURIComponent(fbpValue)}&fbc=${encodeURIComponent(fbcValue)}&user_agent…
```

- Theo code: chỉ redirect khi **có cả `fbp` và `fbc`** và URL **chưa có** các tham số này; `reloadCount` trong `sessionStorage` dùng để tránh tải lại lặp [frame 008].

### 3.2. Chọn cơ chế nào [03:26–04:12]
- Theo giảng viên: hợp cái nào dùng cái đó; Facebook **hay cảnh báo spam với cơ chế tự điền form**, còn **redirect** "khá ổn", tải nhanh, chỉ nháy trang, **ít ảnh hưởng UI/UX** [03:47–04:07].
- Link tải 2 template để phía trên video [04:12–04:17].

## 4. Đổ dữ liệu về Google Sheet [04:19–06:58] (frame 010–013)

- Giảng viên **không nắm phần cấu hình đổ form của Webcake**; học viên đã dùng nói **tương tự LadiPage** (panel form của Webcake có mục "Sắp Xếp Google Sheet", "Chọn Lưu Dữ Liệu", frame 010) [04:19–04:36].
- Clone file mẫu có Apps Script theo **"video số 2"** (hướng dẫn clone + cấu hình — tức Bài 17) [04:36–05:04]. File mẫu: **"Tools dataset chuyển đổi by giapducthang.com"**, 2 sheet `LadiPage` và `Dataset` (frame 011, 013).
- Cột mẫu (frame 011): thời gian, name, phone, địa chỉ, thành phố, quận huyện, phường xã, quốc gia, sản phẩm, fbp, fbc, user_agent, link landingpage.
- **Dữ liệu Webcake đổ về có thể khác cột** — ví dụ của một học viên (frame 012): cột đầu lại là **số điện thoại**, cột "địa chỉ" chứa "Loại 120cm giá 2.790.000đ"… → **đổi tên header cho đúng** (cột chứa tên → `name`, cột chứa số → `phone`, cột fbc/user_agent tương ứng) [05:06–05:50; 06:12–06:28].
- Cột chứa IP thì **đặt tên `ip`** [05:52; 06:36–06:44].
- **Số điện thoại định dạng có số 0 ở đầu** (ví dụ `0902…`) [05:55–06:35].
- Xử lý dưới sheet **giống hệt** bản LadiPage; bài này chỉ hướng dẫn **đổ dữ liệu từ Webcake** [06:44–06:58].

## 5. Lưu ý

- Template redirect: **bắt buộc thay link** trong `redirectUrl` sau khi xuất bản ở tên miền của mình [02:49–03:21].
- Header sheet phải đúng tên cột mà Apps Script tìm (`name`, `phone`, `ip`, `fbp`, `fbc`, `user_agent`…; xem Bài 17 mục 6.2) [05:33–06:44].
- Xem kỹ Bài 17 (giảng viên gọi "bài số 2") cho phần sheet [07:01–07:16].

## 6. Meta (chuẩn)

| Điểm trong bài | Tài liệu Meta | Kết luận |
|---|---|---|
| Chỉ redirect khi có **cả `fbp` và `fbc`** | `fbc` chỉ có khi khách đến từ link có `fbclid` (cookie `_fbc`, hoặc tự tạo theo định dạng `fb.1.{creation_time}.{fbclid}`); `fbp` là cookie `_fbp` do Pixel đặt | Khách vào trang **không qua click quảng cáo** sẽ không có `fbc` → không redirect → **không có `user_agent`** trong form. Sự kiện website vẫn cần `client_user_agent` — nên lấy user agent độc lập với `fbc` |
| `fbp`/`fbc` gửi lên | **Không băm** `fbp`, `fbc` | **Khớp** (giá trị gửi nguyên) |
| "Tự điền form hay bị cảnh báo spam" | Không có tài liệu Meta nói việc điền ô ẩn bằng script bị coi là spam | **Nhận xét kinh nghiệm của giảng viên**, chưa xác minh được từ tài liệu Meta |
| Số điện thoại giữ **số 0 ở đầu** | `ph`: chỉ chữ số, **có mã quốc gia**, bỏ số 0 đầu (`84902…`), rồi SHA-256 | Giữ `0…` trong sheet chỉ đúng **nếu** Apps Script chuẩn hoá sang `84…` trước khi băm; Bài 17 không thấy bước này ⚠ |
| Cột `ip` từ form | `client_ip_address` phải là IP thật của người dùng (IPv4/IPv6), **không băm** | Đảm bảo cột `ip` là IP của khách, không phải IP máy chủ Webcake |

Nguồn: [Meta — Customer information parameters (`fbc`, `fbp`, `client_user_agent`, `client_ip_address`, `ph`)](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/customer-information-parameters); [Meta — Server event parameters (`client_user_agent` bắt buộc với sự kiện website)](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event).

## 7. Nội dung xác nhận hoặc bổ sung từ màn hình

- Phụ đề cố định suốt video: **"Hướng dẫn sử dụng file sheet để đẩy dữ liệu lên dataset mọi người xem lại video số 2 nhé, mình hướng dẫn rất kỹ rồi"**; chân trang "Tools by: giapducthang.com | noti.edu.vn | noti.education".
- Bảng trang Webcake, đoạn code `redirectUrl`, file "Tools dataset chuyển đổi by giapducthang.com", sheet ví dụ của học viên — chỉ có trên màn hình.
- Không chép: URL demo đầy đủ, giá trị `fbp`/`fbc` thật, số điện thoại trong sheet ví dụ.
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 8. Điểm đã xác minh / cần xem lại

- "live page" [00:03] = LadiPage; "webcache", "góc cách", "webcast", "webtech" = **Webcake**.
- "Gopkick" [01:51] ⚠ — có thể là "Webcake".
- "FPC click" = `fbclid`; "FPP", "FPPVC" = `fbp`, `fbc`; "user engine", "User Angle" = `user_agent`.
- "Redux user" [02:43] = redirect URL; "phòng xong và vr l" [03:02] ⚠ = "hàm/biến … `redirectUrl`".
- "số lãnh thoại" = số điện thoại; "nêm" = name; "Fold" [05:38] = phone.
- "video số 2", "bài số 2" = video thứ 2 của bộ tool = **Bài 17**.
- "lên rừng stop lại rồi tour ngược lại" [07:03] = dừng lại rồi tua lại.
- ⚠ Giảng viên nói "link 1" tự điền form, "link 2" redirect, nhưng cả hai trang Webcake đều đặt tên "Template demo1 (…)" — đối chiếu bằng hậu tố "(điền form)" / "(redirectUrl)".
