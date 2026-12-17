# Bài 01 — FB Ads AI: Hướng dẫn sử dụng

> Nguồn: `videos/Bài 01 FB Ads AI – Hướng dẫn sử dụng.mp4` (36:06). Transcript: `transcripts/bai-01.md`. Ảnh màn hình: `frames/bai-01/` (109 khung hình: trang giới thiệu khoá, Messenger lấy template, n8n canvas + từng node, Google Sheet, Meta for Developers, trang Telegram/Sheet cuối bài).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / màn hình mờ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **Meta** (Marketing API: Insights, Authorization, Rate Limits, Ad Campaign) và **n8n** (docs.n8n.io: AI Agent, Schedule Trigger, Wait, Webhook), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là "theo giảng viên".
> Liên quan: [DMT Bài 42](../../dmt-automation-va-ai-nang-cao/notes/bai-42-gioi-thieu-ve-keo-du-lieu-facebook-ads-ve-google-sheet.md) (kéo dữ liệu FB Ads, giới hạn API), [DMT Bài 43](../../dmt-automation-va-ai-nang-cao/notes/bai-43-huong-dan-lay-token-facebook-voi-api-tiep-thi.md) (lấy token API Tiếp thị — cùng quy trình tạo app), [DMT Bài 44](../../dmt-automation-va-ai-nang-cao/notes/bai-44-huong-dan-setup-template-google-sheet.md) / [Bài 46](../../dmt-automation-va-ai-nang-cao/notes/bai-46-huong-dan-setup-workflow-keo-du-lieu-fb-ads-cho-google-sheet.md) (setup Google Sheet + workflow kéo FB Ads), [DMT Bài 15](../../dmt-automation-va-ai-nang-cao/notes/bai-15-quan-tri-workflow-bi-loi.md) (xử lý workflow lỗi), [DMT Bài 20](../../dmt-automation-va-ai-nang-cao/notes/bai-20-su-dung-ai-de-lam-workflow-n8n-hieu-qua-hon.md) và [Bài 21](../../dmt-automation-va-ai-nang-cao/notes/bai-21-cac-node-ve-ai-trong-n8n.md) (node AI trong n8n). Trang chữ của bài: [00-trang-bai-hoc](00-trang-bai-hoc.md).

## 1. Tóm tắt

- Bài hướng dẫn **lấy và dùng template n8n "Facebook Ads AI Agent - Tự động tắt quảng cáo không hiệu quả"**: cứ mỗi chu kỳ (gợi ý 10–20 phút) workflow kéo số liệu campaign từ **API chính thống của Facebook**, so với **ngưỡng chi phí/1 chuyển đổi** do mình đặt; vượt **x2** thì tắt campaign ngay, vượt **120%** thì đưa cho **AI Agent** (Gemini hoặc OpenAI) phân tích kèm doanh thu thực tế → trả `PAUSED`/`ACTIVE` → báo về **Telegram** [00:03–00:30, 17:35–18:00, 31:28–34:17].
- Yêu cầu theo giảng viên: biết dùng n8n, có tài khoản n8n (host), kinh nghiệm "trung cấp"; template **không hỗ trợ sau mua**; người học tự customize [00:25–01:41].
- Lấy template: link trên trang bài → mở **Messenger** của Page → nhập **ID đơn hàng** + **email đăng ký** → nhận link tải file **zip** cá nhân hoá (path webhook đã random riêng cho từng người) → giải nén → n8n **Import from file** [02:00–05:07].
- Setup: node `info` (các biến `mess`, `chuyendoi`, `gioihan`, `id_channel_telegram`, `date_preset`, 4 URL webhook), Google Sheet 2 tab (**TKQC** và **Doanh thu - sản phẩm**), credential Telegram + OpenAI/Gemini [05:09–09:34, 15:56–17:43].
- Token: tạo app **Meta for Developers** bằng nick đang có quyền quản trị TKQC → **API Tiếp thị** → tích quyền → **Lấy mã** → dán vào sheet cùng ID TKQC, `status` = `on` [09:41–15:30].
- Bắt buộc **đặt tên campaign theo quy tắc chứa tên/mã sản phẩm** để template tách tên SP (bằng `split("_")`) và lấy doanh thu thực tế từ sheet [23:33–26:46].
- Demo chạy từng node; lỗi `Paired item data … unavailable` ở `Add-dulieu` → sửa `.item` thành `.first()` [21:33–23:09, 29:44–29:52].
- Telegram báo lỗi token + tự chuyển `status` = off trên sheet để tránh gọi API liên tục [30:15–30:46].
- Lưu ý vận hành: bật node PAUSED sau khi test, Schedule 10–20 phút, `Wait` 5–30 giây giữa các tài khoản/campaign để không dồn API [30:46–31:24, 34:30–34:52].

```mermaid
flowchart LR
  A["Schedule Trigger (20 phút) / Start"] --> B["info: mess, chuyendoi, gioihan, date_preset, URL webhook"]
  B --> C["Get row(s) in sheet: TKQC (ID, Token, status)"]
  C --> D["Loop Over Items → Start Check → Wait"]
  D --> E["Webhook Start Check → data_campaign (liệt kê campaign)"]
  E -->|"lỗi token"| F["Update row in sheet: status off + Telegram báo lỗi"]
  E -->|"mỗi Campaign ID"| G["Check Camp ID → Webhook check Camp ID"]
  G --> H["Switch1: REPLIES / OFFSITE_CONVERSIONS / Unknown Optimization Goal"]
  H -->|"chi phí > 2× rule"| P["PAUSED (tắt campaign)"]
  H -->|"chi phí > 120% rule"| I["data_campaign_mess/web: Insights Graph API"]
  I --> J["Tổng chỉ số Camp ID → AI Agent Mess / Web"]
  K["Webhook-add: lọc theo tên chiến dịch + doanh thu từ Google Sheet"] -->|"Add-dulieu (tool)"| J
  J -->|"status PAUSED"| Q["PAUSED-AI → Webhook-PAUSED → tắt campaign + Telegram"]
  J -->|"status ACTIVE"| R["giữ chạy"]
```

## 2. Điều kiện & thông tin template [00:03–01:55] (frame 001–004)

- Theo giảng viên, toàn bộ thông tin đã ghi ở phần giới thiệu khoá: người lấy template **bắt buộc biết dùng n8n** và **có tài khoản n8n (host)**; mức kinh nghiệm ghi là "trung cấp", "hơi khó về mặt kỹ thuật" [00:25–00:50].
- Ai biết n8n thì có thể customize thêm template để làm nhiều việc khác [00:55–01:05].
- Template chạy trên **API chính thống của Facebook** [01:06–01:10].
- Dòng chú ý: "là template nên mình sẽ **không hỗ trợ sau khi mua**"; video này chỉ là hướng dẫn lấy và dùng; đọc kỹ thông tin trước khi đăng ký [01:14–01:55].
- Trên màn hình (trang bài, frame 001–004): tiêu đề trang "2025| Pre-Order: Facebook Ads AI – quản lý chiến dịch quảng cáo tốt hơn với AI"; phần "Giới thiệu về khoá học" ghi template chạy trên n8n, nêu các dữ liệu đưa vào AI (dữ liệu CT/campaign, chương trình KM của brand, doanh thu trên QLBH, dữ liệu thời điểm hiện tại ± x ngày…) và kết quả "tạm dừng hay tiếp tục; nếu tạm dừng thì gửi đến bộ phận phụ trách thông qua Telegram"; mục "Thông tin khác": "Đây là template nên **KHÔNG HỖ TRỢ SAU KHI MUA**" (đánh dấu nổi) [01:24–01:44]. Giá Pre-Order ghi trên trang: 3.500.000đ đến 15/12/2025 (thông tin thương mại, chỉ để tham khảo) [01:24].

## 3. Cách lấy template [02:00–04:15] (frame 005–011)

1. Bấm **liên kết lấy template** phía trên video → trình duyệt yêu cầu **mở bằng Messenger** [02:07–02:21].
2. Khung chat Page hiện; ai chưa nhắn Page bao giờ → bấm **Bắt đầu**; nếu đã nhắn từ lâu và Page chỉ hiện một tin rồi im → nhắn lại Page một tin, rồi bấm lại link [02:23–02:46].
3. Bot trả (nguyên văn trên màn hình, frame 006): "Đây là cổng lấy Template: Facebook Ads AI – quản lý chiến dịch quảng cáo tốt hơn với AI. Template chỉ dành cho user đã đăng ký. Bạn vui lòng điền các thông tin hệ thống yêu cầu, chúng tôi sẽ đợi kết quả trả lời từ bạn trong vòng 1 tiếng. ID đơn hàng của bạn trên Noti Education là gì?" [02:46–03:00].
4. Nhập **ID đơn hàng** (dãy số trên trang quản lý đơn hàng của học viên) và **email đăng ký đơn hàng**; giảng viên nhập dữ liệu demo, thực tế phải nhập đúng [02:50–03:22].
5. Hệ thống kiểm tra → trả lời "Dưới đây là link tải template của bạn, bạn ấn vào link trên máy tính sẽ tự động tải template -> tải xong thì giải nén và import vào workflow nên nhé." kèm link file `.zip` [03:22–03:45] (frame 007).
6. Link/zip là **riêng từng người**, đã customize sẵn **path các webhook** để không phải sửa tay và tránh gửi nhầm thông tin giữa các người dùng [03:29–03:50, 04:49–05:05].
7. Tải zip → giải nén (Windows: chuột phải → giải nén) → ra file template [03:52–04:16] (frame 009–011).

## 4. Import vào n8n [04:15–05:09] (frame 012–014)

- Trong n8n (giảng viên dùng tài khoản n8n cloud của mình): **Create workflow** → menu **Import from file** → chọn file trong thư mục đã giải nén [04:15–04:45].
- Canvas hiện đủ các cụm node (frame 013–014). Tiêu đề workflow trong bản gốc (frame 005): "Facebook Ads AI Agent - Tự động tắt quảng cáo không hiệu quả".
- Sticky note nguyên văn trên canvas (frame 017–019, 044): "Cách này sử dụng cho quảng cáo chạy dạng 1:1:1 / Tên chiến dịch sẽ đặt theo quy tắc và chứa tên hoặc mã sản phẩm (nếu muốn kết nối với hệ thống QLBH) / Rule giới hạn chi phí cho 1 chuyển đổi (mess hoặc web) / Dung sai tối đa 120% → Add quy trình đánh giá với AI / X2 Rule → tự động dừng Campaign / time check: today, yesterday, last_3d, last_7d,".

## 5. Điền node `info` [05:09–08:22] (frame 015–018)

Theo giảng viên, điền lần lượt ở node **`info`** (Edit Fields, Mode **Manual Mapping**, **Fields to Set**) — các URL webhook "copy rồi điền lên" vì đã được hệ thống tạo sẵn path riêng [05:09–06:15]:

| Field (nguyên văn) | Kiểu | Giá trị demo / ý nghĩa theo giảng viên |
|---|---|---|
| `mess` | Number | `100000` — số tiền tối đa trên **1 đơn hàng trong Mess** (VNĐ; chạy USD phải tự quy đổi) [06:22–06:49] |
| `chuyendoi` | Number | `120000` — số tiền tối đa trên **1 đơn hàng trong chuyển đổi (web)** [06:53] |
| `gioihan` | Number | `120` — dung sai **120%**: chi phí chạy thực tế ≤ 120% mức rule thì để yên, vượt thì **cho AI kiểm tra** [06:58–07:13] |
| `id_channel_telegram` | String | ID nhóm/kênh Telegram nhận kết quả của AI; có thể thay bằng kênh thông báo khác [07:17–07:40] (giá trị trên màn hình là số âm dạng ID nhóm — không chép) |
| `date_preset` | String | Mốc thời gian lấy dữ liệu quá khứ để so với hiện tại: `yesterday`, `last_3d`, `last_7d`…; bản demo ghi 7 ngày nhưng màn hình lúc 07:54 hiện giá trị `last_?d` bị con trỏ che ⚠ (`last_3d` ở các cảnh sau) [07:41–08:19] |
| `api_PAUSED_campaign`, `api_Start_Check`, `api_check_Camp_ID`, `api_Add_dulieu` | String | 4 URL webhook của chính workflow (dạng `https://<host-n8n>/webhook/<path>`) — không chép host/path |

- Sau `info` giảng viên giải thích 4 URL tương ứng 4 webhook: `Webhook Start Check` ("API Start Check"), `Webhook check Camp ID` ("check Cam ID" — lấy product luôn), `Webhook-add` ("Add dữ liệu"), `Webhook-PAUSED` ("API PAUSED campaign") [05:11–06:15].
- Giảng viên nhắc: 120% là "dung sai" để AI vào kiểm tra; ví dụ `mess` = 100.000 → chạy lên tới 120.000 thì AI bắt đầu check [06:58–07:13]. Số học: 100.000 × 120% = 120.000 ✓; 120.000 × 120% = 144.000 (xuất hiện đúng trong prompt AI ở [21:32], frame 053) ✓.

## 6. Google Sheet kết nối [08:23–09:34, 15:23–17:43] (frame 019–024, 033, 038)

- Giảng viên bảo ai chưa biết kết nối n8n ↔ Google Sheet thì xem hướng dẫn trên YouTube (từ khoá "cách kết nối n8n google sheet") vì template yêu cầu người dùng đã biết n8n [08:25–09:03] (frame 019–020).
- File Google Sheet tên **"FB Ads AI"** gồm **2 tab** [09:09–09:19]:
  1. **TKQC** (tài khoản quảng cáo) — 3 cột đúng như màn hình: `ID TKQC`, `Token`, `status` (mặc định `on` = chạy) [09:19–09:27, 15:23] (frame 033).
  2. **Doanh thu - sản phẩm** (doanh thu thực tế) — 4 cột đúng như màn hình: `time`, `product`, `number_order`, `total_money`; dòng demo: `14/12/2025` — `Easychair` — `12` — `80000000` [16:47–17:17] (frame 038).
- Với tab doanh thu: người dùng phải **tự lấy dữ liệu từ phần mềm quản lý bán hàng** rồi **đổ vào sheet từng ngày, từng sản phẩm** (bán bao nhiêu cái, tổng tiền) và cập nhật liên tục. Giảng viên không làm sẵn kết nối vì mỗi người dùng một phần mềm QLBH và "chọc thẳng rất khó" [17:03–17:43]. Mục tiêu: để AI đọc **số liệu bán hàng thực tế** của sản phẩm [17:35–17:42].
- Node `Get row(s) in sheet` đọc tab TKQC (frame 021–024, 033) [15:30]; node Google Sheets `Doanh thu thực tế trên QLBH1` đọc tab doanh thu [26:22–26:46].

## 7. Lấy token tài khoản quảng cáo [09:41–15:30] (frame 025–032)

Quy trình tương tự [DMT Bài 43](../../dmt-automation-va-ai-nang-cao/notes/bai-43-huong-dan-lay-token-facebook-voi-api-tiep-thi.md); các ý theo giảng viên:

1. Cần một **nick "VIA"/nick Facebook có quyền quản trị TKQC**; trên nick đó có bao nhiêu TKQC thì kéo dữ liệu và làm được trên toàn bộ [09:45–10:09].
2. Google "Facebook Develop" → **developers.facebook.com** → **Ứng dụng của tôi** → **Tạo ứng dụng** (nhớ dùng đúng nick Facebook đang cầm TKQC) [10:20–11:01] (frame 026).
3. Đặt tên app (demo "SAI"/AI — ⚠ tên đọc sai ASR; ảnh frame 028 ghi tên ngắn "AI"), **Trường hợp sử dụng**: chọn **Khác**; loại app chọn **Kinh doanh**; tài khoản doanh nghiệp "chưa cần kết nối"; hộp thoại yêu cầu **nhập mật khẩu** Facebook rồi **Gửi** → đợi app được tạo [11:16–12:04] (frame 028–029). Màn hình có dòng "ứng dụng của bạn sẽ được tạo trong trải nghiệm cũ" [11:20] ⚠ (đọc từ transcript, không rõ có trên UI).
4. **Cài đặt ứng dụng → Thông tin cơ bản**: điền **URL Chính sách quyền riêng tư**, **URL Điều khoản dịch vụ** (lấy link web bất kỳ/của mình), **Hạng mục** = "Doanh nghiệp và Trang" → **Lưu thay đổi** [12:04–13:00] (frame 030–031). Màn hình hiện các trường: ID ứng dụng, Khoá bí mật của ứng dụng, Tên hiển thị, Vùng tên, Miền ứng dụng, Email liên hệ, URL Chính sách quyền riêng tư, URL Điều khoản dịch vụ, Xoá dữ liệu người dùng, Biểu tượng ứng dụng (1024 x 1024), Hạng mục, "Business portfolio — Xác minh doanh nghiệp".
5. Nhấn **đẩy lên chính thức** (công tắc **Chế độ của ứng dụng: Phát triển → Chính thức**) [13:20–13:37].
6. **Thêm sản phẩm** → chọn **API Tiếp thị** (**Thiết lập**) [13:42–14:06] (frame 032: lưới sản phẩm Messenger, Instagram, WhatsApp, API Tiếp thị, App Events, Audience Network, Commerce, Fundraisers, Jobs, Thanh toán trên web, Webhooks, Đăng nhập bằng Facebook cho doanh nghiệp…).
7. Vào mục **Công cụ** của API Tiếp thị → **tích vào các quyền** (theo giảng viên: quyền quản trị, quyền đọc, lấy thông tin — ⚠ tên quyền không đọc được trên màn hình ở đoạn này; DMT Bài 43 ghi `ads_management`, `ads_read`, `read_insights`) → **Lấy mã**; mã chính là **token tài khoản** [14:06–14:28].
8. Vào sheet **TKQC**: điền **ID tài khoản quảng cáo**, dán **token**, `status` = `on`; có bao nhiêu TKQC đang quản trị thì điền hết bấy nhiêu hàng [14:28–15:23]. Giảng viên nhắc: để **tự động tắt quảng cáo** thì nick phải có **quyền admin** với TKQC (bật/tắt, cancel…) [14:56–15:11]. Dữ liệu trong sheet demo có 2 hàng (frame 033).
9. Giảng viên nhắc app **phải được tạo bằng nick đang cầm TKQC**, tạo trên nick/app khác thì "không lấy được" [13:10–13:20, 14:40–14:52].

## 8. Credential cần thay khi nhập template [15:53–16:43] (frame 034–036)

- **Telegram:** thêm **credential mới** cho các node Telegram (`Send a text message`, `Send a text message1`) [15:59–16:07]. Node `Send a text message1` (frame 035) có **Operation** `Send Message`, **Chat ID** `{{ $('Webhook Start Check').item.json.body.id_channel_telegram }}`, Text nối nội dung cuối "… => tắt tính năng quản lý Ads trên tài khoản này -> status: off (trên sheet) -> vui lòng sửa lỗi {{ $json.api_message }} và thay đổi status: on của TKQC {{ $('Webhook Start Check').item.json.body.id_tkqc }} để kích hoạt lại tính năng này." (đầu câu bị cuộn khuất ⚠).
- **AI:** thêm credential **OpenAI** hoặc **Gemini**. Nếu muốn **Gemini là chính** thì đổi thứ tự hai Chat Model và nối sang Gemini; dùng ChatGPT làm chính thì chuyển lên trên [16:07–16:35]. Trên canvas (frame 044): sub-node `Gemini`, `Open AI`, `Add-dulieu`, `Structured Output Parser1` cùng nối vào `AI Agent Mess` và `AI Agent Web`.
- Nhớ **điền thông tin credential (Create Assets/credential)** của AI [16:35–16:41].

## 9. Cấu trúc workflow [31:28–34:17, theo canvas] (frame 044, 095–097)

Canvas có 4 cụm (tất cả nằm trong một workflow):

1. **Cụm khởi chạy:** `Schedule Trigger` (lúc demo ở trạng thái **Deactivated**) + `Start` (chạy tay) → `info` → `Get row(s) in sheet` → `Loop Over Items` → `Start Check` (HTTP Request gọi `api_Start_Check`) → `Wait` → quay lại loop. Theo giảng viên, cụm này **lấy các TKQC kèm token rồi lặp từng cái một**; mỗi TKQC gửi sang workflow `Webhook Start Check` [31:38–31:54].
2. **Cụm kiểm tra TKQC/campaign:** `Webhook Start Check` → `data_campaign` (HTTP lấy campaign của TKQC) → nhánh thành công: `code_data_campaign` → `status_campaign` → `If` → `Loop Over Items1` → `Check Camp ID` (gọi `api_check_Camp_ID`) → `Wait1`. Nhánh lỗi: `Code in JavaScript` → `Update row in sheet` (đổi `status` = off) → `Send a text message1` (đang **Deactivated**) [31:54–32:08, 30:15–30:46]. Theo giảng viên đây là bước "check xem TKQC đó chạy không" rồi check **từng Campaign ID** [31:58–32:11].
3. **Cụm kiểm tra campaign + AI:** `Webhook check Camp ID` → `value_purchase` (Edit Fields tạo `value_total_mess_purchase`, `value_total_web_purchase`) → `Switch1` → các `Switch` con → `data_campaign_mess` / `data_campaign_web` (HTTP Insights) → `code_data_campaign_mess` / `code_data_campaign_web` → `Tổng chỉ số mess Camp ID` / `Tổng chỉ số chuyển đổi Camp ID` → **`AI Agent Mess`** / **`AI Agent Web`** → `If2` / `If1` → `PAUSED-AI` (**Deactivated**). Nhánh rule x2 đi thẳng đến node `PAUSED` (**Deactivated**) [32:08–34:12].
4. **Cụm phụ:** `Webhook-add` → `product_name` → `Lọc theo tên chiến dịch` (HTTP) → `code_data_campaign2` → `Tổng chỉ số mess Camp ID1` → `Doanh thu thực tế trên QLBH1` (Google Sheets) → `Switch7` → `Switch8`/`Switch9` → các `Edit Fields`; đây là **tool `Add-dulieu`** cho AI. Cuối cùng `Webhook-PAUSED` → `PAUSED Ads - Camp_ID` (**Deactivated**) → `Send a text message` (tắt campaign thật + báo Telegram) [29:57–30:12, 33:43–34:12] (frame 063–066).

### 9.1 Phân luồng theo mục tiêu tối ưu [32:08–32:38] (frame 098)

- Node `Switch1` (Mode **Rules**) so `{{ $('Webhook check Camp ID').item.json.body.optimization_goal }}` **is equal to** lần lượt `REPLIES` → nhánh Mess; `OFFSITE_CONVERSIONS` → nhánh web/chuyển đổi; `Unknown Optimization Goal` → trường hợp đặc biệt.
- Theo giảng viên, nhánh thứ ba (chữ "optimize") là trường hợp **chạy quảng cáo chuyển đổi nhưng đích đến là tin nhắn** — "ai chạy nhiều mới biết"; template **đã xử lý sẵn** [32:15–32:38].

### 9.2 Rule chi phí và "x2" [20:12–20:34, 32:44–33:30] (frame 099)

- Node `Switch3` (nhánh Mess; `Switch` thứ hai tương tự cho web) có 3 rule trên `{{ $json.value_total_mess_purchase }}`: **is greater than** `{{ $('Webhook check Camp ID').item.json.body.mess * 2 }}`; **is greater than** `{{ $('Webhook check Camp ID').item.json.body.mess * ($('Webhook check Camp ID').item.json.body.gioihan / 100) }}` (kết quả xem trước `120000` với `mess`=100000); **is less than** cùng biểu thức đó.
- Theo giảng viên: nếu **chi phí/đơn gấp đôi mức tối đa** cho một chuyển đổi → **tắt campaign ngay**; nếu **> 120% giới hạn đặt từ đầu** → lấy dữ liệu campaign trong 3 (hoặc 7) ngày, tổng hợp → AI phân tích → `PAUSED` hoặc `ACTIVE`; `ACTIVE` thì chạy tiếp [20:15–20:34, 32:44–34:12].
- ⚠ Giảng viên nói "gấp đôi chi phí tối đa" nhưng biểu thức trên màn hình dùng `mess * 2` (= 200.000 với demo), tức gấp đôi **mức rule gốc**, không phải gấp đôi mức đã nhân 120%. Với nhánh web, biểu thức tương ứng dùng `chuyendoi` [INFERENCE: không có frame của Switch nhánh web].

## 10. Node HTTP lấy chỉ số từ Graph API [27:30–27:48, 33:22–33:36] (frame 076, 100)

- Node `data_campaign_web` / `data_campaign_mess`: **Method** `GET`, **Authentication** `None`, **Send Query Parameters/Headers/Body** đều tắt (tham số và token nằm trực tiếp trong **URL**).
- URL nguyên văn phần nhìn thấy: `https://graph.facebook.com/v20.0/<campaign_id>/insights?fields=…inline_link_click,cost_per_inline_post_engagement,dda_results,purchase_roas&level=campaign&breakdowns=&limit=2000&date=today&date_preset={{ $('Webhook check Camp ID').item.json.body.date_preset }}&time_increment=1&date_start=today` (đầu danh sách `fields` bị cuộn khuất; phần token không chép).
- Kết quả trả về (frame 076) gồm các trường: `date_start`, `account_name`, `campaign_name`, `campaign_id`, `objective` (`OUTCOME_SALES`), `optimization_goal` (`OFFSITE_CONVERSIONS`), `reach`, `impressions`, `frequency`, `spend`, `clicks`, `website_ctr`, `website_purchase_roas`, `cpc`, `ctr`, `cpm`, `cpp`, `action_values`… (nhiều `action_type` như `onsite_web_app_purchase`, `onsite_web_app_add_to_cart`, `onsite_web_initiate_checkout`, `add_payment_info`, `omni_initiated_checkout`).
- `time_increment=1` → mỗi ngày một dòng; trong demo `last_3d` ra 3 ngày (11–13/12/2025) [27:30–27:55].

## 11. Node `Tổng chỉ số …`, `product_name`, `Add-dulieu` [23:09–27:15] (frame 061–075)

- Node `Tổng chỉ số chuyển đổi Camp ID` gộp insights thành các trường (frame 052): `campaign_id`, `campaign_name`, `account_name`, `spend`, nhiều `actions_*`, `cost_per_meta_purchase_overall`, `cost_per_web_purchase_overall`, `total_items`, `daily_report_text` (mỗi ngày: "Ngày 2025-12-11: Chi tiêu = …, Omni purchase = …, Web purchase = …, Pixel purchase = …, Đơn qua inbox (order_created_v2) = …, Tổng kết nối inbox = …"), `summary_report_text`.
- **Tool `Add-dulieu`** (HTTP Request Tool, Method gọi `api_Add_dulieu`, **Send Body** bật, **Body Content Type** JSON, **Specify Body** `Using Fields Below`) có 3 trường body: `campaign_name`, `id_tkqc`, `token`, mỗi trường nối `{{ $('Webhook check Camp ID').first().json.body.<field> }}` [22:04–22:20, 23:09–23:35].
- **Lỗi demo:** khi chạy tool, n8n báo "Paired item data for item from node 'Tổng chỉ số chuyển đổi Camp ID' is unavailable. Ensure 'Tổng chỉ số chuyển đổi Camp ID' is providing the required output" kèm gợi ý "use .first(), .last() or .all()[index] instead of .item" [21:36–22:20] (frame 054–060). Theo giảng viên: khi template tải về chạy được thì không sao; nếu báo lỗi thì thay **`item` → `first`** trong biểu thức (trước là `.item`, đổi thành `.first()`) rồi chạy lại [22:30–23:09, 29:44–29:52].
- **Quy tắc đặt tên campaign** [23:33–26:30] (frame 068): tên campaign đang chạy **phải chứa tên/mã sản phẩm**; node `product_name` (Edit Fields, trường `product`) tách tên bằng biểu thức dạng `{{ $json.body.campaign_name.split("_")[n] }}`. Trên màn hình, ví dụ `{{ $json.body.campaign_name.split("_")[3] }}` trả `CV` với tên dạng `BOF_<sản phẩm>_…_CV_<campaign_id>`; tên SP nằm ở **dấu `_` thứ 2** (phần tử `[1]`) [25:01–25:35, ⚠ `[1]` suy từ lời giảng và kết quả `Easychair` ở frame 071]. Giảng viên: tách bằng `_`, `-`, `:` tuỳ người miễn có quy tắc [25:22–25:43].
- Khi tách được SP (ví dụ **Easychair**), hệ thống **lọc tất cả campaign đang chạy sản phẩm đó**, tổng hợp số liệu **ngày hôm nay** + **doanh thu thực tế** trên sheet để AI xử lý tiếp [24:06–24:31, 25:56–26:22].
- Node Google Sheets `Doanh thu thực tế trên QLBH1`: **Resource** `Sheet Within Document`, **Operation** `Get Row(s)`, **Document** (From list) tên "Doanh thu", **Sheet** `Trang tính1`; **Filters**: cột `product` = `{{ $('product_name').first().json.product }}`; cột `time` = `{{$now.format('dd/MM/yyyy')}}`; **Combine Filters** `AND` [26:22–26:46] (frame 071). Kết quả ví dụ: `row_number` 2, `time` `14/12/2025`, `product` `Easychair`, `number_order` 12, `total_money` 80000000.
- Node `Switch7` + các `Edit Fields` chỉ để trả kết quả (`ketqua`) cho AI, "để người dùng dễ control và sửa" [26:51–27:03] (frame 073–074). Giảng viên nhấn mạnh phần đổ dữ liệu từ QLBH vào sheet **người dùng phải tự làm** [26:36–26:44].

## 12. AI Agent: cấu hình và prompt [21:03–21:32, 27:57–28:45] (frame 052–053, 078–082)

- Node `AI Agent Web` (Tools Agent): **Source for Prompt (User Message)** `Define below`; **Prompt (User Message)** nguyên văn: `Phân tích và đưa ra đề xuất giúp tôi.`; bật **Require Specific Output Format** (nối `Structured Output Parser1`); bật **Enable Fallback Model** (màn hình hiện "Chat Model *Fallback Model*" nối OpenAI/Gemini); **Options → System Message** là prompt dài bên dưới [28:07–28:20, 27:57–28:12].
- **System Message** (nguyên văn rút gọn các biến, frame 052–053):
  - `# VAI TRÒ` — "Bạn là chuyên gia tối ưu quảng cáo Facebook Ads (Media Buyer) với 10 năm kinh nghiệm. Nhiệm vụ của bạn là phân tích hiệu quả chiến dịch và đưa ra quyết định "ACTIVE" hoặc "PAUSED" dựa trên dữ liệu và quy tắc nghiêm ngặt."
  - `# DỮ LIỆU ĐẦU VÀO` — `## 1. Thông tin chiến dịch`: Tên chiến dịch (`body.campaign_name`), Mục tiêu (Objective) (`body.objective`), Sự kiện tối ưu (Optimization Goal) (`body.optimization_goal`) "(Mua hàng trên Web)".
  - `## 2. Quy tắc đánh giá (KPIs Target)`: "Ngưỡng CPA Mục tiêu (Web Purchase): `body.chuyendoi`"; "Dung sai cho phép (Tolerance): 120% (Tức là CPA max chấp nhận được)"; "Ngưỡng CPA phụ (Messaging - chỉ tham khảo): `body.mess`"; "*LƯU Ý QUAN TRỌNG: Vì mục tiêu chiến dịch là OFFSITE_CONVERSIONS, hãy ưu tiên tuyệt đối chỉ số Cost/đơn Web để ra quyết định.*"
  - `## 3. Hiệu quả hôm nay (Current Day)`: Chi tiêu (`body.spend`); Cost/đơn Web (CPA Web) = `spend / total_web_purchase`; Cost/đơn Meta (CPA Mess) = `spend / total_mess_purchase`.
  - `## 4. Hiệu quả 7 ngày qua (7-Day Context)`: Trung bình Cost/đơn Web `{{ $json.cost_per_web_purchase_overall }}`; Chi tiêu `{{ $json.spend }}`; Xu hướng 7 ngày gần nhất `{{ $json.daily_report_text }}`.
  - `## 5. Dữ liệu bổ sung từ quản lý bán hàng và các chiến dịch chạy cùng sản phẩm`: lấy từ kết quả `ketqua` của tool `Add-dulieu`; chứa thông tin các chiến dịch khác cùng sản phẩm + số đơn và doanh thu thực tế trong phần mềm QUẢN LÝ BÁN HÀNG.
  - `# LOGIC RA QUYẾT ĐỊNH (DECISION MATRIX)`: **Bước 1 (Data sufficiency)** — nếu Chi tiêu hôm nay < CPA Mục tiêu × `gioihan`% → chưa đủ dữ liệu → GIỮ NGUYÊN (ACTIVE); ngược lại sang Bước 2. **Bước 2 (Primary check)** — "Tính % chênh lệch = (CPA Web Hôm nay / CPA Mục tiêu) × 100"; CPA Web ≤ `chuyendoi × (gioihan/100)` VND → Tốt → ACTIVE; > → Tệ → sang Bước 3. **Bước 3 (Context check)** — CPA hôm nay Tệ NHƯNG trung bình 7 ngày rất tốt (< `chuyendoi`) → ACTIVE ("có thể là biến động nhất thời"); CPA hôm nay Tệ VÀ trung bình 7 ngày cũng Tệ (> `chuyendoi`) → PAUSED ("chiến dịch đang fail toàn tập"); kết hợp dữ liệu `ketqua` từ `Add-dulieu` để phân tích doanh thu thực tế.
  - `# YÊU CẦU ĐẦU RA (OUTPUT FORMAT)`: "Trả về kết quả dưới dạng JSON: { "status": "PAUSED" hoặc "ACTIVE", "reason": "Giải thích ngắn gọn 1 câu tại sao đưa ra quyết định này dựa trên số liệu.", "analysis": "Phân tích chi tiết (ví dụ: CPA hôm nay cao gấp X lần mục tiêu, xu hướng 7 ngày cũng vượt ngưỡng...)" }".
- **Kết quả mẫu** (frame 053 và 082, dữ liệu demo): Chi tiêu hôm nay 405.114; Cost/đơn Web = `Infinity` (0 đơn web); trung bình 7 ngày 665.366; ngưỡng 120000 và 144000 (=120000×120%) → AI trả `status` `PAUSED`, `reason` "CPA Web hôm nay vô hạn do 0 chuyển đổi và trung bình 7 ngày (665,366đ) vượt xa mục tiêu 120,000đ -> tạm dừng chiến dịch." và `analysis` chia 3 bước, ghi chú về doanh thu 80.000.000đ của sản phẩm trên hệ thống bán hàng (nghi ngờ do tracking/attribution) [28:07–28:20, 28:46].
- Theo giảng viên, kết quả trả về dạng **Pause / Active**: Pause = dừng, Active = tiếp tục [28:07–28:15]; nếu dùng model nào chính thì nối model đó vào Agent [28:19–28:29].
- Sau Agent: `If2`/`If1` kiểm tra `status`; **PAUSED** → node `PAUSED-AI` (HTTP **POST** tới `{{ $('Webhook check Camp ID').item.json.body.api_PAUSED_campaign }}`, **Send Body** bật, JSON, trường `campaign_id`, `token`, `id_channel_telegram`, `message`) rồi sang `Webhook-PAUSED` để **tắt campaign** và báo Telegram [28:29–28:54, 29:57–30:12] (frame 083–086). Trường `message` mở bằng "Hệ thống tự động tắt quảng cáo Facebook." kèm `TKQC: {{ $('Webhook check Camp ID').first().json.body.account_name }}`… (phần sau bị cuộn khuất ⚠).
- Cả `PAUSED` và `PAUSED-AI` đang **Deactivated** ("This node is disabled, and will simply pass the input through") để test không tắt thật; khi cấu hình xong thì **bật lại** [29:00–29:34, 29:52–30:03].

## 13. Demo chạy thử [17:46–23:09, 29:34–30:14] (frame 041–062)

- Bật workflow (công tắc **Active**) rồi chạy từng node; vì một số node báo lỗi chưa cho hoạt động nên giảng viên **tắt rồi kích hoạt lại** [17:54–18:50].
- Chạy `Start` → `info` → `Get row(s) in sheet` → loop → `Start Check` → `Wait`: dữ liệu chuyển sang workflow nhận; xem trong tab **Executions** (lịch sử) thấy lần chạy nền kèm các node đã chạy [18:56–19:35] (frame 045–047).
- Ở phần kiểm tra, "nó chạy thật" (đang gọi API thật) nên giảng viên dừng lại; node chạy từng cái, **check ID → check campaign** theo điều kiện đã tính sẵn [19:33–20:12].
- Lấy một dữ liệu mẫu từ lịch sử chạy (copy) rồi "ghim" vào node để test nhánh AI mà không gọi lại API [20:41–21:03, 23:14–23:30] (frame 057–064).
- Ghi chú: với dữ liệu thực tế, ở các node cần khi test thì **kéo dữ liệu vào hoặc đổi `item` thành `first`** [29:44–29:52].

## 14. Lịch chạy, Wait và vận hành [30:15–31:24, 34:30–35:02] (frame 088–093, 104)

- **Token lỗi:** nhánh báo lỗi đầu workflow kiểm tra token nào không dùng được → đặt `status` = off trên sheet và **báo Telegram** "một cái lỗi" kèm lý do; để tránh request liên tục thì sửa lại token rồi chuyển `status` = on [30:15–30:46] (frame 089–091).
- Sau khi xong hết, **kích hoạt** workflow (lúc demo node Telegram còn đỏ vì chưa thêm credential) [30:46–31:04].
- **Schedule Trigger:** **Trigger Interval** `Minutes`, **Minutes Between Triggers** `20` ("Must be in range 1-59"). Theo giảng viên nên đặt **20–30 phút** (hoặc 10–20 phút) một lần, không nên 1–2 phút vì "chạy cũng chẳng để làm gì" [31:04–31:24] (frame 093).
- **Node `Wait`:** **Resume** `After Time Interval`, **Wait Amount** `5,00`, **Wait Unit** `Seconds` (frame 104). Giảng viên khuyên để **5–10–30 giây** giữa các lần lặp để API không bị kéo dồn, tránh lỗi hay quá tải [34:30–34:52].
- Nhiều TKQC thì **điền hết vào sheet TKQC**; đổ dữ liệu doanh thu thực tế hằng ngày, workflow sẽ kiểm tra **trong ngày** [34:52–35:07].

## 15. Link phụ cuối bài [35:08–35:51]

- Giảng viên gợi ý ai chưa có host n8n thì đăng ký ở link trên trang bài và dùng **mã `N8NVN` giảm 30%** (bên hosting khác, không phải của giảng viên) [35:08–35:26] (khớp trang chữ trong [00-trang-bai-hoc](00-trang-bai-hoc.md)).
- Ai chưa biết n8n: học **khoá n8n cơ bản miễn phí** (tìm trên Google, bấm đăng ký học) [35:26–35:50] (frame 107–109).

## 16. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Template "chạy trên API chính thống của Facebook", lấy chỉ số bằng Graph API `…/{campaign_id}/insights` với `level=campaign`, `time_increment=1`, `limit=2000` [01:06, 27:30] | Insights API: edge `/<id>/insights`; tham số `level` (`ad, adset, campaign, account`), `time_increment` (số nguyên 1–90), `limit`, `fields`, `breakdowns` | **Khớp** |
| `date_preset` dùng `today`, `yesterday`, `last_3d`, `last_7d` [07:44–08:19, sticky note] | Enum `date_preset` gồm `today, yesterday, … last_3d, last_7d, last_14d, last_28d, last_30d …`; mặc định `last_30d`; "ignored if `time_range` or `time_ranges` is specified" | **Khớp**; **Bổ sung**: nếu sau này thêm `time_range` thì `date_preset` bị bỏ qua |
| URL có thêm `date=today` và `date_start=today` [33:22 frame 076] | Bảng tham số Insights **không có** tham số tên `date` hay `date_start` (chỉ có `date_preset`, `time_range`, `time_ranges`, `time_increment`) | **Lệch** [INFERENCE: hai tham số này không có tác dụng; kết quả ngày thực tế do `date_preset`] |
| Gọi Graph API phiên bản **v20.0** (URL trên màn hình) | Ví dụ trong tài liệu Insights/Campaign dùng `v25.0`; trang token dài hạn ghi "Latest Graph API Version: v26.0" | **Outdate** — nên cập nhật phiên bản và kiểm tra changelog [INFERENCE: v20.0 còn chạy hay không phụ thuộc lịch ngừng hỗ trợ của Meta, không kiểm chứng trong phiên này] |
| Tắt campaign bằng `PAUSED`, chiến dịch trả về "Pause/Active" [28:07–30:12] | Ad Campaign: `status` ∈ `ACTIVE, PAUSED, DELETED, ARCHIVED`; cập nhật bằng POST `/{campaign_id}`; khi `PAUSED`, các ad set/ad con ở trạng thái hiệu lực `CAMPAIGN_PAUSED` | **Khớp** về trạng thái; request tắt thật nằm trong node `PAUSED Ads - Camp_ID` (Deactivated, không xem được nội dung) → phần endpoint/body **Không đối chiếu được** |
| Cần nick **admin TKQC** và tạo app trên chính nick đó, tạo app khác thì "không lấy được" [13:10, 14:56] | Authorization: app có vai trò Admin/Developer/Tester; "App admins or developers can make API calls on behalf of ad account admins"; để đọc/quản lý quảng cáo cần quyền `ads_management` (ví dụ dùng cho TKQC của chính mình); `ads_read` chỉ để đọc báo cáo | **Bổ sung**: điều kiện thực là *vai trò trên app* + *quyền `ads_management`/`ads_read`* + *người cấp token có quyền trên TKQC*; không nhất thiết "cùng một nick" |
| App ở chế độ **Chính thức** + thêm **API Tiếp thị**, chỉ lấy token qua **Công cụ → Lấy mã** [13:20–14:28] | Authorization: Marketing API Access Tier mặc định **Limited access**, "Heavily rate-limited per ad account. For development only. Not for production apps running for live advertisers"; nâng **Full access** cần App Review (≥500 call trong 15 ngày, lỗi <15% trong 500 call gần nhất); tên cũ "Standard/Advanced Access" đã đổi thành "Limited/Full" | **Bổ sung/Outdate thuật ngữ**: dùng cho TKQC của chính mình thì hợp lý; chạy cho nhiều khách hàng/đại lý quy mô thật cần Full access |
| Token sinh ra từ nick cá nhân; hết hạn → sheet `status` off + báo Telegram [30:20–30:46] (không nói thời hạn) | Token người dùng ngắn hạn hết hạn trong vài giờ; **long-lived User token ≈ 60 ngày** ("If no requests are made, the token will expire after about 60 days"); Page token dài hạn không có ngày hết hạn | **Bổ sung**: bài không nêu hạn; token lấy ở Công cụ phải được theo dõi hạn ~60 ngày (đối chiếu [DMT Bài 43](../../dmt-automation-va-ai-nang-cao/notes/bai-43-huong-dan-lay-token-facebook-voi-api-tiep-thi.md)); cơ chế "status off + Telegram" của template là cách xử lý hợp lý |
| Lịch 10–20/20–30 phút, `Wait` 5–30 s "để API không bị kéo dồn" [31:04, 34:30] | Rate Limits: Ads Insights (Standard Access): `Calls within one hour = 600 + 400 * Number of Active ads - 0.001 * User Errors`; Ads Management (Standard Access): `300 + 40 * Number of Active ads`; best practice: "Spread out queries evenly", "When the limit has been reached, stop making API calls" | **Khớp** (hướng giãn cách/giảm tần suất). **Bổ sung**: hạn mức tính **theo TKQC** và theo số ad đang chạy; tài liệu dùng nhãn "Standard/Advanced Access" cũ |
| Schedule Trigger **Minutes Between Triggers** = 20; bật "Active" [31:04–31:24] | n8n Schedule Trigger: Trigger Interval `Minutes`, "Minutes Between Triggers"; workflow phải **save và publish**; từ n8n 2.45.0 Seconds/Minutes chạy đều đặn tính từ lúc publish (không bám mốc đồng hồ) | **Khớp**; **Bổ sung/Outdate giao diện**: tài liệu mới dùng thuật ngữ *publish* (video dùng công tắc "Active") |
| Node `Wait`: `After Time Interval`, `5` giây [34:30] | n8n Wait: Resume `After Time Interval`, Wait Amount + Wait Unit; "For wait times less than 65 seconds, the workflow doesn't offload execution data to the database" | **Khớp**; **Bổ sung**: ≥65 s thì execution được offload xuống DB |
| 4 URL webhook riêng từng người, path random [04:49–05:05] | n8n Webhook: có **Test URL** và **Production URL** (production đăng ký khi publish); Path mặc định là chuỗi ngẫu nhiên; hỗ trợ xác thực Basic/Header/JWT/n8n User Auth và **IP(s) Allowlist** | **Khớp**; **Bổ sung**: webhook trong `info` là URL production nên workflow phải publish; nên bật Header Auth/IP allowlist vì URL gọi `POST` không xác thực (template không thấy cấu hình auth) |
| AI Agent: System Message + Prompt `Define below` + Output Parser + Fallback Model + tool `Add-dulieu` [27:57–28:45] | n8n Tools Agent: `Prompt` (`Take from previous node automatically` / `Define below`); `Require Specific Output Format` yêu cầu output parser (Auto-fixing / Item List / Structured); **System Message** để hướng dẫn agent; AI Agent cần ≥1 tool sub-node; HTTP Request là tool được hỗ trợ | **Khớp**. Tính năng **Enable Fallback Model** **Không đối chiếu được** (trang AI Agent/Tools Agent đã đọc không nêu) |
| Lỗi `Paired item data … unavailable` → đổi `.item` thành `.first()` [22:30–23:09] | Thông báo lỗi trên màn hình của chính n8n gợi ý "use .first(), .last() or .all()[index] instead of .item" | **Khớp** (hướng dẫn nằm ngay trong thông báo lỗi) |
| Dữ liệu doanh thu phải tự đổ từ QLBH vào sheet, template không tự nối [17:03–17:43] | — (quy ước của giảng viên) | Không đối chiếu được |

Nguồn:
- [Meta — Ad Account Insights](https://developers.facebook.com/docs/marketing-api/reference/ad-account/insights/)
- [Meta — Ad Campaign Group (Campaign)](https://developers.facebook.com/docs/marketing-api/reference/ad-campaign-group/)
- [Meta — Marketing API Authorization](https://developers.facebook.com/docs/marketing-api/overview/authorization)
- [Meta — Graph API Rate Limits](https://developers.facebook.com/docs/graph-api/overview/rate-limiting/)
- [Meta — Long-lived access tokens](https://developers.facebook.com/docs/facebook-login/guides/access-tokens/get-long-lived)
- [n8n — AI Agent](https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.agent/)
- [n8n — Tools Agent](https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.agent/tools-agent/)
- [n8n — Schedule Trigger](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.scheduletrigger/)
- [n8n — Wait](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.wait/)
- [n8n — Webhook](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/)

## 17. Nội dung xác nhận hoặc bổ sung từ màn hình

- Tên workflow gốc, sticky note, tên node, tên field `info` (`mess`, `chuyendoi`, `gioihan`, `id_channel_telegram`, `date_preset`, `api_PAUSED_campaign`, `api_Start_Check`, `api_check_Camp_ID`, `api_Add_dulieu`), tên cột sheet (`ID TKQC`, `Token`, `status`; `time`, `product`, `number_order`, `total_money`), cấu hình `Switch1`/`Switch3`, Schedule `20` phút, `Wait` `5` giây, System Message của AI Agent và JSON đầu ra chỉ có trên màn hình, không có trong transcript.
- **Lời giảng vs màn hình:** giảng viên nói demo `date_preset` = 7 ngày [07:52] nhưng các cảnh sau chạy `last_3d` (lấy 3 ngày: 11–13/12/2025) [27:30–27:55]; rule x2 dùng `mess * 2` chứ không phải mức đã × 120% (xem mục 9.2).
- Trường `message` của node `PAUSED-AI` và `Send a text message1` bị cuộn khuất phần sau; nội dung đầy đủ tin Telegram không đọc hết được ⚠.
- Không có khung hình rõ cho bước **Công cụ → Lấy mã → tích quyền** (14:00–15:30 chỉ thấy Google Sheet) nên tên 3 quyền lấy theo DMT Bài 43, không phải từ video này ⚠.
- **Không chép (thông tin nhạy cảm):** link tải zip cá nhân và ID đơn hàng/email nhập vào Messenger; **access token** (hiện ở sheet TKQC, node `PAUSED-AI`, node `Add-dulieu`, webhook body), **ID tài khoản quảng cáo**, **campaign_id**, tên tài khoản quảng cáo và tên chiến dịch thật, **ID kênh/nhóm Telegram**, **host + path webhook n8n**, Workflow ID/URL n8n, **email credential Google Sheets**, email liên hệ app, ID app/khoá bí mật app (đang ẩn), IP/header của request webhook, tên/ảnh tài khoản Facebook đang đăng nhập. Mốc ~1 giây cửa sổ Bandicam đầu/cuối video — bỏ qua.

## 18. Điểm đã xác minh / cần xem lại

- ASR: "đào tấm n/N88N/8n" = n8n; "webhub/webhub status check" = webhook / `Webhook Start Check`; "Pau/Pao/Power/Xtip/DX tip" = `PAUSED`/`ACTIVE`; "Sheet/seed" = sheet; "SID/S-A-I" = tên app demo ⚠; "cái mét/MET" = field `mess`; "doanh thu thực tế" = tab Doanh thu; "tốc kèn/token" = token; "API trịnh thống" = API chính thống; "Create Assets" ⚠ = credential; "lốp từng vào một" = loop từng cái một; "đào tấm n seo hot" = host n8n; "PageNotice/noity.edu" = Page noti / noti.edu.vn.
- Kiểm tra số học [INFERENCE]: 5.322.928 / 8 đơn web = 665.366 ✓ (`cost_per_web_purchase_overall`); 5.322.928 / 5 = 1.064.585,6 ✓ (`cost_per_meta_purchase_overall`); 1.550.151 + 1.845.389 + 1.927.388 = 5.322.928 ✓ (tổng chi tiêu 3 ngày = `spend`); 120.000 × 1,2 = 144.000 ✓.
- ⚠ **Rủi ro vận hành:** `PAUSED`/`PAUSED-AI` chỉ được bật sau khi test; tắt campaign tự động dựa trên AI + dữ liệu doanh thu do người dùng tự đổ — số 0 đơn web/`Infinity` ở demo cho thấy sai tracking có thể dẫn tới tắt nhầm [INFERENCE].
- ⚠ **Bảo mật:** token đang lưu **dạng chữ trơn** trong Google Sheet và đi qua body webhook/URL HTTP (Authentication `None`); URL webhook không thấy xác thực; token hiện đầy đủ trên video — nếu là token thật nên thu hồi (đổi mật khẩu/gỡ app) [INFERENCE].
- ⚠ URL Insights dùng phiên bản **v20.0** và có 2 tham số không có trong tài liệu (`date`, `date_start`).
- ⚠ Chưa rõ node `Check Camp ID`/`Start Check` gửi những field nào trong body (chỉ thấy `campaign_name`, `id_tkqc`, `token`, `webhookUrl` ở `Webhook-add`).
- ⚠ Tên quyền khi lấy token (14:06–14:28) và nội dung request của `PAUSED Ads - Camp_ID` không thấy được trên màn hình.
- ⚠ Template bán sẵn **không hỗ trợ sau mua**; theo giảng viên [22:05–23:09] nếu node báo lỗi khi chạy từ template thì người dùng tự sửa `item` → `first`.
