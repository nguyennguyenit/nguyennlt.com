---
title: 'Security cho AI Agent là gì? Bốn ranh giới phải khóa trước khi cấp quyền'
description: 'Security cho AI agent là giới hạn thứ agent được đọc, được giữ và được làm: prompt injection, tool permission, sandbox và MCP.'
pubDatetime: 2026-09-25T00:00:00.000Z
category: AI
tags: [ai-agent, ai-security, prompt-injection, tool-permission, mcp]
draft: true
featured: false
author: nguyennlt
lang: vi
---

> **Trả lời nhanh:** Security cho AI agent là việc giới hạn thứ agent được đọc, được giữ và được làm, vì agent tự biến câu chữ thành hành động thật trên hệ thống của bạn. Có bốn ranh giới cần khóa trước khi cấp quyền: nội dung bên ngoài không được biến thành lệnh, quyền của tool không rộng hơn việc cần làm, chỗ agent chạy phải bị cô lập và mỗi kết nối qua MCP (Model Context Protocol) phải kiểm tra danh tính. Chưa có cách chặn trọn vẹn kỹ thuật nhét lệnh vào nội dung agent đọc, nên cách bền nhất là thiết kế sao cho một lần bị lừa cũng không gây thiệt hại lớn.

Hình dung một cảnh minh họa: shop online của bạn giao cho agent việc đọc tin nhắn khách và xử lý yêu cầu hoàn tiền. Khách nhắn "đơn 4812 giao sai màu, hoàn tiền giúp em", agent tra mã đơn, gọi tool hoàn tiền, rồi trả lời khách trong ba mươi giây. Buổi tối yên ổn, không ai phải trực.

Cái yên ổn đó là chỗ dễ sai nhất. Đọc tin nhắn khách nghĩa là agent đọc văn bản do người ngoài viết. Với agent thì văn bản không có nhãn "đây là dữ liệu, đừng làm theo". Một dòng chữ nhỏ trong ảnh hoá đơn, một chú thích trong biểu mẫu, hay tin nhắn thứ hai nói rằng shop đã duyệt hoàn tiền cả giỏ hàng, tất cả đi vào cùng một cửa với yêu cầu thật của khách. Agent không bị phá mật khẩu, nó chỉ tin thứ nó đọc. Giá của sự nhầm không nằm ở câu trả lời sai, mà ở tool hoàn tiền đã chạy xong trước khi bạn kịp mở điện thoại.

Mình viết bài này để tách bốn ranh giới mà người dựng agent hay nhắc tới, theo thứ tự từ chỗ dễ bị lừa nhất: nội dung bên ngoài bị đọc thành lệnh, quyền của tool, chỗ agent chạy và các kết nối MCP. Đọc hết bài, bạn giữ được bốn câu hỏi để đem đi hỏi người cấp quyền cho agent, kể cả khi người đó là bạn.
<!-- IMAGE: sec-agent-four-boundaries — sơ đồ một agent hoàn tiền nằm giữa bốn ranh giới: nội dung bên ngoài đọc vào, tool permission, sandbox và MCP; mũi tên đỏ đánh dấu chỗ nội dung bên ngoài chạm tới tool hoàn tiền. -->

## Bảo mật cho AI agent khác bảo mật phần mềm thường ở chỗ nào?

Khác ở chỗ thứ bị tấn công là câu chữ và thứ có thể mất là quyền bạn đã cấp. Bảo mật phần mềm thường giả định dữ liệu đi vào không phải là mệnh lệnh: biểu mẫu nhận chữ, code quyết định làm gì với chữ đó. Agent thì đọc email, tài liệu, tin nhắn khách, trang web rồi tự chọn bước tiếp theo, nên mọi thứ nó đọc đều nằm lẫn với chỉ thị của bạn.

Quay lại shop online ở trên. Yêu cầu hoàn tiền thật của khách và câu lén trong ảnh hoá đơn tới agent như nhau, không có nhãn phân biệt. Agent không có bộ phận nào tách dữ liệu khỏi mệnh lệnh. Mình chưa dựng agent hoàn tiền thật để thử mấy tình huống này, nên chỗ đáng lẽ là con số thiệt hại mình để trống: [CẦN NGUYÊN BỔ SUNG].

Nói cách khác, bảo mật cho agent không bắt đầu ở chỗ chặn câu chữ độc, mà ở chỗ giới hạn thiệt hại khi câu chữ độc lọt qua. Đây không phải quan điểm riêng của mình. OWASP xếp prompt injection là rủi ro số một cho ứng dụng dùng LLM (Large Language Model) và ghi thẳng rằng chưa rõ có cách phòng ngừa trọn vẹn nào, vì mô hình vốn chạy theo xác suất ([OWASP Top 10 for LLM Applications](https://owasp.org/www-project-top-10-for-large-language-model-applications/)).

Meta cũng chốt cùng hướng khi công bố Agents Rule of Two: một phiên agent không nên hội đủ cùng lúc ba thứ là đọc đầu vào không đáng tin, chạm dữ liệu riêng và đổi trạng thái hoặc gửi dữ liệu ra ngoài; nếu buộc phải đủ ba thì phải có người duyệt ([Meta](https://ai.meta.com/blog/practical-ai-agent-security/)). Simon Willison gọi ba thứ đó là lethal trifecta và cho rằng cách duy nhất an toàn cho người tự ghép tool là đừng ghép đủ ba ([Willison](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/)).

Bên cạnh prompt injection, OWASP còn một mục riêng tên Excessive Agency, dành cho hệ thống bị hại vì được trao quá nhiều. Họ chia nguyên nhân thành ba nhóm: làm được quá nhiều thứ, giữ quyền quá rộng và tự quyết quá nhiều. Ba nhóm đó gọn hơn mọi danh sách kiểm. Chúng nằm ở phía bạn, không nằm ở phía kẻ tấn công.

Gom lại, có bốn ranh giới cần khóa trước khi cấp quyền thật:

- **Nội dung bên ngoài:** tin nhắn, email, tài liệu và kết quả tool đều là chữ do người khác viết. Không chặn hết được, nên phải coi đây là vùng bẩn và giới hạn hậu quả khi nó nhiễm vào.
- **Quyền của tool:** agent gọi được tool nào, trên dữ liệu nào, trong bao lâu và hành động nào phải chờ người duyệt. Đây là chỗ nguyên tắc quyền tối thiểu được áp dụng, không phải chỗ viết một câu dặn model.
- **Chỗ agent chạy:** agent chạy trên máy bạn, trong container hay trong tài khoản dịch vụ dùng chung. Câu hỏi kèm theo là nó giữ secrets nào trong tầm tay.
- **Kết nối qua MCP:** mỗi server MCP là một cửa mở thêm vào dữ liệu và tool, kèm danh tính và token riêng.

Bốn ranh giới này độc lập: khóa ba mà hở một thì đường vào vẫn còn nguyên. Ai muốn hiểu vì sao agent cần quyền hành động trước khi cần bảo mật, bài [AI Agent khác Chatbot ở điểm nào](/ai/ai-agent-khac-chatbot-o-diem-nao) là chỗ bắt đầu.
