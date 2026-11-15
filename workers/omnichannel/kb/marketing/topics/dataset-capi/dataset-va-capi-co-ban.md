---
title: Dataset và Conversions API (CAPI) — khái niệm, nguyên tắc dùng và cách nối
domain: marketing
site_pillar: digital-marketing
aliases: [dataset, tập dữ liệu, CAPI, conversions api, API chuyển đổi, dataset tổng, dataset Meta, pixel và dataset, EMQ, event match quality]
applies_as_of: 2025-12
reviewed:
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-33-nguyen-tac-chung-khi-day-du-lieu-len-dataset.md: 352242d3fc01
  marketing/sources/stttv4-automation-va-ai/notes/bai-17-dataset-va-capi.md: 598bdc6c00a9
  marketing/sources/stttv4-automation-va-ai/notes/bai-18-co-che-dac-diem-cua-dataset.md: 3ad2bf27a03d
  marketing/sources/stttv4-automation-va-ai/notes/bai-19-worfklow-su-dung-dataset-sao-cho-hieu-qua.md: 252983d7b083
  marketing/sources/stttv4-automation-va-ai/notes/bai-20-su-dung-dataset-cho-chay-ads-p1.md: b05fcd0d5c48
  marketing/sources/stttv4-automation-va-ai/notes/bai-21-chay-ads-dung-dataset-p2-co-demo.md: 7964d02b5d32
  marketing/sources/stttv4-automation-va-ai/notes/bai-39-meo-setup-1-dataset-dung-de-day-su-kien-trong-tin-nhan-va-chuyen-doi.md: d8cd298177eb
  marketing/sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-04-huong-dan-cai-dat-meta-dataset-noti-nang-cao-de-day-du-lieu.md: 033fdf39b59a
  marketing/sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-05-huong-dan-lay-key-de-su-dung-meta-dataset.md: 9fa7939dc5da
  marketing/sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-06-gioi-thieu-so-qua-cac-chuc-nang-cua-meta-dataset-tren-noti.md: 60fb8e135e00
  marketing/sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-11-cac-thong-tin-quan-trong-can-chu-y-voi-dataset-messenger-tin-nhan.md: 6601c6f3db96
  marketing/sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-12-cac-thong-tin-quan-trong-can-chu-y-voi-dataset-website-chuyen-doi.md: d5bc90b0b7c0
  marketing/sources/super-ads-v1/notes/bai-04-dataset-va-capi.md: 00f78adde3b4
  marketing/sources/super-ads-v1/notes/bai-05-co-che-dac-diem-cua-dataset.md: ae77a94abc48
  marketing/sources/super-ads-v1/notes/bai-06-worfklow-su-dung-dataset-sao-cho-hieu-qua.md: 70f9d0231e70
  marketing/sources/super-ads-v1/notes/bai-07-su-dung-dataset-cho-chay-ads-p1.md: ac3c6629d20f
---

# Dataset và Conversions API (CAPI) — khái niệm, nguyên tắc dùng và cách nối

> Dataset (tập dữ liệu) là "kho" gom sự kiện của một doanh nghiệp từ website, tin nhắn, cửa hàng offline và ứng dụng để Meta dùng đo lường và tối ưu quảng cáo; CAPI là một đường vận chuyển sự kiện từ máy chủ về kho đó. Cần hiểu đúng hai khái niệm này trước khi thuê làm tracking, trước khi chạy quảng cáo tối ưu theo lượt mua, và trước khi đụng tới các kỹ thuật đẩy dữ liệu cũ.

## Cốt lõi

### 1. Dataset là gì, CAPI là gì — hai thứ khác nhau

- **Dataset** là nơi chứa sự kiện; **CAPI** (Conversions API) là phương thức đưa sự kiện từ máy chủ, nền tảng web, ứng dụng hoặc CRM tới Meta. Một ẩn dụ dễ nhớ: dataset là kho, CAPI là người vận chuyển xếp hàng vào kho. "Kết nối CAPI" thực chất là kết nối một cách lấy dữ liệu, không phải tạo ra dataset ([Super Ads bài 4](../../sources/super-ads-v1/notes/bai-04-dataset-va-capi.md)).
- Giảng viên nhấn mạnh người làm marketing và cả một số nền tảng công cụ hay nói CAPI trong khi thực ra đang nói về dataset; nhầm lẫn này dẫn tới mô tả sai yêu cầu khi thuê ngoài, và bàn giao sự kiện không đúng ([Super Ads bài 4](../../sources/super-ads-v1/notes/bai-04-dataset-va-capi.md)).
- Nguồn sự kiện hay gặp: tin nhắn fanpage, website, mua hàng offline tại cửa hàng, ứng dụng di động. Tài liệu Meta xác nhận dataset kết nối và quản lý sự kiện từ nhiều nguồn này ở một chỗ ([Meta — Conversions API](https://developers.facebook.com/documentation/ads-commerce/conversions-api); [Meta — CAPI for Business Messaging](https://developers.facebook.com/documentation/ads-commerce/conversions-api/business-messaging)).
- Cách vẽ "mọi nguồn đều đi qua CAPI" là giản lược: Pixel trình duyệt, SDK ứng dụng, offline event set hoặc tải file .csv cũng đưa sự kiện vào cùng dataset ([Super Ads bài 4](../../sources/super-ads-v1/notes/bai-04-dataset-va-capi.md)).
- Theo giảng viên, dataset xuất hiện từ khoảng đầu 2024 như một cách gom pixel, offline, tải số điện thoại và thêm nguồn Messenger về một mối; cơ chế đẩy giống hệt pixel cũ. Tài liệu Meta đã đối chiếu không nêu ngày ra mắt, nên mốc này chỉ là lời giảng viên.

### 2. Pixel và CAPI trên website

- Pixel là sự kiện gửi từ trình duyệt, CAPI gửi từ máy chủ. Cách giảng viên chia "pixel lo xem trang, API lo mua hàng" chỉ là cách cấu hình quen tay: cả hai công cụ đều gửi được cùng các sự kiện ([Super Ads bài 4](../../sources/super-ads-v1/notes/bai-04-dataset-va-capi.md)).
- Meta khuyến nghị dùng cả hai (cấu hình dự phòng) và **bắt buộc khử trùng lặp** khi cùng một sự kiện đi hai đường: sự kiện được coi là trùng khi `event_name` và `event_id` khớp (Pixel `eventID` = CAPI `event_id`). Chỉ "gắn cả hai" mà thiếu tham số này thì việc lọc trùng không tự đúng ([Meta — Deduplicate Pixel and Server Events](https://developers.facebook.com/documentation/ads-commerce/conversions-api/deduplicate-pixel-and-server-events)).
- Nhận định "pixel bắt mua hàng chậm hơn" là kinh nghiệm cá nhân, tài liệu Meta không khẳng định.
- Sự kiện chuẩn cần phân biệt đúng: `Lead` / `CompleteRegistration` cho form để lại thông tin, `InitiateCheckout` cho bắt đầu thanh toán, `Purchase` chỉ khi mua hoàn tất ([Meta — Pixel standard events](https://developers.facebook.com/documentation/meta-pixel/reference)).

### 3. Dataset ưu tiên sự kiện realtime

- Theo giảng viên, dataset ưu tiên hành vi vừa xảy ra; độ trễ nửa giờ đến một giờ vẫn coi là realtime. Upload sự kiện cũ chỉ còn hiệu quả khoảng 30–40% so với trước 2024 — con số này không có trong tài liệu Meta ([Super Ads bài 5](../../sources/super-ads-v1/notes/bai-05-co-che-dac-diem-cua-dataset.md)).
- Meta khuyến nghị gửi sự kiện ngay khi xảy ra hoặc theo lô gần realtime, dữ liệu offline thì realtime hoặc hằng ngày ([Meta — Best practices](https://developers.facebook.com/documentation/ads-commerce/conversions-api/best-practices)).
- Giới hạn kỹ thuật quan trọng: `event_time` là thời điểm sự kiện thật sự xảy ra và chỉ được sớm hơn lúc gửi tối đa **7 ngày**; chỉ cần một sự kiện cũ hơn trong request là cả request bị từ chối ([Meta — Server event parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event)). Hệ quả cho đơn hàng cũ được bàn ở [đẩy dữ liệu cũ lên dataset](day-du-lieu-cu-len-dataset.md).
- Hướng giảng viên ưu tiên để dùng khách cũ: khiến khách chủ động nhắn lại page, để lại mã đơn hay số điện thoại, đối chiếu trong hệ thống bán hàng rồi đẩy sự kiện mới ở thời điểm hiện tại — vừa kéo được khách về, vừa có tín hiệu realtime. Cách này hợp lệ ở phần hành động mới của khách; còn gửi đơn cũ như một lượt mua mới thì sai định nghĩa `event_time` (xem phần khác biệt bên dưới) ([Super Ads bài 5](../../sources/super-ads-v1/notes/bai-05-co-che-dac-diem-cua-dataset.md)).

### 4. Dùng dataset để tối ưu quảng cáo: vòng phản hồi hai chiều

- Quảng cáo đẩy khách vào phễu hiển thị → nhắn tin/để lại thông tin → mua; muốn hệ thống học ai thật sự mua thì phải báo ngược kết quả cho nó. Phần mềm quản lý bán hàng hoặc chat đồng bộ với dataset, dataset cập nhật số liệu và tín hiệu tối ưu để quảng cáo tìm người giống người mua ([Super Ads bài 7](../../sources/super-ads-v1/notes/bai-07-su-dung-dataset-cho-chay-ads-p1.md)).
- **Quy tắc vàng: dữ liệu đúng 100%.** Lỗi hay gặp là đẩy số điện thoại để lại thành `Purchase` — quảng cáo sẽ học sai người; hoặc có đơn trên phần mềm nhưng chưa cài dataset nên không có tín hiệu nào, rồi đổ lỗi cho dataset ([Super Ads bài 7](../../sources/super-ads-v1/notes/bai-07-su-dung-dataset-cho-chay-ads-p1.md)).
- Cách phân loại giảng viên áp dụng cho website: thanh toán trước hoặc đặt cọc → `Purchase`; điền đơn COD chưa nhận hàng → mức bắt đầu thanh toán; COD nhận hàng thành công → `Purchase`. Cách tách này khớp định nghĩa sự kiện chuẩn của Meta ([Super Ads bài 7](../../sources/super-ads-v1/notes/bai-07-su-dung-dataset-cho-chay-ads-p1.md)). Lưu ý COD giao muộn quá 7 ngày sẽ không gửi được qua CAPI.
- Form để lại số điện thoại: giữ sự kiện ở mức đăng ký/lead; chỉ khách sale chốt được mới nâng lên mua hàng.
- Với quảng cáo tin nhắn, Meta cho tối ưu theo lượt mua cho click-to-Messenger và click-to-WhatsApp, chưa có cho click-to-Instagram (Instagram chỉ tối ưu theo cuộc trò chuyện). Giảng viên nói "dataset trong mess chỉ đo lượt mua" — đúng ở khía cạnh tối ưu, còn đo lường thì Meta hỗ trợ nhiều sự kiện hơn ([Meta — CAPI for Business Messaging](https://developers.facebook.com/documentation/ads-commerce/conversions-api/business-messaging)).
- Cách chọn khi tạo quảng cáo ([STTTv4 bài 21](../../sources/stttv4-automation-va-ai/notes/bai-21-chay-ads-dung-dataset-p2-co-demo.md)):

| Loại quảng cáo | Thiết lập dataset |
|---|---|
| Chuyển đổi (doanh số, trang web) | Chọn dataset ở ô pixel, sự kiện mục tiêu là mua hàng; thêm tham số URL động (campaign/adset/ad id) để truy vết |
| Tin nhắn, page chưa nối dataset | Không dùng được dataset; nhờ đơn vị phần mềm chat/bán hàng nối trước |
| Tin nhắn, "thuần dataset" | Chọn tối ưu theo lượt mua trong tin nhắn; không chọn dataset ngay trong quảng cáo vì đã gắn theo page |
| Tin nhắn, "sync chéo" | Bật theo dõi sự kiện trên trang web trong quảng cáo, chọn dataset tổng; sự kiện web cùng lúc với sự kiện chat |

### 5. Nhiều dataset con, dataset tổng, dataset dự phòng

- Mô hình giảng viên mô tả: mỗi kênh bán (fanpage, sàn, cá nhân, đại lý, cửa hàng…) có thể có dataset riêng, cập nhật chéo cho nhau và quy về một dataset tổng; dataset tổng dùng chạy fanpage mới. Về bản chất mọi nguồn có thể đẩy lên một dataset duy nhất; mô hình nhiều dataset chỉ là phương án khi các team vận hành tách biệt và không chịu dùng chung ([Super Ads bài 6](../../sources/super-ads-v1/notes/bai-06-worfklow-su-dung-dataset-sao-cho-hieu-qua.md)).
- Meta không có tính năng "dataset tổng" hay "cập nhật chéo". Thực chất đó là gửi cùng một sự kiện tới nhiều dataset bằng automation của chính doanh nghiệp, và chỉ hợp lệ với dữ liệu doanh nghiệp có quyền chia sẻ theo Meta Business Tools Terms. Việc dồn "ngầm" dữ liệu của team/đơn vị khác cần được các bên đồng ý.
- Dự phòng: giảng viên khuyên dựng dataset backup ở các BM tách biệt vì BM hỏng thì dataset mất theo. Đây là kinh nghiệm cá nhân, tài liệu Meta không mô tả số phận dataset khi BM bị vô hiệu.
- **Khi nào dùng chung một dataset cho nhiều sản phẩm:** khi các sản phẩm cùng đối tượng khách và cùng phân khúc giá — vì mỗi sự kiện mang thông tin khách và giá trị đơn. Chỉ tách khi đối tượng và tầng giá hoàn toàn khác nhau. Không có quy tắc "mỗi sản phẩm một dataset" trong tài liệu Meta, giảng viên bác lời khuyên đó ([Super Ads bài 6](../../sources/super-ads-v1/notes/bai-06-worfklow-su-dung-dataset-sao-cho-hieu-qua.md)).
- Cùng nguyên tắc: một dataset gom cả chuyển đổi web và tin nhắn khi sản phẩm cùng phân khúc/đối tượng; Meta hỗ trợ gộp, còn điều kiện "cùng phân khúc" là khuyến nghị của giảng viên ([STTTv4 bài 39](../../sources/stttv4-automation-va-ai/notes/bai-39-meo-setup-1-dataset-dung-de-day-su-kien-trong-tin-nhan-va-chuyen-doi.md)).

### 6. Cách nối một dataset cho cả tin nhắn và website

Thứ tự gợi ý: nối dataset cho tin nhắn trước, rồi dùng lại chính dataset đó cho web ([STTTv4 bài 39](../../sources/stttv4-automation-va-ai/notes/bai-39-meo-setup-1-dataset-dung-de-day-su-kien-trong-tin-nhan-va-chuyen-doi.md)).

- **Tin nhắn:** qua phần mềm chat/bán hàng làm đối tác của Meta (ví dụ Smax: kích hoạt tích hợp Meta CAPI rồi chọn tài khoản, business, page). Page phải nằm trong BM và tài khoản kết nối phải có quyền admin với page; nếu không dataset sẽ không hiện ở bước sau. Điều này khớp tài liệu Meta: dataset chỉ hiện trong business khi Page gắn với business và đã cấp quyền cần thiết, mỗi page chỉ liên kết một dataset.
- **Website:** trong Events Manager lấy ID tập dữ liệu và tạo mã truy cập ở mục cài đặt dataset, dán vào công cụ landing page (ID vào ô pixel ID, mã vào ô token). WordPress dùng plugin chính thức của Meta cho WooCommerce; Shopify dùng ứng dụng liên kết; tự code thì nhờ dev. Mã truy cập chỉ hiện một lần và là bí mật — không chia sẻ.
- Trình duyệt dùng để thiết lập phải đăng nhập tài khoản đang giữ quyền admin của BM.
- Nếu tự dùng n8n thì có node cộng đồng đẩy sự kiện lên dataset ([STTTv4.5 bài 4](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-04-huong-dan-cai-dat-meta-dataset-noti-nang-cao-de-day-du-lieu.md), [bài 5](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-05-huong-dan-lay-key-de-su-dung-meta-dataset.md)). Cài node bên thứ ba là chạy mã chưa kiểm duyệt: chỉ có trên n8n tự host, chỉ Owner/Admin cài được, và node có toàn quyền trên máy chủ chạy n8n ([n8n — Community node risks](https://docs.n8n.io/integrations/community-nodes/risks)). Cài đặt n8n nói chung xem [n8n cơ bản](../../../ai/topics/n8n/n8n-co-ban.md).

### 7. Các trường dữ liệu trong một sự kiện

Theo cấu trúc node đẩy sự kiện và đối chiếu Meta ([STTTv4.5 bài 6](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-06-gioi-thieu-so-qua-cac-chuc-nang-cua-meta-dataset-tren-noti.md)):

| Nhóm | Nội dung | Lưu ý theo Meta |
|---|---|---|
| Tên sự kiện | Purchase, thêm vào giỏ, bắt đầu thanh toán, đăng ký, liên hệ… | Sự kiện nhắn tin dùng `LeadSubmitted`, `QualifiedLead`, `Purchase`… |
| Nguồn hành động (`action_source`) | website, business_messaging, physical_store, chat, app… | Phải đúng nơi xảy ra chuyển đổi; nhà quảng cáo cam kết chính xác |
| Thông tin khách | email, SĐT, tên, địa chỉ, `external_id`; web thêm IP, user agent, fbc, fbp; tin nhắn dùng Page ID + Page-scoped User ID | Email/SĐT/tên/địa chỉ phải chuẩn hoá và băm SHA-256; IP, user agent, fbc, fbp không băm; user agent bắt buộc với sự kiện web |
| Dữ liệu tùy chỉnh | giá trị đơn, tiền tệ (VND), loại nội dung | `value` và `currency` bắt buộc với `Purchase` |
| Phân bổ | campaign / adset / ad id | Chỉ nên là ID quảng cáo khách thật sự tương tác |

- Chất lượng khớp: Event Match Quality (EMQ) chấm trên thang 10 và hiện chỉ có cho sự kiện web, không có cho sự kiện nhắn tin ([Meta — Best practices](https://developers.facebook.com/documentation/ads-commerce/conversions-api/best-practices)). Theo giảng viên, chỉ gửi tên/SĐT/địa chỉ/số tiền thì điểm quanh 4–4,5/10, thêm IP, user agent, fbc, fbp lên khoảng 8/10 ([DMT bài 33](../../sources/dmt-automation-va-ai-nang-cao/notes/bai-33-nguyen-tac-chung-khi-day-du-lieu-len-dataset.md)). Hướng này đúng (thêm tham số khớp thì EMQ tăng) nhưng Meta không công bố mốc điểm cho từng tổ hợp.
- Sơ đồ dữ liệu từ tin nhắn: PSID + Page ID là bắt buộc (khách phải từng nhắn tin với page); khi vào từ quảng cáo có thêm AD ID; có giá trị đơn và thông tin liên hệ nếu có ([STTTv4.5 bài 11](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-11-cac-thong-tin-quan-trong-can-chu-y-voi-dataset-messenger-tin-nhan.md)). Mỗi người dùng có PSID khác nhau ở mỗi page.
- Dữ liệu từ chuyển đổi web: tên, email/SĐT, city/country/zip, `external_id`, và nhóm "thông tin ẩn" IP, user agent, fbc (có khi bấm quảng cáo, kèm fbclid), fbp (từ cookie Pixel, hạn khoảng 90 ngày). Theo giảng viên thứ tự quan trọng là fbc > fbp > email/SĐT; Meta không công bố thứ hạng cố định ([STTTv4.5 bài 12](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-12-cac-thong-tin-quan-trong-can-chu-y-voi-dataset-website-chuyen-doi.md)). Cách thu các trường này từ landing page được viết ở [sự kiện chuyển đổi trên landing page](su-kien-chuyen-doi-landing-page.md).

### 8. Ràng buộc 1 page – 1 dataset khi đẩy sự kiện tin nhắn

- Theo giảng viên (khóa nâng cao automation), dữ liệu của page nào chỉ đẩy lên dataset liên kết với page đó; không có cách nào cho nhiều page cùng đẩy vào một dataset nguồn tin nhắn; khách phải đã nhắn tin với page (số điện thoại để ở comment thì không đẩy được); dataset tin nhắn nhận mua hàng và lead; sự kiện nhắn tin không hiện điểm khớp, còn điểm của dataset hỗn hợp là điểm của phần web ([DMT bài 33](../../sources/dmt-automation-va-ai-nang-cao/notes/bai-33-nguyen-tac-chung-khi-day-du-lieu-len-dataset.md)).
- Meta xác nhận mỗi page chỉ liên kết một dataset, sự kiện cần `page_id` và PSID, và dataset có thể do đối tác tạo hoặc tự tạo trong Events Manager (không bắt buộc qua đối tác). Câu "tuyệt đối không đẩy chéo được" là suy ra từ cơ chế `page_id`, chưa có câu chữ chính thức tương ứng.
- Một số khoá còn dạy "biến" sự kiện tin nhắn thành sự kiện web để đồng bộ chéo; Meta quy định sự kiện nhắn tin chỉ nên đại diện tương tác trong luồng chat và `action_source` phải đúng, nên cách này lệch chuẩn (xem phần dưới).

## Các nguồn nói khác nhau / đã lỗi thời

| Điểm | Giảng viên nói (thời điểm) | Khuyến nghị hiện tại theo tài liệu Meta |
|---|---|---|
| Dataset "mới ra đầu 2024" | Giảng viên, khoá 2024 | Meta không nêu ngày; không dùng làm mốc trong bài viết |
| Pixel = xem trang, CAPI = mua hàng; "lọc trùng tự động" | Giảng viên | Cả hai gửi được mọi sự kiện; phải gắn `event_id` thống nhất mới khử trùng đúng |
| Upload đơn cũ vẫn dùng được, chỉ giảm 30–40% hiệu quả | Giảng viên, 2024 | `event_time` tối đa 7 ngày; đơn cũ hơn bị lỗi cả request nếu ghi đúng thời gian thật |
| Gửi một đơn thành nhiều `Purchase` (chat + web, nhiều dataset) để "sync chéo" | Giảng viên, dùng 2021–2022 | Dễ đếm trùng doanh số; Purchase chỉ nên gửi một lần ở nơi chốt đơn, `action_source` đúng nơi xảy ra |
| Landing xác nhận đơn gắn pixel/dataset của nhiều page, hiện thông tin khách | Giảng viên | Chỉ hợp lệ khi các dataset thuộc/được phép; link xác nhận phải khó đoán để không lộ dữ liệu cá nhân (Luật Bảo vệ dữ liệu cá nhân) |
| "Meta đã xác nhận ok" việc thay AD ID để training | Giảng viên, cuối 2024 | Không có văn bản; sự kiện gắn quảng cáo khách không tương tác là phân bổ không đúng thực tế (xem [training campaign bằng dữ liệu cũ](training-campaign-bang-du-lieu-cu.md)) |
| "BM chết thì dataset mất" | Giảng viên | Chưa có trong tài liệu; coi là kinh nghiệm |
| Điểm khớp 4/10 → 8/10 | Giảng viên | Hướng đúng, mốc không có trong tài liệu |
| Cách tạo/gửi sự kiện Messenger trong khoá funnel cũ | Bài đã gắn nhãn outdate | Không dùng làm chuẩn; xem [sự kiện Messenger](su-kien-messenger.md) |

## Gợi ý góc viết blog

- "Dataset và CAPI khác nhau thế nào? Nhầm là tốn tiền khi thuê làm tracking" — người đọc đang gặp thuật ngữ lộn xộn; TOFU, giải thích bằng ví dụ kho hàng và người vận chuyển.
- "Vì sao quảng cáo tin nhắn chạy mãi không ra đơn dù đã gắn dataset?" — liệt kê lỗi hay gặp: không nối dataset, gửi `Purchase` sai chỗ, page không trong BM; MOFU.
- "Pixel hay CAPI hay cả hai? Khử trùng lặp để không đếm đôi" — MOFU/BOFU cho người đã chạy chuyển đổi.
- "Một dataset hay nhiều dataset cho nhiều sản phẩm?" — trả lời bằng tiêu chí đối tượng và tầng giá; không nêu tên khoá hay giảng viên; BOFU.
- "Event Match Quality là gì và nâng điểm bằng cách nào" — chỉ nêu các tham số Meta công bố, không nêu ngưỡng điểm của giảng viên như sự thật.
- Tránh: hướng dẫn "gửi đơn cũ như lượt mua mới" hay "đổi AD ID để training" như thể được Meta cho phép.

## Liên quan

- [Đẩy dữ liệu cũ lên dataset](day-du-lieu-cu-len-dataset.md)
- [Training campaign bằng dữ liệu cũ](training-campaign-bang-du-lieu-cu.md)
- [Sự kiện chuyển đổi trên landing page](su-kien-chuyen-doi-landing-page.md)
- [Sự kiện trong Messenger](su-kien-messenger.md)
- [Ads funnel, remarketing và retargeting](../facebook-ads/ads-funnel-remarketing-retargeting.md)
- [n8n cơ bản](../../../ai/topics/n8n/n8n-co-ban.md)
- [Đồng bộ đơn hàng và webhook](../../../ai/topics/data-pipeline/dong-bo-don-hang-va-webhook.md)

## Nguồn

| Note | Vai trò |
|---|---|
| [Super Ads v1 — Bài 4: Dataset và CAPI](../../sources/super-ads-v1/notes/bai-04-dataset-va-capi.md) | gốc |
| [Super Ads v1 — Bài 5: Cơ chế, đặc điểm của dataset](../../sources/super-ads-v1/notes/bai-05-co-che-dac-diem-cua-dataset.md) | gốc |
| [Super Ads v1 — Bài 6: Workflow sử dụng dataset](../../sources/super-ads-v1/notes/bai-06-worfklow-su-dung-dataset-sao-cho-hieu-qua.md) | gốc |
| [Super Ads v1 — Bài 7: Sử dụng dataset cho chạy ads P1](../../sources/super-ads-v1/notes/bai-07-su-dung-dataset-cho-chay-ads-p1.md) | gốc |
| [STTTv4 — Bài 17](../../sources/stttv4-automation-va-ai/notes/bai-17-dataset-va-capi.md) | bản trùng của Super Ads v1 bài 4 |
| [STTTv4 — Bài 18](../../sources/stttv4-automation-va-ai/notes/bai-18-co-che-dac-diem-cua-dataset.md) | bản trùng của Super Ads v1 bài 5 |
| [STTTv4 — Bài 19](../../sources/stttv4-automation-va-ai/notes/bai-19-worfklow-su-dung-dataset-sao-cho-hieu-qua.md) | bản trùng của Super Ads v1 bài 6 |
| [STTTv4 — Bài 20](../../sources/stttv4-automation-va-ai/notes/bai-20-su-dung-dataset-cho-chay-ads-p1.md) | bản trùng của Super Ads v1 bài 7 |
| [STTTv4 — Bài 21: Chạy ads dùng dataset P2](../../sources/stttv4-automation-va-ai/notes/bai-21-chay-ads-dung-dataset-p2-co-demo.md) | bổ sung |
| [STTTv4 — Bài 39: Setup 1 dataset cho tin nhắn và chuyển đổi](../../sources/stttv4-automation-va-ai/notes/bai-39-meo-setup-1-dataset-dung-de-day-su-kien-trong-tin-nhan-va-chuyen-doi.md) | bổ sung |
| [STTTv4.5 — Bài 4: Cài node Meta Dataset (nâng cao)](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-04-huong-dan-cai-dat-meta-dataset-noti-nang-cao-de-day-du-lieu.md) | bổ sung |
| [STTTv4.5 — Bài 5: Lấy key Meta Dataset](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-05-huong-dan-lay-key-de-su-dung-meta-dataset.md) | bổ sung |
| [STTTv4.5 — Bài 6: Chức năng Meta Dataset](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-06-gioi-thieu-so-qua-cac-chuc-nang-cua-meta-dataset-tren-noti.md) | bổ sung |
| [STTTv4.5 — Bài 11: Dataset Messenger](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-11-cac-thong-tin-quan-trong-can-chu-y-voi-dataset-messenger-tin-nhan.md) | bổ sung |
| [STTTv4.5 — Bài 12: Dataset Website](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-12-cac-thong-tin-quan-trong-can-chu-y-voi-dataset-website-chuyen-doi.md) | bổ sung |
| [DMT — Bài 33: Nguyên tắc chung khi đẩy dữ liệu lên dataset](../../sources/dmt-automation-va-ai-nang-cao/notes/bai-33-nguyen-tac-chung-khi-day-du-lieu-len-dataset.md) | bổ sung |
