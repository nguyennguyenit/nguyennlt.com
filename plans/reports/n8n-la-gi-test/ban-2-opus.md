---
title: 'n8n là gì? Cách hoạt động, giá, giấy phép và khi nào nên dùng (cập nhật 2026)'
description: 'n8n là gì, có miễn phí và mã nguồn mở không, tính phí theo execution ra sao, khác Zapier/Make thế nào, dựng AI Agent được không. Số liệu 26/09/2026.'
pubDatetime: 2026-09-26T09:00:00+07:00
category: AI
tags: [n8n, workflow-automation, ai-agent, self-hosting, n8n-vs-zapier]
ogImage: /images/blog/n8n-la-gi/n8n-workflow-tong-quan.webp
draft: false
featured: false
author: nguyennlt
lang: vi
---

n8n là một nền tảng tự động hóa workflow: bạn nối các ứng dụng, API, database và mô hình AI thành một chuỗi bước chạy tự động, bằng cách kéo thả các "node" trên một canvas và viết thêm code khi cần. Nó hay được so với Zapier và Make, nhưng khác ở ba điểm khiến nhiều team kỹ thuật chọn nó: **tự host được**, **tính phí theo lượt chạy workflow chứ không theo từng bước**, và **có sẵn bộ node để dựng AI Agent**.

Nếu bạn chỉ có một phút, đây là câu trả lời ngắn (số liệu kiểm tra ngày 26/09/2026):

- **n8n là gì?** Công cụ tự động hóa quy trình, dạng low-code, có hơn 1.000 tích hợp và các node AI dựa trên LangChain.
- **Có miễn phí không?** Bản tự host (Community Edition) miễn phí cho mục đích nội bộ. n8n Cloud **không có gói miễn phí vĩnh viễn**, chỉ có dùng thử 14 ngày; gói rẻ nhất từ 20€/tháng nếu trả theo năm.
- **Có phải mã nguồn mở không?** Không hẳn. Mã nguồn công khai nhưng dùng Sustainable Use License, có giới hạn thương mại. Chính n8n không gọi mình là open source.
- **Có cần biết code không?** Làm được nhiều việc mà không cần code, nhưng muốn dùng n8n tốt thì nên hiểu JSON và một chút JavaScript. Nó sinh ra cho team kỹ thuật hơn là cho người hoàn toàn không biết code.

![Sơ đồ một workflow n8n: Trigger (Webhook nhận form) chuyển dữ liệu sang node xử lý (lọc, gán trường), rồi sang node AI Agent phân loại khách hàng, cuối cùng rẽ nhánh sang Google Sheets và Slack. Chú thích: dữ liệu đi giữa các node là mảng item dạng JSON, và cả lượt chạy từ trigger đến cuối được tính là 1 execution](ban-2-opus-images/n8n-workflow-tong-quan.webp)
*Một workflow n8n: trigger khởi động, các node xử lý nối tiếp nhau, và cả lượt chạy chỉ tính là 1 execution.*

## n8n là gì?

Theo [tài liệu chính thức](https://docs.n8n.io/welcome/), n8n là "công cụ tự động hóa workflow theo giấy phép fair-code, kết hợp tính năng AI với tự động hóa quy trình nghiệp vụ". Nói theo cách dễ hình dung hơn: mỗi khi có chuyện xảy ra (khách điền form, có email mới, đến 8 giờ sáng, một API gọi vào), n8n chạy một chuỗi bước bạn đã dựng sẵn, như lấy dữ liệu, biến đổi, hỏi AI, ghi vào database, gửi thông báo.

**Tên n8n nghĩa là gì?** Theo [README trên GitHub](https://github.com/n8n-io/n8n), n8n là viết tắt kiểu numeronym của **"nodemation"**: "node" vì công cụ dùng giao diện dạng node và chạy trên Node.js, "mation" lấy từ "automation". Giữa chữ n đầu và chữ n cuối có 8 chữ cái, nên tên được đọc là **"n-eight-n"**. Tên này không phải viết tắt của "node-based non-code" như bạn có thể đã đọc ở đâu đó.

Vài thông tin nền để bạn biết mình đang đánh giá công cụ của ai:

- Công ty đứng sau là n8n GmbH ở Berlin, nhà sáng lập và CEO là Jan Oberhauser. n8n được xây dựng từ năm 2019.
- Tháng 10/2025, n8n [gọi vốn Series C 180 triệu USD](https://blog.n8n.io/series-c/) ở mức định giá 2,5 tỷ USD. Tháng 5/2026, [SAP đầu tư chiến lược](https://blog.n8n.io/n8n-sap/) ở mức định giá 5,2 tỷ USD và sẽ tích hợp n8n vào Joule Studio.
- Repo `n8n-io/n8n` có gần 206.000 sao GitHub (26/09/2026). n8n tự công bố 1,7 triệu "builder" hoạt động mỗi tháng.

Tóm lại, đây không còn là một dự án phụ. Nó là sản phẩm thương mại của một công ty có vốn lớn, và điều đó giải thích luôn vì sao giấy phép của nó được thiết kế như bạn sẽ thấy ở phần dưới.

## n8n hoạt động như thế nào?

Bạn chỉ cần nắm bốn khái niệm. Hiểu bốn khái niệm này thì đọc tài liệu, template hay so sánh giá sẽ dễ hơn nhiều.

### Workflow, node và trigger

**Workflow** là một chuỗi node tự động hóa một quy trình. **Node** là một bước: lấy dữ liệu vào, xử lý dữ liệu, hoặc gửi dữ liệu ra. Trong giao diện, bạn sẽ gặp vài nhóm node chính:

- **Trigger node**: điểm bắt đầu. Ví dụ: `Webhook` (có request gọi vào), `Schedule Trigger` (chạy theo lịch), trigger của từng app (có dòng mới trong Google Sheets, có email mới trong Gmail). Mọi workflow chạy thật đều cần ít nhất một trigger.
- **Node hành động theo app**: Slack, Gmail, HubSpot, Notion, Postgres... n8n tự công bố số tích hợp khác nhau tùy trang (từ 400+ đến 2.274), nên con số an toàn là "hơn 1.000". Nếu app bạn cần không có node, `HTTP Request` gọi được hầu hết mọi REST API.
- **Node logic**: `If`, `Switch`, `Merge`, `Filter`, `Loop Over Items` để rẽ nhánh, gộp và lặp.
- **Node AI**: `AI Agent`, các chain, vector store, chat model (xem phần AI bên dưới).

Muốn kết nối app nào, bạn tạo **Credentials** cho app đó (API key, OAuth). n8n lưu credentials tách khỏi workflow, nên chia sẻ hoặc export workflow không làm lộ khóa.

### Dữ liệu chảy giữa các node: item và expression

Đây là chỗ nhiều người mới bị vấp. Trong n8n, [mọi dữ liệu truyền giữa các node là một mảng object](https://docs.n8n.io/build/work-with-data/understand-n8ns-data-structure/), mỗi phần tử gọi là một **item**, có dạng `{ "json": { ... } }`. Nếu node trước trả về 50 dòng, node sau mặc định xử lý lần lượt từng item trong 50 item đó.

Để lấy giá trị từ node trước, bạn dùng **expression**, ví dụ `{{ $json.email }}`. Expression thực chất là JavaScript, nên bạn viết được cả `{{ $json.name.toUpperCase() }}`. Nói "n8n không cần code" là đúng cho các việc đơn giản. Còn khi dữ liệu có hình dạng phức tạp, bạn sẽ phải đọc JSON và viết vài dòng JavaScript.

### Execution: đơn vị quan trọng nhất

Theo [tài liệu](https://docs.n8n.io/build/understand-workflows/understand-executions/), **một execution là một lần chạy trọn workflow**, không quan trọng workflow có 3 hay 30 node, xử lý 1 hay 1.000 item. Đây là đơn vị n8n Cloud dùng để tính tiền, và là khác biệt lớn nhất so với Zapier, Make (phân tích ở phần giá).

Vài quy tắc tính cần biết:

- Chạy thử bằng tay trong editor (nút *Execute workflow*) **không** tính.
- Chỉ **production execution** mới tính, tức là lần chạy do trigger khởi động sau khi workflow được *Publish* (từ n8n 2.0, nút Activate/Deactivate đổi thành Publish/Unpublish).
- `Schedule Trigger` tính 1 execution mỗi lần chạy; trigger dạng polling chỉ tính khi có dữ liệu mới; `Webhook` tính 1 execution cho mỗi request hợp lệ.
- Sub-workflow và error workflow **không** tính vào hạn mức.

### Khi kéo thả không đủ

n8n mạnh với dân kỹ thuật nhờ các "lối thoát" sau:

- **[Code node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.code/)**: viết JavaScript hoặc Python ngay trong workflow. Hai chế độ: chạy một lần cho tất cả item (mặc định) hoặc chạy cho từng item. Node `Function` và `Function Item` mà nhiều hướng dẫn cũ còn dạy [đã bị deprecated](https://docs.n8n.io/integrations/builtin/deprecated-nodes/) và sẽ bị gỡ ở n8n 3.0. Hãy dùng Code node.
- **Sub-workflow**: tách phần dùng chung thành workflow riêng rồi gọi lại qua `Execute Sub-workflow`, giống viết hàm.
- **[Error workflow](https://docs.n8n.io/build/flow-logic/handle-errors-gracefully/)**: một workflow bắt đầu bằng `Error Trigger`, tự chạy khi workflow khác lỗi. Một error workflow có thể dùng cho nhiều workflow, ví dụ để báo lỗi về Slack.
- **Pinned data**: "ghim" output của một node để thử các bước sau mà không phải gọi API thật mỗi lần. Dữ liệu ghim chỉ dùng khi phát triển, không áp dụng cho production.

## n8n dùng để làm gì?

Thay vì liệt kê hàng chục use case, dưới đây là những việc n8n làm tốt, chia theo người dùng:

- **Marketer**: lead từ form hoặc quảng cáo được làm sạch dữ liệu, gắn tag, đẩy vào CRM rồi báo cho sales; tổng hợp số liệu từ nhiều kênh thành báo cáo định kỳ; dùng AI viết bản nháp nội dung rồi chờ người duyệt trên Slack trước khi đăng.
- **Developer/DevOps**: nhận webhook từ GitHub, Stripe hay hệ thống nội bộ rồi xử lý và fan-out sang nhiều nơi; job định kỳ đồng bộ dữ liệu giữa các database; cảnh báo khi có sự cố. Nói gọn, đây là chỗ để "keo dán" các hệ thống mà không cần dựng thêm service.
- **Founder/vận hành**: tự động hóa quy trình nội bộ (onboarding khách, xử lý hóa đơn, ticket hỗ trợ) mà không phải thuê thêm dev viết từ đầu, và vẫn giữ dữ liệu trong hạ tầng của mình nếu tự host.
- **Team làm AI**: dựng chatbot nội bộ có tra cứu tài liệu, agent phân loại email/ticket, agent gọi công cụ nội bộ. Phần này đáng tách riêng.

Muốn có điểm khởi đầu, thư viện [template của n8n](https://n8n.io/workflows/) có từ 9.000 đến hơn 10.000 workflow mẫu (tùy trang n8n công bố).

## n8n và AI Agent

Đây là lý do phần lớn người tìm hiểu n8n năm 2026. Nếu bạn chưa rõ [AI Agent khác chatbot ở chỗ nào](/ai/ai-agent-khac-chatbot-o-diem-nao), hãy đọc bài đó trước. Ở đây chỉ nói n8n hiện thực hóa agent ra sao.

![Sơ đồ cấu trúc AI Agent trong n8n: node AI Agent ở giữa là root node, bên dưới gắn ba nhóm sub-node gồm Chat Model (ví dụ OpenAI, Anthropic, Gemini), Memory (Simple Memory, Postgres Chat Memory, Redis Chat Memory) và Tools (HTTP Request Tool, Call n8n Workflow Tool, Code Tool, MCP Client Tool). Bên trái là Chat Trigger hoặc Webhook đưa yêu cầu vào; bên phải là bước duyệt của con người trước khi chạy tool nhạy cảm; phía trên là MCP Server Trigger cho phép công cụ bên ngoài gọi workflow n8n như một tool](ban-2-opus-images/ai-agent-node-n8n.webp)
*AI Agent trong n8n là một root node, "não" và "tay chân" của nó được gắn vào dưới dạng sub-node.*

**AI Agent node.** [Node này](https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.agent/) nhận một chat model và ít nhất một tool; agent tự quyết định gọi tool nào. Về bản chất đây chính là [vòng lặp agent](/ai/agent-loop-la-gi) (model suy luận, gọi tool, đọc kết quả, lặp lại), chỉ khác là bạn dựng nó bằng cách gắn node. Các node AI của n8n [hiện thực framework LangChain bản JavaScript](https://docs.n8n.io/build/integrate-ai/langchain-in-n8n/) theo mô hình **root node + sub-node**:

- **Chat Model**: OpenAI, Anthropic, Gemini, model chạy local...
- **Memory**: `Simple Memory` (giữ N lượt hội thoại gần nhất), `Postgres Chat Memory`, `Redis Chat Memory`... Lưu ý: memory chỉ gắn được vào AI Agent, các chain thì không có. Muốn hiểu vì sao "nhớ vài lượt gần nhất" là chưa đủ, xem bài [memory trong AI Agent](/ai/memory-trong-ai-agent-context-window).
- **Tool**: node app có sẵn, `HTTP Request Tool`, `Code Tool`, và mạnh nhất là `Call n8n Workflow Tool`, biến cả một workflow thành một tool cho agent. Hàm `$fromAI()` để AI tự điền tham số cho tool.
- **Vector store + embeddings** cho các pattern RAG. Có điều, [RAG có đủ cho AI Agent không](/ai/rag-co-du-cho-ai-agent) là câu hỏi đáng nghĩ trước khi dựng.

**MCP theo cả hai chiều.** [`MCP Server Trigger`](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-langchain.mcptrigger/) biến workflow n8n thành MCP server để các client như Claude Desktop hay Claude Code gọi vào (qua SSE hoặc streamable HTTP, không hỗ trợ stdio). Chiều ngược lại, [`MCP Client Tool`](https://docs.n8n.io/integrations/builtin/cluster-nodes/sub-nodes/n8n-nodes-langchain.toolmcp/) cho agent trong n8n dùng tool từ MCP server bên ngoài.

**Con người duyệt trước khi agent hành động.** Với [human-in-the-loop](https://docs.n8n.io/build/integrate-ai/ai-examples/human-in-the-loop-for-tools/), bạn bắt một tool phải được người duyệt (Approve/Deny) qua Slack, Telegram, Gmail, Microsoft Teams... trước khi chạy. Với các tool gửi email cho khách, sửa dữ liệu hay chuyển tiền, đây là tính năng nên bật.

**Evaluations** cho phép chạy bộ dữ liệu test để đo chất lượng output của workflow AI trước và sau khi deploy, tránh kiểu "sửa prompt xong không biết tốt hơn hay tệ hơn".

**Giới hạn cần biết.** n8n giúp bạn *lắp ráp* agent rất nhanh, nhưng không tự giải quyết các bài toán thiết kế: quản lý ngữ cảnh, phân quyền tool, quan sát hành vi agent khi chạy thật, và phối hợp nhiều agent. Với agent đơn giản gắn vào quy trình có sẵn, n8n rất hợp. Khi bạn cần [multi-agent orchestration](/ai/multi-agent-orchestration-la-gi) phức tạp hoặc agent chạy dài hạn, bạn sẽ gặp đúng các vấn đề trong bài [vì sao AI Agent cần một platform chứ không chỉ một prompt](/ai/vi-sao-ai-agent-can-platform-thay-vi-prompt). Canvas kéo thả không làm các vấn đề đó biến mất.

## n8n có phải mã nguồn mở không?

**Không, theo định nghĩa chuẩn.** Mã nguồn n8n công khai trên GitHub, bạn đọc, sửa, tự host được. Nhưng [văn bản giấy phép](https://github.com/n8n-io/n8n/blob/master/LICENSE.md) là **Sustainable Use License** (cho phần lõi) cùng **n8n Enterprise License** (cho các file có `.ee.` trong tên). Trong [trang giải thích giấy phép](https://docs.n8n.io/n8n-community-license), n8n viết rõ: theo Open Source Initiative, giấy phép mã nguồn mở không được giới hạn mục đích sử dụng, "nên chúng tôi không gọi mình là open source".

n8n dùng chữ **fair-code** để mô tả mô hình của mình. Cần hiểu đúng: theo [faircode.io](https://faircode.io/), fair-code **không phải một giấy phép**. Đó là một mô hình phân phối (mã nguồn công khai, dùng gần như tự do, nhưng tác giả giữ quyền giới hạn thương mại). Giấy phép cụ thể mới quyết định bạn được làm gì.

Điều khoản giới hạn của Sustainable Use License, đọc thẳng ra thực tế:

| Tình huống | Được không? |
|---|---|
| Tự host n8n để tự động hóa quy trình nội bộ công ty bạn | Được |
| Dùng cho dự án cá nhân, phi thương mại | Được |
| Sửa code n8n để dùng nội bộ | Được |
| Agency dựng workflow n8n cho khách hàng (khách tự chạy n8n của họ) | Thường được, vì bạn bán dịch vụ tư vấn chứ không bán n8n. Trường hợp không chắc, n8n khuyên đọc License FAQ hoặc email license@n8n.io |
| Dựng n8n rồi bán quyền truy cập cho người khác, kiểu "n8n hosting" thu phí | Không. Giấy phép chỉ cho phân phối miễn phí, vì mục đích phi thương mại |
| Nhúng n8n vào sản phẩm SaaS của bạn để khách hàng tự dựng workflow | Cần thỏa thuận thương mại riêng với n8n |
| Dùng tính năng Enterprise (file `.ee.`) cho production mà không có license | Không |

Với phần lớn người đọc blog này (dùng cho công ty mình, cho khách hàng dịch vụ), giấy phép không phải vấn đề. Nó chỉ thành vấn đề nếu mô hình kinh doanh của bạn là *bán lại chính n8n*.

## n8n có miễn phí không? Bảng giá tính đến 26/09/2026

### Tự host bản Community: miễn phí, nhưng thiếu gì?

Bản Community Edition tự host miễn phí, không giới hạn số workflow hay execution; giới hạn thực tế là sức máy chủ của bạn. Nó có cả queue mode để mở rộng. Theo [danh sách tính năng](https://docs.n8n.io/deploy/host-n8n/community-edition-features/), bản Community **không có**:

- Projects, chia sẻ workflow và credentials giữa các thành viên
- SSO (SAML, LDAP)
- Version control bằng Git, nhiều môi trường (dev/staging/prod)
- Custom variables, external secrets (Vault...), log streaming
- Multi-main mode (chạy nhiều instance main để dự phòng)

Nếu đăng ký email (bản *Registered Community*, vẫn miễn phí), bạn có thêm folders, debug in editor và custom execution data. Tóm lại, một người hoặc một team nhỏ dùng bản Community là thoải mái. Khi cần phân quyền, SSO, Git thì bạn đã ở mức phải trả phí.

### n8n Cloud: không có gói miễn phí vĩnh viễn

[Trang giá](https://n8n.io/pricing/) tính bằng **euro**. Giá dưới đây kiểm tra ngày 26/09/2026:

| Gói | Giá (trả theo năm) | Giá (trả theo tháng) | Execution/tháng | Ghi chú |
|---|---|---|---|---|
| Starter | 20€/tháng | 24€/tháng | 2.500 | 5 execution đồng thời, 1 shared project, không giới hạn user |
| Pro | 50€/tháng | 60€/tháng | 10.000 | 20 execution đồng thời, admin roles, global variables, tìm kiếm execution. Có mức 50.000 execution giá 145€/tháng (trả theo tháng) |
| Business | 667€/tháng | 800€/tháng | 40.000 trở lên | **Chỉ cho bản tự host**, chưa có trên Cloud. Có SSO/SAML/LDAP, Git, nhiều môi trường |
| Enterprise | Liên hệ | Liên hệ | Theo hợp đồng | 200+ execution đồng thời, external secrets, log streaming, SLA |

Vài điểm dễ hiểu sai:

- **Không có gói Cloud miễn phí vĩnh viễn.** Có dùng thử 14 ngày (1.000 execution, tính năng mức Pro). Hết thời gian dùng thử thì phải trả phí. Nếu muốn miễn phí lâu dài, lựa chọn duy nhất là tự host bản Community.
- **20€ và 50€ là giá khi trả theo năm.** Trả theo tháng thì là 24€ và 60€.
- **Business là gói trả phí cho bản tự host**, không phải một gói Cloud cao hơn. Gói tự host trả phí cần license key và phải kết nối tới license server của n8n hằng ngày.
- Dữ liệu n8n Cloud được lưu ở Frankfurt, Đức (EU).

### Vì sao cách tính "execution" quan trọng hơn con số giá

So giá n8n với Zapier hay Make mà chỉ nhìn số tiền trên trang giá thì sẽ ra kết luận sai, vì ba công cụ đếm hai thứ khác nhau:

- **n8n** đếm **execution**: cả workflow chạy một lượt là 1, bất kể bao nhiêu bước.
- **Zapier** đếm **task**: [mỗi action chạy thành công là 1 task](https://help.zapier.com/hc/en-us/articles/8496196837261).
- **Make** đếm **operation**: [mỗi lần một module chạy là 1 operation](https://help.make.com/operations), sau đó quy ra credits để tính tiền.

![So sánh cách tính phí với cùng một workflow 5 bước xử lý 1 bản ghi: trigger nhận form, làm sạch dữ liệu, gọi AI phân loại, ghi vào CRM, gửi Slack. n8n tính 1 execution; Zapier tính 4 task vì trigger không tính, chỉ tính 4 action; Make tính 5 operation vì mỗi module chạy là một operation. Nếu workflow xử lý 100 bản ghi trong một lần chạy, n8n vẫn tính 1 execution trong khi task và operation tăng theo số bản ghi](ban-2-opus-images/execution-vs-task-vs-operation.webp)
*Cùng một workflow, ba cách đếm. Chênh lệch càng lớn khi workflow dài và xử lý nhiều bản ghi mỗi lần chạy.*

Hệ quả: workflow càng **nhiều bước** và càng **xử lý nhiều bản ghi mỗi lần chạy**, n8n càng rẻ tương đối. Ngược lại, nếu bạn có nhiều workflow ngắn 1–2 bước chạy rất thường xuyên, khoảng cách thu hẹp lại. Hãy ước lượng theo khối lượng thật của bạn, đừng so theo giá niêm yết.

## n8n khác Zapier và Make thế nào?

| Tiêu chí | n8n | Zapier | Make |
|---|---|---|---|
| Đơn vị tính phí | Execution (1 lần chạy cả workflow) | Task (mỗi action thành công) | Operation (mỗi lần module chạy), quy ra credits |
| Tự host | Có (Community miễn phí, Business/Enterprise trả phí) | Không | Không |
| Số tích hợp có sẵn | Hơn 1.000, bù bằng HTTP Request và Code node | Nhiều nhất trong ba | Nhiều |
| Viết code trong workflow | JavaScript và Python trong Code node, expression là JavaScript | Có (Code by Zapier), mỗi lần chạy tính task | Hạn chế hơn n8n |
| AI Agent | Node AI Agent, memory, tool, vector store, MCP hai chiều | Có tính năng AI | Có tính năng AI |
| Độ dễ cho người không biết code | Trung bình, cần hiểu JSON | Dễ nhất | Trung bình |
| Giấy phép | Sustainable Use License (fair-code) | Độc quyền, SaaS | Độc quyền, SaaS |

**Khi nào chọn cái nào?**

- **Chọn Zapier** nếu team không có ai kỹ thuật, workflow ngắn, cần app ngách mà chỉ Zapier có sẵn, và chấp nhận trả nhiều hơn để đỡ tốn công.
- **Chọn Make** nếu bạn muốn giao diện trực quan cho luồng phức tạp, không muốn tự host, và khối lượng vừa phải.
- **Chọn n8n** nếu có người đọc được JSON, workflow dài hoặc xử lý nhiều dữ liệu, dữ liệu cần nằm trong hạ tầng của bạn, hoặc bạn muốn dựng AI Agent gắn với quy trình thật.

## Cloud hay tự host?

![Cây quyết định chọn cách dùng n8n. Câu hỏi 1: team có người vận hành được Docker, database và cập nhật bảo mật định kỳ không? Nếu không, chọn n8n Cloud (Starter hoặc Pro). Nếu có, câu hỏi 2: có cần SSO, Git version control, phân quyền theo project hay nhiều môi trường không? Nếu không, tự host bản Community miễn phí. Nếu có, tự host với gói Business hoặc Enterprise. Ghi chú: dữ liệu bắt buộc nằm trong hạ tầng riêng thì nghiêng về tự host](ban-2-opus-images/chon-cloud-hay-tu-host.webp)
*Câu hỏi quyết định không phải "cái nào rẻ hơn" mà là "ai sẽ vận hành và vá lỗi".*

Tự host miễn phí về license, nhưng không miễn phí về công sức. Bạn chịu trách nhiệm cập nhật phiên bản, backup, bảo mật và xử lý khi máy chủ chết (execution bị lỡ trong lúc máy chủ ngừng không tự chạy bù được). Nếu team không có ai làm việc này đều đặn, Cloud gần như luôn là lựa chọn rẻ hơn khi tính cả thời gian.

Nếu tự host, đây là mức tối thiểu nên làm đúng ngay từ đầu:

- **Cài bằng Docker.** [Tài liệu chính thức](https://docs.n8n.io/deploy/host-n8n/install-options/install-with-docker/) dùng image `docker.n8n.io/n8nio/n8n` và khuyến nghị Docker Compose. Cài bằng npm đã bị deprecated và sẽ bị bỏ ở n8n 3.0.
- **Dùng PostgreSQL cho production.** SQLite là mặc định, đủ để thử. Theo [tài liệu](https://docs.n8n.io/deploy/host-n8n/configure-n8n/choose-n8ns-database/), n8n hỗ trợ PostgreSQL 16, 17 và 18. MySQL/MariaDB đã bị bỏ từ n8n 2.0.
- **Mở rộng bằng queue mode khi cần.** [Queue mode](https://docs.n8n.io/deploy/host-n8n/configure-n8n/scaling/enable-queue-mode/) tách instance main (nhận trigger, webhook) khỏi các worker (chạy workflow), dùng Redis làm hàng đợi. Chỉ cần tới khi một instance không theo kịp. Queue mode không được hỗ trợ với SQLite.
- **Về cấu hình máy.** n8n tự mô tả là không nặng CPU; một instance Cloud lúc rảnh dùng khoảng 100 MB RAM. Tài nguyên thực tế phụ thuộc vào khối lượng dữ liệu và số execution đồng thời, nên bắt đầu nhỏ rồi theo dõi.

## Tự host n8n: bảo mật không phải chuyện tùy chọn

n8n giữ credentials của gần như mọi hệ thống bạn kết nối (CRM, email, database, API key AI). Một instance n8n bị chiếm là cửa vào toàn bộ những hệ thống đó. Không phải lo xa: từ cuối 2025 tới nay đã có nhiều lỗ hổng nghiêm trọng.

- **[CVE-2026-21858](https://nvd.nist.gov/vuln/detail/CVE-2026-21858)**, CVSS **10.0**: các phiên bản từ 1.65.0 đến trước 1.121.0 cho phép kẻ tấn công truy cập file trên máy chủ.
- **[CVE-2025-68613](https://nvd.nist.gov/vuln/detail/CVE-2025-68613)**, CVSS **9.9**, thực thi mã từ xa, ảnh hưởng từ 0.211.0 đến trước 1.120.4, 1.121.1 và 1.122.0. Lỗ hổng này nằm trong [danh mục lỗ hổng đang bị khai thác thực tế (KEV) của CISA](https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2025-68613), tức là đã có kẻ tấn công dùng nó ngoài đời.
- Chỉ riêng tháng 9/2026, GitHub của n8n đã đăng thêm nhiều advisory mức cao, trong đó có lỗi sandbox của expression và lỗi để lộ credentials qua AI Agent node.

Checklist tối thiểu:

1. **Cập nhật đều đặn** lên bản stable mới nhất. Nếu bạn đang chạy bản 1.x cũ vì "đang chạy ổn", đó là rủi ro lớn nhất.
2. **Không mở editor n8n trực tiếp ra Internet** nếu không cần. Đặt sau reverse proxy có HTTPS, giới hạn IP hoặc VPN cho giao diện quản trị, chỉ mở đường webhook cần thiết.
3. **Đừng dựa vào `N8N_BASIC_AUTH_*`.** Basic auth [đã bị gỡ từ n8n 1.0](https://docs.n8n.io/hosting/configuration/user-management-self-hosted/). Các hướng dẫn cũ còn dùng biến này sẽ khiến bạn tưởng có lớp bảo vệ mà thực ra không có. Hãy dùng user management có sẵn.
4. **Đặt `N8N_ENCRYPTION_KEY` cố định và backup nó.** Mất key là mất khả năng giải mã toàn bộ credentials đã lưu.
5. **Giới hạn quyền của từng credential** (API key chỉ đủ quyền cần dùng), và bật duyệt thủ công cho các tool nhạy cảm của AI Agent.

Với AI Agent, bề mặt tấn công còn rộng hơn: prompt injection từ dữ liệu đầu vào có thể khiến agent gọi tool ngoài ý muốn. Bài [Security cho AI Agent](/ai/security-cho-ai-agent) đi sâu vào prompt injection, phân quyền tool và MCP.

## Những thay đổi cần biết trước khi học n8n

n8n thay đổi nhanh, nên nhiều hướng dẫn trên mạng đã lỗi thời. Tính đến 26/09/2026:

- **Phiên bản hiện tại**: stable là 2.40.7, beta là 2.41.3 (theo [changelog](https://docs.n8n.io/changelog/)).
- **n8n 2.0** (phát hành 08/12/2025) có [nhiều thay đổi phá vỡ tương thích](https://docs.n8n.io/changelog/v20-breaking-changes/): Activate đổi thành Publish; Code node chạy trên task runner mặc định và bị chặn đọc biến môi trường; Python kiểu Pyodide bị bỏ, thay bằng Python native; bỏ hỗ trợ MySQL/MariaDB; node `Execute Command` bị tắt mặc định.
- **n8n 3.0 dự kiến ra vào tháng 10/2026** với [danh sách thay đổi](https://docs.n8n.io/changelog/v30-breaking-changes/) quan trọng: **bắt buộc triển khai bằng Docker** (bỏ npm/npx), gỡ nhiều node cũ như `Function`, `Function Item`, `Cron`, `HTML Extract`, `Read PDF`, các node OpenAI đời cũ, và gỡ AI Agent node phiên bản 1. Nếu bạn đang có workflow dùng những node này, hãy chuyển trước khi nâng cấp.

Một số điều bạn có thể đọc thấy ở nơi khác nhưng không còn (hoặc chưa từng) đúng:

| Bạn có thể đọc thấy | Thực tế |
|---|---|
| n8n là viết tắt của "node-based non-code" | n8n = nodemation (node + automation) |
| n8n là phần mềm mã nguồn mở | Mã nguồn công khai, nhưng giấy phép Sustainable Use License có giới hạn thương mại; n8n không gọi mình là open source |
| n8n Cloud có gói miễn phí | Chỉ có dùng thử 14 ngày; miễn phí lâu dài là bản tự host |
| n8n kết nối được 200–350 ứng dụng | Hơn 1.000 tích hợp theo công bố hiện tại, cộng HTTP Request cho các API còn lại |
| Dùng Function node để xử lý dữ liệu | Function node đã deprecated, dùng Code node |
| Tải n8n Desktop App để bắt đầu | [Desktop App đã ngừng phát triển](https://github.com/n8n-io/n8n-desktop-app), repo đã archive |
| Bảo vệ n8n bằng `N8N_BASIC_AUTH_*` | Đã bị gỡ từ n8n 1.0 |
| n8n là công cụ no-code | Low-code: kéo thả được, nhưng cần hiểu JSON và expression |

## Có nên dùng n8n không?

**Nên dùng**, nếu bạn thuộc một trong các trường hợp:

- Team có ít nhất một người thoải mái với JSON, API và một chút JavaScript.
- Workflow dài, nhiều bước hoặc xử lý nhiều bản ghi mỗi lần chạy, tức là trường hợp cách tính execution có lợi rõ.
- Dữ liệu cần nằm trong hạ tầng của bạn, hoặc bạn muốn tránh phụ thuộc hoàn toàn vào một nhà cung cấp SaaS.
- Bạn muốn dựng AI Agent gắn vào quy trình kinh doanh có sẵn (CRM, ticket, email) nhanh hơn viết code từ đầu.

**Chưa nên**, hoặc nên cân nhắc Zapier/Make, nếu:

- Không ai trong team muốn đọc JSON, và bạn chỉ cần vài automation ngắn giữa các app phổ biến.
- Bạn định tự host nhưng không có ai chịu trách nhiệm cập nhật bảo mật. Khi đó hãy dùng Cloud.
- Mô hình kinh doanh của bạn là bán lại n8n dưới dạng dịch vụ (vướng giấy phép).
- Bạn cần một hệ thống agent phức tạp, chạy dài hạn, nhiều agent phối hợp. n8n làm được một phần, nhưng sẽ chạm giới hạn của canvas.

**Bắt đầu thế nào?** Cách ít rủi ro nhất là dùng thử n8n Cloud 14 ngày để học giao diện, hoặc chạy Docker trên máy mình theo tài liệu chính thức. Hãy chọn **một** quy trình thật đang tốn thời gian của bạn (không phải ví dụ đồ chơi), dựng nó từ một template gần giống, rồi mới quyết định Cloud hay tự host.

## Câu hỏi thường gặp

**n8n đọc là gì?**
Đọc là "n-eight-n" (en-ết-en). Đây là cách viết tắt của "nodemation", với 8 chữ cái nằm giữa hai chữ n.

**Tôi có thể chuyển workflow giữa n8n Cloud và bản tự host không?**
Có. Workflow n8n là JSON, bạn export từ bên này và import sang bên kia. Credentials thì không đi kèm và cần tạo lại.

**Workflow cũ của tôi dùng Function node thì có hỏng không?**
Trên n8n 2.x vẫn chạy, nhưng node này nằm trong danh sách bị gỡ ở n8n 3.0. Nên chuyển logic sang Code node ngay từ bây giờ. Code node có cú pháp gần giống, dùng `$input.all()` hoặc `$json` thay cho biến `items` kiểu cũ.

**n8n xử lý dữ liệu tiếng Việt được không?**
Được. Dữ liệu đi qua n8n là JSON dạng UTF-8, nên văn bản tiếng Việt, prompt tiếng Việt gửi tới model AI hay ghi vào Google Sheets đều bình thường. Tài liệu chính thức và phần lớn cộng đồng dùng tiếng Anh.

**Đang dùng Zapier/Make, có nên chuyển sang n8n không?**
Thường bạn phải dựng lại workflow, vì mỗi nền tảng lưu workflow theo định dạng riêng. Nên chuyển khi hóa đơn task/operation đã thành vấn đề hoặc khi bạn cần tự host; hãy bắt đầu với workflow tốn nhiều task nhất để thấy chênh lệch rõ nhất.

**Tự host n8n có phải trả phí khi dùng nhiều không?**
Bản Community không giới hạn execution, nên không phải trả phí dù chạy nhiều. Bạn chỉ trả phí (gói Business/Enterprise) khi cần các tính năng quản trị như SSO, Git, nhiều môi trường, phân quyền theo project.
