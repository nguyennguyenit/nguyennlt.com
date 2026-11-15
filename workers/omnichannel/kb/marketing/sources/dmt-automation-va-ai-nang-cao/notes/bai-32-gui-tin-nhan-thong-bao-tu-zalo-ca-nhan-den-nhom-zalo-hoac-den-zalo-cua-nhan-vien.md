# Bài 32 — DMT: Gửi tin nhắn thông báo từ Zalo cá nhân đến nhóm Zalo hoặc đến Zalo của nhân viên

> Nguồn: `videos/Bài 32 DMT – Gửi tin nhắn thông báo từ Zalo cá nhân đến nhóm Zalo hoặc đến Zalo của nhân viên.mp4` (03:58). Transcript: `transcripts/bai-32.md`. Ảnh màn hình: `frames/bai-32/` (17 khung hình: n8n, Smax Bot-Auto kênh Zalo cá nhân, Smax Nhắn tin).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **Smax** (tailieu.smax.ai) hoặc **n8n**, **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 31](bai-31-gui-tin-nhan-thong-bao-tu-zalo-ca-nhan-den-zalo-ca-nhan.md) (Zalo cá nhân → Zalo cá nhân của khách), [Bài 27](bai-27-huong-dan-tinh-nang-bot-api-tinh-nang-nang-cao-ket-noi-cac-nen-tang-voi-chatbot-rat-quan-trong.md) (Bot API), [Bài 29](bai-29-ban-thong-tin-mua-hang-qua-messenger-khi-khach-hang-mua-hang-tren-website-landingpage-hoac-cua-hang-offline-phan-2.md) (workflow n8n lưu/tra SĐT).

## 1. Tóm tắt

- Mục tiêu: khi có **đơn hàng** hoặc **đăng ký trên landing page**, Zalo cá nhân (kết nối Smax) tự gửi **thông báo vào một nhóm Zalo** hoặc **đến nick Zalo của nhân viên cố định** [00:03–01:08].
- Theo giảng viên: gửi đến nhóm/nhân viên cố định **dễ hơn rất nhiều** so với gửi đến một nick Zalo mới chưa có trong danh sách bạn bè (Bài 31) [00:38–00:58, 03:33–03:44].
- Cách làm: tạo trigger **Bot API** mới "Gửi đến nhóm zalo hoặc nhân viên cố định" trên kênh Zalo cá nhân, block có thẻ **ZaloUser Message** → copy **Post API**, **Authorization** và **Body** sang node **HTTP Request** mới trong n8n → điền `pid` = ID nhóm/nhân viên, `page_pid` = ID nick Zalo cá nhân của mình [01:08–02:02].
- Demo: gửi "Test" đến nick trợ lý → hiện trong LiveChat; đổi `pid` sang ID một nhóm Zalo → gửi vào nhóm [02:33–03:24].

```mermaid
flowchart LR
  EV["Đơn hàng / đăng ký landing page"] --> WH["n8n Webhook1"]
  WH --> HR["HTTP Request 'Gửi tin nhắn đến nhóm zalo'"]
  HR -->|"POST Bot API + Bearer"| TR["Smax trigger Bot API 'Gửi đến nhóm zalo hoặc nhân viên cố định'"]
  TR --> MSG["Thẻ ZaloUser Message"]
  MSG -->|"pid = ID nhóm"| GRP["Nhóm Zalo"]
  MSG -->|"pid = ID nhân viên"| STAFF["Zalo nhân viên"]
```

## 2. Workflow n8n ban đầu [00:03–00:36] (frame 001)

- Sticky note "Check phone trong datatable và gửi tin nhắn từ page cho khách hàng": `Webhook1 → NocoDB2 (get: row) → If1 → HTTP Request (POST: https://api.smax.ai/pu…)`, thêm nhánh `Webhook1 → HTTP Request1` (POST tới Smax) [00:04–00:16].
- Node gửi Zalo cá nhân được đổi tên thành **"Gửi tin nhắn đến zalo cá nhân"**; tạo node mới **"Gửi tin nhắn đến nhóm zalo"** (frame 002, 017) [00:15–00:36].
- Input của Webhook1 (frame 002): `content-type: application/x-www-form-urlencoded`, `origin: https://builder.ladipage.com` → dữ liệu đến từ **form LadiPage**; body có `name`, `email`… [00:36].

## 3. Tạo trigger Bot API trên kênh Zalo cá nhân [00:40–01:30] (frame 003–005)

- Smax **Bot-Auto**, chọn tài khoản Zalo cá nhân → mục **Bot API** đã có: "Gửi tin nhắn từ zalo cá nhân đi…", "Get Zalo cá nhân", "Gửi giao dịch qua zalo cá nhân…", "Check user zalo cá nhân" (frame 003) [00:40–00:46].
- Kịch bản "Get Zalo cá nhân" (frame 003): block "Get PID zalo cá nhân" có thẻ **Find/Add ZaloUser** → **If found** → "tìm thấy thông tin" (Go to Block, JsonAPI) / **If not found** → "không tìm thấy thông tin" (thuộc luồng Bài 31).
- **Tạo mới trigger** (frame 004), form nguyên văn:
  - **Tên API**: "Gửi đến nhóm zalo hoặc nhân viên cố định"
  - **Áp dụng trên các kênh**: "Áp dụng trên toàn bộ kênh zaloweb" / ● "Áp dụng trên kênh zaloweb được chọn" (chọn nick của giảng viên)
  - **API Token**: "API Token"
  - **Khách hàng**: ● "Hệ thống" / "Zalo User"
  - **Đặt Attributes**: (trống)
  - Nút **Hủy** / **Lưu** [00:50–01:26].
- Sau khi lưu, panel hiện (frame 005): **Post API** `https://api.smax.ai/public/bizs/<biz>/triggers/<trigger-id>`; **Headers** `{"Authorization": "Bearer <token>"}`; **Body**:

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

  và **Hoặc Post API** dạng query `…/triggers/<trigger-id>?customer={"pid":"","page_pid":""}&attrs=…` [01:26–01:30].

## 4. Cấu hình node HTTP Request trong n8n [01:30–02:02] (frame 002, 006–007)

- **Method**: POST; **URL**: dán Post API; **Authentication**: None; **Send Query Parameters**: off [01:30–01:32].
- **Send Headers**: on → **Specify Headers: Using JSON** → `{"Authorization": "Bearer <token>"}` (dán) [01:34–01:39].
- **Send Body**: on → **Body Content Type: JSON** → **Specify Body: Using JSON** → dán Body mẫu (chế độ Expression) [01:39–01:44].
- Điền dữ liệu (frame 007, 010, 016) [01:45–02:02]:
  - `customer.pid` = **PID của nhóm** muốn gửi, hoặc **PID của nhân viên**.
  - `customer.page_pid` = PID **nick Zalo cá nhân của mình** (nick đã kết nối Smax, dùng để gửi).
  - `attrs` để trống trong demo.
- Lấy PID: mở hội thoại trong module **Nhắn tin** của Smax → panel phải hiển thị "Id: …" của người/nhóm → copy (frame 009, 011, 015) [02:03–02:28, 03:06–03:22].

## 5. Thẻ trong block và demo [02:33–03:24] (frame 012–016)

- Kịch bản "Gửi đến nhóm zalo hoặc nhân viên cố định" → block cùng tên; thanh trên: "Content cards: 1 · Sent: 0" (frame 013) [02:36–02:54].
- Bỏ thẻ cũ, thêm **ZaloUser Message** — **Tin nhắn**: "Test"; **Ảnh**: "+ Thêm ảnh"; banner "The ZaloUser Message đã được thay đổi thứ tự trong khi bạn chỉnh sửa" [02:38–02:54] ⚠ (banner đọc mờ).
- Danh sách thẻ khả dụng cho kênh Zalo cá nhân (frame 013): ZaloUser Message, ZaloUser User Input, ZaloUser Request Friend, ZaloUser Typing, SmaxApp, Payment Hub, Find/Add ZaloUser, LuckyWheel/Add Turn Number, Open Gift/Add Turn Number, Custom Image, Change Tags, Table Data, Input/Output, A/B Testing.
- Kịch bản so sánh "Gửi tin nhắn từ zalo cá nhân đi zalo cá nhân" (Bài 31) có **ZaloUser Request Friend** trước **ZaloUser Message** (frame 012) — bài này không cần kết bạn vì gửi tới nick/nhóm đã có sẵn [INFERENCE].
- Chạy node → hội thoại với nick trợ lý (vai trò "Supporter") hiện tin "Test" (frame 014) [02:56–03:03].
- Đổi `pid` sang ID nhóm "STTTv4 - Hỗ trợ" (frame 015, nhóm hiển thị 49 thành viên, giảng viên nói 149 ⚠) → tin gửi vào nhóm [03:12–03:24].
- Kết luận: điền PID cá nhân → gửi cá nhân; PID nhóm → gửi nhóm; dữ liệu truyền vào (nội dung đơn) **tự ghép** thêm [03:24–03:48].
- Workflow cuối (frame 017): `Webhook1` → `NocoDB2 → If1 → HTTP Request` + `Gửi tin nhắn đến zalo cá nhân` + **`Gửi tin nhắn đến nhóm zalo`** (POST https://api.smax.ai/pu…, chạy thành công "1 item").

## 6. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Kết nối Zalo cá nhân vào Smax để gửi tin | Smax "Zalo Cá Nhân": thêm kênh **Zalo User**, quét QR; lưu ý "Khi đăng nhập Zalo User trên SmaxAI, tài khoản Zalo đó sẽ **bị đăng xuất trên Zalo Web** và ngược lại" | **Khớp**; ⚠ bổ sung: không dùng song song Zalo Web cho nick này |
| Trigger Zalo cá nhân tạo trong Bot-Auto, chọn tài khoản đã kết nối | Smax "Zalo cá nhân" (trigger): "truy cập module Bot-Auto, chọn tài khoản Zalo cá nhân đã kết nối sau đó chọn Tạo mới Trigger" | **Khớp** |
| Body `customer.pid` / `page_pid` + `attrs`, header `Authorization: Bearer` | Smax Bot API (trang trigger Facebook): cấu trúc Post API/Headers/Body giống hệt | **Khớp** về cấu trúc; tài liệu Smax **không có trang Bot API riêng cho Zalo cá nhân** (llms.txt chỉ liệt kê Bot API cho Facebook và Zalo OA) → nghĩa `pid` = nhóm/nhân viên, `page_pid` = nick gửi là **theo giảng viên** |
| HTTP Request POST, Send Headers/Body Using JSON | n8n HTTP Request: Specify Headers/Body "Using JSON" | **Khớp** |
| Gửi tự động qua Zalo **cá nhân** | Kênh tự động hoá chính thức của Zalo là OA/ZNS; xem phần đối chiếu điều khoản Zalo ở [Bài 31](bai-31-gui-tin-nhan-thong-bao-tu-zalo-ca-nhan-den-zalo-ca-nhan.md) | ⚠ Rủi ro tài khoản cá nhân [INFERENCE]; gửi nội bộ (nhóm/nhân viên) ít rủi ro hơn gửi khách lạ |

Nguồn: [Smax — Zalo Cá Nhân (kết nối)](https://tailieu.smax.ai/ket-noi-and-tich-hop/zalo-user); [Smax — Trigger Zalo cá nhân](https://tailieu.smax.ai/bot-auto/trigger/zalo-ca-nhan); [Smax — Bot API (trigger Facebook)](https://tailieu.smax.ai/bot-auto/trigger/facebook/bot-api); [n8n — HTTP Request node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/).

## 7. Nội dung xác nhận hoặc bổ sung từ màn hình

- Form tạo trigger, Body mẫu, cấu hình HTTP Request, danh sách thẻ ZaloUser chỉ có trên màn hình.
- **Không chép:** Bearer token (hiện rõ ở frame 002, 005, 006), slug biz, trigger-id, PID/ID của nick, nhân viên, nhóm (frame 009–016), SĐT, email, mã đơn, tên khách trong tin thông báo đơn cũ (frame 009/011/014), tên và nội dung tin trong nhóm (frame 015), danh sách hội thoại.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 8. Điểm đã xác minh / cần xem lại

- ASR: "author" = Authorization; "blog mới" = block/trigger mới; "tpd" = PID; "STTV4" = STTTv4; "tạo màu" = tạo mới.
- ⚠ Token Bearer trong video **lộ trên màn hình** — nên thu hồi/đổi token nếu dùng thật [INFERENCE].
- ⚠ Số thành viên nhóm: giảng viên đọc "149", màn hình hiện 49.
- ⚠ Bài không demo ghép nội dung đơn thật vào tin nhóm — chỉ "Test"; giảng viên để người học tự truyền dữ liệu (qua `attrs` hoặc biến trong thẻ [INFERENCE]).
- ⚠ Nghĩa `pid`/`page_pid` cho Zalo cá nhân chưa có trong tài liệu Smax — dựa theo giảng viên và demo.
