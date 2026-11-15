# Bài 27 — STTTv4: Midset tối ưu workflow

> Nguồn: `videos/Bài 27 STTTv4 – Midset tối ưu workflow.mp4` (05:30). Transcript: `transcripts/bai-27.md`. Ảnh màn hình: `frames/bai-27/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của công cụ (n8n, Lark, Zalo OA/ZNS, Meta), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Tiếp nối nhánh "Nguyên tắc khi dùng → mindset" ở [Bài 25](bai-25-nguyen-tac-khi-dung-cac-node-co-ban.md); node Set/Code/Loop ở [Bài 24](bai-24-cac-node-hay-dung-trong-automation.md).

## 1. Tóm tắt

- Demo workflow **lấy dữ liệu một bảng Lark Base (~500 dòng)** rồi **đẩy sang nơi khác** để minh hoạ mindset tối ưu [00:03–00:36].
- **Mẹo 1 — gom tham số vào một node Set** (`info-app-base`: appId, appSecret, baseId, tableId); các node sau tham chiếu bằng biểu thức → đổi bảng/app chỉ sửa **một node**, dễ tìm lỗi [00:36–02:02; 03:21–04:08].
- **Mẹo 2 — node Code trung gian** bóc dữ liệu nặng thành các trường cần dùng (name, phone, email, product, money, status, record_id) → 500 item gọn [02:02–03:01].
- **Loop Over Items** gửi từng item sang HTTP Request đến khi đủ 500 [03:01–03:21].
- **Mẹo 3 — node lặp lại nhiều và chỉ để lấy dữ liệu (vd lấy token) đặt ở hàng đầu tiên**, chỉ chạy một lần [04:08–04:56].
- Mục đích: duy trì workflow, **gặp lỗi mò nhanh hơn** [04:56–05:15].

## 2. Sơ đồ workflow demo "My workflow 56" (frame 001, 009–010)

```mermaid
flowchart LR
  A["When clicking Test workflow"] --> B["info-app-base (Set)"]
  B --> C["get app_access_token (POST)"]
  C --> D["Get data (GET records)"]
  D --> E["Code: bóc trường cần dùng"]
  E -->|"500 items"| F["Loop Over Items"]
  F -->|"loop: 1 item"| G["HTTP Request (POST tới webhook n8n)"]
  G --> F
  F -->|"done"| H["Kết thúc"]
```

## 3. Mẹo 1 — gom tham số vào node Set [00:36–02:02; 03:21–04:08] (frame 002–007)

- Node **`info-app-base`** (Edit Fields/Set) khai báo 4 giá trị String: **`appId`**, **`appSecret`**, **`baseId`**, **`tableId`** (giá trị trên màn hình — không chép) (frame 004) [00:42–01:07].
- **`get app_access_token`**: `POST https://open.larksuite.com/open-apis/auth/v3/app_access_token/internal`, Send Body JSON (frame 002, 005):

```json
{
  "app_id": "{{ $('info-app-base').item.json["appId"] }}",
  "app_secret": "{{ $('info-app-base').item.json["appSecret"] }}"
}
```

  Output: `app_access_token`, `code`, `expire` (2873), `msg` ("ok"), `tenant_access_token`.
- **`Get data`**: `GET https://open.larksuite.com/open-apis/bitable/v1/apps/{{ $('info-app-base').item.json["baseId"] }}/tables/{{ $('info-app-base').item.json["tableId"] }}/records`; Header **Authorization** = `Bearer {{ $('get app_access_token').item.json["app_access_token"] }}` (frame 003, 006–007) [01:14–01:28].
- Theo giảng viên: đổi bảng chỉ cần **thay giá trị trong node Set** rồi chạy; nếu điền **giá trị fix cứng** vào từng node thì clone sang template khác rất mệt và khó xử lý khi lỗi [01:31–01:56].
- Khuyên: ai dùng API để lấy dữ liệu nên có **một node Set truyền hết tham số**, gặp vấn đề chỉ sửa node này thay vì sửa nhiều node [03:32–04:08].

## 4. Mẹo 2 — Code bóc dữ liệu và Loop [02:02–03:21] (frame 007–008)

- Kết quả `Get data` rất nặng ("Input data is huge — The node contains 0,452 MB of data"); đây là trường hợp **cào data** nên xử lý lâu [02:02–02:42].
- Node **Code** (Mode **Run Once for All Items**, JavaScript) — chép nguyên văn (frame 008):

```js
return items[0].json.data.items.map(item => ({
    json: {
        name: item.fields.name_kh,
        phone: item.fields.phone_kh,
        email: item.fields.email_kh,
        product: item.fields.product_id,
        money: item.fields.money_kh,
        status: item.fields.status,
        record_id: item.id
    }
}));
```

- Output **500 items** [02:42–03:05].
- **Loop Over Items** batch 1: mỗi vòng lấy 1 item gửi qua **HTTP Request**, đủ 500 lần thì xong [03:05–03:21].

## 5. Mẹo 3 — node dùng lại nhiều đặt đầu workflow [04:08–05:15]

- Tính trước workflow có bao nhiêu node, mỗi node làm gì, node nào **xuất hiện lặp lại** nhiều [04:08–04:27].
- Node lặp lại và chỉ để **lấy dữ liệu** (vd **get token**) → đặt ở **hàng đầu tiên**, chỉ chạy **1 lần** rồi dùng kết quả cho cả workflow [04:27–04:56].
- Theo giảng viên: nhìn workflow là biết ai làm nhiều, ai làm ít; tối ưu để duy trì và **mò lỗi dễ hơn** [04:56–05:15].

## 6. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| "Lấy dữ liệu bảng khoảng 500 dòng" bằng một request `GET …/records` | Lark Open Platform — **Liệt kê bản ghi (列出记录)**: "单次最多列出 **500** 行记录，支持**分页**获取" (mỗi lần tối đa 500 dòng, phân trang bằng `page_token`); đây là **giao diện cũ, không khuyến nghị**, nên dùng **Tra cứu bản ghi (查询记录)** | Output demo có **`has_more: true`** (frame 007) → bảng còn dữ liệu, một request chỉ lấy **500 dòng đầu**. Bảng > 500 dòng phải lặp theo `page_token` (n8n HTTP Request có tuỳ chọn Pagination) |
| Để `appSecret` trong node Set (giá trị dạng text) | n8n: **Credentials** là "thông tin xác thực được lưu trữ an toàn" để kết nối API; n8n mã hoá credentials bằng encryption key | Gom tham số vào node Set là tiện, nhưng **secret (appSecret, token)** nên để ở **Credentials** (vd Header Auth/Generic credential), không để text trong node — export/chia sẻ workflow sẽ lộ secret |
| Dùng Loop Over Items để gửi 500 item | n8n tự xử lý lần lượt mọi item; Loop chỉ cần cho trường hợp đặc biệt (xem [Bài 24 mục 8](bai-24-cac-node-hay-dung-trong-automation.md)) | Loop ở đây dùng được (gửi từng item, tránh dồn request) nhưng **không bắt buộc** |
| Get token đặt đầu workflow, chạy 1 lần | Lark: `app_access_token` có thời hạn (`expire` trả về theo giây — màn hình 2873) | **Khớp** hướng tối ưu; workflow chạy lâu hơn thời hạn token thì phải lấy lại token |

Nguồn: [Lark Open Platform — 列出记录 (List records)](https://open.larksuite.com/document/server-docs/docs/bitable-v1/app-table-record/list); [n8n Docs — Create and edit credentials](https://docs.n8n.io/build/understand-workflows/create-and-edit-credentials); [n8n Docs — Looping](https://docs.n8n.io/flow-logic/looping).

## 7. Nội dung xác nhận hoặc bổ sung từ màn hình

- Workflow "My workflow 56" và cấu hình các node (mục 2–4) — chỉ có trên màn hình.
- **Không chép:** `appId`, `appSecret`, `baseId`, `tableId`, `app_access_token`/`tenant_access_token`, URL webhook trong HTTP Request, và **họ tên, số điện thoại, email khách hàng** hiện ở output Code/Get data (frame 007–008).
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 8. Điểm đã xác minh / cần xem lại

- "bay trên luck", "cái bay" = **Base trên Lark**; "khắp khác" = chỗ khác.
- "note set", "node set" = node **Set (Edit Fields)**; "InfoAppBase" = `info-app-base`.
- "Apps Script" [01:03] = `appSecret`; "PayID", "bù ID" [01:36] = baseId/tableId ⚠.
- "Chrome sang những template khác" = clone; "hồn độ" [02:07] ⚠.
- "nốt lốp" = node Loop; "Starter" = status; "ghét" = get; "Google Follow", "cuộc follow" = workflow.
