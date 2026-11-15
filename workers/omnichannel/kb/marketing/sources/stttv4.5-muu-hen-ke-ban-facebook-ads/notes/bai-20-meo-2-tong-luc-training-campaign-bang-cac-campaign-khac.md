# Bài 20 — STTTv4.5: Mẹo 2 – Tổng lực training campaign bằng các campaign khác

> Nguồn: `videos/Bài 20 STTTv4.5 – Mẹo 2 – Tổng lực training campaign bằng các campaign khác.mp4` (05:30). Transcript: `transcripts/bai-20.md`. Ảnh màn hình: `frames/bai-20/` (11 khung hình: canvas n8n, node Meta Dataset, sơ đồ Lark).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **Meta** (Conversions API, Ads Manager), **lấy tài liệu Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 11](bai-11-cac-thong-tin-quan-trong-can-chu-y-voi-dataset-messenger-tin-nhan.md) (đổi AD ID để training), [Bài 13](bai-13-luu-y-khi-day-du-lieu-cu-len-dataset.md) (chỉ số Ads Manager bị sai khi đẩy vào quảng cáo chỉ định), [Bài 15](bai-15-push-data-cu-tu-quang-cao-chuyen-doi-nay-len-ads-chuyen-doi-khac.md) (node Meta Dataset bản website), [Bài 19](bai-19-meo-1.md) (Mẹo 1).

## 1. Tóm tắt

- Mẹo giảng viên "tình cờ phát hiện" khi tổ chức một **event offline**: workflow n8n nhận đăng ký/thanh toán và đẩy sự kiện lên dataset, nhưng **Attribution Data** điền cố định **Campaign/Ad Set/Ad ID của một quảng cáo khác** [00:03–01:20].
- Kết quả theo giảng viên: **cả campaign gốc và campaign được đẩy vào đều hiện kết quả**; quảng cáo được đẩy vào có chỉ số "rẻ bất thường", và **sau khi tắt đẩy 1–2 ngày vẫn tốt hơn** các nhóm khác [00:55–02:04, 03:20–04:03].
- Mô hình **"Training Real Time"**: Camp A, B, C chạy song song, sự kiện mua của từng camp được đẩy thêm về **Camp D** (chủ lực) — campaign nào vẫn hiện data của campaign đó, Camp D hiện thêm phần được đẩy về [02:11–04:24].
- Điều kiện: **Camp D phải đang chạy song song và đã có kết quả thật**; Camp D chưa có lượt mua nào thì đẩy vào "không hiện cái gì đâu" [04:43–05:10].
- ⚠ Đối chiếu Meta: đây là gửi **cùng một chuyển đổi** gắn cho một quảng cáo khách **không tương tác** → số liệu Ads Manager bị thổi phồng/đếm trùng và tín hiệu tối ưu sai sự thật; trái nguyên tắc dữ liệu chính xác của Meta.

## 2. Sơ đồ

Lark (frame 009/011, nguyên văn):

```mermaid
flowchart TB
  RT["realtime"] --> A["Camp A"]
  RT --> B["Camp B"]
  RT --> C["Camp C"]
  A --> D["Camp D"]
  B --> D
  C --> D
```

Canvas n8n (frame 001, tên node nguyên văn; tên workflow/dự án không chép):

```mermaid
flowchart LR
  W0["Webhook (token)"] --> G0["Get many rows1"]
  W1["Webhook1"] --> CR["Create a row"]
  CR --> H2["HTTP Request2"]
  H2 --> MD1["Meta Dataset - noti.vn"]
  W2["Webhook"] --> EF["Edit Fields"]
  EF --> S1["Append or update row in sheet"]
  S1 --> S2["Append or update row in sheet2"]
  S2 --> CR1["Create a row1"]
  CR1 --> GM["Get many rows"]
  GM --> H1["HTTP Request"]
  H1 --> MD2["Meta Dataset - noti.vnl"]
```

## 3. Workflow event offline [00:03–02:04] (frame 001–008)

- Hai luồng: **đăng ký** và **payment** [00:14–00:22].
- Luồng đăng ký: form điền trên **iPad** tại sự kiện → webhook → **tạo bản ghi** (node Create a row, biểu tượng NocoDB) → **HTTP Request2** (tra IP: output có `ip`, `hostname`, `city`, `region`, `country`, `loc`, `org`, `postal`, `timezone`) → **Meta Dataset - noti.vn** đẩy sự kiện **Hoàn tất đăng ký** [00:25–00:40].
- Node Meta Dataset (frame 003, nguyên văn các trường thấy được): External ID (biểu thức ghép phone `.slice(-5)` + email từ `$('Create a row')`), **Client IP Address** `{{ $('Create a row').item.json.ip }}`, **Client User Agent** `{{ $('Create a row').item.json.user_agent }}`, **FBC (Facebook Click ID)** `{{ $('Create a row').item.json.fbc }}`, **FBP (Facebook Browser ID)** `{{ $('Create a row').item.json.fbp }}`; Custom Data: **Value** `1919191`, **Currency** `VND`, **Content Type** `Product`; **Attribution Data**: Campaign ID / Ad Set ID / Ad ID điền **cố định** (Fixed) — ID của quảng cáo muốn đẩy vào; Advanced Options: No properties.
- Dataset đẩy "tổng lực" đến **một campaign ID khác**, bất kể data có đến từ campaign đó hay không → cả campaign gốc và campaign được đẩy đều hiện kết quả [00:40–01:01].
- Luồng payment (node `Meta Dataset - noti.vnl`, frame 005–007, cùng cấu trúc trường): đẩy sự kiện **Mua hàng** lên campaign ID chỉ định → "đẩy chỉ số lên trên một quảng cáo đang chạy" [01:04–01:28].
- Phát hiện: ban đầu **set nhầm**, thấy quảng cáo đó "rẻ bất thường" → tắt, không cho đẩy nữa; nhưng 1–2 ngày sau quảng cáo vẫn tốt hơn các nhóm khác → bật lại, "put tổng lực" vào quảng cáo đang chạy [01:28–02:04].

## 4. Mô hình Camp A/B/C → Camp D [02:06–04:24] (frame 009–011)

- Camp A, B, C, D **chạy song song**; đẩy **sự kiện mua hàng** của A, B, C về cùng **Camp D** [02:11–02:46].
- Theo giảng viên: trên Ads Manager, A, B, C vẫn hiện dữ liệu của mình, **D hiện thêm** phần được đẩy về; chạy **real time** khi quảng cáo đang chạy [02:47–03:13].
- Kinh nghiệm: chỉ số tốt hơn "rất nhiều" so với các campaign còn lại; áp dụng tiếp cho một sự kiện khác ngày 23 — dù chỉ post 1 ngày, hôm sau chỉ số vẫn tốt hơn [03:20–04:03].
- Gọi là **"Training Real Time"**: đẩy chỉ số từ quảng cáo khác về một quảng cáo tổng; Camp D chạy dạng **chủ lực**, sản phẩm muốn đẩy mạnh thì đẩy vào campaign đó [04:08–04:43].
- Theo giảng viên: "Facebook sẽ fix chậm hoặc có thể đã không fix" [04:30–04:33].

## 5. Điều kiện [04:43–05:16]

- Camp D phải **chạy song song** và **vẫn có kết quả về**; ngoài kết quả thật mới put thêm dữ liệu từ các campaign khác [04:43–04:57].
- Đã test: Camp D **chưa có lượt mua** mà vẫn cố put vào thì **không hiện gì** — "ảo lắm" [04:57–05:10].
- Gợi ý dùng cho giai đoạn cuối năm [05:12–05:16].

## 6. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Sự kiện offline (form iPad tại event) đẩy qua node có IP/user agent/fbc/fbp | `action_source` phải phản ánh đúng nơi sự kiện xảy ra (`physical_store`/`system_generated`/`other`… cho offline); `client_user_agent` bắt buộc chỉ với `website` | ⚠ **Chưa xác minh** action source dùng trong node (không thấy trên màn hình); nếu khai `website` cho đăng ký tại chỗ là không đúng [INFERENCE] |
| Gán Campaign/Ad Set/Ad ID của quảng cáo khác cho sự kiện thật | Best practices: cam kết dữ liệu chính xác; Business Tools Terms | ⚠ **Lệch**: gán chuyển đổi cho quảng cáo khách không tương tác |
| "Cả campaign gốc và campaign đẩy vào đều hiện kết quả" | Phân bổ của Meta: một chuyển đổi được gán theo cửa sổ phân bổ cho quảng cáo người đó đã tương tác; khử trùng theo `event_id` | ⚠ **Lệch**: nếu đúng như giảng viên quan sát, cùng một đơn bị **đếm hai lần** → báo cáo phồng, chi phí/kết quả "rẻ bất thường" là ảo [INFERENCE] |
| Camp D tối ưu tốt hơn sau khi được "training" | Hệ thống phân phối học từ sự kiện chuyển đổi được ghi nhận cho nhóm quảng cáo (giai đoạn máy học ~50 sự kiện/tuần) | **Chưa xác minh**: cơ chế "training real time" là quan sát cá nhân; Meta không công bố việc gắn attribution thủ công ảnh hưởng tối ưu |
| `Event Time`/thời gian thực | `event_time` = thời điểm sự kiện thật, gửi gần thời gian thực | **Khớp** (bài đẩy real time, không dùng data cũ) |

Nguồn: [Meta — Server event parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event); [Meta — Customer information parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/customer-information-parameters); [Meta — Conversions API Best Practices](https://developers.facebook.com/documentation/ads-commerce/conversions-api/best-practices); [Meta — Deduplicate Pixel and server events](https://developers.facebook.com/documentation/ads-commerce/conversions-api/deduplicate-pixel-and-server-events); [Meta Help — About attribution](https://www.facebook.com/business/help/460276478298895); [Meta Help — Learning phase](https://www.facebook.com/business/help/112167992830700); [Meta Business Tools Terms](https://www.facebook.com/legal/businesstech).

## 7. Nội dung xác nhận hoặc bổ sung từ màn hình

- Canvas n8n, cấu hình node Meta Dataset và sơ đồ Camp A/B/C → D chỉ có trên màn hình.
- **Không chép:** tên workflow/dự án và token trong tên webhook, Campaign/Ad Set/Ad ID, IP/hostname/vị trí/nhà mạng trong output tra IP, email/SĐT trong External ID mẫu, giá trị user agent/fbc/fbp, URL dịch vụ tra IP.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 8. Điểm đã xác minh / cần xem lại

- ASR: "gục follow" = workflow; "tấm đỏ" ⚠ = tên địa điểm event; "Asset" ⚠ = dataset; "ọp" = off/tắt; "cam quản lại" = các campaign còn lại; "nở tắm nời/chỗ cầm" ⚠ = tên sự kiện/đối tác (không xác định).
- ⚠ Video không mở Ads Manager để cho thấy chỉ số "rẻ bất thường" hay số liệu Camp D — toàn bộ hiệu quả là lời kể.
- ⚠ Action Source của 2 node Meta Dataset không hiện trong khung hình.
