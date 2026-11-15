# Bài 02 — FB Funnel: Nguyên tắc (mục tiêu của Ads Funnel)

> Nguồn: `videos/Bài 02 FB Funnel – Nguyên tắc mục tiêu.mp4` (13:00). Transcript: `transcripts/bai-02.md`. Ảnh màn hình: `frames/bai-02/` (16 khung hình: trang đăng ký khoá Pre-Order trên Noti Education, sơ đồ tư duy "Ads Funnel", slide "Content Funnel + Ads Funnel", bài đăng + sơ đồ Creator/User/Nhà quảng cáo trên Facebook cá nhân của giảng viên).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **Meta** (Meta Pixel, Conversions API cho nhắn tin, Custom Audiences), **lấy tài liệu Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là "theo giảng viên".
> Liên quan: [Bài 01 — Giới thiệu](bai-01-gioi-thieu.md); khoá cũ [Super Ads v1 — Bài 01 Ads Funnel là gì](../../super-ads-v1/notes/bai-01-ads-funnel-la-gi.md), [Super Ads v1 — Bài 02 Remarketing và Retargeting trong Ads Funnel](../../super-ads-v1/notes/bai-02-remarketing-va-retargeting-trong-ads-funnel.md), [Super Ads v1 — Bài 04 Dataset và CAPI](../../super-ads-v1/notes/bai-04-dataset-va-capi.md).

## 1. Tóm tắt

- Video là phần **nguyên tắc** của khoá: Ads Funnel chỉ áp dụng cho **chạy quảng cáo trên Facebook** (mức "digital", dùng công cụ kỹ thuật của Facebook), không bàn các kênh khác [00:24–01:00].
- Dùng được cho **2 loại quảng cáo**: **quảng cáo tin nhắn** (dùng **event/sự kiện** bắt trên tin nhắn) và **quảng cáo chuyển đổi** (dùng **Pixel**) [01:00–01:38].
- Nguyên tắc chung của cả hai: **phân tầng theo hành động** — hành động càng "cao" thì người dùng càng gần hành vi mua; trong tin nhắn minh hoạ 4 bậc thang: bắt đầu nhắn → trò chuyện → để lại thông tin/được tư vấn → mua hàng [01:44–03:32].
- **Ad Funnel phụ thuộc rất nhiều vào Content Funnel**; dùng phễu **3 tầng TOFU/MOFU/BOFU** (3 hay 4 tầng chỉ là cách đếm, đều đúng) [03:34–04:49]. Lý do: chạy quảng cáo là "biến số" do nền tảng, còn **content thì người làm kiểm soát được** — "content is king" [04:49–08:15].
- Cách đi phễu: quảng cáo **chuyển đổi** dễ nhất theo **chiều thuận** (trên xuống); quảng cáo **Messenger** đặc thù hơn nên dùng **chiều ngược** (từ đáy ngược lên rồi dồn xuống) [08:37–09:12].
- **Lên quy trình cho mỗi sản phẩm** gồm 3 nhánh: **Content** (số lượng, loại: TOFU/MOFU/BOFU — bắt buộc đủ 3 loại), **Cách lấy đối tượng** (4 sự kiện Pixel: ViewContent, CompleteRegistration, AddToCart, Purchase — "lấy đúng nhất chứ không phải nhiều nhất"), **Chạy Ads** [09:15–12:06].
- Sau Purchase còn **chăm sóc sau mua** và **upsell sản phẩm mới** [11:59–12:06]; giảng viên hứa thêm một tip liên quan quảng cáo + Community + Notification ở phần cách làm [12:12–12:44].

```mermaid
flowchart TD
  A["Ads Funnel (chỉ chạy quảng cáo Facebook)"] --> B["Nguyên tắc"]
  A --> C["Cách làm (29 mục, các bài sau)"]
  B --> D["Ads Mess -> Dùng Event -> Phân tầng theo hành động"]
  B --> E["Ads Chuyển đổi -> Dùng Pixel -> Phân tầng theo hành động"]
  B --> F["Content Funnel (TOFU / MOFU / BOFU)"]
  B --> G["Lên quy trình cho mỗi sản phẩm"]
  F -->|"dễ nhất với Ads Chuyển đổi"| H["Dùng chiều thuận của Funnel"]
  F -->|"Ads Mess đặc thù"| I["Dùng chiều ngược của Funnel"]
  G --> J["Content: số lượng + loại TOFU/MOFU/BOFU"]
  G --> K["Cách lấy đối tượng: ViewContent / CompleteRegistration / AddToCart / Purchase"]
  G --> L["Chạy Ads"]
  K -->|"sau Purchase"| M["Chăm sóc sau mua + Upsell sản phẩm mới"]
```

## 2. Mở đầu và phạm vi [00:03–01:38] (frame 001)

- Màn hình đầu là trang đăng ký khoá **"Pre-Order: Ads Funnel"** trên hệ thống Noti Education [00:03–00:15]. Nội dung hiện trên trang (frame 001): "Khoá học Ads Funnel"; "Ads Funnel áp dụng cho cả quảng cáo chuyển đổi và quảng cáo tin nhắn (chạy độc lập hoặc chạy cùng nhau đều được)"; mục "Nội dung khoá học": "Remarketing khách hàng trong từng giai đoạn của phễu", "Tự động hóa về Ads Funnel…", "Chuẩn hóa hệ thống Ads Funnel dùng để RMKT…", "Upsale bằng Ads…"; "Dự kiến hoàn thành: 10/04/2023" (trang pre-order của bản 2023); thanh bên: "Cấp độ: Cơ bản", "Thời lượng: 4 giờ học", "Số bài học: 30 bài".
- Giảng viên mở bằng "tầm bộ những nội dung có trong khoá" rồi nói về nguyên tắc [00:15–00:31].
- **Phạm vi (theo giảng viên):** Ads Funnel "chỉ áp dụng cho vấn đề chạy quảng cáo và dùng phễu chạy quảng cáo", nằm ở mức **digital** và dùng công cụ **kỹ thuật** của Facebook; nhấn mạnh "chỉ chạy quảng cáo trên Facebook thôi" [00:31–00:58] (ASR: "S-Phano" = Ads Funnel ⚠).
- Nguyên tắc dùng được cho **quảng cáo tin nhắn** và **quảng cáo chuyển đổi** [01:00–01:13]:
  - Tin nhắn: dùng **event (sự kiện)** bắt trên tin nhắn [01:13–01:22].
  - Chuyển đổi: dùng **Pixel**; người chạy chuyển đổi quen Pixel, còn người chạy tin nhắn có thể lạ với Event — phần cách làm sẽ hướng dẫn chi tiết [01:22–01:38].

## 3. Nguyên tắc 1 — Phân tầng theo hành động [01:38–03:34] (frame 002)

Sơ đồ tư duy (frame 002, chụp lúc 03:43; chữ nguyên văn): nút gốc **"Ads Funnel"** → 2 nhánh **"Nguyên tắc"** và **"Cách làm"** (số "29" ở nhánh Cách làm). Nhánh "Nguyên tắc" có 4 mục:

- "Ads Mess" — "Dùng Event" — "Phân tầng theo hành động"
- "Ads Chuyển đổi" — "Dùng Pixel" — "Phân tầng theo hành động"
- "Content Funnel" (số "5")
- "Lên quy trình cho mỗi sản phẩm" (số "14")

Ý giảng (theo giảng viên):

- Cả hai cách đều **phân tầng theo hành động**: mỗi người quan tâm sản phẩm ở một mức khác nhau, được thể hiện qua hành động [01:44–02:00].
- Ví dụ trong tin nhắn (4 bậc thang) [02:07–02:35]:
  1. Người dùng **bắt đầu vào tin nhắn** → bậc thứ nhất.
  2. **Nhắn tin với page và trò chuyện** → bậc thứ hai.
  3. **Để lại thông tin, được tư vấn** → bậc thứ ba.
  4. **Mua hàng / đặt thông tin đặt hàng** → bậc thứ tư.
- **Vì sao phải phân tầng:** một action của người dùng, trên Messenger hay chuyển đổi, đều "bao hàm một ý nghĩa sâu xa hơn" [02:40–02:57]. Diễn giải mức độ [02:57–03:32]:
  - Bậc 1: chủ yếu mới "hơi hơi hứng thú" với sản phẩm.
  - Bậc 2: quan tâm vấn đề của sản phẩm, định mua hay không.
  - Bậc 3: để lại thông tin và tư vấn — "thực sự quan tâm", để tư vấn kỹ hơn, quyết định hành vi mua.
  - Bậc 4: hành vi mua. Bậc thang càng lên thì hành vi người dùng càng cao và càng sát hành vi mua.
- **Làm thế nào phân tầng đối tượng** và cách làm cụ thể: để phần "Cách làm" [02:35–02:44].

## 4. Nguyên tắc 2 — Content Funnel [03:34–08:37] (frame 003–008)

### 4.1. Slide "CONTENT FUNNEL + ADS FUNNEL" [03:34–04:49] (frame 003, 008)

- Giảng viên lấy slide từ bên ngoài ("lúc có Mega thì mình lấy trực tiếp Mega cho nó dễ") [03:42–03:53] — logo trên slide: **mega digital** — "by: megadigital.com.vn" (ASR "Mega" ⚠).
- Nội dung slide, chép nguyên văn:
  - Tiêu đề: **CONTENT FUNNEL + ADS FUNNEL**.
  - **TOFU — Top of Funnel** (nhãn bên phải: "Traffic"). Hộp bên trái: "ĐA DẠNG CONTENT / CONTENT HƯỚNG ĐỐI TƯỢNG" ↓ "XÁC ĐỊNH KHÁCH HÀNG TIỀM NĂNG" ↓ "5W - 1H" ↓ "PHÁT SINH NHU CẦU, GÂY ẤN TƯỢNG SẢN PHẨM".
  - **MOFU — Middle of Funnel** (nhãn: "Lấy Traffic RMKT"). Hộp bên trái: "CUNG CẤP THÔNG TIN SẢN PHẨM".
  - **BOFU — Bottom of Funnel** (nhãn: "Lấy Traffic RMKT"). Hộp bên trái: "HỖ TRỢ NHẬN THỨC" (chú thích nhỏ: "Đánh giá/ Review/ Voucher/ Giảm giá").
  - Hộp phải trên: "• FACEBOOK: LỌC PIXEL / PUSH PIXEL"; "• GOOGLE: GDN/ SEM".
  - Hộp phải dưới (chú giải): "Pixel: Hiểu đơn giản là công cụ theo dõi thu thập thông tin của User trên Website/ Landingpage…"; "Lọc Pixel: Lọc đối tượng trên pixel khi đã đi qua các tầng của phễu."; "Push Pixel: Đẩy dữ liệu khách hàng từ các kênh không gắn được pixel. VD: Messenger"; "GDN: Google Display Network"; "SEM: Search Engine Marketing".
- **3 tầng hay 4 tầng** [03:53–04:49] (theo giảng viên): slide có 3 hình phễu (ASR đọc nhầm "top of funnel" ba lần — đúng là Top/Middle/Bottom ⚠), nhưng giữa các phễu có 4 "khe/khu vực" (phía trên TOFU, giữa TOFU–MOFU, giữa MOFU–BOFU, phía dưới BOFU) nên chia 3 hay 4 đều đúng; "đừng cãi nhau phiếu nào mới đúng, hiểu bản chất là được". Khoá này dùng **3 tầng**.

### 4.2. Vì sao Ad Funnel phụ thuộc Content Funnel [04:49–08:15] (frame 004–006)

- Giảng viên dẫn bài chia sẻ trên Facebook cá nhân của mình về chủ đề "chạy quảng cáo đều biến số", đăng khoảng tháng 3–4 ⚠ [04:55–05:13]. Trên màn hình (frame 005–006, bài đăng + sơ đồ):
  - Tiêu đề bài: "Hiểu bản chất để làm gì cũng dễ. Áp dụng vào chạy quảng cáo." — "Tất cả quảng cáo (Facebook, TikTok …) đều là biến số."
  - 3 nhóm của platform: "Creator (sáng tạo nội dung, kết nối và tìm kiếm thêm user mới cho nền tảng)"; "User (xem nội dung từ creator, kết nối gia đình bạn bè …)"; "Nhà quảng cáo (khai thác nhóm user)".
  - Bài còn viết: 3 nhóm "luôn cân bằng với nhau", "Lấy user làm gốc"; khi nền tảng muốn push nội dung nào đó thì 1 trong 3 nhóm bị ảnh hưởng; ví dụ Facebook tăng/giảm hiển thị quảng cáo, có đợt đẩy video hài cho creator, TikTok có đợt đẩy nhà bán hàng cho TikTok Shop / livestream (đoạn cuối bị cắt trên màn hình).
  - Sơ đồ (nhãn nguyên văn): vòng tròn lớn "Platform" chứa 3 nút **Creator**, **User**, **Nhà quảng cáo**; mũi tên "giữ chân" (Creator → User), "hỗ trợ" (Creator ↔ Nhà quảng cáo), "trả tiền" (Nhà quảng cáo → Platform), "khai thác" (Nhà quảng cáo → User); từ User ra ngoài: "kết nối user mới" → User, "Kết nối nền tảng mới" → User.
- Lập luận (theo giảng viên) [05:17–07:58]:
  - Mọi nền tảng (TikTok, Facebook, YouTube, Google) đều gồm 3 nhóm: **Creator**, **User**, **Nhà quảng cáo** [05:17–05:37].
  - Creator tạo nội dung **giữ chân user**; nhà quảng cáo **khai thác** user đó; creator cũng **hỗ trợ** nhà quảng cáo làm nội dung (booking, review…) [05:37–06:24].
  - User ở lại nền tảng nhờ creator, kết nối bạn bè hoặc sang nền tảng mới (ví dụ chia sẻ video TikTok sang Facebook) → "một cái vòng quay" [06:24–06:53].
  - Vì vậy **chạy quảng cáo là biến số**: khi nền tảng thay đổi (đẩy nội dung, cập nhật tính năng) thì không ổn định, giá lúc đắt lúc rẻ — kể cả nhà quảng cáo cố ổn định thì "hôm đắt hôm rẻ vẫn bình thường" [07:12–07:34].
  - Ngược lại **chất lượng content hoàn toàn kiểm soát được**, "mỗi ngày làm tốt hơn một chút"; **"content is king"** [07:38–07:58].
  - Nhiều người lầm tưởng chạy quảng cáo tốt có thể làm được mọi thứ — giảng viên khuyên xem xét lại; mục đích chỉ là để hiểu bản chất nền tảng [07:58–08:15].
- Bài viết về Content Funnel nằm trên blog của giảng viên (ASR tên miền "bloggiaoathang.com" ⚠ — chưa xác minh được tên miền); sẽ có link ở đầu/cuối video [08:15–08:35].

### 4.3. Chiều thuận và chiều ngược [08:37–09:15] (frame 004, 007–009)

- Sơ đồ tư duy (frame 007, chụp lúc 09:04) mở nhánh **"Content Funnel"** gồm: ảnh slide "CONTENT FUNNEL + ADS FUNNEL" (mục 4.1) và 2 dòng chú thích, chữ nguyên văn:
  - "Dễ nhất là áp dụng với Ads Chuyển đổi" — "Dùng chiều thuận của Funnel"
  - "Ads Mess đặc thù sẽ trong Mess" — "Dùng chiều ngược của Funnel"
- Lời giảng (theo giảng viên) [08:37–09:15]:
  - **Chuyển đổi:** dễ nhất là theo **chiều thuận**, tức đi **từ trên xuống** (TOFU → MOFU → BOFU) [08:37–08:57].
  - **Messenger** (khách đã vào hộp thoại): cách dễ nhất là **chiều ngược** — đi từ phần **đáy** (đối tượng đã mua/đã để lại thông tin) **ngược lên trên rồi dồn xuống**; sẽ hướng dẫn kỹ ở phần sau [09:04–09:15]. Câu [08:57–09:04] bị ASR lỗi ("đạt thù ở trong Messenger") ⚠.

## 5. Nguyên tắc 3 — Lên quy trình cho mỗi sản phẩm [09:15–12:07] (frame 009–016)

Sơ đồ tư duy mở rộng (frame 010–016), nhánh **"Lên quy trình cho mỗi sản phẩm"** (chữ nguyên văn):

- **Content** → "Số lượng content"; "Loại content" → **TOFU**, **MOFU**, **BOFU** (ba nhãn tô màu xanh ngọc / vàng / đỏ).
- **Cách lấy đối tượng** → **Viewcontent**, **Complete Registration**, **Add to Cart**, **Purchase** (tô màu xanh / vàng / vàng / đỏ); nhánh con của Purchase: **"Chăm sóc sau mua"**, **"Upsale sản phẩm mới"**.
- **Chạy Ads** (chưa mở rộng).

Ý giảng (theo giảng viên):

- Mỗi ngành sản phẩm/dịch vụ có nội dung phù hợp riêng; nên học thêm **Insight** để hiểu đối tượng làm nội dung — giảng viên dạy Insight kỹ ở phần Membership của khoá khác; nếu không học thì tự tìm theo 3 từ khoá: **phân tích Insight sản phẩm**, **phân tích Insight khách hàng**, **phân tích đối thủ** (ASR "Squash của đối thủ" ⚠) [09:15–09:59].
- **Content:** có **số lượng content bao nhiêu là đủ** (con số sẽ nêu ở phần sau) và **các loại content**; khi chạy phễu này **bắt buộc làm đầy đủ 3 loại content** TOFU/MOFU/BOFU — "không thể thiếu được" [09:59–10:18].
- **Cách lấy đối tượng:** dùng **event/Pixel** để lọc đối tượng; giảng viên chọn **4 đối tượng**: view content, hoàn tất đăng ký (Complete Registration), add to cart, purchase [10:18–10:44].
- **Nguyên tắc chất lượng tệp:** cần lấy **đúng nhất**, không phải **nhiều nhất**; tệp càng đúng thì khi mở rộng sau này sai số càng ít [10:44–11:04]. Ví dụ minh hoạ: tệp 1.000 khách đúng 100% thì nhân lên 10/100/1.000 lần tỷ lệ đúng vẫn 100%; còn tệp 1.000 người nhưng tỷ lệ đúng thấp thì khi nhân lên x10, x20, x30 kích thước rất lớn → tiền chạy quảng cáo cho phần sai rất lãng phí [11:04–11:42]. Cách lọc cụ thể ở phần dưới [11:42–11:50].
- Sau khi list đủ các mục trên thì chạy quảng cáo; riêng **Purchase** có thêm **chăm sóc khách sau mua** và **upsell sản phẩm mới** [11:50–12:06].
- Đây là phần nguyên tắc "sẽ suy suốt hết cả quy trình hướng dẫn của khoá" [12:05–12:12].

## 6. Tip hứa ở phần cách làm [12:12–13:00]

- Giảng viên sẽ hướng dẫn thêm một tip liên quan **quảng cáo và Community cộng Notification** để Ads Funnel đạt hiệu quả tốt nhất; ban đầu định đưa vào khoá khác ("Apply" ⚠) nhưng quyết định đưa luôn vào khoá này [12:12–12:44].
- Kết phần nguyên tắc/giới thiệu; phần tiếp theo là **cách làm** [12:47–12:58].

## 7. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Quảng cáo chuyển đổi dùng **Pixel** với 4 sự kiện **ViewContent, CompleteRegistration, AddToCart, Purchase** [10:18–10:44] | Meta Pixel reference liệt kê đủ cả 4 sự kiện chuẩn: **ViewContent** — "Một lượt truy cập vào trang web mà bạn quan tâm (ví dụ: trang sản phẩm hoặc trang đích)"; **AddToCart** — "Khi một sản phẩm được thêm vào giỏ hàng"; **CompleteRegistration** — "Khi một mẫu đăng ký được hoàn tất"; **Purchase** — "Khi giao dịch mua được thực hiện hoặc quy trình thanh toán hoàn tất" (bắt buộc kèm `currency` và `value`) | **Khớp** (tên và ý nghĩa 4 sự kiện). **Bổ sung:** Meta còn nhiều sự kiện chuẩn khác (ví dụ `Lead`, `Contact`); 4 sự kiện là lựa chọn của giảng viên. Lưu ý Meta: ViewContent chỉ báo có người truy cập URL, "chứ không cho biết người này xem hay làm gì trên trang đó" — nên chất lượng tệp ViewContent phụ thuộc cách cài sự kiện |
| Quảng cáo tin nhắn dùng **event** bắt trên tin nhắn [01:13–01:22] | Conversions API cho Kinh doanh hội thoại hỗ trợ các sự kiện: Mua hàng (Purchase), LeadSubmitted, InitiateCheckout, AddToCart, ViewContent, OrderCreated, OrderShipped, OrderDelivered, OrderCanceled, OrderReturned, CartAbandoned, QualifiedLead, RatingProvided, ReviewProvided. "Sự kiện nhắn tin sẽ chỉ biểu thị hoạt động tương tác của khách hàng trong chuỗi tin nhắn, chứ không phải lượt chuyển đổi diễn ra trên các kênh khác như trang web" | **Khớp** về việc có sự kiện cho tin nhắn. **Bổ sung:** Meta không có sự kiện nào tên là "bắt đầu nhắn tin/trò chuyện" trong danh sách này; 4 "bậc thang" tin nhắn của giảng viên [02:07–02:35] là mô hình của giảng viên, không phải danh mục sự kiện của Meta |
| Phân tầng đối tượng theo hành động trên Facebook [01:44–03:32] | Custom Audience tương tác Trang có sẵn các quy tắc theo hành động: `page_messaged` ("Những người dùng đã gửi tin nhắn cho Trang của bạn"), `page_cta_clicked`, `page_post_interaction`, `page_or_post_save`…; Custom Audience website lọc theo sự kiện/URL với `retention_days` từ **1 đến 180 ngày** | **Khớp** về nguyên lý (Meta cho tạo tệp theo hành động và thời gian giữ chân). Tên "tầng"/"bậc thang" là cách gọi của giảng viên |
| Phễu **TOFU/MOFU/BOFU**, 3 hay 4 tầng đều đúng [03:53–04:49] | Tài liệu Meta đã đọc **không định nghĩa** TOFU/MOFU/BOFU hay số tầng phễu | **Không đối chiếu được** — khung marketing của giảng viên/slide Mega Digital, không mâu thuẫn Meta |
| Chiều thuận cho chuyển đổi, chiều ngược cho Messenger [08:37–09:15] | Tài liệu Meta không quy định thứ tự đi phễu | **Không đối chiếu được** — phương pháp của giảng viên (xem [Super Ads v1 — Bài 02](../../super-ads-v1/notes/bai-02-remarketing-va-retargeting-trong-ads-funnel.md)) |
| Tệp "đúng nhất, không phải nhiều nhất"; sai số khi nhân tệp [10:44–11:42] | Tài liệu Meta đã đọc không nêu quy tắc/tỷ lệ này | **Không đối chiếu được** — lập luận minh hoạ của giảng viên (con số 1.000 người/100% chỉ là ví dụ) |
| Mô hình nền tảng Creator/User/Nhà quảng cáo; chạy quảng cáo là "biến số"; "content is king" [05:17–07:58] | Meta không có tài liệu mô tả mô hình 3 nhóm này | **Không đối chiếu được** — quan điểm của giảng viên (bài đăng cá nhân trên màn hình) |
| "Purchase → chăm sóc sau mua, upsell" [11:59–12:06] | Purchase là sự kiện mua hoàn tất theo Meta (dòng trên); chăm sóc/upsell là hoạt động của doanh nghiệp | **Bổ sung** — Meta chỉ định nghĩa sự kiện; việc tái tiếp cận người đã mua là lựa chọn chiến dịch |

Nguồn: [Meta — Meta Pixel reference (sự kiện chuẩn)](https://developers.facebook.com/documentation/meta-pixel/reference); [Meta — Conversions API for Business Messaging](https://developers.facebook.com/documentation/ads-commerce/conversions-api/business-messaging); [Meta — Website Custom Audiences](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/website-custom-audiences); [Meta — Engagement Custom Audiences](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/engagement-custom-audiences).

## 8. Nội dung xác nhận hoặc bổ sung từ màn hình

- Chép nguyên văn ở các mục 2–5: trang đăng ký Pre-Order (frame 001), sơ đồ tư duy "Ads Funnel" (frame 002, 004, 007, 009–016), slide "CONTENT FUNNEL + ADS FUNNEL" (frame 003, 008), bài đăng + sơ đồ Creator/User/Nhà quảng cáo (frame 005–006).
- Số trên sơ đồ tư duy: "Cách làm" = 29, "Content Funnel" = 5, "Lên quy trình cho mỗi sản phẩm" = 14 (số mục con ẩn) — **ảnh màn hình xác nhận**, transcript không nói.
- Bài đăng Facebook (frame 005) hiện thời gian đăng và số lượt tương tác; chỉ ghi nhận có bài đăng, không chép số liệu.
- **Không chép:** tên và nội dung bình luận của người khác dưới bài đăng, ảnh đại diện, thanh công cụ/tài khoản người dùng, giá tiền hiển thị trên trang pre-order (không liên quan nội dung kiến thức).
- Không có ID tài khoản quảng cáo/BM/page/pixel/dataset, token, số điện thoại hay email nào hiện trên màn hình trong video này.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 9. Điểm đã xác minh / cần xem lại

- ASR: "S-Phano" = Ads Funnel; "Connected Education" = Noti Education; "truyền đổi / truyền thổi" = chuyển đổi; "tiêm nhắn" = tin nhắn; "phân tầng đeo hoạt động" = phân tầng theo hành động; "top of funnel" lặp 3 lần = TOFU/MOFU/BOFU; "phiếu" = phễu; "Mega" = Mega Digital (logo trên slide); "xe" = share; "Squash" ⚠; "Apply" ⚠.
- ⚠ Câu [08:57–09:04] ("Chạy quảng cáo Messenger và đạt thù ở trong Messenger") bị ASR lỗi; ý được suy ra từ chú thích trên sơ đồ ("Ads Mess đặc thù sẽ trong Mess — Dùng chiều ngược của Funnel") [INFERENCE].
- ⚠ "Chiều ngược … đi từ phần đối này ngược lên trên rồi dồn xuống" [09:04–09:12]: "phần đối này" có thể là phần đáy/BOFU (đối tượng đã mua/để lại thông tin) — chi tiết chờ bài cách làm [INFERENCE].
- ⚠ Thời điểm đăng bài chia sẻ "tháng 3–4" [05:08–05:13] không chắc (màn hình hiển thị dạng "3 tháng 4 lúc …" mơ hồ).
- ⚠ Tên miền blog [08:25] chỉ có ASR "bloggiaoathang.com" — không xác minh; link thật sẽ do giảng viên gắn ở đầu/cuối video (chưa thấy trong video này).
- ⚠ "Số lượng content bao nhiêu là đủ" [10:05] chỉ là tiêu đề nhánh; con số cụ thể chưa nêu trong bài này.
- ⚠ Phần "Community + Notification" [12:21] chưa nêu chi tiết — chờ bài cách làm.
- Mâu thuẫn nhỏ về thuật ngữ: giảng viên gọi "quảng cáo tin nhắn" lúc là "chạy quảng cáo Messenger", lúc "Ads Mess" — cùng một loại.
- Chưa có nguồn Meta cho thuật ngữ "phân tầng", TOFU/MOFU/BOFU, chiều thuận/ngược — đã ghi "Không đối chiếu được" ở mục 7.
