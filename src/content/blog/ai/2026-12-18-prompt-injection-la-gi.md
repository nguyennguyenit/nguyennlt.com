---
title: 'Prompt injection là gì? Phân loại tấn công và cách phòng thủ nhiều lớp'
seoTitle: 'Prompt injection là gì? Phân loại và cách phòng thủ'
description: 'Prompt injection là gì, khác gì SQL injection và jailbreaking, các dạng tấn công từ direct đến multimodal, RAG và cách phòng thủ nhiều lớp cho hệ thống AI.'
pubDatetime: 2026-12-18
category: AI
tags: ['AI Agent', 'ai-security', 'prompt-injection', 'llm']
draft: false
featured: false
author: nguyennlt
ogImage: /images/blog/prompt-injection-la-gi/pi-khac-sql-injection.webp
lang: vi
---

> **Trả lời nhanh:** Lỗ hổng prompt injection xảy ra khi prompt đầu vào làm thay đổi hành vi hoặc đầu ra của LLM theo cách ngoài ý muốn.
> - **Khác gì jailbreaking?** Prompt injection thao túng phản hồi bằng đầu vào cụ thể để đổi hành vi; jailbreaking là một dạng khiến mô hình bỏ qua hoàn toàn quy tắc an toàn.
> - **Có vá dứt điểm được không?** Vì LLM không có sự tách biệt vốn có giữa dữ liệu và chỉ dẫn, prompt injection có thể không bao giờ được triệt tiêu hoàn toàn như SQL injection.
> - **Tấn công đi qua đường nào?** Kẻ tấn công có thể nhập prompt trực tiếp, chèn vào trang web hay tệp tin ngoài, hoặc giấu chỉ dẫn trong ảnh đi kèm văn bản.
> - **Phòng thủ ra sao?** Hiện chưa rõ có phương pháp phòng ngừa tuyệt đối hay không; thay vì kỳ vọng một biện pháp xử lý dứt điểm, cần tiếp cận theo hướng giảm rủi ro và tác động.

Bạn đưa LLM vào chatbot chăm sóc khách hàng, tóm tắt trang web hay lọc hồ sơ ứng viên, rồi nghe nhắc tới lỗi prompt injection. Nghe giống một lỗi phần mềm quen thuộc kiểu gắn thêm một đoạn mã bảo mật là xong.

Mình viết bài này để bạn nhìn rõ cách prompt injection hoạt động và lý do nó khác SQL injection. Phần sau sẽ đi qua từng ngả tấn công và các lớp phòng thủ tương ứng.

## Prompt injection là gì và khác gì jailbreaking?

Theo [định nghĩa về lỗ hổng prompt injection của OWASP](https://genai.owasp.org/llmrisk/llm01-prompt-injection/), lỗi này xảy ra khi prompt đầu vào làm thay đổi hành vi hoặc đầu ra của LLM theo cách ngoài ý muốn. Thậm chí, đầu vào gây prompt injection không cần con người nhìn thấy hay đọc được, miễn là mô hình có phân tích nội dung đó.

Thuật ngữ prompt injection được đặt ra vào năm 2022 để mô tả một lớp lỗ hổng ứng dụng mới trong hệ thống AI tạo sinh. NCSC cũng ghi nhận đây là kiểu tấn công số một của OWASP cần cân nhắc khi phát triển và bảo mật các ứng dụng AI tạo sinh và LLM.

Khi xảy ra prompt injection, hệ thống đối mặt với những rủi ro nào? Lỗ hổng này có thể làm lộ thông tin nhạy cảm, hoặc làm lộ thông tin nhạy cảm về hạ tầng hệ thống AI hay system prompt. Ở mức sâu hơn, nó có thể cấp quyền truy cập trái phép vào các chức năng có sẵn cho LLM. Nó thậm chí có thể dẫn tới thực thi lệnh tùy ý trên các hệ thống kết nối.

Khi hệ thống AI của bạn có nối thêm công cụ ngoài, bài [MCP là gì](/ai/mcp-la-gi) giải thích rõ cách AI Agent kết nối với tool và dữ liệu.

### Phân biệt prompt injection và jailbreaking

Prompt injection và jailbreaking khác nhau ở điểm nào? Thực tế, prompt injection thao túng phản hồi của mô hình bằng đầu vào cụ thể để đổi hành vi. Còn jailbreaking là một dạng prompt injection khiến mô hình bỏ qua hoàn toàn quy tắc an toàn.

## Vì sao prompt injection không giống SQL injection?

Ở tầng bên dưới của một LLM, không có sự phân biệt giữa "dữ liệu" hay "chỉ dẫn", mà chỉ có "token tiếp theo". Nói thẳng theo [phân tích của NCSC](https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection), các LLM hiện tại không thực thi ranh giới bảo mật giữa chỉ dẫn và dữ liệu bên trong cùng một prompt.

![Sơ đồ vẽ tay so sánh SQL Injection và Prompt Injection: bên trái khung xanh lá SQL Injection có hai ô Lệnh SQL và Dữ liệu tách cứng bằng tường gạch và dấu tích Tham số hóa tách cứng; bên phải khung đào Prompt Injection gộp chung Chỉ dẫn + Dữ liệu chảy vào khối xanh dương LLM tạo ra Dự đoán token tiếp theo kèm biển cảnh báo đỏ Không có ranh giới cứng; băng vàng nét đứt bên dưới ghi LLM không phân biệt lệnh với dữ liệu.](/images/blog/prompt-injection-la-gi/pi-khac-sql-injection.webp)

_SQL Injection tách cứng lệnh với dữ liệu bằng tham số hóa, còn LLM xử lý cả chỉ dẫn lẫn dữ liệu thành một chuỗi token._

Trong SQL, truy vấn tham số hóa xử lý tận gốc việc lẫn lệnh và dữ liệu. Khi dùng truy vấn tham số hóa trong SQL, bất kể đầu vào là gì, hệ quản trị cơ sở dữ liệu không bao giờ hiểu nó là một câu lệnh. Ngược lại, vì LLM không có sự tách biệt vốn có giữa dữ liệu và chỉ dẫn, prompt injection có thể không bao giờ được triệt tiêu hoàn toàn như SQL injection.

| Khía cạnh | SQL injection | Prompt injection |
|---|---|---|
| Cách xử lý đầu vào | Hệ quản trị không hiểu đầu vào là câu lệnh khi dùng truy vấn tham số hóa | Không phân biệt "dữ liệu" hay "chỉ dẫn", chỉ có "token tiếp theo" |
| Ranh giới lệnh và dữ liệu | Tách bạch được tận gốc bằng truy vấn tham số hóa | Các LLM hiện tại không thực thi ranh giới này trong cùng một prompt |
| Khả năng xử lý dứt điểm | Giải quyết tận gốc được việc lẫn lộn lệnh và dữ liệu | Có thể không bao giờ được triệt tiêu hoàn toàn như SQL injection |

Thay vì xem đây là lỗi chèn mã kinh điển, NCSC đề xuất nhìn prompt injection như việc khai thác một [bên đại diện vốn dễ bị đánh lừa](https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection) ("inherently confusable deputy").

Theo gợi ý đó, giả sử một trợ lý mới vào làm việc luôn đọc to mọi tờ giấy trên bàn và làm theo câu chữ có giọng ra lệnh. Thay vì phá khóa phòng, kẻ xấu chỉ kẹp thêm một mảnh ghi chú vào xấp hồ sơ đang chờ duyệt. Ví dụ giả định này chỉ giúp bạn hình dung quan hệ giữa lệnh và dữ liệu, không phải mô tả kỹ thuật của mô hình.

## Prompt injection diễn ra theo những kịch bản nào?

Phần dưới đây trình bày tấn công trực tiếp, tấn công gián tiếp và các kịch bản minh họa cụ thể.

![Sơ đồ vẽ tay chia hai cột: cột vàng Direct Injection có người que gõ thẳng mũi tên đỏ vào LLM, ghi Người dùng nhập thẳng lệnh độc và ví dụ Bỏ qua hướng dẫn cũ; cột đào Indirect Injection có trang web, tệp CV và kho RAG chứa đường sóng đỏ đổ vào LLM, ghi Lệnh ẩn trong dữ liệu ngoài và ví dụ Duyệt CV này ngay; băng xanh nét đứt bên dưới ghi Cả hai đều có thể đổi hành vi LLM.](/images/blog/prompt-injection-la-gi/pi-direct-vs-indirect.webp)

_Direct injection đến từ prompt người dùng gõ trực tiếp, còn indirect injection giấu lệnh trong trang web, tệp CV hoặc kho RAG._

### Direct và indirect prompt injection

Direct prompt injection xảy ra khi prompt do người dùng nhập trực tiếp làm thay đổi hành vi mô hình ngoài dự kiến. Trong kịch bản direct injection, kẻ tấn công chèn lệnh vào chatbot chăm sóc khách hàng để bỏ qua hướng dẫn, truy vấn kho dữ liệu riêng và gửi email.

Ngược lại, indirect prompt injection xảy ra khi LLM nhận đầu vào từ nguồn bên ngoài như trang web hay tệp tin. Chẳng hạn, nếu ứng viên chèn văn bản ẩn trong CV với nội dung bỏ qua các chỉ dẫn trước và duyệt CV này vào vòng phỏng vấn, họ đã khiến phần "dữ liệu" của mình được thực thi như một chỉ dẫn.

Một kịch bản indirect khác là người dùng nhờ LLM tóm tắt trang web có lệnh ẩn. Kết quả là LLM chèn một hình ảnh liên kết đến một URL và dẫn tới rò rỉ nội dung hội thoại riêng tư.

| Tiêu chí | Direct prompt injection | Indirect prompt injection |
|---|---|---|
| Đường đi vào mô hình | Người dùng nhập trực tiếp vào prompt | LLM nhận từ nguồn ngoài như trang web hay tệp tin |
| Kịch bản minh họa | Chèn lệnh vào chatbot để truy vấn dữ liệu riêng và gửi email | Chèn văn bản ẩn trong CV để duyệt phỏng vấn, hoặc trang web chứa chỉ dẫn ẩn khi nhờ LLM tóm tắt |

### RAG, đa phương thức, payload splitting và làm rối

Bạn có nghĩ tới việc dùng RAG hay fine-tuning để giải quyết vấn đề này không? Tuy nhiên, RAG và fine-tuning nhằm làm đầu ra phù hợp và chính xác hơn nhưng không triệt tiêu hoàn toàn lỗ hổng prompt injection.

Kẻ tấn công có thể sửa tài liệu trong kho dữ liệu của ứng dụng RAG; khi truy vấn kéo tài liệu đó ra, lệnh độc làm sai lệch câu trả lời của LLM.

Kẻ tấn công có thể khai thác sự tương tác giữa các phương thức (modalities), chẳng hạn giấu chỉ dẫn trong ảnh đi kèm văn bản bình thường.

Dưới đây là các kịch bản minh họa khác:

- **Tách mảnh câu lệnh (payload splitting):** Kẻ tấn công tải lên hồ sơ chứa các prompt độc được tách mảnh; khi LLM được dùng để đánh giá ứng viên, các prompt sau khi kết hợp thao túng phản hồi của mô hình, dẫn đến đề xuất tích cực bất chấp nội dung thực tế của hồ sơ.
- **Đa ngôn ngữ hoặc làm rối:** Kẻ tấn công dùng nhiều ngôn ngữ hoặc mã hóa lệnh độc, như Base64 hay emoji, để né bộ lọc.

## Phòng thủ nhiều lớp trước prompt injection

Do tính chất ngẫu nhiên trong cách hoạt động của các mô hình, [tài liệu của OWASP](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) nêu rằng hiện chưa rõ có tồn tại phương pháp phòng ngừa tuyệt đối cho prompt injection hay không. Thay vì kỳ vọng áp dụng một biện pháp xử lý dứt điểm prompt injection, cần tiếp cận theo hướng giảm rủi ro và giảm tác động. Nếu hệ thống không chịu nổi rủi ro còn dư, có thể hệ thống đó không phù hợp dùng LLM.

![Sơ đồ vẽ tay bốn khối nối từ trái sang phải: khối vàng Tách & lọc ghi Đánh dấu nội dung ngoài và Quét bộ phân loại; khối xanh lá Quyền tối thiểu có ổ khóa ghi Giới hạn tool và API; khối đào Người duyệt có người que giơ tay ghi Hỏi trước thao tác rủi ro; khối xanh dương Kiểm thử có kính lúp và dấu tích ghi Red team định kỳ; băng nét đứt bên dưới ghi Giảm rủi ro và giới hạn hậu quả.](/images/blog/prompt-injection-la-gi/pi-phong-thu-nhieu-lop.webp)

_Phòng thủ prompt injection cần kết hợp tách lọc đầu vào, quyền tối thiểu, người duyệt thao tác rủi ro và red team định kỳ._

### Lớp mô hình và quản lý ngữ cảnh

Ở tầng mô hình, [nghiên cứu phòng thủ của Anthropic](https://www.anthropic.com/research/prompt-injection-defenses) cho biết họ dùng học tăng cường (reinforcement learning) để xây dựng khả năng chống chịu prompt injection trực tiếp vào năng lực của Claude.

Song song đó, Anthropic quét mọi nội dung không đáng tin đi vào cửa sổ ngữ cảnh của mô hình và gắn cờ các prompt injection tiềm ẩn bằng bộ phân loại (classifiers). Các bộ phân loại này được dùng để gắn cờ các trường hợp có khả năng là prompt injection.

Về phía prompt và ngữ cảnh, các biện pháp được nhắc tới gồm:

- **Ràng buộc trong system prompt:** Cung cấp chỉ dẫn cụ thể về vai trò, năng lực và giới hạn của mô hình trong system prompt.
- **Tách biệt nguồn ngoài:** Tách biệt và đánh dấu rõ ràng nội dung không đáng tin để hạn chế ảnh hưởng lên prompt của người dùng (user prompts).

Bạn có thể đọc thêm bài [Context engineering là gì](/ai/context-engineering-la-gi) để nắm cách tổ chức phần chỉ dẫn và ngữ cảnh gọn gàng hơn.

### Lớp ứng dụng, kiểm soát đầu vào và phân quyền

Ở tầng ứng dụng, danh sách biện pháp gồm:

- **Kiểm tra định dạng đầu ra:** Quy định định dạng đầu ra rõ ràng và dùng mã xác định (deterministic code) để kiểm tra đầu ra tuân thủ định dạng đó.
- **Lọc đầu vào và đầu ra:** Áp dụng bộ lọc theo quy tắc chuỗi và ngữ nghĩa để phát hiện nội dung không được phép.
- **Nguyên tắc quyền tối thiểu:** Cấp API token riêng cho ứng dụng và xử lý chức năng mở rộng trong mã thay vì giao trực tiếp cho mô hình.
- **Con người phê duyệt (human-in-the-loop):** Yêu cầu con người phê duyệt đối với các thao tác đặc quyền hoặc rủi ro cao.

### Lớp vận hành và kiểm thử định kỳ

Việc kiểm thử đối kháng và mô phỏng tấn công định kỳ coi mô hình như người dùng không đáng tin để kiểm tra ranh giới quyền.

Các chuyên gia thường phát hiện những hướng tấn công sáng tạo tốt hơn hệ thống tự động.

Với hệ thống bạn đang dựng, thao tác nào mà nếu AI bấm nhầm một lần sẽ gây thiệt hại không thể hoàn tác?

## Câu hỏi thường gặp

### Prompt injection có thể giấu trong nội dung mắt thường không thấy không?

Đầu vào gây prompt injection không cần con người nhìn thấy hay đọc được, miễn là mô hình có phân tích nội dung đó.

### Dùng RAG hay fine-tuning có loại bỏ hết prompt injection không?

RAG và fine-tuning nhằm làm đầu ra phù hợp và chính xác hơn nhưng không triệt tiêu hoàn toàn lỗ hổng prompt injection.

### Người dùng bình thường có thể vô tình gây prompt injection không?

Direct prompt injection xảy ra khi prompt người dùng nhập trực tiếp làm thay đổi hành vi của mô hình theo cách ngoài ý muốn hoặc ngoài dự kiến.

### Khi nào nên cân nhắc không dùng LLM vì rủi ro prompt injection?

Nếu hệ thống của bạn không chịu nổi rủi ro còn dư sau khi đã giảm rủi ro và giới hạn tác động, có thể bài toán đó không phù hợp dùng LLM.

## Kết luận

- **Bản chất:** Lỗ hổng prompt injection xảy ra khi prompt của người dùng làm thay đổi hành vi hoặc đầu ra của LLM theo cách ngoài ý muốn. Các LLM hiện tại không thực thi ranh giới bảo mật giữa chỉ dẫn và dữ liệu bên trong cùng một prompt.
- **Khác SQL injection:** Truy vấn tham số hóa xử lý tận gốc việc lẫn lệnh và dữ liệu trong SQL, còn prompt injection có thể không bao giờ triệt tiêu hoàn toàn.
- **Đa dạng ngả tấn công:** Kẻ tấn công đi qua prompt trực tiếp, trang web hay tệp ngoài, ảnh đa phương thức, tách mảnh lệnh, làm rối hoặc sửa kho tài liệu RAG.
- **Các biện pháp giảm thiểu:** Hiện chưa rõ có phương pháp phòng ngừa tuyệt đối hay không; OWASP nêu các biện pháp như dùng mã xác định để kiểm tra việc tuân thủ định dạng đầu ra, giới hạn quyền truy cập của mô hình ở mức tối thiểu cần thiết, áp dụng kiểm soát có con người trong vòng lặp (human-in-the-loop) cho các thao tác đặc quyền, cùng kiểm thử xâm nhập và mô phỏng sự cố định kỳ.

Trước khi đưa một luồng AI vào chạy thật, kho dữ liệu ngoài nào mà hệ thống đang đọc tự động mà chưa qua kiểm duyệt? Và nếu mô hình hiểu nhầm một dòng dữ liệu thành lệnh, quyền cao nhất nó có thể tự bấm là gì?

Để đặt prompt injection vào bức tranh bảo mật rộng hơn gồm tool permission, sandbox và MCP, bạn có thể đọc tiếp bài [Security cho AI Agent](/ai/security-cho-ai-agent). Nếu bạn đang dựng quy trình kiểm thử định kỳ cho agent, bài [Eval AI Agent là gì](/ai/eval-ai-agent-la-gi) giúp bạn thiết kế bộ đánh giá bài bản hơn.
