# Bài 18 — DMT: Datatable kết hợp với n8n

> Nguồn: `videos/Bài 18 DMT – Datatable kết hợp với n8n.mp4` (06:48). Transcript: `transcripts/bai-18.md`. Ảnh màn hình: `frames/bai-18/` (21 khung hình: mindmap, NocoDB, n8n, API Tester).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức (**n8n**, **NocoDB**), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 17](bai-17-datatable-la-gi-tai-sao-lai-dung-datatable-voi-n8n.md) (vì sao dùng NocoDB), [Bài 08](bai-08-cac-node-co-ban-hay-dung-voi-n8n-trigger-nodes.md) (Webhook + API Tester); khoá cũ [STTTv4 Bài 29](../../stttv4-automation-va-ai/notes/bai-29-dung-automation-nocode-ket-hop-voi-data-table.md).

## 1. Tóm tắt

- Đăng ký tài khoản **NocoDB** (theo giảng viên chọn **gói cao nhất** đang free) [00:08–00:25].
- Kết nối n8n ↔ NocoDB: node NocoDB → tạo credential **NocoDB Token account** → **API Token** (lấy ở NocoDB Account → **API Tokens** → Add new Token → copy) + **Host** (địa chỉ NocoDB) → chọn **Workspace** / **Base** / **Table** [00:27–02:07].
- Các thao tác của node: **Create**, **Delete**, **Get**, **Get Many**, **Update** a row — "toàn bộ API cơ bản" của một datatable [02:10–02:28].
- Demo tra cứu: Webhook nhận `phone` → NocoDB **Get Many** + **Filter By Formula** `(phone,eq,{{ $json.body.phone }})` → trả về `name` tương ứng; trả kết quả về API Tester [02:48–06:35].

```mermaid
flowchart LR
  AT["API Tester (POST phone)"] --> WH["Webhook"]
  WH --> NC["NocoDB: Row → Get Many, Filter By Formula (phone,eq,{{ $json.body.phone }})"]
  NC -->|"Respond: When Last Node Finishes"| AT2["Phản hồi: Id, phone, name, CreatedAt, UpdatedAt"]
```

## 2. Đăng ký và kết nối [00:08–02:07] (frame 001–012)

- NocoDB (nocodb.com) → đăng ký tài khoản; giảng viên dặn "chọn gói cao nhất" (gói Business đang free — xem Bài 17) [00:08–00:25].
- Giao diện NocoDB (frame 002): workspace, menu Team & Settings / Integrations / Create Base; nút **Create New Table**, **Import Data**, **Connect External Data**; "Create your First Table".
- Trong n8n thêm node **NocoDB** (frame 004: **Triggers (2)** — không có trigger NocoDB riêng: "On a Schedule", "On a Webhook call"; **Actions (5)**: Create a row, Delete a row, Get a row, Get many rows, Update a row) [00:32–00:48].
- Node NocoDB (frame 005, nguyên văn): Credential to connect with; **Resource: Row**; **Operation: Create**; **Workspace Name or ID**; **Base Name or ID**; **Table Name or ID**; **Data to Send: Define Below for Each Column**; Fields to Send → Add Field.
- Tạo credential mới — hộp **NocoDB Token account** (frame 006/008): "Connect using: **API Token** / User Token"; ô **API Token**; ô **Host** (placeholder `http(s)://localhost:8080`) [00:48–00:58].
- Lấy token: NocoDB **Account → Tokens → API Tokens** ("Create personal API tokens to use in automation or external apps.") → **Add new Token** → copy (frame 007) → dán vào API Token [00:58–01:11].
- **Host**: copy địa chỉ NocoDB đang dùng → dán vào ô Host → lưu [01:11–01:25].
- Sau khi kết nối: chọn Workspace (ví dụ workspace của giảng viên) → Base hiện 2 lựa chọn (frame 011: "Bắn data cũ lên dataset", "Demo n8n") → Table [01:28–02:07].

## 3. Thao tác của node NocoDB [02:10–02:46]

- Theo giảng viên: **tạo mới**, **xoá dòng**, **get một dòng**, **get nhiều dòng**, **update** dòng — "toàn bộ API cơ bản của một data table" [02:10–02:28].
- Ứng dụng: tạo dòng mới để lưu/ghi; xoá dòng; tìm kiếm thông tin chi tiết từ một thông tin có sẵn [02:29–02:48].

## 4. Demo tra cứu theo phone [02:48–06:35] (frame 013–020)

- Tạo bảng **Table-1** trong base "Demo n8n" với cột **phone**, **name**; nhập 2 dòng mẫu (Test A, Test B) (frame 016) [02:50–03:31].
- Tạo **Webhook** (POST) → dùng **API Tester** bắn `phone` (Form-Data) → Webhook nhận `body.phone` (frame 015, 019) [03:42–04:28].
- Nối Webhook → NocoDB, **Operation: Get Many** ("Red Money" trong ASR); **Return All** — theo giảng viên mặc định trả 50 dòng, lớn nhất 100, bật Return All để lấy hết [04:28–05:10].
- **Options → Filter By Formula** (frame 018, nguyên văn): `(phone,eq,{{ $json.body.phone }})` → kết quả `(phone,eq,<số mẫu>)`; theo giảng viên `eq` = "viết tắt của dấu bằng", có thể thêm ký tự (toán tử) khác — tìm dòng có cột `phone` bằng giá trị gửi vào [05:10–05:49].
- Test: OUTPUT 1 item — cột **Id, phone, name, CreatedAt, UpdatedAt**, `name` = **Test A** [05:49–05:56].
- Cho webhook trả kết quả node cuối (bật Respond) → gửi lại từ API Tester → **Phản hồi: Status: 200 OK** với JSON `{"Id": 1, "phone": …, "name": "Test A", "CreatedAt": …, "UpdatedAt": …}` (frame 020) [06:00–06:17].
- Đổi sang số không tồn tại → không tìm ra, báo lỗi; đổi sang số của dòng B → trả "Test B" [06:17–06:33].
- Theo giảng viên: cách này giúp **đọc/ghi dữ liệu** rất tiện; phần sau sẽ làm workflow thực tế dùng datatable [06:33–06:43].

## 5. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Node NocoDB: Create/Delete/Get/Get Many/Update | n8n docs — NocoDB node, Resource **Row**: Create, Delete, Get, Get Many, Update a row; operation thiếu thì dùng **HTTP Request** gọi API | **Khớp** |
| Credential: API Token + Host | Màn hình credential: API Token / User Token, Host | **Khớp** (theo màn hình) |
| Không có trigger NocoDB riêng | Bảng node n8n: "No NocoDB Triggers available" → dùng Schedule hoặc Webhook | **Khớp** (theo màn hình) |
| Filter By Formula `(phone,eq,…)`; `eq` = bằng | NocoDB REST API: lọc bằng tham số **where** (toán tử so sánh, logic); "The where clause of the v3 APIs is slightly different from the where clause of the earlier version" | **Khớp** về cú pháp `(field,eq,value)`; ⚠ lưu ý cú pháp where khác nhau giữa API v2 và v3 |
| Get Many mặc định 50, tối đa 100, bật Return All | — | ⚠ **Chưa xác minh** bằng tài liệu (theo lời giảng viên) |

Nguồn: [n8n docs — NocoDB node](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.nocodb/); [NocoDB — REST APIs](https://nocodb.com/docs/product-docs/developer-resources/rest-apis); [NocoDB — API Tokens](https://nocodb.com/docs/product-docs/account-settings/api-tokens).

## 6. Nội dung xác nhận hoặc bổ sung từ màn hình

- Cấu hình node, hộp credential, trang API Tokens, bảng Table-1, Filter By Formula và phản hồi API Tester chỉ có trên màn hình.
- **Không chép:** API Token, email tài khoản NocoDB, tên miền instance/Host, URL webhook (Test/Production), số điện thoại mẫu, các header chứa tên miền nguồn, tên workspace cụ thể.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 7. Điểm đã xác minh / cần xem lại

- ASR: "nốt nằm nó quên đi" ⚠ = node NocoDB; "API tốt" = API Token; "hot" = Host; "bay" = base; "gục space" = workspace; "N88N" = n8n; "đem/đen dòng" = delete row; "ghét" = get; "webhub" = webhook; "Font/phôn" = phone; "Red Money" = Get Many; "equi" = eq; "finish notes" ⚠ = Respond: When Last Node Finishes; "xếp vào lại" = save.
- ⚠ [06:00–06:04] thao tác bật trả kết quả ở Webhook không thấy rõ trên khung hình.
