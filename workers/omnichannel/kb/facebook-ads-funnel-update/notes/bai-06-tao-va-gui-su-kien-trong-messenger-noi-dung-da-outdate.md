# Bài 06 — FB Funnel: Tạo và gửi sự kiện trong Messenger (nội dung đã outdate)

> Nguồn: `videos/Bài 06 FB Funnel – Tạo và gửi sự kiện trong Messenger (nội dung đã outdate).mp4` (19:58). Transcript: `transcripts/bai-06.md`. Ảnh màn hình: `frames/bai-06/` (38 khung hình: sơ đồ tư duy "Ads Funnel" nhánh Mess → "Quy định sự kiện trong Mess" [00:18–02:29; 03:29; 06:07; 11:38; 12:04; 13:56; 19:56], trình dựng chatbot Smax.bot — chọn mẫu bot, kết nối page, Welcome Block, Default Block, nhóm Event Pixel, Keyword Group, block Purchase [02:43–19:41], Events Manager — Cài đặt nguồn dữ liệu [05:13], Trình quản lý quảng cáo — "Chỉnh sửa mẫu" Câu hỏi thường gặp [08:51]) + 4 khung lấy thêm từ video (14:05, 15:10, 16:20, 17:20).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **Meta** (Conversions API for Business Messaging, Conversions API, Meta Pixel, Messenger Platform), **lấy tài liệu Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là "theo giảng viên". Tiêu đề video tự ghi "nội dung đã outdate" — giảng viên không nói trong video phần nào lỗi thời; phần **Outdate** trong mục 8 là kết luận của người ghi chú dựa trên tài liệu Meta hiện hành.
> Liên quan: [Bài 02 — Nguyên tắc (mục tiêu)](bai-02-nguyen-tac-muc-tieu.md); [Bài 05 — Sự kiện trên landing page](bai-05-su-kien-tren-landingpage.md); [STTTV 4.5 — Bài 11 Thông tin cần chú ý với dataset Messenger](../../stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-11-cac-thong-tin-quan-trong-can-chu-y-voi-dataset-messenger-tin-nhan.md); [Super Ads v1 — Bài 13 Đẩy data cũ trong Mess lên dataset qua cổng Business Messaging](../../super-ads-v1/notes/bai-13-huong-dan-cach-day-data-cu-trong-mess-len-dataset-qua-cong-business-messaging.md); [DMT — Bài 30 Đẩy data đơn hàng landing/website lên dataset Mess](../../dmt-automation-va-ai-nang-cao/notes/bai-30-day-data-cua-don-hang-mua-hang-tai-landingpage-website-len-dataset-mess.md); [DMT — Bài 33 Nguyên tắc chung khi đẩy dữ liệu lên dataset](../../dmt-automation-va-ai-nang-cao/notes/bai-33-nguyen-tac-chung-khi-day-du-lieu-len-dataset.md)

## 1. Tóm tắt

- Bài 06 là nhánh **Mess (tin nhắn)** của sơ đồ "Ads Funnel": cùng 4 loại sự kiện như Bài 05 nhưng phải **tự "quy định" sự kiện trong Mess** vì tin nhắn không có Pixel tự bắn [00:03–00:17].
- Theo giảng viên có **2 phương án quy ước**: (a) **đầy đủ** — bắt được sự kiện từ CRM (CM): vào Mess nhắn tin = `ViewContent`; để lại SĐT = `CompleteRegistration`; đặt hàng (nhân viên lên đơn) = `AddToCart`; nhận hàng thành công = `Purchase`; (b) **đơn giản** — không bắt được từ CRM: vào Mess = `ViewContent`, để lại SĐT = `CompleteRegistration`, **đặt hàng = `Purchase`** [00:17–01:54; frame 001–005].
- Công cụ làm: **chatbot** (trên video là **Smax.bot**; ASR "em mắc"/"AdMob Bot", giảng viên nói dùng bot khác thì cứ dùng nếu có tính năng tương tự, chọn cái rẻ/quen) [01:54–02:32]. Tạo bot trống → **Connect Page** → cấp đủ quyền đọc page [02:32–03:11].
- Cách gửi: trong block của bot thêm **2 khối "Page Event" + "Facebook Pixel"** (Pixel cần **Pixel ID** + **Pixel Token** lấy ở Events Manager → Cài đặt → "Thiết lập thủ công" → "Tạo mã truy cập") [03:50–05:26].
- **ViewContent**: (1) Welcome Block (khách bấm nút Gửi tin nhắn trên page, không phải từ quảng cáo) [03:23–06:08]; (2) từ quảng cáo — dùng **Keyword Group** khớp 2 "câu hỏi thường gặp" cài trong quảng cáo + từ khoá chứa "giá/tư vấn" → block `Viewcontent` [06:08–10:28]; (3) **Default Block** → Go To Block `Viewcontent` để bắt mọi tin nhắn không rơi vào automation [10:28–11:37].
- **CompleteRegistration**: Keyword Group "Tin của Khách hàng → Có SĐT" → block `Complete Registration` [11:37–13:44].
- **Purchase**: block `Purchase` gồm JSON API (Graph API lấy tin nhắn cuối của page) → Split tách SĐT/sản phẩm/số tiền theo **mẫu tin chốt đơn cố định** → Page Event + Facebook Pixel `Purchase` kèm số tiền VND; kích hoạt bằng Keyword "Tin của Page" (**Only Pro**) "Bắt đầu với nội dung" câu chốt đơn [13:44–19:41].
- ⚠ **Đối chiếu Meta (mục 8):** dùng **Pixel ID + Pixel Token + tên sự kiện kiểu web** để gửi sự kiện tin nhắn là **lối cũ**; Meta hiện có đường **Conversions API for Business Messaging** riêng (`action_source: business_messaging`, `page_id` + `page_scoped_user_id`, dataset gắn với page) và danh sách sự kiện tin nhắn riêng (`LeadSubmitted`, `QualifiedLead`, `OrderCreated`…); `CompleteRegistration` **không** nằm trong danh sách đó.

```mermaid
flowchart TD
  M["Mess: quy định sự kiện (Bài 06)"] -->|"phương án 1: có CRM trả thông tin"| F["Đầy đủ: Viewcontent / Complete Registration / Add to Cart / Purchase"]
  M -->|"phương án 2: không bắt được CRM"| S["Đơn giản: Viewcontent / Complete Registration / Purchase (đặt hàng)"]
  S --> BOT["Chatbot Smax.bot: block Event Pixel"]
  F --> BOT
  BOT --> PE["Khối Page Event"]
  BOT --> FP["Khối Facebook Pixel (Pixel ID + Pixel Token)"]
  W["Welcome Block: bấm Gửi tin nhắn trên page"] -->|"ViewContent"| BOT
  K["Keyword Group: câu hỏi thường gặp, giá, tư vấn"] -->|"Viewcontent"| BOT
  D["Default Block: Go To Block"] -->|"Viewcontent"| BOT
  P["Keyword: Có SĐT"] -->|"Complete Registration"| BOT
  O["Tin của Page: Em đã lên đơn cho anh chị ạ (Only Pro)"] -->|"JSON API + Split + số tiền"| PU["Block Purchase"]
  PU --> BOT
  FP -.->|"⚠ Meta: tin nhắn nên đi qua CAPI Business Messaging"| META["Dataset (Events Manager)"]
```

## 2. Quy định sự kiện trong Mess [00:03–02:00] (frame 001–005)

Theo giảng viên:

- Phần này là **thuần Ads → Messenger, quảng cáo tin nhắn**; ở đây sẽ "quyết định sự kiện trong Messenger như thế nào" [00:03–00:17].
- **Trường hợp 1 (đầy đủ)**: nếu bắt được **đầy đủ sự kiện từ CRM (CM)** — tức khi lên đơn trên CM hoặc giao hàng thành công thì CRM **gửi tin nhắn về cho khách** qua Messenger — thì dùng cách này; "miễn sao những cập nhật trên CM đều gửi đến khách thông qua Messenger" [00:17–00:50].
- Quy định trực tiếp [00:50–01:28]: vào phần Messenger/tin nhắn = `View Content`; để lại SĐT trong tin nhắn = "hoàn tất đăng ký"; đặt hàng (nhân viên lên đơn cho khách) = "Add to Get" (ASR; theo sơ đồ là **`Add to Cart` — thêm vào giỏ hàng** [01:15–01:20] ⚠); nhận hàng thành công, gửi báo cập nhật = `Purchase`. Mục đích: **quy ước đầy đủ để lúc hướng dẫn làm cho dễ** [01:28–01:35].
- **Trường hợp 2 (đơn giản)**: không bắt được các sự kiện từ CRM → trong tin nhắn: vào Mess = `View Content`; SĐT = hoàn tất đăng ký; **đặt hàng = `Purchase`** (ASR đoạn "làm kiếp vui chơi" [01:47–01:54] ⚠ không rõ, hiểu là "cứ gán Purchase cho đặt hàng") [01:35–01:54].

### 2.1. Sơ đồ tư duy (nguyên văn trên màn hình, frame 001–005, 009, 017, 028–029, 032, 038)

Cây: `Ads Funnel` → `Cách làm` → `Thuần Ads` → `Mess` → `Quy định sự kiện trong Mess` →

| Nhánh (tô xám) | Nhãn (nguyên văn) | Sự kiện (tô màu) |
|---|---|---|
| `Nếu bắt được đầy đủ sự kiện và có CRM trả thông tin` | `Vào Mess, nhắn tin` | `Viewcontent` |
| | `Để lại SĐT` | `Complete Registration` |
| | `Đặt hàng` | `Add to Cart` |
| | `Nhận hàng thành công` | `Purchase` |
| `Hoặc đơn giản như này` | `Vào Mess, nhắn tin` | `Viewcontent` |
| | `Để lại SĐT` | `Complete Registration` |
| | `Đặt hàng` | `Purchase` |

Các nhánh cùng cấp: `Chuyển đổi` (có badge số), `MIX`, `Ads + Community + Notification` (3), `Upsale bằng Ads` (3); `Nguyên tắc` (27), `Content` (46). Frame 038 (19:56): sơ đồ lại, có nút phát (play) trên nhánh "Nếu bắt được đầy đủ…" — nút nhúng, không có nội dung phát.

## 3. Công cụ: tạo bot Smax.bot và kết nối page [01:54–03:11] (frame 006–008)

Theo giảng viên:

- Cách làm "liên quan đến chatbot vì chỉ chatbot mới cung cấp được mấy thông tin này"; ai dùng nền tảng bot khác thì xem xét nếu bot có tính năng tương tự; **"cái nào rẻ hơn thì dùng"** — giảng viên chọn bot "tiết kiệm chi phí nhất" [02:06–02:32] (ASR "AdMob Bot"/"em mắc" = Smax ⚠).
- Ai chưa có bot: vào trang tạo bot, **tạo bot trống** (đợi tạo xong) [02:32–02:45]. Màn hình (frame 006, 02:43): "SmaxBot — Danh sách bot / Danh sách page / Tin tức"; lưới mẫu kịch bản: **Bot trống** (đang "Please wait…"), Cửa hàng oto xe máy, Bất động sản, Phòng khám nha khoa, Khóa học online, Phụ kiện điện thoại, Shop cây cảnh, Book vé xe, Store điện lạnh, Store điện thoại, Trung tâm tổ chức sự kiện, Khách sạn, Shop nhạc cụ, Gym & Fitness, Mỹ phẩm, Thời trang, Spa massage, Tour du lịch.
- Bấm **Connect Pages** → chọn page → đăng nhập và **cấp đủ quyền đọc page**, mới connect được [02:48–03:06]. Màn hình (frame 007, 03:05): hộp thoại "Connect Page" liệt kê các page với nút `Connect` hoặc trạng thái "Connected to other"; nút "Cấp lại quyền" (tên page, ID, tên bot đã nối khác — không chép).
- Bot mới ("New Bot") có 2 tab: **Welcome Block** và **Default Block**; frame 008 (03:13) Welcome Block có 1 block "Welcome Block" mặc định và "+ Add New Group" [03:06–03:16].

## 4. `ViewContent` khi khách bấm nút Gửi tin nhắn trên page — Welcome Block [03:16–06:08] (frame 009–016)

Theo giảng viên:

- Làm trường hợp **đơn giản nhất**: khi vào Messenger nhắn tin thì đặt `ViewContent` [03:16–03:29]. Dùng **thẻ Welcome Block**: ai bấm **nút Gửi tin nhắn ở trên page** (không phải từ quảng cáo) đều vào Welcome Block, nơi có **câu chào mừng** [03:29–03:53].
- Trong block dùng **1 Page Event + 1 Pixel** [03:53–04:06]: Page Event để `ViewContent` — "cập nhật sự kiện lên fanpage" [04:06–04:17].
- Setup **Pixel**: chọn **Add New** (ASR "Ask New") → đặt tên → điền **Pixel ID** và **Pixel Token** [04:17–04:49]. **Pixel Token**: vào **Cài đặt** của Pixel (Events Manager), kéo xuống **"Thiết lập thủ công"** ("Bạn có thể thiết lập API chuyển đổi theo hướng dẫn từng bước của chúng tôi") → bấm **Tạo mã truy cập** → copy mã đó vào ô Pixel Token [04:49–05:12]. Đoạn "Pixel ID thì điền chính là ID của Token" [05:19] ⚠ ASR lẫn (Pixel ID là ID của Pixel/nguồn dữ liệu, không phải "ID của token").
- Bấm **Update/Upload**; **Event Name = View Content**; ô số tiền chưa có nên không cần điền — giảng viên điền thử 1 giá trị cho ô "hiện xanh" [05:22–05:55] ⚠ (không rõ ô nào; khung hình không thấy). Kết quả: khi khách vào Messenger thì bot gửi `View Content` lên [05:55–06:08].
- Hạn chế: cách này chỉ ăn khi khách vào **trực tiếp page → nút Gửi tin nhắn** (ra Welcome Block); khách đi **từ quảng cáo** thì xử lý khác [06:08–06:32].

### 4.1. Trên màn hình (nguyên văn, frame 010, 011, 013–016, 018)

- **Welcome Block** (khung "Welcome Block" mở popup): khối Text có chữ chào với biến `{{page.name}}` ("…thăm} fanpage {{page.name}}"), nút "+ Add new button" [04:29].
- **Khối "Page Event"**: `Event Name` = `View Content` (dropdown), `Currency` = `VND`, `Content ID` (trống), `Content Type` = `product`, `Price of item viewed` = "Select Attribute" (trống) [04:29; 06:01].
- **Khối "Facebook Pixel"** (có công tắc bật, xanh): `Integration` ("Select Integration" lúc chưa chọn → sau khi tạo: `Test`, có nút bút chì sửa), `Event Name` (hiện `Purchase` ở mặc định khi chưa đổi → đổi thành `ViewContent`, viết liền), `Currency` = `VND`, `Content ID`, `Content Type` = `product`, `Purchase price` = "Select Attribute" [04:29; 05:35; 06:01]. Ghi chú: tên sự kiện ở Page Event viết **`View Content`** (có dấu cách), ở Pixel viết **`ViewContent`** (liền) [theo màn hình].
- **Hộp thoại "Thêm kết nối mới"** (frame 011, 04:53; frame 013, 05:23): `Nền tảng` = "Facebook Pixel"; `Name`; `Description`; `Pixel ID`; `Pixel Token`; hộp kiểm `Active` (đã chọn); nút `Close`, `Update`. Frame 015 (05:53) "Sửa kết nối [Test]": Name = `Test`, Description = `Test`, Pixel ID (dãy số — **không chép**), Pixel Token (ẩn dấu chấm), `Active`, dòng "Created at …" [theo màn hình]. Frame 016 (06:01): khối Facebook Pixel đã chọn `Integration` = `Test`, `Event Name` = `ViewContent`.
- **Events Manager → Nguồn dữ liệu** (frame 012, 05:13): tên nguồn "Mega Digital" (ID **không chép**), tab "Tổng quan / Thử nghiệm sự kiện / Chẩn đoán / Lịch sử / Cài đặt"; mục "API Chuyển đổi" → "Thiết lập bằng Cổng API Chuyển đổi" (nút "Thiết lập Cổng mới"), "Cổng API Chuyển đổi hiện có", **"Thiết lập thủ công": "Bạn có thể thiết lập API Chuyển đổi theo hướng dẫn từng bước của chúng tôi."** (nút "Bắt đầu") + link **"Tạo mã truy cập"**, "Thiết lập qua tiện ích tích hợp của đối tác" (nút "Chọn đối tác"), "Quyền đối với lưu lượng truy cập" (danh sách cho phép tên miền).

## 5. `ViewContent` khi khách đi từ quảng cáo — Event Pixel block + Keyword [06:08–10:28] (frame 017–024)

Theo giảng viên:

- Khi khách bấm quảng cáo thì làm lại **Event Pixel** ở một block riêng: xác định sự kiện là `View Content`; chọn **Event Pixel**, chọn Test → `View Content` [06:32–07:12]. Màn hình: frame 019 (06:43) nhóm **"EVENT PIXEL"** có block tên "Block"; frame 020 (07:05) block đổi tên **`Viewcontent`** chứa Page Event (`View Content`, `VND`, `product`) và Facebook Pixel (`Integration` = `Test`, `Event Name` = `ViewContent`).
- Cơ chế: khi chạy quảng cáo **tin nhắn**, nút Gửi tin nhắn của quảng cáo gửi cho khách **câu hỏi/"bức tường" mẫu**; khách bấm vào đó thì **mới bắt đầu phiên chat** và page mới nhận tin nhắn → bắt được sự kiện [07:20–08:16]. Cài **câu hỏi thường gặp** trong quảng cáo, ví dụ "Tôi muốn biết giá sản phẩm" và "Tôi cần tư vấn về sản phẩm này" (cài trong Trình quản lý quảng cáo) [08:20–08:47].
  - Màn hình (frame 022, 08:51): hộp thoại **"Chỉnh sửa mẫu"** của quảng cáo: mục **Lời chào** ("Chào mừng mọi người tham gia cuộc trò chuyện sau khi họ nhắn vào quảng cáo của bạn."), văn bản "Xin chào! Chúng tôi có thể giúp gì cho bạn?"; mục **Câu hỏi thường gặp** ("Gợi ý câu hỏi để mọi người có thể đặt ra, rồi thiết lập tin trả lời tự động cho các câu hỏi đó."): `Câu hỏi #1` = "Tôi muốn biết giá sản phẩm" (26/80), `Câu hỏi #2` = "Tôi cần tư vấn về sản phẩm này" (30/80), mỗi câu có ô "Tin trả lời tự động · Không bắt buộc" (để trống); bản xem trước Messenger/Facebook Bảng feed; nút "Xem trước trong Messenger", "Lưu và hoàn tất".
- **Keyword** trong bot: copy từng câu hỏi → vào **Keyword Group** → **Thêm quy tắc** → chọn "Tin của Khách hàng" + kiểu khớp (**Trùng khớp / Bắt đầu / Chứa nội dung**) → dán câu hỏi → phần Phản hồi chọn block `Viewcontent` [08:47–09:21]. Khi khách bấm câu trả lời nhanh thì lập tức có tin nhắn đến page → block hoạt động → gửi dữ liệu lên "event của page và pixel" [09:21–09:44]. Có thể thêm nhiều quy tắc `ViewContent` "không vấn đề gì" [09:44–09:55].
- Thêm trường hợp khách **tự gõ** "giá", "tư vấn"… → quy tắc **Chứa từ khoá** cũng → `ViewContent` [10:01–10:28].
- Màn hình (frame 021, 07:47; 023, 09:27; 031, 13:28; 036, 19:25) — **Keyword Group** (dòng gợi ý đầu trang: "Bot sẽ hiểu các từ khoá và sẽ trả lời bằng Text hoặc Block"; nút "Thêm quy tắc"; mỗi quy tắc có công tắc bật):

| # | Vế trái (điều kiện) | Vế phải (Phản hồi) |
|---|---|---|
| 1 | `Tin của Khách hàng` · `Trùng khớp` · "Tôi muốn biết giá sản phẩm", "Tôi cần tư vấn về sản phẩm này" | `Viewcontent` (frame 023, 09:27) |
| 2 | `Tin của Khách hàng` · `Chứa từ khóa` · "giá", "tư vấn", "gia" | `Viewcontent` (frame 031, 13:28) |
| 3 | `Tin của Khách hàng` · `Có SĐT` | `Complete Registration` (frame 031) |
| 4 | `Tin của Page` (nhãn **Only Pro**) · `Bắt đầu với nội dung` · "Em đã lên đơn cho anh chị ạ." | `Purchase` (frame 036, 19:25) |

## 6. Bắt mọi tin nhắn: Default Block [10:28–11:37] (frame 025–028)

Theo giảng viên:

- Muốn **bắt tất cả người đã nhắn tin với page** (không chỉ câu hỏi cụ thể) → vào tab **Default Block** [10:28–10:49]. Default Block là block chạy khi khách nhắn page mà **không có automation nào khớp**; dùng nó để phản hồi bằng cách **chạy tới block `Viewcontent`** — nhờ đó gửi `View Content` mỗi khi khách nhắn page [11:03–11:37].
- Màn hình: frame 025 (10:52) tab "Default Block" bên trái cũng có nhóm "EVENT PIXEL" với block `Viewcontent`; frame 026 (11:02) khối **"Go To Block"** ("Nếu bạn không muốn áp dụng cho tất cả người dùng. Thì có thể + Thêm bộ lọc", ô "Đi tới block", "+ Random Block"); frame 027 (11:24): ô "Đi tới block" = `Viewcontent`, công tắc bật.

## 7. `CompleteRegistration` (để lại SĐT) và `Purchase` [11:37–19:41] (frame 029–037)

### 7.1. `CompleteRegistration` [11:37–13:44]

Theo giảng viên:

- Khách để lại SĐT → cập nhật "hoàn tất đăng ký"; đã "quy ước với nhau" từ đầu để dễ làm [11:37–11:59].
- Thêm block mới trong nhóm Event Pixel, lấy **Page Event** và **Pixel**, ở cả hai chỗ điền Event Name = **Hoàn tất đăng ký** (`Complete Registration`/`CompleteRegistration`) [12:04–12:49]. Màn hình (frame 030, 12:54): block `Complete Registration` — Page Event: `Event Name` = `Complete Registration` (không có Currency/Content ID); Facebook Pixel: `Integration` = `Test`, `Event Name` = `CompleteRegistration` (viết liền).
- Kích hoạt: **Keyword** → thêm quy tắc mới: "**Tin nhắn của khách hàng**" + chọn **"Có SĐT"** → block `Complete Registration` → "khi tin nhắn khách gửi đến có số điện thoại thì lập tức block này được kích hoạt" [12:49–13:44] (bảng ở mục 5, dòng 3).

### 7.2. `Purchase` — luồng block [13:44–19:41]

Theo giảng viên:

- **Block Purchase** tạo sẵn; gồm **một API của Facebook** ("ghép ra như thế này"); giảng viên bảo người chưa quen thì làm theo, **sẽ cho link clone bot y hệt** (dùng luôn) [13:57–14:30] ⚠ ASR rời rạc.
- **Quy ước form chốt đơn chung** — "bắt buộc" mới chạy được: khi sale chốt đơn với khách gửi theo mẫu: **họ tên, số điện thoại, địa chỉ, sản phẩm, số tiền (VND)**; chỉ được thay phần tô xanh (họ tên, SĐT, địa chỉ, tên sản phẩm, **đặc biệt số tiền**) [14:34–15:33]. Khuyên làm **1 form chung** để lên đơn chỉ thay thông tin rồi gửi khách [15:33–15:45].
- **Split** bóc thông tin từ **tin page gửi khách**: cần **SĐT**, **sản phẩm**, **giá tiền** [15:45–16:11].
- Lấy **Page Event** và **Pixel**, chọn **Purchase**; ô giá điền biến **số tiền**; Content ID tuỳ chọn; Pixel cũng `Purchase` + số tiền [16:11–16:50]. Lý do bắt buộc có số tiền: gửi dữ liệu thì bot kèm **Full name, SĐT** và các tham số; `Purchase` là hành vi mua nên **phải kèm số tiền sản phẩm/đơn hàng** [16:50–17:17].
- **Vì sao dùng API:** API này lấy **tin nhắn cuối cùng page gửi cho khách**, rồi bóc thông tin, chạy xuống dưới và bắn lên **page event / Facebook Pixel** [17:20–17:45].
- **Kích hoạt:** vì phải "quy ước câu từ page gửi", bắt sale dùng đúng câu mở đầu; ai tuỳ chỉnh thì copy nội dung tương ứng [17:51–18:22]. Vào **Keyword** → quy tắc mới → **"Tin của Page"** (nhãn **Only Pro** — chỉ bản Pro; giảng viên khuyên nâng Pro vì "rất rẻ", mình dùng nhiều, giá hợp lý) → chọn **"Bắt đầu với nội dung"** → dán câu đầu của tin chốt đơn → Block = `Purchase`. Khi tin gửi từ page bắt đầu bằng câu đó thì block chạy, bóc thông tin, upload và bắn sự kiện lên page event + Facebook Pixel [18:22–19:41].

### 7.3. Trên màn hình — block Purchase (nguyên văn, frame 033–037 + khung 14:05, 15:10, 16:20, 17:20)

- **Khối "Json API"** (công tắc bật): phương thức `GET`; URL: `https://graph.facebook.com/{{messenger thread id}}?fields=id,snippet,messages.limit(2){id,message,from}` (biến `{{messenger thread id}}` tô hồng); hộp kiểm "Show Typing when waiting for api response"; mục HEADERS ("Set a custom header for your JSON call", "+ Add header"); **RESPONSE MAPPING** (JSON Path → Save to Attribute): `messages.data[0].message` → `{{last-mess}}`; `messages.data[0].from.name` → `{{name}}`; `messages.data[0].from.email` → `{{email.kh}}`; `messages.data[0].from.id` → `{{id.kh}}`; "+ Add Path"; nút `Test API` [14:05; 15:10; 18:05].
- **Khối "Text" (công tắc OFF)** — mẫu tin chốt đơn (frame 033–035, 14:05–18:27): câu đầu **"Em đã lên đơn cho anh chị ạ."**, dòng "Dưới đây là thông tin đơn hàng của anh chị.", rồi các dòng: "Người nhận: …", "SĐT: …", "Địa chỉ: …", "Tỉnh Thành Phố: …", "Sản phẩm: …", "Số tiền: … VND", "Thời gian nhận hàng: 3-5 ngày ( không tính thứ 7 chủ nhật )" (346 ký tự). Giá trị minh hoạ trong ô (tên người nhận, SĐT, địa chỉ, sản phẩm, số tiền) **không chép**.
- **Khối "Split"**: `Content Attribute` = `{{last-mess}}`; `Map Attribute` = cùng mẫu nhưng thay giá trị bằng biến: `SĐT: {{phone}}`, `Tỉnh Thành Phố: {{tinhthanhpho}}`, `Sản phẩm: {{sanpham}}`, `Số tiền: {{sotien}} VND` (frame 035, 16:20).
- **Khối "Page Event"**: `Event Name` = `Purchase`, `Currency` = `VND`, `Content ID` trống, `Content Type` = `product`, `Purchase price` = `{{sotien}}`. **Khối "Facebook Pixel"**: `Integration` = `Test`, `Event Name` = `Purchase`, `Currency` = `VND`, `Content Type` = `product`, `Purchase price` = `{{sotien}}` (frame 033, 17:49; 037, 19:41).
- Nhóm "EVENT PIXEL" có 3 block: `Viewcontent`, `Complete Registration`, `Purchase` (frame 033).
- Thanh bên phải (kho khối): Text, Typing, Image, Quick Reply, Gallery, User Input, Feedback, Shipping Address, Video, Audio, Media, Attach File, Block/Unblock, Set Attribute, Input Output…; tìm kiếm "pi" ra Typing, Shipping Address, Json API, Facebook Pixel (nhãn "Send Facebook Pixel Event"); bộ lọc tab: All, Basic, Messenger, Facebook, Google, SmaxBot, Integration.

## 8. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Gửi sự kiện từ chatbot bằng khối **Facebook Pixel** với **Pixel ID + Pixel Token** (token lấy ở Events Manager → Cài đặt → Thiết lập thủ công → Tạo mã truy cập) [04:17–05:26] | Conversions API — Get started: cần **Pixel ID** + **access token**; lấy token ở Events Manager: chọn Pixel → tab **Cài đặt** → mục Conversions API → liên kết **"Generate access token"** dưới "Set up manually" (bản tiếng Việt trên màn hình: "Tạo mã truy cập") | **Khớp** (cách lấy token). Meta mô tả token này cho **Conversions API cho web/app/offline** gắn với Pixel/dataset |
| Dùng **Pixel + tên sự kiện kiểu web** làm đường chính để báo sự kiện từ tin nhắn quảng cáo Messenger [03:53–19:41] | Conversions API for Business Messaging: sự kiện Messenger gửi qua **dataset gắn với Page** (`POST /{PAGE_ID}/dataset` rồi `POST /{DATASET_ID}/events`), `action_source` = `business_messaging`, `messaging_channel` = `messenger`, `user_data.page_id` + `user_data.page_scoped_user_id` (PSID). Meta cũng ghi `business_messaging` = "Conversion was made from ads that click to Messenger, Instagram or WhatsApp". `website` là cho chuyển đổi trên website và cần `event_source_url` | **Outdate / Lệch** — đây là **kênh riêng cho tin nhắn**, không phải sự kiện web qua Pixel. Việc cổng Pixel của Smax thực sự gửi `action_source` và trường định danh nào **không thấy trên màn hình** ⚠ [INFERENCE: nếu đi như sự kiện web qua Pixel ID thì thiếu `page_id`/PSID theo chuẩn messaging] |
| Danh sách sự kiện giảng viên chọn: `ViewContent`, `CompleteRegistration`, `AddToCart`, `Purchase` [00:17–01:54] | Business Messaging FAQ — sự kiện được hỗ trợ: `Purchase`, `LeadSubmitted`, `InitiateCheckout`, `AddToCart`, `ViewContent`, `OrderCreated`, `OrderShipped`, `OrderDelivered`, `OrderCanceled`, `OrderReturned`, `CartAbandoned`, `QualifiedLead`, `RatingProvided`, `ReviewProvided` | `ViewContent`, `AddToCart`, `Purchase`: **Khớp** (có trong danh sách). `CompleteRegistration`: **Lệch / Outdate** — **không** có trong danh sách sự kiện tin nhắn; để lại SĐT trong chat tương ứng `LeadSubmitted` (hoặc `QualifiedLead` khi đã sàng lọc). Xem thêm [STTTV 4.5 Bài 11](../../stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-11-cac-thong-tin-quan-trong-can-chu-y-voi-dataset-messenger-tin-nhan.md) (cũng ghi `LeadSubmitted`, không phải `Lead`) |
| "Nhận hàng thành công = `Purchase`", "đặt hàng = `AddToCart`" (phương án đầy đủ) [00:50–01:28] | Cùng FAQ: có thêm `OrderCreated`, `OrderShipped`, `OrderDelivered`, `OrderCanceled`, `OrderReturned` cho vòng đời đơn qua tin nhắn. Meta Pixel — Tài liệu tham khảo: `AddToCart` = "When a product is added to the shopping cart"; `Purchase` = "When a purchase is made or checkout flow is completed" | **Bổ sung** — giảng viên chỉ dùng 4 tên web; Meta có tên riêng cho trạng thái đơn. `AddToCart` cho "nhân viên lên đơn" là cách gán của giảng viên, **không đối chiếu được** với định nghĩa (định nghĩa Meta nói về thêm vào giỏ hàng) |
| `ViewContent` = "vào Mess nhắn tin"; Default Block gửi `ViewContent` cho **mọi** tin nhắn không có automation [03:23–11:37] | Meta Pixel — Tài liệu tham khảo: `ViewContent` = "A visit to a web page you care about… tells you if someone visits a web page's URL, but not what they see or do on that page". Business Messaging FAQ: sự kiện tin nhắn "should only represent customer interactions that occur in the messaging thread" | **Lệch (ngữ nghĩa)** — tên `ViewContent` có trong danh sách tin nhắn nên gửi được; nhưng Meta không định nghĩa "nhắn tin = ViewContent", đó là **quy ước riêng** của giảng viên. Gán cho mọi tin nhắn (kể cả khách cũ nhắn lại, spam) dễ **phồng số liệu** [INFERENCE] |
| Gửi đồng thời khối **Page Event** và khối **Facebook Pixel** cho cùng một hành động [03:53–19:41] | Business Messaging FAQ: "Meta does not assist with deduplicating events for Conversions API for Business Messaging so we highly encourage advertisers to perform deduplication". Server Event: `event_id` + `event_name` dùng để loại trùng giữa Pixel và CAPI | **Bổ sung (rủi ro)** ⚠ — màn hình không cho biết "Page Event" gửi tới đâu, có `event_id` không; nếu cả hai cùng tới dataset thì **nguy cơ đếm đôi** [INFERENCE]. Không đối chiếu được "Page Event" của Smax với tài liệu Meta |
| `Purchase` phải kèm **số tiền**; tiền tệ VND [16:11–17:17; frame 033] | Meta Pixel — Tài liệu tham khảo: `Purchase` — "*Required:* `currency` and `value`". Mẫu messaging: `custom_data.currency`, `custom_data.value` | **Khớp** — Smax có `Currency = VND` và `Purchase price = {{sotien}}` |
| Kích hoạt `Purchase` khi **tin Page** bắt đầu bằng "Em đã lên đơn cho anh chị ạ." (bóc SĐT/sản phẩm/số tiền từ tin) [17:51–19:41] | Business Messaging FAQ: sự kiện phải phản ánh tương tác **trong thread**. Meta Pixel — Tài liệu tham khảo: `Purchase` = "when a purchase is made or checkout flow is completed" | **Khớp một phần / ⚠** — hợp nguyên tắc "trong thread", nhưng sự kiện chỉ phản ánh **sale đã gửi tin chốt đơn**, chưa chắc **đã thanh toán/giao**; sai số tiền gõ tay → sai `value` [INFERENCE] |
| Lấy tin nhắn cuối/thông tin khách bằng Json API `GET graph.facebook.com/{thread id}?fields=id,snippet,messages.limit(2){id,message,from}` [14:03–14:10; 17:20–17:45] | Messenger Platform — Conversations API: `GET /CONVERSATION-ID?fields=messages` cần **Page access token** (task `MESSAGING`/`MODERATE`) + quyền `pages_messaging`, `pages_read_engagement`, `pages_manage_metadata`; chi tiết `message`, `from`, `to`… lấy qua `/MESSAGE-ID`; "you can only get details about the **20 most recent** messages" | **Khớp một phần** — có endpoint hội thoại và các trường `message`, `from` (ví dụ `from.id`); trường `snippet`, `messages.limit(2){…}` lồng, và `from.email` **không** thấy trong trang đã đọc → **không đối chiếu được**; token Page cần cho gọi API này không hiện trong video |
| Meta cho phép đẩy sự kiện tin nhắn gần thời gian thực (bài không nói tới thời gian) | Using the API: `event_time` có thể sớm hơn lúc gửi **tối đa 7 ngày**, quá hạn thì cả request lỗi | **Bổ sung** — chatbot bắn ngay khi tin nhắn đến nên thường nằm trong hạn; chỉ là lưu ý nếu đẩy lại dữ liệu cũ |
| Khách đi từ quảng cáo thì phải bấm câu hỏi thường gặp mới "bắt đầu phiên chat" nên mới bắt được [07:20–08:16] | Business Messaging: sự kiện được phân bổ theo page/dataset; `Conversions API enables… purchase optimization for ads that click to Messenger` (FAQ). Messenger Platform: hội thoại và `referral`/AD ID là tài liệu khác | **Không đối chiếu được** cơ chế "câu hỏi thường gặp mới bắt đầu phiên chat" ở trang Meta đã đọc; phần "tối ưu theo Purchase cho Click-to-Messenger" **Bổ sung** |
| Nhãn **Only Pro** của Smax, "rẻ và hợp lý" [18:34–18:55] | — | **Không đối chiếu được** (chính sách giá nền tảng bên thứ ba) |

**Tổng kết các phần Outdate (theo tài liệu Meta hiện hành):** (1) báo sự kiện tin nhắn qua **Pixel ID + Pixel Token** thay vì kênh **Business Messaging** (dataset gắn page, `action_source: business_messaging`, `page_id` + PSID); (2) `CompleteRegistration` cho "để lại SĐT" thay vì `LeadSubmitted`/`QualifiedLead`; (3) không dùng các sự kiện trạng thái đơn `OrderCreated`/`OrderShipped`/`OrderDelivered`; (4) gửi trùng Page Event + Pixel không có `event_id`/khử trùng. Các phần còn đúng: lấy token ở Events Manager, `Purchase` kèm `currency` + `value`, tên `ViewContent`/`AddToCart`/`Purchase`.

Nguồn: [Meta — Conversions API for Business Messaging](https://developers.facebook.com/documentation/ads-commerce/conversions-api/business-messaging.md) (HTTP 200, đọc được: Dataset API theo page, `action_source: business_messaging`, `messaging_channel`, `page_id` + `page_scoped_user_id`, danh sách sự kiện tin nhắn, câu "messaging events should only represent customer interactions that occur in the messaging thread", câu về deduplication); [Meta — Conversions API: Get started](https://developers.facebook.com/documentation/ads-commerce/conversions-api/get-started.md) (HTTP 200: Pixel ID, access token tạo ở Events Manager → Settings → "Generate access token"); [Meta — Conversions API: Using the API](https://developers.facebook.com/documentation/ads-commerce/conversions-api/using-the-api.md) (HTTP 200: `POST /{PIXEL_ID}/events`, `event_time` ≤ 7 ngày, `event_id` khử trùng); [Meta — Server event parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event.md) (HTTP 200: `action_source` gồm `website`, `chat`, `business_messaging`…); [Meta — Tài liệu tham khảo Meta Pixel](https://developers.facebook.com/docs/meta-pixel/reference) (HTTP 200, bảng sự kiện tiêu chuẩn: `ViewContent`, `CompleteRegistration`, `AddToCart`, `Lead`, `Purchase` — bắt buộc `currency` + `value`); [Meta — Conversations API for Messenger Platform](https://developers.facebook.com/documentation/business-messaging/messenger-platform/conversations.md) (HTTP 200: `/PAGE-ID/conversations`, `/CONVERSATION-ID?fields=messages`, Page access token, quyền, giới hạn 20 tin gần nhất).

## 9. Nội dung xác nhận hoặc bổ sung từ màn hình

- **Frame 001–005 (00:18–02:29):** sơ đồ "Quy định sự kiện trong Mess" — 2 nhánh đầy đủ/đơn giản (mục 2.1); con trỏ lần lượt tô sáng `Nếu bắt được đầy đủ sự kiện và có CRM trả thông tin`, `Purchase` (nhánh đầy đủ, 01:30), `Đặt hàng` (nhánh đơn giản, 01:56).
- **Frame 006–008 (02:43–03:13):** Smax.bot — chọn mẫu bot; Connect Page; bot trống (mục 3).
- **Frame 009–016 (03:29–06:01):** Welcome Block, Page Event, Facebook Pixel, "Thêm kết nối mới" / "Sửa kết nối [Test]", Events Manager Cài đặt (mục 4.1).
- **Frame 017–020 (06:07–07:05):** sơ đồ lại (con trỏ trên `Viewcontent` nhánh đơn giản); nhóm "EVENT PIXEL" → block `Viewcontent`.
- **Frame 021–024 (07:47–09:43):** Keyword Group trống → "Chỉnh sửa mẫu" quảng cáo (Câu hỏi thường gặp) → Keyword Group có 1 quy tắc → mở lại block `Viewcontent` (đủ kho khối Text/Typing/Image/…).
- **Frame 025–027 (10:52–11:24):** Default Block → Go To Block → `Viewcontent`.
- **Frame 028–029 (11:38; 12:04):** sơ đồ; con trỏ trên `Complete Registration` nhánh đơn giản.
- **Frame 030–032 (12:54–13:56):** block `Complete Registration`; Keyword Group 3 quy tắc; sơ đồ.
- **Frame 033–037 (17:49–19:41):** block Purchase (Page Event, Facebook Pixel, Text, Split, JSON API) và Keyword quy tắc 4 "Tin của Page".
- **Khoảng 14:00–17:49:** chỉ có 1 khung hình trích (17:49); phần JSON API/Text/Split xem từ khung lấy thêm 14:05, 15:10, 16:20.
- **Đã lược, không chép:** Pixel ID/dataset ID trong hộp thoại Smax và Events Manager; Pixel Token (hiển thị dạng ẩn); URL thread id/ID bot trên thanh địa chỉ; tên page và ID page trong danh sách Connect Page (gồm cả page của đối tác/khách khác); tên người nhận, số điện thoại, địa chỉ, sản phẩm, số tiền minh hoạ trong mẫu tin chốt đơn; tên doanh nghiệp/tên miền trong bản xem trước quảng cáo; ảnh đại diện tài khoản. Không thấy access token dạng rõ trong khung hình đã xem.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 10. Điểm đã xác minh / cần xem lại

- ASR: "mét" = Messenger/Mess; "CM" = CRM (giảng viên nói "CM trả thông tin", sơ đồ ghi "CRM") ⚠; "Add to Get" = Add to Cart; "AdMob Bot"/"em mắc" = Smax (Smax.bot); "Ask New" = Add New; "PageEvent" = khối "Page Event"; "tết/PED" = page; "Pixel Happer" (nếu có) = Pixel Helper; "Split" = khối Split; "View Hotel" [09:35] = View Content ⚠; "Default Blog/Welcome blog" = Default Block/Welcome Block; "Blog" = Block; "Clon con bot" = clone bot; "Only Pro" = nhãn gói Pro trên Smax; "đó đây/Paid" [18:58–19:17] = Page ⚠.
- ⚠ [01:47–01:54] "làm kiếp vui chơi": không nghe rõ, hiểu là phương án đơn giản gán `Purchase` cho "đặt hàng".
- ⚠ [05:19] "Pixel ID chính là ID của Token": ASR lẫn; Pixel ID là ID của Pixel/nguồn dữ liệu, Pixel Token là mã truy cập tạo ở Events Manager (khung 04:53–05:13).
- ⚠ [05:31–05:55] "điền ví dụ 1 cái để hiện xanh": không rõ ô nào được điền; không thấy trên khung hình.
- ⚠ [13:57–14:30] giải thích "API của Facebook… ghép ra như thế này": rời rạc; mô tả JSON API dựa vào khung 14:05/15:10.
- ⚠ Không có cảnh **Test Events/Events Manager nhận sự kiện** từ chatbot trong video này; không xác nhận được `ViewContent`/`CompleteRegistration`/`Purchase` thực sự về dataset hay tên `action_source`, `page_id`, PSID có được gửi hay không.
- ⚠ Link bot clone giảng viên hứa [14:21–14:30] không xuất hiện trong video.
- ⚠ Chưa rõ "Page Event" của Smax gửi tới đâu (Pixel khác hay dataset của page) và vì sao cần cả hai khối — chưa đối chiếu được.
- ⚠ Rủi ro vận hành chưa được giảng viên nói: mẫu tin chốt đơn phải **đúng từng chữ**; gõ sai số tiền → sai `value`; mọi tin "Em đã lên đơn…" đều bắn `Purchase` dù chưa thu tiền/giao hàng [INFERENCE].
- Ngoài phạm vi bài: chọn sự kiện chuyển đổi khi tạo chiến dịch tin nhắn, đẩy lại data cũ lên dataset, khử trùng — xem STTTV 4.5 Bài 11, Super Ads Bài 13, DMT Bài 30/33.
