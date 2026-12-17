# Bài 38 — STTTv4: Hướng dẫn gửi ZNS bằng automation nocode với API được cung cấp sẵn

> Nguồn: `videos/Bài 38 STTTv4 – Hướng dẫn gửi ZNS bằng automation nocode với API được cung cấp sẵn.mp4` (10:45). Transcript: `transcripts/bai-38.md`. Ảnh màn hình: `frames/bai-38/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức (Zalo ZBS/ZNS, Zalo OA API, n8n), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Bối cảnh: ZNS/ZBS, access token & refresh token [Bài 12](bai-12-gioi-thieu-zalo-oa-zns.md), [Bài 13](bai-13-api-zalo-oa-zns.md), [Bài 14](bai-14-zalo-oa-zca-dev-zalo.md), xin template [Bài 15](bai-15-xin-template-zns.md); n8n HTTP Request/Webhook [Bài 24](bai-24-cac-node-hay-dung-trong-automation.md); dùng ChatGPT hỗ trợ code [Bài 28](bai-28-su-dung-chat-gpt-de-lam-workflow-automation-hieu-qua-hon.md).

## 1. Tóm tắt

- Theo giảng viên: ZNS "chỉ dùng API của Việt Nam" nên n8n phải **host ở Việt Nam** (tự cài VPS hoặc mua tài khoản của giảng viên) [00:03–00:31], [10:01–10:25].
- Luồng: **Webhook** nhận dữ liệu đơn → **HTTP Request** gọi API của khoá (`event = get_token`) lấy **access token** Zalo → **HTTP Request1** gọi API Zalo kèm header `access_token` và body JSON `phone` / `template_id` / `template_data` / `tracking_id` [00:42–04:13], [04:15–09:52].
- `template_data` copy từ **"Mẫu code ví dụ"** của mẫu ZNS trong trang quản lý ZNS (bỏ dấu phẩy thừa) [03:01–03:38].
- SĐT phải ở dạng **84…**: dùng `.slice(-9)` (hỏi ChatGPT) lấy 9 số cuối rồi ghép `84` phía trước [03:38–03:52], [08:33–09:48].
- `tracking_id` = mã đơn (hoặc mã tự đặt) để đối soát [04:06–04:13], [08:26–08:32].
- ⚠ Màn hình: node gửi dùng **GET** `https://openapi.zalo.me/v3.0/oa/message/cs` — đây là API **tin Tư vấn OA**, **không phải** API gửi ZNS (chuẩn: **POST** `https://business.openapi.zalo.me/message/template`). Video **không** cho thấy kết quả gửi thành công.

## 2. Sơ đồ workflow (frame 023, 026)

```mermaid
flowchart LR
  P["Postman / hệ thống đơn hàng"] -->|"POST date, orderId, name, status, phone"| W["Webhook"]
  W --> T["HTTP Request: API khoá, event get_token"]
  T -->|"access_token"| Z["HTTP Request1: gọi API Zalo"]
  Z -->|"header access_token + JSON phone, template_id, template_data, tracking_id"| K["Khách nhận tin ZNS trên Zalo"]
```

## 3. Lấy access token [00:42–02:01] (frame 002–003)

- Postman collection **API ZNS** gồm: `Add + Update Token`, `Get Token`, `Gửi ZNS` [00:42–00:59].
- Request **Get Token**: `POST` tới webhook API của khoá (URL ẩn), Body `form-data`:

| Key | Ghi chú |
|---|---|
| `order_id` | mã đơn hàng của bạn trên hệ thống Noti (khoá STTTv4) [01:17–01:23] |
| `tracking_id` | mã tuỳ chọn |
| `event` | `get_token` |
| `appid` | App ID Zalo đã nhập ở bước trước [01:30–01:45] |
| `secret_key`, `access_token`, `refresh_token` | có trong Postman nhưng **không tick** khi get token |

- Tạo node **HTTP Request** (copy cấu hình từ Postman) → Test step → output: `error: 0`, `message: Success`, `ketqua: Lấy thông tin thành công`, `access_token`, `tracking_id`, `copyright` [01:06–02:01] (frame 003).
- Theo giảng viên: khi token hết hạn, gọi lại đúng key này để lấy token mới [01:50–01:56] ⚠ ASR.

## 4. Node gửi tin (HTTP Request1) [02:03–04:13] (frame 004–011)

- Postman **Gửi ZNS** (frame 004): `POST https://openapi.zalo.me/v3.0/oa/message/cs`, Body raw JSON:

```json
{
"phone":"{{phone84}}",
"template_id":"{{template_id}}",
"template_data":
{
"name":"{{name}}",
"orderId": "{{orderId}}",
"phone": "{{phone}}",
"totalmoney": {{totalmoney}},
"date": "{{date}}" ,
"address":"{{address}}",
"status":"{{status}}"
},
"tracking_id":"{{tracking_id}}"
}
```

- Node **HTTP Request1** (frame 005, 007): Method **`GET`** (mặc định, không đổi trên màn hình), URL `https://openapi.zalo.me/v3.0/oa/message/cs`, Authentication None; **Send Headers**: Name `access_token`, Value `{{ $('HTTP Request').item.json["access_token"] }}`; **Send Body**: Body Content Type `JSON`, Specify Body `Using JSON`, JSON để **Expression** [02:18–02:57].
- Trang **ZNS → Quản lý mẫu ZNS** (frame 008–009, 013): thông tin mẫu (Đơn giá chuẩn `200 đ/ZNS`, Mục đích gửi ZNS `Giao dịch`, Ztime `7200`), bảng **Tham số** (`<name>` Tên khách hàng (30) string; `<orderId>` Mã số (30) string; `<date>` Thời gian (20) date; `<status>` Trạng thái giao dịch (30) string) và **Mẫu code ví dụ**:

```json
{
"date": "01/08/2020",
"orderId": "orderId",
"name": "name",
"status": "status"
}
```

  Copy đoạn này dán vào `template_data`, **bỏ dấu phẩy** thừa [03:01–03:31].
- `phone` dạng **84** + số (bỏ số 0 đầu) [03:38–03:52]; `template_id` = **ID mẫu** copy từ trang mẫu [03:52–04:00]; `tracking_id` thường là **mã đơn** hoặc mã để tracking về sau [04:06–04:13].

## 5. Webhook và truyền biến [04:15–08:33] (frame 012–020)

- Thêm trigger **Webhook** (POST, Test URL) để hệ thống khác bắn thông tin về [04:15–04:30].
- Postman bắn thử body **raw JSON** (`date`, `orderId`, `name`, `status`) → lỗi `422 Unprocessable Entity` (frame 016, 018):

```json
{
  "code": 422,
  "message": "Failed to parse request body",
  "hint": "Expected double-quoted property name in JSON at position 103"
}
```

  [INFERENCE] do **dấu phẩy thừa** sau `"status": "Thành công",` trong JSON. Giảng viên chuyển sang **form-data** (`date`, `orderId`, `name`, `status`, sau đó thêm `phone`) thì webhook nhận được → **pin** dữ liệu [05:17–07:31].
- Truyền biến vào JSON (frame 020): nếu biến chưa "xanh" thì **tự thêm `{{ }}`** [07:51–08:26]; `tracking_id` = `orderId` [08:26–08:32].

## 6. Đổi số 0 thành 84 bằng `.slice(-9)` [08:33–09:52] (frame 021–022)

- Hỏi ChatGPT: "lấy 9 chữ số cuối cùng của dãy số trong n8n" → gợi ý `numberString.slice(-9)` [08:43–09:27] (frame 021).
- Biểu thức cuối (frame 022):

```
{
"phone":"84{{ $('Webhook').item.json["body"]["phone"].slice(-9) }}",
"template_id":"<template_id>",
"template_data":
{
"date": "{{$('Webhook').item.json["body"]["date"]}}",
"orderId": "{{$('Webhook').item.json["body"]["orderId"]}}",
"name": "{{$('Webhook').item.json["body"]["name"]}}",
"status": "{{$('Webhook').item.json["body"]["status"]}}"
},
"tracking_id":"{{$('Webhook').item.json["body"]["orderId"]}}"
}
```

  Result: `"phone":"84<9 số>"` [09:27–09:48]. Theo giảng viên: "cái này nó đã gửi được rồi" [09:48] — màn hình **không** có lần chạy HTTP Request1 hay tin nhận trên Zalo.

## 7. Host n8n ở Việt Nam [10:01–10:30] (frame 024–025)

- Theo giảng viên: gửi ZNS cần n8n **host ở Việt Nam**; tự cài trên VPS (hỏi ChatGPT, ví dụ prompt "Hướng dẫn tôi cách cài n8n trên vps sử dụng tên miền …" → các bước Docker/Docker Compose, Nginx reverse proxy, SSL Let's Encrypt/Certbot, bảo mật Basic Auth/firewall) hoặc liên hệ giảng viên mua tài khoản [10:01–10:25].

## 8. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Gửi ZNS bằng `GET https://openapi.zalo.me/v3.0/oa/message/cs` | ZBS "Hướng dẫn gửi API": **POST `https://business.openapi.zalo.me/message/template`**, `access_token` ở header. Zalo OA API: `https://openapi.zalo.me/v3.0/oa/message/cs` là API **gửi tin Tư vấn** (POST, `recipient.user_id`, `message`) | **Lệch**: sai endpoint và sai method. Sửa node: Method **POST**, URL `https://business.openapi.zalo.me/message/template` |
| Body `phone`, `template_id`, `template_data`, `tracking_id` | ZBS: 4 tham số bắt buộc; `phone` viết theo mã quốc gia (0987654321 → 84987654321); `tracking_id` do doanh nghiệp tự đặt, **tối đa 48 ký tự, không ký tự đặc biệt** | **Khớp** cấu trúc body |
| `84` + `.slice(-9)` | ZBS: số điện thoại viết theo mã quốc gia | Khớp với số 10 chữ số bắt đầu bằng 0; [INFERENCE] số đã có dạng `84…`/`+84…` cũng ra đúng 9 số cuối, nhưng số sai độ dài sẽ ra số sai — nên kiểm tra độ dài trước |
| Access token lấy qua API của khoá | ZBS: access token **hiệu lực 25 giờ**, dùng refresh token (**hiệu lực 3 tháng**) để tạo access token mới | Khớp hướng; token thật nên quản lý trong Credentials, không dán vào template (xem [Bài 13](bai-13-api-zalo-oa-zns.md)) |
| "ZNS chỉ dùng API Việt Nam" → n8n phải host ở VN | Tài liệu ZBS/ZNS đã đọc không nêu điều kiện IP Việt Nam; tài liệu Zalo Mini App chỉ nói API server-to-server có thể "không hoạt động… do các cơ chế như CORS hoặc chặn IP" | ⚠ **Chưa xác minh** bằng tài liệu chính thức; nhận định thực tế của giảng viên |
| Webhook trả 422 khi gửi JSON có dấu phẩy thừa | n8n Webhook nhận JSON hợp lệ; lỗi parse trả "Failed to parse request body" | Khớp (lỗi do JSON sai cú pháp) |

Nguồn: [Zalo Business Solutions — Hướng dẫn gửi API](https://zalo.solutions/business-message/guidelines/gui-api); [Zalo for Developers — Gửi ZNS](https://developers.zalo.me/docs/zalo-notification-service/gui-tin-zns/gui-zns); [Zalo Platform — Gửi tin Tư vấn (`/v3.0/oa/message/cs`)](https://docs.zaloplatforms.com/docs/OA/tin-nhan/tin-tu-van/gui-tin-tu-van-theo-mau-yeu-cau-thong-tin-nguoi-dung); [Zalo Mini App — Lỗi kỹ thuật thường gặp](https://miniapp.zaloplatforms.com/documents/intro/frequently-solved-issues); [n8n — HTTP Request](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest); [n8n — Webhook](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook).

## 9. Nội dung xác nhận hoặc bổ sung từ màn hình

- Request Postman, cấu hình HTTP Request/HTTP Request1, trang Quản lý mẫu ZNS, lỗi 422, biểu thức cuối — chỉ có trên màn hình.
- **Không chép:** URL webhook API khoá và webhook n8n, `appid`, `secret_key`, `access_token`/`refresh_token` (hiện rõ ở frame 002–007), `template_id` thực, số điện thoại, họ tên trong dữ liệu test, tên OA/doanh nghiệp, domain cá nhân trong prompt ChatGPT.
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 10. Điểm đã xác minh / cần xem lại

- "ZS"/"ZIS" = ZNS; "hot" = host; "Ttp" = HTTP Request; "Noity" = Noti (hệ thống khoá học); "ven" = event; "kẻ vai đi" ⚠ = app ID; "áp sách cần"/"túc cần"/"xét có cần" = access token; "hết yêu" = header; "full" = phone; "ID dân hàng" = ID đơn hàng; "portman" = Postman; "starter" = status; "hoàng nhọn/ngọn nhọn" = ngoặc nhọn `{{ }}`; "chat dbt"/"trai dbt" = ChatGPT; "đoàn 5G" ⚠; "tấm lời" = n8n.
- ⚠ [01:50–01:56] câu về token hết hạn nghe không rõ.
- ⚠ [05:22–06:03] đoạn sửa lỗi request ("bị double gì đấy") — nguyên nhân thật xem lỗi 422 ở mục 5.
- ⚠ Không có bằng chứng trên màn hình rằng tin ZNS đã gửi thành công với endpoint/method đang dùng.
