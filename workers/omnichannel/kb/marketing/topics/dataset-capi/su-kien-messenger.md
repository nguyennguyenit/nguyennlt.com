---
title: Sự kiện trong Messenger và thông báo đơn hàng qua tin nhắn
domain: marketing
site_pillar: digital-marketing
aliases: [sự kiện Messenger, dataset Messenger, CAPI Business Messaging, quy định sự kiện trong mess, Recurring Notifications, thông báo đơn hàng qua Messenger, Utility Messages]
applies_as_of: 2026-04
reviewed:
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-28-ban-thong-tin-mua-hang-qua-messenger-khi-khach-hang-mua-hang-tren-website-landingpage-hoac-cua-hang-offline-phan-1.md: a02218da57f2
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-29-ban-thong-tin-mua-hang-qua-messenger-khi-khach-hang-mua-hang-tren-website-landingpage-hoac-cua-hang-offline-phan-2.md: d2b1547f361a
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-30-day-data-cua-don-hang-mua-hang-tai-landingpage-website-len-dataset-mess.md: 0269d2ca82e7
  marketing/sources/facebook-ads-funnel-update/notes/bai-06-tao-va-gui-su-kien-trong-messenger-noi-dung-da-outdate.md: 7c957a3a1402
  marketing/sources/facebook-ads-funnel-update/notes/bai-07-tao-va-gui-su-kien-trong-messenger-nang-cao-qua-crm-noi-dung-da-outdate.md: f2e3656b9429
  marketing/sources/facebook-ads-funnel-update/notes/bai-08-gui-tin-nhan-hang-ngay-cho-khach-hang-da-dat-hang-noi-dung-da-outdate.md: ae06a577c08c
---

# Sự kiện trong Messenger và thông báo đơn hàng qua tin nhắn

> Với quảng cáo tin nhắn, cuộc trò chuyện diễn ra trong hộp thoại nên không có Pixel tự bắn sự kiện: người chạy phải tự quy ước thế nào là "xem", "để lại số điện thoại", "đặt hàng", "mua" rồi dùng chatbot hoặc CRM đẩy sự kiện về dataset. Topic này gom cách làm trong các khoá, phần nào đã **lỗi thời** theo tài liệu Meta (đường gửi sự kiện, Recurring, thẻ tin nhắn hậu mua), và cách gửi thông tin đơn hàng cho khách đã mua ở nơi khác (website, landing, cửa hàng).

## Cốt lõi

### 1. Hai phương án quy ước sự kiện

Khoá đưa ra sơ đồ "quy định sự kiện trong Mess" gồm hai nhánh, dùng cùng bốn tên sự kiện quen thuộc của web:

| Hành vi trong chat | Phương án đầy đủ (có CRM báo trạng thái) | Phương án đơn giản (không có CRM) |
|---|---|---|
| Khách vào nhắn tin | `ViewContent` | `ViewContent` |
| Khách để lại số điện thoại | `CompleteRegistration` | `CompleteRegistration` |
| Đặt hàng / nhân viên lên đơn | `AddToCart` | `Purchase` |
| Nhận hàng thành công | `Purchase` | (không có) |

Phương án đầy đủ cần CRM nối với đơn vị vận chuyển để biết lúc giao thành công; phương án đơn giản gắn `Purchase` ngay lúc chốt đơn. Giảng viên ước tính phương án đơn giản "đúng khoảng 80%" vì 10–20% đơn bị hoàn, còn phương án đầy đủ gần 100%. Đây là con số cá nhân, không kiểm chứng được. Cách đặt tên là **quy ước riêng**: Meta không định nghĩa "nhắn tin = ViewContent" hay "lên đơn = AddToCart" ([FB Funnel bài 6](../../sources/facebook-ads-funnel-update/notes/bai-06-tao-va-gui-su-kien-trong-messenger-noi-dung-da-outdate.md), [bài 7](../../sources/facebook-ads-funnel-update/notes/bai-07-tao-va-gui-su-kien-trong-messenger-nang-cao-qua-crm-noi-dung-da-outdate.md)).

### 2. Cách bắt từng sự kiện bằng chatbot (mô hình trong khoá)

Dùng một nền tảng chatbot nối với page; ai dùng nền tảng khác thì dùng được nếu có tính năng tương đương. Trong khối của bot có hai thành phần gửi sự kiện: một "Page Event" và một khối Pixel (khai báo Pixel ID + access token tạo ở Events Manager) ([FB Funnel bài 6](../../sources/facebook-ads-funnel-update/notes/bai-06-tao-va-gui-su-kien-trong-messenger-noi-dung-da-outdate.md)).

- **`ViewContent`**: ba cửa vào. (a) Khối chào mừng khi khách bấm nút nhắn tin trên page. (b) Khách đi từ quảng cáo: cài hai "câu hỏi thường gặp" ngay trong mẫu tin quảng cáo, rồi tạo quy tắc từ khoá khớp đúng hai câu đó (cùng quy tắc chứa các từ như giá, tư vấn) trỏ về khối `ViewContent`. (c) Khối mặc định chạy khi không có automation nào khớp, nối tới khối `ViewContent` để bắt mọi tin nhắn.
- **`CompleteRegistration`**: quy tắc "tin của khách có chứa số điện thoại" kích hoạt khối đẩy sự kiện này.
- **`Purchase`**: sale gửi cho khách **tin chốt đơn theo mẫu cố định** (họ tên, SĐT, địa chỉ, sản phẩm, số tiền). Bot gọi Graph API lấy tin nhắn cuối của page trong cuộc trò chuyện, tách SĐT/sản phẩm/số tiền theo mẫu, rồi bắn `Purchase` kèm số tiền và đơn vị VND. Kích hoạt bằng quy tắc "tin của page bắt đầu bằng câu mở đầu của mẫu" (tính năng chỉ có ở gói trả phí của nền tảng bot). Mẫu phải đúng từng chữ; gõ sai số tiền thì giá trị gửi sai.
- **Có CRM**: CRM tự gửi tin "giao hàng thành công" cho khách; bot bắt tin đó để bắn `Purchase`, còn tin chốt đơn đổi thành `AddToCart`. Video chỉ giả lập bằng một lệnh gửi thủ công, không demo CRM thật ([FB Funnel bài 7](../../sources/facebook-ads-funnel-update/notes/bai-07-tao-va-gui-su-kien-trong-messenger-nang-cao-qua-crm-noi-dung-da-outdate.md)).

Không bài nào mở Events Manager hay Test Events để chứng minh sự kiện về dataset; hãy coi đây là mô tả kỹ thuật chưa kiểm chứng ([FB Funnel bài 6](../../sources/facebook-ads-funnel-update/notes/bai-06-tao-va-gui-su-kien-trong-messenger-noi-dung-da-outdate.md)).

### 3. Cách Meta quy định sự kiện tin nhắn

- Sự kiện từ Click-to-Messenger/Instagram/WhatsApp đi qua **Conversions API for Business Messaging**: dataset gắn với Page, `action_source` là `business_messaging`, kèm `messaging_channel` và nhận diện người dùng bằng `page_id` + mã người dùng theo page (PSID), không dùng cookie web ([Meta — CAPI for Business Messaging](https://developers.facebook.com/documentation/ads-commerce/conversions-api/business-messaging)).
- Danh sách sự kiện hỗ trợ gồm `Purchase`, `LeadSubmitted`, `QualifiedLead`, `InitiateCheckout`, `AddToCart`, `ViewContent`, `OrderCreated`, `OrderShipped`, `OrderDelivered`, `OrderCanceled`, `OrderReturned`, `CartAbandoned`, `RatingProvided`, `ReviewProvided`. **`CompleteRegistration` không nằm trong danh sách**; "để lại SĐT" tương ứng `LeadSubmitted`, và `QualifiedLead` khi lead đã được sàng lọc (cùng nguồn).
- Sự kiện tin nhắn chỉ nên đại diện cho tương tác **trong cuộc trò chuyện**, không phải chuyển đổi xảy ra ở kênh khác như website. Meta không hỗ trợ khử trùng cho kênh này nên nhà quảng cáo tự chịu trách nhiệm tránh đếm đôi (cùng nguồn).
- `event_time` vẫn bị giới hạn: tối đa sớm hơn lúc gửi 7 ngày, quá hạn thì lỗi cả request ([Meta — Using the API](https://developers.facebook.com/documentation/ads-commerce/conversions-api/using-the-api)).
- Các tính chất đã cũ của khoá (xem mục dưới): gửi bằng Pixel ID + token, tên `CompleteRegistration`, không dùng sự kiện vòng đời đơn hàng. Chi tiết dataset/token và cách chọn cổng đẩy nằm ở [dataset và CAPI cơ bản](dataset-va-capi-co-ban.md).

### 4. Gửi thông tin đơn hàng cho khách đã mua ở website/landing/cửa hàng

Mục tiêu: khách đặt hàng ở nơi khác vẫn nhận tin xác nhận từ **fanpage** (và có thể cả Zalo), để tăng độ thân thuộc. Mindset của khoá ([DMT bài 28](../../sources/dmt-automation-va-ai-nang-cao/notes/bai-28-ban-thong-tin-mua-hang-qua-messenger-khi-khach-hang-mua-hang-tren-website-landingpage-hoac-cua-hang-offline-phan-1.md)):

1. Đơn trên web chỉ có SĐT/email; page chỉ biết người dùng qua mã Messenger. Phải có một **bảng ghép SĐT ↔ mã người dùng của page**.
2. Bảng này chỉ lấp được từ khách **đã chủ động nhắn page và để lại SĐT** (qua minigame nhận quà/tài liệu, đăng ký bảo hành, xác minh…). Không có SĐT trong bảng thì không gửi được.
3. Khi có đơn mới, hệ thống tự động hoá tra SĐT trong bảng rồi dùng API của chatbot gửi tin tới đúng người.

Phần dựng thực tế ([DMT bài 29](../../sources/dmt-automation-va-ai-nang-cao/notes/bai-29-ban-thong-tin-mua-hang-qua-messenger-khi-khach-hang-mua-hang-tren-website-landingpage-hoac-cua-hang-offline-phan-2.md)):

- Chatbot: tạo link vào bot kèm tham số, một khối hỏi SĐT (kiểm tra định dạng, cho nhập lại tối đa vài lần, lưu vào thuộc tính), rồi gọi API ngoài gửi SĐT, mã người dùng, mã page, tên sang công cụ tự động hoá.
- Tự động hoá: nhận dữ liệu bằng webhook, **tra trước, ghi sau** để khỏi trùng: lấy dòng theo SĐT; nếu chưa có mới tạo dòng mới. Bật tuỳ chọn cho node tra cứu vẫn xuất dữ liệu khi không có kết quả thì nhánh "chưa tồn tại" mới chạy. Cách lưu dữ liệu bền và tra cứu theo từ khoá xem [data table trong automation](../../../ai/topics/n8n/data-table-trong-automation.md); chatbot nói chung xem [chatbot Messenger](../../../ai/topics/chatbot/chatbot-messenger.md).
- Video phần 2 **chỉ dựng bước lưu SĐT**; phía website/WooCommerce, bước tra SĐT và bước gửi tin không có trong video nào ([DMT bài 29](../../sources/dmt-automation-va-ai-nang-cao/notes/bai-29-ban-thong-tin-mua-hang-qua-messenger-khi-khach-hang-mua-hang-tren-website-landingpage-hoac-cua-hang-offline-phan-2.md)).

### 5. Đẩy sự kiện mua của đơn web vào dataset Messenger (và vì sao nên tránh)

Bài 30 thêm một khối "gửi sự kiện lên dataset Messenger" vào đúng kịch bản gửi tin xác nhận: sự kiện `Purchase` (kèm giá trị, VND) được bắn vào dataset tin nhắn dù đơn thực sự phát sinh trên website. Giảng viên cho rằng dataset web và dataset Messenger là hai luồng độc lập, và khách đã để lại SĐT trên page nên Meta hiểu là khách quay lại mua lần hai; ông xem đây là "đúng luật", không phải mẹo lách ([DMT bài 30](../../sources/dmt-automation-va-ai-nang-cao/notes/bai-30-day-data-cua-don-hang-mua-hang-tai-landingpage-website-len-dataset-mess.md)). Theo Meta thì không đúng (xem mục dưới); topic [dataset và CAPI cơ bản](dataset-va-capi-co-ban.md) mô tả đường chuẩn.

## Các nguồn nói khác nhau / đã lỗi thời

Tên ba bài FB Funnel 6–8 đã tự ghi "nội dung đã outdate". Đối chiếu với Meta cho thấy cụ thể như sau.

- **Đường gửi sự kiện (Pixel ID + token) là lối cũ.** Giảng viên coi việc cho chatbot bắn sự kiện kiểu web là cách chính. Theo Meta, sự kiện từ tin nhắn quảng cáo đi qua dataset gắn page với `action_source: business_messaging` và PSID. Khuyến nghị hiện tại: dùng đường Business Messaging; nếu nền tảng chatbot đã hỗ trợ cổng này thì dùng, không tự dựng bằng Pixel ([FB Funnel bài 6](../../sources/facebook-ads-funnel-update/notes/bai-06-tao-va-gui-su-kien-trong-messenger-noi-dung-da-outdate.md); [Meta](https://developers.facebook.com/documentation/ads-commerce/conversions-api/business-messaging)).
- **`CompleteRegistration` cho SĐT trong chat.** Không có trong danh sách sự kiện tin nhắn; dùng `LeadSubmitted`/`QualifiedLead`. Cũng nên cân nhắc `OrderCreated`/`OrderDelivered`/`OrderReturned` thay vì mượn `AddToCart`/`Purchase` để biểu diễn vòng đời đơn ([FB Funnel bài 6](../../sources/facebook-ads-funnel-update/notes/bai-06-tao-va-gui-su-kien-trong-messenger-noi-dung-da-outdate.md), [bài 7](../../sources/facebook-ads-funnel-update/notes/bai-07-tao-va-gui-su-kien-trong-messenger-nang-cao-qua-crm-noi-dung-da-outdate.md)).
- **`ViewContent` cho mọi tin nhắn.** Gắn sự kiện này cho cả khách cũ nhắn lại hoặc tin rác làm phồng số liệu; đây là quy ước của giảng viên, không phải định nghĩa của Meta [INFERENCE về mức phồng] ([FB Funnel bài 6](../../sources/facebook-ads-funnel-update/notes/bai-06-tao-va-gui-su-kien-trong-messenger-noi-dung-da-outdate.md)).
- **Gửi song song Page Event và Pixel.** Video không cho biết "Page Event" gửi tới đâu, có `event_id` hay không; nếu cả hai tới cùng dataset thì có nguy cơ đếm đôi, và Meta không khử trùng hộ kênh tin nhắn [INFERENCE] ([FB Funnel bài 6](../../sources/facebook-ads-funnel-update/notes/bai-06-tao-va-gui-su-kien-trong-messenger-noi-dung-da-outdate.md), [bài 7](../../sources/facebook-ads-funnel-update/notes/bai-07-tao-va-gui-su-kien-trong-messenger-nang-cao-qua-crm-noi-dung-da-outdate.md)).
- **Purchase theo tin chốt đơn.** Chỉ phản ánh việc sale đã gửi tin, không chắc đã thu tiền hay giao; sai mẫu hoặc sai số tiền gõ tay thì sai giá trị ([FB Funnel bài 6](../../sources/facebook-ads-funnel-update/notes/bai-06-tao-va-gui-su-kien-trong-messenger-noi-dung-da-outdate.md)).
- **Thẻ `POST_PURCHASE_UPDATE`.** Giảng viên nói gửi bằng thẻ này là "đúng chính sách, không bị khoá". Meta ghi rõ: từ **27/04/2026** các request mang thẻ `CONFIRMED_EVENT_UPDATE`, `ACCOUNT_UPDATE`, `POST_PURCHASE_UPDATE` trả lỗi code 100. Tin cập nhật đơn ngoài cửa sổ nhắn tin tiêu chuẩn (thường 24 giờ; tới 7 ngày sau khi khách bấm quảng cáo Click-to-Messenger) phải đi qua **Utility Messages** (mẫu đã duyệt, chỉ cập nhật giao dịch, không quảng bá, cần quyền tương ứng) ([FB Funnel bài 7](../../sources/facebook-ads-funnel-update/notes/bai-07-tao-va-gui-su-kien-trong-messenger-nang-cao-qua-crm-noi-dung-da-outdate.md); [DMT bài 28](../../sources/dmt-automation-va-ai-nang-cao/notes/bai-28-ban-thong-tin-mua-hang-qua-messenger-khi-khach-hang-mua-hang-tren-website-landingpage-hoac-cua-hang-offline-phan-1.md); [Meta — Send messages](https://developers.facebook.com/documentation/business-messaging/messenger-platform/send-messages), [Utility messages](https://developers.facebook.com/documentation/business-messaging/messenger-platform/send-messages/utility-messages)).
- **Recurring Notifications (tin hằng ngày sau khi khách "nhận tin").** Bài 8 mô tả xin quyền lúc khách đặt hàng rồi gửi mỗi ngày một tin khuyến mãi. Theo FAQ Marketing Message API, Recurring đã giảm hạn mức (từ một tin mỗi ngày xuống một tin mỗi 48 giờ) rồi **ngừng toàn cầu** (trừ Úc, EU, Nhật, Hàn, Anh); Việt Nam không nằm trong ngoại lệ nên cách này không còn dùng được. FAQ nêu hai mốc ngày khác nhau ở hai chỗ (12/01/2026 và 10/02/2026) và chưa thống nhất; ghi cả hai. Thay thế hợp lệ là Marketing Messages: người nhận phải **opt-in**, Meta tính phí từng tin thành công, chỉ qua đơn vị tech provider đã duyệt, tối đa một tin mỗi ngày mỗi người ([FB Funnel bài 8](../../sources/facebook-ads-funnel-update/notes/bai-08-gui-tin-nhan-hang-ngay-cho-khach-hang-da-dat-hang-noi-dung-da-outdate.md); [Meta — Marketing messages FAQ](https://developers.facebook.com/documentation/business-messaging/messenger-platform/marketing-messages-on-messenger/faq)). Thời hạn "3 hay 6 tháng" là lời giảng viên không nhớ chắc, Meta không nêu.
- **Xin quyền bằng tiêu đề "cập nhật đơn hàng" rồi gửi khuyến mãi.** Đây là mẹo gây hiểu lầm: khách đồng ý nhận một chủ đề rồi nhận chủ đề khác. Meta yêu cầu khách đồng ý đúng loại tin sẽ gửi, nên cách này có rủi ro vi phạm chính sách [INFERENCE] ([FB Funnel bài 8](../../sources/facebook-ads-funnel-update/notes/bai-08-gui-tin-nhan-hang-ngay-cho-khach-hang-da-dat-hang-noi-dung-da-outdate.md)).
- **Đẩy Purchase của đơn web vào dataset Messenger là lệch.** Meta ghi rõ không dùng sự kiện tin nhắn cho chuyển đổi xảy ra ở kênh khác; đơn web phải gửi qua Conversions API cho web (`action_source: website`), vẫn được phân bổ theo mã click. Gửi cùng một đơn từ hai nguồn dễ đếm trùng [INFERENCE]. Khuyến nghị: không áp dụng mẹo này ([DMT bài 30](../../sources/dmt-automation-va-ai-nang-cao/notes/bai-30-day-data-cua-don-hang-mua-hang-tai-landingpage-website-len-dataset-mess.md); [Meta](https://developers.facebook.com/documentation/ads-commerce/conversions-api/business-messaging)).
- **Bài 29: lỗi ánh xạ và vận hành.** Cột `page_pid` bị lấy nhầm từ trường mã người dùng nên hai cột giống nhau; thử bằng URL test nhưng bật chạy thật phải dùng URL production; webhook không xác thực nên URL là bí mật duy nhất; SĐT ở nhiều dạng (`+84…`, số 0 đầu) sẽ bị coi là khác nhau nếu không chuẩn hoá; hai request cùng SĐT tới đồng thời có thể ghi trùng [INFERENCE] ([DMT bài 29](../../sources/dmt-automation-va-ai-nang-cao/notes/bai-29-ban-thong-tin-mua-hang-qua-messenger-khi-khach-hang-mua-hang-tren-website-landingpage-hoac-cua-hang-offline-phan-2.md)).
- **Thu SĐT.** Lời giảng chỉ nói "tìm lý do thật to" để khách điền số. Chính sách Messenger yêu cầu minh bạch về mục đích dùng dữ liệu; nên nói rõ SĐT dùng để làm gì [INFERENCE] ([DMT bài 28](../../sources/dmt-automation-va-ai-nang-cao/notes/bai-28-ban-thong-tin-mua-hang-qua-messenger-khi-khach-hang-mua-hang-tren-website-landingpage-hoac-cua-hang-offline-phan-1.md)).
- **Chưa kiểm chứng.** Các bài ghi chú đều không có cảnh sự kiện đến Events Manager; tính năng nền tảng chatbot (nhãn gói trả phí, khối "N-Time") có thể đã đổi theo chính sách Meta ([FB Funnel bài 8](../../sources/facebook-ads-funnel-update/notes/bai-08-gui-tin-nhan-hang-ngay-cho-khach-hang-da-dat-hang-noi-dung-da-outdate.md)).

## Gợi ý góc viết blog

- "Quảng cáo tin nhắn không có Pixel: Meta tối ưu theo cái gì?" — giải thích sự kiện tin nhắn và vì sao cần quy ước. Funnel: TOFU/MOFU.
- "Cách đặt tên sự kiện cho một cuộc trò chuyện bán hàng: lead, lead đạt chuẩn, đơn tạo, đơn giao" — dùng danh sách sự kiện chính thức, nêu bẫy `Purchase` lúc chốt đơn so với lúc giao. Funnel: MOFU.
- "Gửi thông báo đơn hàng cho khách ngoài 24 giờ: thẻ tin nhắn cũ đã hết hạn, giờ làm sao?" — Utility Messages, ngày 27/04/2026. Funnel: BOFU.
- "Vì sao tin hằng ngày kiểu Recurring không còn, và phương án thay thế" — Marketing Messages, opt-in, trả phí. Funnel: BOFU.
- "Ghép đơn hàng website với người nhắn page: ghép bằng SĐT và những giới hạn" — nêu cả lợi ích và rủi ro dữ liệu cá nhân. Funnel: BOFU.

Không gợi ý dùng template, công cụ, bot mẫu hay file của khoá.

## Liên quan

- [Dataset và CAPI cơ bản](dataset-va-capi-co-ban.md)
- [Sự kiện chuyển đổi trên landing page](su-kien-chuyen-doi-landing-page.md)
- [Đẩy dữ liệu cũ lên dataset](day-du-lieu-cu-len-dataset.md)
- [Training campaign bằng dữ liệu cũ](training-campaign-bang-du-lieu-cu.md)
- [Chatbot Messenger](../../../ai/topics/chatbot/chatbot-messenger.md)
- [Data table trong automation](../../../ai/topics/n8n/data-table-trong-automation.md)
- [Ads funnel, remarketing, retargeting](../facebook-ads/ads-funnel-remarketing-retargeting.md)

## Nguồn

| Note | Vai trò |
|---|---|
| [FB Funnel — Bài 6: Tạo và gửi sự kiện trong Messenger](../../sources/facebook-ads-funnel-update/notes/bai-06-tao-va-gui-su-kien-trong-messenger-noi-dung-da-outdate.md) | gốc (đã lỗi thời một phần) |
| [FB Funnel — Bài 7: Sự kiện Messenger nâng cao qua CRM](../../sources/facebook-ads-funnel-update/notes/bai-07-tao-va-gui-su-kien-trong-messenger-nang-cao-qua-crm-noi-dung-da-outdate.md) | bổ sung (đã lỗi thời một phần) |
| [FB Funnel — Bài 8: Gửi tin nhắn hàng ngày cho khách đã đặt hàng](../../sources/facebook-ads-funnel-update/notes/bai-08-gui-tin-nhan-hang-ngay-cho-khach-hang-da-dat-hang-noi-dung-da-outdate.md) | bổ sung (đã lỗi thời) |
| [DMT — Bài 28: Bắn thông tin mua hàng qua Messenger (P1)](../../sources/dmt-automation-va-ai-nang-cao/notes/bai-28-ban-thong-tin-mua-hang-qua-messenger-khi-khach-hang-mua-hang-tren-website-landingpage-hoac-cua-hang-offline-phan-1.md) | gốc |
| [DMT — Bài 29: Bắn thông tin mua hàng qua Messenger (P2)](../../sources/dmt-automation-va-ai-nang-cao/notes/bai-29-ban-thong-tin-mua-hang-qua-messenger-khi-khach-hang-mua-hang-tren-website-landingpage-hoac-cua-hang-offline-phan-2.md) | bổ sung |
| [DMT — Bài 30: Đẩy data đơn hàng landing/website lên dataset mess](../../sources/dmt-automation-va-ai-nang-cao/notes/bai-30-day-data-cua-don-hang-mua-hang-tai-landingpage-website-len-dataset-mess.md) | bổ sung (lệch tài liệu Meta) |
