# Bài 41 — STTTv4: Đồng bộ chéo dữ liệu từ mess lên dataset tổng (có template)

> Nguồn: `videos/Bài 41 STTTv4 – Đồng bộ chéo dữ liệu từ mess lên dataset tổng (có template).mp4` (18:42). Transcript: `transcripts/bai-41.md`. Ảnh màn hình: `frames/bai-41/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript/màn hình không rõ, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú, không phải lời giảng viên.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức (Meta Conversions API / Business Messaging / Events Manager, Smax, n8n), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: dataset tổng, setup trên Mess trước [Bài 39](bai-39-meo-setup-1-dataset-dung-de-day-su-kien-trong-tin-nhan-va-chuyen-doi.md); đẩy data cũ lên dataset [Bài 40](bai-40-day-data-cu-len-dataset-co-template-cho-moi-nguoi-hoc-cho-de-hieu.md); CAPI tin nhắn & dataset [Bài 21](bai-21-chay-ads-dung-dataset-p2-co-demo.md); đăng ký webhook Nhanh.vn [Bài 33](bai-33-dang-ky-webhook-de-lay-du-lieu-tren-nhanh-vn.md); tool đẩy dataset template LadiPage [Bài 47](bai-47-update-tools-day-dataset-chuyen-doi-cau-hinh-tools-template-ladipage.md).

## 1. Tóm tắt

- Mục tiêu (theo giảng viên): **một dataset "tổng" nhận dữ liệu từ nhiều page Mess**, thay vì mô hình "1 page ↔ 1 dataset"; chạy dữ liệu từ nhiều page lên một dataset tổng giúp tối ưu [00:03–01:21].
- Cách làm trong bài: khi chốt đơn trên **Nhanh.vn**, bot **Smax** nhắn khách mã đơn + nút "Chi tiết đơn hàng" → link **webhook n8n** (kèm `orderId`, `user_id`) → n8n gọi API Nhanh lấy chi tiết đơn → node Code bóc tách → **Respond to Webhook** chuyển hướng sang **landing page LadiPage** hiện đủ thông tin đơn [01:33–08:50], [12:00–13:50].
- Khách bấm **Xác nhận** → form LadiPage gửi dữ liệu (đã gắn dataset tổng) → sang **trang cảm ơn** có đoạn JS bắn `Purchase` rồi chuyển khách về lại Messenger (`m.me/<page>?ref=KQ-Order…`) [10:15–10:50], [13:38–13:55].
- Các trường form phải **ẩn** để khách chỉ thấy thông tin đọc; khi ẩn phải **tắt "Bắt buộc nhập"**, vì dữ liệu lấy thẳng từ URL [09:15–10:15], [15:09–15:30].
- Demo ban đầu **che** (mask) SĐT/email/địa chỉ; bản thực tế **truyền đầy đủ thông tin khách** — giảng viên khuyên nên truyền đủ [09:23–09:33], [10:53–11:50].
- Lỗi gặp khi test: đơn **nhiều sản phẩm** → `url_page field exceeds the allowed length of 255 characters` (tên sản phẩm dài); đơn 1 sản phẩm chạy được [16:00–16:50].
- Đoạn code n8n do **ChatGPT** viết (dán JSON mẫu, yêu cầu trích trường); **2 template** (landing page + workflow/code) sẽ gửi kèm trong file tải về; phần code giảng viên để học viên tự đọc docs [06:55–07:55], [10:40–10:50], [18:05–18:37].
- Giảng viên chỉ làm mẫu trên Nhanh.vn + Smax + n8n + LadiPage; phần mềm khác phải **đọc API riêng** [02:39–02:57].

## 2. Sơ đồ

### 2.1 Sơ đồ Lark (frame 001–003; chép nguyên văn nhãn)

Tiêu đề: **"Hướng dẫn sync chéo dataset trong mess sang các dataset khác"**. Nhãn: `1 Page mess` → `1 dataset`; `n Page mess` → `1 dataset tổng`; `Lên đơn trên nhanh` → `Bot — Smax.bot + n8n + landingpage` → `1 dataset tổng`; ghi chú: "Mình vừa lên đơn cho bạn rồi đó ạ. Mã đơn hàng của bạn là XXXX".

```mermaid
flowchart LR
  P1["1 Page mess"] -->|"1-1"| D1["1 dataset"]
  Pn["n Page mess"] --> DT["1 dataset tổng"]
  N["Lên đơn trên nhanh"] --> B["Bot: Smax.bot + n8n + landingpage"]
  B --> DT
```

### 2.2 Luồng demo (tổng hợp từ màn hình; `[INFERENCE]` ở phần ghép nối)

```mermaid
flowchart TD
  A["Nhanh.vn: lên đơn"] -->|"orderId"| B["Smax bot: block Xác nhận đơn hàng"]
  B -->|"Nút Chi tiết đơn hàng: webhook?orderId&user_id"| C["n8n Webhook GET"]
  C --> D["HTTP Request: API Nhanh.vn lấy chi tiết đơn"]
  D --> E["Code: bóc tách trường"]
  E --> F["Respond to Webhook: meta refresh"]
  F -->|"query: orderId, name, phone, ..."| G["LadiPage: Thông tin đơn hàng"]
  G -->|"Bấm Xác nhận: submit form"| H["Trang cảm ơn: ?money="]
  H -->|"ladi_fbq Purchase"| I["Dataset tổng"]
  H -->|"redirect m.me ref=KQ-Order"| J["Quay lại Messenger / Smax bot"]
```

## 3. Cơ chế và lý do dùng dataset tổng [00:03–01:21]

- Theo giảng viên, **mỗi page chỉ nối được một dataset** (quan hệ 1–1) và ông "không bao giờ muốn" kiểu 1–1; muốn **nhiều page Mess chạy sang một dataset khác (dataset tổng)** [00:17–01:02].
- Lợi ích nêu: xây dựng/tối ưu trên một dataset tổng; "cơ chế này nhiều page chạy lên một dataset tổng" [01:05–01:21].
- Cách thực hiện: khi chốt khách, bot **gửi kèm mã đơn hàng**; bóc tách mã đơn và dùng cơ chế "bắn" dữ liệu để chạy sang dataset tổng [01:33–02:39]. Câu mẫu bot trên sơ đồ: "Mình vừa lên đơn cho bạn rồi đó ạ. Mã đơn hàng của bạn là XXXX" [01:42–02:11] (frame 002).
- Giảng viên nói phần mềm khác thì phải đọc API của nó để áp dụng cơ chế tương tự [02:45–02:57].

## 4. Công cụ & hệ thống demo [02:58–04:16]

- Lên đơn bằng **Nhanh.vn**; bot chat/tự động bằng **Smax Bot**; hệ thống gồm **Smax Bot + n8n + LadiPage** để đẩy lên dataset tổng [03:09–03:49].
- Đã dựng sẵn một workflow **"demo dataset"** trong Smax (frame 004): nhóm `DEMO DATASET` có block **"Xác nhận đơn hàng"** (25 lượt gửi) và **"KQ-Order"**; nhóm `SYNC MAPING` có block `sync`, `CAPI - Dataset`, `CAPI - Dataset-clone 1` [03:56–04:14]. ⚠ giảng viên không giải thích 3 block `SYNC MAPING` trong bài.

## 5. Bước 1 — Smax: block "Xác nhận đơn hàng" [04:16–05:00] (frame 005–007)

- Block gồm Note, **Text 1**, **Text 2**, nút URL (frame 004–005). Nội dung nguyên văn:
  - Text 1: `[=GENDER("Anh","Chị","Bạn")] ơi, Shop đã lên đơn cho [=GENDER("anh","chị","bạn")] ạ.`
  - Text 2: `Dưới đây là thông tin đơn hàng {{orderId}} của [=GENDER("anh","chị","bạn")] ạ.` + dòng trống + `[=GENDER("Anh","Chị","Bạn")] kiểm tra thông tin nhận hàng xem chính xác chưa và xác nhận lại giúp shop nhé.`
  - Nút: tiêu đề `👉 Chi tiết đơn hàng`, loại **URL**, mở **New Tab**, Size 100% (frame 006).
- URL của nút (frame 006; host thay bằng placeholder): `<n8n_webhook_url>?orderId={{orderId}}&user_id={{id}}` [04:16–04:32]. Theo giảng viên, link này truyền `order ID` về; `{{id}}` là biến Smax (⚠ không nói rõ là PSID; `[INFERENCE]` là ID người dùng trong bot).
- Trong ô Note của block có một chuỗi dạng token JWT — **không chép** (xem mục 9).
- Giảng viên gõ "split" ở ô tìm kiếm thẻ (frame 007) [04:35–04:58] — ⚠ gợi ý có thể dùng thẻ Split để tách ID khi mã đơn nằm trong "last content"; chưa dùng trong demo.

## 6. Bước 2 — Lấy `orderId` khi không dùng Smax (Pancake POS) [04:58–06:00] (frame 008–009)

- Nếu dùng **Pancake POS + Pancake Chat** thì cấu hình ngay trong phần mềm đó; nếu không phải tự tách ID để truyền [05:45–05:59].
- Màn hình: **Cấu hình → Thông báo → Pancake → tab "Trạng thái/thẻ đơn hàng" → Thêm mới**; hộp thoại "Thêm thông báo trạng thái đơn hàng": `Khi đơn hàng ở trạng thái: Trạng thái đơn / Mới`; `Tuỳ chỉnh nút: Theo dõi đơn hàng`; tick `Gửi tin nhắn ngay khi đổi trạng thái`. **Nội dung** (host placeholder): `<n8n_webhook_url>?orderId=#{ORDER_ID}` [05:17–05:45].
- ⚠ Giảng viên nói demo trên Nhanh.vn nhưng màn hình [05:17–05:54] là cài đặt Pancake POS; coi đây là **ví dụ cho trường hợp dùng Pancake**, không phải đường chính của demo.

## 7. Bước 3 — n8n: webhook → API Nhanh → Code → Respond [06:00–08:50]

Workflow tên **"Demo Dataset"**, trạng thái Active (frame 029): `Webhook` (GET) → `HTTP Request1` (POST tới `open.nhanh.vn/…`, ⚠ đường dẫn bị cắt) → `Code` → `Respond to Webhook`. Có sticky note "Token" chứa access token — **không chép** [06:00–06:50].

### 7.1 Webhook [06:03–06:30] (frame 010)
- Nhận `GET`; output có `query.orderId` (và `query.v`, ⚠ không giải thích). Giảng viên bấm Production/Test URL để lấy link bỏ vào Smax [06:12–06:25].
- Ở frame 043, Webhook đặt **Respond = "Using 'Respond to Webhook' Node"** [17:14].

### 7.2 HTTP Request tới Nhanh.vn [06:25–07:00] (frame 011–012)
- Giảng viên nhắc **lưu access token** (video trước) để dùng ở bước này [06:34–06:42].
- Body kiểu **Form Data**, các tham số nhìn thấy: `version` = `2.0`; `appId` = `<appId>`; `businessId` = `<businessId>`; `data` (expression) = `{"id":"{{ $('Webhook').item.json["query"]["orderId"] }}"}`. ⚠ tham số `accessToken` nằm ngoài khung hình (`<accessToken>`).
- Output: `code`, `data.totalPages`, `totalRecords`, `page`, `orders.<orderId>` với các trường như `customerName`, `customerMobile`, `customerEmail`, `customerAddress`, `moneyTransfer`, `calcTotalMoney`, `statusName`… [06:44–06:58].

### 7.3 Code node do ChatGPT viết [06:58–07:55] (frame 013–016)
- Cho người **không biết code** (theo giảng viên): copy JSON output của node trước, dán vào ChatGPT kèm câu `Tôi có đoạn code sau được truyền vào từ JSON trong n8n` … `Viết cho tôi đoạn code trong n8n để lấy những thông tin: customerName, customerEmail, customerMobile, customerAddress, calcTotalMoney, productName` (frame 013, 015) [07:05–07:33].
- Lượt sau: `Tôi muốn lấy thêm statusName` → ChatGPT trả code cập nhật (frame 016). Phần nhìn thấy:

```javascript
// Lấy dữ liệu từ input JSON
const inputData = items[0].json.data.orders;

// Tạo mảng để chứa kết quả
const result = [];

// Lặp qua tất cả các mã đơn hàng
for (const orderId in inputData) {
    if (inputData.hasOwnProperty(orderId)) {
        const order = inputData[orderId];

        // Trích xuất các thông tin cần thiết
        const customerName = order.customerName;
        const customerEmail = order.customerEmail;
        const customerMobile = order.customerMobile;
        const customerAddress = order.customerAddress;
        const calcTotalMoney = order.calcTotalMoney;
        const moneyTransfer = order.moneyTransfer;
        const statusName = order.statusName;
        // ... (phần còn lại ngoài khung hình)
```
- ChatGPT mô tả: các sản phẩm nối bằng dấu `|`; `productNames` dạng `productName x quantity`; kết quả có thêm `customerCity`, `customerDistrict`, `customerWard`, `calcTotalMoney`, `moneyTransfer`, `totalMoney` (frame 016). ⚠ Đoạn code cuối cùng trong node Code của workflow không chiếu rõ; giảng viên hẹn gửi trong template [07:38–07:53], [18:20–18:31].
- Output node Code (frame 017): `orderId`, `customerName`, `customerEmail`, `customerMobile`, `customerAddress`, `customerCity`, `customerDistrict`, `customerWard`, `calcTotalMoney`, `moneyTransfer`, `totalMoney`, `productNames`, `statusName`.

### 7.4 Respond to Webhook — chuyển hướng sang landing page [07:53–08:50] (frame 017–019, 028)
- Giảng viên: node này "view ra" trang và đẩy dạng response webhook; landing page hiển thị đủ thông tin, bấm **xác nhận** thì báo thành công [07:59–08:36].
- Biểu thức (frame 028 — bản **đầy đủ**, domain landing thay bằng placeholder; các `{{…}}` là expression n8n):

```html
<meta http-equiv="refresh" content="0; url=<landing_url>?orderId={{ $('Code').item.json["orderId"] }}&name={{ $('Code').item.json["customerName"] }}&phone={{ $('Code').item.json["customerMobile"]}}&address={{ $('Code').item.json["customerAddress"] }} &email={{ $('Code').item.json["customerEmail"] }}&state={{ $('Code').item.json["customerCity"] }}&district={{ $('Code').item.json["customerDistrict"] }}&ward={{ $('Code').item.json["customerWard"] }}&productNames={{ $('Code').item.json["productNames"] }}&calcTotalMoney={{ $('Code').item.json["calcTotalMoney"].toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") }}&moneyTransfer={{ $('Code').item.json["moneyTransfer"].toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") }}&totalMoney={{ $('Code').item.json["totalMoney"].toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") }}&user_id={{ $('Webhook').item.json["query"]["user_id"] }}&statusName={{ $('Code').item.json["statusName"] }}&total_money={{ $('Code').item.json["totalMoney"] }}">
```
- Bản **demo che thông tin** (frame 017, 019) khác ở các trường: `orderId` → `{{ $('Code').item.json["orderId"].substring(0, 5) }}***`; `phone` → `{{ $('Code').item.json["customerMobile"].substring(0, 3)}}***{{ $('Code').item.json["customerMobile"].slice(-4)}}`; `address` → `…["customerAddress"].substring(0, 25) }} ***`; `email` → `…["customerEmail"].substring(0, 3) }}***{{ $('Code').item.json["customerEmail"].slice(-10) }}` [08:06–08:30], [10:55–11:50].
- Ba trường tiền (`calcTotalMoney`, `moneyTransfer`, `totalMoney`) được định dạng có dấu phẩy phân cách nghìn bằng `.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")`; thêm `total_money` là số **không** định dạng (cho form/`Purchase`) (frame 028: `3490000`).
- Khi test trong n8n, `user_id` ra `[undefined]` vì link test không có `user_id` (frame 017/028) [08:06]. Qua Smax thì có `{{id}}`.

## 8. Bước 4 — LadiPage: hiển thị đơn, form ẩn, trang cảm ơn [08:50–16:50]

### 8.1 Trang "Thông tin đơn hàng" [08:57–10:15] (frame 020–024, 033)
- Trang hiển thị: tiêu đề **Thông tin đơn hàng** + câu "Dưới đây là thông tin đơn hàng của bạn. Vui lòng kiểm tra kỹ thông tin và thông báo lại cho nhân viên nếu có sự thay đổi." Các dòng (frame 023): `Mã đơn hàng: {{orderId}}`, `Họ và tên: {{name}}`, `SĐT: {{phone}}`, `Email: {{email}}`, `Địa chỉ: {{address}}`, `Thành phố: {{state}}`, `Sản phẩm: {{productNames}}`, `Số tiền đã thanh toán: {{moneyTransfer}}đ`, `Số tiền cần thanh toán: {{calcTotalMoney}}đ`, `Tổng số tiền của đơn hàng: {{totalMoney}}đ`, `Trạng thái đơn hàng: {{statusName}}`. Nút **Xác nhận**.
- Form (FORM2) có các ô: `{{name}}`, `Email`, `{{address}}`, `{{ward}}`, `{{district}}`, `{{state}}`, `{{total_money}}`, `{{user_id}}`, `{{phone}}` (frame 023, 033). Trường dùng "Tên lấy dữ liệu" (vd `phone`, `user_id`) + "Chữ gợi nhắc" `{{phone}}`/`{{user_id}}`; tham số URL được LadiPage lấy làm giá trị biến [09:15–10:00].
- Lý do thêm ô `phone`: demo che SĐT nên không đẩy được; thêm trường `phone` (vị trí tab 2) để truyền dữ liệu đi [09:23–09:57] (frame 023). Ô form **ẩn đi** để khách chỉ nhìn thông tin; dữ liệu `phone` vẫn được chuyển đi [10:00–10:13] (frame 022, 024).

### 8.2 Trang cảm ơn + sự kiện [10:15–10:50] (frame 025–026, 035)
- Cấu hình FORM2 → mục **2. Trang cảm ơn: "Trang cảm ơn khác"**; **URL cảm ơn** (domain placeholder): `<landing_domain>/orderid-dataset-thanks?money={{money}}` [10:20–10:30].
- Mục **3. Mã sự kiện chuyển đổi — Mã chuyển đổi Facebook / TikTok / GA: `CompleteRegistration`** (frame 025). ⚠ giảng viên không nhắc sự kiện này trong lời giảng.
- Trang cảm ơn: **Thiết lập trang → Mã JavaScript/CSS → Trước thẻ `</body>`** (frame 026). Phần nhìn thấy (dòng 5–14; dòng 1–4 ngoài khung hình, ⚠):

```javascript
    if (money) {
        ladi_fbq('track', 'Purchase', {value: money, currency: 'VND'});
    }

    // Chờ 1 giây sau đó chuyển hướng
    setTimeout(function() {
        var redirectUrl = `https://m.me/<page_id>?ref=KQ-Order|money=${money}`;
        window.location.href = redirectUrl;
    }, 2000); // 1000ms = 1 giây
</script>
```
- Giảng viên: đoạn mã "chuyển cái **purchase** này lên", rồi **chuyển hướng** sang trang Messenger [10:27–10:41]. ⚠ Trong code, comment ghi "1 giây" nhưng `setTimeout` là **2000 ms**; dấu phân cách `|` trong `ref=KQ-Order|money=` đọc từ ảnh, nên xem lại bằng frame full-res.
- Giá trị `ref=KQ-Order…` khớp với block **"KQ-Order"** trong Smax (frame 004) `[INFERENCE]` — để bot tiếp tục sau khi khách xác nhận; giảng viên không giải thích.
- Giảng viên: **cả hai template** (landing page + workflow/code) sẽ gửi kèm trong file download [10:42–10:50].

### 8.3 Bản thực tế: bỏ che thông tin [10:50–12:30] (frame 027–028)
- "Để thực tế" thì **không ẩn thông tin khách**, truyền full; nên truyền đủ thông tin [10:53–11:05].
- Việc làm: bỏ `substring/slice` ở `phone`, `address`, `email` (frame 027 → 028); `orderId` cũng bỏ che, lấy full (`[12:08–12:24]`); lưu lại rồi test [11:49–12:26].

### 8.4 Test trên điện thoại [12:26–13:55] (frame 030–032)
- Xóa tin nhắn cũ, "bắn lại" link xác nhận trong Messenger; trang **chuyendoiso…** mở (webview) hiện đủ thông tin đơn: mã đơn, họ tên, SĐT, email, địa chỉ, sản phẩm, số tiền, trạng thái "Thành công" [12:26–13:10].
- Mục tiêu: dữ liệu truyền qua URL **mặc định được điền vào form**; khi khách bấm **Xác nhận** thì dữ liệu bắn đi ngay [13:16–13:50].

### 8.5 Lỗi khi bấm Xác nhận [13:50–16:50] (frame 034–040)
- Lỗi 1: xuất bản lại trang; lỗi dạng URL; giảng viên sửa, lưu, xuất bản lại [13:54–14:42].
- Nguyên nhân 1 (sửa được): form ẩn thì phải **tắt "Bắt buộc nhập"** (frame 023 → 038), vì dữ liệu nạp thẳng từ link [15:09–15:30].
- Nguyên nhân 2 (**còn lỗi**): alert `The url_page field exceeds the allowed length of 255 characters.` (frame 037, 040) [16:01–16:36]. Giảng viên: do **đơn nhiều sản phẩm** + tên sản phẩm dài làm URL quá **255 ký tự**; đơn 1 sản phẩm ngắn thì gửi được [16:01–16:50].
- `[INFERENCE]` Hạn chế 255 ký tự nằm ở trường `url_page` của LadiPage (không phải quy định của Meta); hướng xử lý có thể là rút gọn `productNames` — giảng viên không đưa giải pháp trong video.

### 8.6 Gửi link ngoài Smax & kết [16:50–18:37] (frame 041–047)
- Giảng viên: cùng cơ chế dùng được khi **nhắn tin cá nhân → cá nhân** (gửi link webhook của đơn để khách xác nhận) [17:24–18:05]. Frame 045: trong Messenger có link `m.me/<page_id>?ref=Check-ecom-order`, mã đơn `<order_code>`, và link webhook `…?orderId=<orderId>`.
- Template: file template chứa đoạn code (n8n + landing); học viên tự tìm hiểu vì "hơi liên quan automation nhiều, đọc dữ liệu nhiều quá" — phải đọc document [18:13–18:37].

## 9. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Mỗi page nối 1 dataset (1–1) [00:17–00:31] | Meta Business Messaging: `POST /{PAGE_ID}/dataset` — **nếu page đã có `dataset_id` thì trả về ID đó** | **Khớp** (một page ↔ một dataset cho tin nhắn) |
| Muốn nhiều page Mess chạy lên 1 dataset tổng [00:41–01:21] | Meta Help "About datasets": dataset gom sự kiện từ website, app, cửa hàng, **business chats** vào một chỗ; CAPI tin nhắn gửi theo `dataset_id` + `page_id` + `page_scoped_user_id` | **Khớp một phần** — gộp nguồn vào một dataset là cách Meta hỗ trợ; ⚠ chưa tìm thấy tài liệu Meta khẳng định "n page → 1 dataset" cho kênh tin nhắn, nên cách giảng viên làm (qua landing page gửi `Purchase`) là **luồng web**, không phải sync trực tiếp dataset Mess |
| Sự kiện tin nhắn: Smax thẻ Messenger Dataset CAPI / Meta CAPI-Dataset [04:00–04:14] | Smax docs: thẻ Messenger Dataset CAPI gửi lượt mua + giá trị đơn qua quảng cáo tin nhắn; Meta CAPI-Dataset gửi tín hiệu Lead (email/SĐT) hoặc loại khác (số tiền + tiền tệ) | Bổ sung — các block `CAPI - Dataset` trong Smax là phần Smax đảm nhận, bài không đi sâu |
| Landing gửi `Purchase` bằng `ladi_fbq('track','Purchase',{value, currency:'VND'})` [10:27–10:35] | Meta Server event: `event_name`, `event_time` (Unix, GMT), `action_source` bắt buộc; `custom_data.value/currency` cho `Purchase`. Meta Business Messaging: `action_source: "business_messaging"`, `messaging_channel: "messenger"`, `user_data.page_id` + `page_scoped_user_id` | **Lệch về kỹ thuật** (không phải lời giảng sai): sự kiện từ landing là sự kiện **web** (Pixel/CAPI web của LadiPage); không mang `business_messaging`. `[INFERENCE]` việc gắn với cuộc hội thoại Mess phụ thuộc `user_id` (PSID?) trong form, bài không nói rõ cách dùng |
| `user_id={{id}}` truyền qua URL và form ẩn [04:28], [09:44] | Meta: PSID = ID người dùng trong cuộc trò chuyện, dùng ở `page_scoped_user_id` | ⚠ Không xác nhận được `{{id}}` của Smax = PSID; chưa thấy bài dùng `user_id` để đẩy lên dataset |
| Truyền họ tên, SĐT, email, địa chỉ đầy đủ khi gửi dữ liệu [10:53–11:50] | Meta Customer information: thông tin liên hệ (tên, email, SĐT) phải **băm SHA-256** khi gọi CAPI (SDK tự băm); chuẩn hóa (email chữ thường; SĐT bỏ ký hiệu, kèm mã quốc gia) | **Cần xem lại** — bài không nói ai băm. `[INFERENCE]` LadiPage CAPI có thể tự băm; chưa xác minh. Truyền PII dạng văn bản qua **query string URL** còn có rủi ro lộ qua log/lịch sử (`[INFERENCE]`, an toàn dữ liệu — không phải quy định Meta) |
| Bắn `Purchase` ngay khi khách xác nhận [13:38–13:55] | Meta Server event: `event_time` có thể sớm hơn thời điểm gửi **tối đa 7 ngày**, quá 7 ngày thì cả request bị từ chối; `event_id` dùng khử trùng lặp (khớp `eventID` Pixel, cửa sổ 48 giờ) | **Khớp** — gửi ngay là an toàn; bài không đề cập `event_id`. Nhắc: dùng **mã đơn hàng làm `event_id`** (Meta gợi ý) để tránh `Purchase` bị tính đôi nếu khách bấm Xác nhận nhiều lần |
| `Respond to Webhook` trả `<meta refresh>` để mở landing page [07:59–08:50] | n8n docs: Respond to Webhook, **Respond With = Text** gửi HTML mặc định (`text/html`); **từ n8n 1.103.0 HTML response được bọc trong `<iframe>` sandbox** (không truy cập top window, URL tương đối không chạy) | **Cần xem lại theo phiên bản** — demo chạy ở phiên bản n8n cũ hiển thị được. `[INFERENCE]` với n8n ≥ 1.103.0 redirect trong iframe sandbox có thể không đưa khách ra landing page; nên dùng **Respond With = Redirect** (n8n hỗ trợ, đặt **Redirect URL**) |
| Webhook + `Respond: Using 'Respond to Webhook' Node` [17:14] | n8n docs: đặt Respond của Webhook = *Using 'Respond to Webhook' node*; node chạy **một lần cho item đầu tiên** | **Khớp** |
| Code node viết bằng JS (ChatGPT) [07:05–07:33] | n8n docs: Code node chạy JavaScript/Python | **Khớp** (cần kiểm thử code AI viết) |

Nguồn (đã fetch HTTP 200): [Meta — Conversions API](https://developers.facebook.com/documentation/ads-commerce/conversions-api); [Meta — CAPI for Business Messaging](https://developers.facebook.com/documentation/ads-commerce/conversions-api/business-messaging); [Meta — Server event parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event); [Meta — Customer information parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/customer-information-parameters); [Meta — Deduplicate Pixel and server events](https://developers.facebook.com/documentation/ads-commerce/conversions-api/deduplicate-pixel-and-server-events); [Meta Help — About datasets](https://www.facebook.com/business/help/750785952855662) (chỉ đọc được mô tả trang: gom dữ liệu từ website, app, cửa hàng, business chats); [Smax — Meta CAPI - Dataset](https://tailieu.smax.ai/nhan-tin/tinh-nang-nang-cao/meta-capi-dataset.md); [Smax — Messenger Dataset CAPI](https://tailieu.smax.ai/bot-auto/the-chuc-nang/facebook-messenger/messenger-dataset-capi.md); [n8n — Respond to Webhook](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.respondtowebhook.md); [n8n — Webhook](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook.md); [n8n — Code node](https://docs.n8n.io/code/builtin/code-node.md); [n8n — HTTP Request](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest.md).

## 10. Nội dung xác nhận hoặc bổ sung từ màn hình

- Chỉ có trên màn hình (không có trong lời giảng): sơ đồ Lark; nội dung 2 Text và nút URL của block Smax; tên block `KQ-Order` / `sync` / `CAPI - Dataset`; workflow n8n 4 node; body HTTP Request (`version 2.0`, `appId`, `businessId`, `data`); biểu thức meta refresh đầy đủ; danh sách biến LadiPage; URL cảm ơn `?money={{money}}`; mã sự kiện `CompleteRegistration`; JS `ladi_fbq`/`setTimeout`/`m.me ref`; thông báo lỗi 255 ký tự; cấu hình thông báo Pancake POS.
- **Không chép (placeholder):** access token (sticky note "Token" trong n8n), chuỗi giống JWT trong Note của block Smax, `appId`/`businessId`/token của Nhanh.vn, webhook URL n8n và path, tên domain landing, tên/ID page và `m.me/<page_id>`, `{{id}}`/PSID thực, tên workspace/page, mã đơn hàng & mã `REQ` trong Messenger, họ tên, SĐT, email, địa chỉ khách trong test (frame 017–019, 028, 031–032, 037, 040).
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 11. Điểm đã xác minh / cần xem lại

- ASR: "xin chéo" = sync chéo; "MET/mét" = Mess/Meta; "data xếp tổng" = dataset tổng; "S-MAC" = Smax; "N8N/L8N" = n8n; "Lanipad/là đi" = LadiPage; "nhanh chấm yên" = nhanh.vn; "podcast/post/pancake" = Pancake (POS); "webhub/reponsal webhub" = webhook / Respond to Webhook; "chắc CPT/chat dbt" = ChatGPT; "tết" = page; "túc cần" = token; "thank you money" = trang cảm ơn `?money=`; "tablet" = (⚠) có thể "template".
- ⚠ [00:50–00:59] "đây nha, một pết cũng mét…" — ASR rối; hiểu theo sơ đồ: nhiều page Mess → 1 dataset tổng.
- ⚠ [04:35–04:58], [05:00–05:45] ASR rối ("podcast", "post"); đối chiếu frame 008–009 xác nhận là **Pancake POS**.
- ⚠ [07:55–08:36] "Respond Webhub… hiển thị" — mô tả luồng, xác nhận qua frame 017/028.
- ⚠ [10:27–10:41] "Chờ… chuyển hướng đến trang trang m.i" = trang `m.me` (Messenger) theo frame 026.
- ⚠ [13:56–15:00] lỗi "dạng URL" — chưa rõ nguyên nhân giai đoạn đầu; giảng viên tự sửa rồi mới phát hiện cần tắt "Bắt buộc nhập" [15:09].
- ⚠ [16:50–17:30] ASR rất rối ("tablet", "ghép hát", "tôi chơi lên") — chỉ hiểu chắc: đơn ngắn 1 sản phẩm thì gửi được và dữ liệu lấy từ Nhanh.
- ⚠ Chưa thấy trong video: cách `Purchase` từ landing page được gắn vào **dataset tổng** (cần chọn tài khoản liên kết Facebook Conversion API trên LadiPage như Bài 39), và cách `user_id` được dùng; cần đối chiếu Bài 39/47.
- ⚠ Nội dung tiêu đề "đồng bộ chéo từ mess lên dataset tổng" trong thực tế là **luồng landing page xác nhận đơn + `Purchase` web**, `[INFERENCE]` không phải API sync dataset Mess → dataset khác.
