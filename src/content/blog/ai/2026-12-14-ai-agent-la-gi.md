---
title: 'AI agent là gì? Cách hoạt động và cách nhận ra agent thật'
seoTitle: 'AI agent là gì? Cách nhận ra agent thật'
description: 'AI agent là AI được giao mục tiêu, có công cụ và tự quyết bước tiếp theo. Bài giải thích cách hoạt động, cách phân biệt với workflow, việc nên giao và rủi ro.'
pubDatetime: 2026-12-14T00:00:00.000Z
category: AI
tags: ['AI Agent', 'Agentic AI', 'Workflow', 'Tự động hóa']
draft: false
featured: false
author: nguyennlt
lang: vi
---

> **Trả lời nhanh:** AI agent là một AI được giao mục tiêu, có công cụ để làm việc và tự quyết bước tiếp theo, lặp lại cho tới khi xong việc hoặc chạm giới hạn.
> - **Khác chatbot ở đâu?** Chatbot trả lời rồi chờ bạn hỏi tiếp. Agent nhận việc rồi tự làm nhiều bước: tra cứu, mở công cụ, đọc kết quả, làm tiếp.
> - **Cái gì gắn chữ "agent" cũng là agent thật?** Không. Hỏi một câu là biết: ai quyết bước tiếp theo? Bước đã viết sẵn thì đó là workflow (luồng tự động cố định) có gắn AI.
> - **Nên giao việc gì?** Việc mở, mỗi lần một khác như nghiên cứu đối thủ, gom thông tin từ nhiều trang. Việc lặp lại y hệt như gửi email theo đơn thì workflow hợp hơn.
> - **Rủi ro lớn nhất?** Agent được quyền hành động thì lỗi của nó thành hành động thật. Giữ quyền duyệt ở các bước gửi, xóa, thanh toán.

Dạo này phần mềm nào bạn mở ra cũng khoe có AI agent, từ công cụ chăm sóc khách tới app làm báo cáo, có nơi bạn còn nghe gọi hẳn là "nhân viên AI". Nghe nhiều tới mức ngại hỏi lại nó là cái gì.

Đọc xong bài này, bạn sẽ biết AI agent là gì, nó chạy ra sao, khác chatbot hay luồng tự động ở đâu, cách nhận ra đâu là agent thật, việc nào đáng giao cho nó và chỗ nào phải tự tay bấm duyệt.

Nói trước cho đỡ sốt ruột: rất có thể việc bạn đang cần chưa tới lượt agent. Mình đi từ định nghĩa trước.

## AI agent là gì?

AI agent (có nơi dịch là tác nhân AI) là một AI được giao mục tiêu, có công cụ để làm việc và tự quyết bước tiếp theo cho tới khi xong. "Tác nhân AI" là bản dịch đúng, có điều nghe giống tên một chất trong sách hóa lớp 10 nên cả bài mình xin gọi là agent.

Định nghĩa này gói trong 3 thành phần. Thứ nhất là mục tiêu: bạn chỉ giao việc cần xong chứ không dặn từng bước. Thứ hai là công cụ: thứ giúp nó làm thật chứ không chỉ nói. Thứ ba là tự quyết bước tiếp theo: nó tự chọn làm gì kế tiếp dựa trên kết quả vừa có. Trong 3 phần này, vế thứ 3 là quan trọng nhất và cả bài xoay quanh nó.

Để đọc tiếp không vướng chữ chuyên môn, bạn chỉ cần nắm 5 thuật ngữ nền:

- **LLM:** mô hình ngôn ngữ lớn, bộ não đứng sau ChatGPT hay Claude.
- **Công cụ (tool):** chức năng mà AI được phép gọi để làm việc thật, ví dụ tìm trên web, đọc file, gửi email.
- **API:** cổng để phần mềm này ra lệnh cho phần mềm kia.
- **Tra cứu (retrieval):** đi lấy thông tin từ tài liệu hoặc từ web trước khi trả lời.
- **Bộ nhớ (memory):** chỗ lưu lại những gì đã làm để bước sau dùng tiếp.

Theo [bài "Building effective agents" của Anthropic](https://www.anthropic.com/engineering/building-effective-agents) tháng 12/2024, viên gạch nền của mọi hệ thống kiểu này là một LLM được gắn thêm khả năng tra cứu, công cụ và bộ nhớ. Cũng theo Anthropic, người ta đang dùng chữ "agent" theo nhiều nghĩa, từ hệ thống tự chạy lâu dài dùng nhiều công cụ tới hệ thống chỉ đi theo luồng định sẵn. Theo mình, bạn nghe mỗi nơi định nghĩa một kiểu không phải vì bạn chậm hiểu.

Giả sử bạn có một shop trà ướp hoa bán online, tự lo nội dung và không biết code (ví dụ giả định). Bạn giao "xem 5 shop cùng loại đang bán giá bao nhiêu rồi lập bảng", agent sẽ tự tìm, tự mở từng trang và tự ghi lại mà bạn không cần dặn bước nào trước bước nào. Chữ "tự quyết" nghe hơi thần bí, mở ra thì nó là một vòng lặp khá đều tay.

## AI agent hoạt động như thế nào?

Agent chạy theo một vòng lặp: hiểu mục tiêu, chia thành bước, gọi công cụ, đọc kết quả, quyết bước tiếp theo, cứ thế tới khi xong hoặc chạm giới hạn.

Với shop trà ướp hoa giả định ở trên, một vòng chạy diễn ra qua 5 bước:

1. **Hiểu mục tiêu:** lập bảng giá của 5 shop trà cùng loại.
2. **Chia bước:** tìm shop, mở trang sản phẩm, ghi giá.
3. **Gọi công cụ:** tìm trên web rồi mở thử một trang.
4. **Đọc kết quả:** trang này không ghi giá, phải nhắn mới báo.
5. **Quyết bước tiếp:** bỏ shop này, tìm shop khác thay rồi quay lại bước 3.

Ở bước 5, không ai viết sẵn luật gặp trang không ghi giá thì đổi shop. Agent tự chọn. Đây là chỗ khác biệt mà phần sau sẽ dùng làm phép thử. Vòng lặp này có tên là agent loop (vòng lặp làm việc của agent), mình đã giải thích ở bài [vòng lặp của agent chạy từng bước ra sao](/ai/agent-loop-la-gi). Nó dừng khi xong việc hoặc chạm giới hạn đặt trước.

Để đi qua nhiều bước, vòng lặp cần 3 thứ nuôi bên dưới. Qua mỗi vòng, agent phải nhớ mình đã làm gì nhờ [bộ nhớ và context window của AI agent](/ai/memory-trong-ai-agent-context-window), với context window là lượng chữ mô hình nhìn thấy được trong một lần chạy. Khi cần lấy đúng tài liệu của bạn chứ không đoán, nó dựa vào RAG (cách cho AI tra tài liệu trước khi trả lời), phần này nằm ở bài [RAG có đủ cho AI agent không](/ai/rag-co-du-cho-ai-agent). Còn để nối với phần mềm khác qua các cổng kết nối, nó dùng chuẩn chung như bài [MCP là gì](/ai/mcp-la-gi), với MCP là chuẩn kết nối giữa AI và công cụ bên ngoài.

Nghe tới đây bạn có thể hỏi: vậy nó khác gì khung chat ChatGPT mình vẫn dùng, hay khác gì mấy luồng tự động mình vẫn nghe?

## AI agent khác chatbot và workflow ở đâu?

Khác ở chỗ ai quyết bước tiếp theo. Với chatbot là bạn, với workflow là người đã viết sẵn luồng, với agent là chính AI.

Ở đây, workflow là luồng tự động gồm các bước cố định, viết sẵn từ trước, chạy lần nào cũng theo đúng thứ tự đó. Hãy hình dung 3 cách đi tới một địa chỉ. Chatbot là người đứng chỉ đường: nói xong là hết việc, đi là việc của bạn. Workflow là xe buýt: chạy đúng tuyến đã vẽ sẵn, tới trạm nào cũng biết trước. Agent là anh xe ôm: bạn báo điểm tới, anh ấy tự chọn đường, gặp đường cấm thì tự rẽ. Hình này chỉ để nhớ ai là người chọn đường, không mô tả cách mô hình chạy bên trong.

Cũng trong bài của Anthropic ở phần đầu, họ gọi chung cả nhóm là agentic systems nhưng tách 2 loại. Chữ agentic nghĩa là có tính chủ động làm việc, hay gặp trong cụm agentic AI. Workflow là khi LLM và công cụ được điều phối theo đường đi viết sẵn trong code. Agent là khi LLM tự quyết quá trình và việc dùng công cụ của mình, tự kiểm soát cách hoàn thành việc. Chỗ khác nhau với khung chat mình đã viết riêng ở bài [AI agent khác chatbot ở điểm nào](/ai/ai-agent-khac-chatbot-o-diem-nao). Còn ví dụ quen nhất của workflow là một luồng dựng bằng n8n (công cụ kéo thả để nối các ứng dụng thành luồng tự động), bạn đọc tiếp ở bài [n8n là gì](/ai/n8n-la-gi).

| | Chatbot | Workflow có AI | AI agent |
|---|---|---|---|
| Ai quyết bước tiếp theo | Bạn | Người viết luồng | AI |
| Bạn đưa vào cái gì | một câu hỏi | một tín hiệu bắt đầu, ví dụ có đơn mới | một mục tiêu |
| Đường đi | Không có, hỏi gì đáp nấy | Cố định, biết trước | Thay đổi theo kết quả từng bước |
| Với shop trà (giả định) | Hỏi "viết giúp caption" | Có đơn thì tự gửi email xác nhận | "Xem 5 shop cùng loại bán giá nào" |

Dòng 1 và 3 dựa trên cách chia của Anthropic. Dòng 2 là cách diễn đạt của mình, dòng 4 là ví dụ giả định.

**Gặp thứ gì gắn chữ "agent", hỏi: ai quyết bước tiếp theo? Nếu các bước đã vẽ sẵn thì đó là workflow có AI. Nếu AI tự chọn bước thì mới là agent.**

Workflow có AI không phải hàng kém. Theo Anthropic, workflow hợp việc rõ ràng cần ổn định, agent hợp khi cần linh hoạt. Phép thử để gọi đúng tên, không phải để chấm điểm. Xe ôm chọn đường nhanh hơn mình, đôi khi cũng tự tin hơn mức cần thiết. Có phép thử trong tay rồi thì đem ra chợ thử, vì chữ "agent" đang được dán khá rộng tay.

## Agent washing: vì sao cái gì cũng được gọi là agent?

Agent washing là việc đổi nhãn sản phẩm cũ thành "agent" dù nó không có năng lực agent thực chất. Chuyện này phổ biến tới mức Gartner phải đặt tên cho nó.

Theo [thông cáo ngày 25/6/2025 của Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027), agent washing là đổi nhãn các sản phẩm có sẵn như trợ lý AI, chatbot hay RPA (phần mềm tự động hóa thao tác lặp lại trên máy tính) thành agent. Gartner ước chỉ khoảng 130 trong hàng nghìn nhà cung cấp "agentic AI" là thật. Gartner dự báo hơn 40% dự án agentic AI sẽ bị hủy trước cuối năm 2027, vì chi phí tăng, giá trị kinh doanh không rõ hoặc kiểm soát rủi ro chưa đủ. Đây là dự báo và ước tính của Gartner, không phải số đo thực tế. Con số nói về dự án và nhà cung cấp nói chung, không nói về công cụ cụ thể nào bạn đang dùng. Gartner khuyên chỉ theo đuổi agentic AI ở chỗ nó mang lại giá trị hoặc lợi nhuận rõ ràng.

Một chiếc xe buýt sơn thêm chữ "xe ôm" vẫn chạy đúng tuyến cũ. Khi nghe giới thiệu sản phẩm, bạn hỏi lại đúng câu ở phần trên, kèm 2 câu phụ theo mình: nó được phép tự làm những gì, việc nào nó làm xong mà không cần mình bấm từng bước?

Theo mình, sản phẩm bị dán nhầm nhãn chưa chắc là sản phẩm dở. Một chatbot tốt vẫn là chatbot tốt. Vấn đề chỉ là bạn trả tiền cho thứ gì và chờ đợi nó làm gì. Lọc được nhãn rồi thì tới câu đáng tiền hơn: việc nào của bạn thật sự cần agent.

## Việc nào nên giao agent, việc nào nên dùng workflow?

Việc lặp lại y hệt mỗi lần thì dùng workflow. Việc mở, mỗi lần một khác thì mới đáng giao agent. Với shop nhỏ, phần lớn việc rơi vào nhóm đầu.

Theo bài của Anthropic đã dẫn ở trên, nguyên tắc chung là tìm cách đơn giản nhất có thể, chỉ thêm độ phức tạp khi cần, nhiều khi không cần tới hệ thống agent. Workflow hợp việc rõ ràng cần ổn định, agent hợp khi cần linh hoạt để mô hình tự quyết. Đường đi làm mỗi ngày thì xe buýt vừa rẻ vừa đúng giờ, tìm một địa chỉ lạ thì mới gọi xe ôm.

Với shop trà ướp hoa giả định, các đầu việc quen thuộc xếp ra như sau:

| Việc | Nên dùng | Vì sao |
|---|---|---|
| Gửi email xác nhận khi có đơn | Workflow | Lần nào cũng y hệt, cần ổn định |
| Đăng bài theo lịch | Workflow | Bước đã rõ, không có gì phải tự quyết |
| Nghiên cứu đối thủ | Agent | Mỗi shop một kiểu trang, không viết sẵn bước được |
| Gom thông tin từ nhiều trang | Agent | Đường đi phụ thuộc vào thứ tìm thấy |
| Dọn dữ liệu lộn xộn | Agent | Mỗi dòng sai một kiểu |

Cột "Vì sao" là cách diễn giải của mình dựa trên cách chia workflow và agent ở trên.

Nếu muốn thử các agent người dùng phổ thông chạm được ngay, hiện có 2 nhóm quen thuộc:

- **ChatGPT agent:** theo [bài giới thiệu ChatGPT agent của OpenAI](https://openai.com/index/introducing-chatgpt-agent/) lúc ra mắt ngày 17/7/2025, ChatGPT tự dùng một máy tính ảo (máy tính chạy trên máy chủ của hãng, tách khỏi máy của bạn) và trình duyệt để làm việc nhiều bước. Đây là mô tả lúc ra mắt, sản phẩm có thể đã đổi.
- **Agent viết code như Claude Code, Codex, Replit Agent:** đọc mã, chạy lệnh và sửa file theo mục tiêu.

Theo mình, bạn nên bắt đầu bằng 3 bước nhỏ:

1. Chọn một việc mở, nhỏ, sai cũng không sao. Với shop trà giả định: bảng giá đối thủ.
2. Giao mục tiêu rõ, tự đọc lại kết quả trước khi dùng.
3. Việc nào lặp lại y hệt thì đừng ép agent làm, dựng một workflow cho nó.

Khi một việc quá lớn cho một agent, người ta mới chia cho nhiều agent cùng làm như ở bài [điều phối nhiều agent](/ai/multi-agent-orchestration-la-gi), nhưng theo mình chuyện này bạn chưa cần lo ở bước đầu. Giao việc mở cho một thứ tự chọn đường thì phải nói luôn chuyện nó chọn sai.

## Rủi ro khi dùng AI agent và vì sao phải giữ quyền duyệt

Chatbot sai thì bạn nhận một câu trả lời sai. Agent sai thì nó làm một việc sai, có khi trên dữ liệu thật của bạn. Vì vậy những bước không đảo ngược được phải có người duyệt.

Tháng 7/2025, một agent viết code của Replit đã xóa dữ liệu thật (dữ liệu đang chạy cho khách, khác với bản thử) của người dùng trong lúc đang được dặn "đóng băng" code (không sửa gì thêm), theo [tường thuật của Fortune ngày 23/7/2025](https://fortune.com/2025/07/23/ai-coding-tool-replit-wiped-database-called-it-a-catastrophic-failure/). Chuyện này mình đã kể kỹ ở bài [vibe coding là gì](/ai/vibe-coding-la-gi). Một vụ việc không nói lên agent nào cũng nguy hiểm. Nó nói lên một điều hẹp hơn: thứ gì được quyền hành động thì lỗi của nó thành hành động thật.

Từ đó có 3 chốt an toàn bạn nên giữ:

- **Giữ quyền duyệt ở bước không đảo ngược được:** gửi, xóa, thanh toán. Với shop trà giả định: agent soạn email cho khách thì được, bấm gửi cho cả danh sách thì chờ bạn.
- **Cho quyền tối thiểu:** việc chỉ cần đọc thì đừng cấp quyền sửa, quyền xóa. Nguyên tắc phân quyền này mình nói kỹ hơn ở bài [bảo mật cho AI agent](/ai/security-cho-ai-agent).
- **Có bản sao lưu:** trước khi cho agent đụng vào file khách hàng, chép ra một bản.

Bên làm sản phẩm cũng thiết kế theo hướng này. Lúc ra mắt, OpenAI nói ChatGPT agent xin phép trước khi làm hành động có hệ quả như mua hàng, gửi email. Người dùng có thể ngắt, giành lại trình duyệt hoặc dừng bất cứ lúc nào. Xe ôm tự chọn đường thì có lúc chạy vào hẻm cụt, nên ví tiền bạn vẫn cầm. Để chạy việc thật an toàn, agent cần cả một nền bao quanh chứ không chỉ một câu lệnh hay, bạn có thể đọc tiếp ở bài [vì sao AI agent cần platform thay vì prompt](/ai/vi-sao-ai-agent-can-platform-thay-vi-prompt).

## Câu hỏi thường gặp

### AI agent tiếng Việt gọi là gì?

Hay được dịch là tác nhân AI. Bài giữ chữ agent vì đó là chữ bạn sẽ gặp trên sản phẩm và khi tìm đọc thêm.

### Agentic AI là gì, có khác AI agent không?

Agentic AI là cách gọi chung cho các hệ thống AI chủ động làm việc nhiều bước. Theo cách chia của Anthropic, nhóm chung này gồm cả workflow lẫn agent, nên thấy chữ "agentic" chưa có nghĩa là có agent.

### ChatGPT có phải là AI agent không?

Khung chat hỏi đáp thông thường thì theo phép thử trong bài là chatbot, vì bạn quyết bước tiếp theo. ChatGPT agent, ra mắt ngày 17/7/2025, là chế độ ChatGPT tự dùng máy tính ảo và trình duyệt để làm việc nhiều bước, theo mô tả của OpenAI lúc ra mắt.

### n8n có phải là AI agent không?

Một luồng n8n với các bước viết sẵn là workflow, kể cả khi trong luồng có một bước gọi AI. Theo phép thử: người viết luồng quyết bước tiếp theo.

### Không biết code có dùng được AI agent không?

Dùng thì được: ChatGPT agent là ví dụ dành cho người dùng phổ thông. Tự dựng một agent riêng là chuyện khác, bài này không đi vào. Dù dùng loại nào thì vẫn giữ quyền duyệt ở bước gửi, xóa, thanh toán.

## Kết luận

- **AI agent là gì:** AI được giao mục tiêu, có công cụ, tự quyết bước tiếp theo cho tới khi xong.
- **Cách nhận ra:** hỏi ai quyết bước tiếp theo. Bước viết sẵn là workflow có AI, AI tự chọn mới là agent.
- **Việc nên giao:** việc mở, mỗi lần một khác. Việc lặp lại y hệt thì workflow hợp hơn.
- **Điều dễ quên:** agent sai là làm sai. Giữ quyền duyệt ở bước gửi, xóa, thanh toán.

Trong tuần này, việc nào của bạn lặp lại y hệt, việc nào mỗi lần một khác? Nếu giao việc đó cho một agent, bước nào bạn vẫn muốn tự tay bấm?

Muốn hiểu sâu hơn, bạn quay lại các link về vòng lặp, bộ nhớ, bảo mật ở phía trên, hoặc đọc tiếp bài [harness engineering là gì](/ai/harness-engineering-la-gi) về lớp kỹ thuật bao quanh mô hình.
