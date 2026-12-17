# Bài 11 — DMT: Các node cơ bản hay dùng với n8n — Logic Nodes

> Nguồn: `videos/Bài 11 DMT – Các node cơ bản hay dùng với n8n – Logic Nodes.mp4` (11:43). Transcript: `transcripts/bai-11.md`. Ảnh màn hình: `frames/bai-11/` (44 khung hình: mindmap, panel "Flow", cấu hình IF/Switch/Merge/Wait, canvas và lịch sử Executions của n8n cloud).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / lời giảng khác màn hình hoặc tài liệu, cần xem lại. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **n8n**, **lấy tài liệu n8n làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 08](bai-08-cac-node-co-ban-hay-dung-voi-n8n-trigger-nodes.md) (Webhook trigger dùng làm đầu vào demo), [Bài 09](bai-09-cac-node-co-ban-hay-dung-voi-n8n-data-processing-nodes.md) (Edit Fields/Set), [Bài 10](bai-10-cac-node-co-ban-hay-dung-voi-n8n-integration-nodes.md) (mindmap các nhóm node).

## 1. Tóm tắt

- **Logic nodes** = nhóm node "kiểm soát dữ liệu, rẽ nhánh, tạm dừng, hợp nhất" (nguyên văn trên mindmap) [00:03–00:36]. Theo giảng viên gồm **IF**, **Switch**, **Merge**, **Wait** (+ nhắc **Stop**) [00:40–01:05; 10:29–10:45].
- **IF**: so sánh điều kiện, chỉ ra hai nhánh **true / false** ("nếu thì") [01:36–01:47; 03:01–03:07]. Demo: `{{ $json.number }}` **is equal to** `1133` → chạy nhánh true; đổi `1000` → nhánh false; gửi lại webhook với `1000` → nhánh true [02:27–03:59].
- **Switch** (mode **Rules**): nhiều rule `{{ $json.number }}` **is equal to** `0` / `100` / `1000` / `1133` → 4 output đánh số 0–3; gửi `0` chạy output đầu, gửi `1000` chạy output thứ 3 [04:19–07:12].
- **Merge**: gộp hai luồng dữ liệu thành một; mode **Append**, **Number of Inputs**; theo giảng viên **ít dùng hơn IF và Switch** [07:52–08:28].
- **Wait**: dừng workflow một khoảng thời gian (**Resume: After Time Interval**, **Wait Amount**, **Wait Unit: Seconds**), demo 5 giây rồi 10 giây; công dụng thực tế: giãn cách gửi mail/ghi API để tránh quá tải hệ thống bên kia [08:30–11:33].
- Giảng viên nhắc thêm **Filter** ("ít dùng") [01:12–01:25] và **Stop** (dừng workflow) [10:29–10:45] nhưng không demo; panel **Flow** trên màn hình còn có **Stop and Error** ("Throw an error in the workflow") [01:36].

```mermaid
flowchart LR
  L["Logic Nodes: kiểm soát dữ liệu, rẽ nhánh, tạm dừng, hợp nhất."]
  L --> IF["IF: rẽ nhánh (nếu thì)"]
  L --> SW["Switch: phân nhiều luồng"]
  L --> MG["Merge: gộp"]
  L --> WT["Wait: chờ"]
  L -.->|"nhắc, không demo"| ST["Stop / Filter"]
  IF -->|"true"| T1["Edit Fields1"]
  IF -->|"false"| F1["Edit Fields2"]
  SW -->|"output 0..3"| E["Edit Fields1..4"]
  WT -->|"After Time Interval: 5 s / 10 s"| N["Edit Fields1"]
```

## 2. Mindmap Logic Nodes [00:03–00:36; 10:00–10:38] (frame 001, 004, 042)

- Nhánh "Các node cơ bản hay dùng với n8n - Logic Nodes" được gõ nội dung: `kiểm soát dữ liệu, rẽ nhánh, tạm dừng, hợp nhất.` [00:22–00:36].
- Bốn con: `IF`, `Switch`, `Merge`, `Wait` (frame 004, ~01:12); cuối bài thêm mô tả: `IF — rẽ nhánh (nếu thì`, `Switch — phân nhiều luồng`, `Merge — gộp`, `Wait — chờ` (frame 042) [09:56–10:38]. Mô tả "rẽ nhánh (nếu thì" trên màn hình bị thiếu dấu `)`.
- Theo giảng viên nói lại khi tổng kết: IF để rẽ nhánh "nếu thì"; Switch "phân nhiều luồng"; Merge "để gộp"; Wait để chờ [09:56–10:26; 10:49–10:54].

## 3. Panel "Flow" và các node logic [00:48–01:36; 04:08–04:19] (frame 005, 017, 034)

- Danh sách node nhóm **Flow** (nguyên văn): **Popular**: `Filter` (Remove items matching a condition), `If` (Route items to different branches (true/false)), `Loop Over Items (Split in Batches)` (Split data into batches and iterate over each batch), `Merge` (Merges data of multiple streams once data from both is available). **Other**: `Compare Datasets`, `Execute Workflow`, `Stop and Error` (Throw an error in the workflow), `Switch` (Route items depending on defined expression or rules), `Wait` (Wait before continue with execution) [01:36].
- Theo giảng viên: "mình sẽ đưa hết nó ra đây"; thêm **Filter** (lọc) — "nốt này ít dùng nhưng mọi người dùng cũng được"; sẽ giới thiệu các node cơ bản [01:12–01:27].

## 4. IF [01:27–04:12] (frame 006–016)

- Theo giảng viên: IF thuộc dạng "đúng thì như thế nào, sai thì như thế nào" — "nếu thì" [01:36–01:48].
- Đầu vào demo: từ Webhook → **Edit Fields** (input hiển thị trường `name`, `email`, `number`; `number` = `1133`) [01:51–02:00] (frame 008).
- Cấu hình (frame 008, ~02:36), nguyên văn: **Conditions**: `{{ $json.number }}` — `is equal to` — `1133`; **Convert types where required** (tắt); **Options**: "No properties", nút **Add option**; có nút **Add condition**; tab **Parameters / Settings / Docs**; **Test step** [02:00–02:36].
- Theo giảng viên: kiểu dữ liệu là số, trong dropdown có nhiều phép so sánh — tồn tại, không tồn tại, bằng, không bằng, lớn, nhỏ… "rất nhiều" [02:05–02:25].
- Kết quả: node IF có hai output `true` và `false` (frame 009, ~02:44). Với `1133`: chạy nhánh true ("nhánh tree" theo ASR) [02:36–02:42]; đổi sang `1000`: chạy nhánh **false** ("False Branch (1 item)", "No output data in this branch" ở True Branch — frame 010, ~02:50) [02:46–02:54].
- Theo giảng viên: tạo thêm vài node Set "vô tri vô nghĩa" để thấy rõ luồng chạy; IF = "một node so sánh điều kiện… chỉ đúng hoặc sai thôi": đúng chạy nhánh trên, sai chạy nhánh dưới [02:55–03:10]. Canvas: If → `Edit Fields1` (true), `Edit Fields2` (false) (frame 012).
- Xem lại bằng tab **Executions**: lần chạy mới nhất đi nhánh **false** (hiện `Edit Fields2` có dấu tick) vì `1133` không bằng giá trị so sánh `1000` [03:10–03:38] (frame 013–014).
- Đổi lại điều kiện/dữ liệu thành `1000` cho hai bên bằng nhau, chạy lại → nhánh true ("1.000 thì bằng 1.000") [03:40–03:59]; kết luận: IF là điều kiện so sánh "nếu… thì" [03:59–04:07].

## 5. Switch [04:08–07:50] (frame 017–031)

- Theo giảng viên: Switch là node cho **điều kiện nhiều hơn**, "có rất rất nhiều điều kiện khác nhau" [04:12–04:24].
- Cấu hình (frame 018–021), nguyên văn: **Mode**: `Rules`; **Routing Rules**: mỗi rule có `{{ $json.number }}` — `is equal to` — giá trị, kèm công tắc **Rename Output**; nút **Add Routing Rule**; **Convert types where required** (tắt); **Options**: "No properties" + **Add option**; có Test step, Settings, Docs [04:24–05:30].
- Các rule trên màn hình: `0` → `100` → `1000` → `1133` (bốn rule, bốn output) (frame 020–021) [04:24–05:23].
- Dropdown phép so sánh (frame 021, ~05:24), nguyên văn nhóm kiểu: `String`, `Number`, `Date & Time`, `Boolean`, `Array`, `Object`; với Number: `exists`, `does not exist`, `is empty`, `is not empty`, `is equal to`, `is not equal to`, `is greater than`, `is less than`, `is greater than or equal to`, `is less than or equal to` [05:26–05:40]. Theo giảng viên: có thể dùng lớn hơn/nhỏ hơn/lớn hơn hoặc bằng/nhỏ hơn hoặc bằng [05:26–05:35].
- Canvas: Switch `mode: Rules` có bốn output đánh số `0`, `1`, `2`, `3` nối tới `Edit Fields1`…`Edit Fields4` (frame 027) [05:44–06:46]. Theo giảng viên: trong code đếm từ 0 nên rule đầu là output 0 [05:44–05:55].
- Test: gửi `number` = `0` qua webhook → chạy đường đầu tiên (output 0) [06:04–06:57] (frame 024–026); gửi `1000` → chạy đường thứ 3 (output 2, `Edit Fields3`) [06:58–07:12] (frame 028).
- Theo giảng viên: đường xanh = đường dữ liệu chạy qua; lưu ý **đặt các nhánh tách hẳn nhau, đừng để dữ liệu/đường nối chồng chéo** vì khó theo dõi [07:14–07:46].
- Giảng viên nói thêm có thể đặt rule kiểu "nếu tồn tại" [07:28–07:32] (ASR "tột tại") — khớp với `exists` ở dropdown trên màn hình.

## 6. Merge [07:50–08:30] (frame 031–035)

- Theo giảng viên: Merge dùng được, nhưng bản thân giảng viên "ít triển khai hơn"; node gộp dữ liệu — hai nguồn dữ liệu gộp thành một, "gộp 2 cái này ra thành 1 cái quy trình để nó chạy"; Merge **ít dùng hơn IF và Switch nhiều** [07:56–08:28].
- Canvas (frame 031, ~08:06): `Edit Fields` → `Merge` **Input 1**; `Edit Fields1` → **Input 2**; node hiển thị `Merge` / `append`.
- Cấu hình (frame 033, ~08:22), nguyên văn: **Mode**: `Append`; **Number of Inputs**: `2` (dropdown liệt kê `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`…); input panel ghi `Edit Fields (Input 1)`, `Edit Fields1 (Input 2)` [08:10–08:24].

## 7. Wait [08:30–11:33] (frame 035–041, 043)

- Cấu hình (frame 036, ~08:52), nguyên văn: **Resume**: `After Time Interval`; **Wait Amount**: `5,00`; **Wait Unit**: `Seconds` [08:35–08:55].
- Theo giảng viên (ASR "quai/quýt/quick" = Wait): node "stop lại" workflow trong khoảng thời gian bao lâu thì mới chạy sang node thứ hai; ví dụ sau 5 giây mới chạy sang node tiếp theo; nên tạo node Set phía sau để thấy [08:35–09:03].
- Demo 5 giây: canvas `Webhook → Edit Fields → Wait → Edit Fields1`; lần chạy hiển thị **Succeeded in 5.035s** (frame 038, ~09:22) [09:03–09:17].
- Tăng lên 10 giây để dễ thấy: khi chạy node hiện trạng thái "running" cùng thời gian chạy; lần chạy **Succeeded in 10.066s** (frame 040, ~09:50) [09:22–09:54]. Theo giảng viên: node chờ 10 giây mới chạy sang node tiếp theo — "đặc điểm của node Wait" [09:50–09:56].
- Ứng dụng theo giảng viên: chờ giữa các lần gửi mail (mỗi mail cách nhau ~1–2 giây) để giảm tải hệ thống; nếu ghi vào hệ thống bằng API quá nhiều thì dùng Wait để làm delay, tránh hệ thống bên kia quá tải hoặc khóa vì mỗi hệ thống có giới hạn tốc độ [10:54–11:33].

## 8. Stop [10:29–10:48]

- Theo giảng viên: có thêm node **Stop** — "để tạm dừng/dừng cái workflow" [10:29–10:45]. Không demo, không mở cấu hình. Trên panel chỉ thấy `Stop and Error` — "Throw an error in the workflow" (frame 005) [01:36].

## 9. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức n8n | Kết luận |
|---|---|---|
| IF rẽ nhánh đúng/sai ("nếu thì") [01:36–03:10] | "Use the If node to split a workflow conditionally based on comparison operations"; chọn data type + phép so sánh cho mỗi điều kiện; có thể thêm nhiều condition (**Add condition**) | **Khớp** |
| Chỉ có hai nhánh [03:01–03:07] | Muốn nhiều hơn hai output điều kiện thì dùng Switch ("If you need more than two conditional outputs, use the Switch node") | **Khớp**; **bổ sung**: IF cho kết hợp nhiều điều kiện bằng **AND** / **OR** (bài chỉ demo một điều kiện) |
| Switch có nhiều điều kiện/luồng, rule so sánh số [04:12–05:40] | Switch "similar to the IF node, but supports multiple output routes"; Mode **Rules** / **Expression**; mỗi routing rule có **Rename Output** | **Khớp**; **bổ sung**: mode **Expression** (Number of Outputs, Output Index) và Options: **Fallback Output** (None / Extra Output / Output 0), **Ignore Case**, **Less Strict Type Validation**, **Send data to all matching outputs** — bài không nêu |
| Gửi `1000` thì chỉ chạy một đường thứ 3 [06:58–07:12] | Mặc định "Send data to all matching outputs" tắt → dữ liệu chỉ vào output khớp **đầu tiên** | **Khớp** với mặc định; **bổ sung** nếu nhiều rule cùng khớp. Item không khớp rule nào thì bị bỏ qua (Fallback Output mặc định **None**) |
| Merge gộp dữ liệu, mode Append, Number of Inputs [07:56–08:24] | "Combine data from multiple streams, once data of all streams is available"; **Append**: giữ dữ liệu của mọi input, xuất lần lượt từng input; chọn **Number of Inputs**; chờ tất cả input đã nối | **Khớp**; **bổ sung**: các mode khác — **Combine** (Matching Fields, Position, All Possible Combinations), **SQL Query**, **Choose Branch**; nhiều hơn 2 input từ n8n 1.49.0 |
| Merge "ít dùng" [08:02–08:28] | Docs không nói tần suất dùng | **Không đối chiếu được**; ý kiến cá nhân của giảng viên |
| Wait dừng workflow một khoảng thời gian rồi chạy tiếp [08:35–09:56] | "Pause your workflow's execution… offloads the execution data to the database"; **Resume** gồm: **After Time Interval**, **At Specified Time**, **On Webhook Call**, **On Form Submitted**; Wait Unit: Seconds / Minutes / Hours / Days | **Khớp**; **bổ sung**: ba kiểu Resume còn lại (bài chỉ dùng After Time Interval) |
| Dùng Wait để giãn cách gọi API/gửi mail, tránh quá tải [10:54–11:33] | Docs mô tả Wait là node tạm dừng; không bàn về rate limit | **Không mâu thuẫn** (ứng dụng thực tế của giảng viên, tài liệu chưa xác nhận) |
| "Stop" dùng để dừng/tạm dừng workflow [10:29–10:45] | **Stop And Error**: "display custom error messages, cause executions to fail under certain conditions, and send custom error information to error workflows"; Error Type: **Error Message** / **Error Object** | **Khác sắc thái**: theo docs node này **làm execution thất bại kèm thông báo lỗi**, không phải "tạm dừng"; Wait mới là node tạm dừng. Lấy docs làm chuẩn |
| Filter "ít dùng" [01:15–01:25] | **Filter**: giữ item thỏa điều kiện, bỏ item không thỏa (không có nhánh false) | **Bổ sung**: khác IF ở chỗ loại bỏ item thay vì tách hai nhánh; "ít dùng" là ý kiến giảng viên |

Nguồn: [If](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.if/); [Switch](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.switch/); [Merge](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.merge/); [Wait](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.wait/); [Stop And Error](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.stopanderror/); [Filter](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.filter/) (đều HTTP 200).

## 10. Nội dung xác nhận hoặc bổ sung từ màn hình

- Các giá trị `1133`, `1000`, `0`, `100`, `5,00`, `Seconds`, tên output 0–3, thời gian chạy `5.035s` / `10.066s`, panel **Flow** và danh sách phép so sánh chỉ có trên màn hình, không có trong lời giảng.
- Màn hình xác nhận rule thứ hai của Switch là **`100`** (giảng viên nói "10") [04:36].
- **Không chép:** email và tên người thật trong dữ liệu mẫu của node Edit Fields, tên tài khoản/workspace ở góc dưới trái, URL nội bộ instance hiện ở thanh trạng thái (frame 014, 024), ID execution.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 11. Điểm đã xác minh / cần xem lại

- ASR: "nốt/node", "IP/ít" = IF; "xuých/Wix/Width" = Switch; "mật/mơ/must" = Merge; "quai/quýt/quick/Y" = Wait; "nhánh tree" = true; "4"/"for" = false; "kết số" = index; "Set/xét đi" = Set (Edit Fields); "của follow/gộp flow" = workflow; "Earthquake" ⚠ không rõ [07:24]; "tột tại" = tồn tại.
- ⚠ Giảng viên nói rule thứ hai của Switch là "bằng 10" [04:36] nhưng màn hình hiển thị `100`.
- ⚠ Giảng viên nói Stop để "tạm dừng" workflow [10:29–10:45]; docs: Stop And Error gây lỗi cho execution. Bài không demo/không cấu hình node này.
- ⚠ Phần so sánh IF [02:36–03:59]: transcript lẫn lộn "true/false" vì ASR ("tree", "4"); đã đối chiếu với màn hình (frame 010: `1000` → False Branch) và lịch sử Executions (frame 014).
- ⚠ Đoạn 03:40–03:58: giảng viên "thay lại số 1000" — nguyên văn không rõ sửa ở ô điều kiện hay ở dữ liệu webhook gửi lên [INFERENCE: sửa dữ liệu gửi tới để `number` = 1000, vì ô điều kiện đã là 1000].
- ⚠ Mindmap trên màn hình cuối bài chỉ có 4 node (IF, Switch, Merge, Wait); "stop" xuất hiện trong lời giảng (và trong mindmap Bài 10) nhưng không thấy gõ vào ở bài này.
- ⚠ Chưa demo: IF nhiều điều kiện (AND/OR), Switch mode Expression/Fallback, các mode khác của Merge, các Resume khác của Wait, Stop And Error, Filter.
