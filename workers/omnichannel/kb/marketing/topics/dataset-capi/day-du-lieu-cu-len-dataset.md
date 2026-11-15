---
title: Đẩy dữ liệu khách hàng cũ lên dataset
domain: marketing
site_pillar: digital-marketing
aliases: [đẩy data cũ lên dataset, push data cũ, bắn data cũ, upload data cũ, đồng bộ đơn hàng cũ lên dataset, business_messaging data cũ, dataset tổng]
applies_as_of: 2025-12
reviewed:
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-34-day-cac-don-hang-cu-len-dataset-dung-cho-poscake.md: 16e946a8dc06
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-35-day-cac-don-hang-cu-len-dataset-dung-smax-ai.md: 97bcebc3fe26
  marketing/sources/stttv4-automation-va-ai/notes/bai-40-day-data-cu-len-dataset-co-template-cho-moi-nguoi-hoc-cho-de-hieu.md: 2e1ab36c40d5
  marketing/sources/stttv4-automation-va-ai/notes/bai-41-dong-bo-cheo-du-lieu-tu-mess-len-dataset-tong-co-template.md: 6bb308f180bf
  marketing/sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-07-lay-thong-tin-khach-hang-tren-messenger-neu-dung-phan-mem-chat-pancake.md: 8a09a89822de
  marketing/sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-08-lay-thong-tin-khach-hang-tren-messenger-neu-khong-dung-phan-mem-chat-pancake.md: 0efca6682517
  marketing/sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-13-luu-y-khi-day-du-lieu-cu-len-dataset.md: 5c18739eb5e6
  marketing/sources/super-ads-v1/notes/bai-08-day-data-cu-len-dataset-dung-cong-website-co-template.md: 65f33f56f0f7
  marketing/sources/super-ads-v1/notes/bai-09-huong-dan-dk-free-tools-day-dataset-qua-cong-business-messaging.md: 8465e01b5bef
  marketing/sources/super-ads-v1/notes/bai-10-hd-tai-data-khach-hang-cu-tren-pancake-va-mindset-maping.md: 6499210033a9
  marketing/sources/super-ads-v1/notes/bai-11-cach-tai-data-khach-hang-cu-ma-ban-khong-dung-pancake.md: 866392860043
  marketing/sources/super-ads-v1/notes/bai-12-luu-y-khi-upload-data-cu-len-dataset-qua-cong-business-messaging.md: 8f0a65497992
  marketing/sources/super-ads-v1/notes/bai-13-huong-dan-cach-day-data-cu-trong-mess-len-dataset-qua-cong-business-messaging.md: bb22afdcf6d2
  marketing/sources/super-ads-v1/notes/bai-14-xu-ly-cac-truong-hop-dung-phan-mem-khong-dong-bo.md: fd87a34f0d39
---

# Đẩy dữ liệu khách hàng cũ lên dataset

> "Đẩy data cũ" là kỹ thuật lấy đơn hàng/khách đã mua trong quá khứ (xuất từ phần mềm chat, phần mềm bán hàng, landing page) rồi gửi lại lên dataset của Meta qua Conversions API để dataset có nhiều tín hiệu mua hàng hơn. Giảng viên các khoá dùng nó để "mồi" hoặc "training lại" dataset khi quảng cáo kém hiệu quả. **Điểm then chốt người viết phải nắm: cách làm trong khoá va chạm trực tiếp với giới hạn 7 ngày của `event_time` trong tài liệu Meta** — xem mục "Các nguồn nói khác nhau" trước khi khuyên bất kỳ ai làm theo.

## Cốt lõi

### 1. Hai cổng đẩy và dữ liệu mỗi cổng cần

- Khoá chia việc thành hai "cổng": **website** (tối ưu quảng cáo chuyển đổi) và **business_messaging** (tối ưu quảng cáo tin nhắn). Chạy mess, chạy web hay cả hai thì dùng đúng cổng tương ứng ([Super Ads bài 9](../../sources/super-ads-v1/notes/bai-09-huong-dan-dk-free-tools-day-dataset-qua-cong-business-messaging.md)).
- Dữ liệu mỗi cổng cần rất khác nhau ([Super Ads bài 12](../../sources/super-ads-v1/notes/bai-12-luu-y-khi-upload-data-cu-len-dataset-qua-cong-business-messaging.md)):

| | Cổng website | Cổng business_messaging |
|---|---|---|
| Nhận diện khách | Họ, tên, SĐT, email, thành phố/tỉnh, mã zip, quốc gia, `external_id`, cộng IP, user agent, `fbc`, `fbp` | **PSID** (ID khách theo page) + **page ID** |
| Giá trị đơn | `value` + tiền tệ (và mã đơn) | `money` |
| Cần thêm | ID dataset + access token | ID dataset + access token |
| Dùng cho | Quảng cáo chuyển đổi | Quảng cáo tin nhắn (Click-to-Messenger) |

- Cả hai cổng đều gửi tới `graph.facebook.com/.../{dataset_id}/events`; thông tin khách cá nhân (SĐT, tên, thành phố, mã zip, quốc gia…) phải chuẩn hoá rồi băm SHA-256, còn `value`, `order_id`, IP, user agent, `fbc`, `fbp`, PSID, page ID thì **không băm** ([Super Ads bài 8](../../sources/super-ads-v1/notes/bai-08-day-data-cu-len-dataset-dung-cong-website-co-template.md), [Super Ads bài 14](../../sources/super-ads-v1/notes/bai-14-xu-ly-cac-truong-hop-dung-phan-mem-khong-dong-bo.md)). Chi tiết payload và chuẩn hoá trường: xem [Dataset và CAPI cơ bản](dataset-va-capi-co-ban.md).

### 2. Cổng website: quy trình "bảng tạm → n8n → dataset"

Quy trình mẫu của khoá ([Super Ads bài 8](../../sources/super-ads-v1/notes/bai-08-day-data-cu-len-dataset-dung-cong-website-co-template.md); bản chép lại ở [STTTv4 bài 40](../../sources/stttv4-automation-va-ai/notes/bai-40-day-data-cu-len-dataset-co-template-cho-moi-nguoi-hoc-cho-de-hieu.md)):

1. Xuất CSV đơn cũ từ phần mềm bán hàng, nạp vào một bảng no-code (NocoDB) có cột cờ `status sync` mặc định 0.
2. n8n lọc dòng có cờ 0, **chỉ lấy một dòng mỗi lần chạy**.
3. Chuẩn hoá trường: tách họ/tên, bỏ dấu và chữ thường, quốc gia mã hai chữ, mã zip; băm SHA-256 từng trường rồi gom thành mảng để dùng trong body (lưu ý: thêm/bớt trường làm đổi thứ tự mảng hash).
4. POST sự kiện `Purchase` kèm `custom_data` (giá trị, tiền tệ, mã đơn) lên dataset.
5. Cập nhật cờ về 1 để không gửi trùng, đặt Schedule Trigger vài phút một lần cho đến hết bảng.
6. Nguyên tắc người dạy nhấn mạnh: **bắn rời nhau, không bắn liên tục** ("dục tốc bất đạt"); mốc giãn cách nói ở hai chỗ khác nhau (khoảng 5 phút và khoảng 30 phút).

Dữ liệu càng đủ và đúng chuẩn thì điểm Event Match Quality càng cao (giảng viên nói; Meta đồng ý về hướng: thông tin khách đúng chuẩn thì khớp tốt hơn).

### 3. Cổng business_messaging: dữ liệu cũ trong Messenger

**Điều kiện hạ tầng** ([Super Ads bài 12](../../sources/super-ads-v1/notes/bai-12-luu-y-khi-upload-data-cu-len-dataset-qua-cong-business-messaging.md)):

- Page phải nối dataset thông qua một đối tác (phần mềm chat/bán hàng/chatbot như Pancake, Smax, Haravan…); page và dataset cùng nằm trong một Business Manager. Page đã nối dataset nào thì chỉ đẩy lên đúng dataset đó; một page chỉ có một dataset cho sự kiện tin nhắn (khớp tài liệu Meta: gọi tạo dataset cho page đã có thì trả về chính dataset cũ).
- **PSID khác nhau theo từng page** — cùng một người nhắn hai page sẽ có hai PSID. Dataset cần đúng cặp page ID + PSID để "giải mã ngược" ra người dùng Facebook từng thấy quảng cáo. Vì vậy dữ liệu tin nhắn của page này không đẩy sang dataset của page khác được.
- Dữ liệu đẩy lên phải đúng thật 100% — giảng viên nhắc đi nhắc lại "thà không có còn hơn up sai", vì dataset tốt khó xây còn dataset bị nhiễm dữ liệu sai phải dựng lại.
- Một điểm khoá còn nói: qua cổng website thì "up chéo" giữa page/dataset được vì khách chốt đơn có để lại SĐT, tên, địa chỉ — nhưng Meta xem việc khai đơn chốt qua chat là `website` là sai nơi chuyển đổi (xem mục đối chiếu).

**Chuẩn bị tệp** (cần ba thông số PSID, page ID, số tiền đơn):

- Dùng **Pancake + POS cake**: nếu đã bật "Kết nối Meta CAPI" trong cấu hình sự kiện chuyển đổi của POS thì đơn mới tự đẩy lên dataset khi lên đơn; giảng viên không chắc kết nối xong có đẩy được đơn cũ không. Chưa kết nối thì tải danh sách khách từ Botcake (đồng bộ từ Pancake), chọn các thông số cần (PSID, SĐT…) rồi lọc ([Super Ads bài 10](../../sources/super-ads-v1/notes/bai-10-hd-tai-data-khach-hang-cu-tren-pancake-va-mindset-maping.md); video trùng ở [STTTv4.5 bài 7](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-07-lay-thong-tin-khach-hang-tren-messenger-neu-dung-phan-mem-chat-pancake.md)).
- Phần mềm chat không biết số tiền đơn. Cách xử lý: chỉ giữ khách có SĐT (dấu hiệu đã mua), tải đơn từ phần mềm bán hàng, **ghép theo số điện thoại** để lấy số tiền, thêm cột page ID. Làm bằng Excel khá nhanh.
- Không dùng Pancake: các nền tảng khác thường chỉ xuất được PSID, page ID và có thể SĐT; hỏi nhà cung cấp cách xuất rồi ghép tiền theo SĐT như trên ([Super Ads bài 11](../../sources/super-ads-v1/notes/bai-11-cach-tai-data-khach-hang-cu-ma-ban-khong-dung-pancake.md); video trùng ở [STTTv4.5 bài 8](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-08-lay-thong-tin-khach-hang-tren-messenger-neu-khong-dung-phan-mem-chat-pancake.md)).
- Mẹo vận hành: ID dài (PSID, page ID) bị Excel hiển thị dạng khoa học và mất chữ số → đặt cột là văn bản trước khi dán/lưu. Một ô có hai SĐT cần tách riêng. Nếu hỏi nhà cung cấp phần mềm, nói đúng mục đích sử dụng dữ liệu.

**Công cụ đẩy** ([Super Ads bài 9](../../sources/super-ads-v1/notes/bai-09-huong-dan-dk-free-tools-day-dataset-qua-cong-business-messaging.md), [bài 13](../../sources/super-ads-v1/notes/bai-13-huong-dan-cach-day-data-cu-trong-mess-len-dataset-qua-cong-business-messaging.md)):

- Giảng viên cung cấp một bot Telegram đăng ký tài khoản và kích hoạt page (page đầu miễn phí cho học viên, page thêm trả phí một lần). Đây là **công cụ riêng của khoá, không kiểm chứng được qua tài liệu Meta** — lời "duy nhất trên thị trường" chỉ là của giảng viên.
- Quy trình giống cổng website: bảng NocoDB (`pid`, `page_pid`, `money`, ID dataset, token, `status`), n8n lặp từng dòng gọi API của giảng viên, đánh dấu đã gửi, có Wait giữa các dòng. Tham số kèm `source` (1 = Pancake, 2 = Smax). Lỗi thường gặp: page chưa liên kết trên hệ thống hoặc sai PSID.
- Tốc độ do giảng viên khuyên: giãn 5–10 phút một đơn "cho giống thật", demo 1 phút/đơn, không đẩy ồ ạt.
- Với đơn hàng Poscake, khoá DMT dùng một cổng kích hoạt API riêng: mỗi mã đơn khoá học chỉ gắn được cho một Shop ID Poscake ([DMT bài 34](../../sources/dmt-automation-va-ai-nang-cao/notes/bai-34-day-cac-don-hang-cu-len-dataset-dung-cho-poscake.md)). Với Smax AI thì dùng hướng dẫn của chính Smax; bài chỉ có link tài liệu và video bên ngoài, chưa được xem lại ([DMT bài 35](../../sources/dmt-automation-va-ai-nang-cao/notes/bai-35-day-cac-don-hang-cu-len-dataset-dung-smax-ai.md)).

### 4. Nguyên tắc "mô phỏng đúng dữ liệu thực" (STTTv4.5)

Khoá STTTv4.5 đưa ra bộ quy tắc về lịch và khối lượng khi đẩy ([STTTv4.5 bài 13](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-13-luu-y-khi-day-du-lieu-cu-len-dataset.md)):

- **Giờ**: chỉ đẩy trong khung giờ đơn thật thường đến (ví dụ 8h–22h); tin nhắn phải chú ý hơn chuyển đổi vì nhân sự vẫn làm theo giờ cũ. Giờ nào data thật không về thì đừng đẩy.
- **Số lượng**: so với số đơn thường ngày, chỉ thêm khoảng 50–70%, tối đa 100%; không tham.
- **Nhịp**: lấy thời gian trung bình giữa hai đơn làm khoảng cách; giảng viên cho rằng đẩy quá nhanh gây "trắng dataset" (dataset ngừng ghi nhận trong ngày đó) — đây là **kinh nghiệm giảng viên từ giữa 2024**, không có trong tài liệu Meta.
- **Chuyển đổi không đẩy `fbc`** với data cũ (Meta cũng nói `fbc` do Meta sinh và không được sửa).
- **Báo cáo sẽ lệch**: đẩy vào quảng cáo chỉ định thì campaign đó cao giả; đẩy "chay" thì mọi campaign từng mang khách về đều bị ảnh hưởng. Khuyên dùng dashboard riêng kéo dữ liệu từ nguồn để tự kiểm tra, vì Ads Manager cập nhật chậm (24–72 giờ là con số giảng viên nêu, chưa kiểm chứng).

### 5. Trường hợp phần mềm không đồng bộ

- Nguyên tắc: **tuyệt đối không** cài kiểu "khách để lại SĐT trong tin nhắn thì tính là đơn mua". Ví dụ khoá: 1000 tin nhắn có thể ra 100 SĐT nhưng chỉ khoảng 10 đơn thật — chỉ 10 đơn đó mới được lên dataset. Lead không phải Purchase ([Super Ads bài 14](../../sources/super-ads-v1/notes/bai-14-xu-ly-cac-truong-hop-dung-phan-mem-khong-dong-bo.md); Meta cũng yêu cầu `action_source` đúng).
- Mess + phần mềm lệch nhau (chat Pancake, đơn quản lý ở Nhanh.vn): lên đơn ngay tại phần mềm chat/POS đồng bộ với chat rồi cho POS đồng bộ tiếp sang phần mềm bán hàng, để chính POS đẩy đơn lên dataset. Giảng viên cho rằng đây là cách dễ nhất, các cách ghép thông tin khó hơn nhiều, và phần code nên thuê ngoài (ước ~10 triệu đồng, theo lời giảng viên).
- Chạy chuyển đổi: khách → landing → form → Google Sheet → sale chốt → chỉ đơn thành công mới đẩy lên dataset. Form có ba trường ẩn `fbp`, `fbc`, `user_agent` (ẩn cả mobile và desktop); sheet thêm cột trạng thái và cột `sync dataset`. Khi sale đổi trạng thái thành "mua hàng", Apps Script gọi webhook n8n; n8n chuẩn hoá, băm, gọi API sự kiện rồi ghi `fbtrace_id` ngược về sheet.
- Lỗi và sửa: mỗi lần sửa sheet bắn hai lần vì hàm gửi lại mọi dòng "mua hàng" → đổi sang trigger `onEdit` chỉ gửi dòng vừa sửa. Giảng viên lấy city/zip/country từ IP qua một dịch vụ tra IP, đồng thời lưu ý giá thực tế gói miễn phí ghi 50k lượt/tháng (khác lời nói).
- Dữ liệu `fbp`, `fbc`, IP, user agent ở đây là **dữ liệu thật của lượt truy cập** (khác với data cũ từ mess, không có các giá trị này) — đây là điểm khoá làm đúng hơn các bài trước.

### 6. "Đồng bộ chéo" lên dataset tổng (STTTv4 bài 41)

- Mục tiêu: nhiều page Mess cùng đổ về **một dataset tổng** thay vì mô hình mỗi page một dataset (giảng viên không thích mô hình 1–1).
- Cách khoá làm ([STTTv4 bài 41](../../sources/stttv4-automation-va-ai/notes/bai-41-dong-bo-cheo-du-lieu-tu-mess-len-dataset-tong-co-template.md)): chốt đơn trên phần mềm bán hàng → bot chat gửi mã đơn + nút xem chi tiết → webhook n8n gọi API lấy chi tiết đơn → trả về landing page hiển thị thông tin → khách bấm Xác nhận → trang cảm ơn bắn `Purchase` bằng pixel của landing rồi đưa khách về Messenger.
- Bản chất đây là **luồng web (Pixel/CAPI của landing) chứ không phải đồng bộ dataset Mess sang dataset khác**; note gốc nêu rõ sự kiện này không mang nhãn business_messaging và chưa thấy bài dùng PSID để gắn với hội thoại.
- Các lỗi/nhược điểm đã ghi: URL form giới hạn 255 ký tự khiến đơn nhiều sản phẩm lỗi; phải tắt "bắt buộc nhập" ở ô ẩn; truyền SĐT/email/địa chỉ qua query string URL có rủi ro lộ qua log (nhận định của người ghi note); không dùng mã đơn làm `event_id` nên bấm Xác nhận nhiều lần có thể bị tính đôi.

## Các nguồn nói khác nhau / đã lỗi thời

**Đây là phần quan trọng nhất của topic.** Quy tắc của note gốc: khi lời giảng khác tài liệu Meta thì lấy Meta làm chuẩn.

| Điểm | Giảng viên nói (khoá, 2024–2025) | Tài liệu Meta / khuyến nghị hiện tại |
|---|---|---|
| Đẩy đơn cũ | Bắn đơn cũ lên dataset với thời gian hiện tại, giãn vài phút một đơn "cho giống thật", có thể training lại dataset | `event_time` phải là lúc sự kiện **thực sự xảy ra**, sớm hơn lúc gửi tối đa **7 ngày**; một sự kiện quá hạn làm **cả request bị từ chối**. Gán giờ hiện tại cho đơn cũ là khai sai thời điểm ([Meta — Server event parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event)). Giãn cách không làm đơn cũ hợp lệ |
| Data cũ hơn 7 ngày | Dùng để training dataset | Nên dùng làm **Custom Audience từ danh sách khách hàng** (tệp đối tượng, không phải sự kiện) ([Meta — Customer File Custom Audiences](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/custom-audiences)) |
| Giãn cách, "trắng dataset" | Đẩy nhanh/nhiều thì dataset ngừng nhận | Meta khuyến nghị gửi realtime hoặc theo lô gần realtime, cho batch tối đa 1.000 sự kiện/request ([Meta — Using the API](https://developers.facebook.com/documentation/ads-commerce/conversions-api/using-the-api)); giảng viên cũng thừa nhận quên nguồn giới hạn gửi — xem là kinh nghiệm chưa chứng thực |
| Giả lập giờ/khối lượng | Đẩy theo khung 8h–22h, thêm 50–70% | Tạo thời gian sự kiện không thật, đi ngược định nghĩa của Meta; Meta khuyên gửi ngay, lý tưởng trong vòng 1 giờ ([Meta — Best Practices](https://developers.facebook.com/documentation/ads-commerce/conversions-api/best-practices)) |
| `action_source` | Đơn từ phần mềm bán hàng gửi là `website`; đơn trong mess gửi qua cổng website để "up chéo" | `action_source` phải đúng nơi chuyển đổi xảy ra; đơn qua chat/điện thoại/cửa hàng thuộc giá trị khác. Sự kiện website bắt buộc có `event_source_url` và `client_user_agent` thật; `business_messaging` theo Meta là chuyển đổi từ quảng cáo click-to-message, và sự kiện nhắn tin chỉ đại diện tương tác trong luồng chat ([Meta — Business Messaging CAPI](https://developers.facebook.com/documentation/ads-commerce/conversions-api/business-messaging)) |
| Chuẩn hoá trường | SĐT dạng `0` + 9 số; city "ha noi"; zip "10000 - 14000"; `external_id` = mã đơn hoặc SĐT; city/zip/country suy từ IP | Meta: SĐT bỏ số 0 đầu và **có mã quốc gia** (84…); city/state không khoảng trắng; zip không khoảng trắng/gạch; `external_id` là ID khách duy nhất; city/zip nên là thông tin khách khai, không có hướng dẫn suy từ IP ([Meta — Customer information parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/customer-information-parameters)). Thiếu `event_id` duy nhất nên dễ trùng |
| Quy mô "tool duy nhất" | Tool đẩy qua business_messaging là duy nhất trên thị trường, vượt "rule của Facebook" | Không kiểm chứng được. Meta thiết kế CAPI nhắn tin cho đối tác doanh nghiệp (cần quyền `page_events`); việc giao token dataset cho bên thứ ba là cấp quyền gửi sự kiện vào dataset của bạn |
| Token | Dán token vào node/URL, từng hiện trên video | Màn hình Meta nhắc lưu token an toàn, Meta không lưu lại; nên dùng credential của công cụ, tạo lại token nếu từng lộ |
| Lead = đơn | Lead (SĐT trong tin nhắn) không phải lượt mua | Khớp Meta; giữ nguyên |
| Phần "bảo mật dữ liệu" | — | Dữ liệu gửi lên phải là dữ liệu doanh nghiệp có quyền chia sẻ theo Meta Business Tools Terms |

Ghi chú về các bản cập nhật trong khoá:

- Note STTTv4 bài 41 ghi thêm: `Respond to Webhook` trả HTML meta-refresh có thể không chạy trên n8n từ phiên bản 1.103 trở đi do HTML được bọc trong iframe sandbox; dùng chế độ Redirect thay thế (tài liệu n8n; chưa kiểm thử).
- Các bài trong STTTv4.5 và STTTv4 chỉ chép lại video của Super Ads v1; nên coi như một nguồn.
- Note DMT bài 35 ghi cơ chế "giả lập thời gian đẩy" đã chia sẻ cho Smax — cùng một vấn đề về `event_time` và chưa xem tài liệu Smax.

## Gợi ý góc viết blog

- **"Có nên đẩy đơn cũ lên dataset Meta để chạy quảng cáo hiệu quả hơn không?"** — BOFU/MOFU. Giải thích Meta chỉ nhận sự kiện trong vòng 7 ngày, rủi ro khi giả lập thời gian, và lựa chọn đúng cho data cũ (tệp khách hàng, remarketing). Đây là góc "chống hiểu lầm" có giá trị nhất.
- **"Vì sao đơn chốt trong Messenger không giống đơn trên website — PSID, page ID và dataset"** — MOFU. Giải thích PSID theo từng page, mỗi page một dataset, tại sao không "up chéo".
- **"Đồng bộ phần mềm chat với phần mềm bán hàng để gửi đúng đơn thật"** — MOFU/BOFU. Nhấn lead ≠ đơn mua, lên đơn ngay tại phần mềm chat/POS, gửi gần realtime thay vì ghép tay bằng Excel.
- **"Chuẩn hoá số điện thoại, họ tên, địa chỉ trước khi băm"** — MOFU. Ví dụ đúng/sai (mã quốc gia, không dấu cách), vì sao ảnh hưởng chất lượng khớp.
- **"Đẩy data cũ làm sai báo cáo quảng cáo của bạn thế nào"** — MOFU. Giải thích hệ quả khi sự kiện đẩy thêm lẫn vào campaign đang chạy và vì sao cần dashboard riêng.
- Không gợi ý dùng template, bot, API hay tài khoản của khoá; chỉ nói về nguyên lý và tài liệu Meta.

## Liên quan

- [Dataset và CAPI cơ bản](dataset-va-capi-co-ban.md) — khái niệm dataset, cổng, payload, EMQ, lấy ID/token.
- [Training campaign bằng dữ liệu cũ](training-campaign-bang-du-lieu-cu.md) — dùng dữ liệu cũ để "mồi" campaign mới.
- [Sự kiện chuyển đổi trên landing page](su-kien-chuyen-doi-landing-page.md) — chuẩn hoá `fbp`/`fbc` và sự kiện web.
- [Sự kiện Messenger](su-kien-messenger.md) — luồng bắn sự kiện trong tin nhắn.
- [Đồng bộ đơn hàng và webhook](../../../ai/topics/data-pipeline/dong-bo-don-hang-va-webhook.md) — lấy dữ liệu đơn từ phần mềm bán hàng bằng webhook.
- [n8n cơ bản](../../../ai/topics/n8n/n8n-co-ban.md) — các node dùng trong workflow đẩy dữ liệu.
- [Chatbot Messenger](../../../ai/topics/chatbot/chatbot-messenger.md)

## Nguồn

| Note | Vai trò |
|---|---|
| [Super Ads v1 — Bài 8: Đẩy data cũ lên dataset dùng cổng website](../../sources/super-ads-v1/notes/bai-08-day-data-cu-len-dataset-dung-cong-website-co-template.md) | gốc |
| [STTTv4 — Bài 40](../../sources/stttv4-automation-va-ai/notes/bai-40-day-data-cu-len-dataset-co-template-cho-moi-nguoi-hoc-cho-de-hieu.md) | bản trùng của Super Ads v1 bài 8 |
| [Super Ads v1 — Bài 9: Đăng ký tool đẩy dataset qua business_messaging](../../sources/super-ads-v1/notes/bai-09-huong-dan-dk-free-tools-day-dataset-qua-cong-business-messaging.md) | gốc |
| [Super Ads v1 — Bài 10: Tải data khách cũ trên Pancake](../../sources/super-ads-v1/notes/bai-10-hd-tai-data-khach-hang-cu-tren-pancake-va-mindset-maping.md) | gốc |
| [STTTv4.5 — Bài 7: Lấy thông tin khách trên Messenger (Pancake)](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-07-lay-thong-tin-khach-hang-tren-messenger-neu-dung-phan-mem-chat-pancake.md) | bản trùng của Super Ads v1 bài 10 |
| [Super Ads v1 — Bài 11: Tải data khách cũ khi không dùng Pancake](../../sources/super-ads-v1/notes/bai-11-cach-tai-data-khach-hang-cu-ma-ban-khong-dung-pancake.md) | gốc |
| [STTTv4.5 — Bài 8: Lấy thông tin khách trên Messenger (không Pancake)](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-08-lay-thong-tin-khach-hang-tren-messenger-neu-khong-dung-phan-mem-chat-pancake.md) | bản trùng của Super Ads v1 bài 11 |
| [Super Ads v1 — Bài 12: Lưu ý khi upload data cũ qua business_messaging](../../sources/super-ads-v1/notes/bai-12-luu-y-khi-upload-data-cu-len-dataset-qua-cong-business-messaging.md) | gốc |
| [STTTv4.5 — Bài 13: Lưu ý khi đẩy dữ liệu cũ lên dataset](../../sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-13-luu-y-khi-day-du-lieu-cu-len-dataset.md) | bổ sung |
| [Super Ads v1 — Bài 13: Đẩy data cũ trong mess qua business_messaging](../../sources/super-ads-v1/notes/bai-13-huong-dan-cach-day-data-cu-trong-mess-len-dataset-qua-cong-business-messaging.md) | gốc |
| [Super Ads v1 — Bài 14: Xử lý phần mềm không đồng bộ](../../sources/super-ads-v1/notes/bai-14-xu-ly-cac-truong-hop-dung-phan-mem-khong-dong-bo.md) | bổ sung |
| [STTTv4 — Bài 41: Đồng bộ chéo từ mess lên dataset tổng](../../sources/stttv4-automation-va-ai/notes/bai-41-dong-bo-cheo-du-lieu-tu-mess-len-dataset-tong-co-template.md) | bổ sung |
| [DMT — Bài 34: Đẩy đơn cũ lên dataset (Poscake)](../../sources/dmt-automation-va-ai-nang-cao/notes/bai-34-day-cac-don-hang-cu-len-dataset-dung-cho-poscake.md) | bổ sung |
| [DMT — Bài 35: Đẩy đơn cũ lên dataset (Smax AI)](../../sources/dmt-automation-va-ai-nang-cao/notes/bai-35-day-cac-don-hang-cu-len-dataset-dung-smax-ai.md) | bổ sung |
