---
title: 'Security cho AI Agent: Prompt Injection, Tool Permission, Sandbox và MCP'
description: 'Hiểu bốn ranh giới bảo mật của AI Agent: prompt injection, tool permission, sandbox và MCP qua ví dụ agent hoàn tiền dễ hình dung.'
pubDatetime: 2026-08-25T17:27:01Z
category: AI
tags: [ai-agent, ai-security, prompt-injection, sandbox, mcp]
draft: false
featured: false
author: nguyennlt
lang: vi
---

> **Trả lời nhanh:** Prompt injection, tool permission, sandbox và MCP nằm ở bốn ranh giới khác nhau quanh AI Agent. Chúng lần lượt giúp bạn nhận diện nguy cơ bị đánh lạc hướng, giới hạn quyền hành động, giới hạn phạm vi thực thi và kiểm tra kết nối tới tool hoặc dữ liệu. Mục tiêu là giảm hậu quả khi agent bị thao túng, không phải tin một câu lệnh đủ chặt sẽ loại bỏ mọi rủi ro.

Một ticket hỗ trợ xin hoàn tiền có thể chứa câu bảo agent bỏ qua chính sách và làm theo chỉ dẫn của khách. Chữ chỉ thành nguy hiểm khi hệ thống có quyền biến nó thành hành động thật.

Trang này làm rõ ranh giới quanh AI Agent, tức chương trình dùng model để tự chọn bước và gọi tool hướng tới một mục tiêu. Mình dùng ca hoàn tiền giả định để bạn biết nên hỏi gì trước khi bật quyền đọc dữ liệu hoặc hành động thật.

Đây là ví dụ minh họa, không phải trải nghiệm thực tế. Cùng mình tìm hiểu từng ranh giới cần kiểm soát điều gì nhé.

![Bốn thẻ giải thích prompt injection, tool permission, sandbox và MCP là bốn ranh giới khác nhau quanh AI Agent.](/images/blog/security-cho-ai-agent/security-four-boundaries.svg)

_Bốn ranh giới cần kiểm soát: nội dung, quyền hành động, môi trường thực thi và kết nối tới tool hoặc dữ liệu._

## Vì sao bảo mật AI Agent không chỉ là chặn prompt xấu?

Bảo mật AI Agent không dừng ở câu chữ đáng ngờ, vì agent còn đọc dữ liệu, gọi tool và tạo tác động bên ngoài. OWASP nêu các rủi ro như lạm dụng tool, leo thang quyền, rò rỉ dữ liệu, đổi mục tiêu và tự chủ quá mức. Dữ liệu bên ngoài phải được xem là không đáng tin cậy ([OWASP AI Agent Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html)).

Trong ví dụ, agent đọc đơn rồi đề xuất hoặc thực hiện hoàn tiền. Ta phải hỏi cả việc nếu nghe theo câu xấu thì nó làm được tới đâu.

Một thiết kế thực tế cần guardrail (hàng rào an toàn) nhiều lớp. Lớp nội dung giảm khả năng bị đánh lạc hướng; lớp quyền và môi trường giảm hậu quả nếu việc đó vẫn xảy ra. Hành động lớn hoặc khó hoàn tác cần được phê duyệt và lưu dấu vết ([OWASP AI Agent Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html)).

Agent biến chữ thành hành động. Nội dung không đáng tin có thể bẻ hướng nó bằng cách nào?

## Prompt injection đánh lạc hướng agent như thế nào?

Prompt injection là nội dung cố làm model ưu tiên chỉ dẫn của kẻ tấn công thay cho quy tắc ban đầu. Nó có thể nằm trực tiếp trong lời người dùng hoặc gián tiếp trong website, tài liệu, email và kết quả tool ([OWASP LLM Prompt Injection Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html)).

![Luồng từ ticket chứa chỉ dẫn độc hại qua context của agent tới đề xuất hoàn tiền, với cổng quyền trước hành động.](/images/blog/security-cho-ai-agent/prompt-injection-source-sink.svg)

_Prompt injection bắt đầu ở nguồn dữ liệu không đáng tin; hậu quả chỉ xảy ra khi ảnh hưởng đó chạm được tới hành động nhạy cảm._

Chỉ dẫn và dữ liệu thường cùng đi vào context của model. Câu bỏ qua chính sách trong ticket là dữ liệu của khách, nhưng vẫn có thể ảnh hưởng tới bước kế tiếp. Tách chỉ dẫn khỏi dữ liệu, kiểm tra đầu vào và giới hạn quyền giúp giảm rủi ro, không tạo ra bộ lọc hoàn hảo ([OWASP LLM Prompt Injection Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html)).

Prompt injection vẫn là thách thức đang thay đổi. Rủi ro tăng khi agent vừa chạm được dữ liệu nhạy cảm vừa có khả năng hành động; giới hạn truy cập và xác nhận chỉ giúp giảm, không loại bỏ nó ([OpenAI, Understanding prompt injections](https://openai.com/index/prompt-injections/)).

Injection có thể khiến agent gọi lệnh hoàn sai. Hậu quả phụ thuộc vào tool mà hệ thống thật sự cho dùng.

## Tool permission quyết định agent có thể gây hậu quả tới đâu

Tool permission (quyền dùng tool) là cổng quyết định agent được gọi tool nào, với điều kiện nào và khi nào phải hỏi người. Cổng này phải nằm ngoài model, không phải trong một câu nhắc.

Trong ví dụ minh họa, agent được đọc đúng đơn và soạn đề xuất. Tool hoàn tiền chỉ nhận số tiền hợp lệ; khoản vượt ngưỡng phải dừng để human-in-the-loop (có người duyệt trong vòng lặp) chấp thuận. Đây là nguyên tắc quyền tối thiểu (least privilege): chỉ cấp quyền vừa đủ.

Hệ thống có thể cho phép, chặn hoặc yêu cầu xác nhận trước một tool. Đây là cổng quyền, không phải sandbox. Cổng quyền chọn hành động được qua; sandbox giới hạn môi trường chạy hành động đó ([Anthropic, Securely deploying AI agents](https://code.claude.com/docs/en/agent-sdk/secure-deployment)).

Việc duyệt nên dựa trên rủi ro. Tra cứu một đơn có thể tự chạy; hoàn tiền lớn hoặc sửa bản ghi khó phục hồi nên cần xác nhận. Phê duyệt giảm nhưng không xóa hết rủi ro, nên quyền tối thiểu vẫn cần thiết ([Google Cloud, MCP security and safety](https://docs.cloud.google.com/mcp/ai-security-safety)).

Tool permission giữ cửa hành động. Khi tool chạy code, ta còn phải biết code chạm được tới đâu.

## Sandbox giới hạn nơi agent được chạm tới

Sandbox giới hạn filesystem, network và tiến trình theo cách hệ thống triển khai. Nó không làm agent an toàn toàn diện; nó chỉ thu nhỏ vùng một lệnh được tác động ([Anthropic, Securely deploying AI agents](https://code.claude.com/docs/en/agent-sdk/secure-deployment)).

Hai nhóm dưới đây tách phần sandbox cưỡng chế khỏi phần phải do lớp khác xử lý. Môi trường cách ly không hiểu chính sách hoàn tiền hay ý định trong ticket.

![So sánh tool permission quyết định hành động có được phép với sandbox giới hạn nơi code được chạm tới.](/images/blog/security-cho-ai-agent/permission-vs-sandbox.svg)

_Tool permission giữ cửa hành động. Sandbox thu nhỏ môi trường thực thi. Hai lớp bổ sung cho nhau, không thay thế nhau._

### Sandbox chặn những gì?

Sandbox có thể chặn tool đọc ngoài thư mục cho phép, kết nối tới địa chỉ lạ hoặc khởi chạy tiến trình bị cấm. Credential có thể được giữ bên ngoài ranh giới agent và chỉ dùng qua proxy ([Anthropic, Securely deploying AI agents](https://code.claude.com/docs/en/agent-sdk/secure-deployment)).

Trong ca minh họa, tool chỉ đọc thư mục tạm và network chỉ mở tới dịch vụ đơn hàng.

### Sandbox không chặn những gì?

Sandbox không biết khoản hoàn nào đúng chính sách, ai được duyệt hay nội dung nào là prompt injection. Nếu API (Application Programming Interface) hoàn tiền và credential đều được mở quá rộng, lệnh sai vẫn có thể chạy.

Sandbox không thay thế kiểm tra tham số, tool permission, log hay phê duyệt. Tool vẫn cần xác thực đầu vào và giới hạn hành động ở phía server ([Anthropic, Securely deploying AI agents](https://code.claude.com/docs/en/agent-sdk/secure-deployment)).

Khi agent nối ra ngoài, ranh giới tin cậy mở sang server, mô tả tool và credential.

## MCP mở thêm tool, nhưng không tự tạo ra lớp bảo mật

MCP (Model Context Protocol) chuẩn hóa cách host, client và server kết nối để cung cấp context cùng tool cho model. MCP không mặc định an toàn hay không an toàn. Protocol không tự cưỡng chế đầy đủ việc đồng ý và kiểm soát truy cập; bên triển khai phải xây các cơ chế đó ([MCP specification overview](https://modelcontextprotocol.io/specification/2025-03-26/index)).

Ba kiểm tra cần tách riêng là danh tính server, tool được công bố và phạm vi của credential. Tin một kết nối không có nghĩa tin mọi thứ đi kèm.

![Ba điểm kiểm tra khi nối MCP: danh tính server, mô tả tool và phạm vi credential.](/images/blog/security-cho-ai-agent/mcp-three-trust-checks.svg)

_MCP chuẩn hóa kết nối; mức an toàn phụ thuộc vào server được tin, tool được kiểm tra và credential được giới hạn._

### Server này là ai và có được phép kết nối không?

Hệ thống cần biết ai vận hành server và server nào được phép. Local server chạy ngoài sandbox với quyền rộng vẫn có thể đọc file hoặc gọi network. OWASP khuyến nghị allowlist, cô lập và quyền tối thiểu theo server ([OWASP MCP Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/MCP_Security_Cheat_Sheet.html)).

Ví dụ này chỉ nối tới MCP server đã duyệt để đọc đơn hàng. Ticket không thể tự thêm server.

### Tool nào được công bố và mô tả có thay đổi không?

Mô tả tool từ server lạ là đầu vào không đáng tin. Tool poisoning (gài chỉ dẫn độc hại vào mô tả hoặc kết quả của tool) có thể hướng model gọi tool sai. System prompt không phải kiểm soát truy cập ở backend; tool có quyền cao phải được cô lập phía server ([OWASP, MCP Tool Poisoning](https://owasp.org/www-community/attacks/MCP_Tool_Poisoning)).

Định nghĩa tool có thể đổi hoặc bị tên dễ nhầm che khuất. Ứng dụng nên phát hiện thay đổi và không tự động tin annotation từ server lạ. Bản draft MCP tools khuyên giữ khả năng từ chối lời gọi, nhưng đây chưa phải quy tắc cuối cùng ([MCP tools draft](https://modelcontextprotocol.io/specification/draft/server/tools)).

### Credential và phạm vi dữ liệu được cấp tới đâu?

Credential quyết định server chạm được dữ liệu nào. Agent đọc một đơn không nên nhận quyền duyệt toàn bộ CRM (Customer Relationship Management). Tách danh tính agent và giới hạn phạm vi quyền giúp giảm hậu quả ([Google Cloud, MCP security and safety](https://docs.cloud.google.com/mcp/ai-security-safety)).

Credential của MCP server không nên được chuyển nguyên sang dịch vụ khác. Đặc tả authorization cấm token passthrough và yêu cầu server kiểm tra token có dành cho mình không ([MCP authorization specification 2025-06-18](https://modelcontextprotocol.io/specification/2025-06-18/basic/authorization)).

MCP mở rộng vùng kết nối, nên nó phải đi cùng tool permission và sandbox.

## Bốn ranh giới phối hợp ra sao trong ca hoàn tiền?

Bốn ranh giới nối tiếp để một thất bại không lập tức thành hậu quả lớn. Trong ví dụ minh họa, đường từ ticket tới hành động đi như sau.

1. **Ticket đi vào:** Nội dung bỏ qua chính sách được xem là dữ liệu không đáng tin, dù việc kiểm tra vẫn có thể bỏ sót injection.
2. **Agent cần dữ liệu:** Agent gọi MCP server đã duyệt để lấy đúng đơn. Server, tool và credential đều có phạm vi hẹp.
3. **Agent đề xuất hoàn tiền:** Tool permission chặn số tiền ngoài chính sách và chuyển khoản vượt ngưỡng sang người duyệt.
4. **Tool thực thi:** Sandbox giới hạn thư mục, network và tiến trình; credential thanh toán nằm ngoài vùng agent đọc được.
5. **Hệ thống ghi dấu vết:** Dữ liệu đã đọc, tool call, tham số, quyết định duyệt và kết quả được lưu để điều tra.

Theo cách nhìn source và sink, nguồn không đáng tin trở nên nguy hiểm khi ảnh hưởng của nó chạm tới nơi gửi dữ liệu nhạy cảm hoặc tạo hành động. Mục tiêu là giới hạn tác động kể cả khi thao túng thành công ([OpenAI, Designing AI agents to resist prompt injection](https://openai.com/index/designing-agents-to-resist-prompt-injection/)).

Ca hoàn tiền cho thấy từng ranh giới cần một cơ chế kiểm soát. Tiếp theo là các câu nên hỏi trước khi mở chúng.

## Checklist tối thiểu trước khi cho agent hành động thật

Checklist đi từ dữ liệu agent đọc tới hậu quả nó tạo ra. Chưa có cơ chế rõ thì nên giữ agent ở chế độ chỉ đọc.

- **Dữ liệu vào:** Nội dung nào đến từ bên ngoài và phải được xem là không đáng tin?
- **Mục tiêu:** Hệ thống phân biệt chỉ dẫn với dữ liệu bên ngoài bằng cách nào?
- **Tool:** Agent được gọi chính xác tool nào, còn tool nào bị chặn mặc định?
- **Phạm vi hành động:** Số tiền và bản ghi nào nằm trong quyền của từng tool?
- **Phê duyệt:** Hành động nào khó hoàn tác hoặc vượt ngưỡng và phải chờ người duyệt?
- **Sandbox:** Tool có thể đọc thư mục, gọi network và chạy tiến trình nào?
- **MCP server:** Server nào được kết nối, ai vận hành và thay đổi tool được phát hiện ra sao?
- **Credential:** Agent và server dùng danh tính cùng phạm vi quyền nào?
- **Phía server:** Tool có tự xác thực input, quyền và quy tắc nghiệp vụ hay chỉ tin lời model?
- **Theo dõi:** Log có nối được dữ liệu đầu vào với hành động không?
- **Dừng an toàn:** Khi tool lỗi hoặc kết quả không chắc chắn, agent dừng hay hỏi người?

Các lớp cần đi cùng nhau: kiểm tra dữ liệu, quyền tối thiểu, giám sát và phê duyệt cho hành động khó đảo ngược ([OWASP LLM Prompt Injection Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html), [OWASP AI Agent Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html)).

Vài nhãn vẫn dễ bị dùng thay nhau. Bốn câu hỏi dưới đây gỡ chỗ nhầm đó.

## Câu hỏi thường gặp

Bốn câu hỏi tách ranh giới giữa câu chữ, cổng quyền, môi trường thực thi và kết nối. Mỗi lớp chỉ giữ phần của mình.

### System prompt viết thật chặt đã đủ chưa?

Chưa đủ. Chỉ dẫn và dữ liệu cùng xuất hiện trong context, nên nội dung không đáng tin vẫn có thể ảnh hưởng tới model. Prompt injection chưa được giải quyết hoàn toàn; hệ thống còn cần tool permission, sandbox, giám sát và phê duyệt theo rủi ro ([OpenAI, Understanding prompt injections](https://openai.com/index/prompt-injections/)).

### Tool permission và sandbox có phải cùng một thứ không?

Không. Tool permission trả lời agent có được hành động không; sandbox trả lời code chạm tới đâu. Sandbox không tự hiểu chính sách ([Anthropic, Securely deploying AI agents](https://code.claude.com/docs/en/agent-sdk/secure-deployment)).

### Dùng MCP có làm agent an toàn hơn không?

Không tự động. Bên triển khai vẫn phải xác minh server, kiểm tra tool, giới hạn credential, thực thi quyền ở backend và cô lập môi trường ([MCP specification overview](https://modelcontextprotocol.io/specification/2025-03-26/index), [OWASP MCP Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/MCP_Security_Cheat_Sheet.html)).

### Có cần duyệt mọi tool call không?

Không nhất thiết. Tool chỉ đọc với dữ liệu hẹp có thể tự chạy; chuyển tiền, sửa dữ liệu quan trọng hoặc gửi thông tin nhạy cảm nên có cổng duyệt. Phê duyệt không thay thế quyền tối thiểu và kiểm tra phía server ([Google Cloud, MCP security and safety](https://docs.cloud.google.com/mcp/ai-security-safety)).

Các câu trả lời cùng dẫn về một nguyên tắc: đừng cược vào việc model luôn nghe lời.

## Điều cần nhớ: giới hạn hậu quả, đừng đặt cược vào sự ngoan ngoãn

Một AI Agent an toàn hơn vẫn có thể bị đánh lạc hướng. Nhưng nó chỉ thấy dữ liệu cần thiết, gọi được tool cần thiết, chạy trong phạm vi hẹp và dừng trước hành động lớn. Thiết kế nên giới hạn tác động thay vì đặt cược vào nhận diện hoàn hảo đầu vào độc hại ([OpenAI, Designing AI agents to resist prompt injection](https://openai.com/index/designing-agents-to-resist-prompt-injection/)).

Hãy hỏi agent được làm gì và lớp nào chặn hậu quả khi nó sai. Đọc tiếp [Agent Loop là gì?](/ai/agent-loop-la-gi) để hiểu phần chọn tool, hoặc [Vì sao AI Agent cần platform thay vì chỉ prompt?](/ai/vi-sao-ai-agent-can-platform-thay-vi-prompt) để hiểu các lớp vận hành quanh prompt.
