# Bài 16 — Super Ads: Tools đẩy dataset chuyển đổi landingpage chuẩn (Phần 1)

> STTTv4 bài 46 dùng **cùng video** với Super Ads v1 Bài 16 (mã video Bunny `a9954ffc-3be2-4a7d-9928-a457f910e95c`). Nội dung dưới đây chép từ [ghi chú Super Ads](../../super-ads-v1/notes/bai-16-tools-day-dataset-chuyen-doi-landingpage-chuan-p1.md); timestamp giữ nguyên.

> Nguồn: `Bài 16 Super Ads – Tools đẩy dataset chuyển đổi landingpage chuẩn P1.mp4` (10:42). Transcript: `transcripts/bai-46.md`. Ảnh màn hình: `frames/bai-46/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Meta:** = đối chiếu tài liệu chính thức của Meta. Khi lời giảng/slide khác tài liệu Meta, **lấy Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.

## 1. Tóm tắt

- Giới thiệu bộ tool **đồng bộ dataset cho chạy chuyển đổi trên landing page**: **2 template landing page** + **1 template Google Sheet** có **Apps Script tự động xử lý** [00:03–00:59].
- Landing có **3 trường ẩn `fbp`, `fbc`, `user_agent`**; dữ liệu form đổ về Google Sheet. Sale chốt được đơn thì điền **money** và đổi **status** sang **"mua hàng"** → tool tự lấy IP, tra city/zipcode/country, **đẩy lên dataset**, ghi **`fbtrace_id`** vào sheet [00:59–07:55].
- Người chỉ để lại form thì là **hoàn tất đăng ký**, không phải mua hàng [01:25–01:38].
- Sheet **"dataset"** khai báo **nhiều dataset ID + token** (đẩy "không giới hạn"), chọn **version** Graph API, bật/tắt từng dataset; cần **access token của ipinfo.io** (free ~50k request/tháng) [07:55–10:29].
- Video sau: cách clone template và setup [10:29–10:41].

## 2. Sơ đồ "Tools đồng bộ dataset chạy chuyển đổi Facebook với Landingpage" (frame 001–002)

```mermaid
flowchart LR
  LP["2 cái template landingpage chuẩn"] --> GS["template google sheet"]
  GS --> XL{"Tự động xử lý"}
  XL -->|"mua hàng"| SD["Sync Dataset"]
```

Chân trang các màn hình: **"Tools by: giapducthang.com | noti.edu.vn | noti.education"**.

## 3. Hai template landing page [01:38–05:44] (frame 003–005)

- Giảng viên đăng bài trên Facebook (nick phụ) chứa **2 link demo** để thử [01:38–02:20].
- **Link "demo 1"**: khi bấm, trang **kiểm tra thông tin rồi gắn `fbp`, `fbc`, `user_agent` lên URL**, **redirect** lại link đó và **nạp thẳng vào form** [02:20–02:55].
- **Link "demo 2"**: không redirect, chỉ có **`fbclid`** (mã click của Facebook) trên link có gắn pixel; một **script** tự lấy dữ liệu và truyền vào form [02:55–03:28].
- Hai cách đều dùng được. Theo giảng viên, demo 2 chạy script tự điền form **có thể bị coi là spam hoặc dính chính sách bảo mật** của Facebook nên giảng viên **ít dùng**; giảng viên thường dùng cách **redirect** (load trong ~1 giây) [03:28–03:58].
- Form mẫu "Form điền thông tin" (frame 004–005): Họ và Tên, Số điện thoại, Địa chỉ, Tỉnh/thành, Quận/huyện, Phường/xã, Sản phẩm, **fbp**, **fbc**, **user_agent**, nút "KÍCH HOẠT".
- **Giữ nguyên tên 3 trường `fbp`, `fbc`, `user_agent`** (trên cả 2 template) vì tool dùng các tham số này để bắn chính xác; các trường khác tuỳ chỉnh thoải mái [04:22–04:56].
- Khi xuất bản cho khách thì **ẩn 3 trường này** trên **cả trình duyệt di động và máy tính**; khách chỉ điền các trường hiển thị, 3 trường kia truyền ngầm về Google Sheet [04:56–05:34].

## 4. Template Google Sheet "Tools dataset chuyển đổi" [05:44–07:55] (frame 006–012, 015, 021, 023)

### 4.1. Sheet "LadiPage" — cột dữ liệu

| Nhóm | Cột (chữ trên sheet) |
|---|---|
| Dữ liệu từ landing (trước cột "form") | thời gian, name, phone, địa chỉ, thành phố, quận huyện, phường xã, quốc gia, sản phẩm, **fbp**, **fbc**, **user_agent**, link landingpage |
| Phần sau (tool + sale) | ip, form, **money**, city, zipcode, country, **status**, fbtrace_id_1 … fbtrace_id_8 (tô đỏ) |

- Tên khách để cột **`name`**, số điện thoại **`phone`**; **`fbc`, `fbp`, `user_agent`** là ba trường ẩn truyền về [06:38–06:53].
- **Các cột tô vàng** là **bắt buộc có dữ liệu đúng định dạng** [06:53–07:01].
- **IP**: dữ liệu từ landing đổ về mặc định đã có IP [07:03–07:09].
- **money**: đơn phải có giá trị mới truyền lên; sale gọi điện chốt xong thì **điền giá trị** (ví dụ 450.000), các cột còn lại không cần điền [07:09–07:30].
- Đổi **status** từ bình thường sang **"mua hàng"** → tool **tự quét thông tin**, điền **city/zipcode/country** (ví dụ `hanoi`, `10000`, `vn`) và **đẩy lên dataset**; cột **`fbtrace_id_1`** có giá trị nghĩa là **upload thành công** [07:30–07:55].

### 4.2. Sheet "dataset" — cấu hình dataset [07:55–09:13] (frame 013–017, 022)

| Cột | Ý nghĩa |
|---|---|
| stt | số thứ tự |
| id_dataset | ID dataset |
| token_dataset | token dataset |
| version | phiên bản Graph API — chọn **v20.0, v21.0 hoặc v19** (ô tô xanh) |
| status_dataset | **on/off** — dataset bật **on** mới chạy |
| (cột G) | link **ipinfo.io** + access token |

- Có bao nhiêu dataset thì điền hết, **đẩy không giới hạn**; **Apps Script** tự đẩy [08:00–08:15].
- Demo: bật **on** một dataset → đổi status sang mua hàng → chạy ngay; xoá và up lại để thử [08:28–09:09].

### 4.3. Access token ipinfo.io [09:13–10:29] (frame 016–020)
- Tool tra **thông tin từ địa chỉ IP** qua **ipinfo.io** (giảng viên dùng kiểu này từ ~2021) [09:13–09:33].
- Đăng ký tài khoản ipinfo → trang tài khoản có **ACCESS TOKEN** → copy, dán vào sheet; có token mới chạy [09:33–09:57].
- Gói free: khoảng **50k request/tháng** (mỗi lần gửi tính 1 request); dùng hết thì tạo tài khoản khác và thay token [09:57–10:26].

## 5. Lưu ý

- Form để lại số điện thoại → **hoàn tất đăng ký**; chỉ đơn **sale chốt** mới thành **mua hàng** [01:25–01:38; 07:09–07:55].
- Không sửa tên trường `fbp`, `fbc`, `user_agent`; nhớ **ẩn** chúng trên cả mobile và desktop [04:22–05:34].
- Video sau hướng dẫn **clone template** và setup [10:29–10:41].

## 6. Meta (chuẩn)

| Điểm trong bài | Tài liệu Meta | Kết luận |
|---|---|---|
| Form → hoàn tất đăng ký; chỉ đơn chốt → mua hàng | `Lead`/`CompleteRegistration` = gửi thông tin/đăng ký; `Purchase` = mua hàng hoàn tất | **Khớp** |
| Trường ẩn `fbp`, `fbc`, `user_agent` lấy từ trình duyệt thật; IP từ landing | `fbc` (cookie `_fbc` hoặc tạo từ `fbclid`), `fbp` (cookie `_fbp`) **không băm**; `client_ip_address` phải là IP thật; `client_user_agent` **bắt buộc** với sự kiện website | **Khớp** — đây là dữ liệu thật, đúng hướng |
| Sự kiện website gửi lên | Sự kiện website qua Conversions API **bắt buộc `event_source_url`** | Sheet đã có cột **link landingpage** — cần đảm bảo tool gửi trường này |
| Đơn **sale gọi điện chốt** gửi như sự kiện website | `action_source` phải đúng nơi chuyển đổi xảy ra; `phone_call` = "chuyển đổi qua điện thoại" | Nếu đơn được **chốt qua điện thoại** thì nhãn đúng là `phone_call`; nếu khách đặt mua ngay trên landing thì `website` |
| Bắn khi sale đổi status (có thể sau nhiều ngày) | `event_time` = lúc sự kiện thật xảy ra, sớm hơn lúc gửi **tối đa 7 ngày** | Đổi status trong vòng 7 ngày; `event_time` là lúc chốt đơn |
| `city`/`zipcode`/`country` tra từ **IP qua ipinfo** | `ct`, `zp`, `country` là **thông tin khách hàng** (chuẩn hoá: chữ thường, không khoảng trắng/gạch) | Vị trí suy từ IP không phải địa chỉ khách khai; form đã có Tỉnh/thành — dùng địa chỉ khách điền (chuẩn hoá) chính xác hơn |
| `phone` | `ph`: bỏ số 0 đầu, **có mã quốc gia** (`84…`) | Sheet lưu dạng `0<9 số>` — phải chuẩn hoá trước khi băm (xem Bài 08 mục 8) |
| Đẩy **cùng sự kiện lên nhiều dataset** "không giới hạn" | Chỉ được gửi dữ liệu doanh nghiệp **có quyền chia sẻ** (Meta Business Tools Terms) | Hợp lệ khi các dataset đều thuộc/được doanh nghiệp cho phép; cùng một đơn ở nhiều dataset sẽ được **đếm ở nhiều nơi** |
| Sheet chứa **nhiều token dataset** | Token cho phép gửi sự kiện vào dataset; Meta nhắc lưu ở nơi an toàn | Giới hạn người được xem sheet; video có lộ token trên màn hình (notes không chép) |
| Version **v19/v20/v21** | Graph API có vòng đời phiên bản | Dùng phiên bản còn được hỗ trợ ở thời điểm triển khai |

Nguồn: [Meta — Server event parameters (`event_time`, `action_source`, `event_source_url`)](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event); [Meta — Customer information parameters (`fbc`, `fbp`, `client_ip_address`, `client_user_agent`, `ph`, `ct`, `zp`, `country`)](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/customer-information-parameters); [Meta — Pixel standard events reference](https://developers.facebook.com/documentation/meta-pixel/reference); [Meta — Conversions API for Business Messaging (dữ liệu có quyền chia sẻ)](https://developers.facebook.com/documentation/ads-commerce/conversions-api/business-messaging).

## 7. Nội dung xác nhận hoặc bổ sung từ màn hình

- Sơ đồ và chân trang "Tools by: …" (mục 2).
- Form mẫu landing, editor LadiPage, cột Google Sheet "Tools dataset chuyển đổi" (sheet "LadiPage" và "dataset"), trang ipinfo.io — chỉ có trên màn hình.
- Video hiện **danh sách khoảng 24 dataset ID kèm token** và access token ipinfo — **không chép vào notes**.
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 8. Điểm đã xác minh / cần xem lại

- "xe của bạn" [01:01] = sale của bạn; "xin ra xét", "là xét" = dataset.
- "user angle", "user anh" = `user_agent`; "mp3pc", "yêu" [04:28] ⚠ — có thể là "fbp, fbc, user_agent".
- "để mua một", "để mua hai" [02:08–04:22] = **demo 1**, **demo 2**.
- "direct" = redirect; "Google ship" = Google Sheet.
- "mpj1", "fbj" [06:17; 07:49] = `fbtrace_id_1`.
- "Vision" [08:15] = version; "Startup Dataset" [08:26] = `status_dataset`.
- "ip.info", "xét tu cường", "asset token" [09:18–10:21] = **ipinfo.io**, access token.
- "Starter" [06:17] ⚠ — có thể là "status".
- "điểm cái phòng… hoàn tất đăng ký" [01:32] ⚠ — có thể là "điền cái form".
