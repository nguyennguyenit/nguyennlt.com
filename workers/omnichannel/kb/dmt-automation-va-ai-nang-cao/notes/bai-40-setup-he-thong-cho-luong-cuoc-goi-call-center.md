# Bài 40 — DMT: Setup hệ thống cho luồng cuộc gọi (call center)

> Nguồn: `videos/Bài 40 DMT – Setup hệ thống cho luồng cuộc gọi (call center).mp4` (15:35). Transcript: `transcripts/bai-40.md`. Ảnh màn hình: `frames/bai-40/` (39 khung hình: sơ đồ whiteboard, Deepgram Console/Playground, n8n FTP/Filter/Loop Over Items/HTTP Request/Basic LLM Chain, cPanel File Manager).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh / có điểm lệch cần xem lại. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **Deepgram** (developers.deepgram.com, deepgram.com/pricing) hoặc **n8n** (docs.n8n.io), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ và ghi rõ là của giảng viên. Video **không** dùng tổng đài/VoIP provider nào (không có webhook cuộc gọi); nguồn ghi âm là file trên hosting qua FTP nên không đối chiếu tài liệu tổng đài.
> Liên quan: [Bài 39](bai-39-doc-ket-qua-cua-luong-tin-nhan-mess.md) (phân tích tin nhắn → Google Sheets, bài trực tiếp trước), [Bài 38](bai-38-chuan-bi-he-thong-cho-luong-tin-nhan-mess.md) (Smax → Webhook n8n), [Bài 37](bai-37-nguyen-tac-khi-lam-viec-voi-ai-data.md) (nguyên tắc data).

## 1. Tóm tắt

- Theo giảng viên: phần tracking vấn đề qua **tin nhắn** là "dễ nhất"; phần **dữ liệu từ các cuộc ghi âm hội thoại** "khoai" hơn nhiều; điều kiện tiên quyết là **phải có file ghi âm** cuộc trao đổi với khách [00:03–00:32].
- Thiết kế (whiteboard): **ghi âm → Text → AI đọc** [01:05–01:24]. Công cụ chuyển giọng nói thành chữ là **Deepgram** (tạo tài khoản free; theo giảng viên "hình như cho 200 đô", ông test hết "chưa đến 2 đô") [00:34–01:40]; màn hình Console hiển thị số dư credit ~198 USD [01:40].
- Kho file ghi âm: **hosting (123host) qua FTP**; hệ thống tự động của giảng viên đẩy file ghi âm lên thư mục `ghiam`; có thể thay bằng **Google Drive** hoặc lấy thẳng file từ **call center** nếu tổng đài có sẵn file ghi âm [01:56–02:31; 14:36–15:04].
- Luồng n8n dựng trong bài: **FTP (List) → Filter (`path` contains `mp3`/`m4a`) → Loop Over Items → HTTP Request (POST `https://api.deepgram.com/v1/listen`) → Basic LLM Chain1 (Gemini + Structured Output Parser)**; kết quả phân tích ghi ra Google Sheets (không giải thích lại) và có node **FTP1 → Delete** để xoá file sau khi phân tích (chưa cấu hình xong) [02:36–15:34].
- Deepgram nhận **URL công khai** của file (body JSON `url`), query: `language`, `model`, `smart_format`, `punctuate`, `paragraphs`, header `Authorization: Token <API key>` [05:18–08:26].
- Demo: file `.m4a` lớn (~28,8 MB) chạy quá lâu nên giảng viên đổi sang lọc **mp3** (3 file nhỏ) → HTTP Request trả `results.channels[0].alternatives[0].transcript`; chain phân tích ra 4 trường **chude / tomtat / vande / thaido** (chủ đề, tóm tắt, vấn đề, thái độ khách hàng) [10:12–13:26].
- Giảng viên để lại **template** để mọi người clone về tuỳ biến [08:34–08:38; 14:32–14:39].
- ⚠ Prompt/biểu thức có lỗi chính tả trên màn hình (`httos://…` gây lỗi 400 lần đầu) và credential/file thật có PII đã lược (mục 6).

```mermaid
flowchart LR
  REC["File ghi âm (từ call center / hệ thống tự upload)"] -->|"FTP"| HOST["Hosting 123host: thư mục ghiam"]
  HOST -->|"FTP node: List"| F["Filter: path contains mp3"]
  F -->|"3 items"| L["Loop Over Items"]
  L -->|"loop"| H["HTTP Request: POST api.deepgram.com/v1/listen"]
  H -->|"results.channels[0].alternatives[0].transcript"| C["Basic LLM Chain1"]
  G["Google Gemini Chat Model"] -.->|"Model"| C
  P["Structured Output Parser"] -.->|"Output Parser"| C
  C -->|"chude, tomtat, vande, thaido"| GS["Google Sheets (không giải thích)"]
  C -.->|"quay lại loop"| L
  L -.->|"sau khi xong"| D["FTP1: Delete (path chưa điền)"]
```

## 2. Bối cảnh và sơ đồ ý tưởng [00:03–01:40]

- Mở đầu: xong "checking vấn đề tin nhắn", chuyển sang dữ liệu **cuộc ghi âm hội thoại** "khoai lang hơn rất nhiều" [00:03–00:20]. Nhắc cơ bản: muốn làm được thì **phải ghi âm được** cuộc trao đổi với khách và **có file** đó [00:20–00:32].
- Whiteboard (frame 004 [01:26]; chữ trên màn hình): hàng trên **Page / Zalo OA / Zalo cá nhân** → "chat" → **Smax AI** → "gửi dữ liệu" → **n8n** → **xử lý dữ liệu** → **Ghi vào DB**; hàng dưới (đang vẽ thêm): **ghi âm → Text → AI đọc**. Theo giảng viên: file ghi âm là file "void" (ASR; ⚠ có thể là "voice"/âm thanh), chuyển sang text rồi cho AI đọc; "cách dễ nhất hiện tại mình làm được và khá nhanh" [01:05–01:26].
- **Deepgram** (frame 002–003 [00:52–00:58]): trang chủ "The **Voice AI** platform for developers" — "Deepgram's voice AI platform provides APIs for speech-to-text, text-to-speech, and full speech-to-speech voice agents"; nút *Try For Free / View Pricing*; trang *Deepgram Console* có đăng nhập Google/GitHub/Azure hoặc email. Giảng viên: hiện tại hãng "đang cho tạo tài khoản free", mình đã tạo rồi [00:38–00:50].
- Chi phí (theo giảng viên): đăng ký thì "hình như cho 200 đô", test ở đây mất "2–3 đô… chưa đến 2 đô", dùng được khá nhiều [01:27–01:40]. Frame 005 [01:40]: Console → Dashboard: **Credit $198.13**, *Your plan: Pay As You Go*.

## 3. Kho file ghi âm: FTP trên hosting [01:44–04:36]

- Theo giảng viên: muốn AI đọc file ghi âm thì phải **up file lên một hệ thống** để AI lấy **link** đọc; ở đây dùng **FTP** — mua hosting "rẻ rẻ thôi", mục tiêu chỉ để **chứa file ghi âm**; nếu chỉ đọc dữ liệu thì có thể dùng **Google Drive**, nhưng giảng viên không dùng Drive vì bên mình có **hệ thống tự động upload file ghi âm lên hosting** [01:44–02:31].
- Thêm node **FTP** (frame 006 [02:04]): panel *FTP Actions* gồm 5 hành động (đúng như màn hình): *Delete a file or folder, Download a file, List folder content, Rename / move a file or folder, Upload a file* → chọn **List folder content**.
- Credential (frame 007–008 [02:34–02:46]): credential có sẵn tên **`GDT - 123host`** (loại FTP) và mục *Create New Credential*. Form **FTP account** (nguyên văn): *Connect using* **FTP** | **SFTP**; **Host** (placeholder `localhost`, báo "This field is required"); **Port** (mặc định 21 trên màn hình ⚠ không đọc rõ); **Username**; **Password**. Theo giảng viên: tạo tài khoản có `user`, `password`, `port`; *Host* điền địa chỉ hosting; hỏi nhà cung cấp hosting để biết thông tin; ở đây dùng **123host** [02:34–02:49].
- File Manager (cPanel) frame 010/015/030: thư mục **`ghiam`** (nằm trong thư mục của một domain; domain lược) có **6 file** (giảng viên đếm "1, 2, 3, 4, 5, 6 file ghi âm") [02:54–03:05]:
  - 3 file **mp3** tên dạng `call-vn-1-…-<số>.mp3` (53,02 KB; 40,08 KB; 61,14 KB; audio/mpeg);
  - 3 file **m4a** tên dạng `Ghi âm cuộc gọi <số điện thoại>_<ngày>_<giờ>.m4a` / `Ghi âm cuộc gọi A.Nam_…m4a` (28,76 MB; 15,42 MB; 13,36 MB; audio/x-generic); cùng ngày sửa Dec 30, 2024.
- Node FTP, *Operation* = **List**, *Path* = `<domain>/ghiam` (frame 011 [03:28]) → Output **8 items** (kể cả mục thư mục `.`/`..`: `type: "d"`, `name: "."`; file có `type: "-"`, `rights`, `owner`, `size`, `modifyTime`, `path`) [03:17–03:29]. Giảng viên: "nó kéo hết dữ liệu ra", cần **lọc** file âm thanh [03:19–03:30].

## 4. Lọc file và lặp từng file [03:30–05:18]

- Thêm node **Filter** (frame 012–013 [03:40–04:20]). Cấu hình nguyên văn: *Conditions* = `{{ $json.path }}` — *String* — **contains** — `mp3`; *Convert types where required* = tắt; *Options* = No properties. Output: tab **Kept (3 items)** / **Discarded (5 items)** — "Node executed successfully" [03:47–04:24]. Theo giảng viên: trường **`path`** là đường dẫn; đuôi file "`.mv3`" (ASR ⚠ = `.mp3`) hoặc định dạng khác thì đổi theo [03:47–04:18].
- Đổi điều kiện thành `m4a` (frame 016 [04:52]; *contains* `m4a`): cũng Kept 3 / Discarded 5 [04:31–04:45]. Giảng viên nói thấy "3 cái… mình vừa nhìn thấy 4 cái" (ASR không rõ ⚠) [04:45–05:02].
- Vì có nhiều file nên phải xử lý **từng file một bằng loop**: thêm node **Loop Over Items** (frame 017 [05:10], ô tìm "top" → *Loop Over Items (Split in Batches)*) [05:02–05:18]. Canvas (frame 017): FTP (8 items) → Filter (3 items, nhánh kept) → Loop Over Items.

## 5. Chuyển giọng nói → text bằng Deepgram qua HTTP Request [05:18–08:38]

### 5.1 Lấy code mẫu từ Deepgram Playground
- Giảng viên vào Deepgram, tab **Code Sample** → **curl** → *Copy Code*, rồi n8n **Import cURL** (HTTP Request) để nhận cả cụm token/URL [05:18–05:53]. Frame 018 [05:36], **nguyên văn curl mẫu của Playground**:

```
curl \
  -X POST \
  -H "Authorization: Token YOUR_SECRET" \
  -H "Content-Type: application/json" \
  -d '{"url":"https://static.deepgram.com/examples/Bueller-Life-moves-pretty-fast.wav"}' \
  "https://api.deepgram.com/v1/listen?language=en&model=nova-2"
```

  Trên màn hình còn có: *Upload Audio File*, "We accept over 40 common audio file formats including MP3, WAV, FLAC, M4A, and more.", các mẫu *Phone Call: Customer service issue* / *Phone Call: Medical dictation*.
- Console → **Dashboard**: *Create API Key*; mục "Get to know Deepgram" (frame 005, 020 [01:40; 06:04]).

### 5.2 Tạo API key
- Menu **API Keys** → *Create a New API Key* → hộp "Your New API Key" có *Friendly name* `test` và **Secret** (hiện 1 lần, cảnh báo "we can't show the secret to you again"), tích "I know I can't access this key's secret again" → **Got it**; toast "Secret copied to clipboard" (frame 021–022 [06:22–06:32]). Giảng viên: tạo mới, copy, rồi **dán vào phần token** [06:12–06:40]. Bảng key có dòng "auto generated api playground key" (Expires 7 hours) và key tên `n8n` (Created February 9, 2025) — chỉ ghi tên, secret đã lược.

### 5.3 Cấu hình node HTTP Request (frame 019, 023, 024, 025, 026, 027)
| Trường (màn hình) | Giá trị |
|---|---|
| *Method* | **POST** |
| *URL* | `https://api.deepgram.com/v1/listen` |
| *Authentication* | None |
| *Send Query Parameters* | bật — *Specify Query Parameters* = **Using Fields Below** |
| Query `language` | `en` lúc đầu (frame 023 [06:50]) → đổi **`vi`** (frame 026 [08:18]; giảng viên: "đổi thành tiếng Việt") [07:27–07:44] |
| Query `model` | **`nova-2`** |
| Query `smart_format` | `true` |
| Query `punctuate` | `true` |
| Query `paragraphs` | `true` |
| *Send Headers* | bật — *Header Parameters*: **Name** `Authorization`, **Value** `Token <API key>` (đã lược) |
| *Send Body* | bật — *Body Content Type* **JSON**, *Specify Body* **Using Fields Below** |
| Body parameter | **Name** `url`, **Value** = expression (xem dưới) |

- *Body → url* (frame 024–025 [07:50–08:02]): giảng viên cần **tiền tố `http`/`https`** vì "path" trong FTP chỉ là đường dẫn [07:44–07:58]. Biểu thức gõ trên màn hình: `httos://{{ $json.path }}` (⚠ gõ nhầm **`httos`**); *Result*: `httos://<domain>/ghiam/<tên file>.m4a` [07:56–08:03].
- Chạy → **lỗi** (frame 026 [08:18]): "Problem in node 'HTTP Request' — Bad request - please check your parameters", `400 - {"err_code":"REMOTE_CONTENT_ERROR","err_msg":"The remote server hosting the media failed to return valid data."…}` (request_id lược). Giảng viên nói "vừa nãy gặp lỗi một chút", "lấy lại một cái model chuẩn" rồi chạy lại [08:03–08:23]. `[INFERENCE]` lỗi 400 do URL sai giao thức (`httos`) nên Deepgram không tải được media; giảng viên không nói rõ nguyên nhân.
- Kết quả (node **HTTP Request2**, frame 027 [08:26]): Output JSON gồm `metadata` (`transaction_key: "deprecated"`, `request_id`, `sha256`, `created: 2025-02-17T14:06:47.759Z`, `duration: 1861.6133`, `channels: 1`, `models`, `model_info.name: "2-general-nova"`, `version: "2024-02-23.1913"`, `arch: "nova-2"`) và `results.channels[].alternatives[].{transcript, confidence, words[]}` (`word`, `start`, `end`, `confidence`, `punctuated_word`; `confidence` ≈ 0,98 ở frame 027) [08:23–08:33]. Giảng viên: cấu hình API ở đây "hơi thối một tí", phải tải một file lên mới lấy được mẫu; sẽ **để lại template, mọi người clone về** [08:26–08:38]. Đây là file `.m4a` dài ~1861 s (≈ 31 phút) — xem ⚠ mục 7.

## 6. Phân tích transcript bằng Basic LLM Chain [08:38–13:30]

- Sau khi có transcript, dùng **Basic LLM Chain** (ASR "basic chain", "ây vi" = AI) để AI đọc [08:38–09:02]; chạy lại vì lag, transcript "hơi dài nên phải đọc hết"; trong lúc chờ tạo thêm **Basic LLM Chain mới** (frame 028 [09:06]: canvas có FTP → Filter → Loop Over Items → HTTP Request2; node "When chat message received" và panel *AI Nodes*) [09:06–09:44].
- **Đổi sang file mp3** vì "file này nặng quá, nó gồm mấy chục mê (MB)… chạy test hơi lâu không chờ được" → lọc **mp3** cho nhanh [10:04–10:26]. Frame 029 [10:10]: canvas FTP (8 items) → Filter → Loop Over Items → HTTP Request2 → **Basic LLM Chain1**, các sub-node Google Gemini Chat Model và Structured Output Parser; workflow ở trạng thái "Executing workflow". Frame 031 [10:32]: kết quả mp3 — `duration: 27.143938`, `created: 2025-02-17T14:10:15.758Z`, `arch: nova-2`, `confidence` ≈ 0,976.
- Node **Basic LLM Chain1** (frame 032–034 [10:40–13:26]): *Prompt* = **Define below**; *Require Specific Output Format* = **bật** (kèm gợi ý "Connect an output parser on the canvas…") [10:40–11:00].
- **Prompt nguyên văn** (frame 033 [11:58]; giảng viên gõ/kéo dần "tôi có đoạn hội thoại sau… kéo transcript vào") [10:42–12:20]:

```
Tôi có đoạn hội thoại sau:
{{ $json.results.channels[0].alternatives[0].transcript }}

Hãy phân tích cho tôi chi tiết đoạnhội thoại này và trả lời các vấn đề sau:
- Chủ đề hội thoại.
- Tóm tắt hội thoại.
- Vấn đề chính của hội thoại
- Thái độ của khách hàng.

Trả lời bằng tiếng việt và chỉ trả lời những nội dung được yêu cầu
```

  (lỗi chính tả "đoạnhội thoại" là nguyên văn trên màn hình.) Theo giảng viên: chỉ bật parser thì chưa đủ; "phải tạo một cái mới" (Structured Output Parser mới) xuất ra: chủ đề, tóm tắt, vấn đề chính (làm "tương tự như cái kia", đổi vấn đề 1/2/3 sang dạng liền một chuỗi), thái độ [12:02–13:10]. Schema cụ thể của parser không hiện rõ trên khung hình nào — chỉ thấy **tên trường đầu ra** bên dưới.
- **Kết quả chạy** (frame 034 [13:26]): Output có đúng 4 trường: **`chude`**, **`tomtat`**, **`vande`**, **`thaido`**. Nội dung demo: chủ đề là khách **khiếu nại về việc nhận hàng** (sản phẩm là váy); tóm tắt nói người bán gọi cho khách để hỏi về việc nhận hàng; vấn đề: khách lo ngại về màu sắc và chất liệu; thái độ: không hài lòng, không chắc có muốn nhận hay không [13:10–13:26]. Giảng viên: "nó trả ra dữ liệu đúng không… khiếu nại về nhận hàng…" [13:13–13:25]. (Nội dung cuộc gọi lược chi tiết, chỉ giữ ý chính.)

## 7. Ghi Google Sheets, xoá file và chạy hết vòng lặp [13:27–15:34]

- **Ghi Sheet** [13:27–13:45]: giảng viên nói ghi dữ liệu ra sheet bằng "add new" node Google Sheets, "tương tự (Bài 39)… không giải thích nữa". Canvas cuối (frame 037–039) **không hiện node Google Sheets nối vào Chain1**; Google Sheets (append) chỉ nằm ở luồng tin nhắn cũ. ⚠ chưa thấy node ghi Sheet cho luồng cuộc gọi.
- **Xoá file sau phân tích** [13:45–14:12]: "nếu làm thế này chỉ để phân tích thì tiếp theo phải **xoá nó đi để giảm dung lượng**". Thêm node **FTP1** (frame 035–036 [13:56–14:08]): *Credential* `GDT - 123host`; *Operation* = **Delete**; *Path* = (trống, placeholder `e.g. /public/documents/file-to-delete.txt`, đang cảnh báo đỏ); giảng viên nói sẽ **chèn `path`** (kéo từ trường `path` của Filter, ví dụ `<domain>/ghiam/call-vn-1-…mp3`) vào để xoá [13:58–14:12].
- **Chạy hết vòng lặp** [14:12–14:30]: "không cho load sheet nữa"; muốn chạy hết thì cho vào **loop** để chạy đến hết; nối như vậy thì chạy `off`/(ASR ⚠ "chạy off" ≈ bật workflow) hoặc khi dữ liệu gửi lên thì nó phân tích và ghi ra sheet (ASR "ship") [14:12–14:30]. Canvas cuối (frame 037–039 [14:32–15:34]): FTP (8 items) → Filter (3 items) → Loop Over Items (loop 1 item) → HTTP Request2 (POST `https://api.deepgram…`) → Basic LLM Chain1 (+ Structured Output Parser) → **vòng ngược về Loop Over Items**; phía trên vẫn là Webhook → Basic LLM Chain → Google Sheets.
- **Kết** [14:32–15:05]: đây chỉ là **template mẫu**, nhận về thì tuỳ biến; nếu thích dùng **Google Drive** thì không dùng FTP nữa; bên giảng viên có hệ thống tự upload file ghi âm lên FTP rồi "cào về" chạy luôn; nếu dùng **call center** thì **lấy dữ liệu từ call center** về vì tổng đài có sẵn file ghi âm → đọc luôn file đó cho đỡ bước FTP.

## 8. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Deepgram "cho free", "hình như 200 đô" [00:43–01:36] | deepgram.com/pricing: "Pay As You Go — No minimums. No expiration. No credit card required."; bảng *Price*: **"Free $200 Credit then pay-as-you-go"** | **Khớp** (con số 200 USD đúng; giảng viên nói "hình như" — chương trình này có thể đổi; màn hình cho thấy credit còn ~198 USD [01:40]). Giá theo phút/mô hình xem trang pricing |
| Gửi file ghi âm bằng **URL** công khai, `POST /v1/listen`, header `Authorization: Token …` [05:18–08:03] | Deepgram — Pre-Recorded Audio: ví dụ `curl --request POST --header 'Authorization: Token YOUR_DEEPGRAM_API_KEY' --header 'Content-Type: application/json' --data '{"url":"https://dpgr.am/spacewalk.wav"}' --url 'https://api.deepgram.com/v1/listen?model=nova-…'`; Authenticating: "Send requests to the API with an Authorization header … `Authorization: Token YOUR_DEEPGRAM_API_KEY`. All API requests must be made over HTTPS" | **Khớp** (cấu hình HTTP Request giống mẫu). Bổ sung: docs cũng có cách gửi **file local** bằng `--data-binary` + `Content-Type: audio/wav` — không cần mở URL công khai (`[INFERENCE]`: với file ghi âm khách hàng, upload binary an toàn hơn để file public trên hosting) |
| Query `smart_format`, `punctuate`, `paragraphs` đều `true` [06:50–08:18] | Deepgram — Smart Formatting: "Smart Format enables Deepgram's Punctuation feature. If you've set `smart_format=true`, no need to also set `punctuate=true`"; "will always include punctuation and **paragraphs**" (cho model hỗ trợ); Reference: `punctuate` "Defaults to false — Add punctuation and capitalization"; Paragraphs: `paragraphs` boolean Default false | **Khớp**, nhưng **thừa**: chỉ cần `smart_format=true` là đủ (`[INFERENCE]` khi dùng `nova-2`+`vi` hành vi formatter có thể khác tuỳ ngôn ngữ — docs nói "apply all available formatters for that language") |
| `language=vi`, `model=nova-2` [07:27–07:44] | Deepgram — Models & Languages Overview: "All models default to `language=en` unless otherwise specified via the `language` parameter"; **nova-2**: "Recommended for use cases with languages not yet supported by nova-3, and filler word identification"; danh sách ngôn ngữ nova-2 và nova-3 đều có **Vietnamese: `vi`** | **Khớp** (phải đặt `language=vi` vì mặc định `en`; Vietnamese được hỗ trợ cả `nova-2` lẫn `nova-3`). Bổ sung: docs/ví dụ hiện dùng `model=nova-3` — nên thử `nova-3` để so chất lượng `[INFERENCE]` |
| Kết quả đọc ở `results.channels[0].alternatives[0].transcript` [10:42–11:00] | Deepgram — Pre-Recorded Audio: "`transaction_key`… The result is always `"transaction_key": "deprecated"`" (cùng với `metadata`, `results`) | **Khớp** (frame 027/031 có đúng `transaction_key: "deprecated"`) |
| File `.m4a` nặng (~28,8 MB, ~31 phút) chạy "lâu" nên đổi sang mp3 [10:12–10:26] | Deepgram — Limits: "File size: Maximum 2 GB… Processing time: Requests exceeding 10 minutes (Nova/Base/Enhanced) or 20 minutes (Whisper) return a 504: Gateway Timeout error" | **Khớp mức độ**: file này **không** vượt 2 GB; "lâu" là về thời gian xử lý của lần test (đã thấy kết quả thành công ở frame 027 cho file 1861 s), nên 504 là **rủi ro** khi file dài/ xử lý quá 10 phút. Giải pháp docs hỗ trợ: tham số **`callback`** (Reference: "URL to which we'll make the callback request") `[INFERENCE]` hợp cho file dài thay vì chờ đồng bộ |
| Dùng HTTP Request: Query/Header/Body "Using Fields Below", JSON body [05:18–08:03] | n8n — HTTP Request: *Send Query Parameters* "Using Fields Below: Enter Name/Value pairs"; *Send Body*: "turn this option on. Then select the **Body Content Type**…" (JSON, Form URLencoded…) | **Khớp** |
| **Filter** theo `{{ $json.path }}` contains `mp3` [03:47–04:24] | n8n — Filter: "Filter items based on a condition. If the item meets the condition, the Filter node passes it on… If the item doesn't meet the condition, the Filter node omits the item from its output" | **Khớp** (frame 013: Kept 3 / Discarded 5). Lưu ý `contains` khớp chuỗi con (cả `.mp3x`…) — dùng "ends with" nếu cần chính xác `[INFERENCE]` |
| Lặp từng file bằng **Loop Over Items** [05:02–05:18; 14:18–14:23] | n8n — Loop Over Items: "returns a predefined amount of data through the **loop** output. When the node execution completes, it combines all of the processed data and returns it through the **done** output"; "By default, n8n nodes are designed to process a list of input items… you often don't need the Loop Over Items node"; *Batch Size*: "Enter the number of items to return with each call" | **Khớp** về cách dùng; bổ sung: các node n8n mặc định chạy cho từng item nên Loop **không bắt buộc** — dùng khi cần xử lý tuần tự/giảm tải API `[INFERENCE]` (frame 037 nối nhánh **loop** tới HTTP Request2) |
| FTP node: **List** thư mục, **Delete** file [02:04; 13:56–14:12] | n8n — FTP: Operations gồm "Delete a file or folder, Download a file, List folder content, Rename or move a file or folder, Upload a file"; "Delete… includes one parameter: **Path**. Enter the remote path"; "List… **Path**: Enter the remote path"; credential cho FTP/SFTP | **Khớp** (frame 006, 036). Bổ sung: node *Download* có sẵn để lấy file về dạng binary — giảng viên chọn cách đưa **URL** thay vì Download [02:04–02:49] |
| Prompt định dạng + Structured Output Parser để ra `chude/tomtat/vande/thaido` [11:00–13:26] | n8n — Basic LLM Chain: *Require Specific Output Format* gắn output parser; Structured Output Parser *Generate from JSON Example* (xem Bài 39) | **Khớp** (frame 034); schema parser không hiện rõ trên màn hình nên không đối chiếu chi tiết |
| FTP so với SFTP (form chọn **FTP | SFTP**) [02:46] | n8n — FTP credentials: "Connect using FTP | SFTP" (hiển thị trên form) | **Khớp**; `[INFERENCE]` giảng viên dùng **FTP** (chưa thấy nói SFTP); FTP thường không mã hoá đường truyền nên dữ liệu ghi âm khách hàng nên ưu tiên SFTP |

Nguồn: [Deepgram — Pre-Recorded Audio](https://developers.deepgram.com/docs/pre-recorded-audio) (200); [Deepgram — Authenticating](https://developers.deepgram.com/docs/authenticating) (200); [Deepgram — Smart Formatting](https://developers.deepgram.com/docs/smart-format) (200); [Deepgram — Paragraphs](https://developers.deepgram.com/docs/paragraphs) (200); [Deepgram — Models & Languages Overview](https://developers.deepgram.com/docs/models-languages-overview) (200); [Deepgram — Language](https://developers.deepgram.com/docs/language) (200); [Deepgram — Pre-Recorded Audio API reference](https://developers.deepgram.com/reference/speech-to-text/listen-pre-recorded) (200); [Deepgram — Pricing](https://deepgram.com/pricing) (200); [n8n — HTTP Request](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest.md) (200); [n8n — Filter](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.filter.md) (200); [n8n — Loop Over Items](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.splitinbatches.md) (200); [n8n — FTP](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.ftp.md) (200); [n8n — Basic LLM Chain](https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.chainllm.md) (200); [n8n — Structured Output Parser](https://docs.n8n.io/integrations/builtin/cluster-nodes/sub-nodes/n8n-nodes-langchain.outputparserstructured.md) (200).

## 9. Nội dung xác nhận hoặc bổ sung từ màn hình

- Xác nhận: workflow vẫn là **"Tracking vấn đề khách hàng trên smax ai"** (Active); nhánh mới gồm **FTP** (List), **Filter**, **Loop Over Items**, **HTTP Request2**, **Basic LLM Chain1** (+ Structured Output Parser) và (đang dựng) **FTP1** (Delete) (frame 001, 029, 035–039).
- Bổ sung so với lời giảng: (a) tiền tố URL gõ nhầm `httos` → lỗi `REMOTE_CONTENT_ERROR` 400 (frame 025–026); (b) tham số query đủ 5 mục `language`, `model`, `smart_format`, `punctuate`, `paragraphs`; (c) `duration` file m4a là ~1861 s và mp3 ~27 s (frame 027, 031); (d) 4 trường đầu ra `chude/tomtat/vande/thaido` (frame 034); (e) FTP *Path* của node Delete còn trống (frame 036); (f) giảng viên nhắc có **Google Sheets** nhưng canvas cuối chưa nối (frame 039); (g) credential FTP tên `GDT - 123host`, thư mục chứa `ghiam`, 3 mp3 + 3 m4a.
- **Đã lược (bí mật/PII):** **API key Deepgram** (secret hiện ở frame 022 và Value header `Token …` ở frame 019/024) [06:32–07:50]; email tài khoản trong tên *Project* và **Project ID** Deepgram [01:40; 06:04; 06:22]; **domain/địa chỉ hosting** và đường dẫn đầy đủ (`<domain>/ghiam/…`) [03:10–08:03]; tên file ghi âm có **số điện thoại khách** và tên người (`A.Nam_…`) [03:10–08:18]; `request_id`/`sha256`/model UUID trong response Deepgram [08:26]; **nội dung cuộc gọi** (transcript, tên riêng, câu hội thoại ở frame 027/031/033) [08:26; 10:32; 11:58]; host/user/password FTP (chưa điền trong video; form để trống) [02:46].
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 10. Điểm đã xác minh / cần xem lại

- ASR: "DeepRAM"/"DeepGram" = **Deepgram**; "file void" ⚠ = file voice/ghi âm; "hot" = hosting (123host); "up" = upload; "mv3/mở 4A/mở với 3" ⚠ = mp3/m4a; "Pass" = `path`; "lốp/loop" = loop; "ây vi/AVI" ⚠ = AI; "cái tem/tem lết" = template; "cái mắc lợn mắc quạ" ⚠ không rõ; "ship" [14:27] = sheet; "file game" [14:51–15:01] ⚠ = file ghi âm; "rent ra" ⚠ = render/chạy; "chạy off" [14:27] ⚠ không rõ.
- ⚠ Đây **không phải** luồng webhook từ nhà cung cấp tổng đài: không có provider VoIP/call center nào được cấu hình; video chỉ dựa trên **file ghi âm đã có sẵn trên FTP**. Giảng viên chỉ nói "nếu dùng call center thì lấy dữ liệu từ call center về vì có file ghi âm" [14:56–15:03] — cách lấy (API/webhook của tổng đài) **chưa được trình bày**.
- ⚠ Lỗi 400 `REMOTE_CONTENT_ERROR` ở lần chạy đầu: nguyên nhân (nghi do `httos://` gõ sai) giảng viên không nói rõ; frame 027 cho thấy chạy lại thành công sau khi sửa (nhưng biểu thức sửa không hiện lại) [08:03–08:26].
- ⚠ Giảng viên nói file m4a "nặng… mấy chục mê" [10:12–10:17]; File Manager ghi 28,76 MB / 15,42 MB / 13,36 MB — mức "mấy chục MB" đúng cho file lớn nhất.
- ⚠ Số item: Filter ra "3 items" (frame 013, 016, 037/038) nhưng frame 029 [10:10] ghi "2 items" ở cạnh Filter → Loop; giảng viên không giải thích (`[INFERENCE]` có thể đã đổi điều kiện giữa các lần chạy).
- ⚠ Schema của **Structured Output Parser** cho 4 trường `chude/tomtat/vande/thaido` không hiện rõ trên khung hình nào; chỉ chắc chắn tên trường đầu ra (frame 034) [12:06–13:26].
- ⚠ Node **Google Sheets** cho luồng cuộc gọi chưa thấy trên canvas; node **FTP1 Delete** chưa có `path` (frame 036, 039) — workflow chưa hoàn chỉnh khi nộp bài; cũng chưa thấy cách xử lý lỗi nếu Deepgram trả lỗi mà file lại bị xoá (`[INFERENCE]`: nên chỉ xoá sau khi ghi Sheet thành công).
- ⚠ Chất lượng ASR tiếng Việt qua `nova-2` chưa được kiểm chứng trong bài: kết quả transcript trên màn hình có nhiều chỗ lặp/ngữ pháp lệch (frame 033); `[INFERENCE]` cần so sánh model (`nova-3`) và kiểm tra thủ công vài mẫu trước khi tin dữ liệu.
- Pháp lý/riêng tư `[INFERENCE]` (không có nguồn chính thức trong bài): ghi âm cuộc gọi khách hàng và gửi tới dịch vụ bên thứ ba (Deepgram, Google Gemini) thường cần **thông báo/đồng ý** của người được ghi âm và tuân thủ quy định bảo vệ dữ liệu cá nhân; URL file ghi âm công khai trên hosting có thể bị truy cập bởi bất kỳ ai biết link. Nên kiểm tra quy định áp dụng riêng trước khi triển khai.
- Số thứ tự bài và liên kết: bài nối tiếp Bài 38–39; bài tiếp theo chưa có trong thư mục để đối chiếu.
