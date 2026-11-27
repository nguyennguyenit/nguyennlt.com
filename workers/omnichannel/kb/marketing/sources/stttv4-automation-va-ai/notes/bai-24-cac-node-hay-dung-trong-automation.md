# Bài 24 — STTTv4: Các node hay dùng trong automation

> Nguồn: `videos/Bài 24 STTTv4 – Các node hay dùng trong automation.mp4` (19:44). Transcript: `transcripts/bai-24.md`. Ảnh màn hình: `frames/bai-24/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của công cụ (n8n, Zalo OA/ZNS, Meta), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.

## 1. Tóm tắt

- Bài tiếp nối bài 23: giải thích **node là gì** và **danh mục các node hay dùng** trong n8n, để người mới đỡ ngợp vì thuật ngữ/tiếng Anh [00:03–00:49].
- **Node** (theo giảng viên): mỗi khối bạn tạo ra khi bấm dấu cộng trên cửa sổ làm việc (canvas) đều là 1 node; dùng vài hôm là quen [01:01–02:18].
- 5 nhóm node trong mind map: **App**, **Data transformation**, **Flow**, **Core**, **Trigger** [02:33–02:46].
  - **App**: node theo từng ứng dụng/nền tảng (Gmail, Telegram, Google Sheet, Microsoft 365, Shopify, WooCommerce, ChatGPT/AI…) [03:13–04:24].
  - **Data transformation**: **Code** (JavaScript/Python) và **Set** (đặt giá trị cho biến/field) [04:41–06:32].
  - **Flow**: **Filter**, **If / Switch**, **Loop**, **Merge**, kèm **Wait** và một số node ít dùng (gọi workflow khác…) [06:43–12:25].
  - **Core**: **Code**, **HTTP Request**, **Webhook / Respond to Webhook**, **Wait** [12:25–14:14].
  - **Trigger**: node bắt đầu workflow — Gmail, Telegram, Sheet, Shopify, Facebook, WooCommerce và **Schedule Trigger** [14:14–19:08].
- Phân biệt then chốt (theo giảng viên): **Filter** = "cái phễu", chỉ 1 đường ra; **If** = 2 đường (đúng/sai); **Switch** = nhiều nhánh; **Webhook** = nhận dữ liệu real-time do hệ thống khác bắn tới; **HTTP Request (GET)** = chủ động quét/đọc dữ liệu theo chu kỳ [06:48–08:10, 10:19–10:49, 13:01–13:45].
- **Đối chiếu n8n**: các phân biệt Filter/If/Switch, Webhook/HTTP Request, Schedule Trigger **khớp** tài liệu chính thức. **Cần chỉnh**: (1) Loop — n8n **tự lặp qua mọi item**, không cần Loop để ghi 500–1000 dòng; (2) Python trong Code node — thay đổi theo phiên bản (Pyodide bị gỡ từ n8n 2.0); (3) "Merge: output 1 và output 2" thực ra là **Input 1 / Input 2** (mục 6).

## 2. Mind map "Các node hay dùng trong n8n" (frame 008–009, 026, chép nguyên văn)

Nhánh "Các node hay dùng trong n8n (31)" ở bài 23 nay được mở ra (31 là số nhánh con khi đang thu gọn). Chữ trên màn hình giữ nguyên, kể cả lỗi chính tả "tranformation".

```mermaid
flowchart LR
  R["Các node hay dùng trong n8n"] --> APP["App"]
  R --> DT["Data tranformation"]
  R --> FL["Flow"]
  R --> CO["Core"]
  R --> TR["Trigger"]
  DT --> DT1["Code"]
  DT --> DT2["Set"]
  FL --> F1["Filter"]
  F1 -->|"lọc theo điều kiện"| F1d["lọc theo điều kiện"]
  FL --> F2["IF/ Switch"]
  F2 -->|"rẽ nhánh theo điều kiện"| F2d["rẽ nhánh theo điều kiện"]
  FL --> F3["Loop"]
  F3 -->|"lặp"| F3d["lặp"]
  FL --> F4["Merge"]
  F4 -->|"gộp"| F4d["gộp"]
  CO --> C1["Code"]
  C1 -->|"mô tả"| C1d["javascripts, python"]
  CO --> C2["Http request"]
  C2 -->|"mô tả"| C2d["get, post, put, del ..."]
  CO --> C3["Webhook/ respond to webhook"]
  C3 -->|"mô tả"| C3d["nhận sự kiện"]
  CO --> C4["Wait"]
  C4 -->|"mô tả"| C4d["chờ"]
  TR --> T1["Một số app hay dùng"]
  TR --> T2["Schedule Trigger"]
  T1 --> T1a["Gmail"]
  T1 --> T1b["Telegram"]
  T1 --> T1c["Sheet"]
  T1 --> T1d["Shopify"]
  T1 --> T1e["Facebook"]
  T1 --> T1f["Woocommerce"]
```

Lưu ý: nhánh "App" không có nhánh con trên mind map; các app được giảng viên kể miệng [03:13–04:24].

### Bảng tóm tắt mind map

| Nhóm | Node | Mô tả trên màn hình | Giờ giảng |
|---|---|---|---|
| App | (không có nhánh con) | — | [03:13–04:41] |
| Data tranformation | Code | — | [04:48–05:37] |
| Data tranformation | Set | — | [05:37–06:43] |
| Flow | Filter | lọc theo điều kiện | [06:48–07:14] |
| Flow | IF/ Switch | rẽ nhánh theo điều kiện | [07:14–08:15, 10:08–10:57] |
| Flow | Loop | lặp | [08:30–09:25] |
| Flow | Merge | gộp | [09:32–10:08] |
| Core | Code | javascripts, python | [12:37] |
| Core | Http request | get, post, put, del ... | [12:40–13:01] |
| Core | Webhook/ respond to webhook | nhận sự kiện | [13:01–14:14] |
| Core | Wait | chờ | [11:36–12:20] (giảng cùng nhóm Flow) |
| Trigger | Một số app hay dùng: Gmail, Telegram, Sheet, Shopify, Facebook, Woocommerce | — | [14:19–18:35] |
| Trigger | Schedule Trigger | — | [18:38–19:08] |

## 3. Node là gì (theo giảng viên) [01:01–02:33] (frame 004–007)

- Thuật ngữ "node" quan trọng với người mới [01:01–01:09].
- Trong 1 workflow mới, cửa sổ làm việc là canvas; bấm **dấu cộng** (giữa canvas hoặc góc trên phải) thì bảng chọn bên phải sổ ra [01:12–01:24].
- Các mục trong bảng đó — kể cả khi bấm vào nhóm **On App event** — đều gọi là node; **mỗi thứ bạn tạo ra trên canvas là 1 node** [01:31–02:01].
- Dùng khoảng vài hôm là quen, "không khó" [02:08–02:18].

Bảng "What triggers this workflow?" trên màn hình khi workflow còn trống (frame 004; lặp lại ở frame 022, 024), chép nguyên văn:

| Tên hiển thị | Mô tả trên màn hình |
|---|---|
| On app event | Runs the flow when something happens in an app like Telegram, Notion or Airtable |
| On a schedule | Runs the flow every day, hour, or custom interval |
| On webhook call | Runs the flow when another app sends a webhook |
| On form submission | Runs the flow when an n8n generated webform is submitted |
| Manually | Runs the flow on clicking a button in n8n |
| When called by another workflow | Runs the flow when called by the Execute Workflow node from a different workflow |
| Other ways... | Runs the flow on workflow errors, file changes, etc. |

Phụ đề bảng: "A trigger is a step that starts your workflow" (frame 004).

## 4. Nhóm App và Data transformation [02:46–06:43]

### 4.1 App [03:13–04:41] (frame 012, 020)

- Đây là toàn bộ app/ứng dụng/platform mà n8n đang hỗ trợ [03:16–03:23].
- Hay dùng (theo giảng viên): **Gmail**, **Telegram**, **Google Sheet**, **Microsoft 365**, **Shopify**, **WooCommerce**; ngoài ra có các node về **ChatGPT/AI** (phần nâng cao hơn) [03:23–04:14].
- Màn hình tìm "s" liệt kê: S3, SSH, **Sort** ("Change items order"), Sendy, Slack, seven, Sekoia ("HTTP request"), SIGNL4, Splunk, Strapi, Strava, Stripe, **Switch** ("Route items depending on defined expression or rules"), Segment, Shopify (frame 012).
- Ví dụ node Gmail: **Triggers (1)** = "On Message Received"; **Actions (25)** (frame 020).

### 4.2 Data transformation [04:41–06:43]

Bảng "Data transformation" trên màn hình (frame 021, chép nguyên văn):

| Nhóm trong bảng | Node | Mô tả trên màn hình |
|---|---|---|
| Popular | Code | Run custom JavaScript or Python code |
| Popular | Date & Time | Manipulate date and time values |
| Popular | Edit Fields (Set) | Modify, add, or remove item fields |
| Add or remove items | Filter | Remove items matching a condition |
| Add or remove items | Limit | Restrict the number of items |
| Add or remove items | Remove Duplicates | Delete items with matching field values |
| Add or remove items | Split Out | Turn a list inside item(s) into separate items |
| Combine items | Aggregate | Combine a field from many items into a list in a single item |
| Combine items | Merge | Merges data of multiple streams once data from both is available |
| Combine items | Summarize | Sum, count, max, etc. across items |

**Code** [04:48–05:37] (frame 010–011):
- Theo giảng viên: cho chạy mã **JavaScript hoặc Python** để mở rộng chức năng; "mạnh hơn các công cụ khác ngoài thị trường" [04:56–05:21].
- Sẽ hướng dẫn cách dùng cho **người không biết code**; giảng viên nói mình cũng không biết code mà vẫn dùng bình thường [05:26–05:35].
- Cấu hình trên màn hình (frame 011): **Mode** = "Run Once for All Items"; **Language** = "JavaScript"; ô JavaScript có sẵn đoạn mẫu: comment "Loop over input items and add a new field called 'myNewField' to the JSON of each one", vòng `for (const item of $input.all())`, gán `item.json.myNewField = 1;`, `return $input.all();`. Gợi ý: "Type $ for a list of special vars/methods. Debug by using console.log() statements and viewing their output in the browser console."

**Set** [05:37–06:43] (frame 013):
- Theo giảng viên: đặt **giá trị cho tham số/biến** [05:46–06:06].
- Phần nâng cao sẽ hướng dẫn dùng Set để dựng workflow gọn, sạch, chạy ngắn hơn, dễ chia sẻ và dễ bảo trì/vận hành sau này [06:06–06:21].
- Trong thực tế **Set dùng khá nhiều**, **Code chỉ thỉnh thoảng** [06:32–06:43].
- Màn hình tên node là **Edit Fields** (frame 013): Mode = "Manual Mapping"; "Fields to Set": 1 field tên `name`, kiểu String, giá trị là tên giảng viên (dữ liệu demo); "Include Other Input Fields" = tắt; "Options: No properties" + nút "Add Option". (Không có dữ liệu đầu vào: "No input data yet".)

## 5. Nhóm Flow [06:43–12:25]

Bảng "Flow" trên màn hình (frame 005, 014–017, chép nguyên văn):

| Nhóm | Node | Mô tả trên màn hình |
|---|---|---|
| Popular | Filter | Remove items matching a condition |
| Popular | If | Route items to different branches (true/false) |
| Popular | Loop Over Items (Split in Batches) | Split data into batches and iterate over each batch |
| Popular | Merge | Merges data of multiple streams once data from both is available |
| Other | Compare Datasets | Compare two inputs for changes |
| Other | Execute Workflow | Helpers for calling other n8n workflows. Used for designing modular, microservice-like workflows. |
| Other | Stop and Error | Throw an error in the workflow |
| Other | Switch | Route items depending on defined expression or rules |
| Other | Wait | Wait before continue with execution |
| Other | Workflow | Triggers based on various lifecycle events, like when a workflow is activated |

### 5.1 Filter vs If [06:48–08:15] (frame 014)

- **Filter** (theo giảng viên): bộ lọc theo điều kiện; ví dụ lọc đơn hàng đang ở trạng thái "thành công" — đơn thỏa điều kiện thì đi tiếp [06:48–07:14].
- **If**: rẽ nhánh "nếu… thì…": tham số bằng A đi luồng này, bằng B đi luồng khác [07:14–07:41]. (ASR "Ip" = **If**.)
- Phân biệt: Filter như **cái phễu, chỉ 1 đường ra**; If ra **2 đường: đúng hoặc sai** [07:46–08:10].
- Màn hình demo: `Schedule/Test trigger → Filter → If`; nhãn nhánh sau Filter là **Kept**, If có 2 cổng **true** và **false** (frame 014).
- Chi tiết sẽ dạy ở phần workflow thực tế [08:15].

### 5.2 Loop [08:30–09:25]

- Theo giảng viên: rất hay nhưng **dở nếu không biết dùng — gây lặp dữ liệu và chậm** [08:30–08:51].
- Thường dùng khi **cào data**: ví dụ lấy 500–1000 đơn qua API từ hệ thống quản lý bán hàng, muốn ghi sang sheet/database khác thì "bắt buộc dùng Loop để chạy từng vòng, ghi từng dòng" [08:51–09:20].
- ⚠ Phần "bắt buộc dùng Loop" **không khớp tài liệu n8n** — xem mục 7.

### 5.3 Merge [09:32–10:08] (frame 016)

- Theo giảng viên: **gộp dữ liệu** từ "output 1 và output 2", ví dụ hình ảnh 2 nhánh sông nhập thành 1 (ngã ba sông) rồi chạy theo 1 hướng [09:39–09:54].
- Dùng ít hơn nhiều so với các node đã nêu [09:59–10:08].
- Màn hình (frame 016): node **Merge** có 2 cổng vào **Input 1** và **Input 2**, 1 cổng ra; nhãn dưới node: **append**.

### 5.4 Switch [10:08–10:57] (frame 016–017)

- Theo giảng viên: Switch và If **tương tự nhau** nhưng **Switch nhánh nhiều hơn**, If chỉ 2 nhánh [10:19–10:49]. Giảng viên **hay dùng If hơn Switch**; học viên quen cái nào dùng cái đó [10:51–11:00].
- Màn hình cấu hình Switch (frame 017): **Mode** = "Rules"; mục "Routing Rules" có nhiều khối điều kiện (dạng `value1` / "is equal to" / `value2`), mỗi khối có công tắc "Rename Output". Trên canvas node Switch có 4 cổng ra đánh số **0, 1, 2, 3** ("mode: Rules").

### 5.5 Các node ít dùng hơn [11:02–11:30]

- Node chuyển dữ liệu sang **workflow khác** để chạy (theo màn hình: **Execute Workflow**) [11:02–11:16].
- Node "tạo hàng chờ"; ASR đọc "cái Y này" ⚠ — theo ngữ cảnh là **Wait** [11:16–11:36].

### 5.6 Wait [11:36–12:25] (frame 018–019)

- Ví dụ: đặt **sau 5 giây**; dữ liệu vào node thì **delay 5 giây** rồi mới chạy tiếp [11:39–11:58]. (ASR "Wild"/"Y" = Wait.)
- Ứng dụng thực tế (theo giảng viên): gửi tin chăm sóc khách hàng, **vài ngày sau** lên lịch theo order; "cực kỳ mạnh nhưng không phải ai cũng biết làm"; sẽ có hướng dẫn riêng [12:01–12:25].
- Màn hình cấu hình (frame 018): **Resume** = "After Time Interval"; **Wait Amount** = `5,00`; **Wait Unit** = "Seconds". Demo canvas: `When clicking "Test workflow" → Wait → Edit Fields` (frame 019).

## 6. Nhóm Core [12:25–14:14]

Frame hiển thị phần này chủ yếu là mind map; các node Core không có bảng riêng trên màn hình ngoài **Code** (mục 4.2) và **Wait** (mục 5.6).

- **Code** — "tương tự đã giới thiệu" [12:37].
- **HTTP Request** (theo giảng viên): dùng để làm **API**: lấy, đọc, ghi, cập nhật, xóa dữ liệu từ hệ thống khác; hệ thống nào có API đều dùng node này [12:40–13:01]. Mind map ghi "get, post, put, del ...".
- **Webhook** (theo giảng viên): nơi **nhận dữ liệu từ đơn vị khác bắn vào**; ví dụ đơn hàng đổi trạng thái → đẩy sang n8n để chạy workflow; chạy **real-time** [13:01–13:32]. ASR "Webhub/web hút" = Webhook.
- Khác biệt với HTTP Request: HTTP Request dùng lệnh **GET** là **quét dữ liệu** theo chu kỳ (1, 2, 5, 10 phút…) [13:32–13:45].
- Hai node này "dùng khá nhiều" khi build automation [13:45–13:53].
- **Respond to Webhook**: ứng dụng khá nhiều, sẽ hướng dẫn chi tiết sau [13:53–14:14].

## 7. Nhóm Trigger [14:14–19:08]

### 7.1 Trigger là gì [14:14–15:26] (frame 020–022)

- Theo giảng viên: Trigger là node **không có dữ liệu đầu vào**, tự chạy khi nhận **sự kiện** từ bên ngoài; node thường có **2 đầu** (Input bên trái, Output bên phải), còn Trigger **chỉ có đầu ra** [14:50–15:26].
- Ví dụ Gmail: khi có tin nhắn đến địa chỉ Gmail của bạn [14:37–14:50].
- Màn hình canvas (frame 022, 024): 2 chuỗi — `Gmail Trigger → Code` (Gmail Trigger có dấu cảnh báo đỏ vì chưa gán credential) và `When clicking "Test workflow" → Wait → Edit Fields`; node bắt đầu có biểu tượng tia sét cam.

### 7.2 Dùng node nguyên bản hay node riêng của đối tác [15:26–16:35]

- Thị trường có nhiều đơn vị build sẵn trigger cho phần mềm quản lý bán hàng; dùng bình thường được [15:26–15:53].
- **Quan điểm giảng viên:** ưu tiên dùng **node nguyên bản/gốc**; từng thử dùng các node riêng của bên thứ ba thì **ảnh hưởng đến mặt dữ liệu, khó kiểm soát** vì n8n "bản chất open source"; học viên quen cái nào dùng cái đó [15:55–16:35]. (Về "open source": xem đối chiếu ở bài 23 — n8n là fair-code.)

### 7.3 Một số trigger app hay dùng [16:35–18:35] (frame 023)

| App | Giảng viên nói | Giờ |
|---|---|---|
| Gmail | Khi có 1 mail gửi đến địa chỉ Gmail của bạn | [16:43–16:50] |
| Telegram | **Channel Post** (có post trên channel), **On message** ⚠ ("on-map") = tin nhắn gửi đến channel/bot | [16:50–17:15] |
| Google Sheet | Có **3 trigger** (ví dụ cập nhật, tạo mới…) | [17:18–17:33] |
| Shopify | Khoảng **59 trigger**; giảng viên đang chạy Shopify bằng n8n và build workflow cho nó | [17:33–17:52] |
| WooCommerce | Chỉ nhắc tên | [17:52–17:56] |
| Facebook | **Facebook Trigger**, **Facebook Lead Ads Trigger** (dành cho người chạy quảng cáo lấy lead, như bất động sản), "rất nhiều cái liên quan Facebook" | [17:56–18:25] |

- Màn hình tìm "faceboo" trong "On app event" (frame 023): **Facebook Trigger**, **Facebook Lead Ads Trigger** (có biểu tượng tia sét); mục "Results in other categories": **Facebook Graph API**.
- Giảng viên sẽ **hướng dẫn cách tự tìm hiểu và dùng node mới**, không dập khuôn [18:19–18:38].

### 7.4 Schedule Trigger [18:38–19:20] (frame 024–026)

- Theo giảng viên: đặt lệnh theo thời gian, ví dụ **cứ ~30 giây chạy 1 lần**; phù hợp cho việc **quét dữ liệu**; dùng khá nhiều [18:41–19:08].
- Màn hình cấu hình (frame 025): **Trigger Rules → Trigger Interval** = "Seconds"; ô "Seconds Between Triggers" đang nhập `30` (chữ bị che một phần); cảnh báo: "This workflow will run on the schedule you define here once you activate it. For testing, you can also trigger it manually: by going back to the canvas and clicking 'test workflow'".
- Kết bài: chi tiết cách dùng từng node sẽ ở video sau [19:08–19:20].

## 8. Đối chiếu tài liệu chính thức (chuẩn)

Đã đối chiếu từng node bằng trang docs.n8n.io tương ứng (bản đọc trong phiên làm việc này).

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Node là mỗi khối tạo ra trên canvas; trigger là node khởi động workflow (không có đầu vào) | Glossary: "nodes are individual components that you compose to create workflows. Some nodes start workflows; others fetch, send, and process data, define flow control logic, or connect with external services"; trigger node "responsible for executing the workflow in response to certain conditions. All production workflows need at least one trigger" — [Key concept glossary](https://docs.n8n.io/key-concept-glossary.md) | **Khớp** |
| Code chạy JavaScript hoặc Python; Mode "Run Once for All Items" mặc định | [Code node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.code.md): 2 mode — "Run Once for All Items" (mặc định) và "Run Once for Each Item"; hỗ trợ JavaScript và Python. **Python:** bản Pyodide cũ "is removed from n8n 2.0"; Python native (task runners) có từ n8n 1.111.0, ổn định ở n8n 2, **chỉ hỗ trợ `_items`/`_item`** và cú pháp `item["json"]["field"]` | **Khớp chung**; Python **phụ thuộc phiên bản n8n** — kiểm tra bản đang dùng. Màn hình bài chỉ hiển thị JavaScript (frame 011) |
| Code "không cần biết code vẫn dùng được" | Không có trong tài liệu chính thức; Code node có mục "Use AI in the Code node" (không mô tả chi tiết trong trang) | Nhận định của giảng viên |
| Set = đặt giá trị cho biến | [Edit Fields (Set)](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.set.md): "set workflow data… new data as well as overwrite data that already exists"; Mode "Manual Mapping" hoặc "JSON Output" | **Khớp** (Set có thể đặt mới hoặc ghi đè field của item) |
| Filter = phễu, chỉ 1 đường | [Filter](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.filter.md): item đạt điều kiện được chuyển tiếp, không đạt thì **bị loại khỏi output** | **Khớp** |
| If = 2 nhánh đúng/sai | [If](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.if.md): "split a workflow conditionally based on comparison operations"; cần hơn 2 output thì dùng Switch | **Khớp** |
| Switch nhiều nhánh hơn If | [Switch](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.switch.md): "similar to the IF node, but supports multiple output routes"; Mode "Rules" hoặc "Expression"; có tuỳ chọn Fallback Output | **Khớp** |
| Loop **bắt buộc** để ghi 500–1000 đơn sang sheet/database, "chạy từng vòng ghi từng dòng" | [Loop](https://docs.n8n.io/build/flow-logic/loop.md): n8n "handles this repetitive processing automatically, meaning you don't need to specifically build loops"; node thường chạy **1 lần cho mỗi item**. [Loop Over Items](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.splitinbatches.md): "you often don't need the Loop Over Items node in your workflow". Cần Loop ở **một số ngoại lệ** (ví dụ HTTP Request khi API phân trang, một số thao tác insert/update DB), hoặc để chia batch tránh rate limit | **Chỉnh lại**: ghi nhiều dòng vào Google Sheet thường **không cần** Loop; Loop dùng khi nằm trong danh sách ngoại lệ hoặc cần chia batch/rate limit. Lời cảnh báo "gây lặp, chậm nếu dùng sai" — tài liệu chính thức cảnh báo vòng lặp vô hạn nếu điều kiện dừng không đúng (khi dùng reset) |
| Merge "gộp từ output 1 và output 2" | [Merge](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.merge.md): gộp dữ liệu từ nhiều **input** khi dữ liệu mọi input đã sẵn sàng; các mode Append, Combine, SQL Query, Choose Branch; từ n8n 1.49.0 hỗ trợ >2 input | **Chỉnh thuật ngữ**: là **Input 1 / Input 2** (khớp màn hình, frame 016), 1 output; mặc định trên màn hình là Append ("append") |
| Wait: delay 5 giây rồi chạy tiếp; dùng chờ vài ngày | [Wait](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.wait.md): Resume "After Time Interval" (Seconds/Minutes/Hours/Days), "At Specified Time", "On Webhook Call", "On Form Submitted"; chờ <65 giây thì không offload execution xuống database; dùng giờ **server n8n** | **Khớp**; thêm: Wait còn có chế độ hẹn giờ cụ thể và chờ webhook/form. "Hàng chờ" của giảng viên = tạm dừng execution |
| HTTP Request = làm API: đọc/ghi/cập nhật/xóa; mind map "get, post, put, del" | [HTTP Request](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest.md): gọi REST API của "any app or service"; Method: DELETE, GET, HEAD, OPTIONS, PATCH, POST, PUT | **Khớp**; thêm PATCH/HEAD/OPTIONS |
| HTTP Request (GET) = "quét dữ liệu" theo khoảng 1–10 phút | Bản thân HTTP Request **không tự lặp theo lịch** — cần trigger khởi động (ví dụ Schedule Trigger) | **Bổ sung**: quét định kỳ = Schedule Trigger + HTTP Request; (chi tiết chu kỳ là cách làm của giảng viên) |
| Webhook = nhận dữ liệu từ hệ thống khác bắn vào, real-time | [Webhook](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook.md): trigger node tạo webhook để nhận dữ liệu "when an event occurs"; có **Test URL** và **Production URL** (production đăng ký khi **publish** workflow); hỗ trợ auth Basic/Header/JWT, IP allowlist; payload tối đa 16MB | **Khớp** (từ "real-time" là cách nói của giảng viên, tài liệu không dùng). Bổ sung: nên bật auth/IP allowlist |
| Respond to Webhook | [Respond to Webhook](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.respondtowebhook.md): kiểm soát phản hồi cho webhook; phải đặt **Respond** của node Webhook = "Using 'Respond to Webhook' Node"; chỉ chạy 1 lần với item đầu tiên | **Khớp** (bài chỉ nhắc tên) |
| Schedule Trigger: "cứ 30 giây chạy 1 lần" | [Schedule Trigger](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.scheduletrigger.md): Trigger Interval gồm Seconds, Minutes, Hours, Days, Weeks, Months, Custom (Cron); "Seconds Between Triggers" ví dụ 30; **phải lưu và publish** workflow; dùng timezone của workflow/instance | **Khớp**; màn hình bài ghi "activate", tài liệu hiện tại ghi "publish" (khác phiên bản giao diện) |
| Gmail Trigger: khi có mail đến | [Gmail Trigger](https://docs.n8n.io/integrations/builtin/trigger-nodes/n8n-nodes-base.gmailtrigger.md): event **Message Received**, kích hoạt theo **Poll Time** (không tức thời); mặc định chỉ email chưa đọc, tối đa 10 email/lần poll (tối đa 50) | **Khớp**, bổ sung: là **polling**, có độ trễ theo chu kỳ poll |
| Telegram: Channel Post, tin nhắn đến | [Telegram Trigger](https://docs.n8n.io/integrations/builtin/trigger-nodes/n8n-nodes-base.telegramtrigger.md): events gồm **Channel Post**, **Message**, Edited Message, Callback Query… | **Khớp** (tên "On message" ⚠ ASR chưa chắc; tài liệu ghi event là **Message**) |
| Google Sheet có 3 trigger | [Google Sheets Trigger](https://docs.n8n.io/integrations/builtin/trigger-nodes/n8n-nodes-base.googlesheetstrigger.md): events **Row added**, **Row updated**, **Row added or updated** | **Khớp** (3 event) |
| Shopify "khoảng 59 trigger" | [Shopify Trigger](https://docs.n8n.io/integrations/builtin/trigger-nodes/n8n-nodes-base.shopifytrigger.md): trang tài liệu **không liệt kê số lượng/danh sách event** | **Chưa xác minh** con số 59 (chỉ là lời giảng viên) |
| WooCommerce có trigger | Có trang "WooCommerce Trigger" trong chỉ mục [llms.txt](https://docs.n8n.io/llms.txt) (không đọc chi tiết trong phiên này) | Tồn tại; chi tiết chưa đối chiếu |
| Facebook Trigger và Facebook Lead Ads Trigger | [Facebook Trigger](https://docs.n8n.io/integrations/builtin/trigger-nodes/n8n-nodes-base.facebooktrigger.md) (nhiều object: Page, User, Instagram, Ad Account…); [Facebook Lead Ads Trigger](https://docs.n8n.io/integrations/builtin/trigger-nodes/n8n-nodes-base.facebookleadadstrigger.md) (event **New lead**). Lead Ads chỉ cho đăng ký **1 webhook mỗi app** nên test URL và production URL ghi đè lẫn nhau | **Khớp**; bổ sung lưu ý khi test workflow đang chạy production |
| Ưu tiên node nguyên bản; "bản chất open source nên khó kiểm soát node riêng" | Về giấy phép: n8n là fair-code / Sustainable Use License, không tự nhận open source (xem bảng đối chiếu bài 23). Community node là node cộng đồng cài thêm — [Key concept glossary](https://docs.n8n.io/key-concept-glossary.md) | Quan điểm kỹ thuật của giảng viên; thuật ngữ "open source" **không chính xác** như bài 23 |
| "Mua tài khoản host của giảng viên" (từ bài 23) | Xem đối chiếu Sustainable Use License ở bài 23 | Lưu ý đã nêu ở bài 23; bài 24 chỉ nhắc tạo tài khoản **Trial** trên n8n.io [00:25] |

## 9. Nội dung xác nhận hoặc bổ sung từ màn hình

- Mind map Lark (workspace "SiliconZ Company", tài liệu "Khóa học n8n cơ bản") — nhánh "Các node hay dùng trong n8n" chỉ có trên màn hình (frame 001, 003, 008–009, 026).
- Trang chủ n8n.io (frame 002): "Secure, AI-native workflow automation — The world's most popular workflow automation platform for technical teams"; nút "Get started for free" / "Talk to sales".
- Giao diện n8n ở workflow tên "My workflow 54" (trạng thái Inactive); thanh bên trái có các biểu tượng (frame 004).
- Các bảng node (Trigger, Flow, Data transformation) và cấu hình Code, Edit Fields, Switch, Wait, Schedule Trigger như ở các mục trên chỉ có trên màn hình.
- **Bí mật/dữ liệu nhạy cảm:** miệng giảng viên nhắc **một host n8n riêng** có tên miền riêng [00:32] (tên miền không nghe rõ, không ghi vào note); credential, API key, URL webhook, email đều **không xuất hiện** hoặc không được chép lại. Trên canvas, Gmail Trigger chưa gán credential (dấu cảnh báo đỏ). Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 10. Điểm đã xác minh / cần xem lại

- "N88N", "nở tấm n", "tấm nòi", "L8N", "N8N" = **n8n**; "hot" = host; "tấm nòi.io" = n8n.io [00:25].
- "nốt", "nút", "Note" = **node**; "On App" = "On app event".
- "Ip", "Ipgen" [07:35] = **If**; "Wild", "Y" [11:16, 11:39] = **Wait**; "Webhub", "web hút" = **Webhook**.
- "Google Follow" [06:56, 07:08] ⚠, "gục flow" [11:09, 11:30], "cuộc follow" [06:06, 19:08] = **workflow** (theo ngữ cảnh).
- "Data tranformation" là chính tả **trên màn hình** (thiếu chữ "s"), giữ nguyên.
- "Ghét đơn hàng" [09:00] = **lấy/kéo đơn hàng**; "cào data" = lấy dữ liệu hàng loạt.
- "on-map" [17:07] ⚠ — theo ngữ cảnh là sự kiện **tin nhắn gửi đến** Telegram (tài liệu: **Message**).
- Dòng [16:50] "telegram là khi có 1 mail gửi đến địa chỉ gmail" ⚠ — lặp nhầm nội dung Gmail; ý đúng là Telegram (tin nhắn/channel post).
- "Sheet… upload" [17:27] ⚠ — có thể là **update** (tài liệu: Row updated).
- "Shopify tầm 59 Trigger" [17:33] ⚠ — con số nghe qua ASR, chưa kiểm chứng với tài liệu.
- "cái Y này" [11:16] ⚠ — chỉ suy ra là Wait từ ngữ cảnh.
- Frame hiển thị node/menu ở 01:46–02:10 (frame 004–007) có Schedule Trigger, If, bảng Flow — không khớp chính xác lời giảng ở các phút đó (đang giải thích khái niệm node); ⚠ có thể được dựng trước/sau trong lúc quay, nên chỉ dùng làm minh hoạ.
- Phần Python trong Code: lời giảng nói chung; trên màn hình chỉ chọn JavaScript ⚠ — kiểm tra phiên bản n8n (Pyodide bị gỡ từ n8n 2.0).
- Con số "59 trigger Shopify" và **"Loop bắt buộc để ghi nhiều dòng"** là các điểm cần lưu ý nhất so với tài liệu chính thức.
