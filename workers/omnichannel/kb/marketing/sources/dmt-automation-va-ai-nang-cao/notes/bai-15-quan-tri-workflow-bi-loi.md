# Bài 15 — DMT: Quản trị workflow bị lỗi

> Nguồn: `videos/Bài 15 DMT – Quản trị workflow bị lỗi.mp4` (13:31). Transcript: `transcripts/bai-15.md`. Ảnh màn hình: `frames/bai-15/` (40 khung hình: mindmap, canvas n8n, Workflow Settings, Error Trigger, Edit Fields, Gmail, Google Sheets, Executions, API Tester, Google Sheet "Workflow lỗi").
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **n8n**, **lấy tài liệu n8n làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 14](bai-14-workflow-la-gi.md) (workflow ví dụ Webhook → If → Gmail được dùng lại làm workflow "bị lỗi"), [Bài 03](bai-03-nguyen-tac-lam-viec-voi-n8n.md) (đã nhắc Error Workflow ghi Sheet/gửi Telegram), [Bài 11](bai-11-cac-node-co-ban-hay-dung-voi-n8n-logic-nodes.md) (node If), [Bài 12](bai-12-cac-node-co-ban-hay-dung-voi-n8n-utility-nodes.md).

## 1. Tóm tắt

- Lý do phải quản trị lỗi (theo giảng viên): workflow chạy mượt là trường hợp lý tưởng; thực tế có lỗi vì nhiều nguyên nhân, lỗi thì workflow **dừng** và ảnh hưởng việc gửi dữ liệu đi, dữ liệu lỗi có thể **bị mất** [00:03–00:30].
- Cách quản trị cơ bản nhất (theo giảng viên): **setup một workflow riêng để nhận báo lỗi**, rồi **gửi lỗi cho admin vào check/xử lý** [00:37–00:58]. Mindmap ghi đúng như vậy: "Setup workflow để nhận báo lỗi -> gửi lỗi cho admin -> vào check -> xử lý" [frame 001, 040].
- Cơ chế gắn: ở workflow cần theo dõi, mở menu 3 chấm → **Settings** → trường **Error Workflow** → chọn workflow nhận lỗi → Save [01:17–01:33, 04:37–04:51; frame 003, 014, 035].
- Workflow nhận lỗi bắt đầu bằng node **Error Trigger** → **Edit Fields** (gom link, thời gian, tên workflow) → **Gmail** (báo admin) [01:40–02:15, 03:57–05:05, frame 004–006]; mở rộng: thêm **Google Sheets** để lưu lịch sử lỗi [02:13–02:20, 08:12–10:43; frame 021–028, 039].
- Demo lỗi thật: cố tình gửi `status` = `1` (chuỗi) vào node **If** so sánh **số** → báo `Wrong type: '1' is a string but was expecting a number [condition 0, item 0]`; xử lý bằng **Debug in editor** ở tab Executions [02:34–03:55; frame 007–012].
- Giảng viên chốt: automation chạy tự động rất tốt nhưng "thể nào cũng có lúc lỗi", nên phải biết **khi nào lỗi** để vào fix [13:08–13:27].

```mermaid
flowchart LR
  W["Workflow chính: Webhook -> If -> If1 -> Gmail"] -->|"Executions lỗi"| E["Settings: Error Workflow"]
  E --> T["Error Trigger"]
  T --> F["Edit Fields: url_workflow_loi, time, name_workflow"]
  F --> G["Gmail: báo admin"]
  F --> S["Google Sheets: Append or Update Row"]
  S -.->|"xem lại sau"| A["Admin vào Executions: Debug in editor"]
  G -.->|"link lỗi"| A
```

> Sơ đồ tổng hợp [01:03–03:30, 10:36–10:43]; trong video đường dẫn thực tế là hai bản workflow lỗi khác nhau: bản `160` có Gmail (frame 004–009), bản `161` có Google Sheets (frame 021, 029, 039); giảng viên nói có thể thêm Gmail vào bản Sheets giống bản cũ [10:36–10:43].

## 2. Mindmap (frame 001, 040, nguyên văn)

- Nhánh **Workflow** có 3 con: "Workflow là gì - ví dụ workflow", "Quản trị workflow bị lỗi" (con: **Setup workflow để nhận báo lỗi -> gửi lỗi cho admin -> vào check -> xử lý**), "Mindset tối ưu workflow" [01:02, frame 001; 13:30, frame 040].
- Các nhánh cùng cấp: Datatable · Sử dụng AI để làm n8n · Các node về AI trong n8n · Ví dụ workflow [frame 001, 040].

## 3. Workflow chính và workflow nhận lỗi, bản 1 (Gmail) [01:03–03:55]

### 3.1 Workflow chính (workflow 159)

- Workflow chính dùng lại ví dụ Bài 14: **Webhook → If → If1 → Gmail / Gmail1** (công tắc **Active** bật) [01:03; frame 002, 014]. Giảng viên nói "đây là một workflow mình vừa xét" [01:03].
- Mở menu **3 chấm** (góc phải trên) có các mục: Duplicate, Download, Import from URL, Import from File, **Settings**, Switch to new canvas, Delete [01:21; frame 002, 014]. Giảng viên vào **Settings** [01:21].

### 3.2 Hộp thoại Workflow settings (frame 003, 035)

Nguyên văn trên màn hình, tiêu đề `Workflow settings for My workflow 159` (kèm mã workflow, không chép) [01:23–01:33]:

| Trường | Giá trị hiện trên màn hình |
|---|---|
| **Execution Order** | `v1 (recommended)` |
| **Error Workflow** | `My workflow 160` (frame 003, 01:32) — sau đó đổi sang `My workflow 161` (frame 035, 12:16) |
| **Timezone** | `Default - Asia/Bangkok` (frame 003) |
| **Save failed production executions** | `Default - Save` |
| **Save successful production executions** | `Default - Save` |
| **Save manual executions** | `Save` |
| **Save execution progress** | `Default - Do not save` |
| **Timeout Workflow** | công tắc bật (màu xanh) |
| **Timeout After** | `0` hours · `1` minutes · `0` seconds |

- Nút **Save** (cam) ở góc dưới hộp thoại [frame 003]. `[INFERENCE]` Hai giá trị `Timeout Workflow` bật / `Timeout After` 1 phút nhìn từ frame 003; giảng viên không giải thích các trường này.
- Theo giảng viên: ở đây có trường workflow lỗi — khi workflow bị lỗi thì chọn workflow đó, rồi **Save lại** [01:23–01:33]; từ đó "những dữ liệu nào bị lỗi thì lập tức nó bắn vào" workflow nhận lỗi [01:35–01:40].

### 3.3 Workflow nhận lỗi "My workflow 160" (frame 004, 006, 009)

- Canvas: **Error Trigger → Edit Fields → Gmail** (nhãn dưới Edit Fields: "manual"; dưới Gmail: "send: message"; đường nối hiện "1 item") [01:40–02:00; frame 004, 006].
- Theo giảng viên: dùng **một node Set** để "ghi/đè dữ liệu vào đây", rồi gửi **cảnh báo email** cho admin "có một workflow lỗi kìa, vào và check đi" [01:43–02:01].
- **Edit Fields** (cấu hình đầy đủ là bản dựng lại ở mục 4.4) tạo 3 field: `url_workflow_error`, `time`, `name_workflow` [frame 005].
- **Gmail** (frame 005, 02:02):
  - **Credential to connect with**: một tài khoản Gmail đã nối (không chép).
  - **Resource** = `Message`; **Operation** = `Send`.
  - **To**: một địa chỉ email admin (không chép).
  - **Subject**: `Có workflow chạy lỗi kìa - vào mà check đi nhé.`
  - **Email Type**: `Text`.
  - **Message** (expression):
    ```
    Link workflow chạy lỗi: {{ $json.url_workflow_error }}
    Thời gian: {{ $json.time }}
    Tên workflow: {{ $json.name_workflow }}
    ```
  - **Options**: "No properties" (nút **Add option**).
- Theo giảng viên: thông báo gồm **link của workflow lỗi, thời gian chạy lỗi, tên của workflow** [02:05–02:11]. Ngoài ra có thể **ghi dữ liệu vào Sheet để lưu lại** [02:11–02:20].

### 3.4 Gây lỗi và nhận mail báo (frame 007–010)

- API Tester: `POST`, **Body → Form-Data**, các field `email`, `name`, `phone`, `status` (giá trị thật không chép; `status` = `1`). Phản hồi: `Status: 500 Internal Server Error` / `"message": "Error in workflow"` [02:30–02:44; frame 007, 008]. Theo giảng viên: "mình cố tình làm nó bị lỗi", "nó báo lỗi rồi" [02:34–02:42].
- Workflow nhận lỗi tự chạy: hộp thư nhận **một mail** "Có workflow chạy lỗi kìa – vào mà check đi nhé" kèm link, thời gian, tên workflow [02:51–03:09; frame 010]. Trong mail có thêm dòng chân trang `This email was sent automatically with n8n` (giảng viên nhắc "để tắt được cái chân mail" như bài trước — tắt bằng option Append n8n Attribution) [03:09–03:13; frame 010; xem Bài 14].
- Bấm link trong mail → mở đúng execution bị lỗi [03:13–03:24].
- Tab **Executions** của workflow nhận lỗi (bản 160): execution "Succeeded in 1.224s" với Error Trigger → Edit Fields → Gmail đều có dấu tick; nút **Copy to editor** [frame 009]. Tab Executions của workflow chính (159): các dòng **Error in 0.044s** / **Error in 0.018s** xen với các dòng Succeeded; node **If** có dấu cảnh báo đỏ; nút **Debug in editor** [frame 011].

### 3.5 Debug execution lỗi [03:24–03:55]

- Theo giảng viên: vào execution lỗi → bấm **Debug in editor** → n8n **đưa dữ liệu của lần chạy đó lên** editor; sau đó **Unpin** để tránh dữ liệu bị ghim [03:24–03:35]. (Màn hình: dữ liệu Webhook được nạp vào editor, thông báo pinned/unpin [frame 011–012].)
- Node **If** hiển thị lỗi (frame 012, 03:56):
  - **Conditions**: `{{ $json.body.status }}`, kiểu **Number** (biểu tượng `#`) → `is equal to` → `0`; **Convert types where required** = tắt; **Options**: "No properties".
  - **Output** báo lỗi: `Wrong type: '1' is a string but was expecting a number [condition 0, item 0]`; gợi ý bên dưới: "Try either: · Enabling 'Convert types where required' · Converting the first field to a number by adding `.toNumber()`".
  - Mục **Error details** → **Other info**.
  - Dữ liệu INPUT cho thấy `body.status` có biểu tượng **A** (chuỗi) với giá trị `1`.
- Theo giảng viên: lỗi vì dữ liệu `status` ở dạng **String** chứ không phải **Number**; phải **chỉnh lại** — nếu giá trị ở dạng Number thì chạy được [03:35–03:55].

## 4. Dựng workflow nhận lỗi từ đầu — "My workflow 161" [03:57–10:43]

### 4.1 Tạo workflow và Error Trigger [03:57–04:51]

- Tạo workflow mới tên "My workflow 161" [04:10–04:17; frame 013, 014]. Panel **What triggers this workflow?**: tìm `err` → kết quả đầu **Error Trigger** (mô tả: "Triggers the workflow when another workflow has an error"), kế đó **Stop and Error** ("Throws an error in the workflow") [04:17–04:24; frame 013]. Giảng viên đọc là "Arrow Trigger" (ASR/nói nhầm) [04:24].
- Theo giảng viên: workflow này **không cần bật (Active)**, "nó cứ chạy thôi" — công tắc vẫn **Inactive** (frame 013, 015, 029) [04:30–04:37].
- Gắn với workflow chính: vào workflow chính 159 → menu 3 chấm → **Settings** (frame 014) → **Error Workflow** chọn `My workflow 161` → **Save** [04:37–04:51; frame 014, 035].
- Gửi dữ liệu để gây lỗi [04:53–04:58]. Tab Executions của 161 có execution **"Succeeded in 0.015s"** chỉ với node Error Trigger [frame 015, 05:06].

### 4.2 Dữ liệu node Error Trigger nhận được [05:03–05:20; frame 016]

- Tab **Parameters** của node Error Trigger hiển thị thông báo: "This node will trigger when there is an error in another workflow, as long as that workflow is set up to do so. More info"; nút **Fetch Test Event** [frame 016]. Có thông báo "This data is pinned. Unpin" ở đầu Output [frame 016].
- Theo giảng viên: bật execution lên thấy **thông tin lỗi**; dùng **Copy to editor** để chép dữ liệu vào editor làm dữ liệu mẫu [05:03–05:20].
- Output (1 item, các cột `execution` và `workflow`) — nguyên văn các khóa hiển thị [frame 016]:
  - `execution.id`
  - `execution.url` (dạng `http://localhost:5678/workflow/<id>/executions/<id>`; không chép giá trị)
  - `execution.error.level` = `error`
  - `execution.error.tags` = `[empty object]`
  - `execution.error.context.itemIndex` = `0`
  - `execution.error.functionality` = `regular`
  - `execution.error.name` = `NodeOperationError`
  - `execution.error.timestamp` = số mili-giây (không chép)
  - `execution.error.node.parameters.conditions…` — tham số của node If bị lỗi (có `leftValue` = `={{ $json.body.status }}`, `rightValue` = `0`, `operator.type` = `number`, `caseSensitive` = `true`, `typeValidation` = `strict`, `version` = `2`)
  - `workflow.id`, `workflow.name` (ví dụ "My workflow 159")
- `[INFERENCE]` Không thấy `execution.error.message` trong phần cuộn được ở frame 016; frame 017–019 chỉ dùng `execution.url`, `execution.error.timestamp`, `workflow.name`.

### 4.3 Edit Fields — ba field (frame 017–019; 05:20–08:14)

- Theo giảng viên: node **Set** dùng để biến đổi/xử lý dữ liệu [05:22–05:29].
- **Edit Fields**: **Mode** = `Manual Mapping`; **Include Other Input Fields** = tắt; **Options** "No properties" [frame 019].
- Bảng **Fields to Set** (kiểu `String` cả ba) [frame 019, 08:14]:

| Tên field | Giá trị (expression) | Kết quả mẫu trên màn hình |
|---|---|---|
| `url_workflow_loi` | `https://<domain-instance>/{{ $json.execution.url.split("5678/")[1] }}` | `https://<domain>/workflow/<id>/executions/<id>` |
| `time` | `{{ $json.execution.error.timestamp.toDateTime('ms') }}` | `[DateTime: 2025-02-16T04:15:16.652+07:00]` |
| `name_workflow` | `{{ $json.workflow.name }}` | `My workflow 159` |

- **Bước 1 — URL lỗi** [05:29–07:08; frame 017, 018]: link `execution.url` có dạng `localhost:5678/…` do đặc điểm instance (theo giảng viên "mấy cái self-host đều có localhost 5678 ở trên") nên phải **thay phần `5678` bằng domain thật**; cách làm: lấy phần sau chuỗi bằng `.split("5678/")` và lấy phần tử `[1]`, ghép với tiền tố domain, rồi **xóa link ban đầu** [05:44–07:08]. Trong cửa sổ Expression: dòng `https://<domain-instance>/{{ $json.execution.url.split("5678/")[1] }}`; cột **Result** hiện hai dòng: URL gốc (localhost) và URL mới [frame 018, 07:08]. (Giảng viên gõ `.split` rồi hai dấu nháy, điền `5678/`, rồi `[1]` [06:25–06:45].)
- **Bước 2 — thời gian** [07:10–08:00; frame 019]: kéo `execution.error.timestamp` vào field `time`; giá trị gốc là **mã thời gian** (timestamp) nên chuyển sang thời gian bằng `.toDateTime(...)`; menu gợi ý nhiều **định dạng** — `s`, `ms`, `us`, `excel`; chọn khác nhau thì kết quả khác hẳn; chọn **`ms`** ra đúng giờ lỗi [07:20–08:00]. ⚠ giảng viên đọc "S", "ms", "us", "excel" khá nhanh.
- **Bước 3 — tên workflow** [08:00–08:12]: lấy từ `workflow.name` ("tên của workflow nằm trong phần workflow") [08:00–08:12].
- Kết quả bảng Output: ba cột `url_workflow_loi`, `time`, `name_workflow` [frame 019] + thông báo "Node executed successfully".

### 4.4 Thêm Google Sheets — ghi lịch sử lỗi [08:14–10:43]

- Thêm node **Google Sheets**: panel **Actions (10)** với **DOCUMENT ACTIONS** (Create spreadsheet, Delete spreadsheet) và **SHEET WITHIN DOCUMENT ACTIONS** (Append or update row in sheet, Append row in sheet, Clear sheet, Create sheet, Delete sheet, Delete rows or columns from sheet, Get row(s) in sheet, Update row in sheet); **Triggers (3)** [frame 020, 08:26]. Giảng viên chọn **Append or update row in sheet** [~08:26; con trỏ ở dòng đó]. Node sau khi thêm hiển thị "appendOrUpdate: sheet" và có cảnh báo đỏ vì chưa nối tài khoản [frame 021, 08:42].
- Tạo file Sheet tên **"Workflow lỗi"** trên Google Sheets; header hàng 1: `time` · `url` · `name` (ba cột A, B, C) [frame 022–024, 08:30–09:18]. ⚠ Lời giảng đọc "URL, Time, Name, URL" [08:50] nhưng frame 024/028 hiện thứ tự `time`, `url`, `name`.
- Theo giảng viên: phần **kết nối tài khoản Google Sheets** đã hướng dẫn ở các video trước — xem lại [08:30–08:34]; ở bài này chỉ chọn lại tài khoản đã nối [09:18–09:29].
- Cấu hình node **Google Sheets** (frame 025, 026, 027; 09:24–10:20):
  - **Credential to connect with**: tài khoản Google đã nối (không chép).
  - **Resource** = `Sheet Within Document`.
  - **Operation** = `Append or Update Row`.
  - **Document**: `From list` → `Workflow lỗi`.
  - **Sheet**: `From list` → `Trang tính1`.
  - **Mapping Column Mode** = `Map Each Column Manually`.
  - **Column to Match On** = `time` (mô tả trên màn hình: "The column to use when matching rows in Google Sheets to the input items of this node. Usually an ID.").
  - **Values to Send**:
    - `time (using to match)` = `{{ $json.time }}`
    - `url` = `{{ $json.url_workflow_loi }}`
    - `name` = `{{ $json.name_workflow }}`
  - **Options**: "No properties".
- **Test step** → ghi vào Sheet: hàng 2 hiện thời gian lỗi, link, tên workflow `My workflow 159` [10:10–10:20; frame 027–028].
- Theo giảng viên: lưu lại như vậy để biết **trong thời gian chạy có những file/workflow nào bị lỗi, lỗi ở đâu, link lỗi là gì, tên workflow lỗi**; có thể thêm **gửi email** tương tự bản trước [10:19–10:43].
- Canvas cuối của 161: **Error Trigger → Edit Fields → Google Sheets** ("appendOrUpdate: sheet"), mỗi đường nối "1 item" [frame 029, 039].

## 5. Kiểm thử thực tế với Sheet [10:43–13:08]

- Gây lỗi lần nữa bằng API Tester (`status` = `1`): phản hồi vẫn `500 Internal Server Error` / `Error in workflow`; Sheet có **dòng 3** ghi thời gian, link, tên `My workflow 159` [10:49–11:13; frame 029–030].
- Theo giảng viên: đổi tên workflow chính để thử xem tên trong Sheet có đổi không (ví dụ đổi thành "…193" theo ASR; trên màn hình tên thành `My workflow 159 test`) rồi **Save** và chạy lại [11:13–11:23; frame 031]. ⚠
- Lần đầu chưa thấy hàng mới; giảng viên kiểm tra lại cài đặt (nhắc "161 161") [11:23–12:20], vào **Workflow settings** của `My workflow 159 test`: **Error Workflow** chọn `My workflow 161` (dropdown hiện một lựa chọn `My workflow 161`) và Save [12:16; frame 035]. Sau đó dòng mới (dòng 4) xuất hiện với tên `My workflow 159 test` [12:21–12:30; frame 036]. `[INFERENCE]` Lần thử trước chưa có hàng vì workflow chính chưa được trỏ sang workflow lỗi 161 (trước đó trỏ 160).
- Đổi tên workflow lần nữa (ví dụ `My workflow 159 tes1111t`), Save, gửi **hai lần** liên tiếp: thấy các hàng 5 và 6 trong Sheet [12:32–13:08; frame 037–038]. Giảng viên: "ấn hai lần mà nó về một lần… chắc là ấn nhanh quá" rồi ấn lại thì có dữ liệu [12:43–12:59]. ⚠
- `[INFERENCE]` Cột khớp (**Column to Match On**) là `time` (mili-giây) nên hai lần lỗi khác thời điểm vẫn thành hai hàng; nếu hai lỗi trùng đúng mili-giây thì `Append or Update` sẽ ghi đè một hàng.
- Quan sát `[INFERENCE]`: cột `time` các hàng sau hiển thị dạng `…-05:00`, hàng đầu `…+07:00` (frame 030, 036, 038) — khác múi giờ giữa các workflow; giảng viên không đề cập.

## 6. Kết luận của giảng viên [13:08–13:27]

- "Automation thì cái gì nó chạy tự động nó tốt, nhưng thể nào nó chạy cũng có lúc lỗi", nên mọi người phải **biết khi nào lỗi để vào fix** [13:08–13:19].
- Video hướng dẫn **cách làm workflow để xử lý/quản lý lỗi**: Error Trigger nhận lỗi → gửi mail và/hoặc ghi Sheet [13:19–13:27].

## 7. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức n8n | Kết luận |
|---|---|---|
| Tạo workflow riêng nhận lỗi, gắn qua menu 3 chấm → Settings → Error Workflow [01:17–01:33, 04:37–04:51] | Với mỗi workflow, đặt **error workflow** trong **Workflow Settings**; nó chạy khi execution thất bại; error workflow **phải bắt đầu bằng Error Trigger**; có thể dùng chung cho nhiều workflow | **Khớp** |
| Workflow có Error Trigger không cần bật Active [04:30–04:37] | Error Trigger: "If a workflow uses the Error Trigger node, you don't have to publish the workflow" | **Khớp** (bản docs mới dùng chữ *publish*; màn hình video dùng công tắc **Active**) |
| Error Trigger chỉ chạy khi workflow chính chạy tự động (production) lỗi; trong video gây lỗi bằng gọi Webhook Production [02:30–02:44, 04:53–04:58] | Error Trigger: "You can't test error workflows when running workflows manually. The Error Trigger only runs when an automatic workflow errors"; Settings → Error Workflow chỉ kích hoạt khi execution tự động thất bại | **Khớp**; bổ sung: demo thành công vì gọi **Production URL** (INPUT hiện `executionMode` = `production`, frame 012) chứ không bấm Test workflow |
| Dữ liệu Error Trigger gồm link, thời gian, tên workflow [02:05–02:11] | Error data mặc định: `execution.id`, `execution.url`, `execution.retryOf`, `execution.error.message`/`stack`, `execution.lastNodeExecuted`, `execution.mode`, `workflow.id`, `workflow.name`; `execution.id`/`url` chỉ có khi execution được lưu vào database | **Khớp**; bổ sung: docs có `error.message`, `lastNodeExecuted`, `mode` nhưng giảng viên không dùng `error.message` để báo; thông tin lỗi hữu ích hơn cho admin |
| Error Trigger không có `execution.id`/`url` nếu lỗi nằm ở trigger của workflow chính | Docs: khi lỗi do **trigger node** của workflow chính, dữ liệu khác — `execution{}` ít thông tin hơn, có thêm `trigger{}` | **Bổ sung** — video chỉ demo lỗi ở node giữa workflow (If), không demo lỗi ở trigger |
| `url` mặc định là `localhost:5678`, phải thay bằng domain bằng `.split("5678/")[1]` [05:44–07:08] | Docs chỉ nói `execution.url` là URL của execution; không mô tả `localhost` và cách thay | **Không xác nhận bằng docs** — chỉ đúng với instance của video. `[INFERENCE]` hiện `localhost:5678` vì instance chưa cấu hình URL công khai; sửa tận gốc nên theo cấu hình URL của instance thay vì cắt chuỗi |
| Tab Executions → **Debug in editor** nạp dữ liệu lần chạy lỗi vào editor; sau đó Unpin [03:24–03:35] | Debug executions: với execution lỗi chọn **Debug in editor**, thành công chọn **Copy to editor**; n8n chép dữ liệu vào workflow hiện tại và **ghim (pin)** dữ liệu ở node đầu; tính năng dành cho Cloud mọi gói / self-hosted đã đăng ký Community, Business, Enterprise | **Khớp**; bổ sung: điều kiện tính năng theo gói/đăng ký |
| Lỗi do `status` là String, node If so sánh Number [03:35–03:55] | Node If: chọn kiểu dữ liệu và phép so sánh; màn hình n8n tự gợi ý: bật **Convert types where required** hoặc `.toNumber()` (frame 012) | **Khớp**; bổ sung: ngoài sửa dữ liệu đầu vào còn hai cách trên màn hình, giảng viên chỉ nói "chỉnh lại cho đúng kiểu" |
| Workflow Settings có Execution Order, Error Workflow, Timezone, Save failed/successful/manual executions, Save execution progress, Timeout Workflow/Timeout After [frame 003] | Settings: đủ các mục này; **Save execution progress** "nếu bật Save, workflow tiếp tục từ chỗ dừng khi lỗi, có thể tăng độ trễ"; **Timeout Workflow** hủy execution sau thời gian đặt, có mục **Timeout After** | **Khớp** — giảng viên **không giảng** các mục này, chỉ mở hộp thoại để chọn Error Workflow |
| Gửi báo lỗi bằng Gmail [01:50–02:11] | Docs: error workflow dùng để gửi email hoặc Slack khi lỗi | **Khớp** |
| Ghi lịch sử lỗi vào Google Sheets bằng **Append or Update Row** [08:14–10:20] | Google Sheets node có thao tác **Append or Update Row**: thêm hàng mới hoặc cập nhật nếu đã tồn tại (khớp theo cột đối chiếu) | **Khớp**; bổ sung: với mục đích log, **Append Row** đơn giản hơn vì không cần cột khớp (`[INFERENCE]`) |
| Đổi timestamp sang giờ bằng `.toDateTime('ms')` [07:20–08:00] | Trang Date Transformation Functions chỉ liệt kê `Date.toDateTime()`, không mô tả đối số `'ms'` cho số | **Không xác nhận bằng docs** — kết quả đúng với màn hình (frame 019); chưa tìm thấy mô tả đối số `'ms'` trong các trang đã tải |
| Mindmap: "Setup workflow để nhận báo lỗi -> gửi lỗi cho admin -> vào check -> xử lý" [frame 001] | Khái niệm tương đương trong Handle errors gracefully ("investigating errors": xem Executions, nạp dữ liệu execution cũ; có thể bật Log streaming) | **Khớp**; bổ sung: docs còn nhắc **Log streaming** và **Stop And Error** node (gửi thông báo lỗi tùy ý tới Error Trigger) mà video không đề cập |

Nguồn: [Handle errors gracefully (Error handling)](https://docs.n8n.io/flow-logic/error-handling/); [Error Trigger node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.errortrigger/); [Workflow settings](https://docs.n8n.io/workflows/settings/); [Stop And Error node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.stopanderror/); [Executions](https://docs.n8n.io/workflows/executions/); [Debug executions](https://docs.n8n.io/build/understand-workflows/understand-executions/debug-executions.md); [If node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.if/); [Google Sheets node](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.googlesheets/); [Gmail node](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.gmail/); [Date transformation functions](https://docs.n8n.io/code/builtin/data-transformation-functions/dates/).

## 8. Nội dung xác nhận hoặc bổ sung từ màn hình

- Giao diện: tên workflow `My workflow 159` (chính), `My workflow 160`, `My workflow 161` (nhận lỗi); công tắc **Active/Inactive**, **Share**, **Saved**, tab **Editor / Executions**, menu trái **Home, Templates, Variables, All executions, Help, 12 updates**, nút **Test workflow** [frame 002–004, 013, 029].
- Trong tab Executions: **Auto refresh**, **Filters**, danh sách "16 Feb at hh:mm:ss" kèm trạng thái `Succeeded in …s` / `Error in …s`, nút **Debug in editor** (lỗi) / **Copy to editor** (thành công), **Rating**, **Add tag**, **Highlighted data** [frame 009, 011, 015, 033].
- Mindmap nhánh Workflow ghi mục lỗi nguyên văn ở mục 2 [frame 001, 040].
- Màn hình **không** có: bài này **không** giảng node Settings tab (Retry On Fail, Max Tries, Wait Between Tries, On Error: Stop Workflow / Continue / Continue (using error output), Always Output Data), node **Stop And Error**, Telegram, hay log streaming; chỉ có Error Workflow qua Workflow Settings.
- Công cụ ngoài n8n: **API Tester** (POST, Form-Data, phần **Phản hồi**), trang **mail tạm thời** (nút Chép, Làm mới, Thay đổi, Xoá), Google Sheets file **Workflow lỗi** [frame 007, 010, 022–024, 028, 030].
- **Không chép (đã lược):** địa chỉ email nhận/gửi và email trong dữ liệu thử, số điện thoại, tên người trong dữ liệu mẫu, tài khoản Google/Gmail nối credential, tên/avatar workspace, URL webhook (Test/Production), chuỗi Path, tên miền/instance và chuỗi cụ thể trong `execution.url`, ID workflow và ID execution, ID tài liệu Google Sheets, thời gian lỗi cụ thể.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 9. Điểm đã xác minh / cần xem lại

- ASR: "gục follow / cuộc follow / bộ follow / cột follow / của follow" = workflow; "nốt" = node; "Arrow Trigger / trích gơ" = Error Trigger; "xếp lại" ≈ Save; "xét" ≈ setup/cài đặt; "sép tinh / setting" = Settings; "Unspin" = Unpin; "xe hot / mấy cái xe hot" = self-host ⚠; "tê lê gờ ram" không xuất hiện trong bài; "Time nhưng mà…" = time; "toDateTime" nói là "tờ đây tai"; "ms, us, excel" = các định dạng `ms`, `us`, `excel`.
- ⚠ [08:00–08:12] "tên của phân đâu đêm của cô đó" — ASR nhiễu; nội dung `workflow.name` suy từ frame 019, không phải transcript.
- ⚠ [08:50–09:12] Giảng viên liệt kê cột Sheet là "URL, Time, Name, URL"; frame 024/028 hiện `time`, `url`, `name`. Lấy theo màn hình.
- ⚠ [11:13–11:23] "đổi thành 193": trên màn hình tên workflow chính thành `My workflow 159 test` (frame 031, 033) — không rõ "193" nói gì.
- ⚠ [11:23–12:20] Đoạn dài giảng viên chờ và kiểm tra lại cài đặt; nguyên nhân chưa có hàng mới ở mục 5 là `[INFERENCE]` từ frame 035–036.
- ⚠ [12:42–12:59] "ấn 2 lần mà về 1 lần": không rõ có thực sự mất một lần gửi hay do ấn nhanh; trong Sheet khung 038 vẫn thấy hàng 5 và 6.
- ⚠ Giảng viên nói gửi báo lỗi "cho admin"; địa chỉ admin là email thật trên màn hình (đã lược).
- ⚠ Giá trị Timeout Workflow/Timeout After ở frame 003, 035 nhìn từ ảnh độ phân giải thấp; công tắc có vẻ bật, `1 minutes` — cần tua lại [01:32, 12:16] nếu cần chắc.
- ⚠ [02:47–03:09] Giảng viên nói mail "hiện thông tin" nhưng không đọc nội dung; nội dung lấy từ frame 010.
- ⚠ Video không giải thích lỗi trigger của workflow chính, lỗi theo node (Settings tab: Retry On Fail, On Error…), hay Stop And Error — đối chiếu docs ở mục 7 chỉ là bổ sung, không phải nội dung bài.
- ⚠ `[INFERENCE]` Lệch múi giờ `+07:00` / `-05:00` giữa các hàng Sheet (mục 5) chưa được giảng viên xác nhận.
