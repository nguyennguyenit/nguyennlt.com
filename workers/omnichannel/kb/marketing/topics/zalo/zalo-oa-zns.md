---
title: Zalo OA và ZNS (ZBS Template Message) — thiết lập, xin template, gửi qua API
domain: marketing
site_pillar: digital-marketing
aliases: [Zalo OA, ZNS, Zalo Notification Service, ZBS Template Message, Zalo Cloud Account, ZCA, template ZNS, tin giao dịch Zalo, Zalo cá nhân gửi tin tự động]
applies_as_of: 2025-02
reviewed:
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-31-gui-tin-nhan-thong-bao-tu-zalo-ca-nhan-den-zalo-ca-nhan.md: 9a1e3ce3e7e1
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-32-gui-tin-nhan-thong-bao-tu-zalo-ca-nhan-den-nhom-zalo-hoac-den-zalo-cua-nhan-vien.md: 7ca23b01b021
  marketing/sources/stttv4-automation-va-ai/notes/bai-12-gioi-thieu-zalo-oa-zns.md: 8f6628a12de8
  marketing/sources/stttv4-automation-va-ai/notes/bai-13-api-zalo-oa-zns.md: effc54f0bc21
  marketing/sources/stttv4-automation-va-ai/notes/bai-14-zalo-oa-zca-dev-zalo.md: 7f496ad37f0d
  marketing/sources/stttv4-automation-va-ai/notes/bai-15-xin-template-zns.md: dd96035d76c6
  marketing/sources/stttv4-automation-va-ai/notes/bai-16-meo-len-tag-3-nhanh-nhat-de-gui-cac-ctkm-voi-zns.md: d5832b0110f5
  marketing/sources/stttv4-automation-va-ai/notes/bai-38-huong-dan-gui-zns-bang-automation-nocode-voi-api-duoc-cung-cap-san.md: 2579805b61cb
---

# Zalo OA và ZNS (ZBS Template Message)

> ZNS (nay Zalo gọi là **ZBS Template Message**) là tin nhắn mẫu đã được Zalo duyệt, gửi tới **số điện thoại** của khách dưới tên một Zalo Official Account (OA). Dùng để báo đơn hàng, chăm sóc sau mua và (khi đủ điều kiện) gửi khuyến mãi cho khách đã từng mua. Chủ đề này gom toàn bộ đường "chính thống" (OA + tài khoản thanh toán + ứng dụng + template) và đường "lách" bằng Zalo cá nhân qua Smax, kèm các chỗ giảng viên nói lệch tài liệu Zalo.

## Cốt lõi

### 1. Bộ ba cần có trước khi gửi được

- Cần ba thứ liên kết với nhau: **Zalo OA đã xác minh**, **tài khoản thanh toán** (khoá gọi là Zalo Cloud Account – ZCA, Zalo chính thức gọi là tài khoản ZBS) và **ứng dụng trên Zalo for Developers** (cấp App ID, dùng để lấy access token). Tài khoản thanh toán giữ số dư, trả tiền từng tin ZNS và gói OA, đồng thời là nơi liên kết OA với ứng dụng ([STTTv4 bài 14](../../sources/stttv4-automation-va-ai/notes/bai-14-zalo-oa-zca-dev-zalo.md)). Tài liệu Zalo mô tả đúng ba tài khoản này: ZBS, OA, AppID; sau khi liên kết cần ủy quyền ứng dụng cho OA ([Zalo ZBS — giới thiệu](https://zalo.solutions/business-message/guidelines/intro)).
- Ba trang quản trị (oa.zalo.me, zalo.cloud, developers.zalo.me) phải đăng nhập **cùng một tài khoản Zalo**; liên kết OA/ứng dụng cần quyền quản trị của chính OA/ứng dụng đó ([bài 14](../../sources/stttv4-automation-va-ai/notes/bai-14-zalo-oa-zca-dev-zalo.md)).
- **Tên OA phải trùng tên trên giấy phép kinh doanh**; hồ sơ xác minh gồm giấy phép kinh doanh và giấy tờ tuỳ thân của người đứng tên. Giảng viên khuyên doanh nghiệp tự tạo và giữ OA, sau đó mới phân quyền cho nhân viên; muốn tên OA đẹp thì tên pháp nhân trên giấy tờ phải đẹp ([bài 14](../../sources/stttv4-automation-va-ai/notes/bai-14-zalo-oa-zca-dev-zalo.md)).
- Tạo ứng dụng: đặt tên hiển thị, chọn danh mục, mô tả tối thiểu 20 ký tự, rồi bật kích hoạt sau khi điền liên hệ ([bài 14](../../sources/stttv4-automation-va-ai/notes/bai-14-zalo-oa-zca-dev-zalo.md)).
- Access token OA lấy ở **API Explorer** (Công cụ) của Zalo for Developers, kèm refresh token. Theo tài liệu Zalo, access token sống **25 giờ**, refresh token sống **3 tháng** ([bài 13](../../sources/stttv4-automation-va-ai/notes/bai-13-api-zalo-oa-zns.md); [Zalo for Developers — xác thực ứng dụng](https://developers.zalo.me/docs/official-account/bat-dau/xac-thuc-va-uy-quyen-cho-ung-dung-new)).

### 2. Chi phí

| Khoản | Thông tin trong nguồn | Ghi chú |
|---|---|---|
| ZNS tuỳ chỉnh / đánh giá dịch vụ | khoảng 200đ/tin | khớp bảng giá ZBS; chưa gồm VAT |
| ZNS xác thực, yêu cầu thanh toán, voucher | khoảng 300đ/tin | thêm nút thao tác từ nút thứ 2 cùng hạng mục có phụ phí |
| Gói OA (OA đã xác thực) | bảng giá trong bài 14: gói Nâng cao ~99.000đ/tháng, Premium ~399.000đ/tháng, mua kỳ 6 tháng hoặc 1 năm | giá chụp từ màn hình năm 2024–2025; kiểm tra lại trước khi viết bài |
| Qua đối tác (partner) trung gian | giảng viên nói: gói cước 10–20 triệu một lần, cộng thêm 10–20%/tin | thông tin thị trường của giảng viên, không có nguồn chính thức |

- Tiền trừ thẳng từ số dư nạp trước (chuyển khoản/QR), nên mô hình "chạy bao nhiêu nạp bấy nhiêu" khớp tài liệu ([bài 12](../../sources/stttv4-automation-va-ai/notes/bai-12-gioi-thieu-zalo-oa-zns.md); [Zalo ZBS — bảng giá](https://zalo.solutions/business-message/pricing)).
- Tin gửi qua số điện thoại chỉ tính phí khi tới máy trong thời gian timeout (tin xác thực ngắn, các tin khác 7.200 giây, khớp thông số "Ztime 7200" hiện trong màn hình mẫu) ([Zalo — cơ chế tính giá](https://zalo.cloud/zns/guidelines/co-che-tinh-gia-cua-mau-tin-zns)).

### 3. Vì sao tự kết nối thay vì qua partner (quan điểm giảng viên)

- Lý do giảng viên đưa ra: template qua partner phải qua hai lớp duyệt, đội duyệt của partner khắt khe và hay hiểu sai mục đích; phí cao hơn giá gốc; API của một số partner khó dùng, dễ sai lệch ([STTTv4 bài 12](../../sources/stttv4-automation-va-ai/notes/bai-12-gioi-thieu-zalo-oa-zns.md)).
- Đánh đổi: tự làm đòi hỏi hiểu công cụ, tự vận hành token và workflow. Với doanh nghiệp lớn có thể thương lượng trực tiếp với partner. Đây là lập luận chủ quan của người bán khoá học; khi viết bài nên trình bày cả hai phía.

### 4. Xin template ZNS

- Luồng tạo mẫu trên trang quản lý của tài khoản thanh toán gồm ba bước: **thông tin chung** (tên mẫu, ứng dụng, OA) → **khai báo nội dung** (loại ZNS, mục đích, logo/hình, nội dung có biến) → **gửi duyệt** (cài đặt kỹ thuật cho từng biến, ghi chú cho kiểm duyệt) ([STTTv4 bài 15](../../sources/stttv4-automation-va-ai/notes/bai-15-xin-template-zns.md)).
- Có **thư viện mẫu** theo ngành (thương mại điện tử, y tế, giáo dục, làm đẹp) để tham khảo.
- **Mục đích gửi** có ba cấp: Giao dịch, Chăm sóc khách hàng, Hậu mãi. Mẫu Hậu mãi (upsell, khuyến mãi) bắt buộc khách đã từng giao dịch, kèm biến định danh giao dịch và tên khách ([Zalo — phân loại mục đích](https://zalo.cloud/news/don-gian-hoa-phan-loai-muc-dich-cua-mau-thong-bao-zns/cjsr4720ykauexxakd15sdgi)).
- **Quy hoạch bộ template trước khi xin**: nhóm đơn hàng (xác nhận lên đơn, thanh toán, gửi hàng, đã nhận hàng, đánh giá), nhóm chăm sóc sau mua (hướng dẫn bảo quản gửi sau khoảng một tháng, nhắc chăm sóc định kỳ), nhóm upsell (theo giảng viên xin lại mẫu cho mỗi chiến dịch) ([bài 15](../../sources/stttv4-automation-va-ai/notes/bai-15-xin-template-zns.md)).
- **Đặt tên biến thống nhất** giữa mọi template (tên khách, mã đơn, trạng thái, số điện thoại…) để về sau một workflow gửi được nhiều mẫu. Độ dài tối đa của mỗi biến chọn ở "cài đặt kỹ thuật"; biến tên sản phẩm nên chọn loại dài nhất.
- **Mẹo qua duyệt**: ghi chú cho kiểm duyệt viên thật rõ mẫu dùng để làm gì và gửi vào thời điểm nào; nếu mẫu có link thì kèm link demo; Zalo duyệt thủ công và kiểm kỹ. Thời gian xử lý theo tài liệu Zalo khoảng 2–3 ngày làm việc, nên tính trước khi lên chiến dịch ([Zalo ZBS — giới thiệu](https://zalo.solutions/business-message/guidelines/intro)).

### 5. Gửi tin qua API và n8n

- Gửi ZNS cần bốn trường: số điện thoại (viết theo mã quốc gia, đầu 84 thay cho số 0), ID template, dữ liệu biến của template, và mã theo dõi (`tracking_id`, do doanh nghiệp tự đặt, gợi ý ≤ 48 ký tự, không ký tự đặc biệt). Access token đặt trong **header** ([STTTv4 bài 15](../../sources/stttv4-automation-va-ai/notes/bai-15-xin-template-zns.md); [Zalo ZBS — gửi qua API](https://zalo.solutions/business-message/guidelines/gui-api)).
- Cách làm trong khoá: một API trung gian của giảng viên lưu access/refresh token vào cơ sở dữ liệu và tự làm mới; workflow chỉ gọi "lấy token" rồi gửi. Quy trình lấy token lần đầu và thêm vào hệ thống: [bài 13](../../sources/stttv4-automation-va-ai/notes/bai-13-api-zalo-oa-zns.md), [bài 14](../../sources/stttv4-automation-va-ai/notes/bai-14-zalo-oa-zca-dev-zalo.md).
- Workflow mẫu (n8n): Webhook nhận dữ liệu đơn → HTTP Request lấy token → HTTP Request gọi API Zalo với body gồm số điện thoại đã chuẩn hoá, template, dữ liệu biến lấy từ webhook và `tracking_id` = mã đơn. Chuẩn hoá số bằng cách lấy 9 chữ số cuối rồi thêm tiền tố 84 (nên kiểm tra độ dài trước) ([STTTv4 bài 38](../../sources/stttv4-automation-va-ai/notes/bai-38-huong-dan-gui-zns-bang-automation-nocode-voi-api-duoc-cung-cap-san.md)). Webhook trả lỗi 422 khi JSON gửi lên có dấu phẩy thừa.
- Nếu không có đội kỹ thuật, Zalo còn cho **gửi theo chiến dịch** bằng file Excel ngay trên trang quản lý, không cần lập trình ([Zalo ZBS — giới thiệu](https://zalo.solutions/business-message/guidelines/intro)).

### 6. Hạn mức gửi và chất lượng

- Mỗi OA có **hạn mức gửi/ngày** theo thang (500 → 2.000 → 5.000 → 10.000 → 20.000 → … → không giới hạn). Tăng một mốc khi chất lượng 7 ngày gần nhất ở mức Tốt **và** số tin gửi thành công trong 7 ngày bằng 2 lần hạn mức hiện tại; sau mỗi lần đổi mốc có thời gian chờ 7 ngày. Chất lượng đo bằng tỉ lệ người dùng báo xấu (đề xuất dưới 0,1%/ngày); chất lượng Kém làm giảm mốc và vô hiệu hoá mẫu kém ([Zalo ZBS — cơ chế đánh giá chất lượng](https://zalo.solutions/business-message/guidelines/co-che-danh-gia-chat-luong-va-quyen-loi-gui-zbs-template-message), đã được ghi trong [bài 16](../../sources/stttv4-automation-va-ai/notes/bai-16-meo-len-tag-3-nhanh-nhat-de-gui-cac-ctkm-voi-zns.md)).
- Mẫu Hậu mãi mỗi khách chỉ nhận tối đa 1 tin/ngày từ một OA; khách không theo dõi OA nhận tin ở hộp "Business Box".
- Để xem mốc hiện tại và điều kiện nâng, dùng báo cáo chất lượng gửi ZNS trong trang quản lý ([bài 16](../../sources/stttv4-automation-va-ai/notes/bai-16-meo-len-tag-3-nhanh-nhat-de-gui-cac-ctkm-voi-zns.md)).

### 7. Đường "Zalo cá nhân" qua Smax (không chính thống)

- Khoá DMT hướng dẫn dùng chatbot Smax kết nối nick Zalo cá nhân và gửi tin tự động bằng Bot API: tạo trigger Bot API, n8n gọi vào trigger với `pid` (người/nhóm nhận) và `page_pid` (nick gửi) ([DMT bài 31](../../sources/dmt-automation-va-ai-nang-cao/notes/bai-31-gui-tin-nhan-thong-bao-tu-zalo-ca-nhan-den-zalo-ca-nhan.md), [DMT bài 32](../../sources/dmt-automation-va-ai-nang-cao/notes/bai-32-gui-tin-nhan-thong-bao-tu-zalo-ca-nhan-den-nhom-zalo-hoac-den-zalo-cua-nhan-vien.md)).
- **Gửi vào nhóm/nhân viên cố định** (bài 32) đơn giản: chỉ cần điền ID nhóm hoặc ID nhân viên lấy từ hội thoại trong Smax; phù hợp làm **thông báo nội bộ** khi có đơn hoặc có khách đăng ký.
- **Gửi tới khách mới** (bài 31) phức tạp hơn: phải tra số điện thoại để lấy PID người dùng, rẽ nhánh tìm thấy/không thấy, rồi gọi trigger thứ hai để gửi (có thể kèm gửi lời mời kết bạn). Nếu khách khoá tìm kiếm bằng số điện thoại thì không gửi được; xử lý bằng điều kiện nhận biết giá trị PID "không khả dụng" (chỉ là kinh nghiệm giảng viên, chưa có tài liệu).
- Giới hạn Smax (theo tài liệu Smax được ghi trong note): tin Zalo Web tối đa 640 ký tự và 10 ảnh/tin; đăng nhập Zalo cá nhân vào Smax làm nick đó bị đăng xuất khỏi Zalo Web.
- Bài 31 kết thúc ở phần cấu hình, **không có demo tin đến máy khách**, nên chưa xác nhận được chạy trọn vòng.

## Các nguồn nói khác nhau / đã lỗi thời

- **Điều kiện lên Hậu mãi (đã đổi so với video 2024).** Giảng viên nói OA mới bắt đầu ở hạn mức 5.000 và chỉ gửi được cấp 1–2, phải lên 20.000 mới xin được mẫu Hậu mãi. Tài liệu Zalo hiện hành: **20.000 là mốc mặc định cho OA mới, đã gồm Hậu mãi**; mốc thấp chỉ là vùng phạt khi OA bị hạ. "Mẹo lên tag 3" nay chỉ còn ý nghĩa với OA bị hạ mốc ([bài 16](../../sources/stttv4-automation-va-ai/notes/bai-16-meo-len-tag-3-nhanh-nhat-de-gui-cac-ctkm-voi-zns.md)).
- **Mẹo tăng hạn mức bằng cách gửi đôi tin xác nhận và "thông báo nâng cấp hệ thống" giả: không nên.** Giảng viên coi đây là mẹo dùng nhiều năm. Theo tài liệu Zalo, tin trùng/không có thật làm tăng báo xấu, có thể hạ mốc, khoá mẫu, thậm chí tạm ngừng dịch vụ; mẫu cũng sai mục đích kiểm duyệt. Khi viết blog tuyệt đối không giới thiệu cách này như thực hành tốt.
- **Chuyện "lách" duyệt template.** Giảng viên nói xin trực tiếp thì "lách" được; chuẩn đúng là mô tả trung thực mục đích khi gửi duyệt, vì quy định kiểm duyệt áp dụng như nhau ([bài 12](../../sources/stttv4-automation-va-ai/notes/bai-12-gioi-thieu-zalo-oa-zns.md)).
- **Thời hạn token.** Giảng viên nói 24 giờ; tài liệu Zalo là 25 giờ (access) và 3 tháng (refresh). Làm mới trước 24 giờ vẫn an toàn. [INFERENCE] Giao access/refresh token và secret của OA cho hệ thống bên thứ ba nghĩa là bên đó có thể gửi tin thay OA; nên cân nhắc tự lưu token ([bài 13](../../sources/stttv4-automation-va-ai/notes/bai-13-api-zalo-oa-zns.md)).
- **Endpoint sai trong video.** Postman/n8n trong khoá gọi địa chỉ API tin Tư vấn của OA (và node n8n còn để method GET) thay vì endpoint gửi ZNS. Chuẩn: POST tới `https://business.openapi.zalo.me/message/template` với token trong header. Video bài 38 cũng không chứng minh gửi thành công ([STTTv4 bài 38](../../sources/stttv4-automation-va-ai/notes/bai-38-huong-dan-gui-zns-bang-automation-nocode-voi-api-duoc-cung-cap-san.md), [bài 15](../../sources/stttv4-automation-va-ai/notes/bai-15-xin-template-zns.md)).
- **"ZNS chỉ dùng API Việt Nam nên n8n phải host ở Việt Nam"**: nhận định của giảng viên, chưa tìm thấy tài liệu Zalo chính thức xác nhận. Không đưa vào bài như sự thật.
- **Điều kiện gói OA để gửi ZNS**: chưa có câu chính thức nói rõ gói OA nào bắt buộc; kiểm tra trên trang ZBS trước khi viết ([bài 14](../../sources/stttv4-automation-va-ai/notes/bai-14-zalo-oa-zca-dev-zalo.md)).
- **Zalo cá nhân tự động:** Thỏa thuận sử dụng Zalo cấm dùng phần mềm bên thứ ba không được Zalo chấp thuận để đăng nhập và có thể hạn chế hoặc khoá tài khoản. Video DMT không nêu rủi ro này; gửi nội bộ ít rủi ro hơn nhắn khách lạ. Kênh chính thống để báo giao dịch là OA/ZNS. Tra số điện thoại khách rồi nhắn chủ động cần cân nhắc sự đồng ý của khách [INFERENCE] ([DMT bài 31](../../sources/dmt-automation-va-ai-nang-cao/notes/bai-31-gui-tin-nhan-thong-bao-tu-zalo-ca-nhan-den-zalo-ca-nhan.md)).
- **Tên gọi:** ZNS ≈ ZBS Template Message; ZCA ≈ tài khoản ZBS. Giá và quy định đổi thường xuyên; mọi con số trong chủ đề này chụp từ video/ghi chú, cần đối chiếu lại trang chính thức trước khi đăng.

## Gợi ý góc viết blog

- "ZNS là gì và khác gì tin nhắn Zalo thường / SMS Brandname?" — TOFU, giải thích khái niệm, ba loại mục đích, nêu giá tham khảo (kèm lưu ý VAT và cập nhật).
- "Cần chuẩn bị gì để gửi tin xác nhận đơn hàng qua Zalo OA" — MOFU: OA xác minh, tài khoản thanh toán, ứng dụng, token, các bước xin template; checklist hồ sơ.
- "Viết template ZNS dễ được duyệt" — MOFU/BOFU: quy hoạch bộ mẫu, ghi chú kiểm duyệt, lý do bị từ chối; tránh nội dung quảng bá lẫn vào mẫu giao dịch.
- "Chăm sóc khách cũ bằng ZNS Hậu mãi: điều kiện, tần suất, rủi ro báo xấu" — BOFU, nhấn mạnh chất lượng gửi và hạn mức thay vì mẹo đẩy số lượng.
- "Tự kết nối ZNS hay thuê đối tác?" — bài so sánh trung lập: chi phí, kiểm soát token, năng lực kỹ thuật.
- "Gửi thông báo đơn mới vào nhóm Zalo nội bộ tự động" — MOFU cho cửa hàng nhỏ; ghi rõ rủi ro dùng Zalo cá nhân bằng phần mềm bên thứ ba.

## Liên quan

- [Dataset và CAPI cơ bản](../dataset-capi/dataset-va-capi-co-ban.md) — dùng dữ liệu khách cũ phục vụ quảng cáo (giảng viên nhắc module xử lý khách cũ kết hợp ZNS và dataset).
- [Đẩy dữ liệu cũ lên dataset](../dataset-capi/day-du-lieu-cu-len-dataset.md)
- [n8n cơ bản](../../../ai/topics/n8n/n8n-co-ban.md) — Webhook, HTTP Request.
- [Đồng bộ đơn hàng và webhook](../../../ai/topics/data-pipeline/dong-bo-don-hang-va-webhook.md) — nguồn dữ liệu đơn để bắn ZNS.
- [Chatbot Messenger / Smax](../../../ai/topics/chatbot/chatbot-messenger.md) — Bot API, JsonAPI dùng ở phần Zalo cá nhân.

## Nguồn

| Note | Vai trò |
|---|---|
| [STTTv4 — Bài 12: Giới thiệu Zalo OA ZNS](../../sources/stttv4-automation-va-ai/notes/bai-12-gioi-thieu-zalo-oa-zns.md) | gốc |
| [STTTv4 — Bài 13: API Zalo OA ZNS](../../sources/stttv4-automation-va-ai/notes/bai-13-api-zalo-oa-zns.md) | gốc |
| [STTTv4 — Bài 14: Zalo OA – ZCA – Dev Zalo](../../sources/stttv4-automation-va-ai/notes/bai-14-zalo-oa-zca-dev-zalo.md) | gốc |
| [STTTv4 — Bài 15: Xin Template ZNS](../../sources/stttv4-automation-va-ai/notes/bai-15-xin-template-zns.md) | gốc |
| [STTTv4 — Bài 16: Mẹo lên tag 3](../../sources/stttv4-automation-va-ai/notes/bai-16-meo-len-tag-3-nhanh-nhat-de-gui-cac-ctkm-voi-zns.md) | bổ sung (phần nội dung nhiều chỗ đã lỗi thời) |
| [STTTv4 — Bài 38: Gửi ZNS bằng automation nocode](../../sources/stttv4-automation-va-ai/notes/bai-38-huong-dan-gui-zns-bang-automation-nocode-voi-api-duoc-cung-cap-san.md) | bổ sung |
| [DMT — Bài 31: Zalo cá nhân → Zalo cá nhân](../../sources/dmt-automation-va-ai-nang-cao/notes/bai-31-gui-tin-nhan-thong-bao-tu-zalo-ca-nhan-den-zalo-ca-nhan.md) | bổ sung |
| [DMT — Bài 32: Zalo cá nhân → nhóm / nhân viên](../../sources/dmt-automation-va-ai-nang-cao/notes/bai-32-gui-tin-nhan-thong-bao-tu-zalo-ca-nhan-den-nhom-zalo-hoac-den-zalo-cua-nhan-vien.md) | bổ sung |
