---
title: 'Vì sao AI Agent cần một platform, không chỉ một prompt?'
description: 'Prompt dặn AI Agent phải làm gì. Platform lo phần quanh prompt: nhớ tiến độ, giới hạn quyền, điểm dừng, người duyệt, nhật ký và kiểm thử.'
pubDatetime: 2026-08-04T04:44:08Z
modDatetime: 2026-09-26T21:00:00Z
category: AI
tags: [ai-agent, agent-platform, llm, orchestration, ai-engineering]
ogImage: /images/blog/vi-sao-ai-agent-can-platform-thay-vi-prompt/hero-prompt-vs-platform.webp
draft: true
featured: false
author: nguyennlt
lang: vi
---

> **Trả lời nhanh:** Prompt là lời dặn cho model biết phải làm gì trong một lượt. Platform là các năng lực dùng chung quanh model để AI Agent làm việc thật: nhớ tiến độ, giới hạn quyền, biết lúc dừng, xin người duyệt, ghi nhật ký và kiểm thử.
> - **Platform có phải thứ bắt buộc phải mua không?** Không nhất thiết, một team nhỏ có thể tự dựng phần tối thiểu ngay trong ứng dụng của mình.
> - **Khi nào chỉ cần prompt?** Khi việc xong trong một lượt, chỉ đọc dữ liệu được đưa vào, không thay đổi gì bên ngoài và có người kiểm tra kết quả.
> - **Khi nào cần platform?** Khi agent tự chạy nhiều bước, ghi dữ liệu, chuyển tiền hoặc làm những việc khó hoàn tác.
> - **Nên bắt đầu từ đâu?** Từ bước rủi ro nhất trong quy trình, rồi thêm đúng một lớp bảo vệ cho bước đó.

Giả sử có một shop giày online nhỏ muốn dùng AI Agent để xử lý yêu cầu hoàn tiền. Đây là ví dụ minh họa mình tự đặt ra, không phải một hệ thống có thật. Prompt được viết rất kỹ: giọng lịch sự, chính sách đổi trả ghi rõ ràng, có cả dòng dặn không hoàn tiền hai lần. Bản chạy thử trả lời trơn tru, ai xem cũng gật gù.

Rồi agent bắt đầu làm việc thật. Hệ thống khởi động lại giữa chừng, một khách nài nỉ mãi không thôi, một lần sửa prompt cho ca này lại làm hỏng ca khác. Những chỗ hỏng này không sửa được bằng cách viết lại câu chữ. Mình cũng từng tin prompt nào chạy chưa ổn thì cứ viết dài thêm là xong, và bản dài nhất của mình chủ yếu chỉ dài hơn chứ không giỏi hơn.

Nếu bạn đang tính cho AI làm việc thật trong shop hay trong team, cùng mình tìm hiểu xem phần nào prompt lo được, còn phần nào phải đặt ở chỗ khác.

<!-- VISUAL_SLOT: hero-prompt-vs-platform -->

## Prompt, agent và platform khác nhau thế nào?

Prompt là lời dặn cho model biết phải làm gì trong một lượt trả lời. Agent là một chương trình trong đó model tự quyết định bước tiếp theo và gọi tool để hoàn thành một việc. Platform là tập năng lực dùng chung quanh model để agent làm việc thật, và platform không nhất thiết là một sản phẩm bạn phải mua.

Cách phân biệt nhanh nhất là hỏi: ai quyết định bước tiếp theo? Anthropic gọi [hệ thống mà model và tool được điều phối theo đường đi định sẵn trong code là workflow](https://www.anthropic.com/engineering/building-effective-agents), còn agent là hệ thống mà model tự điều khiển quy trình và cách dùng tool. Code quyết định thì đó là workflow. Model quyết định thì đó là agent. Nếu bạn vẫn chưa chắc agent khác một chatbot trả lời tin nhắn ở chỗ nào, bài [AI Agent khác Chatbot ở điểm nào](/ai/ai-agent-khac-chatbot-o-diem-nao) đi từ đúng câu hỏi đó.

OpenAI mô tả [agent gồm 3 phần cốt lõi: model, tool và lời hướng dẫn](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/). Phần lớn lời hướng dẫn nằm trong prompt. Vậy prompt vẫn bắt buộc phải có, chỉ là có prompt thôi thì chưa đủ để agent làm việc thật.

Bạn có thể hình dung prompt giống bản mô tả công việc đưa cho một nhân viên bán hàng mới. Platform là các quy trình của cửa hàng quanh người nhân viên đó: sổ ghi đơn, quy định ai được mở két, chữ ký quản lý cho khoản hoàn lớn, biên lai, và buổi hướng dẫn trước khi đổi quy định. Hình ảnh này chỉ để bạn nắm quan hệ giữa hai thứ, không phải bản mô tả kỹ thuật.

Cloudflare có [cách chia lớp riêng của họ](https://developers.cloudflare.com/agents/harnesses/): harness (lớp điều khiển hành vi agent) quyết định agent làm gì trong mỗi lượt, còn runtime giữ cho agent sống và chạy bền qua lỗi. Nếu bạn muốn biết lớp đầu tiên gồm những gì, bài [Harness Engineering là gì](/ai/harness-engineering-la-gi) giải thích kỹ hơn.

## Khi nào chỉ cần prompt là đủ?

Prompt là đủ khi việc xong trong một lượt, model chỉ đọc dữ liệu bạn đưa vào, không thay đổi gì bên ngoài và có người xem lại kết quả trước khi dùng. Trong vùng này, dựng thêm agent hay platform thường chỉ làm tốn thêm tiền và thời gian.

<!-- VISUAL_SLOT: prompt-workflow-agent -->

Vài việc quen thuộc nằm gọn trong vùng này:

- Tóm tắt một tài liệu dài để bạn đọc nhanh.
- Phân loại phản hồi của khách thành khen, chê hay hỏi về size.
- Viết nháp email trả lời khách, bạn sửa rồi mới gửi.
- Gợi ý vài tiêu đề cho bài đăng sản phẩm mới.

Các nhà làm model khuyên khá giống nhau. Anthropic khuyên [tìm giải pháp đơn giản nhất và chỉ tăng độ phức tạp khi cần](https://www.anthropic.com/engineering/building-effective-agents), có khi nghĩa là không dựng agent nào cả. Họ cũng nói rõ hệ thống dạng agent thường đánh đổi độ trễ và chi phí để lấy kết quả tốt hơn.

Microsoft xếp các lựa chọn thành bậc thang: gọi model trực tiếp, rồi một agent có tool, rồi nhiều agent phối hợp. Lời khuyên của họ là [dùng mức phức tạp thấp nhất đáp ứng yêu cầu một cách ổn định](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/ai-agent-design-patterns), và nếu prompt engineering (kỹ thuật tối ưu câu lệnh gửi vào model) giải được bài toán thì bạn không cần agent.

Giữa prompt và agent còn một bậc nhiều người bỏ qua: workflow cố định. Đường đi được biết trước, quy tắc nằm trong code, model chỉ được gọi ở vài điểm như đọc email của khách hay viết câu trả lời. Workflow dễ kiểm tra hơn agent vì bạn biết trước quy trình sẽ đi qua những bước nào.

## Agent hoàn tiền hỏng ở đâu khi làm việc thật?

Agent hoàn tiền hiếm khi hỏng ở câu chữ trong prompt. Chỗ hỏng nằm ở những phần prompt không với tới: nhớ đã làm tới đâu, quyền hạn, vòng lặp không dứt, phán đoán với khoản tiền lớn, khả năng tra lại và lỗi mới sau mỗi lần sửa.

Quay lại shop giày trong ví dụ. Một tin nhắn "cho em hoàn tiền đôi giày size 40" nghe đơn giản, nhưng agent phải đi qua cả một chuỗi bước:

1. Xác minh người nhắn đúng là chủ đơn hàng.
1. Tìm đơn hàng trong hệ thống.
1. Đọc chính sách đổi trả của shop.
1. Kiểm tra đơn này đã được hoàn tiền trước đó chưa.
1. Tính số tiền cần hoàn.
1. Xin duyệt nếu số tiền vượt mức cho phép.
1. Gọi cổng thanh toán để chuyển tiền.
1. Ghi lại giao dịch.
1. Báo kết quả cho khách.
1. Xử lý khi một bước giữa chừng bị lỗi.

Mỗi bước là một chỗ có thể hỏng. Bảng dưới ghép từng kiểu hỏng với phần còn thiếu quanh prompt:

| Chuyện hỏng trong ca hoàn tiền | Thứ còn thiếu quanh prompt |
| --- | --- |
| Hệ thống khởi động lại giữa chừng, agent quên đã hoàn và hoàn thêm lần nữa | Chỗ ghi nhớ tiến độ và khóa chống trùng |
| Agent dùng chung một tài khoản có quyền rộng, gọi được việc không nên làm | Quyền hạn đặt ngoài model |
| Agent đi vòng giữa tra chính sách và hỏi lại khách, tốn tiền mãi | Giới hạn số bước, thời gian, chi phí |
| Khách nài nỉ, agent tự hoàn một khoản lớn | Điểm dừng chờ người duyệt |
| Khách khiếu nại, shop chỉ thấy câu trả lời cuối | Nhật ký từng bước (trace) |
| Sửa prompt cho ca hoàn trễ hạn, vô tình làm hỏng ca đơn đã hoàn một phần | Bộ tình huống kiểm thử (eval) |

<!-- VISUAL_SLOT: six-failures -->

Câu cần nhớ nhất trong phần này: viết "đừng hoàn tiền hai lần" vào prompt không tạo ra một cái khóa chống hoàn trùng. Prompt chỉ là lời dặn, model có thể làm theo hoặc không. OWASP, tổ chức chuyên về an toàn phần mềm, viết rằng [các kiểm soát quan trọng như tách quyền và kiểm tra giới hạn quyền không được giao cho LLM (Large Language Model)](https://genai.owasp.org/llmrisk/llm072025-system-prompt-leakage/), dù qua system prompt hay cách nào khác. Những kiểm soát đó phải chạy theo cách cố định và kiểm tra lại được.

## Sáu thứ platform lo mà prompt không lo được

Sáu mục dưới đây đi theo đúng 6 dòng trong bảng trên, cùng thứ tự. Mỗi mục được mô tả bằng việc nó làm cho shop giày, không phải bằng tên công nghệ.

<!-- VISUAL_SLOT: refund-with-platform -->

### Nhớ mình đang làm tới đâu

Model không tự nhớ gì giữa các lần gọi. OpenAI ghi rõ [mỗi yêu cầu tạo văn bản là độc lập và không giữ trạng thái](https://developers.openai.com/api/docs/guides/conversation-state), nên ứng dụng phải tự lưu và gửi lại ngữ cảnh. Vì vậy tiến độ như "đã xác minh đơn" hay "đang chờ duyệt" phải được ghi ở đâu đó bên ngoài model và còn nguyên sau khi hệ thống khởi động lại. Chuyện memory (bộ nhớ) khác ngữ cảnh ra sao được bàn kỹ trong bài [Memory trong AI Agent](/ai/memory-trong-ai-agent-context-window).

Một cách làm là lưu checkpoint, tức bản chụp state sau mỗi bước. [LangGraph là một ví dụ](https://docs.langchain.com/oss/javascript/langgraph/checkpointers): nhờ checkpoint, lượt chạy có thể tiếp tục từ bước thành công gần nhất và có thể tạm dừng chờ người cập nhật. Đây chỉ là một ví dụ, không phải thư viện bắt buộc.

Phần còn lại là idempotency (chạy lại không tạo thêm một hành động). Stripe cho phép gửi kèm một [khóa idempotency](https://docs.stripe.com/api/idempotent_requests) để khi mạng lỗi và phải gửi lại, thao tác không bị thực hiện hai lần. Không phải cổng thanh toán nào cũng làm y hệt, nên bạn cần kiểm tra cổng mình dùng.

### Chỉ được làm đúng việc được giao

Quyền hạn phải được chặn ở tool và ở hệ thống phía sau, không nằm trong prompt. OWASP khuyên [đặt việc kiểm tra quyền ở các hệ thống phía sau](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/) thay vì dựa vào LLM để quyết định một hành động có được phép hay không.

AWS liệt kê trong lớp agent của họ [giới hạn quyền cho hành động và tool của agent, nhật ký kiểm tra, cùng cơ chế ngắt khi có hành vi bất thường](https://docs.aws.amazon.com/prescriptive-guidance/latest/govern-architect-agentic-ai/agents-layer.html).

Với shop giày, điều đó nghĩa là tool hoàn tiền chạy dưới một tài khoản riêng có quyền hẹp, chỉ thao tác được trên đơn đang xử lý, và mỗi lần gọi đều được ghi lại. Agent có bị khách dụ dỗ đến đâu thì tài khoản đó cũng không mở được sang việc khác. Phần an toàn này có bài riêng, [Security cho AI Agent](/ai/security-cho-ai-agent), nếu bạn muốn đi sâu.

### Biết lúc nào phải dừng

Agent chạy trong một vòng lặp cho tới khi gặp điều kiện thoát. OpenAI kể ra [các điều kiện như gọi tool, trả về kết quả có cấu trúc, gặp lỗi hoặc chạm số lượt tối đa](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/). Microsoft khuyên [đặt giới hạn số vòng lặp](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/ai-agent-design-patterns) để tránh gọi tool mãi không dứt, còn Anthropic nhắc việc [thêm điều kiện dừng như số vòng lặp tối đa](https://www.anthropic.com/engineering/building-effective-agents).

Các giới hạn nên có, nói bằng lời thường:

- Số bước tối đa cho một yêu cầu.
- Ngân sách chi phí cho mỗi lượt chạy.
- Số lần được gọi mỗi tool.
- Thời gian chạy tối đa.
- Số lần thử lại trước khi chuyển cho người.

Những giới hạn này nằm trong code. Một dòng "đừng thử quá nhiều lần" trong prompt không chặn được gì. Vòng lặp này vận hành ra sao được giải thích trong bài [Agent Loop là gì](/ai/agent-loop-la-gi).

### Hỏi người trước khi làm việc lớn

OpenAI nêu [2 lý do chính để con người can thiệp](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/): agent lỗi vượt ngưỡng cho phép, và hành động rủi ro cao như hủy đơn, duyệt khoản hoàn lớn hay thanh toán. Cũng tài liệu đó coi guardrail (hàng rào an toàn) là một lớp phòng thủ nhiều tầng, đi cùng xác thực, phân quyền, kiểm soát truy cập chặt và các biện pháp bảo mật phần mềm thông thường.

Quy tắc cho shop giày có thể đơn giản: dưới mức chính sách cho phép thì agent tự xử lý; trên mức đó thì lượt chạy tạm dừng, giữ nguyên tiến độ và chờ chủ shop duyệt. Việc tạm dừng này chỉ làm được nhờ checkpoint ở mục đầu tiên.

Một guardrail phải có khả năng chặn thật. Nếu chỉ hiệu quả khi model chịu hợp tác thì đó chưa phải guardrail.

### Ghi lại để tra được vì sao

Trace là nhật ký ghi lại từng bước của một lượt chạy: model và phiên bản prompt nào, thông tin nào được lấy vào, từng lần gọi tool với dữ liệu vào và kết quả, các lần thử lại, lần duyệt, chi phí, thời gian và trạng thái cuối cùng.

Lý do cần trace: một khoản hoàn sai có thể do model tính nhầm, do tool trả về thông tin đơn cũ, hoặc do quy trình bỏ qua bước kiểm tra đơn đã hoàn một phần. Mỗi nguyên nhân cần một cách sửa khác nhau, và chỉ nhìn câu trả lời cuối thì không phân biệt được.

Google mô tả một runtime đủ chuẩn để chạy thật cần [bảo mật và kiểm soát, độ tin cậy và khả năng quan sát qua trace từng bước, cùng mô phỏng và đánh giá trước lẫn sau khi triển khai](https://cloud.google.com/resources/core-concepts-ai-agents). Đó là cách Google liệt kê yêu cầu cho runtime, không phải một chuẩn chung.

### Kiểm thử trước khi sửa lời dặn

Chỉnh prompt bằng vài lần thử tay thì lúc đầu nhanh, về sau thành mò mẫm. Sửa ca hoàn trễ hạn xong, bạn khó biết ca đơn đã hoàn một phần còn chạy đúng không nếu không thử lại.

Một bộ eval gồm các tình huống thật, kể cả những ca từng hỏng. Bộ này kiểm tra từng bước chứ không chỉ đáp án cuối, dùng kiểm tra cố định cho quy tắc rõ ràng, dùng người hoặc model chấm ở chỗ cần hiểu ý nghĩa, rồi so các phiên bản với nhau.

Chấm từng bước quan trọng vì agent có thể ra đúng số tiền qua các bước sai, ví dụ bỏ qua bước kiểm tra hoàn trùng. Chỉ chấm kết quả cuối là đang thưởng cho một thói quen nguy hiểm. Databricks là một ví dụ: với MLflow, [cùng một bộ chấm dùng được khi đánh giá thử và khi theo dõi lúc chạy thật](https://docs.databricks.com/aws/en/mlflow3/genai/concepts/core-concepts), dù phần theo dõi lúc chạy thật vẫn đang ở bản Beta.

## Có cần dựng một hệ thống lớn ngay từ đầu không?

Không. Hãy quyết định theo mức rủi ro của hành động, không theo số bước. OpenAI gợi ý [chấm rủi ro từng tool](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/) theo việc tool chỉ đọc hay được ghi, có hoàn tác được không, cần quyền gì và ảnh hưởng tài chính tới đâu.

Từ đó có thể chia thành 3 mức dừng. Mỗi mức chỉ thêm đúng phần mà rủi ro ở mức đó đòi hỏi.

### Mức 1: một tính năng dùng prompt

Việc xong trong một lượt, chỉ đọc, có người kiểm tra kết quả. Ở mức này bạn chỉ cần lưu lại các phiên bản prompt và giữ một bộ tình huống thử nhỏ để so trước và sau khi sửa.

### Mức 2: một agent có khung chạy tối thiểu

Agent hoàn tiền của shop giày nằm ở đây. Mức này cần một chỗ lưu tiến độ cho từng lượt chạy, một danh sách ngắn các tool được phép kèm giới hạn, trần số bước và chi phí, nhật ký từng bước, một hàng chờ duyệt cho các việc ghi dữ liệu hay chuyển tiền, và vài tình huống eval cho các luồng quan trọng. Phần này thường vừa sức một team nhỏ và có thể nằm gọn trong một codebase.

### Mức 3: một platform dùng chung cho nhiều agent

Khi có nhiều agent hoặc nhiều team, các nhu cầu trên bắt đầu lặp lại. IBM mô tả rằng khi triển khai nhiều agent hơn, các tổ chức [ngày càng cần cách quản lý agent tập trung](https://www.ibm.com/think/topics/ai-agent-management), và nhiều nơi dùng một control plane (lớp điều khiển nền tảng) nối việc điều phối, quản trị và theo dõi lại với nhau.

<!-- VISUAL_SLOT: three-levels -->

Nguyên tắc chung: chuẩn hóa những gì đã lặp lại, đừng dựng lớp trừu tượng cho thứ chưa tồn tại.

## Nếu dùng một nền tảng agent có sẵn, nên hỏi những gì?

Hãy hỏi xem sản phẩm có lo đủ 6 thứ ở trên không, bằng lời thường. Đừng chọn theo độ dài danh sách tính năng hay độ nổi tiếng của thương hiệu.

Đây là 6 câu bạn có thể hỏi bên bán hoặc tự tìm trong tài liệu:

1. Có giới hạn quyền cho từng tool được không, hay agent dùng chung một tài khoản quyền rộng?
1. Có bước duyệt cho hành động liên quan tới tiền hoặc khó hoàn tác không?
1. Khi lỗi giữa chừng, agent có chạy tiếp được mà không làm trùng việc đã làm không?
1. Có xem lại được từng bước agent đã làm trong một lượt chạy không?
1. Có đặt trần chi phí và số bước cho mỗi lượt chạy được không?
1. Có cách chạy thử một bộ tình huống trước khi đổi lời dặn không?

Một sản phẩm không trả lời được mấy câu này thì cùng lắm chỉ là một prompt khoác giao diện đẹp. Điều đó không có nghĩa sản phẩm vô dụng, chỉ là bạn nên để sản phẩm đó ở những việc chỉ cần prompt.

## Những hiểu lầm hay gặp

Phần lớn hiểu lầm về agent đến từ việc gán cho model những thứ thật ra do hệ thống xung quanh làm.

| Bạn có thể đọc thấy | Thực tế |
| --- | --- |
| AI Agent tự học liên tục, càng dùng càng giỏi | Mỗi lần gọi model là [độc lập](https://developers.openai.com/api/docs/guides/conversation-state); agent chỉ "nhớ" khi hệ thống lưu và gửi lại thông tin, còn việc cải thiện là do con người làm quanh model |
| Agent tự quyết, không cần con người | OpenAI khuyên [có người can thiệp](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/) với hành động rủi ro cao như duyệt khoản hoàn lớn |
| Prompt càng chặt, agent càng an toàn | OWASP: kiểm soát quyền [không được giao cho LLM](https://genai.owasp.org/llmrisk/llm072025-system-prompt-leakage/) qua system prompt |
| Platform là một phần mềm chọn từ danh sách top 10 | Platform là một tập năng lực; Anthropic lưu ý nhiều pattern [làm được bằng vài dòng code](https://www.anthropic.com/engineering/building-effective-agents), còn framework có thể thêm lớp trừu tượng |

## Câu hỏi thường gặp

Vài câu hỏi dưới đây thường còn sót lại sau khi đọc xong phần chính.

### Prompt engineering còn quan trọng không khi đã có platform?

Còn. Platform giữ cho agent không làm việc vượt quyền, không lặp mãi và không làm trùng, nhưng không sửa được một lời dặn mơ hồ. Nếu prompt không nói rõ chính sách đổi trả của shop giày, agent vẫn sẽ hiểu sai, chỉ là hiểu sai trong khuôn khổ an toàn hơn. Hai thứ bổ sung cho nhau chứ không thay thế nhau.

### Dùng một framework agent là đã có platform chưa?

Chưa chắc. Framework giúp viết agent nhanh hơn, nhưng có thể có hoặc không có đủ phần lưu tiến độ, giới hạn quyền, điểm dừng, người duyệt, nhật ký và eval. Hãy so từng năng lực trong 6 thứ ở trên, đừng dựa vào cái nhãn.

### Có nên bắt đầu bằng nhiều agent không?

Thường là không. OpenAI khuyên [khai thác tối đa một agent trước](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/) rồi mới tách ra. Nhiều agent đồng nghĩa với nhiều chỗ phải điều phối và nhiều chỗ có thể hỏng. Khi nào thật sự cần tách thì bài [Multi-Agent Orchestration là gì](/ai/multi-agent-orchestration-la-gi) bàn tiếp.

### Agent chỉ đọc dữ liệu có cần platform không?

Cần ít hơn, vì mức rủi ro của hành động mới là thứ quyết định. Agent chỉ đọc không chuyển tiền và không sửa đơn. Dù vậy, nếu agent chạy nhiều bước thì vẫn nên có giới hạn số bước, chi phí và một nhật ký để tra lại khi kết quả lạ.

## Kết luận: bắt đầu từ bước rủi ro nhất

Prompt nói cho agent biết phải làm gì. Platform đảm bảo agent làm việc đó mà không hoàn tiền hai lần, không vượt quyền và không chạy mãi. Bạn không cần dựng mọi thứ cùng lúc.

Có một bài tập bạn làm được trong khoảng một giờ. Viết ra các bước thật của agent bạn đang dùng hoặc đang định dùng. Đánh dấu mọi bước ghi dữ liệu, chuyển tiền hoặc có thể bị ngắt giữa chừng. Với mỗi bước đã đánh dấu, hỏi: "nếu bước này sai, mình biết bằng cách nào?". Bước đầu tiên chưa có câu trả lời là chỗ để thêm một thứ, có thể là một cái khóa, một bước duyệt hay một dòng nhật ký. Thêm xong thì dừng lại, đừng dựng tiếp.

Với shop giày trong ví dụ, bước đó gần như chắc chắn là lúc gọi cổng thanh toán, nơi một lần khởi động lại có thể biến một khoản hoàn thành hai khoản.

Nếu bạn muốn biết phần quyết định agent làm gì trong mỗi lượt được thiết kế ra sao, bài [Harness Engineering là gì](/ai/harness-engineering-la-gi) là chỗ đọc tiếp. Còn nếu bạn muốn hiểu vì sao agent cần điều kiện dừng ngay từ đầu, bài [Agent Loop là gì](/ai/agent-loop-la-gi) giải thích vòng lặp đó.
