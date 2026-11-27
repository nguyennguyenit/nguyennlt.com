# Bài 13 — Super Ads: Hướng dẫn đẩy data cũ trong mess lên dataset qua cổng business_messaging

> Nguồn: `Bài 13 Super Ads – Hướng dẫn cách đẩy data cũ trong mess lên dataset qua cổng business_messaging.mp4` (25:10). Transcript: `transcripts/bai-13.md`. Ảnh màn hình: `frames/bai-13/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Meta:** = đối chiếu tài liệu chính thức của Meta. Khi lời giảng/slide khác tài liệu Meta, **lấy Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.

## 1. Tóm tắt

- Thực hành dùng tool của giảng viên (đã đăng ký ở Bài 09) để đẩy data cũ trong mess lên dataset: dữ liệu để trên **NocoDB**, **n8n** đọc từng dòng và **POST** sang **API của giảng viên** (`go.n8n.app/webhook/upload-dataset-messenger…`), API đó gửi lên dataset qua cổng business_messaging [00:04–01:47; 15:12–15:45].
- Mỗi dòng gồm **PSID, page ID, money, dataset ID, token dataset, status**; gửi kèm **ID tài khoản Telegram (t_id)** và **source** (1 = Pancake, 2 = Smax) [05:12–08:25; 16:16–18:41].
- Đặt lịch quét, **mỗi dòng cách 1 phút**, gửi xong đánh dấu status = 1; giảng viên khuyên **giãn 5–10 phút một đơn "để giống thật hơn"**, tránh đẩy ồ ạt [20:39–24:35].
- Có **template** và đoạn mã API kèm bài [19:32–19:40; 24:47–24:56].
- **Meta (chuẩn):** giãn cách để đơn cũ "giống thật" **không thay đổi được `event_time`** — sự kiện cũ hơn 7 ngày vẫn không hợp lệ; và token dataset gửi cho bên thứ ba là **quyền gửi sự kiện vào dataset của bạn** (mục 8).

## 2. Sơ đồ "Hướng dẫn đẩy data cũ trong mess lên dataset qua cổng business_messaging" (frame 001)

```mermaid
flowchart LR
  DT["Datatable"] --> NC["nocodb"]
  TA["Tool automation"] --> N8["n8n"]
  NC --> N8 --> DS["Dataset"]
```

## 3. Đăng ký công cụ [01:47–04:34] (frame 002–008)

- **NocoDB**: gói **Business đang miễn phí** — trên trang giá ghi **300k rows/workspace**, 20 users, 25 GB storage; giảng viên cho rằng dữ liệu vài năm khó vượt 300.000 dòng [01:52–02:35].
- **n8n** (n8n.io): đăng ký tài khoản cloud, dùng thử **14 ngày**; có thể đăng ký nhiều tài khoản để test [02:37–04:34].

## 4. Tạo bảng trên NocoDB [04:34–08:25] (frame 009–012)

- Tạo Base **"Datacu"**, Table **"datacu"** [04:34–05:12].
- Cột (frame 012): `pid` (PSID), `page_pid` (page ID), `money` (Currency, VND), `dataset_id`, `token_dataset` (Long text), **`status`** (mặc định **0** = chưa up; **1** = đã up) [05:12–07:18].
- Upload file **CSV** đã xử lý ở Bài 10/11 (menu ⋯ → Upload) [07:18–08:25].
- **Mỗi page có dataset khác nhau** → chọn đúng dataset của page [08:13–08:25].

### Lấy dataset ID và token [08:25–11:20] (frame 015–021)
- Page phải **liên kết trước** trên hệ thống của giảng viên (kiểm tra bằng `/page_info` trên bot Telegram) [08:40–08:55].
- Vào **BM liên kết với page** → **Tập dữ liệu** → chọn dataset gắn với page → **Mở trong Trình quản lý sự kiện** → **Cài đặt** [09:11–09:56]:
  - **ID tập dữ liệu** = dataset ID [10:01–10:13].
  - Mục **"Thiết lập tích hợp trực tiếp" → "Tạo mã truy cập"** → copy = token dataset [10:13–10:33].
- Dòng mẫu: `pid` 123456789, `page_pid` 115618124963687, `money` 550.000 đ, `dataset_id` 1191478825352230, `token_dataset` EAAMY3er… (frame 021–023).
- Page ID trong file phải **khớp page đã liên kết** và đã được **thêm trên hệ thống của giảng viên** [10:54–11:11].

## 5. Workflow n8n [11:20–24:10] (frame 024–068)

```mermaid
flowchart LR
  T1["When clicking 'Test workflow'"] --> NC["NocoDB<br/>getAll: status = 0, limit 100"]
  T2["Schedule Trigger<br/>mỗi 1 giờ, phút 45"] --> NC
  NC --> LP["Loop Over Items"] -- "loop" --> H["HTTP Request<br/>POST API giảng viên"]
  H --> N2["NocoDB1<br/>update: status = 1"] --> W["Wait 1 phút"] --> LP
```

### 5.1. Kết nối NocoDB [11:24–12:39] (frame 025–028)
- Node **NocoDB → Get Many Rows**; tạo credential **NocoDB Token account**: **API Token** (NocoDB → Account → **Tokens** → copy) và **Host** `https://app.nocodb.com/` → "Connection tested successfully" [11:24–12:20].
- Chọn Workspace, Base `Datacu`, Table `datacu`; thử ra dữ liệu [12:20–12:46].

### 5.2. Lọc dòng chưa gửi [13:25–14:48] (frame 030–035)
- Options → **Filter By Formula**: **`(status,eq,0)`** — `eq` là "bằng"; chỉ lấy dòng chưa đồng bộ lên dataset [13:39–14:21].
- Thử: 7 dòng, đổi 3 dòng thành 1 → còn 4 dòng (frame 034–035) [14:21–14:48].

### 5.3. Lặp từng dòng và gửi [14:48–20:39] (frame 036–055)
- Thêm **Loop Over Items** [14:48–15:05].
- Thêm **HTTP Request**: **POST** tới link API giảng viên để trên video (`https://go.n8n.app/webhook/upload-dataset-messenger…` ⚠ phần cuối bị che) [15:12–15:40].
- Body **Form Data** (cách dễ nhất, không cần viết mã) [15:45–16:10]:

  | Tham số | Giá trị |
  |---|---|
  | `page_id` | `{{ $('NocoDB').item.json.page_pid }}` |
  | `t_id` | **ID tài khoản Telegram** (lấy từ `/account_info` trên bot; mỗi người một ID) |
  | `pid` | `{{ $('NocoDB').item.json.pid }}` |
  | `value` | `{{ $('NocoDB').item.json.money }}` (giá trị đơn hàng) |
  | `source` | `1` = Pancake, `2` = Smax (hệ thống mới hỗ trợ hai nền tảng này) |
  | `id_dataset` | `{{ $('NocoDB').item.json.dataset_id }}` |
  | `token_dataset` | `{{ $('NocoDB').item.json.token_dataset }}` |

  [16:16–19:30]
- Chạy thử báo lỗi `error -3` — **"Page: chưa được kích hoạt trên tài khoản của bạn."**; nguyên nhân trong demo: page và dataset chưa liên kết, PSID điền sai, thiếu token/ID dataset; truyền `t_id` chưa đăng ký cũng báo page chưa đăng ký trên tài khoản → **phải đăng ký** mới dùng được (frame 053–055) [18:48–20:39].

### 5.4. Cập nhật, chờ, đặt lịch [20:39–24:10] (frame 056–068)
- Node **Wait**: **1 phút** sau mỗi dòng, rồi quay lại vòng lặp [20:39–21:20].
- **Schedule Trigger**: giảng viên tính — mỗi giờ quét, lấy **Limit 100** dòng; 100 dòng × 1 phút = 100 phút, nên đặt **1 giờ 45 phút** để không chồng lần quét (màn hình: Hours, Trigger at Minute 45) [21:26–22:53].
- Node **NocoDB1 → Update a row**: `Id = {{ $('NocoDB').item.json.Id }}`, **`status = 1`** (frame 065) [22:53–23:41].
- Nối các node, **bật Active** để chạy liên tục: quét → gửi → cập nhật [23:41–23:56].

## 6. Lời khuyên của giảng viên về tốc độ đẩy [20:55–24:35]

- Đẩy dữ liệu lên **giãn ra 5–10 phút một đơn "để cho nó giống thật hơn"**, hoặc 30 giây / 1–2 phút; demo dùng 1 phút [20:55–21:20].
- **Tránh đẩy ồ ạt** — đẩy nhiều trong thời gian ngắn "không giải quyết vấn đề"; có thời gian thì **5 phút một dữ liệu** [24:11–24:35].

## 7. Lưu ý

- Phần này "quan trọng nhất và khó nhất"; xem kỹ, không tua; không hiểu thì dừng lại xem lại [00:04–00:38; 24:35–24:50].
- Giảng viên share **template n8n** và **đoạn mã API** (file txt) [24:01–24:11; 24:50–24:56].

## 8. Meta (chuẩn)

| Điểm trong bài | Tài liệu Meta | Kết luận |
|---|---|---|
| Sự kiện nhắn tin gửi theo PSID + page ID | Payload Messenger mẫu của Meta: `action_source = business_messaging`, `messaging_channel = messenger`, `user_data` gồm `page_id` + `page_scoped_user_id` (PSID), kèm `event_time` | Khớp dữ liệu cần (PSID, page ID, money) |
| "Data cũ", giãn 5–10 phút một đơn **"để giống thật hơn"** | `event_time` = **thời điểm sự kiện thực sự xảy ra**, sớm hơn lúc gửi tối đa **7 ngày**; request có sự kiện cũ hơn bị **lỗi toàn bộ**. Khi dùng Conversions API, nhà quảng cáo cam kết `action_source` chính xác | Giãn cách không làm đơn cũ thành sự kiện hợp lệ; đơn cũ hơn 7 ngày chỉ "lên được" nếu khai **sai thời điểm** — đúng loại "fake số liệu" mà chính Bài 12 cấm |
| `action_source = business_messaging` | Theo Meta: chuyển đổi **đến từ quảng cáo click-to-Messenger/Instagram/WhatsApp**; sự kiện nhắn tin chỉ đại diện cho tương tác **trong luồng chat** | Đơn mess không đến từ quảng cáo CTM không đúng định nghĩa nhãn này |
| Gửi **token dataset** vào API của bên thứ ba | Trình quản lý sự kiện ghi: lưu mã truy cập ở nơi an toàn, Facebook không lưu lại. Partner chỉ được gửi dữ liệu doanh nghiệp đã cấp quyền | Token cho phép **gửi sự kiện vào dataset của bạn**; giao cho ai thì người đó gửi được. Cân nhắc rủi ro, thu hồi/tạo lại token khi không dùng |
| "Đẩy ồ ạt không giải quyết vấn đề" | Meta khuyến nghị gửi **realtime hoặc theo lô gần realtime**; không có quy tắc giãn cách | Giãn cách là thói quen của giảng viên |

Nguồn: [Meta — Conversions API for Business Messaging (payload Messenger)](https://developers.facebook.com/documentation/ads-commerce/conversions-api/business-messaging); [Meta — Server event parameters (`event_time`, `action_source`)](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event); [Meta — Customer information parameters (`page_id`, `page_scoped_user_id`)](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/customer-information-parameters); [Meta — Conversions API Best Practices](https://developers.facebook.com/documentation/ads-commerce/conversions-api/best-practices).

**Cách hợp chuẩn cho data cũ:** đơn chốt qua mess trong **7 ngày gần nhất** gửi bằng `event_time` đúng lúc mua; data cũ hơn dùng tạo **Custom Audience từ danh sách khách hàng** (xem Bài 05, Bài 08). Nguồn: [Meta — Customer File Custom Audiences](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/custom-audiences).

## 9. Nội dung xác nhận hoặc bổ sung từ màn hình

- Sơ đồ Datatable/nocodb/Tool automation/n8n/Dataset (frame 001); trang giá NocoDB (frame 002); đăng ký n8n (frame 003–008).
- Cấu trúc bảng NocoDB, cấu hình từng node n8n, tham số Form Data, lỗi `error -3` (mục 4–5) — chỉ có trên màn hình.
- Màn hình Meta Business Suite → Tập dữ liệu → dataset "Demo" (ID 1191478825352230, chủ sở hữu GDT Automation; 3 người có quyền kiểm soát, gồm "Conversions API System User") (frame 017–020).
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 10. Điểm đã xác minh / cần xem lại

- "map", "mét" = mess; "cổ bin matching" = cổng business_messaging.
- "Nucodb", "NoCoreDB", "nôco", "nôcolib" = **NocoDB**; "l8n.io", "tấm nào" = **n8n**; "RedManyRaw" = Get Many Rows.
- "kẹt bôi", "tẹt bô" [02:06; 02:31] ⚠ — có thể là "thoải mái"/"free".
- "mèo ảo", "mèo đi" [02:55–03:02] ⚠ — có thể là "email ảo" (email tạm để đăng ký).
- "tên đi", "tiên đi", "TID", "TDI" = `t_id` (ID tài khoản Telegram); "ớt cao" [17:03] = `/account_info`.
- "suộc" = `source`; "S-Max" = **Smax**.
- "PED", "pet id", "tết pd" = page ID; "PSD" [19:24] = PSID.
- "local" [23:02] = node NocoDB (update).
- URL API đầy đủ bị che trên màn hình ⚠ — lấy từ template của giảng viên.
