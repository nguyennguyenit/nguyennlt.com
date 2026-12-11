# Bài 07 — DMT: Cơ chế lấy dữ liệu của node

> Nguồn: `videos/Bài 07 DMT – Cơ chế lấy dữ liệu của node.mp4` (14:33). Transcript: `transcripts/bai-07.md`. Ảnh màn hình: `frames/bai-07/` (42 khung hình: mindmap, canvas n8n self-host, panel Edit Fields / Gmail / HTTP Request / Convert to File, expression editor).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **n8n**, **lấy tài liệu n8n làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 03](bai-03-nguyen-tac-lam-viec-voi-n8n.md) (nguyên tắc làm việc với n8n), [Bài 06](bai-06-lien-ket-ung-dung-voi-n8n.md) (liên kết ứng dụng, tài khoản self-host), [STTTV4 Bài 25](../../stttv4-automation-va-ai/notes/bai-25-nguyen-tac-khi-dung-cac-node-co-ban.md) (Input/Output, expression `{{ $('Edit Fields').item.json["name"] }}` — không nhắc lại ở đây).

## 1. Tóm tắt

- Mục mindmap **Node → Cơ chế lấy dữ liệu của các node trong n8n** [00:00–00:27]; giảng viên dùng **tài khoản self-host** (đã tắt tab liên quan bản Cloud) [00:15–00:27].
- Theo giảng viên, **"lấy dữ liệu" và "điền dữ liệu" là hai việc khác nhau**: muốn lấy dữ liệu từ node trước thì chuyển ô tham số sang chế độ **Expression**, rồi **kéo trường từ panel INPUT thả vào ô** — n8n tự sinh expression `{{ $json.… }}` [01:36–02:36].
- Ô hiện **màu xanh** = dữ liệu thông; **đỏ** = không còn lấy được dữ liệu [03:57–04:00, 04:32–04:34].
- **Lỗi hay gặp ở người mới**: kéo-thả cho ra `{{ $json.x }}` (xanh), sau đó chèn thêm node vào giữa hoặc đổi vị trí/nối lại node → expression đỏ [04:03–04:34, 07:05–07:46].
- **Cách bền hơn**: gõ `{{ $` rồi chọn **tên node** → `.item` → `.json` → tên trường, tức `{{ $('Thông tin cá nhân').item.json.email }}`; chèn node ở giữa vẫn xanh [05:26–06:03, 06:46–07:03].
- Giảng viên: "không có cái đúng, không có cái sai" — chọn cách quen tay, workflow chạy được là được [06:20–06:31].
- **Dữ liệu binary** (ảnh tải bằng HTTP Request) **không kéo-thả được**; phải gõ `{{ $('Tải ảnh').item.binary.data.fileName }}` / `…fileExtension` [08:03–11:28]. `binary.data` là chuỗi **Base64**; dùng node **Convert to File → Move Base64 String to File** để đổi lại thành ảnh [12:38–14:09].
- Giảng viên nhấn mạnh phần này "rất rất quan trọng", là tiền đề cho các phần sau — xem video thật kỹ [14:19–14:26].

```mermaid
flowchart LR
  T["When clicking 'Test workflow'"] -->|"1 item"| P["Edit Fields: Thông tin cá nhân (name, phone, email, Subject)"]
  P -->|"1 item"| G["Gmail: Send a message"]
  P -.->|"kéo-thả: {{ $json.email }} (phụ thuộc node nối ngay trước)"| G
  P -.->|"theo tên: {{ $('Thông tin cá nhân').item.json.email }} (bền khi chèn node)"| G
  H["HTTP Request: Tải ảnh (GET)"] -->|"binary: data"| E["Edit Fields: name_file, file_extension, data_image_base64"]
  E -->|"chuỗi Base64"| C["Convert to File: Move Base64 String to File"]
  C -->|"binary: data (ảnh)"| V["View ảnh"]
```

## 2. Mindmap (frame 001, nguyên văn)

Nhánh **Node** (trong "Nội dung chính" của "Automation nocode/lowcode cơ bản"): Node là gì; Liên kết ứng dụng với n8n (trang chủ (cloud) / selfhost); **Cơ chế lấy dữ liệu của các node trong n8n** (đang chọn); Các node cơ bản hay dùng với n8n - Trigger Nodes / Data Processing Nodes / Logic Nodes / Integration Nodes / Utility Nodes [00:03–00:28].

## 3. Dựng ví dụ: hai node Edit Fields + Gmail [00:33–01:30]

- Giảng viên tạo sẵn vài node, "chỉ tạo thôi, chưa hướng dẫn kỹ", để minh hoạ cơ chế lấy dữ liệu [00:33–00:41].
- Canvas (frame 003): **When clicking 'Test workflow'** → **Edit Fields** (manual) [00:46].
- Panel Edit Fields (frame 004): **Mode: Manual Mapping**; **Fields to Set** gồm `name`, `phone`, `email` (kiểu **String**); ô "Drag input fields here or **Add Field**"; **Include Other Input Fields** tắt; OUTPUT chế độ **Table**, "1 item"; hộp **Rename node** [00:46–01:16]. (Giá trị mẫu: thông tin cá nhân của giảng viên — không ghi lại.)
- Node được đổi tên thành **Thông tin cá nhân** [01:07–01:16]; INPUT khi đó hiển thị node trigger với dòng "No fields - item(s) exist, but they're empty" (frame 004).
- Thêm node **Gmail** (frame 005: Actions (26) → *Send a message*; Resource **Message**, Operation **Send**), nối sau Thông tin cá nhân; canvas hiện nhãn "1 item" trên các đường nối [01:14–01:33].
- Ghi chú: ô **Credential to connect with** của Gmail để trống (viền đỏ) vì chỉ minh hoạ lấy dữ liệu, không gửi mail thật [01:22–01:29; frame 006].

## 4. Cách 1 — Kéo-thả từ INPUT sang tham số [01:36–03:57]

- Theo giảng viên, "cách lấy dữ liệu và điền dữ liệu là hai cái khác nhau": muốn lấy dữ liệu thì bật chế độ **Expression** ở ô tham số (nút **Fixed / Expression** phía trên ô) — "chỉ ở đây, cái này nó đọc expression" [01:36–01:52; frame 006, 008].
- Mặc định ô ở chế độ Fixed; **kéo trường từ panel INPUT thả vào ô** → ô lập tức chuyển sang Expression và điền sẵn [01:56–02:14].
- Ví dụ: ô **To** của Gmail ← kéo `email` → `{{ $json.email }}` [02:30–02:43; frame 006].
- Ô **Subject**: giảng viên quay lại node Thông tin cá nhân, thêm trường `Subject` = "Xin chào mọi người" (chạy lại node, thông báo "Node executed successfully"), rồi kéo vào ô Subject → `{{ $json.Subject }}`, Result: "Xin chào mọi người" [02:14–02:36; frame 007, 009, 010].
- Ô Subject còn có thể mở **expression editor toàn màn hình** (nút mở rộng ở góc ô): bên trái là cây INPUT (Thông tin cá nhân → name/phone/email/Subject; When clicking 'Test workflow'), giữa là ô **Expression** ("Anything inside {{ }} is JavaScript."), phải là **Result** [02:39–03:05; frame 009].
- Ô **Message** (Email Type: Text): trong editor toàn màn hình giảng viên gõ và chèn trường bằng cách kéo thả vào **đúng vị trí con trỏ** (con trỏ hiển thị vị trí thả), nội dung (frame 011, 012):
  - `Xin chào {{ $json.name }}`
  - `Dưới đây {{ $json.email }} là thông tin của bạn: {{ $json.phone }}`
  [03:09–03:54].
- Khi ô chuyển **xanh** → dữ liệu đã "thông" [03:56–04:01].

## 5. Lỗi khi chèn node vào giữa — vì sao `{{ $json… }}` đỏ [04:03–04:54, 06:46–07:46]

- Hiện chỉ có 2 node (Thông tin cá nhân → Gmail), cách setup là kéo dữ liệu [04:08–04:20].
- Giảng viên chèn thêm một node **Set** (Edit Fields) vào trước Gmail (frame 013 → 015: panel "What happens next?" tìm node) → khi mở lại Gmail "tất cả đỏ lòm" = không còn thông dữ liệu [04:20–04:36; frame 016].
- Panel INPUT của Gmail lúc này liệt kê **Edit Fields** (node mới, "No fields - item(s) exist, but they're empty") đứng trên Thông tin cá nhân và When clicking 'Test workflow' (frame 016, 017) [04:34–05:14]. [INFERENCE] `$json` trỏ tới dữ liệu của node nối ngay trước (Edit Fields rỗng) nên `Subject` trả `undefined` (frame 017: Result `[undefined]`).
- **Cách khắc phục 1 — kéo lại đúng node**: mở lại panel, chọn node phù hợp trong cây INPUT (Thông tin cá nhân) rồi kéo trường lại; giảng viên chỉ ra expression sinh ra "cấu trúc khác hẳn" đoạn `$json` cũ [04:37–05:08]. Kết quả (frame 016, 019): ô To = `{{ $('Thông tin cá nhân').item.json.email }}` (xanh) [04:49–05:08].
- Expression editor khi INPUT có nhiều node (frame 018): mở nhánh **Thông tin cá nhân** → thấy name/phone/email/Subject để chọn kéo [05:14–05:20].

## 6. Cách 2 — Gõ `{{ $` và chọn theo tên node [05:22–06:34]

- Theo giảng viên, nếu quen tay có thể không kéo mà gõ: mở `{{`, gõ dấu **`$`** → danh sách gợi ý hiện **tên các node** → chọn node muốn lấy (Thông tin cá nhân) [05:22–05:46].
- Gõ tiếp `.` → hiện các tuỳ chọn; chọn **item** [05:48–05:52]; `.` tiếp → **json** [05:53–05:58]; `.` tiếp → danh sách trường gợi ý (ví dụ **Subject**) [06:00–06:09].
- Kết quả (frame 019): `{{$('Thông tin cá nhân').item.json.Subject}}` — Result "Xin chào mọi người" (xanh) [06:09].
- Ở bước chọn sau tên node, giảng viên liệt kê thêm các lựa chọn khác như **param(s)**, **item match(ing)**, **first** … [10:02–10:08] ⚠ ASR không rõ (xem mục 9).
- Theo giảng viên: có rất nhiều cách lấy thông tin; quan trọng là **quen tay một cách**, "không có cái đúng không có cái sai" [06:12–06:31].

## 7. So sánh bền vững — chèn node vào giữa [06:34–07:53]

- Giảng viên thêm một node Set nữa (frame 020: chuỗi **When clicking 'Test workflow' → Thông tin cá nhân → Edit Fields → Edit Fields1 → Gmail**): những ô lấy theo kiểu chọn tên node (`$('…').item.json…`) **vẫn xanh**, "thông tin vẫn thông nhau" [06:46–07:03].
- Ngược lại, ô kiểu `{{ $json.… }}` (Message, ô To của Gmail1) bị đỏ khi nguồn thay đổi: giảng viên copy node Gmail thành **Gmail1** nối trực tiếp sau Thông tin cá nhân (frame 022–023: To = `{{ $json.email }}` xanh, Subject = `{{ $json.Subject }}` xanh), rồi **kéo/nối lại Gmail1 sau Edit Fields** (frame 024) → mở lên, To/Subject hiển thị **undefined** và đỏ (frame 025) [07:05–07:46].
- Cảnh báo của giảng viên: "người mới rất hay gặp lỗi này" — ban đầu kéo dữ liệu thấy xanh, sau đó **chèn node hoặc di chuyển/nối lại node** thì chạy là lỗi [07:05–07:46].

## 8. Dữ liệu binary — ví dụ ảnh từ HTTP Request [08:03–14:20]

### 8.1 Lấy tên file / đuôi file [08:03–11:28]

- Node **HTTP Request** (GET; URL ảnh trên mạng — không ghi lại) tải một ảnh; panel OUTPUT có các tab **Table / JSON / Binary / Schema**; tab **Binary** hiển thị thẻ **data**: File Name, File Extension (`png`), Mime Type (`image/png`), File Size (`12.8 kB`), nút **View** / **Download** (frame 027) [08:03–08:15].
- Muốn lấy tên file (đặt trường `name_file` trong node Edit Fields2, Mode **Manual Mapping**): **không kéo-thả được** — không có gì để kéo, kể cả bật Expression; INPUT chế độ Binary hiển thị "No fields - item(s) exist, but they're empty" trong expression editor (frame 028, 029) [08:15–08:58].
- Giảng viên nhắc quay lại "cách cuối cùng" ở trên: gõ `{{`, `$`, chọn **tên node phù hợp** (HTTP Request) [09:00–09:27]. Chỉ `{{$('HTTP Request')}}` thì Result là `[Object: {}]` (frame 030) [09:27–09:30; INFERENCE về thời điểm].
- Đổi tên node HTTP Request → **Tải ảnh** (frame 031: node tên *Tải ảnh*, mô tả `GET: …`) rồi làm lại để thấy lựa chọn tên mới trong gợi ý [09:31–09:56].
- Chuỗi chọn: **Tải ảnh** → chấm → **item** → chấm → **binary** → chấm → **data** → chấm → danh sách thuộc tính: *fileExtension*, *fileName*, *fileSize*, *fileType*, *mimeType* (transcript đọc "file extension, file name, file size, file type") [09:56–10:34, 11:04–11:16, 12:24–12:30].
- Kết quả trên màn hình (frame 031):
  - `name_file` = `{{$('Tải ảnh').item.binary.data.fileName}}`
  - `file_extension` = `{{$('Tải ảnh').item.binary.data.fileExtension}}` → Result `png` (frame 033)
  [10:34–11:28]
- Giảng viên khuyên "cứ tập cho quen tay" các bước chấm: tên node → item → binary → data → thuộc tính [10:47–11:08].
- **Chèn node ở giữa vẫn thông**: thêm **Edit Fields3** giữa *Tải ảnh* và Edit Fields2 (frame 032) → mở Edit Fields2, lấy theo cách này "vẫn lấy được thông tin" (frame 033–034, INPUT chọn Edit Fields3 "This is an item, but it's empty") [11:29–12:06].

### 8.2 Lấy toàn bộ dữ liệu ảnh — Base64 [12:07–13:09]

- Theo giảng viên, phần ảnh/tải ảnh "có thêm một cái nữa": khi chấm đến `binary.data.` sẽ có 5 thuộc tính (fileExtension, fileName, fileSize, fileType, định dạng ảnh) [12:07–12:31].
- Thay vì chọn 1 trong 5, **bỏ thuộc tính cuối, chỉ để `…binary.data`** → hiện một chuỗi rất dài [12:31–12:42; frame 035].
- Trường thêm: `data_image_base64` = `{{$('Tải ảnh').item.binary.data}}` [12:31–12:50; frame 035/036/041].
- Theo giảng viên: chuỗi này là **dữ liệu ảnh mã hoá Base64** — chính là tấm ảnh vừa tải [12:49–12:59].

### 8.3 Chuyển Base64 về file ảnh [13:03–14:20]

- Copy chuỗi, tạo node **Set** riêng (Edit Fields4, frame 037 "Wire me up" — không nối input) và điền **Value** bằng chuỗi vừa copy; tên trường `data_image_base64` [13:03–13:34; frame 038].
- Nối thêm node **Convert to File** (frame 039: Actions (10): Convert to CSV, Convert to HTML, Convert to ICS, Convert to JSON, Convert to ODS, Convert to RTF, Convert to text file, Convert to XLS, Convert to XLSX, **Move Base64 string to file**) [13:35–13:50].
- Cấu hình (frame 040): **Operation: Move Base64 String to File**; **Base64 Input Field**: `data_image_base64`; **Put Output File in Field**: `data` ("The name of the output binary field to put the file in") [13:46–13:53].
- Chạy test → OUTPUT tab **Binary** hiển thị ảnh; bấm **View** ra đúng tấm ảnh đã tải [13:53–14:09].
- Giảng viên nhắc lại: ở dạng chuỗi (INPUT Table/JSON của Edit Fields) `data_image_base64` là dạng mã hoá Base64 của ảnh (frame 041: Table có cột `file_extension`, `data_image_base64`) [14:09–14:18].

## 9. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức n8n | Kết luận |
|---|---|---|
| Dữ liệu giữa node là các **item** (xem ở Table/JSON/Schema, "1 item") [00:46–01:16; frame 004] | "In n8n, all data passed between nodes is an array of objects", mỗi item bọc trong key `json` (dữ liệu thường) hoặc `binary` (file). Node nhận nhiều item thì xử lý **từng item** | **Khớp**. Bài chỉ làm với 1 item; chưa nói nhiều item |
| Kéo trường từ INPUT thả vào ô → sinh expression `{{ $json.field }}` [02:00–02:43] | Data mapping "maps the field path": kéo **fruit** từ **INPUT** vào ô → expression `{{ $json.fruit }}`; UI mapper: kéo-thả "generates the expression for you"; chỉ *tham chiếu*, không biến đổi dữ liệu | **Khớp** |
| `$json` hỏng khi chèn/di chuyển node [04:20–04:36, 07:05–07:46] | `$json` = "Shorthand for `$input.item.json`. Incoming JSON data from a node" (dữ liệu của item đang xử lý ở **input của node hiện tại**). Tài liệu không nói tường minh "hỏng khi chèn node" | **Khớp về bản chất** [INFERENCE: đổi node đứng trước → `$json` lấy dữ liệu node khác, nên trường không còn] |
| Gõ `$` → tên node → `.item` → `.json` → trường: `{{ $('Thông tin cá nhân').item.json.email }}` [05:26–06:09; frame 019] | "Common ways of referencing": `$('<node-name>').item.json` = JSON của **linked item** trong node trước; dùng được cả khi workflow nhiều nhánh hoặc cần dữ liệu cách nhiều bước | **Khớp** |
| Các lựa chọn sau tên node: param, item match, first… [10:02–10:08] | Tài liệu liệt kê `$("<node-name>")`: `.all()`, `.first()`, `.last()`, `.item`, `.item.binary`, `.params`, `.context`, `.itemMatching()` | **Khớp** (⚠ ASR "param/item math" = `.params`/`.itemMatching()`) |
| "Không có đúng, không có sai — chọn cách quen tay" [06:20–06:31] | Tài liệu nêu nhiều cách (UI mapper, expression editor, `$json`, `$('node')`) — không phân định đúng/sai | **Khớp**; **bổ sung**: `$('<node-name>')` an toàn hơn khi có node chèn giữa (như demo [06:46–07:03]); item linking có thể lỗi khi dùng nhiều item/Code node |
| Binary không kéo-thả được, phải gõ expression [08:43–09:00] | Ví dụ trong tài liệu: `{{ $('HTTP Request').item.binary.data.fileName }}`; `.item.binary` trả object các thuộc tính binary theo tên (mặc định `data`), mỗi thuộc tính là `BinaryFile` có `fileName`, `mimeType`, `fileExtension`… | **Khớp** (công thức). "Không kéo-thả được" chỉ thấy trên màn hình, **tài liệu không nêu** → theo quan sát phiên bản đang dùng |
| `binary.data` là chuỗi Base64 của ảnh [12:49–12:59] | Cấu trúc binary: `"data"` = "Base64 encoded binary data (required)" | **Khớp**. **Bổ sung** [INFERENCE]: khi self-host cấu hình binary data mode khác (vd. filesystem) cách lưu thay đổi — xem tài liệu biến môi trường binary data |
| Convert to File → Move Base64 String to File để tạo lại ảnh [13:35–14:09] | Tài liệu "Work with files and images": **Convert to File** "to take input data and output it as a file" | **Khớp** (thao tác chi tiết xác nhận bằng màn hình) |
| Thuộc tính binary: fileExtension, fileName, fileSize, fileType… [10:27–10:34] | Tài liệu nêu `fileName`, `mimeType`, `fileExtension` (BinaryFile) | **Khớp một phần** — màn hình thể hiện thêm thuộc tính khác; ⚠ chưa xác minh `fileType`/`fileSize` trong docs |

Nguồn:
- [Understand n8n's data structure](https://docs.n8n.io/data/data-structure/) (HTTP 200)
- [Use the UI mapper (data mapping UI)](https://docs.n8n.io/data/data-mapping/data-mapping-ui/) (HTTP 200)
- [Item linking](https://docs.n8n.io/data/data-mapping/data-item-linking/) (HTTP 200)
- [Reference previous nodes](https://docs.n8n.io/build/work-with-data/reference-data/reference-previous-nodes.md) (HTTP 200)
- [Output of other nodes — `$()`](https://docs.n8n.io/code/builtin/output-other-nodes/) (HTTP 200)
- [Binary data / Work with files and images](https://docs.n8n.io/data/binary-data/) (HTTP 200)
- [Convert to File node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.converttofile/) (HTTP 200)

## 10. Nội dung xác nhận hoặc bổ sung từ màn hình

- Tên node thực tế trên canvas: **When clicking 'Test workflow'**, **Thông tin cá nhân** (Edit Fields đổi tên), **Edit Fields / Edit Fields1 / Edit Fields2 / Edit Fields3 / Edit Fields4**, **Gmail / Gmail1**, **Tải ảnh** (HTTP Request đổi tên), **Convert to File** (frame 003, 020, 032, 042).
- Nhãn "**1 item**" trên các đường nối canvas; hộp thông báo "Node executed successfully" / "Workflow executed successfully" (frame 007, 041).
- Khi INPUT có nhiều node, panel INPUT liệt kê **các node phía trước** để chọn nhánh kéo (frame 016–018).
- INPUT/OUTPUT chế độ hiển thị: **Schema / Table / JSON** (dữ liệu thường), thêm **Binary** (có file) (frame 027, 031, 040); panel OUTPUT của node chưa chạy: "Execute this node to view data or set mock data" (frame 006); mock data mẫu `{ "name": "First item", "code": 1 }…` ở khung **EDIT OUTPUT** (frame 016, giảng viên chỉ mở rồi bỏ qua).
- Gợi ý của n8n trong ô expression: "Tip: Drag an input field from the left to use it here." và "Tip: Type . for data transformation options." (frame 008, 030).
- **Không chép:** giá trị name/phone/email của "thông tin cá nhân", địa chỉ email hiển thị dưới ô To, URL ảnh trong node HTTP Request, tên file ảnh (chuỗi hash), toàn bộ chuỗi Base64, tên tài khoản n8n hiển thị ở góc dưới panel, trạng thái credential Gmail (chưa chọn).
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 11. Điểm đã xác minh / cần xem lại

- ASR: "nốt/note" = node; "seo hot/sell hot" = self-host; "tấm nào/l8n" = n8n; "gục follow/một follow" = workflow; "Ét đít Phiu" = Edit Fields; "Sắp" ≈ **Subject** (khi tả ô Subject) [02:17–02:23]; "MET" ≈ **Message** [03:00]; "Jason/giây sơn" = JSON; "pin G" = png; "bay 64/bay64" = Base64; "của nợ" = chuỗi `…binary.data` (giảng viên nói đùa); "con chó" [03:35] = con trỏ chèn trên màn hình; "dấu mặc nhọn" = dấu ngoặc nhọn `{{`; "phù hợp" [09:23, 09:54] = chọn tên node đúng; "file pin G"/"file tension" = file extension png.
- ⚠ [10:02–10:19] giảng viên đọc liên tục các mục sau tên node (param, item match, first, …) — ASR lẫn, chưa tua lại từng frame xem thứ tự chính xác; không khẳng định thứ tự dropdown.
- ⚠ [12:20–12:31] "5 cái" thuộc tính binary: thực tế ghi nhận fileExtension, fileName, fileSize, fileType và mimeType/định dạng — không rõ đúng 5 mục nào.
- ⚠ [09:27–09:30] frame 030 (`{{$('HTTP Request')}}` → `[Object: {}]`) là trạng thái trung gian trước khi đổi tên node thành *Tải ảnh*; transcript không giải thích trực tiếp.
- ⚠ [07:30–07:46] giảng viên mô tả "di chuyển/nối lại node" gây lỗi; ở màn hình chỉ thấy Gmail1 nối lại sang Edit Fields rồi báo undefined — khớp mô tả nhưng ASR rời rạc.
- `[INFERENCE]` n8n có tự đổi tham chiếu `$('Tên node cũ')` khi đổi tên node hay không — video không nói; giảng viên đổi tên node trước rồi mới gõ lại expression [09:31–09:56].
- `[INFERENCE]` bài chỉ dùng **1 item** nên chưa chạm tới item linking nhiều item.
