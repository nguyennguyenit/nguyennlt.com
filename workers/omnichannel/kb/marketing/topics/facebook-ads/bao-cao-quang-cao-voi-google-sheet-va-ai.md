---
title: Báo cáo quảng cáo tự động với Google Sheet và AI (kéo số liệu Facebook Ads bằng n8n)
domain: marketing
site_pillar: digital-marketing
aliases: [kéo dữ liệu facebook ads về google sheet, báo cáo quảng cáo tự động, marketing api insights, token api tiếp thị, ngưỡng chi tiêu tkqc, ai agent tắt quảng cáo, facebook ads ai agent]
applies_as_of: 2026-05
reviewed:
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-42-gioi-thieu-ve-keo-du-lieu-facebook-ads-ve-google-sheet.md: 3994394e91ff
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-43-huong-dan-lay-token-facebook-voi-api-tiep-thi.md: 0d3e87111783
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-44-huong-dan-setup-template-google-sheet.md: 11d30549bbb8
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-45-import-workflow-cho-google-sheet.md: 9cd7a45faec8
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-46-huong-dan-setup-workflow-keo-du-lieu-fb-ads-cho-google-sheet.md: 66e8789f3f66
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-47-cai-dat-tu-dong-keo-du-lieu-fb-ads-cho-google-sheet.md: 9aae5551fe65
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-48-huong-dan-day-them-du-lieu-can-thiet-ve-google-sheet.md: 6dc51a050eca
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-49-trong-truong-hop-can-keo-so-luong-lon-tkqc.md: bafde2523106
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-50-huong-dan-keo-nguong-chi-tieu-tkqc-ve-google-sheet.md: f9be6f5d4d72
  marketing/sources/facebook-ads-ai-quan-ly-chien-dich/notes/00-trang-bai-hoc.md: e8636d1df43d
  marketing/sources/facebook-ads-ai-quan-ly-chien-dich/notes/bai-01-huong-dan-su-dung.md: 382421b59569
---

# Báo cáo quảng cáo tự động với Google Sheet và AI

> Dựng một hệ thống tự kéo số liệu Facebook Ads (tài khoản, campaign, nhóm quảng cáo, quảng cáo) về Google Sheet bằng n8n và Marketing API, rồi nâng lên mức cho AI Agent đọc số liệu và quyết định tắt hay giữ campaign. Dùng khi chạy nhiều tài khoản quảng cáo, cần theo dõi liên tục mà không muốn trả phí công cụ báo cáo bên thứ ba.

## Cốt lõi

### 1. Kiến trúc chung

- Một workflow n8n đọc danh sách tài khoản quảng cáo (ID, token, cờ bật/tắt) từ tab cấu hình trong Google Sheet, gọi Marketing API lấy thông tin tài khoản và số liệu insights, rồi ghi vào các tab Campaign, Adset, Ad. Có thể thay Google Sheet bằng Larksuite ([DMT bài 42](../../sources/dmt-automation-va-ai-nang-cao/notes/bai-42-gioi-thieu-ve-keo-du-lieu-facebook-ads-ve-google-sheet.md)).
- Workflow chia thành webhook gốc cho từng tài khoản, rồi các webhook con cho campaign, adset, ad; giữa các bước có node chờ vài giây để Google Sheets không chặn do ghi quá nhanh ([DMT bài 45](../../sources/dmt-automation-va-ai-nang-cao/notes/bai-45-import-workflow-cho-google-sheet.md), [bài 46](../../sources/dmt-automation-va-ai-nang-cao/notes/bai-46-huong-dan-setup-workflow-keo-du-lieu-fb-ads-cho-google-sheet.md)).
- Nền kỹ thuật n8n (node, credential, webhook, lịch chạy) xem [n8n cơ bản](../../../ai/topics/n8n/n8n-co-ban.md) và [thiết kế, vận hành workflow](../../../ai/topics/n8n/thiet-ke-va-van-hanh-workflow.md).

### 2. Quyền và token

- Cần một ứng dụng trên Meta for Developers, tạo bằng đúng tài khoản Facebook đang quản trị các tài khoản quảng cáo cần kéo. Loại ứng dụng chọn Kinh doanh, điền URL chính sách quyền riêng tư và điều khoản (nên là của chính mình), đổi chế độ sang Chính thức, thêm sản phẩm API Tiếp thị, vào Công cụ, tích `ads_management`, `ads_read`, `read_insights` rồi lấy mã ([DMT bài 43](../../sources/dmt-automation-va-ai-nang-cao/notes/bai-43-huong-dan-lay-token-facebook-voi-api-tiep-thi.md); cùng quy trình trong [FB Ads AI bài 1](../../sources/facebook-ads-ai-quan-ly-chien-dich/notes/bai-01-huong-dan-su-dung.md)).
- Nhiều tài khoản quảng cáo nằm trên một nick thì dùng chung một token, mỗi tài khoản một dòng. Nhiều nick thì mỗi nick một ứng dụng, hoặc chia sẻ hết tài khoản quảng cáo về một nick.
- Token kiểm tra hạn bằng Trình gỡ lỗi mã truy cập: khoảng 2 tháng là hết hạn, hết hạn thì lấy lại ở Công cụ. Workflow nên đánh dấu tài khoản có token chết (đặt cờ tắt, báo qua Telegram) để không gọi API liên tục ([DMT bài 46](../../sources/dmt-automation-va-ai-nang-cao/notes/bai-46-huong-dan-setup-workflow-keo-du-lieu-fb-ads-cho-google-sheet.md), [FB Ads AI bài 1](../../sources/facebook-ads-ai-quan-ly-chien-dich/notes/bai-01-huong-dan-su-dung.md)).
- Token này vẫn là token người dùng của chính nick tạo ứng dụng; phải giữ như mật khẩu, không để lộ trong file chia sẻ hay video.

### 3. Giới hạn API và nhịp kéo

- Công thức giảng viên nhắc, khớp tài liệu Meta ở mức công thức: số lời gọi mỗi giờ cho Ads Insights ở quyền tiêu chuẩn là 600 cộng 400 nhân số quảng cáo đang hoạt động, trừ 0,001 nhân số lỗi người dùng, tính riêng cho từng tài khoản quảng cáo ([DMT bài 42](../../sources/dmt-automation-va-ai-nang-cao/notes/bai-42-gioi-thieu-ve-keo-du-lieu-facebook-ads-ve-google-sheet.md)). Giảng viên gọi nhầm biến là "campaign đang hoạt động", đúng là quảng cáo đang hoạt động.
- Kéo 5 phút một lần là thoải mái ở quyền thấp theo giảng viên; bài lịch chạy đặt mặc định 1 giờ một lần, có thể đổi sang theo phút ([DMT bài 47](../../sources/dmt-automation-va-ai-nang-cao/notes/bai-47-cai-dat-tu-dong-keo-du-lieu-fb-ads-cho-google-sheet.md)). Template AI khuyên 10–30 phút một chu kỳ, và đặt thời gian chờ 5–30 giây giữa các lần lặp.
- Lịch chạy dùng node Schedule Trigger nối thẳng vào bước đặt thông số, song song với webhook thủ công. Self-host nên đặt múi giờ (ví dụ Asia/Ho_Chi_Minh) để giờ chạy và mốc `today` khớp tài khoản quảng cáo.

### 4. Thiết lập Google Sheet và workflow, theo thứ tự

1. Tạo bản sao file mẫu vào Google Drive của mình, bằng tài khoản Google sẽ nối với n8n; file có 4 tab Cấu hình, Campaign, Adset, Ad. Tab Cấu hình chứa ID tài khoản, token, cờ đồng bộ, trạng thái token và các cột thông tin tài khoản ([DMT bài 44](../../sources/dmt-automation-va-ai-nang-cao/notes/bai-44-huong-dan-setup-template-google-sheet.md)).
2. Chạy n8n: Cloud có 14 ngày dùng thử, hết thì self-host trên VPS (cấu hình vừa đủ khoảng 2 nhân, 4 GB RAM theo giảng viên) để tránh phí; import workflow bằng cách dán vào canvas ([DMT bài 45](../../sources/dmt-automation-va-ai-nang-cao/notes/bai-45-import-workflow-cho-google-sheet.md)).
3. Tạo credential Google Sheets: Cloud chỉ cần đăng nhập Google, self-host phải tự tạo OAuth (Client ID/Secret) theo hướng dẫn của n8n. Chọn lại Document và Sheet trong từng node Google Sheets vì import làm mất liên kết; node đọc cấu hình lọc cờ đồng bộ bật và token còn sống, nhánh lỗi đặt cờ tắt và trạng thái token chết ([DMT bài 46](../../sources/dmt-automation-va-ai-nang-cao/notes/bai-46-huong-dan-setup-workflow-keo-du-lieu-fb-ads-cho-google-sheet.md)).
4. Dán URL production của từng webhook vào node gọi tương ứng, bật workflow rồi gọi webhook gốc (Postman hoặc trang thử API) để chạy thử: dữ liệu đổ về theo thứ tự cấu hình, campaign, adset, ad; ad đến chậm nhất vì nhiều dòng.
5. Đặt lịch bằng Schedule Trigger ([DMT bài 47](../../sources/dmt-automation-va-ai-nang-cao/notes/bai-47-cai-dat-tu-dong-keo-du-lieu-fb-ads-cho-google-sheet.md)); khoảng thời gian lấy dữ liệu chọn qua `date_preset` (today, yesterday, last_3d, last_7d). Nếu điền khoảng ngày cụ thể thì `date_preset` bị bỏ qua, và `time_increment` = 1 cho mỗi ngày một dòng.

### 5. Mở rộng cột và dữ liệu

- Template mặc định lấy **số lượng hành động** (`actions_*`) như mua hàng, hoàn tất đăng ký, tin nhắn; muốn lấy **giá trị** (`action_values_*`) thì thêm cột vào Sheet, mở node ghi tương ứng, tải lại danh sách cột, rồi nhân bản biểu thức cột số lượng và đổi tên trường thành giá trị. Làm tương tự cho adset và ad ([DMT bài 48](../../sources/dmt-automation-va-ai-nang-cao/notes/bai-48-huong-dan-day-them-du-lieu-can-thiet-ve-google-sheet.md)). Giá trị trả theo tiền tệ của tài khoản nên cẩn thận khi gộp nhiều tiền tệ.
- Ngưỡng thanh toán và số dư không lấy qua API trong template, vì cần token quyền rộng của nick và dễ gây checkpoint. Thay vào đó đọc email hóa đơn Facebook gửi về Gmail: Gmail Trigger lọc theo người gửi → tách ID tài khoản và ngưỡng → ghi vào cột ngưỡng chi tiêu trong tab cấu hình, khớp theo ID tài khoản; mỗi Gmail nhận hóa đơn một bộ node ([DMT bài 50](../../sources/dmt-automation-va-ai-nang-cao/notes/bai-50-huong-dan-keo-nguong-chi-tieu-tkqc-ve-google-sheet.md)). Video không cho thấy bước tách dữ liệu từ email, nên cách này phụ thuộc định dạng email.

### 6. Chi phí khi kéo số lượng lớn tài khoản

- Giảng viên khuyên self-host n8n trên VPS: gói cloud VPS khoảng 210 nghìn đồng mỗi tháng đủ dùng một năm cho workflow kéo dữ liệu, nhiều workflow thì tăng RAM. So với công cụ báo cáo thương mại như Supermetrics, tự host rẻ hơn rõ rệt, nhất là agency nhiều tài khoản ([DMT bài 49](../../sources/dmt-automation-va-ai-nang-cao/notes/bai-49-trong-truong-hop-can-keo-so-luong-lon-tkqc.md)).
- Lịch 1 giờ một lần cho một workflow khoảng 720 lượt một tháng, vừa gói Cloud nhỏ; lịch 5 phút một lần vượt hạn mức nên cần self-host hoặc nới chu kỳ.

### 7. Nâng cấp: AI Agent tự tắt quảng cáo kém hiệu quả

Template riêng ([FB Ads AI bài 1](../../sources/facebook-ads-ai-quan-ly-chien-dich/notes/bai-01-huong-dan-su-dung.md), kèm [trang bài học](../../sources/facebook-ads-ai-quan-ly-chien-dich/notes/00-trang-bai-hoc.md)) mở rộng cùng nền tảng:

- Mỗi chu kỳ workflow lấy campaign của từng tài khoản và so **chi phí mỗi chuyển đổi** với ngưỡng người dùng đặt (riêng cho tin nhắn và cho chuyển đổi web). Chi phí vượt gấp đôi ngưỡng thì tắt ngay; vượt dung sai 120% thì lấy số liệu 3–7 ngày, tổng hợp và giao cho AI Agent (Gemini hoặc OpenAI) quyết định giữ hay tắt, kèm lý do bằng JSON; kết quả báo qua Telegram.
- Phân luồng theo mục tiêu tối ưu của campaign (tin nhắn, chuyển đổi web, và trường hợp chuyển đổi nhưng đích là tin nhắn).
- Tên campaign phải theo quy tắc chứa mã sản phẩm để tách ra và đối chiếu **doanh thu thực tế** từ một sheet người dùng tự đổ số từ phần mềm bán hàng theo ngày; AI nhận thêm dữ liệu các campaign cùng sản phẩm qua một công cụ gọi webhook.
- Prompt của AI theo ma trận quyết định ba bước: chưa đủ chi tiêu thì giữ nguyên, kiểm tra CPA chính theo dung sai, rồi cân nhắc dữ liệu phụ. Điều kiện sử dụng: biết n8n, có host n8n, đặt token chạy bằng nick có quyền admin tài khoản quảng cáo để thao tác tắt thật. Các node tắt campaign nên để vô hiệu khi đang thử và chỉ bật sau khi test.
- Lỗi thường gặp khi test: báo thiếu dữ liệu item ghép cặp; sửa bằng cách đổi cách tham chiếu `item` thành `first()` như chính thông báo lỗi gợi ý.

## Các nguồn nói khác nhau / đã lỗi thời

| Chủ đề | Giảng viên nói | Khuyến nghị hiện tại |
|---|---|---|
| Biến trong công thức rate limit | "Số campaign đang hoạt động" | Tài liệu Meta: số **quảng cáo (ads)** đang hoạt động trên mỗi tài khoản ([rate limiting](https://developers.facebook.com/docs/graph-api/overview/rate-limiting)) |
| Quota bản thương mại 12.000 / bản dev 60.000 | Số liệu nhắc miệng | Không có trong tài liệu; quyền nâng cao có công thức khác ("190000 + 400 × số ads đang hoạt động"). Ứng dụng mới ở bậc development, xin quyền cao hơn qua App Review ([authorization](https://developers.facebook.com/docs/marketing-api/overview/authorization)) |
| Giãn cách tối thiểu 6 giây | "min 6s một lần gọi" | Không có trong tài liệu; giới hạn còn phụ thuộc thời gian CPU, xem header `X-Business-Use-Case` |
| Hạn token | Hết hạn ~2 tháng, hết hạn truy cập dữ liệu ~3 tháng | Token dài hạn khoảng 60 ngày; quyền `ads_read`, `ads_management`, `business_management` không bị hết hạn truy cập dữ liệu 90 ngày ([access tokens](https://developers.facebook.com/docs/facebook-login/guides/access-tokens/get-long-lived), [data access](https://developers.facebook.com/docs/facebook-login/auth-vs-data)) |
| Token "chỉ 3 quyền, không phải token cá nhân" | Giải thích để học viên yên tâm | Trình gỡ lỗi hiện loại User và 5 phạm vi gồm `business_management` và `public_profile`; vẫn là token người dùng. System User qua Business Manager bền hơn và không phụ thuộc nick cá nhân |
| Tên bậc quyền | Standard / Advanced Access | Tài liệu Meta cập nhật 5/2026: đổi tên thành Limited Access / Full Access; ngưỡng lên Full giảm còn 500 lời gọi trong 15 ngày |
| `balance` của tài khoản | "Đã chi trong kỳ thanh toán" | Theo Meta, `balance` là số tiền hóa đơn đang nợ; `amount_spent` mới là mức đã tiêu so với `spend_cap` ([ad account](https://developers.facebook.com/docs/marketing-api/reference/ad-account)) |
| Gói n8n Cloud Starter | Chỉ chạy 5 workflow, 2.500 lượt | Giá và 2.500 lượt còn đúng, nhưng giới hạn 5 workflow đã bỏ; 5 nay là số lượt chạy đồng thời, và mỗi lượt tối đa 5 phút ([n8n pricing](https://n8n.io/pricing/)) |
| Giá Supermetrics | Starter 29 USD, 3 nguồn | Hiện cao hơn và ít nguồn hơn ([Supermetrics pricing](https://supermetrics.com/pricing)) |
| Tham số URL trong template AI | `date=today`, `date_start=today` | Insights chỉ có `date_preset`, `time_range(s)`, `time_increment`; hai tham số này không có tác dụng. Phiên bản Graph API trong URL cũ (v20); nên dùng phiên bản mới và kiểm tra changelog |
| Cung cấp n8n cho người khác | Bán tài khoản chạy trên host riêng, "không giới hạn workflow" | Sustainable Use License chỉ cho dùng nội bộ hoặc miễn phí phi thương mại; cung cấp thu phí có thể trái điều khoản ([license](https://github.com/n8n-io/n8n/blob/master/LICENSE.md)) |
| "Nick via" cầm tài khoản quảng cáo | Chia sẻ về một nick via | Rủi ro vi phạm điều khoản tài khoản; an toàn hơn là chia sẻ qua Business Manager cho tài khoản thật hoặc System User |
| Webhook không xác thực | Authentication: None, path tự đặt | Ai biết URL đều gọi được; n8n hỗ trợ Header/Basic/JWT và danh sách IP cho phép |

## Gợi ý góc viết blog

- "Làm báo cáo Facebook Ads tự động bằng Google Sheet mà không cần phần mềm trả phí" — MOFU, góc cấu trúc 4 tầng dữ liệu (tài khoản, campaign, adset, ad), các chỉ số nên theo dõi, và giới hạn API cần biết. Không đưa file/template của khóa.
- "Token Marketing API: lấy ở đâu, hết hạn khi nào, vì sao nên dùng System User" — MOFU, nhấn mạnh bảo mật và các khác biệt so với hướng dẫn cũ.
- "AI có nên tự tắt quảng cáo của bạn? Ngưỡng CPA, dung sai và những lúc phải để người quyết" — MOFU/BOFU, góc rủi ro: dữ liệu doanh thu từ nguồn bán hàng, độ trễ số liệu, thời gian học của chiến dịch.
- "Tự host n8n hay trả Supermetrics: bài toán chi phí cho agency nhiều tài khoản" — BOFU, dùng số liệu mới của trang giá chính thức thay vì số trong bài giảng.

## Liên quan

- [n8n cơ bản](../../../ai/topics/n8n/n8n-co-ban.md)
- [Thiết kế và vận hành workflow](../../../ai/topics/n8n/thiet-ke-va-van-hanh-workflow.md)
- [AI trong workflow](../../../ai/topics/ai-api/ai-trong-workflow.md)
- [Mẹo vận hành chiến dịch](meo-van-hanh-chien-dich.md)
- [Dataset và CAPI cơ bản](../dataset-capi/dataset-va-capi-co-ban.md)

## Nguồn

| Note | Vai trò |
|---|---|
| [DMT — Bài 42: kéo dữ liệu Facebook Ads về Google Sheet](../../sources/dmt-automation-va-ai-nang-cao/notes/bai-42-gioi-thieu-ve-keo-du-lieu-facebook-ads-ve-google-sheet.md) | gốc |
| [DMT — Bài 43: lấy token Facebook với API tiếp thị](../../sources/dmt-automation-va-ai-nang-cao/notes/bai-43-huong-dan-lay-token-facebook-voi-api-tiep-thi.md) | gốc |
| [DMT — Bài 44: setup template Google Sheet](../../sources/dmt-automation-va-ai-nang-cao/notes/bai-44-huong-dan-setup-template-google-sheet.md) | gốc |
| [DMT — Bài 45: import workflow cho Google Sheet](../../sources/dmt-automation-va-ai-nang-cao/notes/bai-45-import-workflow-cho-google-sheet.md) | gốc |
| [DMT — Bài 46: setup workflow kéo dữ liệu Fb Ads](../../sources/dmt-automation-va-ai-nang-cao/notes/bai-46-huong-dan-setup-workflow-keo-du-lieu-fb-ads-cho-google-sheet.md) | gốc |
| [DMT — Bài 47: cài đặt tự động kéo dữ liệu](../../sources/dmt-automation-va-ai-nang-cao/notes/bai-47-cai-dat-tu-dong-keo-du-lieu-fb-ads-cho-google-sheet.md) | gốc |
| [DMT — Bài 48: đẩy thêm dữ liệu cần thiết](../../sources/dmt-automation-va-ai-nang-cao/notes/bai-48-huong-dan-day-them-du-lieu-can-thiet-ve-google-sheet.md) | bổ sung |
| [DMT — Bài 49: kéo số lượng lớn TKQC](../../sources/dmt-automation-va-ai-nang-cao/notes/bai-49-trong-truong-hop-can-keo-so-luong-lon-tkqc.md) | bổ sung |
| [DMT — Bài 50: kéo ngưỡng chi tiêu TKQC](../../sources/dmt-automation-va-ai-nang-cao/notes/bai-50-huong-dan-keo-nguong-chi-tieu-tkqc-ve-google-sheet.md) | bổ sung |
| [FB Ads AI — chữ trên trang bài học](../../sources/facebook-ads-ai-quan-ly-chien-dich/notes/00-trang-bai-hoc.md) | định hướng |
| [FB Ads AI — Bài 1: hướng dẫn sử dụng](../../sources/facebook-ads-ai-quan-ly-chien-dich/notes/bai-01-huong-dan-su-dung.md) | gốc |
