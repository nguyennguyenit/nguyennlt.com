# Bài 32 — STTTv4: Lấy dữ liệu từ poscake lưu về database trung gian

> Nguồn: `videos/Bài 32 STTTv4 – Lấy dữ liệu từ poscake lưu về database trung gian.mp4` (05:00). Transcript: `transcripts/bai-32.md`. Ảnh màn hình: `frames/bai-32/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của công cụ (n8n, NocoDB, POS Pancake), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Bối cảnh: [Bài 31](bai-31-keo-don-hang-tu-qlbh-ve-database-trung-gian.md) (vì sao cần database trung gian); NocoDB: [Bài 29](bai-29-dung-automation-nocode-ket-hop-voi-data-table.md).

## 1. Tóm tắt

- Hướng dẫn kéo **đơn hàng từ POS Pancake (Poscake)** về **NocoDB** bằng n8n; trên sơ đồ bài 31, mục Poscake được gạch đánh dấu làm trước [00:03–00:19].
- **Bước 1**: n8n tạo **Webhook** (POST) → copy **Test URL** → POS Pancake **Cấu hình → Nâng cao → Webhook - API**: bật Webhook URL, dán link, Dữ liệu **Đơn hàng** → Lưu [00:19–01:13].
- Tạo/đổi một đơn trên POS để nhận dữ liệu mẫu → **pin** dữ liệu [01:13–01:41].
- **Bước 2**: import template **`SYNC_database_poscake.json`**: `IF2` kiểm tra đơn mới hay cũ → đơn mới **Create row** NocoDB; đơn cũ **Get Many** theo `order_id` → nếu chưa có thì tạo, có rồi thì **Update_Order** cập nhật trạng thái [01:41–04:11].
- Chạy xong thì đổi sang **Production URL** (không có chữ `test`) trên POS, lưu và bật **Active** workflow [04:21–04:52].

## 2. Sơ đồ workflow template (frame 012–013, 019, 021)

```mermaid
flowchart LR
  W["Webhook (POST) từ POS Pancake"] --> I2{"IF2: đơn mới?"}
  I2 -->|"true"| C["NocoDB2: create row"]
  I2 -->|"false"| G["NocoDB3: getAll row (lọc order_id)"]
  G --> I3{"IF3: không tìm thấy (Is Empty)?"}
  I3 -->|"true"| C
  I3 -->|"false"| U["Update_Order: update row (trạng thái)"]
```

Canvas có 2 nhánh giống nhau (Webhook/IF2/NocoDB2/NocoDB3/IF3/Update_Order và Webhook1/IF/NocoDB/NocoDB1/IF1/Update_Order2) — file template chứa cả 2 bản (frame 012–013); cuối bài giữ lại 1 nhánh (frame 019, 021).

## 3. Bước 1 — Webhook từ POS Pancake [00:19–01:41] (frame 002–009)

1. Tạo workflow mới; thêm trigger **Webhook** (tìm "web") [00:19–00:51].
2. Webhook: HTTP Method **POST**, Authentication **None**, Respond **Immediately**; copy **Test URL** [00:47–00:57].
3. POS Pancake → **Cấu hình** (Cấu hình chung / Đối tác / **Nâng cao → Cấu hình ứng dụng**) → **Webhook - API** [00:30–00:47].
4. Form (frame 007): bật **Webhook URL** (dán link test), **Đối tác**: Không có, **Dữ liệu**: **Đơn hàng**, Email thông báo lỗi, Request Headers, danh sách **API Key** → Lưu ("Sửa cấu hình thành công") [00:47–01:13].
5. n8n **Listen for test event** ("Make a POST request to: …"); lên POS **tạo một đơn mới** để bắn dữ liệu về → **pin** dữ liệu [01:13–01:41].

## 4. Bước 2 — Ghi vào NocoDB [01:41–04:11] (frame 010–018)

- **⋯ → Import from File…** → chọn **`SYNC_database_poscake.json`** (cùng thư mục có `SYNC_database_smax_app.json`) [01:41–02:07] (frame 010–011).
- Dữ liệu webhook mẫu (frame 014): `headers` (host, content-type `application/json`, user-agent PostmanRuntime…), `body` gồm `bill_full_name`, `status_history[]` (avatar_url, editor email, fb_id…) — dữ liệu cá nhân, không chép.
- **IF2**: kiểm tra đơn **mới hay cũ**; mới → **NocoDB2 create row** [02:13–02:37].
- **NocoDB2** (Create): cấu hình credential/tài khoản NocoDB của mình; Data to Send **Define Below for Each Column**; ví dụ Field `name` = `{{ $('Webhook1').item.json["body"]["shipping_address"]["full_name"] }}` (frame 014) [02:34–02:44].
- Không phải đơn mới → **NocoDB3 Get Many** (Return All bật) để xem đơn đã có chưa; **Filter By Formula** (frame 016):

```
(orrder_id,eq,{{$('Webhook1').item.json["body"]["id"]}})
```

  Theo giảng viên: cột là **order code**/`order_id`, chú ý **đặt tên cột đúng** [02:44–03:13].
- **IF3** (frame 017): Value 1 `{{ $('NocoDB2').item.json["Id"] }}`, Operation **Is Empty** → không có (rỗng) thì **ghi dòng mới**, có thì **Update_Order** cập nhật trạng thái đơn [03:13–03:51].
- Kết quả: nhánh trên **ghi mới**, nhánh dưới **cập nhật đơn cũ** khi trạng thái thay đổi; template để phía trên video [03:51–04:17].

## 5. Chạy thật [04:21–04:52] (frame 020)

- Test xong: n8n Webhook chọn **Production URL**, copy, dán vào ô Webhook URL trên POS — lưu ý **link thật không có chữ `test`** → Lưu → bật **Active** workflow [04:27–04:52].

## 6. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Cấu hình webhook POS ở Cấu hình → Nâng cao → Webhook - API, chọn dữ liệu Đơn hàng | Pancake POS Open API: "Go to **Setting → Advance → Third-party connection → Webhook/API**" để cấu hình Webhook URL (bắt buộc), Email error message, Request Headers, **Webhook types: `orders`, `customers`, `products`, `variations_warehouses`, `auto_call`**; bật webhook thì hệ thống gửi **POST** tới URL | **Khớp** |
| Test URL trong lúc dựng, xong thì đổi Production URL và bật Active | n8n Webhook node: có **Test URL** và **Production URL**; production webhook được đăng ký khi **publish** workflow; dùng production URL thì dữ liệu **không hiện trên canvas**, xem ở tab **Executions** | **Khớp**; bản n8n mới gọi là **Publish** thay "Active" |
| Pin dữ liệu webhook để dựng tiếp | n8n — Pin and mock data: pin dữ liệu dùng trong lúc phát triển | **Khớp** (dữ liệu pin chỉ dùng khi chạy thử trong editor) |
| IF3 tham chiếu `$('NocoDB2')` trong khi NocoDB2 (create) **không nằm trước** IF3 trên nhánh false | n8n: tham chiếu node trước bằng `$('<node>')` cần có đường nối ngược tới node đó; màn hình hiển thị **"[ERROR: No path back to node]"** (frame 017) | ⚠ Template trên màn hình có lỗi biểu thức: IF3 nên kiểm tra kết quả **NocoDB3** (vd `$json["Id"]` / số item trả về). Filter ở NocoDB3 cũng trỏ `$('Webhook1')` ở nhánh `Webhook` và tên cột viết `orrder_id` — kiểm tra lại khi import |
| Logic "chưa có thì tạo, có thì cập nhật" bằng IF + Get + Create/Update | n8n Data Table node có thao tác **upsert** (insert or update) | Bổ sung: dùng Data tables của n8n có thể gộp bước này (xem [Bài 29 mục 6](bai-29-dung-automation-nocode-ket-hop-voi-data-table.md)) |

Nguồn: [Pancake POS Open API](https://docs.pancake.biz/pos/api); [n8n Docs — Webhook node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook); [n8n Docs — Pin and mock data](https://docs.n8n.io/build/work-with-data/pin-and-mock-data); [n8n Docs — Data Table row operations](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.datatable/rows).

## 7. Nội dung xác nhận hoặc bổ sung từ màn hình

- Màn hình POS Pancake (Tổng quan, Cấu hình, Webhook - API), node Webhook, file template, cấu hình các node NocoDB/IF — chỉ có trên màn hình.
- **Không chép:** URL webhook test/production, email, fb_id, họ tên và thông tin khách trong dữ liệu webhook.
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 8. Điểm đã xác minh / cần xem lại

- "package", "package của Pancake", "podcast" = **POS Pancake (Poscake)**; "webhp", "webhook" = Webhook; "phát thích" [01:18] = POS ⚠.
- "nốt F2" = node `IF2`; "ghét many" = **Get Many**; "chống" = rỗng (empty); "áp lết" = update; "nô cu DB" = NocoDB.
- "product URL" [04:39] = **Production URL**; "pin" = pin dữ liệu.
- ⚠ [00:09–00:19] "mình sẽ tích là cái thằng này… thằng dữ nhất" — trên sơ đồ, ô Poscake bị gạch chéo đỏ (frame 001), có lẽ đánh dấu bài làm trước.
