# Bài 43 — DMT: Hướng dẫn lấy token Facebook với API tiếp thị

> Nguồn: `videos/Bài 43 DMT – Hướng dẫn lấy token_facbook với API tiếp thị.mp4` (05:16). Transcript: `transcripts/bai-43.md`. Ảnh màn hình: `frames/bai-43/` (15 khung hình: Meta for Developers — tạo ứng dụng, Thông tin cơ bản, Thêm sản phẩm, API Tiếp thị → Công cụ, Trình gỡ lỗi mã truy cập).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **Meta** (Marketing API Authorization, Access Tokens, Data Access Expiration), **lấy tài liệu Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 42](bai-42-gioi-thieu-ve-keo-du-lieu-facebook-ads-ve-google-sheet.md) (giới thiệu kéo dữ liệu Facebook Ads, quyền & giới hạn API bản dev).

## 1. Tóm tắt

- Lấy **Facebook Token** dùng cho workflow kéo dữ liệu quảng cáo: tạo app trên **Meta for Developers** → điền URL chính sách → chuyển app sang **Chính thức** → thêm sản phẩm **API Tiếp thị** → **Công cụ** → tích 3 quyền `ads_management`, `ads_read`, `read_insights` → **Lấy mã** [00:03–03:53].
- Theo giảng viên: token này **chỉ có 3 quyền** đó, "không phải token Facebook cá nhân"; nó đọc được **mọi TKQC** trên nick tạo app [03:50–04:24].
- Kiểm tra hạn bằng **Trình gỡ lỗi mã truy cập**: hết hạn ~**2 tháng**, hết hạn truy cập dữ liệu ~**3 tháng**; hết hạn thì vào Công cụ **Lấy mã** lại [04:26–05:14].

```mermaid
flowchart LR
  A["developers.facebook.com: Ứng dụng của tôi → Tạo"] --> B["Loại: Khác → Kinh doanh, đặt tên"]
  B --> C["Cài đặt ứng dụng → Thông tin cơ bản: URL chính sách quyền riêng tư + điều khoản"]
  C --> D["Bật Chế độ: Chính thức"]
  D --> E["Thêm sản phẩm: API Tiếp thị"]
  E --> F["Công cụ: ads_management, ads_read, read_insights → Lấy mã"]
  F --> G["Facebook Token điền vào template"]
  G --> H["Trình gỡ lỗi mã truy cập: kiểm tra hạn"]
```

## 2. Tạo ứng dụng [00:03–01:08] (frame 001–004)

1. Google "facebook developer" → **Meta for Developers** → **Ứng dụng của tôi** → **Tạo** [00:17–00:33].
2. Loại: chọn **Khác** → **Tiếp** → loại ứng dụng **Kinh doanh** → **Tiếp** [00:34–00:45].
3. **Thêm tên ứng dụng** (ví dụ "Extension V2"), **Email liên hệ của ứng dụng**; **Hồ sơ doanh nghiệp — Không bắt buộc**: không cần chọn tài khoản Trình quản lý kinh doanh ("Chưa chọn tài khoản Trình quản lý kinh doanh nào") → **Tạo ứng dụng**, nhập lại mật khẩu nếu được hỏi [00:45–01:08].
4. Trang **Thêm sản phẩm vào ứng dụng** hiện các sản phẩm: App Events, Audience Network, Commerce, Fundraisers, API Đồ thị trên Instagram, Jobs, **API Tiếp thị**, Messenger, Thanh toán trên web… (frame 004).

## 3. Thông tin cơ bản & chế độ Chính thức [01:09–02:57] (frame 005–010)

- **Cài đặt ứng dụng → Thông tin cơ bản**: các trường ID ứng dụng, Khóa bí mật của ứng dụng, Tên hiển thị, Vùng tên, Miền ứng dụng, Email liên hệ, **URL chính sách quyền riêng tư**, **URL Điều khoản dịch vụ**, Biểu tượng ứng dụng (1024 x 1024), **Hạng mục** "Doanh nghiệp và Trang"; khối **Xác minh doanh nghiệp** ("Bắt đầu xác minh") [01:09–01:26].
- Hai URL lấy từ trang chính sách trên website của mình [01:26–01:50]. Lưu ý: **link riêng biệt**, không dùng dạng chuyển tham số [01:51–01:58] ⚠ (ví dụ trên màn hình lại có `?…` — xem mục 7).
- Không có website: lấy link chính sách của một trang lớn (ví dụ CellphoneS: chính sách bảo mật thông tin cá nhân, chính sách bảo hành); giảng viên **khuyên điền thông tin của chính mình** [01:58–02:33].
- **Lưu thay đổi** → bật **Chế độ của ứng dụng: Phát triển → Chính thức**; "bật lên như thế này là nó đã chạy chính thức rồi" [02:39–02:57].

## 4. API Tiếp thị → Công cụ → Lấy mã [03:00–04:24] (frame 011–012)

- **Sản phẩm → Thêm sản phẩm** → kéo xuống **API Tiếp thị** → **Thiết lập** [03:00–03:08].
- Menu **API Tiếp thị → Công cụ** → khối **Nhận mã truy cập** → **Chọn quyền với mã**: ☑ `ads_management` ☑ `ads_read` ☑ `read_insights` → **Lấy mã** [03:09–03:43].
- Cùng trang: **Quản lý tài khoản quảng cáo hộp cát** — "Ứng dụng của bạn đang ở bậc **development_access**, nghĩa là bạn có thể tạo tối đa 1 tài khoản quảng cáo kiểm thử"; **Tài liệu API Tiếp thị** (frame 012) ⚠ (chữ nhỏ, đọc gần đúng).
- Mã sinh ra là **Facebook Token** để điền vào template [03:43–03:50].
- Theo giảng viên: token gồm **3 quyền này thôi**, không phải token Facebook cá nhân nên "không sợ"; giải thích rõ để tránh về sau "đổ đầu mình" [03:50–04:09].
- Chú ý: token đọc được **tất cả TKQC** trên nick lấy token [04:15–04:24].

## 5. Kiểm tra hạn token [04:26–05:14] (frame 013–015)

- **Công cụ → Trình gỡ lỗi mã truy cập** → dán token → **Gỡ lỗi** [04:26–04:39].
- Bảng **Thông tin mã truy cập** (frame 014): ID ứng dụng, **Loại: User**, ID người dùng trong ứng dụng, **Đã phát hành**, **Hết hạn** "(trong khoảng 2 tháng)", **Hết hạn truy cập dữ liệu** "(trong khoảng 3 tháng)", Hợp lệ: Đúng, Gốc: Web, **Phạm vi**: `read_insights, ads_management, ads_read, business_management, public_profile`; **Phạm vi quyền cơ bản**: `ads_management`, `ads_read`, `business_management` — "Applies to all objects".
- Theo giảng viên: 2–3 tháng sau token không kéo dữ liệu nữa → vào **Công cụ → Lấy mã** lại [04:48–05:14].

## 6. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức Meta | Kết luận |
|---|---|---|
| Token hết hạn ~2 tháng | Long-lived User access token: "good for about 60 days"; "If no requests are made, the token will expire after about 60 days" | **Khớp** |
| "Hết hạn truy cập dữ liệu 3 tháng → không kéo dữ liệu nữa" | Data Access Expiration: "The expiration period for data access is 90 days, based on when the user was last active"; nhưng "The following permissions do not expire: **ads_read ads_management business_management** …" | ⚠ **Bổ sung/lệch**: 90 ngày đúng là mốc trên debugger, nhưng các quyền quảng cáo chính **không bị hết hạn truy cập dữ liệu**; giới hạn thực tế là **hạn token ~60 ngày** |
| "Token chỉ 3 quyền, không phải token cá nhân" | Debugger trên màn hình: Loại **User**, phạm vi gồm cả `business_management`, `public_profile` | ⚠ **Lệch**: đây **là User access token** của nick tạo app (giới hạn theo phạm vi quyền), và có **5** phạm vi chứ không phải 3 — vẫn phải giữ bí mật như mật khẩu [INFERENCE] |
| App ở bậc `development_access` | Authorization: tier development "Heavily rate-limited per ad account. **For development only. Not for production apps running for live advertisers**"; "App admins or developers can make API calls on behalf of ad account admins or advertisers" | **Bổ sung**: dùng cho TKQC của chính mình (vai trò trên app) là hợp lý; không dùng phục vụ khách hàng/đại lý quy mô thật |
| Tên bậc quyền | Authorization (cập nhật 05/05/2026): "'Standard Access' is now **Limited Access**, and 'Advanced Access' is now **Full Access**"; ngưỡng Full Access giảm "from 1,500 to 500 Marketing API calls in the past 15 days" | **Bổ sung** (cập nhật thuật ngữ cho Bài 42) |
| Token dài hạn ổn định hơn | Marketing API có hướng dẫn **System Users** (tạo admin system user, gán quyền, tạo access token) | **Bổ sung**: System User token qua Business Manager không phụ thuộc nick cá nhân [INFERENCE: phù hợp hơn cho doanh nghiệp] |
| Mượn URL chính sách của website khác (CellphoneS) | — | ⚠ Không nên: URL chính sách phải là của chính bạn; giảng viên cũng khuyên điền thông tin của mình [INFERENCE] |

Nguồn: [Meta — Long-lived access tokens](https://developers.facebook.com/docs/facebook-login/guides/access-tokens/get-long-lived); [Meta — Authentication vs Data Access (Data Access Expiration)](https://developers.facebook.com/docs/facebook-login/auth-vs-data); [Meta — Marketing API Authorization](https://developers.facebook.com/docs/marketing-api/overview/authorization); [Meta — Access levels](https://developers.facebook.com/docs/graph-api/overview/access-levels); [Meta — Marketing API System Users](https://developers.facebook.com/docs/marketing-api/system-users).

## 7. Nội dung xác nhận hoặc bổ sung từ màn hình

- Các bước giao diện (tên menu, trường, quyền, bảng debugger) chỉ có trên màn hình.
- Ví dụ URL chính sách trên màn hình có dạng chứa tham số (`…?part=privacy-policy`) — trái với lời dặn "link riêng biệt" của giảng viên ⚠.
- **Không chép:** **access token** (hiện đầy đủ ở frame 012–015), ID ứng dụng, khóa bí mật (đang ẩn), email liên hệ, ID người dùng trong ứng dụng và tên người dùng, timestamp phát hành/hết hạn, lịch sử trình duyệt (frame 006).
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 8. Điểm đã xác minh / cần xem lại

- ASR: "chính sách quyền dương tư" = chính sách quyền riêng tư; "đền" = điền; "trang to to" = trang lớn; "Cellphonet" = CellphoneS; "Giá nó vào" = dán vào; "setup xong 1 lửa" ⚠; "để đầu mình" = đổ đầu mình.
- ⚠ Token **lộ toàn bộ trên video** — nếu là token thật đang dùng, nên thu hồi (gỡ app/đổi mật khẩu) [INFERENCE].
- ⚠ Bậc `development_access` giới hạn rate rất chặt (xem Bài 42); bài không nói tới App Review.
