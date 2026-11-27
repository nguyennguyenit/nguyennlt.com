---
title: Mẹo vận hành chiến dịch Facebook Ads (dataset chéo, partnership ads, quảng cáo nhóm, check đề xuất page)
domain: marketing
site_pillar: digital-marketing
aliases: [mẹo facebook ads, training real time, partnership ads, quảng cáo hợp tác, branded content ads, quảng cáo group, boost bài trong nhóm, check đề xuất page, mưu hèn kế bẩn]
applies_as_of: 2025-12
reviewed:
  marketing/sources/stttv4-automation-va-ai/notes/bai-42-tu-lam-he-thong-check-de-xuat-page-bang-automation-nocode-ung-dung-trong-thuc-te-co-template.md: 54e068fefc4e
  marketing/sources/stttv4-automation-va-ai/notes/bai-43-quang-cao-groups-lam-theo-yeu-cau-cua-thanh-vien-stttv4.md: a8327725ca6c
  marketing/sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-18-cach-retargeting-sieu-bam-khach-hang.md: 0ac4ce1cdba0
  marketing/sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-19-meo-1.md: e84d8b899774
  marketing/sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-20-meo-2-tong-luc-training-campaign-bang-cac-campaign-khac.md: 7872fb3b7af7
  marketing/sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-21-meo-3-quang-cao-facebook-chiem-newfeed-danh-cho-brand.md: ec5594c2e00d
  marketing/sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-22-update-5-12-2025.md: 57934d8a4d45
  marketing/sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-23-update-10-12-2025.md: 9a44c2596a4c
---

# Mẹo vận hành chiến dịch Facebook Ads

> Gom các "mẹo" lẻ giảng viên chia sẻ ngoài khung lý thuyết: giữ khách trong cả dataset web lẫn Messenger, đẩy dữ liệu sang chiến dịch khác, chiếm newsfeed bằng quảng cáo hợp tác với KOC, quảng cáo bài trong nhóm Facebook và một hệ thống kiểm tra khách có đề xuất page. Phần lớn mẹo nằm ở vùng xám so với tài liệu Meta, nên mỗi mẹo đều kèm mức độ rủi ro; chỉ có partnership ads là tính năng chính thức.

## Cốt lõi

### 1. Mẹo 1 — giữ khách trong cả dataset web và dataset Messenger

- Ý tưởng: dẫn khách từ chuyển đổi (website/landing) sang Messenger, hoặc ngược lại, để cùng một khách có mặt trong **dataset web lẫn dataset tin nhắn**. Về sau chạy được cả quảng cáo chuyển đổi và quảng cáo tin nhắn, retarget từ hai nguồn nên quảng cáo "bám" khách hơn ([STTTv4.5 bài 19](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-19-meo-1.md)).
- Ví dụ giảng viên dùng: khách đăng ký và thanh toán trên web → dữ liệu lưu vào bảng tính hoặc cơ sở dữ liệu → khách vào Messenger nhập email và mã đơn để nhận tài liệu/key → chatbot gọi API kiểm tra đơn, rồi đẩy sự kiện lên dataset Messenger.
- Chiều ngược (tin nhắn → web): khi khách đã mua trong chat, gửi một đường link để khách nhập mã đơn (bảo hành, xem hướng dẫn sử dụng...). Landing đó **bắt buộc gắn dataset**, nếu không không có tín hiệu quay lại.
- Hợp với khóa học online/Zoom, e-learning, sự kiện, hoặc ngành nào lùa được khách vào Messenger. Kết hợp với retargeting nhiều nội dung, ngân sách nhỏ ([STTTv4.5 bài 18](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-18-cach-retargeting-sieu-bam-khach-hang.md), xem [funnel và remarketing](ads-funnel-remarketing-retargeting.md)).
- Phần đúng theo tài liệu Meta: một dataset nhận được sự kiện từ web, app, offline và business messaging; Custom Audience dựng được từ cả hai nguồn. Phần cần chỉnh: xem mục "Các nguồn nói khác nhau".

### 2. Mẹo 2 — "training real time": đẩy chuyển đổi về một campaign chủ lực

- Nguồn gốc: giảng viên tình cờ phát hiện khi chạy sự kiện offline. Workflow n8n nhận đăng ký/thanh toán rồi gửi sự kiện lên dataset, nhưng điền cố định Campaign/Ad Set/Ad ID của **một quảng cáo khác** trong phần Attribution. Theo lời kể, cả campaign gốc lẫn campaign được đẩy vào đều hiện kết quả, campaign nhận có chỉ số rẻ bất thường và vẫn tốt hơn mặt bằng 1–2 ngày sau khi ngừng đẩy ([STTTv4.5 bài 20](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-20-meo-2-tong-luc-training-campaign-bang-cac-campaign-khac.md)).
- Mô hình mở rộng: các campaign A, B, C chạy song song; sự kiện mua của từng campaign được đẩy thêm về campaign D (chủ lực). A, B, C vẫn hiện số của mình, D hiện thêm phần được đẩy về.
- Điều kiện giảng viên nêu: D phải đang chạy và **đã có kết quả thật**; D chưa có lượt mua nào thì đẩy vào cũng không hiện gì.
- Toàn bộ hiệu quả chỉ là lời kể: video không mở Ads Manager để chứng minh số liệu. Về bản chất đây là gán chuyển đổi cho quảng cáo mà khách không tương tác, nên rủi ro số liệu ảo và sai tín hiệu tối ưu cao. Các chiêu đẩy dữ liệu cũ sang chiến dịch khác được hệ thống hóa riêng ở [training campaign bằng dữ liệu cũ](../dataset-capi/training-campaign-bang-du-lieu-cu.md).

### 3. Mẹo 3 — chiếm newsfeed bằng quảng cáo hợp tác (partnership ads)

Giảng viên nhấn mạnh đây không phải mẹo mà là tính năng có sẵn ([STTTv4.5 bài 21](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-21-meo-3-quang-cao-facebook-chiem-newfeed-danh-cho-brand.md)). Quảng cáo chạy từ bài viết của một tài khoản cá nhân/KOC, đi kèm một fanpage; tiêu đề hiển thị "cá nhân và page" nên brand chiếm vị trí nhiều hơn khi booking nhiều KOC rồi dồn về cùng một page. Cơ chế giống Spark Ads của TikTok.

Hai đường vào:

| | Cách 1: mã quảng cáo hợp tác | Cách 2: mời cộng tác viên |
|---|---|---|
| Ai thao tác trước | Chủ bài viết mở menu bài → chia sẻ mã quảng cáo hợp tác → bật lấy mã → gửi mã | Người đăng mời page làm cộng tác viên ngay khi soạn bài; page chấp nhận trong mục Cộng tác của công cụ chuyên nghiệp |
| Phía nhà quảng cáo | Bật "Quảng cáo hợp tác" ở cấp quảng cáo → nhập mã/ID/URL bài → chọn trang chạy cùng; danh tính hiển thị để "động" | Tạo chiến dịch (ví dụ Doanh số) → bật quảng cáo hợp tác → dùng bài viết có sẵn từ nội dung của đối tác |
| Bài toán hay dùng | Bài đã đăng, boost cả tương tác lẫn chuyển đổi | Muốn chạy performance từ đầu với bài booking |

- Mẹo booking: để KOC đăng bình thường cho hết traffic tự nhiên, rồi nhờ sửa bài thêm link website/landing và chạy chuyển đổi. Chạy tin nhắn thì cần người trực nên giảng viên ít dùng.
- Lỗi gặp khi chọn bài: màn hình báo không thể quảng cáo, kèm dòng bài chỉ có văn bản, cần ảnh hoặc video. Giảng viên quy cho thiếu link; theo thông báo trên màn hình thì bài chỉ chữ cũng là nguyên nhân. Bài chạy chuyển đổi cần dẫn tới trang đích.
- Quảng cáo chạy bằng tài khoản quảng cáo của nhà quảng cáo, chủ bài chỉ cấp quyền; vì vậy một nick cá nhân bị vô hiệu hóa thanh toán vẫn là "chủ bài" được. Đây là đặc điểm cơ chế, không phải cách lách hạn chế tài khoản.
- Tài liệu Meta: [About partnership ads](https://www.facebook.com/business/help/342728904797642), [partnership ad code](https://www.facebook.com/business/help/354752406906368), [permissions](https://business.facebook.com/business/help/711659943695726), [specs cho creator](https://www.facebook.com/business/help/443649089828680). Nội dung KOC được trả tiền phải gắn nhãn đối tác trả phí.

### 4. Cập nhật tháng 12/2025 về đẩy dữ liệu cũ

Hai bản cập nhật dạng chữ cuối khóa, làm cũ một phần các bài push data trước đó:

- **5/12/2025** ([bài 22](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-22-update-5-12-2025.md)): theo giảng viên, một số page đã bị Meta chặn đẩy data cũ từ Messenger lên dataset, số khác chưa; ai còn đẩy được nên tranh thủ. Với dataset website, đẩy data cũ lên campaign mới có thể bị ảnh hưởng theo từng tài khoản quảng cáo. Nếu campaign cũ còn nhận dữ liệu nhưng đã tắt: sửa lại nội dung, bật chạy lại (vì còn giữ nguyên Ad ID), đợi nó tiêu tiền rồi mới đẩy lại, đẩy lẻ tẻ. Lý do nêu: tắt quá 7 ngày thì bật lại quảng cáo học lại từ đầu.
- **10/12/2025** ([bài 23](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-23-update-10-12-2025.md)): nếu dữ liệu quá cũ khiến dataset từ chối, đặt mốc thời gian là hiện tại, và phải khớp cả Event Time, fbc và fbp (áp dụng chuyển đổi). Cách làm: giữ phần cuối fbclid/số ngẫu nhiên, thay phần thời điểm tạo bằng thời gian hiện tại tính bằng mili giây.

### 5. Quảng cáo bài viết trong nhóm Facebook

Làm theo yêu cầu học viên ([STTTv4 bài 43](../../sources/stttv4-automation-va-ai/notes/bai-43-quang-cao-groups-lam-theo-yeu-cau-cua-thanh-vien-stttv4.md)):

- Điều kiện giảng viên đưa ra: nhóm công khai; page là admin cao nhất của nhóm; bài được đăng trong nhóm bằng quyền page.
- Cách làm: đăng bài trong nhóm bằng page → vào trang cá nhân của page, bấm quảng cáo (boost) một bài bất kỳ → chọn tài khoản quảng cáo còn chạy được → lấy ID bài trong nhóm và thay vào vị trí ID bài trên URL của màn boost → màn xem trước hiện đúng bài nhóm. Sau đó chỉnh đối tượng, ngân sách, số ngày, vị trí như boost thường (dạng theo khoảng thời gian, có ước tính mỗi ngày).
- Có thể kèm link landing trong bài để lấy chuyển đổi, và gắn dataset ở bước cấu hình.
- Đây là thủ thuật sửa URL ngoài giao diện chính thức; chưa có tài liệu Meta nào nói boost bài trong nhóm.

### 6. Hệ thống check khách có đề xuất page (minigame bằng automation)

([STTTv4 bài 42](../../sources/stttv4-automation-va-ai/notes/bai-42-tu-lam-he-thong-check-de-xuat-page-bang-automation-nocode-ung-dung-trong-thuc-te-co-template.md)) Mục tiêu: khách gửi link bài đề xuất (recommendation) page vào Messenger, hệ thống tự xác nhận hợp lệ rồi tặng coupon/tài liệu. Cùng cơ chế dùng được để check bài chia sẻ hay bài trên page.

Luồng: bot nhận link → gọi webhook n8n → n8n tải HTML của link bằng một request mang cookie của nick phụ (server không có đăng nhập Facebook) → bước điều kiện kiểm tra HTML có chứa tên page, biểu tượng sao đỏ (đề xuất) và tuỳ chọn tên người đề xuất → trả `error = 0` hoặc `-1` cho bot rẽ nhánh hợp lệ/không hợp lệ (có nút thử lại). Demo đo được khoảng 3 giây mỗi lần. Chỉ check được bài công khai.

Giới hạn thấy ngay trong chính bài:

- Dựa vào HTML và URL ảnh sao nên **dễ hỏng khi Facebook đổi giao diện**; cookie hết hạn thì mọi link đều ra "sai".
- Khách có thể gửi bài của người khác nếu bỏ điều kiện tên; một link dùng được nhiều lần vì không có bước chống trùng.
- Lần test đầu thất bại vì tên người gửi trong bot khác tên người đề xuất, cho thấy điều kiện tên dễ làm rớt khách thật.

Hạ tầng n8n/webhook dùng ở đây xem [n8n cơ bản](../../../ai/topics/n8n/n8n-co-ban.md) và [đồng bộ đơn hàng, webhook](../../../ai/topics/data-pipeline/dong-bo-don-hang-va-webhook.md).

## Các nguồn nói khác nhau / đã lỗi thời

| Chủ đề | Giảng viên nói (2025) | Khuyến nghị hiện tại (theo tài liệu chính thức) |
|---|---|---|
| Sự kiện Messenger cần email/SĐT? | Phải có email hoặc SĐT; bài 19 tự mâu thuẫn khi chỗ khác nói chỉ cần PSID và số tiền | Business Messaging CAPI bắt buộc page ID và page-scoped user ID; email/SĐT chỉ bổ sung (băm) để khớp tốt hơn. Tên sự kiện Lead đúng là `LeadSubmitted` ([Meta CAPI business messaging](https://developers.facebook.com/documentation/ads-commerce/conversions-api/business-messaging)) |
| Đẩy "Mua hàng" lên dataset Messenger cho đơn mua trên web | Làm cho khách "bám" hơn | Sự kiện tin nhắn chỉ nên phản ánh tương tác xảy ra trong hội thoại; cùng một đơn gửi từ hai nguồn không tự khử trùng nên dễ **đếm trùng** Purchase ([khử trùng](https://developers.facebook.com/documentation/ads-commerce/conversions-api/deduplicate-pixel-and-server-events)) |
| Training real time (mẹo 2) | Gán sự kiện cho campaign khác, cả hai hiện kết quả, tối ưu tốt hơn | Một chuyển đổi chỉ gán cho quảng cáo người đó đã tương tác; cùng đơn bị tính hai lần làm báo cáo phồng. Không có tài liệu Meta xác nhận việc gắn attribution thủ công cải thiện tối ưu: coi là quan sát cá nhân |
| Action source của đăng ký offline | Không thấy trên màn hình | `action_source` phải đúng nơi sự kiện xảy ra; khai `website` cho đăng ký tại chỗ là sai |
| Đổi timestamp thành "bây giờ" (bài 23) | Cách fix khi dataset không nhận data cũ | `event_time` phải là thời điểm thật, tối đa 7 ngày trước lúc gửi; fbc/fbp có thời điểm tạo thật ([Meta server event](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event)). Sửa thành "bây giờ" là dữ liệu sai thực tế |
| Meta "fix" việc nhận data cũ (bài 22) | Quan sát của giảng viên | Không có thông báo chính thức; chỉ có giới hạn 7 ngày. "Tắt 7 ngày thì học lại từ đầu" chưa đối chiếu được với tài liệu |
| Lỗi partnership ads do thiếu link | Giảng viên quy cho chưa thêm liên kết | Thông báo trên màn hình nói bài chỉ có văn bản, cần ảnh/video; lưu ý định dạng hỗ trợ trong specs của Meta |
| Boost bài trong nhóm | Sửa ID trên URL là chạy được | Tài liệu Meta chỉ mô tả boost bài trên Page/Instagram; thủ thuật này có thể ngừng hoạt động hoặc bị từ chối khi duyệt |
| Check đề xuất bằng cookie nick phụ | Cách làm bình thường | Meta Automated Data Collection Terms cấm tự động thu thập dữ liệu khi chưa có phép; tài khoản có thể bị checkpoint hoặc khoá. Chủ page nên đọc đề xuất qua Graph API `Page/ratings` thay vì scrape |

## Gợi ý góc viết blog

- "Quảng cáo hợp tác (partnership ads) là gì và khi nào dùng thay vì boost bài thường?" — MOFU/BOFU, góc tính năng chính thức, nhấn mạnh gắn nhãn đối tác trả phí khi làm việc với KOC.
- "Booking KOC chạy performance: quy trình xin quyền, gắn link, kiểm tra bài trước khi chạy" — BOFU, dùng cách 1 và cách 2 làm khung so sánh.
- "Vì sao khách mua trên web vẫn cần nằm trong dữ liệu tin nhắn?" — MOFU, chỉ nói ý tưởng nhiều nguồn dữ liệu cho remarketing, không khuyến khích gửi sự kiện sai nơi xảy ra.
- "Những mẹo dataset nghe hay nhưng lệch chuẩn Meta: đếm trùng, gán sai quảng cáo, đổi timestamp" — TOFU/MOFU, góc cảnh báo rủi ro số liệu.
- Không đưa vào bài: hướng dẫn scrape bằng cookie, sửa timestamp, gán chuyển đổi cho quảng cáo khác; không giới thiệu template/tool/key của khóa.

## Liên quan

- [Funnel, remarketing và retargeting](ads-funnel-remarketing-retargeting.md)
- [Funnel ads theo giai đoạn](funnel-ads-theo-giai-doan.md)
- [Dataset và CAPI cơ bản](../dataset-capi/dataset-va-capi-co-ban.md)
- [Đẩy dữ liệu cũ lên dataset](../dataset-capi/day-du-lieu-cu-len-dataset.md)
- [Training campaign bằng dữ liệu cũ](../dataset-capi/training-campaign-bang-du-lieu-cu.md)
- [Sự kiện Messenger](../dataset-capi/su-kien-messenger.md)
- [n8n cơ bản](../../../ai/topics/n8n/n8n-co-ban.md)

## Nguồn

| Note | Vai trò |
|---|---|
| [STTTv4.5 — Bài 19: Mẹo 1](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-19-meo-1.md) | gốc |
| [STTTv4.5 — Bài 20: Mẹo 2 (training campaign bằng campaign khác)](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-20-meo-2-tong-luc-training-campaign-bang-cac-campaign-khac.md) | gốc |
| [STTTv4.5 — Bài 21: Mẹo 3 (chiếm newsfeed cho brand)](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-21-meo-3-quang-cao-facebook-chiem-newfeed-danh-cho-brand.md) | gốc |
| [STTTv4.5 — Bài 22: Update 5/12/2025](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-22-update-5-12-2025.md) | cập nhật |
| [STTTv4.5 — Bài 23: Update 10/12/2025](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-23-update-10-12-2025.md) | cập nhật |
| [STTTv4 — Bài 42: hệ thống check đề xuất page](../../sources/stttv4-automation-va-ai/notes/bai-42-tu-lam-he-thong-check-de-xuat-page-bang-automation-nocode-ung-dung-trong-thuc-te-co-template.md) | gốc |
| [STTTv4 — Bài 43: quảng cáo groups](../../sources/stttv4-automation-va-ai/notes/bai-43-quang-cao-groups-lam-theo-yeu-cau-cua-thanh-vien-stttv4.md) | gốc |
