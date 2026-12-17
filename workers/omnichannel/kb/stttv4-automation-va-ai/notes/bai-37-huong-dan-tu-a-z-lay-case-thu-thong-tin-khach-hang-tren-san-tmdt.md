# Bài 37 — STTTv4: Hướng dẫn từ A- Z lấy case thu thông tin khách hàng trên sàn TMĐT

> Nguồn: `videos/Bài 37 STTTv4 – Hướng dẫn từ A- Z lấy case thu thông tin khách hàng trên sàn TMĐT.mp4` (44:16). Transcript: `transcripts/bai-37.md`. Ảnh màn hình: `frames/bai-37/` (110 frame).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức (n8n, NocoDB, Smax), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Bối cảnh: lý thuyết phễu check mã đơn [Bài 36](bai-36-lay-du-lieu-tren-database-trung-gian-va-tac-dung-cua-no-trong-automation.md); dữ liệu đơn Smax về NocoDB [Bài 34](bai-34-get-du-lieu-don-hang-tren-smax-app.md); API xem bói [Bài 3](bai-03-cac-api-ai-danh-cho-stttv4.md), [Bài 4](bai-04-mindset-su-dung-api-xem-boi-dam-bao-co-dau-tien-tai-viet-nam.md); node NocoDB [Bài 29](bai-29-dung-automation-nocode-ket-hop-voi-data-table.md).

## 1. Tóm tắt

- Dựng **từ A–Z** bot **Smax (bản cũ) + n8n**: khách nhập **mã đơn trên sàn** → check trong database trung gian (NocoDB) → mã đúng thì mở các tính năng huyền học; theo giảng viên dùng bot Smax cũ vì Smax AI mới "một số phần chưa ổn" [00:03–01:08].
- Block `Check ecom order`: **User Input** (Validation **Text** vì mã TikTok Shop có chữ, Repeat 2, lưu `{{ecom_order}}`) → **Json API** POST sang n8n [01:27–04:58].
- n8n: **Webhook → NocoDB Get Many `(ecomCode,eq,…)` → If → Edit Fields (`error=0`, `status_minigame`) / Edit Fields1 (`error=-1`, `message`)**; Webhook **Respond = When Last Node Finishes** để trả JSON về Smax [05:00–08:13].
- Smax rẽ nhánh bằng **Go To Block** theo `{{error}}`: `-1` → `báo lỗi ecom order` (nút **Thử lại**), `0` → `xem bói`; thêm Go To Block `error=0` ở **đầu** block để khách đã xác thực vào thẳng [08:14–10:09], [21:37–22:59].
- Test thật: lần đầu mã sai **không báo lỗi** vì quên bật **Always Output Data** ở node NocoDB; bật xong thì chạy đúng [15:14–16:21].
- Tuổi hợp mệnh trả về qua Json API được; **thần số học** kết quả quá dài, Smax Json API không nhận được (theo giảng viên) → đổi mô hình: Smax bắn dữ liệu + `id` khách sang n8n, n8n gọi API xem bói rồi gửi kết quả về khách bằng **Smax Broadcast API** vào block `ketqua thansohoc` (`{{ketqua}}`) [23:00–34:16].
- Clone thành **Xem sim hợp mệnh** để khách **tự để lại SĐT** (cùng ngày/tháng/năm/giờ/phút sinh, giới tính); kết quả còn `\n` → nên làm đẹp trong n8n trước khi gửi; SĐT thu được lưu vào database [34:16–44:16].

## 2. Sơ đồ tổng thể

```mermaid
flowchart TD
  U["Khách trên Messenger"] -->|"nhập mã đơn"| S1["Smax: Check ecom order (User Input → Json API)"]
  S1 -->|"POST ecom_order"| W["n8n Webhook"]
  W --> N["NocoDB Get Many (ecomCode,eq,...) — Always Output Data"]
  N --> I{"If: Id exists"}
  I -->|"true"| E0["Edit Fields: error 0, status_minigame"]
  I -->|"false"| E1["Edit Fields1: error -1, message"]
  E0 -.->|"Respond: When Last Node Finishes"| S1
  E1 -.->|"Respond: When Last Node Finishes"| S1
  S1 -->|"Go To Block error = -1"| B1["báo lỗi ecom order (nút Thử lại)"]
  B1 -->|"Thử lại"| S1
  S1 -->|"Go To Block error = 0"| B2["xem bói: Bạn muốn xem gì?"]
  B2 --> B3["Xem tuổi hợp mệnh (Json API trả ketqua trực tiếp)"]
  B2 --> B4["Xem thần số học"]
  B2 --> B5["Xem sim hợp mệnh (thu phone)"]
  B4 -->|"Json API: data + id"| W1["n8n Webhook1"]
  B5 -->|"Json API: data + id"| W1
  W1 --> H["HTTP Request: API xem bói (form-data)"]
  H --> H1["HTTP Request1: POST Smax Broadcast API (customer_id = id)"]
  H1 --> K["Smax block ketqua thansohoc: Text {{ketqua}}"]
  K -->|"tin nhắn kết quả"| U
```

## 3. Nội dung chi tiết

### 1. Mở bài và chuẩn bị bot [00:00–01:31]
- Theo giảng viên: thực hiện trực tiếp từ A–Z việc build con bot **check mã đơn hàng**; khi mã tồn tại và đúng thì "gọi" khách tham gia xem bói/thần số học "hoặc những cái mình build ở sau" [00:03–00:24].
- Dùng **chatbot cộng n8n** [00:24–00:29].
- Theo giảng viên: con "Smax AI mới" hiện "một số cái phần chưa ổn" nên hướng dẫn trên con **cũ** [00:34–00:42] (ASR ghi "nét mắt"; xem mục ASR). Tạo một bot mới ("New Bot") và nối với một **page** còn chạy; giảng viên phải tìm xem page nào còn hoạt động [00:42–01:08] (frame 002 [00:41] danh sách SmaxBot; frame 003 [01:05] chỉ có nền desktop).
- Frame 001 [00:31] hiện lại **sơ đồ bài 36** (tiêu đề "Check thông tin mã đơn hàng trên sàn TMĐT (shopee, tiktokshop)"; dòng "Mục tiêu: Thu thông tin khách hàng (SĐT) của khách hàng mua hàng trên sàn TMĐT -> chăm sóc lại"): Fb page / Tiktok Shop / Shopee / Zalo OA → QLBH → database trung gian; User (kh) –điền id đơn hàng→ Page –automation→ Check ⇄ database trung gian; Check –trả kết quả→ User; "KH đã mua hàng" → "Xem thần số học".
- Frame 004 [01:29]: bot "New Bot" có group **`LẤY THÔNG TIN KH TRÊN SÀN`** với 1 `Block` rỗng; tab Livechat.
- Theo giảng viên [01:09–01:16]: bắt đầu từ bước lấy thông tin khách hàng trên sàn.

### 2. Block 1 — hỏi mã đơn bằng User Input [01:27–03:56]
- Theo giảng viên: bước đầu là để khách **nhập thông tin** [01:27–01:37]; thêm câu dẫn (nội dung giới thiệu) rồi hỏi khách điền **ID đơn hàng** [02:08–02:18].
- Nội dung thẻ **Text** (frame 005/006/033 [01:35], [02:36], [14:22]):
  > "Đây là hệ thống dành riêng cho khách hàng đã mua hàng tại shop. Bạn có thể xem thần số học, sim số đẹp, tuổi vợ chồng ... tại đây."
- Thẻ **User Input** (frame 006 [02:36], 008 [03:56]):
  - Message to User: `Bạn vui lòng điền mã đơn hàng trên sàn TMĐT đã mua của bên mình.`
  - Validation: mở dropdown thấy `None / Number / Phone / Phone - Suggestion / Email` (con trỏ ở Phone lúc [02:36]); **chọn `Text`**. Lý do (theo giảng viên): mã đơn **Shopee chỉ là số**, còn **TikTok Shop gồm cả số lẫn chữ** nên không dùng Number [02:37–02:48].
  - Repeat: `2`.
  - Save Answer to Attributes: `{{ecom_order}}` — theo giảng viên đặt tên attribute là "ecom order" [02:48–02:57].
  - Reply if `Not like a Text`: `Bạn vui lòng điền mã đơn hàng trên sàn TMĐT nhé.` — đây là câu bot trả khi khách nhập sai kiểu [02:57–03:13].
  - Out of script "User Input" if user don't answer in: `10` `Hours` — theo giảng viên đặt ví dụ 10 tiếng là thời gian chờ khách trả lời; nếu khách trả lời sau đó thì **vẫn ghi nhận** [03:13–03:24].
- Thẻ **Text** sau User Input (frame 008 [03:56]): `Bạn vui lòng đợi trong giây lát để hệ thống tiến hành kiểm tra.` [03:24–03:41].

### 3. Thẻ Json API gọi n8n [03:41–05:00]
- Theo giảng viên: lấy attribute `ecom_order` khách điền rồi **truy vấn trên database**; ví dụ lấy sẵn một luồng n8n làm ở trước, copy URL webhook, dán vào thẻ [03:41–04:15].
- Cấu hình thẻ **Json API** (frame 009/010/020 [04:36], [04:48], [07:24]):
  - Method `POST`, URL = Webhook Test URL của n8n (`<webhook-url-n8n>`, đã ẩn).
  - Show Typing when waiting for api response: không tick.
  - Headers: không có.
  - Body → tab **PARAMS**: name `ecom_order`, value `{{ecom_order}}` (lúc test điền cứng một mã thật) [04:15–04:49].
- Theo giảng viên: để test phải **bật luồng n8n (Listen for test event)** rồi bấm **Test API** → Webhook nhận dữ liệu [04:36–04:58]. Frame 011 [04:58]: Webhook n8n nhận `body` = `{ "ecom_order": "<mã đơn>" }`, `headers.content-type: application/x-www-form-urlencoded`, `executionMode: "test"`.
  - [INFERENCE] Smax gửi PARAMS theo form (header của n8n ghi `x-www-form-urlencoded`), khác tài liệu Smax ghi "multipart/form-data" (xem bảng đối chiếu).

### 4. n8n — NocoDB Get Many và Edit Fields [05:00–07:44]
- **NocoDB** (frame 013 [05:20]): Resource `Row`, Operation `Get Many`, Base/Table: bảng `Get_Order_API_SmaxApp` (tên Base ẩn), **Return All** bật, **Filter By Formula** mở trong Edit Expression (frame 012 [05:14]):

```
(ecomCode,eq,{{ $('Webhook').item.json["body"]["ecom_order"] }})
```

  Preview "Result of item 1" lúc đó: `(ecomCode,eq,)` (do dữ liệu pin là Test chưa có giá trị ở ô xem trước). Khi chạy có giá trị thật, node trả 1 record: `Id`, `OrderId`, `CreatedAt`, `UpdatedAt`, `ecomCode`, `statusName` ("Đơn mới"), `amount`, `discount`, `deliveryCost`, `awaitPaid`, `OrderCode`, `time_create`, `source` (null), `SourceChannel` (null), `status_minigame` (0), `phone` (null) (frame 013, 015; chỉ ghi tên trường, bỏ giá trị).
- Theo giảng viên: thấy thẻ **ecom** (cột `ecomCode`) ở đây; chọn đúng **ô/trường** vừa chuyển lên từ Webhook [05:04–05:20]. Frame 014 [05:28] xem bảng `Get_Order_API_SmaxApp` trong NocoDB với các cột như bài 36, cột `status_minigame` toàn giá trị `0`.
- Theo giảng viên: **thêm một cột nữa** làm mặc định `Startup Minigame` — hiểu là cột `status_minigame` mặc định = chưa tham gia (0) [05:21–05:30]. ⚠ ASR "Startup Minigame".
- Theo giảng viên: nếu đơn **tồn tại** (đúng) thì xuất ra giá trị theo một **"chuẩn"** thống nhất; nếu sai thì báo lỗi; nên đặt theo chuẩn này khi làm [05:33–06:02].
- **Node If** (frame 017 [06:36]): hai nhánh `true` / `false` (cấu hình điều kiện If không mở ở phần này; nhớ lại từ bài 36 là kiểm tra `Id` exists — [INFERENCE]).
- **Edit Fields** (nhánh **true**, frame 015 [06:20]): Mode `Manual Mapping`; Fields to Set:
  - `error` — kiểu `Number` — giá trị `0`
  - `status_minigame` — kiểu `Number` — ô giá trị `{{ 0 }}` (Result 0); lúc [06:26] (frame 016) giảng viên mở Variable Selector có trường `status_minigame` từ node trước — ⚠ không thấy rõ cuối cùng map biểu thức nào.
  - `Include Other Input Fields`: tắt.
  - Theo giảng viên: chọn `status_minigame` để lấy lên và truyền về [06:06–06:30].
- **Edit Fields1** (nhánh **false**, frame 018 [06:54]): Mode `Manual Mapping`; Fields to Set:
  - `error` — `Number` — `-1`
  - `message` — `String` — `Đơn hàng không tồn tại, vui lòng thử` (frame hiển thị đến chữ "thử", còn con trỏ; theo lời giảng "…vui lòng thử lại" [06:42])
  - `Include Other Input Fields`: tắt.
- Theo giảng viên: kết quả cuối phải hiển thị **giá trị của node cuối cùng** → vào Webhook chỉnh phần trả lời [06:58–07:12].
- **Webhook** (frame 019 [07:08], 022 [07:41]): Method `POST`, Authentication `None`, **Respond** đổi từ `Immediately` sang **`When Last Node Finishes`** (frame 022 mở dropdown: `Immediately` / `When Last Node Finishes` / `Using 'Respond to Webhook' Node`); **Response Data**: `First Entry JSON`. Có 2 toast `URL copied` (copy Production/Test URL); workflow chuyển `Active` (frame 021 [07:34]).
- Theo giảng viên: mở lại "test follow canva" [07:20] — workflow chưa lưu nên phải lưu và copy lại URL [07:24–07:43].
- Kết quả test (frame 023 [08:29], Response Status `200 OK`, Response Body):

```
{
  "error": 0,
  "status_minigame": 0
}
```

  Theo giảng viên: lỗi `error` = 0 và `status_minigame` = 0, tức khách **chưa tham gia minigame** [07:44–07:49]. Có thể **mã hoá** giá trị để mỗi khách chỉ được tham gia **một lần** (0 = chưa tham gia → cho tham gia) [07:51–08:02]; hoặc chỉ dùng để **checking** khách có tồn tại hay không [08:08–08:13].

### 5. Smax — rẽ nhánh bằng Go To Block [08:14–10:09]
- Theo giảng viên: map thuộc tính `error` từ response (Response Mapping của Json API) rồi thêm bước **"trích lỗi"** [08:14–08:25] (⚠ "trích lỗi" = check lỗi).
- Thẻ **Go To Block** #1 (frame 023 [08:29], 026 [10:09]): bộ lọc `Attribute` · `{{error}}` · `=` · `-1` → Go to block: `báo lỗi ecom order` (theo giảng viên: `-1` thì cho khách **thử lại** [08:28–08:37]).
- Block mới `báo lỗi ecom order` (frame 024 [09:05]): thẻ **Text** `Mã đơn hàng bạn nhập không tồn tại trên hệ thống. Vui lòng kiểm tra lại.` [08:44–08:54]; thêm nút ("Add new button") tên **`Thử lại`**, loại BLOCK, trỏ về block đầu (dropdown chọn block: `Welcome Block`, `Default Block`, `Block`, `báo lỗi ecom order`) [08:59–09:19] (frame 025 [09:13]). Theo giảng viên: quay về block đầu để khách nhập lại [08:59].
- Thẻ **Go To Block** #2 (frame 026 [10:09]): `Attribute` · `{{error}}` · `=` · `0` → Go to block: `xem bói` [09:31–09:51]. Theo giảng viên: `error = 0` thì chạy tiếp, cho phép khách "xem thần số học, tóm lại là xem bói" [09:36–09:51].
- Block `xem bói` (frame 027 [10:35]): thẻ **Text** `Bạn muốn xem gì?` + nút [10:04–10:22].
- Theo giảng viên: đây là bản làm đơn giản để mọi người hình dung quá trình; ngoài thực tế cần chú ý **câu chữ** [10:17–10:33].
- Frame 023 [08:29] và 026 [10:09]: tên block `Block` đã đổi thành **`Check ecom order`** (frame 026).

### 6. Block `Xem tuổi hợp mệnh` — Postman và Json API [10:33–14:36]
- Theo giảng viên: dựa vào "đống API" của khoá (thần số học, tuổi hợp mệnh…), làm **tuổi hợp mệnh trước** [10:33–10:56].
- Postman, collection "API xem bói STTTv4", request `Tuổi hợp mệnh` (frame 028 [10:47], 030 [11:15]): `POST`, tab Body `form-data`:

| Key | Value mẫu (trên màn hình) |
|---|---|
| `order_id` | `11111111` (số giả) |
| `tracking_id` | `123456` |
| `event` | `tuoihopmenh` |
| `year` | `2000` |

  (URL: `<webhook-api-xem-boi>`, đã ẩn). Theo giảng viên: chỉ cần nhập **năm sinh** [11:05–11:17].
- Nút trong block `xem bói` (frame 029 [10:59]): Button Title `Xem tuổi hợp mệnh`, loại BLOCK, tạo block mới "Xem tuổi hợp mệnh" ("Add item") [10:41–10:59].
- Block `Xem tuổi hợp mệnh` — thẻ **User Input** (frame 031 [12:13]):
  - Message: `Để xem tuổi hợp mệnh, vui lòng gửi năm sinh của bạn cho mình nhé.`
  - Validation `Number` (giảng viên: năm sinh là dạng số [11:36–11:49]), Repeat `2`, Save Answer `{{year}}`.
  - Reply if `Not like a Number`: `Vui lòng gửi mỗi năm sinh cho mình thôi`.
  - Out of script: `1` `Hours` (theo giảng viên đặt "tầm 10 tiếng hoặc một tiếng" [12:06–12:13]).
- Thẻ **Text** (frame 032 [12:27]): `Đợi mình trong giây lát nhé.`
- Thẻ **Json API** (frame 033 [12:39], 051 [20:12]): method dropdown `GET / POST / PUT / DELETE` → chọn `POST` (theo giảng viên copy cả cấu trúc từ Postman [12:28–12:39]); URL = `<webhook-api-xem-boi>`; Body → PARAMS:
  - `order_id`: giá trị giả `111111111` (theo giảng viên đây là order ID của khoá STTTv4 [12:39–12:47]) — ⚠ ở frame 051 vẫn là số giả.
  - `tracking_id`: để trống (giảng viên: "chắc chắn nghe đi bạn đỏ trống được" [13:00–13:05], ⚠ ASR).
  - `event`: `tuoihopmenh`
  - `year`: `{{year}}` (giá trị khách vừa nhập [13:05–13:19])
  - Response Mapping: JSON Path `ketqua` → Save to Attribute `{{ketqua}}` (frame 051 [20:12]; theo giảng viên: map kết quả rồi hiển thị ra [13:30–13:44]).
- Test API với năm 2003 [13:11–13:30] (⚠ ASR "năm 2003"); kết quả trả về, map `ketqua`.
- Sau đó giảng viên **sửa lại từ đầu**: đổi attribute `ecom_order` cho khớp [14:03–14:09] và chuyển sang **thử trên điện thoại** [14:27].
- Bản đồ block (frame 034–036 [14:00–14:36]): `Check ecom order` ──Go To Block──→ `báo lỗi ecom order` và `xem bói`; `xem bói` ──nút Xem tuổi hợp mệnh──→ `Xem tuổi hợp mệnh` (User Input, Text, Json API, Text).

### 7. Test thực tế trên Messenger [14:27–17:21]
- Theo giảng viên: thử trên điện thoại; màn hình chat của page, bấm "Bắt đầu" (frame 037 [14:42], 039 [15:00]) → bot gửi câu giới thiệu rồi `Bạn vui lòng điền mã đơn hàng trên sàn TMĐT đã mua của bên mình.` [14:44–14:59]. Mở lại cấu hình User Input trong Smax (frame 039: timeout `10` `Hours`) và bảng NocoDB để copy một mã đơn (frame 040–041 [15:10–15:24]) [14:59–15:10].
- **Nhập sai lần 1** (một chuỗi vô nghĩa): bot trả "Bạn vui lòng đợi trong giây lát…" nhưng **không báo lỗi** (frame 041 [15:24], 042 [15:34]) [15:14–15:41]. Theo giảng viên: do chưa bật … "cái lỗi này nên nó sẽ continue" [15:39–15:42] — n8n Executions (frame 042 [15:34]) cho thấy nhiều lần chạy `Succeeded`.
- **Sửa**: mở NocoDB node → tab Settings, bật **`Always Output Data`**; `On Error` = `Continue`; `Execute Once` và `Retry On Fail` tắt (frame 043 [15:42]; frame 044 [15:48] quay lại canvas). Nhờ đó khi không tìm thấy mã, node vẫn xuất 1 item rỗng → If đi nhánh `false` → `error = -1`. (Đúng với kết luận chính thức bài 36; xem bảng đối chiếu.)
- **Nhập bừa lại** [15:44–16:00]: bot trả `Mã đơn hàng bạn nhập không tồn tại trên hệ thống. Vui lòng kiểm tra lại.` kèm nút **Thử lại** (frame 045 [16:25]) [16:00–16:02]. Bấm Thử lại, dán mã thật vừa copy → qua luồng [16:06–16:10].
- Theo giảng viên: qua được luồng nghĩa là xác định đó là **khách hàng thực tế đã mua hàng** vì chỉ họ mới có mã này [16:10–16:21].
- Bot: `Bạn muốn xem gì?` + nút `Xem tuổi hợp mệnh` (frame 045 [16:25]) → khách chọn → `Để xem tuổi hợp mệnh, vui lòng gửi năm sinh của bạn cho mình nhé.` (frame 046 [16:41]) [16:23–16:34]. Khách gõ "Sinh năm 2009" → bot nhắc `Vui lòng gửi mỗi năm sinh cho mình thôi`; gõ `2009` → bot `Đợi mình trong giây lát nhé.` rồi gửi kết quả (frame 047 [17:21]: "Năm sinh: 2009 ✅ Mệnh ngũ hành: … Thiên can: … Địa chi: … Cung mệnh: … Niềm mệnh: …" kèm danh sách tuổi hợp theo điểm) [16:34–16:47].
- Theo giảng viên: tính **ứng dụng** của kết quả "khá là cao" [16:47–16:54]; phần hiển thị có thể xử lý thêm để **xuống dòng đẹp hơn** — sẽ hướng dẫn sau [16:59–17:15]. ⚠ ASR "bọc qua nó tắm" chưa rõ nghĩa (có thể là bọc/xử lý bằng một bước AI).

### 8. Block `Xem thần số học` [17:15–21:18]
- Theo giảng viên: có thể build nhiều tính năng nữa, ví dụ xem thần số học; API này cần **họ tên, ngày sinh, tháng sinh, năm sinh** và tương tự API tuổi hợp mệnh nên **clone block** xuống để sửa [17:24–18:07] (frame 048 [17:35]: nút `Xem thần số học`, loại BLOCK).
- Postman `Thần số học` (frame 049 [17:53], 052 [20:20]), form-data:

| Key | Value mẫu |
|---|---|
| `order_id` | `11111111` |
| `tracking_id` | `123456` |
| `event` | `thansohoc` |
| `name` | (tên mẫu, bỏ) |
| `day` | `10` |
| `month` | `10` |
| `year` | `2010` |

- Thẻ **User Input** (frame 050 [19:07], 053 [21:18]) — 4 câu hỏi trong một thẻ; Out of script `0` `Minutes` (lúc [19:07]) rồi đặt "tầm một tiếng" [19:58]:
  1. `Để xem thần số học của bạn. Bạn vui lòng điền đầy đủ các thông tin dưới đây.` + `Họ tên đầy đủ của bạn là gì?` — `Text` — Repeat `2` — `{{name}}` [18:35–18:51]
  2. `Ngày sinh của bạn là?` — `Number` — `2` — `{{day}}` (frame 050: dropdown attribute cho chọn `email`, `phone`, `ecom_order`, `error`) [18:51–19:12]
  3. `Tháng sinh của bạn là?` — `Number` — `2` — `{{month}}` [19:12–19:21]
  4. `Năm sinh của bạn là?` — `Number` — `2` — `{{year}}` [19:21–19:39]
  - Reply if `Not like a Text` / `Not like a Number`: để nguyên mặc định tiếng Anh `What you've entered does not look like a text. Pl…` / `…does not look like a number. Please try again.` (frame 050) — theo giảng viên làm cơ bản, nâng cấp bằng **form** sẽ đẹp hơn nhưng làm nhanh cho bài hướng dẫn [18:23–18:35].
  - Theo giảng viên: lưu ý API nhận `day`, `month`, `year` là **number** [19:03–19:21].
- Thẻ **Set Attribute** đặt **trước** User Input (frame 053 [21:18]): User Attribute `{{ketqua}}`, Value để trống → mục đích **reset** kết quả cũ để không truyền xuống nữa [20:42–21:16]. Theo giảng viên: mỗi lần bắt đầu một flow mới thì reset hết kết quả đã có, vì "Smax thỉnh thoảng hay gặp vấn đề" [20:54–21:10]; giá trị chưa có thì **để trống** [21:10–21:16]. ⚠ ASR "boss".
- Thẻ **Json API** của khối này copy từ khối tuổi hợp mệnh (frame 051 [20:12]: vẫn `event = tuoihopmenh`, `year`) — sẽ đổi `event` → `thansohoc` và thêm `name`, `day`, `month` (làm tiếp ở phần sau của video) [20:12–20:28].
- Theo giảng viên: cũng trả về `ketqua` giống API trước [20:23–20:28].

### 9. Chặn nhập lại: Go To Block ở đầu `Check ecom order` [21:16–22:59]
- Vấn đề (theo giảng viên): khách đã điền thông tin và đã "thông luồng" rồi, nếu bấm bắt đầu lại thì **không muốn bắt nhập lại** mã đơn [21:16–21:37].
- Cách làm: thêm một thẻ **Go To Block** **ở đầu block `Check ecom order`** (frame 054 [21:56], đặt trước thẻ Text lời dẫn): `Attribute` · `{{error}}` · `=` · `0` → Go to block `xem bói` [21:37–21:57]. Theo giảng viên: attribute `error = 0` nghĩa là khách đã được xác thực → chạy thẳng đến phần xem bói [21:46–22:02].
- Theo giảng viên: khi test sẽ **không phải qua bước nhập lại** và hiện ngay "bạn muốn xem gì" [22:02–22:30]. Tài liệu Smax: các thẻ nằm **dưới** Go To Block bị bỏ qua nên đặt ở đầu là đúng ý đồ bỏ qua cả phần hỏi mã (xem bảng đối chiếu).
- Bản đồ block cuối phần (frame 055 [22:12], 056 [22:22]): `Check ecom order` (Go To Block, Text, User Input, Text, Json API, Go To Block ×2), `báo lỗi ecom order`, `xem bói`, `Xem tuổi hợp mệnh` (User Input, Text, Json API, Text), `Xem thần số học` (Set Attribute, User Input, Json API, Text).
- Giảng viên tắt/bật lại link để thử: lần "tắt đi" thì hiện **form bắt nhập thông tin** [22:30–22:42] ⚠ không rõ chính xác thao tác "tắt" (có thể xoá attribute `error` để quay về trạng thái ban đầu); sau đó test lại, **hiện thẳng nội dung xem** [22:46–22:54]. Bước chọn "xem thần số học" bắt đầu lúc [22:54] (họ tên mẫu, bỏ) và tiếp diễn sang phần 2.

### 10. Test "Xem thần số học" và lỗi kết quả quá dài [23:00–25:15]

- Quay lại luồng đã build ở phần trước (nhóm block `LẤY THÔNG TIN KH TRÊN SÀN`: `Check ecom order`, `báo lỗi ecom order`, `xem bói`, `Xem tuổi hợp mệnh`, `Xem thần số học`) [23:24, 23:49].
- Bot hỏi lần lượt "Họ tên đầy đủ của bạn là gì?", "Ngày sinh của bạn là?", "Tháng sinh của bạn là?", "Năm sinh của bạn là?" — người dùng trả lời tên, `10`, `8`, `2009` (dữ liệu test) [23:08–23:49 theo frame].
- Giảng viên nhận mình "chủ quan" vì đã làm lâu nhưng chưa test kỹ, quay lại kiểm tra [23:39–23:44].
- Mở thẻ Json API của block "Xem thần số học": URL POST (webhook n8n, ẩn → `<n8n_webhook_url>`), tab PARAMS có: `order_id`=`111111111`, `tracking_id`=`123456`, `event`=`thansohoc`, `year`=`2000`, `day`=`20`, `month`=`10` [24:55, 25:21]. Response mapping: JSON Path `ketqua` → Save to Attribute `{{ketqua}}`; khi bấm **Test API** trả `"error": 0`, `"message": "Success"`, `"ketqua": null`, `"tracking_id": "123456"`, `"copyright": "giapducthang.com - noti.education - course stttv4"` [24:55].
- Mở Postman (collection "API xem bói STTTv4" gồm: Thần số học, Tuổi hợp mệnh, Xem tuổi vợ chồng, Sim số đẹp, Tarot) gọi `POST` form-data với `order_id`, `tracking_id`, `event`=`thansohoc`, `name`, `day`, `month`, `year` → trả 200 OK, ~4.04 KB, `ketqua` rất dài [25:01–25:53 theo frame]. Giảng viên: API chạy đúng nhưng kết quả quá dài nên trong Smax Json API không hiển thị/nhận được; phải làm kiểu khác [24:55–25:15].

### 11. Chuyển sang mô hình: Smax bắn đi, n8n gọi API, bắn ngược lại [25:15–28:50]

- Ý tưởng (theo giảng viên): tận dụng cái đã học, dùng n8n "gắn API" để lấy dữ liệu rồi bắn lên (kết quả) thay vì lấy trực tiếp từ Smax [25:21–25:49].
- **n8n – HTTP Request (tạo tay)**: Method `POST`, URL = URL API (copy từ Postman), Authentication `None`, bật **Send Body**, Body Content Type `Form-Data`, Parameter Type `Form Data`, thêm các tên `order_id`, `tracking_id`, … [26:05–27:09 theo frame; 26:05 "body form-data"].
- Điền giá trị cho `order_id`, `tracking_id`, `event`, `name`, `day`, `month`, `year` — `event` giữ nguyên `thansohoc` [26:21–27:08].
- Giảng viên **tạm thời bỏ dữ liệu cứng** và truyền dữ liệu từ Smax sang **Webhook1** của n8n (nút "Listen for test event"; HTTP Method `POST`, Authentication `None`, Respond `Immediately`; frame hiện toast "URL copied"; URL/path ẩn → `<n8n_webhook_test_url>`) [27:14, 27:17 theo frame].
- Trong Json API của Smax thêm param thứ 8 tên **`id`** = attribute ID người dùng `{{id}}` để sau này n8n biết gửi tin ngược lại cho ai [27:26–27:35]. Bấm **Test API** → Webhook1 nhận được `headers`, `params`, `query`, `body` (`order_id`, `tracking_id`, `event`, `year`, `day`, `month`, `id`) [27:37–27:43, 27:45]. Smax test trả `"message": "Workflow was started"` — đúng với Respond *Immediately* [28:35].
- Giảng viên pin/lưu data Webhook (không cần phần kết quả) rồi sửa HTTP Request [27:43–27:48].
- Sửa các param bằng **Edit Expression** (kéo từ Input Webhook1):
  - `order_id` = `{{ $('Webhook1').item.json["body"]["order_id"] }}` [28:05 verbatim theo frame].
  - `tracking_id`, `event` chuyển thẳng từ body webhook (kéo thả) [28:07–28:15].
  - `name` ban đầu không được chuyển → Result `[undefined]`; giảng viên thêm `{{ $('Webhook1').item.json["body"]["name"] }}` [28:17–28:23 theo frame]. Đồng thời trong Smax thêm param `name` = thuộc tính tên khách (frame: giá trị test là họ tên) [28:24–28:46].
- Test HTTP Request: Output có `error`: `0`, `message`: `Success`, `ketqua`: "Tên bạn … Sinh ngày … Bài học đường đời ứng với số 5 …", `tracking_id`: `123456`, `copyright` [29:09–29:15 theo frame]. Giảng viên: kết quả đã ra [29:09].

### 12. Tạo block nhận kết quả + Broadcast API [29:16–31:30]

- Câu hỏi: làm sao bắn ngược kết quả về khách? [29:16–29:23].
- Trong Smax tạo **block mới** tên `ketqua thansohoc` (nhóm cùng `LẤY THÔNG TIN KH TRÊN SÀN`) [29:23–29:30; frame 29:41].
- Bật **Create Broadcast API** (biểu tượng trên thanh block) → hộp thoại **Broadcast API [ketqua thansohoc]** gồm: **Post API** (`https://api.smax.bot/public/bots/<bot_id>/send`), **Headers** (`Authorization: Bearer <token>`), **Body** (`api_id`, `customer_id: null`, `block_id`), **Or Post API** (URL gộp query) [29:35–29:55 theo frame]. Giảng viên chọn **private token** và đặt tên token "ai/AI" (⚠ ASR "kẻ kẻ ai"), rồi bấm lưu — toast "Copy text to Clipboard success", "Save success!" [29:45–29:55].
- Copy URL gộp (**Or Post API**). Dán tạm vào một thẻ **Note** để xem: dạng `https://api.smax.bot/public/bots/<bot_id>/send?api_id=<api_id>&block_id=<block_id>&customer_id=<customer_id>&access_token=<token>` [29:56–30:05 theo frame; dạng URL suy từ frame 30:05].
- Trên n8n thêm node **HTTP Request1** sau HTTP Request: Method `POST`, bật mở rộng ô URL, **dán URL vừa copy** [30:07–30:15].
- Sửa URL bằng **Edit Expression**: giữ nguyên phần query, thay giá trị `customer_id` bằng `{{ $('Webhook1').item.json["body"]["id"] }}` (ID người dùng từ Webhook1) — Result hiển thị URL đầy đủ với `customer_id` thật [30:20–30:37; frame 30:51].
- Giảng viên nói thêm: lúc test dùng nick Facebook cá nhân, nên có lúc copy thẳng ID của nick vào; thực tế sẽ lấy theo khách [30:41–31:00]. Trong Smax mục **Customers** ở frame cho thấy `id` của khách (thuộc tính hệ thống `id`, `messenger user id`, …) — mọi giá trị ẩn [31:04].
- **HTTP Request1 – Body**: bật Send Body, Body Content Type `JSON`, Specify Body `Using Fields Below`, Body Parameters: `Name` = `ketqua`, `Value` (Expression) = `{{ $('HTTP Request').item.json["ketqua"] }}` [31:07–31:22; frame 31:14, 31:22].
- Authentication `None`, Send Query Parameters tắt, Send Headers tắt [frame 31:14].
- Workflow n8n sau bước này (frame 31:30): `Webhook1 → HTTP Request → HTTP Request1`; workflow cũ "check order" (Webhook → NocoDB → If → Edit Fields / Edit Fields1) nằm cùng canvas, tên workflow `My workflow 83`, trạng thái Active [31:30].

### 13. Hoàn thiện block `ketqua thansohoc` và test thật [31:29–34:16]

- Trong block `ketqua thansohoc` thêm thẻ **Text** với nội dung `{{ketqua}}` (attribute) — giảng viên: phải thêm một thẻ để hiển thị kết quả [31:29–31:44; frame 31:44].
- Quay lại block "Xem thần số học": **xoá response mapping** (JSON Path `ketqua`→`{{ketqua}}`), đưa về trạng thái mặc định; để lại Text `{{ketqua}}` ngoài (frame 32:04). Giảng viên: đặt lại sạch ("reset") vì Smax hay dính kết quả cũ [31:54–32:02].
- Bật workflow n8n (Active) và test thực: bấm "Xem thần số học", nhập ngày `9`, tháng `8`, năm `1975` (test) [32:08–32:32].
- Mở tab **Executions** n8n: thấy execution mới (`Succeeded`; Webhook1 → HTTP Request → HTTP Request1 đều xanh) [32:32–32:44 theo frame].
- Messenger nhận kết quả "Tên bạn: … Sinh ngày: … Bài học đường đời ứng với số 5 …" dài nhiều đoạn [32:58–33:04].
- Giảng viên giải thích nguyên nhân: kết quả quá dài nên **không dùng Json API trực tiếp để nhận được**; cần công cụ trung gian lấy dữ liệu rồi bắn lại [32:49–33:01].
- Test lần nữa: bấm lại từ đầu (xoá lịch sử), chọn "Xem thần số học", tên test, ngày `17`, tháng `6`, năm `2010` → kết quả dài gửi về [33:22–33:52]. Giảng viên: câu chuyện thần số học nhiều nội dung nên dài; theo kinh nghiệm của ông, tới 95% người dùng sẽ xem hết [33:59–34:11].

### 14. Thêm "Xem sim hợp mệnh" (thu số điện thoại) [34:16–41:30]

- Mục tiêu giảng viên nêu: người dùng xem lần lượt qua phễu thì **để lại số điện thoại**; theo suy nghĩ của người bình thường, họ sẽ để lại SĐT luôn [34:35–35:48].
- Tạo thêm nút/block mới: block `Xem sim hợp mệnh`; nút "Xem sim hợp mệnh" gắn BLOCK `Xem sim hợp mệnh` trong thẻ nút ở block `xem bói` (hộp thoại Button: Button Title `Xem sim hợp mệnh`, tab BLOCK, `Set Attributes` bỏ chọn, nút Save) [34:21, 34:28 theo frame].
- Giảng viên **clone** các thẻ của "Xem thần số học" vì "bản chất các luồng này giống nhau, mình đã cố làm API giống hết" [34:55–35:07, 37:30–37:35].
- **Thẻ Set Attribute** (đầu block): User Attribute `{{ketqua}}`, Value để trống → mục đích xoá kết quả cũ [frame 39:29].
- **Thẻ User Input** của block `Xem sim hợp mệnh` (frame 37:29, 39:29, 41:34):

| Message to User | Validation | Repeat | Save Answer to Attributes |
|---|---|---|---|
| "Để xem sim hợp mệnh. Bạn vui lòng điền đầy đủ các thông tin dưới đây. Vui lòng điền SĐT bạn muốn xem" | Phone | 2 | `{{phone}}` |
| "Ngày sinh của bạn là?" | Number | 2 | `{{day}}` |
| "Tháng sinh của bạn là?" | Number | 2 | `{{month}}` |
| "Năm sinh của bạn là?" | Number | 2 | `{{year}}` |
| "Giờ sinh của bạn là?" | Number | 2 | `{{giosinh}}` |
| "Phút sinh của bạn là?" | None | 2 | `{{phutsinh}}` |
| "Giới tính của chủ SĐT là (nam hoặc nữ)" | Text | 2 | `{{gioitinh}}` |

  - Reply if: *Not like a Text* → "Vui lòng điền đúng họ và tên của bạn"; *Not like a Number* → "Vui lòng điền đúng định dạng"; *Not like a Phone Number* → "Vui lòng điền đúng SĐT cần xem" [37:29 frame]. Out of script "User Input" if user don't answer in `1` `Hours` [frame 37:29].
  - Giảng viên: chỗ giới tính ghi "nam hoặc nữ"; trong thực tế nên làm **form** cho khách điền để đúng định dạng [36:36–37:06].
  - Ghi chú: ở frame, Messenger bot hỏi "Giờ sinh", "Phút sinh", "Giới tính của chủ SĐT là (nam hoặc nữ)" [40:23, 40:41].
- Postman "Sim số đẹp": POST form-data, key: `tracking_id`=`123456`, `event`=`simsodep`, `phone`=`<số điện thoại test>`, `day`=`10`, `month`=`10`, `year`=`2000`, `giosinh`=`15`, `phutsinh`=`30`, `gioitinh`=`nam` (cột Description: "nam hoặc nữ") [34:46 frame]. Giảng viên: thêm `phone`, giờ sinh, phút sinh, giới tính so với thần số học [37:44–37:51].
- **Thẻ Json API** của `Xem sim hợp mệnh` (POST tới webhook n8n production, URL ẩn → `<n8n_webhook_url>`; Show Typing tắt; Headers rỗng; Body tab PARAMS) có các param: `order_id`=`111111111`, `tracking_id`=`123456`, `event`=`simsodep`, `year`, `day`, `month`, `id`=`{{id}}`, `name` (giữ nguyên/không cần — giảng viên nói "cái này không cần"), `phone`=`{{phone}}`, `giosinh`=`{{giosinh}}`, `phutsinh`=`{{phutsinh}}`, `gioitinh`=`{{gioitinh}}` [37:42–38:47; frame 40:51, 41:18].
- Giảng viên thay `event` thành `simsodep`, map `phone`, `giosinh`, `phutsinh`, `gioitinh` từ thuộc tính khách đã nhập; giới tính là phần khách tự nhập [37:44–39:07].
- Test lần 1 trên điện thoại: chọn "Xem sim hợp mệnh", điền SIM (`<số điện thoại test>`), ngày `10`, tháng `4`, năm `2020`, giờ `9`, phút `30`, giới tính `nam` → **không chạy** [39:33–40:17]. Giảng viên: kiểm tra lại, phát hiện **sai khai báo API/tham số** (nói "AI sai"; ⚠ ASR) rồi sửa [40:17–40:55]. Chi tiết nguyên nhân không nêu rõ trong lời nói [INFERENCE: sai tên key/mapping giữa Smax Json API và n8n].
- Test lại; Response của Test API có: `"error": 0`, `"message": "Success"`, `"ketqua": "Kết quả sim: <SĐT> với ngày sinh của bạn là : ngày 20/10/2000 dương lịch…"`, `"tracking_id": "123456"`, `"copyright": …` → kết quả ra được [41:06–41:18].
- Giảng viên **bỏ tắt Input** cho nhanh khi test (vì thông tin đã lưu sẵn trong attribute) và bấm thẳng "Xem sim hợp mệnh": bot gửi luôn kết quả [41:27–41:49].

### 15. Kết quả dạng JSON/xuống dòng và hướng xử lý [41:41–42:40]

- Tin nhắn nhận được: "Kết quả sim: <SĐT> với ngày sinh của bạn là : 30 ngày 20/10/2000 dương lịch ⚠ … Đánh giá tổng quát … Thể vận / Tài lộc / Công danh / Gia đạo / Tình cảm … Ý nghĩa 4 số cuối … Đây là loại: Sim tiên đồ … Điểm tổng quát: 2/10" — trên Messenger vẫn lẫn `\n` và dấu `=====` (frame 42:06, 42:38) [41:53 "tổng điểm được 2 trên 10"].
- Giảng viên: phần dấu gạch ngang `\n` là dạng **JSON**; vào n8n **xử lý (làm đẹp) trước**, rồi dùng cơ chế **bắn bằng Broadcast API** để kết quả xuống dòng đúng, không còn ký tự `\n` trong code [41:55–42:33].
- Giảng viên tổng kết: vừa build sơ qua một luồng follow (workflow) [42:35–42:40].

### 16. Kết lại: lưu SĐT, giá trị thương mại, recap [42:43–44:16]

- Khi khách để lại SĐT thì bước tiếp: **mang SĐT lên database lưu lại** (tương tự phần trước) [42:43–42:55].
- Giảng viên: thu thông tin khách hàng có nhiều mẹo/bước, tuỳ idea của bạn [43:00–43:08].
- Giảng viên (khẳng định cá nhân, không kiểm chứng): bộ API xem bói "rất mạnh"; riêng bộ sandbox này đem ra ngoài nhận làm dịch vụ "best cũng phải kiếm được tầm 10 triệu" [43:12–43:24].
- Giảng viên chốt: hướng dẫn từ A đến Z "một module dễ nhất" để **lấy SĐT khách hàng trên sàn**; kiểm tra đơn có đúng mua từ shop không; nếu đúng thì cho xem thần số học; video dài ~43–45 phút [43:29–43:56].
- Frame cuối (44:16): sơ đồ Excalidraw "Check thông tin mã đơn hàng trên sàn TMĐT (shopee, tiktokshop)" — Mục tiêu: "Thu thông tin khách hàng (SĐT) của khách hàng mua hàng trên sàn TMĐT → chăm sóc lại". Các node: Fb page / Tiktok Shop / Shopee / Zalo OA → QLBH → database trung gian; User (kh) –"điền id đơn hàng"→ Page –"automation"→ Check (diamond) → database trung gian; Check –"trả kết quả"→ User; KH đã mua hàng → Xem thần số học [44:16].

## 4. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Không tìm thấy mã đơn → nhánh sai không chạy, phải bật cài đặt ở node NocoDB [15:39–15:44] | n8n "Work with nodes": **Always Output Data** bật thì node xuất item rỗng khi không có dữ liệu (cảnh báo vòng lặp vô hạn nếu đặt trên node If) | **Khớp**: bật ở node **NocoDB** (không phải If) là đúng |
| Webhook trả JSON `{error, status_minigame}` về Smax [06:58–07:44] | n8n Webhook: `Respond = When Last Node Finishes` trả dữ liệu của node cuối; `Immediately` chỉ trả "Workflow got started"; `Response Data = First Entry JSON` | **Khớp**; cần đổi `Respond` vì mặc định `Immediately` không có dữ liệu để Smax map |
| Thẻ Json API: POST, Body PARAMS, Response Mapping JSON Path → attribute (`ketqua`) [03:41–04:49], [12:28–13:44] | Smax JsonAPI: hỗ trợ GET/POST/PUT/DELETE; content-type `multipart/form-data` (Body PARAMS) hoặc `json`; nhập đường dẫn JSON để lưu vào attribute | **Khớp** (header n8n ghi `application/x-www-form-urlencoded` ở frame 011 — khác chữ "multipart/form-data" trong tài liệu, [INFERENCE] chỉ là cách Smax gửi thực tế, n8n vẫn đọc được `body`) |
| User Input: Validation Text/Number, Repeat 2, câu "Reply if not like…", timeout [02:37–03:24], [18:23–19:58] | Smax Messenger User Input: Validation None/Text/Number/Phone/Email/Picture…; sai thì hỏi lại theo **Lặp lại**, quá số lần thì **bỏ qua câu hỏi**; thẻ dưới không chạy đến khi khách trả lời hết; hết thời gian thoát script mà chưa trả lời xong thì kịch bản bị bỏ qua; không lưu vào thuộc tính hệ thống | **Khớp**; lưu ý: Repeat = 2 nên nhập sai 2 lần là câu hỏi bị bỏ qua (bài chưa nhắc) |
| Go To Block theo `{{error}}`; đặt Go To Block ở đầu block để khách đã xác thực nhảy thẳng [08:14–10:09], [21:37–22:02] | Smax Go To Block: chuyển khách sang block khác; thẻ nằm **dưới** Go To Block bị bỏ qua | **Khớp** (và cần Go To Block #1 `error=-1` / #2 `error=0` đặt dưới cùng block, như frame 023/026) |
| Webhook n8n trả lời ngay sau khi Smax gọi (Smax test hiện `"message": "Workflow was started"`) [28:35] | Webhook node, Respond `Immediately`: "returns the response code and the message **Workflow got started**" | Đúng hướng; văn bản trên màn hình `Workflow was started` hơi khác chữ `Workflow got started` trong docs (⚠ có thể khác phiên bản) — không ảnh hưởng. |
| Smax Json API không hiển thị kết quả quá dài nên chuyển sang n8n + Broadcast [24:55–25:07, 32:49–33:01] | Docs Smax JsonAPI: thẻ gọi API và lưu response vào thuộc tính qua JSON path; hỗ trợ GET/POST/PUT/DELETE, body `multipart/form-data` (PARAMS) hoặc `json` | Docs không nêu giới hạn độ dài response. Lý do "quá dài" là **theo giảng viên**, không kiểm chứng được qua docs. |
| Thẻ User Input: Validation Phone/Number/Text/None, Repeat, "Trả lời nếu Không giống…", thoát sau X giờ [37:29 frame] | Messenger User Input: Validation None/Text/Number/Phone/…; lặp lại theo "Lặp lại"; có "Trả lời nếu Không giống..."; hết thời gian thoát tập lệnh thì kịch bản bị bỏ qua; lưu thuộc tính **không chọn thuộc tính hệ thống** | Khớp. Lưu ý docs cảnh báo thẻ dưới User Input không chạy đến khi khách trả lời hết. |
| Dùng Broadcast API (block) để gửi tin cho `customer_id` qua n8n [29:35–31:22] | Trang "Gửi broadcast" (bot-auto) chỉ mô tả tính năng **chiến dịch broadcast hàng loạt** (Tất cả, Tất cả khách đã nhắn tin, Khách nhắn tin trong 24h, Tin nhắn chăm sóc; giới hạn 50 tin/phút) | **Không tìm thấy** trang docs chính thức mô tả endpoint `Broadcast API [block]/send` trong bản đã fetch; phần này chỉ dựa trên màn hình. Lưu ý: kiểu "Khách nhắn tin trong 24h" gợi ý cửa sổ 24h — chưa kiểm chứng riêng cho API gửi 1-1 (⚠ [INFERENCE]). |
| Giảng viên: "tới 95% người ta xem hết" [34:05–34:11] | — | Số liệu kinh nghiệm cá nhân, không kiểm chứng. |
| URL Broadcast API chứa `access_token` dán thẳng vào node HTTP Request1 [29:56–30:37] | n8n HTTP Request: khuyến nghị lưu xác thực trong **Credentials** (Generic → Header Auth/Query Auth) | [INFERENCE] Nên đưa `access_token` vào credential thay vì để trong URL của node (dễ lộ khi export/chia sẻ template) |
| Thu SĐT qua phễu "Xem sim hợp mệnh" rồi lưu database [34:35–35:48], [42:43–42:55] | Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15 (hiệu lực 01/01/2026): chủ thể dữ liệu có quyền **được biết** và **đồng ý/không đồng ý**; cấm xử lý trái quy định | Bổ sung pháp lý: thông báo mục đích dùng SĐT (chăm sóc lại) ngay trong câu hỏi; xem [Bài 4 mục 6](bai-04-mindset-su-dung-api-xem-boi-dam-bao-co-dau-tien-tai-viet-nam.md) |

Nguồn: [n8n — Work with nodes (Always Output Data)](https://docs.n8n.io/build/understand-workflows/workflow-components/work-with-nodes); [n8n — Webhook node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook); [n8n — HTTP Request](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest); [Smax — JsonAPI](https://tailieu.smax.ai/bot-auto/the-chuc-nang/the-nang-cao/jsonapi); [Smax — Messenger User Input](https://tailieu.smax.ai/bot-auto/the-chuc-nang/facebook-messenger/messenger-user-input); [Smax — Go To Block](https://tailieu.smax.ai/bot-auto/the-chuc-nang/the-nang-cao/go-to-block); [Smax — Gửi broadcast](https://tailieu.smax.ai/bot-auto/gui-broadcast); [Bộ Công an — Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15](https://bocongan.gov.vn/chinh-sach-phap-luat/bai-viet/luat-bao-ve-du-lieu-ca-nhan-chinh-thuc-co-hieu-luc-thi-hanh-tu-ngay-01-01-2026-1767186124).

## 5. Nội dung xác nhận hoặc bổ sung từ màn hình

- Chỉ thấy trên màn hình: sơ đồ bài 36 (frame 001), danh sách SmaxBot (002), cây block và cấu hình thẻ Smax (006, 008, 023–036, 050–056), cấu hình node n8n (011–019, 022, 043), bảng NocoDB (014, 040), Postman (028, 030, 049, 052), Messenger trên điện thoại (037–047), danh sách Executions của n8n (042).
- Giá trị hiển thị của từng thẻ/node/biểu thức đã chép nguyên văn ở trên; `{{ 0 }}` ở `status_minigame` lấy từ frame 015.
- **Đã ẩn / không chép:** URL webhook n8n (Test/Production, path có tên giảng viên), tên page/doanh nghiệp trên Messenger và tên các bot/page khác trong danh sách SmaxBot (frame 002), tên Base NocoDB, email trong credential, mã đơn hàng thật (`ecomCode`, `OrderCode`, `OrderId`, `Id`), record ID, thời gian tạo đơn, tên người dùng/hội thoại trên Messenger (frame 044), tên mẫu nhập vào thần số học, số điện thoại/ID người dùng nếu có; token n8n/Smax (nếu hiện).
- Bỏ qua ~1 s cửa sổ Bandicam ở đầu/cuối video.
- Chỉ nhìn thấy trên màn hình (không nói bằng lời): cấu trúc các thẻ trong block `xem bói` / `Xem thần số học` / `Xem sim hợp mệnh` (User Input, Set Attribute, Json API, Text) [23:24–23:49, 39:29, 41:34]; tên các request trong Postman collection "API xem bói STTTv4": `Thần số học`, `Tuổi hợp mệnh`, `Xem tuổi vợ chồng`, `Sim số đẹp`, `Tarot` [25:01, 34:46]; body form-data của request `Thần số học`: `order_id`, `tracking_id`, `event`=`thansohoc`, `name`, `day`, `month`, `year` [25:01].
- Hộp thoại Broadcast API với 4 trường Post API / Headers / Body / Or Post API [29:55]; expression URL có `customer_id={{ $('Webhook1').item.json["body"]["id"] }}` [30:51 frame]; HTTP Request1 body JSON `ketqua` = `{{ $('HTTP Request').item.json["ketqua"] }}` [31:14–31:22 frame].
- Messenger hiển thị thông điệp bot: "Bạn muốn xem gì?" với nút "Xem tuổi hợp mệnh", "Xem thần số học", "Xem sim hợp mệnh" [33:12, 34:16, 42:06].
- n8n Executions và workflow `My workflow 83` (Active) [32:44, 42:18].
- Đã ẩn: Webhook URL / test URL / path n8n (`<n8n_webhook_url>`, `<n8n_webhook_test_url>`); URL Smax Broadcast API gồm `<bot_id>`, `api_id`, `block_id`, `customer_id`, `access_token` (token Bearer/JWT); ID khách trong Customers; họ tên người test, họ tên/ID Messenger của khách, số điện thoại SIM test, mã đơn test (`order_id` giá trị giả `111111111` là dữ liệu mẫu, giữ nguyên); email/tên tài khoản hiển thị trong ảnh.

## 6. Điểm đã xác minh / cần xem lại

- "con bóp"/"con bót" = bot; "con nét mắt (bóp cũ/AI mới)" ≈ Smax (bot cũ / Smax AI mới) [00:32–00:35]; "Pet" = page [00:49]; "tựa ANZ" = từ A–Z [00:03]; "sản xuất học" = thần số học [00:03]; "tham gia mấy cái việc xem sản xuất học" = xem thần số học.
- "mã đơn hàng ... mạng nhật tử" = TMĐT; "đi con order" ≈ attribute `ecom_order` [03:57–04:23] (ASR "đi con", "con mà order"); "Cô đi con"/"e-com" = ecom.
- "Webhub"/"Word Setup"/"Webhub 1" = Webhook (phần 2).
- "chết/trách/trích" = check; "trích lỗi" = check lỗi [08:23]; "cốt/cột" = `error` (ASR "lỗi" bị nhầm "cốt") [09:31–09:36]; "trừ 1" = `-1`.
- "Startup Minigame" [05:25] ≈ `status_minigame`; "xét cái mẫu theo cái chuẩn" [05:55] = đặt cấu trúc trả về theo một chuẩn chung.
- "tuổi hợp mạnh" = tuổi hợp mệnh (`tuoihopmenh`); "thần số học" đôi khi ASR "tần số học", "thần du học".
- "test follow canva" [07:20] ≈ test workflow canvas; "Google Follow/cuộc follow" = workflow.
- ⚠ [06:26] không thấy rõ biểu thức `status_minigame` cuối cùng trong Edit Fields.
- ⚠ [13:11–13:30] "năm 2003" test Json API; không thấy kết quả.
- ⚠ [16:54–17:15] "bọc qua nó tắm rồi để bạn xử lý kế ai" — ý có thể là bọc kết quả qua một bước AI để xuống dòng/định dạng đẹp hơn (giảng viên hứa hướng dẫn sau) — chưa chắc.
- ⚠ [22:19–22:42] thao tác "tắt đi / ấn lại link" không rõ; kết luận chắc chắn chỉ là: có Go To Block `error = 0 → xem bói` ở đầu block 1 và test sau đó vào thẳng "xem bói".
- Timestamp của frame 003 [01:05] chỉ là nền desktop (không có nội dung).
- "Webhub" = Webhook; "Word Setup" = Json API / Workflow setup ⚠ [27:53]; "Checking ID" = `tracking_id`; "Order ID" = `order_id`.
- "tấm n"/"8M"/"N88N" = n8n [27:21, 42:02]; "ghét/ghen" = get; "trách/chết/chắc" = check/test tuỳ ngữ cảnh; "Google Follow/bục follow" = workflow/flow; "Boss Craft API" / "BossCraft API" = Broadcast API [29:35]; "túc cần" = token [29:45]; "kẻ kẻ ai" ⚠ tên token (có thể là "AI") [29:45]; "tp request" = HTTP request [30:07]; "Edit Expression … Note" = Edit Expression, chọn node HTTP Request [30:20]; "Webhub 1" = Webhook1 [30:28]; "xem xin hợp mạnh" / "xin số đẹp" = xem sim hợp mệnh / sim số đẹp [34:21–34:31]; "đọc phone" = `{{phone}}` ⚠ [35:33]; "nằm bờ này sau sinh" = giờ sinh ⚠ [35:55]; "cái ai này mình là ai sai" ⚠ [40:43] — lỗi cấu hình API, chi tiết không rõ; "tần số học"/"thần số học" = thần số học [22:54].
- Không rõ [27:01–27:21]: giảng viên nói gắn "tạm truyền dữ liệu sang con test" — hiểu là Webhook test URL.
- Không rõ [37:07–37:23]: câu cuối về thông báo "vui lòng điền tốt/cần xem".
- Không rõ [40:17–40:55]: nguyên nhân lỗi trong test lần 1 của sim hợp mệnh (không nêu cụ thể).
- Frame 34:46/37:51 (Postman "Sim số đẹp"): key giờ sinh hiển thị `giosinh` (đọc từ ảnh nhỏ — ⚠); trong mô tả có "nam hoặc nữ".
- Số liệu "10 triệu", "95%" là phát biểu của giảng viên, không kiểm chứng.
