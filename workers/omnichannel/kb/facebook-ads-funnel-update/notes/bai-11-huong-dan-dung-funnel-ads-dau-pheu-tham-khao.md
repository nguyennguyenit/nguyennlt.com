# Bài 11 — FB Funnel: Hướng dẫn dùng Funnel Ads đầu phễu (tham khảo)

> Nguồn: `videos/Bài 11 FB Funnel – Hướng dẫn dùng Funnel Ads đầu phễu (tham khảo).mp4` (06:33). Transcript: `transcripts/bai-11.md`. Ảnh màn hình: `frames/bai-11/` (16 khung hình: sơ đồ tư duy "Ads Funnel" nhánh Content/Thuần Ads, bảng content TOFU/MOFU/BOFU, hộp thoại tạo chiến dịch, màn hình thiết lập nhóm quảng cáo, nền tảng chatbot với khối sự kiện Purchase, Thư viện quảng cáo Meta).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **Meta** (Custom Audiences từ trang web, Custom Audiences tương tác, Lookalike, Campaign API, Meta Pixel), **lấy tài liệu Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 02](bai-02-nguyen-tac-muc-tieu.md) (nguyên tắc mục tiêu), [Bài 03](bai-03-content-cuc-ki-quan-trong.md) (content TOFU), [Bài 05](bai-05-su-kien-tren-landingpage.md) (sự kiện landing), [Bài 09](bai-09-nguyen-tac-mix-ads-chuyen-doi-ads-mess-tham-khao.md) (1 pixel cho cả hai luồng), [Bài 10](bai-10-huong-dan-dung-funnel-ads-cho-khach-hang-vao-he-thong-ma-chua-mua-hang-tham-khao.md) (bài ngay trước: tệp đã vào hệ thống mà chưa mua).

## 1. Tóm tắt

- Bài nối tiếp Bài 10: Bài 10 dùng tệp người đã vào landing/Messenger mà chưa mua; bài này hướng dẫn **cách tìm những người đó** bằng quảng cáo **tầng phễu đầu tiên (TOFU)** [00:03–00:21, 01:34–01:52].
- Setup (theo giảng viên): chỉ cần "set cam" rồi chọn đích là **trang web** (hoặc **Messenger**) [00:30–01:31]. Màn hình cho thấy chiến dịch chọn mục tiêu **Lưu lượng truy cập** (không phải Doanh số) [00:43, 00:51] — xem ⚠ mục 6.
- Nội dung chạy là **content TOFU** trong sơ đồ "Ads Funnel" ("Phát sinh nhu cầu và gây ấn tượng"); đăng thêm nội dung thông tin sản phẩm trên fanpage và chạy thẳng vào [01:54–02:17].
- Điểm đến: tin nhắn → Messenger; chuyển đổi → link website; landing page thường không áp dụng (⚠ ASR) nhưng có **pre-landing** thì vẫn đổ được [02:20–02:39].
- Tệp người vào (landing / website / Messenger) đã có sự kiện trên Pixel nên tạo được đối tượng và **tái sử dụng như Bài 10** [02:44–03:09].
- Lý do chạy đầu phễu thay vì bán luôn: sản phẩm giá ~1–2 triệu khó bán trực tiếp, cần **awareness** [03:25–03:45]; cách này làm tăng organic và đưa khách từ trạng thái organic sang phát sinh nhu cầu → khép vòng funnel [03:49–04:21].
- Áp dụng được cho cả Messenger và chuyển đổi; trọng tâm là **content**; cần **chạy từ từ, thời gian dài**, cần đủ lượng sự kiện Pixel, không "làm một phát ăn ngay" [04:35–05:17].
- Hệ thống chạy ổn định, ít đổi: lâu không đụng lại, chỉ thêm nội dung khi có sản phẩm mới [05:45–06:13].
- **Giảng viên không nêu** ngân sách, tối ưu hóa, loại trừ cụ thể cho TOFU; chỉ màn hình mới cho thấy thiết lập (mục 6).

```mermaid
flowchart TD
  C["Content TOFU (sơ đồ Ads Funnel)"] -->|"chạy thẳng"| T["Quảng cáo đầu phễu"]
  F["Bài đăng thông tin sản phẩm trên fanpage"] -->|"chạy thẳng"| T
  T -->|"tin nhắn"| M["Messenger"]
  T -->|"chuyển đổi"| W["Link website / pre-landing"]
  M -->|"sự kiện"| P["Pixel"]
  W -->|"sự kiện"| P
  P -->|"tạo đối tượng"| A["Tệp đã vào hệ thống"]
  A -->|"tái sử dụng như Bài 10"| B["MOFU / BOFU, loại trừ người đã mua"]
```

## 2. Vì sao chạy đầu phễu, không bán luôn [03:11–04:21]

- Câu hỏi nhiều bạn thắc mắc: tại sao phải chạy bước tìm khách ở đầu phễu mà không chạy bán hàng luôn [03:11–03:27].
- Trả lời (theo giảng viên): sản phẩm giá khoảng 1–2 triệu mà chạy bán hàng luôn thì "rất là khó" vì sản phẩm giá cao cần **awareness**, tức tăng độ nhận diện [03:27–03:45].
- Chạy Messenger (hoặc chuyển đổi) thẳng vào nội dung này chính là **tăng organic**, chuyển khách từ trạng thái organic sang trạng thái phát sinh nhu cầu và cần thêm thông tin sản phẩm; khi đã cung cấp đủ thông tin thì "được một vòng hoàn thiện" [03:49–04:21].
- Cách này dùng được cho cả Messenger lẫn chuyển đổi [04:27–04:40], tập trung chủ yếu vào content: "làm content cho mượt là được" [04:40–04:51].

## 3. Setup quảng cáo đầu phễu [00:30–02:44]

- Chỉ việc "set cam" [00:30]; ví dụ chạy chuyển đổi thì chọn "lưu lượng trung cập" (ASR = **Lưu lượng truy cập**) [00:36–00:45]; tiếp theo chọn **trang web** [00:45–00:58].
- Giảng viên nói sẽ hướng dẫn "cách thuần như bên mình đang chạy", cho xem trang web đang chạy vào; trang là trang Google gặp thông tin (⚠ ASR) [00:58–01:26].
- Hoặc chạy Messenger thì đẩy đến Messenger [01:26–01:34].
- Nội dung chạy: những nội dung trong sơ đồ tư duy (mục 4); "chạy trực tiếp bằng những nội dung như thế để hướng khách hàng vào" [01:49–02:09]; đăng thêm nội dung thông tin sản phẩm trên fanpage và chạy thẳng [02:09–02:17].
- Điểm đến [02:20–02:39]: tin nhắn → đổ trực tiếp vào Messenger; chuyển đổi → đổ vào link website; landing page "thì mình bị áp dụng" (⚠ ASR, có thể là "không áp dụng"); nếu làm **pre-landing** thì vẫn đổ vào được.
- Ba cửa vào: landing (1), website (2), Messenger (3) [02:39–02:48]; sự kiện đã lên Pixel (Bài trước) nên tạo được đối tượng [02:48–03:05].

## 4. Nội dung (sơ đồ tư duy "Ads Funnel", nguyên văn) [01:49–02:09; frame 007 01:59, 010 03:49, 015 06:16]

Nhánh gốc **Content** → **TOFU** → "Phát sinh nhu cầu và gây ấn tượng":

- "Nhu cầu phát sinh từ" → "Nỗi đau".
- "So sánh tạo ra tò mò" (ghi chú: "Educate user") → liên kết YouTube (không chép).
- "KOLs/ KOCs sử dụng sản phẩm" (ghi chú: "Chỉ cần xuất hiện chưa cần review hay giới thiệu gì đã tạo ra sự tò mò rồi").
- "Nỗi sợ".
- "FOMO" (ghi chú: "Nếu dùng FOMO tại đây thì đây là đảo ngược Funnel") → "Sợ bỏ lỡ cơ hội"; "Funnel đi ngược" → "Sợ bỏ lỡ -> tìm hiểu công dụng -> tính năng -> xác minh -> … thêm -> hành vi mua" (phần giữa bị cắt khỏi khung hình ⚠).
- "Đứng cạnh TOP ngành" → liên kết bài viết trên blog của giảng viên về "cách nâng cao hình ảnh sản phẩm trong mắt khách hàng".

Các nhánh khác (cùng khung hình, giảng viên không đọc trong bài này):

- **MOFU**: "Cung cấp thông tin" (ghi chú: "Tạo ra ma trận thông tin càng nhiều càng tốt") → Ví dụ: "Thông tin sản phẩm", "Chức năng sản phẩm", "Thành phần cấu tạo", "Xác thực thương hiệu, nguồn gốc", "Sử dụng sản phẩm cùng sản phẩm TOP ngành"; "Gắn với sản phẩm trong phần cung cấp thông tin"; "Gây tranh luận"; "Trang cung cấp thông tin" → "Chuyển đổi".
- **BOFU**: "Hỗ trợ nhận thức" → "Action mua hàng: Voucher, coupon, review, timline mua hàng ( pre order )"; "FOMO" → "Sợ bỏ lỡ cơ hội" → "Ví dụ" → "ddos web"; "Trang bán hàng"; "FOMO" (ghi chú: "Nếu dùng FOMO tại đây thì đây là đảo ngược Funnel").
- **Landingpage**: "Content để chạy" → TOFU; "Landingpage" → MOFU->BOFU; "Khuyên mn nên chạy trên website".

Nhánh **Thuần Ads → Chuyển đổi / Mess** (frame 001 00:24, 016 06:31): "Setup theo pixel vì pixel cung cấp sẵn sự kiện tracking" → Landingpage (Viewcontent, Complete Registration, Purchase); Website (Viewcontent, Complete Registration, Add to Cart, Purchase). Mess → "Quy định sự kiện trong Mess" → "Nếu bắt được đầy đủ sự kiện và có CRM trả thông tin" (Vào Mess, nhắn tin → Viewcontent; Để lại SĐT → Complete Registration; Đặt hàng → Add to Cart → Recurring; Nhận hàng thành công → Purchase) / "Hoặc đơn giản như này" (Vào Mess, nhắn tin → Viewcontent; Để lại SĐT → Complete Registration; Đặt hàng → Purchase → Recurring). Các nhánh khác: "MIX", "Setup Ads chạy liên tục" → "Tạo đối tượng" / "Cho đối tượng chạy", "Ads + Community + Notification", "Upsale bằng Ads".

Bảng content (frame 002 00:33, 008 02:49, 012 04:11; nguyên văn cột): Sản phẩm | Funnel | Tiêu đề | Content (text) | Đính kèm (img/video). Dòng 1–5 **TOFU**, 6–10 **MOFU**, 11–13 **BOFU**; ô còn là mẫu trống ("Add a paragraph text here. Click to the textbox to customize content, font style, color of your paragraph", "URL đính kèm"). Bảng chỉ để tham chiếu content tầng đầu; không có nội dung thật.

## 5. Tái sử dụng tệp và vòng lặp funnel [02:44–03:09, 04:51–06:13]

- Đã hướng dẫn cách lấy toàn bộ sự kiện ra Pixel: Landing có Pixel, website có Pixel nên tạo được đối tượng [02:48–03:05]. Cách tái sử dụng đối tượng: "đã hướng dẫn ở phần về trước" [03:05–03:11] (Bài 10).
- Màn hình nền tảng chatbot (frame 009, 03:19): nhóm **EVENT PIXEL** gồm Viewcontent, Complete Registration, Add to Cart, Purchase, Purchase-2, Purchase-3; nhóm **RECURRING** gồm Recurring, ok, stop, upsale; trong khối "Purchase" có tin nhắn xác nhận đơn và khối "Page Event" gửi sự kiện **Add to Cart** (Currency VND, Content Type product) qua "Facebook Pixel" (Event Name: AddToCart). Giảng viên không giải thích khung hình này (chỉ nhắc "sự kiện ... trên Pixel", [02:48–03:05]). `[INFERENCE]` minh hoạ cách Messenger đẩy sự kiện về Pixel; chi tiết ở Bài 06–07 (outdate).
- Cách này **cần thời gian**: cần số lượng khách/sự kiện Pixel đủ lớn thì mới hiệu quả; "không thể làm một phát ăn luôn" [04:51–05:17].
- Hy vọng triển khai dần sẽ có hệ thống chạy liên tục như hệ thống "F1" của giảng viên (⚠ ASR, tên không rõ) [05:17–05:45].
- Giảng viên đã lâu không đụng lại; có sản phẩm/nội dung mới thì thêm và chạy thêm; nội dung bán hàng, đầu, thân, cuối phễu đều không cần tạo mới quá nhiều, trừ khi có sản phẩm mới [05:45–06:13]. Kết: "đây là cách dễ nhất" [06:13–06:20]; làm cho "Ad Funnel" này [06:20].

## 6. Cấu hình hiển thị trên màn hình (Trình quản lý quảng cáo) [00:43–06:00]

Giảng viên chỉ nêu mục tiêu và đích đến; phần còn lại chỉ có trên màn hình, nguyên văn:

| Mục | Trên màn hình |
|---|---|
| Chiến dịch — mục tiêu (frame 003 00:43, 004 00:51) | **Lưu lượng truy cập** đang chọn (các mục tiêu: Mức độ nhận biết, Lưu lượng truy cập, Lượt tương tác, Khách hàng tiềm năng, Quảng cáo ứng dụng, Doanh số); "Phù hợp với: Lượt click vào liên kết, Lượt xem trang đích, Messenger và WhatsApp, Cuộc gọi" |
| Tên | Chiến dịch "A"; nhóm quảng cáo "A"; quảng cáo "A" |
| Nhóm quảng cáo — Chuyển đổi (frame 011 03:57) | **Vị trí chuyển đổi**: Trang web (đang chọn; các lựa chọn: Trang web, Ứng dụng, Messenger, WhatsApp, Cuộc gọi) |
| Tính năng phân bổ nội dung động (frame 011) | **Tắt** |
| Ngân sách & lịch chạy (frame 011) | **Ngân sách hàng ngày 400.000 ₫** (VND) kèm cảnh báo vàng "Ngân sách nhóm quảng cáo daily (400.000 ₫) của bạn có vẻ cao hơn mức bình thường…"; "Đặt ngày kết thúc" chưa tích (frame 013, 05:34) |
| Đối tượng (frame 006 01:41, 013 05:34) | Tab "Tạo đối tượng mới"; **Đối tượng tùy chỉnh**: ô tìm kiếm trống, nút "Loại trừ" chưa dùng (không chọn đối tượng nào); Vị trí: Việt Nam; Tuổi: 18 - 65+; Giới tính: Tất cả giới tính; Nhắm mục tiêu chi tiết: "Tất cả thông tin nhân khẩu học, sở thích và hành vi"; Nhắm mục tiêu chi tiết Advantage: **Tắt**; Ngôn ngữ: Tất cả ngôn ngữ |
| Xác định đối tượng (frame 011, 006, 013) | Chỉ báo "Lựa chọn đối tượng của bạn khá rộng"; Quy mô đối tượng ước tính: 68.500.000 - 80.600.000 |
| Kết quả hàng ngày ước tính (frame 011) | Số người tiếp cận 9,5K - 27K; Lượt click vào liên kết 395 - 1,1K |

Đối chiếu với lời giảng: màn hình cho thấy mục tiêu là **Lưu lượng truy cập**, vị trí chuyển đổi là **Trang web**, đối tượng **rộng, không include/exclude đối tượng tùy chỉnh nào** — tức TOFU ở đây chạy lạnh (cold), không dùng tệp Bài 10. `[INFERENCE]` vì giảng viên không nói gì về đối tượng, tối ưu hóa, vị trí hiển thị, ngân sách; không rõ 400.000 ₫ là mức thực dùng hay mặc định demo.

Thư viện quảng cáo Meta (frame 014, 06:00): hiển thị nhóm "Khởi chạy Tháng 1 năm 2022" và "Khởi chạy Tháng 12 năm 2021" của một thương hiệu, trạng thái "Hoạt động", mỗi mục "3 quảng cáo sử dụng nội dung và văn bản này". Giảng viên không nhắc tới khung hình này [05:45–06:09]; `[INFERENCE]` minh hoạ nội dung chạy lâu không đổi.

## 7. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Chọn mục tiêu chiến dịch Lưu lượng truy cập cho TOFU (màn hình 00:43) và nói "chạy chuyển đổi thì chọn lưu lượng" [00:36–00:45] | Tài liệu `campaigns` liệt kê `objective` gồm `OUTCOME_AWARENESS, OUTCOME_ENGAGEMENT, OUTCOME_LEADS, OUTCOME_SALES, OUTCOME_TRAFFIC…` | **Khớp** về việc Traffic là mục tiêu riêng; **Bổ sung**: Meta tách `OUTCOME_TRAFFIC` và `OUTCOME_SALES`, nên "chuyển đổi" (bán hàng) ≠ Lưu lượng truy cập; lời nói lẫn thuật ngữ (⚠ mục 8) |
| Sự kiện trên Pixel cho phép tạo đối tượng web [02:48–03:05] | "Tạo đối tượng tùy chỉnh gồm những người dùng đã truy cập hoặc thực hiện hành động cụ thể trên trang web của bạn bằng cách sử dụng Meta Pixel, quy tắc đối tượng và sự kiện" | **Khớp** |
| Tái sử dụng đối tượng, không phải tạo lại [03:05–03:11] | "Meta sẽ tự động cập nhật đối tượng này dựa trên chính sách giữ chân mà bạn thiết lập" | **Khớp** |
| Đối tượng từ Messenger [02:39–03:05] | Trang Meta nêu lợi ích loại trừ "những người đã chuyển đổi qua tin nhắn của bạn" | **Khớp về ý**; **Bổ sung**: chỉ đúng khi sự kiện Messenger thật sự đã vào nguồn dữ liệu (Bài 06–07 outdate, Bài 09) |
| ViewContent/CompleteRegistration/Purchase trong sơ đồ (mục 4, frame 001) | Pixel reference: ViewContent "Một lượt truy cập vào trang web mà bạn quan tâm… sẽ cho bạn biết nếu có người truy cập vào URL của trang web, chứ không cho biết người này xem hay làm gì trên trang đó" | **Khớp**; **Bổ sung**: ViewContent chỉ nói đã mở URL, không đo mức đọc nội dung |
| Cần lượng sự kiện Pixel đủ lớn thì mới hiệu quả [05:00–05:12] | Lookalike: "Nếu Đối tượng tùy chỉnh của bạn có ít nhất 100 người, thì bạn có thể tạo đối tượng tương tự"; "Đối tượng gốc phải có ít nhất 100 thành viên" | **Bổ sung**: Meta chỉ nêu ngưỡng tối thiểu 100 cho lookalike; không nói con số cần cho "hiệu quả" của funnel; giảng viên không nhắc lookalike |
| Chạy tin nhắn/Messenger làm điểm đến [02:20–02:28] | Màn hình có "Messenger" ở Vị trí chuyển đổi (frame 011); không có trang chính thức đối chiếu riêng cho cấu hình này | **Không đối chiếu được** (chỉ có UI) |
| TOFU tăng organic / khách từ organic sang nhu cầu [03:49–04:21] | Meta: đối tượng tùy chỉnh tương tác "dựa trên những người đã tương tác với nội dung của bạn trên Facebook hoặc Instagram" (Trang, trang kinh doanh Instagram…); lookalike cho mục tiêu "thu hút fan… nâng cao mức độ nhận biết về thương hiệu" | **Bổ sung**: Meta có sẵn cách gom người tương tác với nội dung TOFU và nhân rộng; giảng viên không nhắc trong bài này |
| Sản phẩm 1–2 triệu cần awareness [03:27–03:45]; không cần đổi content liên tục [05:45–06:13] | Không có tài liệu chính thức | **Không đối chiếu được** (kinh nghiệm giảng viên) |
| Đối tượng rộng 18–65+, Việt Nam, không dùng Advantage chi tiết (màn hình) | Không đọc được trang Meta cho tính năng "Nhắm mục tiêu chi tiết Advantage" (trang tham chiếu cơ bản không đề cập; trang advantage-audience trả 404) | **Không đối chiếu được** |

Nguồn: [Meta — Đối tượng tùy chỉnh từ trang web](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/website-custom-audiences); [Meta — Đối tượng tùy chỉnh tương tác](https://developers.facebook.com/docs/marketing-api/audiences/guides/engagement-custom-audiences); [Meta — Đối tượng tương tự](https://developers.facebook.com/docs/marketing-api/audiences/guides/lookalike-audiences); [Meta — Chiến dịch quảng cáo (campaign)](https://developers.facebook.com/docs/marketing-api/reference/ad-campaign-group); [Meta — Tài liệu tham khảo Meta Pixel](https://developers.facebook.com/docs/meta-pixel/reference) (tất cả HTTP 200 trong phiên, đọc được nội dung).

## 8. Nội dung xác nhận hoặc bổ sung từ màn hình

- Mục tiêu **Lưu lượng truy cập**, ngân sách ngày **400.000 ₫**, đối tượng rộng/không exclude, "Tính năng phân bổ nội dung động" Tắt, Advantage chi tiết Tắt chỉ có trên màn hình, không có trong lời giảng.
- Sơ đồ TOFU chi tiết (Nỗi đau, So sánh, KOL/KOC, Nỗi sợ, FOMO/Funnel đi ngược, Đứng cạnh TOP ngành), nhánh MOFU/BOFU, bảng content 13 dòng, khối sự kiện chatbot (Viewcontent / Complete Registration / Add to Cart / Purchase) chỉ có trên màn hình.
- Bài không có số liệu kết quả chạy; số duy nhất là ước tính trên màn hình (quy mô đối tượng, số người tiếp cận, click) của tài khoản demo.
- **Không chép:** ID tài khoản quảng cáo và tên tài khoản (frame 003–004), ID/tên Page trong nền tảng chatbot (frame 009), tên và thông tin người nhận/địa chỉ/SĐT trong tin nhắn xác nhận đơn (frame 009), tên thương hiệu và ID quảng cáo trong Thư viện quảng cáo (frame 014), liên kết YouTube cụ thể.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 9. Điểm đã xác minh / cần xem lại

- ASR: "tệp/đối tượng" = audience; "lưu lượng trung cập" = Lưu lượng truy cập; "cam" = campaign; "Epic One" [01:03] ⚠ (tên khách hàng/trang không rõ, không chép); "F1" ⚠ (tên hệ thống không rõ); "Google gặp thông tin" ⚠ (không rõ trang nào); "mình bị áp dụng" ⚠ (có thể là "không áp dụng"); "Organis" = organic.
- ⚠ **Mục tiêu**: giảng viên nói "chạy chuyển đổi thì chọn lưu lượng truy cập" [00:36–00:45]. Trong Bài 10 chuyển đổi = **Doanh số**; ở đây TOFU = **Lưu lượng truy cập**. Không rõ giảng viên cố ý đổi mục tiêu cho TOFU hay nói gộp "chuyển đổi" với Traffic [INFERENCE: TOFU dùng Traffic để lấy người vào trang/Messenger tạo sự kiện Pixel, khác Doanh số để bán]. Cần tua lại [00:30–00:58].
- ⚠ **Ngân sách** 400.000 ₫ trên màn hình (frame 011) kèm cảnh báo "cao hơn mức bình thường"; giảng viên không nói ngân sách, tối ưu hóa, vị trí hiển thị, thời lượng chạy cho TOFU. Không dùng 400.000 ₫ làm chuẩn [INFERENCE: có thể là mặc định tài khoản demo].
- ⚠ Màn hình (frame 006) còn cảnh báo tiếng Anh "You likely won't spend the entire budget… your audience is too small" trong khi ước tính đối tượng 68,5–80,6 triệu: mâu thuẫn bề mặt, có thể là cảnh báo cũ chưa làm mới [INFERENCE].
- ⚠ **Loại trừ và liên kết với MOFU/BOFU**: bài chỉ nói "tái sử dụng đối tượng như phần trước" [03:05–03:11]; không nói đối tượng TOFU nên loại trừ người đã mua hay không (màn hình cho thấy không loại trừ gì ở TOFU). [INFERENCE] nếu TOFU chạy rộng mà không loại trừ Purchase, người đã mua vẫn có thể thấy quảng cáo đầu phễu.
- ⚠ Giảng viên không nhắc đối tượng tương tác (video viewers, page/IG engagers) tạo từ nội dung TOFU; đây là cách Meta hỗ trợ (mục 7) nhưng không được dạy ở bài này.
- ⚠ Điểm đến "landing page thì mình bị áp dụng / pre-landing thì vẫn đổ vào được" [02:32–02:39]: ASR mơ hồ, không rõ có khuyến nghị chạy ads vào landing hay chỉ vào website; sơ đồ ghi "Khuyên mn nên chạy trên website".
- ⚠ Chủ đề "Organic tăng khi chạy TOFU" [03:49–04:11] là nhận định của giảng viên, không có số liệu hoặc nguồn Meta.
- ⚠ Phần cuối [05:17–05:45] nhắc "hệ thống như F1" và "lâu rồi không đụng lại" nhưng không có dữ liệu chứng minh; khung hình Thư viện quảng cáo (06:00) chỉ cho thấy nhóm khởi chạy 12/2021 và 01/2022, không chứng minh hiệu quả.
- Bài ghi "(tham khảo)": không có demo chạy thật, không có kết quả (CPM, CPC, ROAS).
