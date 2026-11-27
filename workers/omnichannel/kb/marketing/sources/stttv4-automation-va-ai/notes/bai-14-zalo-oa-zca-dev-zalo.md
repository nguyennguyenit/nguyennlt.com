# Bài 14 — STTTv4: Zalo OA – ZCA – Dev Zalo

> Nguồn: `videos/Bài 14 STTTv4 – Zalo OA – ZCA – Dev Zalo.mp4` (10:44). Transcript: `transcripts/bai-14.md`. Ảnh màn hình: `frames/bai-14/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của công cụ (n8n, Zalo OA/ZNS, Meta), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Tiếp nối [Bài 12](bai-12-gioi-thieu-zalo-oa-zns.md) (vì sao tự làm ZNS) và [Bài 13](bai-13-api-zalo-oa-zns.md) (API ZNS lưu token).

## 1. Tóm tắt

- Ba thứ cần có để gửi ZNS: **Zalo OA đã xác minh tích vàng**, **Zalo Cloud Account (ZCA)** và **ứng dụng trên Zalo for Developers (App dev Zalo)** [00:02–00:45].
- **ZCA** là cổng thanh toán: chứa phương thức thanh toán, **liên kết OA với app**, trả **gói cước OA** và **phí tin ZNS** (thấp nhất ~**200đ/tin**) [00:28–01:40].
- **App dev Zalo** dùng để lấy **access token** gửi ZNS [00:40–00:47].
- Tên OA phải **trùng tên trên giấy phép kinh doanh**; hồ sơ tích vàng gồm **giấy phép kinh doanh + căn cước người đứng tên** [02:13–03:43].
- Ba trang **oa.zalo.me**, **zalo.cloud**, **developers.zalo.me** phải đăng nhập **cùng một nick Zalo** [05:19–05:31].
- Lấy **access token + refresh token** ở **Công cụ → API Explorer** của Zalo for Developers, điền vào request **Add + Update Token** của API ZNS (Bài 13) → "Thêm mới thành công"; mỗi **app ID chỉ thêm được một lần** [07:24–10:08].

## 2. Sơ đồ trên Lark (frame 001, 004–005, chép nguyên văn các ô)

```mermaid
flowchart LR
  OA["Zalo OA"] --> XM["Xác minh tích vàng"]
  XM --> GT["Giấy tờ"]
  GT --> TEN["Tên Zalo OA trùng với tên trên giấy phép kinh doanh"]
  TEN --> OA
  XM --> ZNS["Gửi ZNS"]
  ZCA["Zalo Cloud Account ZCA"] --> TT["Cổng thanh toán"]
  TT --> ZNS
  TT --> OA
  APP["App dev Zalo"] --> AT["Accesss Token"]
  AT --> ZNS
  OA <-->|"liên kết"| ZCA
  ZCA <-->|"liên kết"| APP
```

(Chính tả "Accesss Token" giữ nguyên như màn hình.)

## 3. Các bước

### 3.1. Tạo và xác minh Zalo OA [01:40–03:43] (frame 002–003)
- Vào **oa.zalo.me** (trang "Kết nối và tương tác với người dùng Zalo"), đăng nhập **Zalo chính chủ** → **Tạo Official Account** [01:40–02:08].
- Theo giảng viên: doanh nghiệp nên **tự tạo và giữ tài sản này**, sau đó phân quyền cho nhân viên [01:53–02:06].
- Form **"Tạo tài khoản OA Doanh nghiệp"** (bước Đăng ký → Khai báo thông tin → Xác thực): Danh mục hoạt động, Tên Official Account, Thông tin giới thiệu, Địa chỉ doanh nghiệp, Ảnh đại diện (240x240), Ảnh bìa (320x180) (frame 003).
- **Tên OA phải trùng tên trên giấy phép kinh doanh / hộ kinh doanh**; muốn tên OA đẹp thì tên doanh nghiệp trên giấy tờ phải đẹp — lỗi nhiều người gặp [02:27–03:11].
- Xin tạo và được duyệt là hai bước; duyệt xong mới upload giấy tờ xác minh: **giấy phép kinh doanh** + **căn cước người đứng tên** [03:11–03:31].

### 3.2. Zalo Cloud Account (ZCA) [03:43–04:21; 05:49–07:21] (frame 006–007, 010–017)
- Vào **zalo.cloud**, đăng nhập bằng Zalo; menu: Chi tiêu (Tổng quan, Chi tiêu ZNS, Chi tiêu OA), Công cụ (Dịch vụ ZNS, Dịch vụ OA), Giao dịch (Lịch sử giao dịch), Cài đặt (Thông tin tài khoản, Quản lý tài sản, Quản lý thành viên, Quản lý thông báo) [03:43–04:21].
- **Cài đặt → Quản lý tài sản**: tab **Liên kết ứng dụng** ("Tài khoản ZCA cần liên kết với ứng dụng để ủy quyền sử dụng các tính năng trả phí. Để liên kết ứng dụng, bạn cần có quyền Quản trị viên của ứng dụng đó.") và tab **Liên kết OA** ("Tài khoản ZCA cần liên kết với Official Account (OA) để ủy quyền sử dụng các tính năng trả phí. Để liên kết OA, bạn cần có quyền Quản trị viên của OA đó.") → bấm **Liên kết** [05:51–06:37].
- **Nạp tiền** vào ZCA để thanh toán gói OA và tin ZNS; hình thức **chuyển khoản** (có QR) [06:35–07:21].
- **Bảng giá dịch vụ OA** (Dành cho OA đã xác thực, frame 015, chép nguyên văn, kỳ 6 tháng):

| Gói | Giá | Quyền lợi |
|---|---|---|
| Nâng cao | 99.000 đ/tháng (594.000đ/6 tháng) | Tương tác cơ bản và nâng cao; Có sẵn 2.000 tin Tư vấn ngoài khung; Khách hàng nhận 4 tin Truyền thông/tháng; 5 tổng đài viên; 15 lượt xuất bản nội dung; Có thể gia hạn và mua lại |
| Premium (Phổ biến nhất) | 399.000 đ/tháng (2.394.000đ/6 tháng) | Tương tác cơ bản và nâng cao; Có sẵn 9.000 tin Tư vấn ngoài khung; Khách hàng nhận 4 tin Truyền thông/tháng; 10 tổng đài viên; 30 lượt xuất bản nội dung; Có thể gia hạn và mua lại; Ưu tiên trải nghiệm tính năng mới |

- Theo giảng viên: có gói dùng thử 1 tháng (~10 nghìn ⚠), nhưng nên mua **6 tháng hoặc 1 năm** (1 năm tiết kiệm 10%); tiền gói trừ thẳng vào số dư ZCA [06:42–07:06].

### 3.3. App trên Zalo for Developers [04:21–05:47] (frame 008–009)
- Vào **developers.zalo.me** → **Tạo ID ứng dụng mới**: Tên hiển thị (demo "Demo STTTv4"), Danh mục (Mua sắm — chọn tùy), Mô tả (**tối thiểu 20 ký tự**) → Tạo ứng dụng [04:21–05:17].
- Trang **Thông tin ứng dụng**: ID ứng dụng, Khóa bí mật của ứng dụng, Điện thoại liên hệ, Email liên hệ, Danh mục, Mô tả; công tắc **Chưa kích hoạt** → điền số điện thoại, thông tin rồi **kích hoạt** [05:33–05:49].
- **Ba trang (oa.zalo.me, zalo.cloud, developers.zalo.me) phải dùng chung một nick Zalo** [05:19–05:31].

### 3.4. Lấy token và thêm vào API ZNS [07:21–10:08] (frame 018–025)
- Trên Postman, request **Add + Update Token** (Bài 13): điền `order_id` (mã đơn khoá học), `tracking_id` (điền hoặc không), `event` = `add_token`, `appid` (**ID ứng dụng**), `secret_key` (**khóa bí mật** của app) [07:24–08:11].
- **Zalo for Developers → Công cụ → API Explorer → Lấy Access Token**: Loại access token **OA Access Token**, chọn ứng dụng, chọn **OA** → liên kết, đồng ý cấp quyền → nhận **Access token** và **Refresh token** → copy dán vào Postman [08:11–09:13].
- Lần đầu gửi khi thông tin đã có trên hệ thống thì trả lỗi (frame 018):

```json
{
  "error": -2,
  "message": "Fail",
  "ketqua": "Thông tin bạn nhập đã tồn tại trên hệ thống. Nếu cần cập nhật token thì bạn vui lòng dùng event là update nhé.",
  "tracking_id": "12345678",
  "copyright": "giapducthang.com - noti.education - course stttv4"
}
```

- **Kiểm tra kỹ trước khi gửi**: mỗi tài khoản (phân biệt theo **app ID**) chỉ **thêm được một lần** [09:23–09:39].
- Gửi thành công: `"error": 0, "message": "Success", "ketqua": "Thêm mới thành công"` (frame 024–025) [09:51–09:59].
- Sau đó hệ thống **tự lấy token**; khi gửi chỉ cần gọi API **Get Token** (hướng dẫn ở bài sau) [09:59–10:33].

## 4. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Cần 3 thứ: Zalo OA, ZCA (cổng thanh toán, liên kết OA–app), App dev Zalo (lấy access token) | Zalo Business Solutions — Giới thiệu ZBS Template Message: cần **3 tài khoản**: **Tài khoản ZBS** (tạo mẫu, quản lý số dư, chi tiêu, báo cáo), **Zalo OA** (tên người gửi), **Ứng dụng (AppID)** (đại diện một/nhiều OA gửi tin qua API); liên kết AppID và OA vào tài khoản ZBS, rồi **ủy quyền ứng dụng cho OA** | **Khớp**; tên **ZCA/Zalo Cloud Account** trong video nay tương ứng **tài khoản ZBS** (Zalo Business Solutions) |
| Phí tin ZNS ~200đ/tin, trừ vào số dư nạp trước | ZBS: chi phí gửi tin **trừ vào số dư tài khoản ZBS**, phải **nạp tiền trước**; đơn giá "Các loại còn lại" 200đ (xem Bài 12 mục 4) | **Khớp** |
| Gửi ZNS phải qua API | ZBS có 2 cách: **Gửi qua API** và **Gửi theo chiến dịch** (tải file Excel lên tài khoản ZBS, **không cần lập trình**) | Bổ sung: không có đội kỹ thuật vẫn gửi được bằng chiến dịch |
| Template phải duyệt | ZBS: mọi mẫu **kiểm duyệt trước khi gửi**, xử lý khoảng **2–3 ngày làm việc**; hạn mức gửi phụ thuộc **chất lượng gửi tin** của OA | **Khớp**; thêm thông tin thời gian duyệt và hạn mức |
| Access token lấy từ API Explorer | Zalo For Developers: Access Token OA hiệu lực **25 giờ**, đi kèm Refresh Token (xem [Bài 13 mục 4](bai-13-api-zalo-oa-zns.md)) | **Khớp** |
| Bắt buộc OA **tích vàng** và trả **gói cước OA** mới gửi được ZNS | Trang bảng giá OA trên màn hình ghi "Dành cho OA đã xác thực" | ⚠ Chưa tìm được câu chính thức nói rõ điều kiện gói OA để gửi ZBS Template; kiểm tra lại trên trang ZBS trước khi mua gói |

Nguồn: [Zalo Business Solutions — Giới thiệu ZBS Template Message](https://zalo.solutions/business-message/guidelines/intro); [ZBS — Bảng giá](https://zalo.solutions/business-message/pricing); [Zalo For Developers — Xác thực và ủy quyền cho Ứng dụng](https://developers.zalo.me/docs/official-account/bat-dau/xac-thuc-va-uy-quyen-cho-ung-dung-new).

## 5. Nội dung xác nhận hoặc bổ sung từ màn hình

- Sơ đồ Lark (mục 2), form tạo OA, menu ZCA và hai tab Quản lý tài sản, bảng giá OA, trang tạo app, form Lấy Access Token, các response JSON — chỉ có trên màn hình.
- **Không chép:** tên/ID OA và ứng dụng thật, ID tài khoản ZCA và số dư, số tài khoản/QR nạp tiền, `appid`, `secret_key`, `access_token`, `refresh_token`, URL webhook, `order_id`.
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 6. Điểm đã xác minh / cần xem lại

- "Zalo A", "Zaloa", "Zalo hoa" = Zalo OA; "appdev", "áp đét", "ghép mới" = app dev (ứng dụng) Zalo.
- "asset token", "áp sách tôi cần", "túc cần" = access token; "phép tôi cần" = refresh token; "hát ai đi", "hát ký" = app ID, secret key.
- "Zalo Cloud Cloud" = Zalo Cloud Account; "lập tiền" = nạp tiền; "lặp đập" [07:15] ⚠.
- "kéo đoái đi… đơn hàng ở trên viettel" [07:39] ⚠ = order ID (mã đơn hàng khoá học); "gái ghét" [10:08] = Get (Token).
- "demo sppp4" = demo STTTv4; "tài sản" [01:40] = tài khoản (số dư).
- ⚠ Giá gói dùng thử 1 tháng "mười nghìn" [06:47] — không thấy trên màn hình.
