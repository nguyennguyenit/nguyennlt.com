# Bài 14 — DMT: Workflow là gì

> Nguồn: `videos/Bài 14 DMT – Workflow là gì.mp4` (19:42). Transcript: `transcripts/bai-14.md`. Ảnh màn hình: `frames/bai-14/` (64 khung hình: mindmap, canvas n8n self-host/cloud, Webhook, Gmail, If, Edit Fields, Executions, trang mail tạm thời, công cụ API Tester).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **n8n**, **lấy tài liệu n8n làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 12](bai-12-cac-node-co-ban-hay-dung-voi-n8n-utility-nodes.md), [Bài 11](bai-11-cac-node-co-ban-hay-dung-voi-n8n-logic-nodes.md). (Không có note Bài 13 — video bị lược bỏ.)

## 1. Tóm tắt

- Chuyển sang nhánh **Workflow** của mindmap sau khi xong phần node; nhánh này có 3 mục: "Workflow là gì - ví dụ workflow", "Quản trị workflow bị lỗi", "Mindset tối ưu workflow" [00:02–00:24]. Bài này chỉ làm mục đầu.
- Theo giảng viên: workflow là **một quy trình gồm nhiều node kết nối với nhau để chạy** [00:36–00:48, 19:23–19:29].
- Ví dụ xuyên suốt: nhận dữ liệu đăng ký qua **Webhook** → kiểm tra bằng node **If** → gửi email bằng **Gmail** → trả kết quả về cho bên gọi webhook [01:10–03:34, 11:28–11:59].
- Mọi workflow đều **bắt đầu từ một trigger** (ở đây là Webhook) [01:22–01:33].
- Nâng cấp ví dụ: thêm điều kiện rẽ nhánh theo `status` và theo `money` (so sánh số, lớn hơn 150000), gửi email khác nhau ở từng nhánh [12:14–19:17].
- Cách đọc kết quả: tab **Executions** (danh sách lần chạy, lỗi/thành công) và hộp thư mail tạm thời [08:46, 10:26–10:56].

```mermaid
flowchart LR
  W["Webhook (trigger)"] -->|"POST: email, name, phone, status, money"| I["If: status is equal to 0"]
  I -->|"true"| I1["If1: money is greater than 150000"]
  I -->|"false"| X["(không có node nào, workflow dừng)"]
  I1 -->|"true"| G["Gmail: đủ tiêu chuẩn"]
  I1 -->|"false"| G1["Gmail1: không đủ tiêu chuẩn"]
  G -.->|"When Last Node Finishes"| R["Phản hồi về bên gọi webhook"]
```

> Sơ đồ là dạng cuối cùng [13:08–19:40, frame 049, 053, 055, 062, 064]. Các bước đầu (Webhook → Gmail; rồi If email "exists"; rồi Edit Fields) xem mục 3.

## 2. Mindmap (frame 001–003, nguyên văn)

- Nhánh **Workflow** có 3 con: "Workflow là gì - ví dụ workflow", "Quản trị workflow bị lỗi", "Mindset tối ưu workflow" [00:24, frame 001].
- Các nhánh còn lại cùng cấp (frame 001, 003): **Datatable**, **Sử dụng AI để làm n8n**, **Các node về AI trong n8n**, **Ví dụ workflow**.
- Nhánh **Node** (đã học, frame 002): Node là gì · Liên kết ứng dụng với n8n (trang chủ (cloud) / selfhost) · Cơ chế lấy dữ liệu của các node trong n8n · Trigger Nodes (App trigger / đặt lịch/thời gian / Webhook) · Data Processing Nodes (Node Set, Node Code (JavaScript, python)) · Logic Nodes (IF "rẽ nhánh (nếu thì", Switch "phân nhiều luồng", Merge "gộp", Wait "chờ", stop) · Integration Nodes (http request, SQL, kết nối ứng dụng) · Utility Nodes (HTML) [00:26–00:38].
- Giảng viên đọc nhanh: "Workflow là gì, ví dụ", "quản trị workflow bị lỗi", "mindset để tối ưu workflow" [00:12–00:21].

## 3. Dựng workflow ví dụ [01:10–19:17]

### 3.1 Chuẩn bị và trigger Webhook [00:48–02:15]

- Mục tiêu: làm workflow **gửi email**; dùng **email ảo** (trang mail tạm thời) làm địa chỉ nhận [00:48–01:06; frame 013, 016].
- Màn hình canvas mới: tên workflow mặc định "My workflow 159", công tắc **Inactive**, nút **Share**, nút **Saved**, tab **Editor / Executions**, "Add first step…" [frame 004–005].
- Panel **What triggers this workflow?** — "A trigger is a step that starts your workflow"; tìm "webhook" ra hai node: **Webhook** ("Starts the workflow when a webhook is called") và **Respond to Webhook** ("Returns data for Webhook") [01:10–01:34, frame 004].
- Theo giảng viên: workflow ban đầu đều bắt đầu từ một trigger; ví dụ chọn trigger là **POST** [01:22–01:36].
- Node Webhook (frame 006): tab **Parameters / Settings**, **Webhook URLs** (**Test URL** / **Production URL**), **HTTP Method** = POST, **Path** (chuỗi ngẫu nhiên, không chép), **Authentication** = None, **Respond** = Immediately, **Options** "No properties" / **Add option**, nút **Listen for test event**; có thông báo "URL copied" khi bấm sao chép URL [01:36–01:42].
- Gửi dữ liệu thử từ một công cụ **API Tester** (web ngoài): chọn POST, dán URL, tab **Body**, **Form-Data** với 3 field `email`, `name`, `phone` (giá trị thật không chép) [01:42–02:07, frame 007]. Phản hồi trên công cụ: `Status: 200 OK` / `"message": "Workflow was started"` [02:07, frame 007].
- Node Webhook nhận dữ liệu; **Output** có các cột `headers`, `params`, `query`, `body`, `webhookUrl`; trong `body` có `email`, `name`, `phone` [02:09–02:13, frame 008].
- Giảng viên bảo **ấn pin** dữ liệu để giữ lại (hiện thông báo "This data is pinned. Unpin") [02:13, frame 008, 020].

### 3.2 Thêm node Gmail — Send message [02:15–04:56]

- Nhấn dấu + sau Webhook, tìm "gửi mail" → node **Gmail**; danh sách hành động (**Actions (26)**) gồm nhóm **MESSAGE ACTIONS** (Add label to message, Delete a message, Get a message, Get many messages, Mark a message as read / unread, Remove label from message, Reply to a message, **Send a message**, Send a message and wait for approval), LABEL ACTIONS, DRAFT ACTIONS…; chọn **Send a message** [02:16–02:30, frame 009].
- Cấu hình node Gmail (frame 010, 011, 015):
  - **Credential to connect with**: tài khoản Gmail đã nối (không chép).
  - **Resource** = Message; **Operation** = Send.
  - **To**: expression `{{ $json.body.email }}` (kéo từ dữ liệu Webhook ở panel INPUT) [02:45–02:58].
  - **Subject**: `Kích hoạt thành công` [03:02–03:05].
  - **Email Type**: Text.
  - **Message** (expression, mở rộng ở frame 012): `Xin chào: {{ $json.body.name }}` / `Dưới đây là thông tin đăng ký của bạn:` / `- Phone: {{ $json.body.phone }}` [03:09–03:33].
  - **Options → Append n8n Attribution** (công tắc) [04:08–04:20].
- Nhấn **Test step** → thông báo "Node executed successfully"; Output có `id`, `threadId`, `labelIds` (`0 : SENT`) [03:34, 04:44, frame 015, 017].
- Kiểm tra bên hộp thư mail tạm thời: có mail tiêu đề "Kích hoạt thành công", nội dung có dòng chân trang "This email was sent automatically with n8n" [03:46–04:10, frame 013–014].
- Theo giảng viên: node có sẵn tự thêm chân trang "mail này được gửi tự động bằng n8n"; muốn bỏ thì vào **Add option** và **tắt** tùy chọn; gửi lại thì mail không còn chân trang [04:01–04:56].
- Hộp thư tạm báo mail tới sau khoảng 3 giây [10:57–11:04].
- Giảng viên nói đây là "một cái workflow" đơn giản (2 node: Webhook → Gmail, hiển thị "1 item" trên đường nối) [04:56, frame 019].

### 3.3 Thêm node If kiểm tra email [05:00–06:31]

- Yêu cầu: kiểm tra dữ liệu đầu vào — nếu **email tồn tại** thì gửi, không tồn tại thì **không gửi** [05:00–05:14].
- Cách làm (theo giảng viên): chèn node **If** ("Route items to different branches (true/false)" — tìm "if" ra **If** và **Switch**) [05:16–05:22, frame 021].
- Cấu hình If (frame 022): **Conditions**: giá trị `{{ $json.body.email }}`, kiểu **String** → **exists**; công tắc **Convert types where required** (tắt); **Options** "No properties" [05:22–05:32]. Menu so sánh kiểu String liệt kê: exists · does not exist · is empty · is not empty · is equal to · is not equal to · contains · does not contain · starts with · does not start with · ends with · does not end with · matches regex · does not match regex; các kiểu khác: Number, Date & Time, Boolean, Array, Object [09:04, frame 037].
- Nối: If có hai cổng ra **true** và **false**; true nối sang Gmail [05:34–05:40, frame 023].
- Theo giảng viên: node so sánh (If) chèn vào giữa thì dữ liệu ở node sau **không bị đỏ**; nếu chèn node **Set** vào giữa thì dữ liệu tham chiếu ở node sau "đỏ chót" → phải **chỉnh lại** tham chiếu cho đúng node [05:40–06:02]. (Trong frame 024 Gmail đang nhận dữ liệu từ If với INPUT có `headers`, `body`…)
- Khi chỉnh tham chiếu trong expression Message: giảng viên chọn lại nguồn dữ liệu từ node đúng, ví dụ `{{ $('Webhook').item.json.body.name }}` [06:04–06:20, frame 025].

### 3.4 Nhánh false: Edit Fields + Respond của Webhook [06:22–07:56]

- Thêm hai node **Edit Fields** (nhãn dưới node: "manual"): **Edit Fields** sau Gmail (nhánh true) và **Edit Fields1** sau nhánh false của If; có thông báo "Copied to clipboard" khi kéo/chép node [06:24–06:32, frame 026].
- **Edit Fields1** (nhánh false): **Mode** = Manual Mapping; **Fields to Set**: tên `Message`, kiểu **String**, giá trị `Email không tồn tại`; công tắc **Include Other Input Fields** tắt; **Output** hiển thị "This is an item, but it's empty" trước khi chạy [06:31–06:44, frame 027].
- **Edit Fields** (nhánh true): `Message` = `Email tồn tại` [06:45–06:57, frame 028, 042].
- Mục đích (theo giảng viên): để Webhook trả về thông báo cho người gọi — "email không tồn tại" / "email tồn tại" [06:22–06:57].
- Cấu hình lại Webhook (frame 030): **Respond** chuyển sang **When Last Node Finishes**; xuất hiện **Response Data** với các lựa chọn:
  - **All Entries** — "Returns all the entries of the last node. Always returns an array."
  - **First Entry JSON** — "Returns the JSON data of the first entry of the last node. Always returns a JSON object." (đang chọn)
  - **First Entry Binary** — "Returns the binary data of the first entry of the last node. Always returns a binary file."
  - **No Response Body** — "Returns without a body."
  Giảng viên: ở phần Webhook có cơ chế **respond**; chọn là "node cuối cùng" và hiển thị thông tin ở node cuối ra [07:06–07:24].
- Nhấn công tắc **Active** để kích hoạt rồi dùng **Production URL** (theo giảng viên: tắt chế độ test, bật Active, chạy Production URL, copy dán vào công cụ gửi) [07:24, 08:09–08:25, frame 035 hiện công tắc Active bật].

### 3.5 Chạy thực tế, lỗi 500 và tab Executions [07:30–11:20]

- Thử gửi với email mới/cũ trên trang mail tạm thời [07:30–08:09, frame 031–033].
- Giảng viên **xóa trường email** rồi gửi → công cụ nhận phản hồi `Status: 500 Internal Server Error` / `"message": "Error in workflow"` ("nó phản hồi lại là lỗi") [08:27–08:45, frame 034].
- Tab **Executions**: có **Auto refresh**, nút **Filters**, danh sách các lần chạy theo thời gian ("16 Feb at 03:50:18" **Error in 0.034s**, các dòng "Succeeded in …s"); nút **Debug in editor**, hộp **Rating**, **Add tag**, **Highlighted data**; node Gmail có biểu tượng cảnh báo đỏ [08:46–08:52, frame 035].
- Lỗi nằm ở node **Gmail** ("lỗi ở đây là gửi mail") vì email rỗng nhưng If vẫn cho qua nhánh true [08:44–08:58, frame 035–036]. `[INFERENCE]`: điều kiện **exists** trên chuỗi rỗng vẫn đúng (frame 036 hiện true branch với `email : [empty]`).
- Sửa: giảng viên nói điều kiện "không hợp lý", đổi sang so sánh **số** — thêm field `status` rồi so sánh `status` **is equal to** `0` [09:00–09:30]. Frame 038–039: API Tester có thêm field `status = 0`; If: `{{ $json.body.status }}` **is equal to** `0` [09:12–09:44].
- Giảng viên: bản chất **Test URL** và **Production URL** là như nhau, chỉ khác Test URL có thêm đoạn `-test` — nên có thể sửa nhanh bằng cách xóa phần đó [10:00–10:13, frame 040].
- Chạy lại: `status = 0` → gửi mail thành công; trang mail tạm thời nhận mail sau ~3 giây [10:15–11:04, frame 041–044]. Executions hiện "Succeeded in 1.552s" (frame 044).
- Đổi `status` thành `1` → webhook báo "email không tồn tại" (nhánh false chạy Edit Fields1) [11:09–11:22, frame 044]. Giảng viên: đây là **áp dụng điều kiện rẽ nhánh** [11:22–11:26].

### 3.6 Tổng kết thành phần workflow [11:26–12:07]

Theo giảng viên, workflow ví dụ gồm [11:28–12:02]:

1. **Node trigger** — Webhook.
2. **Node Data Processing** — để check dữ liệu (If).
3. **Node Email để gửi** — thuộc nhóm **Integration** (Gmail).
4. **Node Set** để nhận/đặt dữ liệu (Edit Fields).
5. **Webhook trả về dữ liệu ở node cuối cùng** khi workflow kết thúc.

⚠ Giảng viên xếp If vào "Data Processing" trong bài này, trong khi mindmap nhánh Node xếp IF vào **Logic Nodes** (frame 002) — xem mục 5.

### 3.7 Biến thể: thêm `money` và điều kiện số [12:05–19:17]

- Giảng viên **sửa trực tiếp dữ liệu pin** của Webhook (biểu tượng bút chì → hộp **EDIT OUTPUT** dạng JSON): thêm `"money": 100000`/số tương tự và đặt `"status": 0` [12:14–12:48, frame 046]. Hộp có nút **Cancel** / **Save**.
- Dựng lại canvas: **Webhook → If → (true) If1 → Gmail**; nhánh true của If nối sang **If1** (node If thứ hai); các node Edit Fields cũ được bỏ/đổi (frame 048–049) [13:08–13:44].
- **If** (lần này): `{{ $json.body.status }}` **is equal to** `0` [13:00–13:08, frame 047].
- **If1** — điều kiện thứ hai: theo giảng viên `money` phải là **số** [13:31–13:38]. Biểu thức bị đỏ/`[invalid syntax]` khi chọn field từ node không đúng; cách sửa (theo giảng viên nhắc lại cách ở các video đầu) là dùng `$('Webhook').first().json.body.money` ("Chấm first → chấm JSON → chấm body → money") [13:42–14:42, frame 050–052].
- Cấu hình cuối của If1: `{{ $('Webhook').first().json.body.money }}` — kiểu số — **is greater than** — `150000`; **Convert types where required** tắt [15:56, frame 054]. Output hiển thị **True Branch (1 item)** / **False Branch**. Giảng viên ban đầu nói "100.000 / 150.000 / lớn hơn một triệu" khi thử, sau chốt giá trị 150000 [15:25–15:56].
- Hai node Gmail:
  - **Gmail1** (nhánh **false**): thư nói đơn hàng không đủ tiêu chuẩn. Nội dung Message (frame 056): `Xin chào: {{ $('Webhook').item.json.body.name }}` / `Đơn hàng của bạn không đủ tiêu chuẩn để nhận mã ưu đãi. Mã chỉ áp dụng với đơn hàng trên 150000đ mà đơn hàng của bạn hiện tại là: {{ $json.body.money }}đ` [16:00–16:56].
  - **Gmail** (nhánh **true**): "Bạn đã đủ tiêu chuẩn để nhận…" (giảng viên copy đoạn trên và đổi nội dung) [16:58–17:13, frame 057].
- Thử `money = 100000` (nhỏ hơn 150000): chạy test → gửi một mail "không đủ tiêu chuẩn" [17:36–18:27, frame 059–061]. Thử `money = 200000`: workflow chạy nhánh true, gửi thêm một mail "đã đủ" [18:31–19:02, frame 061–063]. Canvas hiện "Workflow executed successfully" [18:44, frame 062].
- Cuối cùng: đổi điều kiện `status` từ `0` thành `2` rồi test → "cục workflow này nó dừng luôn" (không đi tiếp vì không khớp, nhánh false của If không nối node nào) [19:04–19:19, frame 064].
- Kết luận của giảng viên: workflow gồm nhiều node ghép lại để chạy [19:21–19:29].

## 4. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức n8n | Kết luận |
|---|---|---|
| Workflow là quy trình gồm nhiều node nối với nhau [00:36–00:48] | "A workflow is a collection of nodes connected together to automate a process"; connection truyền dữ liệu từ output node này sang input node khác | **Khớp** |
| Workflow luôn bắt đầu từ một trigger [01:22–01:33] | Trigger node là node chạy workflow khi có điều kiện; "All production workflows need at least one trigger"; Webhook node là trigger | **Khớp** (docs nói với workflow production; chạy thủ công có thể không cần trigger) |
| Webhook nhận dữ liệu từ bên ngoài, có Test URL và Production URL [01:36, 08:09–10:13] | Webhook node có hai **Webhook URLs**: Test (đăng ký khi **Listen for test event**, hiển thị dữ liệu trong workflow) và Production (đăng ký khi workflow được publish; xem dữ liệu ở tab Executions) | **Khớp**; bổ sung: Test URL chỉ hoạt động khi đang lắng nghe; bản docs mới dùng từ **publish**, màn hình video dùng công tắc **Active** |
| "Test URL và Production URL giống nhau, chỉ khác `-test`" [10:00–10:13] | Docs chỉ nói hai URL khác nhau và cách dùng; không mô tả định dạng chuỗi | **Không xác nhận bằng docs** — đúng với những gì hiện trên màn hình (frame 006, 040); dùng Production URL cần workflow đang chạy (Active/published) |
| Respond = When Last Node Finishes + Response Data (First Entry JSON) trả dữ liệu node cuối [07:08–07:24] | Respond: Immediately / When Last Node Finishes / Using 'Respond to Webhook' Node / Streaming response; Response Data: All Entries, First Entry JSON, First Entry Binary | **Khớp**; bổ sung: mặc định **Immediately** trả "Workflow got started" (đúng với phản hồi 200 ở [02:07]) và còn tùy chọn Respond to Webhook node |
| Gmail tự thêm chân trang "gửi tự động bằng n8n", tắt trong Add option [04:01–04:56] | Option **Append n8n attribution**: mặc định thêm câu "This email was sent automatically with n8n"; tắt để bỏ | **Khớp** |
| Node If rẽ nhánh true/false theo điều kiện, so sánh chuỗi/số [05:22–19:17] | If node: "split a workflow conditionally based on comparison operations"; chọn kiểu dữ liệu và phép so sánh (exists, is equal to, …); nhiều điều kiện nối bằng AND/OR | **Khớp**; bổ sung: có thể gộp nhiều điều kiện trong một If bằng AND/OR thay vì dùng hai node If liên tiếp (If → If1) |
| Xếp If vào nhóm "Data Processing" [11:38–11:47] | If thuộc nhóm flow logic/core nodes ("Flow" trong panel node); trong mindmap của chính giảng viên IF nằm ở Logic Nodes | **Lệch**: lấy If = **Logic/Flow node** làm chuẩn |
| Executions xem lỗi/thành công từng lần chạy [08:46, 10:26] | An **execution** là một lần chạy workflow; tab Executions trong workflow xem các lần chạy; chế độ Manual và Production | **Khớp**; bổ sung: chỉ execution production tính vào quota gói trả phí, chạy thủ công thì không |

Nguồn: [Workflows](https://docs.n8n.io/workflows/); [Executions](https://docs.n8n.io/workflows/executions/); [Webhook node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/); [If node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.if/); [Gmail node](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.gmail/); [Nodes](https://docs.n8n.io/workflows/components/nodes/); [Connections](https://docs.n8n.io/workflows/components/connections/).

## 5. Nội dung xác nhận hoặc bổ sung từ màn hình

- Mindmap nguyên văn (nhánh Workflow 3 con; Datatable; Sử dụng AI để làm n8n; Các node về AI trong n8n; Ví dụ workflow) — mục 2.
- Giao diện n8n: tên workflow "My workflow 159", **Inactive/Active**, **Share**, **Saved**, tab **Editor / Executions**, menu trái **Home, Templates, Variables, All executions, Help, 12 updates**, nút **Test workflow**, nút xóa (thùng rác), biểu tượng lịch sử phiên bản và menu "…" [frame 004–005, 035, 044]. Video chỉ hiện các nút này, **không** giảng cài đặt workflow (Workflow Settings, Error workflow, timezone, tùy chọn lưu execution, timeout), import/export JSON, template, share, version history, sub-workflow (Execute Workflow) hay tags.
- Luồng dữ liệu trên đường nối hiển thị "1 item" giữa các node [frame 019, 023, 026].
- **Test workflow** vs **Test step** vs **Listen for test event**: ba cách chạy thử khác nhau xuất hiện trên màn hình [frame 006, 015, 048].
- Công cụ phụ ngoài n8n: **API Tester** (gửi POST, Form-Data, hiện "Phản hồi") và trang **mail tạm thời** (nút Chép, Làm mới, Thay đổi, Xoá) — dùng để thử, không phải một phần n8n [frame 007, 013, 031].
- **Không chép (đã lược):** địa chỉ email thật/tạm, số điện thoại, tên người trong dữ liệu mẫu, tài khoản Gmail nối credential, tên/avatar workspace, URL webhook (Test/Production), chuỗi Path, tên miền instance, ID execution.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 6. Điểm đã xác minh / cần xem lại

- ASR: "gục follow / cuộc follow / cục follow" = workflow; "nốt" = node; "webhub" = webhook; "Pod" = POST; "đất ip / đất if" = node If; "Subbreak" = Subject; "Tu" = To; "starter" = status; "phô" = false; "ọp" = tắt (off); "Mail ảo" = mail tạm thời; "nốt X" = node If ⚠; "Google Follow" [04:56] ⚠ không rõ (có thể là ví dụ về workflow của Google nói về chân trang); "xếp lại" ≈ lưu/save lại [03:25 trở đi] ⚠.
- ⚠ [05:40–06:22] ASR rối: đoạn nói về việc chèn node Set làm dữ liệu "đỏ" và cách chọn lại nguồn — suy luận mục 3.3 từ frame 025.
- ⚠ [06:31–07:08] ASR rất nhiễu; nội dung Edit Fields lấy từ màn hình (frame 027–028) chứ không phải transcript.
- ⚠ [08:27–09:30] Giảng viên tự sửa giữa chừng (nói "nó báo lỗi", rồi "điều kiện không hợp lý", chuyển sang so sánh số `status`). Nguyên nhân 500 trong mục 3.5 là `[INFERENCE]` từ frame 035–036.
- ⚠ [12:14–12:48] Giá trị `money` khi sửa dữ liệu pin được đọc là "1 triệu" trong lời nói nhưng frame 047 hiện `money` = `100000`; ở [15:25–15:56] giảng viên đổi cách nói nhiều lần (1 triệu → 100.000 → 150.000). Lấy số trên màn hình: `100000` (dữ liệu) và `150000` (ngưỡng).
- ⚠ [13:20–13:31] Transcript lẫn ("lòng trong", "và đó ít thì sẽ thêm"); mô tả điều kiện lồng nhau (If → If1) lấy từ frame 049–050.
- ⚠ Giảng viên nói "Nhấn Active" [08:19] nhưng nút Test workflow vẫn thấy trên canvas; frame cho thấy công tắc Active bật ở các frame sau 08:46.
- ⚠ Video mô tả "workflow" bằng ví dụ nhưng chưa có định nghĩa cài đặt/quản lý workflow; mục "Quản trị workflow bị lỗi" và "Mindset tối ưu workflow" thuộc video sau.
- ⚠ Lời giảng "node email thuộc Integration, Set nhận dữ liệu" [11:47–11:59] chỉ là cách phân loại của giảng viên; xem bảng mục 4.
