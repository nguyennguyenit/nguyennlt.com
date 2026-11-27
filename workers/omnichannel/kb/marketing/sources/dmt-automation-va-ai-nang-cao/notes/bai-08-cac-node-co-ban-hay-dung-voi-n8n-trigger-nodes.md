# Bài 08 — DMT: Các node cơ bản hay dùng với n8n — Trigger Nodes

> Nguồn: `videos/Bài 08 DMT – Các node cơ bản hay dùng với n8n – Trigger Nodes.mp4` (11:43). Transcript: `transcripts/bai-08.md`. Ảnh màn hình: `frames/bai-08/` (38 khung hình: mindmap, canvas n8n, panel "What triggers this workflow?", Schedule Trigger, Webhook, Edit Fields, công cụ "API Tester", danh sách Executions).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **n8n**, **lấy tài liệu n8n làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 05](bai-05-node-la-gi.md) (node là gì), [Bài 06](bai-06-lien-ket-ung-dung-voi-n8n.md) (liên kết ứng dụng, tài khoản), [Bài 07](bai-07-co-che-lay-du-lieu-cua-node.md) (cơ chế lấy dữ liệu: `$json`, `$('tên node').item.json…` — bài này dùng lại), [STTTV4 Bài 24](../../stttv4-automation-va-ai/notes/bai-24-cac-node-hay-dung-trong-automation.md) (các node hay dùng trong automation — không nhắc lại ở đây).

## 1. Tóm tắt

- Theo giảng viên, **trigger node** là node **khởi động workflow**; khi tạo workflow mới sẽ có bước **Add Trigger**; bài chia trigger thành 3 nhóm trong mindmap: **App trigger**, **đặt lịch/thời gian**, **Webhook** [00:21–00:42, 01:35–01:51, 02:28–02:59; frame 010, 017].
- **Nhận diện trigger trên canvas**: node trigger có **đầu bên trái tròn** (kèm biểu tượng tia sét màu cam), node thường có đầu vuông — theo giảng viên "cứ nhìn thiết kế là biết đâu là trigger" [01:13–01:35; frame 005].
- **App trigger** (ví dụ **Gmail Trigger**, mô tả "Khi một cái Gmail đến"): nhận dữ liệu từ ứng dụng để chạy workflow [01:03–01:37, 10:11–10:17; frame 005, 038].
- **Schedule Trigger** ("On a schedule"): đặt lịch tự chạy; ví dụ **Trigger Interval = Seconds**, **Seconds Between Triggers = 30** rồi **10**; còn có **Custom (Cron)** với ô **Expression** [01:44–02:20, 08:49–09:59; frame 008, 009, 034].
- **Webhook**: có **Test URL** / **Production URL**, **HTTP Method** (GET → POST), **Path**, **Authentication: None**, **Respond: Immediately**; hệ thống bên ngoài (ví dụ phần mềm quản lý bán hàng) "bắn" dữ liệu vào URL thì workflow chạy [02:43–05:14, 06:20–08:44; frame 012, 018, 038].
- Quy trình test webhook theo giảng viên: bấm **Listen for test event** (nút "Listen for test event") rồi mới gửi request; dữ liệu về nằm ở **body** (`name`, `phone`), lấy bằng `{{$('Webhook').item.json.body.name}}` hoặc `{{ $json.body.phone }}`; có thể **pin data** để dùng cho các bước sau [06:46–08:04; frame 029, 030].
- Khi đưa vào chạy thật: dùng **Production URL**, bật workflow (toggle **Active**), xem kết quả ở tab **Executions** (lịch sử) chứ không hiện trong editor [08:09–08:44; frame 031, 032].
- Panel "What triggers this workflow?" còn liệt kê **Trigger manually**, **On form submission**, **When called by another workflow**, **On chat message**, **Other ways…** — giảng viên chỉ lướt qua, không giảng riêng [00:50; frame 003]; phần này ghi theo màn hình + tài liệu n8n.

```mermaid
flowchart LR
  QLBH["Phần mềm quản lý bán hàng (ví dụ)"] -->|"bắn dữ liệu khi có thay đổi đơn hàng/trạng thái"| W["Webhook (Test URL / Production URL)"]
  W -->|"1 item: headers, params, query, body"| E["Edit Fields: name, phone"]
  S["Schedule Trigger: Seconds Between Triggers = 10"] -->|"1 item mỗi 10 giây"| E1["Edit Fields1: status = done"]
  G["Gmail Trigger (App trigger)"] -.->|"khi có email đến (ví dụ minh hoạ)"| C["Code"]
```

## 2. Mindmap (frame 038, nguyên văn)

Nhánh **Node → Các node cơ bản hay dùng với n8n - Trigger Nodes** (cuối video, frame 038 [11:41]):

- **App trigger** → "nhận dữ liệu từ các ứng dụng để chạy workflow"
- **đặt lịch/thời gian** → "đặt lịch để tự động chạy workflow"
- **Webhook** → "nhận dữ liệu từ các ứng dụng khác không có node kết nối trong n8n"

Các nhánh cùng cấp (chưa giảng): Data Processing Nodes, Logic Nodes, Integration Nodes, Utility Nodes [00:12; frame 001]. Giảng viên thêm nhánh con theo từng phần giảng: "App trigger" [01:36; frame 006], "đặt lịch/thời gian" [02:40; frame 010], "Webhook" [04:52; frame 017], rồi điền mô tả ở cuối bài [10:05–10:50; frame 038].

Sơ đồ phụ vẽ trong mindmap (frame 017, 019, 021 [04:52–05:24]): khối **QLBH** —"kết nối"— khối **Webhook**, mũi tên phía trên ghi **"bắn dữ liệu"**.

## 3. Mở đầu: trigger node là gì, tìm ở đâu [00:00–01:35]

- Giảng viên xoá workflow cũ ("delete hết") và tạo workflow mới để giảng phần Trigger [00:02–00:36]. Canvas trống có ô **Add first step…** (frame 002, [00:18]).
- Bấm thêm bước → panel bên phải **What triggers this workflow?** ("A trigger is a step that starts your workflow") với ô **Search nodes…**; các mục (nguyên văn, frame 003 [00:50]):

| Mục trong panel | Mô tả hiển thị |
|---|---|
| **Trigger manually** | Runs the flow on clicking a button in n8n. Good for getting started quickly |
| **On app event** | Runs the flow when something happens in an app like Telegram, Notion or Airtable |
| **On a schedule** | Runs the flow every day, hour, or custom interval |
| **On webhook call** | Runs the flow on receiving an HTTP request |
| **On form submission** | Generate webforms in n8n and pass their responses to the workflow |
| **When called by another workflow** | Runs the flow when called by the Execute Workflow node from a different workflow |
| **On chat message** | Runs the flow when a user sends a chat message. For use with AI nodes |
| **Other ways…** | Runs the flow on workflow errors, file changes, etc. |

- Workflow mới mặc định có node **When clicking 'Test workflow'** (Trigger manually) [00:28–00:50; frame 003]. Giảng viên không giảng riêng node này trong video.
- Phần giảng viên nói thành lời là **3 nhóm**: *on app event* (App trigger), *on a schedule*, *on webhook call* [00:59–01:07, 01:35–01:51, 02:28–02:59]. Các mục còn lại (form, execute workflow, chat, other ways) chỉ xuất hiện trong danh sách trên màn hình.
- **Cách nhận biết** [01:13–01:35]: node trigger "đầu tròn" (biểu tượng tia sét cam bên trái, frame 005); node thường "đầu vuông" [01:20–01:29].

## 4. App trigger — nhận dữ liệu từ ứng dụng [00:59–01:37]

- Vào mục **On app event** → danh sách app; ví dụ **Gmail** có trigger "Khi một cái Gmail đến" [01:03–01:13].
- Trên canvas (frame 005 [01:34]): node **Gmail Trigger** (nhãn phụ "Gmail Trigger", có dấu cảnh báo ⚠ trên node) nối sang node **Code**, bên cạnh node **When clicking 'Test workflow'**. [INFERENCE] dấu cảnh báo là do chưa gắn credential (giảng viên không giải thích).
- Theo giảng viên (chốt cuối bài): **App Trigger là nhận dữ liệu từ các ứng dụng để chạy workflow** [10:11–10:20].
- Giảng viên không cấu hình chi tiết một app trigger nào (không thấy tham số Gmail Trigger trên màn hình); chỉ giới thiệu khái niệm.

## 5. Schedule Trigger — đặt lịch [01:39–02:25, 08:49–10:04, 10:20–10:50]

- Vào **On a schedule** → node **Schedule Trigger** (biểu tượng đồng hồ xanh lá) [01:44–01:58; frame 007, 011].
- Panel **Schedule Trigger** (frame 008 [02:04], 009 [02:20]) có tab **Parameters / Settings / Docs**, hộp thông báo: "This workflow will run on the schedule you define here once you **activate** it. For testing, you can also trigger it manually: by going back to the canvas and clicking 'test workflow'", mục **Trigger Rules**, nút **Add Rule**.
- Trong **Trigger Rules**: **Trigger Interval** (nút Fixed / Expression):
  - **Seconds** → ô **Seconds Between Triggers** = `30` (ví dụ "tầm 30 giây chạy một lần") [01:58–02:08; frame 008].
  - Theo giảng viên còn các mức lớn hơn như "30 phút", "5 phút" [02:08–02:12] ⚠ ASR lẫn (xem mục 8).
  - **Custom (Cron)** → ô **Expression** (gợi ý ví dụ `eg. 0 15 * 1 sun`) với dòng "Format: [Second] [Minute] [Hour] [Day of Month] [Month] [Day of Week]" và lời nhắc "You can find help generating your cron expression here" [02:12–02:17; frame 009]. Giảng viên đọc là "Custom… trong khoảng thời gian như thế nào" [02:13–02:17].
- Giảng viên nhắc: mỗi node đều có phần **Docs** (liên kết **Docs** ở góc panel) — bật lên để xem hướng dẫn cụ thể, "có hướng dẫn hết" [02:18–02:28; frame 009: liên kết trỏ tới trang tài liệu `scheduletrigger` của n8n].
- **Demo chạy thật** [08:44–10:00]:
  - Đặt **Trigger Interval = Seconds**, **Seconds Between Triggers = 10** (frame 034 [09:00]); nối sang node **Edit Fields1** (Mode: Manual Mapping) với trường `status` = `done` (frame 035 [09:12]); workflow đang **Active** (frame 033, 036).
  - Tab **Executions**: các lần chạy cách nhau 10 giây (giảng viên đọc giờ-phút-giây liên tiếp, mỗi dòng cách 10 giây) [09:18–09:58; frame 036 [09:38]]. Canvas khi chạy: **Webhook → Edit Fields** và **Schedule Trigger → Edit Fields1** ("1 item") [09:38; frame 036].
- **Ứng dụng** theo giảng viên [10:20–10:50]: đặt lịch để tự chạy workflow, ví dụ "cứ tầm 5 phút" làm một việc (gửi tin…), hoặc "8 giờ sáng hàng ngày" gửi mail/làm việc khác — "ứng dụng rất nhiều".

## 6. Webhook — nhận dữ liệu từ hệ thống ngoài [02:28–08:44]

### 6.1 Khái niệm [02:43–05:14]

- Chọn **On webhook call** → node **Webhook** (nhãn "GET" nhỏ cạnh đầu ra khi method là GET) [02:50–03:01; frame 011]. Giảng viên mô tả: "khi có một cái gọi đến" = webhook [02:52–02:59].
- Ví dụ giảng viên: **phần mềm quản lý bán hàng** (QLBH) — gắn URL webhook của n8n vào QLBH; khi QLBH có thay đổi (cập nhật trạng thái đơn hàng/sản phẩm…) thì **QLBH "bắn" dữ liệu về URL đó** và lúc đó trigger hoạt động [04:10–05:09; frame 017, 019, 021]. Giảng viên lưu ý hệ thống thật thường dùng **POST** (hoặc method khác), ví dụ GET chỉ để minh hoạ [04:55–05:00].

### 6.2 Panel Webhook (nguyên văn, frame 012 [03:12], 018 [05:00], 031 [08:16])

- Tab **Parameters / Settings / Docs**; nút **Listen for test event**; vùng trái "Pull in events from Webhook" kèm nút **Listen for test event** và dòng "Once you're finished building your workflow, run it without having to click this button by using the production webhook URL."
- **Webhook URLs**: hai tab **Test URL** / **Production URL**; hiển thị nhãn method (GET/POST) cạnh URL; click URL để copy ("Click to copy webhook URL", toast "URL copied") [03:12, 06:00; frame 012, 024]. URL hiển thị dạng `https://<instance>/webhook-test/<path>` (Test) và `https://<instance>/webhook/<path>` (Production) — theo màn hình frame 026 và 032.
- **HTTP Method**: `GET` (lúc đầu) → đổi sang `POST` [03:07, 05:00; frame 012, 018].
- **Path**: chuỗi ngẫu nhiên sinh sẵn (không ghi lại).
- **Authentication**: `None`.
- **Respond**: `Immediately`.
- **Options**: "No properties", nút **Add option**.

### 6.3 Demo 1 — gọi bằng GET khi workflow Active [03:00–03:50]

- Giảng viên bật workflow (toggle **Active**, chữ "Active" xanh) để node chạy [03:14–03:21; frame 013].
- Dùng trang tự làm **API Tester** (ô chọn method, ô URL, nút **Gửi**, tab **Params / Headers / Body**, khung **Phản hồi**): method **GET**, URL production (`/webhook/…`) → **Status: 200 OK**, phản hồi `{ "message": "Workflow was started" }` [03:24–03:38; frame 014].
- Vào **Executions** thấy một lần chạy mới (Succeeded) — "đây chính là cái trigger" [03:39–03:48; frame 015].
- Theo giảng viên, giảng viên tự viết công cụ này "dành cho tất cả mọi người", ai biết **Postman** có thể dùng Postman thay thế [06:00–06:20; frame 025, 026].

### 6.4 Demo 2 — test với dữ liệu mẫu (POST + body) [05:15–08:04]

1. Đổi **HTTP Method = POST**; thêm node **Edit Fields** (Set) sau Webhook (tìm "set" trong panel "What happens next?"; frame 022 [05:42]); Mode **Manual Mapping**, **Fields to Set**: `name`, `phone` (kiểu **String**), **Include Other Input Fields** tắt; INPUT hiển thị "No input data yet" + nút **Execute previous nodes** (frame 023 [05:50]) [05:24–05:56].
2. Giảng viên copy **Test URL** để dán vào API Tester (frame 024 [06:00]) [05:56–06:12].
3. Trong API Tester chọn **POST**, tab **Body**, dạng **Form-Data**, thêm hai dòng key/value `name`, `phone` (giá trị mẫu — không ghi lại) [06:26–06:44; frame 027, 028].
4. Bấm **Gửi** khi workflow **chưa chạy test** → **"Error: Failed to fetch"** (frame 028); giảng viên giải thích "báo lỗi do workflow này chưa chạy test", để nhận dữ liệu test phải bật **Listen for test event** ("Nó sẵn sàng nhận dữ liệu") rồi mới gửi lại [06:46–07:03].
5. Gửi lại → node Webhook nhận dữ liệu ngay [07:03]. OUTPUT (tab Table/JSON/Schema) gồm: **headers**, **params**, **query**, **body** (`name`, `phone`), **webhookUrl**, **executionMode** = `test` (frame 029 [07:14], 030 [08:04]).
6. Theo giảng viên, khi đã có dữ liệu có thể bấm **Pin data** ("ấn pin") để giữ dữ liệu làm mẫu cho các bước sau [07:09–07:15] (thông báo trên màn hình: "This data is pinned", frame 029).
7. **Lấy dữ liệu** (nhắc lại Bài 07 — "nhớ lại bài cũ"): kéo-thả từ INPUT, hoặc gõ chọn node → `.` → `.` → `.`, nội dung nằm trong **body** nên chọn `body` rồi `name` [07:18–08:04]. Expression trên màn hình (frame 030):
   - `name` = `{{$('Webhook').item.json.body.name}}`
   - `phone` = `{{ $json.body.phone }}`

### 6.5 Chuyển sang Production URL [08:04–08:44]

- Giảng viên "xếp lại" (đóng panel/lưu), vào Webhook, **lấy lại link Production URL** và copy (frame 031 [08:16]: tab Production URL, nhãn "Click to copy webhook URL"); dán vào API Tester, đổi giá trị `name`, bấm **Gửi** → 200 OK, "Workflow was started" (frame 032 [08:32]) [08:09–08:36].
- Xem kết quả ở tab **Executions** (lịch sử): giá trị `name` mới hiện ra đúng — "đây là hoạt động của node Webhook" [08:32–08:44].
- Canvas sau đó: **Webhook → Edit Fields** (1 item), workflow **Active** (frame 033, 037).

## 7. Chốt bài [10:04–11:41]

- Giảng viên điền mô tả vào mindmap cho 3 nhóm (xem mục 2) [10:05–10:50; frame 038].
- Nhấn mạnh phần cơ bản này phải "rất rất chắc" vì là **tiền đề** để xây dựng workflow [11:10–11:26].

## 8. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức n8n | Kết luận |
|---|---|---|
| Trigger node là node khởi động workflow; nhận biết bằng đầu tròn/tia sét [00:21–01:35] | Trang Triggers: "A trigger node is a special node responsible for executing the workflow in response to certain conditions. All production workflows need at least one trigger" | **Khớp** (ý nghĩa). Cách nhận biết bằng hình dạng là quan sát giao diện, tài liệu không nêu |
| 3 nhóm: App trigger / đặt lịch / Webhook [01:35–02:59, mindmap frame 038] | Danh sách trigger có thêm Manual Trigger, Form Trigger, Execute Sub-workflow Trigger, Chat Trigger, Error Trigger… (panel video cũng liệt kê, frame 003) | **Khớp nhưng chưa đủ** — video chỉ giảng 3 nhóm; **bổ sung** các trigger còn lại ở mục dưới |
| App trigger: ví dụ Gmail Trigger, "khi Gmail đến" [01:03–01:13] | Gmail Trigger: "can start a workflow based on events in Gmail"; cần credential Google | **Khớp**; **bổ sung**: cần credential (dấu ⚠ trên node ở frame 005 [INFERENCE] do chưa gắn) |
| Schedule Trigger: giây/phút…/Custom (Cron) [01:58–02:17] | Trigger Interval gồm **Seconds, Minutes, Hours, Days, Weeks, Months, Custom (Cron)**; Seconds → "Seconds Between Triggers" (ví dụ `30` = mỗi 30 giây); có thể thêm nhiều **Trigger Rules**; giống Cron của Unix | **Khớp** |
| Schedule chạy sau khi bật workflow (toggle Active) [09:00–09:58] | "You must publish the workflow … save and publish"; node dùng múi giờ workflow/instance; từ n8n 2.45.0 Seconds/Minutes chạy đều đặn tính từ lúc publish, không bám mốc đồng hồ | **Khớp về bản chất**; **bổ sung**: tài liệu hiện nói "publish", UI trong video là toggle **Active** + **Save** (khác phiên bản) và Schedule phụ thuộc múi giờ — video không đề cập |
| Webhook nhận dữ liệu từ hệ thống ngoài khi có sự kiện [02:52–05:09] | Webhook "can receive data from apps and services when an event occurs"; dùng khi dịch vụ không có app trigger riêng | **Khớp** (đúng cả ý "ứng dụng không có node kết nối riêng" ở mindmap [frame 038]) |
| Test URL vs Production URL; bấm Listen for test event rồi mới gửi [06:46–07:03, 08:09–08:36] | Test: đăng ký khi **Listen for Test Event** / Execute workflow, hiện dữ liệu trong editor, test webhook **hoạt động 120 giây**; Production: đăng ký khi publish, **không hiện dữ liệu trong editor** → xem ở tab **Executions** | **Khớp**. **Bổ sung**: giới hạn 120 giây của Test; video không nhắc |
| HTTP Method GET → POST [03:07, 05:00] | Hỗ trợ DELETE, GET, HEAD, PATCH, POST, PUT | **Khớp**. Giảng viên nói hệ thống thật "thường POST" — phù hợp thực tế nhưng tài liệu không quy định |
| Respond = Immediately; phản hồi "Workflow was started" [03:24–03:38; frame 014] | **Immediately**: trả mã phản hồi và thông điệp "Workflow got started" | **Khớp về hành vi**; ⚠ chữ hiển thị trên màn hình là "was started", tài liệu ghi "got started" (khác chữ, có thể khác phiên bản) |
| Authentication: None [frame 012] | Webhook hỗ trợ Basic auth, Header auth, JWT auth, None | **Khớp**; **bổ sung** — video để `None`, không nói tới bảo mật URL |
| Path sinh ngẫu nhiên [frame 012] | Mặc định "randomly generated webhook URL path", có thể tự đặt path | **Khớp** |
| Lấy dữ liệu webhook ở `body`: `$('Webhook').item.json.body.name` [07:18–08:04; frame 030] | Dữ liệu webhook gồm headers/params/query/body (xác nhận bằng màn hình frame 029); cú pháp `$('node').item.json` và `$json` đã đối chiếu ở Bài 07 | **Khớp** (xác nhận bằng màn hình) |
| Pin data để dùng cho các bước sau [07:09–07:15] | Data pinning: lưu dữ liệu test và dùng lại thay vì lấy mới; **chỉ dùng khi phát triển**, không có trong production execution | **Khớp**; **bổ sung**: chỉ để dev |
| Panel liệt kê Trigger manually, form, execute workflow, chat, other ways [00:50; frame 003] | **Manual Trigger**: chạy workflow bằng nút Execute Workflow, dùng để test hoặc khi không muốn chạy tự động. **n8n Form Trigger**: bắt đầu khi người dùng submit form, node tự sinh trang form; có Test URL. **Execute Sub-workflow Trigger**: bắt đầu workflow khi workflow khác gọi, phải là node đầu tiên. **Chat Trigger**: cho workflow AI/chatbot, bắt buộc nối agent/chain; mỗi tin nhắn = 1 execution. **Error Trigger**: tạo error workflow chạy khi workflow liên kết bị lỗi (cài ở Settings → Error workflow) | **Bổ sung** — video không giảng các node này; ghi để đầy đủ nhóm Trigger |
| Nút **Docs** trong mỗi node để xem hướng dẫn [02:18–02:28] | Tài liệu node có sẵn trên docs.n8n.io (link ở panel trỏ tới trang `scheduletrigger`) | **Khớp** |

Nguồn:
- [Trigger nodes (tổng quan)](https://docs.n8n.io/integrations/builtin/trigger-nodes/) (HTTP 200)
- [Schedule Trigger](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.scheduletrigger/) (HTTP 200)
- [Webhook](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/) (HTTP 200)
- [Webhook — workflow development (Test/Production URL)](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/workflow-development/) (HTTP 200)
- [Manual Trigger](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.manualworkflowtrigger/) (HTTP 200)
- [n8n Form Trigger](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.formtrigger/) (HTTP 200)
- [Execute Sub-workflow Trigger](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.executeworkflowtrigger/) (HTTP 200)
- [Chat Trigger](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-langchain.chattrigger/) (HTTP 200)
- [Error Trigger](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.errortrigger/) (HTTP 200)
- [Gmail Trigger](https://docs.n8n.io/integrations/builtin/trigger-nodes/n8n-nodes-base.gmailtrigger/) (HTTP 200)
- [Data pinning / Pin and mock data](https://docs.n8n.io/data/data-pinning/) (HTTP 200)

## 9. Nội dung xác nhận hoặc bổ sung từ màn hình

- Tên node trên canvas: **When clicking 'Test workflow'**, **Gmail Trigger** (nhãn phụ "Gmail Trigger"), **Code**, **Schedule Trigger**, **Webhook**, **Edit Fields** (nhãn phụ "manual"), **Edit Fields1** (frame 005, 011, 033, 036).
- Panel Schedule Trigger: **Parameters / Settings / Docs**, nút **Test step**; OUTPUT chưa chạy: "Execute this node to view data or set mock data"; ô **Seconds Between Triggers** có dấu ❓ gợi ý (frame 034).
- Panel Webhook: nút **Listen for test event**; tab **Test URL / Production URL**; **HTTP Method / Path / Authentication / Respond / Options**; OUTPUT sau khi nhận: bảng **headers / params / query / body / webhookUrl**, thanh "This data is pinned. Unpin" (frame 029).
- Thông báo lỗi dạng toast **"Problem activating workflow — Please resolve outstanding issues before you activate it"** xuất hiện nhiều lần ở góc dưới phải (frame 013, 016, 018–020, 022–024) trong khi nút trên cùng vẫn hiển thị **Active** ở một số frame — giảng viên không giải thích (xem mục 10).
- Canvas hiển thị nhãn "GET"/"POST" cạnh đầu ra node Webhook theo HTTP Method đã chọn (frame 011, 020).
- Ở INPUT của Edit Fields (frame 030) hiện thêm các trường header của request (host, user-agent, content-type…) và `executionMode`: `test`.
- Công cụ **API Tester**: không phải thành phần n8n — là trang web riêng của giảng viên (frame 014, 026–028, 032).
- **Không chép:** tên miền instance n8n (host trong URL), đường dẫn Path/UUID của webhook, giá trị `name`/`phone` trong Form-Data và trong bảng body/Edit Fields, các header chứa domain nguồn gửi (origin/referer), tên tài khoản/workspace hiển thị ở góc dưới trái n8n, giá trị `name` đổi ở lần gửi production.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 10. Điểm đã xác minh / cần xem lại

- ASR: "nốt/nốt trigger" = node/trigger node; "gục follow/cuộc follow/Google Flow" = workflow; "tấm nào/l8n" = n8n; "Ad Trigger/Ađiger" = Add Trigger; "quép húc/webhub/pháp" = webhook; "azure charm" ≈ Schedule Trigger [01:55]; "Ét/nốt set" = Edit Fields (Set) [05:24]; "Product URL / Productu URL" = **Production URL** [08:09]; "Listen for test event" bị ASR đọc "Lesson for test event" [06:57]; "pin" = Pin data; "QLBH" = quản lý bán hàng; "cái cuộc follow test" = workflow test.
- ⚠ [02:08–02:15] giảng viên nói "30 phút / 5 phút" và "Custom" rời rạc; chỉ **Seconds = 30** và **Custom (Cron)** có trên màn hình (frame 008, 009) — chưa xác nhận giảng viên chọn mức "Minutes" nào.
- ⚠ [00:42–01:03] đoạn liệt kê "các loại trigger" bị ASR vỡ (chỉ thấy "Add Trigger", "On app event"); các mục form/chat/execute workflow/other ways chỉ xác nhận qua frame 003 [00:50].
- ⚠ Toast "Problem activating workflow …" cùng lúc toggle hiện **Active** (frame 013, 016, 020…): [INFERENCE] lỗi kích hoạt xuất phát từ node khác trong workflow tại thời điểm bấm (ví dụ Gmail Trigger chưa có credential, frame 005), sau đó workflow Active được; video không giải thích.
- ⚠ [03:07–03:38] giảng viên nói "đặt vào link này" khi chọn GET; URL ở frame 014 dạng `/webhook/…` (Production) chứ không phải `/webhook-test/…` — [INFERENCE] vì workflow đang Active nên gọi được Production URL ngay.
- ⚠ [03:48–05:14] đoạn giải thích webhook/QLBH bị ASR vỡ ("đèo bắn" = "nó bắn"; "cái lý hiệu về cái pháp này" ≈ "bắn dữ liệu về cái webhook này") — ý chính xác nhận qua sơ đồ mindmap (frame 017).
- ⚠ [08:49–09:00] giảng viên nói "10 giây", sau đó "à phải 10 giây không nhỉ" rồi tự xác nhận qua Executions [09:29–09:58]; "4 năm" [09:43] là ASR lẫn khi đọc giờ-phút-giây.
- ⚠ [10:50–11:10] đoạn đọc mô tả mindmap cho Webhook ("nhận dữ liệu từ các ứng dụng khác không có node kết nối trong …") bị ASR cắt; nội dung đầy đủ lấy từ frame 038.
- `[INFERENCE]` Dấu ⚠ trên node Gmail Trigger (frame 005, 011) là thiếu credential; video không xác nhận.
- `[INFERENCE]` Giảng viên không dạy Manual / Form / Execute Workflow / Chat / Error Trigger trong bài này; thông tin về các node đó chỉ lấy từ frame 003 và tài liệu n8n.
