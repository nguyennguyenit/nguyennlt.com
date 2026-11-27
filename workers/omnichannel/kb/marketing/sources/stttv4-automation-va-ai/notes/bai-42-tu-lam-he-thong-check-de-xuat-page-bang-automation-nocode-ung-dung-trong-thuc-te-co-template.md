# Bài 42 — STTTv4: Tự làm hệ thống check đề xuất page bằng automation nocode ứng dụng trong thực tế (có template)

> Nguồn: `videos/Bài 42 STTTv4 – Tự làm hệ thống check đề xuất page bằng automation nocode ứng dụng trong thực tế (có template).mp4` (15:52). Transcript: `transcripts/bai-42.md`. Ảnh màn hình: `frames/bai-42/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript/màn hình không rõ, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú, không phải lời giảng viên.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức (n8n Docs: Webhook / HTTP Request / If / Edit Fields (Set); Meta Help Center về Recommendations; Meta Automated Data Collection Terms; Meta Graph API `Page/ratings`), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: giới thiệu n8n [Bài 23](bai-23-gioi-thieu-ve-cong-cu-automation.md); node hay dùng [Bài 24](bai-24-cac-node-hay-dung-trong-automation.md); nguyên tắc node cơ bản [Bài 25](bai-25-nguyen-tac-khi-dung-cac-node-co-ban.md); setup workflow trước khi chạy [Bài 26](bai-26-setup-workflow-truoc-khi-chay.md); webhook + Smax + n8n [Bài 33](bai-33-dang-ky-webhook-de-lay-du-lieu-tren-nhanh-vn.md), [Bài 34](bai-34-get-du-lieu-don-hang-tren-smax-app.md), [Bài 41](bai-41-dong-bo-cheo-du-lieu-tu-mess-len-dataset-tong-co-template.md); dataset trong tin nhắn [Bài 39](bai-39-meo-setup-1-dataset-dung-de-day-su-kien-trong-tin-nhan-va-chuyen-doi.md).

## 1. Tóm tắt

- Mục tiêu (theo giảng viên): làm **hệ thống kiểm tra khách có thật sự "đề xuất" (Recommend) page hay không**. Khách gửi **link bài đề xuất** vào Messenger → bot Smax gọi webhook n8n → n8n kiểm tra → bot trả "hợp lệ / không hợp lệ" [00:03–00:21], [09:33–10:02]. Cơ chế tương tự dùng để check bài chia sẻ (share) hay bài viết trên page [00:10–00:18], [15:20–15:32].
- "Đề xuất" ở đây là **bài Recommendation trên Facebook** (bài đăng "đã đề xuất <page>" kèm **biểu tượng ngôi sao**): sao **đỏ** = đề xuất, sao **đen** = không đề xuất [02:56–03:12] (frame 009–010).
- Cách kiểm tra: node **HTTP Request (GET)** tải HTML của link bài viết, gắn header `cookie` của **một nick clone** (vì khi chạy thực tế trên server không có sẵn đăng nhập Facebook) [00:44–01:25], [02:08–02:43].
- Node **If** kiểm tra HTML trả về có **chứa** (contains) (1) tên page, (2) URL ảnh biểu tượng sao đỏ, (3) tuỳ chọn tên người đề xuất [02:48–05:44]. Đúng → **Edit Fields** `error = 0`; sai → **Edit Fields1** `error = -1` [07:22–08:15].
- Dựng lại **Webhook (POST)** để nhận `url` + `fullname`; test bằng Postman (form-data) và xem lịch sử Executions [05:50–09:30] (frame 021–032).
- Smax bot: block **"check đề xuất page"** (User Input → text chờ → **Json API** POST sang n8n → map `error` → 2 **Go To Block**) và 2 block đích **"đề xuất lỗi"** (nút "Thử lại") / **"đề xuất hợp lệ"** (tặng coupon/tài liệu) [09:33–13:30] (frame 033–042).
- Test thực tế qua Messenger: lần 1 **fail** (tên người gửi khác tên mặc định), lần 2 sau khi sửa tên mặc định → **thành công**, n8n xử lý ~3,1 giây [13:51–15:11] (frame 043–047).
- Ứng dụng (theo giảng viên): khách đề xuất page thì được giảm giá/coupon/tài liệu; cũng áp dụng cho check share, check bài viết [15:14–15:32]. Template sẽ kèm theo (tiêu đề bài) — ⚠ video không chiếu file template.

## 2. Sơ đồ

### 2.1 Luồng tổng (tổng hợp từ lời giảng + màn hình; ghép nối là `[INFERENCE]`)

```mermaid
flowchart TD
  K["Khách nhắn page, bot hỏi link đề xuất"] -->|"url, full name"| S["Smax: block check đề xuất page"]
  S -->|"Json API POST: url, fullname"| W["n8n Webhook (POST)"]
  W --> H["HTTP Request GET url + header cookie (nick clone)"]
  H -->|"HTML của bài viết"| I{"If: HTML chứa tên page AND icon sao đỏ AND tên người đề xuất?"}
  I -->|"true"| T["Edit Fields: error 0, message success"]
  I -->|"false"| F["Edit Fields1: error -1, message fail"]
  T -->|"When Last Node Finishes: First Entry JSON"| R["Smax: Response Mapping error"]
  F -->|"When Last Node Finishes: First Entry JSON"| R
  R -->|"error = -1"| E["Block đề xuất lỗi + nút Thử lại"]
  R -->|"error = 0"| OK["Block đề xuất hợp lệ: coupon / tài liệu"]
  E -.->|"Thử lại"| S
```

### 2.2 Workflow n8n cuối (frame 029, 032, 048)

```mermaid
flowchart LR
  WH["Webhook"] --> HR["HTTP Request"]
  HR --> IF["If"]
  IF -->|"true"| EF["Edit Fields"]
  IF -->|"false"| EF1["Edit Fields1"]
```

Workflow tên mặc định **"My workflow 86"**, bật **Active** khi chạy thật (frame 029, 032).

## 3. Ý tưởng và cách lấy dữ liệu bằng cookie [00:03–02:47]

- Công cụ dùng: **n8n** (ASR "đào đấm nò") [00:21–00:25]. "Mindset": cần 1 node để **get dữ liệu** của link bài viết do user nạp vào [00:27–00:55].
- Khởi đầu bằng trigger `When clicking 'Test workflow'` + node **HTTP Request** (frame 001–002): Method `GET`, URL = link bài viết dạng `https://www.facebook.com/<page>/posts/<pfbid…>` (placeholder) [00:44–00:55] (frame 004).
- Khi test trên trình duyệt **đã đăng nhập Facebook** thì không sao, nhưng chạy thực tế (server) thì **không có đăng nhập** → phải thêm **cookie** của một nick bất kỳ [01:01–01:12]. Giảng viên dùng **nick clone** để xem bài chia sẻ có **public** hay không: public thì hiện thông tin, còn chỉ-bạn-bè thì nick clone không check được [01:25–01:42].
- Các bước cấu hình HTTP Request (frame 005–008):
  1. Bật **Send Headers** → **Specify Headers: Using Fields Below** → **Name** = `cookie`, **Value** = `<cookie_nick_clone>` [01:52–02:20].
  2. Lấy cookie: mở nick clone trên trình duyệt → **F12 / Kiểm tra** → tab **Network** → refresh → lọc/tìm request, mục **Request Headers → Cookie** → copy toàn bộ chuỗi [01:44–02:17] (frame 007; chuỗi cookie trên màn hình **không chép**).
  3. Dán vào ô Value → **Execute node**; output hiện HTML trang bài viết (frame 005, 008). Giảng viên: dùng cookie chết/sống thì tương tự như bạn xem bài bằng nick đó [02:17–02:43].
- Output rất lớn (HTML ~1,4 MB: "The node contains 1.4 MB of data. Displaying it may slow down your browser temporarily") [04:20–04:31] (frame 008, 013). ⚠ Giảng viên nói "dữ liệu quá lớn nên không hiện được"; thông báo lỗi `Problem running workflow — Please execute the whole workflow, rather than just the node. (Existing execution data is too large.)` (frame 013–020) xuất hiện khi bấm **Test step** riêng node If → cần chạy **cả workflow**.

## 4. Nhận diện "đã đề xuất" — node If [02:48–05:44] (frame 009–025)

Giảng viên: thêm node **If** để làm điều kiện so sánh [02:48–02:52]. Các điều kiện (đều có dạng `{{ $('HTTP Request').item.json["data"] }}` **contains** …, nối bằng **AND**) (frame 014–022):

| # | Vế trái | Toán tử | Giá trị | Ý nghĩa theo giảng viên |
|---|---|---|---|---|
| 1 | `{{ $('HTTP Request').item.json["data"] }}` | contains | `<tên_page>` (chuỗi tên page, ví dụ dạng slug không dấu) | "tên page phải có" [02:52–03:00], [03:27–04:15] |
| 2 | `{{ $('HTTP Request').item.json["data"] }}` | contains | `https://static.xx.fbcdn.net/rsrc.php/v3/y6/r/2CYZBtJFeT2.png` | URL **ảnh biểu tượng sao đỏ** (đề xuất); sao đen là ảnh khác [03:00–03:12], [04:31–05:04] |
| 3 (tuỳ chọn) | `{{ $('HTTP Request').item.json["data"] }}` | contains | `{{ $('Webhook').item.json["body"]["fullname"] }}` | kiểm tra đúng người gửi đề xuất [05:04–05:44], [07:06–07:16] (frame 025–026) |

- Cách lấy URL ảnh sao: trên bài đề xuất, bật DevTools → **Elements**, chọn thẻ `<img>` cạnh dòng "đã đề xuất <page>" → copy `src` (frame 010, 017–018; frame 017 hiện kích thước 16×16, định dạng PNG) [03:12–04:44] `[INFERENCE: ghép từ frame]`.
- Giảng viên: nếu chỉ cần check "page + link giống nhau" thì dùng điều kiện 1–2; muốn kiểm tra **người gửi đúng với nick đăng ký** thì truyền thêm tên [05:04–05:24].
- ⚠ Vì sao điều kiện 3 trong frame 022/025 để trống (`value2`) rồi mới điền expression `fullname` (frame 026): màn hình chưa chiếu rõ giá trị cuối; node If trong frame sau (029–032) chỉ thấy 2 nhánh true/false, không mở lại.
- Nội dung `title` của HTML thể hiện tên người đăng + đoạn đầu bài (frame 022: `<title>… - Chia sẻ chuyên sâu và nhiệt tình ạ. Cảm ơn thắng rất nhiều</title>`) → [INFERENCE] có thể dùng `<title>` thay vì toàn HTML; giảng viên không nói.

## 5. Nhận dữ liệu từ bot — Webhook, Edit Fields [05:50–08:30]

### 5.1 Webhook [05:50–07:00] (frame 021–024, 029–030)
- Thay trigger test bằng **Webhook**: **HTTP Method = POST**, **Path** = `<webhook_path>`, **Authentication = None**, **Respond = "When Last Node Finishes"**, **Response Data = "First Entry JSON"** (frame 030) [07:44–08:45] ⚠ giảng viên không đọc to các tuỳ chọn Respond; xác nhận qua frame 030.
- Test URL dạng `https://<host_n8n>/webhook-test/<path>` (placeholder); khi chạy thật dùng **Production URL** (dạng `/webhook/<path>`) (frame 030 và frame 042 trong Smax).
- Dữ liệu đẩy vào (Postman, **Body = form-data**): `url` = link bài viết; `fullname` = tên mặc định để test [06:02–06:34] (frame 021, 023, 029). Trong output webhook xuất hiện `body.url`, `body.fullname` (frame 030). Giảng viên bấm **pin** dữ liệu để dùng lại [06:49–06:55].
- Sửa HTTP Request: URL chuyển thành expression `{{ $('Webhook').item.json["body"]["url"] }}` (frame 024) [06:55–07:06]; node If điều kiện 3 dùng `{{ $('Webhook').item.json["body"]["fullname"] }}` (frame 026) [07:06–07:16].

### 5.2 Hai node Edit Fields (Set) [07:18–08:30] (frame 027–028)
- Nhánh **true** (Edit Fields): `error` (Number) = `0` ("không lỗi") và `message` (String) = `success` [07:31–07:55]. ⚠ giá trị chính xác của node true không được chiếu (chỉ nghe "không", "thành công").
- Nhánh **false** (Edit Fields1, frame 028): `error` = `-1` (Number), `message` = `fail` [07:55–08:08]. Frame 028 lúc ghi hình `message` đang gõ `success`; kết quả Postman ở frame 031 trả `{"error": -1, "message": "fail"}` → đã sửa thành `fail`. **Include Other Input Fields = Off** (frame 028).
- Giảng viên: bật **Active** (frame 029) rồi chạy; "report mapping" ở Smax sẽ lấy dữ liệu từ **node cuối cùng** của workflow [08:15–08:27].

## 6. Test bằng Postman và xem Executions [08:30–09:30] (frame 029–032)

- Postman: `POST` tới webhook, Body form-data `url` + `fullname` → trả JSON `{"error": -1, "message": "fail"}` khi cố tình **đổi tên** cho sai (frame 031; tên test không khớp) [08:42–09:00]. Khi tên/link đúng thì node If đi nhánh **true** [08:32–08:42].
- Tab **Executions** liệt kê các lần chạy (frame 032, 044, 047): các dòng "Succeeded in 2.147s", "2.555s", "3.325s"… ; biểu tượng lọ nghiệm = lần chạy test, không có = production [09:14–09:30]. Giảng viên: đó là cách kiểm tra "hợp lệ" trước khi đấu với bot.

## 7. Smax bot [09:30–13:30] (frame 033–042)

Trong Smax, nhóm **STTTV4** (dưới mục `DEMO DATASET`, `SYNC MAPING`…) có 3 block: **check đề xuất page**, **đề xuất lỗi**, **đề xuất hợp lệ** [09:44] (frame 033, 042).

### 7.1 Block "check đề xuất page" (frame 034–036, 042)
1. **User Input** [09:44–10:12]: *Message to User* = `Bạn vui lòng điền link đề xuất page tại đây nhé`; *Validation* = `Text`; *Repeat* = `2`; *Save Answer to Attributes* = `{{url}}` (biến mới do giảng viên tạo, "lưu thành URL"); *Reply if* "Not like a Text": `What you've entered does not look like a text. Please try again.`; *Out of script "User input" if user don't answer in* `10 Hours`.
2. **Text** [10:27–10:44]: `Bạn vui lòng đợi trong giây lát để hệ thống tiến hành kiểm tra nhé` (trả lời ngay để khách chờ).
3. **Json API** [10:44–11:40] (frame 035, 042): Method `POST`, URL = `<n8n_webhook_url_production>`; **Body → PARAMS**: `url` = `{{url}}`, `fullname` = `{{full name}}`; **Response Mapping**: JSON Path `error` → Save to Attribute `{{error}}`. Giảng viên: `{{full name}}` là biến tên khách trong Smax; nút **Test API** có sẵn [11:06–11:40].
4. **Go To Block #1** [11:40–12:20] (frame 036–037, 040): bộ lọc `Attribute {{error}} = -1` → Go to block **"đề xuất lỗi"**.
5. **Go To Block #2** [12:30–13:10] (frame 040): `Attribute {{error}} = 0` → Go to block **"đề xuất hợp lệ"**.

### 7.2 Block "đề xuất lỗi" [11:49–12:30] (frame 038–039, 045)
- Text: `Link bạn điền hợp lệ, vui lòng điền link để xuất page` (trên màn hình; ⚠ nhiều khả năng là "**không** hợp lệ… đề xuất"; giảng viên nói "link bạn không hợp lệ, vui lòng điền link đề xuất page" [12:04–12:12]).
- Nút: **Button Title** = `Thử lại`, loại **BLOCK** → block `check đề xuất page` (frame 039) [12:12–12:30].

### 7.3 Block "đề xuất hợp lệ" [12:45–13:30] (frame 041)
- Text: `Kiểm tra thành công. Dưới đây là mã coupon mua hàng trị giá xxx VND.` Giảng viên gợi ý: có thể nối tiếp sang luồng tặng tài liệu/voucher/coupon [13:05–13:14].

## 8. Test thực tế [13:34–15:11] (frame 043–047)

- Dùng Facebook cá nhân nhắn vào page; bot hỏi link; dán link bài đề xuất; bot trả "Bạn vui lòng đợi trong giây lát…" [13:51–14:07].
- n8n Executions: trạng thái running → có kết quả → **fail** (nhánh false, frame 044) [14:13–14:22]. Bot trả "Link bạn điền hợp lệ, vui lòng điền link để xuất page" + nút **Thử lại** (frame 045) [14:22–14:27].
- Giảng viên sửa **tên mặc định** trong bot (`{{full name}}`) thành tên người đã đăng đề xuất (vì điều kiện 3 so khớp tên), bấm **Thử lại**, gửi lại link [14:28–14:55].
- Kết quả: chạy nhánh **true**, execution "Succeeded in 3.178s" (frame 047; giảng viên nói "~3.1 giây") → **thành công** [15:00–15:11].
- Kết bài: ứng dụng — khách đề xuất page thì **giảm giá**; cũng làm được check share và check bài viết trên page [15:14–15:34].

## 9. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| "Đề xuất" = bài recommendation, người dùng chọn **Yes/No** rồi đăng [02:56–03:12] | Meta Help: để đề xuất một doanh nghiệp, vào Page → **Reviews** → **Yes** (đề xuất) / **No** (không đề xuất) → viết → chọn đối tượng **Sharing to** → **Post**; Page phải đã bật Recommendations | **Khớp** về nghiệp vụ (Yes/No). Bài không nhắc điều kiện Page phải **bật Recommendations** |
| Chỉ check được khi bài **public** [01:28–01:42] | Meta Help: người đề xuất chọn đối tượng; chỉ đề xuất chia sẻ **công khai** mới tính vào rating; đối tượng "Friends" chỉ bạn bè xem | **Khớp** — nick clone không thấy bài giới hạn đối tượng; phải yêu cầu khách đăng **Public** `[INFERENCE]` |
| Dựa vào **ảnh sao đỏ/đen** trong HTML để biết đề xuất hay không [03:00–03:12] | Meta Help **không** mô tả icon hay cấu trúc HTML; không có API công khai trả "người X đã đề xuất Page Y" cho bên thứ ba | **Không có chuẩn chính thức để đối chiếu** — cách này là **scrape giao diện web**; URL ảnh `rsrc.php/…/2CYZBtJFeT2.png` là tài nguyên CDN, `[INFERENCE]` có thể đổi khi Facebook cập nhật giao diện → workflow hỏng/âm tính giả |
| Dùng **cookie nick clone** trong HTTP Request để xem bài [01:01–02:43] | Meta **Automated Data Collection Terms** (hiệu lực 7/10/2024): không được tự động thu thập dữ liệu (scraper, bot, crawler…) từ sản phẩm Meta nếu chưa có **văn bản cho phép của Meta**; chỉ được dùng dữ liệu theo mục đích cho phép; không thu thập dữ liệu cá nhân không công khai; Meta có thể **thu hồi quyền / chặn / chấm dứt tài khoản** | **Lệch / rủi ro cao** (giảng viên không nhắc). Cookie nick clone là tài khoản đăng nhập thật → có thể bị checkpoint/khoá; `[INFERENCE]` tránh dùng nick chính; không phù hợp quy mô lớn |
| Thay vì scrape, có thể đọc đề xuất bằng API | Graph API `Page/ratings` (cần quyền như `pages_read_user_content`; lỗi 283 khi thiếu quyền `pages_read_engagement`/`pages_read_user_content`…) — dành cho **chủ Page** đọc đề xuất vào Page của mình | **Bổ sung** (video không dùng). `[INFERENCE]` nếu bạn là admin Page, API chính thức an toàn hơn; ⚠ chưa kiểm nội dung từng field (không fetch được đầy đủ) |
| HTTP Request GET + **Send Headers → Using Fields Below** với `cookie` [01:52–02:20] | n8n docs: Send Headers cho phép **Using Fields Below** (Name/Value) hoặc **Using JSON** | **Khớp** về cấu hình. `[INFERENCE]` nên đưa cookie vào credential **Header Auth** thay vì gõ thẳng vào node (docs liệt kê xác thực Header auth) để tránh lộ khi chia sẻ workflow/template |
| HTTP Request trả HTML lớn khiến node If không chạy riêng được [04:20–04:31] | n8n: node trả toàn bộ body; lỗi "Existing execution data is too large" xuất hiện trên UI | **Khớp thực tế** (tài liệu n8n không mô tả thông báo này; ⚠ giữ theo màn hình). `[INFERENCE]` có thể rút gọn dữ liệu bằng node trích `<title>`/regex trước khi If |
| If: nhiều điều kiện nối **AND**, nhánh **true/false** [05:04–05:44] | n8n docs: If tách workflow theo điều kiện; "When it meets all conditions" = **AND**, "any" = **OR**; cần >2 đầu ra → Switch | **Khớp** |
| Webhook POST + **Respond = When Last Node Finishes**, **Response Data = First Entry JSON** (frame 030) | n8n docs: *When Last Node Finishes* trả code + dữ liệu node cuối; *First Entry JSON* trả JSON của item đầu của node cuối | **Khớp** — Smax nhận `{"error":…, "message":…}` từ Edit Fields |
| Test URL vs Production URL, bật **Active** [08:15–08:32] (frame 029) | n8n docs: **test URL** hoạt động khi *Listen for test event* và hiện dữ liệu trong editor; **production URL** đăng ký khi **publish** workflow và xem ở tab **Executions** | **Khớp**; lưu ý docs mới dùng thuật ngữ *publish*, giao diện trong video là toggle **Active** (phiên bản n8n cũ hơn) |
| Edit Fields (Set) `error` Number, `message` String, Manual Mapping [07:22–08:08] | n8n docs: Edit Fields hỗ trợ **Manual Mapping** (kéo thả/nhập field, chọn kiểu) hoặc **JSON Output** | **Khớp** |
| Không dùng Schedule Trigger (trigger là Webhook) | Không có tài liệu cần đối chiếu | **Không áp dụng** — workflow chạy theo webhook từ bot, không theo lịch nên không có vấn đề timezone/schedule |

Nguồn (đã fetch HTTP 200): [Meta Help — Recommend a business on Facebook](https://www.facebook.com/help/271128916342286); [Meta Help — How Page review count and recommendation score are determined](https://www.facebook.com/help/500762053364226); [Meta — Automated Data Collection Terms](https://www.facebook.com/legal/automated_data_collection_terms); [Meta Graph API — Page/ratings](https://developers.facebook.com/docs/graph-api/reference/page/ratings/); [n8n — Webhook node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook.md); [n8n — HTTP Request node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest.md); [n8n — If node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.if.md); [n8n — Edit Fields (Set) node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.set.md). Tài liệu Smax (Json API / User Input / Go To Block) **chưa đối chiếu** (không fetch được) — theo màn hình và lời giảng.

## 10. Nội dung xác nhận hoặc bổ sung từ màn hình

- Chỉ có trên màn hình (không có đầy đủ trong lời giảng): cấu hình header `cookie` (frame 005, 008); 3 điều kiện If + URL ảnh sao đỏ (frame 022); body Postman `url`/`fullname` (frame 021, 023, 029); Webhook POST + Respond/Response Data (frame 030); 2 node Edit Fields (`error` 0/-1, `message` success/fail) (frame 028, 031); block Smax: User Input (Repeat 2, timeout 10 Hours), Json API PARAMS + Response Mapping `error`, 2 Go To Block `-1`/`0`, nút `Thử lại` (frame 034–042); Executions "Succeeded in 3.178s" (frame 047).
- **Không chép (placeholder):** chuỗi **cookie** của nick clone (frame 007–008, rất nhạy cảm: gồm `c_user`, `xs`, `datr`…), `<cookie_nick_clone>`; tên và ID nick cá nhân/nick clone trên màn hình; tên page/slug page, `pfbid…` của link bài viết, tên người đề xuất (hiển thị "NV …"), tên workspace Smax và ID Smax, webhook URL/path của n8n (kể cả test/production), Postman token, avatar/ảnh khách trong Messenger, danh sách bạn bè/story trên Facebook cá nhân (frame 043–046).
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.
- Ngày hiển thị trong Executions là "16 Sep" (năm không hiện); không dùng làm mốc phiên bản.

## 11. Điểm đã xác minh / cần xem lại

- ASR: "đào đấm nò" = n8n; "nốt" = node; "ghét" = get; "chất/trách/chết" = check; "đề xuất phép/tết/pet" = đề xuất page; "nốt X" = node If; "chứa/chứa là" = contains; "cái bot / con boss" = bot (Smax); "report mapping" = Response Mapping; "arrow/error" = error; "Google Follow/cuộc follow" = workflow; "webhub" = webhook; "túc cần" = token; "nick clone" = nick phụ.
- ⚠ [00:50–02:08], [02:17–02:32], [03:54–05:04] ASR rối ("đáy sắt", "dám rồi mà bạn sẽ chết nó", "xếp nó lại"); nội dung ghép từ frame 004–008, 014–022.
- ⚠ Điều kiện 3 (so khớp `fullname`) — frame 022/025 để trống, frame 026 chỉ mở expression; chưa thấy kết quả cuối của node If sau khi điền. Test cuối [14:28–15:08] gián tiếp xác nhận tên được so khớp.
- ⚠ Giá trị chính xác của Edit Fields nhánh **true** (`error = 0`, `message = success`) suy từ lời giảng [07:31–07:55] và điều kiện Go To Block `error = 0` (frame 040); không có frame mở node đó.
- ⚠ Văn bản block "đề xuất lỗi": màn hình ghi "Link bạn điền **hợp lệ**…" (frame 038, 045), lời giảng là "**không** hợp lệ" — nghi gõ thiếu chữ.
- ⚠ "Có template" (tiêu đề bài) — không thấy nhắc/chiếu file template trong video (khác Bài 41 có nói rõ gửi kèm); cần kiểm tra file tải về.
- ⚠ Chưa rõ: **bot lấy `{{full name}}` mặc định từ đâu** khi khách thật nhắn (frame 042); giảng viên chỉ "để mặc định là tên người này trước" [06:34–06:39], [14:28–14:36]. `[INFERENCE]` nếu khách thật không trùng tên người đề xuất với tên Facebook trong Smax thì điều kiện 3 làm rớt hợp lệ; cân nhắc bỏ điều kiện 3 hoặc hỏi thêm tên.
- `[INFERENCE]` Rủi ro vận hành (không phải lời giảng): (1) trả coupon theo kết quả `contains` trên HTML dễ bị lách — khách có thể gửi link bài đề xuất của **người khác** đã nhắc tới tên page (hạn chế bằng điều kiện 3); (2) 1 link dùng nhiều lần — không có bước lưu/đối chiếu trùng; (3) cookie hết hạn → HTML trả trang đăng nhập → luôn `false`; (4) Smax chờ phản hồi webhook nên workflow cần phản hồi nhanh (~3 giây trong demo).
