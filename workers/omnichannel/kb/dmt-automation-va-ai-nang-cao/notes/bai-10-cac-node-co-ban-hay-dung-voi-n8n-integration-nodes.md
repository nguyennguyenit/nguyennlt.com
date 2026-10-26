# Bài 10 — DMT: Các node cơ bản hay dùng với n8n — Integration Nodes

> Nguồn: `videos/Bài 10 DMT – Các node cơ bản hay dùng với n8n – Integration Nodes.mp4` (07:04). Transcript: `transcripts/bai-10.md`. Ảnh màn hình: `frames/bai-10/` (20 khung hình: mindmap, canvas n8n self-host, trang tài liệu API bên thứ ba).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **n8n**, **lấy tài liệu n8n làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 06](bai-06-lien-ket-ung-dung-voi-n8n.md) (credential), [Bài 08](bai-08-cac-node-co-ban-hay-dung-voi-n8n-trigger-nodes.md) (App trigger), [Bài 09](bai-09-cac-node-co-ban-hay-dung-voi-n8n-data-processing-nodes.md).

## 1. Tóm tắt

- **Integration nodes**: kết nối với ứng dụng bên ngoài (API, cơ sở dữ liệu) — gồm **HTTP Request**, node **SQL**, và các node **kết nối ứng dụng** (Action in an app) [00:03–01:02].
- **HTTP Request** gọi dữ liệu đến hệ thống khác với nhiều method: DELETE, GET, HEAD, OPTIONS, PATCH, POST, PUT — dùng method nào tùy hệ thống bên kia yêu cầu [01:07–01:53].
- Phân biệt theo giảng viên: node app **có chữ Trigger** (ví dụ Gmail "On message received", Facebook Trigger) = **nhận dữ liệu**; node app **không có Trigger** (Gmail actions, Facebook Graph API) = **integration, gửi dữ liệu đi** [01:53–03:38].
- **Import cURL**: copy lệnh `curl` trong tài liệu API của bên thứ ba → dán vào HTTP Request → n8n tự điền Method/URL/Headers/Body — "cách điền API nhanh nhất" [04:42–06:18].
- Mỗi node app có liên kết tài liệu (**Open docs**) để đọc cách kết nối [06:18–06:37].

## 2. Mindmap (frame 007/020, nguyên văn)

```mermaid
flowchart LR
  N["Node"] --> T["Các node cơ bản hay dùng với n8n - Trigger Nodes"]
  T --> T1["App trigger: nhận dữ liệu từ các ứng dụng để chạy workflow"]
  T --> T2["đặt lịch/thời gian: đặt lịch để tự động chạy workflow"]
  T --> T3["Webhook: nhận dữ liệu từ các ứng dụng khác không có node kết nối trong n8n"]
  N --> D["... - Data Processing Nodes: Biến đổi xử lý dữ liệu"]
  D --> D1["Node Set"]
  D --> D2["Node Code (JavaScript, python)"]
  N --> L["... - Logic Nodes: kiểm soát dữ liệu, rẽ nhánh, tạm dừng, hợp nhất."]
  L --> L1["IF: rẽ nhánh (nếu thì)"]
  L --> L2["Switch: phân nhiều luồng"]
  L --> L3["Merge: gộp"]
  L --> L4["Wait: chờ"]
  L --> L5["stop"]
  N --> I["... - Integration Nodes: kết nối với các ứng dụng bên ngoài"]
  I --> I1["http request"]
  I --> I2["SQL"]
  I --> I3["kết nối ứng dụng"]
  N --> U["... - Utility Nodes"]
```

(Nhánh Logic Nodes xuất hiện trên mindmap nhưng chưa được giảng trong bài này.)

## 3. HTTP Request [00:24–01:53] (frame 001–004)

- Nhiệm vụ: **kết nối với các ứng dụng bên ngoài** — gọi dữ liệu đến hệ thống/đầu khác [00:28–01:30].
- Dropdown **Method** (frame 004, nguyên văn): `DELETE`, `GET`, `HEAD`, `OPTIONS`, `PATCH`, `POST`, `PUT`; còn có Send Body, Options ("No properties"), ghi chú "You can view the raw requests this node makes in your browser's developer console" [01:30–01:44].
- Theo giảng viên: method nào dùng là tùy hệ thống bên kia yêu cầu (lấy, gửi, xoá, cập nhật…) [01:36–01:53].
- Theo giảng viên: phần này "hơi khó hiểu, hơi trừu tượng" [01:02–01:07].

## 4. Trigger vs Integration trong node app [01:53–04:23] (frame 005–011)

- Bảng node **Gmail** (frame 005–006): **Actions (26)** (MESSAGE ACTIONS: Add label to message, Delete a message, Get a message, Get many messages, Mark a message as read/unread, Remove label from message, Reply to a message, Send a message, Send a message and wait for approval; LABEL / DRAFT / THREAD ACTIONS…) và **Triggers (1)**: **On message received** [01:56–02:24].
- Theo giảng viên: phần **Trigger** = **nhận dữ liệu** (app trigger); các **action** = **gửi dữ liệu đi** → thuộc **integration**; "cái nào có trigger thì nó là trigger, cái nào không có trigger… thuộc dạng integration app hết" [02:24–02:53].
- Kết nối cơ sở dữ liệu như **MySQL/SQL** [02:57–03:07].
- Ví dụ **Facebook**: tìm "facebook" → **Facebook Trigger** (node trigger), **Facebook Graph API** (integration), **Facebook Lead Ads Trigger** (frame 008); canvas (frame 009): Webhook → Edit Fields → Wait → Edit Fields1 → HTTP Request (GET) → Gmail (get: message) → Facebook Graph API; Facebook Trigger riêng [03:07–03:42].
- Các app integration đều nằm trong **Action in an app** — rất nhiều: Telegram, Gmail, Google Ads, BigQuery, Google Books, Google Docs, Trends… (frame 011: Imperva WAF, Intercom, Invoice Ninja, Iterable, Jenkins, Jira Software, JWT, Kafka, Keap, Kibana, Kitemaker, KoBoToolbox, Ldap, Lemlist, Line…) [03:51–04:23].

## 5. Import cURL [04:29–06:18] (frame 013–018)

- Khi kết nối qua HTTP Request, cần đọc tài liệu của bên thứ ba họ yêu cầu gì [04:32–04:48].
- Nút **Import cURL** trên HTTP Request (frame 013): ví dụ lấy lệnh `curl -o out.json http://www.example.com/index.html` trên một trang hướng dẫn curl → dán vào → node tự điền **Method GET**, **URL** `http://www.example.com/index.html`, Authentication None; Options → Response: Include Response Headers and Status, Never Error, **Response Format: File**, Put Output in Field: `data` (frame 015) [04:48–05:30].
- Ví dụ thứ hai: tài liệu API của một dịch vụ AI có lệnh cURL dài (POST, header API key, body JSON) — "rất khó để đọc doc" → copy rồi Import cURL, ra đủ thông tin, canvas hiện HTTP Request "POST: http://curl" (frame 017–018) [05:30–06:18].
- Theo giảng viên: Import cURL là "cách mà các bạn điền cái API nhanh nhất" [05:24–05:27].
- Node app nào cũng có liên kết tài liệu (frame 019: Facebook Graph account — Access Token, "Need help filling out these fields? Open docs") để đọc cách kết nối [06:18–06:37].

## 6. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức n8n | Kết luận |
|---|---|---|
| HTTP Request có các method DELETE/GET/HEAD/OPTIONS/PATCH/POST/PUT | Docs liệt kê đúng 7 method: DELETE, GET, HEAD, OPTIONS, PATCH, POST, PUT | **Khớp** |
| Import cURL để điền API nhanh | "You can create an HTTP request two ways: configure the node parameters or **import a curl command**… If the API documentation… provides curl examples, you can copy them… into n8n" | **Khớp** |
| Kết nối dịch vụ đã có node: dùng node app hoặc HTTP Request | "n8n recommends using the **Predefined Credential Type** option when it's available" (dùng credential của node có sẵn cho thao tác tùy chỉnh) | **Bổ sung**: với dịch vụ đã có node (Gmail, Facebook…), HTTP Request có thể dùng lại credential có sẵn |
| Options: Never Error, Response Format | "Never Error: By default, the node returns success only when the response returns with a 2xx code…"; Response Format chọn định dạng dữ liệu trả về | **Khớp** (bổ sung ý nghĩa Never Error) |
| Phân biệt app trigger (nhận) và integration/action (gửi) | Trigger nodes khởi chạy workflow; action nodes thực hiện thao tác trong app | **Khớp** về ý; lưu ý action cũng có thao tác **lấy** dữ liệu (Get a message, Get many messages) chứ không chỉ "gửi đi" [INFERENCE từ danh sách action trên màn hình] |

Nguồn: [n8n docs — HTTP Request node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/); [n8n docs — Trigger nodes](https://docs.n8n.io/integrations/builtin/trigger-nodes/).

## 7. Nội dung xác nhận hoặc bổ sung từ màn hình

- Danh sách method, action Gmail, kết quả tìm "facebook", danh sách app và cấu hình sau Import cURL chỉ có trên màn hình.
- **Không chép:** API key và project ID trong lệnh cURL mẫu của dịch vụ AI (frame 017), tên miền instance, tên workspace.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 8. Điểm đã xác minh / cần xem lại

- ASR: "men thần" = method; "đen/ghét/heo/passport" = DELETE/GET/HEAD/PATCH…; "Action In App/Unapp" = Action in an app; "Graphic API" = Graph API; "Iteration Apps" = integration apps; "SeedMail/AdSense/Query" ⚠ = Gmail/Google Ads/BigQuery…; "Import URL/CURL" = Import cURL; "căn chân V" = Ctrl+V; "tấm" = n8n.
- ⚠ Giảng viên nói action "gửi dữ liệu đi", nhưng trong danh sách action có cả thao tác lấy dữ liệu (Get).
- ⚠ Node SQL chỉ được nhắc, không demo.
