---
title: 'Vì sao AI Agent cần một platform, không chỉ một prompt?'
description: 'Prompt dặn AI Agent phải làm gì. Platform lo phần quanh prompt: nhớ tiến độ, giới hạn quyền, điểm dừng, người duyệt, nhật ký và kiểm thử.'
pubDatetime: 2026-08-04T04:44:08Z
modDatetime: 2026-09-27T07:06:05Z
category: AI
tags: [ai-agent, agent-platform, llm, orchestration, ai-engineering]
ogImage: /images/blog/vi-sao-ai-agent-can-platform-thay-vi-prompt/hero-prompt-vs-platform.webp
draft: false
featured: false
author: nguyennlt
lang: vi
---

> **Trả lời nhanh:** Prompt dặn model phải làm gì trong một lượt, còn platform là các năng lực quanh model giúp AI Agent làm việc thật: nhớ tiến độ, giới hạn quyền, biết lúc dừng, xin người duyệt, ghi nhật ký và kiểm thử.
> - **Có bắt buộc mua platform không?** Không, team nhỏ có thể tự dựng phần tối thiểu.
> - **Khi nào chỉ cần prompt?** Khi việc xong trong một lượt, chỉ đọc, không đổi gì bên ngoài và có người kiểm tra.
> - **Khi nào cần platform?** Khi agent ghi dữ liệu, chuyển tiền hoặc làm việc khó hoàn tác. Agent chỉ đọc mà chạy nhiều bước thì ít nhất cần giới hạn và nhật ký.
> - **Nên bắt đầu từ đâu?** Từ bước rủi ro nhất, thêm đúng một lớp bảo vệ cho bước đó.

Viết một prompt tốt cho AI Agent không quá khó. Bản chạy thử trả lời trơn tru, ai xem cũng gật đầu. Chuyện khó bắt đầu khi agent làm việc thật: tự gọi tool, chạm vào đơn hàng, chuyển tiền thật. Lúc đó mỗi lỗi đều có giá.

Phản xạ quen thuộc là viết prompt dài thêm. Prompt dài hơn thường chỉ dài hơn chứ không giỏi hơn, vì phần lớn chỗ hỏng không nằm trong câu chữ.

Nếu bạn đang tính cho AI làm việc thật, hãy cùng mình tìm hiểu phần nào prompt lo được, phần nào cần platform và nên dựng tới mức nào.

![Robot agent của shop giày cầm tờ giấy ghi Prompt, lời dặn. Quanh robot là vòng Platform gồm sáu thứ: nhớ tiến độ, giới hạn quyền, biết lúc dừng, người duyệt, nhật ký và kiểm thử.](/images/blog/vi-sao-ai-agent-can-platform-thay-vi-prompt/hero-prompt-vs-platform.webp)

_Prompt chỉ là tờ lời dặn agent cầm trong tay. Platform là sáu thứ bao quanh giúp agent làm việc thật mà không hoàn tiền hai lần hay vượt quyền._

## Prompt, agent và platform khác nhau thế nào?

Prompt là lời dặn cho model trong một lượt trả lời. Agent là chương trình trong đó model tự quyết bước tiếp theo và gọi tool để làm xong một việc. Platform là tập năng lực quanh model để agent làm việc thật, không nhất thiết là sản phẩm phải mua.

Muốn phân biệt nhanh, hãy hỏi ai quyết định bước tiếp theo. Anthropic gọi [hệ thống mà model và tool đi theo đường định sẵn trong code là workflow](https://www.anthropic.com/engineering/building-effective-agents), còn agent là hệ thống mà model tự điều khiển quy trình và cách dùng tool. Agent khác chatbot ra sao thì có bài [AI Agent khác Chatbot ở điểm nào](/ai/ai-agent-khac-chatbot-o-diem-nao).

OpenAI mô tả [agent gồm ba phần cốt lõi: model, tool và lời hướng dẫn](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/). Phần lớn lời hướng dẫn nằm trong prompt, nên prompt vẫn bắt buộc, chỉ là chưa đủ để agent làm việc thật.

Hãy hình dung prompt là bản mô tả công việc cho một nhân viên bán hàng mới. Platform là quy trình quanh người đó: sổ ghi đơn, quy định ai được mở két, chữ ký quản lý cho khoản hoàn lớn, biên lai cùng buổi hướng dẫn trước khi đổi quy định. Hình ảnh này chỉ để nắm quan hệ giữa hai thứ, không phải mô tả kỹ thuật.

Nếu đọc tài liệu kỹ thuật, bạn sẽ gặp hai chữ harness và runtime. Theo [cách chia lớp riêng của Cloudflare](https://developers.cloudflare.com/agents/harnesses/), harness (lớp điều khiển hành vi agent) lo agent làm gì trong mỗi lượt, còn runtime giữ cho agent chạy bền qua thời gian và lỗi. Phần đầu được giải thích kỹ trong bài [Harness Engineering là gì](/ai/harness-engineering-la-gi).

## Khi nào chỉ cần prompt là đủ?

Khi việc xong trong một lượt, model chỉ đọc dữ liệu bạn đưa vào, không đổi gì bên ngoài và có người xem lại kết quả. Dựng thêm agent ở đây thường chỉ tốn tiền và thời gian.

![Ba cột từ đơn giản đến phức tạp: Prompt chạy một lượt, Workflow đi theo các bước do code quyết định, Agent tự chọn đường và tool vì model quyết định bước.](/images/blog/vi-sao-ai-agent-can-platform-thay-vi-prompt/prompt-workflow-agent.webp)

_Code quyết định bước thì là workflow, model quyết định bước thì là agent. Hãy bắt đầu từ cột đơn giản nhất còn làm được việc._

Ví dụ: tóm tắt tài liệu dài, phân loại phản hồi của khách, viết nháp email để bạn sửa rồi gửi, gợi ý tiêu đề cho bài đăng sản phẩm mới.

Anthropic cũng khuyên tìm giải pháp đơn giản nhất và chỉ tăng độ phức tạp khi cần, có khi nghĩa là không dựng agent nào.

Microsoft khuyên [dùng mức phức tạp thấp nhất đáp ứng yêu cầu một cách ổn định](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/ai-agent-design-patterns): nếu prompt engineering (kỹ thuật tối ưu câu lệnh gửi vào model) đã giải được bài toán thì không cần agent.

Giữa prompt và agent còn một bậc hay bị bỏ qua: workflow cố định. Quy tắc nằm trong code, model chỉ được gọi ở vài điểm, nên dễ kiểm tra hơn agent.

## Agent hoàn tiền hỏng ở đâu khi làm việc thật?

Một agent làm việc thật hiếm khi hỏng ở câu chữ. Nó hỏng ở những chỗ prompt không với tới.

Để dễ hình dung, giả sử một shop giày online nhỏ dùng AI Agent xử lý yêu cầu hoàn tiền. Đây là ví dụ mình tự đặt ra, không có thật. Prompt viết rất kỹ, có cả dòng dặn không hoàn tiền hai lần. Một tin nhắn "cho em hoàn tiền đôi giày size 40" nghe đơn giản, nhưng agent phải đi qua cả chuỗi bước:

1. Xác minh người nhắn là chủ đơn, tìm đơn hàng.
1. Đọc chính sách, kiểm tra đơn đã được hoàn chưa.
1. Tính số tiền cần hoàn.
1. Xin duyệt nếu vượt mức cho phép.
1. Gọi cổng thanh toán, ghi lại giao dịch.
1. Báo kết quả cho khách.
1. Xử lý khi một bước giữa chừng bị lỗi.

Mỗi bước là một chỗ có thể hỏng:

| Chuyện hỏng trong ca hoàn tiền | Thứ còn thiếu quanh prompt |
| --- | --- |
| Hệ thống khởi động lại, agent quên đã hoàn nên hoàn lần nữa | Chỗ nhớ tiến độ và khóa chống trùng |
| Agent dùng chung tài khoản quyền rộng, gọi được việc không nên làm | Quyền hạn đặt ngoài model |
| Agent đi vòng giữa tra chính sách và hỏi lại khách, tốn tiền mãi | Giới hạn số bước, thời gian, chi phí |
| Khách nài nỉ, agent tự hoàn một khoản lớn | Điểm dừng chờ người duyệt |
| Khách khiếu nại, shop chỉ thấy câu trả lời cuối | Nhật ký từng bước (trace) |
| Sửa prompt cho ca hoàn trễ hạn, làm hỏng ca đơn đã hoàn một phần | Bộ tình huống kiểm thử (eval) |

![Sáu ô minh họa robot hoàn tiền gặp sự cố: quên đã hoàn, quyền quá rộng, lặp mãi, tự hoàn khoản lớn, không tra được, sửa chỗ này hỏng chỗ kia.](/images/blog/vi-sao-ai-agent-can-platform-thay-vi-prompt/six-failures.webp)

_Sáu kiểu hỏng của agent hoàn tiền. Không kiểu nào sửa được bằng cách viết lại câu chữ trong prompt._

Điều cần nhớ nhất: viết "đừng hoàn tiền hai lần" vào prompt không tạo ra khóa chống hoàn trùng. OWASP, tổ chức chuyên về an toàn phần mềm, viết rằng [các kiểm soát quan trọng như tách quyền và kiểm tra giới hạn quyền không được giao cho LLM (Large Language Model)](https://genai.owasp.org/llmrisk/llm072025-system-prompt-leakage/), dù qua system prompt (lời dặn nền gửi kèm mọi lượt) hay cách khác.

## Sáu thứ platform lo mà prompt không lo được

Sáu mục dưới đây đi theo đúng sáu dòng của bảng trên. Mỗi mục là một thứ nằm ngoài model, chạy bằng code hoặc bằng người, nên khách khó dụ agent bỏ qua được.

![Luồng hoàn tiền có platform: tin nhắn khách, xác minh đơn kèm lưu tiến độ, hỏi có vượt mức không, khoản lớn thì chờ chủ shop duyệt, hoàn tiền qua khóa chống trùng rồi báo khách. Bên dưới là nhật ký ghi từng bước.](/images/blog/vi-sao-ai-agent-can-platform-thay-vi-prompt/refund-with-platform.webp)

_Cùng một ca hoàn tiền, giờ có chỗ lưu tiến độ, bước chờ chủ shop duyệt với khoản lớn, khóa chống hoàn trùng và nhật ký ghi lại từng bước._

### Nhớ đã làm tới đâu

Model không tự nhớ gì giữa các lần gọi: [mỗi yêu cầu tạo văn bản là độc lập và không giữ trạng thái](https://developers.openai.com/api/docs/guides/conversation-state), theo OpenAI. Vì vậy tiến độ như đã xác minh đơn hay đang chờ duyệt phải được lưu ngoài model và còn nguyên sau khi khởi động lại. Chuyện này có bài riêng: [Memory trong AI Agent](/ai/memory-trong-ai-agent-context-window).

Một cách làm là lưu checkpoint (bản chụp tiến độ sau mỗi bước). [LangGraph là một ví dụ](https://docs.langchain.com/oss/javascript/langgraph/checkpointers): lượt chạy tiếp tục được từ bước thành công gần nhất hoặc tạm dừng chờ người.

Phần còn lại là idempotency (chạy lại không tạo thêm hành động). Stripe cho gửi kèm [khóa idempotency](https://docs.stripe.com/api/idempotent_requests) để khi gửi lại vì lỗi mạng, thao tác không chạy hai lần. Cổng thanh toán khác có hỗ trợ việc này không thì bạn cần tự kiểm tra.

### Chỉ được làm đúng việc được giao

Quyền hạn phải chặn ở tool và hệ thống phía sau, không nằm trong prompt. OWASP khuyên [đặt việc kiểm tra quyền ở hệ thống phía sau](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/) thay vì để LLM quyết hành động nào được phép.

Với shop giày, tool hoàn tiền chạy dưới tài khoản riêng quyền hẹp, chỉ thao tác trên đơn đang xử lý và ghi lại mọi lần gọi. Khách dụ dỗ agent đến đâu, tài khoản đó cũng không mở được sang việc khác. Muốn đi sâu thì đọc [Security cho AI Agent](/ai/security-cho-ai-agent).

### Biết lúc nào phải dừng

Agent chạy vòng lặp tới khi gặp điều kiện thoát. OpenAI kể ra [các điều kiện như gọi tool, trả về kết quả có cấu trúc, gặp lỗi hoặc chạm số lượt tối đa](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/). Microsoft khuyên [đặt giới hạn số vòng lặp](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/ai-agent-design-patterns) để tránh gọi tool mãi không dứt.

Các giới hạn nên có: số bước tối đa, ngân sách chi phí mỗi lượt, số lần gọi mỗi tool, thời gian chạy tối đa và số lần thử lại trước khi chuyển cho người. Chúng nằm trong code, vì một dòng "đừng thử quá nhiều lần" trong prompt không chặn được gì. JetBrains lưu ý [phần điều phối này áp dụng cả cho một agent đơn lẻ](https://www.jetbrains.com/pages/ai-agents/architecture/ai-agent-orchestration/): agent vẫn cần thứ theo dõi bước nào đã xong và khi nào dừng. Vòng lặp đó chạy ra sao thì xem [Agent Loop là gì](/ai/agent-loop-la-gi).

### Hỏi người trước khi làm việc lớn

Hướng dẫn của OpenAI nhắc ở trên còn nêu hai lý do chính để con người can thiệp: agent lỗi vượt ngưỡng, hoặc hành động rủi ro cao như hủy đơn, duyệt khoản hoàn lớn hay thanh toán. Tài liệu này cũng coi guardrail (hàng rào an toàn) là một lớp trong phòng thủ nhiều tầng.

Với shop giày, khoản dưới mức chính sách thì agent tự xử lý. Khoản lớn hơn thì lượt chạy tạm dừng, giữ nguyên tiến độ nhờ checkpoint ở mục đầu rồi chờ chủ shop duyệt. Một guardrail chỉ hiệu quả khi model chịu hợp tác thì chưa phải guardrail thật.

### Ghi lại để tra được vì sao

Trace là nhật ký từng bước của một lượt chạy: model, phiên bản prompt, từng lần gọi tool, lần thử lại, lần duyệt, chi phí và trạng thái cuối. Một khoản hoàn sai có thể do model tính nhầm, do tool trả thông tin đơn cũ hoặc do quy trình bỏ bước kiểm tra. Chỉ nhìn câu trả lời cuối thì không biết là nguyên nhân nào.

### Kiểm thử trước khi sửa lời dặn

Chỉnh prompt bằng thử tay thì lúc đầu nhanh, về sau thành mò mẫm: sửa xong ca hoàn trễ hạn, khó biết ca đơn đã hoàn một phần còn đúng không. Bộ eval gồm các tình huống thật, kể cả ca từng hỏng. Nó chấm từng bước chứ không chỉ đáp án cuối, rồi so các phiên bản với nhau.

Chấm từng bước quan trọng vì agent có thể ra đúng số tiền qua bước sai, như bỏ qua kiểm tra hoàn trùng. Chỉ chấm kết quả cuối là đang thưởng cho một thói quen nguy hiểm. Với MLflow của Databricks, [cùng một bộ chấm dùng được khi đánh giá thử và khi theo dõi lúc chạy thật](https://docs.databricks.com/aws/en/mlflow3/genai/concepts/core-concepts), dù phần theo dõi [vẫn ở bản Beta](https://docs.databricks.com/aws/en/mlflow3/genai/eval-monitor/production-monitoring).

## Có cần dựng một hệ thống lớn ngay từ đầu không?

Không. Bạn leo từng bậc theo hai câu hỏi khác nhau. Từ mức 1 lên mức 2 là chuyện rủi ro của hành động, không phải số bước: OpenAI gợi ý [chấm rủi ro từng tool](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/) theo chỉ đọc hay được ghi, hoàn tác được không, cần quyền gì và ảnh hưởng tài chính tới đâu. Từ mức 2 lên mức 3 là chuyện có bao nhiêu agent hoặc team cần dùng chung một bộ kiểm soát. Mình chia thành ba mức dừng như sau.

![Ba bậc thang: Mức 1 là prompt có người kiểm tra, Mức 2 là agent có khung chạy với sổ, khóa và biển dừng, Mức 3 là platform dùng chung cho nhiều agent. Mũi tên từ mức 1 lên mức 2 ghi rủi ro hành động, mũi tên từ mức 2 lên mức 3 ghi nhiều agent dùng chung.](/images/blog/vi-sao-ai-agent-can-platform-thay-vi-prompt/three-levels.webp)

_Hành động rủi ro hơn thì lên mức 2. Nhiều agent cần dùng chung một bộ kiểm soát thì mới lên mức 3. Agent hoàn tiền của shop giày dừng ở mức 2._

### Mức 1: một tính năng dùng prompt

Việc xong trong một lượt, chỉ đọc, có người kiểm tra. Chỉ cần lưu các phiên bản prompt cùng một bộ tình huống thử nhỏ để so trước và sau khi sửa.

### Mức 2: một agent có khung chạy tối thiểu

Agent hoàn tiền của shop giày thuộc mức này. Cần chỗ lưu tiến độ, danh sách tool được phép, trần số bước và chi phí, nhật ký, hàng chờ duyệt cho việc chuyển tiền cùng vài tình huống eval. Team nhỏ thường làm vừa trong cùng một phần mềm.

### Mức 3: một platform dùng chung cho nhiều agent

Khi số agent tăng, IBM mô tả các tổ chức [ngày càng cần cách quản lý agent tập trung](https://www.ibm.com/think/topics/ai-agent-management); nhiều nơi dùng một control plane (lớp điều khiển nền tảng) nối điều phối, quản trị và theo dõi.

Nguyên tắc: chuẩn hóa những gì đã lặp lại, đừng dựng lớp trừu tượng cho thứ chưa tồn tại.

## Nếu dùng một nền tảng agent có sẵn, nên hỏi những gì?

Hãy hỏi xem sản phẩm có lo đủ sáu thứ ở trên không, thay vì đếm tính năng. Sáu câu dưới đây đi đúng thứ tự đó, để hỏi bên bán hoặc tự tìm trong tài liệu:

1. Lỗi giữa chừng thì agent chạy tiếp được mà không làm trùng việc cũ không?
1. Có giới hạn quyền cho từng tool không, hay agent dùng chung tài khoản quyền rộng?
1. Có đặt trần chi phí và số bước cho mỗi lượt không?
1. Có bước duyệt cho hành động liên quan tới tiền hoặc khó hoàn tác không?
1. Có xem lại từng bước agent đã làm trong một lượt chạy không?
1. Có chạy thử được một bộ tình huống trước khi đổi lời dặn không?

Sản phẩm không trả lời được mấy câu này thì cùng lắm là một prompt khoác giao diện đẹp. Vẫn dùng được, nhưng chỉ nên giao những việc chỉ cần prompt.

## Những hiểu lầm hay gặp

Vài niềm tin dưới đây khiến nhiều người bỏ qua mấy câu hỏi trên. Phần lớn đến từ việc gán cho model việc của hệ thống xung quanh.

| Bạn có thể đọc thấy | Thực tế |
| --- | --- |
| AI Agent tự học liên tục, càng dùng càng giỏi | Như OpenAI ghi ở phần trên, mỗi lần gọi model là độc lập; agent chỉ nhớ khi hệ thống lưu và gửi lại thông tin, nên nó không tự giỏi lên sau mỗi lần dùng |
| Agent tự quyết, không cần con người | OpenAI khuyên có người can thiệp với hành động rủi ro cao như duyệt khoản hoàn lớn |
| Prompt càng chặt, agent càng an toàn | OWASP: kiểm soát quyền không được giao cho LLM qua system prompt |
| Platform là một phần mềm chọn từ danh sách top 10 | Platform là tập năng lực, không phải một món hàng; Anthropic khuyên bắt đầu bằng cách gọi thẳng model, vì nhiều pattern agent [chỉ cần vài dòng code](https://www.anthropic.com/engineering/building-effective-agents) |

## Câu hỏi thường gặp

Bốn câu dưới đây thường còn sót lại sau khi đọc xong phần chính, nhất là khi bạn đã có một prompt khá ổn.

### Prompt engineering còn quan trọng không khi đã có platform?

Còn. Platform giữ agent không vượt quyền, không lặp mãi, không làm trùng, nhưng không sửa được lời dặn mơ hồ. Prompt không nói rõ chính sách đổi trả thì agent vẫn hiểu sai, chỉ là sai trong khuôn khổ an toàn hơn.

### Dùng một framework agent là đã có platform chưa?

Chưa chắc. Framework (bộ khung viết sẵn) giúp viết agent nhanh hơn nhưng có thể thiếu phần lưu tiến độ, giới hạn quyền, điểm dừng, người duyệt, nhật ký hay eval. Hãy so từng thứ trong sáu thứ ở trên, đừng dựa vào cái nhãn.

### Có nên bắt đầu bằng nhiều agent không?

Thường là không. Hướng dẫn của OpenAI nhắc ở trên cũng khuyên khai thác tối đa một agent trước rồi mới tách ra. Nhiều agent là thêm chỗ điều phối và thêm chỗ hỏng. Khi thật sự cần tách, bài [Multi-Agent Orchestration là gì](/ai/multi-agent-orchestration-la-gi) bàn tiếp.

### Agent chỉ đọc dữ liệu có cần platform không?

Cần ít hơn, vì rủi ro của hành động mới là thứ quyết định. Dù vậy, agent chạy nhiều bước vẫn nên có giới hạn số bước, chi phí và nhật ký để tra lại khi kết quả lạ.

## Kết luận: bắt đầu từ bước rủi ro nhất

Prompt nói cho agent biết phải làm gì. Platform đảm bảo agent làm việc đó mà không hoàn tiền hai lần, không vượt quyền, không chạy mãi.

Một bài tập khoảng một giờ: viết ra các bước thật của agent bạn đang dùng hoặc định dùng. Đánh dấu bước nào ghi dữ liệu, chuyển tiền hoặc có thể bị ngắt giữa chừng. Với mỗi bước đó, hỏi: "nếu bước này sai, mình biết bằng cách nào?". Bước đầu tiên chưa có câu trả lời là chỗ thêm một cái khóa, một bước duyệt hay một dòng nhật ký. Thêm xong thì dừng, đừng hứng lên dựng tiếp cả một platform.

Với shop giày, bước đó gần như chắc chắn là lúc gọi cổng thanh toán, nơi một lần khởi động lại có thể biến một khoản hoàn thành hai.

Muốn đọc tiếp, bài [Harness Engineering là gì](/ai/harness-engineering-la-gi) nói về phần quyết định agent làm gì mỗi lượt. Bài [Agent Loop là gì](/ai/agent-loop-la-gi) giải thích vì sao agent cần điều kiện dừng ngay từ đầu.
