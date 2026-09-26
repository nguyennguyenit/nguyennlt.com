---
title: 'n8n là gì? Cách hoạt động, giá, giấy phép và khi nào nên dùng cho workflow lẫn AI Agent'
description: 'n8n là nền tảng workflow automation kéo thả nhưng vẫn viết code được. Cách nó chạy, cách tính execution, giấy phép fair-code và khi nào nên dùng.'
pubDatetime: 2026-09-26T09:00:00+07:00
category: AI
tags: [n8n, workflow-automation, ai-agent, self-hosted, no-code]
ogImage: /images/blog/n8n-la-gi/n8n-workflow-anatomy.webp
draft: false
featured: false
author: nguyennlt
lang: vi
---

> **Trả lời nhanh:** n8n (đọc là "n-eight-n", viết tắt của _nodemation_) là nền tảng tự động hóa quy trình (workflow automation) của công ty n8n GmbH ở Berlin. Bạn nối các node trên một canvas để một sự kiện, ví dụ form mới hay email mới, kích hoạt chuỗi hành động qua nhiều ứng dụng; chỗ nào node có sẵn không đủ thì viết JavaScript hoặc Python. n8n chạy được trên Cloud hoặc tự host, tính phí theo **số lần chạy workflow** chứ không theo từng bước, và dùng giấy phép **fair-code**: công khai mã nguồn, dùng nội bộ miễn phí, nhưng không phải open source theo chuẩn OSI.

Lần đầu mình nghe tên n8n, câu hỏi đầu tiên không phải "nó làm được gì" mà là "nó khác Zapier chỗ nào". Nhìn giao diện thì giống: các ô nối với nhau bằng dây, mỗi ô là một ứng dụng. Khác biệt chỉ hiện ra khi bạn hỏi ba câu thực dụng hơn: một lần chạy bị tính tiền thế nào, dữ liệu nằm trên máy ai, và khi node có sẵn không làm được thì bạn còn đường nào.

Bài này trả lời đúng ba câu đó, cộng thêm phần mà phần lớn bài tiếng Việt đang bỏ qua: giấy phép thật sự cho phép gì, AI Agent trong n8n là gì, và những gì phải khóa lại trước khi đưa n8n lên production.

_Lưu ý minh bạch: số liệu về giá, phiên bản, số sao GitHub và lỗ hổng bảo mật được mình đối chiếu với tài liệu, trang giá và kho mã chính thức của n8n vào ngày 26/09/2026. Giá và gói có thể đổi; hãy kiểm tra lại [trang pricing](https://n8n.io/pricing/) trước khi quyết định. Bài không chứa liên kết tiếp thị._

![Sơ đồ một workflow n8n: Webhook nhận form mới, node IF kiểm tra ngân sách trên 50 triệu, nhánh đúng báo Telegram cho sales, nhánh sai thêm dòng vào Google Sheets. Cả khung được đánh dấu là một execution.](ban-1-claude-images/n8n-workflow-anatomy.webp)

_Một workflow là một chuỗi node. Mỗi lần trigger kích hoạt cả chuỗi là một execution, dù bên trong có bao nhiêu node._

## n8n là gì, và cái tên nghĩa là gì?

Theo [README chính thức trên GitHub](https://github.com/n8n-io/n8n), n8n là viết tắt của **nodemation**: "node" vì nó dùng giao diện dạng node và chạy trên Node.js, "mation" lấy từ automation. Giữa chữ n đầu và chữ n cuối có 8 ký tự, nên thành n8n. Một số bài tiếng Việt giải thích n8n là "node-based non-code". Cách giải thích đó không có trong tài liệu nào của n8n.

Vài mốc để định vị:

- **Người sáng lập:** Jan Oberhauser, hiện là CEO. Công ty pháp nhân là n8n GmbH, đặt tại Berlin, theo [trang imprint](https://n8n.io/imprint/).
- **Bắt đầu:** n8n viết rằng họ xây sản phẩm từ năm 2019 trong [bài công bố vòng Series C](https://blog.n8n.io/series-c/). Vòng này huy động 180 triệu USD vào tháng 10/2025, định giá 2,5 tỷ USD.
- **Mốc 2026:** SAP đầu tư chiến lược vào tháng 5/2026, định giá n8n 5,2 tỷ USD, và công bố nhúng n8n vào Joule Studio, theo [blog của n8n](https://blog.n8n.io/n8n-sap/).
- **Cộng đồng:** Kho `n8n-io/n8n` có khoảng 206 nghìn sao GitHub. Thư viện [workflow template](https://n8n.io/workflows/) liệt kê hơn 12 nghìn workflow cộng đồng.

Một chi tiết nên biết trước khi tin một con số "n8n có X tích hợp": chính n8n công bố nhiều con số khác nhau. Trang chủ nói hơn 500, README nói hơn 1.500, bộ đếm trên [trang integrations](https://n8n.io/integrations/) hiện hơn 2.000. Con số nào cũng không trả lời được câu bạn cần, là ứng dụng mình dùng có node sẵn hay không. Tra thẳng tên ứng dụng trên trang integrations nhanh hơn. Nếu không có, gần như luôn còn node HTTP Request để gọi API trực tiếp.

## n8n hoạt động thế nào?

Theo [tài liệu về node](https://docs.n8n.io/build/understand-workflows/workflow-components/work-with-nodes/), một workflow là tập hợp các node tự động hóa một quy trình. Workflow bắt đầu chạy khi điều kiện của **trigger** xảy ra, rồi dữ liệu đi qua các node theo thứ tự. Mọi workflow production cần ít nhất một trigger.

### Bốn loại node bạn sẽ dùng

![Bốn cột: Trigger gồm Webhook, Schedule, Gmail thư mới, Form; Action gồm Google Sheets, Slack hoặc Telegram, HTTP Request, Postgres; Logic gồm IF, Switch, Merge, Loop Over Items; Code gồm JavaScript, Python, Expression và Sub-workflow.](ban-1-claude-images/n8n-four-node-types.webp)

_Cách chia bốn nhóm này là để dễ nhớ. Trong n8n, node AI là một nhóm riêng, gắn theo kiểu node gốc và node con._

- **Trigger:** Quyết định khi nào workflow chạy. Ví dụ webhook nhận request, lịch chạy định kỳ, email mới, hàng mới trong bảng tính.
- **Action:** Làm việc với hệ thống khác, như ghi Google Sheets, gửi Slack, gọi API qua HTTP Request, truy vấn database.
- **Logic:** Quyết định dữ liệu đi đường nào: IF, Switch, Merge, lặp qua từng phần tử.
- **Code:** Khi node có sẵn không đủ. [Code node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.code/) chạy JavaScript hoặc Python, ở chế độ chạy một lần cho mọi item hoặc một lần cho từng item.

Nếu bạn đọc hướng dẫn cũ bảo dùng **Function node** để biến đổi dữ liệu, hãy dùng Code node thay thế. Function và Function Item đã nằm trong [danh sách node deprecated](https://docs.n8n.io/integrations/builtin/deprecated-nodes/) và bị gỡ ở n8n 3.0.

### Dữ liệu chảy qua node dưới dạng item

Đây là khái niệm làm người mới vấp nhiều nhất. Theo [tài liệu cấu trúc dữ liệu](https://docs.n8n.io/build/work-with-data/understand-n8ns-data-structure/), dữ liệu đi giữa các node luôn là **một mảng object**, mỗi object là một item:

```json
[
  { "json": { "ten": "Lan", "email": "lan@vi-du.vn", "ngan_sach": 80000000 } },
  { "json": { "ten": "Minh", "email": "minh@vi-du.vn", "ngan_sach": 20000000 } }
]
```

Phần lớn node xử lý từng item một. Nếu trigger trả về 2 item, node Google Sheets phía sau sẽ ghi 2 dòng mà bạn không cần viết vòng lặp. Hiểu điểm này thì bạn sẽ bớt ngạc nhiên khi một node "tự nhiên chạy hai lần".

### Credentials và expression

**Credentials** là thông tin xác thực được n8n lưu riêng, để node dùng lại mà không phải dán API key vào từng chỗ. [Tài liệu credentials](https://docs.n8n.io/build/understand-workflows/create-and-edit-credentials/) còn có tùy chọn giới hạn domain mà HTTP Request được phép gửi credential tới, để một credential không bị dùng sai chỗ.

**Expression** là cách lấy dữ liệu từ node trước điền vào tham số node sau, viết trong dấu ngoặc nhọn kép, ví dụ `{{ $json.email }}`. [Theo tài liệu](https://docs.n8n.io/build/work-with-data/transform-data/expressions-for-data-transformation/), expression thực chất chạy JavaScript. Vì vậy n8n là low-code chứ không hẳn no-code: kéo thả được phần lớn, nhưng workflow thật sớm muộn sẽ cần vài dòng expression.

### Theo chân một execution

Quay lại workflow ở ảnh đầu bài. Một khách điền form trên website:

1. **Webhook** nhận request và tạo 1 item chứa tên, email, ngân sách.
2. **IF** kiểm tra `{{ $json.ngan_sach }}` có lớn hơn 50 triệu không.
3. Nhánh đúng: **Telegram** gửi tin cho sales. Nhánh sai: **Google Sheets** thêm một dòng để chăm sóc sau.
4. n8n lưu lại lần chạy trong danh sách execution, gồm dữ liệu vào ra của từng node. Khi lỗi, bạn mở đúng lần chạy đó ra xem node nào hỏng.

Cả chuỗi trên là **một execution**. Theo [tài liệu execution](https://docs.n8n.io/build/understand-workflows/understand-executions/), chỉ execution production, tức lần chạy do trigger, lịch hoặc polling khởi động, mới bị tính vào hạn mức. Lần bạn bấm chạy tay để test không bị tính. Trong lúc dựng, bạn có thể [ghim dữ liệu](https://docs.n8n.io/build/work-with-data/pin-and-mock-data/) (pin data) đầu ra của một node để test các node sau mà không phải gửi lại form hay gọi lại API. Dữ liệu ghim không bao giờ được dùng ở lần chạy production.

## n8n có phải mã nguồn mở không?

Không, theo nghĩa chặt. Trong mười bài xếp hạng cao mình đọc cho từ khóa này, bài nào cũng gọi n8n là "mã nguồn mở" ở đâu đó, và chỉ một bài giải thích giới hạn đi kèm.

![Hai cột: dùng miễn phí được gồm tự host cho việc nội bộ công ty, dùng cá nhân phi thương mại, đọc và sửa code, phân phối miễn phí phi thương mại; cần thỏa thuận thương mại gồm bán n8n như dịch vụ hosting, nhúng n8n vào sản phẩm thu phí, phân phối lại có thu tiền, chạy tính năng .ee. không có license.](ban-1-claude-images/n8n-license-boundary.webp)

_Mã nguồn công khai không có nghĩa là muốn làm gì với nó cũng được._

Theo [trang Community license của n8n](https://docs.n8n.io/n8n-community-license) và [file LICENSE trên GitHub](https://github.com/n8n-io/n8n/blob/master/LICENSE.md), n8n dùng hai giấy phép:

- **Sustainable Use License** cho phần lõi. Bạn được dùng, sửa, tạo bản phái sinh và phân phối lại, với ba giới hạn. Chỉ dùng hoặc sửa cho **mục đích kinh doanh nội bộ**, hoặc cho mục đích cá nhân, phi thương mại. Chỉ phân phối cho người khác nếu **miễn phí và phi thương mại**. Không được xóa thông báo bản quyền.
- **n8n Enterprise License** cho các file có `.ee.` trong tên. Bạn được sửa và thử trong môi trường phát triển, nhưng chạy production cần license trả phí.

Cả hai dựa trên mô hình [fair-code](https://faircode.io/). Fair-code không phải một giấy phép. Nó là tên gọi chung cho phần mềm công khai mã nguồn, dùng miễn phí phần lớn trường hợp, nhưng tác giả giữ quyền giới hạn thương mại. Trong trang license, n8n tự đặt câu hỏi "vì sao không dùng giấy phép open source" rồi giải thích đó là lựa chọn để vừa phát hành rộng vừa giữ được mô hình kinh doanh.

Hệ quả thực tế:

- **Công ty tự host n8n để tự động hóa việc của chính mình:** được, miễn phí.
- **Agency dựng workflow cho khách trên n8n của khách:** thường nằm trong vùng được phép, vì n8n chạy cho nhu cầu nội bộ của khách. Mình không phải luật sư. Khi chưa chắc, [License FAQ](https://docs.n8n.io/n8n-community-license) và email license@n8n.io là nơi hỏi đúng.
- **Bán gói "n8n hosting" hoặc nhúng n8n làm tính năng trong SaaS thu phí:** cần ký thỏa thuận thương mại riêng với n8n.

## n8n giá bao nhiêu?

Có ba đường, và điểm dễ nhầm nhất là **n8n Cloud không có gói miễn phí vĩnh viễn**. Phần miễn phí là bản tự host.

| Lựa chọn | Giá (xem ngày 26/09/2026) | Hạn mức chính | Hợp với |
| --- | --- | --- | --- |
| Community Edition, tự host | Miễn phí | Không giới hạn workflow và execution; thiếu SSO, Git version control, nhiều môi trường, chia sẻ theo project | Cá nhân, team kỹ thuật tự vận hành server |
| Cloud Starter | 20€/tháng nếu trả theo năm, 24€ nếu trả theo tháng | 2.500 execution/tháng, 5 execution đồng thời | Thử nghiệm nghiêm túc, không muốn lo server |
| Cloud Pro | 50€/tháng trả theo năm, 60€ theo tháng | 10.000 execution/tháng, 20 đồng thời | Team nhỏ chạy workflow đều đặn |
| Business, **chỉ tự host** | Từ 667€/tháng trả theo năm, 800€ theo tháng | 40.000 execution/tháng trở lên; SSO/SAML/LDAP, nhiều môi trường, Git | Doanh nghiệp tự host cần quản trị |
| Enterprise | Liên hệ | Theo hợp đồng | Tổ chức lớn |

Nguồn: [trang giá của n8n](https://n8n.io/pricing/) (giá hiển thị bằng euro khi mình truy cập) và [danh sách tính năng Community Edition](https://docs.n8n.io/deploy/host-n8n/community-edition-features/). Cloud có dùng thử 14 ngày, giới hạn 1.000 execution. Nếu đăng ký email cho bản Community, bạn mở thêm vài tính năng miễn phí như thư mục và debug trong editor.

"Miễn phí" của bản tự host chỉ là miễn phí giấy phép. Bạn vẫn trả tiền server, và trả bằng thời gian: cập nhật phiên bản, backup database, vá lỗ hổng. Phần bảo mật bên dưới sẽ cho thấy việc cập nhật không phải chuyện tùy hứng.

## n8n khác Zapier và Make ở đâu?

Ba nền tảng đều nối ứng dụng bằng giao diện trực quan. Khác biệt lớn nhất nằm ở **đơn vị bị tính tiền**, và nó quyết định chi phí khi workflow dài ra.

![Cùng một workflow 6 bước gồm 1 trigger và 5 action, chạy 1 lần: n8n tính 1 execution, Zapier tính 5 task vì trigger không tính còn mỗi action thành công là 1 task, Make tính khoảng 6 credit vì mỗi module chạy tốn 1 credit.](ban-1-claude-images/n8n-billing-units.webp)

_Số minh họa theo tài liệu tính phí của từng hãng. Giá mỗi đơn vị khác nhau, nên đừng so con số này như so giá._

- **n8n** tính theo execution. [Trang giá](https://n8n.io/pricing/) nói rõ một execution là một lần chạy trọn workflow, không phụ thuộc số bước hay lượng dữ liệu. Sub-workflow và error workflow không bị tính riêng.
- **Zapier** tính theo task. Theo [trung tâm trợ giúp Zapier](https://help.zapier.com/hc/en-us/articles/8496196837261-How-is-task-usage-measured-in-Zapier), trigger không tốn task, mỗi action thành công thường là một task.
- **Make** tính theo credit. Theo [tài liệu của Make](https://help.make.com/credits), với ứng dụng không dùng AI, một operation của module là một credit. Module AI dựng sẵn có thể tính theo token.

| Tiêu chí | n8n | Zapier | Make |
| --- | --- | --- | --- |
| Đơn vị tính phí | Execution, tức cả lần chạy | Task, tức mỗi action | Credit, tức mỗi operation của module |
| Tự host | Có, bản Community miễn phí | Không | Không |
| Viết code trong workflow | JavaScript, Python, expression ở mọi tham số | Có bước Code by Zapier | Có Make Code |
| Số ứng dụng có sẵn | Ít hơn Zapier; bù bằng HTTP Request | Nhiều nhất, [hơn 9.000 ứng dụng](https://zapier.com/apps) | Nhiều, cũng có module HTTP |
| Người dùng hợp nhất | Team có người hiểu API và dữ liệu | Người không muốn đụng kỹ thuật | Người cần logic phức tạp trên canvas, không muốn tự host |

Cách chọn nhanh:

- Chọn **Zapier** khi người dựng không phải dân kỹ thuật, workflow ngắn, và ứng dụng cần nối là SaaS phổ biến.
- Chọn **Make** khi bạn cần rẽ nhánh phức tạp trên canvas nhưng không muốn vận hành server.
- Chọn **n8n** khi workflow dài hoặc chạy nhiều lần, khi dữ liệu phải nằm trên hạ tầng của bạn, hoặc khi bạn biết sẽ cần code và gọi API tùy biến. [DigitalOcean cũng kết luận](https://www.digitalocean.com/community/conceptual-articles/n8n-workflow-automation-guide) n8n hợp nhất với người dùng kỹ thuật hoặc team có developer hỗ trợ.

## n8n có làm AI Agent được không?

Có. Trang chủ n8n giờ tự gọi mình là nền tảng AI workflow automation. Nhưng nên tách hai thứ: **workflow có gọi AI** và **AI Agent**.

Workflow có gọi AI đi theo đường bạn vẽ sẵn: nhận email, cho model tóm tắt, ghi kết quả vào Notion. Model chỉ là một bước. AI Agent thì khác: bạn giao mục tiêu, model tự chọn tool nào để gọi, đọc kết quả, rồi quyết định bước tiếp. Ranh giới này mình đã tách kỹ trong bài [AI Agent khác Chatbot ở điểm nào](/ai/ai-agent-khac-chatbot-o-diem-nao). Điểm hay của n8n là cả hai nằm trên cùng một canvas, nên bạn chọn được nấc tự chủ vừa đủ cho từng việc.

![AI Agent trong n8n: Chat Trigger hoặc Webhook đi vào node AI Agent ở giữa, rồi ra câu trả lời hoặc thao tác ghi. Bên dưới có ba node con: Chat model như OpenAI, Claude, Gemini; Memory như Simple, Redis, Postgres; Tools như Sheets, HTTP, sub-workflow, MCP Client, kèm tùy chọn người duyệt trước khi gọi tool.](ban-1-claude-images/n8n-ai-agent-cluster.webp)

_Node AI Agent là node gốc. Model, memory và tool là node con cắm vào nó._

Các khối chính, theo tài liệu n8n:

- **AI Agent node:** Theo [tài liệu node](https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.agent/), bạn nối một chat model và ít nhất một tool, rồi agent tự quyết định gọi tool nào. Node AI của n8n [dựng trên LangChain bản JavaScript](https://docs.n8n.io/build/integrate-ai/langchain-in-n8n/).
- **Memory:** Giữ lịch sử hội thoại qua nhiều lượt, từ bộ nhớ đơn giản tới Redis hay Postgres. Memory ở đây là lịch sử phiên, chưa phải trí nhớ dài hạn có phạm vi. Bài [Memory trong AI Agent](/ai/memory-trong-ai-agent-context-window) giải thích vì sao hai thứ đó khác nhau.
- **Tools:** Nhiều node ứng dụng có sẵn phiên bản tool, cộng thêm HTTP Request Tool, Code Tool và tool gọi một workflow n8n khác, theo [tài liệu về tool](https://docs.n8n.io/build/integrate-ai/understand-ai-components/how-tools-work/). Đây là chỗ n8n mạnh: kho tích hợp có sẵn trở thành tool cho agent mà không phải viết lại.
- **MCP:** [MCP Server Trigger](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-langchain.mcptrigger/) biến workflow n8n thành MCP server để Claude, Cursor hay client MCP khác gọi vào. Chiều ngược lại, [MCP Client Tool](https://docs.n8n.io/integrations/builtin/cluster-nodes/sub-nodes/n8n-nodes-langchain.toolmcp/) cho agent trong n8n dùng tool từ MCP server bên ngoài.
- **Người duyệt:** [Human-in-the-loop cho tool](https://docs.n8n.io/build/integrate-ai/ai-examples/human-in-the-loop-for-tools/) bắt agent chờ người bấm duyệt hoặc từ chối trên Slack, Telegram, email trước khi gọi một tool cụ thể.
- **Evaluations:** Chạy bộ dữ liệu test để [đo chất lượng workflow AI](https://docs.n8n.io/build/integrate-ai/test-and-improve-ai-workflows/understand-why-to-test/) trước và sau khi sửa prompt hay đổi model.

Canvas giúp dựng agent nhanh, nhưng không tự giải các bài toán khó của agent. Vòng lặp vẫn cần giới hạn số bước. Tool ghi dữ liệu vẫn cần quyền hẹp và bước duyệt. Nội dung từ email hay trang web đưa vào agent vẫn có thể chứa prompt injection. Nếu bạn định cho agent n8n chạm vào đơn hàng hay tiền, đọc bài [Agent Loop là gì](/ai/agent-loop-la-gi) và [Security cho AI Agent](/ai/security-cho-ai-agent) trước. Khi một agent bắt đầu ôm quá nhiều việc, bài [Multi-Agent Orchestration là gì](/ai/multi-agent-orchestration-la-gi) giúp bạn quyết định có nên tách hay không.

## Nên chạy n8n ở đâu?

![Bốn nấc tăng dần: n8n Cloud khi muốn bắt đầu ngay; Docker với SQLite để học và chạy workflow nội bộ; Docker với Postgres, reverse proxy HTTPS và backup cho production nhỏ; queue mode với main, Redis và nhiều worker cho tải cao. Ghi chú: n8n 3.0 bắt buộc Docker, bỏ npm.](ban-1-claude-images/n8n-hosting-ladder.webp)

_Mỗi nấc thêm một thứ phải vận hành. Chỉ lên nấc khi nấc hiện tại có vấn đề đo được._

1. **n8n Cloud:** n8n lo server và cập nhật. Dữ liệu Cloud nằm ở Frankfurt, theo trang giá. Hợp khi bạn muốn thử ngay và chấp nhận trả theo execution.
2. **Docker với SQLite:** Cách tự host đơn giản nhất. SQLite là database mặc định, hợp để học và chạy vài workflow nội bộ. Hướng dẫn nằm ở [trang cài bằng Docker](https://docs.n8n.io/deploy/host-n8n/install-options/install-with-docker/).
3. **Docker với PostgreSQL:** Khi workflow đã quan trọng. n8n [hỗ trợ PostgreSQL](https://docs.n8n.io/deploy/host-n8n/configure-n8n/choose-n8ns-database/) và đã bỏ MySQL/MariaDB từ bản 2.0. Đặt n8n sau reverse proxy có HTTPS, backup database định kỳ, và cất kỹ `N8N_ENCRYPTION_KEY`, khóa n8n dùng để mã hóa dữ liệu nhạy cảm trước khi lưu. Mất khóa thì dữ liệu đã mã hóa không đọc lại được.
4. **Queue mode:** Khi một máy không kịp chạy. [Queue mode](https://docs.n8n.io/deploy/host-n8n/configure-n8n/scaling/enable-queue-mode/) tách instance chính nhận trigger, Redis giữ hàng đợi, nhiều worker chạy execution song song. n8n không khuyến nghị queue mode trên SQLite. Bản Community có queue mode; chạy nhiều instance chính để dự phòng thì cần gói Enterprise.

Hai thay đổi phiên bản cần biết nếu bạn đọc hướng dẫn cũ:

- **n8n 2.0** ra ngày 08/12/2025. Theo [danh sách breaking change](https://docs.n8n.io/changelog/v20-breaking-changes/), bản này thay activate bằng publish, chạy Code node qua task runner mặc định, chặn Code node đọc biến môi trường, và tắt mặc định các node chạy lệnh hệ thống.
- **n8n 3.0** dự kiến tháng 10/2026. Theo [tài liệu chuẩn bị](https://docs.n8n.io/changelog/v30-breaking-changes/), bản tự host sẽ **bắt buộc chạy bằng Docker**, không còn hỗ trợ `npm` hay `npx n8n`, và gỡ nhiều node cũ như Function, Cron. Nếu bạn đang cài qua npm, chuyển sang Docker Compose trước khi nâng cấp.

Cũng bỏ qua các bài hướng dẫn cài **n8n Desktop App**: [kho mã của ứng dụng này](https://github.com/n8n-io/n8n-desktop-app) đã ngừng phát triển. Và nếu gặp đoạn lệnh Docker có biến `N8N_BASIC_AUTH_*`, đó là cơ chế đã [bị gỡ từ n8n 1.0](https://docs.n8n.io/hosting/configuration/user-management-self-hosted/). Giờ n8n dùng hệ thống tài khoản riêng.

## Trước khi đưa n8n lên production

n8n giữ credential của gần như mọi hệ thống bạn nối vào. Một instance bị chiếm nghĩa là kẻ tấn công có chìa khóa của CRM, email, database, cùng lúc. Vì thế lịch sử lỗ hổng của nó đáng đọc kỹ:

- [CVE-2026-21858](https://nvd.nist.gov/vuln/detail/CVE-2026-21858), điểm CVSS 10,0, cho phép kẻ tấn công đọc file trên server, ảnh hưởng các bản từ 1.65.0 tới trước 1.121.0.
- [CVE-2025-68613](https://nvd.nist.gov/vuln/detail/CVE-2025-68613), điểm 9,9, thực thi mã từ xa, đã nằm trong [danh mục lỗ hổng đang bị khai thác của CISA](https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2025-68613).
- Riêng tháng 9/2026, [trang security advisories của n8n](https://github.com/n8n-io/n8n/security/advisories) vẫn công bố thêm lỗi mức cao, gồm cả lỗi thoát sandbox của expression.

Đây không phải lý do để tránh n8n. Nó là lý do để vận hành n8n như một hệ thống nhạy cảm:

- **Cập nhật theo lịch**, theo dõi trang advisories. Instance tự host bị bỏ quên ở một phiên bản cũ là rủi ro lớn nhất.
- **Không mở cổng 5678 thẳng ra Internet.** Đặt sau reverse proxy có HTTPS. Nếu chỉ dùng nội bộ, đặt sau VPN.
- **Giới hạn người được sửa workflow.** Người sửa được workflow chạy được code qua Code node và expression. Một số lỗ hổng nghiêm trọng gần đây, như [CVE-2026-1470](https://nvd.nist.gov/vuln/detail/CVE-2026-1470), chỉ cần một tài khoản đã đăng nhập để thực thi mã trên server.
- **Để nguyên các node nguy hiểm ở trạng thái tắt** như n8n 2.0 mặc định, trừ khi bạn thật sự cần chạy lệnh hệ thống.
- **Gắn error workflow.** Theo [tài liệu xử lý lỗi](https://docs.n8n.io/build/flow-logic/handle-errors-gracefully/), mỗi workflow có thể trỏ tới một workflow bắt đầu bằng Error Trigger để báo lỗi về Slack hay email. Không có nó, workflow hỏng im lặng.
- **Tách workflow lớn thành sub-workflow** để dễ test, dễ tái dùng. [Sub-workflow](https://docs.n8n.io/build/flow-logic/break-workflows-into-smaller-parts/) cũng không bị tính thêm execution.

## Khi nào nên và không nên dùng n8n?

**Nên dùng khi:**

- Workflow nhiều bước và chạy thường xuyên, nơi tính theo execution rẻ hơn hẳn tính theo từng bước.
- Dữ liệu phải nằm trên hạ tầng của bạn vì hợp đồng, quy định hay đơn giản là không muốn gửi qua bên thứ ba.
- Team có ít nhất một người đọc được JSON và tài liệu API.
- Bạn muốn thử AI Agent với tool thật mà chưa muốn viết cả một hệ thống từ đầu.

**Cân nhắc lựa chọn khác khi:**

- Người dựng và người bảo trì đều không phải dân kỹ thuật, và không ai muốn học expression. Zapier sẽ ít ma sát hơn.
- Workflow chỉ vài bước, chạy vài trăm lần mỗi tháng. Chênh lệch chi phí không đáng để thay đổi công cụ.
- Bạn định bán n8n như một dịch vụ hoặc nhúng vào sản phẩm thu phí mà chưa có thỏa thuận thương mại.
- Logic đã phức tạp tới mức cần test tự động, review code, deploy nhiều môi trường. Lúc đó viết thành service thật thường dễ kiểm soát hơn một canvas vài trăm node. Nếu đó là một hệ thống agent, bài [vì sao AI Agent cần platform](/ai/vi-sao-ai-agent-can-platform-thay-vi-prompt) nói rõ phần hạ tầng bạn sẽ phải tự dựng.

## Bắt đầu với n8n trong một buổi chiều

1. **Chọn chỗ chạy:** Dùng thử Cloud 14 ngày, hoặc chạy Docker trên máy cá nhân theo tài liệu. Đừng dựng VPS production ngay ngày đầu.
2. **Mở một template gần với việc bạn cần:** Xem cách người khác nối node, rồi sửa, thay vì bắt đầu từ canvas trắng.
3. **Dựng từng node một và ghim dữ liệu:** Chạy tay node đầu tiên, ghim output, rồi mới thêm node tiếp theo. Mỗi node chạy đúng rồi mới đi tiếp.
4. **Gắn một error workflow đơn giản:** Chỉ cần gửi tên workflow và thông báo lỗi về Telegram hay email.
5. **Publish và xem execution trong tuần đầu:** Mở danh sách execution mỗi ngày, xem lần nào lỗi, lần nào chạy thừa.

## Câu hỏi thường gặp

### n8n có miễn phí không?

Bản Community tự host miễn phí và không giới hạn workflow hay execution, trong phạm vi giấy phép cho phép. n8n Cloud chỉ có dùng thử 14 ngày, sau đó trả phí từ gói Starter. Tự host vẫn tốn tiền server và công vận hành.

### Dùng n8n có cần biết lập trình không?

Không cần để bắt đầu, vì phần lớn node cấu hình bằng form. Nhưng để làm workflow thật, bạn sẽ cần đọc JSON, hiểu item, và viết vài expression như `{{ $json.email }}`. Biết thêm một ít JavaScript thì mở được Code node, và đó là lúc n8n mạnh hơn hẳn các công cụ thuần no-code.

### n8n và Make, người mới nên chọn cái nào?

Nếu bạn không muốn đụng tới server và workflow không dài, Make hoặc n8n Cloud đều ổn; hãy dựng thử cùng một workflow trên cả hai rồi chọn cái bạn đọc hiểu nhanh hơn. Nếu bạn cần tự host, cần code, hoặc chạy workflow nhiều bước với số lượng lớn, n8n có lợi thế rõ.

### n8n có phải là một AI Agent không?

Không. n8n là nền tảng workflow, trong đó có node AI Agent. Bạn có thể dựng workflow cố định không dùng AI, workflow có gọi model ở một bước, hoặc agent tự chọn tool. Cái nào là agent do cách bạn dựng quyết định, không do tên công cụ.

### Có nên tự host n8n trên VPS giá rẻ không?

Được cho học và việc nội bộ ít rủi ro. Khi n8n bắt đầu giữ credential của hệ thống thật, chi phí lớn nhất không còn là tiền VPS mà là thời gian cập nhật, backup và giám sát. Nếu không ai trong team nhận việc đó, Cloud thường là lựa chọn an toàn hơn.

## Kết luận

n8n là công cụ nối ứng dụng bằng node, nhưng thứ phân biệt nó không nằm ở canvas. Nó nằm ở ba lựa chọn: tính tiền theo lần chạy thay vì theo bước, cho tự host với giấy phép fair-code, và để bạn viết code ở bất kỳ chỗ nào canvas không đủ. Ba lựa chọn đó làm n8n rất hợp với team có người kỹ thuật và workflow dài, và kém hợp hơn với người chỉ muốn nối hai ứng dụng rồi quên đi.

Nếu bạn định dùng n8n làm chỗ chạy AI Agent, hãy coi canvas là bước khởi đầu nhanh chứ không phải lời giải cho phần khó. Giới hạn vòng lặp, quyền của tool và người duyệt vẫn là việc bạn phải thiết kế. Các bài khác về AI Agent và tự động hóa nằm ở [chuyên mục AI](/ai).
