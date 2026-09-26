---
title: 'MCP là gì? Model Context Protocol, giải thích cho người mới bắt đầu'
description: 'MCP (Model Context Protocol) là chuẩn mở để ứng dụng AI gọi tool và dữ liệu bên ngoài. Bài này giải thích host, client, server và chỗ thật sự giữ an toàn.'
pubDatetime: 2026-09-25T00:00:00.000Z
category: AI
tags: [mcp, model-context-protocol, ai-agent, tool-calling, giao-thuc-mo]
draft: true
featured: false
author: nguyennlt
lang: vi
---

> **Trả lời nhanh:** MCP (Model Context Protocol) là một chuẩn mở để ứng dụng AI kết nối với dữ liệu và tool bên ngoài theo cùng một cách, thay vì mỗi cặp tự nối riêng. Anthropic công bố nó ngày 25/11/2024; từ tháng 12/2025 nó thuộc Agentic AI Foundation trong Linux Foundation. MCP không phải một model, cũng không phải một ứng dụng cài vào là chạy hay một lớp bảo mật tự động.

Minh họa một buổi sáng của một shop quần áo online. Có ba đơn giao trễ: chị chủ shop mở Google Sheet tìm mã đơn, mở Slack đọc tin nhắn khách, rồi gõ tay từng tin xin lỗi. Chị muốn con trợ lý AI trên máy làm hộ phần đó, từ đọc đơn tới soạn sẵn nội dung để chị duyệt. Nghe đơn giản, cho tới lúc hỏi con trợ lý lấy dữ liệu từ đâu.

Cách hiểu sai cũng nằm ngay đó: nghe MCP rồi tưởng nó là một trợ lý AI mới, một chợ plug-in cài vào là xong, hoặc một lớp bảo mật tự động. Hiểu sai kiểu này dẫn tới hai việc tốn tiền, đi mua một thứ không tồn tại và cắm quyền cho agent trong khi không biết ai đang giữ quyền. Mình sẽ tách dây nối đó ra từng phần để bạn thấy nó nằm ở đâu trong buổi sáng của chị chủ shop, rồi chỉ đúng chỗ giữ an toàn.
<!-- IMAGE: mcp-la-gi-rep — ảnh mở bài: ba ứng dụng AI cắm vào một chuẩn MCP chung, rồi toả ra file, cơ sở dữ liệu và dịch vụ web -->

## MCP là gì?

MCP là chuẩn mở để ứng dụng AI kết nối với dữ liệu và tool bên ngoài. Bạn có thể hình dung nó như cổng USB-C cho ứng dụng AI: đầu cắm cố định, hai bên tự tuân theo một khuôn chung. Hình này để bạn hiểu quan hệ, không phải bản đặc tả, vì chuẩn nối không nói thiết bị làm gì, MCP cũng không quyết định agent phải làm gì ([tài liệu MCP](https://modelcontextprotocol.io/docs/2026-07-28/getting-started/intro)).

Về phần kỹ thuật, MCP quy định hai bên nói chuyện bằng JSON-RPC 2.0, mỗi yêu cầu mang theo phiên bản giao thức và khả năng của bên gửi. Nhờ vậy bên nhận xử lý từng yêu cầu độc lập, không cần nhớ phiên trước ([bản đặc tả 2026-07-28](https://modelcontextprotocol.io/specification/2026-07-28)). Bên cung cấp dữ liệu gọi là server, bên dùng là ứng dụng AI bạn đang mở.

Ba hiểu nhầm hay gặp:

- MCP không phải một model. Nó không trả lời câu hỏi nào, chỉ lo phần nối.
- MCP không phải một ứng dụng cài vào là chạy. Bạn chọn ứng dụng AI đã hỗ trợ MCP, rồi nối vào server có sẵn hoặc tự dựng một cái.
- MCP không tự bảo vệ bạn. Bản đặc tả nói giao thức không ép được các nguyên tắc an toàn ở tầng của nó, phần xin phép nằm ở ứng dụng.

## Vì sao MCP ra đời?

Nếu mỗi ứng dụng AI phải tự nối vào từng dịch vụ qua API (Application Programming Interface), số mối nối bằng số ứng dụng nhân số dịch vụ. Buổi sáng của chị chủ shop cần ba nguồn: Google Sheet để đọc đơn, Slack để đọc tin nhắn khách, email để nháp thư trả lời. Ba nguồn nghĩa là ba kiểu đăng nhập, ba cách xử lý lỗi; hôm nào đổi sang trợ lý khác thì làm lại từ đầu.

Cách cũ còn một lối tắt hấp dẫn nhưng chóng mặt: nhồi hết dữ liệu vào prompt. Cách này chạm trần rất nhanh, vì [context window](/ai/memory-trong-ai-agent-context-window) chỉ là chỗ model nhìn trong một lần gọi, còn dữ liệu của shop thì đổi mỗi giờ.

Có một khuôn chung, việc phải làm tụt từ mỗi ứng dụng nhân mỗi dịch vụ xuống còn mỗi bên một lần: ứng dụng học khuôn, dịch vụ tự công bố khả năng theo khuôn. Cách đếm này là cách mình gói lại cho dễ nhớ, còn lý do gốc thì [thông báo của Anthropic](https://www.anthropic.com/news/model-context-protocol) nói gọn hơn: thay vì mỗi nguồn dữ liệu một mối nối riêng, lập trình viên viết một lần theo chuẩn chung. MCP lấy cảm hứng từ Language Server Protocol, chuẩn từng làm việc tương tự cho các trình soạn code ([bản đặc tả](https://modelcontextprotocol.io/specification/2026-07-28)).
<!-- IMAGE: mcp-la-gi-nxm — so sánh trước và sau: bên trái ba ứng dụng AI nối chằng chịt vào Google Sheet, Slack và email của shop, bên phải cả ba đi qua một chuẩn chung rồi mới toả ra ba dịch vụ đó -->

MCP không xoá công việc kỹ thuật, nó đổi chỗ công việc đó. Ai viết server vẫn phải hiểu dịch vụ, xử lý đăng nhập, đặt giới hạn quyền. Phần được lợi là mối nối dùng lại được cho nhiều ứng dụng AI; người đến sau không phải đoán cách nối.

## MCP hoạt động như thế nào?

Một kết nối MCP có ba vai: ứng dụng AI bạn đang mở, phần nối nằm bên trong ứng dụng đó và chương trình giữ dữ liệu. Ba vai này nằm trên cùng một dây nối, nên tách ra sẽ thấy rõ ai đang giữ quyền. Phần ứng dụng bao quanh model còn có tên riêng là [lớp bọc quanh model](/ai/harness-engineering-la-gi).

### Host: ứng dụng AI bạn đang mở

Host (ứng dụng AI bạn đang mở) là thứ bạn nhìn thấy trên màn hình: Claude, ChatGPT, Visual Studio Code, Cursor. Host giữ danh sách server đã nối, hỏi bạn có cho phép hay không và quyết định lúc nào đưa kết quả cho model đọc. Trong buổi sáng kia, host chính là con trợ lý AI chị chủ shop mở trên máy.

### Client: phần nối nằm bên trong host

Client (phần nối bên trong host) giữ liên lạc với đúng một server. Host nối ba server thì có ba client, mỗi client một đường riêng, không dùng chung. Cách chia này giải thích vì sao bạn có thể tắt một server mà hai cái còn lại vẫn chạy bình thường.

### Server: chương trình giữ dữ liệu và tool

Server (chương trình giữ dữ liệu và tool) là nơi thật sự đọc Google Sheet hay gửi thư. Server có thể chạy ngay trên máy bạn để đọc file, hoặc chạy trên nền tảng của dịch vụ rồi nối vào qua mạng. Ví dụ, server file trong bộ server mẫu chạy trên máy bạn, còn server của Sentry chạy trên nền tảng Sentry ([kiến trúc MCP](https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture)).
<!-- IMAGE: mcp-la-gi-host-client-server — ba khối nối tiếp: host chứa nhiều client, mỗi client một đường riêng tới một server, một server chạy trên máy và một server chạy trên mạng -->

Ba vai này cũng trả lời một câu hay bị hỏi: MCP không nằm trong model. Model vẫn chỉ sinh văn bản, còn ai gọi tool thì do host quyết.

## Server đưa gì cho agent?

Một server công bố ba loại nội dung, cộng thêm một chiều ngược lại để nó hỏi bạn giữa chừng. Phân biệt được ba loại này, bạn đọc bảng cấu hình MCP của bất kỳ công cụ nào mà không bị lẫn.

### Tool: việc agent gọi được

Tool là một việc cụ thể mà agent xin gọi, ví dụ đọc một dòng trong Sheet, gửi một thư nháp, tra mã đơn. Mỗi tool có tên, mô tả và danh sách tham số. Agent không tự biết có gì để gọi, nó xin danh sách bằng một yêu cầu tên là `tools/list`, rồi mới chọn ([kiến trúc MCP](https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture)).

Chỗ này cũng là chỗ dễ sập bẫy: bản đặc tả nhắc rằng mô tả của tool phải coi là dữ liệu không đáng tin, trừ khi server đó đáng tin. Kẻ xấu có thể viết mô tả để dụ agent làm việc khác ([security best practices của MCP](https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices)).

### Resource: nội dung agent đọc được

Resource là dữ liệu để đọc, không phải hành động: nội dung một tệp, một bản ghi, một đoạn lịch sử. Khác biệt với tool nằm ở chỗ ai khởi xướng. Tool là việc agent chủ động gọi, resource thường là thứ host đưa vào ngữ cảnh khi cần.

### Prompt: mẫu câu có sẵn

Prompt trong MCP không phải câu bạn gõ mỗi ngày, mà là mẫu do server đưa ra để việc gõ bớt mò. Ví dụ server của shop cung cấp mẫu xin lỗi khách vì giao trễ, kèm chỗ trống điền mã đơn và lý do. Host hiện mẫu đó cho bạn chọn, thay vì bạn phải nhớ câu cú.

### Elicitation: server hỏi lại bạn giữa chừng

Elicitation (server hỏi lại bạn giữa chừng) là chiều ngược lại, dùng khi server cần bạn xác nhận trước khi làm việc có hậu quả. Ví dụ trợ lý chuẩn bị gửi tin xin lỗi cho ba khách và hỏi bạn duyệt. Bản gần đây làm việc này bằng cách trả yêu cầu về cho host rồi gọi lại, nên không cần giữ đường nối mở suốt phiên ([bản đặc tả](https://modelcontextprotocol.io/specification/2026-07-28)).
<!-- IMAGE: mcp-la-gi-primitives — ba ngăn kéo có nhãn tool, resource và prompt: ngăn tool ghi việc đọc Sheet hay gửi thư nháp, ngăn prompt ghi mẫu xin lỗi khách, kèm một mũi tên đi ngược từ server về phía người dùng ghi elicitation -->

## MCP khác API truyền thống ở đâu?

API là hợp đồng giữa hai chương trình: bên gọi biết trước đường dẫn, tham số và cách xác thực. MCP không thay API, nó là lớp trên: phần lớn server MCP vẫn gọi API hay cơ sở dữ liệu phía sau, chỉ khác là phía trước nói một khuôn chung ([kiến trúc MCP](https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture)).

| Tiêu chí | MCP | API truyền thống |
| --- | --- | --- |
| Ai viết mối nối | Mỗi bên viết theo một khuôn, dùng lại cho nhiều ứng dụng AI | Mỗi cặp tự viết, tự bảo trì |
| Khám phá khả năng | Agent xin danh sách tool rồi tự chọn | Phải biết trước đường dẫn và tham số |
| Đơn vị công bố | Server công bố tool, resource, prompt | Từng điểm cuối riêng lẻ |
| Hợp nhất khi nào | Nhiều ứng dụng AI cùng dùng chung một nhóm công cụ | Luồng cố định, ít thay đổi, cần kiểm soát chặt từng bước |

Hai điều dễ lẫn cần tách: MCP không phải RAG (Retrieval-Augmented Generation). RAG lo tìm đoạn tài liệu gần nghĩa để đưa vào ngữ cảnh, còn MCP lo cách ứng dụng AI gọi được công cụ và đọc dữ liệu bên ngoài. Hai việc khác nhau, thường dùng cùng nhau; bài [RAG có đủ cho AI Agent không](/ai/rag-co-du-cho-ai-agent) đi sâu vào vế còn lại.

Điều thứ hai: MCP không phải bản nâng cấp của API về tốc độ hay bảo mật. Nó là bản thoả thuận về cách nối, còn nhanh hay chậm tuỳ server và tuỳ mạng.

## Cắm MCP vào công cụ bạn đang dùng: bản nào đang chạy?

Nếu bạn muốn thử, việc đầu tiên là chọn host đã hỗ trợ MCP. Danh sách chính thức hiện có Claude, ChatGPT, Visual Studio Code, Cursor và nhiều công cụ khác ([tài liệu MCP](https://modelcontextprotocol.io/docs/2026-07-28/getting-started/intro)). Việc thứ hai là tìm server. Chợ server chính thức mở từ 9/2025, tới giờ vẫn chưa có bản chính thức, nên đừng coi nó là nguồn ổn định ([thông báo MCP Registry](https://blog.modelcontextprotocol.io/posts/2025-09-08-mcp-registry-preview/)).

Về phiên bản, bản hiện hành là 2026-07-28. Điểm đáng nhớ nhất của bản này là MCP chuyển sang không giữ phiên: mỗi yêu cầu tự mang đủ thông tin, nên server có thể chạy sau một bộ cân bằng tải bình thường thay vì phải dùng chung bộ nhớ ([bài công bố](https://blog.modelcontextprotocol.io/posts/2026-07-28/)). Bản này cũng có thay đổi phá vỡ tương thích; dự án cam kết giữ mỗi tính năng bị bỏ ít nhất mười hai tháng trước khi xoá hẳn.

Chuyện này quan trọng khi bạn đọc tài liệu tiếng Việt. Khi tra cụm từ này hồi 9/2026, năm bài tiếng Việt mình mở ra đọc đều đăng trước tháng 8/2026, nên chúng tả bản cũ hơn: có bắt tay `initialize`, có mã phiên, có nhắc tới SSE. Những bài đó không sai ở thời điểm viết, nhưng đọc rồi làm theo bản mới sẽ lệch.

Quy mô thì đã đủ lớn để không bỏ qua: tới 7/2026, các SDK (Software Development Kit) chính ghi nhận gần nửa tỷ lượt tải mỗi tháng ([bài công bố bản 2026-07-28](https://blog.modelcontextprotocol.io/posts/2026-07-28/)), còn tháng 12/2025 dự án đếm được hơn 10.000 server đang hoạt động ([thông báo gia nhập quỹ](https://blog.modelcontextprotocol.io/posts/2025-12-09-mcp-joins-agentic-ai-foundation/)).

Phần mình tự cắm thử trên dữ liệu thật thì chưa có gì để kể, chỗ này để trống cho đúng: [CẦN NGUYÊN BỔ SUNG].

## Chuyện bảo mật: MCP không tự bảo vệ bạn

Đây là chỗ hiểu nhầm tốn kém nhất. Bản đặc tả nói thẳng giao thức không ép được các nguyên tắc an toàn ở tầng của nó, nên phần lớn việc bảo vệ nằm ở ứng dụng và ở bạn ([bản đặc tả](https://modelcontextprotocol.io/specification/2026-07-28)). Cụ thể:

- Người dùng phải đồng ý rõ ràng trước khi dữ liệu được đưa cho server và trước khi một tool được gọi.
- Mô tả tool không được tin mặc định, vì đó là chỗ gài chỉ dẫn độc hại.
- Server không được nhận token phát cho nơi khác rồi chuyển tiếp, kiểu nhầm này có tên riêng là token passthrough.
<!-- IMAGE: mcp-la-gi-consent — màn hình xin quyền của ứng dụng AI: danh sách server đã nối và từng tool kèm ô chọn cho phép, cùng một dòng cảnh báo đọc kỹ trước khi bấm đồng ý -->

Với người không làm kỹ thuật, việc kiểm được nằm ở ba câu hỏi. Server này của ai và có đáng tin không. Nó xin những quyền gì và mình có cần hết không. Nếu nó gửi thay mình, mình có bước duyệt trước khi gửi không. Bộ câu hỏi dài hơn cho phần này nằm ở bài [bốn ranh giới bảo mật của AI Agent](/ai/security-cho-ai-agent), còn lý do phải đặt giới hạn ở tầng nền tảng thì ở bài [vì sao AI Agent cần platform](/ai/vi-sao-ai-agent-can-platform-thay-vi-prompt).

## Câu hỏi thường gặp

Bốn câu hỏi còn lại hay gặp sau khi đã hiểu cách MCP nối, gom lại đây để bạn không phải lục lại bài.

### MCP có phải sản phẩm của Anthropic không?

Anthropic tạo ra MCP và công bố ngày 25/11/2024 ([thông báo gốc](https://www.anthropic.com/news/model-context-protocol)). Từ 9/12/2025, Anthropic chuyển MCP cho Agentic AI Foundation thuộc Linux Foundation, với Anthropic, Block và OpenAI là đồng sáng lập quỹ, cùng Google, Microsoft, AWS, Cloudflare và Bloomberg tham gia ([bài công bố](https://blog.modelcontextprotocol.io/posts/2025-12-09-mcp-joins-agentic-ai-foundation/)). Nhóm quyết định kỹ thuật vẫn là các maintainer cũ, không phải hội đồng của quỹ.

### Muốn dùng MCP có cần biết code không?

Dùng thì không, tự dựng server thì có. Nếu bạn chỉ nối vào server có sẵn, việc của bạn là chọn host, dán thông tin server và đọc kỹ phần xin quyền. Việc viết server để đọc Google Sheet của shop vẫn là việc của người biết code.

### MCP có thay thế API không?

Không. MCP chuẩn hoá cách ứng dụng AI khám phá và gọi công cụ, còn đường đi phía sau vẫn thường là API. Bạn có thể bỏ MCP mà hệ thống vẫn chạy, chỉ là mỗi ứng dụng AI lại phải nối riêng.

### MCP có miễn phí không?

Bản thân MCP là giao thức mở ([bản đặc tả MCP](https://modelcontextprotocol.io/specification/2026-07-28)), bạn không phải trả tiền để dùng giao thức. Nhưng server phải có người dựng và chạy; phần đó có thể tốn tiền thuê máy hoặc tốn thời gian của người biết code.

## Nếu chỉ nhớ một điều về MCP

MCP là phích cắm chung giữa ứng dụng AI và phần còn lại của thế giới, còn người quyết định cho phép cắm gì vẫn là bạn, qua màn hình xin quyền của ứng dụng. Nhớ đúng chỗ đó thì bạn tránh được cả hai lỗi: tưởng MCP là một trợ lý AI mới và tưởng cài xong là an toàn.

Muốn đi tiếp một bước, đọc [Agent Loop](/ai/agent-loop-la-gi) để hiểu vòng lặp agent gọi tool, cùng [AI Agent khác chatbot ở điểm nào](/ai/ai-agent-khac-chatbot-o-diem-nao) để thấy ranh giới quyền hành động.
