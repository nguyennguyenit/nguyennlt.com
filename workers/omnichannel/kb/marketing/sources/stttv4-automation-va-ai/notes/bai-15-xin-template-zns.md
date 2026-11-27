# Bài 15 — STTTv4: Xin Template ZNS

> Nguồn: `videos/Bài 15 STTTv4 – Xin Template ZNS.mp4` (11:28). Transcript: `transcripts/bai-15.md`. Ảnh màn hình: `frames/bai-15/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của công cụ (n8n, Zalo OA/ZNS, Meta), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Tiếp nối [Bài 14](bai-14-zalo-oa-zca-dev-zalo.md) (OA, ZCA, app) và [Bài 13](bai-13-api-zalo-oa-zns.md) (API token).

## 1. Tóm tắt

- Sau khi liên kết xong OA/ZCA/app, bước tiếp theo là **tạo template ZNS** trong **Zalo Cloud → Dịch vụ ZNS → Quản lý mẫu ZNS → Tạo mẫu ZNS** [00:03–00:37].
- Ba bước tạo mẫu: **Thông tin chung** → **Khai báo nội dung** → **Gửi duyệt** [00:37–08:32].
- Trước khi xin phải **quy hoạch** bộ template: nhóm **ZNS đơn hàng**, **ZNS chăm sóc sau mua**, **ZNS upsale** [01:20–05:10].
- **Đặt tên tham số giống nhau** trên mọi template (vd `name`, `order_code`, `status`, `phone`) để sau này setup automation dễ [08:20–09:05].
- Cách gửi thật hướng dẫn ở phần **Automation No Code** [09:44–09:58].
- Kinh nghiệm duyệt: **ghi chú kỹ cho kiểm duyệt viên** (dùng làm gì, gửi khi nào), có link thì gửi **link demo**; Zalo **duyệt bằng tay**, kiểm rất kỹ [10:22–11:18].

## 2. Quy hoạch template (mind map Lark, frame 007–008, 014, chép nguyên văn)

```mermaid
flowchart LR
  DH["ZNS đơn hàng"] --> A1["Xác nhận lên đơn"]
  A1 --> A2["Thanh toán"]
  DH --> B1["Thông gửi hàng"]
  DH --> C1["Thông báo đã nhận được hàng"]
  DH --> D1["Đánh giá sản phẩm dịch vụ"]
  CS["ZNS chăm sóc sau mua"] --> E1["Hướng dẫn vệ sinh chăm sóc sản phẩm"]
  E1 --> E2["Gửi sau mua hàng 1 tháng"]
  CS --> F1["Nhắc nhở chăm sóc sau mua"]
  F1 --> F2["sau 1 tháng gửi 1 lần"]
  UP["ZNS upsale"] --> G1["Mỗi 1 camp thì xin lại 1 lần"]
```

(Chính tả giữ nguyên: "Thông gửi hàng".)

- **ZNS đơn hàng**: xác nhận lên đơn → thanh toán (với bên thu tiền trước), thông báo gửi hàng, thông báo đã nhận được hàng, đánh giá sản phẩm/dịch vụ — "những cái cơ bản" [01:36–02:53].
- **ZNS chăm sóc sau mua**: hướng dẫn vệ sinh/chăm sóc sản phẩm (đồ điện tử, trang sức, sản phẩm đắt tiền) gửi **sau mua 1 tháng**; nhắc nhở chăm sóc **mỗi tháng 1 lần** [02:53–04:12].
- **ZNS upsell**: theo giảng viên, **mỗi campaign xin lại một lần** [04:30–04:57].
- Liệt kê hết nhu cầu rồi mới lên nội dung; làm thành **một hệ thống** — demo từ một bộ giảng viên setup cho **bên bán trang sức** [04:57–05:23].

## 3. Tạo mẫu ZNS trên Zalo Cloud

### 3.1. Danh sách mẫu [00:13–00:37] (frame 003)
- **Quản lý mẫu ZNS → Danh sách mẫu ZNS**, có bộ lọc: **Lọc theo trạng thái** (Tất cả, Nháp, Đang duyệt, Đã duyệt, Bị từ chối, Bị khóa), **Lọc theo loại mẫu ZNS** (ZNS tuỳ chỉnh, ZNS OTP, ZNS đánh giá dịch vụ, ZNS yêu cầu thanh toán, ZNS Voucher), **Lọc theo mục đích CSKH** (Giao dịch, Chăm sóc khách hàng, Hậu mãi).
- Ví dụ trên màn hình: "Xác nhận giao hàng thành công" — **Đã duyệt**; "FLASHSALE 2/3/4" — **Bị từ chối**; "FLASHSALE 1" — **Đã duyệt**.

### 3.2. Bước 1 — Thông tin chung [00:37–00:53] (frame 004)
- **Tên mẫu ZNS** (demo "DemoSttv4"), **Chọn ứng dụng bạn muốn dùng để gửi ZNS**, **Chọn OA bạn muốn dùng để gửi ZNS** → Tiếp tục.
- Gợi ý bên phải: "Bạn sẽ cần liên kết ứng dụng và OA của doanh nghiệp để bắt đầu gửi tin ZNS", "Đặt tên mẫu ZNS giúp bạn quản lý các mẫu đã tạo thuận tiện hơn".

### 3.3. Bước 2 — Khai báo nội dung [00:53–07:44] (frame 005–012)
- Có thể chọn **Thư viện mẫu ZNS** (tab Thương mại điện tử, Sức khoẻ y tế, Giáo dục, Dịch vụ làm đẹp; vd Xác nhận đơn hàng, Xác nhận thanh toán, Thông báo giao hàng, Chăm sóc thu thập ý kiến, Chương trình khuyến mãi, Tích lũy điểm thưởng) hoặc tự soạn [00:53–01:03].
- **Chọn loại ZNS** (màn hình, giá "Từ"): ZNS tuỳ chỉnh **200đ/ZNS**; ZNS xác thực **300đ**; ZNS đánh giá dịch vụ **200đ**; ZNS yêu cầu thanh toán **300đ**; ZNS Voucher **300đ** (mới). Theo giảng viên đây là **mức phí rẻ nhất** mỗi tin [01:03–01:20].
- **Chọn mục đích gửi ZNS**: Cấp độ 1 — Giao dịch; Cấp độ 2 — Chăm sóc khách hàng; Cấp độ 3 — Hậu mãi (frame 006).
- **Logo, hình ảnh**: tải logo đúng **quy chuẩn kích thước** (giao diện sáng/tối), sai chuẩn sẽ không lên [05:23–05:35].
- **Nội dung ZNS** với preview bên phải; demo template **xác nhận đơn hàng** (frame 009–012):
  - Tiêu đề: `Xin chào <name>,`
  - Văn bản: `Cảm ơn bạn đã mua sản phẩm <product_name> tại cửa hàng chúng tôi.`
  - Văn bản: `Chúng tôi đã lên đơn cho bạn rồi ạ. Dưới đây là thông tin đơn hàng của bạn:`
  - **Bảng**:

| Tiêu đề | Nội dung |
|---|---|
| Mã đơn hàng | `<order_code>` |
| Trạng thái đơn hàng | `<status>` |
| Họ tên người nhận | `<name>` |
| SĐT | `<phone>` |

- Các chuỗi trong **ngoặc nhọn** `< >` là **biến** truyền vào khi gửi [06:09–06:23; 07:32–07:37].
- Chi phí dự kiến hiển thị: **ZNS tuỳ chỉnh 200 VNĐ — Chi phí dự kiến 200 VNĐ/ZNS**.

### 3.4. Bước 3 — Gửi duyệt [07:44–08:32] (frame 013)
- **Tham số**: với mỗi biến chọn **Cài đặt kỹ thuật** (vd `product_name` → *Tên sản phẩm / Thương hiệu (200)*; `name`, `order_code`… → *Tên khách hàng (30)*) và điền **Nội dung tham số** ví dụ [07:51–08:14].
- Theo giảng viên: biến tên sản phẩm chọn loại **dài nhất** [07:51–08:01].
- **Ghi chú cho kiểm duyệt**: ghi mục đích xin template; tích "Tôi đã đọc và đồng ý với Điều khoản và Chính sách sử dụng của Zalo Cloud" → **Hoàn thành** [08:14–08:20].

## 4. Đặt tên tham số thống nhất [08:20–10:22] (frame 014–019)
- Mỗi template có nhiều biến; một bộ có thể ~10 template → **tham số phải đặt tên giống nhau** trên mọi template để về sau setup dễ, thuận tiện [08:28–09:05].
- Ví dụ thực tế: **Chi tiết mẫu ZNS** có bảng Tham số (Tên tham số / Cài đặt kỹ thuật / Loại dữ liệu / Nội dung tham số: `<name>` Tên khách hàng (30) string; `<orderId>` Mã số (30) string; `<date>` Thời gian (20) date; `<status>` Trạng thái giao dịch (30) string) và **Mẫu code ví dụ** JSON — dùng chính mẫu code này để gửi [09:16–09:37] (frame 017).
- Thông tin mẫu: Đơn giá chuẩn **200 đ/ZNS**, Mục đích gửi ZNS **Giao dịch**, **Ztime (s) 7200**.
- Request **Gửi ZNS** trong collection Postman "API ZNS" (frame 018, body raw JSON):

```json
{
  "phone": "{{phone84}}",
  "template_id": "{{template_id}}",
  "template_data":
  {
    "name": "{{name}}",
    "orderId": "{{orderId}}",
    "phone": "{{phone}}",
    "totalmoney": {{totalmoney}},
    "date": "{{date}}",
    "address": "{{address}}",
    "status": "{{status}}"
  },
  "tracking_id": "{{tracking_id}}"
}
```

- Gửi thật phải dùng **tool automation** — hướng dẫn ở phần **Automation No Code** ("phần 4, phần 5") [09:37–09:58].
- Quy hoạch thông tin và tham số về **một chuẩn** để dùng lâu dài và dễ xử lý khi lỗi [09:58–10:22].

## 5. Kinh nghiệm để template được duyệt [10:22–11:18] (frame 021–022)
- Ví dụ template đã duyệt "**Offline - TCBC - Checkin thành công**" (ZNS văn bản, mục đích Giao dịch, có nút "Thông tin trong Offline TCBC4").
- **Ghi chú cho kiểm duyệt viên** kỹ: template gửi như thế nào, **khi nào** gửi [10:47–10:59].
- Template có **link** thì gửi kèm **link demo** trong ghi chú (ví dụ màn hình: "Link trong CTA: … Link đăng ký even: …") [10:59–11:09].
- Theo giảng viên: đội Zalo **kiểm duyệt bằng tay** nên check rất kỹ [11:12–11:18].

## 6. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Đội Zalo duyệt template bằng tay, kiểm kỹ | ZBS: mọi mẫu **kiểm duyệt trước khi gửi**, xử lý khoảng **2–3 ngày làm việc** | **Khớp**; tính trước thời gian duyệt khi lên campaign |
| Giá theo loại ZNS (200đ tuỳ chỉnh, 300đ xác thực/thanh toán/voucher) | Bảng giá ZBS Template: các loại còn lại 200đ; xác thực / yêu cầu chuyển khoản / voucher 300đ; chưa gồm VAT | **Khớp** (xem [Bài 12 mục 4](bai-12-gioi-thieu-zalo-oa-zns.md)) |
| "ZNS upsell" — mỗi campaign xin lại một lần | Mục đích **Hậu mãi (PROMOTION)**: quảng bá/upsell/cross-sell, **bắt buộc khách đã từng giao dịch** với doanh nghiệp (mã định danh/mã hoá đơn…) **và tên khách hàng** | Template upsell chỉ gửi cho khách **đã mua**; nội dung phải có biến định danh giao dịch + tên khách |
| Body gửi có `phone`, `template_id`, `template_data`, `tracking_id`; `phone` dạng `phone84` | ZBS — Gửi tin qua API: `POST https://business.openapi.zalo.me/message/template`, `access_token` ở **header**; `phone` **viết theo mã quốc gia** (0987654321 → 84987654321); `tracking_id` bắt buộc, nên **≤ 48 ký tự, không ký tự đặc biệt** | **Khớp** cấu trúc body và định dạng `phone84` |
| URL trong request "Gửi ZNS" trên Postman là `https://openapi.zalo.me/v3.0/oa/message/cs` | Endpoint gửi ZBS Template theo tài liệu là `https://business.openapi.zalo.me/message/template` | ⚠ **Lệch**: `…/v3.0/oa/message/cs` không phải endpoint gửi ZNS trong tài liệu hiện hành; khi tự gửi dùng endpoint của ZBS |
| Thời gian gửi (Ztime 7200 s) | ZBS: tin qua SĐT (trừ xác thực) có **timeout 7.200 giây** — quá thời gian thì **không tính phí** | **Khớp** con số 7200 |

Nguồn: [ZBS — Giới thiệu ZBS Template Message](https://zalo.solutions/business-message/guidelines/intro); [ZBS — Gửi tin qua API](https://zalo.solutions/business-message/guidelines/gui-api); [ZBS — Bảng giá](https://zalo.solutions/business-message/pricing); [Zalo — Cơ chế tính giá của mẫu tin](https://zalo.cloud/zns/guidelines/co-che-tinh-gia-cua-mau-tin-zns); [Zalo — Đơn giản hóa phân loại mục đích mẫu ZNS](https://zalo.cloud/news/don-gian-hoa-phan-loai-muc-dich-cua-mau-thong-bao-zns/cjsr4720ykauexxakd15sdgi).

## 7. Nội dung xác nhận hoặc bổ sung từ màn hình

- Mind map quy hoạch (mục 2), bộ lọc danh sách mẫu, form 3 bước, bảng giá loại ZNS, nội dung template demo, bảng tham số, request Postman "Gửi ZNS", ví dụ template đã duyệt — chỉ có trên màn hình.
- **Không chép:** tên/ID OA, ID tài khoản ZCA và số dư, ID mẫu ZNS, ứng dụng, link trong ghi chú kiểm duyệt, giá trị tham số mẫu có tên người thật.
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 8. Điểm đã xác minh / cần xem lại

- "ZMS", "ZS" = ZNS; "UA" = OA; "tem lết", "kem" = template; "áp xe", "kem tiền" [04:37–04:47] = upsell, campaign ⚠.
- "rất lẽ tùy chỉnh", "rất lẽ xác thực" = ZNS tuỳ chỉnh, ZNS xác thực; "yêu cầu hành toán" = yêu cầu thanh toán.
- "rất nét/rất là hét" [03:00; 03:37] ⚠ — có thể là "rất hay".
- "giống ngọt ngọt", "màu ngọt nhọn" = dấu ngoặc nhọn `< >`; "kiểm diệt viên" = kiểm duyệt viên.
- ⚠ [05:52–06:09] lời đọc ví dụ tiêu đề rối; nội dung lấy theo màn hình (frame 009–012).
- ⚠ "phần 4, phần 5" [09:54] — số phần Automation No Code chưa đối chiếu với danh sách bài.
