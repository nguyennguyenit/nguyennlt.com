# Bài 34 — STTTv4: Get dữ liệu đơn hàng trên smax.app

> Nguồn: `videos/Bài 34 STTTv4 – Get dữ liệu đơn hàng trên smax.app.mp4` (06:32). Transcript: `transcripts/bai-34.md`. Ảnh màn hình: `frames/bai-34/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức (Smax, n8n), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Bối cảnh: [Bài 31](bai-31-keo-don-hang-tu-qlbh-ve-database-trung-gian.md); cùng mẫu ghi/cập nhật đơn: [Bài 32](bai-32-lay-du-lieu-tu-poscake-luu-ve-database-trung-gian.md), [Bài 33](bai-33-dang-ky-webhook-de-lay-du-lieu-tren-nhanh-vn.md); cấu hình node NocoDB: [Bài 29](bai-29-dung-automation-nocode-ket-hop-voi-data-table.md).

## 1. Tóm tắt

- Theo giảng viên, Smax.app **chưa có webhook** như Pancake/Nhanh → phải **gọi API định kỳ (polling)** để get đơn; cách này phức tạp hơn nên có **template dựng sẵn** [00:02–00:23].
- Import **`SYNC_database_smax_app.json`** (link template phía trên video) [00:23–00:56].
- Template gồm: **Get All Order** (kéo toàn bộ, gọi tay), **60P request 60 page** (60 phút quét 60 trang), và các nhánh 5/10 phút lấy đơn theo **trạng thái** [00:56–01:36].
- Việc cần sửa: **API Address** (đổi `bizs/<alias>`), header **Authorization** = API Token Smax, link **Send event** = webhook n8n của mình, credential/bảng **NocoDB** (tên cột đúng) [01:38–05:42].
- Bật Active → chạy tự động; muốn kéo lại từ đầu thì **bắn link webhook Get All Order bằng Postman** [05:44–06:05].

## 2. Cấu trúc template (frame 003–004, 013, 017)

```mermaid
flowchart LR
  subgraph ALL["Get All Order (gọi tay)"]
    W1["Webhook1"] --> R4["Get_Order_Raw4 (GET orders)"] --> C1["Code_stt_start_"] --> L1["Loop"] --> S1["Send_event_ (POST webhook n8n)"] --> WT1["Wait1"]
    WT1 --> L1
  end
  subgraph H60["60P request 60 page"]
    T60["Schedule Trigger"] --> D2["Date2"] --> TG["Telegram (Deactivated)"] --> C2["Code_stt_start_1"] --> L2["Loop 1"] --> S2["Send_event_1 (POST webhook)"] --> WT2["Wait"]
    WT2 --> L2
  end
  S1 -.->|"page, status"| W4["Webhook4"]
  S2 -.->|"page, status"| W4
  W4 --> R2["Get_Order_Raw2 (GET orders?page=...)"] --> C3["Code3"] --> L3["Loop2"] --> G2["Get_Order2 (NocoDB getAll row)"] --> I2{"If2: đã có?"}
  I2 -->|"true"| U2["Update_Order2 (update row)"]
  I2 -->|"false"| CR2["Create_Order2 (create row)"]
  T5["Schedule Trigger 1–5 (5P/10P)"] --> R1["Get_Order_Raw (page=1&status=...)"] --> C4["Code"] --> L4["Loop"] --> G1["Get_Order (getAll)"] --> I1{"IF"}
  I1 --> U1["Update_Order"]
  I1 --> CR1["Create_Order"]
```

Nhãn sticky trên canvas (chép nguyên văn): `Get All Order`, `60P request 60 page`, `5P Get New Order`, `5p Get Completed Order`, `5P Get Pending Order`, `10P Get Confirmed Order`, `10P Get Shipped Order`.

Sticky **status** (frame 013):

```
shipped: đã gửi hàng
confirmed: lên đơn
pending: chờ
new: mới
draft: nháp
completed: đã nhận
```

Lời giảng [01:14–01:36]: "60 phút get 60 page"; "5 phút get đơn mới", "5 phút … xác nhận" ⚠, "5 phút … đang pending", "10 phút … đã xác nhận", "10 phút … đang ship". Màn hình là chuẩn: 5 phút cho **new / completed / pending**, 10 phút cho **confirmed / shipped**.

## 3. Cấu hình cần sửa

### 3.1. NocoDB [01:38–02:33] (frame 005)
- Các node NocoDB (vd `Create_Order1`: Resource Row, Operation Create, Data to Send **Define Below for Each Column**, Field `OrderId`…) tự cấu hình như bài trước: chọn **tài khoản (credential)**, **Base**, **Table** [02:15–02:23].
- Trong bảng NocoDB phải **tạo cột đúng tên** như Field Name trong node để dữ liệu tự ghi vào [02:05–02:15]. Hướng dẫn chi tiết ở **bài 29** [02:23–02:31].
- Lời khuyên giảng viên: dùng Smax hay phần mềm khác thì xem hết các bài nền tảng để nắm **mindset** cách làm [01:45–01:59].

### 3.2. API Address và API Token Smax [02:36–04:07] (frame 007–012)
- Smax → **Cài đặt** ("Quản lý các cài đặt và cấu hình chung của doanh nghiệp") → **Thông tin** [02:39–02:49].
- Trang Thông tin có: Tên, Alias, Số điện thoại, Email, Quốc gia, Tiền tệ, Múi giờ, **API Address** (`GET https://smax.app/api/public/bizs/<alias>`), **API Token** (nút **Làm mới**), **Cập nhật** (frame 008).
- Copy API Address, thay phần gốc trong URL node HTTP Request (frame 009):

```
https://smax.app/api/public/bizs/<alias>/sale-center/orders
```

  Có thể xoá đuôi rồi dán, hoặc chỉ thay đoạn `<alias>` [03:08–03:28].
- Header (frame 010, 012): **Send Headers** bật, Name `Authorization`, Value `Bearer <API Token>` — copy API Token dán sau chữ "Bearer" [03:28–04:07].

### 3.3. Send event và các nhánh còn lại [04:08–05:42] (frame 013–016)
- Node **Send_event_** / **Send_event_1** (POST): dán **link webhook n8n** của mình (của node `Webhook4`) → Save [04:09–04:25].
- Nhánh 60 phút: Schedule Trigger 60 phút một lần [04:30–04:37].
- Phía trên **get list order** (gửi từng page qua event), phía dưới **get từng page** [04:37–04:58]. URL ở `Get_Order_Raw2` (frame 014):

```
https://smax.app/api/public/bizs/<alias>/sale-center/orders?page={{ $('Webhook4').item.json["body"]["page"] }}
```

  Webhook4 nhận body gồm `page`, `status` (frame 015).
- Các nhánh 5P/10P: sửa **nguyên hàng đầu** (URL + Authorization) giống trên; mỗi nhánh get **page 1** theo trạng thái, ví dụ (frame 016):

```
https://smax.app/api/public/bizs/<alias>/sale-center/orders?page=1&status=completed
```

  [05:04–05:42].

## 4. Chạy và kéo lại từ đầu [05:44–06:20]

- Lưu → **Active** → workflow chạy ngay theo lịch [05:44–05:48].
- Muốn get lại từ đầu: copy link webhook **Get All Order**, đưa lên **Postman** bắn một request → workflow get **tất cả đơn** trên Smax và lưu vào database trung gian [05:48–06:05].
- Theo giảng viên: Smax "hơi rắc rối", có thể dùng luôn template [06:10–06:20].

## 5. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Smax.app chưa có webhook đơn hàng → polling API | Tài liệu Smax (tailieu.smax.ai): trang **API** ghi "Tài liệu đang được cập nhật"; không tìm thấy tài liệu public cho endpoint `/api/public/bizs/<alias>/sale-center/orders` hay webhook đơn hàng ra ngoài | **Chưa xác minh được** endpoint/tham số `page`, `status`; dựa theo template của giảng viên |
| — | Smax có trigger Bot-Auto **New Order** và **Update Order Status** (gửi tin xác nhận/cập nhật trạng thái đơn cho khách) và thẻ **JsonAPI** (gọi API GET/POST/PUT/DELETE) | [INFERENCE] Có thể thử trigger đơn + JsonAPI POST sang webhook n8n để nhận theo sự kiện thay vì polling — chưa kiểm chứng |
| Lịch 5/10/60 phút bằng Schedule Trigger | n8n Schedule Trigger: chạy theo khoảng thời gian/cron; giờ theo **timezone của workflow/instance** | Khớp; nhớ đặt timezone (xem [Bài 26](bai-26-setup-workflow-truoc-khi-chay.md)) |
| Header `Authorization: Bearer <token>` gõ thẳng vào node | n8n HTTP Request: khuyến nghị dùng credential (**Predefined Credential Type** khi có; hoặc Generic → Header Auth/Bearer) | Nên lưu token vào **Credentials** thay vì để lộ trong node/template |
| Loop + Wait khi gửi từng page | n8n Loop Over Items (Split in Batches) | Khớp; Wait giảm tốc độ gọi API, tránh bị khoá như [Bài 31](bai-31-keo-don-hang-tu-qlbh-ve-database-trung-gian.md) nêu |

Nguồn: [Smax — API](https://tailieu.smax.ai/module-cai-dat/tich-hop/api); [Smax — Update Order Status trigger](https://tailieu.smax.ai/bot-auto/trigger/phone-channel-trigger/update-order-status); [n8n — Schedule Trigger](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.scheduletrigger); [n8n — HTTP Request](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest); [n8n — Loop Over Items](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.splitinbatches).

## 6. Nội dung xác nhận hoặc bổ sung từ màn hình

- Toàn bộ cấu trúc node, sticky status, URL API và header chỉ có trên màn hình (mục 2–3).
- Thư mục chứa template có 2 file `SYNC_database_poscake.json`, `SYNC_database_smax_app.json` (frame 002).
- **Không chép:** alias/tên doanh nghiệp, số điện thoại, email, API Token (`Bearer …` hiện rõ ở frame 012, 015), URL webhook n8n.
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 7. Điểm đã xác minh / cần xem lại

- "S-MAC App", "fmac app", "S-Markup", "SMAX" = **Smax.app**; "ghét" = get; "gục follow" = workflow; "canning" = pending; "bit"/"biết"/"mít" = biz (alias doanh nghiệp trong URL); "khi tiêu" ⚠ = key/"Bearer"; "popman" = Postman; "clear cái order" [02:05] = Create Order.
- ⚠ [01:26–01:32] tần suất theo trạng thái trong lời giảng khác nhãn trên màn hình — lấy màn hình.
- ⚠ [04:31–04:37] "copy tên tựa cái này vào đây" — chưa rõ thao tác.
