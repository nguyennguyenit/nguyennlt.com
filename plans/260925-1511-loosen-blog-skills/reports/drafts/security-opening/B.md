---
title: 'Bảo mật cho AI Agent: bốn ranh giới trước khi cấp quyền thật'
description: 'AI Agent tự gọi tool và tự hành động. Bảo mật cho AI Agent là chốt bốn ranh giới trước khi bạn cấp quyền thật cho nó.'
pubDatetime: 2026-09-25T00:00:00.000Z
category: AI
tags: [ai-agent, ai-security, prompt-injection, sandbox, mcp]
draft: true
featured: false
author: nguyennlt
lang: vi
---

> **Trả lời nhanh:** Bảo mật cho AI Agent là chuyện giới hạn thứ agent được phép làm, không phải chuyện dặn nó trả lời cẩn thận hơn. Vì agent đọc dữ liệu bên ngoài rồi tự gọi tool, chỉ dẫn lạ và dữ liệu bẩn đi vào cùng một kênh văn bản, không có nhãn tin cậy. Bốn ranh giới cần chốt là dữ liệu đi vào, quyền của tool, sandbox và MCP (Model Context Protocol). Ví dụ minh họa đi suốt bài: một AI Agent tự xử lý yêu cầu hoàn tiền cho khách của một shop online.

Cửa sổ chat của một agent hoàn tiền trông rất gọn. Khách hỏi, agent trả lời đúng câu, có số tiền, có mã đơn, có câu xin lỗi vì hàng giao trễ. Nhưng thứ chạy phía sau câu trả lời đó không phải là chữ, mà là một cú bấm vào hệ thống đơn hàng thật. Cú bấm ấy do model quyết định.

Thử hình dung cảnh này. Ví dụ minh họa: agent được cấp quyền đọc đơn, tạo lệnh hoàn tiền và gửi email xác nhận cho khách. Một khách dán nguyên đoạn mô tả sản phẩm từ trang web khác vào ô ghi chú, trong đó có một câu chỉ dẫn lạ; agent đọc cả đoạn rồi làm theo câu đó. Thế là tiền ra khỏi shop cho một đơn chưa từng tồn tại. Người xử lý hậu quả là bạn, không phải model, vì model không có tài khoản ngân hàng.

Cái cửa sổ chat gọn gàng kia không nói gì về việc agent được phép làm gì. Nó chỉ cho bạn thấy kết quả cuối cùng, sau khi mọi chuyện đã xong. Cả bài này để chốt một việc: trước khi bấm nút cấp quyền, bạn cần tự trả lời được bốn câu hỏi về dữ liệu đi vào, quyền của tool, chỗ agent được chạy và đường kết nối ra bên ngoài. Cùng mình tìm hiểu nhé.
<!-- IMAGE: security-agent-overview-01 — ảnh đại diện, sơ đồ bốn ranh giới của một AI Agent (dữ liệu đi vào, quyền của tool, sandbox, MCP) kèm câu hỏi cần chốt ở từng ranh giới. -->

## Bảo mật cho AI Agent khác gì bảo mật phần mềm thường?

Bảo mật phần mềm thường canh những đường đi đã biết trước: ai được gọi hàm nào, dữ liệu nào được đọc, yêu cầu nào bị chặn. Với AI Agent, bạn phải trả lời thêm một câu khó hơn: sau khi agent tự chọn bước tiếp theo, nó được phép làm gì. Câu trả lời không nằm trong đoạn code bạn viết, mà nằm ở bộ quyền bạn cấp cho tool. Ranh giới giữa agent và chatbot nằm đúng ở chỗ này. Mình đã tách nó trong bài [AI Agent khác chatbot ở điểm nào](/ai/ai-agent-khac-chatbot-o-diem-nao): agent có tool và có quyền hành động.

<!-- IMAGE: security-agent-same-channel-02 — explainer, hai loại văn bản (chỉ dẫn của bạn và dữ liệu agent đọc về) chảy vào cùng một khe, còn bộ quyền của tool là van quyết định thiệt hại. -->

Phần khó không đến từ việc model yếu. OWASP xếp prompt injection, tức việc có người nhét chỉ dẫn độc hại vào nội dung mà agent đọc, ở vị trí số một trong Top 10 rủi ro cho ứng dụng LLM (Large Language Model) năm 2025 (mã LLM01:2025) và nói thẳng rằng chưa có cách chặn nào là chắc chắn. Trong danh sách cách giảm thiểu, họ khuyên tách nội dung bên ngoài ra và đánh dấu rõ đâu là phần không đáng tin.

Nói cách khác, chỉ dẫn của bạn và nội dung agent đọc về đi vào cùng một kênh, nên việc dán nhãn và giới hạn quyền quan trọng hơn việc dặn agent cẩn thận hơn (nguồn: [OWASP Top 10 for LLM Applications 2025](https://genai.owasp.org/resource/owasp-top-10-for-llm-applications-2025/)).

Nên phần lớn việc bảo mật cho AI Agent rơi vào câu hỏi thứ hai: nếu agent bị lừa thật thì thiệt hại dừng ở đâu. OWASP gọi nhóm rủi ro đó là excessive agency (quyền hành động quá rộng) và kể ba nguyên nhân gốc ([LLM06:2025 Excessive Agency](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/)):

- Quá nhiều tool: agent có những tool không cần cho việc đang làm
- Quá nhiều quyền: tool đọc hoặc sửa được dữ liệu mà việc đó không cần
- Quá nhiều tự chủ: hành động quan trọng chạy mà không chờ ai duyệt

Ba nguyên nhân này cũng là ba câu hỏi bạn tự đặt được, kể cả khi bạn không viết code. Đó là lý do nguyên tắc quyền tối thiểu quay lại ở đây và cũng là lý do OpenAI khuyên chỉ cấp cho agent đúng dữ liệu và quyền truy cập mà việc đó cần (nguồn: [OpenAI về prompt injection](https://openai.com/index/prompt-injections/)).

Quay lại agent hoàn tiền ở ví dụ minh họa trên. Nếu nó chỉ có một quyền là đọc trạng thái đơn hàng, một lần bị lừa làm bạn mất thời gian kiểm tra lại vài dòng nhật ký. Nếu nó có thêm quyền tạo lệnh hoàn tiền và quyền gửi email xác nhận, cùng một lần bị lừa đó làm bạn mất tiền thật và mất luôn niềm tin của khách. Bộ quyền quyết định thiệt hại, không phải độ thông minh của model. Nên câu hỏi tiếp theo là kẻ xấu vào bằng đường nào và vì sao dặn agent cẩn thận hơn không chặn được họ.
