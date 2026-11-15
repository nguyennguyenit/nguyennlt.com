# Bài 29 — DMT: Bắn thông tin mua hàng qua Messenger khi khách hàng mua hàng trên Website/Landingpage hoặc cửa hàng Offline – Phần 2

> Nguồn: `videos/Bài 29 DMT – Bắn thông tin mua hàng qua Messenger khi khách hàng mua hàng trên Website-Landingpage hoặc cửa hàng Offline – Phần 2.mp4` (16:06). Transcript: `transcripts/bai-29.md`. Ảnh màn hình: `frames/bai-29/` (41 khung hình: sơ đồ Lark, Smax Bot-Auto, Messenger trên web, NocoDB, n8n).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức (**Smax Bot API/JsonAPI**, **n8n Webhook/NocoDB/If**, **Meta Messenger Platform**), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 28](bai-28-ban-thong-tin-mua-hang-qua-messenger-khi-khach-hang-mua-hang-tren-website-landingpage-hoac-cua-hang-offline-phan-1.md) (mindset, sơ đồ), [Bài 27](bai-27-huong-dan-tinh-nang-bot-api-tinh-nang-nang-cao-ket-noi-cac-nen-tang-voi-chatbot-rat-quan-trong.md) (Bot API — dùng để gửi tin ở phần sau), [Bài 26](bai-26-huong-dan-tinh-nang-json-api-tinh-nang-nang-cao-ket-noi-cac-nen-tang-voi-chatbot-rat-quan-trong.md) (thẻ JsonAPI), [Bài 18](bai-18-datatable-ket-hop-voi-n8n.md) (NocoDB + n8n).

## 1. Tóm tắt

- **Phạm vi video: chỉ làm "Bước 3 — lưu thông tin khách vào Datatable"** (B1 thu thông tin trên page → B2 khách chủ động điền SĐT → B3 lưu vào Datatable) [00:03–00:36, 15:42–15:48]. **Chưa có** phía website/WooCommerce, chưa có bước tra SĐT và gửi tin cho khách — video kết thúc ở bước lưu [15:42–15:48] (xem mục ⚠).
- **Smax:** tạo trigger **Ref Link** → block "minigame thu sđt" gồm Messenger Text (lý do) → **Messenger User Input** (hỏi SĐT, xác thực Phone-suggestion, lặp 5 lần, lưu thuộc tính `phone_demo_1`) → Messenger Text "Bạn vui lòng đợi trong giây lát" → **thẻ JsonAPI** gửi `phone`, `pid`, `page_pid`, `name` sang n8n → **Go To Block** "minigame" [01:56–05:26].
- **n8n:** `Webhook` (POST) nhận dữ liệu; test bằng "Listen for test event" khi khách nhắn SĐT trên Messenger [05:20–08:30].
- **Datatable:** tạo bảng `Datapage_phone` trên **NocoDB bản Cloud** (workspace "n8n.notification", base "Demo n8n") với 4 cột `phone`, `name`, `pid`, `page_pid` [08:32–09:34] (frame 023, 025).
- **Cách ghi cơ bản:** node `NocoDB` (Row → Create) ghi 4 trường; mẹo của giảng viên: chèn node **Edit Fields (Set)** và chạy trước khi kéo dữ liệu để khỏi lỗi khi kéo/thả biến [09:41–11:20].
- **Cách ghi thực tế (chống trùng):** `Webhook → NocoDB1 (Get Many, Filter By Formula theo phone) → If ({{ $json.Id }} exists) → nhánh False → NocoDB (Create)`; bật **Always Output Data** cho node get để khi chưa có dòng vẫn chạy tiếp [11:47–15:14].
- Cuối video: tắt/xếp lại luồng test, **bật Active** workflow để mọi SĐT gửi vào minigame đều được ghi vào datatable [14:59–15:41] (frame 040: công tắc "Active").
- ⚠ Đối chiếu: lỗi ánh xạ trong video (`page_pid` lấy từ `body.pid`), phải dùng **Production URL** khi Active, và thu SĐT cần minh bạch mục đích (xem mục 7).

## 2. Sơ đồ

Sơ đồ Lark (frame 001, 041, [00:03–00:36]); nhánh "Check trên datatable → chưa tồn tại → Ghi mới" xuất hiện ở cuối video (frame 041).

```mermaid
flowchart LR
  W["Website/landingpage"] -->|"user"| DK["Đăng ký/mua hàng"]
  DK --> SE["SĐT/Email"]
  SE --> N8N{"n8n"}
  N8N --> FB["Ứng với nick Facebook nào"]
  B1["B1: Thu thông tin khách hàng ở trên page trước"] --> B2["B2: Khách hàng chủ động điền SĐT trong tin nhắn"]
  B2 --> B3["B3: Lưu thông tin khách hàng này vào Datatable"]
  B3 --> N8N
  B3 --> F["Phone, MessId (pid), Page_id, họ tên ..."]
  CK{"Check trên datatable"} -->|"chưa tồn tại"| GM["Ghi mới"]
```

Luồng đã dựng trong video (Smax → n8n → NocoDB):

```mermaid
flowchart LR
  R["Smax: trigger Ref Link"] --> U["User Input: hỏi SĐT"]
  U --> J["Thẻ JsonAPI: phone, pid, page_pid, name"]
  J -->|"POST"| WH["n8n: Webhook"]
  WH --> G["NocoDB1: Get Many (filter phone)"]
  G --> IF{"If: Id exists"}
  IF -.->|"True: đã có, dừng"| STOP["Không ghi"]
  IF -->|"False: chưa có"| C["NocoDB: Create row"]
```

## 3. Chuẩn bị datatable và ý tưởng "thu SĐT" [00:40–03:19]

- Theo giảng viên: phải vận dụng "mưu hèn kế bẩn" cùng chatbot + n8n đã học [00:40–00:48]. Datatable dùng **NocoDB** (đã hướng dẫn ở phần n8n) [00:48–01:02].
- Datatable mẫu của giảng viên gồm **số điện thoại, tên, PID, page PID**; khi tra SĐT sẽ lấy PID tương ứng để đưa lại cho bot bắn tin [01:06–01:14]. Bảng thật có **hơn 21.000 dữ liệu** [01:23] (frame 002: base "Bản Data Cũ Lên Dataset" với 2 bảng `info-dataset`, `info-order`).
- Video hướng dẫn trên **NocoDB bản Cloud**; bản của giảng viên là **self-host** (ASR "Shell Hot" ⚠) [01:35–01:41].
- Cần một lý do "to to" để khách điền SĐT, ví dụ **minigame**, nhận tài liệu, vào hệ thống dùng API…; kết hợp flow "khách điền SĐT tham gia minigame" rồi đẩy dữ liệu ra datatable [02:45–03:18, 04:28–04:46]. Theo giảng viên: "một mũi tên trúng hai đích" — vừa thu SĐT vừa cho khách tham gia minigame/nhận tài liệu [04:28–04:42].

## 4. Phía Smax (Bot-Auto) [01:56–05:26]

### 4.1. Trigger Ref Link (frame 004) [01:56–02:20]

| Trường | Giá trị trên màn hình |
|---|---|
| Loại trigger | Ref Link (nhóm "Ref Link" trong cột trái) |
| Tên Trigger | `minigame demo digital marketing technical` |
| Áp dụng trên các kênh | "Áp dụng trên kênh facebook được chọn" (chọn 1 fanpage — tên page không chép) |
| Tên liên kết | `minigame_demo_digital_marketing_technical` |
| Truyền dữ liệu qua ref link | tắt |
| Block đích | "Thêm mới" → tạo block mới |

- Link sinh ra dạng `m.me/<page>?ref=minigame_demo_digital_marketing_technical` (frame 005; id page bị che) — dùng để gửi cho khách tham gia [02:12–02:19]. Tên đặt "để dễ nhớ" [02:10].

### 4.2. Block "minigame thu sđt" (frame 005–013, 039–040)

- Hộp thoại "Tạo mới block" (frame 005) [02:22–02:28]: Tên Block `minigame thu sđt`; Nền tảng `Facebook`; Trong Nhóm — danh sách nhóm hiển thị (`Thông báo mua hàng`, `Chi tiêu Noti Education`, `BOT GPT viết kịch bản Noti Education`, `Zalo Cá nhân`, `Digital Marketing Technical nâng cao`…); giảng viên nói "cho vào group này mình tạo để quản lý" [02:25]; nhóm được chọn không thấy rõ ⚠.
- Các thẻ trong block (header: "Content cards: 5", "24h Messenger Tags: NONE"):
  1. **Messenger Text**: `Lí do to to để khách hàng điền SĐT mua hàng trên page` [03:01–03:07] (frame 007).
  2. **Messenger User Input** [03:23–04:05] (frame 007, 012, 013):
     - Tin nhắn tới người dùng: `SĐT mua hàng của bạn là?`
     - Xác thực: `Phone-suggestion`; Lặp lại: `5`; Lưu câu trả lời vào thuộc tính: tạo mới `phone_demo` (frame 007) rồi hiển thị `phone_demo_1` (frame 013) — giảng viên đọc "phone demo 1" [03:39–03:47].
     - Trả lời nếu "Không giống Phone Number" — nội dung mặc định tiếng Anh (`What you've entered does not look like a phone number. Pleas…`) được sửa thành `Vui lòng điền đúng SĐT nhé bạn.` [03:52–03:58] (frame 007 → 012).
     - Thoát tập lệnh "User input" nếu người dùng không trả lời: `1` `Hour` [03:49] (frame 012).
     - Cảnh báo trên giao diện: các thẻ nằm dưới Messenger User Input chỉ chạy khi khách trả lời hết câu hỏi hoặc hết thời gian thoát [04:01–04:09] (frame 008).
  3. **Messenger Text**: `Bạn vui lòng đợi trong giây lát` [04:04–04:12].
  4. **JsonAPI** (kéo từ danh sách thẻ, tìm "json") [04:54–05:06] (frame 012–013) — xem 4.3.
  5. **Go To Block** → block `minigame` [04:13–04:27] (frame 008–009): giảng viên nói có thể kiểm tra hoặc chuyển khách đến một blog/minigame [04:16–04:27].
- Block thứ hai `minigame` (frame 010–011): chỉ có Messenger Text `Minigame xxx` — chỗ giả lập nội dung minigame/nhận tài liệu [04:28–04:42].

### 4.3. Thẻ JsonAPI (frame 013, 020, 039) [04:54–07:54]

- Giảng viên nhắc thẻ JsonAPI đã dùng nhiều ở các video trước [04:56–05:04].
- Cấu hình thấy trên màn hình: phương thức mặc định `GET`, ô "Nhập URL…" (chỉ **thấy rỗng ở frame 013**; URL = link webhook n8n, **không chép**); phần **Body → PARAMS** (Tên | Giá trị):

| Tên (key gửi đi) | Giá trị (thuộc tính Smax) |
|---|---|
| `phone` | `phone_demo_1` |
| `pid` | `pid` |
| `page_pid` | `page_pid` |
| `name` | `name` |

  [05:36–06:36, 07:54] (frame 020, 039).
- Theo giảng viên: `phone` = SĐT khách vừa điền ("phone demo 1"); `pid` = ID của khách (để xác định người gửi); `page_pid` = ID của page của bạn; ở đây còn truyền thêm `name` nếu muốn [05:40–06:26, 07:40–07:50].
- Các phần còn lại của thẻ (frame 020/039): "Ánh xạ phản hồi" (không thêm đường dẫn), "Kết nối block giả định" (không thêm), nút "Chạy thử API" [không dùng trong video].
- ⚠ Phương thức HTTP trên thẻ không hiện rõ ở trạng thái đã cấu hình; n8n nhận **POST** (frame 019) nên `[INFERENCE]` Smax đã chọn POST (hoặc PUT/POST có body).

## 5. Phía n8n

### 5.1. Webhook nhận dữ liệu (frame 014, 019) [05:06–08:30]

- Tạo workflow mới (n8n bản cloud, tên mặc định "My workflow 165"), thêm trigger **Webhook** [05:13–05:22]; copy **Test URL** dán vào thẻ JsonAPI [05:27–05:36].
- Tham số node Webhook (frame 019):

| Tham số | Giá trị |
|---|---|
| Webhook URLs | tab **Test URL** (có `POST …/webhook-test/<path>`; không chép) |
| HTTP Method | `POST` |
| Path | chuỗi UUID ngẫu nhiên (không chép) |
| Authentication | `None` |
| Respond | `Immediately` |
| Options | No properties |

- Thử: mở Facebook, nhắn vào page qua chat, trả lời `SĐT mua hàng của bạn là?`; n8n ở chế độ "Listen for test event" nhận ngay dữ liệu [06:39–07:38] (frame 017–019). Dữ liệu `body` lần 1: `phone`, `pid`, `page_pid` (3 trường; `content-length: 66`) [07:27–07:38]; sau khi thêm `name` ở Smax, lần 2 có thêm `name` (`content-length: 112`; frame 033) [07:40–08:30].
- Header thấy trên màn hình: `content-type: application/x-www-form-urlencoded`, `user-agent: axios/1.4.0`, `accept: application/json, text/plain, */*` (frame 019, 033) — nghĩa là Smax gửi body PARAMS dạng form-urlencoded.
- Theo giảng viên: lưu ý khi đang ở "test" thì phải bật "Listen for test event" trước, sau đó mới gửi SĐT, nếu không dữ liệu không về [07:13–07:27, 08:21–08:28]. Lần thử thứ hai dùng SĐT khác (`0999…` — đã che) vì dữ liệu cũ về trước [08:12–08:20].

### 5.2. Tạo datatable trên NocoDB Cloud (frame 022–025) [08:32–09:34]

- Trong NocoDB: workspace `N8n.Notification`, tạo base mới **"Demo n8n"** rồi bảng **`Datapage_phone`** (hộp thoại "Create Table", frame 023) [08:44–08:50].
- Bảng có 4 cột (kiểu văn bản): `phone`, `name`, `pid`, `page_pid` [08:54–09:34] (frame 025, mỗi cột có biểu tượng chữ "T").
- Theo giảng viên: đây là "4 dữ liệu truyền về" từ Webhook [09:08–09:18].

### 5.3. Cách 1 — ghi thẳng bằng Create (dễ nhưng không chống trùng) [09:38–11:36]

- Thêm node **NocoDB** → action **Create a row** (danh sách 5 action: Create a row, Delete a row, Get a row, Get many rows, Update a row; frame 026) [09:51–09:53].
- Tham số (frame 027–029, 037):

| Tham số | Giá trị |
|---|---|
| Credential to connect with | `n8n.automation - STTTv4` (credential — không chép chi tiết) |
| Resource | `Row` |
| Operation | `Create` |
| Workspace Name or ID | `n8n.notification` |
| Base Name or ID | `Demo n8n` |
| Table Name or ID | `Datapage_phone` |
| Data to Send | `Define Below for Each Column` |

- Fields to Send (mỗi trường: Field Name + Field Value, "Is Binary File" tắt):

| Field Name | Field Value (expression, frame 029/037) |
|---|---|
| `phone` | `{{ $('Webhook').item.json.body.phone }}` |
| `name` | `{{ $('Webhook').item.json.body.name }}` |
| `pid` | `{{ $('Webhook').item.json.body.pid }}` |
| `page_pid` | `{{ $('Webhook').item.json.body.pid }}` ⚠ (frame 029 — xem mục 7) |

- Mẹo của giảng viên: nếu kéo thả trực tiếp từ Webhook thì "sẽ bị lỗi" khi di chuyển node; **thêm một node Set (Edit Fields) trước, chạy node này đi**, sau đó mới kéo dữ liệu từ Webhook để dịch chuyển node không bị lỗi [10:39–11:03]. Trên canvas (frame 030): `Webhook → Edit Fields → NocoDB`; Edit Fields hiển thị "No fields - item(s) exist, but they're empty" (frame 029) [11:36].
- Kết quả: "Node executed successfully", output có `phone`, `name`, `pid`, `page_pid`, `id: 1`; tải lại NocoDB thấy 1 dòng mới (frame 029, 031) [11:17–11:24].
- Theo giảng viên: **thực tế không làm như vậy** vì sẽ ghi trùng khi một SĐT gửi nhiều lần [11:27–11:46].

### 5.4. Cách 2 — kiểm tra tồn tại trước khi ghi [11:47–15:14]

Luồng cuối (frame 035, 040): `Webhook → NocoDB1 (get many row) → If → (nhánh false) NocoDB (create row)`; node `Edit Fields` đã bị bỏ (frame 032 cho thấy giảng viên thêm node Get nằm giữa Webhook và Edit Fields).

**Node `NocoDB1`** [11:51–12:48] (frame 033, 032):

| Tham số | Giá trị |
|---|---|
| Resource / Operation | `Row` / `Get Many` |
| Workspace / Base / Table | `n8n.notification` / `Demo n8n` / `Datapage_phone` |
| Return All | **bật** (frame 033; giảng viên nói tắt một tuỳ chọn và bật tuỳ chọn kia, nghe không rõ ⚠) [12:09–12:18] |
| Download Attachments | tắt |
| Options → Filter By Formula | `(phone,eq,{{ $json.body.phone }})` |
| Settings | **Always Output Data** bật [14:45–14:54] |

- Giảng viên giải thích: cột `phone`, `eq` là dấu bằng, phẩy rồi kéo dữ liệu `phone` từ Webhook vào [12:18–12:31]. Lần test đầu **không ra** vì có **dấu cách thừa** trong công thức; sửa lại thì ra dữ liệu [12:35–12:48]. Preview trong node: `(phone,eq,0999…)` (đã che).
- Kết quả Get Many trả 1 item có `Id`, `phone`, `name`, `pid`, `page_pid`, `CreatedAt`, `UpdatedAt` (frame 033–034).

**Node `If`** [12:52–13:28] (frame 034, 036):

| Tham số | Giá trị |
|---|---|
| Conditions | `{{ $json.Id }}` — kiểu **Number** (`#`) — `exists` |
| Convert types where required | tắt |
| Options | No properties |

- Logic theo giảng viên: nếu `Id` của dòng tồn tại (tức SĐT đã có trong DB) → **True → dừng, không ghi mới**; nếu sai (chưa có) → **False → ghi mới** bằng node NocoDB Create nối từ nhánh False [13:02–13:28]. Frame 034: True Branch (1 item) khi đã có dữ liệu; frame 036: True Branch trống khi đã xóa dòng.

**Node `NocoDB` (Create)** — nối nhánh False; cấu hình như 5.3, `phone` = `{{ $('Webhook').item.json.body.phone }}` (frame 037).

**Thử nghiệm** [14:33–15:14]:
1. Xóa dòng trong NocoDB, chạy lại: node get **báo không có** dữ liệu [14:33–14:43].
2. Vào **Settings → Always Output Data** để dữ liệu vẫn chuyển sang node If; test → vào nhánh False → **ghi mới** (frame 037–038: bảng `Datapage_phone` có dòng mới, `id` = 2) [14:45–15:06].
- Sơ đồ Lark (frame 041) vẽ: **Check trên datatable → chưa tồn tại → Ghi mới** [13:46–14:30].

### 5.5. Triển khai thực tế [14:59–15:48]

- Theo giảng viên: sau khi đẩy dữ liệu xong, **xóa luồng follow test, sắp xếp lại, và bật workflow lên (Active)**; khi đó **bất kỳ SĐT nào gửi đến và tham gia minigame đều được truyền về datatable ngay** [14:59–15:41] (frame 040: `Active` bật, `Saved`).
- Kết luận: đây là **bước 1 (với 2, 3) — lưu thông tin khách lên datatable** [15:42–15:48].
- ⚠ Giảng viên không nói rõ có đổi URL trong thẻ JsonAPI sang **Production URL** hay không (xem mục 7).

## 6. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Thẻ JsonAPI gửi dữ liệu sang hệ thống khác; Body PARAMS key/value | Smax: "Thẻ **JsonAPI** dùng để gọi tới 1 API…", hỗ trợ GET/POST/PUT/DELETE; content-type `multipart/form-data` (Body = PARAMS) hoặc `json` (Body = JSON) — chỉ áp dụng cho POST/PUT | **Khớp** về cách dùng; ⚠ tài liệu ghi PARAMS = multipart/form-data, nhưng n8n nhận `application/x-www-form-urlencoded` [frame 019] — webhook n8n vẫn parse vào `body`, không ảnh hưởng kết quả |
| Test URL phải "Listen for test event" mới thấy dữ liệu | n8n: Test URL đăng ký khi chọn **Listen for Test Event**/Execute workflow, hiển thị dữ liệu trong editor; **Production URL** đăng ký khi **publish/activate** workflow, không hiển thị dữ liệu trong editor (xem ở tab Executions) | **Khớp** [07:13–07:27]. ⚠ Khi bật Active, thẻ JsonAPI phải dùng **Production URL**; video không nói rõ bước này |
| Webhook: POST, Authentication None, Respond Immediately | n8n Webhook: có thể đặt HTTP Method, Path, Authentication, Respond; mặc định cho phép nhận mọi request tới URL | **Khớp**; `[INFERENCE]` Authentication = None nghĩa là ai biết URL cũng gọi được → khi chạy thật nên bật xác thực/giữ bí mật URL |
| NocoDB node: Create / Get Many / Return All / Filter By Formula | n8n NocoDB node: Row → Create, Delete, Get, Get Many, Update. NocoDB `where` filter dùng toán tử so sánh dạng `(field,op,value)` (xem NocoDB REST APIs; `eq` cho bằng) | **Khớp** (operations đã đối chiếu; cú pháp `(phone,eq,…)` khớp bài 18) |
| Node If với điều kiện `exists` trên `$json.Id` | n8n If node: có điều kiện **exists** cho từng kiểu dữ liệu; hai nhánh True/False | **Khớp** [12:52–13:28] |
| "Always Output Data" để If chạy khi Get không có dòng | n8n node Settings: **Always Output Data** — node trả về item rỗng nếu không có dữ liệu; cảnh báo cẩn thận khi bật trên node **If** (nguy cơ lặp vô hạn) | **Khớp** [14:45–14:54]; lưu ý: bật trên node **Get** (đúng như video) chứ không bật trên If. `[INFERENCE]` item rỗng không có `Id` → `exists` = false → vào nhánh False → ghi mới |
| Node Edit Fields (Set) trước khi kéo biến | n8n Edit Fields (Set): thiết lập/đổi giá trị trường của item | **Bổ sung**: mẹo của giảng viên, không phải yêu cầu của tài liệu; trong luồng cuối node này đã bỏ |
| Gửi tin cho khách sau này (24h / thông báo đơn) | Meta Send Messages: từ 27/04/2026 các tag `CONFIRMED_EVENT_UPDATE`, `ACCOUNT_UPDATE`, `POST_PURCHASE_UPDATE` trả lỗi; **Utility Messages** = tin tạo từ template, gửi cập nhật đơn hàng/tài khoản (ngoài cửa sổ nhắn tin tiêu chuẩn) | **Chưa áp dụng ở Phần 2** (video chỉ lưu dữ liệu). Smax hiển thị "24h Messenger Tags: NONE" trên block [frame 007] — ⚠ khi sang bước **gửi** thông báo đơn ngoài 24h phải dùng Utility Messages theo mẫu (xem Bài 28 mục 6 và Bài 27) |
| Thu SĐT qua minigame/Messenger User Input | Meta Messenger Platform Policy: chỉ gửi/thu thập dữ liệu phù hợp mục đích; Message Tags chỉ dùng cho use case được duyệt, dùng sai có thể bị hạn chế quyền gửi | **Bổ sung** `[INFERENCE]`: cần nói rõ cho khách SĐT dùng để làm gì (nhận quà/tài liệu, tra đơn); lời giảng "kiếm lý do to to" [03:07] không nêu điều này |

Nguồn: [Smax — JsonAPI](https://tailieu.smax.ai/bot-auto/the-chuc-nang/the-nang-cao/jsonapi) (200, đọc bản `.md`); [n8n — Webhook node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook.md) (200); [n8n — NocoDB node](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.nocodb.md) (200); [n8n — If node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.if.md) (200); [n8n — Edit Fields (Set)](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.set.md) (200); [n8n — Nodes (Settings: Always Output Data)](https://docs.n8n.io/workflows/components/nodes.md) (200); [NocoDB — REST APIs](https://nocodb.com/docs/product-docs/developer-resources/rest-apis) (200); [Meta — Send Messages](https://developers.facebook.com/documentation/business-messaging/messenger-platform/send-messages) (200); [Meta — Utility Messages](https://developers.facebook.com/documentation/business-messaging/messenger-platform/send-messages/utility-messages) (200); [Meta — Messenger Platform Policy](https://developers.facebook.com/documentation/business-messaging/messenger-platform/policy) (200).

## 7. Điểm đã xác minh / cần xem lại

- ⚠ **Phạm vi video:** tiêu đề nhắc website/landingpage/offline nhưng Phần 2 **không** trình bày webhook website/WooCommerce, không tra SĐT, không gửi tin. Giảng viên chốt "bước 1 (với 2, 3)" [15:42–15:48]; phần sau chưa có trong video này.
- ⚠ **Lỗi ánh xạ `page_pid`:** trong node NocoDB Create, `page_pid` đang lấy `body.pid` (frame 029, `$('Webhook').item.json.body.pid`), nên cột `page_pid` ghi trùng giá trị `pid` (frame 029 và frame 037 đều cho thấy output hai cột giống nhau, trong khi dữ liệu Webhook gửi vào có `pid` và `page_pid` khác nhau — frame 033). Giảng viên không nhắc. Chuẩn: `{{ $('Webhook').item.json.body.page_pid }}`. Lỗi còn nguyên ở luồng cuối.
- ⚠ Test URL vs Production URL: giảng viên dán Test URL [05:27–05:36] rồi "bật lên" Active [15:20–15:32]; tài liệu n8n cho thấy Test URL chỉ hoạt động khi đang listen. Video không cho thấy đổi URL sang Production.
- ⚠ Webhook `Authentication: None` — URL webhook là bí mật duy nhất.
- ⚠ Tính ổn định so khớp: Filter `(phone,eq,…)` so khớp chuỗi nguyên văn; `Phone-suggestion` trả SĐT có thể ở nhiều dạng (có `+84`, đầu 0…). Video không chuẩn hóa → cùng SĐT khác định dạng sẽ bị coi là khác. `[INFERENCE]` (frame 018 có SĐT dạng `+84…`).
- ⚠ Đồng thời: nếu hai request cùng SĐT tới cùng lúc, luồng Get → If → Create có thể ghi trùng (`[INFERENCE]`).
- ASR: "mưu hiền/hẹn kế bẩn" = mưu hèn kế bẩn; "cell hot/Shell Hot" = self-host; "webhub" = webhook; "gục follow/cuộc follow/luồng follow" = workflow; "PID và PID/PED" = pid và page_pid (theo màn hình `pid`, `page_pid`); "trích test" = Test (Listen for test event); "nốt" = node; "ghét/get" = Get; "N8N" = n8n; "đoạt tấm nờ" = đoạn n8n; "All way put data" = Always Output Data ⚠; "noity.edu" = Noti Education ⚠; "Mi game" = minigame; "cây sừng" ⚠ không rõ.
- ⚠ [03:25–03:35] câu "Mình sẽ chủ động số điện thoại khách hàng đó" nghe không rõ; nội dung khớp màn hình: hỏi `SĐT mua hàng của bạn là?`.
- ⚠ [03:49] "thời gian đợi trong 1 tiếng" khớp "1 Hour" trên màn hình.

## 8. Nội dung xác nhận hoặc bổ sung từ màn hình

- Xác nhận bằng màn hình: toàn bộ cấu hình trigger Ref Link, các thẻ block `minigame thu sđt`, bảng Body của JsonAPI (4 cặp key–giá trị), tham số Webhook, NocoDB Get Many/If/Create, bảng `Datapage_phone`, trạng thái workflow "Active".
- Chỉ có trên màn hình (không có trong lời giảng): danh sách nhóm block ở hộp thoại tạo block (frame 005); cảnh báo của Smax về thẻ dưới User Input (frame 008, 012); `content-length`/`content-type`/`user-agent` của request Smax gửi (frame 019, 033); tên workspace/base/table NocoDB và credential `n8n.automation - STTTv4` (frame 027); `id: 2` ở lần ghi thứ hai (frame 038).
- **Không chép:** webhook URL (test và production), path UUID của webhook, link `m.me` và id page trong frame 005/017, PSID/`pid`/`page_pid` và tên khách trong frame 019/029/033/038, các số điện thoại khách nhập (frame 017/018/021), host n8n cloud, tên chi tiết credential và tên workspace/base nội bộ ngoài phần cần thiết, tên fanpage/ảnh bìa, popup thông báo ngoài lề (kênh tín hiệu) ở góc phải màn hình, dữ liệu 21.000 dòng trong NocoDB self-host.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.
