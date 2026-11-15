# Bài 19 — DMT: Workflow thực tế có sử dụng datatable

> Nguồn: `videos/Bài 19 DMT – Workflow thực tế có sử dụng datatable.mp4` (10:40). Transcript: `transcripts/bai-19.md`. Ảnh màn hình: `frames/bai-19/` (30 khung hình: bài đăng Facebook, canvas n8n, cấu hình node, bảng NocoDB, API Tester, DevTools).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức (**n8n**, **NocoDB**), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên. Phần liên quan Facebook (cookie, đề xuất page) **không có tài liệu chính thức nào được đối chiếu** trong bài này — xem mục 7.
> Liên quan: [Bài 18](bai-18-datatable-ket-hop-voi-n8n.md) (node NocoDB + Filter By Formula), [Bài 17](bai-17-datatable-la-gi-tai-sao-lai-dung-datatable-voi-n8n.md) (vì sao dùng NocoDB), [Bài 08](bai-08-cac-node-co-ban-hay-dung-voi-n8n-trigger-nodes.md) (Webhook + API Tester).

## 1. Tóm tắt

- Workflow thực tế "**Check đề xuất page**" (tên workflow trên màn hình): theo giảng viên dùng để kiểm tra **bài viết chia sẻ trên page** hoặc **người dùng đã đề xuất (recommend) page** hay chưa; cơ chế giống nhau nên giảng viên làm bản "check đề xuất page", có thể ứng dụng sang "check share" [00:12–00:34].
- Datatable (NocoDB, base **Datacu**, bảng **cookie_via**, cột `name`, `link`, `cookie`, `status`) lưu **cookie của các tài khoản Facebook** dùng để đọc trang; workflow bốc **ngẫu nhiên một dòng** để xoay vòng nick, tránh một cookie bị dùng liên tục dẫn tới "die cookie" (theo giảng viên) [01:35–02:29; frame 006].
- Luồng 7 node: **Webhook → randomNumber → Nocodb → get_data → If → success / failure** (giảng viên nói "8 node", trên canvas đếm được 7 ⚠) [00:44–00:47; frame 002].
- Đầu vào Webhook: `url` (link bài đề xuất) và `name` (tên người dùng) [00:56–01:06]. Nhánh **true** → `success`, nhánh **false** → `failure` [frame 002].
- Điều kiện kiểm tra ở If (theo giảng viên): dữ liệu trả về có chứa **link ảnh đặc trưng của bài đã đề xuất**, có chứa tên miền page, có chứa **tên người dùng** nhập vào; có thể thêm điều kiện nội dung comment (ví dụ "sản phẩm đẹp") [03:25–04:14; 09:20–10:13].
- Hướng dẫn thêm cookie mới: mở trang Facebook → DevTools → Network → Request Headers → copy cookie (xoá ký tự xuống dòng/khoảng trắng thừa) → dán vào dòng mới của bảng [06:44–07:32]. Workflow được chia sẻ qua **link import** (copy link → Ctrl+V vào n8n) [10:18–10:29].

```mermaid
flowchart LR
  AT["API Tester (POST: url, name)"] --> WH["Webhook (POST, Respond: When Last Node Finishes)"]
  WH --> RN["randomNumber (Code): randomNumber"]
  RN --> NC["Nocodb (Row → Get, Row ID Value = {{ $json.randomNumber }})"]
  NC -->|"cookie của nick"| GD["get_data (HTTP Request GET, header Cookie)"]
  GD --> IF{"If (3 điều kiện AND, contains)"}
  IF -->|"true"| OK["success: error = 0, message = liên kết hợp lệ"]
  IF -->|"false"| KO["failure"]
  OK -->|"phản hồi"| AT2["Phản hồi (Status 200)"]
  KO -->|"phản hồi"| AT2
  DB[("NocoDB: Datacu / cookie_via")] -.->|"1 dòng ngẫu nhiên"| NC
```

## 2. Bối cảnh và mục tiêu [00:03–00:37] (frame 001)

- Mở đầu theo giảng viên: đã hứa khi Việt Nam vô địch sẽ làm một workflow chia sẻ cho mọi người [00:03–00:12]; workflow chạy trên n8n [00:12–00:22].
- Bài đăng Facebook trên màn hình (frame 001, ~00:36): chia sẻ template check share post trên page hoặc check đề xuất page bằng n8n để build workflow automation cho các campaign chăm sóc khách hàng.
- Ý tưởng ứng dụng [06:09–06:37]: cần một database/datatable hoặc cho người dùng tự nhập **link đề xuất + tên**; hợp với mini game / chương trình trên page yêu cầu khách đề xuất page rồi dán link đề xuất vào (hoặc form) → có luôn tên người dùng để đối chiếu.

## 3. Cấu hình từng node [00:37–04:28]

Canvas (frame 002/008): **Webhook → randomNumber → Nocodb ("get row" ghi dưới node) → get_data → If → success (true) / failure (false)**; workflow đang **Active** [00:37–00:50].

### 3.1 Webhook [00:50–01:06] (frame 003, 017)

- Theo giảng viên nhận 2 trường: **URL** (link bài viết đánh giá/đề xuất cần kiểm tra) và **name** (tên người dùng) [00:53–01:06].
- Cấu hình hiển thị (frame 017): **HTTP Method: POST**; **Authentication: None**; **Respond: When Last Node Finishes**; **Response Data: First Entry JSON**; Options: No properties. (Path/URL webhook không chép.)
- Dữ liệu mẫu nhận được ở OUTPUT: `body` gồm `url`, `name`; header `content-type: application/x-www-form-urlencoded` — tức gửi **Form-Data** từ API Tester [frame 003, 017, 018].

### 3.2 randomNumber (Code) [01:06–01:28; 02:03–02:29] (frame 004, 007)

- Mode: **Run Once for All Items**; Language: **JavaScript** (nguyên văn). Code (frame 004):

  ```
  return {
      randomNumber: Math.floor(Math.random() * 10) + 1
  };
  ```

  ⚠ Phần `* 10) + 1` bị con trỏ chuột che một phần; suy từ OUTPUT `randomNumber = 10` (floor(random*10) không thể ra 10 nếu thiếu `+ 1`) — [INFERENCE].
- Giảng viên: "để lên 10 đi chẳng hạn", mỗi lần chạy ra một số ngẫu nhiên [01:18–01:23]. Số này **phục vụ node Nocodb tiếp theo**: dùng làm ID dòng cookie [01:28–01:30].
- Lý do random (theo giảng viên): khi check nhiều link, dùng ngẫu nhiên các cookie để không dồn vào một nick → tránh "die cookie" (nick bị văng ra, phải đăng nhập lại để lấy cookie mới) [02:05–02:29].
- Cảnh báo UI (frame 004): "To make sure expressions after this node work, return the input items that produced each output item." (n8n khuyên trả lại input item).

### 3.3 Nocodb — lấy cookie của một nick [01:35–02:43] (frame 005, 006, 009)

- Cấu hình (nguyên văn, frame 009): **Credential to connect with: NocoDB Token account**; **Resource: Row**; **Operation: Get**; **Workspace Name or ID**; **Base Name or ID: Datacu**; **Table Name or ID: cookie_via**; **Row ID Value: `{{ $json.randomNumber }}`**; **Download Attachments** (tắt).
- Bảng **cookie_via** trong NocoDB (frame 006): cột **name**, **link**, **cookie**, **status**; ban đầu 2 dòng, cột `status` = `live` [02:02–02:20]; thêm dòng thứ 3 ở [06:44–07:45] (frame 024).
- OUTPUT khi `randomNumber = 2` (frame 009): cột **Id, name, CreatedAt, UpdatedAt, link, cookie** (+ `status`), 1 item [02:40].
- Theo giảng viên: cookie của các nick được lưu trong bảng, dùng chính các nick đó để xem bài đề xuất đang **public hay private** [01:41–02:01]. `[INFERENCE]` Thao tác Get theo **Id dòng** (không dùng Filter By Formula như Bài 18) vì chỉ cần lấy đúng một dòng theo số.

### 3.4 get_data (HTTP Request) [02:43–03:17] (frame 010, 011)

- **Method: GET**; **URL: `{{ $('Webhook').item.json.body.url }}`** [02:43–02:53].
- **Authentication: None**; **Send Query Parameters** tắt; **Send Headers** bật; **Specify Headers: Using Fields Below**; Header Parameters — **Name: `Cookie`**, **Value: `{{ $json.cookie }}`**; **Send Body** tắt [02:53–03:02].
- Giảng viên: "truyền cookie lấy từ NocoDB" để request tới link bài viết bằng danh nghĩa nick đó [02:53–03:02].
- Lỗi hiển thị lúc chỉnh sửa (frame 011–016, [03:02–04:28]): "**Expression info invalid** — An expression here won't work because it uses `.item` and n8n can't figure out the matching item. This is because the node 'randomNumber' returned incorrect matching information (for item 0 of run 0). Try using `.first()`, `.last()` or `.all()[index]` instead of `.item`." và toast "Problem in node 'get_data' — Can't get data for expression". Giảng viên bảo "cứ kệ nó", do các node đầu chưa chạy ổn khi mở riêng; workflow này đã chạy được ở template [03:05–03:20].
- Kết quả (đã chạy xong) là chuỗi HTML của trang → nằm ở trường `data` [03:23–03:30; frame 027].

### 3.5 If — điều kiện kiểm tra [03:23–04:19; 09:20–10:13] (frame 014, 027, 029)

- Cả ba điều kiện dùng **`{{ $json.data }}` — contains** và nối bằng **AND**; **Convert types where required: tắt** (nguyên văn frame 014):
  1. contains `https://static.xx.fbcdn.net/rsrc.php/v4/y6/r/2CYZBtJFeT2.png` — theo giảng viên đây là **link ảnh (icon) chỉ xuất hiện ở post đã đề xuất**, bài không đề xuất có ảnh màu đen hơn [03:30–03:44].
  2. contains `giapducthang.com` — tên (tên miền) của page [03:57–04:07].
  3. contains `{{ $('Webhook').item.json.body.name }}` — tên người dùng nhập vào [04:03–04:09].
- Giảng viên: nếu cả ba đúng thì ra nhánh true (kết quả thành công) [04:09–04:14].
- Mở rộng (frame 029, node **If1**, 09:20–10:13): giảng viên thêm **điều kiện thứ 4**: `{{ $json.data }}` contains `sản phẩm đẹp` — để kiểm tra nội dung comment khách hàng; có thể thay bằng từ khoá khác tuỳ yêu cầu [09:46–10:13]. If1 dùng `{{ $('Webhook1').item.json.body.name }}` (Webhook1 là bản sao của workflow, xem mục 5).

### 3.6 success / failure (Edit Fields — "Set") [04:14–04:28] (frame 015)

- Node **success** (nguyên văn): **Mode: Manual Mapping**; **Fields to Set**: `error` — **Number** — `0`; `message` — **String** — `liên kết hợp lệ`; **Include Other Input Fields: tắt**.
- Node **failure** [05:39–05:50]: trả thông báo không hợp lệ (API Tester hiện `liên kết không hợp lệ`); ⚠ cấu hình chi tiết (giá trị `error`) không có trên khung hình [INFERENCE: `error` khác 0].

## 4. Chạy thử [04:19–06:08; 07:45–09:20]

- API Tester (frame 018): **POST**, tab **Body**, **Form-Data** với 2 trường `url` và `name`; nhấn **Gửi** [04:19–04:56]. Giảng viên nói dựng trang web này để test ở bất kỳ đâu, ai biết Postman thì dùng Postman cũng được [04:56–05:13].
- Link hợp lệ + đúng tên: **Phản hồi — Status: 200**, JSON `{"error": 0, "message": "liên kết hợp lệ"}`; tab Executions báo lần chạy thành công [05:13–05:27; frame 019, 020].
- Đổi sang link cá nhân (không phải link check) → **liên kết không hợp lệ**; lịch sử chạy hiện lần chạy mới; `randomNumber` lần này = **2**, tức dùng nick thứ 2 để check [05:27–06:05; frame 019–020].
- Chạy trực tiếp một dòng cố định [07:45–09:20] (frame 025–028): theo giảng viên **xoá node random**, trong Nocodb thay Row ID bằng dòng **thứ 3** (ghi cố định); để test, **copy các node** sang một nhánh mới (toast "Copied to clipboard"; canvas có thêm **Webhook1 → Nocodb1 → get_data1 → If1 → success1 / failure1**) [08:01–08:20]. Lần đầu báo "không hợp lệ" [08:22–08:28]; xem lịch sử chạy thấy nick thứ 3 được dùng [08:28–08:42]; lần thử sau với link + tên khác → **hợp lệ** [08:42–09:04]. Kết luận: khi chạy nhánh dưới thì **lấy ngay dòng thứ 3**; phần random chỉ để chọn ngẫu nhiên một dòng [09:07–09:17].
- Phản hồi cuối (frame 028, [09:49]): Status 200, `{"error": 0, "message": "liên kết hợp lệ"}`.

## 5. Thêm cookie nick mới vào datatable [06:38–07:45] (frame 021–024)

- Dùng **một nick cá nhân**: vào trang cá nhân → tải lại trang → mở **DevTools (tab Network)** → chọn request đầu tiên → kéo xuống **Request Headers** → copy giá trị **cookie** [06:44–07:12].
- Lưu ý của giảng viên: khi copy **tránh dấu cách/xuống dòng** — phải xoá cho dữ liệu liền một dòng [07:21–07:28].
- Dán vào bảng NocoDB **cookie_via**: thêm dòng mới (tên nick, link profile, cookie, status) — dòng thứ 3 xuất hiện trong frame 024 [07:30–07:45]. (Giá trị cookie không chép.)

## 6. Điều kiện nâng cao và chia sẻ workflow [09:20–10:32]

- Điều kiện check "gộp nhiều điều kiện khác nhau" được: link ảnh đặc trưng; tên người nhập; thêm nội dung bình luận [09:20–10:06].
- Giảng viên sẽ để workflow ở **một link import**: copy link → **Ctrl+V** trong n8n để import [10:18–10:29].

## 7. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Node NocoDB, Resource **Row**, thao tác **Get** theo Row ID (Create / Delete / Get / Get Many / Update a row) | n8n docs — NocoDB node: Row → Create, Delete, Get, Get Many, Update a row; thiếu thao tác thì dùng **HTTP Request** | **Khớp** |
| Datatable NocoDB làm kho dữ liệu cho workflow (đọc/ghi qua node) | n8n docs — NocoDB node; NocoDB — REST APIs | **Khớp**; ⚠ cách bốc dòng bằng Row ID ngẫu nhiên giả định các Id liên tục (xem mục 9) |
| Webhook: Respond = When Last Node Finishes, Response Data = First Entry JSON → API Tester nhận kết quả của node cuối (success/failure) | n8n docs — Webhook node: "When Last Node Finishes … returns the response code and the data output from the last node executed"; "First Entry JSON … the first entry of the last node" | **Khớp** |
| Node Code, Run Once for All Items, `return {...}` | n8n docs — Code node: Run Once for All Items là mặc định | **Khớp** |
| get_data: HTTP Request GET, Send Headers → header `Cookie` | n8n docs — HTTP Request node: Send Headers dùng để gửi header kèm request | **Khớp** (thiết lập header thủ công) |
| If: nhiều điều kiện nối **AND**, **contains** | n8n docs — If node: nhiều Conditions, chọn AND (đủ mọi điều kiện) hoặc OR (một trong các điều kiện) | **Khớp**; giảng viên cũng nói có thể gộp thêm điều kiện [09:24] |
| Lỗi "Expression info invalid … using `.item`" và giảng viên bảo "cứ kệ" | Thông báo trên màn hình: dùng `.first()`, `.last()`, `.all()[index]` thay `.item` | **Lệch**: không nên bỏ qua; lỗi này cho thấy node `randomNumber` trả ra thông tin item không khớp ([INFERENCE] do code không trả lại input item như cảnh báo ở frame 004). Workflow vẫn chạy được khi chạy thật, nhưng nên sửa |
| Chia sẻ workflow bằng link/Ctrl+V | n8n docs — Export and import: copy/paste node vào editor, **Import from URL**; JSON chứa tên credential, HTTP Request có thể chứa header xác thực → cần gỡ trước khi chia sẻ | **Khớp**; thêm lưu ý: không hard-code cookie trong workflow chia sẻ (ở đây cookie lấy từ NocoDB bằng expression nên không nằm trong JSON — theo cấu hình trên màn hình) |
| Dùng cookie của nick Facebook để đọc trang, "die cookie", ảnh đề xuất trong HTML | — | ⚠ **Chưa xác minh** bằng tài liệu chính thức (không đối chiếu Meta); là lời của giảng viên và phụ thuộc cấu trúc HTML Facebook, dễ hỏng khi đổi giao diện |

Nguồn: [n8n docs — NocoDB node](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.nocodb/); [n8n docs — If node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.if/); [n8n docs — Code node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.code/); [n8n docs — HTTP Request node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/); [n8n docs — Webhook node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/); [n8n docs — Edit Fields (Set) node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.set/); [n8n docs — Export and import workflows](https://docs.n8n.io/workflows/export-import/); [NocoDB — REST APIs](https://nocodb.com/docs/product-docs/developer-resources/rest-apis).

## 8. Nội dung xác nhận hoặc bổ sung từ màn hình

- Tên workflow **Check đề xuất page**, tên node (`randomNumber`, `Nocodb`, `get_data`, `If`, `success`, `failure`), cấu hình Nocodb (Row/Get/Row ID Value), get_data (header Cookie), If (3–4 điều kiện contains), success (error/message), cột bảng **cookie_via** (name, link, cookie, status) và phản hồi API Tester chỉ có trên màn hình, không có trong transcript.
- Lỗi "Expression info invalid" và toast "Can't get data for expression" chỉ có trên màn hình.
- Trang Facebook (frame 021): mục đánh giá/đề xuất của page hiển thị tỷ lệ đề xuất (số lượt đánh giá) và các bài đề xuất của người dùng; DevTools mở tab Network → Request Headers → `cookie` (frame 023).
- **Không chép:** cookie Facebook (cột `cookie`), tên/link nick trong bảng cookie_via, tên/ID người dùng ở bài đề xuất và trong test, link bài đề xuất / link page cụ thể, URL webhook (Test/Production) và path, địa chỉ IP/header của webhook (host, cf-*), tên workspace NocoDB, thông tin credential, tên miền instance, link import workflow (nếu có).
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 9. Điểm đã xác minh / cần xem lại

- ASR: "gục follow/cuộc Follow" = workflow; "nốt" = node; "webhub" = webhook; "ghét" = get; "đeo xuất page / đề xuất page" = đề xuất page; "check để sub best" ⚠ = (có thể) check đề xuất; "CheckSend" ⚠ = check share; "nốt tiếp sell" ⚠ = node tiếp theo; "Die cookie" = cookie chết; "L8N/N8N" = n8n; "khép về" ⚠ = trả về / get về; "Ních Facebook" = nick Facebook; "like" ⚠ [07:30] = lưu nick; "NV Đăng" … tên người trong test không chép.
- ⚠ [00:44–00:47] giảng viên nói **8 node**, canvas chỉ có 7 (Webhook, randomNumber, Nocodb, get_data, If, success, failure) — `[INFERENCE]` có thể tính cả node phụ hoặc đếm nhầm.
- ⚠ [04:35–04:50] thao tác lấy "product url / link liên kết trên page" (copy link đề xuất từ Facebook) không thể hiện rõ trong transcript; xem frame 021.
- ⚠ Cấu hình node **failure** (giá trị `error`, `message`) không hiện rõ trên khung hình.
- ⚠ Code randomNumber: `* 10) + 1` bị che một phần, suy ra từ output 10.
- ⚠ Giả định Row ID liên tục 1…10: nếu xoá dòng hoặc bảng có ít hơn 10 dòng, `Get` theo Id ngẫu nhiên có thể không ra dòng; cũng chưa lọc theo cột `status` (`live`) — `[INFERENCE]`, chưa có tài liệu NocoDB cho hành vi Get khi Id không tồn tại.
- ⚠ [08:42–09:04] ASR "Đến cái hợp lệ này" — xác nhận bằng frame 028: phản hồi `error: 0`, "liên kết hợp lệ".
- ⚠ Cảnh báo rủi ro `[INFERENCE]`: dùng cookie tài khoản cá nhân để đọc nội dung Facebook có thể bị khoá/checkpoint tài khoản và cần xem điều khoản Meta; bài không bàn tới và không có tài liệu chính thức được đối chiếu.
- ⚠ Lỗi "Expression info invalid" nên được sửa (dùng `.first()`/`.all()[index]` hoặc trả lại input item) thay vì bỏ qua như lời giảng viên [03:12].
