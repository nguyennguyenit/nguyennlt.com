# Bài 17 — DMT: Datatable là gì? Tại sao lại dùng datatable với n8n

> Nguồn: `videos/Bài 17 DMT – Datatable là gì- Tại sao lại dùng datatable với n8n.mp4` (05:46). Transcript: `transcripts/bai-17.md`. Ảnh màn hình: `frames/bai-17/` (16 khung hình: mindmap, canvas n8n, trang NocoDB).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức (**n8n**, **NocoDB**, **Google Sheets API**), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 16](bai-16-mindset-toi-uu-workflow.md); khoá cũ [STTTv4 Bài 29](../../stttv4-automation-va-ai/notes/bai-29-dung-automation-nocode-ket-hop-voi-data-table.md) (dùng automation nocode kết hợp data table — NocoDB).

## 1. Tóm tắt

- Định nghĩa của giảng viên: **"datatable là nơi để lưu trữ dữ liệu thao tác nhanh với n8n"** — không phải SQL [00:19–00:46].
- Lý do: lưu bằng **Google Sheets** qua n8n bị **giới hạn** (kết nối qua Google Cloud Console bản "dev"; đọc/ghi quá nhanh — "hình như 4 lần/giây" — bị Google chặn → workflow hỏng) [01:03–02:14].
- n8n có node cho datatable như **NocoDB** và **Supabase**; giảng viên quen dùng **NocoDB** (giống Airtable) [02:14–03:04].
- NocoDB: gói Business đang **Free**; có thể **self-host** như n8n → đọc/ghi nhanh hơn, ít lag hơn bản Cloud; hoặc dùng Cloud đăng ký free [03:04–04:14].
- Dùng datatable làm **data trung gian** (đơn hàng, sản phẩm, khách hàng) để đọc/ghi nhanh [04:28–04:47].
- Không dạy SQL vì câu lệnh phức tạp, là rào cản với người mới [04:49–05:36].

```mermaid
flowchart LR
  N8N["Workflow n8n"] -->|"đọc/ghi liên tục"| GS["Google Sheets (dễ bị giới hạn)"]
  N8N -->|"đọc/ghi nhanh"| DT["Datatable: NocoDB / Supabase"]
  DT --> TG["Data trung gian: đơn hàng, sản phẩm, khách hàng"]
```

## 2. Mindmap nhánh Datatable (frame 001, 016, nguyên văn)

- **Datatable** → "Datatable là gì? Tại sao lại dùng datatable với n8n" → **"datatable là nơi để lưu trữ dữ liệu thao tác nhanh với n8n"**, **SQL**; "Datatable kết hợp với n8n"; "Workflow thực tế có sử dụng datatable".

## 3. Vì sao không dùng Google Sheets [01:03–02:14] (frame 003–005)

- Đọc/ghi Sheet bằng n8n phải tạo Google Cloud Console để kết nối; theo giảng viên đó là "bản dev" nên giới hạn nhiều [01:14–01:35].
- Datatable cần **đọc/ghi liên tục, tốc độ nhanh, không bị limit** [01:35–01:47].
- Theo giảng viên: Google Sheets đọc/ghi quá nhiều — "hình như 4 lần trên 1 giây" — thì bị limit, Google chặn → workflow hỏng, lỗi [01:47–02:07].
- Frame 003/005: danh sách node Google Sheets — **Actions (10)**: Create spreadsheet, Delete spreadsheet, Append or update row in sheet, Append row in sheet, Clear sheet, Create sheet, Delete sheet, Delete rows or columns from sheet, Get row(s) in sheet, Update row in sheet; **Triggers (3)**.

## 4. NocoDB và Supabase [02:14–04:14] (frame 007–014)

- n8n có các node datatable "rất hay": **NocoDB**, **Supabase** (frame 007: Supabase **Actions (5)** — Create a row, Delete a row, Get a row, Get many rows, Update a row) [02:14–02:36].
- Giảng viên quen dùng **NocoDB** và sẽ hướng dẫn NocoDB; Supabase "cũng được" [02:36–02:47].
- NocoDB "giống như Airtable" [03:00–03:04].
- Trang **Pricing** NocoDB (frame 010/014, lúc quay): Startup **Free** (5 users, 10k rows/workspace, 1 GB storage, APIs - 5 Requests/second…); Team **Free** (10 users, 50k rows, 10 GB, APIs - 5 Requests/second…); **Business Free** (gạch giá cũ; 20 users, 300k rows/workspace, 25 GB storage, APIs - 5 Requests/second, Webhooks…); Enterprise **Contact Us** (On Premise, Air Gapped…). Theo giảng viên: Business "đang cho free, chạy tẹt bô" nhưng API giới hạn requests/giây [03:11–03:35].
- NocoDB **self-host** được, tương tự n8n — tìm hướng dẫn trên mạng hoặc ChatGPT (frame 012–013: tìm "nocodb selfhost" → NocoDB Quick start, Self Hosting NocoDB…) [03:35–03:56].
- Theo giảng viên: bản self-host đọc/ghi nhanh hơn nhiều, đỡ lag hơn Cloud; không thì dùng Cloud đăng ký free [03:56–04:14].

## 5. Data trung gian và vì sao không dạy SQL [04:14–05:36]

- Kết hợp datatable để tăng tốc xử lý workflow, giảm lỗi khi chạy [04:14–04:28].
- Làm **data trung gian** để request nhanh: lưu thông tin đơn hàng, sản phẩm, khách hàng; đọc/ghi, lấy ra gửi thông tin đi rất nhanh — "cách dễ nhất" [04:28–04:47].
- Không nói về **SQL**: cần câu lệnh phức tạp, là rào cản với người mới; ai biết SQL thì dùng n8n với SQL rất dễ. Giảng viên chọn datatable "dễ nhất" để học nhanh nhất [04:49–05:36].

## 6. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| "Datatable" = nơi lưu trữ thao tác nhanh với n8n (dùng NocoDB/Supabase) | n8n hiện có tính năng **Data tables** tích hợp sẵn: "Data tables integrate data storage within your n8n environment… without relying on external database systems" (lưu dữ liệu giữa các workflow, chống chạy trùng, lookup table…) | **Bổ sung quan trọng**: trong n8n, "Data tables" là **tính năng nội bộ** riêng; cách gọi của giảng viên chỉ chung các CSDL ngoài như NocoDB/Supabase — dễ nhầm khi đọc docs [INFERENCE] |
| Google Sheets bị limit "hình như 4 lần/giây" | Google Sheets API: **Read requests 300/phút/project, 60/phút/user/project; Write requests 300/phút/project, 60/phút/user/project** | ⚠ **Lệch con số**: giới hạn tính **theo phút** (60/phút/user ≈ 1 request/giây/user), không phải "4 lần/giây"; vượt quota thì lỗi 429 — ý "dễ bị chặn khi đọc/ghi dồn dập" **đúng** |
| NocoDB có node trong n8n | n8n có node **NocoDB** | **Khớp** |
| NocoDB tự host được | NocoDB docs có hướng dẫn self-hosting (Docker…) | **Khớp** |
| NocoDB Business đang Free; API 5 requests/giây | Pricing hiện tại có giới hạn **API calls/month** (ví dụ 1,000 / 100 trên một số gói; Unlimited trên gói cao) | ⚠ Bảng giá đã thay đổi so với lúc quay — kiểm tra lại trang Pricing trước khi dùng |
| Supabase có node trong n8n | Node Supabase (Create/Delete/Get/Get many/Update a row — theo màn hình) | **Khớp** (theo màn hình) |

Nguồn: [n8n docs — Data tables](https://docs.n8n.io/data/data-tables/); [n8n docs — NocoDB node](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.nocodb/); [n8n docs — Google Sheets node](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.googlesheets/); [Google — Sheets API usage limits](https://developers.google.com/workspace/sheets/api/limits); [NocoDB — Pricing](https://www.nocodb.com/pricing); [NocoDB — Self-hosting with Docker](https://nocodb.com/docs/self-hosting/installation/docker).

## 7. Nội dung xác nhận hoặc bổ sung từ màn hình

- Danh sách action Google Sheets/Supabase, bảng giá NocoDB lúc quay và kết quả tìm kiếm chỉ có trên màn hình.
- **Không chép:** tên workspace, tên miền instance.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 8. Điểm đã xác minh / cần xem lại

- ASR: "L8N/N88N" = n8n; "bản đép" = bản dev; "lơi đọc" ⚠ = nơi đọc (ghi); "NokuDB/NoCoreDB/nôco db" = NocoDB; "Subbay" = Supabase; "Ethable" = Airtable; "xe hot" = self-host; "chat dbt" = ChatGPT; "group flow" = workflow; "công lệ" = câu lệnh; "50.000 dây" ⚠ = (giới hạn requests — không rõ).
- ⚠ [03:25–03:35] con số giới hạn API NocoDB transcript không rõ; màn hình ghi "APIs - 5 Requests/second".
