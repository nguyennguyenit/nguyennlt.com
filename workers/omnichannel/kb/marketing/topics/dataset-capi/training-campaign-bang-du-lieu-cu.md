---
title: Training campaign bằng dữ liệu khách cũ — mẹo của giảng viên và giới hạn theo Meta
domain: marketing
site_pillar: digital-marketing
aliases: [training dataset, training campaign, push data cũ, đẩy data cũ vào quảng cáo khác, làm mới dataset, kích hoạt khách cũ, attribution data]
applies_as_of: 2025-12
reviewed:
  marketing/sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-11-cac-thong-tin-quan-trong-can-chu-y-voi-dataset-messenger-tin-nhan.md: 6601c6f3db96
  marketing/sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-12-cac-thong-tin-quan-trong-can-chu-y-voi-dataset-website-chuyen-doi.md: d5bc90b0b7c0
  marketing/sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-14-push-data-cu-tu-quang-cao-tin-nhan-nay-len-ads-tin-nhan-khac.md: b10afc3115dc
  marketing/sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-15-push-data-cu-tu-quang-cao-chuyen-doi-nay-len-ads-chuyen-doi-khac.md: 04dc34195bee
  marketing/sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-16-push-data-cu-tu-quang-cao-chuyen-doi-nay-len-ads-tin-nhan-khac.md: a30928bc461e
  marketing/sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-17-push-data-cu-trong-tin-nhan-len-ads-chuyen-doi-khac.md: a9edbcabf13f
  marketing/sources/super-ads-v1/notes/bai-15-meo-training-dataset-danh-cho-v1.md: 2083e31c05e1
---

# Training campaign bằng dữ liệu khách cũ — mẹo của giảng viên và giới hạn theo Meta

> "Training" ở đây là việc dùng đơn hàng/khách cũ để "mớm" tín hiệu mua cho một quảng cáo đang chạy, hy vọng hệ thống học nhanh hơn. Nhiều kỹ thuật trong nhóm này là mẹo riêng của giảng viên và **lệch chuẩn Meta**; chủ đề này nên được viết thận trọng: chỉ nên khuyến nghị phần hợp lệ (kích hoạt lại khách cũ bằng hành động thật, tệp khách hàng) và nói rõ rủi ro của phần còn lại.

## Cốt lõi

### 1. Ba cách tận dụng khách cũ theo giảng viên

Mẹo của khoá đầu tiên chia thành ba mức ([Super Ads bài 15](../../sources/super-ads-v1/notes/bai-15-meo-training-dataset-danh-cho-v1.md)):

| Cách | Mô tả | Đánh giá theo Meta |
|---|---|---|
| Phổ thông | Upload thẳng đơn cũ qua cổng website, nhưng giãn ra theo thời gian thay vì đẩy một lượt | Đơn cũ hơn 7 ngày bị từ chối; giãn cách không hợp thức hoá dữ liệu cũ |
| Ít người biết | Cũng giãn thời gian nhưng qua cổng business messaging; hoặc mỗi ngày cắt một ít (vài chục đến trăm khách) để "làm mới" dataset khi quảng cáo yếu | Như trên; còn phải có PSID hợp lệ của người từng nhắn page |
| Mẹo chính | Cho khách cũ tương tác lại với page (nhận tài liệu, game, kích hoạt bảo hành), xác minh khách thật rồi bắn sự kiện lên dataset như một lượt mua | Hướng kích hoạt lại khách là hợp lệ; gắn `Purchase` cho hành động không phải mua là khai sai |

- Giảng viên kể ví dụ: dẫn người học vào page để nhận tài liệu, xác minh thành viên rồi gửi sự kiện mua lên dataset; sau vài ngày quảng cáo "tốt hơn khá nhiều". Với doanh nghiệp bán hàng có cộng đồng người đã mua: làm trò chơi/quà tặng dành riêng khách cũ, khách nhập mã đơn trong bot, hệ thống xác thực rồi bắn sự kiện. Với chạy chuyển đổi: trang kích hoạt bảo hành, khách nhập sản phẩm và số serial, hệ thống kiểm tra đơn thật rồi đẩy lên dataset (đồng thời gom được khách mua từ sàn). Tuyên bố "lên vài trăm lượt mua là quảng cáo chạy khác" là nhận xét của giảng viên, không có kiểm chứng.
- Khi không thể kích hoạt lại khách, cách còn lại là "bắn tay" từ từ bằng form; chính giảng viên không khuyến khích vì ảnh hưởng chỉ số chiến dịch và có thể bị báo ([Super Ads bài 15](../../sources/super-ads-v1/notes/bai-15-meo-training-dataset-danh-cho-v1.md)).

### 2. Điều Meta nói (chuẩn)

- `Purchase` chỉ dành cho lúc mua hàng được thực hiện hoặc hoàn tất thanh toán. Nhận tài liệu, xác minh thành viên, chơi game, kích hoạt bảo hành là các hành động khác: dùng `LeadSubmitted`/`QualifiedLead` (nhắn tin) hoặc sự kiện tuỳ chỉnh có tên riêng ([Meta — Pixel standard events](https://developers.facebook.com/documentation/meta-pixel/reference); [Meta — CAPI for Business Messaging](https://developers.facebook.com/documentation/ads-commerce/conversions-api/business-messaging)).
- `event_time` là thời điểm sự kiện thực sự xảy ra, tối đa 7 ngày trước lúc gửi; gửi đơn đã mua từ nhiều tuần trước với thời gian hiện tại là tránh lỗi bằng cách ghi sai ([Meta — Server event parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event)). Một số khoá ghi nhận điều này nhưng vẫn dạy đặt thời gian hiện tại.
- Nhà quảng cáo cam kết `action_source` và dữ liệu chính xác theo Meta Business Tools Terms ([Meta — Best practices](https://developers.facebook.com/documentation/ads-commerce/conversions-api/best-practices)).
- Cách hợp chuẩn để dùng khách cũ: tạo Custom Audience từ danh sách khách hàng để retarget, loại trừ khách đã mua hoặc làm nguồn tệp tương tự ([Meta — Customer file custom audiences](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/custom-audiences)); kích hoạt lại khách cũ bằng chương trình thật, để họ chủ động nhắn page — khi khách nhắn, mở cửa sổ nhắn tin tiêu chuẩn và page được trả lời, kể cả khuyến mãi ([Meta — Send a message](https://developers.facebook.com/documentation/business-messaging/messenger-platform/send-messages)). Kỹ thuật chăm lại khách cũ bằng quảng cáo xem [ads funnel, remarketing và retargeting](../facebook-ads/ads-funnel-remarketing-retargeting.md).

### 3. Kỹ thuật "gán sang quảng cáo khác" (khoá nâng cao)

Khoá nâng cao dạy đẩy dữ liệu cũ vào chiến dịch quảng cáo **khác** chiến dịch khách từng bấm. Nguyên lý chung: dữ liệu khách cũ đi kèm ID campaign/adset/ad của chiến dịch muốn "huấn luyện" thay vì để mặc định ăn theo quảng cáo gốc.

- **Lý do giảng viên đưa ra:** khách đã mua rồi, mua lại lần 2, 3 không đi qua quảng cáo nên có thể xem như mua lại sau khi nhìn thấy quảng cáo khác; chỉ là "giả lập" mua lần đầu rồi quay lại. Giảng viên nói đã hỏi Meta cuối 2024 và "về nguyên tắc ok" nhưng không có văn bản ([STTTv4.5 bài 11](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-11-cac-thong-tin-quan-trong-can-chu-y-voi-dataset-messenger-tin-nhan.md), [bài 12](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-12-cac-thong-tin-quan-trong-can-chu-y-voi-dataset-website-chuyen-doi.md)).
- Cơ chế mặc định theo giảng viên: sự kiện đẩy lên "ăn theo" quảng cáo khách đã bấm (nếu có ad ID); thay ad ID mới thì dữ liệu chuyển sang quảng cáo mới.
- Khác biệt kỹ thuật giữa các tình huống, theo từng bài:

| Hướng đẩy | Điểm khác | Bài |
|---|---|---|
| Tin nhắn → quảng cáo tin nhắn | Node đẩy với nguồn business messaging; chỉ cần Page ID, PSID, số tiền; thêm Attribution Data ghi ID quảng cáo muốn nhận | [STTTv4.5 bài 14](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-14-push-data-cu-tu-quang-cao-tin-nhan-nay-len-ads-tin-nhan-khac.md) |
| Chuyển đổi → quảng cáo chuyển đổi | Nguồn website; thêm email, SĐT, tên, địa chỉ chuẩn hoá, `external_id`, IP, user agent; bỏ fbc, sau test còn bỏ cả fbp ở một số tài khoản | [STTTv4.5 bài 15](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-15-push-data-cu-tu-quang-cao-chuyen-doi-nay-len-ads-chuyen-doi-khac.md) |
| Chuyển đổi → quảng cáo tin nhắn | Dùng lại node web, chỉ đổi ID thành quảng cáo tin nhắn; chỉ hợp lý khi nội dung quảng cáo hoặc tin nhắn có link đổ về web; phải bật theo dõi sự kiện trang web trong quảng cáo tin nhắn | [STTTv4.5 bài 16](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-16-push-data-cu-tu-quang-cao-chuyen-doi-nay-len-ads-tin-nhan-khac.md) |
| Tin nhắn → quảng cáo chuyển đổi | Quảng cáo doanh số tạo bài mới, thêm nút Messenger vào trang đích (chỉ trên di động); hội thoại từ nút đó mang ad ID chuyển đổi, rồi gán ID đó cho data cũ | [STTTv4.5 bài 17](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-17-push-data-cu-trong-tin-nhan-len-ads-chuyen-doi-khac.md) |

- **Thứ tự vận hành** (lặp ở các bài): tạo quảng cáo, chờ duyệt và đã bắt đầu tiêu tiền rồi mới đẩy; đẩy từ từ, mỗi ngày không vượt lượng trung bình một ngày, đẩy trong khung giờ khách thật phát sinh đơn; kiểm tra thử vài lượt trước khi đẩy số lượng lớn; kiểm tra ID khớp đúng campaign, adset, ad đang chạy ([STTTv4.5 bài 14](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-14-push-data-cu-tu-quang-cao-tin-nhan-nay-len-ads-tin-nhan-khac.md), [bài 15](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-15-push-data-cu-tu-quang-cao-chuyen-doi-nay-len-ads-chuyen-doi-khac.md)). Các quy tắc "cắn tiền", "không quá 100% lượng ngày", "10–60 giây ngẫu nhiên để tránh bị nhận ra là bot" đều là quy tắc kinh nghiệm của giảng viên; Meta không đặt điều kiện hay cơ chế nhận diện này. Việc cố làm nhịp đẩy trông tự nhiên để Meta không nhận ra có thể bị coi là che giấu.
- **Mô hình vận hành trong n8n** (chung cho các bài): bảng tính có cột trạng thái (đẩy rồi hay chưa) → lấy dòng chưa đẩy → giới hạn số dòng mỗi lần → node gửi sự kiện → ghi lại trạng thái đã đẩy; chạy theo lịch với khoảng chờ ngẫu nhiên. Dữ liệu tối thiểu: PSID, Page ID, số tiền cho tin nhắn; thông tin khách chuẩn hoá cho web. PSID quá cũ thì bị từ chối (lỗi thông số PSID không hợp lệ); giảng viên khuyên dùng khách 1–2 tháng gần nhất — tài liệu Meta không nêu thời hạn này, chỉ yêu cầu PSID hợp lệ. Cấu hình node n8n cơ bản xem [n8n cơ bản](../../../ai/topics/n8n/n8n-co-ban.md); nguồn dữ liệu và việc tải data khách cũ xem [đẩy dữ liệu cũ lên dataset](day-du-lieu-cu-len-dataset.md).
- Với data đăng ký (không phải đơn mua) đẩy như `Purchase` kèm giá trị mẫu — bài demo của giảng viên làm vậy; theo Meta đó là dữ liệu mua không đúng thực tế.

### 4. Rủi ro và cách viết an toàn

- Gửi sự kiện giả lập mua cho quảng cáo khách không tương tác, hoặc thời gian không đúng, là phân bổ sai thực tế; hậu quả có thể là dataset bị học sai, báo cáo lệch, và vi phạm điều khoản công cụ doanh nghiệp. Trong các bài, nhiều bảng đối chiếu đã đánh dấu mức "lệch" ở đúng các điểm này.
- Điều gì không bị Meta cấm: dùng dữ liệu thật về hành động mới của khách; dữ liệu đơn hàng mới trong cửa sổ 7 ngày; tệp khách hàng; kích hoạt lại khách bằng chương trình thật.
- Điều nên tránh khuyến nghị: thay ad ID để "đánh lạc hướng" hệ thống; đẩy hàng loạt đơn cũ với thời gian hiện tại; fake fbc/fbp; dùng `Purchase` cho hành động không phải mua. Nếu đã có sự kiện trùng web và messaging cho cùng một đơn, tự chống trùng vì Meta không khử trùng cho CAPI nhắn tin.

## Các nguồn nói khác nhau / đã lỗi thời

| Điểm | Giảng viên nói | Theo tài liệu Meta / ghi chú |
|---|---|---|
| Nhận tài liệu / xác minh thành viên = một lượt mua | Smax CAPI gắn `Purchase`, giảng viên (khoá đầu) | Là lead/tương tác; dùng sự kiện đúng loại hoặc sự kiện tuỳ chỉnh |
| Đơn cũ gửi lại thành "lượt mua mới" | Giảng viên | Sai định nghĩa `event_time` |
| "Meta nói ok" việc đổi AD ID | Giảng viên, cuối 2024 | Chưa có văn bản; tài liệu chỉ yêu cầu dữ liệu chính xác |
| Fbc "không fake được" nên bỏ khi đẩy data cũ; fbp cũ dùng được | Giảng viên | Fbc có thể dựng từ fbclid và không được sửa; fbp là cookie hạn khoảng 90 ngày; bỏ fbc là lựa chọn an toàn hơn dựng lại |
| Bỏ cả fbp nếu tài khoản không nhận lượt mua | Kết quả test của giảng viên | Meta không nêu hiện tượng này; chưa xác minh |
| Lấy city/country/zip từ tra cứu IP | Demo của giảng viên | Các trường này là địa chỉ khách; IP chỉ ước lượng |
| Đã dạy dùng `event_time` = giờ hiện tại cho data cũ | Bài chuyển đổi/tin nhắn của khoá nâng cao | Lệch chuẩn; tránh lỗi 7 ngày bằng cách ghi sai |
| Kết quả demo: đẩy 4 dòng hiện 1 lượt mua | Bài 15 khoá nâng cao | Không giải thích được; video không mở Events Manager để kiểm tra |

## Gợi ý góc viết blog

- "Làm sao dùng lại khách cũ cho quảng cáo mà không vi phạm chính sách Meta?" — MOFU/BOFU; tập trung vào Custom Audience và chương trình kích hoạt lại khách (game, ưu đãi khách cũ, kích hoạt bảo hành) với sự kiện đúng loại.
- "Vì sao đẩy đơn cũ lên dataset thường không ăn thua" — giải thích giới hạn 7 ngày, `event_time`, và hệ quả của dữ liệu sai; TOFU/MOFU.
- "5 dấu hiệu dataset của bạn đang học sai người mua" — dựa trên các lỗi (Lead tính thành Purchase, đếm trùng web + chat) ở [dataset và CAPI cơ bản](dataset-va-capi-co-ban.md).
- Không viết các bài hướng dẫn từng bước "đổi AD ID để training" như một kỹ thuật được hỗ trợ; nếu nhắc, chỉ nhắc như rủi ro. Không nêu tên khoá, tool hay template.

## Liên quan

- [Dataset và CAPI cơ bản](dataset-va-capi-co-ban.md)
- [Đẩy dữ liệu cũ lên dataset](day-du-lieu-cu-len-dataset.md)
- [Sự kiện chuyển đổi trên landing page](su-kien-chuyen-doi-landing-page.md)
- [Sự kiện trong Messenger](su-kien-messenger.md)
- [Mẹo vận hành chiến dịch (Facebook Ads)](../facebook-ads/meo-van-hanh-chien-dich.md)
- [Ads funnel, remarketing và retargeting](../facebook-ads/ads-funnel-remarketing-retargeting.md)

## Nguồn

| Note | Vai trò |
|---|---|
| [Super Ads v1 — Bài 15: Mẹo training dataset dành cho V1](../../sources/super-ads-v1/notes/bai-15-meo-training-dataset-danh-cho-v1.md) | gốc |
| [STTTv4.5 — Bài 14: Push data cũ từ ads tin nhắn lên ads tin nhắn khác](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-14-push-data-cu-tu-quang-cao-tin-nhan-nay-len-ads-tin-nhan-khac.md) | bổ sung |
| [STTTv4.5 — Bài 15: Push data cũ từ ads chuyển đổi lên ads chuyển đổi khác](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-15-push-data-cu-tu-quang-cao-chuyen-doi-nay-len-ads-chuyen-doi-khac.md) | bổ sung |
| [STTTv4.5 — Bài 16: Push data cũ từ ads chuyển đổi lên ads tin nhắn khác](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-16-push-data-cu-tu-quang-cao-chuyen-doi-nay-len-ads-tin-nhan-khac.md) | bổ sung |
| [STTTv4.5 — Bài 17: Push data cũ trong tin nhắn lên ads chuyển đổi khác](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-17-push-data-cu-trong-tin-nhan-len-ads-chuyen-doi-khac.md) | bổ sung |
