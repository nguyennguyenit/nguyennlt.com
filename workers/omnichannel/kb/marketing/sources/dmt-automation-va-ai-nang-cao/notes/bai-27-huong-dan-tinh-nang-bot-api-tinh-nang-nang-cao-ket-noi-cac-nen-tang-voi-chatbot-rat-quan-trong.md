# Bài 27 — DMT: Hướng dẫn tính năng BOT API – Tính năng nâng cao kết nối các nền tảng với Chatbot (rất quan trọng)

> Nguồn: `videos/Bài 27 DMT – Hướng dẫn tính năng BOT API – Tính năng nâng cao kết nối các nền tảng với Chatbot (rất quan trọng).mp4` (11:43). Transcript: `transcripts/bai-27.md`. Ảnh màn hình: `frames/bai-27/` (38 khung hình: Smax.ai — tạo trigger Bot API, block "BOT API demo", thẻ Messenger Text / Set Attributes; n8n — HTTP Request, Edit JSON; Messenger trên Facebook; trang tài liệu Smax Bot API).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức (**Smax.ai docs** — trigger Bot API; **n8n docs** — node HTTP Request; **Meta Messenger Platform** — cửa sổ 24h, message tags, Marketing Messages, Utility Messages), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ và ghi rõ là "theo giảng viên".
> Liên quan: [Bài 26](bai-26-huong-dan-tinh-nang-json-api-tinh-nang-nang-cao-ket-noi-cac-nen-tang-voi-chatbot-rat-quan-trong.md) (thẻ JSON API — chiều bot gọi ra ngoài; "phần trước" [00:02]), [Bài 23](bai-23-gioi-thieu-ve-chatbot-chatbot-dung-de-lam-gi-hieu-dung-ve-chatbot.md) (chính sách Meta: cửa sổ 24h, tag), [Bài 24](bai-24-lua-chon-nen-tang-va-tieu-chi-lua-chon-chatbot-phu-hop-va-toi-uu-nhat.md) (tiêu chí chọn nền tảng), [Bài 25](bai-25-huong-dan-tinh-nang-co-ban-cua-chatbot.md) (tính năng cơ bản), [Bài 10](bai-10-cac-node-co-ban-hay-dung-voi-n8n-integration-nodes.md) (node tích hợp n8n).

## 1. Tóm tắt

- Theo giảng viên, **Bot API** "quan trọng không kém JSON API"; hai phần này "dùng rất rất nhiều" trong các bài sắp tới [00:02–00:19].
- Mục tiêu của Bot API: **nhận thông tin từ nền tảng bên ngoài "bắn về" để chạy một luồng (flow) trong chatbot** [01:23–01:36]; ngược với JSON API (bot gọi ra) — theo giảng viên "một cái là bắn về, một cái là đẩy dữ liệu" [06:10–06:20].
- Cách thiết lập trong Smax.ai: **Bot-Auto → Kịch bản → Tạo mới trigger → Bot API**, đặt tên API, chọn kênh (page), tạo/chọn API Token, chọn block đích, **Lưu** → Smax sinh ra URL (**Post API**), **Headers** (`Authorization: Bearer …`) và **Body** mẫu [00:19–01:23] (frame 001–005).
- Body gồm 2 phần: `customer` (`pid` = ID người nhận, `page_pid` = ID page) và `attrs` (mảng `name`/`value` = tên và giá trị thuộc tính cần ghi) [02:08–02:34; 04:21–05:17; 11:10–11:16] (frame 005, 015, 023).
- Phía **n8n**: node **HTTP Request**, Method `POST`, dán URL, bật Send Headers (Using JSON) dán header, bật Send Body (JSON → Using JSON) dán body; sửa `pid`, `page_pid`, `attrs` rồi **Test step** [03:30–05:30] (frame 009–015).
- Kết quả demo: tin nhắn trong block ("Chào bạn. Vừa có thông tin được gửi về từ API. Phone: …") hiện ở live chat Smax và ở Messenger của chính giảng viên [05:30–05:44] (frame 016–017). Sửa `value` rồi test lại → tin mới đến [05:53–06:20] (frame 018–020).
- Thêm thuộc tính thứ hai (`email_dk_…`) bằng cách thêm dấu phẩy + object `{name, value}` mới vào `attrs` [07:08–08:54] (frame 023–028); thuộc tính **chưa đăng ký** (chip trắng) vẫn được gửi/hiển thị — giảng viên cho là "cơ chế mới" nhưng không chắc, khuyên **đăng ký thuộc tính trước cho chắc** [08:28–10:04] (frame 029–032).
- Ứng dụng thực tế theo giảng viên: khách đăng ký khoá học trên web → nhận tin từ page báo thông tin đăng ký, ID đơn hàng, thời gian, số tiền [06:22–06:38]; phần dùng chính xác "rắc rối hơn nhiều", sẽ hướng dẫn ở phần nâng cao [06:41–06:54].
- Giảng viên yêu cầu **bắt buộc đọc kỹ tài liệu Smax** về Bot API để áp dụng cho các bài sau [11:20–11:31].
- Bài **không** nhắc cửa sổ 24h, message tag, Marketing/Utility Messages — xem mục đối chiếu.

```mermaid
flowchart LR
  E["Hệ thống ngoài: web, form, CRM, n8n"] -->|"POST + Authorization: Bearer"| A["Smax Bot API: Post API"]
  A -->|"customer.pid, page_pid"| C["Xác định khách + page"]
  A -->|"attrs name/value"| T["Ghi thuộc tính khách"]
  C -->|"chạy block đích"| B["Block BOT API demo: Messenger Text"]
  T -.->|"chèn thuộc tính vào nội dung"| B
  B -->|"tin nhắn Messenger"| K["Khách hàng trên Messenger"]
  M["Meta: cửa sổ 24h, tag, Marketing, Utility"] -.->|"điều kiện được gửi"| K
```

## 2. Tạo trigger Bot API trong Smax.ai [00:19–01:38]

- Đường đi theo giảng viên: vào phần **kịch bản** → **tạo mới trigger** → kéo xuống mục **Bot API**; có nút để xem hướng dẫn của Smax nếu cần [00:19–00:36] (frame 001–002: cột "Facebook Trigger", nhóm **Bot API**).
- Đặt tên API: giảng viên đặt **"Digital Marketing Technical nâng cao"** để dễ nhận biết vì trong bot có nhiều trigger Bot API [00:36–00:56] (frame 003).
- **Áp dụng trên các kênh** — hai lựa chọn trên màn hình (frame 003–004): `Áp dụng trên toàn bộ kênh facebook` / `Áp dụng trên kênh facebook được chọn`. Giảng viên dùng cho **một page cụ thể** ("dùng trên cái tết này") [00:56–01:04] (⚠ ASR "tết" = page). Tên page **không chép** (xem mục 6).
- **API Token**: ô dropdown `API Token`, danh sách các token có sẵn và nút `+ Thêm mới`; frame 003 [01:08] cho thấy con trỏ ở `+ Thêm mới`. Giảng viên **không** giải thích bước này trong lời nói ⚠.
- **Khách hàng** (frame 004): `Hệ thống` / `Facebook` (chọn `Hệ thống`). **Đặt Attributes** (`+ Thêm`; `Select attribute…` / `Giá trị…`). **Dẫn tới block** (`Chọn block`). Nút `Hủy` / `Lưu`.
- **Tạo block đích** ngay trong lúc cấu hình (hộp "Tạo mới block", frame 004 [01:14]): `Tên Block` = **`BOT API demo`**, `Nền tảng` = `Facebook`, `Trong Nhóm` = một nhóm có sẵn (giảng viên chọn nhóm vừa tạo) [01:04–01:17].
- Sau khi bấm **Lưu**, hệ thống hiện ra đoạn mã/thông tin API [01:17–01:23] (frame 005). Giảng viên: tác dụng của Bot API là nhận dữ liệu từ nền tảng ngoài bắn về để chạy một luồng [01:23–01:36].

**Màn hình trigger sau khi lưu (frame 005 [01:38], 007 [02:36]; secret thay bằng placeholder):**

| Trường | Giá trị trên màn hình |
|---|---|
| `Tên API` | `Digital Marketing Technical nâng cao` |
| `Post API` | `https://api.smax.ai/public/bizs/<biz-slug>/triggers/<trigger-id>` |
| `Headers` | `{ "Authorization": "Bearer <TOKEN-REDACTED>" }` |
| `Body` | (xem khối dưới) |
| `Hoặc Post API` | `https://api.smax.ai/public/bizs/<biz-slug>/triggers/<trigger-id>?customer={"pid":"","page_pid":""}&attrs=…` (bị cắt ở mép panel) |
| Nút | `Xóa` / `Chỉnh sửa` |

Body mẫu do Smax sinh ra (frame 005 [01:38]):

```json
{
  "customer": {
    "pid": "",
    "page_pid": ""
  },
  "attrs": [
    {
      "name": "",
      "value": ""
    }
  ]
}
```

- Giảng viên nói về các phần: "mã author" (= Authorization) [02:10–02:14], **body** có `PID` và `PEDID` (ASR; = `pid`, `page_pid`) [02:14–02:20] ⚠; theo giảng viên `page_pid` là ID page của mình, còn `pid` là **ID người nhận tin nhắn** [02:20–02:30] (khớp tài liệu Smax — xem mục 5).
- Cách `Hoặc Post API` (truyền `customer`/`attrs` qua query string) **không được giảng viên nhắc** — chỉ thấy nhãn trên màn hình [frame 005, 007].

## 3. Nội dung block đích [01:40–03:24]

- Giảng viên "setup sẵn" nội dung tin sẽ gửi khi kịch bản chạy [01:40–02:05] (frame 006, 008): thẻ **Messenger Text** với:

```
Chào bạn.

Vừa có thông tin được gửi về từ API.

Phone: {{phone_dk_1}}
```

  (trong giao diện `phone_dk_1` là chip màu nâu chèn giữa `{{` `}}`; chip nâu = thuộc tính đã được đăng ký, chip trắng/ chữ thường = chưa đăng ký [03:09–03:21] — theo giảng viên.)
- Đặt thuộc tính: giảng viên thêm thuộc tính **`phone_dk_1`** (tên chọn là `phone DK1`); do chưa đăng ký nên hiện màu trắng, bấm vào để **Thêm mới** → lưu thành công thì hiện chip nâu [02:43–03:24] (frame 008 [03:16]: dropdown `Select attribute` với `+ Thêm mới`). Theo giảng viên, đăng ký xong thì có thể xoá thuộc tính thừa cũng được [03:27–03:30].

## 4. Phía n8n — node HTTP Request [03:30–06:20]

**4.1. Dựng node** [03:30–04:14] (frame 009–011)
- Mở n8n, thêm node bằng ô tìm kiếm trigger ("What triggers this workflow?", gõ `htt…`) → **HTTP Request** [03:33–03:40].
- Theo giảng viên, HTTP Request là node "bắn dữ liệu về" Smax [03:40–03:42]. Quy trình sao chép: **Post API** → ô **URL**; **Headers** → ô JSON của Send Headers; **Body** → ô JSON của Send Body [03:44–04:12].

**4.2. Cấu hình node HTTP Request (frame 010 [04:00], 011 [04:14], 015 [05:30]; secret thay placeholder):**

| Mục | Giá trị trên màn hình |
|---|---|
| Method | `POST` |
| URL | `https://api.smax.ai/public/bizs/<biz-slug>/triggers/<trigger-id>` |
| Authentication | `None` |
| Send Query Parameters | tắt |
| Send Headers | bật · Specify Headers = `Using JSON` |
| Headers JSON | `{ "Authorization": "Bearer <TOKEN-REDACTED>" }` |
| Send Body | bật |
| Body Content Type | `JSON` |
| Specify Body | `Using JSON` |
| Options | `No properties` |
| Nút khác (không dùng) | `Import cURL`, `Test step` |

- Giảng viên "bật sang Vision" [04:08] — ASR; trên màn hình là `Specify Body = Using JSON` ⚠.
- Hộp **Edit JSON** (mở rộng ô JSON; frame 012 [04:30]) hiện body mẫu trống (như mục 2) ngay sau khi dán [04:17–04:30].
- Giảng viên nêu 3 thứ cần xác định khi bắn: **(1)** bắn về path/page nào, **(2)** bắn về user nào, **(3)** truyền dữ liệu gì — "viết tắt là attribute" [04:19–04:30].

**4.3. Điền `pid`, `page_pid`, `attrs`** [04:30–05:17] (frame 013–015)
- Muốn bắn tới ai thì vào **Nhắn tin** (live chat), mở hội thoại của người đó → trong thông tin khách có **pid** và **page_pid** để copy dán vào body [04:31–05:01] (frame 013). Lần này giảng viên bắn về **tài khoản của chính mình** [05:00–05:02].
- `attrs`: `name` = tên thuộc tính, `value` = giá trị của thuộc tính [05:04–05:11; 11:10–11:20].

Body đã điền (frame 015 [05:30]; **ID thật không chép** → `<PID>`, `<PAGE_PID>`; số điện thoại test không chép):

```json
{
  "customer": {
    "pid": "<PID>",
    "page_pid": "<PAGE_PID>"
  },
  "attrs": [
    {
      "name": "phone_dk_1",
      "value": "<số-điện-thoại-test>"
    }
  ]
}
```

**4.4. Kết quả test** [05:25–06:20]
- Bấm **Test step** → toast `Node executed successfully`; Output (frame 015 [05:30], 030 [09:20]):

```json
[
  {
    "status": 200,
    "statusText": "OK",
    "subStatus": 200,
    "subStatusText": "OK",
    "message": "OK",
    "total": 0
  }
]
```

  (Giảng viên chỉ nói "hiện như thế này là ok, chạy là ok" [05:26–05:29]; ý nghĩa từng trường `subStatus`, `total` giảng viên không giải thích ⚠.)
- Sang live chat → thấy tin nhắn vừa đến; sang Messenger (nick của giảng viên) cũng nhận tin "Chào bạn. / Vừa có thông tin được gửi về từ API. / Phone: …" [05:30–05:44] (frame 016–017).
- Giảng viên **sửa `value` của `phone_dk_1`** sang số khác, test lại → tin thứ hai đến Messenger (mở 2 cửa sổ cạnh nhau) [05:45–06:12] (frame 018–020). Kết luận: "đây là cách giao tiếp giữa 2 nền tảng" [06:10–06:15].

## 5. Thêm thuộc tính và vấn đề "chưa đăng ký thuộc tính" [06:20–10:04]

**5.1. Ứng dụng thực tế (theo giảng viên)** [06:20–06:54]
- Khi đăng ký khoá học trên web, người dùng nhận tin từ page báo **đã đăng ký**, ID đơn hàng, thời gian, số tiền… — cơ chế đó dùng Bot API [06:22–06:43]. Giảng viên cảnh báo thực tế "rắc rối hơn nhiều" để bắn chính xác, sẽ làm ở phần nâng cao; người học cần thao tác và thực hành nhiều [06:41–07:02].

**5.2. Thêm `email_dk_1`** [07:02–08:54] (frame 023–028)
- Muốn truyền thêm dữ liệu → thêm **dấu phẩy** sau object trước, thêm object `{name, value}` mới trong `attrs` [07:14–07:34]. Body sau khi thêm (frame 023 [07:50], 025 [08:10]; giá trị test **không chép**):

```json
{
  "customer": {
    "pid": "<PID>",
    "page_pid": "<PAGE_PID>"
  },
  "attrs": [
    {
      "name": "phone_dk_1",
      "value": "<số-điện-thoại-test>"
    },
    {
      "name": "email_dk_1",
      "value": "<email-test>"
    }
  ]
}
```

- Chạy → tin vẫn đến, nhưng nội dung chưa chứa email vì block chưa có thuộc tính này [07:55–08:10]; giảng viên sửa nội dung block thêm `Email: {{email_dk_1}}` (gõ `{{` hiện danh sách gợi ý thuộc tính: `id`, `avatar`, `pid`, `page_pid`, `picture`, `gender`, `phone`, `email`…) [08:13–08:44] (frame 026–027) và test lại → Messenger hiện `Phone: …` và `Email: …` [08:44–08:54] (frame 028).

**5.3. Thuộc tính chưa kích hoạt** [08:28–10:04]
- Giảng viên cho thấy `email_dk_1` chưa chuyển sang màu nâu (chưa kích hoạt/đăng ký) nhưng dữ liệu vẫn được gửi; ông nhận định "hình như là cơ chế mới của Smax, trước đây phải đổi màu thì mới gửi được" [08:40–09:08] ⚠ (không chắc, ASR "AdMark" = Smax).
- Thử lại với `email_dk_2` (đổi tên trong body và block) → dữ liệu vẫn nhận [09:09–09:27] (frame 030–031: test thành công; block có Set Attributes với `Tên thuộc tính`/`Giá trị`; hộp **Tạo mới thuộc tính**, frame 032 [09:46]: `Tên thuộc tính` `email_dk_2`, `Loại dữ liệu` `Text`, `Mô tả`, `Thoát` / `Lưu`).
- Lời khuyên (theo giảng viên): để chắc ăn nhất, **đăng ký trước** phần thuộc tính, bật dạng đăng ký lên rồi tải lại xem; sau đó "bắn dữ liệu về là nó tự nhận" [09:30–10:04].

**5.4. Thêm số tiền** [10:05–11:20] (frame 033–036)
- Thêm thuộc tính thứ 3 để gửi số tiền (giảng viên nói ví dụ 1,5 triệu): body (frame 034 [10:38]):

```json
{
  "customer": { "pid": "<PID>", "page_pid": "<PAGE_PID>" },
  "attrs": [
    { "name": "phone_dk_1", "value": "<số-điện-thoại-test>" },
    { "name": "email_dk_2", "value": "<email-test>" },
    { "name": "moeny_12312312", "value": "1500000" }
  ]
}
```

  (tên thuộc tính trên màn hình viết **`moeny_12312312`** — sai chính tả "money" của giảng viên, giữ nguyên; lời giảng đọc là "money 123" [10:28–10:36] ⚠. Output n8n vẫn `status 200 … "message": "OK"`.)
- Block thêm dòng `số tiền: {{moeny_12312312}}` — hiển thị chữ thường (không chip) vì chưa đăng ký [10:44–10:56] (frame 035). Giảng viên bắn dữ liệu và nói "nó sẽ gửi về" [10:52–11:04]; **không có frame cho thấy tin cuối cùng chứa số tiền** ⚠.
- Chốt: trong phần body, `name` là **tên attribute**, `value` là **giá trị** [11:04–11:20].

## 6. Tài liệu Smax về Bot API [11:20–11:43]

- Giảng viên: Smax "hướng dẫn khá kỹ", người học **bắt buộc** tìm hiểu rất kỹ để áp dụng vào phần sau [11:20–11:31].
- Trang tài liệu hiện trên màn hình (frame 037 [11:30]): mục **Module Bot-Auto → Bot API**; khối "Body của API" có dạng:

```json
{
  "customer": {
    "system": {
      "pid": "<customer_pid here>",
      "page_pid": "<page_pid here>"
    }
  },
  "attrs": [
    {
      "name": "tên của thuộc tính muốn tạo",
      "value": "giá trị đặt cho thuộc tính"
    }
  ]
}
```

  + câu "Bạn có thể lấy giá trị pid và page_pid trong module Khách hàng" kèm ảnh chụp thẻ khách hàng có hai dòng `pid` và `page_pid`. Lưu ý: mẫu trên màn hình tài liệu là bản có `customer.system`, còn body trigger sinh ra trong video là `customer.{pid, page_pid}` (không có `system`) — xem mục 7.
- Frame 038 [11:42]: sơ đồ trigger → `Go to block` → block `BOT API demo` (Messenger Text) trong mindmap.

## 7. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Bot API = nhận dữ liệu từ nền tảng ngoài "bắn về" để chạy luồng [01:23–01:36]; ví dụ đăng ký web → tin báo [06:22–06:36] | Smax Bot API: trigger giúp "**chủ động gửi chatbot đến khách hàng từ các hệ thống khác**" (website, form đăng ký, bán hàng, CRM); "khi sự kiện xảy ra ở hệ thống ngoài, chatbot tự động nhắn tin cho khách" | **Khớp** về ý. Chuẩn nhấn **chatbot chủ động nhắn tin** (gửi block cho khách) |
| Các bước tạo: kịch bản → tạo trigger → Bot API; chọn page; chọn token; chọn block [00:19–01:17] | Smax: Bước 1 chọn Bot API; Bước 2 chọn kênh; Bước 3 chọn loại token (**API Token** — riêng cho trigger, khuyên dùng; **Biz Token** — dùng chung nhiều API); Bước 4 chọn Khách hàng = Khách hàng của hệ thống; Bước 5 (không bắt buộc) Đặt Attributes + chọn block | **Khớp**. Giảng viên **không** giải thích API Token vs Biz Token; màn hình chỉ thấy ô `API Token` ⚠ |
| Trigger cho ra URL, token (header `Authorization`), body [02:08–02:16] | Smax: sau khi lưu có **API URL**, **Token bảo mật**, **Body** (thông tin khách + dữ liệu gửi kèm) | **Khớp**. Dạng header `Authorization: Bearer …` lấy từ màn hình (frame 005), tài liệu text không ghi rõ tên header |
| `pid` = ID người nhận; `page_pid` = ID page [02:20–02:30; 04:44–05:01] | Smax: `pid` = **mã khách hàng**; `page_pid` = **kênh khách nhận tin** (ví dụ Fanpage Facebook); lấy ở **module Khách hàng** | **Khớp**. Giảng viên lấy từ cửa sổ Nhắn tin (thông tin khách), tài liệu chỉ module Khách hàng — `[INFERENCE]` cùng dữ liệu khách, cần kiểm tra lại |
| `attrs`: `name` = tên thuộc tính, `value` = giá trị [05:04–05:11; 11:10–11:20] | Smax (hình trong tài liệu, frame 037): `"name":"tên của thuộc tính muốn tạo"`, `"value":"giá trị đặt cho thuộc tính"` | **Khớp**. Tài liệu viết "thuộc tính muốn **tạo**" — hợp với quan sát chưa đăng ký vẫn gửi được [09:09–10:04] (chưa tự khẳng định cơ chế, `[INFERENCE]`) |
| Body JSON dùng `customer.pid/page_pid` (phẳng) [frame 005] | Hình tài liệu (frame 037) dùng `customer.system.{pid,page_pid}`; trang `.md` tải về chỉ có mô tả chữ, không có JSON dạng text | **Lệch giữa tài liệu và trigger trong video** — chuẩn: **dùng đúng body mẫu mà trigger sinh ra** (trigger của bạn) và đối chiếu lại tài liệu hiện hành; có thể là khác phiên bản `[INFERENCE]` ⚠ |
| Sau khi API được gọi khách nhận tin "ngay", hội thoại xuất hiện ở Livechat, thông tin khách lưu lại [05:30–05:44] | Smax: gửi kịch bản đã chọn; khách nhận tin ngay; hội thoại hiện trong Livechat; thông tin khách được lưu | **Khớp** với demo (live chat + Messenger). |
| "Chatbot chủ động nhắn tin, không cần khách nhắn trước" (tài liệu Smax) / demo bắn tin về tài khoản của giảng viên [05:00–05:44] | Meta Send Messages: "**the conversation must be initiated by that person**"; cửa sổ chuẩn thường **24 giờ** sau hành động của người dùng (nhắn page, v.v.); sau click ad Click-to-Messenger có thể tới **7 ngày**. Ngoài cửa sổ phải dùng: **Message Tag** (nội dung không quảng cáo), **Marketing Messages**, **Utility Messages** (mẫu duyệt trước), Sponsored Messages… | **Meta là chuẩn.** Bot API của Smax chỉ *gửi* được trên Messenger khi **nằm trong cửa sổ hợp lệ hoặc dùng loại tin hợp lệ** `[INFERENCE]` (trang Smax đã đọc không nêu cửa sổ 24h). Demo bắn về nick của giảng viên — người đã chat với page trước đó (frame 013 [04:48] có nhãn trạng thái giống `IN 24H` ⚠ ở khung chat, chữ nhỏ) nên khả năng nằm trong cửa sổ `[INFERENCE]`; **bài không nói** tới điều này |
| Tin báo đăng ký / đơn hàng / số tiền gửi cho khách thật [06:22–06:36] | Meta: Message Tag chỉ cho cập nhật cá nhân; **không** dùng cho quảng cáo (deals, offers, coupons, discounts). **Hiệu lực 27/04/2026**: mọi request chứa tag `CONFIRMED_EVENT_UPDATE`, `ACCOUNT_UPDATE`, `POST_PURCHASE_UPDATE` sẽ nhận **lỗi mã 100**; tag **Human Agent** cho phép nhân viên trả lời thủ công trong **7 ngày**. **Utility Messages** = template duyệt trước cho đơn hàng, cập nhật tài khoản, lịch hẹn; **Marketing Messages** = xin phép gửi nhiều tin quảng cáo sau khi hết cửa sổ chuẩn | **Bổ sung quan trọng** (bài chưa nói): thông báo đơn hàng/đăng ký gửi **ngoài 24h** không thể dựa vào 3 tag trên nữa (video quay 02/2025, trước hiệu lực); cần Utility Messages (giao dịch) hoặc Marketing Messages (quảng bá) hoặc chỉ gửi khi còn trong cửa sổ. Màn hình Smax có trường `24h Messenger Tags: NONE` ở block [frame 035] — giảng viên không đề cập |
| n8n HTTP Request: Method POST, URL, Send Headers (Using JSON), Send Body (JSON → Using JSON) [03:33–04:14] | n8n HTTP Request: có **Authentication**, **Send Headers** (Using Fields Below / **Using JSON**), **Send Body** (Specify Body: Using Fields Below / **Using JSON**), **Import cURL**; credential: Predefined Credential Type, hoặc generic (Basic, Header Auth, OAuth…) | **Khớp** cấu hình. Bài để `Authentication: None` và dán Bearer thẳng vào header — chạy được, nhưng tài liệu n8n khuyến nghị dùng **credential** (ví dụ Header Auth) cho an toàn ⚠ `[INFERENCE]` |
| "Bật sang Vision" / bật JSON [04:08] | n8n: `Body Content Type` = JSON; `Specify Body` = Using JSON | **Khớp** (ASR sai) |
| Thuộc tính chưa đăng ký vẫn gửi được, đây là "cơ chế mới của Smax" [08:40–09:08]; "đăng ký trước cho chắc" [09:30–09:42] | Tài liệu Smax Bot API đã đọc **không nêu** hành vi này | **Chưa xác minh được** — là quan sát/suy đoán của giảng viên; nên làm theo lời khuyên đăng ký thuộc tính trước |
| `total: 0`, `subStatus` trong output [05:25–05:29] | Tài liệu Smax Bot API đã đọc **không mô tả** response | **Không đối chiếu được**; chỉ ghi lại nguyên văn |

Nguồn: [Smax — Bot API (trigger Facebook)](https://tailieu.smax.ai/bot-auto/trigger/facebook/bot-api) (200, đọc bản `.md`); [n8n — HTTP Request node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/) (200, đọc bản `.md`); [Meta — Messenger Platform: Send Messages](https://developers.facebook.com/documentation/business-messaging/messenger-platform/send-messages) (200, đọc bản `.md`; dòng cảnh báo tag có hiệu lực 27/04/2026 đã xác nhận trên trang này).

## 8. Nội dung xác nhận hoặc bổ sung từ màn hình

- **Smax.ai (frame 001–008, 021–022, 026–029, 031–033, 035, 038):** menu **Bot-Auto → Kịch bản** (cột trái: Kịch bản, Thư viện block, Kịch bản chăm sóc, Gửi broadcast); danh sách trigger (General, Ref Link, Keyword, Messenger plugin, **Bot API**, Posts Comment, Facebook Ads, LiveChat, Meta Catalog, GenAI); trong nhóm Bot API có sẵn nhiều trigger khác của giảng viên (ví dụ tên bắt đầu `Bot API - MTTQ…`, `Rep-AI`, `Zoom-STTTv4-RMKT`…) — không liên quan nội dung bài. Block `BOT API demo`: `Content cards` 1 → 2; bộ đếm `Sent` tăng khi test nhiều lần (chữ nhỏ, không đọc chắc ⚠); `24h Messenger Tags: NONE`. Cột phải thư viện block: **Messenger Text, Image, Quick Reply, Gallery, Typing, User Input, Shipping, Template (New), Block/Unblock, Facebook Comment, Facebook Audience, Messenger Media, Feedback, Video**; tìm `att` → **Messenger Attach File**, **Set Attributes**. Cảnh báo vàng ở frame 033: "Thẻ Messenger Text đã được thay đổi! Vui lòng lưu lại phiên bản chỉnh sửa mới này!".
- **Set Attributes (frame 031–033, 008):** `Thêm bộ lọc`; `Tên thuộc tính` (`Select attribute…`) / `Giá trị` (gợi ý "Bạn có thể nhập Thuộc tính, Hàm, Toán tử hoặc để trống…"); `Thêm mục`; `Hoàn tác` / `Xác nhận`. Giảng viên chỉ dùng để mở hộp tạo thuộc tính, không điền công thức.
- **Có trên màn hình nhưng giảng viên không nói:** nút `Import cURL` của n8n; mục `Hoặc Post API` (query string) và nút `Xóa`/`Chỉnh sửa` của trigger Smax; lựa chọn `Khách hàng: Hệ thống / Facebook`; mục `Đặt Attributes` ngay trong trigger (frame 004); số `Content cards`/`Sent` của block.
- **n8n (frame 009–012, 014–015, 019–020, 025, 030, 034, 036):** tên workflow mặc định `My workflow 163`, công tắc `Active` bật; node đầu `When clicking 'Test workflow'`; HTTP Request như mục 4.2; hộp **Edit JSON** (frame 012, 014, 018, 023, 036).
- **Messenger (frame 017, 019, 024, 028):** cửa sổ chat của page với nội dung bot "Chào bạn. Vừa có thông tin được gửi về từ API. Phone: …" (và `Email: …` ở frame 028).
- **Tài liệu Smax (frame 037):** mục Bot API với khối "Body của API" như mục 6.
- **Đã bỏ qua / không chép:** **Bearer token** (JWT) trong header ở Smax và n8n (frame 005, 007, 010, 011, 015, 030, 034); **trigger-id** và slug biz trong URL Post API (frame 005, 007, 010, 011); **`pid` và `page_pid` thật** (frame 015, 018, 019, 025, 030, 034, 036); **tên page / avatar page**; **số điện thoại test** và **email test** (frame 014, 019–020, 023, 025, 028, 030, 034); danh sách khách trong live chat (tên, số điện thoại, email, nội dung tin — frame 013, 016); tên bạn bè, tin quảng cáo và thông báo trên feed Facebook (frame 017–019, 024, 028); lời bài hát trong tin trả về ở frame 013. Các thông tin này không cần để tái hiện cấu hình.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 9. Điểm đã xác minh / cần xem lại

- ASR: "bót a pi ai" = **Bot API**; "giây sơn/Dây sượt API" = **JSON API**; "tết" = **page**; "PEDID/PID" [02:16–02:23] = **`page_pid`/`pid`** ⚠; "mã author" = **Authorization**; "tấm N" = **n8n**; "AdMark" [09:01] = **Smax**; "Vision" [04:08] = **JSON** (Using JSON) ⚠; "phun 8" [10:22] = số điện thoại test (không rõ) ⚠; "tờ attribute" [04:28] = attribute; "Nét mắt" [11:22] = Smax ⚠; "xuân sẻ" [11:37] = lời chúc/kết (⚠ không rõ).
- ⚠ [01:08] Chưa rõ giảng viên chọn **API Token** hay **Biz Token** (chỉ thấy nút `+ Thêm mới`); không nghe giải thích.
- ⚠ [03:16–03:30] Thao tác "Thêm mới" thuộc tính `phone_dk_1` — transcript rời rạc; frame 008 chỉ xác nhận hộp Thêm mới.
- ⚠ [05:26–05:29] `subStatus`/`total: 0` trong output n8n không được giải thích; `total: 0` không đồng nghĩa không có tin (tin vẫn đến theo frame 016–017) `[INFERENCE]`.
- ⚠ [07:55–08:10] Transcript ghi "tên nhắn này … chụp tên …" rời rạc — hiểu là giảng viên nhận tin chưa có email rồi thêm `Email: {{…}}` vào block; chỉ xác nhận bằng frame 026–028.
- ⚠ [08:40–10:04] Lập luận "cơ chế mới Smax" vs "phải đổi màu mới gửi được" **chưa xác minh** bằng tài liệu; đoạn ASR [09:42–09:58] ("sao exit tật nhỉ", "Nó lên rồi") không rõ.
- ⚠ [10:52–11:04] Không có frame hiển thị tin cuối chứa `số tiền` — chưa xác nhận kết quả của lần bắn `moeny_12312312`.
- ⚠ Body mẫu trong trigger (`customer.pid/page_pid`) khác bản hình trong tài liệu (`customer.system.*`) — xem lại tài liệu hiện hành khi dùng thật.
- ⚠ **Chính sách Meta (bài không nói tới):** tin chủ động qua Bot API chỉ hợp lệ trong cửa sổ chuẩn 24h (tới 7 ngày với Click-to-Messenger) hoặc với loại tin hợp lệ (Marketing/Utility Messages, tag Human Agent). Các tag `CONFIRMED_EVENT_UPDATE`, `ACCOUNT_UPDATE`, `POST_PURCHASE_UPDATE` bị lỗi 100 từ 27/04/2026 — luồng "báo đơn hàng/đăng ký" ngoài 24h trong video (nếu có) cần thiết kế lại. Trang Smax đã đọc không nêu hạn chế này.
- ⚠ **Bảo mật** `[INFERENCE]`: Bearer token dán thẳng vào header (Authentication `None`) và hiển thị trên màn hình quay video — token thật nên được coi là đã lộ và tạo lại; trên n8n nên lưu bằng credential. Smax tài liệu: **API Token** khuyên dùng vì chỉ dùng cho riêng trigger đó.
- ⚠ Bài chỉ demo gửi vào **tài khoản của giảng viên**; việc lấy `pid` của khách thật (từ form web) và truyền số lượng lớn dành cho phần nâng cao [06:41–06:54] — chưa có trong bài.
