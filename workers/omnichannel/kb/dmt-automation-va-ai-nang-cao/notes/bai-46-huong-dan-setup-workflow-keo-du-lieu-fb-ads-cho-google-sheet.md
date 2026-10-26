# Bài 46 — DMT: Hướng dẫn setup workflow kéo dữ liệu Fb Ads cho Google Sheet

> Nguồn: `videos/Bài 46 DMT – Hướng dẫn setup workflow kéo dữ liệu Fb Ads cho Google Sheet.mp4` (11:58). Transcript: `transcripts/bai-46.md`. Ảnh màn hình: `frames/bai-46/` (38 khung hình: credential Google Sheets trên n8n Cloud và self-host, panel tham số các node Google Sheets, Webhook TKQC + API TKQC, sheet "Facebook Ads to Sheet Share - Import" tab Cấu hình/Campaign, trang "API Tester", canvas workflow "Google Sheet" ở trạng thái Active).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **n8n** (Google OAuth2 single service, Google Sheets node, Webhook, Schedule Trigger, HTTP Request, Wait), **Google** (Sheets API usage limits) và **Meta** (Ad Account / Insights), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 45](bai-45-import-workflow-cho-google-sheet.md) (import workflow, cấu trúc node), [Bài 44](bai-44-huong-dan-setup-template-google-sheet.md) (template Google Sheet), [Bài 43](bai-43-huong-dan-lay-token-facebook-voi-api-tiep-thi.md) (token), [Bài 42](bai-42-gioi-thieu-ve-keo-du-lieu-facebook-ads-ve-google-sheet.md) (giới thiệu).

## 1. Tóm tắt

- Sau khi import template (Bài 45), các node Google Sheets báo **dấu chấm than đỏ** vì chưa có credential [00:15–00:22]. Việc cần làm: (1) tạo credential Google; (2) chọn lại **Document + Sheet** trong từng node Google Sheets; (3) khai báo lại filter / cột nếu mất; (4) dán lại **URL webhook** vào các node `API …`; (5) bật workflow rồi test.
- **n8n Cloud:** Add new credential → **Sign in with Google** → chọn đúng tài khoản Google vừa đăng nhập → chọn tất cả quyền → Continue [00:22–00:42]. **Self-host:** phải tự tạo OAuth (Client ID / Client Secret) theo tài liệu "Open Doc" + video hướng dẫn trong credential [00:47–02:05].
- Chọn lại file **"Facebook Ads to Sheet Share - Import"** (bản copy của template Bài 44) trong 6 node Google Sheets, mỗi node chọn đúng tab: **Cấu hình**, **Campaign**, **Adset**, **Ad** [02:28–04:17].
- Node đọc cấu hình (Get Row(s)) lọc 2 điều kiện: `sync = on` **và** `status_token = live` [04:20–04:59]. Node ghi lỗi (Google Sheets2) đặt `sync = off`, `status_token = die` cho tài khoản chết token [05:21–05:49].
- Nếu import xong mà sửa hỏng/mất cấu hình: tạo workflow mới, import lại template, chọn lại Sheet, thêm lại filter [05:56–08:31].
- Dán URL **Production** của từng `Webhook …` vào node `API …` tương ứng, rồi test bằng trang **API Tester** (POST vào webhook gốc) sau khi **bật Active** [09:11–11:02]. Dữ liệu đổ về các tab theo thứ tự Cấu hình → Campaign → Adset → Ad; có node **Wait** vài giây để tránh giới hạn ghi của Google Sheets [11:12–11:39].
- Video **không** cài lịch chạy (Schedule Trigger) — trigger gốc là Webhook, gọi tay từ API Tester; phần cài đặt nâng cao để bài sau [11:43–11:49].

```mermaid
flowchart TD
  A["Template đã import: node Sheets báo đỏ"] --> B{"Cloud hay self-host?"}
  B -->|"Cloud"| C["Add credential → Sign in with Google"]
  B -->|"Self-host"| D["Tự tạo OAuth: Client ID / Secret (Open Doc)"]
  C --> E["Chọn Document + Sheet trong 6 node Sheets"]
  D --> E
  E --> F["Filter: sync=on AND status_token=live"]
  F --> G["Dán Production URL của Webhook vào node API …"]
  G --> H["Bật Active"]
  H --> I["API Tester: POST vào Webhook gốc → Gửi"]
  I --> J["Dữ liệu đổ về tab Cấu hình, Campaign, Adset, Ad"]
  E -.->|"mất cấu hình"| K["Tạo workflow mới + import lại template"]
  K -.-> E
```

## 2. Tạo credential Google Sheets [00:15–02:05] (frame 001–007)

- Mở template đã clone; các node Google Sheets có **dấu chấm than** (chưa credential) [00:09–00:19] (frame 001).
- **Bản Cloud** [00:22–00:42]: bấm thêm credential mới → hộp thoại **"Google Sheets account"** (Google Sheets OAuth2 API) → tab Connection → **Connect using: OAuth2 (recommended)** | **Service Account** → nút **Sign in with Google** (frame 002, 006). Chọn tài khoản Google đang đăng nhập, "chọn tất cả" (quyền), Tiếp tục [00:29–00:37]; xong là credential hiện sẵn [00:37–00:42].
- **Bản self-host** [00:47–01:36]: giảng viên mở một n8n self-host chạy trên domain riêng, thêm node Google Sheets (danh sách Triggers: On row added / On row updated / On row added or updated; Actions) rồi thêm credential [01:02–01:25] (frame 004). Hộp thoại khác bản Cloud (frame 005, 007): **"Google Sheets Trigger account 3"**, các ô **OAuth Redirect URL**, **Client ID**, **Client Secret**; dòng cảnh báo "Need help filling out these fields? Open docs"; ghi chú "Make sure you have enabled the following APIs & Services in the Google Cloud Console: Google Drive API, Google Sheets API." [01:22–01:47].
- Theo giảng viên: hai bản khác nhau vì **bản Cloud đã tích hợp sẵn Google**, còn self-host phải tự thêm [01:26–01:36]; vào **Open Doc** sẽ có hướng dẫn rất chi tiết kèm video, làm "rất nhanh, rất dễ" [01:36–02:05].
- Sau khi kết nối tài khoản Google, mở node Google Sheets đầu tiên (frame 008): **Credential to connect with: Google Sheets account**, Resource **Sheet Within Document**, Operation **Get Row(s)**, Document **From list** → "Facebook Ads to Sheet Share …", Sheet **From list** → "Cấu hình" [02:05–02:31].

## 3. Chọn lại Document / Sheet trong từng node [02:28–04:17] (frame 008–015)

Theo giảng viên, sau khi import các node bị mất file/sheet nên phải chọn lại: Document = file **import** (vừa copy), Sheet = đúng tab [02:28–04:17].

| Node (canvas) | Operation | Document | Sheet | Ghi chú trên màn hình |
|---|---|---|---|---|
| Google Sheets | Get Row(s) | Facebook Ads to Sheet Share … | Cấu hình | frame 008, 016; [02:28–03:03] |
| Google Sheets1 | Update Row | cùng file | Cấu hình | **Mapping Column Mode:** Map Each Column Manually; **Column to Match On:** `ID_TKQC` [03:06–03:34] (frame 009) |
| Google Sheets2 | Update Row | cùng file | Cấu hình (ban đầu "Choose…" + dấu cảnh báo) | frame 011 [03:34–03:40] |
| Google Sheets5 | Append or Update Row | cùng file | Campaign | **Column to Match On:** `ID` [03:40–03:55] (frame 013) |
| Google Sheets7 | Append or Update Row | cùng file | Adset | dropdown Sheet: Adset / Cấu hình / Campaign / Ad [03:55–04:05] (frame 014) |
| Google Sheets6 | Append or Update Row | cùng file | Ad | [04:05–04:17] |

Sau đó "xếp nó lại" (đóng node) — dữ liệu đã lưu [04:13–04:20].

**Google Sheets1** (Update Row, frame 009–010, 028) — "Values to Update", nguyên văn trên màn hình [02:44–03:34]:

| Cột sheet | Giá trị (expression) |
|---|---|
| `ID_TKQC` (using to match) | `{{ $('Webhook TKQC').item.json.body.ID_TKQC }}` |
| `name` | `{{ $json.name }}` |
| `id_bm` | `{{ $json.business.id }}` |
| `name_bm` | `{{ $json.business.name }}` |
| `status` | `{{ $json.account_status }}` |
| `status_name` | (trống) |
| `disable_reason` | `{{ $json.disable_reason }}` |
| `disable_reason_name` | (trống) |
| `currency` | `{{ $json.funding_source_details.coupons[0].currency }}` |
| `balance` | `{{ $json.balance }}` |
| `payment_card` | (còn tiếp, bị cắt khỏi khung hình) |

**Google Sheets5** (Append or Update Row, Campaign, frame 013) [03:40–03:55]: `ID (using to match)` = `{{ $('code_data_campaign').item.json.id }}` (bị cắt cuối dòng); `date_start` = `{{ $('code_data_campaign').item.json.date_start }}`; `time_update` = `{{ $json.currentDate.replace('T', ' ').split(".")[0] }}`; `account_name` = `{{ $('code_data_campaign').item.json.account_name }}`; … Node Google Sheets6 (Ad) tương tự: `adset_name`, `ad_id`, `ad_name` lấy từ `code_data_ads`, `status_ad` từ `status_ad` (frame 015).

## 4. Filter của node đọc cấu hình [04:20–05:02] (frame 016–017)

- Khi chọn lại Sheet thì một số tuỳ chọn đổi → giảng viên nhắc **thêm 2 filter** ở phần Filters [04:23–04:33].
- Nguyên văn trên màn hình (frame 016, 026, 003) [04:35–04:59]:
  - Filter 1 — Column `sync`, Value `on` ("Tức là bạn bật trạng thái đồng bộ lên" [04:35–04:39]).
  - Filter 2 — Column `status_token`, Value `live` ("chỉ dành cho những tài khoản live" [04:39–04:46]).
  - **Combine Filters: AND**.
- Giảng viên tóm lại: node chỉ lấy tài khoản nào **đang ở trạng thái đồng bộ** và **token còn sống** [04:51–04:59].
- Sheet **Cấu hình** (frame 017, 034), hàng tiêu đề: `ID_TKQC | Token_TKQC | sync | status_token | name | id_bm | name_bm | status | status_name | disable_reason | status_disable_reason | currency | balance | payment_card | timezone`. Hai cột `sync` và `status_token` là ô dropdown (màu xanh: `on` / `live`). Dòng 2 là tài khoản có token (đã che trong ghi chú), dòng 3 là ô nhắc điền ID thật; tab: **Cấu hình, Campaign, Adset, Ad** [04:51–04:59].

## 5. Nhánh lỗi: Google Sheets2 (sync off / token die) [05:02–05:54] (frame 018, 030)

- Node Google Sheets2 (Update Row, sheet Cấu hình, Column to Match On `ID_TKQC`) nằm ở nhánh **error** của `API_Ads` [05:02–05:21] (xem cấu trúc ở Bài 45).
- Sau khi chọn lại sheet, trường cột bị đổi → giảng viên chọn **ID_TKQC** (ID tài khoản quảng cáo) làm cột đối chiếu, xoá các cột thừa, chỉ để lại ID [05:11–05:34] (frame 011–012: danh sách cột ID_TKQC, Token_TKQC, sync, status_token, name, id_bm, … đều để trống).
- Thêm lại 2 cột [05:34–05:45] — nguyên văn (frame 018, 030):
  - `ID_TKQC (using to match)` = `{{ $('Webhook TKQC').item.json.body.ID_TKQC }}`
  - `sync` = `off`
  - `status_token` = `die`
- Lý do theo giảng viên: tài khoản này **đã die** nên chọn **off** [05:39–05:45]. Xếp node lại là xong setup cơ bản [05:45–05:54].
- Quy trình khi ghi nhớ cấu hình cũ: bước 08:25–09:07 giảng viên nhắc lại — chọn Column to Match On = `ID_TKQC`, copy expression `Webhook TKQC … body.ID_TKQC`, dán vào ô, xoá hết cột thừa, đặt `sync = off`; nếu lỡ xoá thì **Add Column to Send** thêm lại cột `status_token`, làm tương tự [08:31–09:11] (frame 029–030). ⚠ đọc từ ASR rời rạc.

## 6. Khi bị mất cấu hình: import lại template [05:56–08:31] (frame 019–028)

- Giảng viên cảnh báo trong lúc setup "sẽ xảy ra khá nhiều vấn đề" [05:58–06:06]. Nếu sửa mà **không biết thêm trường gì** vì lỗi, trong khi **đã có credential Google** [06:07–06:16] thì làm cách sau:
  1. Xếp workflow cũ lại; tạo workflow mới (menu **Create → Workflow / Credential / Project**, frame 020; workflow trống **"My workflow"**, frame 021) [06:16–06:27].
  2. Vào template Google Sheet cũ, **Ctrl + C** đường link (link template workflow như Bài 45) rồi **Ctrl + V** vào canvas workflow mới → hộp thoại import → import lại [06:27–06:41].
  3. Màn hình hiện thông báo **"Workflow successfully created. This workflow is currently private to you."** (frame 022) và hộp thoại trình duyệt **"Tải lại trang web? Các thay đổi bạn đã thực hiện có thể không được lưu"** khi đóng/refresh (frame 024) [06:41–07:19]; giảng viên chọn **Làm mới** [06:52–06:56].
- Sau import, trong node Google Sheets thấy ô **Sheet: "Choose…"** trống (frame 023) → chọn lại tài liệu "Seed Import" (= **Sheet import**) [07:01–07:13].
- Nếu vẫn mất phần Filters [07:13–07:50] (frame 026): vào lại node → thêm lại filter đã nhớ: `sync = on`, `status_token = live` [07:29–07:59]. Trên frame 026 ô filter thứ hai tạm hiện cột `sync` với Value `live` đang gõ — đây chỉ là bước dở dang trước khi đổi cột sang `status_token` (kết quả chuẩn ở frame 003/016) ⚠.
- Với node cạnh bên (Google Sheets1) [08:01–08:20]: chọn Document = file import, Sheet = Cấu hình → **mất dấu chấm than đỏ** là được (frame 027–028); node phía dưới có thể copy lại cấu hình rồi chọn Column to Match On [08:20–08:31].

## 7. Dán URL webhook vào node `API …` [09:11–10:19] (frame 031–035)

- Quay lại workflow cũ (đã có cấu hình) [09:11–09:25] (frame 031): vào node **Webhook TKQC** (frame 032): bảng **Webhook URLs** có 2 tab **Test URL** / **Production URL**; đang chọn **Production URL**: `POST https://<domain-n8n>/webhook/<path>`; **HTTP Method: POST**; **Path:** giảng viên đặt chuỗi tự chọn; **Authentication: None**; **Respond: Immediately**; **Options: No properties** [09:20–09:36].
- Giảng viên: path "đặt cái gì cũng được, thích gõ cái gì cũng được" [09:31–09:36]; **copy URL** [09:36] → mở node **API TKQC** (HTTP Request) và **dán vào ô URL** [09:38–09:48] (frame 033).
- Cấu hình **API TKQC** (frame 033, nguyên văn): Method **POST**; URL = URL Production của Webhook TKQC (**Fixed**); Authentication **None**; **Send Query Parameters** tắt; **Send Headers** tắt; **Send Body** bật; **Body Content Type: JSON**; **Specify Body: Using Fields Below**; Body Parameters: Name `ID_TKQC`, Value `{{ $('Google Sheets').item.json.ID_TKQC }}` (các tham số tiếp theo bị cắt khỏi khung) [09:45–09:52].
- Tương tự cho 3 nhánh còn lại: **Webhook campaign** → dán vào **API Campaign** [09:52–10:03]; "copy tiếp" dán vào node kế [10:03–10:19]; lặp lại cho đủ (**API Ads**, **API Adset**) [10:03–10:19] ⚠ transcript không gọi tên 2 node cuối; ghép theo cấu trúc Bài 45 (`Webhook campaign / Adset / Ads` ↔ `API Campaign / API Adset / API Ads`) [INFERENCE].
- Dữ liệu test **pin** trong Webhook TKQC (frame 032, banner "This data is pinned."): `body` = `ID_TKQC` (ID tài khoản), `Token_TKQC` (token — đã che), `time_increment: 1`, `time_ranges_since: [empty]`, `time_ranges_until: [empty]`, `date_preset: today`; `headers` gồm `content-type: application/json`, `origin`/`referer` là trang web của giảng viên (nơi gọi webhook); cột `webhookUrl` dạng `…/webhook-test/…` và một cột `executio…` bị cắt (giá trị `test`) [09:36].

## 8. Bật workflow và test [10:19–11:51] (frame 034–038)

1. Giảng viên chọn một tài khoản **có dữ liệu** để test [10:19–10:30] (frame 034: tab Cấu hình dòng 2 `sync = on`, `status_token = live`).
2. **Copy link** Webhook gốc (toast **"URL copied"**, frame 035; path là chuỗi định danh ngẫu nhiên) [10:30–10:41].
3. Cách test: ai biết dùng **Postman** thì test bằng Postman; ai không thì dùng trang **API Tester** của giảng viên [10:36–10:47] (frame 036: ô **POST**, ô URL, nút **Gửi**, tab **Params / Headers / Body**, bảng Key/Value với nút **+ Thêm Param**, khung **Phản hồi**). Chọn **POST** và dán URL [10:47–10:51].
4. **Trước khi chạy phải bật workflow** (công tắc **Active**) [10:51–10:56]; sau đó bấm **Gửi** [10:56].
5. "Workflow đã chạy" [11:02]; dữ liệu tự đổ về sheet Cấu hình [11:06–11:12].
6. Chuyển sang tab **Campaign** — phải **đợi một chút** [11:15–11:18]: theo giảng viên workflow có node **Wait** "vài giây" để dữ liệu ghi vào sheet **đỡ bị limit** do **giới hạn ghi** của Google [11:18–11:29]. Khung 11:19 (frame 037): tab Campaign mới chỉ có hàng tiêu đề (dữ liệu chưa tới).
7. Sau một lúc, Campaign bắt đầu đổ dữ liệu [11:29]; **Adset** cũng đổ [11:32]; **Quảng cáo (Ad) đổ lâu hơn** vì nhiều dòng [11:36]; "chứa hết toàn bộ thông tin dữ liệu" [11:39].
8. Cuối video (frame 038): canvas workflow **"Google Sheet"**, công tắc **Active** màu xanh, trạng thái **Saved**, thanh trên cùng **"14 days left in your n8n trial"**, bộ đếm **16/1000 Executions** (lúc mở node Webhook TKQC là 11/1000) [11:43–11:57].
9. Giảng viên chốt: đây là cách setup workflow **cơ bản**; phần sau hướng dẫn **setup nâng cao** và lấy những gì cần thiết [11:43–11:51].

Cột tab **Campaign** (frame 037, hàng 1): `ID, date_start, time_update, account_name, id_tkqc, objective, campaign_name, campaign_id, status_camp, reach, impressions, frequency, spend, clicks, ctr, cpc, cpm, cpp, comment, mua hàng trên web, hoàn tất đăng ký, mua …` (bị cắt tiếp theo). Có cột `time_update` (giờ ghi) khớp expression `currentDate.replace('T', ' ').split(".")[0]` ở mục 3.

## 9. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Cloud: bấm **Sign in with Google** là xong, không cần cấu hình thêm [00:22–00:42] | n8n (Google OAuth2 single service): "n8n Cloud users can use **Managed OAuth2**… (Google Sheets, Google Sheets Trigger…) click **Sign in with Google** in the credentials screen. You don't need any more setup in the Google Cloud Console" | **Khớp** |
| Self-host phải tự thêm; hướng dẫn trong "Open Doc" [01:32–01:55] | Cùng trang: "Managed OAuth2 isn't available for self-hosted n8n users… You must create a custom OAuth2 single service credential… Client ID and Client Secret"; các bước: tạo Cloud project → Enable APIs → OAuth consent screen → tạo OAuth client (Web application) → dán **OAuth Redirect URL** vào **Authorized redirect URIs** → copy Client ID/Secret vào n8n → Sign in with Google. Hint: Google Sheets "require the Google Drive API, as well as their own API" | **Khớp** (video chỉ dẫn tới doc, không đi hết các bước); bổ sung phải bật **Drive API + Sheets API** (khớp cảnh báo trên màn hình) |
| "Chọn tất cả" quyền khi đăng nhập Google [00:34] | Tài liệu n8n không nêu cách chọn scope trong màn hình đồng ý | **Không có trong tài liệu** — xem ⚠ |
| Self-host/OAuth app ở chế độ Testing | Cùng trang: Publishing status **Testing** + User type **External**: "consent and tokens expire after seven days… reconnect the app"; cần thêm email vào **Test users** | **Bổ sung** (giảng viên không đề cập) |
| Operation **Get Row(s)** + Filters `sync = on`, `status_token = live`, **AND** [04:35–04:59] | n8n Google Sheets (sheet operations): Filters "Column"/"Value"; "If your filter matches multiple rows, n8n returns the first result. If you want all matching rows… **When Filter Has Multiple Matches → Return All Matches**"; "n8n treats the first row … as a heading row" | **Khớp** về filter/hàng tiêu đề; ⚠ video không cho thấy option **Return All Matches** (xem mục 11) |
| **Update Row** theo cột `ID_TKQC`; **Append or Update Row** theo cột `ID` [03:06–03:55] | n8n: **Update Row** "only updates existing rows"; **Append or Update Row** "update an existing row or add a new row… if a matching entry isn't found"; Map Each Column Manually → chọn **Column to Match On** | **Khớp** |
| Webhook: dán URL **Production**; tiền tố test chỉ chạy khi nghe sự kiện [09:20–09:48] | n8n Webhook node: "n8n provides different Webhook URLs for testing and production"; Test "registers… when you select **Listen for Test Event**"; Production "registers… when you publish the workflow"; "When using the production URL, n8n doesn't display the data… select the **Executions** tab" | **Khớp**; bản doc hiện nói **publish** — giao diện trong video là công tắc **Active** (phiên bản cũ hơn) |
| Path tự đặt: "đặt gì cũng được" [09:31–09:36] | n8n Webhook: Path mặc định là chuỗi ngẫu nhiên "to avoid conflicts"; có thể tự chỉ định; **How do I secure a webhook?** — dùng Basic/Header/JWT auth hoặc IP allowlist | **Khớp một phần**: được phép tự đặt, nhưng video để **Authentication: None** + path dễ đoán ⇒ ai biết URL đều gọi được ([INFERENCE] rủi ro khi dùng thật) |
| **Respond: Immediately** ở Webhook TKQC (frame 032) | n8n Webhook: Immediately — "returns the response code and the message **Workflow got started**" | **Khớp** (webhook trả về ngay, node `API …` không chờ kết quả nhánh con — [INFERENCE]) |
| HTTP Request POST, Send Body, JSON, **Using Fields Below**, Authentication None [09:45–09:52] | n8n HTTP Request: Send Body → **Body Content Type**; "**Using Fields Below**: Enter Name/Value pairs of Body Parameters" | **Khớp** |
| Node **Wait** vài giây để tránh limit ghi Google Sheet [11:18–11:29] | Google Sheets API usage limits: "per-minute quotas… refilled every minute"; ví dụ "read request limit of 300 per minute per project"; bảng: **300** per minute per project, **60** per minute per user per project (đọc và ghi); vượt quota → "429: Too many requests… use an exponential backoff algorithm". n8n Wait: "For wait times less than 65 seconds, the workflow doesn't offload execution data to the database" | **Khớp mục đích** (Wait giãn tốc độ ghi); lưu ý hạn mức thực tế là theo **phút/user/project** (60 request ghi/phút/user) [INFERENCE: có thể chạm với nhiều tài khoản/ad]; Wait chỉ giãn, không thay cho retry/backoff |
| Lên lịch chạy (chưa có trong video) [11:43–11:51] | n8n Schedule Trigger: chạy theo khoảng cố định hoặc Cron; "You must publish the workflow"; dùng múi giờ workflow (hoặc instance nếu chưa đặt) | **Bổ sung**: muốn kéo số liệu tự động cần thêm Schedule Trigger (hoặc dịch vụ ngoài gọi webhook) — video chỉ test tay qua API Tester [INFERENCE] |
| Body test: `date_preset: today`, `time_increment: 1`, `time_ranges_since/until` rỗng (frame 032) | Meta Insights: `date_preset` là enum gồm `today, yesterday, … last_3d, last_7d …`; `time_increment` "enum{monthly, all_days} hoặc số nguyên"; `time_range` "sẽ bị bỏ qua nếu bạn cung cấp `time_ranges`"; nếu chỉ định `time_ranges` thì `date_preset`, `time_range`, `time_increment` bị bỏ qua | **Khớp** (giá trị hợp lệ); lưu ý thứ tự ưu tiên khi điền `time_ranges_*` |
| Cột Cấu hình lấy `name`, `business.id/name`, `account_status`, `disable_reason`, `balance`, `funding_source_details…currency` (Google Sheets1) | Meta Ad Account: có các trường `account_status`, `balance`, `business`, `currency`, `disable_reason`, `funding_source_details`, `name`, `timezone_name`; `account_status`: "1 = ACTIVE", "2 = DISABLED", "3 = UNSETTLED", "100 = PENDING_CLOSURE", "101 = CLOSED"… | **Khớp** (tên trường tồn tại; cột `status_name`/`disable_reason_name` để trống trong template) |
| `status_token = live/die`, `sync = on/off` [04:39, 05:39] | Không phải trường Meta — quy ước riêng của template (người dùng tự đặt) | **Quy ước của giảng viên** |

Nguồn: [n8n — Google OAuth2 single service](https://docs.n8n.io/integrations/builtin/credentials/google/oauth-single-service/); [n8n — Google Sheets node](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.googlesheets/); [n8n — Google Sheets node: sheet operations](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.googlesheets/sheet-operations/); [n8n — Webhook node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/); [n8n — Schedule Trigger node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.scheduletrigger/); [n8n — HTTP Request node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/); [n8n — Wait node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.wait/); [Google — Sheets API usage limits](https://developers.google.com/workspace/sheets/api/limits); [Meta — Ad Account Insights](https://developers.facebook.com/docs/marketing-api/reference/ad-account/insights); [Meta — Ad Account](https://developers.facebook.com/docs/marketing-api/reference/ad-account/).

## 10. Nội dung xác nhận hoặc bổ sung từ màn hình

- Chỉ có trên màn hình: tên các node Google Sheets và tab tương ứng; filter `sync/on` + `status_token/live` + AND; expression `Webhook TKQC … body.ID_TKQC`; cấu hình HTTP Request `API TKQC`; hộp thoại credential self-host (OAuth Redirect URL / Client ID / Client Secret / yêu cầu bật Drive API + Sheets API); trang API Tester; công tắc Active; bộ đếm Executions 11 → 16/1000.
- **Không chép:** Client ID/Secret (trống/ẩn trên màn hình), OAuth Redirect URL và domain n8n của giảng viên, URL webhook (test/production) và path, ID tài khoản quảng cáo, **Token_TKQC** (access token Meta), Sheet file ID, tên tài khoản Google/ảnh đại diện, subdomain n8n Cloud, tên miền trang web của giảng viên, thanh bookmark/thông báo trình duyệt.
- ~1 giây Bandicam đầu/cuối video bỏ qua.

## 11. Điểm đã xác minh / cần xem lại

- ASR: "Seed/Sinh/Xinh" = Sheet/sync; "Shell Hot / SEO Hot / Salesforce" = self-host; "webhub" = webhook; "Asset" = Adset; "Camping" = Campaign; "cấu hình/file import" = sheet Cấu hình / file Import; "tài khoản báo/cáo" = tài khoản quảng cáo (TKQC); "Google Follow / vụ follow" = Google Sheet / workflow; "Popman" = Postman; "API Tester" nghe thành "API nghe"; "Color Mask, ID" ≈ Column to Match On `ID_TKQC` ⚠; "starter tốt" ≈ `status_token` ⚠; "Căn chôn C/V" = Ctrl + C/V.
- ⚠ **Return All Matches:** tài liệu n8n nói filter trùng nhiều dòng chỉ trả **dòng đầu** trừ khi bật option; video không mở phần Options của node Get Row(s) (frame 003/016 cắt trước đó) → chưa xác minh template có bật option này; nếu không bật, chỉ 1 tài khoản được xử lý [INFERENCE].
- ⚠ "Chọn tất cả" quyền Google [00:34]: không có hướng dẫn chính thức; nên chỉ cấp quyền cần thiết (Sheets + Drive) [INFERENCE].
- ⚠ Video không nêu rõ tên 2 node `API …` cuối được dán URL (đoán là API Ads, API Adset theo Bài 45) [10:03–10:19].
- ⚠ Video **không** minh hoạ cài **lịch** (Schedule Trigger); chỉ test tay qua API Tester sau khi bật Active.
- ⚠ Body test từ API Tester (frame 036) để trống; các tham số `date_preset`, `time_increment` thực tế nằm trong node `base_info` / body pin ở Webhook TKQC — không thấy node `base_info` được mở ở video này [INFERENCE].
- ⚠ Hộp thoại trình duyệt "Tải lại trang web?" (frame 024) xuất hiện lúc tạo workflow mới — chọn Làm mới sẽ mất thay đổi chưa lưu; nên lưu workflow trước.
- ⚠ Executions 11 → 16/1000 trong lúc test: n8n Cloud trial có hạn mức execution; mỗi webhook con (Campaign/Adset/Ads) cũng tính 1 execution [INFERENCE] — cần lưu ý khi dùng gói trial/Starter.
- ⚠ Video 11:58 nhưng transcript dừng ở 11:51; sau 11:51 là cuối video / Bandicam.
