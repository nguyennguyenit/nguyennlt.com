# Bài 09 — DMT: Các node cơ bản hay dùng với n8n — Data Processing Nodes

> Nguồn: `videos/Bài 09 DMT – Các node cơ bản hay dùng với n8n – Data Processing Nodes.mp4` (11:28). Transcript: `transcripts/bai-09.md`. Ảnh màn hình: `frames/bai-09/` (22 khung hình: mindmap, panel Webhook, công cụ "API Tester", panel Edit Fields, hộp thoại Expression, canvas n8n).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **n8n**, **lấy tài liệu n8n làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 07](bai-07-co-che-lay-du-lieu-cua-node.md) (cơ chế lấy dữ liệu: `$json`, `$('tên node').item.json…` — bài này dùng lại), [Bài 08](bai-08-cac-node-co-ban-hay-dung-voi-n8n-trigger-nodes.md) (Trigger Nodes: Webhook, Test URL/Listen for test event, API Tester — bài này dùng lại), [STTTV4 Bài 24](../../stttv4-automation-va-ai/notes/bai-24-cac-node-hay-dung-trong-automation.md) (các node hay dùng trong automation — không nhắc lại), [STTTV4 Bài 25](../../stttv4-automation-va-ai/notes/bai-25-nguyen-tac-khi-dung-cac-node-co-ban.md) (nguyên tắc khi dùng các node cơ bản).

## 1. Tóm tắt

- Theo giảng viên, **Data Processing Nodes** là nhóm node dùng để **biến đổi / xử lý dữ liệu**, đóng vai "bước trung gian" [00:03–00:28]. Trên mindmap (frame 001, 002, 019): nhánh **Biến đổi xử lý dữ liệu** có 2 con: **Node Set** và **Node Code (JavaScript, python)** [00:30–01:10, 10:36].
- Giảng viên gọi là "**node set**" vì "khá mạnh" [00:03–00:28]; trên màn hình tên node là **Edit Fields (Set)** — mô tả "Modify, add, or remove item fields" (frame 006 [03:04]).
- **Node Code**: để viết JavaScript (hoặc Python); theo giảng viên là "nâng cao hơn một chút", không demo trong bài; ai không biết code sẽ dùng AI để viết (phần sau của khoá) [00:28–00:59, 10:12–10:34].
- **Demo chính** — dùng lại Webhook của Bài 08, gửi qua API Tester một trường `text` có định dạng `Noti Education + name:<tên> + email:<email>` kèm `phone`; dùng **Edit Fields (Set)** (Mode **Manual Mapping**) **tách `name` và `email` ra khỏi chuỗi text** bằng expression `.split(...)[...]` [01:12–06:57; frame 004, 008, 009, 011].
- Bài học về **kiểu dữ liệu**: webhook trả `number` về dạng **string** (biểu tượng chữ `A`); đổi kiểu của field `number` sang **Number** thì output ra số (`#`) [07:06–08:13; frame 013, 014, 020].
- Bài học về **hàm trong expression**: gõ `.` sau giá trị sẽ hiện danh sách hàm (nhóm **CASE**: `toLowerCase()`, `toSentenceCase()`, `toSnakeCase()`, `toTitleCase()`, `toUpperCase()`); ví dụ `.toLowerCase()` chuyển tên sang chữ thường, `.toUpperCase()` chuyển email sang chữ hoa [08:13–09:19, 10:53–11:08; frame 015, 016].
- Theo giảng viên còn "rất nhiều" hàm khác (encode, hash, split, string…) — nên đọc thêm; nắm hết thì node Set "cực kỳ bá đạo" [09:19–09:58].
- Lưu ý của giảng viên: phần xử lý chuỗi có thể dùng **Regex** (có "rất rất nhiều loại") nhưng bài này làm bằng `split` cho đơn giản [04:01–04:28].

```mermaid
flowchart LR
  API["API Tester: POST Form-Data (text, phone, number)"] -->|"1 item: headers, params, query, body"| W["Webhook (Test URL)"]
  W -->|"body.text, body.number"| E["Edit Fields (Set): Manual Mapping"]
  E -->|"name (String)"| O1["split('name:')[1].split(' +')[0]"]
  E -->|"email (String)"| O2["split('email:')[1]"]
  E -->|"number (Number)"| O3["body.number"]
  O1 -.->|"thêm hàm"| F["toLowerCase() / toUpperCase()"]
```

## 2. Mindmap (frame 019, nguyên văn)

Nhánh **Node → Các node cơ bản hay dùng với n8n - Data Processing Nodes** (frame 001 [00:30], 002 [01:10], 019 [10:36]):

- **Biến đổi xử lý dữ liệu** →
  - **Node Set**
  - **Node Code (JavaScript, python)**

Các nhánh cùng cấp (chưa giảng): **Các node cơ bản hay dùng với n8n - Logic Nodes**, **- Integration Nodes**, **- Utility Nodes** [frame 019]. Nhánh Trigger Nodes đã có đủ mô tả: **App trigger** → "nhận dữ liệu từ các ứng dụng để chạy workflow"; **đặt lịch/thời gian** → "đặt lịch để tự động chạy workflow"; **Webhook** → "nhận dữ liệu từ các ứng dụng khác không có node kết nối trong n8n" (Bài 08).

Giảng viên gõ nhánh "Biến đổi xử lý dữ liệu" ngay đầu bài [00:03–00:30; frame 001] và thêm con **Set**, sau đó **Node Code (JavaScript, python)** [00:28–01:10; frame 002]. Các nhánh khác của mindmap: Workflow, Datatable, "Sử dụng AI để làm n8n", "Các node về AI trong n8n", "Ví dụ workflow" [frame 019].

## 3. Giới thiệu nhóm Data Processing [00:03–01:10]

- Mục tiêu nhóm: **biến đổi, xử lý dữ liệu** ở bước trung gian giữa các node [00:03–00:28].
- **Node Set**: node đại diện cho nhóm vì "khá mạnh" [00:03–00:28; frame 001].
- **Node Code**: "node để viết JavaScript", chứa **JavaScript hoặc Python** [00:28–00:59]. Giảng viên nói thông thường node viết JavaScript "nâng cao hơn một chút" so với Set [00:37–00:48].
- Chưa có cấu hình/demo Code node trong video này; giảng viên hẹn phần dùng AI để làm n8n: "phần Node Code này nếu mọi người viết code thì cũng làm được; ai không biết code thì sang phần sử dụng AI" [10:12–10:34].

## 4. Demo Edit Fields (Set): tách `name`, `email` từ chuỗi `text`

### 4.1 Chuẩn bị dữ liệu gửi vào [01:12–02:38]

- Giảng viên dùng workflow có node **Webhook** sẵn (Bài 08): panel Webhook có **Webhook URLs → Test URL / Production URL**, **HTTP Method = POST**, **Path**, **Authentication = None**, **Respond = Immediately**, **Options** → "No properties" (frame 003 [01:18]).
- Trong **API Tester** (frame 004 [02:24]): method **POST**, tab **Body** → **Form-Data**, hai dòng key/value:
  - `text` = `Noti Education + name:<tên> + email:<email>` (giảng viên đọc: "Noti Education", "cộng với" tên, "cộng với email") [01:19–01:36]
  - `phone` = `<số điện thoại>` [02:01]
- Giảng viên bật chế độ test, copy **Test URL** dán vào API Tester, bấm **Gửi** → "bắn dữ liệu về" [02:25–02:37]. Phản hồi: `Status: 200 OK` với `{ "message": "Workflow was started" }` (frame 004).
- OUTPUT của Webhook (frame 005 [02:58]): bảng **headers / params / query / body / webhookUrl**; trong **body** có `text` và `phone`; dữ liệu `text` "đúng định dạng như thế này" [02:38–02:52].
- **Nhiệm vụ** của bài: "tách lại cái **name** và cái **email** ra khỏi cái định dạng text này" bằng node Set [02:52–03:03].

### 4.2 Thêm node Edit Fields (Set) [03:00–03:52]

- Từ Webhook, bấm `+` → panel **What happens next?** → gõ `se` → chọn **Edit Fields (Set)** — "Modify, add, or remove item fields" (frame 006 [03:04]) [03:00–03:05].
- Panel **Edit Fields** (frame 007 [03:52]): tab **Parameters / Settings / Docs**, nút **Test step**, **Mode = Manual Mapping**, **Fields to Set** (hàng đầu: `name`, kiểu **String**), vùng "Drag input fields here or **Add Field**", công tắc **Include Other Input Fields** (tắt), **Options** → "No properties" + **Add option**. INPUT hiện cây dữ liệu Webhook (headers, params, query, body: `text`, `phone`, `webhookUrl`, `executionMode` = `test`) [03:05–03:52].
- Cách làm của giảng viên: mở ô giá trị của `name` thành expression: gõ `{{` (giảng viên nói "2 dấu nháy đơn … cho thêm đô la") → lấy dữ liệu từ node Webhook → `.item.json.body.text` [03:11–03:41]. Kết quả hiển thị cả chuỗi dài `Noti Education + name:<tên> + email:<email>` [03:41–03:55].
- Expression ban đầu (dòng đầu trong hộp thoại Expression, frame 008 [06:04]):

```
{{$('Webhook').item.json.body.text}}
```

### 4.3 Tách `name` bằng `split` [03:55–06:08]

- Giảng viên nêu: để lấy một đoạn cụ thể có thể dùng **Regex** ("có rất rất nhiều loại") nhưng "How to" ở đây là dùng **Split** [04:01–04:28].
- Các bước (frame 008 [06:04], frame 015 [09:16]):
  1. Thêm `.split("name:")` — tách chuỗi tại ký tự `name:`. `[0]` lấy phần **trước** `name:`, `[1]` lấy phần **từ sau `name:` trở về sau** [04:28–05:14].
  2. Thêm `.split(" +")` (dấu cách + dấu cộng): giảng viên giải thích chuỗi có **2 dấu cộng**; muốn lấy đến dấu cộng đầu tiên nên lấy **`[0]`**, và để không dính dấu cách thì cắt từ "dấu cách trước dấu cộng" [05:17–06:03].
  3. Xoá dòng thử phía trên, giữ một expression duy nhất cho field `name` [06:03–06:08].
- Expression `name` hoàn chỉnh (frame 008, 015, 020):

```
{{$('Webhook').item.json.body.text.split("name:")[1].split(" +")[0]}}
```

- Kết quả: chỉ còn **tên** (giá trị mẫu — không chép) [06:06].

### 4.4 Tách `email` bằng `split` [06:08–06:57]

- Giảng viên copy field `name` rồi sửa: **Add Field** → tên `email`, kiểu **String** [06:10–06:30; frame 009 [06:16]].
- Vì email là đoạn **cuối cùng** của chuỗi nên chỉ cần `split("email:")` rồi lấy `[1]`, không cần split lần 2 [06:34–06:56].
- Expression `email` (frame 010 [06:56], frame 020):

```
{{$('Webhook').item.json.body.text.split("email:")[1]}}
```

- Giảng viên chốt "đây là sức mạnh" của node Set [06:57–07:04]. OUTPUT dạng **Table**: 2 cột `name`, `email`, "1 item" (frame 011 [07:08]).

### 4.5 Đổi kiểu dữ liệu: `number` từ string sang Number [07:06–08:16]

- Giảng viên thêm một dòng nữa trong Form-Data của API Tester: `number` = `1133` (frame 012 [07:16] đang gõ) [07:06–07:20].
- Gửi lại → trong JSON Webhook, `body.number` hiện **dạng string** (icon `A`) — giảng viên: "nó là chữ A, nó là dạng string" [07:25–07:36; frame 013 [07:36]: body có `text`, `phone`, `number` đều biểu tượng `A`].
- Muốn thành số: trong **Fields to Set** thêm field `number`, đổi kiểu từ **String** sang **Number** (nút chọn kiểu cạnh tên field; frame 014 [08:34] hiện `# Number`) [07:37–08:16].
- Expression (frame 014 [08:34] đang gõ, còn báo `[ERROR: invalid syntax]` vì dấu `.` cuối; frame 020 [10:50] hoàn chỉnh):

```
{{$('Webhook').item.json.body.number}}
```

- OUTPUT dạng **Schema** (frame 020 [10:50]): `name` (A), `email` (A), `number` (#) = `1133` — giá trị về dạng số [08:05–08:16].
- Canvas sau khi chạy (frame 018 [10:10], 022 [11:26]): **Webhook → Edit Fields** (nhãn phụ "manual", 1 item, hai node đều có dấu ✓), workflow **Active**.

## 5. Hàm trong expression: `toLowerCase()`, `toUpperCase()`, và các hàm khác [08:13–09:58, 10:53–11:12]

- Giảng viên chỉ ra những gì "chấm" ở sau giá trị sẽ hiện **danh sách hàm** — "vừa kích rất là mạnh, rất rất là nhiều cái" [08:21–08:32].
- **Ví dụ 1** — đổi tên sang chữ thường: sau `[0]` gõ `.` → chọn nhóm hàm → `toLowerCase()` [08:32–09:14; frame 015 [09:16]]:

```
{{$('Webhook').item.json.body.text.split("name:")[1].split(" +")[0].toLowerCase()}}
```

  Kết quả: tên chuyển sang chữ thường. Giảng viên nói ở bước chọn hàm có nhóm "viết hoa" trước, rồi "chữ thường" [08:42–09:10] (ASR lẫn: "yên hoa/yên thường" = upper/lower, xem mục 8).
- Danh sách hàm gợi ý (frame 016 [09:58], đoạn khung "EDIT/QUERY" cuộn): `substring()`, `trim()`, `trimEnd()`, `trimStart()`, `urlDecode()`, `urlEncode()`; nhóm **QUERY**: `endsWith()`, `includes()`, `indexOf()`… kèm ô giải thích bên phải ("includes(searchString, start?) — Returns true if the string contains the searchString. Case-sensitive.") [09:15–09:58]. Frame hỗ trợ (11:04 native): nhóm **CASE** gồm `toLowerCase()`, `toSentenceCase()`, `toSnakeCase()`, `toTitleCase()`, `toUpperCase()`.
- Theo giảng viên: có nhiều hàm "encode, hash, split, string…" — "đọc thêm thông tin trong phần này" [09:19–09:54].
- **Ví dụ 2** — cuối bài, giảng viên thử lại trên field email: chuyển toàn bộ sang **chữ hoa** bằng `.toUpperCase()` [10:51–11:08; native 11:09]:

```
{{$('Webhook').item.json.body.text.split("email:")[1].toUpperCase()}}
```

  Kết quả: email hiển thị toàn chữ hoa (giá trị không chép). Giảng viên chốt: "những phần này thuộc vào định dạng xử lý dữ liệu cực mạnh" [11:08–11:14].

## 6. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức n8n | Kết luận |
|---|---|---|
| Node Set dùng để biến đổi dữ liệu, là "bước trung gian" [00:03–00:28] | Edit Fields (Set): "set workflow data… can set new data as well as overwrite data that already exists"; trang Expressions for data transformation khuyên dùng **Edit Fields (Set)** để chuẩn bị dữ liệu thay vì nhồi expression phức tạp vào nhiều node | **Khớp**; tên chính thức là **Edit Fields (Set)** — giảng viên chỉ gọi "node set" |
| Mode **Manual Mapping**, thêm field kiểu String/Number, kéo-thả từ INPUT [03:05–03:52; frame 007, 014] | Mode: **Manual Mapping** (GUI, kéo-thả từ INPUT) hoặc **JSON Output**; mặc định kéo giá trị thì tên field = tên giá trị và value là expression; có thể chuyển **Fixed / Expression** | **Khớp**; **bổ sung**: có **JSON Output** (video không dùng) và công tắc **Fixed | Expression** |
| Công tắc **Include Other Input Fields** (tắt) [frame 007] | Tài liệu hiện ghi **Keep Only Set Fields** (bỏ dữ liệu đầu vào không dùng) và **Include in Output** (chọn dữ liệu đầu vào đưa ra output); video hiển thị nhãn "Include Other Input Fields" | **Khớp về bản chất**; ⚠ tên tuỳ chọn trên màn hình khác tài liệu hiện hành (khác phiên bản giao diện); tắt = chỉ giữ field đã set |
| Options: video thấy "No properties" + **Add option** [frame 007] | Options: **Include Binary Data**, **Ignore Type Conversion Errors** (chỉ Manual Mapping), **Support Dot Notation** (mặc định bật; `number.one` → `{ "number": { "one": 20 } }`) | **Bổ sung** — video không mở Add option; lưu ý Dot Notation khi đặt tên field có dấu chấm |
| Lấy `body.text` từ Webhook bằng `$('Webhook').item.json.body.text` [03:25–03:41] | Ví dụ "Get data from webhook body": dữ liệu webhook gồm `headers`, `params`, `query`, `body`; lấy bằng `{{$json.body.city}}` | **Khớp** (cùng cấu trúc `body`; `$('Webhook').item.json…` đã đối chiếu ở Bài 07) |
| Tách chuỗi bằng `.split(...)` rồi chọn phần tử `[0]`/`[1]` [04:28–06:57] | `String.split(separator?, limit?)`: tách chuỗi thành **mảng chuỗi con** tại `separator` (string hoặc regular expression), không đưa separator vào output; ví dụ `"wind,fire,water".split(",") //=> ['wind', 'fire', 'water']` | **Khớp** — `split("name:")[1]` lấy phần tử thứ hai (chỉ số bắt đầu từ 0). Giảng viên nhắc Regex [04:06]; tài liệu xác nhận `split` nhận cả regex, nhưng ở đây dùng chuỗi thường `" +"` (dấu cách + dấu `+` literal, **không** phải regex) |
| Dữ liệu Form-Data từ Webhook về là **string**, đổi kiểu field sang **Number** để ra số [07:25–08:16] | Edit Fields cho khai báo kiểu field và có tuỳ chọn **Ignore Type Conversion Errors** (chỉ Manual Mapping); tài liệu hàm `String.toNumber()`: `"123".toNumber() //=> 123` | **Khớp**; kết quả `#` Number xác nhận bằng màn hình frame 020. **Bổ sung**: nếu giá trị không chuyển được sang số thì có thể lỗi, trừ khi bật Ignore Type Conversion Errors |
| Gõ `.` để chọn hàm, `toLowerCase()`, `toUpperCase()` [08:21–09:14, 10:53–11:08] | Trang String liệt kê hàm n8n: `hash()`, `base64Encode()`, `split()`, `toNumber()`, `toTitleCase()`, `toSnakeCase()`, `toSentenceCase()`, `trim()`…; `toLowerCase()` có tài liệu riêng (`"I'm SHOUTing".toLowerCase() //=> "i'm shouting"`) | **Khớp**; **bổ sung**: `toUpperCase()` là hàm JavaScript chuẩn (xuất hiện trong ví dụ của tài liệu) và nằm trong nhóm CASE ở danh sách gợi ý trên màn hình |
| "Encode, hash, split, string…" còn rất nhiều hàm [09:37–09:54] | Trang String có `base64Encode()`, `base64Decode()`, `hash()`, `urlEncode`/`urlDecode` (hiện trong gợi ý, frame 016), `replace()`, `extractEmail()`, `isEmail()`… | **Khớp** |
| Code node chứa JavaScript hoặc Python [00:53–00:59] | Code node: "run your own JavaScript or Python"; hai chế độ **Run Once for All Items** (mặc định) và **Run Once for Each Item**. Python: Pyodide bị **gỡ khỏi n8n 2.0**; **Native Python** (task runner) từ n8n 1.111.0, ổn định từ n8n 2, chỉ hỗ trợ `_items` / `_item` và không có các built-in như JavaScript | **Khớp**; **bổ sung**: Python native hạn chế so với JavaScript; trên n8n Cloud, Python không cho import thư viện; Cloud JS chỉ có sẵn `crypto` và `moment` |
| Node Code "nâng cao hơn" Set [00:37–00:48] | Trang Expressions for data transformation: nếu chỉ biến đổi dữ liệu bằng expression thì nên dùng Edit Fields (Set); Code node cho logic mà node dựng sẵn không làm được | **Khớp** |

Nguồn:
- [Edit Fields (Set)](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.set/) (HTTP 200)
- [Code](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.code/) (HTTP 200)
- [Expressions for data transformation](https://docs.n8n.io/data/expressions-for-transformation/) (HTTP 200)
- [Expression reference — String](https://docs.n8n.io/data/expression-reference/string/) (HTTP 200)

## 7. Nội dung xác nhận hoặc bổ sung từ màn hình

- Tên node/giao diện: **Webhook**, **Edit Fields** (nhãn phụ "manual"), tên workflow trên màn hình hiển thị dạng "My workflow …" (frame 006, 018, 022); toggle **Active** bật; nút **Test workflow** (frame 006, 022).
- Panel **Edit Fields**: **Mode = Manual Mapping**; **Fields to Set**: `name` (String), `email` (String), `number` (Number); **Include Other Input Fields** tắt; **Options** → "No properties" (frame 007, 017, 020).
- Hộp thoại **Expression**: tiêu đề "Expression", phụ đề "Anything inside {{ }} is JavaScript. Learn more", có khung tìm "Search previous nodes' fields", khung **Result** có bộ chọn "Item 0" (frame 008, 015, 016).
- Trạng thái: sau khi nhập `number` có báo `[ERROR: invalid syntax]` dưới field `name` và `number` khi đang gõ dở (frame 017 [10:04], ví dụ expression kết thúc bằng `.}}`); sau khi sửa xong biến mất (frame 020) [INFERENCE: lỗi chỉ do dấu `.` thừa khi đang gõ].
- Biểu tượng cảnh báo ⚠ cạnh nhãn **OUTPUT** của Edit Fields (frame 017, 020) — video không giải thích [INFERENCE: dữ liệu output chưa chạy lại sau khi sửa field].
- Danh sách hàm gợi ý (frame 016): nhóm **EDIT** (`substring()`, `trim()`, `trimEnd()`, `trimStart()`, `urlDecode()`, `urlEncode()`), nhóm **QUERY** (`endsWith()`, `includes()`, `indexOf()`…); nhóm **VALIDATE** (`isNotEmpty()`, `isNumeric()`, `isUrl()`) và **CASE** (`toLowerCase()`, `toSentenceCase()`, `toSnakeCase()`, `toTitleCase()`, `toUpperCase()`) xem thêm ở khung native 11:04.
- Công cụ **API Tester**: trang riêng của giảng viên (không phải thành phần n8n): ô chọn method, ô URL, nút **Gửi**, tab **Params / Headers / Body**, chế độ **Form-Data** / **Raw (JSON)**, nút **Thêm Form Data**, khung **Phản hồi** (frame 004, 012).
- Webhook OUTPUT có bảng **headers / params / query / body / webhookUrl**, thanh "This data is pinned. Unpin" (frame 003, 005) — dữ liệu đã **pin** từ trước nên có thể làm tiếp Edit Fields mà không cần gửi lại [INFERENCE: video không nói rõ].
- **Không chép:** tên miền instance n8n, đường dẫn Path/UUID và URL webhook, ID workflow trong thanh địa chỉ trình duyệt, họ tên và email trong chuỗi `text`, số điện thoại ở `phone`, các header chứa tên miền (origin/referer), tên workspace hiển thị ở góc dưới trái, tên người dùng/tài khoản.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 8. Điểm đã xác minh / cần xem lại

- ASR: "nốt/note set/node set" = node Set (Edit Fields (Set)); "nốt để viết JavaScript / nốt code" = node Code; "tấm nào/l8n" = n8n; "Jason" = JSON [07:27]; "Regex" = Regex; "dấu nháy đơn … đô la" = gõ `{{ $` mở expression [03:14–03:25]; "Noti Education" là chuỗi mẫu giảng viên tự đặt trong `text`; "thẻ/nêm" = `name` [03:41–05:13]; "suplit" = split [05:17]; "yên hoa/yên thường/yên" = upper/lower (case) [08:40–09:10]; "app kê" = `toUpperCase/toLowerCase` gợi ý [08:52]; "đệ code/encode" = encode/decode, "Hash" = hash [09:41–09:49]; "Gmail … mở chấm up, tu" = email … `.toUpperCase()` [10:53–11:08]; "lò tắm lò" = n8n ("làm n8n") [10:30]; "nào tấm nào" = n8n [10:08].
- ⚠ [04:28–05:14] đoạn giảng `split("name:")` và chỉ số `[0]`/`[1]` bị ASR vỡ ("đầu 0 đi", "cái nêm 2 chấm"): ý "0 lấy phần trước `name:`, 1 lấy từ `name:` trở về sau" suy từ nội dung nói và kết quả trong frame 008.
- ⚠ [05:37–06:03] giảng viên nói "2 dấu cộng… chọn dấu cộng nào" — chuỗi mẫu có 2 dấu cộng (trước `name:` và trước `email:`) — chọn `split(" +")[0]` lấy đến dấu cộng đầu tiên sau tên; ý "dấu cách trước dấu cộng" được xác nhận ở expression frame 015 (`split(" +")`).
- ⚠ [08:13–08:34] đoạn giảng viên "kéo lại Text, sửa lại thành Number" nói rời rạc; kết quả cuối (field `number` kiểu Number, output `#` 1133) xác nhận qua frame 014, 020.
- ⚠ [08:36–09:14] giảng viên nói chọn "app yên hoa" rồi "xoá đi, chọn yên thường": chỉ xác nhận trực tiếp kết quả chữ thường (frame 015 [09:16], expression `.toLowerCase()`); bước thử chữ hoa lần 1 chỉ thấy qua lời nói, không có frame tương ứng.
- ⚠ Frame 021 [11:10] (khung video) hiển thị expression `...split("email:")[1]}}` và Result chữ hoa — expression đầy đủ với `.toUpperCase()` lấy từ khung native 11:09 (đang chỉnh sửa giữa hai frame).
- ⚠ [09:59–10:12] "à thôi, cái phần đấy là hướng dẫn về phần AI" — giảng viên bỏ qua một phần, hẹn sang bài AI; không có nội dung Code node nào được demo.
- ⚠ [10:43–10:48] "thêm mấy quả chấm chấm như thế này để lọc dữ liệu" — ý: dùng chuỗi `.hàm()` để lọc/biến đổi dữ liệu; nguyên văn bị ASR méo.
- ⚠ Giảng viên nói "node set" còn có thể "ép kiểu" thành nhiều dạng khác [09:37–09:54]; trên màn hình chỉ thấy String và Number; các kiểu khác không xác nhận trong video.
- `[INFERENCE]` Thứ tự thao tác thực tế ở [07:06–08:16] (thêm `number` trong API Tester → gửi lại → đổi kiểu field) suy từ frame 012, 013, 014 và lời nói; thời điểm chính xác bấm **Listen for test event** lần thứ hai không được nhắc trong bài này (dữ liệu đã pin sẵn).
