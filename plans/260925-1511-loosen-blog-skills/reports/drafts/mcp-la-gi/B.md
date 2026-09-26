---
title: 'MCP là gì? Chuẩn kết nối giúp AI chạm tới dữ liệu và công cụ'
description: 'MCP (Model Context Protocol) là chuẩn mở giúp ứng dụng AI kết nối với dữ liệu và công cụ bên ngoài qua một cách nói chuyện chung.'
pubDatetime: 2026-09-25T00:00:00.000Z
category: AI
tags: [mcp, model-context-protocol, ai-agent, tool-calling, tich-hop]
draft: true
featured: false
author: nguyennlt
lang: vi
---

> **Trả lời nhanh:** MCP (Model Context Protocol) là một chuẩn mở để ứng dụng AI kết nối với dữ liệu và công cụ bên ngoài theo cùng một cách, thay vì mỗi cặp ứng dụng và nguồn dữ liệu phải làm một kết nối riêng. Trong một kết nối có ba vai: ứng dụng AI bạn đang dùng, phần giữ kết nối nằm trong ứng dụng đó và chương trình đưa dữ liệu hoặc công cụ ra. Chương trình đó có thể cho AI gọi hành động, cho đọc dữ liệu và đưa sẵn mẫu hướng dẫn; nó chạy trên máy bạn hoặc trên mạng. MCP không làm model thông minh hơn; nó chuẩn hóa đường đi để AI chạm tới đúng thứ bạn cho phép.

Bạn hình dung một cảnh thế này. Ví dụ một người bán hàng online mở Claude Desktop, nhờ trợ lý AI đọc file Excel đơn hàng trên máy, lọc ra mấy đơn giao trễ, rồi soạn tin nhắn xin lỗi khách. Trợ lý trả lời trôi chảy tới mức dễ tưởng nó đang nhìn thấy file. Thật ra nó không thấy gì cả. Có một chương trình nhỏ đứng giữa, tự mở file rồi đưa nội dung vào cuộc trò chuyện.

Chỗ dễ nhầm nằm ở một góc khác: nhiều người tưởng khả năng đó thuộc về bản thân AI, hôm nay đọc được file Excel thì mai sẽ tự biết đọc lịch Google. Không có chuẩn chung, mỗi cặp ứng dụng và nguồn dữ liệu như vậy là một kết nối riêng. Làm xong cho ứng dụng này chưa chắc dùng được cho ứng dụng khác, nên mỗi lần đổi ứng dụng là mỗi lần ngồi nối lại phần dây giữa hai bên.

Trong bài viết này, mình sẽ giải thích MCP là chuẩn kết nối gồm những vai nào, chương trình ở đầu bên kia đưa ra được gì và bạn sẽ gặp nó ở đâu trong những ứng dụng quen dùng. Người bán hàng ở trên là cảnh minh họa mình dựng cho bài này, không phải ca thật của mình. Cùng mình tìm hiểu nhé.

<!-- IMAGE: mcp-overview-map — Bản đồ thông tin của cả bài: ứng dụng AI bạn mở, phần giữ kết nối bên trong nó, chương trình cấp dữ liệu ở đầu bên kia, ba nhóm thứ chương trình đó đưa ra là hành động, dữ liệu, mẫu hướng dẫn. -->

## MCP là gì và nó giải quyết việc gì?

MCP (Model Context Protocol) là một chuẩn mở, tức bộ quy ước chung để ứng dụng AI nói chuyện với những hệ thống nằm ngoài nó. Nó không phải một model, không phải một ứng dụng, cũng không phải một tính năng bạn bật trong ChatGPT. Nó là đường nói chuyện mà hai phần mềm khác nhà cùng tuân theo, để bên này đưa được dữ liệu và công cụ cho bên kia.

Tài liệu chính thức mô tả MCP đúng như vậy và hay ví nó như "cổng USB-C cho ứng dụng AI": cắm cùng một loại cổng, thay vì chế riêng một sợi dây cho từng thiết bị ([MCP docs, What is MCP](https://modelcontextprotocol.io/docs/2026-07-28/getting-started/intro), đọc ngày 25/09/2026).

Vấn đề nó nhắm vào thì rất đời. Muốn trợ lý AI đọc được Google Drive, Slack hay một bảng dữ liệu, trước đây mỗi cặp ứng dụng và nguồn dữ liệu phải có một kết nối riêng do người ta tự viết, thường là một API (Application Programming Interface). Ba ứng dụng AI nhân với năm nguồn dữ liệu là mười lăm kết nối phải tự làm và tự bảo trì; thêm một ứng dụng nữa thành hai mươi.

Google Cloud gọi đây là vấn đề N x M; trang này lưu ý số kết nối tăng rất nhanh mỗi khi có model hoặc tool mới ([Google Cloud, What is MCP](https://cloud.google.com/discover/what-is-model-context-protocol), đọc ngày 25/09/2026). Anthropic công bố MCP ngày 25/11/2024 với lý do tương tự: mỗi nguồn dữ liệu mới lại cần một cách tích hợp riêng, nên hệ thống khó mở rộng ([Anthropic, Introducing MCP](https://www.anthropic.com/news/model-context-protocol)).

<!-- IMAGE: mcp-mxn-vs-mplusn — So sánh hai cách nối: bên trái là mỗi ứng dụng AI phải tự làm một kết nối cho từng nguồn dữ liệu, bên phải là nhiều ứng dụng cùng nói một chuẩn chung với nhiều nguồn. -->

Điểm cần nắm là MCP không làm AI giỏi hơn. Nó đổi cách hai bên gặp nhau: bên cấp dữ liệu viết một lần theo chuẩn thì nhiều ứng dụng AI cắm vào được; ứng dụng AI hỗ trợ chuẩn thì cắm được nhiều nguồn khác nhau. Tài liệu MCP cũng nói rõ nó chỉ lo phần trao đổi context, tức phần thông tin đang được đưa cho model đọc, chứ không quy định ứng dụng phải dùng model nào hay xử lý thông tin đó ra sao ([MCP docs, Architecture](https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture)).

## Trong MCP có những vai nào?

Mục tiêu của chuẩn đã rõ. Câu hỏi tiếp theo là trong một kết nối MCP có ai nói với ai và ai giữ vai nào.

Một kết nối MCP có ba vai, xếp theo vị trí từ ứng dụng bạn mở ra tới chương trình cấp dữ liệu ở đầu bên kia. Ba mục dưới đây đi lần lượt theo trục đó, để lúc nhìn vào màn hình cài đặt của một connector bạn biết mình đang đứng ở vai nào.

<!-- IMAGE: mcp-ba-vai — Ba vai trong một kết nối MCP và dòng chảy yêu cầu giữa chúng: ứng dụng AI bạn mở, phần giữ kết nối cho từng nguồn, chương trình cấp dữ liệu ở đầu bên kia. -->

### Host: ứng dụng AI bạn mở ra

Host là ứng dụng AI bạn đang dùng, ví dụ Claude Desktop, Claude Code, VS Code hay Cursor. Đây là nơi bạn gõ yêu cầu, nơi model chạy, cũng là nơi quản lý danh sách những nguồn mà bạn cho phép nó chạm vào. Trong ví dụ người bán hàng ở đầu bài, host là cửa sổ Claude Desktop bạn đang mở. Host không tự nói chuyện với nguồn dữ liệu; nó tạo ra phần giữ kết nối cho từng nguồn một.

### Client: phần giữ kết nối bên trong ứng dụng đó

MCP client (phần giữ kết nối nằm trong ứng dụng AI) là một thành phần bên trong host. Mỗi client phụ trách đúng một server và giữ một kết nối riêng với server đó, nên ba server thì có ba kết nối độc lập. Bạn hiếm khi nhìn thấy client, nhưng nó giải thích vì sao rút một nguồn ra không làm đứt những nguồn còn lại. Trong ví dụ ở đầu bài, một client nói chuyện với chương trình đọc file Excel trên máy, một client khác nói chuyện với chương trình tra lịch Google.

### Server: chương trình đưa dữ liệu và công cụ ra

MCP server (chương trình đưa dữ liệu và công cụ cho ứng dụng AI) là chương trình chạy ở đầu bên kia. Nó có thể nằm ngay trên máy bạn hoặc chạy trên mạng của một dịch vụ khác; tài liệu dùng chung một cái tên cho cả hai trường hợp vì chữ server ở đây nói về vai trò chứ không nói về chỗ đặt máy (cùng tài liệu MCP ở trên). Với người không làm kỹ thuật, cách hiểu gọn nhất là một cửa cho một nguồn. Cửa mở ra file Excel là một server, cửa mở ra lịch Google là một server khác.

## Một MCP server có thể đưa ra những gì?

Ba vai đã rõ, còn lại câu hỏi về phần nội dung: chương trình ở đầu bên kia đưa cho ứng dụng AI những gì.

Một server chỉ đưa ra ba loại thứ, chia theo việc mà ứng dụng AI được phép làm với nó: gọi một hành động, đọc một nguồn dữ liệu, hoặc lấy sẵn một mẫu hướng dẫn. Ba mục dưới đây tách đúng ba việc đó và lấy ví dụ ngay từ cảnh bán hàng ở đầu bài.

<!-- IMAGE: mcp-ba-nhom-nang-luc — Ba nhóm thứ một MCP server đưa ra: hành động để gọi, dữ liệu để đọc, mẫu hướng dẫn để dùng lại, mỗi nhóm kèm một ví dụ trong cảnh bán hàng. -->

### Tools: những hành động app AI được phép gọi

Tools là các hàm mà server cho ứng dụng AI gọi, ví dụ tra một mã đơn, tính số ngày trễ, hay gửi một tin nhắn. Mỗi tool đi kèm mô tả và tham số để model biết lúc nào nên gọi và gọi với dữ liệu gì. Một điểm hay bị hiểu sai: model chỉ đề xuất việc gọi tool, còn phần thực thi nằm ở code của ứng dụng. Bài [Agent Loop là gì](/ai/agent-loop-la-gi) đi kỹ cái vòng lặp đó, còn [Harness Engineering là gì](/ai/harness-engineering-la-gi) giải thích lớp code giữ quyền gọi và biết khi nào phải dừng.

Trong ví dụ ở đầu bài, thứ lọc ra mấy đơn giao trễ là một tool. Nếu server chỉ cho đọc dữ liệu thô mà không có tool nào, trợ lý phải tự tính trong đầu thay vì gọi một hàm đã được viết và kiểm soát sẵn.

### Resources: dữ liệu để đọc, không phải để làm

Resources là những nguồn dữ liệu mà ứng dụng AI đọc vào context: nội dung file, một bản ghi trong bảng, phản hồi từ một dịch vụ khác. Khác với tool, resource không phải một hành động; nó là thứ để hiểu tình hình. Trong ví dụ đầu bài, chính file Excel đơn hàng là một resource. Đây cũng là chỗ cần chậm lại một nhịp: dữ liệu đọc vào sẽ nằm trong cuộc trò chuyện, nên cho đọc cả một thư mục khác hẳn với cho đọc đúng một file bạn đã xem qua.

### Prompts: mẫu hướng dẫn dùng lại nhiều lần

Prompts là những mẫu hướng dẫn mà server đưa sẵn, ví dụ một mẫu soạn tin nhắn xin lỗi khách khi đơn trễ, có chỗ trống cho mã đơn và số ngày trễ. Nó không phải câu bạn gõ mỗi ngày, mà là mẫu do bên làm server đóng gói để nhiều người dùng lại theo cùng một cách. Trong ví dụ ở đầu bài, mẫu tin nhắn xác nhận giao hàng là một prompt.

## MCP server chạy ở đâu và nói chuyện với app bằng cách nào?

Biết server cấp được gì rồi, câu hỏi tiếp là những thứ đó nằm ở đâu và app nói chuyện với server bằng đường nào.

Có hai kiểu kết nối, khác nhau ở chỗ server nằm ngay trên máy bạn hay nằm trên mạng. Kiểu nối qua mạng dùng HTTP (Hypertext Transfer Protocol), giao thức mà mọi trang web đang dùng.

| | Chạy trên máy bạn | Chạy trên mạng |
|---|---|---|
| Cách app nối tới | stdio (nối trực tiếp qua luồng vào ra của chương trình) | Streamable HTTP (nối qua mạng, qua HTTP) |
| Hợp với | File, thư mục, dữ liệu nội bộ trên máy | Dịch vụ có tài khoản riêng: lịch, email, kho dữ liệu |
| Chuyện đăng nhập | Không đi qua bước đăng nhập mạng, vì app tự khởi chạy chương trình ngay trên máy | Có, thường phải cấp quyền cho app qua một luồng đăng nhập |
| Điểm cần lưu ý | Quyền vẫn rộng nếu chương trình đọc cả thư mục | Dữ liệu đi qua mạng, nên cần biết server của ai |

Hai điểm về tình trạng hiện tại, vì phần lớn bài viết trên mạng còn mô tả MCP theo bản cũ.

Thứ nhất, bản đặc tả mới nhất mình kiểm tra ngày 25/09/2026 là revision 2026-07-28. Từ bản này, giao thức không còn phiên làm việc: mỗi yêu cầu tự mang theo phiên bản giao thức cùng khả năng của bên gửi, bỏ hẳn bước bắt tay lúc mở kết nối; server phải trả lời được một lệnh tên `server/discover` để nói nó hỗ trợ những gì ([Key changes, revision 2026-07-28](https://modelcontextprotocol.io/specification/2026-07-28/changelog)).

Thứ hai, kiểu nối HTTP+SSE đã bị đánh dấu deprecated từ revision 2025-03-26 và nay nằm trong danh sách Deprecated; bản hiện hành dùng Streamable HTTP (cùng nguồn ở trên). Bài nào nói MCP dùng SSE hoặc nói MCP có phiên làm việc là bài viết theo bản cũ. Đặc tả này đổi khá nhanh, nên ngày kiểm tra quan trọng hơn cảm giác mới đọc hôm trước.

## Bạn gặp MCP ở đâu trong những ứng dụng quen dùng?

Biết server nằm trên máy bạn hay trên mạng rồi, câu hỏi sát với bạn hơn là bạn sẽ gặp MCP ở đâu.

Câu trả lời là ở những màn hình bạn đã từng bấm. Trong Claude, các kết nối này xuất hiện dưới dạng connector (tiện ích kết nối); theo Anthropic, Claude có hơn 75 connector chạy bằng MCP ([Anthropic, Donating MCP](https://www.anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation), 09/12/2025).

Phía OpenAI, tiện ích cài thêm cho ChatGPT được gọi là plugin (tiện ích cài thêm cho một ứng dụng); tài liệu dành cho nhà phát triển của OpenAI nói plugin, phần deep research cùng API đều dùng MCP ([OpenAI, MCP docs](https://developers.openai.com/api/docs/mcp), đọc ngày 25/09/2026). Cursor và VS Code cũng nằm trong nhóm ứng dụng hỗ trợ MCP, mỗi bên có phần cấu hình server riêng trong tài liệu của mình (cùng danh sách trong tài liệu MCP ở trên).

Về quy mô, Anthropic công bố hơn 10.000 MCP server công khai đang hoạt động và một registry chính thức để tra tên server (cùng nguồn, 09/12/2025). Đây là số liệu do Anthropic công bố, không phải con số mình tự đo; nó chỉ nói số lượng, không nói chất lượng.

Với người dùng cuối, chọn một connector là chọn ba thứ: nó đọc dữ liệu ở đâu, nó được làm gì và bạn rút lại quyền bằng cách nào. Các khuyến nghị an toàn đều đặt việc hỏi ý kiến người dùng lên trước: bạn nên được thấy rõ tên và quyền của thứ mình sắp nối vào ([Google Cloud, What is MCP](https://cloud.google.com/discover/what-is-model-context-protocol)).

## MCP có rủi ro gì cần biết trước khi bật?

Cấp quyền xong không có nghĩa là hết chuyện, rủi ro chỉ chuyển sang chỗ khác: bạn vừa nối trợ lý AI với một chương trình do người khác viết.

Rủi ro thứ nhất là độ rộng của quyền. Một server được phép đọc cả thư mục thì đọc được mọi file trong thư mục đó, không chỉ file bạn đang nghĩ tới. Tài liệu bảo mật chính thức của MCP dành hẳn một phần cho các kiểu tấn công quanh chuyện cấp quyền, gồm cả việc kẻ tấn công lợi dụng luồng đăng nhập để lấy quyền truy cập thay cho người dùng ([MCP, Security best practices](https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices), đọc ngày 25/09/2026).

Rủi ro thứ hai là nguồn gốc của server và của dữ liệu nó trả về. Google Cloud khuyến nghị không tin mô tả tool nếu tool đến từ server không rõ nguồn; người dùng nên hiểu tool trước khi cho nó chạy ([Google Cloud, What is MCP](https://cloud.google.com/discover/what-is-model-context-protocol)). Điều đó kéo theo một chuyện ít ai để ý: kết quả trả về từ một nguồn bên ngoài cũng là nội dung AI sẽ đọc và tin, nên một file hay một trang web bạn đưa vào đều có thể mang theo câu lệnh lạ.

Rủi ro thứ ba chỉ xuất hiện khi server được phép làm chứ không chỉ đọc: gửi tin nhắn, sửa một bản ghi, gọi một hành động có hậu quả thật. Với những việc đó, nguyên tắc vẫn là để người duyệt lại trước khi hành động. Bài [Security cho AI agent](/ai/security-cho-ai-agent) đi sâu vào phần này, gồm cả lý do vì sao chỉ dặn AI trong prompt là chưa đủ.

Rủi ro thứ tư là dữ liệu đi ra. Một khi đã đọc vào context, dữ liệu nằm trong lịch sử trò chuyện và trong phần ghi nhận của ứng dụng. Cách giảm rủi ro đơn giản nhất là cho đọc ít hơn mức cần, đúng như khuyến nghị hạn chế đưa dữ liệu nhạy cảm vào nội dung gửi cho model (cùng khuyến nghị ở trên).

<!-- IMAGE: mcp-bon-cau-hoi-truoc-khi-bat — Bốn câu hỏi nên trả lời trước khi bật một MCP server: nguồn này của ai, nó được đọc gì, nó được làm gì, dữ liệu đọc vào sẽ đi đâu. -->

## Khi nào bạn chưa cần MCP?

Biết giá phải trả rồi, câu hỏi còn lại là có cần bật ngay không. Thường thì chưa.

Nếu bạn chỉ có đúng một nguồn, đúng một ứng dụng và đường đi không đổi thì cách rẻ hơn là dán dữ liệu vào cuộc trò chuyện hoặc dùng chức năng đọc file có sẵn trong ứng dụng, thay vì cài thêm một chương trình phải tin và phải cấu hình. Hai trường hợp dưới đây là lúc MCP bắt đầu có lý:

- Cùng một nguồn dữ liệu được dùng lại nhiều lần, không phải làm một lần rồi thôi
- Bạn muốn đổi ứng dụng AI mà không muốn nối lại phần kết nối từ đầu

Chưa có con số chung cho việc MCP tiết kiệm bao nhiêu thời gian, vì nó phụ thuộc số nguồn và số ứng dụng bạn đang dùng. Điều nói được chắc chắn chỉ là hướng: càng nhiều cặp ứng dụng và nguồn dữ liệu, phần việc phải làm riêng càng ít đi.

## Câu hỏi thường gặp

Bốn câu dưới đây là những ranh giới còn dễ nhầm sau khi đã có định nghĩa: với API, với công việc lập trình, với chuyện ai làm ra MCP và với RAG (Retrieval-Augmented Generation).

### MCP có phải là API không?

Không hẳn, dù hai thứ có chỗ chồng lên nhau. API là cách một phần mềm gọi một phần mềm khác. MCP là một chuẩn ở tầng trên, quy định cách ứng dụng AI khám phá và gọi những khả năng đó, kèm phần thông báo khi danh sách khả năng thay đổi. Một MCP server thường gọi API ở bên dưới nó. Vì vậy câu hỏi đúng không phải chọn cái nào, mà là chỗ nào trong hệ thống cần một chuẩn chung.

### Dùng MCP có cần biết lập trình không?

Không, nếu bạn chỉ dùng những connector có sẵn: bạn chọn nguồn, đăng nhập, duyệt quyền, rồi hỏi AI như bình thường. Viết một MCP server mới thì cần lập trình, vì đó là một chương trình chạy thật. Khoảng giữa hai việc đó là chỗ phần lớn người dùng đang đứng.

### MCP có phải của riêng Anthropic không?

Không còn như vậy. MCP do Anthropic công bố năm 2024; đến 09/12/2025 thì được quyên tặng cho Agentic AI Foundation, một quỹ trực thuộc Linux Foundation, đồng sáng lập bởi Anthropic, Block và OpenAI, với sự hỗ trợ của Google, Microsoft, AWS, Cloudflare và Bloomberg ([Anthropic, Donating MCP](https://www.anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation)). Mô hình quản trị của dự án được giữ nguyên. Nói MCP là chuẩn riêng của Anthropic là mô tả đúng của năm 2024, không còn đúng cho hiện tại.

### MCP khác RAG ở đâu?

RAG lo việc truy xuất tài liệu liên quan rồi đưa vào câu trả lời; MCP lo việc chuẩn hóa cách ứng dụng AI chạm tới dữ liệu và công cụ, gồm cả gọi hành động chứ không chỉ đọc. Hai thứ không thay thế nhau: một hệ thống có thể vừa truy xuất tài liệu vừa gọi công cụ. Nếu bạn đang phân vân kho tài liệu có thay được phần kết nối hay không, bài [RAG có đủ cho AI Agent không](/ai/rag-co-du-cho-ai-agent) tách kỹ hai lớp đó.

## Điều cần nhớ về MCP

Đừng nhớ MCP như một tính năng AI. Nó là một chuẩn kết nối. Phần đáng nhớ nằm ở ba câu hỏi:

- Ứng dụng AI nào đang giữ kết nối và nó nối tới chương trình nào
- Chương trình đó được đọc gì và được làm gì, trong phạm vi nào
- Khi muốn dừng, bạn rút lại quyền ở chỗ nào

Trả lời được ba câu đó, bạn nhìn một connector như một quyết định về quyền, chứ không phải một nút bật cho vui. Đó cũng là lý do mình không khuyên bật càng nhiều càng tốt: mỗi cửa mở thêm là một chỗ nữa phải để mắt.

Muốn đi tiếp, bài [Agent Loop là gì](/ai/agent-loop-la-gi) cho bạn thấy chuyện gì xảy ra sau khi một tool được gọi. Còn nếu bạn đang cân nhắc mức độ tin cậy trước khi cắm một nguồn bên ngoài vào trợ lý AI, bài [Security cho AI agent](/ai/security-cho-ai-agent) là chỗ nên đọc trước.
