---
title: Sự kiện chuyển đổi trên landing page và website (Pixel + CAPI)
domain: marketing
site_pillar: digital-marketing
aliases: [sự kiện landing page, dataset chuyển đổi landing page, CAPI landing page, fbp fbc user_agent, đẩy Purchase từ Google Sheet, LadiPage Webcake dataset]
applies_as_of: 2025-12
reviewed:
  marketing/sources/facebook-ads-funnel-update/notes/bai-04-luu-tru-content-va-content-khi-chay-landingpage.md: 64360b7883cb
  marketing/sources/facebook-ads-funnel-update/notes/bai-05-su-kien-tren-landingpage.md: 8566fa05e209
  marketing/sources/stttv4-automation-va-ai/notes/bai-46-update-tools-day-dataset-chuyen-doi-landingpage-chuan-p1.md: 64e4695745ef
  marketing/sources/stttv4-automation-va-ai/notes/bai-47-update-tools-day-dataset-chuyen-doi-cau-hinh-tools-template-ladipage.md: 93ae28dbd950
  marketing/sources/stttv4-automation-va-ai/notes/bai-48-update-tools-day-dataset-chuyen-doi-cau-hinh-tools-template-webcake.md: 74c8c5d28de4
  marketing/sources/stttv4-automation-va-ai/notes/bai-49-update-tools-broadcasts-data-chuyen-doi-cu-bang-google-sheet.md: 01f2c034e29b
  marketing/sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-09-chuan-hoa-thong-tin-tu-ladipage-danh-cho-chay-chuyen-doi.md: 65a43431735a
  marketing/sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-10-chuan-hoa-thong-tin-cho-webcake-danh-cho-chay-chuyen-doi.md: 0317105eb2f6
  marketing/sources/super-ads-v1/notes/bai-16-tools-day-dataset-chuyen-doi-landingpage-chuan-p1.md: 8a1b79ac8255
  marketing/sources/super-ads-v1/notes/bai-17-cau-hinh-tools-template-landipage.md: 9489f097a743
  marketing/sources/super-ads-v1/notes/bai-18-cau-hinh-tools-template-webcake.md: ed1d1716991c
  marketing/sources/super-ads-v1/notes/bai-19-tools-broadcasts-data-chuyen-doi-cu-bang-google-sheet.md: a8ee73bd1d18
---

# Sự kiện chuyển đổi trên landing page và website (Pixel + CAPI)

> Khi chạy quảng cáo **chuyển đổi** (khách bấm quảng cáo, vào trang web/landing, để lại thông tin hoặc mua), Meta chỉ tối ưu tốt khi dataset nhận đúng sự kiện và đủ dữ liệu nhận diện khách. Topic này gom lại: nên bắn sự kiện nào trên landing, cách lấy `fbp`/`fbc`/`user_agent`/IP, cách đẩy sự kiện "mua hàng" thật về dataset sau khi sale chốt đơn, và những chỗ cách làm trong khoá lệch so với tài liệu Meta.

## Cốt lõi

### 1. Chọn sự kiện nào cho landing / website

- Với chuyển đổi, người chạy không "tự định nghĩa" sự kiện mà **bám sự kiện chuẩn của Pixel** rồi chỉ việc setup đúng. Landing chỉ cần chú ý hai sự kiện: xem nội dung (`ViewContent`) và hoàn tất đăng ký (`CompleteRegistration`, tức khách điền form). `Purchase` chỉ thêm khi khách **thanh toán ngay trên landing** ([FB Funnel bài 5](../../sources/facebook-ads-funnel-update/notes/bai-05-su-kien-tren-landingpage.md)).
- Website đầy đủ hơn: thêm `AddToCart` và `Purchase` thật theo hành vi mua trên web; nếu website chưa gắn sự kiện thì giảng viên chỉ nhắc tới Google Tag Manager mà không hướng dẫn ([FB Funnel bài 5](../../sources/facebook-ads-funnel-update/notes/bai-05-su-kien-tren-landingpage.md)).
- Nguyên tắc quan trọng nhất: **form thu thông tin ≠ mua hàng**. Chọn `Purchase`/`Payment` cho một form chỉ để lại số điện thoại là sai mục tiêu tối ưu; chạy loại gì, thu thông tin gì thì gắn đúng sự kiện đó ([FB Funnel bài 5](../../sources/facebook-ads-funnel-update/notes/bai-05-su-kien-tren-landingpage.md); [Super Ads bài 16](../../sources/super-ads-v1/notes/bai-16-tools-day-dataset-chuyen-doi-landingpage-chuan-p1.md)). Meta xác nhận cách phân biệt này: `CompleteRegistration`/`Lead` là gửi thông tin, `Purchase` là giao dịch hoàn tất và **bắt buộc** có `value` + `currency` ([Meta Pixel reference](https://developers.facebook.com/docs/meta-pixel/reference)).
- Trình dựng landing thường tự gắn thêm sự kiện tuỳ chỉnh (bấm nút, cuộn 25%/50%, thời gian trên trang…). Đó là sự kiện custom, không phải sự kiện chuẩn, và dataset nhận được không có nghĩa là Meta tối ưu theo chúng ([FB Funnel bài 5](../../sources/facebook-ads-funnel-update/notes/bai-05-su-kien-tren-landingpage.md)).

### 2. Content chạy quảng cáo và content trên trang đích

- Khi chạy chuyển đổi có **hai lớp content**: lớp hiển thị trên bảng tin để khách bấm (lấy từ nhóm TOFU: gợi nhu cầu, gây ấn tượng) và lớp trên trang đích nối từ thân phễu xuống đáy phễu (cung cấp thông tin, rồi hỗ trợ ra quyết định). Giảng viên khuyến nghị lưu content thành một kho theo sản phẩm và tầng phễu, vì cách này chỉ hợp sản phẩm có vòng đời dài, đơn lặp lại, giá vừa phải, không hợp hàng theo trend ([FB Funnel bài 4](../../sources/facebook-ads-funnel-update/notes/bai-04-luu-tru-content-va-content-khi-chay-landingpage.md)). Cách viết từng tầng phễu nằm ở [content và insight](../content/content-va-insight.md).
- Landing về bản chất là trang tĩnh, ít trang; website nhiều trang cho khách "đi quanh" kiểm tra nơi mua. Giảng viên khuyên chạy chuyển đổi trên website (hoặc kết hợp website + landing) vì khách hay bấm về trang chủ khi landing thiếu nó. Các con số (khoảng một phần tư khách mua ngay từ lần bấm đầu, website hiệu quả hơn "rất nhiều") là kinh nghiệm cá nhân, video không trình bày dữ liệu và Meta không có tài liệu so sánh ([FB Funnel bài 4](../../sources/facebook-ads-funnel-update/notes/bai-04-luu-tru-content-va-content-khi-chay-landingpage.md)).

### 3. Dữ liệu nhận diện cần có khi đẩy sự kiện lên dataset

Sự kiện website gửi qua Conversions API cần càng nhiều tham số khách hàng thật càng tốt. Khoá thống nhất bốn thứ phải thu từ lúc khách điền form:

| Tham số | Lấy từ đâu | Quy tắc Meta |
|---|---|---|
| `fbc` | tham số `fbclid` trên URL khi bấm từ Facebook (hoặc cookie `_fbc`) | không băm; không bấm từ Facebook thì không có |
| `fbp` | cookie `_fbp` do Pixel đặt | không băm; cần Pixel đã chạy trên trang |
| `client_user_agent` | trình duyệt khách | **bắt buộc** với sự kiện website |
| `client_ip_address` | IP thật của khách khi điền form | không băm; không dùng IP máy chủ |

Nguồn: [Super Ads bài 16](../../sources/super-ads-v1/notes/bai-16-tools-day-dataset-chuyen-doi-landingpage-chuan-p1.md), [Super Ads bài 18](../../sources/super-ads-v1/notes/bai-18-cau-hinh-tools-template-webcake.md), [STTTv4.5 bài 10](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-10-chuan-hoa-thong-tin-cho-webcake-danh-cho-chay-chuyen-doi.md); quy tắc tham số: [Meta — Customer information parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/customer-information-parameters), [Meta — fbp and fbc](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/fbp-and-fbc).

Hai cách đưa chúng vào form (đều là trường ẩn, giữ đúng tên trường):

- **Redirect**: trang kiểm tra cookie, gắn giá trị lên URL rồi tải lại và nạp vào form. Giảng viên dùng cách này nhiều hơn, trang chỉ "nháy" khoảng một giây.
- **Script tự điền**: URL chỉ có `fbclid`, script đọc dữ liệu và điền ô ẩn. Giảng viên cho rằng cách này dễ bị Facebook coi là spam; đây là nhận xét kinh nghiệm, chưa thấy tài liệu Meta nào xác nhận.

Nguồn: [Super Ads bài 16](../../sources/super-ads-v1/notes/bai-16-tools-day-dataset-chuyen-doi-landingpage-chuan-p1.md), [Super Ads bài 18](../../sources/super-ads-v1/notes/bai-18-cau-hinh-tools-template-webcake.md).

Lưu ý thực hành khi triển khai:

- Ẩn các trường này trên **cả mobile lẫn desktop** khi xuất bản; không đổi tên trường vì công cụ phía sau đọc theo tên ([Super Ads bài 16](../../sources/super-ads-v1/notes/bai-16-tools-day-dataset-chuyen-doi-landingpage-chuan-p1.md)).
- Vào link trực tiếp (không từ Facebook) chỉ lấy được user agent, không có `fbc`/`fbp`; muốn test phải bấm từ một bài đăng/comment trên Facebook ([STTTv4.5 bài 10](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-10-chuan-hoa-thong-tin-cho-webcake-danh-cho-chay-chuyen-doi.md)). Redirect chỉ chạy khi có cả `fbp` lẫn `fbc`, nên khách vào không qua quảng cáo sẽ không có `user_agent` trong form; user agent nên lấy độc lập ([Super Ads bài 18](../../sources/super-ads-v1/notes/bai-18-cau-hinh-tools-template-webcake.md)).
- Ô số điện thoại cấu hình đúng kiểu ngay từ đầu (có kiểm tra định dạng, giữ số 0 đầu) và đánh lại thứ tự tab khi thêm bớt trường ([Super Ads bài 17](../../sources/super-ads-v1/notes/bai-17-cau-hinh-tools-template-landipage.md)).
- Với LadiPage có tuỳ chọn **lưu dữ liệu tracking** khi đổ form về Google Sheet: bật lên thì user agent, `fbc`, `fbp`, `event_id` tự về sheet mà không cần code. Webcake thì vẫn phải dùng đoạn script và chỉ kéo thêm cột IP qua cài đặt đồng bộ sheet ([STTTv4.5 bài 9](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-09-chuan-hoa-thong-tin-tu-ladipage-danh-cho-chay-chuyen-doi.md), [STTTv4.5 bài 10](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-10-chuan-hoa-thong-tin-cho-webcake-danh-cho-chay-chuyen-doi.md)). Phần tracking của LadiPage ở bài 9 **không có IP**; nếu cần IP phải lấy cách khác.

### 4. Quy trình "đăng ký → sale chốt → đẩy Purchase" qua Google Sheet

Mô hình trong khoá: landing đổ mọi lượt điền form về một Google Sheet có script tự động; hai tầng sự kiện tách rõ.

1. **Lúc khách điền form**: landing đẩy `CompleteRegistration` (không kèm giá trị) tới một hoặc nhiều dataset, bằng tích hợp Conversions API có sẵn của trình dựng; mỗi dataset muốn nhận thêm một dòng cấu hình ID/token ([Super Ads bài 17](../../sources/super-ads-v1/notes/bai-17-cau-hinh-tools-template-landipage.md)).
2. **Lúc sale gọi điện chốt được đơn**: người vận hành điền `money` rồi đổi cột `status` thành "mua hàng". Khi cột này đổi, script lấy IP trong dòng, tra thành phố/zipcode/quốc gia qua dịch vụ tra IP bên thứ ba, băm dữ liệu cần băm, gọi Graph API gửi `Purchase` kèm `value` và `currency` VND tới mọi dataset đang bật, rồi ghi `fbtrace_id` vào dòng. Có `fbtrace_id` nghĩa là đã gửi thành công ([Super Ads bài 16](../../sources/super-ads-v1/notes/bai-16-tools-day-dataset-chuyen-doi-landingpage-chuan-p1.md), [Super Ads bài 17](../../sources/super-ads-v1/notes/bai-17-cau-hinh-tools-template-landipage.md)).
3. **Vận hành**: kích hoạt trình xử lý theo sự kiện chỉnh sửa của bảng tính, cấp quyền Apps Script cho tài khoản, chỉnh cột cho khớp dữ liệu mà form đổ về (cột có dữ liệu bắt buộc phải đúng định dạng, các cột tool điền sau form phải đứng đúng chỗ), chọn mức báo lỗi định kỳ. Chọn version Graph API và bật/tắt từng dataset bằng cột trạng thái ([Super Ads bài 17](../../sources/super-ads-v1/notes/bai-17-cau-hinh-tools-template-landipage.md)).
4. **Bản Webcake** giống hệt phần sheet; khác ở chỗ phải tự sửa địa chỉ đích trong đoạn redirect và đổi tên cột cho khớp dữ liệu Webcake ([Super Ads bài 18](../../sources/super-ads-v1/notes/bai-18-cau-hinh-tools-template-webcake.md)).

Ý tưởng cần giữ khi viết lại: tách **sự kiện tự động theo hành vi khách** (điền form) khỏi **sự kiện xác nhận bởi con người/hệ thống đơn hàng** (đã chốt, đã thu tiền). Không có bước thứ hai thì dataset chỉ biết "có lead", không biết lead nào ra tiền.

### 5. Broadcast dữ liệu chuyển đổi cũ

- Biến thể của cùng bộ công cụ: bắn hàng loạt các dòng khách cũ đã có tên, SĐT, IP, giá trị đơn, cách nhau khoảng một phút một dòng, chạy ngầm trong bảng tính. Trường bắt buộc là tên, SĐT, IP, giá trị; `fbc`/`fbp`/user agent có thì tốt, không có thì để trống. Thiếu IP thì không đẩy ([Super Ads bài 19](../../sources/super-ads-v1/notes/bai-19-tools-broadcasts-data-chuyen-doi-cu-bang-google-sheet.md)).
- Chiến lược đẩy dữ liệu cũ để huấn luyện campaign mới, các cổng khác (messaging, website) và ràng buộc thời gian được bàn ở [đẩy dữ liệu cũ lên dataset](day-du-lieu-cu-len-dataset.md) và [training campaign bằng dữ liệu cũ](training-campaign-bang-du-lieu-cu.md); ở đây chỉ nêu rủi ro riêng của cách đẩy theo sheet (mục "Các nguồn nói khác nhau").

### 6. Mẹo `Purchase` khi landing có thanh toán nhưng chưa nối cổng thanh toán

Trang cảm ơn hiển thị thông tin đơn và nút "Đã thanh toán" thực chất là một form đã ẩn hết trường, cấu hình sự kiện chuyển đổi là `Purchase` kèm số tiền; khách chuyển khoản xong bấm nút thì bắn sự kiện. Giá trị đơn được truyền bằng tham số URL xuống giá trị mặc định của form ([FB Funnel bài 5](../../sources/facebook-ads-funnel-update/notes/bai-05-su-kien-tren-landingpage.md)). Về kỹ thuật chạy được, nhưng sự kiện chỉ phản ánh **khách bấm nút**, không xác nhận tiền đã về (xem mục dưới).

## Các nguồn nói khác nhau / đã lỗi thời

- **`ViewContent` ≠ `PageView`.** Giảng viên nói vào landing là "page view = view content". Theo Meta, Pixel tự gọi `PageView` mỗi lần tải trang, còn `ViewContent` là sự kiện riêng cho trang quan tâm; Pixel Helper trong chính video hiển thị hai dòng riêng. Khuyến nghị hiện tại: coi đây là hai sự kiện, đừng viết "page view chính là view content" ([FB Funnel bài 5](../../sources/facebook-ads-funnel-update/notes/bai-05-su-kien-tren-landingpage.md); [Meta Pixel reference](https://developers.facebook.com/docs/meta-pixel/reference)).
- **`Lead` bị bỏ qua.** Bộ công cụ và sơ đồ của khoá luôn dùng `CompleteRegistration` cho form để lại SĐT; Meta cũng có `Lead` cho đăng ký quan tâm. Cả hai hợp lệ cho website, nhưng đừng viết như thể `CompleteRegistration` là lựa chọn duy nhất ([Super Ads bài 17](../../sources/super-ads-v1/notes/bai-17-cau-hinh-tools-template-landipage.md)).
- **Chuẩn hoá số điện thoại.** Sheet giữ số có 0 đầu (dạng 10 chữ số). Meta yêu cầu `ph` chỉ gồm chữ số, có mã quốc gia, bỏ số 0 đầu (kiểu `84…`) rồi băm SHA-256. Đoạn mã hiển thị trong video chỉ thấy hàm băm, không thấy bước chuẩn hoá nên chưa xác minh được tool có làm đúng không ([Super Ads bài 17](../../sources/super-ads-v1/notes/bai-17-cau-hinh-tools-template-landipage.md), [bài 19](../../sources/super-ads-v1/notes/bai-19-tools-broadcasts-data-chuyen-doi-cu-bang-google-sheet.md)). Khuyến nghị: tự chuẩn hoá trước khi băm.
- **`order_id` = số điện thoại.** Mã trong tool đặt SĐT vào `order_id`; Meta định nghĩa trường này là mã đơn của giao dịch. Nên dùng mã đơn nội bộ, đừng đưa dữ liệu cá nhân vào tham số không thuộc nhóm thông tin khách hàng ([Super Ads bài 17](../../sources/super-ads-v1/notes/bai-17-cau-hinh-tools-template-landipage.md); [Meta — Custom data](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/custom-data)).
- **`action_source`.** Tool gán `website` cho mọi đơn, kể cả đơn do sale gọi điện chốt. Nếu việc chốt xảy ra qua điện thoại thì nhãn đúng là `phone_call`; nếu không tách được thì ghi rõ giả định ([Super Ads bài 17](../../sources/super-ads-v1/notes/bai-17-cau-hinh-tools-template-landipage.md); [Meta — Server event](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event)).
- **Thời điểm sự kiện.** `event_time` trong tool là lúc sale đổi status, không phải lúc khách điền form. Meta chỉ nhận sự kiện không sớm hơn lúc gửi quá 7 ngày; quá hạn thì **cả request bị từ chối**. Dữ liệu cũ hơn nên đi bằng tệp khách hàng tuỳ chỉnh chứ không giả làm sự kiện mới ([Super Ads bài 19](../../sources/super-ads-v1/notes/bai-19-tools-broadcasts-data-chuyen-doi-cu-bang-google-sheet.md)).
- **Broadcast "1–2 ngày cho 10.000 dòng".** Với tốc độ khoảng một dòng mỗi phút, 10.000 dòng mất gần 7 ngày (chưa kể nhiều dataset), nên các dòng cuối có nguy cơ vượt giới hạn 7 ngày. Lý do "gửi nhanh sẽ khoá dataset" không có trong tài liệu Meta: giới hạn chính thức là tối đa 1.000 sự kiện mỗi lần gửi, và có thể gửi thời gian thực hoặc theo lô. Tool còn ghi "mua hàng" cho mọi dòng chưa có status, nên chỉ đưa vào các dòng đã mua thật ([Super Ads bài 19](../../sources/super-ads-v1/notes/bai-19-tools-broadcasts-data-chuyen-doi-cu-bang-google-sheet.md)).
- **Thiếu user agent.** Sheet broadcast coi user agent là tuỳ chọn, nhưng sự kiện website qua CAPI thì `client_user_agent` là bắt buộc ([Super Ads bài 19](../../sources/super-ads-v1/notes/bai-19-tools-broadcasts-data-chuyen-doi-cu-bang-google-sheet.md)).
- **Dedup Pixel và CAPI.** Chỉ thấy kênh CAPI trong tool. Nếu trang còn chạy Pixel cho cùng sự kiện thì hai bên phải dùng cùng `event_name` + `event_id` để Meta loại trùng (cửa sổ 48 giờ); `event_id` do LadiPage sinh chỉ có tác dụng khi Pixel trên trang dùng đúng giá trị đó ([STTTv4.5 bài 9](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-09-chuan-hoa-thong-tin-tu-ladipage-danh-cho-chay-chuyen-doi.md); [Meta — Deduplicate](https://developers.facebook.com/documentation/ads-commerce/conversions-api/deduplicate-pixel-and-server-events)).
- **Dữ liệu cá nhân đi qua bên thứ ba.** Giảng viên nói script không gửi dữ liệu đi đâu ngoài CAPI, nhưng mã thực tế còn gửi IP khách tới dịch vụ tra IP (gói miễn phí giới hạn khoảng 50 nghìn lượt/tháng). Token dataset nằm ngay trong sheet nên không chia sẻ bản clone đã điền token ([Super Ads bài 16](../../sources/super-ads-v1/notes/bai-16-tools-day-dataset-chuyen-doi-landingpage-chuan-p1.md), [bài 17](../../sources/super-ads-v1/notes/bai-17-cau-hinh-tools-template-landipage.md)). Landing nên nói rõ có thu thập dữ liệu trình duyệt ([STTTv4.5 bài 10](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-10-chuan-hoa-thong-tin-cho-webcake-danh-cho-chay-chuyen-doi.md)).
- **Mẹo nút "Đã thanh toán".** Ai bấm cũng bắn `Purchase` kèm giá cố định nên số mua có thể lệch số thực; video không nói cách đối soát. Khuyến nghị: chỉ dùng khi có đối soát thanh toán, hoặc thay bằng sự kiện đẩy sau khi xác nhận tiền ([FB Funnel bài 5](../../sources/facebook-ads-funnel-update/notes/bai-05-su-kien-tren-landingpage.md)).
- **Thời điểm tính năng.** Việc LadiPage lưu sẵn tracking "từ khoảng tháng 7" là lời giảng viên, chưa xác minh ngày ([STTTv4.5 bài 9](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-09-chuan-hoa-thong-tin-tu-ladipage-danh-cho-chay-chuyen-doi.md)). Phiên bản Graph API trong sheet (v19–v21) là mốc 2024; luôn kiểm lại version còn hỗ trợ.
- **Chưa có bằng chứng kết quả.** Không bài nào mở Events Manager/Test Events để cho thấy sự kiện thực sự về dataset đúng loại; khi hướng dẫn người đọc, nên đưa bước kiểm tra này vào.

## Gợi ý góc viết blog

- "Khách điền form có phải là khách mua không?" — giải thích vì sao đừng gắn `Purchase` cho form, nên tách `Lead`/`CompleteRegistration` với `Purchase`. Funnel: MOFU → BOFU.
- "Vì sao Facebook không biết khách nào ra tiền?" — vấn đề ngắt quãng giữa lead và đơn chốt, hướng giải quyết bằng sự kiện xác nhận sau chốt. Funnel: MOFU.
- "fbp, fbc, user agent, IP: bốn mẩu dữ liệu quyết định chất lượng khớp sự kiện" — giải thích khái niệm, vì sao vào link trực tiếp thiếu `fbc`. Funnel: TOFU/MOFU (người mới tìm hiểu CAPI).
- "Chạy trên landing hay trên website?" — nêu cả hai phía, ghi rõ đây là kinh nghiệm cá nhân, kèm cách tự kiểm bằng dữ liệu của mình. Funnel: MOFU.
- "Những lỗi hay gặp khi đẩy sự kiện từ Google Sheet" — số điện thoại, 7 ngày, trùng sự kiện, dữ liệu cá nhân. Funnel: BOFU.

Không gợi ý dùng template, công cụ, file hay bảng tính của khoá.

## Liên quan

- [Dataset và CAPI cơ bản](dataset-va-capi-co-ban.md)
- [Sự kiện Messenger](su-kien-messenger.md)
- [Đẩy dữ liệu cũ lên dataset](day-du-lieu-cu-len-dataset.md)
- [Training campaign bằng dữ liệu cũ](training-campaign-bang-du-lieu-cu.md)
- [Content và insight](../content/content-va-insight.md)
- [Funnel ads theo giai đoạn](../facebook-ads/funnel-ads-theo-giai-doan.md)

## Nguồn

| Note | Vai trò |
|---|---|
| [Super Ads v1 — Bài 16: Tools đẩy dataset chuyển đổi landing chuẩn (P1)](../../sources/super-ads-v1/notes/bai-16-tools-day-dataset-chuyen-doi-landingpage-chuan-p1.md) | gốc |
| [Super Ads v1 — Bài 17: Cấu hình tool + template LadiPage](../../sources/super-ads-v1/notes/bai-17-cau-hinh-tools-template-landipage.md) | gốc |
| [Super Ads v1 — Bài 18: Cấu hình tool + template Webcake](../../sources/super-ads-v1/notes/bai-18-cau-hinh-tools-template-webcake.md) | gốc |
| [Super Ads v1 — Bài 19: Broadcast data chuyển đổi cũ bằng Google Sheet](../../sources/super-ads-v1/notes/bai-19-tools-broadcasts-data-chuyen-doi-cu-bang-google-sheet.md) | gốc |
| [STTTv4 — Bài 46](../../sources/stttv4-automation-va-ai/notes/bai-46-update-tools-day-dataset-chuyen-doi-landingpage-chuan-p1.md) | bản trùng của Super Ads v1 bài 16 |
| [STTTv4 — Bài 47](../../sources/stttv4-automation-va-ai/notes/bai-47-update-tools-day-dataset-chuyen-doi-cau-hinh-tools-template-ladipage.md) | bản trùng của Super Ads v1 bài 17 |
| [STTTv4 — Bài 48](../../sources/stttv4-automation-va-ai/notes/bai-48-update-tools-day-dataset-chuyen-doi-cau-hinh-tools-template-webcake.md) | bản trùng của Super Ads v1 bài 18 |
| [STTTv4 — Bài 49](../../sources/stttv4-automation-va-ai/notes/bai-49-update-tools-broadcasts-data-chuyen-doi-cu-bang-google-sheet.md) | bản trùng của Super Ads v1 bài 19 |
| [STTTv4.5 — Bài 9: Chuẩn hoá thông tin từ LadiPage](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-09-chuan-hoa-thong-tin-tu-ladipage-danh-cho-chay-chuyen-doi.md) | bổ sung |
| [STTTv4.5 — Bài 10: Chuẩn hoá thông tin cho Webcake](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-10-chuan-hoa-thong-tin-cho-webcake-danh-cho-chay-chuyen-doi.md) | bổ sung |
| [FB Funnel — Bài 4: Lưu trữ content và content khi chạy landing page](../../sources/facebook-ads-funnel-update/notes/bai-04-luu-tru-content-va-content-khi-chay-landingpage.md) | bổ sung |
| [FB Funnel — Bài 5: Sự kiện trên landing page](../../sources/facebook-ads-funnel-update/notes/bai-05-su-kien-tren-landingpage.md) | gốc |
