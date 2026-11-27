# Bài 29 — STTTv4: Dùng automation nocode kết hợp với data table

> Nguồn: `videos/Bài 29 STTTv4 – Dùng automation nocode kết hợp với data table.mp4` (07:51). Transcript: `transcripts/bai-29.md`. Ảnh màn hình: `frames/bai-29/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của công cụ (n8n, NocoDB, Lark, Google, Zalo OA/ZNS, Meta), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: token ZNS hết hạn ([Bài 13](bai-13-api-zalo-oa-zns.md)), lấy token Lark ([Bài 27](bai-27-midset-toi-uu-workflow.md)).

## 1. Tóm tắt

- Theo giảng viên: muốn automation hiệu quả cần một **database truy xuất nhanh**; **Google Sheet, Lark Base không phù hợp** khi cần tốc độ (vd gửi ZNS, bắn mail) [00:03–00:44].
- Giảng viên dùng **NocoDB**: "open source", cài được trên VPS; lúc quay gói **Business đang Free** (300.000 dòng/workspace) [00:51–01:39].
- Kết nối n8n ↔ NocoDB bằng **API Token** + **Host**; demo node NocoDB **Get Many** đọc bảng `Token`, lọc theo cột `OA` bằng **Where** `(OA,eq,demo1)` [02:08–05:56].
- Ứng dụng: lưu **token có hạn** (ZNS, Lark…) vào NocoDB để workflow đọc nhanh, **không gọi API lấy token mỗi lần chạy** — tránh bị giới hạn request/phút gây mất dữ liệu [06:03–06:55].
- **Đối chiếu**: NocoDB nay dùng **Sustainable Use License** (fair-code, không phải open source OSI); gói **Free hiện chỉ 1.000 record, 1.000 API/tháng**; n8n đã có sẵn **Data tables** (mục 6).

## 2. Sơ đồ (tổng hợp từ lời giảng)

```mermaid
flowchart LR
  R["Workflow lấy/refresh token (định kỳ)"] -->|"ghi token"| N["NocoDB: base Token ZNS, bảng Token (Token, OA)"]
  W["Workflow gửi ZNS / mail"] -->|"Get Many, Where (OA,eq,demo1)"| N
  N -->|"token"| W
  W --> S["Gửi tin"]
```

## 3. Vì sao cần database trung gian [00:03–01:39] (frame 001–004)

- Theo giảng viên: truy xuất thông tin **nhanh** mới làm automation được; Google Sheet hay Lark Base "hoàn toàn không phù hợp" với yêu cầu này [00:03–00:31].
- Việc cần nhanh: **gửi ZNS**, **bắn mail** [00:31–00:44].
- Giảng viên dùng **NocoDB** — "cũng là open source", cài được trên **VPS**; hiện **free**, gói Business free với "hơn **300.000 dòng** trên 1 Workspace"; nếu sau bắt trả phí thì mua VPS tự cài [00:51–01:39].
- Trang NocoDB (frame 003): "Build Databases As Spreadsheets : No-Coding Required"; "NocoDB Cloud is available for FREE in technical preview".
- Bảng giá lúc quay (frame 004, 010, 018):

| Gói | Giá (lúc quay) | Một số giới hạn trên màn hình |
|---|---|---|
| Startup | Free | 5 USERS; 10k rows/workspace; 1 GB storage; APIs - 5 Requests/second |
| Team | ~~$19 Fixed~~ Free / month / workspace | 10 USERS; 50k rows/workspace; 10 GB storage; APIs - 5 Requests/second |
| Business | ~~$99 Onwards~~ Free / month / workspace | 20 USERS; 300k rows/workspace; 25 GB storage; APIs - 5 Requests/second; Web-hooks with condition; Bulk edit records… |
| Enterprise | Contact Us | On Premise, Air Gapped, Dedicated Installation, SAML/SSO… |

## 4. Kết nối n8n với NocoDB [01:42–03:41] (frame 005–009)

1. Đăng ký **nocodb.com** (giảng viên đăng nhập bằng Google) [01:22–02:08].
2. Trong n8n tìm node **NocoDB**: Triggers (On a Schedule, On a Webhook call), Actions (**Create a row, Delete a row, Get a row, Get many rows, Update a row**) [02:08–02:33] (frame 006).
3. Tạo credential **"NocoDB Token account"** — Connect using **API Token** (hoặc User Token); trường **API Token** và **Host** (mặc định `http://localhost:8080`) [02:33–02:47] (frame 007).
4. Lấy token: NocoDB → **Account Settings → Tokens** → tạo token (đặt tên, vd "n8n") → copy [02:47–03:06] (frame 008).
5. Dán token; **Host** = `https://app.nocodb.com/` → "Connection tested successfully" [03:06–03:33] (frame 009).

## 5. Demo: bảng token và lọc [03:41–06:03] (frame 011–017, 019)

- **Create Base** "Token ZNS" → bảng **Token** gồm cột `Token` và `OA` (giá trị `demo1`, `demo2`; token điền ký tự giả) [03:41–05:17].
- Node NocoDB: Credential "Nocodb demo", Resource **Row**, Operation **Get Many**, Workspace, Base **Token ZNS**, Table **Token**, Return All (tắt), Limit 50 → Test step ra toàn bộ dòng (Id, Token, OA, CreatedAt, UpdatedAt) [04:26–05:00] (frame 013–016).
- Base ID báo đỏ thì bỏ chọn rồi chọn lại để tải danh sách base [04:37–04:46].
- Lọc chỉ lấy token của `demo1`: **Add Option → Where (formula)** — cột `OA`, toán tử **`eq`** ("bằng"), giá trị `demo1` → chỉ trả 1 dòng; không có điều kiện thì trả cả bảng [05:22–06:03].

## 6. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| "NocoDB cũng là open source" | NocoDB `LICENSE.md` (cập nhật 29/01/2026): nhánh master/develop theo **"Sustainable Use License"** — chỉ dùng/sửa cho **mục đích kinh doanh nội bộ** hoặc phi thương mại; phân phối chỉ khi miễn phí, phi thương mại | **Đã đổi**: NocoDB hiện là **fair-code/source-available**, không còn là open source OSI. Tự cài trên VPS cho doanh nghiệp mình vẫn được |
| "Gói Business đang free, 300.000 dòng/workspace" | Trang Pricing hiện hành: **Free** — 1,000 records, 1 GB, 1,000 APIs/month, 100 automation runs; **Plus** $12/seat/tháng (năm) — 50,000 records, 100,000 APIs/month; **Business** $24/seat/tháng (năm) — 300,000 records, 1,000,000 APIs/month | Ưu đãi "Business free" là **giai đoạn technical preview lúc quay**; hiện gói Free rất hạn chế (1.000 API/tháng không đủ cho workflow đọc token liên tục) |
| Credential NocoDB: API Token + Host | n8n Docs — NocoDB credentials: **API token (recommended)**; tạo ở **Account Settings → Tokens → Add new API token**; nhập **Host** (vd `http://localhost:8080`); User auth token đã **deprecated** từ NocoDB v0.205.1 | **Khớp** |
| Node NocoDB các thao tác | n8n Docs — NocoDB node: Row → **Create, Delete, Get, Get Many, Update a row** | **Khớp** |
| Cần database ngoài vì Google Sheet/Lark chậm | n8n Docs — **Data tables**: lưu dữ liệu ngay trong n8n "without relying on external database systems", dùng cho lookup table, lưu marker tránh chạy trùng, dữ liệu dùng lại giữa các workflow; thao tác qua **Data Table node** | Bổ sung: với n8n bản mới, lưu token/lookup có thể dùng **Data tables** sẵn có, không cần NocoDB |
| Lưu token vào bảng NocoDB | (thực hành bảo mật) | [INFERENCE] Bảng chứa token là dữ liệu nhạy cảm: giới hạn người truy cập base, không chia sẻ view công khai; token NocoDB của n8n cũng cần giữ kín |
| Google Sheet/Lark "không phù hợp" vì giới hạn request | Lark: List records giới hạn tần suất (xem [Bài 27](bai-27-midset-toi-uu-workflow.md)) | Lý do giới hạn tần suất là đúng hướng; "không phù hợp hoàn toàn" là nhận định của giảng viên |

Nguồn: [NocoDB — LICENSE.md](https://github.com/nocodb/nocodb/blob/develop/LICENSE.md); [NocoDB — Pricing](https://nocodb.com/pricing); [n8n Docs — NocoDB credentials](https://docs.n8n.io/integrations/builtin/credentials/nocodb); [n8n Docs — NocoDB node](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.nocodb); [n8n Docs — Data tables](https://docs.n8n.io/build/work-with-data/data-tables).

## 7. Nội dung xác nhận hoặc bổ sung từ màn hình

- Trang chủ, bảng giá NocoDB lúc quay, danh sách thao tác node NocoDB, form credential, trang API Tokens, cấu hình node Get Many và kết quả (mục 3–5) — chỉ có trên màn hình.
- **Không chép:** API Token NocoDB, email tài khoản, tên workspace, các token mẫu trong bảng.
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 8. Điểm đã xác minh / cần xem lại

- "LogBase", "bay trên lắc" = Lark Base; "docodb", "NoCoDB", "nó coi bì", "NoCodeB", "nôco db" = **NocoDB**.
- "nốt" = node; "Hot" = Host; "bão đỏ" [02:33] = báo đỏ (cảnh báo credential).
- "Nói Tấm Nò" [02:58] = tên token "n8n"; "Get Money" [04:31] = **Get Many**; "bay ID" = Base ID.
- "FQ" [05:43] = **`eq`** (equal); "đè mô một" = `demo1`.
- "túc cần có xét", "túc cần của lắc" [06:09] = token ZNS ⚠, token Lark; "Tiến Anh" [04:18] ⚠.
- "giới hạn với việc lấy trên một giây chân phút" [06:43] = giới hạn số request mỗi giây/phút.
