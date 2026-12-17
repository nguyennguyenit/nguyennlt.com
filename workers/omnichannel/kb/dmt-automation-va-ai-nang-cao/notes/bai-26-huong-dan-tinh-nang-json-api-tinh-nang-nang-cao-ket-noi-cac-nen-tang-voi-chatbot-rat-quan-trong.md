# Bài 26 — DMT: Hướng dẫn tính năng JSON API – Tính năng nâng cao kết nối các nền tảng với Chatbot (rất quan trọng)

> Nguồn: `videos/Bài 26 DMT – Hướng dẫn tính năng JSON API – Tính năng nâng cao kết nối các nền tảng với Chatbot (rất quan trọng).mp4` (12:29). Transcript: `transcripts/bai-26.md`. Ảnh màn hình: `frames/bai-26/` (28 khung hình: giao diện Smax.ai — thư viện block, thẻ JsonAPI; n8n — Webhook, Edit Fields, Executions; Messenger trên Facebook; trang tài liệu Smax).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức (**Smax.ai docs** — thẻ JsonAPI, trigger Bot API; **n8n docs** — node Webhook, Respond to Webhook, Edit Fields/Set), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ và ghi rõ là của giảng viên. Meta Messenger policy không liên quan trực tiếp đến nội dung bài (bài không bàn gửi tin ngoài cửa sổ 24h) nên không đối chiếu.
> Liên quan: [Bài 24](bai-24-lua-chon-nen-tang-va-tieu-chi-lua-chon-chatbot-phu-hop-va-toi-uu-nhat.md) (tiêu chí "kết nối mở/API" khi chọn Smax), [Bài 25](bai-25-huong-dan-tinh-nang-co-ban-cua-chatbot.md) (tính năng cơ bản của chatbot — "video bên trên" [00:03]), [Bài 08](bai-08-cac-node-co-ban-hay-dung-voi-n8n-trigger-nodes.md) (node Webhook của n8n), [Bài 23](bai-23-gioi-thieu-ve-chatbot-chatbot-dung-de-lam-gi-hieu-dung-ve-chatbot.md).

## 1. Tóm tắt

- Theo giảng viên, thẻ **JSON API** (ASR "giây sơn API") của Smax.ai là phần "**cực kỳ quan trọng**" cho các bài sau của khoá [00:03–00:27]; mục đích: **đẩy và nhận dữ liệu ra một hệ thống bên ngoài** [00:46–00:52]; "thẻ kết nối cực kỳ mạnh giữa Smax.ai và n8n" [09:49].
- Thẻ có các phần cấu hình: **phương thức** (GET/POST/PUT/DELETE) + ô nhập URL, **Tích hợp**, **Tiêu đề** (headers), **Body** (PARAMS/JSON, với POST…), **Ánh xạ phản hồi** (đường dẫn JSON → thuộc tính), **Kết nối block giả định**, và khối **Chạy thử API** (chọn page + nhập pid) [02:22–03:18; 08:11–08:20; 11:44] (frame 001–004, 012, 025).
- **Demo 1 (GET):** gọi một webhook trả về **văn bản (transcript) của video YouTube** → ánh xạ `message`, `text` vào thuộc tính → chatbot hỏi link YouTube (**Messenger User Input**, lưu vào thuộc tính `url_ytb`), gọi JsonAPI, cắt kết quả bằng `[=LEFT(…,600)]` rồi gửi bằng **Messenger Text** [03:43–07:57].
- Lý do cắt: Messenger Text chỉ hiện khoảng **640 ký tự**, nên giảng viên lấy **600 ký tự** [05:40–06:30].
- **Demo 2 (POST, bắn dữ liệu sang n8n):** n8n tạo node **Webhook** (POST), copy **Production URL** dán vào thẻ JsonAPI, Body PARAMS có `name`, `phone`; chạy test → n8n nhận được dữ liệu [08:23–09:49].
- **Demo 3 (n8n trả dữ liệu về Smax):** thêm node **Edit Fields** (status = "Đã nhận được dữ liệu gửi về API") làm node cuối → khi chạy lại, **Response Body** trong Smax đổi từ `"Workflow was started"` thành `{"status": …}`; thêm field `by` thì response có thêm `by` [10:05–11:30].
- Mẹo: nếu chưa biết thẻ, bấm dấu **?** trên thẻ → **Xem thêm** → mở tài liệu Smax của thẻ đó [11:37–12:20].

```mermaid
flowchart LR
  U["Khách chat Messenger"] -->|"link YouTube"| UI["Messenger User Input lưu url_ytb"]
  UI -->|"gọi API"| J["Thẻ JsonAPI trong Smax.ai"]
  J -->|"GET hoặc POST + params"| W["Webhook của hệ thống ngoài / n8n"]
  W -->|"response JSON"| J
  J -->|"ánh xạ phản hồi"| A["Thuộc tính message, text"]
  A -->|"LEFT(text,600)"| SA["Set Attributes"]
  SA -->|"Kết quả"| T["Messenger Text gửi lại khách"]
  W -.->|"Webhook, Edit Fields"| N["Workflow n8n"]
```

## 2. Thẻ JsonAPI: vị trí và cấu trúc [00:27–03:18]

- Cách tìm thẻ: gõ "json" vào ô tìm kiếm của thư viện block ở cột phải → thẻ **JsonAPI** [00:30–00:37] (frame 001–002, ô tìm `jso`).
- Nhấp dấu **?** cạnh tên thẻ có tooltip "Kết nối đến các nền tảng thông qua API" + chữ "Xem thêm" [00:39–00:43; 11:43] (frame 001, 025).
- Giao diện (nguyên văn nhãn, frame 001–004, 012):
  - Dòng đầu: ô chọn phương thức (mặc định `GET`) + ô `Nhập URL…`. Danh sách phương thức: `GET`, `POST`, `PUT`, `DELETE` [08:14–08:18] (frame 012). Giảng viên đọc "Red, Pot, Put, Den" (ASR) = GET, POST, PUT, DELETE ⚠.
  - `Tích hợp` (`Select integration`).
  - `Tiêu đề` — "Đặt tiêu đề tùy chỉnh cho lệnh gọi JSON của bạn." — nút `+ Thêm tiêu đề`.
  - `Body` (với POST): tab `PARAMS` / `JSON`; cột `Tên` / `Giá trị`; nút `+ Thêm tham số` [09:30; 11:44] (frame 018, 022, 025).
  - `Ánh xạ phản hồi` — cột `Đường dẫn JSON` / `Lưu vào thuộc tính`; nút `+ Thêm đường dẫn`.
  - `Kết nối block giả định` — "Nếu thẻ API này sau khi chạy dẫn tới 1 Block nào đó, bạn có thể gán Block vào đây để xem luồng trên Mindmap." — nút `+ Thêm kết nối giả định` (giảng viên **không** nói tới mục này).
  - Khối test: ô chọn **page** + ô nhập **pid** + nút `Chạy thử API`; bên dưới là `Phản hồi` với các tab `Response Status`, `Response Headers`, `Response Body`, `Request Headers`, `Request body` [02:57; 03:00] (frame 004, 022).
- Theo giảng viên: nút "Chạy thử API" là "trình test": phải chọn page và điền ID của nó thì mới chạy thử được; điền bừa thì báo lỗi, rồi copy lại giá trị đúng [02:44–02:57] ⚠ (ASR rời rạc; ý "điền ID của nó" khớp với tài liệu Smax: "chọn page và nhập pid").

## 3. Demo 1 — GET lấy text của video YouTube [00:57–07:57]

**3.1. API dùng để demo** [01:01–02:57]
- Giảng viên có sẵn một API "lấy text trong một video YouTube" (đường dẫn webhook của chính ông; **không chép domain**) [01:09–01:16]. Ông thử bằng link YouTube (chọn video ngắn, vì video đầu dài ~2 giờ) [01:18–01:51], dán vào URL, chạy thử, trả về dạng **GET** [02:20–02:40].
- URL trên màn hình (frame 003, 006; domain **không chép** → `<domain-webhook>`):

```
GET  https://<domain-webhook>/webhook/text-videos-youtube?url=https://www.youtube.com/watch?v=<video-id>&source=1
```

- Response test (frame 004 [03:18], Response Status `200`, Response Body, bị cắt cuối ở phần `text`):

```json
{
  "error": 0,
  "message": "Done",
  "source": "by: giapducthang.com",
  "text": "module AD Manager của s max app được tích hợp nhiều tính năng để gi…"
}
```

**3.2. Ánh xạ phản hồi** [03:03–03:35] (frame 004–006)
- Theo giảng viên: "ánh xạ" = map dữ liệu trả về vào **thuộc tính** (attribute) [03:05–03:10]. Nếu thuộc tính chưa có → bấm **Thêm mới** để tạo (xong hiện chip màu nâu) [03:16–03:24].
- Cấu hình trên màn hình (frame 006, 027):

| Đường dẫn JSON | Lưu vào thuộc tính |
|---|---|
| `message` | `message` |
| `text` | `text` |

**3.3. Xây kịch bản trong block** [03:43–05:35] (frame 006–007)
- Bước 1 — thẻ **Messenger User Input** (kéo thả lên vùng "Drop here…") [03:43–04:12; 04:12]. Cấu hình trên màn hình (frame 007 [04:28]):
  - `Tin nhắn tới người dùng`: `Nhập link youtube cần lấy text`
  - `Xác thực`: `Text` · `Lặp lại`: `0` · `Lưu câu trả lời tới thuộc tính`: `url_ytb` (tạo mới bằng **Thêm mới**, vì chưa có) [04:12–04:34].
  - `Trả lời nếu` `Không giống Text` → `Nội dung`: `What you've entered does not look like a text. Please try again.` (mặc định, giảng viên không nói tới).
  - `Thoát tập lệnh "User input" nếu người dùng không trả lời`: `1` · `Hour`. Cảnh báo của Smax (frame 007): các thẻ nằm dưới Messenger User Input sẽ không chạy cho đến khi khách trả lời toàn bộ câu hỏi hoặc hết thời gian thoát.
  - Giảng viên nhắc "phần thời gian đợi" và dẫn người học xem lại các video cơ bản đã ghim [04:35–04:50]; mỗi lần cấu hình xong phải bấm **Xác nhận** để lưu [05:05–05:07].
- Bước 2 — thẻ **Messenger Text** (phần nội dung tin nhắn "Bạn vui lòng đợi kết quả trong giây lát" — ASR "trong giày lạc" ⚠) [04:50–05:03] (frame 011 xác nhận tin nhắn chờ ở phía khách).
- Bước 3 — thẻ **JsonAPI**: URL gắn biến `url_ytb` ở tham số `url=` [05:09–05:29] (frame 027 [12:08]; nguyên văn):

```
GET  https://<domain-webhook>/webhook/text-videos-youtube?url={url_ytb}&source=1
```

  (trong giao diện `url_ytb` hiển thị là chip màu nâu chèn giữa `url=` và `&source=1`; cú pháp chèn là chip thuộc tính của Smax — **cú pháp text `{url_ytb}` là diễn đạt của người ghi chú**, `[INFERENCE]`.)
- Bước 4 — thẻ **Set Attributes** (tìm bằng từ khoá `att`) [05:48–06:44] (frame 008 [06:44]): `Tên thuộc tính` (`Select attribute…`), `Giá trị`; ô giá trị đang hiển thị **mẫu cú pháp của Smax**:

```
[=LEFT("string",3)]
```

  Gợi ý của Smax (frame 008): "Bạn có thể nhập Thuộc tính, Hàm, Toán tử hoặc để trống. Để tất cả tính toán, hãy đặt công thức trong dấu ngoặc đơn hoặc dấu ngoặc kép. Ví dụ: '1+2'". Giảng viên: có thể lấy **3 ký tự đầu**, **3 ký tự cuối** [06:01–06:08] (hàm LEFT/RIGHT) và sẽ dùng hàm **LEFT** (ASR "led") [06:09–06:30].
- Bước 5 — thẻ **Messenger Text** gửi kết quả; nội dung (frame 008 [06:44]) là nhãn `Kết quả:` + công thức chèn chip thuộc tính `text`:

```
Kết quả:

[=LEFT({text},600)]
```

  (giao diện: `[=LEFT(` + chip `text` + `,600)]`; nguyên văn text-chuỗi `{text}` là diễn đạt của người ghi chú.)
- Lý do **600**: màn hình chỉ hiện **640 ký tự**, kết quả còn khoảng 630 nên lấy **600 ký tự** [05:43–06:30]. Theo giảng viên, nếu text quá dài thì **không gửi về hết được**, chỉ lấy một phần; đây chỉ là bản test [06:46–07:03].
- ⚠ Frame 008 cho thấy **thẻ Set Attributes còn là mẫu `[=LEFT("string",3)]`, chưa điền tên thuộc tính**, còn công thức `LEFT(…,600)` được đặt thẳng vào thẻ **Messenger Text**. Giảng viên nói "để nó text" [06:36–06:41] — chưa rõ có dùng Set Attributes cuối cùng hay không.

**3.4. Chạy thử trên Messenger** [06:49–07:57] (frame 009–011)
- Mở link test (menu **Open Refink/Open Button** + QR của page — frame 009 [07:12], link rút gọn m.me **không chép**) [07:09–07:13].
- Phía khách trên Facebook (frame 010 [07:24]): bot gửi `Nhập link youtube cần lấy text` [07:20]; giảng viên nhập link video ngắn, bấm gửi [07:39–07:48]; bot trả `Bạn vui lòng đợi kết quả trong giây lát` rồi `Kết quả:` + đoạn text (lời bài hát) [07:53–08:03] (frame 011).

## 4. Demo 2 — POST bắn dữ liệu sang n8n [08:06–09:49]

- Giảng viên nhắc: thẻ JsonAPI hỗ trợ GET/POST/PUT/DELETE nên "hoàn toàn kết nối dữ liệu với n8n" [08:09–08:22].
- Phía n8n [08:23–08:50] (frame 013–015):
  - Tạo workflow mới, thêm trigger **Webhook** (tìm `webh`; danh sách còn có **Respond to Webhook**) [08:34–08:40].
  - Cấu hình node Webhook (frame 014 [08:46], Production URL, **URL đầy đủ không chép**):

| Mục | Giá trị trên màn hình |
|---|---|
| Webhook URLs | Tab `Test URL` / `Production URL` |
| HTTP Method | `POST` |
| Path | chuỗi UUID tự sinh (**không chép**) |
| Authentication | `None` |
| Respond | `Immediately` |
| Options | `No properties` |

  - Giảng viên copy URL (toast `URL copied`) và **bật workflow (Active)** để nhận dữ liệu; tab Executions lúc đầu rỗng (`Nothing here yet`) [08:46–08:52] (frame 014–015).
- Phía Smax [08:52–09:35] (frame 016, 018, 022, 025):
  - Dán URL vào thẻ JsonAPI, đổi phương thức sang **POST**; `Body` tab **PARAMS** với 2 tham số:

| Tên | Giá trị |
|---|---|
| `name` | tên giảng viên (test) |
| `phone` | số điện thoại test (**không chép**) |

  - Bấm **Chạy thử API** (page + pid đã chọn) → Response Status `200`, Response Body (frame 016 [09:34], 018 [10:06]):

```json
{
  "message": "Workflow was started"
}
```

- Phía n8n: tab Executions xuất hiện 1 execution `Succeeded` (frame 017 [09:44]); trong dữ liệu Webhook có các key `phone`, `name` đúng như đã bắn từ Smax [09:35–09:49].
- Giảng viên (khi chưa bật production): nếu dùng **test URL**, cứ điền bậy để báo lỗi rồi copy phần đuôi URL từ thông báo lỗi dán vào [09:14–09:30] ⚠ (ASR rất rời rạc; từ frame chỉ xác nhận Production URL được copy ở 08:46 và workflow Active ở 08:52; không xem được khoảnh khắc "báo lỗi").
- Kết luận của giảng viên: JsonAPI là thẻ kết nối rất mạnh giữa Smax.ai và n8n, **sẽ dùng rất nhiều ở các bài sau** [09:49–10:05].

## 5. Demo 3 — n8n trả dữ liệu ngược về Smax [10:05–11:30]

- Ý tưởng: khi gọi webhook muốn **trả về một trạng thái** (ví dụ `status` = "Đã nhận được dữ liệu gửi về API") [10:05–10:30].
- Giảng viên nói sẽ chọn "**Respond to Webhook**" làm node dữ liệu cuối [10:34–10:40] (ASR "Report"), nhưng trên màn hình (frame 021 [10:40]) node **Webhook** được đổi cấu hình như sau — không có node Respond to Webhook:

| Mục | Giá trị |
|---|---|
| HTTP Method | `POST` |
| Authentication | `None` |
| Respond | `When Last Node Finishes` |
| Response Data | `First Entry JSON` |

- Thêm node **Edit Fields** (Mode `Manual Mapping`) nối sau Webhook (frame 019–020, 024):

| Field | Kiểu | Giá trị |
|---|---|---|
| `status` | String | `Đã nhận được dữ liệu gửi về API` |
| `by` (thêm ở [11:09–11:16]) | String | `giapducthang.com` |

  `Include Other Input Fields`: tắt.
- Lưu workflow; chạy lại từ Smax → Response Body (frame 022 [10:48]):

```json
{
  "status": "Đã nhận được dữ liệu gửi về API"
}
```

  Theo giảng viên đây chính là **dữ liệu của node cuối** của workflow n8n [10:45–10:56].
- Sau khi thêm field `by` và lưu, gọi lại → theo giảng viên "phần này sẽ thay đổi, thêm cái này" [11:16–11:24] (không có khung hình hiển thị response mới sau bước này; frame 023 [10:54] chỉ cho thấy execution thứ 2 trong n8n đang tải). `[INFERENCE]` response sẽ có thêm `"by": "giapducthang.com"`.
- Giảng viên nhắc đây là **kiến thức n8n** (Phần 1 giới thiệu, Phần 2 về n8n — "không nhớ phần mấy") để xem lại [10:56–11:09].

## 6. Cách tự đọc tài liệu thẻ JsonAPI [11:30–12:22]

- Theo giảng viên: khi mở thẻ mới, nhấp dấu **?** trên thẻ → **Xem thêm** → mở tài liệu Smax của thẻ; trong đó có đủ tham số, "hướng dẫn khá đầy đủ"; nếu không hiểu phần hướng dẫn của ông thì hãy đọc tài liệu [11:35–12:20].
- Trên màn hình: link trạng thái cuối cửa sổ trỏ tới trang tài liệu `…/bot-auto/the-chuc-nang/the-nang-cao/jsonapi` (frame 025 [11:44]); trang tài liệu Smax hiển thị menu **Module Bot-Auto** (Sequence, Delay, **JsonAPI**, Go To Block, On/Off Bot, Thread Status, Follow Up, Note, Smax App New Order, Gen AI, Payment Hub, Find/Add ZaloUser) và hình thẻ JsonAPI với danh sách GET/POST/PUT/DELETE + câu "Sau khi chọn phương thức, nhập URL của API vào dòng Nhập URL" (frame 026 [11:54]).
- Giảng viên chốt: đây là "phần quan trọng đầu tiên trong chatbot" [12:09–12:20].

## 7. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Thẻ JsonAPI dùng để **kết nối, đẩy và nhận dữ liệu** với hệ thống ngoài [00:46–00:52] | Smax JsonAPI: "dùng để **gọi tới 1 API và lưu lại response** của API đó vào các thuộc tính"; yêu cầu "tìm hiểu kỹ tài liệu API của nền tảng muốn sử dụng" | **Khớp** (gọi ra + lưu response). Lưu ý: chiều "nhận" từ ngoài **chủ động vào bot** là trigger **Bot API**, khác với thẻ JsonAPI; thẻ JsonAPI là bot gọi ra rồi nhận response [INFERENCE] |
| Hỗ trợ GET, POST, PUT, DELETE [08:14–08:18] | Smax: "hỗ trợ 4 phương thức: GET, POST, PUT, DELETE" | **Khớp** |
| URL nhập vào dòng "Nhập URL"; có Headers (Tiêu đề) [02:20–03:00] (frame 001) | Smax: nhập URL của API; "có thể thêm các Headers (nếu có) vào phần tiêu đề, ví dụ Authorization, content-type" | **Khớp**; giảng viên **không** demo Headers trong bài |
| Body PARAMS `name`/`phone` cho POST [08:52–09:35] | Smax: 2 loại content-type: **multipart/form-data** (Body = PARAMS, cột Tên/Giá trị) và **json** (Body = JSON); **chỉ áp dụng cho POST và PUT** | **Khớp** (PARAMS = multipart/form-data). Bài **không** demo Body JSON; không nói rõ PARAMS ↔ multipart ⚠ |
| Chạy test: chọn page + nhập pid [02:44–02:57] | Smax: "chạy test bằng cách chọn page và nhập pid của tài khoản Facebook muốn test, sau đó chọn Chạy thử API" | **Khớp** |
| Ánh xạ `message`→`message`, `text`→`text` [03:03–03:35] | Smax: "nhập đường dẫn JSON dẫn tới key muốn lưu giá trị vào attribute trên Smax.ai, sau đó chọn thuộc tính để lưu value" | **Khớp**. Tài liệu không mô tả cú pháp đường dẫn lồng nhau (nested); bài chỉ dùng key cấp 1 |
| "Kết nối block giả định" (giao diện) | Tài liệu JsonAPI đã đọc **không nhắc** mục này | **Không đối chiếu được** (giảng viên cũng không nói); chỉ đọc nhãn trên màn hình |
| Messenger Text chỉ hiển thị khoảng **640 ký tự** [05:40–05:43] | Tài liệu Smax đã đọc **không nêu** giới hạn ký tự này (trang JsonAPI không đề cập) | **Chưa xác minh được** — số **640** là quan sát/kinh nghiệm của giảng viên. `[INFERENCE]` Meta Send API giới hạn text ở mức 2000 ký tự — chưa fetch trong phiên này, không dựa vào |
| Hàm `LEFT` lấy 3/600 ký tự trong thẻ Set Attributes; cú pháp `[=LEFT("string",3)]` [05:48–06:30] | Trang JsonAPI không nói về hàm/công thức; cú pháp lấy từ **giao diện Smax** (frame 008) | **Xác nhận bằng màn hình**, không có tài liệu để đối chiếu trong phiên này |
| n8n Webhook: HTTP Method POST, Path, Authentication None, Test URL/Production URL, copy URL [08:34–08:50] | n8n Webhook: 2 URL (**test** hiện dữ liệu trong workflow khi *Listen for test event*; **production** đăng ký khi **publish/active** workflow, xem dữ liệu ở tab **Executions**); method gồm GET/POST/…; Authentication gồm Basic/Header/JWT/None; Path mặc định là chuỗi ngẫu nhiên | **Khớp**. Bài dùng `Authentication: None` — không bảo vệ endpoint (xem ⚠) |
| Respond = `Immediately` → Smax thấy `"Workflow was started"` [08:41–09:35; frame 016] | n8n Webhook: **Immediately** → trả mã phản hồi và message **"Workflow got started"** | **Khớp** về hành vi; chữ trên màn hình là `"Workflow was started"` (khác một chữ so với tài liệu hiện hành "got started" — có thể do phiên bản n8n) ⚠ |
| Muốn trả `status` về cho Smax: "dùng **Respond to Webhook**" [10:34–10:40] | n8n: Respond to Webhook chỉ dùng khi Webhook node đặt **Respond = Using 'Respond to Webhook' node**. Cách dùng trong video (frame 021): **Respond = When Last Node Finishes** + **Response Data = First Entry JSON** → trả JSON của **mục đầu của node cuối** | **Lời giảng khác màn hình**: thực tế trong video là *When Last Node Finishes*, không phải Respond to Webhook. Cả hai cách đều hợp lệ theo n8n; chuẩn: Respond to Webhook cần Respond = Using 'Respond to Webhook' node |
| Edit Fields (`status`, `by`) trả về dưới dạng JSON [10:45–11:24] | n8n: *First Entry JSON* trả JSON của mục đầu tiên của node cuối | **Khớp**: response `{"status": …}` (frame 022) khớp node Edit Fields |
| Mở tài liệu từ dấu **?** → Xem thêm [11:37–11:47] | Tài liệu Smax tồn tại ở đường dẫn `…/the-nang-cao/jsonapi` (trang đã fetch, 200) | **Khớp** (link hiển thị trong frame 025) |

Nguồn: [Smax — JsonAPI](https://tailieu.smax.ai/bot-auto/the-chuc-nang/the-nang-cao/jsonapi) (200, đọc bản `.md`); [Smax — Bot API (trigger Facebook)](https://tailieu.smax.ai/bot-auto/trigger/facebook/bot-api) (200, đọc bản `.md`); [n8n — Webhook node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/) (200, đọc `.md`); [n8n — Respond to Webhook node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.respondtowebhook/) (200, đọc `.md`); [n8n — Edit Fields (Set)](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.set/) (200, chỉ kiểm tra HTTP, nội dung không dùng để kết luận).

## 8. Nội dung xác nhận hoặc bổ sung từ màn hình

- **Smax.ai (frame 001–012, 016, 018, 022, 025–028):** thư viện block; block tên `JSON API`; thông số block "Content cards" tăng từ **1** (frame 001–006) → **2** (frame 007 [04:28]) → **5** (frame 008 trở đi); `Sent: 0`; `24h Messenger Tags: NONE`. Thẻ JsonAPI có công tắc bật, nút di chuyển, menu ⋮. Cột phải: **Messenger Text, Image, Quick Reply, Gallery, Typing, User Input, Shipping, Template (New), Block/Unblock, Facebook Comment, Facebook Audience, Messenger Media, Feedback, Video**, và (khi tìm `att`) **Messenger Attach File**, **Set Attributes**.
- **Có trên màn hình nhưng giảng viên không nói:** mục `Tích hợp` (Select integration) [frame 001]; mục `Kết nối block giả định` [frame 001]; nội dung mặc định "What you've entered does not look like a text…" và cảnh báo vàng của Messenger User Input [frame 007]; chức năng `Thêm bộ lọc` của Set Attributes [frame 008].
- **n8n (frame 013–015, 017, 019–024):** workflow tên mặc định `My workflow 163` (Active bật ở frame 015); tab Executions hiện execution `Succeeded` (nhãn ngày giờ 17 Feb); menu "What happens next?" khi thêm node (Action in an app, Data transformation, Flow, Core, Advanced AI, Add another trigger) [10:14]; node **Edit Fields** (Manual Mapping) [10:32; 11:16].
- **Messenger (frame 010–011):** cửa sổ chat của page với nội dung bot như mục 3.4; ảnh feed Facebook không liên quan.
- **Trang tài liệu Smax (frame 026):** xác nhận cấu trúc tài liệu JsonAPI (Module Bot-Auto → JsonAPI) như mục 6.
- **Đã bỏ qua / không chép:** domain webhook/instance (hiển thị trong URL ở frame 003, 006, 025, 027), **Production/Test URL và UUID path** của n8n (frame 014, 021, 025), link m.me/QR của page (frame 009), tên/ID page và pid (Smax test box — frame 004, 018, 022, 025, 027), số điện thoại test trong body `phone` (frame 018, 022, 025), **video-id YouTube** trong URL (frame 006), tên tài khoản/bạn bè trên feed Facebook và thông báo ứng dụng ở góc dưới phải (frame 007, 027), nội dung lời bài hát trả về. Các thông tin này không cần để tái hiện cấu hình. Ghi lại: tên field `name` (giá trị tên giảng viên) và nhãn `giapducthang.com` trong response (tên site của giảng viên, không phải secret).
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 9. Điểm đã xác minh / cần xem lại

- ASR: "giây sơn/Ration API/di chuyển API" = **JSON API**; "AdMob AI/Mắt AI" = **Smax.ai**; "webhub" = **webhook**; "N8N/N tấm N" = **n8n**; "Red, Pot, Put, Den" = **GET, POST, PUT, DELETE**; "led" = **LEFT**; "Report" [10:36] = **Respond** ⚠; "thục tính/thuộc tính/át tri biu" = attribute; "tựa là" = "ví dụ/tức là"; "Product" [08:43] = **Production URL** (copy Production URL) ⚠.
- ⚠ [09:14–09:30] đoạn giải thích chạy test với test URL/báo lỗi/copy "cái đuôi" bị ASR cắt rời; trên màn hình chỉ thấy bật workflow và dùng Production URL — cách giảng viên phối hợp Test URL/Production URL **chưa xác minh**.
- ⚠ [10:34–10:40] lời giảng "Respond to Webhook" ≠ màn hình (Webhook node *When Last Node Finishes* + *First Entry JSON*) — xem mục 7.
- ⚠ [11:16–11:30] không có frame cho thấy response sau khi thêm field `by`; chỉ [INFERENCE] từ cấu hình Edit Fields.
- ⚠ Thẻ Set Attributes ở frame 008 là mẫu chưa điền; không có frame cuối cùng cho thấy cấu hình hoàn chỉnh. Công thức `[=LEFT(…,600)]` được thấy trong thẻ Messenger Text.
- ⚠ **640 ký tự** là số liệu của giảng viên; chưa có tài liệu chính thức trong phiên này.
- ⚠ **Bảo mật** `[INFERENCE]`: n8n Webhook trong demo đặt `Authentication: None`; URL production là bí mật thực tế. n8n hỗ trợ Basic/Header/JWT auth (docs) và JsonAPI cho phép thêm Headers (Smax docs) — nên dùng khi triển khai thật. Bài không nói tới.
- ⚠ Thẻ JsonAPI chỉ hiển thị **đường dẫn JSON → thuộc tính**; bài chỉ ánh xạ key cấp 1 (`message`, `text`); bài **không** trình bày response theo định dạng `{"messages":[...]}` hay cách để n8n **chủ động gửi tin vào bot** (Bot API trigger) — dành cho các bài sau `[INFERENCE]`.
- ⚠ `Respond: Immediately` → "Workflow was started": chữ khác một chút so với docs hiện hành ("Workflow got started") — khả năng khác phiên bản.
- ⚠ Cách đặt tên webhook của giảng viên (`text-videos-youtube`, `source=1`) là API riêng của ông; người học không có endpoint này — cần tự dựng workflow n8n tương ứng.
