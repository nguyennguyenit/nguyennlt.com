---
title: 'Vì sao AI Agent cần một platform, không chỉ một prompt?'
description: 'Prompt định hướng cách AI Agent suy nghĩ. Platform giúp agent dùng công cụ, giữ trạng thái, kiểm soát rủi ro, đo chất lượng và phục hồi khi lỗi.'
pubDatetime: 2026-08-04T04:44:08Z
modDatetime: 2026-08-04T17:17:55Z
category: AI
tags: [ai-agent, agent-platform, llm, orchestration, ai-engineering]
draft: false
featured: false
author: nguyennlt
lang: vi
---

Câu trả lời ngắn: prompt quyết định agent **nghĩ** gì, platform quyết định agent **làm được** gì. Một câu lệnh viết khéo có thể giúp mô hình trả lời đúng trong một lượt. Nhưng agent thì phải theo đuổi mục tiêu qua nhiều bước, gọi công cụ, nhớ mình đã làm tới đâu, xử lý lỗi và biết dừng lại trước những hành động rủi ro. Không câu chữ nào làm thay được việc đó.

Nên hiểu **prompt là một phần của agent, không phải toàn bộ agent**. Khi agent bắt đầu chạm vào dữ liệu hoặc quy trình thật, nó cần một platform (hiểu theo nghĩa lớp hạ tầng và cơ chế vận hành bao quanh mô hình) để chạy ổn định, kiểm soát được và cải tiến được.

Điều đó không có nghĩa mọi chatbot đều cần một bộ platform cỡ doanh nghiệp. Câu hỏi đúng đơn giản hơn nhiều: tác vụ của bạn đã vượt qua giới hạn của một lần gọi mô hình hay chưa?

Để trả lời, hãy cùng bám theo một ví dụ duy nhất suốt bài: một agent xử lý yêu cầu hoàn tiền.

## Prompt làm tốt điều gì, và dừng lại ở đâu?

Prompt định nghĩa cách mô hình nên xử lý một tình huống: vai trò, mục tiêu, quy tắc nghiệp vụ, dữ liệu đầu vào, định dạng đầu ra, ví dụ đúng sai và hướng dẫn dùng công cụ. Đây vẫn là thành phần quan trọng. Trong kiến trúc cơ bản của một agent, [OpenAI mô tả ba thành phần cốt lõi](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/) là model, tools và instructions. Prompt chính là nơi chứa phần lớn instructions.

Vấn đề chỉ xuất hiện khi ta kỳ vọng prompt kiêm luôn vai trò của database, workflow engine, hệ thống phân quyền, hàng đợi, log và bộ kiểm thử.

Hãy thử với ví dụ hoàn tiền. Bạn có thể viết trong prompt: “hãy nhớ khách hàng đã xác nhận”. Nhưng nếu tiến trình bị khởi động lại giữa chừng, ai lưu trạng thái xác nhận đó? Bạn viết “chỉ hoàn tiền tối đa 500.000 đồng”. Nhưng ai thực sự chặn API thanh toán khi mô hình gọi sai con số? Bạn viết “thử lại khi CRM lỗi”. Nhưng thử lại mấy lần, có sinh ra giao dịch trùng không và ai cảnh báo khi lỗi kéo dài?

Đây không còn là câu hỏi về câu chữ. Đây là câu hỏi về hệ thống.

## Một prompt rất hay vẫn có thể tạo ra một agent rất yếu

Giả sử bạn mô tả nhiệm vụ hoàn tiền như sau:

> Kiểm tra đơn hàng, đối chiếu chính sách, xác nhận lý do với khách, sau đó hoàn tiền nếu đủ điều kiện. Hãy lịch sự, chính xác và không vi phạm chính sách.

Mục tiêu rõ ràng, giọng điệu rõ ràng. Trong bản demo, agent đọc một đoạn thông tin được dán vào cửa sổ chat và trả lời khá hợp lý.

Đưa vào vận hành thật, cùng nhiệm vụ đó biến thành một chuỗi hành động dài:

1. Xác thực người đang yêu cầu.
2. Lấy đơn hàng mới nhất từ hệ thống.
3. Tìm đúng phiên bản chính sách áp dụng.
4. Kiểm tra giao dịch đã từng được hoàn hay chưa.
5. Tính số tiền và phương thức hoàn.
6. Xin phê duyệt nếu vượt ngưỡng.
7. Gọi API thanh toán.
8. Ghi lại kết quả và thông báo cho khách.
9. Khôi phục hoặc chuyển cho người phụ trách nếu một bước thất bại.

Mỗi bước kéo theo một loại trạng thái, một loại quyền truy cập và một kiểu hỏng riêng. Nếu tất cả những thứ đó chỉ tồn tại trong context của mô hình, hệ thống rất dễ rơi vào bốn lỗi quen thuộc:

- **Mất trạng thái:** Agent quên bước đã hoàn thành sau khi hết context, timeout hoặc restart, từ đó có nguy cơ hoàn tiền lần thứ hai.
- **Hành động ngoài ý muốn:** Mô hình chọn sai tool, truyền sai tham số hoặc bỏ qua bước phê duyệt.
- **Không thể điều tra:** Team chỉ nhìn thấy câu trả lời cuối, không biết agent đã đọc gì và gọi gì.
- **Không thể đánh giá có hệ thống:** Một lần chạy trơn tru không chứng minh phiên bản mới vẫn đúng trên hàng trăm tình huống khác.

Một agent vận hành thật cần vòng lặp _Lập kế hoạch → Hành động → Quan sát kết quả → Điều chỉnh → Tiếp tục hoặc dừng_. [Anthropic phân biệt workflow và agent](https://www.anthropic.com/engineering/building-effective-agents) đúng ở điểm này: workflow đi theo đường dẫn đã được code định sẵn, còn agent tự quyết định quá trình và cách dùng tool. Càng trao nhiều quyền quyết định cho mô hình, bạn càng cần cơ chế bên ngoài để giới hạn và quan sát quyền đó.

## “Platform” ở đây thực sự là gì?

Platform không nhất thiết là một sản phẩm SaaS nào đó. Nó là tập hợp các năng lực dùng chung giúp agent sống được bên ngoài một lần gọi mô hình.

Một cách tách khá dễ nhớ:

- **Prompt trả lời:** Agent nên làm gì trong lượt này?
- **Harness điều khiển hành vi:** Nạp context nào, cho phép tool nào, chạy vòng lặp ra sao và khi nào dừng?
- **Runtime duy trì hoạt động:** Agent chạy ở đâu, giữ trạng thái thế nào, phục hồi ra sao và được quan sát bằng gì?

Ranh giới harness–runtime này không phải một cách chia tùy ý. [Tài liệu Cloudflare Agents](https://developers.cloudflare.com/agents/harnesses/) dùng đúng ranh giới đó: harness lo model call, prompt construction, tool selection và memory strategy; runtime cung cấp state, session, routing, scheduling, durable execution và observability.

![Prompt nằm trong agent harness; platform bao quanh cung cấp state, tools, orchestration, bảo mật, quan sát và phê duyệt](/images/blog/vi-sao-ai-agent-can-platform-thay-vi-prompt/prompt-agent-platform.webp)

_Prompt chỉ là lõi chỉ dẫn. Các năng lực giúp agent hành động an toàn và bền vững nằm ở harness và platform bao quanh._

Tên gọi mỗi nơi mỗi khác, nhưng một platform cho agent thường phải giải quyết bảy nhóm năng lực dưới đây. Vẫn với ví dụ hoàn tiền, từng nhóm sẽ dễ hình dung hơn nhiều.

### 1. Runtime: agent phải sống lâu hơn một request

Một HTTP request hay một lần gọi LLM có thể kết thúc sau vài giây. Yêu cầu hoàn tiền thì không. Nó có thể phải chờ khách bổ sung thông tin, chờ quản lý phê duyệt khoản vượt ngưỡng hoặc chờ cổng thanh toán phản hồi trong nhiều giờ.

Runtime là thứ giữ cho công việc đó không biến mất giữa chừng. Nó quản lý:

- Vòng đời của một run.
- Timeout và giới hạn số bước.
- Retry có kiểm soát.
- Queue và lịch chạy.
- Checkpoint để tiếp tục từ bước an toàn.
- Idempotency để không thực hiện cùng một hành động hai lần.

Gạch đầu dòng cuối đặc biệt quan trọng: thiếu idempotency, agent có nguy cơ hoàn tiền hai lần cho cùng một đơn. Với tác vụ dài, [Microsoft khuyến nghị lưu tiến độ, kết quả trung gian và lịch sử hội thoại vào kho bền vững](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/ai-agent-design-patterns) thay vì chỉ dựa vào context nằm trong bộ nhớ tiến trình.

### 2. Tools: khả năng hành động cần interface và quyền rõ ràng

Mô hình chỉ tạo ra dự đoán. Agent hữu ích khi nó đọc được dữ liệu và tác động được vào hệ thống qua API, function, database, browser hoặc MCP server (một chuẩn kết nối giúp ứng dụng AI làm việc với công cụ và dữ liệu bên ngoài).

Nhưng “có tool” chưa đủ. Platform còn phải nắm được:

- Tool nhận input và trả output theo schema nào.
- User hiện tại có quyền gọi tool đó không.
- Hành động là chỉ đọc, hay ghi và khó hoàn tác.
- Credential được cấp và thu hồi thế nào.
- Lỗi tạm thời khác lỗi nghiệp vụ ra sao.
- Tool nào cần người duyệt trước khi chạy.

Prompt có thể nhắc mô hình tuân thủ quyền hạn. Nhưng quyền thật vẫn phải được thực thi ở lớp tool và hạ tầng, nơi mô hình không thể tự thay đổi luật. [AWS đặt identity, authorization, audit trail và circuit breaker](https://docs.aws.amazon.com/prescriptive-guidance/latest/govern-architect-agentic-ai/agents-layer.html) vào trong kiến trúc vận hành agent, chứ không coi chúng là một đoạn hướng dẫn cho mô hình.

### 3. State và memory: context không đồng nghĩa với trí nhớ

Context window chỉ là dữ liệu bạn gửi vào một lần suy luận. Memory là cơ chế quyết định thông tin nào được lưu, lấy lại lúc nào, trong phạm vi của ai và trong bao lâu. Hai thứ không giống nhau.

Trong ca hoàn tiền, ít nhất ba loại trạng thái cần được tách bạch:

| Loại trạng thái   | Ví dụ                                | Yêu cầu chính                         |
| ----------------- | ------------------------------------ | ------------------------------------- |
| Trạng thái run    | Đã xác minh đơn hàng, đang chờ duyệt | Chính xác, có checkpoint              |
| Lịch sử hội thoại | Khách đã cung cấp lý do hoàn tiền    | Giới hạn theo session và user         |
| Memory dài hạn    | Sở thích kênh liên lạc của khách     | Có consent, retention và khả năng xoá |

Cứ nối toàn bộ lịch sử vào prompt thì chi phí và nhiễu cùng tăng, còn quyền riêng tư lại khó kiểm soát. Platform phải chọn, tóm tắt và truy xuất context có chủ đích; prompt chỉ dùng phần context đã được cấp.

### 4. Orchestration: biến mục tiêu thành luồng thực thi có giới hạn

Orchestration không phải chuyện riêng của multi-agent. Một agent duy nhất cũng cần bộ điều khiển để quyết định bước nào chạy trước, output nào chuyển tiếp cho bước sau, khi nào rẽ nhánh, khi nào thử lại hoặc rollback, khi nào cần mô hình mạnh hơn, khi nào kết thúc và khi nào giao lại cho người.

[JetBrains mô tả orchestration](https://www.jetbrains.com/pages/ai-agents/architecture/ai-agent-orchestration/) như lớp nối model, agent, tools, memory và workflow logic thành một hệ thống hoạt động được. Prompt chaining cố định chỉ chạy được A → B → C; một orchestration loop còn phải rẽ nhánh, hợp nhất kết quả, thử lại và thích nghi với output thực tế, chẳng hạn khi hệ thống trả về rằng đơn hàng đã được hoàn một phần.

Đây cũng là nơi chặn vòng lặp vô hạn và chi phí mất kiểm soát. Số bước tối đa, ngân sách token, số lần gọi tool và thời gian chạy đều phải là điều kiện được thực thi bằng code, không phải câu “đừng làm quá nhiều” đặt cuối prompt.

### 5. Guardrails và human approval: lời nhắc không phải hàng rào

Quyền của agent càng lớn, một quyết định sai càng đắt. Vì vậy guardrail thường phải xếp thành nhiều lớp:

- Validate input và output.
- Lọc dữ liệu nhạy cảm.
- Giới hạn domain và loại hành động.
- Tách quyền đọc khỏi quyền ghi.
- Yêu cầu phê duyệt với hành động khó hoàn tác.
- Cho phép dừng khẩn cấp.
- Chuyển giao cho người khi vượt ngưỡng lỗi.

[OpenAI khuyến nghị guardrails theo nhiều lớp](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/), kết hợp với authentication, authorization, access control và các biện pháp bảo mật phần mềm thông thường. Điểm mấu chốt nằm ở đây: prompt có thể định hướng hành vi, còn guardrail phải có khả năng chặn hành vi.

### 6. Observability: phải biết agent đã làm gì, không chỉ nói gì

Log mỗi câu trả lời cuối thì không debug được agent. Khi một khoản hoàn tiền sai xảy ra, team cần đọc lại toàn bộ dấu vết của run:

- Phiên bản model và prompt.
- Context hoặc tài liệu đã truy xuất.
- Tool call, tham số, kết quả và latency.
- Các lần retry và handoff.
- Token, chi phí và thời gian.
- Quyết định phê duyệt hoặc từ chối.
- Trạng thái cuối cùng của tác vụ.

Có những dữ liệu này, câu hỏi “tại sao agent sai?” chuyển từ phỏng đoán thành điều tra. Quan trọng hơn, nó giúp phân biệt lỗi model, lỗi retrieval, lỗi tool và lỗi workflow. Bốn nguyên nhân này cần bốn cách sửa khác nhau.

### 7. Evals: chất lượng cần được đo qua phiên bản và tình huống

Prompt thường được tinh chỉnh bằng vài lần thử tay. Cách này nhanh ở giai đoạn đầu, nhưng không phát hiện được regression: bạn sửa một câu để xử lý tốt hơn ca hoàn tiền trễ hạn, rồi vô tình làm hỏng ca đơn hàng đã hoàn một phần.

Vì vậy platform nên hỗ trợ:

- Tập tình huống đại diện và edge case.
- Tiêu chí thành công theo từng bước và cho cả run.
- Kiểm tra tất định cho schema, quyền và business rule.
- Đánh giá bằng người hoặc bằng mô hình khi tiêu chí mang tính ngữ nghĩa.
- So sánh giữa các phiên bản prompt, model, tool và workflow.
- Lấy mẫu trace production để theo dõi chất lượng thực tế.

[Databricks mô tả vòng đời evaluation từ development đến production monitoring](https://docs.databricks.com/gcp/en/mlflow3/genai/eval-monitor) dựa trên tracing, scorer và phản hồi của chuyên gia. Bạn không cần dùng đúng công cụ đó. Thứ cần giữ là khả năng đo cùng một tiêu chí trước và sau mỗi thay đổi.

## Ba mức trưởng thành: đừng dựng platform trước khi cần

“Cần platform” không đồng nghĩa với việc mở đầu bằng Kubernetes, multi-agent và một dashboard lớn. Thực tế có ba mức, và mức hai thường đã đủ cho một team nhỏ.

### Mức 1: Prompted feature

Phù hợp khi tác vụ chỉ diễn ra trong một lượt hoặc rất ngắn, chỉ đọc dữ liệu đã được cung cấp sẵn, không tạo tác động ra bên ngoài, luôn có người kiểm tra output trước khi dùng và sai sót có chi phí thấp.

Ví dụ: tóm tắt một tài liệu, phân loại phản hồi, đề xuất tiêu đề. Ở mức này, quản lý phiên bản prompt cùng một tập test nhỏ thường đã đủ.

### Mức 2: Agent runtime tối thiểu

Phù hợp khi tác vụ có nhiều bước, gọi vài tool hoặc cần giữ trạng thái xuyên suốt một run, đúng như ví dụ hoàn tiền ở trên.

Nền tảng tối thiểu nên có:

- Run ID và state store.
- Tool schema cùng permission rõ ràng.
- Timeout, retry và giới hạn vòng lặp.
- Structured logs hoặc traces.
- Approval trước hành động rủi ro.
- Bộ eval cho các luồng quan trọng.

Đây thường là điểm dừng hợp lý cho team nhỏ. Một service gọn, database sẵn có, một queue và tracing được chuẩn hóa đã tạo thành platform nội bộ đủ dùng. Không bắt buộc phải mua một “AI Agent Platform” đóng gói.

### Mức 3: Shared agent platform

Chỉ nên tiến lên khi nhiều agent hoặc nhiều team đã lặp lại cùng một nhu cầu:

- Registry cho agent và tool.
- Identity và policy dùng chung.
- Secrets, quota và cost control tập trung.
- Deployment, versioning và rollback.
- Shared memory hoặc knowledge có isolation.
- Observability, eval và governance ở cấp tổ chức.

Google gọi đây là việc [đối xử với agent fleet bằng cùng mức kỷ luật như một tổ chức engineering](https://cloud.google.com/blog/topics/developers-practitioners/five-guides-to-building-and-scaling-production-ready-ai-agents): có runtime cho tác vụ dài, có governance, có evaluation và observability. Nhưng nếu bạn mới có đúng một use case, dựng cả fleet platform trước sẽ tốn nhiều hơn phần giá trị nó mang lại.

Ở phía mã nguồn mở, [GoClaw](https://github.com/nextlevelbuilder/goclaw) là một ví dụ cho thấy cách phân lớp này trông ra sao trong code: prompt chỉ là một stage trong agent pipeline, còn history, tool/action, memory, multi-agent orchestration và tracing được tách thành những thành phần riêng. Đọc để hiểu ranh giới giữa các lớp thì hữu ích; còn bê nguyên cả stack về cho một team nhỏ lại là chuyện khác.

## Platform tối thiểu cho một team nhỏ trông như thế nào?

Gọn hơn bạn nghĩ. Một kiến trúc đủ dùng cho agent hoàn tiền có thể chỉ gồm:

1. **API nhận goal** và tạo một `run_id`.
2. **Orchestrator có giới hạn** chạy agent loop với số bước và ngân sách rõ ràng.
3. **Tool registry nhỏ** khai báo schema, quyền, timeout và mức rủi ro.
4. **Database** lưu trạng thái run, checkpoint và kết quả tool quan trọng.
5. **Approval queue** cho các hành động ghi, gửi hoặc thanh toán.
6. **Trace store** ghi model, prompt version, tool call, latency, cost và lỗi.
7. **Eval suite** chạy trước mỗi lần đổi prompt, model hoặc workflow.

Bảy thành phần đó đã là một platform theo nghĩa kiến trúc: một đường chạy chuẩn, có policy và có khả năng quan sát. Nó hoàn toàn có thể nằm gọn trong một codebase, dùng hạ tầng sẵn có và chỉ phục vụ đúng một agent.

Nguyên tắc nên giữ: **chuẩn hóa những gì lặp lại, đừng trừu tượng hóa những gì chưa tồn tại**. Đến khi agent thứ hai cần cùng cơ chế tool permission hoặc tracing, hãy tách ra thành capability dùng chung. Trước thời điểm đó, một implementation đơn giản thường dễ kiểm chứng hơn.

## Khi nào chỉ một prompt hoặc workflow cố định là đủ?

Không phải bài toán nào có LLM cũng nên biến thành agent.

Prompt đơn thuần hoặc một workflow tất định thường tốt hơn khi đường đi từ input đến output đã biết trước, business rule biểu diễn được chính xác bằng code, không cần mô hình tự chọn bước tiếp theo, độ trễ và chi phí là yếu tố quan trọng, mỗi hành động phải dự đoán được hoàn toàn và rủi ro của việc trao quyền tự chủ lớn hơn lợi ích thu được.

Anthropic khuyên [bắt đầu từ giải pháp đơn giản nhất và chỉ tăng độ phức tạp khi thật sự cần](https://www.anthropic.com/engineering/building-effective-agents), vì hệ thống agentic đánh đổi latency và chi phí để lấy hiệu quả tốt hơn trên tác vụ khó. OpenAI cũng lưu ý rằng nếu use case không đủ phức tạp hoặc không phụ thuộc nhiều vào dữ liệu phi cấu trúc, giải pháp tất định có thể phù hợp hơn.

Một form đăng ký với quy tắc rõ ràng không cần agent. Một pipeline ETL ổn định không cần mô hình tự lập kế hoạch. Một email marketing luôn có người duyệt thì chỉ cần prompt tạo bản nháp. Platform chỉ đáng xây khi bạn thật sự cần tự chủ nhiều bước, khả năng hành động và độ tin cậy vận hành.

## Checklist: use case của bạn đã cần platform chưa?

Bảy câu hỏi, trả lời thẳng:

1. Agent có cần gọi API, database hoặc công cụ bên ngoài không?
2. Tác vụ có kéo dài qua nhiều bước, nhiều request hoặc nhiều lần phê duyệt không?
3. Agent có thể tạo thay đổi thật với dữ liệu, tiền hoặc người dùng không?
4. Có cần tiếp tục công việc sau timeout, restart hoặc tool failure không?
5. Bạn có cần giải thích agent đã dùng context nào và đã làm những gì không?
6. Bạn có cần so sánh chất lượng giữa các phiên bản prompt, model hoặc tool không?
7. Nhiều agent hoặc nhiều team có đang lặp lại cùng nhu cầu runtime, permission và tracing không?

Nếu phần lớn là “không”, hãy giữ giải pháp ở mức prompt hoặc workflow đơn giản. Nếu từ ba câu đầu trở lên là “có”, bạn đang đối diện một bài toán hệ thống chứ không phải bài toán câu chữ. Hãy dựng platform tối thiểu quanh đúng use case đó, rồi mở rộng dựa trên failure thực tế và những nhu cầu bắt đầu lặp lại.

## Câu hỏi thường gặp

### Prompt engineering có còn quan trọng khi đã có platform không?

Có. Prompt vẫn định nghĩa mục tiêu, nguyên tắc và cách mô hình sử dụng context. Platform không sửa được một chỉ dẫn mơ hồ; nó chỉ đảm bảo chỉ dẫn ấy được cấp đúng dữ liệu, chạy trong giới hạn và được đo lường qua từng phiên bản.

### Dùng framework agent có đồng nghĩa đã có platform không?

Không hẳn. Framework thường giúp bạn dựng agent loop, tool calling hoặc workflow. Một hệ thống production còn cần state bền vững, identity, permission, secrets, deployment, tracing, eval, approval và quy trình xử lý sự cố. Hãy kiểm tra danh sách capability thực tế, đừng chỉ nhìn vào nhãn “framework” hay “platform”.

### Một agent duy nhất có cần orchestration không?

Có, nếu nó chạy nhiều bước. Orchestration ở đây là cơ chế theo dõi state, gọi tool, xử lý kết quả, giới hạn retry và quyết định điểm dừng. Multi-agent chỉ là một topology phức tạp hơn, không phải điều kiện để có orchestration.

### Có nên bắt đầu bằng multi-agent không?

Thường là không. Một agent với bộ tool gọn dễ debug, eval và kiểm soát hơn. Chỉ tách nhiều agent khi một agent không còn xử lý đáng tin cậy vì context quá lớn, tool quá tải, cần cô lập quyền hoặc các domain chuyên môn thật sự khác nhau. [Microsoft cũng xem độ phức tạp của prompt, quá tải tool và yêu cầu bảo mật](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/ai-agent-design-patterns) là những lý do cần chứng minh trước khi thêm orchestration phức tạp.

## Kết luận: prompt là logic, platform là khả năng vận hành

Prompt trả lời câu hỏi “agent nên suy nghĩ và hành xử thế nào”. Platform trả lời tất cả những câu còn lại: agent chạy ở đâu, được phép làm gì, nhớ điều gì, phục hồi ra sao, ai phê duyệt, chất lượng đo bằng gì và team điều tra lỗi dựa trên dữ liệu nào.

Khi bạn chỉ cần một output để con người xem lại, hãy bắt đầu bằng prompt. Khi mô hình bắt đầu tự chọn bước, gọi tool và tạo tác động thật, chẳng hạn chuyển tiền về tài khoản khách, hãy đối xử với nó như một hệ thống phần mềm: có runtime, state, policy, observability và evals.

Bạn có thể đọc tiếp các bài về [ứng dụng AI thực tế](/ai) tại NguyenNLT. Điểm khởi đầu không phải là chọn platform lớn nhất, mà là tìm ra failure mode đầu tiên prompt không thể tự giải quyết, rồi thêm đúng lớp hệ thống để kiểm soát nó.
