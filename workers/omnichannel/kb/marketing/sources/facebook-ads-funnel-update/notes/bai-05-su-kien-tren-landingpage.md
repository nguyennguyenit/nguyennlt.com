# Bài 05 — FB Funnel: Sự kiện trên landing page

> Nguồn: `videos/Bài 05 FB Funnel – Sự kiện trên landingpage.mp4` (09:55). Transcript: `transcripts/bai-05.md`. Ảnh màn hình: `frames/bai-05/` (23 khung hình: sơ đồ tư duy "Ads Funnel" nhánh Thuần Ads → Chuyển đổi [00:20–03:10; 06:14; 09:54], trình dựng LadiPage — hộp thoại xuất bản, popup form, cấu hình form, trang cảm ơn/thanh toán [03:02; 04:32–05:06; 05:54–09:20], landing đã xuất bản kèm Meta Pixel Helper [03:10–04:02], website + popup đăng ký nhận tin của giảng viên [05:14–05:30]).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **Meta** (Meta Pixel — sự kiện tiêu chuẩn, tài liệu tham khảo, bắt đầu cài Pixel), **lấy tài liệu Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là "theo giảng viên".
> Liên quan: [Bài 02 — Nguyên tắc (mục tiêu)](bai-02-nguyen-tac-muc-tieu.md); [Bài 03 — Content](bai-03-content-cuc-ki-quan-trong.md); [Bài 04 — Lưu trữ content và content khi chạy landing page](bai-04-luu-tru-content-va-content-khi-chay-landingpage.md); [STTTV 4.5 — Bài 09 Chuẩn hoá thông tin từ LadiPage](../../stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-09-chuan-hoa-thong-tin-tu-ladipage-danh-cho-chay-chuyen-doi.md); [STTTV 4.5 — Bài 10 Chuẩn hoá thông tin cho Webcake](../../stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-10-chuan-hoa-thong-tin-cho-webcake-danh-cho-chay-chuyen-doi.md); [STTTV 4.5 — Bài 12 Thông tin cần chú ý với dataset website chuyển đổi](../../stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-12-cac-thong-tin-quan-trong-can-chu-y-voi-dataset-website-chuyen-doi.md).

## 1. Tóm tắt

- Khi chạy quảng cáo có 3 hướng: **chuyển đổi**, **Mess (tin nhắn)**, và **MIX** (trộn hai loại, giống nhau về cách làm) [00:04–00:42]. Bài này chỉ nói **chuyển đổi**: bắt theo **sự kiện trên Pixel** vì Pixel cung cấp sẵn tracking; việc của người chạy là **setup đúng** [00:42–00:54].
- Sơ đồ trên màn hình (nhánh "Setup theo pixel vì pixel cung cấp sẵn sự kiện tracking"): **Landingpage** → Viewcontent, Complete Registration, Purchase; **Website** → Viewcontent, Complete Registration, Add to Cart, Purchase [theo màn hình frame 002–003, 02:02–02:48].
- **Landing (theo giảng viên) chỉ cần để ý 2 sự kiện:** `ViewContent` (xem nội dung trên landing) và `CompleteRegistration` (điền form, hoàn tất đăng ký) [01:18–01:46]. `Purchase` chỉ thêm khi **thanh toán ngay trên landing** (ví dụ landing membership) [01:25–01:35].
- **Cảnh báo chính:** điền form bản chất chỉ là khách để lại thông tin, **không phải mua hàng** → **không chọn Purchase/Payment** cho form thu thông tin [01:48–02:00; 04:44–04:53].
- **Website** làm được đủ 4 sự kiện: ViewContent, CompleteRegistration, AddToCart, Purchase [02:00–02:34]; website thường có sẵn, nếu chưa cài thì tìm hiểu Google Tag Manager (giảng viên không hướng dẫn) [09:19–09:37].
- **Demo `ViewContent`:** vào landing đã xuất bản, Meta Pixel Helper hiện sự kiện ngay khi tải trang; giảng viên gọi đó là "page view = view content", mức tracking cơ bản nhất [03:08–03:36]. Trình dựng còn tự gắn sẵn sự kiện click nút ("Clickbutton", "Clickbutton đăng ký") [03:39–04:02] ⚠.
- **Demo `CompleteRegistration`:** form → Lưu Data → "Mã sự kiện chuyển đổi" → chọn `CompleteRegistration` + nhập giá trị [04:07–04:47; frame 009/013].
- **Mẹo `Purchase` trên landing** khi chưa tích hợp cổng thanh toán: trang cảm ơn có thêm form ẩn hết trường + nút "Đã thanh toán"; cấu hình sự kiện của form là `Purchase` + giá tiền; khách bấm nút → bắn Purchase kèm giá [06:13–09:14]. ⚠ Chỉ là khách tự bấm, không xác nhận tiền đã về — xem mục 7.

```mermaid
flowchart TD
  A["Ads chuyển đổi (Bài 05)"] -->|"bắt theo sự kiện Pixel"| P["Setup theo pixel vì pixel cung cấp sẵn sự kiện tracking"]
  P --> L["Landingpage"]
  P --> W["Website"]
  L --> L1["Viewcontent: vào trang"]
  L --> L2["Complete Registration: gửi form"]
  L -.->|"chỉ khi thanh toán trên landing"| L3["Purchase: nút Đã thanh toán + giá"]
  W --> W1["Viewcontent"]
  W --> W2["Complete Registration"]
  W --> W3["Add to Cart"]
  W --> W4["Purchase"]
  L2 -->|"không chọn Purchase / Payment"| X["Sai mục tiêu tối ưu"]
```

## 2. Mở đầu và sơ đồ sự kiện [00:04–02:43] (frame 001–003)

Theo giảng viên:

- Sau phần content (Bài 03–04), chuyển sang **cách làm quảng cáo / funnel quảng cáo** [00:03–00:18].
- Khi thuần quảng cáo có 2 loại **chuyển đổi** và **Mess**, cộng thêm trường hợp **MIX** (trộn chuyển đổi và Mess) giống nhau [00:18–00:42]. Màn hình: nhánh "Thuần Ads" → "Chuyển đổi", "Mess (17)", "MIX" [frame 003, 02:48] (ASR "mét" = Mess ⚠).
- Chạy chuyển đổi → bắt theo **sự kiện trên Pixel** vì có sẵn tracking; việc cần làm là **setup đúng cho nó ra được** [00:42–00:54].
- Thông thường anh em chạy **landing page**; trình dựng landing cung cấp **CAPI** (ASR "Sơn API" = CAPI ⚠) nên tracking **khá chuẩn**; chỉ cần để ý **2 sự kiện** [00:54–01:25] ⚠ (ASR "lên bếp" = LadiPage ⚠, câu rời rạc).
- Nếu **chạy thanh toán trước trên landing** (ví dụ landing **Membership** của giảng viên) thì áp dụng thêm **Purchase**; "thông thường chỉ để ý 2 cái" [01:25–01:39] ⚠.
- 2 sự kiện: "cái này là **view nội dung trên landing**; cái này là **hoàn tất đăng ký**, điền vào form trên landing" [01:39–01:46].
- **Form chỉ là hành động điền thông tin**, "chứ không phải mua hàng nên đừng chọn Purchase; chọn Purchase thì sẽ bị sai" [01:48–02:00].
- **Website**: có thể làm đủ 4 sự kiện: view nội dung (nơi chạy khách vào), hoàn tất đăng ký (đặt form nhận thông tin/tư vấn), thêm vào giỏ hàng, và Purchase (hành vi mua trên website) [02:00–02:34].

### 2.1. Sơ đồ tư duy (nguyên văn trên màn hình, frame 002–003, 14, 23)

Cây: `Ads Funnel` → `Cách làm` → `Thuần Ads` → `Chuyển đổi` → `Setup theo pixel vì pixel cung cấp sẵn sự kiện tracking` →

| Nhánh | Nhãn sự kiện (nguyên văn, màu đánh dấu) |
|---|---|
| Landingpage | `Viewcontent` (xanh dương nhạt), `Complete Registration` (vàng-xanh), `Purchase` (đỏ/hồng) |
| Website | `Viewcontent`, `Complete Registration`, `Add to Cart` (vàng-xanh), `Purchase` (đỏ/hồng) |

Các nhánh khác cùng cấp: `Thuần Ads` có `Mess` (badge 17), `MIX`; ngoài `Thuần Ads`: `Ads + Community + Notification` (3), `Upsale bằng Ads` (3); cạnh `Cách làm`: `Nguyên tắc` (27), `Content` (46). Frame 002 (02:02) con trỏ chuột đang chọn `Complete Registration` ở nhánh Landingpage [theo màn hình]; frame 003 (02:48) chọn `Complete Registration` ở nhánh Website.

## 3. Landing: `ViewContent` và sự kiện click nút — demo [02:43–04:07] (frame 004–007)

Theo giảng viên:

- Giảng viên **xuất bản landing** (landing Membership) để xem trực tiếp [02:43–03:00]. Màn hình (frame 004, 03:02): hộp thoại "Xuất bản Landing Page", tab "Xuất bản" / "Tên miền riêng", dòng "xuất bản thành công!", nút "Xuất bản lại"/"Đóng" (domain không chép).
- Trên landing đã xuất bản có **Pixel Helper** [03:00–03:08]. Khi vào website thì "chạy ngay cái page view này — chính là view content"; "chạy là đồng nghĩa với ViewContent" [03:08–03:19].
- **ViewContent = cấp độ cơ bản nhất của tracking**: là những người **xem nội dung** trên landing [03:29–03:39].
- Muốn sâu hơn: theo dõi **sự kiện trực tiếp ở nút**; bấm nút nhảy ra `Clickbutton`; hệ thống landing **đã cài sẵn** "Clickbutton và Clickbutton đăng ký"; "bản chất là hệ thống landing đã tự động xếp sự kiện cho mình nên không cần làm tiếp" [03:39–04:04] ⚠ (ASR; tên sự kiện click không hiện trong khung hình trích).

Nội dung Meta Pixel Helper trên landing (frame 005–006, 03:10–03:24; ID pixel không chép): ô "3 pixel found on …" (3 pixel cùng tải), với các sự kiện hiển thị nguyên văn:

- Pixel 1: `fb_page_view`.
- Pixel 2: `Microdata Automatically Detected`, `PageView`, `ScrollDepth_25_percent`, `ScrollDepth_50_percent`, `TimeOnPage_10_seconds`, `ViewContent` (con trỏ chỉ vào `ViewContent` lúc 03:24).
- Pixel 3: `Microdata Automatically Detected`, `PageView`, `ScrollDepth_25_percent`, `ViewContent` (phần dưới cuộn tiếp).

Giảng viên **không đọc** tên `ScrollDepth_*` và `TimeOnPage_*` trong lời nói; chỉ thấy trên màn hình [INFERENCE: đây là sự kiện tùy chỉnh do trình dựng/thiết lập gắn thêm, không phải sự kiện tiêu chuẩn của Meta].

Nội dung landing trong demo (frame 005–008, chỉ để nhận diện; không chép số liệu khách): hero "Chào mừng bạn đến với Mega Digital", nút "Tham gia ngay", khối bảng giá 3 gói có bộ đếm "Thời gian ưu đãi còn …", timeline ưu đãi; popup form "Thông tin đăng ký" (Họ và Tên, Email, Số điện thoại, ô "Tôi đồng ý với chính sách pre-order", nút "Đăng ký ngay") [frame 007–008, 04:02–04:32].

## 4. `CompleteRegistration` qua form landing [04:07–05:50] (frame 008–012)

Theo giảng viên:

- "Hoàn tất đăng ký" xảy ra khi khách **điền popup form và bấm gửi** [04:07–04:20].
- Cấu hình trên trình dựng: vào **form → "Lưu Data"** → kéo xuống **"Mã sự kiện chuyển đổi"**; có sẵn danh sách → **chọn Hoàn tất đăng ký** rồi **chọn giá trị** cho nó [04:20–04:42] (frame 008 04:32: popup "Thông tin đăng ký"; frame 009/013: hộp thoại "Cấu hình FORM842").
- "**Tuyệt đối không chọn Purchase hay Payment**" cho form thu thông tin [04:44–04:53].
- Nguyên tắc: **chạy loại gì, thu thông tin gì thì điền sự kiện Pixel tương ứng**; không lẫn sang sự kiện khác vì liên quan đến việc **chạy quảng cáo/tối ưu** [04:53–05:05; 05:44–05:55].
- Ví dụ trên **website của giảng viên** (không phải landing): popup "đăng ký nhận tin"; nếu để form như vậy thì đó mới là `Form Submit` ("Lưu data… Form Submit đây"); điền thông tin và bấm gửi đăng ký = hành vi Submit Form [05:04–05:44] (frame 011–012, 05:14–05:30; popup: tiêu đề "Form đăng ký nhận tin", "Vui lòng điền Email (gmail cá nhân) của bạn tại form dưới đây.", ô "Họ và Tên", "Email", nút "Gửi đăng ký"). ASR "Form Submit" ở đây là cách gọi của giảng viên, không phải tên sự kiện chuẩn trong sơ đồ ⚠.

### 4.1. Hộp thoại "Cấu hình FORM842" (nguyên văn, frame 009 — 04:56, frame 013 — 05:54)

| Mục | Nội dung trên màn hình |
|---|---|
| Đầu hộp thoại | "URL cảm ơn": địa chỉ trang cảm ơn trên tên miền riêng, có tham số `?name={{name}}&phone=…` (tên miền không chép) |
| Công tắc | "Kích hoạt sử dụng Funnel" (tắt) |
| Ô | "Mở thêm ứng dụng trên mobile (Messenger, Zalo...)" — gợi ý link mẫu m.me/username?ref=chatbot và zalo.me/<số điện thoại mẫu> (không chép) |
| **3. MÃ SỰ KIỆN CHUYỂN ĐỔI** | "Mã chuyển đổi Facebook / TikTok / GA" = `CompleteRegistration` (dropdown); "Giá trị chuyển đổi" = `8000000` |
| Google Ads | "Mã chuyển đổi Google Ads" (gợi ý "Nhập ID chuyển đổi (Vd: 866447XXX)"), "Nhãn chuyển đổi" (trống) |
| "Mã tuỳ chỉnh nâng cao (Không bắt buộc)" | placeholder: "Thêm đoạn mã script không bao gồm thẻ \<script\>, ví dụ bên dưới:" `fbq('track', 'Purchase', {currency: "VND", value: 300000});` |
| Nút | "Đóng", "Cập nhật" |

Bảng điều khiển bên phải ("FORM842" → "Thiết lập Form"): `Auto Funnel` tắt; `Auto Complete` **bật**; `Auto Capture (Email, Phone)`, `Form OTP`, `Multiple Form`, `Caption Form`, `Label Input` đều tắt [theo màn hình].

## 5. `Purchase` trên landing có thanh toán trước — mẹo form "Đã thanh toán" [05:55–09:14] (frame 014–022)

Theo giảng viên:

- Trường hợp landing có **thanh toán/đặt hàng ngay** thì dùng **Purchase** [05:55–06:09].
- Luồng: khách điền form → chuyển sang **trang cảm ơn** [06:21–06:25]. Ở đó thêm **nút "Đã thanh toán"**; ai chuyển khoản xong thì bấm [06:25–06:55] (màn hình frame 016, 06:52: nút đang chọn ở cuối khối thanh toán; frame 021, 08:58: chữ nút sửa thành "Đã thanh toán").
- Vấn đề: chỉ bấm nút thì **không chắc bắt được sự kiện** hoàn toàn [06:55–07:14] ⚠ (ASR rời rạc). Cách làm (mẹo): [07:14–09:14]
  1. Vào phần **form**; **ẩn các trường** và **tắt toàn bộ "bắt buộc điền"** [07:27–07:45] (frame 017, 07:58: form chỉ còn khung trống + nút "Đặt ngay", sau đó đổi thành "Đã thanh toán").
  2. Vào **Lưu data → chọn sự kiện `Purchase`** và **nhập số tiền** [08:00–08:08] (frame 018–019, 08:06–08:20: "Mã chuyển đổi Facebook / TikTok / GA" = `Purchase`, "Giá trị chuyển đổi" gõ `8000000`; nút "Cập nhật").
  3. **Truyền tham số vào form** (giá trị mặc định lấy từ tham số trên URL trang cảm ơn: tên, email, số điện thoại, ...) để form nhận ngay thông tin khi trang tải [08:25–08:50] (frame 020, 08:44: trường điện thoại có "Giá trị mặc định" là biến `{{phone}}`) ⚠ ASR rối.
  4. Đặt tên form (ASR "đoạn thanh toán", có thể là "đã thanh toán" ⚠) và **xuất bản** [08:50–08:59].
  5. Khi khách bấm nút → thông tin được gửi → sự kiện **bắt được `Purchase` kèm giá** ("kèm giá luôn, giá các sản phẩm") [08:59–09:11]. Giảng viên kết: "Đây là phần Purchase với landing page" [09:11–09:14].

### 5.1. Trang cảm ơn/thanh toán dùng cho Purchase (nguyên văn, frame 015–016, 021–022 — 06:32–09:20)

- Tiêu đề "Đăng ký thành công"; phụ đề "Chỉ còn một bước cuối cùng để tham gia vào cộng đồng của chúng tôi!".
- Khối "**Thông tin đăng ký**": Họ và tên `{{name}}`; Số điện thoại `{{phone}}`; Email `{{email}}`; Khóa học đăng ký `{{goicuoc}} tháng {{note}}`; Số tiền `{{sotien}} VND`.
- Khối "**Thông tin thanh toán**": Số tài khoản / Chủ STK / Ngân hàng (giá trị cố định — **không chép**); Nội dung CK `SDT{{phone}}MEGA`; Thành Tiền `{{sotien}} VND`; khung ảnh "Hoặc thanh toán theo hình thức quét mã QR" (hiển thị "NO IMAGE").
- Câu đỏ: "Sau khi thanh toán thành công, Mega Digital sẽ gửi email cho bạn để xác nhận bạn đã chính thức tham gia cộng đồng!"; nút "Liên hệ Admin".
- Form ẩn: nút ban đầu "Đặt ngay" (frame 017, 07:58) → sửa thành "Đã thanh toán" (frame 021, 08:58).
- Hộp thoại "Cấu hình FORM114" (frame 018–019): "2. TRANG CẢM ƠN" = "Popup mặc định", "Lời nhắn" = "Cảm ơn bạn đã quan tâm!", "Kích hoạt sử dụng Funnel" tắt, "3. MÃ SỰ KIỆN CHUYỂN ĐỔI" = `Purchase`, "Giá trị chuyển đổi" = `8000000`; mục "1. CẤU HÌNH FORM" có ô chọn cấu hình + nút "Thêm mới" (frame 019).

## 6. Website [09:14–09:55] (frame 022–023)

Theo giảng viên:

- Chạy **website** thì làm website thường **đã có sẵn** các sự kiện này [09:19–09:29].
- Nếu **chưa biết cài** thì tìm hiểu thêm **Google Tag Manager** để cài; giảng viên **không hướng dẫn** trong bài này [09:29–09:37]; câu chốt về "cài những tracking event sẽ như thế nào" bị cắt ("Ok bạn") [09:37–09:55] ⚠.
- Frame 023 (09:54) quay lại sơ đồ: Landingpage (3 nhãn) và Website (4 nhãn) như mục 2.1; có nút phát (play) hiện trên sơ đồ (nút nhúng, không có nội dung phát).

## 7. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Chạy chuyển đổi: bắt theo sự kiện trên Pixel vì Pixel cung cấp tracking [00:42–00:54] | Meta Pixel — bắt đầu: mã Pixel được cài vào trang; "Meta Pixel cũng tự động theo dõi một lượt chuyển đổi `PageView` bằng cách gọi hàm `fbq()`". Theo dõi chuyển đổi: sự kiện tiêu chuẩn = "những hành động xác định trước của khách truy cập…" gọi qua `fbq('track', …)` | **Khớp** |
| Vào landing "chạy ngay page view = view content" [03:08–03:36] | Pixel tự gọi `PageView` mỗi lần tải trang (get-started). `ViewContent` là sự kiện riêng: "Một lượt truy cập vào trang web mà bạn quan tâm (ví dụ: trang sản phẩm hoặc trang đích). `ViewContent` sẽ cho bạn biết nếu có người truy cập vào URL của trang web, chứ không cho biết người này xem hay làm gì trên trang đó". Màn hình Pixel Helper cũng liệt kê `PageView` và `ViewContent` thành hai dòng riêng | **Lệch (cách nói)** — `PageView` ≠ `ViewContent`, dù trên landing cả hai cùng bắn khi tải trang. Theo Meta, `ViewContent` là cấp "đã vào trang quan tâm", **không** nói người dùng đã đọc nội dung (giảng viên gọi "người xem nội dung") |
| `ViewContent` + `CompleteRegistration` là 2 sự kiện cần cho landing [01:18–01:46] | `ViewContent` (trang đích); `CompleteRegistration`: "Khi một mẫu đăng ký được hoàn tất. Ví dụ: Một người gửi mẫu đăng ký đã hoàn tất"; thông số `currency`, `value` không bắt buộc | **Khớp** (định nghĩa); Meta không quy định bộ "2 sự kiện cho landing" — đây là lựa chọn của giảng viên |
| Gửi form thu thông tin = `CompleteRegistration`, không chọn `Purchase`/`Payment` [01:48–02:00; 04:44–04:53] | `Purchase`: "Khi giao dịch mua được thực hiện hoặc quy trình thanh toán hoàn tất"; ví dụ "…hoàn tất quy trình mua hàng… và truy cập vào trang cảm ơn hoặc trang xác nhận"; bắt buộc `currency` và `value` | **Khớp** — gửi form ≠ giao dịch mua |
| Meta còn có `Lead` ("Khi một quá trình đăng ký hoàn tất") và `SubmitApplication` ("Khi một người đăng ký sản phẩm, dịch vụ hoặc chương trình…") [không được nhắc trong bài] | Meta Pixel — Tài liệu tham khảo (danh sách sự kiện tiêu chuẩn) | **Bổ sung** — giảng viên chỉ chọn `CompleteRegistration`; Meta cũng có `Lead` cho đăng ký quan tâm. Trên màn hình chỉ thấy giá trị đã chọn `CompleteRegistration`/`Purchase`, **không** thấy toàn bộ danh sách dropdown của trình dựng ⚠ |
| Website có 4 sự kiện: ViewContent, CompleteRegistration, AddToCart, Purchase [02:00–02:34] | `AddToCart`: "Khi một sản phẩm được thêm vào giỏ hàng. Ví dụ: Một người nhấp vào nút thêm vào giỏ hàng" | **Khớp** (định nghĩa); Meta còn nhiều sự kiện khác (`InitiateCheckout`, `AddPaymentInfo`…) — giảng viên không nhắc bài này |
| Click nút → `Clickbutton`, `Clickbutton đăng ký` do landing tự gắn [03:39–04:04] | Tên này không nằm trong danh sách sự kiện tiêu chuẩn của Meta. Theo Meta, nếu sự kiện tiêu chuẩn không phù hợp có thể theo dõi **sự kiện tùy chỉnh** qua `fbq('trackCustom', …)`; tên là chuỗi, không quá 50 ký tự (đã mô tả trong trang "Theo dõi chuyển đổi") | **Bổ sung** — đây là sự kiện tùy chỉnh của trình dựng [INFERENCE]; không đối chiếu được tên cụ thể. `ScrollDepth_*`, `TimeOnPage_*` thấy trên Pixel Helper cũng thuộc dạng tùy chỉnh |
| Mẹo form ẩn "Đã thanh toán" bắn `Purchase` kèm giá [06:13–09:14] | `Purchase` yêu cầu `currency` và `value`; định nghĩa = giao dịch/thanh toán đã hoàn tất (xem dòng trên). Hộp thoại builder chỉ có ô "Giá trị chuyển đổi" (không thấy ô tiền tệ) | **Lệch/Bổ sung** — về kỹ thuật bắn được `Purchase` kèm value, nhưng sự kiện chỉ phản ánh **khách bấm nút**, chưa chắc **giao dịch đã hoàn tất**; tiền tệ chỉ thấy trong ví dụ `fbq` của builder (`currency: "VND"`) ⚠. [INFERENCE] Rủi ro làm Purchase "ảo" làm sai tối ưu; nên đối soát thanh toán |
| Landing builder "cung cấp CAPI nên khá chuẩn" [00:54–01:18] | Không fetch tài liệu CAPI của trình dựng/LadiPage trong bài này | **Không đối chiếu được** ⚠ (ASR không chắc) — xem STTTV 4.5 Bài 09 |
| Website cài bằng Google Tag Manager nếu chưa có sự kiện [09:29–09:37] | Tài liệu Meta fetch được (bắt đầu cài Pixel) mô tả cài mã Pixel trên trang; không có đoạn nào về GTM trong phần đã đọc | **Không đối chiếu được** |
| Phân loại Chuyển đổi / Mess / MIX [00:04–00:42] | Meta không mô tả phân loại "Thuần Ads / Mess / MIX" | **Không đối chiếu được** — khung của giảng viên |

Nguồn: [Meta — Theo dõi chuyển đổi (Meta Pixel)](https://developers.facebook.com/docs/meta-pixel/implementation/conversion-tracking) (HTTP 200, tiếng Việt đọc được: sự kiện tiêu chuẩn, sự kiện tùy chỉnh, `PageView`); [Meta — Tài liệu tham khảo Meta Pixel](https://developers.facebook.com/docs/meta-pixel/reference) (HTTP 200, bảng sự kiện tiêu chuẩn đọc được: `ViewContent`, `CompleteRegistration`, `AddToCart`, `Lead`, `Purchase`, `SubmitApplication`); [Meta — Bắt đầu với Meta Pixel](https://developers.facebook.com/docs/meta-pixel/get-started) (HTTP 200, đọc được: Pixel tự theo dõi `PageView`).

## 8. Nội dung xác nhận hoặc bổ sung từ màn hình

- **Frame 001 (00:20):** sơ đồ "Ads Funnel", mở nhánh Content (MOFU/BOFU) và nhánh "Landingpage" (Content để chạy → TOFU; Landingpage → MOFU->BOFU; "Khuyên mn nên chạy trên website") — lặp Bài 04.
- **Frame 002–003 (02:02–02:48):** cây sự kiện Landingpage/Website như mục 2.1; "Mess (17)", "MIX".
- **Frame 004 (03:02):** hộp thoại xuất bản LadiPage (lời nhắc "Miễn phí cho bạn: LadiGates…", "Gợi ý cho bạn: Các dịch vụ tối ưu Marketing – Sales từ LadiPage và đối tác") [chữ mờ].
- **Frame 005–006 (03:10–03:24):** Meta Pixel Helper — danh sách sự kiện như mục 3 (3 pixel).
- **Frame 007–008 (04:02–04:32):** landing Membership (bảng giá, bộ đếm ưu đãi, timeline) và popup "Thông tin đăng ký".
- **Frame 009, 013 (04:56, 05:54):** "Cấu hình FORM842" — `CompleteRegistration`, giá trị `8000000`.
- **Frame 010 (05:06):** popup form trong trình dựng với thanh công cụ "Thêm Trường", "Lưu Data".
- **Frame 011–012 (05:14–05:30):** website giảng viên (banner khóa học, lưới bài viết) và popup "Form đăng ký nhận tin".
- **Frame 014 (06:14):** sơ đồ Ads Funnel, con trỏ trên `Complete Registration` của nhánh Website.
- **Frame 015–016, 021–022 (06:32–09:20):** trang "Đăng ký thành công" (mục 5.1).
- **Frame 017–020 (07:58–08:44):** form ẩn với nút "Đặt ngay"; hộp thoại "Cấu hình FORM114" (`Purchase`, `8000000`); trường điện thoại với "Giá trị mặc định" `{{phone}}`.
- **Frame 023 (09:54):** sơ đồ Ads Funnel (Landingpage 3 nhãn, Website 4 nhãn).
- **Đã lược, không chép:** ID pixel/dataset trong Pixel Helper, tên miền landing/website/trang cảm ơn, số tài khoản – tên chủ tài khoản – tên ngân hàng của trang thanh toán, URL xuất bản, số điện thoại mẫu của builder, ID tài khoản người dùng. Không thấy token, email, dữ liệu khách hàng thật.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 9. Điểm đã xác minh / cần xem lại

- ASR: "mét" = Mess [00:18–00:36] ⚠; "lên bếp" = LadiPage ⚠; "Sơn API" = CAPI ⚠; "Megadistro/Megalito" = tên thương hiệu của giảng viên ⚠; "Ampere" = LadiPage ⚠; "Pixel Happer" = Pixel Helper; "Clickbutton" ⚠ tên sự kiện click không thấy trên khung hình; "đoạn thanh toán" = "đã thanh toán"? ⚠; "Form Submit" = cách gọi của giảng viên, không phải sự kiện chuẩn Meta ⚠.
- ⚠ Đoạn [00:54–01:35]: câu nói rời rạc; ý "landing builder cung cấp CAPI nên chuẩn" và "Membership/thanh toán trước dùng thêm Purchase" suy từ mảnh ASR.
- ⚠ [06:55–07:14; 08:25–08:50]: giải thích vì sao phải ẩn trường và truyền tham số bị ASR cụt; mô tả ở mục 5 là ghép từ lời nói + màn hình (frame 017, 020).
- ⚠ Giá trị chuyển đổi hiện trên màn hình `8000000` (frame 009/013/019); frame 018 đang gõ nên hiển thị `800000`; số này là dữ liệu nhập demo, chưa rõ là giá thật hay mẫu.
- ⚠ Chưa thấy trên video: danh sách đầy đủ sự kiện trong dropdown "Mã chuyển đổi Facebook / TikTok / GA"; tiền tệ gửi kèm khi chọn `Purchase`; xác nhận bằng Events Manager/Test Events rằng `CompleteRegistration`/`Purchase` thực sự về dataset (chỉ demo Pixel Helper cho `ViewContent`/`PageView`).
- ⚠ Rủi ro của mẹo "Đã thanh toán": ai bấm cũng bắn `Purchase` kèm giá cố định → có thể lệch số mua thực; giảng viên không đề cập cách đối soát.
- Ngoài phạm vi bài: chọn sự kiện chuyển đổi khi tạo chiến dịch, deduplication Pixel/CAPI, chuẩn hoá dữ liệu (STTTV 4.5 Bài 09, 10, 12); cài sự kiện trên website bằng GTM (giảng viên không hướng dẫn).
