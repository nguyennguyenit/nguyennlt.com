---
title: 'Webhook là gì? Cách app tự báo sự kiện, khác API chỗ nào và khi nào bạn chưa cần'
seoTitle: 'Webhook là gì? Cách chạy, khác API và khi nào nên dùng'
description: 'Webhook là cách một app tự gửi dữ liệu tới URL của app khác khi có sự kiện. Bài giải thích cách chạy, khác API chỗ nào và khi nào bạn chưa cần.'
pubDatetime: 2026-12-03T08:00:00.000Z
category: AI
tags: [automation, workflow, n8n, 'AI Automation']
draft: false
featured: false
author: nguyennlt
ogImage: /images/blog/webhook-la-gi/wh-su-kien-tu-bao.webp
lang: vi
---

> **Trả lời nhanh:** Webhook là cách một phần mềm tự gửi dữ liệu tới một địa chỉ web (URL) của phần mềm khác ngay khi có sự kiện bạn đã đăng ký, thường bằng một yêu cầu HTTP (Hypertext Transfer Protocol). Nó khác với việc bạn chủ động gọi API (Application Programming Interface).
> - **Khác gọi API chỗ nào?** API thường do bạn chủ động gọi đi hỏi. Webhook thì bên kia chủ động đẩy tin tới khi có chuyện xảy ra.
> - **Có phải thời gian thực không?** Gần thời điểm sự kiện, không phải đảm bảo tức thì từng mili giây. GitHub gọi là cập nhật near real-time.
> - **Có cần biết code không?** Không bắt buộc nếu bạn nhận webhook bằng n8n hoặc một công cụ tự động hóa. Tự viết địa chỉ nhận thì cần.
> - **Shop nhỏ có nên dùng không?** Nên xem khi bạn cần biết ngay lúc có đơn, có thanh toán hoặc có form mới, thay vì cứ 5 phút hỏi lại một lần.

Cứ làm ads hay bán hàng online là lại gặp ô Webhook URL. Nghe như phải có dân kỹ thuật mới dám dán. Nhiều bài lại gộp webhook với API thành một, rồi bảo bật là xong.

Đọc xong bạn biết webhook là gì, một lần gửi đi gồm những gì, nó khác gọi API và polling ra sao. Bạn cũng biết chỗ nào phải kiểm chữ ký và khi nào chưa cần đến.

Hiểu sai thì dán một URL trần lên internet rồi tin mọi gói tin gửi tới. URL đó là cửa nhận lệnh. Mình sẽ đi từ định nghĩa trước, vì hiểu chuông cửa kêu thế nào rồi thì chuyện chữ ký dễ theo hơn.

## Webhook là gì?

Webhook là cách bạn đăng ký nhận dữ liệu mỗi khi một sự kiện xảy ra trên hệ thống khác. Hệ thống đó tự gửi một yêu cầu HTTP tới URL bạn đưa, kèm dữ liệu về sự kiện. [Tài liệu GitHub](https://docs.github.com/en/webhooks/about-webhooks) viết đúng ý đó: bạn bày tỏ quan tâm một lần lúc tạo webhook, rồi nhận dữ liệu khi sự kiện xảy ra, thay vì cứ gọi API lúc được lúc không để xem đã có gì mới chưa.

![Sơ đồ sketchnote ba khối nối bằng mũi tên: Một sự kiện xảy ra trên hệ thống khác với icon tia chớp, Hệ thống đó tự gửi yêu cầu HTTP với icon phong bì bay, rồi tới URL bạn đưa kèm dữ liệu về sự kiện với icon hộp thư.](/images/blog/webhook-la-gi/wh-su-kien-tu-bao.webp)

_Webhook là cách bạn đăng ký nhận dữ liệu mỗi khi một sự kiện xảy ra trên hệ thống khác._

Nếu cần một hình để nhớ, hãy nghĩ tới chuông cửa. Có khách thì chuông kêu. Bạn không cần ra cổng mỗi 5 phút xem đã có ai không. Hình này chỉ giúp nhớ quan hệ có sự kiện thì bên kia chủ động báo, không mô tả mạng internet chạy bên trong.

Ba thứ luôn đi cùng một webhook:

- **Sự kiện:** Chuyện bạn muốn biết, ví dụ thanh toán thành công, có đơn mới, có người đẩy code.
- **URL nhận (endpoint):** Địa chỉ web công khai của hệ thống bạn, nơi bên kia gửi tin tới.
- **Payload:** Gói dữ liệu mô tả sự kiện, thường là JSON.

Để dễ theo, mình lấy một ví dụ giả định xuyên suốt. Giả sử bạn bán áo online, gọi tạm là shop Áo Mười (tên bịa). Khách thanh toán qua Stripe. Bạn muốn hệ thống tự ghi đã nhận tiền rồi nhắn người bán, không muốn ngồi F5 trang đơn hàng. Webhook là Stripe tự gửi tin tới URL của bạn (hoặc của n8n) khi thanh toán xong.

## Webhook chạy như thế nào?

Luồng đi 4 bước, dù app gửi là GitHub, Stripe hay một sàn bán hàng:

![Sơ đồ sketchnote bốn bước đánh số nối bằng mũi tên: một, bạn đưa URL nhận; hai, bạn chọn sự kiện; ba, bên gửi đẩy yêu cầu HTTP kèm payload; bốn, bên nhận xử lý rồi trả mã 2xx. Mỗi bước là một thẻ pastel có icon đường link, dấu tích, phong bì và dấu tích xanh lá.](/images/blog/webhook-la-gi/wh-bon-buoc.webp)

_Webhook chạy theo 4 bước: đưa URL nhận, chọn sự kiện, bên gửi đẩy yêu cầu HTTP, bên nhận xử lý rồi trả 2xx._

1. **Bạn đưa URL nhận.** Trên Stripe, [endpoint đăng ký phải là URL HTTPS công khai](https://docs.stripe.com/webhooks). Máy chỉ chạy localhost thì Stripe không gửi tới được, trừ khi bạn dùng đường hầm tạm để thử. Stripe dùng webhook cho chuyện bất đồng bộ, ví dụ ngân hàng khách xác nhận thanh toán, khách tranh chấp giao dịch, hoặc thanh toán định kỳ thành công.
2. **Bạn chọn sự kiện.** Một endpoint có thể nhận nhiều loại sự kiện, hoặc mỗi loại một URL, tùy nền tảng.
3. **Khi sự kiện xảy ra, bên gửi đẩy một yêu cầu HTTP** tới URL đó, kèm payload. Stripe gửi sự kiện dạng JSON qua HTTPS. GitHub gửi một HTTP request chứa dữ liệu sự kiện tới URL bạn khai.
4. **Bên nhận xử lý rồi trả lời.** Thường trả mã HTTP 2xx (ví dụ 200) để báo đã nhận. Cùng tài liệu Stripe ở bước 1: endpoint phải trả `2xx` trước logic nặng, lấy ví dụ trả `200` trước khi cập nhật hóa đơn. [GitHub đòi `2xx` trong 10 giây](https://docs.github.com/en/webhooks/using-webhooks/best-practices-for-using-webhooks). Xử lý nghiệp vụ (ghi đơn, gửi Telegram) nên làm sau khi đã kiểm chữ ký và ghi nhận sự kiện.

Theo ví dụ shop Áo Mười: bạn dán URL webhook của n8n vào Stripe, chọn sự kiện thanh toán thành công. Khách trả tiền xong, Stripe gửi payload tới n8n. Workflow nên chạy theo thứ tự: kiểm header `Stripe-Signature`, ghi nhận mã sự kiện (event ID) để khỏi xử lý trùng, trả HTTP 2xx, rồi mới ghi Google Sheets và nhắn Telegram.

Chỗ hay nhầm là tưởng đã gửi nghĩa là đã xử lý xong. Bên gửi chỉ biết bạn đã nhận request. Việc ghi đơn có thành công hay không là việc của hệ thống nhận. Có gửi lại hay không tùy nền tảng. Stripe thử lại tối đa 3 ngày ở live mode, mỗi lần cách xa hơn lần trước. [GitHub không tự gửi lại khi thất bại](https://docs.github.com/en/webhooks/using-webhooks/handling-failed-webhook-deliveries): bạn xem log rồi gửi lại tay, hoặc viết script. Đừng viết logic như thể mỗi sự kiện chỉ tới đúng một lần nếu bạn chưa xử lý trùng. Stripe khuyên theo dõi mã sự kiện để nhận ra lần gửi trùng.

## Webhook khác API và polling chỗ nào?

Khác ở bên nào chủ động và lúc nào dữ liệu được gửi. Cả ba đều có thể dùng HTTP. Việc khác nhau là ai gọi trước.

![Sơ đồ sketchnote ba hàng trả lời câu hỏi ai gọi trước: Gọi API khi cần là hệ thống của bạn hỏi khi bạn cần, Polling hỏi lặp là hệ thống của bạn hỏi theo lịch, còn Webhook là hệ thống có sự kiện tự gửi tới bạn. Mỗi hàng có mũi tên chỉ chiều gọi.](/images/blog/webhook-la-gi/wh-ai-goi-truoc.webp)

_Khác nhau ở bên nào chủ động và lúc nào dữ liệu được gửi: API và polling do bạn hỏi, webhook do bên kia gửi khi có sự kiện._

| Cách | Ai chủ động | Lúc nào chạy | Hợp khi nào |
|---|---|---|---|
| Gọi API khi cần | Hệ thống của bạn | Khi bạn hỏi | Lấy một đơn cụ thể, đối soát tay |
| Polling (hỏi lặp) | Hệ thống của bạn | Theo lịch, ví dụ mỗi phút | Nền tảng không có webhook, việc không gấp |
| Webhook | Hệ thống phát sinh sự kiện | Khi sự kiện xảy ra | Cần biết sớm lúc có thay đổi |

GitHub so sánh webhook với REST API như sau: webhook tốn ít tài nguyên hơn polling, chịu tải tốt hơn khi phải theo dõi nhiều thứ (tránh hết hạn mức gọi API) và cho cập nhật gần thời gian thực vì được kích khi sự kiện xảy ra. Nếu bạn chỉ cần thông tin một lần, hoặc chỉ theo dõi ít tài nguyên và không định mở rộng, gọi API khi cần là đủ.

Polling không sai. Nó chỉ lãng phí nếu bạn hỏi rất thường mà sự kiện thì thưa, hoặc ngược lại: hỏi thưa quá thì biết tin muộn. Webhook gỡ đúng 2 cực đó, với điều kiện URL nhận phải mở được từ internet và bạn phải tin được gói tin tới.

## Làm sao biết tin tới thật sự từ bên gửi?

Bằng chữ ký, không phải bằng cảm giác URL chỉ mình biết. URL webhook nằm trên internet. Ai đoán hoặc rò được địa chỉ đều có thể gửi một payload giả, nếu bạn không kiểm.

[GitHub yêu cầu](https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries) bạn tạo một secret, rồi kiểm chữ ký trên mỗi lần gửi trước khi xử lý. GitHub dùng HMAC-SHA256, gắn kết quả vào header `X-Hub-Signature-256` (luôn bắt đầu bằng `sha256=`). Bạn tính lại hash từ secret và nội dung payload, rồi so với header bằng hàm so sánh an toàn về thời gian, không dùng `==` thường. Không có secret thì header này không xuất hiện.

[Stripe cũng bắt kiểm chữ ký](https://docs.stripe.com/webhooks) trước khi tin bất kỳ trường nào. Họ gửi chữ ký trong header `Stripe-Signature`, dùng signing secret của endpoint (chuỗi bắt đầu bằng `whsec_`). Không kiểm thì kẻ giả mạo có thể gửi sự kiện giả để kích hoạt việc giao hàng, cấp quyền tài khoản hoặc sửa bản ghi. Phải dùng raw body (thân request nguyên bản) để kiểm. Framework nào đụng vào body trước sẽ làm chữ ký lệch.

Hai nền tảng khác header, cùng một ý: đừng tin payload chỉ vì nó tới đúng URL.

Trên n8n, [Webhook node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook) cho phép bắt buộc xác thực: Basic auth, Header auth, JWT, hoặc chỉ user đã đăng nhập n8n. Có thêm IP allowlist. Đó là lớp cửa ở URL nhận. Nó không thay chữ ký của GitHub hay Stripe. Nếu Stripe gửi `Stripe-Signature`, workflow vẫn nên có bước kiểm chữ ký trước khi ghi đơn.

Shop Áo Mười nếu public URL webhook mà không secret, một payload giả `payment_intent.succeeded` cũng đủ để workflow nhắn đã nhận tiền. Chuông cửa kêu chưa chắc là khách. Có khi là trẻ con bấm đùa.

## Webhook trong n8n dùng thế nào?

Dùng Webhook node làm trigger. Node này tạo URL để app khác gửi dữ liệu tới, rồi chạy workflow. Tài liệu n8n nói rõ chỗ này hợp khi dịch vụ bạn cần chưa có trigger riêng.

Hai URL, đừng lẫn:

- **Test URL:** Bấm Listen for test event (hoặc Execute workflow khi workflow chưa publish). Dữ liệu hiện trên canvas để bạn xem. URL thử chỉ sống 120 giây sau khi bạn bật nghe.
- **Production URL:** Chỉ chạy tự động sau khi bạn publish workflow. Dữ liệu không hiện trên editor. Xem ở tab Executions.

[Mỗi request inbound kích hoạt trigger tính 1 execution](https://docs.n8n.io/build/understand-workflows/understand-executions), kể cả body rỗng `{}`. Request lỗi tới mức workflow chưa kịp chạy thì không tính. Execution chạy tay lúc dựng thì không tính vào hạn mức gói trả phí.

Payload tối đa 16MB. Bản tự host đổi được bằng biến `N8N_PAYLOAD_SIZE_MAX`. Node nhận GET, POST, PUT, PATCH, DELETE và HEAD.

Phản hồi về cho bên gửi có thể trả ngay, trả khi node cuối xong, hoặc trả bằng node Respond to Webhook. Cổng thanh toán thường chỉ cần HTTP 2xx nhanh sau khi đã kiểm chữ ký và ghi nhận sự kiện. Việc ghi sheet và nhắn Telegram để chạy tiếp phía sau, đừng bắt Stripe chờ bạn gửi hết tin nhắn.

Mình dùng n8n cho workflow viết bài SEO (Search Engine Optimization), auto care Facebook Ads và phân tích Ads. Webhook là loại trigger mình gặp mỗi khi app bên ngoài có chuyện thì báo, thay vì mình hẹn giờ hỏi lại.

Nếu bạn chưa dựng n8n, đọc [n8n là gì](/ai/n8n-la-gi) trước, vì bài đó giải thích execution, publish và giấy phép. Bài này chỉ lo đúng cửa nhận sự kiện.

## Khi nào bạn chưa cần webhook?

Bạn chưa cần webhook nếu rơi vào ít nhất một trong các trường hợp sau:

- **Sự kiện thưa và không gấp:** Ngày vài đơn, bạn đang xem tay thì polling mỗi 15 phút hoặc mở app đối soát là đủ.
- **Bạn chưa có URL HTTPS công khai:** Stripe không gửi tới máy local. Tự host n8n sau NAT mà chưa mở cổng thì URL production cũng chết.
- **Không ai trực khi URL hỏng:** Webhook im thì bạn tưởng không có đơn. [Error workflow trên n8n](https://docs.n8n.io/flow-logic/error-handling/) chỉ chạy khi một execution đã fail. Request chưa tới máy chủ (URL chết, tên miền không ra, tường lửa chặn) thì n8n không có execution nên error workflow không bắt được. Cần xem cả log gửi của Stripe hay GitHub, không chỉ error workflow.
- **Nền tảng không hỗ trợ webhook:** Lúc đó chỉ còn gọi API hoặc polling.

Ngược lại, webhook đáng dựng khi việc lặp lại, cần biết sớm và app nguồn có sẵn webhook: thanh toán, form, đơn sàn, tin nhắn, CI.

Nếu tin tới rồi bạn lại nhét vào một AI Agent để agent tự hoàn tiền hoặc tự trả lời khách, đó không còn là chuyện webhook. Đó là chuyện agent có tool và quyền. Đọc [Security cho AI Agent](/ai/security-cho-ai-agent) trước khi để agent hành động từ payload không tin cậy.

## Câu hỏi thường gặp

Phần trên đã trả lời câu chính. Dưới đây là vài câu còn lại.

### Webhook có phải API không?

Cả hai đều đi trên HTTP. API thường do bạn gọi đi. Webhook do bên kia gọi tới URL của bạn khi có sự kiện. Đừng hiểu là webhook thay được mọi API. Tra cứu một giao dịch, đối soát, lấy thêm chi tiết: vẫn cần gọi API.

### Payload JSON trông như thế nào?

Tùy nền tảng. Chung một ý: một gói tên-giá trị, ví dụ mã đơn, số tiền, trạng thái. Bạn không cần thuộc hết schema. Cần biết field nào quyết định việc bạn sắp làm và không tin field đó trước khi chữ ký khớp.

### Không trả HTTP 2xx thì sao?

Bên gửi thường hiểu là chưa nhận được. Stripe coi mã khác `2xx` là chưa giao thành công và có thể thử lại. GitHub ghi nhận thất bại nếu bạn trả 4xx/5xx hoặc chậm hơn 10 giây. GitHub không tự gửi lại. Hãy trả 2xx khi đã kiểm chữ ký và ghi nhận sự kiện (kể cả khi xử lý nặng chạy sau). Xử lý trùng theo mã sự kiện nếu nền tảng có gửi.

### Webhook khác MCP (Model Context Protocol) chỗ nào?

[MCP là gì](/ai/mcp-la-gi) là chuẩn để ứng dụng AI nối với tool và dữ liệu. Webhook không phải MCP: webhook đẩy sự kiện nghiệp vụ tới URL, MCP lo cửa tool cho agent. MCP vẫn có thông báo server đẩy (đổi danh sách tool), khác mục đích với webhook thanh toán. Một workflow n8n có thể bắt đầu bằng webhook, rồi phía sau mới gọi AI.

### Dán URL webhook lên nhóm chat được không?

Không. URL nhận cộng với secret (nếu có) là cửa. Ai giữ URL (và bỏ qua chữ ký) có thể gửi payload giả. Coi như mật khẩu.

## Kết luận

Nếu chỉ mang theo vài điều từ bài này, mình nghĩ là 4 điều sau:

- **Webhook là gì:** bên kia tự gửi HTTP tới URL của bạn khi sự kiện xảy ra. Bạn đăng ký một lần, không cần hỏi lặp.
- **Khác API:** API bạn chủ động kéo. Webhook bên kia chủ động đẩy. Polling là kéo theo lịch.
- **Đừng tin URL trần:** GitHub dùng `X-Hub-Signature-256`, Stripe dùng `Stripe-Signature`. Kiểm chữ ký trước khi ghi đơn.
- **Có nên dùng:** hợp khi cần biết sớm và có URL HTTPS. Chưa cần nếu việc thưa, không gấp, hoặc không ai trực lúc URL chết.

Trước khi dán thêm một webhook, bạn trả lời được 2 câu này chưa: sự kiện nào thật sự cần biết ngay và ai kiểm chữ ký trước khi hệ thống tin gói tin đó? Nếu chưa trả lời được thì đừng mở cửa.

Nếu bạn định nhận webhook bằng n8n, đọc [n8n là gì](/ai/n8n-la-gi) để hiểu execution và lúc nào nên publish. Nếu payload đó sẽ đi vào một agent, đọc [AI Agent khác Chatbot ở điểm nào](/ai/ai-agent-khac-chatbot-o-diem-nao).
