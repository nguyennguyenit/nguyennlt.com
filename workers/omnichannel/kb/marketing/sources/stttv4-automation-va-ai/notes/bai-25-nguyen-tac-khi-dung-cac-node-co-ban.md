# Bài 25 — STTTv4: Nguyên tắc khi dùng các node cơ bản

> Nguồn: `videos/Bài 25 STTTv4 – Nguyên tắc khi dùng các node cơ bản.mp4` (14:03). Transcript: `transcripts/bai-25.md`. Ảnh màn hình: `frames/bai-25/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của công cụ (n8n, Zalo OA/ZNS, Meta), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.

## 1. Tóm tắt

- Bài mở nhánh **"Nguyên tắc khi dùng"** của mind map "Khóa học n8n cơ bản" (bài 23). Nhánh chia 2 phần: **cơ bản** (cách workflow vận hành) và **mindset** (tối ưu workflow — để bài sau) [00:02–00:38].
- Phần **cơ bản** theo mind map gồm 6 ý: **node (test / production / active)**, **input, output**, **trên, dưới**, **trái, phải**, **lỗi**, **lấy dữ liệu** [mind map, frame 003].
- **Test / Production / Active** (theo giảng viên): workflow làm xong, test xong mới bật **Active**; từ đó chạy thật. Mỗi node có chế độ **test** (xem dữ liệu ngay) khác với chạy **production** (chạy thực tế) [00:57–01:41, 03:19–05:43].
- **Thứ tự chạy**: từ **trái sang phải** (Input → Output) và từ **trên xuống dưới** (hàng trên chạy xong rồi mới tới hàng dưới) [01:41–02:57].
- **Lỗi**: node lỗi thì **dừng tại node đó**, các node phía sau **không chạy** (giảng viên: "pending") [03:00–03:16].
- **Output của node trước = Input của node sau**; mỗi lần chạy node trả ra **item** (1 cụm dữ liệu gồm nhiều tham số, ví dụ name + phone) [06:17–08:24].
- **Lấy dữ liệu từ node trước** có 2 cách: **kéo thả** (nhanh nhưng hỏng khi đổi/chèn node) và **chọn node + Output** (giảng viên ưu tiên, không mất dữ liệu khi thay đổi) [08:37–11:55].
- Dữ liệu còn thao tác bằng **biểu thức** (`{{ … }}`, JavaScript), ví dụ `.split(" ")[0]` để tách họ; cách làm nhanh hơn không cần biết code sẽ ở bài sau [12:03–13:51].
- **Đối chiếu n8n**: hầu hết ý **khớp** tài liệu. **Cần chỉnh/bổ sung**: (1) nút "Active" nay là **Publish** ở bản docs hiện hành; (2) thứ tự "từ trên xuống dưới" khớp execution order **v1** nhưng workflow cũ (trước n8n 1.0) chạy khác và có thể đổi trong Settings; (3) kéo thả tạo `{{ $json.field }}` — luôn trỏ **input của node hiện tại**, nên đổi node liền trước sẽ đổi dữ liệu (khớp lời giảng viên); (4) "pending" không có trong docs: lỗi chỉ **dừng workflow** (mặc định chưa đối chiếu được) và node có tuỳ chọn **On Error** (mục 9).

## 2. Mind map "Nguyên tắc khi dùng" (frame 001–003, 007, chép nguyên văn)

Nhánh "Nguyên tắc khi dùng" bài 23 có chú thích **(12)** nay được mở ra (frame 001, 00:23). Chữ trên màn hình giữ nguyên.

```mermaid
flowchart LR
  R["Khóa học n8n cơ bản"] --> N["Nguyên tắc khi dùng"]
  N --> CB["cơ bản"]
  N --> MS["mindset"]
  MS --> MS1["tối ưu workflow"]
  CB --> A["node"]
  A --> A1["test"]
  A --> A2["production"]
  A --> A3["active"]
  CB --> B["input, output"]
  CB --> C["trên, dưới"]
  CB --> D["trái, phải"]
  CB --> E["lỗi"]
  CB --> F["lấy dữ liệu"]
```

- Frame 002–003 (00:33–00:47): "input, output" nằm cùng cấp với "trên, dưới", "trái, phải". Từ frame 007 (03:27) mind map hiện **"trái, phải → input, outpu…"** (chữ bị cắt): giảng viên đã **sửa mind map khi quay** để "input, output" là nhánh con của "trái, phải" [theo ngữ cảnh 01:55–02:18]. Sơ đồ trên giữ cấu trúc ban đầu; ⚠ vị trí cuối cùng của "input, output" xem lại frame 007+ (ảnh bị cắt bên phải).
- Nhánh "mindset → tối ưu workflow" là nội dung bài sau [00:21–00:30].
- Các nhánh khác của mind map (frame 001): "Giới thiệu (39)", "Mẹo khi dùng n8n (8)", "Một số workflow hay dùng (3)".

### Bảng tóm tắt mind map

| Ý trên mind map | Nội dung giảng | Giờ giảng |
|---|---|---|
| node → test, production, active | Test = chạy thử xem dữ liệu; production = chạy thực; Active = bật cho chạy thật | [00:57–01:41, 03:19–05:43] |
| input, output | Input bên trái, Output bên phải; output node trước = input node sau | [01:41–02:24, 04:13–04:29, 08:09–08:24] |
| trên, dưới | Hàng trên chạy xong mới đến hàng dưới | [02:24–02:57] |
| trái, phải | Chạy từ trái sang phải | [01:41–02:24] |
| lỗi | Dừng tại node lỗi, các node sau không chạy | [03:00–03:16] |
| lấy dữ liệu | Kéo thả vs chọn node; biểu thức | [08:37–13:51] |

## 3. Node và Test / Production / Active [00:38–01:41, 03:19–05:43]

- **Node là gì** (theo giảng viên): các thành phần/khối trên canvas, trỏ vào 1 khối và gọi là "một node" [00:38–00:57]. Xem bài 24 mục "node là gì".
- **Active** (theo giảng viên): ở thanh trên cùng; khi workflow **đã hoàn thành và test xong** thì bấm Active để chạy; bật xong là workflow **đã chạy** [01:12–01:41] (frame 005, 01:47: công tắc "Active" màu xanh, chữ trắng nền xanh dương bên cạnh; frame 004, 00:57: "Inactive").
- **Test vs production** (theo giảng viên): mọi node có cơ chế như nhau [03:19–03:27].
  - Nút **"Listen for test event"** (ASR: "License for test event") dùng để **test dữ liệu**; khi chạy xong thì dùng link **production** để chạy thực tế [03:27–03:44]. Frame 008–009 (03:49–04:05): Webhook có 2 tab **Test URL** / **Production URL**, nút cam "Listen for test event", Authentication = None, HTTP Method = GET, Respond = "Immediately", Response Code = 200, panel OUTPUT trống "Test this node to output data or insert test data". (URL webhook trong ảnh **không chép**.)
  - Ở trình test giảng viên nói "luôn thấy chữ **test**" (béo béo); trình chạy thực tế thì không có chữ đó [03:44–04:04] ⚠ — chưa thấy rõ chữ "test" nào trong frame 008–009 ngoài tab **Test URL** và nút "Listen for test event"; có thể là nhãn tab.
- **Node khác** (HTTP Request): cũng có **Test step** (bước test dữ liệu) và phân biệt Input (trái) / Output (phải) [04:08–04:37]. Frame 012 (04:55): HTTP Request, Method = GET, ô URL (đang trống/cảnh báo đỏ), Authentication = None, 3 công tắc **Send Query Parameters / Send Headers / Send Body** tắt; cột trái ghi **"Wire me up — This node can only receive input data if you connect it to another node."**; nút cam **Test step**; thanh vàng "You can view the raw requests this node makes in your browser's developer console".

### 3.1 Demo bắn dữ liệu sang workflow khác [04:39–05:43] (frame 013–016)

- Giảng viên mở **workflow thứ hai** (frame 013, 05:01: workflow mới trống, "Add first step…"), lấy **link production thực tế** của webhook, dán vào ô URL của HTTP Request ở workflow thứ nhất và **bắn bằng POST** [04:39–05:07]. (URL không chép.)
- Lần chạy đầu: node lỗi **"The resource you are requesting could not be found"** / "Problem in node 'HTTP Request'" (frame 014, 05:17) — theo ngữ cảnh do workflow nhận **chưa được bật**; giảng viên nói "… chưa bật nên mình bật nó lên" [05:12–05:20] ⚠ (ASR "Cloud" = workflow; nguyên nhân 404 là suy luận).
- Sau khi bật: output `message: "Workflow was started"` (frame 015, 05:27), báo thành công [05:20–05:41].
- Tab **Executions** (ASR "Qtip") của workflow nhận ghi lại lịch sử chạy, node Webhook có dấu tích xanh, trạng thái "Succeeded" (frame 016, 05:33) [05:28–05:37].

## 4. Thứ tự chạy: trái → phải, trên → dưới [01:41–02:57]

- **Trái → phải** (theo giảng viên): Input ở bên tay trái, Output bên tay phải; workflow chạy từ Input sang Output [01:41–02:24; 04:13–04:29, frame 011 có mũi tên đỏ chỉ cổng vào/ra].
- **Trên → dưới**: khi có nhiều hàng node (giảng viên thêm node Set thứ hai và nối thêm Webhook), n8n chạy **hết các node ở hàng trên trước, rồi mới xuống hàng dưới** [02:24–02:57]. Phần demo này chỉ nói miệng; không có frame minh hoạ rõ ⚠ (frame 007, 03:27 chỉ có 1 node Webhook).
- **Lỗi** (theo giảng viên): node lỗi thì **dừng ngay tại node đó**; tất cả luồng phía sau **"pending"** (không chạy) [03:00–03:16].

## 5. Input / Output và item [05:43–08:24]

- **Node Set / Edit Fields** (theo giảng viên): "đặt giá trị cho tham số", ví dụ `name` = tên của mình [05:52–06:13]. Frame 017–018 (06:03–06:23): node **Edit Fields** (nhãn "manual") tạo field `name` kiểu **String**; panel gồm Mode = **Manual Mapping**, mục "Fields to Set", "Drag input fields here / Add Field", công tắc **Include Other Input Fields** (tắt), Options. OUTPUT dạng Table/JSON/Schema hiển thị 1 item.
- **Item** (theo giảng viên): output ra là **1 item = 1 cụm dữ liệu** đẩy sang node kế; thêm tham số `phone` thì cả 2 nằm **chung 1 cụm** [06:17–06:50]. Frame 020 (06:55): JSON output `[ { "name": …, "phone": … } ]` ("1 item"). (Giá trị name/phone là dữ liệu cá nhân thật trên màn hình — **không chép**.)
- **Nối 2 node và chạy test** (frame 021–024, 07:21–08:11): Edit Fields → HTTP Request, mũi tên nối ghi **"1 item"**; ở HTTP Request giảng viên bật **Send Body**, Body Content Type = **JSON**, Specify Body = **Using Fields Below**, 2 Body Parameters:
  - Name `name` ← Value `{{ $json.name }}`
  - Name `phone` ← Value `{{ $json.phone }}`
  - Giảng viên kéo thả field từ INPUT (cột trái, có tab Schema/Table/JSON) vào ô Value [07:19–07:40]; đổi tên node qua "Rename node" (frame 022).
- Chạy test lần 2 tạo thêm **1 lần chạy mới** ở workflow nhận (frame 023, 08:03: 2 execution trong danh sách); mở lên thấy trong **body** có Name và Phone [07:51–08:09]. Output HTTP Request: `{ "message": "Workflow was started" }` (frame 024, 08:11).
- **Kết luận** (theo giảng viên): output của node trước là input của node sau; luật này áp dụng cho **mọi node** nên chỉ cần biết dùng 1 node cơ bản là dùng được các node sau [08:09–08:48].

```mermaid
flowchart LR
  W["Webhook"] -->|"Output 1 item"| S["Edit Fields: name, phone, money"]
  S -->|"Output = Input node sau"| H["HTTP Request POST: Body name, phone"]
  H -->|"Output: message"| R["Workflow was started"]
```

## 6. Kiểu dữ liệu trong Set [08:48–09:25] (frame 025–026)

- Giảng viên thêm field `money` (số tiền) và đặt kiểu **Number**; `phone` để **String** [08:52–09:11]. Frame 026 (09:13): Edit Fields có 3 field: `name` (String), `phone` (String), `money` (**Number**, giá trị `500000`); OUTPUT JSON hiển thị `"money": 500000` (số, không có dấu nháy) cạnh `name`, `phone` (chuỗi).
- Giảng viên chạy test và đổi `name` thành họ tên dài hơn để làm ví dụ tách chuỗi sau [09:11–09:21].

## 7. Lấy dữ liệu từ node trước: kéo thả vs chọn node [09:25–11:55]

### 7.1 Cách 1 — kéo thả [09:49–10:02, 10:48–10:59]

- Kéo field từ INPUT thả vào ô Value tạo expression dạng `{{ $json.name }}` (frame 022, 031, 033).
- **Theo giảng viên**: nhanh nhưng **rất hạn chế**; khi đổi/chèn node thì **thứ tự node đổi nên không chạy nữa** (dữ liệu mất) [09:57–10:02, 10:53–11:07].

### 7.2 Cách 2 — chọn node trước + Output (cách giảng viên hay dùng) [10:02–10:48]

- Chuyển ô Value sang **Expression**, mở **Edit Expression** (cửa sổ lớn, chú thích "Anything inside {{ }} is JavaScript. Learn more"; bên trái **Variable Selector**: Current Node, Nodes → Edit Fields → Output Data → JSON → `money`, `name`, `phone`; Parameters; Webhook) [10:02–10:36; frame 028–029, 10:19–10:27].
- Chọn node phía trước (ở đây là Edit Fields) → **Output** → chọn field; n8n sinh expression, ví dụ (frame 030, 10:47, chép nguyên văn):

```
{{ $('Edit Fields').item.json["name"] }}
```

  Kết quả "Result of item 1" hiện đúng giá trị `name` [10:36–10:48].

### 7.3 Demo so sánh [11:06–11:55] (frame 032–033)

- Giảng viên **chèn thêm node** (tìm "code" trong menu "What happens next?" — frame 032, 11:13; đồng thời thêm 1 node Set mới, tên **Edit Fields1**, đang để trống) rồi chạy lại [11:06–11:29].
- Frame 033 (11:49), INPUT của HTTP Request là **Edit Fields1** ("No data to show - item(s) exist, but they're empty"): 
  - Value 1 = `{{ $('Edit Fields').item.json["name"] }}` → vẫn hiện giá trị tên (preview dưới ô).
  - Value 2 = `{{ $json.name }}` → **"Result for Item 1: [empty]"** (mất dữ liệu).
- **Kết luận** (theo giảng viên): chọn thẳng dữ liệu của node trước thì vẫn nhận; kéo thả thì dữ liệu mất [11:38–11:55]; nên dùng cách chọn node để thay đổi/kéo thêm node không làm mất dữ liệu [11:50–12:12].

## 8. Biểu thức tách chuỗi [12:03–13:51] (frame 034–041)

- Thêm dấu chấm sau expression sẽ gợi ý rất nhiều hàm để lấy/biến đổi dữ liệu; giảng viên hứa sẽ hướng dẫn cách nhanh hơn ở bài sau [12:12–12:36, 13:33–13:42].
- Ví dụ **tách họ**: dùng `split` với dấu cách rồi lấy phần tử `[0]` [12:36–12:59]. Frame 035 (12:59, chép nguyên văn khi đang gõ): `{{ $('Edit Fields').item.json["name"].split(" ")[]}}` — gợi ý chỉ mục **0 / 1 / 2**, kết quả đang "[invalid syntax]". Frame 037 (13:23): `{{ $('Edit Fields').item.json["name"].split(" ")[0]. }}` — danh sách gợi ý hàm (SUGGESTED: `includes()`, `split()`, `startsWith()`, `replaceAll()`, `length`; EDIT: `concat()`, `extractDomain()`…) kèm chú thích `String.includes(searchString: string, position?: number): boolean — Checks if searchString may be found within the calling string.`; kết quả vẫn "[invalid syntax]" vì còn dấu chấm thừa.
- Theo giảng viên: dùng được ở cả node trên hoặc dưới, copy-dán đều chạy; các hàm này là **hàm có sẵn của ngôn ngữ**, xem trong **Learn More** [13:00–13:30]. Frame 038 (13:31): trang **MDN Web Docs — String.prototype.includes()** (JavaScript) — chỉ làm minh hoạ.
- Frame 039 (13:39): expression trả về `{{ $('Edit Fields').item.json["name"] }}` (đã bỏ phần split), kết quả hiện đúng tên.
- Kết bài: nguyên tắc Input/Output và chuyển dữ liệu giữa các node **giống nhau cho mọi node** [13:42–13:51]. Frame 041 (14:02): canvas Webhook, Edit Fields, HTTP Request đã nối, mỗi node có dấu tích xanh, các mũi tên ghi "1 item", công tắc **Active** đang bật.

## 9. Đối chiếu tài liệu chính thức (chuẩn)

Đã đối chiếu từng điểm bằng trang docs.n8n.io tương ứng (bản đọc trong phiên làm việc này).

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| **Active**: bấm để workflow chạy sau khi test xong | [Create and run workflows](https://docs.n8n.io/build/understand-workflows/create-and-run-workflows.md): workflow mới mặc định **unpublished**; cần **Publish** để workflow bắt đầu bằng trigger/Webhook tự chạy; nếu chưa publish phải chạy thủ công. [Save and publish](https://docs.n8n.io/build/understand-workflows/save-and-publish-workflows.md): publish làm Webhook/form dùng **production URL**, schedule chạy, sự kiện app kích hoạt workflow; production dùng **phiên bản đã publish**, không phải bản chỉnh sửa mới nhất | **Khớp ý**; thuật ngữ đổi: màn hình bài ghi **Active** (frame 005, 041), docs hiện hành ghi **Publish** (khác phiên bản giao diện) |
| Test vs production; "Listen for test event" test dữ liệu, link production chạy thực | [Webhook](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook.md): URL test có **Listen for Test Event**, hiển thị dữ liệu trong editor; URL production đăng ký khi **publish**, **không hiển thị dữ liệu** trong workflow — xem ở tab **Executions**. [Types of executions](https://docs.n8n.io/build/understand-workflows/understand-executions/types-of-executions.md): execution **manual** (nút Execute Workflow) vs **production** (tự động khi publish) | **Khớp**. Bổ sung: production xem dữ liệu ở **Executions** (đúng như demo 05:28) |
| Test step = chạy 1 node để test dữ liệu | [Types of executions](https://docs.n8n.io/build/understand-workflows/understand-executions/types-of-executions.md): **Execute step** là **partial execution** — chạy node đó và các node trước cần để lấy input; có thể dùng [data pinning](https://docs.n8n.io/build/work-with-data/pin-and-mock-data.md) khi test (production bỏ qua dữ liệu đã pin) | **Khớp**; nút trên màn hình bài ghi "Test step" |
| Chạy từ trái → phải, Input → Output | [Understand execution order](https://docs.n8n.io/build/flow-logic/understand-execution-order.md) mô tả thứ tự giữa các nhánh; luồng dữ liệu đi theo **kết nối** giữa các node: [Connect nodes](https://docs.n8n.io/build/understand-workflows/workflow-components/connect-nodes-together.md) (đã dẫn trong chỉ mục, không đọc chi tiết) | **Khớp chung** (chiều trái→phải là cách bố cục canvas; thứ tự thực sự do kết nối) |
| Chạy từ trên xuống dưới: hàng trên xong mới đến hàng dưới | [Understand execution order](https://docs.n8n.io/build/flow-logic/understand-execution-order.md): từ **n8n 1.0**, mỗi nhánh chạy trọn rồi mới sang nhánh khác; **nhánh trên cùng chạy trước**, cùng độ cao thì nhánh **trái nhất** chạy trước; workflow tạo trước 1.0 chạy "node đầu mỗi nhánh, rồi node thứ hai mỗi nhánh…". Đổi trong [Workflow settings](https://docs.n8n.io/build/manage-workflows/configure-workflow-settings.md) (v1 được khuyến nghị) | **Khớp với v1**; **bổ sung**: quy tắc chỉ áp dụng cho workflow **nhiều nhánh** và phụ thuộc phiên bản/cài đặt |
| Lỗi: dừng tại node, node sau "pending" | [Work with nodes](https://docs.n8n.io/build/understand-workflows/workflow-components/work-with-nodes.md) (Node settings → **On Error**): **Stop Workflow** (dừng toàn bộ workflow, không chạy node sau), **Continue** (chạy tiếp với dữ liệu hợp lệ gần nhất), **Continue (using error output)** (đẩy thông tin lỗi sang nhánh xử lý). [Handle errors gracefully](https://docs.n8n.io/build/flow-logic/handle-errors-gracefully.md): đặt **Error workflow** (Error Trigger) để cảnh báo khi workflow lỗi | **Khớp phần dừng**; từ "pending" **không có** trong docs. **Bổ sung**: lỗi có thể được xử lý bằng On Error hoặc Error workflow. Trang không nêu rõ giá trị **mặc định** của On Error — chưa xác minh |
| Output là 1 item = 1 cụm dữ liệu (name + phone); output node trước là input node sau | [Understand n8n's data structure](https://docs.n8n.io/build/work-with-data/understand-n8ns-data-structure.md): dữ liệu giữa các node là **mảng object** (item), mỗi item bọc trong khoá `json`; node tự xử lý **từng item** | **Khớp**; bổ sung: node nhận N item sẽ chạy cho từng item |
| Set đặt giá trị tham số; kiểu String/Number | [Edit Fields (Set)](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.set.md): Manual Mapping / JSON; có mục **Include Other Input Fields**/"Keep Only Set Fields" và "Ignore Type Conversion Errors" (nhắc tới kiểu dữ liệu) | **Khớp**; lựa chọn kiểu String/Number thấy trên màn hình (frame 026), trang docs không đọc kỹ danh sách kiểu — **chưa đối chiếu** chi tiết |
| Kéo thả tạo expression; sẽ "mất" khi đổi node | [Use the UI mapper](https://docs.n8n.io/build/work-with-data/reference-data/use-the-ui-mapper.md) và [Understand n8n's data structure](https://docs.n8n.io/build/work-with-data/understand-n8ns-data-structure.md): kéo thả từ INPUT sinh expression `{{ $json.fruit }}`. [Reference previous nodes](https://docs.n8n.io/build/work-with-data/reference-data/reference-previous-nodes.md): `$json` = `$input.item.json` = **JSON của item đầu vào node hiện tại** | **Khớp cơ chế**: `$json` luôn là input của node hiện tại nên chèn node vào giữa làm đổi nguồn dữ liệu (đúng frame 033: `[empty]`). Docs không dùng chữ "mất/hỏng" |
| Chọn node + Output: `{{ $('Edit Fields').item.json["name"] }}` ổn định hơn | [Reference previous nodes](https://docs.n8n.io/build/work-with-data/reference-data/reference-previous-nodes.md): `$('<node-name>').item.json` truy cập **item liên kết** của node trước (không nhất thiết là node ngay trước). [Item linking errors](https://docs.n8n.io/build/work-with-data/reference-data/link-data-items/item-linking-errors.md): `.item` **báo lỗi** khi chuỗi liên kết bị đứt, trỏ nhiều item, hoặc node nằm nhánh khác; thay bằng `.first()`, `.last()`, `.all()[index]` | **Khớp một phần**: cách tham chiếu theo tên node đúng, nhưng **không phải lúc nào cũng an toàn** (phụ thuộc item linking, đổi tên node làm đổi tham chiếu — xem docs). Lời "không bao giờ mất dữ liệu" của giảng viên là nhận xét từ demo |
| Biểu thức dùng hàm có sẵn: `.split(" ")[0]`, `includes`, "Learn More" | Chú thích trên màn hình: "Anything inside {{ }} is JavaScript." [String (expression reference)](https://docs.n8n.io/build/work-with-data/transform-data/expression-reference/string.md): các hàm chuỗi có nguồn "JavaScript function" (ví dụ `concat`) hoặc hàm riêng của n8n (ví dụ `extractDomain`) | **Khớp** (n8n bổ sung thêm hàm riêng ngoài JavaScript) |
| Webhook trả `Workflow was started` | [Webhook](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook.md): **Respond → Immediately** trả mã trạng thái và message **"Workflow got started"** | **Khớp ý**; màn hình bài ghi **"Workflow was started"** (frame 015, 024), docs hiện hành ghi "got started" — khác theo phiên bản |
| HTTP Request bắn POST sang workflow khác; Body = fields | [HTTP Request](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest.md) (đã đối chiếu ở bài 24): Method gồm GET/POST/PUT/PATCH/DELETE…; **Send Body** + JSON/Using Fields Below | **Khớp**; HTTP Method của Webhook nhận không thấy trên màn hình (workflow nhận) — chưa đối chiếu |

## 10. Nội dung xác nhận hoặc bổ sung từ màn hình

- Mind map Lark "Khóa học n8n cơ bản": nhánh "Nguyên tắc khi dùng" (frame 001–003, 007, 041) với các ý ở mục 2; có chú thích số "(12)" ở bài 23 nay mở ra.
- Màn hình làm việc n8n workflow tên "My workflow 54" (khoảng frame 004–041) và "My workflow 55" (workflow thứ hai nhận dữ liệu, frame 013, 016, 023).
- Danh sách tìm node trong "What happens next?" khi gõ "code" (frame 032): Code, Cohere Model, Convert to File, Extract from File, Custom Code Tool, Compare Datasets, LangChain Code…; Code ghi mô tả "Run custom JavaScript or Python code".
- Các cấu hình Webhook (Test/Production URL, Authentication None, HTTP Method GET, Respond Immediately, Response Code 200), HTTP Request (POST, Send Body JSON, 2 Body Parameter), Edit Fields (Manual Mapping, String/Number) và expression `{{ $('Edit Fields').item.json["name"] }}` chỉ có trên màn hình.
- **Bí mật/dữ liệu nhạy cảm:** trên màn hình xuất hiện **URL webhook (test/production và URL đã dán vào HTTP Request, tên miền host n8n)**, **họ tên và số điện thoại thật** làm dữ liệu mẫu, và ID/thời điểm các lần execution — **tất cả không được chép** vào note (chỉ ghi giá trị `money` ví dụ là số `500000`). Credential/API key không xuất hiện. Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 11. Điểm đã xác minh / cần xem lại

- "N88N", "nở tấm n", "tấm n", "L8N" = **n8n**; "nốt", "nút", "Note" = **node**; "Webhub", "web hút", "web húc" = **Webhook**; "Ip" = **If**; "Wild", "Y" = **Wait** (các mã ASR của bài 24; ở bài 25 ít xuất hiện).
- "Follow", "bộ follow", "cuộc follow", "Google Follow" = **workflow** / **Google Sheet** theo ngữ cảnh; "Google Follow khác" [04:47] ⚠ — trên màn hình giảng viên thực ra bắn sang **một workflow n8n khác** (frame 013–016), không phải Google Sheet.
- "License for test event" [03:27] = **Listen for test event** (khớp nút trên frame 008–009); "Test step" = nút **Test step** của HTTP Request (frame 012).
- "Qtip" [05:28] = **Executions** (tab lịch sử chạy; ngữ cảnh "báo lịch sử chạy").
- "Cloud chưa bật nên mình bật nó lên" [05:12] ⚠ — "Cloud" nhiều khả năng là **workflow**; nguyên nhân lỗi 404 ở frame 014 là suy luận từ ngữ cảnh, không xác nhận bằng lời.
- "Mỗi họ của mình" [12:47] ⚠ — hiểu là lấy **họ** (phần tử đầu sau `split`); ASR rất kém ở đoạn 12:12–13:00.
- "Chữ test béo béo" [03:52] ⚠ — chưa xác định chữ "test" nào trên màn hình (có thể tab **Test URL**).
- "Phương pháp ... Fix" [10:04] ⚠ — có thể là **Expression** (chuyển ô Value từ Fixed sang Expression, frame 033 có nút Fixed/Expression).
- Demo thứ tự chạy "trên → dưới" [02:24–02:57] ⚠ chỉ có lời nói, không có frame minh hoạ rõ.
- Preview `[empty]` ở frame 034 (12:13) trong Value có `$('Edit Fields')…` ⚠ — trong lúc đang chỉnh biểu thức, INPUT đã chuyển lại **Edit Fields**; chưa rõ nguyên nhân, không dùng làm kết luận.
- Trạng thái cuối của "input, output" trên mind map (nhánh con của "trái, phải") ⚠ — ảnh bị cắt bên phải.
- **Điểm lưu ý nhất so với tài liệu chính thức:** (1) **Active → Publish** trong docs hiện hành; (2) thứ tự "trên → dưới" đúng cho execution order **v1**, workflow tạo trước n8n 1.0 hoặc cài đặt khác sẽ khác; (3) "lỗi → pending" không phải thuật ngữ n8n — node có **On Error** (Stop Workflow / Continue / Continue using error output) và workflow có **Error workflow**; (4) tham chiếu `$('Node').item` **không phải lúc nào cũng an toàn** (item linking errors).
