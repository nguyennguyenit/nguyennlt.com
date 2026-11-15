---
title: Đồng bộ đơn hàng về database trung gian và nhận dữ liệu bằng webhook
domain: ai
site_pillar: ai
aliases: [database trung gian, đồng bộ đơn hàng, webhook, POS Pancake, Nhanh.vn, KiotViet, Smax.app, NocoDB, check mã đơn sàn TMĐT, biến động số dư, SePay]
applies_as_of: 2026-04
reviewed:
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-22-nhan-bien-dong-so-du-ngan-hang-voi-n8n.md: 2f26b15aee61
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-51-larksuite-va-automation-nocode-n8n.md: 02d8f44be968
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-52-ket-noi-fanpage-voi-n8n.md: 8a38fc35ae48
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-53-template.md: 0b08a1482a1f
  marketing/sources/stttv4-automation-va-ai/notes/bai-31-keo-don-hang-tu-qlbh-ve-database-trung-gian.md: 5c1772de54d9
  marketing/sources/stttv4-automation-va-ai/notes/bai-32-lay-du-lieu-tu-poscake-luu-ve-database-trung-gian.md: 5c486534ec6b
  marketing/sources/stttv4-automation-va-ai/notes/bai-33-dang-ky-webhook-de-lay-du-lieu-tren-nhanh-vn.md: dffe53aa8f04
  marketing/sources/stttv4-automation-va-ai/notes/bai-34-get-du-lieu-don-hang-tren-smax-app.md: 7bdae97a4e46
  marketing/sources/stttv4-automation-va-ai/notes/bai-35-template-dang-ky-webhook-tren-kiotviet.md: 6382d81cdd61
  marketing/sources/stttv4-automation-va-ai/notes/bai-36-lay-du-lieu-tren-database-trung-gian-va-tac-dung-cua-no-trong-automation.md: 33d29502a667
  marketing/sources/stttv4-automation-va-ai/notes/bai-37-huong-dan-tu-a-z-lay-case-thu-thong-tin-khach-hang-tren-san-tmdt.md: 4bb249cfb1ff
---

# Đồng bộ đơn hàng về database trung gian và nhận dữ liệu bằng webhook

> Thay vì để mọi workflow gọi thẳng phần mềm quản lý bán hàng (QLBH), ta đẩy đơn hàng về một bảng trung gian bằng webhook (hoặc polling khi không có webhook), rồi các workflow khác — kiểm tra mã đơn, minigame, thu số điện thoại, chăm sóc lại — chỉ đọc bảng đó. Topic này gom cách làm với từng hệ thống (Pancake POS, Nhanh.vn, Smax.app, KiotViet), case kiểm tra mã đơn sàn TMĐT, và các nguồn dữ liệu sự kiện khác (biến động số dư, token Fanpage).

## Cốt lõi

### 1. Vì sao cần database trung gian

- Khi trạng thái đơn trên QLBH đổi (mới, đã xác nhận, đang giao, thành công, thất bại…), dữ liệu được đẩy ngay về một bảng trung gian; các workflow về sau lấy từ bảng này, không gọi thẳng QLBH ([STTTv4 bài 31](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-31-keo-don-hang-tu-qlbh-ve-database-trung-gian.md)).
- Lý do giảng viên nêu: gọi liên tục khối lượng lớn dễ bị một số hệ thống treo/khoá request cỡ 1–2 giờ, làm chiến dịch đang chạy bị rơi giữa chừng. Mức khoá cụ thể phụ thuộc từng QLBH và chưa được đối chiếu với tài liệu của họ.
- Bảng trung gian có thể là Google Sheet hoặc NocoDB; khoá dùng NocoDB vì Google Sheets có hạn mức đọc/ghi thấp (theo tài liệu Google: khoảng 300 request đọc và 300 request ghi mỗi phút mỗi project, 60 mỗi phút mỗi người dùng), không kham nổi khi đơn nhiều ([STTTv4 bài 31](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-31-keo-don-hang-tu-qlbh-ve-database-trung-gian.md)). Cách dùng bảng NocoDB và Data table của n8n xem [Data table trong automation](../n8n/data-table-trong-automation.md).
- QLBH đa kênh (omnichannel) gom đơn từ Fanpage, TikTok Shop, Shopee, Zalo OA về một chỗ; vì vậy chỉ cần đồng bộ từ QLBH là có đơn của mọi kênh trong bảng trung gian ([STTTv4 bài 36](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-36-lay-du-lieu-tren-database-trung-gian-va-tac-dung-cua-no-trong-automation.md)).

### 2. Mẫu logic chung: nhận sự kiện → tạo mới hoặc cập nhật

1. Webhook n8n (POST) nhận sự kiện từ QLBH. Khi dựng dùng Test URL và để n8n ở trạng thái nghe, tạo một đơn thử để có dữ liệu mẫu và ghim lại; khi chạy thật đổi sang Production URL và bật workflow (bản n8n mới gọi là publish), dữ liệu xem ở tab Executions ([STTTv4 bài 32](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-32-lay-du-lieu-tu-poscake-luu-ve-database-trung-gian.md)).
2. Phân nhánh: đơn mới → tạo dòng; đơn đã tồn tại → tìm theo mã đơn, chưa có thì tạo, có rồi thì cập nhật trạng thái. Cột trong bảng phải đặt đúng tên như trường trong node.
3. Nên để Webhook trả lời ngay (Respond Immediately) vì nhiều hệ thống bắn lại khi phản hồi chậm — Nhanh.vn gửi lại tối đa 3 lần theo tài liệu.
4. Nếu dùng Data table của n8n, thao tác upsert gộp được "tìm – tạo – cập nhật" vào một bước (note bài 32 đối chiếu với tài liệu n8n).

### 3. Từng hệ thống

| Hệ thống | Cách lấy dữ liệu | Điểm cần nhớ |
|---|---|---|
| Pancake POS | Cấu hình → Nâng cao → kết nối bên thứ ba → Webhook/API: bật URL, chọn loại dữ liệu "Đơn hàng"; POS gửi POST khi có thay đổi ([bài 32](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-32-lay-du-lieu-tu-poscake-luu-ve-database-trung-gian.md)) | Dễ nhất; tài liệu còn có các loại webhook khách hàng, sản phẩm, tồn kho theo kho |
| Nhanh.vn | Tạo app trên cổng Open API, bật webhooks, khai callback URL và verify token, chọn sự kiện thêm/sửa/xoá đơn; sau đó lấy access code qua link OAuth, đổi sang access token bằng một request POST kèm appId, secretKey ([bài 33](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-33-dang-ky-webhook-de-lay-du-lieu-tren-nhanh-vn.md)) | Lưu callback chỉ thành công khi URL đang nhận được; xem mục "khác nhau" về phiên bản API |
| Smax.app | Chưa có webhook đơn hàng nên phải polling theo lịch: một nhánh kéo toàn bộ đơn (gọi tay), một nhánh quét theo trang mỗi 60 phút, các nhánh 5–10 phút lấy đơn theo trạng thái; header Authorization lấy từ API Token của business ([bài 34](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-34-get-du-lieu-don-hang-tren-smax-app.md)) | Cần Loop + Wait để không bóp nghẹt API; endpoint chưa có tài liệu public, dựa theo template của giảng viên |
| KiotViet | Lấy token từ client id/secret, dùng API đăng ký webhook (loại sự kiện + URL), liệt kê và huỷ webhook ([bài 35](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-35-template-dang-ky-webhook-tren-kiotviet.md)) | Giảng viên nói mỗi loại sự kiện chỉ đăng ký được một webhook; webhook gửi gộp nhiều bản ghi trong một lần |

Quy trình chung theo giảng viên: hệ thống khác (không nằm trong bốn trên) thì đọc tài liệu API của họ; một số bên không mở webhook hoặc tính phí và phải liên hệ để được cấp quyền ([STTTv4 bài 31](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-31-keo-don-hang-tu-qlbh-ve-database-trung-gian.md)).

Hai chi tiết kỹ thuật đáng viết ra:

- **Nhanh.vn:** access code chỉ sống 10 phút nên phải đổi token ngay; access token sống khoảng một năm và chưa có refresh token nên cần cơ chế nhắc cấp quyền lại; verify token do bạn tự đặt (16–128 ký tự) và workflow nên kiểm tra nó để chặn request giả. Doanh nghiệp cũng phải bật cho phép kết nối Open API trong cài đặt ([bài 33](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-33-dang-ky-webhook-de-lay-du-lieu-tren-nhanh-vn.md)).
- **KiotViet:** token chỉ sống 24 giờ nên lấy mới mỗi lần chạy; payload webhook là mảng thông báo, workflow phải lặp qua từng phần tử; tài liệu có trường secret để xác thực chữ ký mà template không dùng ([bài 35](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-35-template-dang-ky-webhook-tren-kiotviet.md)).

### 4. Case: kiểm tra mã đơn sàn TMĐT để thu thông tin khách

Sàn TMĐT che thông tin người mua, chỉ còn mã đơn. Mục tiêu của case: thu số điện thoại khách đã mua trên sàn để chăm sóc lại, bằng một chương trình khách chỉ truy cập được khi nhập đúng mã đơn đã có trong bảng trung gian (ví dụ tính năng huyền học để khách tự nguyện để lại SĐT) ([STTTv4 bài 36](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-36-lay-du-lieu-tren-database-trung-gian-va-tac-dung-cua-no-trong-automation.md)).

Luồng kỹ thuật (dựng đầy đủ ở [STTTv4 bài 37](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-37-huong-dan-tu-a-z-lay-case-thu-thong-tin-khach-hang-tren-san-tmdt.md)):

1. Chatbot hỏi mã đơn bằng thẻ User Input (kiểu Text vì mã TikTok Shop có chữ), lưu vào thuộc tính, gọi JsonAPI POST sang webhook n8n — xem [Chatbot Messenger](../chatbot/chatbot-messenger.md).
2. n8n truy vấn bảng trung gian theo công thức lọc cột mã đơn của sàn. Nếu có bản ghi → trả `error = 0` kèm trạng thái đã tham gia minigame hay chưa; nếu không → `error = -1` kèm thông báo.
3. Webhook phải đặt Respond là "When Last Node Finishes" với First Entry JSON để Smax nhận lại kết quả; node truy vấn phải bật "Always Output Data" nếu không nhánh "không tìm thấy" không bao giờ chạy (lần test đầu của giảng viên không báo lỗi vì quên bước này; tài liệu n8n cảnh báo không bật tuỳ chọn này trên node If vì có thể lặp vô hạn).
4. Chatbot rẽ nhánh bằng Go To Block theo `error`; mã sai cho nút thử lại, mã đúng vào menu tính năng. Đặt thêm Go To Block ở đầu luồng để khách đã xác thực không phải nhập lại.
5. Với kết quả dài, n8n gọi API rồi bắn ngược về Messenger của khách bằng Broadcast API của Smax; khi khách để lại SĐT thì lưu về database.

Cột đáng nhớ trong bảng trung gian: mã đơn trên sàn, mã đơn hệ thống, trạng thái, số tiền, giảm giá, phí giao, SĐT, kênh nguồn và cờ trạng thái minigame (cờ này là suy luận của người ghi note). Nếu chỉ cần một bản ghi nên tắt Return All hoặc đặt Limit 1.

### 5. Nguồn sự kiện khác

- **Biến động số dư ngân hàng:** ba cách nhận — qua Gmail Trigger khi ngân hàng gửi email (cần bóc tách nội dung), qua SMS trên Android bằng ứng dụng MacroDroid, hoặc qua nền tảng trung gian như SePay, nơi ta gắn URL webhook n8n để nhận giao dịch qua API ([DMT bài 22](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-22-nhan-bien-dong-so-du-ngan-hang-voi-n8n.md)). Trang bài chỉ mô tả ngắn, video hướng dẫn chưa được trích nội dung. Tài liệu SePay: [Tích hợp Webhooks](https://docs.sepay.vn/tich-hop-webhooks.html).
- **Fanpage với n8n:** để n8n đăng bài hay kéo dữ liệu Graph API cần access token của Page từ app Meta: tạo app (Khác → Doanh nghiệp), lấy token ở Graph API Explorer, mở rộng ở trình gỡ lỗi, rồi dán vào credential Facebook Graph API. Facebook Trigger và Lead Ads Trigger đòi xác minh doanh nghiệp ([DMT bài 52](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-52-ket-noi-fanpage-voi-n8n.md)). Token API Tiếp thị (đọc quảng cáo) là loại khác, xem [báo cáo quảng cáo với Google Sheet và AI](../../../marketing/topics/facebook-ads/bao-cao-quang-cao-voi-google-sheet-va-ai.md).
- Larksuite với n8n và workflow tạo bài đăng page từ video YouTube chỉ có link, chưa được đọc nội dung ([DMT bài 51](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-51-larksuite-va-automation-nocode-n8n.md), [bài 53](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-53-template.md)).

## Các nguồn nói khác nhau / đã lỗi thời

- **Phiên bản API Nhanh.vn:** video dùng Open API v2.0. Theo tài liệu Nhanh, v3.0 ra mắt 31/08/2025 và v2.0 sẽ ngừng hỗ trợ sau 30/11/2026; endpoint, vị trí verify token (body ở v2, header ở v3) và domain đã đổi. Khuyến nghị: làm mới thì dùng v3, app cũ cần nâng cấp trước hạn. Giảng viên nói hạn token "15" (nghe chưa rõ); màn hình và tài liệu cho khoảng một năm.
- **Template bài 32 có lỗi biểu thức:** nút kiểm tra "rỗng" sau bước tìm đơn tham chiếu tới node không nằm trước nó (n8n báo không có đường nối ngược), tên cột `orrder_id` gõ nhầm. Phải sửa để kiểm tra kết quả của node tìm kiếm.
- **Google Sheets vs NocoDB:** gói miễn phí NocoDB hiện giới hạn khoảng 1.000 bản ghi và 1.000 lượt API mỗi tháng (theo note bài 29/31), không đủ cho đồng bộ đơn; cần tự host, gói trả phí hoặc Data table của n8n.
- **"Mỗi loại sự kiện KiotViet chỉ một webhook" và "một số hệ thống khoá request 1–2 giờ":** nhận định thực nghiệm của giảng viên, tài liệu không xác nhận.
- **Smax.app polling:** tài liệu Smax không công khai endpoint đơn hàng. Hướng suy luận: dùng trigger đơn mới/cập nhật trạng thái cùng JsonAPI bắn sang n8n thay cho polling, chưa kiểm chứng. Lời giảng và màn hình lệch nhau về tần suất theo trạng thái; màn hình là chuẩn (5 phút cho mới/hoàn tất/chờ, 10 phút cho xác nhận/đang giao).
- **Bảo mật:** token và secret hiện rõ trong video; Authorization để thẳng trong node, URL Broadcast API chứa access token. Nên dùng credential, coi mọi token từng hiện trên màn hình là đã lộ. Webhook để Authentication None thì URL là bí mật duy nhất.
- **Token Fanpage (bài 52):** giảng viên khuyên tích hết quyền; nguyên tắc tối thiểu quyền thì chỉ cấp đủ cho việc đăng bài. Token Page mở rộng ở debugger hết hạn khoảng hai tháng (màn hình), lời giảng nói mười tháng; token Page không hết hạn lấy từ token User dài hạn theo tài liệu Meta.
- **Dữ liệu cá nhân:** thu SĐT khách sàn để chăm sóc lại phải thông báo mục đích và được đồng ý theo Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15 (hiệu lực 01/01/2026), theo bổ sung trong note bài 36 và 37.

## Gợi ý góc viết blog

- "Vì sao không nên để mọi tự động hoá gọi thẳng phần mềm bán hàng" — database trung gian, hạn mức API, đồng bộ bằng webhook (MOFU).
- "Webhook là gì và cách nhận đơn hàng mới về n8n" — Test URL và Production URL, trả lời nhanh, kiểm tra token (TOFU/MOFU, bài giải thích).
- "Khách mua trên Shopee/TikTok Shop: làm sao chăm sóc lại khi sàn che thông tin" — xác thực bằng mã đơn và phễu tự nguyện để lại số, nhấn mạnh đồng ý dữ liệu cá nhân (BOFU).
- "Nhận thông báo biến động số dư vào n8n: ba cách" — email, SMS Android, nền tảng trung gian (MOFU).

## Liên quan

- [Chatbot Messenger](../chatbot/chatbot-messenger.md)
- [Phân tích hội thoại và cuộc gọi](../chatbot/phan-tich-hoi-thoai-va-cuoc-goi.md)
- [Data table trong automation](../n8n/data-table-trong-automation.md)
- [n8n cơ bản](../n8n/n8n-co-ban.md)
- [Thiết kế và vận hành workflow](../n8n/thiet-ke-va-van-hanh-workflow.md)
- [AI trong workflow (API xem bói, AI nhận diện)](../ai-api/ai-trong-workflow.md)
- [Đẩy đơn hàng cũ lên dataset](../../../marketing/topics/dataset-capi/day-du-lieu-cu-len-dataset.md)

## Nguồn

| Note | Vai trò |
|---|---|
| [STTTv4 — Bài 31: Kéo đơn hàng từ QLBH về database trung gian](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-31-keo-don-hang-tu-qlbh-ve-database-trung-gian.md) | gốc |
| [STTTv4 — Bài 32: Lấy dữ liệu từ Poscake](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-32-lay-du-lieu-tu-poscake-luu-ve-database-trung-gian.md) | gốc |
| [STTTv4 — Bài 33: Webhook Nhanh.vn](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-33-dang-ky-webhook-de-lay-du-lieu-tren-nhanh-vn.md) | gốc |
| [STTTv4 — Bài 34: Get đơn trên smax.app](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-34-get-du-lieu-don-hang-tren-smax-app.md) | gốc |
| [STTTv4 — Bài 35: Webhook KiotViet](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-35-template-dang-ky-webhook-tren-kiotviet.md) | gốc |
| [STTTv4 — Bài 36: Dữ liệu database trung gian và tác dụng](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-36-lay-du-lieu-tren-database-trung-gian-va-tac-dung-cua-no-trong-automation.md) | gốc |
| [STTTv4 — Bài 37: A–Z case thu thông tin khách trên sàn TMĐT](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-37-huong-dan-tu-a-z-lay-case-thu-thong-tin-khach-hang-tren-san-tmdt.md) | gốc |
| [DMT — Bài 22: Nhận biến động số dư ngân hàng với n8n](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-22-nhan-bien-dong-so-du-ngan-hang-voi-n8n.md) | bổ sung |
| [DMT — Bài 51: Larksuite và n8n](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-51-larksuite-va-automation-nocode-n8n.md) | định hướng |
| [DMT — Bài 52: Kết nối Fanpage với n8n](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-52-ket-noi-fanpage-voi-n8n.md) | bổ sung |
| [DMT — Bài 53: Template](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-53-template.md) | định hướng |
