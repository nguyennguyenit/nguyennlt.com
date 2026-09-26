---
title: 'n8n hay Zapier: người không rành kỹ thuật nên chọn công cụ nào?'
description: 'Zapier tính tiền theo từng bước chạy, n8n tính theo lần chạy cả workflow. So sánh cách tính phí, số app, tự host và AI để bạn chọn đúng.'
pubDatetime: 2026-09-25T00:00:00.000Z
category: AI
tags: [n8n, zapier, automation, no-code]
draft: true
featured: false
author: nguyennlt
lang: vi
---

> **Trả lời nhanh:** Nếu bạn không rành kỹ thuật và chỉ cần vài quy trình ngắn, Zapier dễ bắt đầu hơn. Nếu quy trình của bạn nhiều bước, chạy thường xuyên, hoặc bạn muốn dữ liệu nằm trên server của mình, n8n rẻ hơn rõ rệt nhưng bạn phải tự vận hành. Khác biệt lớn nhất không nằm ở giao diện mà ở cách tính tiền: Zapier tính theo từng bước chạy, n8n tính theo lần chạy cả workflow.

Ví dụ minh họa một việc rất đời: có đơn mới từ form, bạn muốn lưu đơn vào Google Sheet, gửi khách một tin xác nhận, rồi ghi lại một dòng log cho mình. Một trigger và ba hành động. Zapier đếm ba hành động đó thành ba lần tính tiền, còn n8n đếm cả chuỗi thành một lần chạy. Cùng một việc, hai tờ hoá đơn khác nhau.

Cái nhầm này thường đắt hơn bạn tưởng. Chọn vì thấy dễ dùng, rồi vài tháng sau mới phát hiện hoá đơn leo theo số bước; hoặc chọn bản tự host cho rẻ, rồi nhận ra không ai trong nhà rảnh để cập nhật, sao lưu và sửa lúc workflow chết lúc 11 giờ đêm. Kiểu nhầm nào cũng trả bằng tiền hoặc bằng thời gian.

Bài này không xếp hạng ai nhất. Mình sẽ đi qua bốn thứ quyết định: cách hai bên tính tiền, bạn có tự dựng được không, chuyện kết nối ứng dụng và ai vận hành khi mọi thứ chạy thật. Bốn phần sau tách từng thứ ra cho dễ soi, để cuối bài bạn tự trả lời được câu n8n hay Zapier hợp với mình.
<!-- IMAGE: n8n-hay-zapier-hero — một đơn hàng nhỏ đi qua bốn bước, rồi cùng việc đó được đếm hai lần: ba task bên Zapier và một execution bên n8n -->

## Hai bên tính tiền khác nhau ở đâu?

Khác biệt lớn nhất giữa hai công cụ này nằm ở một chỗ rất ít người để ý lúc đăng ký: đơn vị bị tính tiền. Mình chia phần này làm ba đoạn, gồm Zapier tính gì, n8n tính gì và một phép tính minh họa bằng số.

### Zapier tính theo task: mỗi bước chạy thành công là một lần

Zapier gọi đơn vị tính tiền của họ là task (mỗi bước chạy thành công). Bước khởi động, tức trigger, không tính tiền. Việc Zapier tự hỏi ứng dụng có gì mới mỗi vài phút, gọi là polling, cũng không tính. Nhưng mỗi hành động chạy xong thì tính một task, kể cả bước nằm trong nhánh xử lý lỗi, theo [cách Zapier đo task](https://help.zapier.com/hc/en-us/articles/8496196837261-How-is-task-usage-measured-in-Zapier). Một tool call qua Zapier MCP (Model Context Protocol) tính hai task.

Gói Free của Zapier cho 100 task mỗi tháng và chỉ ghép được hai bước, nên ai cần ba bốn bước trở lên đều phải lên gói trả phí. Gói Pro tính từ 19,99 USD một tháng khi trả theo năm (29,99 USD nếu trả theo tháng) cho 750 task, bậc 2.000 task là 49 USD một tháng theo năm.

### n8n tính theo execution: cả workflow là một lần chạy

n8n gọi đơn vị của họ là execution (một lần chạy cả workflow). Trang giá của n8n nói thẳng: một execution là một lần chạy toàn bộ workflow, không quan trọng workflow có bao nhiêu bước hay xử lý bao nhiêu dữ liệu. Chuỗi ba bước và chuỗi ba mươi bước tốn như nhau.

Bản cloud của n8n khởi điểm khoảng 20 euro một tháng cho 2.500 execution, kèm không giới hạn số workflow và số người dùng. Bản tự host thì không giới hạn execution, vì bạn trả tiền cho server của mình chứ không trả cho số lần chạy.

### Ví dụ minh họa: shop nhỏ 20 đơn mỗi ngày

Lấy lại ví dụ ở đầu bài cho dễ hình dung: shop nhận 20 đơn mỗi ngày từ form, mỗi đơn chạy qua một trigger và ba hành động, một tháng tính 30 ngày là 600 đơn.

| Cách đếm | Zapier | n8n |
| --- | --- | --- |
| Một đơn | 3 task | 1 execution |
| 600 đơn mỗi tháng | 1.800 task | 600 execution |
| Nằm ở đâu trong bảng giá | Bậc 2.000 task, 49 USD một tháng theo năm | Gói khởi điểm 2.500 execution, khoảng 20 euro một tháng |

Con số trên là số học, không phải hoá đơn thật của bạn. Bảng giá đổi theo thời gian và theo gói, nên hãy mở [trang giá Zapier](https://zapier.com/pricing) và [trang giá n8n](https://n8n.io/pricing/) trước khi trả tiền. Điều đáng nhớ là hướng của phép tính: workflow càng nhiều bước, khoảng cách càng rộng.

Mấy bài so sánh tiếng Việt hay hứa rẻ hơn mười lần. Con số đó chỉ đúng khi bạn so bản tự host của n8n với một gói Zapier đắt, còn so hai bản cloud với nhau thì khoảng cách hẹp hơn nhiều. Chênh lệch thật phụ thuộc vào số bước trong workflow của bạn, chứ không phụ thuộc vào việc công cụ nào đang được quảng cáo mạnh hơn.

<!-- IMAGE: n8n-hay-zapier-task-vs-execution — cùng một workflow bốn bước được đếm hai kiểu: ba lần tính bên Zapier, một lần tính bên n8n -->

## Người không rành kỹ thuật làm được gì trên mỗi bên?

Zapier dễ hơn. Đó là lý do chính đáng để trả tiền cho họ. Giao diện là biểu mẫu: chọn ứng dụng, chọn sự kiện khởi động, chọn hành động, điền vài trường, xong. Cái khó duy nhất là bạn phải nhớ bản Free chỉ cho hai bước, nên muốn nối ba bốn bước trở lên là đã ở gói trả phí.

n8n là một bàn vẽ node (khối bước trong workflow). Bạn kéo từng khối ra và nối dây, nhìn được dữ liệu đi qua từng khối. Người mới vẫn dựng được workflow cơ bản, nhưng khi một khối báo lỗi thì bạn phải đọc được JSON, hiểu dữ liệu đang nằm ở đâu và sửa đúng chỗ. Không có chuyện kéo thả xong là mọi thứ tự đúng.

Ranh giới thực tế nằm ở một câu hỏi: bạn có ngồi đọc được thông báo lỗi mà một API (Application Programming Interface) trả về và sửa nó không? Nếu câu trả lời là không, Zapier là đường ngắn hơn. Nếu là có, n8n mở ra nhiều thứ hơn với cùng số tiền, đổi lại bạn tự chịu phần vận hành.

## Kết nối ứng dụng: hơn 9.000 so với 2.274 có phải điều quyết định?

Con số tuyệt đối ít quan trọng hơn bạn nghĩ, nhưng nó quan trọng theo một cách rất cụ thể: ứng dụng bạn cần có nằm trong danh sách hay không. Zapier ghi trên trang giá của họ là hơn 9.000 app. Trang integrations của n8n hôm nay hiện [2.274 integration](https://n8n.io/integrations/), trong đó có cả node do cộng đồng viết, còn trang so sánh của chính n8n thì vẫn ghi 1.000+ tích hợp. Hai bên đếm khác nhau, nên đừng so con số, hãy tra tên ứng dụng của bạn trên cả hai.

Khi ứng dụng không có sẵn, cả hai đều có đường vòng là gọi thẳng API hoặc dùng webhook. Khác nhau ở giá của đường vòng đó. Với n8n, webhook là node lõi dùng được ở mọi gói. Với Zapier, kết nối qua webhook chỉ có từ gói Pro trở lên, tức bạn phải trả tiền để được tự nối.

Còn chuyện công cụ Việt Nam thì mình nói thẳng cho bạn khỏi mất một buổi chiều: Zalo OA không có tích hợp chính thức trên cả hai bên. Tài liệu của n8n không có trang node Zalo nào, danh mục app của Zapier cũng không có trang Zalo OA. Người ta vẫn nối được bằng cách tự gọi API của Zalo trong workflow, hoặc cài node cộng đồng do người Việt viết, nhưng đó là việc bạn phải tự làm. Vài bài so sánh tiếng Việt nói n8n có sẵn Zalo, MISA hay KiotViet; theo tài liệu chính thức của n8n thì không phải vậy.

<!-- IMAGE: n8n-hay-zapier-duong-vong — khi không có tích hợp sẵn, ba đường đi tiếp: app có sẵn trong danh mục, node cộng đồng, hoặc tự gọi API và webhook -->

## Tự host: khi nào bạn thật sự muốn tự vận hành?

Chỉ khi có một người chịu trách nhiệm cho cái server đó. Bản tự host của n8n miễn phí phần mềm, cài bằng Docker hoặc npm trên một VPS và chạy không giới hạn execution. Đổi lại, bạn nhận hết phần còn lại: cài đặt, cập nhật phiên bản, sao lưu, giám sát và bảo mật. [Tài liệu cloud hay tự host của n8n](https://docs.n8n.io/choose-how-to-use-n8n) ghi rõ bản Community là miễn phí, còn mấy thứ như SSO (Single Sign-On), environments hay version control bằng Git thì nằm ở gói trả phí.

Một chi tiết hay bị nói sai: n8n không phải phần mềm mã nguồn mở theo định nghĩa của tổ chức Open Source Initiative. n8n dùng giấy phép Sustainable Use License, tức mã nguồn mở cho người đọc nhưng có ràng buộc thương mại, ví dụ bạn không được lấy nó ra bán như một dịch vụ cho người khác. Bạn xem [trang giấy phép của n8n](https://docs.n8n.io/n8n-community-license) để đọc bản gốc.

Zapier đi hướng ngược lại: không có bản tự host, bạn dùng trên hạ tầng của họ. Đổi lại họ gánh phần vận hành; Zapier nói họ có các chứng nhận như SOC 2 Type II, cùng mấy quyền quản trị như SSO, audit log hay phân quyền theo vai trò từ gói Team. Nếu workflow của bạn chạm vào tiền hoặc dữ liệu khách, phần quyền và ranh giới này quan trọng hơn vài đô mỗi tháng; bài [Security cho AI Agent](/ai/security-cho-ai-agent) đi sâu vào chuyện cấp quyền, prompt injection và sandbox.

Thời gian thực tế để tự vận hành một instance thì mình chưa đo được, nên chỗ này để trống thay vì đoán: [CẦN NGUYÊN BỔ SUNG].

<!-- IMAGE: n8n-hay-zapier-ai-van-hanh — cùng một workflow, phần việc được chia hai kiểu: Zapier gánh hạ tầng, cập nhật và bảo mật; bản tự host để hết phần đó cho bạn -->

## Câu hỏi thường gặp

Ba câu dưới đây là phần còn lại hay được hỏi nhất sau khi đã hiểu cách tính tiền.

### Chuyển từ Zapier sang n8n mất gì?

Bạn phải dựng lại từng workflow ở bên mới, nối lại tài khoản, rồi chạy thử bằng tay. Không có nút chuyển đổi một chiều. Chính Zapier cũng thừa nhận trong bài so sánh của họ rằng workflow bên n8n có dùng code hoặc gọi API riêng sẽ cần dựng lại nhiều. Vì vậy hãy chọn như thể bạn sẽ ở lại vài năm, đừng chọn theo cảm hứng của tuần này.

### n8n hay Zapier cho AI agent?

Cả hai đều nhét được AI vào workflow, nhưng cách tính tiền lại lộ ra khác biệt. Với Zapier, bước AI tính theo bậc model; một tool call qua Zapier MCP ăn hai task. Với n8n, workflow có thêm vài bước AI vẫn là một execution. n8n có node AI Agent, node MCP Server Trigger để biến workflow thành công cụ cho các AI client và chạy được model nội bộ qua Ollama. Nếu bạn chưa chắc mình cần agent hay chỉ cần một quy trình cố định, đọc [AI Agent khác chatbot ở điểm nào](/ai/ai-agent-khac-chatbot-o-diem-nao) trước khi trả tiền cho bên nào.

### Cả hai có bản miễn phí không?

Zapier có gói Free vĩnh viễn, nhưng chỉ 100 task mỗi tháng và hai bước. n8n Cloud không có gói miễn phí, chỉ có 14 ngày dùng thử với 1.000 execution; hết hạn thì workspace bị xoá và bạn có 90 ngày để tải workflow về. Bản miễn phí thật của n8n là bản tự host. Cái giá của nó là công vận hành.

## Chốt lại: chọn theo tiêu chí nào?

Tiêu chí gọn nhất là hai câu hỏi. Thứ nhất, workflow của bạn có bao nhiêu bước và chạy thường xuyên cỡ nào. Thứ hai, ai sẽ là người sửa khi nó lỗi. Quy trình ngắn, người dựng không rành kỹ thuật, không ai muốn chạm vào server: chọn Zapier và trả thêm cho phần được gánh. Quy trình dài, chạy mỗi ngày, có người đọc được lỗi API và chấp nhận tự vận hành: chọn n8n, tiền ít hơn rõ khi số bước tăng.

Quay lại shop nhỏ 20 đơn mỗi ngày ở đầu bài. Nếu chỉ một người làm marketing kiêm hết và không ai đọc log, Zapier là lựa chọn ít rủi ro hơn dù hoá đơn cao hơn. Cùng shop đó, nếu có người quản được VPS và workflow sẽ mọc thêm nhánh, gửi thêm tin, nối thêm hệ thống, n8n trả ít hơn cho cùng khối lượng.

Việc nên làm tiếp theo không phải đọc thêm mười bài so sánh, mà là đếm số bước trong workflow thật của bạn rồi tính bằng số trên hai trang giá. Nếu bạn muốn hiểu thêm cách AI agent dùng công cụ và vì sao cần một lớp vận hành phía sau, hai bài [Vì sao AI Agent cần một platform](/ai/vi-sao-ai-agent-can-platform-thay-vi-prompt) và [Agent Loop là gì](/ai/agent-loop-la-gi) là chỗ đọc tiếp.
