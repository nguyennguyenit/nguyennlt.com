# Bài 31 — DMT: Gửi tin nhắn thông báo từ Zalo cá nhân đến Zalo cá nhân

> Nguồn: `videos/Bài 31 DMT – Gửi tin nhắn thông báo từ Zalo cá nhân đến Zalo cá nhân.mp4` (10:10). Transcript: `transcripts/bai-31.md`. Ảnh màn hình: `frames/bai-31/` (30 khung hình: form LadiPage, workflow n8n, Smax Bot-Auto kênh Zalo cá nhân, Find/Add ZaloUser, JsonAPI, HTTP Request n8n).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức (**Thỏa thuận sử dụng dịch vụ Zalo** cho tài khoản cá nhân, **Zalo OA/ZNS (ZBS)**, **Smax — kênh/trigger/thẻ Zalo cá nhân & Bot API**, **n8n Webhook/HTTP Request/If**), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 29](bai-29-ban-thong-tin-mua-hang-qua-messenger-khi-khach-hang-mua-hang-tren-website-landingpage-hoac-cua-hang-offline-phan-2.md) (webhook n8n + datatable, "luồng follow" dùng lại ở đây), [Bài 27](bai-27-huong-dan-tinh-nang-bot-api-tinh-nang-nang-cao-ket-noi-cac-nen-tang-voi-chatbot-rat-quan-trong.md) (Bot API), [Bài 26](bai-26-huong-dan-tinh-nang-json-api-tinh-nang-nang-cao-ket-noi-cac-nen-tang-voi-chatbot-rat-quan-trong.md) (JsonAPI), [STTTv4 Bài 12](../../stttv4-automation-va-ai/notes/bai-12-gioi-thieu-zalo-oa-zns.md), [STTTv4 Bài 14](../../stttv4-automation-va-ai/notes/bai-14-zalo-oa-zca-dev-zalo.md), [STTTv4 Bài 15](../../stttv4-automation-va-ai/notes/bai-15-xin-template-zns.md) (đường chính thống: Zalo OA/ZNS).

## 1. Tóm tắt

- **Mục tiêu:** khi khách đăng ký trên landing page, dùng **nick Zalo cá nhân của mình** gửi thông tin sang **nick Zalo cá nhân của khách** [00:03–00:19]. Dùng lại "luồng follow" (workflow n8n) và node Webhook nhận dữ liệu từ landing đã làm ở video trước [00:22–00:38] (frame 001–002: form LadiPage gồm Họ và Tên, Email, Số điện thoại, nút "Đặt ngay"; workflow n8n `Webhook → NocoDB → If → HTTP Request`).
- **Điểm khó (theo giảng viên):** gửi tới Zalo **cá nhân** dài hơn gửi nhóm, vì **phải lấy được PID của user** mình định gửi [02:17–02:30]. Do đó cần **2 trigger Bot API** trong Smax: (1) **Get Zalo cá nhân** — tra SĐT → lấy PID; (2) **Gửi tin nhắn từ zalo cá nhân đi zalo cá nhân** — gửi tin tới PID đó [01:00–01:09, 06:35–07:00].
- **Bước tra PID:** n8n gọi HTTP Request vào trigger (1), truyền SĐT vào thuộc tính `phone_check_zalo_canhan`; trong Smax thẻ **Find/Add ZaloUser** tìm user theo SĐT, lưu `pid_zalo_canhan`, `name_zalo_canhan`, `avata_zalo_canhan` rồi rẽ nhánh **tìm thấy / không tìm thấy thông tin** [03:20–04:54] (frame 013–020).
- **Rủi ro nick bị khóa tìm kiếm:** nếu khách đóng chế độ cho phép tìm kiếm bằng SĐT, vẫn ra PID nhưng ở dạng "không khả dụng"; giảng viên thêm điều kiện chặn bằng một chuỗi ký tự cố định (đặt trong mô tả video) [05:12–06:20] (frame 020: `zlwundefined`).
- **Bước gửi:** thẻ **JsonAPI** trong block "tìm thấy thông tin" gọi trigger (2) bằng Header (`Authorization`) + Body JSON `customer.pid = {{pid_zalo_canhan}}`, `page_pid` = PID nick của mình, `attrs` để truyền dữ liệu cần gửi [06:35–09:30] (frame 022–029).
- Video **kết thúc ở phần hướng dẫn cấu hình**; **không có demo tin nhắn đến máy khách** và không cho xem nội dung thẻ ZaloUser Message/Request Friend (⚠ mục 6). Giảng viên nhấn mạnh phải thực hành nhiều và xem kỹ video JSON API [09:40–09:52].
- ⚠ Đối chiếu: Thỏa thuận Zalo **cấm đăng nhập và sử dụng dịch vụ bằng phần mềm bên thứ ba không được Zalo chấp thuận** và cho phép **hạn chế/khóa tài khoản** (mục 4); video **không cảnh báo rủi ro này**.

## 2. Sơ đồ

Luồng tổng (theo lời giảng + frame 002, 013–030):

```mermaid
flowchart LR
  LP["LadiPage: form đăng ký"] -->|"Webhook POST: name, email, phone"| WH["n8n: Webhook"]
  WH -->|"HTTP Request: customer.pid, page_pid, attrs phone_check_zalo_canhan"| T1["Smax: Bot API 'Get Zalo cá nhân'"]
  T1 --> B1["Block 'Get PID zalo cá nhân': Set Attributes + Find/Add ZaloUser"]
  B1 -->|"If found"| F["Block 'tìm thấy thông tin'"]
  B1 -.->|"If not found"| NF["Block 'không tìm thấy thông tin'"]
  F -.->|"Go To Block nếu pid = zlwundefined"| NF
  F -->|"thẻ JsonAPI: Header + Body JSON"| T2["Smax: Bot API 'Gửi tin nhắn từ zalo cá nhân đi zalo cá nhân'"]
  T2 --> B2["Block 'Gửi thông tin từ zalo cá nhân đi zalo cá nhân': ZaloUser Request Friend + ZaloUser Message"]
  B2 -->|"tin nhắn Zalo cá nhân"| KH["Zalo cá nhân của khách"]
```

## 3. Thiết lập và luồng chi tiết

### 3.1. Điều kiện trước [00:40–00:52]

- Theo giảng viên: phải chọn kênh **Zalo user (Zalo cá nhân)** — phần "add-on" (cách kết nối Zalo cá nhân vào Smax) xem trong hướng dẫn của Smax, **không làm lại ở video này** [00:45–00:52]. Trong video cấu hình đều chọn "Áp dụng trên kênh zaloweb được chọn" (frame 004, 022) — nick cá nhân đã kết nối sẵn.
- Dữ liệu lấy từ **node Webhook của luồng follow** (đã nhận `name`, `email`, `phone`, `link` từ LadiPage — frame 007, 013) [00:29–00:38].

### 3.2. Trigger 1 — Bot API "Get Zalo cá nhân" [00:52–01:30] (frame 003–006, 010)

Vào **Bot-Auto → Bot API → Tạo mới Trigger** [00:52–01:04]. Cấu hình thấy trên màn hình (frame 004–005):

| Trường | Giá trị trên màn hình |
|---|---|
| Tên API | `Get Zalo cá nhân` |
| Áp dụng trên các kênh | "Áp dụng trên kênh zaloweb được chọn" (chọn 1 nick cá nhân — tên không chép) |
| API Token | `API Token` (loại token riêng của trigger) |
| Khách hàng | `Hệ thống` (tuỳ chọn còn lại: `Zalo User`) |
| Đặt Attributes | để trống |
| Dẫn tới block | tạo mới (nút "Thêm mới" trong danh sách block) |

- Hộp "Tạo mới block" (frame 005) [01:17–01:22]: Tên Block `Get PID zalo cá nhân`; Nền tảng `ZaloUser`; Trong Nhóm `Digital Marketing Technical nâng cao`.
- Sau khi lưu, Smax hiển thị **Post API** (URL), **Headers** (`{ "authorization": "Bearer …" }`), **Body**, và **Hoặc Post API** (URL gộp query) (frame 006, 010). Body mẫu mặc định:

```json
{
  "customer": {
    "pid": "",
    "page_pid": ""
  },
  "attrs": [
    {
      "name": "",
      "value": ""
    }
  ]
}
```

- URL và token **không chép** (xem mục 7).

### 3.3. n8n — HTTP Request gọi trigger 1 [01:31–03:20] (frame 007–009, 013)

Theo giảng viên: tạo node **HTTP Request** mới, method **POST**, gửi dữ liệu vào trigger để chạy node Zalo [01:31–01:44]; điền **header** rồi **body** [01:48–01:59]. Cấu hình thấy trên màn hình (frame 007):

| Tham số | Giá trị |
|---|---|
| Send Headers | bật; Specify Headers = `Using JSON` |
| Header JSON | `{ "Authorization": "Bearer <token API của trigger>" }` (token không chép) |
| Send Body | bật; Body Content Type = `JSON`; Specify Body = `Using JSON` |
| JSON (Expression) | xem dưới |

Body JSON (Expression, frame 013) — các giá trị ID che:

```json
{
  "customer": {
    "pid": "<PID nick 'trợ lý' — lấy trong Nhắn tin của Smax>",
    "page_pid": "<PID nick Zalo của mình — lấy trong Nhắn tin của Smax>"
  },
  "attrs": [
    {
      "name": "phone_check_zalo_canhan",
      "value": "{{ $json.body.phone }}"
    }
  ]
}
```

- Giá trị `value` kéo từ trường **`phone`** của Webhook (frame 013 thấy tooltip `phone` khi kéo) [03:03–03:20] — `[INFERENCE]` biểu thức chính xác là `{{ $json.body.phone }}` (ô `value` trống ở frame 013, biểu thức hiển thị sau khi kéo).
- **`page_pid`:** theo giảng viên, vào **Nhắn tin** của Smax, copy "page PID" ở phần trên cùng rồi dán vào [02:30–02:48]. **`pid`:** copy từ một nick khác (ở đây giảng viên dùng nick "bạn trợ lý" của mình) — "chính là PID của nick user này" [02:50–03:01]. `[INFERENCE]` `pid` ở bước này chỉ là "khách hàng đại diện" để trigger chạy; PID thật của khách do bước Find/Add ZaloUser tìm ra.
- Hộp thoại Body của Smax (frame 008–009) cho thấy giảng viên dán nguyên body mẫu vào ô Expression của n8n rồi sửa [02:04–02:26]; giảng viên nói thêm "chuyển phone, phone check Zalo cá nhân" để lấy SĐT từ biến Webhook [03:03–03:20].

### 3.4. Smax — block "Get PID zalo cá nhân" [03:20–06:20] (frame 014–020)

Block gồm 2 thẻ (frame 016, "Content cards: 2"):

1. **Set Attributes** [03:58–04:21] (frame 016): Tên thuộc tính `phone_check_zalo_canhan` (không có trong danh sách → bấm "Thêm mới" để tạo); Giá trị để trống (cảnh báo Smax: "Thẻ Set Attributes đã được thay đổi! Vui lòng lưu lại phiên bản chỉnh sửa mới nhất!"). Theo giảng viên: thêm thuộc tính mới để Smax nhận SĐT từ n8n, sau đó xóa thẻ này đi [04:04–04:16] (`[INFERENCE]` thẻ chỉ để tạo thuộc tính; trong frame 017–018 block chỉ còn thẻ Find/Add ZaloUser, "Content cards: 1").
2. **Find/Add ZaloUser** [03:34–04:54] (frame 015–018):

| Trường | Giá trị trên màn hình |
|---|---|
| Trang | nick Zalo cá nhân đã kết nối |
| Số điện thoại | `{{phone_check_zalo_canhan}}` (hiển thị dạng nhãn thuộc tính) |
| Nếu tìm thấy user | tick **Tạo mới khách hàng** (không tick "Kết bạn") |
| Lưu PID của khách hàng vào attribute | `pid_zalo_canhan` |
| Lưu tên của khách hàng vào attribute | `name_zalo_canhan` |
| Lưu ảnh đại diện của khách hàng vào attribute | `avata_zalo_canhan` (viết đúng như màn hình) |
| Đến block nếu tìm thấy | `tìm thấy thông tin` |
| Đến block nếu không tìm thấy | `không tìm thấy thông tin` |

- Theo giảng viên: tạo khách hàng mới và lưu 3 giá trị (PID, tên, ảnh) lần lượt vào `pid_zalo_canhan`, `name_zalo_canhan`, `avata_zalo_canhan` [04:16–04:37]; số điện thoại chính là biến truyền từ n8n [03:48–03:55].
- Sơ đồ block (frame 019): `Get Zalo cá nhân (trigger) → Get PID zalo cá nhân (Find/Add ZaloUser: If found / If not found) → tìm thấy thông tin / không tìm thấy thông tin` [04:37–05:12].

### 3.5. Rủi ro: nick khóa tìm kiếm bằng SĐT [05:12–06:20] (frame 020)

- Theo giảng viên: nếu nick được tìm đang ở chế độ **không cho phép tìm kiếm**, thông tin khách **không tìm được đúng nghĩa**; bản chất vẫn ra PID nhưng ở dạng **"không khả dụng"** [05:12–05:37].
- Cách xử lý (trong block `tìm thấy thông tin`, thẻ **Go To Block**, frame 020) [05:40–06:20]:

| Trường | Giá trị trên màn hình |
|---|---|
| Bộ lọc | Attribute `pid_zalo_canhan` `=` `zlwundefined` |
| Dẫn tới Block | `không tìm thấy thông tin` |

- Giảng viên: chuỗi ký tự "để bên trên video, chỉ cần copy" (tức mô tả/ghi chú video; không có trong transcript) [05:55–06:02]; khách nào có PID bằng chuỗi đó là khách **khóa tìm kiếm trang cá nhân → không gửi tin lên trang người ta được** → cho rơi về nhánh "không tìm thấy thông tin" [06:02–06:20].

### 3.6. Trigger 2 — Bot API "Gửi tin nhắn từ zalo cá nhân đi zalo cá nhân" [06:24–07:30] (frame 021–024)

Tạo thêm một **Bot API** nữa (tên gốc "gửi tin nhắn từ Zalo cá nhân đi Zalo cá nhân") [06:35–06:52]:

| Trường | Giá trị trên màn hình |
|---|---|
| Tên API | `Gửi tin nhắn từ zalo cá nhân đi zalo cá nhân` |
| Áp dụng trên các kênh | "Áp dụng trên kênh zaloweb được chọn" (1 nick cá nhân) |
| API Token | `API Token` |
| Khách hàng | `Hệ thống` |
| Dẫn tới block | block mới `Gửi thông tin từ zalo cá nhân đi zalo cá nhân` |

- Block đích (frame 021) gồm 2 thẻ: **ZaloUser Request Friend** → **ZaloUser Message** [06:52–07:00]. Nội dung tin nhắn **không hiển thị** trong video (⚠). Theo giảng viên: "chọn block tương ứng để các bạn muốn gửi" [06:56–07:00].
- Sau khi lưu, trigger 2 hiển thị Post API, Headers (`Authorization: Bearer …`), Body (cùng dạng `customer` / `attrs` như 3.2) và "Hoặc Post API" (frame 023) [07:00–07:12].

### 3.7. JsonAPI — nối "tìm thấy" với trigger 2 [07:02–09:30] (frame 024–030)

- Trong block `tìm thấy thông tin` thêm thẻ **JsonAPI** (tìm "json" ở cột thẻ) [07:17–07:26] (frame 024) — gồm Tiêu đề (Header), Body (tab PARAMS | **JSON**), Ánh xạ phản hồi, Kết nối block giả định (nút "Chạy thử API").
- **Header** [07:30–08:04]: thêm tiêu đề tên `Authorization` (theo giảng viên: copy từ trigger 2), giá trị = phần `Bearer <token>` **bỏ dấu nháy kép** (⚠ ASR "từ phần bia này, bạn copy đến hết, trừ dấu nháy đôi ra" — nghe như `Bearer …`). Token không chép.
- **Body** [08:05–08:17]: mở tab **JSON**, dán body của trigger 2 (frame 026–027):

```json
{
  "customer": {
    "pid": "{{pid_zalo_canhan}}",
    "page_pid": "<PID nick Zalo cá nhân của mình — che>"
  },
  "attrs": [
    {
      "name": "",
      "value": ""
    }
  ]
}
```

- Theo giảng viên: **`pid`** = PID tìm được ở bước trước (điều kiện thỏa) → truyền biến `pid_zalo_canhan` [08:21–08:30]; **`page_pid`** = PID của **nick dùng để gửi đi** — ở đây là **chính nick cá nhân của giảng viên**, lấy ở phần Nhắn tin, copy rồi dán [08:32–09:05].
- **`attrs`** (ASR "Archive view" = attribute ⚠): muốn gửi gì cho khách thì truyền vào đây (name/value), và "truyền hết thông tin" vào phần này [09:05–09:24] (frame 027 bôi xanh khối `attrs` để sửa/xóa mẫu).
- Kết quả thấy trên frame 029–030: block `tìm thấy thông tin` chứa **Go To Block**, **Go To Block**, **JsonAPI**; thứ tự/điều kiện từng thẻ **không giải thích đầy đủ** (⚠ mục 6).

### 3.8. Kết luận của giảng viên [09:24–09:52]

- Tóm lại: đây là cách **gửi tin nhắn cho khách từ Zalo cá nhân đến Zalo cá nhân** [09:28–09:36]. Sau đó "sắp xếp lại" luồng [09:38–09:40]. Lưu ý phải **thực hành nhiều, thử nhiều**; quan trọng nhất là **JsonAPI** ở video bên trên — xem kỹ lại [09:40–09:52].
- Frame 028 (n8n): canvas có `Webhook1 → NocoDB2 (getAll: row) → If1 → HTTP Request (POST api.smax…)` và một **HTTP Request1** gắn thẳng từ `Webhook1` (POST api.smax…); workflow **Active** bật, nút Save [09:40]. Giảng viên **không giải thích** sơ đồ này bằng lời (xem mục 6).

## 4. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Dùng nick Zalo cá nhân gửi tin tự động cho khách qua Smax (đăng nhập Zalo vào Smax, gửi bằng chatbot) [00:03–00:19] | **Thỏa thuận Zalo** (Điều 4 Hành vi vi phạm): cấm "đăng nhập và sử dụng Dịch Vụ bằng một phần mềm tương thích của bên thứ ba hoặc hệ thống không được phát triển, cấp quyền hoặc chấp thuận bởi Chúng Tôi" (4.7); cấm "can thiệp trái phép… cơ chế hoạt động bình thường của Dịch Vụ" (4.5). Điều 14.2: tùy mức độ có thể **thông báo, xác thực danh tính, xóa nội dung, hạn chế tính năng, tạm khóa hoặc khóa tài khoản**. Smax: khi đăng nhập Zalo User trên Smax, tài khoản bị **đăng xuất trên Zalo Web**; dùng Zalo điện thoại/máy tính không bị ảnh hưởng; kết nối bằng **quét QR** | ⚠ **Rủi ro, video không nêu.** Không có tài liệu Zalo nào xác nhận Smax được "chấp thuận" `[INFERENCE]` → có nguy cơ vi phạm 4.7 và bị hạn chế/khóa nick; không nên dùng nick chính/nick đang có khách thật |
| "Nick đóng chế độ cho phép tìm kiếm thì PID 'không khả dụng'" [05:12–05:37] | Smax — Find/Add ZaloUser: tìm user **qua số điện thoại**, nếu hợp lệ có thể **Kết bạn + Tạo mới khách hàng** hoặc **lưu thông tin khách vào thuộc tính**; tài liệu **không nói** về giá trị khi người dùng khóa tìm kiếm | **Chưa xác minh** — hành vi và chuỗi `zlwundefined` là kinh nghiệm của giảng viên; cấu hình thẻ (SĐT, tick Tạo mới khách hàng, lưu PID/tên/ảnh) **khớp** tài liệu |
| Dùng **Bot API** để chủ động gửi tin, body `customer.pid` / `page_pid` / `attrs` [06:35–09:24] | Smax — Bot API: "chủ động gửi chatbot đến khách hàng từ hệ thống khác (website, form, CRM)", chọn kênh gửi tin, **loại token** (API Token riêng cho trigger / Biz Token dùng chung), chọn khách hàng, gán thuộc tính; Zalo OA trigger Bot API: lưu ý **pid và page_pid trên Zalo OA và Messenger khác nhau** | **Khớp** cách dùng chung; **chưa có trang Bot API riêng cho Zalo cá nhân** trong tài liệu Smax (trang trigger "Zalo cá nhân" chỉ hướng dẫn tạo trigger; màn hình hiện kênh `zaloweb`) |
| Gửi tin bằng thẻ **ZaloUser Message** + **ZaloUser Request Friend** [06:52–07:00] | Smax: **Zalo Web Message** gửi 1 tin có thể kèm ảnh, tối đa **640 ký tự**, tối đa **10 ảnh/tin**; **ZaloUser Request Friend** chỉ dùng được khi **đã nhắn tin hoặc có ID** của tài khoản muốn kết bạn; nếu không tick "Khách hàng khác" thì kết bạn với khách đang nhắn | **Bổ sung** (video không nêu giới hạn). `[INFERENCE]` "ZaloUser Message" trên giao diện = thẻ "Zalo Web Message" trong tài liệu |
| Thẻ **Go To Block** đặt trong block `tìm thấy thông tin` rồi tới JsonAPI [05:40–06:20; frame 030] | Smax — Go To Block: **thẻ nằm sau Go To Block bị bỏ qua** nếu để giữa kịch bản | **Cần kiểm tra** ⚠: frame 020 cho thấy Go To Block có **bộ lọc** (`pid_zalo_canhan = zlwundefined`) nên chỉ chặn nhóm khách bị khóa; `[INFERENCE]` thứ tự thẻ trong frame 030 (2 Go To Block + JsonAPI) cần xem lại để chắc JsonAPI vẫn chạy với khách hợp lệ |
| n8n HTTP Request: POST, Send Headers/Body bằng JSON [01:31–02:04] | n8n HTTP Request: Send Headers và Send Body, **Specify Headers/Body = Using JSON** | **Khớp** (frame 007) |
| Gửi tin thông báo giao dịch cho khách qua kênh cá nhân | Zalo Business Solutions — **ZBS Template Message**: gửi tin chăm sóc đến **số điện thoại** dưới tên **Zalo OA**, qua API server-to-server; cần 3 tài khoản (ZBS, OA, ứng dụng/AppID); **mọi mẫu được kiểm duyệt trước khi gửi**; OA có mức **chất lượng/hạn mức gửi** theo phản hồi người nhận để hạn chế tin rác. Chi tiết xem [STTTv4 Bài 12](../../stttv4-automation-va-ai/notes/bai-12-gioi-thieu-zalo-oa-zns.md), [Bài 14](../../stttv4-automation-va-ai/notes/bai-14-zalo-oa-zca-dev-zalo.md), [Bài 15](../../stttv4-automation-va-ai/notes/bai-15-xin-template-zns.md) | **Bổ sung:** đây là kênh **chính thống** cho tin thông báo giao dịch; video này dùng Zalo **cá nhân** — không có kiểm duyệt mẫu, nhưng rủi ro tài khoản như dòng đầu |

Nguồn: [Zalo — Thỏa thuận sử dụng dịch vụ Zalo (zalo.vn/dieukhoan)](https://zalo.vn/dieukhoan) (200; nội dung Điều 4.5, 4.7, 14.2 đọc được trong HTML; `zalo.vn/dieu-khoan` chỉ trả trang đăng nhập nên không dùng); [Smax — Zalo Cá Nhân (kết nối)](https://tailieu.smax.ai/ket-noi-and-tich-hop/zalo-user) (200, đọc bản `.md`); [Smax — Trigger Zalo cá nhân](https://tailieu.smax.ai/bot-auto/trigger/zalo-ca-nhan) (200, `.md`); [Smax — Find/Add ZaloUser](https://tailieu.smax.ai/bot-auto/the-chuc-nang/the-nang-cao/find-add-zalouser) (200, `.md`); [Smax — ZaloUser Request Friend](https://tailieu.smax.ai/bot-auto/the-chuc-nang/zalo-ca-nhan/zalouser-request-friend) (200, `.md`); [Smax — Zalo Web Message](https://tailieu.smax.ai/bot-auto/the-chuc-nang/zalo-ca-nhan/zalo-web-message) (200, `.md`); [Smax — Bot API (Facebook, mô tả chung)](https://tailieu.smax.ai/bot-auto/trigger/facebook/bot-api) (200, `.md`); [Smax — Bot API (Zalo OA)](https://tailieu.smax.ai/bot-auto/trigger/zalo-oa-trigger/bot-api.md) (200, đọc bản `.md`); [Smax — Set Attributes](https://tailieu.smax.ai/bot-auto/the-chuc-nang/the-nang-cao/set-attributes) (200, `.md`); [Smax — Go To Block](https://tailieu.smax.ai/bot-auto/the-chuc-nang/the-nang-cao/go-to-block) (200, `.md`); [n8n — HTTP Request node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest.md) (200); [Zalo Business Solutions — Giới thiệu ZBS Template Message](https://zalo.solutions/business-message/guidelines/intro) (200).

## 5. Nội dung xác nhận hoặc bổ sung từ màn hình

- Xác nhận bằng màn hình: cấu hình hai trigger Bot API (tên API, kênh `zaloweb`, API Token, Khách hàng `Hệ thống`), block `Get PID zalo cá nhân` (Set Attributes `phone_check_zalo_canhan`, Find/Add ZaloUser với 3 thuộc tính `pid_zalo_canhan`/`name_zalo_canhan`/`avata_zalo_canhan`), điều kiện Go To Block `zlwundefined`, body JSON của JsonAPI và HTTP Request n8n (Send Headers/Body = Using JSON), tên block `Gửi thông tin từ zalo cá nhân đi zalo cá nhân` (2 thẻ ZaloUser Request Friend, ZaloUser Message).
- **Chỉ có trên màn hình** (không có trong lời giảng): tên các block/trigger khác đang có trong nhóm Bot API (`Gửi giao dịch qua zalo cá nhân…`, `Check user zalo cá nhân`, `Check thấy zalo cá nhân`, `Zalo cá nhân gửi giao dịch noti education`, `stop zalo cá nhân`) (frame 004, 021); dấu thời gian "Cập nhật lần cuối" của trigger (frame 006, 019: 17/02/2025) ⇒ `[INFERENCE]` video quay trên cấu hình tạo ngày 17/02/2025; nút/cảnh báo "Thẻ Set Attributes đã được thay đổi!…" (frame 016); header trình duyệt của request LadiPage gửi vào n8n (`content-type: application/x-www-form-urlencoded`, `origin` từ trình dựng LadiPage, `executionMode: production`) (frame 007, 013); ghi chú trên canvas n8n "Check phone trong datatable và gửi tin nhắn từ page cho khách hàng" (frame 002, 028); 2 tab cuối chuyển sang Google và thông báo "Stock…" ở góc phải màn hình (frame 025, 030) — ngoài lề.
- **Không chép:** token/Bearer trong Header và Body (frame 006–010, 023, 027–029), URL Post API của trigger, URL webhook n8n, PID/page_pid thật của các nick, SĐT/email/tên người nhập trong form test và bảng trường Webhook (frame 007, 013), nội dung tin nhắn thử và khách hàng trong Nhắn tin của Smax (frame 012), tên nick Zalo hiển thị trên kênh, tên workspace nội bộ, host/instance n8n.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 6. Điểm đã xác minh / cần xem lại

- ⚠ **Không có demo kết quả:** video không cho thấy tin nhắn thật gửi tới Zalo khách; nội dung ZaloUser Message/Request Friend không mở ra. Không thể xác nhận luồng chạy end-to-end.
- ⚠ **Luồng n8n ở cuối (frame 028):** có cả nhánh `NocoDB2 → If1 → HTTP Request` (từ video trước) lẫn `HTTP Request1` gắn thẳng Webhook1; giảng viên không giải thích thứ tự (gọi trigger 1 song song với check SĐT trong datatable?). `[INFERENCE]` `HTTP Request1` là node mới của bài này (gọi trigger 1).
- ⚠ **Cơ chế bắn dữ liệu giữa hai trigger:** transcript không nói rõ block `tìm thấy thông tin` gọi trigger 2 để gửi tin như thế nào ngoài việc dán Header/Body của trigger 2 vào JsonAPI [07:30–09:24]; cần xem lại ô URL của thẻ JsonAPI (ẩn trong frame) có đúng "Post API" của trigger 2 hay không. `[INFERENCE]` đúng như vậy.
- ⚠ **Giá trị `page_pid` / `pid` ở trigger 1:** `pid` của "trợ lý" và `page_pid` của nick mình đều là PID cố định giảng viên copy từ Nhắn tin [02:30–03:01]; mục đích của PID "trợ lý" là suy luận (`[INFERENCE]`).
- ⚠ **Tên biến thuộc tính** trong transcript bị ASR sai ("PID gia lô cá nhân", "name gia lô cá nhân", "avatar") — chuẩn theo màn hình: `pid_zalo_canhan`, `name_zalo_canhan`, `avata_zalo_canhan`, `phone_check_zalo_canhan`.
- ⚠ **Chuỗi `zlwundefined`:** giảng viên không đọc ra trong transcript; lấy từ màn hình frame 020 — chưa có tài liệu chính thức. Nếu Zalo/Smax đổi định dạng, điều kiện này sẽ hỏng.
- ⚠ **Rủi ro nick:** xem dòng đầu mục 4; Smax cảnh báo đăng nhập Zalo User trên Smax sẽ đăng xuất Zalo Web [kết nối].
- ⚠ **Quyền riêng tư:** tra SĐT khách để lấy PID rồi nhắn tin chủ động/kết bạn cần cân nhắc đồng ý của khách `[INFERENCE]` (mục đích thu SĐT trên landing phải rõ).
- ⚠ **Vị trí thẻ JsonAPI/Go To Block:** xem hàng "Go To Block" ở mục 4.
- ASR: "gia lô/gia lộ/giao lô/da lô" = Zalo; "AdMark/AdMark" = Smax; "bot API/bót a pi" = Bot API; "PID/PIPID/PEDID" = `pid`/`page_pid`; "nốt" = node; "POD/port" = POST; "Archive view/Attribute" = attribute (`attrs`); "blog/block" = block; "thẻ JSON" = thẻ JsonAPI; "phone check Zalo cá nhân" = `phone_check_zalo_canhan`; "trách gia lô cá nhân" = ⚠ không rõ (khoảng [03:28]); "Đợi mình một chút" chèn giữa [05:53].
- ⚠ Đoạn [04:41–05:10] "PID này được tìm thấy… ra một cái là tìm thấy thông tin / không tìm thấy thông tin" khớp frame 017–019 (2 block rẽ nhánh).
