---
title: 'Vì sao AI Agent cần một platform, không chỉ một prompt?'
description: 'Prompt định hướng cách AI Agent suy nghĩ. Platform giúp agent dùng công cụ, giữ trạng thái, kiểm soát rủi ro, đo chất lượng và phục hồi khi lỗi.'
pubDatetime: 2026-08-04T04:44:08Z
category: AI
tags: [ai-agent, agent-platform, llm, orchestration, ai-engineering]
ogImage: /images/blog/vi-sao-ai-agent-can-platform-thay-vi-prompt/prompt-agent-platform.webp
draft: false
featured: false
author: nguyennlt
lang: vi
---

Một prompt tốt có thể giúp mô hình trả lời đúng trong một lượt. Nhưng một AI Agent phải làm nhiều hơn: theo đuổi mục tiêu qua nhiều bước, gọi công cụ, ghi nhớ tiến độ, xử lý lỗi và dừng lại trước hành động rủi ro.

Vì vậy, **prompt là một phần của agent, không phải toàn bộ agent**. Khi agent bắt đầu tác động đến dữ liệu hoặc quy trình thật, nó cần một platform (hiểu theo nghĩa lớp hạ tầng và cơ chế vận hành bao quanh mô hình) để chạy ổn định, có thể kiểm soát và cải tiến được.

Điều này không có nghĩa mọi chatbot đều cần một bộ platform enterprise. Câu hỏi đúng là: tác vụ của bạn đã vượt qua giới hạn của một lần gọi mô hình hay chưa?

## Prompt làm tốt điều gì?

Prompt định nghĩa cách mô hình nên xử lý một tình huống. Nó có thể chứa:

- Vai trò và mục tiêu.
- Quy tắc nghiệp vụ.
- Dữ liệu đầu vào.
- Định dạng đầu ra.
- Ví dụ đúng và sai.
- Hướng dẫn sử dụng công cụ.

Đây vẫn là thành phần quan trọng. Trong kiến trúc cơ bản của một agent, [OpenAI mô tả ba thành phần cốt lõi](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/) là model, tools và instructions. Prompt thường chứa phần lớn instructions.

Vấn đề xuất hiện khi ta kỳ vọng prompt đồng thời làm nhiệm vụ của database, workflow engine, hệ thống phân quyền, hàng đợi, log và bộ kiểm thử. Nó không thể.

Một prompt có thể viết “hãy nhớ khách hàng đã xác nhận”. Nhưng nếu tiến trình bị khởi động lại, ai sẽ lưu trạng thái xác nhận đó? Prompt có thể viết “chỉ hoàn tiền tối đa 500.000 đồng”. Nhưng ai thực sự chặn API thanh toán khi model gọi sai số tiền? Prompt có thể yêu cầu “thử lại khi CRM lỗi”. Nhưng thử lại bao nhiêu lần, có tạo giao dịch trùng hay không, và ai cảnh báo khi lỗi kéo dài?

Đó là các câu hỏi của hệ thống, không còn là câu hỏi của câu chữ.

## Một prompt rất hay vẫn có thể tạo ra một agent rất yếu

Giả sử bạn xây một agent xử lý yêu cầu hoàn tiền:

> Kiểm tra đơn hàng, đối chiếu chính sách, xác nhận lý do với khách, sau đó hoàn tiền nếu đủ điều kiện. Hãy lịch sự, chính xác và không vi phạm chính sách.

Prompt này mô tả mục tiêu khá rõ. Trong bản demo, agent có thể đọc một đoạn thông tin được dán vào cửa sổ chat và đưa ra câu trả lời hợp lý. Nhưng khi đưa vào vận hành, agent phải đi qua một chuỗi hành động thật:

1. Xác thực người đang yêu cầu.
2. Lấy đơn hàng mới nhất từ hệ thống.
3. Tìm đúng phiên bản chính sách áp dụng.
4. Kiểm tra giao dịch đã từng được hoàn hay chưa.
5. Tính số tiền và phương thức hoàn.
6. Xin phê duyệt nếu vượt ngưỡng.
7. Gọi API thanh toán.
8. Ghi lại kết quả và thông báo cho khách.
9. Khôi phục hoặc chuyển cho người phụ trách nếu một bước thất bại.

Mỗi bước thêm một loại trạng thái, quyền truy cập hoặc failure mode. Nếu tất cả chỉ tồn tại trong context của model, hệ thống dễ rơi vào bốn lỗi phổ biến:

- **Mất trạng thái:** Agent quên bước đã hoàn thành sau khi hết context, timeout hoặc restart.
- **Hành động ngoài ý muốn:** Model chọn sai tool, sai tham số hoặc bỏ qua bước phê duyệt.
- **Không thể điều tra:** Team chỉ thấy câu trả lời cuối, không biết agent đã đọc gì và gọi gì.
- **Không thể đánh giá có hệ thống:** Một lần chạy tốt không chứng minh phiên bản mới vẫn tốt trên hàng trăm tình huống khác.

Một agent vận hành thật cần vòng lặp _Lập kế hoạch → Hành động → Quan sát kết quả → Điều chỉnh → Tiếp tục hoặc dừng_. [Anthropic phân biệt workflow và agent](https://www.anthropic.com/engineering/building-effective-agents) ở chính điểm này: workflow đi theo đường dẫn đã được code định trước, còn agent tự quyết định quá trình và cách dùng tool. Càng trao nhiều quyền quyết định cho model, ta càng cần cơ chế bên ngoài để giới hạn và quan sát quyền đó.

## “Platform” ở đây thực sự là gì?

Platform không nhất thiết là một sản phẩm SaaS duy nhất. Nó là tập hợp các năng lực dùng chung giúp một hoặc nhiều agent sống bên ngoài một lần gọi model.

Một cách tách hữu ích là:

- **Prompt trả lời:** Agent nên làm gì trong lượt này?
- **Harness điều khiển hành vi:** Nạp context nào, cho phép tool nào, chạy vòng lặp ra sao và khi nào dừng?
- **Runtime duy trì hoạt động:** Agent chạy ở đâu, giữ trạng thái thế nào, phục hồi ra sao và được quan sát bằng gì?

[Tài liệu Cloudflare Agents](https://developers.cloudflare.com/agents/harnesses/) dùng chính ranh giới harness–runtime này: harness phụ trách model call, prompt construction, tool selection và memory strategy; runtime cung cấp state, session, routing, scheduling, durable execution và observability.

![Prompt nằm trong agent harness; platform bao quanh cung cấp state, tools, orchestration, bảo mật, quan sát và phê duyệt](/images/blog/vi-sao-ai-agent-can-platform-thay-vi-prompt/prompt-agent-platform.webp)

_Prompt chỉ là lõi chỉ dẫn. Các năng lực giúp agent hành động an toàn và bền vững nằm ở harness và platform bao quanh._

Tên sản phẩm có thể khác nhau, nhưng một platform cho agent thường phải giải quyết bảy nhóm năng lực dưới đây.

### 1. Runtime: agent phải sống lâu hơn một request

Một HTTP request hoặc một lần gọi LLM có thể kết thúc sau vài giây. Tác vụ thật có thể phải chờ khách bổ sung thông tin, chờ quản lý phê duyệt hoặc chờ hệ thống đối tác phản hồi trong nhiều giờ.

Runtime cần quản lý:

- Vòng đời của một run.
- Timeout và giới hạn số bước.
- Retry có kiểm soát.
- Queue và lịch chạy.
- Checkpoint để tiếp tục từ bước an toàn.
- Idempotency để không thực hiện cùng một hành động hai lần.

Với tác vụ dài, [Microsoft khuyến nghị lưu tiến độ, kết quả trung gian và lịch sử hội thoại vào kho bền vững](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/ai-agent-design-patterns), thay vì chỉ dựa vào context trong bộ nhớ của tiến trình.

### 2. Tools: khả năng hành động cần interface và quyền rõ ràng

Model chỉ tạo ra dự đoán. Agent trở nên hữu ích khi có thể đọc dữ liệu và tác động đến hệ thống qua API, function, database, browser hoặc MCP server.

Nhưng “có tool” chưa đủ. Platform cần biết:

- Tool nhận input và trả output theo schema nào.
- User hiện tại có quyền gọi tool đó không.
- Hành động là read-only, có thể hoàn tác hay không.
- Credential được cấp và thu hồi thế nào.
- Lỗi tạm thời khác lỗi nghiệp vụ ra sao.
- Tool nào cần người duyệt trước khi chạy.

Prompt có thể nhắc model tuân thủ quyền hạn. Quyền thực tế vẫn phải được enforcement tại lớp tool và hạ tầng. [AWS đặt identity, authorization, audit trail và circuit breaker](https://docs.aws.amazon.com/prescriptive-guidance/latest/govern-architect-agentic-ai/agents-layer.html) trong kiến trúc vận hành agent, thay vì coi chúng là một đoạn hướng dẫn cho model.

### 3. State và memory: context không đồng nghĩa với trí nhớ

Context window chỉ là dữ liệu được gửi vào một lần suy luận. Memory là cơ chế quyết định thông tin nào được lưu, lấy lại khi nào, trong phạm vi ai và trong bao lâu.

Một platform thường phải tách ít nhất ba loại trạng thái:

| Loại trạng thái   | Ví dụ                                | Yêu cầu chính                         |
| ----------------- | ------------------------------------ | ------------------------------------- |
| Trạng thái run    | Đã xác minh đơn hàng, đang chờ duyệt | Chính xác, có checkpoint              |
| Lịch sử hội thoại | Khách đã cung cấp lý do hoàn tiền    | Giới hạn theo session và user         |
| Memory dài hạn    | Sở thích kênh liên lạc của khách     | Có consent, retention và khả năng xoá |

Nếu cứ nối toàn bộ lịch sử vào prompt, chi phí và nhiễu tăng lên trong khi quyền riêng tư khó kiểm soát. Platform phải chọn, tóm tắt và truy xuất context có chủ đích; prompt chỉ sử dụng phần context đã được cấp.

### 4. Orchestration: biến mục tiêu thành luồng thực thi có giới hạn

Orchestration không chỉ dành cho multi-agent. Một agent duy nhất vẫn cần bộ điều khiển để quyết định:

- Bước nào chạy trước.
- Output nào được chuyển sang bước tiếp theo.
- Khi nào branch, retry hoặc rollback.
- Khi nào cần model mạnh hơn.
- Khi nào kết thúc.
- Khi nào chuyển cho người.

[JetBrains mô tả orchestration](https://www.jetbrains.com/pages/ai-agents/architecture/ai-agent-orchestration/) như lớp nối model, agent, tools, memory và workflow logic thành một hệ thống hoạt động. Prompt chaining cố định có thể chạy A → B → C; một orchestration loop còn phải branch, hợp nhất kết quả, thử lại và thích nghi với output thực tế.

Đây cũng là nơi cần chống vòng lặp vô hạn và chi phí mất kiểm soát. Các giới hạn như số bước tối đa, ngân sách token, số lần gọi tool hay thời gian chạy phải là điều kiện thực thi, không chỉ là câu “đừng làm quá nhiều” trong prompt.

### 5. Guardrails và human approval: lời nhắc không phải hàng rào

Agent có quyền càng lớn thì hậu quả của một quyết định sai càng cao. Platform cần nhiều lớp phòng vệ:

- Validate input và output.
- Lọc dữ liệu nhạy cảm.
- Giới hạn domain và loại hành động.
- Tách quyền đọc và quyền ghi.
- Yêu cầu phê duyệt với hành động khó hoàn tác.
- Cho phép dừng khẩn cấp.
- Chuyển giao cho người khi vượt ngưỡng lỗi.

[OpenAI khuyến nghị guardrails theo nhiều lớp](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/) và kết hợp chúng với authentication, authorization, access control cùng các biện pháp bảo mật phần mềm thông thường. Đây là điểm quan trọng: prompt có thể định hướng hành vi, còn guardrail phải có khả năng chặn hành vi.

### 6. Observability: phải biết agent đã làm gì, không chỉ nói gì

Log một câu trả lời cuối không đủ để debug agent. Team cần trace toàn bộ run:

- Phiên bản model và prompt.
- Context hoặc tài liệu được truy xuất.
- Tool call, tham số, kết quả và latency.
- Các lần retry và handoff.
- Token, chi phí và thời gian.
- Quyết định phê duyệt hoặc từ chối.
- Trạng thái cuối cùng của tác vụ.

Observability biến câu hỏi “tại sao agent sai?” thành dữ liệu có thể điều tra. Nó cũng giúp phân biệt lỗi model, lỗi retrieval, lỗi tool và lỗi workflow — bốn nguyên nhân cần bốn cách sửa khác nhau.

### 7. Evals: chất lượng cần được đo qua phiên bản và tình huống

Prompt engineering thường được tối ưu bằng vài lần thử tay. Cách này nhanh ở giai đoạn đầu nhưng không đủ để phát hiện regression.

Platform nên hỗ trợ:

- Tập tình huống đại diện và edge case.
- Tiêu chí thành công theo từng bước và toàn run.
- Kiểm tra deterministic cho schema, quyền và business rule.
- Đánh giá bằng người hoặc model khi tiêu chí mang tính ngữ nghĩa.
- So sánh prompt, model, tool và workflow version.
- Lấy mẫu trace production để theo dõi chất lượng.

[Databricks mô tả vòng đời evaluation từ development đến production monitoring](https://docs.databricks.com/gcp/en/mlflow3/genai/eval-monitor), dựa trên tracing, scorer và phản hồi của chuyên gia. Bạn không cần dùng đúng công cụ đó; điều cần giữ là khả năng đo cùng một tiêu chí trước và sau khi thay đổi hệ thống.

## Ba mức trưởng thành: đừng dựng platform trước khi cần

“Cần platform” không có nghĩa phải bắt đầu bằng Kubernetes, multi-agent và một dashboard lớn. Có thể đi theo ba mức.

### Mức 1: Prompted feature

Phù hợp khi tác vụ:

- Một lượt hoặc rất ngắn.
- Chỉ đọc dữ liệu đã được cung cấp.
- Không tạo tác động bên ngoài.
- Người dùng kiểm tra output trước khi sử dụng.
- Sai sót có chi phí thấp.

Ví dụ: tóm tắt một tài liệu, phân loại phản hồi, đề xuất tiêu đề. Ở mức này, prompt versioning và một tập test nhỏ có thể đã đủ.

### Mức 2: Agent runtime tối thiểu

Phù hợp khi tác vụ có nhiều bước, gọi vài tool hoặc cần giữ trạng thái trong một run.

Nền tảng tối thiểu nên có:

- Run ID và state store.
- Tool schema cùng permission rõ ràng.
- Timeout, retry và giới hạn vòng lặp.
- Structured logs hoặc traces.
- Approval trước hành động rủi ro.
- Bộ eval cho các luồng quan trọng.

Đây thường là điểm hợp lý cho team nhỏ. Một service đơn giản, database hiện có, queue và tracing chuẩn hóa có thể tạo thành platform nội bộ đủ dùng. Không bắt buộc mua một “AI Agent Platform” đóng gói.

### Mức 3: Shared agent platform

Chỉ nên tiến lên khi nhiều agent hoặc nhiều team đã lặp lại cùng một nhu cầu:

- Registry cho agent và tool.
- Identity và policy dùng chung.
- Secrets, quota và cost control tập trung.
- Deployment, versioning và rollback.
- Shared memory hoặc knowledge với isolation.
- Observability, eval và governance ở cấp tổ chức.

Google gọi đây là việc [đối xử với agent fleet bằng cùng mức kỷ luật như một tổ chức engineering](https://cloud.google.com/blog/topics/developers-practitioners/five-guides-to-building-and-scaling-production-ready-ai-agents): có runtime cho tác vụ dài, governance, evaluation và observability. Nhưng nếu bạn mới có một use case đơn giản, xây cả fleet platform trước sẽ tạo nhiều chi phí hơn giá trị.

Trong thế giới mã nguồn mở, [GoClaw](https://github.com/nextlevelbuilder/goclaw) minh họa khá rõ cách phân lớp này: prompt chỉ là một stage trong agent pipeline, còn history, tool/action, memory, multi-agent orchestration và tracing được xử lý như các thành phần riêng. Đây nên được xem là một ví dụ kiến trúc để tham khảo, không phải lý do để team nhỏ bê nguyên cả stack.

## Platform tối thiểu cho một team nhỏ trông như thế nào?

Bạn có thể bắt đầu bằng một kiến trúc khá gọn:

1. **API nhận goal** và tạo một `run_id`.
2. **Orchestrator có giới hạn** chạy agent loop với số bước và ngân sách rõ ràng.
3. **Tool registry nhỏ** khai báo schema, quyền, timeout và mức rủi ro.
4. **Database** lưu trạng thái run, checkpoint và kết quả tool quan trọng.
5. **Approval queue** cho các hành động ghi, gửi hoặc thanh toán.
6. **Trace store** ghi model, prompt version, tool call, latency, cost và lỗi.
7. **Eval suite** chạy trước khi đổi prompt, model hoặc workflow.

Đó đã là một platform theo nghĩa kiến trúc: một đường chạy chuẩn, có policy và có khả năng quan sát. Nó có thể nằm trong một codebase, dùng hạ tầng sẵn có và chỉ phục vụ một agent.

Nguyên tắc nên giữ là **chuẩn hóa những gì lặp lại, không trừu tượng hóa những gì chưa tồn tại**. Khi agent thứ hai cần cùng cơ chế tool permission hoặc tracing, hãy tách thành capability dùng chung. Trước đó, một implementation đơn giản thường dễ kiểm chứng hơn.

## Khi nào chỉ một prompt hoặc workflow cố định là đủ?

Không phải bài toán nào có LLM cũng nên thành agent.

Chỉ prompt hoặc một workflow deterministic thường tốt hơn khi:

- Đường đi từ input đến output đã biết trước.
- Business rule có thể biểu diễn chính xác bằng code.
- Không cần model tự chọn bước tiếp theo.
- Độ trễ và chi phí quan trọng.
- Mỗi hành động phải dự đoán được hoàn toàn.
- Rủi ro của tự chủ lớn hơn lợi ích.

Anthropic khuyên [bắt đầu từ giải pháp đơn giản nhất và chỉ tăng độ phức tạp khi cần](https://www.anthropic.com/engineering/building-effective-agents), bởi agentic system thường đổi latency và chi phí để lấy hiệu quả tốt hơn trên tác vụ khó. OpenAI cũng lưu ý rằng nếu use case không đủ phức tạp hoặc không phụ thuộc nhiều vào dữ liệu phi cấu trúc, giải pháp deterministic có thể phù hợp hơn.

Một form đăng ký có quy tắc rõ không cần agent. Một pipeline ETL ổn định không cần model tự lập kế hoạch. Một email marketing cần người duyệt có thể chỉ cần prompt tạo nháp. Platform chỉ đáng giá khi bạn thật sự cần tự chủ nhiều bước, khả năng hành động và độ tin cậy vận hành.

## Checklist: use case của bạn đã cần platform chưa?

Hãy trả lời bảy câu hỏi:

1. Agent có cần gọi API, database hoặc công cụ bên ngoài không?
2. Tác vụ có kéo dài qua nhiều bước, request hoặc lần phê duyệt không?
3. Agent có thể tạo thay đổi thật đối với dữ liệu, tiền hoặc người dùng không?
4. Có cần tiếp tục công việc sau timeout, restart hoặc tool failure không?
5. Bạn có cần giải thích agent đã dùng context nào và thực hiện hành động gì không?
6. Bạn có cần so sánh chất lượng giữa các phiên bản prompt, model hoặc tool không?
7. Nhiều agent hoặc team có đang lặp lại cùng nhu cầu runtime, permission và tracing không?

Nếu phần lớn câu trả lời là “không”, hãy giữ giải pháp ở mức prompt hoặc workflow đơn giản. Nếu từ ba câu đầu trở lên là “có”, bạn đã có bài toán hệ thống. Hãy xây platform tối thiểu quanh use case trước, rồi mở rộng từ failure thực tế và nhu cầu lặp lại.

## Câu hỏi thường gặp

### Prompt engineering có còn quan trọng khi đã có platform không?

Có. Prompt vẫn định nghĩa mục tiêu, nguyên tắc và cách model sử dụng context. Platform không sửa được một instruction mơ hồ; nó giúp instruction được cấp đúng dữ liệu, chạy trong giới hạn và được đo lường qua các phiên bản.

### Dùng framework agent có đồng nghĩa đã có platform không?

Không hẳn. Framework thường giúp xây agent loop, tool calling hoặc workflow. Một hệ thống production còn có thể cần state bền vững, identity, permission, secrets, deployment, tracing, eval, approval và incident handling. Hãy kiểm tra capability thực tế thay vì dựa vào nhãn “framework” hay “platform”.

### Một agent duy nhất có cần orchestration không?

Có, nếu nó chạy nhiều bước. Orchestration ở đây là cơ chế theo dõi state, gọi tool, xử lý kết quả, giới hạn retry và quyết định điểm dừng. Multi-agent chỉ là một topology phức tạp hơn, không phải điều kiện để có orchestration.

### Có nên bắt đầu bằng multi-agent không?

Thường là không. Một agent với bộ tool gọn dễ debug, eval và kiểm soát hơn. Chỉ tách nhiều agent khi một agent không còn xử lý đáng tin cậy do context quá lớn, tool overload, yêu cầu cô lập quyền hoặc các domain chuyên môn thật sự khác nhau. [Microsoft cũng xem độ phức tạp của prompt, quá tải tool và yêu cầu bảo mật](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/ai-agent-design-patterns) là các lý do cần chứng minh trước khi thêm orchestration phức tạp.

## Kết luận: prompt là logic, platform là khả năng vận hành

Prompt trả lời câu hỏi “agent nên suy nghĩ và hành xử thế nào”. Platform trả lời các câu hỏi còn lại: agent chạy ở đâu, được phép làm gì, nhớ điều gì, phục hồi ra sao, ai phê duyệt, chất lượng được đo thế nào và team điều tra lỗi bằng dữ liệu nào.

Khi chỉ cần tạo một output để con người xem lại, hãy bắt đầu bằng prompt. Khi model bắt đầu tự chọn bước, gọi tool và tạo tác động thật, hãy coi nó như một hệ thống phần mềm: có runtime, state, policy, observability và evals.

Bạn có thể tiếp tục xem các bài về [ứng dụng AI thực tế](/ai) tại NguyenNLT. Điểm khởi đầu không phải là chọn một platform lớn nhất, mà là xác định failure mode đầu tiên prompt không thể tự giải quyết — rồi thêm đúng lớp hệ thống để kiểm soát nó.
