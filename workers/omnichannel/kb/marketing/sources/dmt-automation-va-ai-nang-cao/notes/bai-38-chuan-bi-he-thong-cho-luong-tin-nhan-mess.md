# Bài 38 — DMT: Chuẩn bị hệ thống cho luồng tin nhắn (mess)

> Nguồn: `videos/Bài 38 DMT – Chuẩn bị hệ thống cho luồng tin nhắn (mess).mp4` (09:39). Transcript: `transcripts/bai-38.md`. Ảnh màn hình: `frames/bai-38/` (33 khung hình: sơ đồ tư duy khoá học, whiteboard luồng dữ liệu, Smax AI Cài đặt/Kênh/Bot-Auto/block JsonAPI, n8n Webhook/Executions).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **Smax** (tailieu.smax.ai) hoặc **n8n** (docs.n8n.io), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ và ghi rõ là của giảng viên. Video **không** gọi Meta Graph API/webhook trực tiếp (Smax đứng giữa), nên không đối chiếu Meta ở bài này.
> Liên quan: [Bài 26](bai-26-huong-dan-tinh-nang-json-api-tinh-nang-nang-cao-ket-noi-cac-nen-tang-voi-chatbot-rat-quan-trong.md) (thẻ JsonAPI), [Bài 27](bai-27-huong-dan-tinh-nang-bot-api-tinh-nang-nang-cao-ket-noi-cac-nen-tang-voi-chatbot-rat-quan-trong.md) (Bot API), [Bài 29](bai-29-ban-thong-tin-mua-hang-qua-messenger-khi-khach-hang-mua-hang-tren-website-landingpage-hoac-cua-hang-offline-phan-2.md) (webhook n8n), [Bài 31](bai-31-gui-tin-nhan-thong-bao-tu-zalo-ca-nhan-den-zalo-ca-nhan.md) (Zalo cá nhân), [Bài 37](bai-37-nguyen-tac-khi-lam-viec-voi-ai-data.md) (nguyên tắc data).

## 1. Tóm tắt

- Mục tiêu phần mới: **tự động "checking insight"/vấn đề trong đoạn hội thoại** với khách (trên page, trong lúc call…); áp dụng cho chat page, Zalo cá nhân, Zalo OA… [00:03–00:14]. Bài này chỉ làm **phần tin nhắn**; phần **call** hướng dẫn sau [00:41–00:47].
- Theo giảng viên: cách **nhanh, gọn, dễ bảo trì nhất** là dùng **một "hub" kết nối mọi nền tảng chat** — ở đây là **Smax AI** — rồi từ Smax **bắn dữ liệu sang n8n** để xử lý và ghi DB [00:47–02:26].
- Trên Smax: mỗi kênh (page Facebook, Zalo OA, Zalo cá nhân) tạo **một trigger "default"** → gắn **block có thẻ JsonAPI** gọi **POST** tới **Webhook n8n**, body gồm `text` = `last_content_by_user` (và `source` = PID kênh) [02:35–07:51].
- Trên n8n: workflow **"Tracking vấn đề khách hàng trên smax ai"** với node **Webhook** nhận dữ liệu; luồng **một chiều**, chưa phản hồi lại khách [04:08–04:46].
- Test thật: nhắn từ Zalo cá nhân → n8n nhận `text` + `source` (nguồn Zalo cá nhân) [08:16–09:16]. Việc **đọc và phân loại** dữ liệu để ở video sau [09:25–09:37].

```mermaid
flowchart LR
  P["Page Facebook"] -->|"chat"| S["Smax AI"]
  OA["Zalo OA"] -->|"chat"| S
  ZP["Zalo cá nhân"] -->|"chat"| S
  S -->|"trigger default + JsonAPI POST: text, source"| W["n8n: Webhook"]
  W -->|"gửi dữ liệu"| X["Xử lý dữ liệu"]
  X --> DB["Ghi vào DB"]
```

## 2. Sơ đồ tư duy khoá học (frames 001–002) [00:04–01:14]

Nhánh gốc **Digital Marketing Technical** (nguyên văn trên màn hình):
- ~~Automation nocode/lowcode cơ bản~~ (116), ~~Chatbot cơ bản~~ (62), ~~Chatbot và automation nâng cao (ứng dụng thực tế)~~, ~~Đẩy Dataset Meta áp dụng Automation Nocode~~ (41), ~~AI và AI Automation~~ (8), **"Tự động tìm insight trong đoạn hội thoại với khách hàng áp dụng Automation Nocode áp dụng AI"**, "Nội dung đã có sẵn" (2) [00:26].
- Nhánh insight → **"Chat page, zalo cá nhân, zalo OA ..."** (frame 001) [00:26]. Mở rộng (frame 002): **"tin nhắn: Chat page, zalo cá nhân, zalo OA ..."** → **"hub kết nối tất cả các nền tảng chat"**; và **"call - ghi âm"** [01:08].
- Theo giảng viên: phần chatbot cơ bản đã dùng Smax ("S-MAC" theo ASR), Smax kết nối nhiều nền tảng/kênh với nhau [01:05–01:16].

## 3. Sơ đồ luồng trên whiteboard (frames 005, 006, 013) [01:36–04:46]

Giảng viên vẽ lần lượt (nguyên văn nhãn):
- Khối **Page**, **Zalo OA**, **Zalo cá nhân** → nhãn **chat** → **Smax AI** → nhãn **gửi dữ liệu** → **n8n** → **xử lý dữ liệu** [02:32 (frame 006)].
- Frame 013 thêm khối cuối **Ghi vào DB** sau "xử lý dữ liệu" [04:46]; giảng viên nói "ghi vào một database nào đó, cứ nói tạm là DB" [04:37–04:42].
- Theo giảng viên: Smax AI "tích hợp chat… đồng bộ chat" từ các kênh; lấy từ Smax AI rồi "chạy sang n8n" để xử lý rồi trả kết quả [01:54–02:18].

## 4. Smax AI — kênh đã kết nối [01:08–01:40]

- **Cài đặt → Doanh nghiệp** (frame 003 [01:14]): trang thông tin doanh nghiệp. Bố cục màn hình: menu trái **Cài đặt**: *Doanh nghiệp, Cài đặt menu, Kênh, Thành viên, Tích hợp, Tên miền web, Thuộc tính, Thẻ, Tin nhắn mẫu, API, Gói cước, Upgrade, Logs*. Trường hiển thị: *Tên, ID Doanh nghiệp, Bí danh, Quy mô công ty, Nhu cầu sử dụng* ("Full Livechat - Chatbot - AI"), *Ngành nghề, Số điện thoại, Website, Mô tả, Ảnh đại diện, Quốc gia, Zip Code, Tỉnh/Thành phố, Múi giờ* [01:14]. (Giá trị cụ thể bị lược: xem mục 7.)
- **Kênh → Thêm kênh** (frame 004 [01:26]): hộp thoại **"Thêm kênh"**; cột trái: *Tất cả kênh, Facebook, Instagram, WhatsApp, Zalo OA, Zalo User, Telegram, Shopee, Lazada, Tiktok Shop, Other channel*; tab *Đã chọn (0)* và *Đã kích hoạt trong biz (2)*; nút *Hủy kết nối* cho từng kênh đang bật; nút *Hủy*, *Kết nối*; dòng "Trang không được hiển thị ở đây? Kết nối với tài khoản Facebook" [01:26].
- Theo giảng viên: thêm ví dụ fanpage, Zalo OA, Zalo cá nhân vào Smax AI — "đặc điểm Smax là kết nối được nhiều kênh với nhau" [01:29–01:54].

## 5. Smax AI — tạo trigger default cho từng kênh [02:28–03:58; 06:16–07:16]

### 5.1 Trigger cho page Facebook
- Theo giảng viên: vào **Bot-Auto → Kịch bản → Trigger**, chọn **Messenger Default**; thẻ này chạy cho **tất cả** tin nhắn khách nhắn đến Page/Zalo… [02:35–02:47].
- Màn hình danh sách trigger của page (frame 008 [03:20]): menu trái *Kịch bản, Thư viện block, Kịch bản chăm sóc, Gửi broadcast*; nhóm trigger: *General, Ref Link, Keyword, Messenger plugin, Bot API, Posts Comment, Facebook Ads, LiveChat, Meta Catalog, GenAI*; nút **Tạo mới Trigger**; chữ "Chọn 1 trigger hoặc tạo mới trigger."
- Panel **Default Reply** (frames 007, 009 [03:02–03:42]): *Tên Trigger* = **Default Reply**; *Áp dụng trên các kênh*: "Áp dụng trên toàn bộ kênh facebook" / "Áp dụng trên kênh facebook được chọn"; dòng đỏ cảnh báo: trang đã kích hoạt trên một trigger default khác thì **bị xoá khỏi trigger cũ và thêm vào trigger này**; *Dẫn tới block*: chọn **"gửi mess text sang n8n"**; nút **Thêm mới**, **Lưu** [03:02–03:47].
- Theo giảng viên: vì page của mình "đã được kích hoạt riêng" nên chọn **kênh khác/một page cụ thể** thay vì toàn bộ; về cơ bản có thể áp dụng toàn bộ kênh Facebook [02:47–03:02].
- Canvas (frame 010 [03:56]): thẻ **Default Reply** → block **gửi mess text sang n8n**; tên trigger trong danh sách: **Welcome**, **Default Reply** [03:56].
- Giảng viên nhắc: làm tương tự cho **Zalo** (trigger default mới cho kênh Zalo) và các kênh khác; ở bài này làm page trước [03:05–03:20].

### 5.2 Block "gửi mess text sang n8n" và thẻ JsonAPI
- Block editor (frame 011 [04:02]): tiêu đề **gửi mess text sang n8n**; *Content cards: 0, Sent: 0, 24h Messenger Tags: NONE*; vùng "Drag card then drop here..."; bảng thẻ bên phải (Messenger): *Messenger Text, Messenger Image, Messenger Quick Reply, Messenger Gallery, Messenger Typing, Messenger User Input, Messenger Shipping, Messenger Template, Messenger Block/Unblock, Facebook Comment, Facebook Audience, Messenger Media, Messenger Feedback* [04:02].
- Giảng viên tìm thẻ bằng ô tìm kiếm gõ **"json"** → thẻ **JsonAPI** (frame 015 [05:06]) [04:49–05:12].
- Cấu hình thẻ JsonAPI (frames 015, 016 [05:06–05:52]): ô phương thức mở ra **GET / POST / PUT / DELETE** (chọn **POST**); ô **Nhập URL...**; các mục *Tích hợp, Tiêu đề, Body (PARAMS | JSON), Ánh xạ phản hồi, Kết nối block giả định*; nút *Thêm tham số*, *Thêm đường dẫn*, *Thêm kết nối giả định*, **Chạy thử API**; nút *Hoàn tác*, **Xác nhận**.
- **Body → PARAMS**: cột **Tên** = `text`, cột **Giá trị** = chip `last_content_by_user` (nguyên văn trên màn hình) [05:12–05:31]. Theo giảng viên: đó là "tin nhắn cuối cùng của khách nhắn lên page" [05:20–05:31].
- Giảng viên dùng phần học **JSON và Bot API** ở chatbot cơ bản [04:55–05:06] (xem Bài 26–27).
- Phần **kết nối block giả định**/chạy thử: chọn kênh "Giáp Đức Thắng" và điền PID của tài khoản để test (PID bị lược) [05:46–05:56].

### 5.3 Trigger cho Zalo cá nhân (frames 019–025 [06:22–07:24])
- Chọn tài khoản Zalo cá nhân trong Bot-Auto; danh sách trigger chỉ có *General, Keyword, Bot API, LiveChat, GenAI* (frame 019 [06:24]).
- Panel **Group Default Reply** (frame 020 [06:32]): *Tên Trigger* = "Group Default Reply"; *Áp dụng trên các kênh*: "Áp dụng trên toàn bộ kênh zaloweb" / "Áp dụng trên kênh zaloweb được chọn"; *Dẫn tới block* — danh sách block có sẵn hiển thị: *AI đọc hóa đơn - Zalo user, mã đơn hàng không tồn tại trên ảnh - zalo user, check mã đơn hàng - Zalo user, Block 44, Block 68, Test*, và **Thêm mới** [06:32].
- Hộp **Tạo mới block** (frame 021 [06:38]): *Tên Block* = **Gửi sang API n8n**; *Nền tảng* = **ZaloUser**; *Trong Nhóm* = **Unnamed Blocks**; nút *Hủy*, *Lưu* [06:34–06:38].
- Trong block, thẻ **JsonAPI** như trên: **POST** → URL Webhook n8n → Body PARAMS `text` = `last_content_by_user` [06:41–07:06]. Bảng thẻ bên phải (Zalo): *ZaloUser Message, ZaloUser User Input, ZaloUser Request Friend, ZaloUser Typing, SmaxApp, Payment Hub, Find/Add ZaloUser, LuckyWheel/Add Turn Number, Open Gift / Add Turn Number, Custom Image, Change Tags, Table Data, Input/Output* (frame 022 [06:48]).
- Canvas: thẻ **Group Default Reply** → block **Gửi sang API n8n** (frame 024 [07:24]).
- Khi ô JsonAPI đã thông đường, giảng viên nói URL ban đầu là "trình test" và sẽ "xoá cái trình test đi" [07:08–07:16] (ý chính xác ⚠, mục 8).

### 5.4 Thêm tham số `source` (frames 025, 027 [07:17–08:12])
- Theo giảng viên: muốn **biết nguồn** thì thêm một tham số; ví dụ đặt tên **PID** rồi lưu — mỗi tin từ kênh khác sẽ ghi "suộc" (= source) này vào API [07:17–07:51].
- Màn hình: Body PARAMS có 2 dòng: `text` = `last_content_by_user`; **`source`** = chip **`page_pid`** (frame 025 [07:48]; cũng áp dụng cho block Messenger frame 027 [08:12]). Giảng viên sửa tương tự cho kênh Zalo cá nhân ("Suộc là cũng là PID") [08:01–08:10].
- Lưu ý: tại frame 025 giá trị chip đọc là `page_pid` cho cả block Zalo; tại frame 029 `source` ra giá trị có tiền tố `zlw...` (ID người dùng Zalo, đã lược) [08:42].

## 6. n8n — workflow nhận dữ liệu [04:01–04:46; 08:13–09:37]

- Tạo workflow mới tên **"Tracking vấn đề khách hàng trên smax ai"** (frame 012 [04:26]); trong "What triggers this workflow?" gõ **"we"** chọn **Webhook** ("Starts the workflow when a webhook is called") [04:08–04:29].
- Node **Webhook** (frame 014 [04:54]): tab *Parameters / Settings*; *Webhook URLs*: **Test URL | Production URL**; **POST**; *HTTP Method* = **POST**; *Path* = (chuỗi ngẫu nhiên, đã lược); *Authentication* = **None**; *Respond* = **Immediately**; *Options* = "No properties"; nút "Listen for test event" [04:49–04:55].
- Theo giảng viên: Webhook chỉ để **nhận dữ liệu** n8n xử lý, rồi ghi vào DB; luồng **chạy một chiều, không phản hồi** [04:29–04:46]. Giảng viên copy **link test** dán vào thẻ JsonAPI [04:49–05:12].
- Test từ Smax (frame 017 [06:06]): n8n nhận **1 item**; `headers` gồm `connection: close`, `content-type: application/x-www-form-urlencoded`, `user-agent: axios/1.4.0`, `content-length: 3`; `params`/`query` rỗng; `body`: `"text": ""` (rỗng) vì chỉ đang test [05:56–06:12]. Theo giảng viên: "thông đường" nhưng `text` chưa có gì [06:01–06:10].
- Kích hoạt (frame 028 [08:36]): workflow **Active**; tab **Executions** (Auto refresh) có 2 lần chạy cùng ngày, **Succeeded in 0.006s** và **Succeeded in 0.032s** (frame 028 [08:36]); node Webhook có dấu tick xanh.
- Test thực: giảng viên nhắn từ **Zalo cá nhân** (một link "trợ lý") [08:16–08:29]; n8n hiện `body.text` = "Em đây a" và `body.source` = ID Zalo cá nhân (bôi xanh); `executionMode: production`, `webhookUrl` dạng `/webhook/…` (không phải `webhook-test`), `content-length: 53` (frame 029 [08:42]) [08:34–08:45].
- Theo giảng viên: trigger Zalo cá nhân có nhiều loại: **ZaloUser Default** (tin nhắn cá nhân) và **Group Default** (tin trong group); nên cài **cả hai** nếu muốn [08:46–09:05]. Frame 030 [09:04] panel **Zaloweb Trigger**: *ZaloUser Welcome, Group Welcome, ZaloUser Default, Group Default, Keywords, Group Keywords*; mục **GenAI**: *GenAI, Group GenAI*; mục **Bot API**.
- Danh sách trigger Zalo ở frame 031 [09:10]: **Default Reply**, **Group Default Reply**; canvas **Default Reply** → **Gửi sang API n8n**.
- Kết: dữ liệu đã chạy sang n8n; bài này chỉ **cấu hình**; video sau hướng dẫn **cách đọc và phân loại** [09:12–09:37].

## 7. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Messenger Default "chạy cho tất cả tin nhắn khách nhắn đến page" [02:35–02:47; 03:49–03:58] | Smax — Messenger Default: gửi kịch bản "mỗi khi khách hàng nhắn bất kỳ nội dung nào vào fanpage Facebook **nhưng không trùng khớp với bất kỳ trigger cụ thể nào khác** (ví dụ: welcome, comment, keyword…)"; kèm cảnh báo "Trigger này sẽ phản hồi liên tục nếu khách hàng nhắn tin liên tục" | ⚠ **Lệch nhẹ**: không phải *mọi* tin — chỉ tin **không khớp trigger khác**. Tin khớp keyword/welcome… sẽ **không** vào n8n qua Default; muốn log đủ phải tạo thêm đường khác [INFERENCE] |
| Zalo cá nhân: default cho user và group [08:46–09:05] | Smax — Zalo Web Default: kích hoạt kịch bản "khi khách hàng nhắn 1 tin nhắn bất kì **không khớp với kịch bản nào**"; cảnh báo "kích hoạt liên tục… không nên bật trigger này hoặc giới hạn số lần trigger được phép kích hoạt trong ngày". Zalo OA tương tự: ZaloOA Default gửi kịch bản khi tin "không đúng điều kiện để kích hoạt bất kỳ trigger nào khác" | **Khớp** (có ngữ cảnh "không khớp trigger khác"); ⚠ cảnh báo spam của Smax không được nhắc trong bài — ở đây block chỉ gọi API (không gửi tin lại khách) nên ít rủi ro spam [INFERENCE] |
| Chọn page cụ thể, trang đã có trigger default khác [02:47–03:02] | Màn hình: cảnh báo đỏ — trang bị **xoá khỏi trigger cũ** khi gán vào trigger mới (frame 007). Smax Messenger Default: có bước "Chọn kênh áp dụng" | **Khớp** |
| Thẻ **JsonAPI** gọi API ngoài bằng POST, Body PARAMS `text`=`last_content_by_user` [04:55–05:31] | Smax — JsonAPI: "dùng để gọi tới 1 API và lưu lại response"; hỗ trợ 4 phương thức **GET, POST, PUT, DELETE**; content-type **multipart/form-data** (Body = PARAMS, nhập Tên/Giá trị) hoặc **json** (Body = JSON), chỉ cho POST/PUT; có "Chạy thử API" bằng cách chọn page + nhập pid | **Khớp** (giao diện trùng frame 015–016). Header thực tế n8n nhận là `application/x-www-form-urlencoded` (frame 017, 029) — khác chữ "multipart/form-data" trong docs Smax; chỉ ghi nhận, không ảnh hưởng đọc `body.text` |
| "Chọn là BOT này… dán vào đây" [05:06–05:12; 06:47] | Cùng trang JsonAPI: phương thức là GET/POST/PUT/DELETE; không có phương thức "BOT" | ⚠ **ASR**: "BOT" gần như chắc là "POST" (màn hình chọn POST, frame 015); `[INFERENCE]` |
| n8n Webhook: dán **Test URL** để thử, sau đó chuyển bản chạy thật [04:49–05:12; 07:08–07:16; 08:34] | n8n — Webhook node: **Test** URL đăng ký khi bấm "Listen for Test Event"/Execute workflow (nếu workflow chưa active), n8n **hiển thị dữ liệu ngay trên workflow**; **Production** URL đăng ký khi **publish** workflow, dữ liệu **không** hiện trên canvas nhưng xem được ở tab **Executions** | **Khớp**: frame 028–029 (workflow Active, `executionMode: production`, xem ở Executions). ⚠ Video không quay lúc đổi URL từ `webhook-test` sang `webhook` |
| Webhook "Authentication: None", "Respond: Immediately" [frame 014] | n8n: có thể yêu cầu Basic auth / Header auth / JWT và giới hạn **IP(s) Allowlist**; Respond **Immediately** trả "Workflow got started" không chờ kết quả | **Bổ sung**: bài để None (đường test); khi chạy thật nên bật xác thực (ví dụ Header auth) và đặt Path khó đoán, vì URL Webhook lộ ra là ai cũng POST được [INFERENCE] |
| Kết nối **Zalo cá nhân** vào Smax để lấy tin [01:20–01:54; 08:16–08:34] | Smax — Zalo Cá Nhân: đăng nhập bằng **quét QR**; "khi đăng nhập Zalo User trên SmaxAI, tài khoản Zalo đó sẽ bị **đăng xuất trên Zalo Web** và ngược lại" (điện thoại/Zalo PC không bị ảnh hưởng) | **Bổ sung** lưu ý vận hành (không nhắc trong bài); chính sách Zalo về tài khoản cá nhân xem Bài 31 |
| Luồng một chiều Smax → n8n → DB; "ghi vào DB" [04:29–04:46] | Bài chưa có node DB/xử lý; chỉ nhận ở Webhook | **Chưa xác minh** (phần xử lý/ghi DB ở video sau) |

Nguồn: [Smax — Messenger Default](https://tailieu.smax.ai/bot-auto/trigger/facebook/messenger-default.md) (200); [Smax — Zalo Web Default](https://tailieu.smax.ai/bot-auto/trigger/zalo-ca-nhan/zalo-web-default.md) (200); [Smax — ZaloOA Default](https://tailieu.smax.ai/bot-auto/trigger/zalo-oa-trigger/zalooa-default.md) (200); [Smax — Zalo cá nhân (trigger)](https://tailieu.smax.ai/bot-auto/trigger/zalo-ca-nhan.md) (200); [Smax — JsonAPI](https://tailieu.smax.ai/bot-auto/the-chuc-nang/the-nang-cao/jsonapi.md) (200); [Smax — Zalo Cá Nhân (kết nối)](https://tailieu.smax.ai/ket-noi-and-tich-hop/zalo-user.md) (200); [Smax — Danh sách trigger](https://tailieu.smax.ai/bot-auto/trigger.md) (200); [n8n — Webhook node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook.md) (200).

## 8. Nội dung xác nhận hoặc bổ sung từ màn hình

- Xác nhận: tên workflow n8n **"Tracking vấn đề khách hàng trên smax ai"** (frame 012, 028); tên block **"gửi mess text sang n8n"** (page) và **"Gửi sang API n8n"** (Zalo cá nhân); tên trigger **Default Reply** / **Group Default Reply**; tham số body **`text`** = `last_content_by_user`, **`source`** = chip PID.
- Bổ sung: trên màn hình có panel **Group Default Reply** gắn với "kênh zaloweb"; khung block Zalo có nhiều thẻ ZaloUser mà giảng viên không nói tới [06:32–06:48].
- Màn hình hiển thị khung thời gian cập nhật trigger "Mon Feb 17 2025" và execution "17 Feb at 20:34:10 / 20:30:34" [03:56; 08:36].
- **Đã lược (bí mật/PII):** số điện thoại, ID doanh nghiệp, tên miền/alias trên trang **Cài đặt → Doanh nghiệp** [01:14]; tên/ID các page trong "Thêm kênh" [01:26]; **PID/ID Facebook** điền ở ô test JsonAPI [05:52]; **URL và Path Webhook n8n** (test + production) và domain instance [04:54; 06:06; 08:42]; **giá trị `source`** (ID Zalo người dùng) [08:42]; ID Execution; nội dung tin nhắn thật ngoài chuỗi test "Em đây a".
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 9. Điểm đã xác minh / cần xem lại

- ASR: "S-MAC"/"em mắc" = Smax; "mess/SMS/tin nhắn tin nhắn" = Messenger/tin nhắn; "PES/Tết" = page; "tấm nò/N8N/nò tấm nò" = n8n; "webhub" = webhook; "cuộc follow" = workflow; "match text" = mess text; "suộc" = source; "BOT" ⚠ = POST; "cái hấp" = app/hub; "gia lô" = Zalo; "làm dám nờ" ⚠ = (khoảng) làm API; "xếp nó lại" ⚠ = lưu lại; "trình test" ⚠ = trình test/URL test.
- ⚠ [02:35–02:39] giảng viên nói chọn "Messenger Default" nhưng trên màn hình trigger đặt tên **Default Reply**; Smax docs ghi đây là "Messenger Default" — [INFERENCE] chỉ là tên đặt.
- ⚠ Cho rằng Default "chạy hết mọi tin" chưa đúng theo docs Smax (mục 7): cần kiểm tra tin có keyword/welcome có tới n8n không.
- ⚠ [07:08–07:16] "xoá cái trình test đi": không rõ xoá URL test hay bản chạy thử; frame 029 cho thấy lần chạy cuối là **production** nhưng không quay cảnh đổi URL.
- ⚠ [07:17–08:10] giá trị chip `source` đọc là `page_pid` trên màn hình Zalo (frame 025) nhưng giảng viên nói "PID"; kết quả n8n ra ID Zalo — nên tua lại 07:30–08:10 để xem chip nào được dùng cho kênh Zalo.
- ⚠ [00:31] "đọc là cái file ghiêm" không rõ; không ảnh hưởng nội dung.
- ⚠ [08:20–08:29] link "trợ lý" Zalo: không rõ tài khoản nào nhắn; không có thông tin định danh trên màn hình.
- Phần **call/ghi âm** và **đọc/phân loại tin** chưa có trong video này — chờ video sau.
