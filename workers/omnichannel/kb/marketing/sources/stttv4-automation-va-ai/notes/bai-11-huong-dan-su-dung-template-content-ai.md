# Bài 11 — STTTv4: Hướng dẫn sử dụng Template Content AI

> Nguồn: `videos/Bài 11 STTTv4 – Hướng dẫn sử dụng Template Content AI.mp4` (14:46). Transcript: `transcripts/bai-11.md`. Ảnh màn hình: `frames/bai-11/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ hoặc màn hình không đọc được, cần tua lại video kiểm tra.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của công cụ (Smax, Google Sheets, Meta, Google Gemini) hoặc quy định pháp luật, **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: buổi **Zoom Content AI (~3 tiếng)** — xem [Bài 10](bai-10-zoom-content-ai.md); [Bài 09](bai-09-tracking-van-de-trong-du-lieu-hoi-thoai.md) (AI tracking vấn đề vào thuộc tính `vandequantam`, rồi đẩy sang template). Bài này là phần **xuất dữ liệu vấn đề khách quan tâm ra Google Sheet bằng keyword**.

## 1. Tóm tắt

- Mục tiêu: hướng dẫn **dùng template** để xuất **vấn đề khách hàng quan tâm trên Messenger** ra **Google Sheet** làm dữ liệu cho content AI; hôm Zoom giảng viên khô cổ nên quay riêng bài này [00:03–00:19].
- Demo trên **Smax** (tab trình duyệt "SmaxAi", menu **Bot-Auto**). Theo giảng viên: dùng bot/công cụ nào cũng được; nếu công cụ không xuất được dữ liệu thì làm **thủ công**, hoặc ai lười thì chuyển sang công cụ đang demo; **không tranh luận** công cụ nào tốt hơn [00:19–01:07].
- Chỉ cần **2 phần**: trigger **Keyword** và trigger **Facebook Ads**; cả hai **chạy ngầm trên page, không gửi gì cho khách** nên không ảnh hưởng chăm sóc khách [01:16–01:34].
- Smax **chưa có "clone template"** như bản cũ → giảng viên hướng dẫn **tự dựng từng thẻ** (nhân đôi block khi đã có 1 block mẫu) [01:36–01:43].
- Cấu trúc: mỗi **vấn đề** (Màu sắc, Giá bán, Size…) = 1 trigger Keyword → 1 block (Input/Output → Set Attributes → Google Sheet → Go to Block) → block **add-sheet** (ghi Post ID/Page/nội dung bài) hoặc block **boqua** (bỏ qua) [03:43–06:32].
- Thêm 2 trigger đặc biệt: **Mua hàng** (tin của Page chứa "đã lên đơn"/"lên đơn" → đánh dấu khách **đã mua**) và **Click-to-Messenger Ads** (ghi **Ads Id**, trạng thái **chưa mua**) [10:37–14:00].
- Template Google Sheet sẽ được chia sẻ cho người ở lại buổi Zoom đến cuối; link cập nhật sau [14:00–14:30].

## 2. Sơ đồ (dựng lại từ màn hình)

```mermaid
flowchart LR
  K["Trigger Keyword: Màu sắc / Giá bán... (Tin của khách hàng, chứa nội dung)"] --> B1["Block vấn đề: Input/Output, Set Attributes, Google Sheet, Go to Block"]
  B1 --> A["Block add-sheet"]
  A -->|"facebook.post_id = Null"| BQ["Block boqua (trống, dừng luồng)"]
  A -->|"có post_id"| P["Set Attributes linkpost + Google Sheet tab Bài viết"]
  B1 -->|"ghi dòng vấn đề"| GS["Google Sheet (template)"]
  M["Trigger Mua hàng: Tin của Page chứa 'đã lên đơn' / 'lên đơn'"] --> B2["Block Mua hàng-v2: Set Attributes + Google Sheet"]
  B2 -->|"status_order = Đã mua"| GS
  AD["Trigger Click-to-Messenger Ads"] --> B3["Block Dữ liệu Ads-v2: Input/Output, Set Attributes, 2 Google Sheet"]
  B3 -->|"Ads Id, status_order = Chưa mua"| GS
```

## 3. Các bước

### 3.1. Hai trigger cần dùng [01:07–02:30] (frame 001–003)
- Slide mở đầu: "Viết content bằng AI — Người ta viết (prompt → AI) / Tôi viết (Data → prompt → AI)"; chú thích: *Data là dữ liệu hội thoại của khách trên Messenger đã qua xử lý, phân loại* [01:07].
- Trong **Bot-Auto → Kịch bản**, các nhóm trigger hiển thị: General, Ref Link, **Keyword**, Messenger plugin, Bot API, Posts Comment, **Facebook Ads**, LiveChat, Meta Catalog, Gen AI [01:35] (frame 003 khoanh đỏ **Keyword** và **Facebook Ads**).
- Template Keyword đã có sẵn các trigger (tên trên danh sách, frame 004): **Màu sắc, Giá bán, Size, Kích thước, Tư vấn, So sánh, Giảm giá, Phí vận chuyển, Bảo hành đổi trả, Thời gian vận chuyển, Mua hàng** [01:43–02:01; 02:55].
- Theo giảng viên: đây là các **vấn đề khách quan tâm** đã phân tích ở buổi Zoom; người học xem lại buổi Zoom để chọn vấn đề và keyword phù hợp [02:01–02:17].

### 3.2. Cấu trúc một trigger Keyword + block [02:17–03:26] (frame 004)
- Trigger **Màu sắc** ("Sử dụng toàn bộ kênh của nền tảng"): *Messages from customer — Have content* với các keyword (chép từ màn hình): màu, màu này, đen, đỏ, xanh, trắng, vàng, nâu, hồng, tím, lam, cam, màu sắc, màu gì, mầu, mầu sắc [02:12–02:26; 02:55].
- Luồng trên canvas: trigger → block **màu sắc-v2-ads** (Input/Output, Set Attributes, Google Sheet, Go to Block) → block **V2-add-sheet** (Google Sheet, Google Sheet, Go to Block, Set Attributes, Google Sheet) → block **loại** [02:55].
- Theo giảng viên: trong block vấn đề **chỉ thẻ đầu tiên thay đổi** theo vấn đề; các thẻ sau là **cố định** → chỉ làm **1 lần** rồi **clone** (nhân đôi) cho keyword khác [02:34–03:23].

### 3.3. Dựng block "màu sắc" từ đầu [03:26–05:21] (frame 005–011)
Vào **Thư viện block**, tạo nhóm (ví dụ **Content AI**) rồi tạo block. Giảng viên làm chậm để người học **pause/chụp màn hình** và làm theo [03:26–04:14].

Thứ tự thẻ trong block (theo transcript và frame 007): **Input/Output → Set Attributes → Google Sheet → Go to Block** [04:14–04:22; 03:50].

| Thẻ | Cấu hình đọc được trên màn hình |
|---|---|
| Input/Output | Đầu vào thuộc tính: `status_order`; Nếu đầu vào: **Chưa mua** / **Đã mua**; Giá trị mặc định: **Chưa mua** (frame 019) |
| Set Attributes | Bảng dưới |
| Google Sheet | Nền tảng: **GOOGLE Connection** (tài khoản Google đã kết nối); Loại: **Lưu dữ liệu vào sheet**; Spreadsheet: **Tệp có sẵn**; Sheet: **Vấn đề và mua…** (bị cắt) ⚠; tab **Matching Column** (bảng dưới) |
| Go To Block | Dẫn tới block **add-sheet** |

Set Attributes (frame 005, 008):

| Tên thuộc tính | Giá trị |
|---|---|
| (tên bị che) ⚠ | dấu ✔ (ký tự chọn tuỳ ý) |
| `vande` | `Màu sắc` |
| `time` | `[=TIMENOW(timezone "HH:mm:ss DD/MM/YYYY")]` |
| `gioitinh` | `[=GENDER("nam","nữ","khác")]` |

- Dấu ✔: theo giảng viên, bạn thích ký hiệu nào cũng được — mở trang icon Facebook (tab "Full trọn bộ 1001 icon facebook"), copy ký hiệu rồi dán vào ô giá trị; thuộc tính này dùng làm **bảng tổng hợp liên quan vấn đề khách hàng** [04:20–04:48] (frame 009). Thuộc tính được ✔ là thuộc tính mà cột "Màu sắc" của sheet ánh xạ tới (tên bị che) ⚠.

Matching Column của thẻ Google Sheet (frame 010, 011, 029):

| Cột tìm kiếm | Thuộc tính |
|---|---|
| Mess ID | `id` |

| Tên cột (sheet) | Thuộc tính |
|---|---|
| Thời gian | `time` |
| Họ tên | `name` |
| Giới tính | `gioitinh` |
| Mess ID | `id` |
| Màu sắc | (tên thuộc tính bị che — thuộc tính có dấu ✔) ⚠ |
| Trạng thái đơn hàng | `status_order` |

- Hai ô tích: **Cập nhật khi có giá trị khớp** và **Tạo hàng mới khi không khớp giá trị** (đều bật) [05:08] (frame 010).
- Kết nối Google: theo giảng viên, **clone template sheet về Drive của bạn**, bấm **Thêm mới** để kết nối tài khoản Google, dán **ID spreadsheet**, chờ tải rồi chọn đúng sheet **vấn đề** (ghi "vấn đề là mua hàng") [04:55–05:21]. *(ID/link sheet và email tài khoản Google xuất hiện trên màn hình — không chép.)*
- Cuối block: thẻ **Go to Block → add-sheet** [05:21–05:29] (frame 011).

### 3.4. Block add-sheet và block boqua [05:29–06:58] (frame 012–014)
- **add-sheet** có 5 thẻ: Google Sheet, Google Sheet, Go To Block, Set Attributes, Google Sheet [05:29–06:58] (frame 004, 012–013).
- Thẻ Google Sheet đầu: vẫn là sheet vấn đề khách quan tâm, cập nhật thêm **Ads Id, Post ID, Page name** (dành cho người chạy **nhiều page**) [05:37–05:50] — thứ tự/ánh xạ chính xác của 2 thẻ Google Sheet đầu chưa đọc được ⚠.
- **Go To Block có bộ lọc**: Attribute `facebook.post_id` = **Null** → dẫn tới block **boqua**. Theo giảng viên: tin nhắn **không chứa Post ID** thì **bỏ qua**; `boqua` là **block trống**, không thêm gì để luồng dừng [06:09–06:35] (frame 012).
- **Set Attributes**: thuộc tính `linkpost` = `https://www.facebook.com/` + `facebook.post_id` (tạo link bài viết) [06:35–06:52] (ảnh native 06:44). Theo giảng viên: tác dụng của link xem lại buổi Zoom [06:49–06:59].
- **Google Sheet** cuối: Sheet **Bài viết**; Cột tìm kiếm **Post Id** ↔ `facebook.post_id` [06:58] (frame 014):

| Tên cột (sheet "Bài viết") | Thuộc tính |
|---|---|
| Post Id | `facebook.post_id` |
| Page | `facebook.page_name` |
| Nội dung chi tiết bài viết | `facebook.post_content` |
| Link post | `linkpost` |

### 3.5. Tạo trigger Keyword "Màu sắc – demo" [07:01–08:30] (frame 015–018)
1. **Kịch bản → Tạo mới trigger** (dấu +) → chọn **Keywords** trong nhóm Basic của "Facebook Trigger" [07:08–07:22] (frame 015–016; danh sách còn có Messenger Welcome, Messenger Default, Messenger Ref Link, Comment, Messenger Persistent Menu, Gen AI, Facebook Ads: Click to message, Trigger Ads Lead).
2. Form (frame 017):

| Trường | Giá trị |
|---|---|
| Tên Trigger | `Màu sắc - demo` (thêm "demo" để phân biệt) |
| Áp dụng trên các kênh | **Áp dụng trên toàn bộ kênh facebook** (bao nhiêu page cũng áp dụng hết) [07:24–07:43] |
| Chọn loại tin nhắn | **Tin của khách hàng** [07:43] |
| Điều kiện | **Chứa nội dung** (chọn *chứa*, **không** chọn *trùng khớp*) [07:46–07:54] |
| Từ khoá | màu, trắng, đen, vàng, đỏ, xanh, nâu [07:54–08:03] (ví dụ; theo giảng viên cần điền các keyword đã phân tích trong quá trình phân tích vấn đề, xem lại slide [08:03–08:15]) |
| Dẫn tới block | **màu sắc** [08:17–08:27] |

### 3.6. Nhân bản cho vấn đề "Giá bán" [08:30–10:37] (frame 018–024)
1. **Thư viện block** → block **màu sắc** → menu → **Nhân đôi** → đặt tên **giá bán** → Lưu → "Nhân bản Block thành công!" [08:56–09:11] (frame 018–020). Hộp thoại "Một số card thay đổi nhưng chưa lưu" khi đóng: bấm **OK** [09:11] (frame 019).
2. Các block đuôi (add-sheet, boqua…) **làm một lần, không cần nhân lại** — chỉ quan tâm block đầu [09:18–09:26] (frame 021: khối đuôi có Google Sheet, Google Sheet, Go to Block, Set Attributes, Google Sheet).
3. Trong block **giá bán**: sửa `vande` thành `Giá bán` [09:26–09:36].
4. Tạo trigger Keyword tương tự: tên **Giá bán** → "Tin của khách hàng" → *Chứa nội dung* → keyword **giá**, **giá bao nhiêu** (theo màn hình) → dẫn tới block **giá bán** → Lưu ("Đã cập nhật trigger!") [09:40–10:09] (frame 023–024). Trigger demo đặt tên **Giá bán - demo** để phân biệt [10:10–10:16].
5. Vấn đề khác: clone 1 trong 2 block, đổi `vande`/tên rồi làm y hệt [10:19–10:36].

### 3.7. Trigger "Mua hàng" — đánh dấu khách đã mua [10:37–12:59] (frame 026–032)
- Mục đích (theo giảng viên): phân biệt **khách thật đã mua**; thẻ này **tăng độ chính xác của content tạo ra** [10:41–10:57].
- Cơ chế: khi hệ thống quản lý bán hàng **lên đơn** thì **gửi tin nhắn cho khách** báo đã lên đơn; trigger bắt tin **Page gửi** chứa nội dung đó [10:59–11:32].

Form trigger **Mua hàng** (frame 028):

| Trường | Giá trị |
|---|---|
| Tên Trigger | `Mua hàng` |
| Áp dụng trên các kênh | Áp dụng trên toàn bộ kênh facebook |
| Chọn loại tin nhắn | **Tin của Page** |
| Điều kiện 1 | Chứa nội dung: `đã lên đơn` |
| (nối) | **OR** |
| Điều kiện 2 | Chứa nội dung: `lên đơn` |
| Dẫn tới block | **Mua hàng-v2** |

- Theo giảng viên: nội dung keyword **tuỳ theo tin nhắn bạn gửi khách** (ví dụ "em đã lên đơn cho anh chị rồi ạ", hoặc "đơn hàng…") [11:03–11:16].
- Block **Mua hàng-v2** (2 thẻ: Set Attributes, Google Sheet): Set Attributes đặt **Status Order = Đã mua** [12:03–12:11; frame 026]. Thẻ Google Sheet cùng kết nối/Spreadsheet, Sheet **Vấn đề và mua…** ⚠ [11:43–11:53].
- Matching Column (frame 029, 032): Cột tìm kiếm **Mess ID** ↔ `id`; cột **Thời gian**→`time`, **Họ tên**→`name`, **Giới tính**→`gioitinh`, **Mess ID**→`id`, **Ads Id**→`ad_id`, **Trạng thái đơn hàng**→`status_order`, **Post Id**→`facebook.post_id`.
- Kết quả (theo giảng viên): có tin xác nhận mua gửi cho khách → block chạy và **cập nhật vào file template: khách đã mua**, để về sau tạo content chính xác hơn [12:16–12:36].
- Tổng kết loại tin nhắn: trigger vấn đề khách quan tâm → **Tin của khách hàng**; trigger cập nhật mua bán → **Tin của Page** (ASR "tục tết" = "Page") [12:38–12:59].

### 3.8. Trigger Facebook Ads (Click-to-Messenger Ads) [13:01–14:00] (frame 034–037)
- Theo giảng viên: khi có người **bấm quảng cáo** của bạn trên Facebook, trigger **chạy ngầm** [13:04–13:24].
- Form (frame 035):

| Trường | Giá trị |
|---|---|
| Tên Trigger | `Click-to-Messenger Ads` |
| Áp dụng trên các kênh | Áp dụng trên toàn bộ kênh facebook |
| Tuỳ chọn | ☑ **Khi người dùng nhấn vào quảng cáo bất kì** |
| Sau đó trả lời bằng | block **Dữ liệu Ads-v2** |

- Màn hình liệt kê **biến quảng cáo được hỗ trợ**: ID quảng cáo `{{facebook.ad_id}}`, Tên quảng cáo `{{facebook.ad_name}}`, ID nhóm `{{facebook.adset_id}}`, Tên nhóm `{{facebook.adset_name}}`, ID chiến dịch `{{facebook.campaign_id}}`, Tên chiến dịch `{{facebook.campaign_name}}` [13:22].
- Block **Dữ liệu Ads-v2** gồm 4 thẻ: **Input/Output → Set Attributes → Google Sheet → Google Sheet** [13:30–13:49] (frame 035, 037). Theo giảng viên: thẻ Google Sheet **thêm khách đã bấm quảng cáo** vào sheet, trạng thái **chưa mua** [13:40–13:54].
- Thẻ Google Sheet (frame 036): Sheet **Post ID và Ads ID**; Cột tìm kiếm **Ads Id** ↔ `facebook.ad_id`; cập nhật **Post ID và Ad** [13:57–14:10]. Cột còn lại trong ảnh bị cắt ⚠.

### 3.9. Lấy template Google Sheet [14:00–14:30]
- Toàn bộ nằm trong **Spreadsheet template**: người học **clone về Drive** của mình [14:00–14:06].
- Theo giảng viên: link template sẽ chia sẻ; **người ở lại buổi Zoom đến phần cuối** sẽ lấy được; giảng viên sẽ **cập nhật lên** sau khoảng ít phút [14:06–14:30]. Link không có trong video.

## 4. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Trigger Click-to-Messenger Ads lấy `ad_id`, tên/ID quảng cáo, `post_id`… khi người dùng bấm quảng cáo | Meta `messaging_referrals`: callback khi người dùng vào thread từ **m.me link có tham số ref** hoặc **Messenger Conversation Ad**; payload `referral` có `ad_id`, `source: ADS`, `ads_context_data` (`ad_title`, `post_id`, `photo_url`…) | **Khớp hướng**: `ad_id` và `post_id` có trong dữ liệu Meta gửi khi bấm quảng cáo. Các biến `adset_*`, `campaign_*` và tên `facebook.*` là **cách đặt tên của Smax**, tài liệu Meta ở trang này không liệt kê — chưa đối chiếu được |
| Tin khách nhắn đi vào trigger Keyword, ghi họ tên, giới tính, Mess ID, nội dung/link bài viết vào Google Sheet | **Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15** (hiệu lực 01/01/2026): chủ thể dữ liệu có quyền **được biết** về xử lý, **đồng ý/rút lại đồng ý**, yêu cầu **xoá/hạn chế xử lý**; cấm xử lý trái quy định | Họ tên, giới tính, Mess ID, trạng thái mua là **dữ liệu cá nhân**. Nên nêu trong chính sách quyền riêng tư, hạn chế quyền truy cập Google Sheet và chỉ lưu cột thật sự cần |
| Keyword **"Chứa nội dung"** (không "trùng khớp") bắt vấn đề khách quan tâm | — | Cách làm của giảng viên; bài **không đo độ chính xác** (Bài 09: keyword chỉ ~70–80% theo giảng viên, AI cao hơn) |
| "Tin của Page chứa 'đã lên đơn'" để biết khách đã mua | — | Phụ thuộc mẫu tin nhắn của từng shop; tin trùng chuỗi nhưng không phải xác nhận đơn vẫn có thể kích hoạt (xem mục 6) |
| Smax: Set Attributes, Google Sheet, Matching Column, trigger Keyword/Facebook Ads | Tài liệu Smax không được tra trong bài này | Chỉ ghi lại theo màn hình, không có chuẩn đối chiếu |

Nguồn: [Meta — messaging_referrals webhook](https://developers.facebook.com/documentation/business-messaging/messenger-platform/webhooks/webhook-events/messaging_referrals); [Bộ Công an — Luật Bảo vệ dữ liệu cá nhân có hiệu lực từ 01/01/2026](https://bocongan.gov.vn/chinh-sach-phap-luat/bai-viet/luat-bao-ve-du-lieu-ca-nhan-chinh-thuc-co-hieu-luc-thi-hanh-tu-ngay-01-01-2026-1767186124).

## 5. Nội dung xác nhận hoặc bổ sung từ màn hình

- Tên nhóm block (**Content AI**, **Content AI - v2**, **Unnamed Blocks**), tên block (màu sắc, add-sheet, boqua, giá bán, màu sắc-v2-ads, V2-add-sheet, loại, Mua hàng-v2, Dữ liệu Ads-v2), tên cột/thuộc tính ở các bảng trên — chỉ có trên màn hình.
- "Cập nhật lần cuối bởi Giáp Đức Thắng" các ngày 01/08/2024, 10–12/08/2024 trên các block.
- Frame 004 (02:55): canvas "Màu sắc" gồm các block và danh sách trigger Keyword; frame 020–021 xác nhận block sau khi nhân đôi.
- **Không chép:** ID/link Google Spreadsheet, email tài khoản Google kết nối, URL Smax (chứa ID block), ID quảng cáo/ID trigger hiển thị trên trigger Ads. Ảnh native tại 06:44 đã dùng để đọc giá trị `linkpost` rồi xoá.
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 6. Điểm đã xác minh / cần xem lại

- "tết/phép" = page; "mét" = mess; "con tên" = content; "cắt kinh" = tracking; "tablet/tem" = template; "Spare Sheet" = Spreadsheet; "Set Archive" = Set Attributes; "Go to Blog" = Go to Block; "POD/POP ID" = Post ID; "Keywood" = Keyword; "Paste" = Page; "bit" = ⚠ (đoán Smax, tiêu đề tab "SmaxAi").
- "con mkai" [00:25] ⚠ — không rõ, tab và giao diện là Smax.
- "chưa có **Chrome template** như bản cũ" [01:36] ⚠ — hiểu là **clone template** (chưa có tính năng clone template trên Smax mới).
- Tên thuộc tính có dấu ✔ trong Set Attributes bị che; tên đầy đủ tab sheet "Vấn đề và mua…" bị cắt (⚠ có thể là "Vấn đề và mua hàng").
- Ánh xạ chính xác 2 thẻ Google Sheet đầu trong **add-sheet** và cột còn lại của thẻ Google Sheet trong block Ads chưa đọc được hết ⚠.
- ⚠ Bộ keyword mẫu chỉ là ví dụ; keyword "lên đơn" quá chung, cần chỉnh theo mẫu tin xác nhận đơn của shop.
- Link template Google Sheet **không có trong video**; hẹn cập nhật sau [14:16–14:30].
