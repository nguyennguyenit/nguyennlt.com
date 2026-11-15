# Bài 01 — Super Ads: Ads Funnel là gì

> Nguồn: `Bài 1 Super Ads – Ads Funnel là gì.mp4` (34:27). Transcript: `transcripts/bai-01.md`. Ảnh màn hình: `frames/bai-01/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Meta:** = đối chiếu tài liệu chính thức của Meta. Khi lời giảng khác tài liệu Meta, **lấy Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.

## 1. Tóm tắt

- Ads Funnel (phễu quảng cáo) dẫn khách hàng qua 3 tầng TOFU → MOFU → BOFU; phễu 3, 5 hay 6 tầng đều quy về 3 tầng gốc [02:13].
- **Chiều thuận** (từ trên xuống: thu khách → lọc → mua) ai cũng làm; **chiều nghịch** (kéo khách rơi rớt quay lại bằng remarketing/retargeting) mới là phần quan trọng [03:43–05:12].
- Nguyên tắc cốt lõi: **xác định chính xác khách hàng ở từng tầng**, "chất lượng là bố, chất lượng hơn số lượng" [16:46–17:13; 18:31–18:35].
- Mỗi tầng có cách tạo tệp đối tượng tùy chỉnh riêng trên Meta Ads (xem video ≥ 70 % — trên Meta chọn mốc 75 %; time on page; nhắn tin trừ đã mua; hoàn tất đăng ký trừ đã mua; tệp người mua để upsell).
- Bài lý thuyết dùng chung cho Super Ads V1 và V2 [00:01–00:44].

## 2. Khái niệm và định nghĩa

- **Ads Funnel (phễu quảng cáo)** — chiến lược tiếp thị dẫn dắt **khách hàng tiềm năng** qua các **giai đoạn khác nhau** trong **hành trình mua hàng**, từ khi biết đến sản phẩm/dịch vụ đến khi trở thành khách hàng thực sự; giúp doanh nghiệp **tối ưu hóa quảng cáo** và tương tác với khách theo **từng giai đoạn cụ thể** (chữ trên slide) [01:07–01:56].
- **TOFU** (Top of Funnel) — tầng Nhận thức (Awareness) → Quan tâm (Interest). Khách hàng **tiềm năng**: quan tâm sản phẩm nhưng **chưa để lại bất kỳ contact nào**, mình không có cách liên hệ trực tiếp [02:29; 13:51–14:03].
- **MOFU** (Middle of Funnel) — tầng Cân nhắc (Consideration) → Ý định (Intent). Khách hàng **mục tiêu**: có nhu cầu về sản phẩm nhưng chưa mua; đã nhắn tin page hoặc để lại thông tin (form, landing page) [02:42; 21:04–21:28].
- **BOFU** (Bottom of Funnel) — tầng Đánh giá (Evaluation) → Mua hàng. Khách hàng **mua hàng**: đã phát sinh hành vi mua [02:59].
- **Chiều thuận** — đi từ trên xuống dưới phễu: thu khách hàng vào → lọc → chốt mua. Dễ nhất, ai cũng làm [03:46–04:09].
- **Chiều nghịch** — đẩy ngược khách đã rơi rớt ở các tầng lên lại rồi "educate" họ xuống tiếp; thực hiện bằng remarketing hoặc retargeting, có campaign phối hợp cả hai [04:09–05:12].
- **Remarketing** (theo cách phân biệt của giảng viên) — dùng khi **có thông tin liên hệ** để **gửi trực tiếp thông điệp** cho khách: điện thoại, email, nhắn tin lại qua page/Zalo/Zalo cá nhân. Áp dụng cho khách đã vào mess hoặc hoàn tất đăng ký nhưng chưa mua [08:03–09:29; 12:15–12:40].
- **Retargeting** (theo cách phân biệt của giảng viên) — tiếp cận lại bằng **quảng cáo**; với khách **chưa có contact** (chỉ tương tác với quảng cáo) thì đây là cách duy nhất. Nguyên tắc là **xác định chính xác khách hàng tiềm năng** [09:56; 13:04–13:22]. Trên sơ đồ cuối (frame 055), cả ba nhánh TOFU, MOFU, BOFU đều nằm dưới Retargeting.
  - **Meta:** hai cách này không loại trừ nhau. Khách đã có email/số điện thoại vẫn retarget được bằng quảng cáo qua **Custom Audience từ danh sách khách hàng** (Meta đối khớp email, số điện thoại với tài khoản người dùng). Nguồn: [Meta — About customer lists](https://www.facebook.com/business/help/598014914327226).
- **Ads Upsale (upsell)** — tạo tệp người đã mua để bán thêm; gồm 2 cách: **Dynamic** (phân loại khách theo sản phẩm đã mua rồi đẩy sản phẩm liên quan) và **chạy gom** [26:02–28:07].

## 3. Sơ đồ trên whiteboard

### 3.1. Phễu và hai chiều (frame 002–007)

```mermaid
flowchart TB
  A["Nhận thức (Awareness)"] --> TOFU["TOFU — Quan tâm (Interest)"]
  TOFU --> C["Cân nhắc (Consideration)"] --> MOFU["MOFU — Ý định (Intent)"]
  MOFU --> E["Đánh giá (Evaluation)"] --> BOFU["BOFU — Mua hàng"]
  TOFU -.-> K1["Khách hàng tiềm năng"]
  MOFU -.-> K2["Khách hàng mục tiêu<br/>(có nhu cầu nhưng chưa mua)"]
  BOFU -.-> K3["Khách hàng mua hàng<br/>(phát sinh hành vi mua)"]
  TOFU -- "chiều nghịch" --> A
  MOFU -- "chiều nghịch" --> A
  MOFU -- "chiều nghịch" --> C
  BOFU -- "chiều nghịch" --> C
  BOFU -- "chiều nghịch" --> E
```

### 3.2. Hành trình thực tế (frame 013, 018, 022)

```mermaid
flowchart LR
  Content -- ads --> KTN["Kh tiềm năng"]
  KTN -- funnel --> KMT["Kh mục tiêu"]
  KMT --> KMH["Kh mua hàng"]
  KTN --> T["Tương tác với Ads"] --> RT["Retargeting"]
  KMT --> M["Mess / hoàn tất đăng ký landingpage"] --> RM["Remarketing"]
  KMH --> U["Ads upsale"]
```

### 3.3. Nguyên tắc của Ads Funnel — sơ đồ hoàn chỉnh (frame 055)

```mermaid
flowchart LR
  N["Nguyên tắc của Ads Funnel"] --> CT["Chiều thuận"]
  N --> CN["Chiều nghịch"]
  CN --> RM["Remarketing"] --> RM1["Khi gửi trực tiếp thông điệp cho<br/>khách hàng qua thông tin liên hệ"]
  CN --> RT["Retargeting"] --> RT1["Xác định chính xác kh tiềm năng"]
  RT1 --> TOFU
  RT1 --> MOFU
  RT1 --> BOFU
  TOFU --> T1["Xem hết video ads (70%)"]
  TOFU --> T2["Time on page"]
  TOFU --> T3["❌ Tương tác với bài viết hoặc quảng cáo bất kì"]
  MOFU --> M1["Đã nhắn tin với page<br/>Loại trừ đã mua hàng trong mess"]
  MOFU --> M2["Hoàn tất đăng ký<br/>Loại trừ mua hàng"]
  BOFU --> B1["Ads Upsale"]
  B1 --> D["Dynamics"]
  B1 --> G["Chạy gom"]
```

Ghi chú trên bảng: **"Chất lượng là bố, chất lượng hơn số lượng"** (frame 030).

## 4. Nguyên tắc và quy tắc giảng viên đưa ra

1. **Chiều thuận bắt buộc phải làm**: xây tuyến nội dung đưa khách từ nhận thức → cân nhắc → ý định → mua. Đây là cách ra khách đầu tiên, ra khách thẳng; ở Việt Nam phần lớn chạy kiểu này [10:42–11:35]. Tuyến nội dung cho từng giai đoạn phễu: giảng viên có bài viết trên blog riêng [11:00–11:18].
2. **Chiều nghịch cũng phải làm**: không bỏ những khách đã mất công tìm ra nhưng rơi rớt giữa phễu [04:41–04:49; 11:35].
3. **Phân biệt rõ remarketing và retargeting** — hai cái "rất là khác nhau" [10:03–10:14].
4. **Xác định khách đúng nhất, chất lượng hơn số lượng**; số lượng "không làm gì cả" [16:49–17:13; 18:31–18:35].
5. **Không gom chung khách các tầng** để chạy như "lẩu thập cẩm": mỗi tầng một kiểu khách, một tuyến nội dung; "sai một ly đi một dặm" [20:27–21:00].
6. **Không dùng tệp "tương tác với bài viết hoặc quảng cáo bất kỳ"** cho TOFU: lướt qua bấm vào đã tính là tương tác, tệp quá rộng, retarget lại gần như vô ích [17:55–19:09]. Các hành vi khác như **lưu bài viết** thì có thể cân nhắc, miễn là vẫn xét chất lượng tín hiệu [19:09–19:29].
   - **Cách chọn tín hiệu**: đặt mình vào vị trí người thật sự quan tâm sản phẩm — họ xem đi xem lại quảng cáo, vào đọc tài liệu, xem rất kỹ thông tin — rồi chọn hành vi tương ứng để tạo tệp [19:35–19:56].
7. Bài chỉ nói nguyên tắc trên Facebook; chạy TikTok/Google thì tự tư duy mở rộng [12:47–13:04].
8. **Không áp dụng máy móc**: tùy chiến dịch và cách vận hành doanh nghiệp mà thiết kế flow phễu phù hợp; kể cả cách của giảng viên cũng không ốp được cho mọi công ty [33:07–34:15].

## 5. Cách tạo tệp đối tượng cho từng tầng (Meta Ads — Đối tượng tùy chỉnh)

| Tầng | Tệp đối tượng | Thiết lập trên Meta (thấy trên màn hình) | Nguồn |
|---|---|---|---|
| TOFU | Xem hết video ads | Giảng viên: người xem ≥ 70 % video (nói, không demo trên màn hình). **Meta:** không có mốc 70 %; các mốc có sẵn là 3 giây, 10 giây, 15 giây (ThruPlay), 25 %, 50 %, **75 %**, 95 % (`video_completed`) → **chọn 75 %** cho gần ý giảng viên nhất. Nguồn: [Meta — Video ads remarketing](https://developers.facebook.com/documentation/ads-commerce/marketing-api/guides/videoads) | [14:11–15:07] |
| TOFU | Time on page (chạy chuyển đổi, có tracking on-page) | Giảng viên chỉ nói nguyên tắc [15:26–16:38], không demo tạo tệp. Trên màn hình lúc [25:32] (frame 039), dataset của giảng viên có các sự kiện `TimeOnPage_30/60/120/180/300/600_seconds`. **Meta:** đây là sự kiện tùy chỉnh do website tự gửi lên, không phải sự kiện chuẩn có sẵn; muốn dùng thì web phải cài tracking gửi các sự kiện này. Nguồn: [Meta — Conversion tracking](https://developers.facebook.com/documentation/meta-pixel/implementation/conversion-tracking) | [15:26–16:38; 25:32] |
| TOFU | ❌ Tương tác với bài viết/quảng cáo bất kỳ | Không dùng | [17:55–19:09] |
| MOFU | Đã nhắn tin với page, loại trừ đã mua trong mess | "Tạo đối tượng tùy chỉnh theo Trang Facebook": **gồm** người *đã gửi tin nhắn cho Trang của bạn* trong **15 ngày**; **loại trừ** người *đã mua hàng sau khi nhắn tin cho Trang của bạn trong Messenger* trong **15 ngày** (frame 036, 037) | [21:48–22:58] |
| MOFU | Hoàn tất đăng ký, loại trừ mua hàng | "Tạo đối tượng tùy chỉnh từ trang web": Nguồn Dataset → **gồm** sự kiện `CompleteRegistration`; **loại trừ** sự kiện `Purchase` trong **30 ngày** (frame 039, 040) | [24:39–25:52] |
| Ngữ cảnh BOFU/upsell | Người truy cập URL cụ thể (minh họa lọc tệp web theo URL) | Sự kiện *Những người đã truy cập các trang web cụ thể* → URL có chứa…, 30 ngày; ô URL để trống (frame 046, 047). Giảng viên nói đoạn này giữa phần upsell [29:42–30:12] và ví dụ áo → quần [31:08–31:21], nhưng không nói URL đó là trang sau khi mua hay landing bán hàng, nên **cấu hình này tự nó chưa xác định được người đã mua** | [30:15–30:51] |
| BOFU | Người đã mua → Ads Upsale | Tệp mua hàng (Purchase / mua hàng trong mess) để chạy Dynamic hoặc chạy gom | [25:52–28:07] |

**Lưu ý chung về "loại trừ đã mua"**: **Meta:** mỗi quy tắc gồm/loại trừ có thời gian giữ chân riêng, nên tệp chỉ loại những người có sự kiện mua **được ghi nhận trong cửa sổ loại trừ** (15 hoặc 30 ngày ở trên). "Chưa mua" là cách gọi trong mô hình phễu; thực tế phụ thuộc dữ liệu mua có được ghi nhận hay không và độ dài cửa sổ loại trừ. Nguồn: [Meta — Engagement Custom Audiences (exclusion rules)](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/engagement-custom-audiences).

**Tỷ lệ giữ chân đối tượng (retention)** — giảng viên minh họa [22:54–24:03]:
- Là số ngày "đeo bám" khách. Ví dụ để 15 ngày: khách nhắn tin page ngày 1/10 → từ ngày 16/10 không còn thấy quảng cáo, *nếu* trong thời gian đó không tương tác thêm với quảng cáo/page.
- Nếu ngày 14/10 khách lại tương tác với quảng cáo/page thì bộ đếm **reset**, tiếp tục bị đeo bám đến khoảng 29–30/10.

**Meta (chuẩn):**
- Mỗi quy tắc của tệp gồm **một sự kiện** và **một thời gian giữ chân** riêng; người dùng thuộc tệp khi có đúng sự kiện đó trong khoảng giữ chân, và tự bị loại khi hết hạn (ví dụ giữ 30 ngày: truy cập ngày 1/6 → bị loại ngày 30/6). Nguồn: [Meta — Website Custom Audiences, FAQ](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/website-custom-audiences); [Meta — Engagement Custom Audiences](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/engagement-custom-audiences).
- Vì vậy với tệp *đã gửi tin nhắn cho Trang*, chỉ **nhắn tin lại** mới giữ khách trong tệp lâu hơn; chỉ bấm quảng cáo hay tương tác khác với page thì **không** tính lại thời gian của tệp này. Ví dụ "reset" của giảng viên chỉ đúng nếu tệp dùng sự kiện rộng như `page_engaged` (mọi tương tác với Trang, bài viết, quảng cáo).
- Hết retention nghĩa là khách rời **tệp đó**, nên không còn được nhắm bởi chiến dịch dùng tệp đó; không có nghĩa họ ngừng thấy mọi quảng cáo của doanh nghiệp.

**Cập nhật tệp** [24:05–24:32]: giảng viên nói tệp tự làm mới, nêu các khoảng "2–5 ngày", "1–3 ngày" rồi nhắc lại "hay là 2–5 ngày", không chốt một khoảng; vì tệp tự cập nhật nên chỉ cần tạo một lần rồi dùng lại.

**Meta (chuẩn):**
- Ý "tạo một lần, tệp tự cập nhật" đúng.
- **Tệp từ website (pixel/dataset)**: Meta cập nhật "ngay khi có thể về mặt kỹ thuật"; người khớp quy tắc được thêm vào và đủ điều kiện nhận quảng cáo "trong vài phút". Khi thêm/bớt người (sửa tệp), cập nhật có thể mất vài giờ, quảng cáo vẫn chạy. Nguồn: [Website Custom Audiences, FAQ](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/website-custom-audiences).
- **Tệp tương tác Trang (nhắn tin, tương tác bài viết…)**: Meta liên tục thêm người tương tác; khi tạo, tệp được điền sẵn những người đã tương tác trong khoảng giữ chân. Giữ chân tối đa 730 ngày với Trang. Nguồn: [Engagement Custom Audiences](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/engagement-custom-audiences).
- Hai tài liệu Meta trên không mô tả chu kỳ làm mới cố định 1–3 hay 2–5 ngày. Chưa có căn cứ xác định nguồn gốc hai khoảng thời gian giảng viên nêu → **dùng mô tả của Meta** (cập nhật liên tục, vài phút đến vài giờ).

**Web**: giảng viên khuyên ai có website riêng thì liên kết trực tiếp với **BM (Business Manager của Facebook)** để khai thác "nhiều cái hay hơn"; bài này không nói cụ thể là tính năng gì hay cách làm [30:51–31:00].

## 6. Ví dụ minh hoạ

- **Rơi rớt trong phễu**: thu 1.000 khách tiềm năng → còn 10 khách mục tiêu → 2 người mua. 8 người còn lại không thể bỏ, phải dùng chiều nghịch [04:25–04:49].
- **Time on page**: người đọc landing 1 phút là khách tiềm năng; người vào 10 giây thì không [16:18–16:29].
- **Upsell bằng Dynamic**: khách mua cái áo thì chạy quảng cáo cái quần, không chạy lại cái áo (trừ khi sản phẩm quá đẹp hoặc đang giảm giá; người mua 2 áo trở lên là trường hợp đặc biệt, hiếm) [28:07–28:21; 31:08–31:46].
- **Case của giảng viên (noti.education)**: giảng viên mở thư viện quảng cáo trên page Facebook của mình để cho thấy đang chạy khá nhiều quảng cáo theo phễu [26:23–27:20]. Người đã kích hoạt một khoá học gần như không còn thấy quảng cáo của khoá đó nữa, chỉ thấy quảng cáo các khoá khác — vì đã phân loại tệp người mua [27:20–27:42; 28:36–29:33]. Ví dụ: người đã kích hoạt STTTv4 sẽ thấy nội dung liên quan đến branding, không thấy lại quảng cáo lặp của STTTv4 ⚠ (transcript nhiễu) [28:21–28:30].
- **Kết hợp online + offline**: ai có cửa hàng thì sau các bước phễu có thể đẩy khách đến cửa hàng nhận ưu đãi riêng cho khách trong khu vực đã xác định [32:25–33:07].

## 7. Sai lầm thường gặp và lưu ý

- Chỉ làm chiều thuận, bỏ qua khách rơi rớt giữa phễu [04:09].
- Nhầm remarketing với retargeting [10:03].
- Dùng tệp "tương tác với bài viết/quảng cáo bất kỳ" → tệp rộng, kém chất lượng [18:06].
- Gom khách mọi tầng chạy chung một nội dung [20:54–21:00].
- Upsell lại đúng sản phẩm khách vừa mua [31:21].
- Với khách chốt qua mess thì upsell khó hơn (khó phân loại theo sản phẩm); giảng viên xử lý bằng **đồng bộ chéo khách từ mess lên dataset**, hướng dẫn kỹ thuật nằm trong khoá **STTTv4** (giảng viên nói "hình như là bài 4") [29:42–30:10].
- Hai video giải thích remarketing/retargeting và tuyến nội dung từng tầng phễu nằm trong khoá **STTTv4**, để ở dưới bài này; mindmap của hai video đó dành riêng cho STTTv4, học viên Super Ads V1/V2 không lấy được [03:12–03:31; 05:15–05:50; 31:54–32:06].

## 8. Nội dung xác nhận hoặc bổ sung từ màn hình

- Định nghĩa Ads Funnel đầy đủ (mục 2) — giảng viên có đọc [01:07–01:56] nhưng transcript sai nhiều ("phế ủng cáo", "F&O"); chữ trên màn hình là bản chuẩn.
- Nhãn từng tầng phễu bằng tiếng Anh: Awareness, Interest, Consideration, Intent, Evaluation.
- Các sự kiện xuất hiện trong dataset của giảng viên: PageView, ViewContent, AddToCart, InitiateCheckout, Purchase, CompleteRegistration, ScrollDepth_25/100_percent, TimeOnPage_30/60/120/180/300/600_seconds, ClickButton (frame 039, 046). Trong đó ScrollDepth_*, TimeOnPage_*, ClickButton là sự kiện tùy chỉnh của website giảng viên, không phải web nào cũng có.
- Lựa chọn nguồn website trong hộp thoại: *Tất cả khách truy cập trang web*, *Những người đã truy cập các trang web cụ thể*, *Khách truy cập theo thời gian sử dụng* (frame 046; giảng viên không demo lựa chọn cuối).
- Số ngày giữ chân và cấu hình loại trừ cụ thể trên Meta Ads (mục 5).

## 9. Điểm đã xác minh

- "STV4", "STTV4", "FTV4", "SSTV4" trong transcript = khoá **STTTv4** của giảng viên (xác nhận từ người học).
- Ngưỡng xem video cho TOFU theo giảng viên = **70 %** [14:22–14:30]; trên Meta chọn mốc **75 %** (mục 5).
- "IBM" [30:51] = **BM — Business Manager của Facebook** (xác nhận từ người học).
- Đoạn [26:23–27:20]: chỉ mở thư viện quảng cáo của page, không có nội dung riêng trên màn hình (xác nhận từ người học).
- Chu kỳ làm mới tệp [24:12–24:20]: lấy tài liệu Meta làm chuẩn (mục 5).
- Dòng "Web chạy chuyển đổi" [30:15–30:51]: thuộc ngữ cảnh BOFU/upsell, nhưng cấu hình URL được demo chưa đủ để xác định người đã mua (mục 5).
