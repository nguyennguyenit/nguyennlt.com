# Bài 35 — STTTv4: Template đăng ký webhook trên kiotviet

> Nguồn: `videos/Bài 35 STTTv4 – Template đăng ký webhook trên kiotviet.mp4` (04:28). Transcript: `transcripts/bai-35.md`. Ảnh màn hình: `frames/bai-35/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức (KiotViet Public API Retail, n8n), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Bối cảnh: [Bài 31](bai-31-keo-don-hang-tu-qlbh-ve-database-trung-gian.md) (sơ đồ có nhánh KiotViet); cùng chuỗi: [Bài 32](bai-32-lay-du-lieu-tu-poscake-luu-ve-database-trung-gian.md), [Bài 33](bai-33-dang-ky-webhook-de-lay-du-lieu-tren-nhanh-vn.md), [Bài 34](bai-34-get-du-lieu-don-hang-tren-smax-app.md).

## 1. Tóm tắt

- KiotViet "hơi lằng nhằng", doc "không giải thích rõ" → giảng viên đưa **template n8n** để gọi API và **đăng ký webhook** (link file phía trên video) [00:03–00:39].
- Nhập **client_id**, **client_secret**, **Retailer** (tên gian hàng) vào node `set_kiotviet` → node `access_token_kiotviet` lấy token; các node API khác dùng chung token [00:53–01:10].
- Quan trọng nhất: **Get list webhook** xem đã đăng ký bao nhiêu; **DK webhook** để đăng ký (Type + Url); **Dell webhook** để xoá theo ID [01:14–02:05].
- Theo giảng viên: **mỗi loại (Type) sự kiện chỉ đăng ký được 1 webhook**; và khi dữ liệu nhiều, KiotViet **gom nhiều đơn bắn một lần** chứ không đẩy lần lượt [00:43–00:49], [03:19–03:58].

## 2. Template (frame 002–004, 006, 012)

```mermaid
flowchart LR
  W["Webhook (GET, gọi tay)"] --> S["set_kiotviet (client_id, client_secret, Retailer)"]
  S --> T["access_token_kiotviet (POST id.kiotviet.vn/connect/token)"]
  T --> G1["Get list hóa đơn / Get list order / Get Order / Get User / Get Customer / Get Hóa đơn (code) / Get vouchercampaign / Post voucher"]
  T --> L["Get list webhook (GET)"]
  T --> D["DK webhook (POST)"]
  T --> X["Dell webhook (DELETE /webhooks/{id})"]
  T --> H["HTTP Request (POST, chưa cấu hình)"]
```

Sticky note (frame 003), chép nguyên văn:

> **GET kiotviet** — Đoạn này dùng để lấy thông tin đưa vào API. Mình chỉ làm cái lấy thông tin để phục vụ check hoặc lấy thông tin khách hàng thôi. Để làm automation thì anh em nên làm webhook

> **Webhook kiotviet** — Mọi người chú ý là mỗi một loại type thì kiotviet chỉ cho phép đăng ký 1 webhook. Mình đọc doc thì k có phần này (hoặc là mình k nhìn thấy) nên anh em chú ý nhé. Link: https://www.kiotviet.vn/huong-dan-su-dung-public-api-retail/#_bookmark25 — đọc phần 2.11 nhé

## 3. Các bước

### 3.1. Thông tin kết nối [00:53–01:10] (frame 005)
- Node **set_kiotviet** (Edit Fields, Manual Mapping), Fields: `client_id`, `client_secret`, `Retailer` (String) — "client ID, secret và tên cửa hàng" [00:53–01:04].
- Node **access_token_kiotviet** (POST `https://id.kiotviet.vn/c…`) đã cấu hình sẵn — chỉ cần thay thông tin là chạy [01:04–01:10].

### 3.2. Webhook [01:14–02:05] (frame 006–008)
- **Get list webhook** (GET `https://public.kiotapi.com/…`): xem trên KiotViet đã có bao nhiêu webhook [01:14–01:25].
- **DK webhook** (POST): body mẫu (frame 007):

```json
{
  "Webhook": {
    "Type": "invoice.update",
    "Url": "<link webhook nhận dữ liệu>",
    "IsActive": "true",
    "Description": "invoice.update"
  }
}
```

  Chọn **Type**, điền **Url** = link webhook của mình → Test step [01:25–01:49].
- **Dell webhook** (frame 008): Method **DELETE**, URL `https://public.kiotapi.com/webhooks/<id>`; Send Headers: `Retailer` = `{{ $('set_kiotviet').item.json["Retailer"] }}`, `Authorization` = `Bearer {{ $('access_token_kiotviet').item.json["access_token"] }}`. ID lấy từ kết quả Get list webhook hoặc DK webhook [01:49–02:05].
- Các node get **hóa đơn**, **order**… có tham số ngày; xem thêm trong doc [02:05–02:24].

### 3.3. Doc mục 2.11 Webhook [02:24–04:09] (frame 009–011)
- Doc KiotViet có các Type: `customer.update`, `customer.delete` (`{"RemoveId": int []}`), `product.update`… (frame 009–010); **2.11.2 Hủy đăng ký Webhook**: `DELETE https://public.kiotapi.com/webhooks/{id}`, response `"Hủy đăng ký webhook thành công"` (frame 011).
- Theo giảng viên: mỗi Type chỉ đăng ký **1 webhook** → phải xác định rõ dùng vào việc gì trước khi đăng ký [03:19–03:34].
- Điểm yếu theo giảng viên: dữ liệu nhiều thì dù là webhook vẫn **không đẩy lần lượt**, mà "bắn một cục" nhiều đơn trong một lần [03:42–03:58].
- Đăng ký webhook đơn hàng thì dùng API trong template [03:58–04:09].

## 4. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Lấy token bằng client_id/secret | **2.2**: `POST https://id.kiotviet.vn/connect/token`, body `scopes=PublicApi.Access`, `grant_type=client_credentials`, `client_id`, `client_secret`; response `access_token`, `expires_in: 86400`, `token_type: Bearer` | **Khớp**; token sống **24 giờ** → workflow nên lấy token mới mỗi lần chạy (template đã làm vậy) |
| Header `Retailer` + `Authorization: Bearer` | Doc: header `"Retailer": tên gian hàng`, `"Authorization": Bearer {Mã Access Token}` | **Khớp** |
| DK webhook: body `Webhook{Type, Url, IsActive, Description}` | **2.11.1**: `POST https://public.kiotapi.com/webhooks`, `Webhook{Type, Url, IsActive (boolean), Description, Secret (không bắt buộc)}` | **Khớp**; doc có **Secret** để xác thực chữ ký — template không dùng. `IsActive` là boolean (template gửi chuỗi `"true"`) |
| Dell webhook `DELETE /webhooks/{id}` | **2.11.2** Hủy đăng ký Webhook: `DELETE https://public.kiotapi.com/webhooks/{id}` | **Khớp** |
| Get list webhook | **2.11.11** Danh sách webhook: GET `/webhooks`, `pageSize` mặc định 20, tối đa 100 | **Khớp** |
| "Mỗi Type chỉ 1 webhook" | Không tìm thấy câu này trong doc (giảng viên cũng ghi "đọc doc thì k có phần này") | ⚠ Nhận định thực nghiệm của giảng viên, chưa xác minh |
| "Bắn một cục" nhiều đơn | Payload webhook (vd `order.update`, `invoice.update`): `{Id, Attempt, Notifications:[{Action, Data:[…]}]}` — `Data` là **mảng** | **Khớp cấu trúc**: một lần gửi có thể chứa nhiều bản ghi → workflow nhận phải **lặp qua `Notifications[].Data[]`** |
| Webhook trigger cho template dùng GET | n8n Webhook node hỗ trợ chọn HTTP Method | Khớp; webhook nhận từ KiotViet phải là **POST** |

Nguồn: [KiotViet — Hướng dẫn sử dụng Public API Retail (2.2, 2.11)](https://www.kiotviet.vn/huong-dan-su-dung-public-api-retail/); [n8n Docs — Webhook node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook).

## 5. Nội dung xác nhận hoặc bổ sung từ màn hình

- Tên node, sticky note, body DK webhook, header Dell webhook chỉ có trên màn hình (mục 2–3). Workflow trên màn hình tên "SYNC database poscake" (đặt lại tên trong n8n của giảng viên).
- **Không chép:** client_id/client_secret, tên gian hàng, ID webhook, URL webhook bên thứ ba trong body mẫu, cookie/header trình duyệt ở INPUT node (frame 005).
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 6. Điểm đã xác minh / cần xem lại

- "kí ức Việt", "thằng kia Việt", "cướp Việt", "trước Việt" = **KiotViet**; "tablet"/"xe" = template; "webhub", "bác", "gác học" = webhook; "thai"/"tay" = Type; "script"/"xếp tôi cần" = client secret / access token; "rượu" = Retailer; "ghét clip có hấp" ⚠ = Get list webhook; "đi thu lò"/"đi" = Delete / ID.
- ⚠ [02:05–02:24] "mấy cái ngay này" — có lẽ tham số ngày (fromDate/toDate) ở các node get hóa đơn/order.
- ⚠ [03:47] "không đẩy cái dữ liệu lưu thang" — có lẽ "lần lượt".
