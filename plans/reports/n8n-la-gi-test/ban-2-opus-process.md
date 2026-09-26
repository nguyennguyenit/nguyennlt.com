# Quy trình viết bài "n8n là gì?"

Ngày thực hiện: 26/09/2026. Nguồn đầu vào: `research/serp-top10.md`, `research/primary-facts.md`, cộng thêm kiểm chứng trực tiếp bằng `curl` (ghi ở Bước 2b).

---

## Bước 1 — Phân tích search intent cho `n8n là gì`

**Intent chính: informational, định nghĩa + định hướng.** Người tìm đã nghe tên n8n (thường qua các video/bài "AI Agent", "tự động hóa bằng n8n"), chưa rõ nó là gì, và thực chất muốn trả lời câu hỏi thứ hai: *có đáng bỏ thời gian học/dùng không?* Với người đọc blog này (marketer/dev/founder biết công nghệ khá), intent này nghiêng mạnh về **commercial investigation**: miễn phí đến đâu, khác Zapier/Make ra sao, tự host có phiền không, làm AI Agent được không.

**Sub-intent (xếp theo mức ưu tiên cho người đọc blog):**

| # | Câu hỏi thật trong đầu người đọc | Vì sao quan trọng |
|---|---|---|
| 1 | n8n là cái gì, làm được gì? (định nghĩa 1–2 câu + ví dụ) | Bắt buộc, phải trả lời ngay đoạn đầu |
| 2 | Tên n8n nghĩa là gì, đọc thế nào? | Câu hỏi phụ rẻ nhưng SERP đang trả lời sai |
| 3 | Nó hoạt động thế nào (workflow, node, trigger)? | Cần mô hình tư duy để đánh giá |
| 4 | Có miễn phí không? Có phải mã nguồn mở không? | Rào cản quyết định lớn nhất, SERP sai nhiều nhất |
| 5 | Giá Cloud bao nhiêu, tính phí theo gì? | Người đọc so với Zapier/Make |
| 6 | Khác Zapier / Make thế nào, khi nào chọn cái nào? | Quyết định thực tế |
| 7 | Có cần biết code không? Hợp với ai? | Marketer vs dev |
| 8 | Làm AI Agent / MCP được không? | Lý do phần lớn người đọc blog AI tìm tới n8n năm 2026 |
| 9 | Tự host có an toàn không, cần gì? | Người đọc dev/founder quan tâm, SERP gần như bỏ trống |
| 10 | Bắt đầu thế nào, có gì sắp thay đổi (n8n 3.0)? | Hành động tiếp theo |

---

## Bước 2 — Đọc 10 bài top SERP

### 2a. Tóm tắt 10 bài (từ báo cáo `research/serp-top10.md`)

| # | Bài | Độ dài | Điểm mạnh | Lỗi/thiếu chính |
|---|---|---|---|---|
| 1 | 200lab.io | ~1.400 từ | Góc developer: Docker Compose, custom node TypeScript, best practices | Gọi là "mã nguồn mở" không nuance; dạy Function node (đã deprecated); không có giá, AI, so sánh |
| 2 | CloudFly | ~1.300 từ | Dễ hiểu nhất, có cấu hình VPS cụ thể | Bịa nghĩa tên "node-based non-code"; số tích hợp 200 vs 350 tự mâu thuẫn; dạy Function node; không nói Cloud không có gói free |
| 3 | VinaHost | ~2.500 từ | Bảng so sánh Zapier/Make, FAQ, cài 1-click | Số tích hợp mâu thuẫn; số liệu Zapier cũ; "mã nguồn mở"; không có giá Cloud |
| 4 | Viblo | ~1.900 từ | Gần như không có góc riêng (gần bản sao CloudFly) | Nghĩa tên sai; số liệu không nguồn "tiết kiệm 30–50%"; hứa lệnh Docker nhưng không đưa |
| 5 | ongboit.com | ~3.800 từ | Sâu nhất: nghĩa tên đúng, fair-code, MCP, queue mode, chi phí 1 năm, hạn chế | Giá annual ghi như giá tháng; khuyên dùng Desktop App đã ngừng; dùng `N8N_BASIC_AUTH_*` đã bị gỡ từ 1.0; lặp H2 |
| 6 | Tinh tế (repost) | ~2.900 từ | Bài VN duy nhất giải thích tạm đúng giới hạn fair-code; persona người dùng | Nói n8n Cloud có gói miễn phí (sai); tiêu đề vẫn "mã nguồn mở"; không giá, không AI |
| 7 | VNETWORK (EN) | ~1.100 từ | Workflow-first, có bước tạo credentials | Ví dụ lẫn lộn trigger; "bắt đầu miễn phí với Cloud" gây hiểu nhầm |
| 8 | Brands Vietnam | ~2.800 từ | Góc marketer, có mục "thách thức khi triển khai", 3 pattern GenAI | Định nghĩa sai fair-code là "giấy phép mã nguồn mở"; bảng so sánh là ảnh; Function node |
| 9 | Hostinger | ~1.100 từ | Nói thẳng nhược điểm, cách đọc tên đúng | Gọi là no-code; giá không nói rõ trả năm; số template cũ; không có AI |
| 10 | DigitalOcean | ~1.500 từ | Phân loại node 4 nhóm, khi nào dùng Code node, deploy thật với Caddy | "open-source"; không giá, không số tích hợp |

**Kết luận từ SERP:**
- *Table stakes* (≥6/10 bài có): định nghĩa, mô hình node/trigger, ví dụ, cài đặt, "có cần code không", Cloud vs self-host, câu về giấy phép, so sánh Zapier/Make, FAQ.
- *Khoảng trống lớn nhất*: giấy phép thật sự (Sustainable Use License, được/không được làm gì), nghĩa tên đúng, giá Cloud ghi đúng cơ sở tính (trả năm/tháng, EUR, Business chỉ self-host), cơ chế tính phí theo **execution** (lập luận chi phí mạnh nhất), Cloud không có gói miễn phí vĩnh viễn, Function → Code node, bảo mật khi tự host (CVE nghiêm trọng 2025–2026), AI Agent/MCP ở mức thực chất, n8n 3.0 sắp ra.
- *Ngộ nhận cần sửa* (không nêu tên bài): "n8n là mã nguồn mở"; "n8n = node-based non-code"; "Cloud có gói free"; số tích hợp 200/300/350; giá €20/€50 "mỗi tháng"; dùng Function node; "không cần biết lập trình"; cài Desktop App; bảo vệ bằng `N8N_BASIC_AUTH_*`.

### 2b. Tự kiểm chứng thêm (26/09/2026)

Không dùng WebFetch; kiểm chứng bằng `curl` trực tiếp:
- Tất cả URL external dùng trong bài trả **HTTP 200** (danh sách ở Bước 6).
- `https://docs.n8n.io/n8n-community-license` có đoạn FAQ: *"according to the Open Source Initiative (OSI), open source licenses can't include limitations on use, so we do not call ourselves open source."* → dùng được làm trích dẫn.
- `https://docs.n8n.io/hosting/configuration/user-management-self-hosted/`: *"Support for basic auth and JWT authentication was removed from n8n 1.0."* → xác nhận.
- `api.github.com/repos/n8n-io/n8n-desktop-app`: `"archived": true` → Desktop App đã ngừng.
- `help.zapier.com/.../8496196837261`: *"A task is any successful action that runs in Zapier."*
- `help.make.com/operations`: *"An operation is a single module run to process data or check for new data."*
- `docs.n8n.io/integrations/builtin/deprecated-nodes`: Function, Function Item, Cron nằm trong danh sách deprecated.

**Xung đột dữ liệu đã xử lý:** báo cáo SERP ghi giá Cloud bằng USD và Business "$800/tháng trả năm"; `primary-facts.md` (trích từ dữ liệu trang pricing) ghi **EUR**, Business **667€/tháng trả năm, 800€ trả tháng**. Theo brief, dùng `primary-facts.md`. Số tích hợp: n8n tự công bố 400+/500+/1.000+/1.500+/2.274 → viết "hơn 1.000, tùy trang n8n công bố". Không dùng các thông tin `unverified` (ARR, định giá Series B, xếp hạng Rising Stars, ngày launch chính thức).

---

## Bước 3 — Outline v1

1. Mở đầu: n8n là nền tảng tự động hóa workflow
2. n8n là gì? (định nghĩa, lịch sử, công ty, gọi vốn)
3. Tên n8n nghĩa là gì
4. Các thành phần: workflow, node, trigger, connection, credentials
5. n8n làm được gì? (10 use case)
6. Tính năng nổi bật (liệt kê 8–10 tính năng)
7. n8n có phải mã nguồn mở không?
8. Bảng giá n8n
9. So sánh n8n với Zapier và Make
10. Cài đặt n8n (Docker, npm, Cloud)
11. Hướng dẫn tạo workflow đầu tiên
12. n8n và AI
13. Ưu và nhược điểm
14. FAQ
15. Kết luận

## Bước 4 — Phản biện outline v1

**Chỗ chỉ lặp lại đối thủ (giá trị thấp):**
- Mục 5 "10 use case" và mục 6 "tính năng nổi bật": cả 10 bài đều có, toàn ví dụ form → Sheets → Slack. Viết lại chỉ làm dài bài. → Gộp thành **một ví dụ xuyên suốt** dùng để giải thích cơ chế, và vài use case ngắn gắn với loại người đọc.
- Mục 10–11 "cài đặt + workflow đầu tiên": đây là intent của từ khóa khác ("cài đặt n8n", "hướng dẫn n8n"). Hướng dẫn từng bước sẽ lỗi thời nhanh (n8n 3.0 tháng 10/2026 bỏ npm). → Rút thành "bắt đầu thế nào" gọn, chỉ nêu lựa chọn và lệnh chính thức, không dạy click từng bước.
- Mục 2 lịch sử/gọi vốn: người đọc không cần nhiều; chỉ 2–3 câu làm tín hiệu "công ty có nền tảng" là đủ.

**Chỗ tạo được giá trị mới (giữ và đẩy lên):**
- Giấy phép: giải thích đúng Sustainable Use License, trích lời n8n, và **bảng được/không được** thực tế — không ai làm.
- Cách tính phí theo **execution** so với task (Zapier) / operation (Make): đây là lý do kinh tế thật sự để chọn n8n; cần sơ đồ.
- Giá Cloud ghi đúng EUR, trả năm/tháng, Business chỉ self-host, không có gói Cloud miễn phí vĩnh viễn, và Community Edition thiếu những gì.
- AI Agent trong n8n ở mức cơ chế (root node + sub-node: model, memory, tool; MCP hai chiều; human-in-the-loop) và nối sang các bài nền tảng AI Agent của blog.
- Bảo mật khi tự host: CVE CVSS 10.0 và CVE nằm trong CISA KEV — thông tin quyết định với founder/dev, SERP bỏ trống.
- "Đang thay đổi gì": n8n 2.0 (publish thay activate, Pyodide bị bỏ), n8n 3.0 dự kiến tháng 10/2026 (bắt buộc Docker, bỏ Function node...) — giúp người đọc né tài liệu cũ.
- Mục "ngộ nhận" dạng bảng ngắn: sửa lỗi mà không công kích ai.

**Thứ tự có đúng câu hỏi người đọc không?**
- v1 đặt "mã nguồn mở / giá" ở giữa sau cả đống tính năng. Nhưng câu "có miễn phí không" là câu hỏi thứ hai người đọc nghĩ tới ngay sau "nó là gì". → Đưa **câu trả lời ngắn gọn** lên phần mở đầu (TL;DR), chi tiết ở giữa bài.
- Người đọc cần mô hình tư duy (workflow/node/execution) **trước** khi hiểu cách tính phí → cơ chế trước, giá sau.
- "Có hợp với tôi không" nên là phần chốt quyết định, đặt trước FAQ, thay cho "ưu nhược điểm" chung chung.
- FAQ chỉ giữ câu mà thân bài chưa trả lời trực tiếp (tiếng Việt, Desktop App, Function node, chuyển từ Zapier), tránh lặp.

## Outline v2 (dùng để viết)

- **Mở đầu** — định nghĩa 2 câu + khối "trả lời nhanh" 4 ý (là gì / miễn phí? / cần code? / hợp với ai) + mốc kiểm tra 26/09/2026. *[Ảnh 1: tổng quan workflow n8n — dùng làm ảnh chia sẻ]*
- **H2 n8n là gì?** — định nghĩa theo docs, "nodemation", công ty Berlin, từ 2019, quy mô (sao GitHub, gọi vốn) ngắn gọn.
- **H2 n8n hoạt động như thế nào?**
  - H3 Workflow, node và trigger
  - H3 Dữ liệu chảy giữa các node: item và expression
  - H3 Execution: đơn vị quan trọng nhất (liên kết sang phần giá)
  - H3 Khi kéo thả không đủ: Code node, HTTP Request, sub-workflow, error workflow
- **H2 n8n dùng để làm gì?** — use case theo vai trò (marketer / dev-ops / founder-sales / AI), ngắn.
- **H2 n8n và AI Agent** — AI Agent node (model + memory + tool), MCP hai chiều, human-in-the-loop, evaluation; giới hạn: n8n là nơi lắp ráp, không thay được thiết kế agent. *[Ảnh 2: cấu trúc AI Agent node]* + internal link agent loop / memory / RAG / multi-agent / platform / harness / chatbot.
- **H2 n8n có phải mã nguồn mở không?** — không; Sustainable Use License, fair-code không phải giấy phép; bảng được/không được.
- **H2 n8n có miễn phí không? Bảng giá tính đến 26/09/2026**
  - H3 Tự host bản Community: miễn phí, nhưng thiếu gì
  - H3 n8n Cloud: bảng giá EUR, không có gói miễn phí vĩnh viễn
  - H3 Vì sao cách tính "execution" quan trọng hơn con số giá *[Ảnh 3: execution vs task vs operation]*
- **H2 n8n khác Zapier và Make thế nào?** — bảng so sánh dạng text + khi nào chọn cái nào.
- **H2 Cloud hay tự host?** — tiêu chí quyết định; yêu cầu kỹ thuật tối thiểu khi tự host (Docker, Postgres, queue mode). *[Ảnh 4: cây quyết định Cloud/self-host]*
- **H2 Tự host n8n: bảo mật không phải chuyện tùy chọn** — CVE-2026-21858, CVE-2025-68613 (CISA KEV), checklist ngắn; link bài Security cho AI Agent.
- **H2 Những thay đổi cần biết trước khi học n8n** — n8n 2.0, n8n 3.0 (10/2026), phiên bản hiện tại; bảng ngộ nhận phổ biến.
- **H2 Có nên dùng n8n không?** — nên / chưa nên theo từng nhóm người đọc; cách bắt đầu.
- **H2 Câu hỏi thường gặp** — 5–6 câu chưa trả lời ở thân bài.

---

## Bước 5 — Viết bài

Đã viết `out/article.md` theo outline v2.

## Bước 6 — Link đã chèn

### Internal (7)
| URL | Anchor | Vị trí |
|---|---|---|
| /ai/ai-agent-khac-chatbot-o-diem-nao | AI Agent khác chatbot ở chỗ nào | H2 n8n và AI Agent |
| /ai/agent-loop-la-gi | vòng lặp agent | H2 n8n và AI Agent |
| /ai/memory-trong-ai-agent-context-window | memory trong AI Agent | H2 n8n và AI Agent |
| /ai/rag-co-du-cho-ai-agent | RAG có đủ cho AI Agent không | H2 n8n và AI Agent |
| /ai/multi-agent-orchestration-la-gi | multi-agent orchestration | H2 n8n và AI Agent |
| /ai/vi-sao-ai-agent-can-platform-thay-vi-prompt | vì sao AI Agent cần một platform chứ không chỉ một prompt | H2 n8n và AI Agent |
| /ai/security-cho-ai-agent | Security cho AI Agent | H2 bảo mật |

Không dùng: `/ai/goclaw-la-gi`, `/ai/harness-engineering-la-gi`, `/ai` — không có chỗ liên quan thật sự trong bài này (chèn vào sẽ gượng).

### External (tất cả đã kiểm tra HTTP 200 ngày 26/09/2026)
- https://docs.n8n.io/welcome.md — định nghĩa n8n
- https://github.com/n8n-io/n8n — README, nghĩa tên, số sao
- https://blog.n8n.io/series-c/ — gọi vốn Series C
- https://blog.n8n.io/n8n-sap/ — khoản đầu tư SAP
- https://docs.n8n.io/build/understand-workflows/understand-executions.md — định nghĩa execution
- https://docs.n8n.io/build/work-with-data/understand-n8ns-data-structure.md — cấu trúc dữ liệu item
- https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.code.md — Code node
- https://docs.n8n.io/build/flow-logic/handle-errors-gracefully.md — error workflow
- https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.agent/ — AI Agent node
- https://docs.n8n.io/build/integrate-ai/langchain-in-n8n.md — LangChain trong n8n
- https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-langchain.mcptrigger.md — MCP Server Trigger
- https://docs.n8n.io/integrations/builtin/cluster-nodes/sub-nodes/n8n-nodes-langchain.toolmcp.md — MCP Client Tool
- https://docs.n8n.io/build/integrate-ai/ai-examples/human-in-the-loop-for-tools.md — human-in-the-loop
- https://docs.n8n.io/n8n-community-license — FAQ giấy phép
- https://github.com/n8n-io/n8n/blob/master/LICENSE.md — văn bản giấy phép
- https://faircode.io/ — định nghĩa fair-code
- https://docs.n8n.io/deploy/host-n8n/community-edition-features.md — giới hạn Community Edition
- https://n8n.io/pricing/ — bảng giá
- https://help.zapier.com/hc/en-us/articles/8496196837261 — cách Zapier đếm task
- https://help.make.com/operations — cách Make đếm operation
- https://n8n.io/workflows/ — thư viện template
- https://docs.n8n.io/deploy/host-n8n/install-options/install-with-docker.md — cài bằng Docker
- https://docs.n8n.io/deploy/host-n8n/configure-n8n/choose-n8ns-database.md — chọn database
- https://docs.n8n.io/deploy/host-n8n/configure-n8n/scaling/enable-queue-mode.md — queue mode
- https://nvd.nist.gov/vuln/detail/CVE-2026-21858 — CVE CVSS 10.0
- https://nvd.nist.gov/vuln/detail/CVE-2025-68613 — CVE CVSS 9.9
- https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2025-68613 — CISA KEV
- https://docs.n8n.io/hosting/configuration/user-management-self-hosted/ — basic auth bị gỡ từ 1.0
- https://docs.n8n.io/changelog/v20-breaking-changes.md — thay đổi n8n 2.0
- https://docs.n8n.io/changelog/v30-breaking-changes — thay đổi n8n 3.0
- https://docs.n8n.io/changelog/ — phiên bản hiện tại
- https://docs.n8n.io/integrations/builtin/deprecated-nodes — node đã deprecated
- https://github.com/n8n-io/n8n-desktop-app — Desktop App (archived)

## Bước 7 — Ảnh

| File | Nội dung | Vị trí trong bài |
|---|---|---|
| `images/n8n-workflow-tong-quan.svg` | Sơ đồ một workflow n8n: trigger → xử lý → AI → hành động, chú thích item/execution. **Ảnh chia sẻ mạng xã hội.** | Ngay sau đoạn trả lời nhanh |
| `images/ai-agent-node-n8n.svg` | AI Agent node (root) với 3 nhóm sub-node Chat Model / Memory / Tool, MCP Client và MCP Server Trigger, bước duyệt của con người | H2 n8n và AI Agent |
| `images/execution-vs-task-vs-operation.svg` | Cùng một workflow 5 bước: n8n đếm 1 execution, Zapier đếm 4 task, Make đếm 5 operation | H3 cách tính execution |
| `images/chon-cloud-hay-tu-host.svg` | Cây quyết định chọn n8n Cloud, Community tự host, hay Business/Enterprise | H2 Cloud hay tự host |
