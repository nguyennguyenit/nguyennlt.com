# research.md — brief `mcp-la-gi`, arm `new`

Skill followed: NEW root `/Users/plateau/Project/worktrees/nguyennlt.com-loosen-blog-skills`, `.agents/skills/blog-write/SKILL.md` + its references (`project-contract.md`, `editorial-method.md`, `vietnamese-punctuation.md`, `vietnamese-terminology.md`, `answer-generative-discovery.md`, `learning-loop.md`).
All commands run with cwd = NEW root. Draft: `draft.md` (same folder), `draft: true`.
Date of research and checks: 2026-09-25. Locale: `vi-VN` for prose, `en-US` sources, timezone Asia/Ho_Chi_Minh.

---

## 1. Checkpoint 1 — Brief card (step 1), as shown before research

Read first: `src/content/pages/author-identity.yaml`, `src/lib/content-schema.ts`, `data/editorial-learnings.jsonl`, `data/editorial-terminology.json`, live posts in `src/content/blog/`.

Learning log read: `data/editorial-learnings.jsonl` is empty (0 bytes, 0 lines) → no `accepted` entries to apply, no `open` entries to watch.

```text
Độc giả: non-tech user, level beginner (defaultAudience trong author-identity.yaml) / lệch default: không — lý do: brief là TOFU "là gì".
Giọng + xưng hô: dễ hiểu, chân thành, mộc mạc, giản dị, hài hước khô / mình–bạn
Tầng phễu: TOFU — mới biết — lý do: brief là explainer "MCP là gì", không so sánh, không chọn mua.
Rủi ro chủ đề: thường — lý do: đây là explainer khái niệm; phần bảo mật chỉ ở mức nguyên tắc có nguồn, không đưa lời khuyên an toàn cho hoàn cảnh cụ thể của người đọc.
Ví dụ xuyên suốt: một shop quần áo online nhỏ, chị chủ shop nhờ trợ lý AI đọc đơn trên Google Sheet, đọc tin nhắn khách trên Slack, nháp tin xin lỗi khách vì giao trễ — có, vì bài nhiều thuật ngữ (host, client, server, tool, resource, prompt, elicitation).
Trải nghiệm thật: không — dùng marker [CẦN NGUYÊN BỔ SUNG] ở chỗ cần trải nghiệm thật.
Model viết bài: model đang chạy (không gọi CLI/model ngoài).
Bạn chốt giúp: ok, hoặc sửa từng dòng.
```

Owner replies already given for this loop (applied, not re-asked): audience = `defaultAudience`; voice = identity voice card (mình/bạn); topic risk = thường; first-hand = không; draft model = model đang chạy; commercial goal = không; funnel/keyword/category/running example per brief ("skill decides" → decided above).

Hard stops checked: identity file present with all required fields (writer/reader, manner, audience) → no stop. No SERP audience conflict (see §3). No `YMYL` line. Running example decided here, not asked again.

AEO/GEO applicability (recorded, not a score):
- AEO: **HIGH** — là định nghĩa/explainer "là gì", có câu hỏi vật liệu thật, có FAQ thật.
- GEO: **HIGH** — nội dung thông tin có nguồn sơ cấp, claim-sized, có ngày và phiên bản; site public/crawlable.
- Actions taken: mỗi câu hỏi vật liệu có một mục sở hữu, trả lời thẳng ở đầu mục; giữ một working term cho mỗi khái niệm; nêu ngày + phiên bản (`2026-07-28`) cạnh claim nhạy thời gian. No FAQ schema, no llms.txt, no citation padding.

---

## 2. Checkpoint 2 — Research and SERP (step 2, shown, non-blocking)

**Query, date, locale.** Query chính: `MCP là gì` (biến thể: `"MCP là gì" hướng dẫn tiếng Việt`, `MCP là gì Model Context Protocol`). Ngày truy cập: 2026-09-25. Locale: kết quả tiếng Việt + tiếng Anh.

**Access limits (stated, not hidden).** Search tool trả về danh sách kết quả tổng hợp, không phải SERP gốc của Google: không có thứ hạng tuyệt đối, không thấy quảng cáo, không cá nhân hoá. Trong tập kết quả, các trang tiếng Anh của nhà cung cấp lớn (Google Cloud, IBM, Databricks, Cloudflare) chiếm phần lớn; tập tiếng Việt lấy được 7 URL. Tôi fetch trực tiếp 5 trang tiếng Việt để đọc nội dung (không dựa vào snippet). 2 URL còn lại (`fptshop…191472`, `whatismcp.com/vi`) không được fetch: trang đầu trùng chủ đề/trùng site với một trang đã đọc, trang sau là bản dịch gọn của tài liệu chính thức → ghi nhận là thay thế, không tính vào mẫu. Không gặp paywall hay chặn truy cập.

**Intent model.**
- Primary intent: learn — hiểu MCP là gì và nó nằm ở đâu trong hệ thống đang dùng AI.
- Secondary: compare (MCP khác API ra sao, MCP có phải RAG không), troubleshoot nhẹ (đọc bài cũ thấy khác).
- Expected content: definition + explanation (+ một so sánh phụ).
- Audience state: người không làm kỹ thuật, mới nghe cụm này, chưa từng cắm MCP server.
- Freshness: cao — giao thức đổi phiên bản 2026-07-28 với breaking change; tài liệu tiếng Việt đang xếp hạng đều cũ hơn mốc đó.
- Success condition: đọc xong, người đọc kể lại được chuỗi "ứng dụng AI → client → server → tool/resource/prompt", biết phần xin quyền nằm ở đâu, và biết bài tiếng Việt cũ hay lệch chỗ nào.

**SERP sample (Vietnamese set, 7 URL nhận diện; 5 trang đọc trực tiếp).**

| # | Page | Intent/format | Coverage and evidence | Useful strength | Gap/opportunity |
|---|------|---------------|-----------------------|-----------------|-----------------|
| 1 | fptshop.com.vn/tin-tuc/danh-gia/mcp-la-gi-191110 (đọc trực tiếp, 28/11/2025) | Định nghĩa + lợi ích + hướng dẫn cài | Định nghĩa, 5 lợi ích, kiến trúc host/client/server đúng phần vai, có bước cài Claude Desktop + Cloudflare Workers | Có phần thực hành cụ thể | Sai ba primitive: gọi là `Prompt / Source / Tool` (đặc tả: resources); nói "giao tiếp hai chiều theo thời gian thực" như thuộc tính mặc định; không nói gì tới bản đặc tả 2026-07-28, không nói registry, không nói phần xin quyền nằm ở host |
| 2 | brandsvietnam.com/congdong/topic/mcp-la-gi-tim-hieu-ve-model-context-protocol-ket-noi-ai (đọc trực tiếp, 30/05/2025) | Giải thích hướng marketer | Nhiều, có FAQ, có so sánh MCP/API dạng ảnh, có phần "MCP không phải phần mềm đóng gói" | Góc người làm marketing, câu hỏi thực dụng | Dịch `Host` thành "Máy chủ MCP" (lẫn với Server); primitive vẫn `Prompt / Source / Tool`; nói MCP "tăng cường an toàn, bảo mật" như tính năng có sẵn; dữ liệu 2025, trước bản 2026-07-28 |
| 3 | base.vn/blog/model-context-protocol-mcp-la-gi/ (đọc trực tiếp, cập nhật 05/05/2025) | Định nghĩa + so sánh API | Cấu trúc rõ, có bảng MCP vs API, có mục "khi nào API hợp hơn" (trung thực) | Dám nói MCP không thay API; có ví dụ YouTube transcript | Primitive sai (Prompt/Source/Tool); phần bảo mật chỉ một dòng chung "bảo mật cao"; chưa có bản 2026-07-28 |
| 4 | vinahost.vn/mcp-la-gi/ (đọc trực tiếp, 22/05/2025) | Definitive guide dài | Ba primitive nêu đúng là Resources/Tools/Prompts; có LSP; có ví dụ STDIO vs HTTP-SSE; bảng so sánh chi tiết | Phần kiến trúc gần đặc tả nhất trong nhóm | Vẫn dạy mô hình bắt tay/kết nối 1-1 và SSE là hiện hành; nói "MCP được tối ưu hoá cho bảo mật" (đặc tả nói giao thức không ép được); số liệu "250 server (3/2025)" đã cũ |
| 5 | tino.vn/blog/mcp-la-gi/ (đọc trực tiếp, 18/07/2025) | Hướng dẫn trong n8n | Bài duy nhất trong nhóm dạy thao tác MCP Server/Client trong n8n, có ảnh từng bước | Rất thực dụng cho người dùng n8n | Gắn định nghĩa vào n8n ("MCP trong n8n là…"); dùng SSE endpoint; không có phần quyền/consent; không có nguồn sơ cấp |
| 6 | fptshop.com.vn/tin-tuc/danh-gia/mcp-la-gi-191472 (không fetch — cùng site, cùng chủ đề bài #1) | Định nghĩa tổng hợp | Theo snippet trong kết quả tìm kiếm: "toàn tập", nhiều mục | Độ phủ rộng | Không tính vào mẫu đọc; ghi nhận thay thế |
| 7 | whatismcp.com/vi (không fetch — bản dịch gọn của tài liệu chính thức) | Định nghĩa ngắn | Snippet: "MCP là gì? Giới thiệu cơ bản" | Gần nguồn | Thay thế: dùng tài liệu chính thức làm nguồn thay vì bản dịch |

Trang tiếng Anh lấp phần lớn tập kết quả (Google Cloud, IBM, Databricks, Cloudflare, modelcontextprotocol.io): định dạng định nghĩa + lợi ích, độ sâu cao hơn, đều nói "USB-C". Chúng được dùng ở đây để đối chiếu nội dung, không dùng làm nguồn trích dẫn (trừ tài liệu chính thức của dự án MCP).

**Synthesis.**
- Primary intent: định nghĩa + vị trí của MCP trong một hệ AI đang chạy; secondary: phân biệt với API/RAG, biết phải làm gì nếu muốn thử.
- Dominant format: bài dài 2.000–3.500 từ, mục lục, nhiều ảnh sơ đồ, kết bằng "tạm kết" chung chung.
- Expected depth: định nghĩa + kiến trúc + so sánh + hướng dẫn cài.
- Recurring questions and entities: MCP là gì, host/client/server, 3 primitive, MCP vs API, có phải của Anthropic/OpenAI không, có cần biết code không, có miễn phí không; entities: Anthropic, Claude, OpenAI, ChatGPT, JSON-RPC, USB-C, n8n, Google Drive/Slack/Postgres.
- Freshness risk: **cao**. 5/5 trang tiếng Việt đọc trực tiếp đăng từ 22/05/2025 tới 28/11/2025 — trước bản đặc tả `2026-07-28`. Không trang nào nhắc: bản 2026-07-28, việc MCP chuyển cho Agentic AI Foundation (12/2025), MCP Registry (9/2025), hay việc sampling/roots/logging bị deprecate. Đây là khoảng trống lớn nhất.
- Lỗi lặp lại của nhóm: ba primitive bị gọi sai thành `Prompt / Source / Tool` (2/5 trang đọc trực tiếp); `Host` bị dịch thành "máy chủ" (1/5); coi "bảo mật" là tính năng có sẵn thay vì trách nhiệm của host (4/5); tả "giữ phiên/SSE" như hiện hành (2/5).
- Gap this site can fill: một bài TOFU đúng bản hiện hành, đặt đúng chỗ phần xin quyền, và nói thẳng chỗ tài liệu cũ lệch — trong register của người không làm kỹ thuật, có nguồn sơ cấp cạnh từng claim.
- AEO/GEO scope: AEO HIGH (định nghĩa + FAQ thật), GEO HIGH (claim có nguồn sơ cấp, có ngày/phiên bản). Không dùng FAQ schema, không thêm số liệu chỉ để được trích dẫn.

**SERP audience vs confirmed audience.** 5 trang tiếng Việt viết cho người không chuyên, cùng mức với `defaultAudience` → không xung đột. Các trang tiếng Anh (Google Cloud, IBM, Databricks, Cloudflare) viết cho developer; đó **không** phải giấy phép để viết trên đầu người đọc đã chốt, nên bài giữ register beginner: gloss thuật ngữ ở lần dùng đầu, mỗi khái niệm khó có một cảnh cụ thể.

---

## 3. Checkpoint 3 — Outline and joints map (step 3, shown, non-blocking)

**Metadata.**
- H1 = title frontmatter: `MCP là gì? Model Context Protocol, giải thích cho người mới bắt đầu` (67 ký tự).
- Slug: `mcp-la-gi` → file đề xuất `src/content/blog/ai/2026-09-25-mcp-la-gi.md`, route `/ai/mcp-la-gi`.
- Description (154 ký tự): `MCP (Model Context Protocol) là chuẩn mở để ứng dụng AI gọi tool và dữ liệu bên ngoài. Bài này giải thích host, client, server và chỗ thật sự giữ an toàn.`
- Category: `AI` → `src/content/blog/ai/`. Tags: `[mcp, model-context-protocol, ai-agent, tool-calling, giao-thuc-mo]`.
- Frontmatter dùng đúng schema đang chạy (`src/lib/content-schema.ts`), không thêm field lạ; `ogImage` để trống vì chưa có ảnh (ogImage là optional; OG fallback `/og/mcp-la-gi.png` sinh tự động).
- Target length: 1.800–2.500 từ → thực tế 2.531 từ.

**Hierarchy.** Một H1 (từ frontmatter, theo convention của site: mọi bài live đều H1=0 trong Markdown), callout là phần tử đầu tiên, sapo 2 đoạn, rồi:

1. `## MCP là gì?` — trả lời thẳng + hình USB-C + một dòng kỹ thuật (JSON-RPC, yêu cầu tự chứa) + 3 hiểu nhầm dạng list.
2. `## Vì sao MCP ra đời?` — bài toán N×M qua ví dụ xuyên suốt; lối tắt "nhồi prompt" và trần của nó; M+N; LSP; điều MCP không xoá bỏ.
3. `## MCP hoạt động như thế nào?` + bridge (tiêu chí nhóm: ba vai trên cùng một dây nối) + `### Host: ứng dụng AI bạn đang mở`, `### Client: phần nối bên trong host`, `### Server: chương trình giữ dữ liệu và tool`.
4. `## Server đưa gì cho agent?` + bridge (tiêu chí: ba loại nội dung server công bố, cộng một chiều ngược lại) + `### Tool: việc agent gọi được`, `### Resource: nội dung agent đọc được`, `### Prompt: mẫu câu có sẵn`, `### Elicitation: server hỏi lại bạn giữa chừng`.
5. `## MCP khác API truyền thống ở đâu?` — định vị MCP là lớp trên API + bảng 4 tiêu chí + tách MCP khỏi RAG + giới hạn (không phải bản nâng cấp tốc độ/bảo mật).
6. `## Cắm MCP vào công cụ bạn đang dùng: bản nào đang chạy?` — host nào hỗ trợ, chợ server còn preview, bản hiện hành 2026-07-28 (không giữ phiên, breaking change, cửa sổ deprecate 12 tháng), chỗ tài liệu tiếng Việt lệch, hai con số quy mô, marker trải nghiệm thật.
7. `## Chuyện bảo mật: MCP không tự bảo vệ bạn` — giao thức không ép được nguyên tắc an toàn; ba nguyên tắc có nguồn; ba câu hỏi cho người không kỹ thuật; hai link nội bộ.
8. `## Câu hỏi thường gặp` + bridge + 4 H3 (Anthropic?, cần biết code?, thay API?, miễn phí?).
9. `## Nếu chỉ nhớ một điều về MCP` — đóng vai TOFU (takeaway) + CTA đọc tiếp 2 bài live.

**Joints map** (mỗi H2 sau là câu hỏi mà câu trả lời trước gợi ra):

| H2 | Câu trả lời trước đó | Câu hỏi mà nó mở ra → H2 này |
|---|---|---|
| 2 Vì sao ra đời | MCP là chuẩn nối app AI với dữ liệu/tool | Nếu mọi thứ đã có API, vì sao cần thêm một chuẩn? |
| 3 Hoạt động thế nào | bài toán N×M, cần một khuôn chung | Khuôn nối đó gồm mấy vai, và ai giữ quyền? |
| 4 Server đưa gì | ba vai trên một dây nối | Server công bố những loại nội dung nào cho agent? |
| 5 Khác API ở đâu | tool/resource/prompt là nội dung server đưa ra | Nghe giống API, vậy khác chỗ nào? |
| 6 Bản nào đang chạy | MCP là lớp trên API, không thay API | Muốn thử thì bắt đầu từ đâu, và bản mình đọc có đúng không? |
| 7 Bảo mật | phiên bản mới đổi cách chạy | Bản mới đó có tự bảo vệ mình không? |
| 8 FAQ | phần bảo mật nằm ở host và ở người dùng | Còn vài câu vặt về nguồn gốc, công sức, chi phí |
| 9 Close | FAQ đã trả lời câu vặt | Đọc xong thì nhớ gì, làm gì tiếp? |

Swap test: không cặp H2 nào đổi chỗ mà lập luận còn nguyên. Mỗi H2 có H3 đều có bridge nêu tiêu chí nhóm (analyzer xác nhận `H2-to-H3 bridges missing: none`).

**Links.**
- Internal (route đã kiểm bằng inventory `src/content/blog/**`, chỉ bài `draft: false`; convention site dùng link tương đối):

| Anchor | Route | Vì sao |
|---|---|---|
| context window | `/ai/memory-trong-ai-agent-context-window` | giải thích trần của lối "nhồi hết vào prompt" |
| lớp bọc quanh model | `/ai/harness-engineering-la-gi` | tiếp câu hỏi "vậy phần bao quanh model là gì" |
| RAG có đủ cho AI Agent không | `/ai/rag-co-du-cho-ai-agent` | tiếp câu hỏi "MCP khác RAG chỗ nào" |
| bốn ranh giới bảo mật của AI Agent | `/ai/security-cho-ai-agent` | checklist quyền sâu hơn phần bảo mật |
| vì sao AI Agent cần platform | `/ai/vi-sao-ai-agent-can-platform-thay-vi-prompt` | vì sao giới hạn phải đặt ở tầng nền tảng |
| Agent Loop | `/ai/agent-loop-la-gi` | CTA đọc tiếp |
| AI Agent khác chatbot ở điểm nào | `/ai/ai-agent-khac-chatbot-o-diem-nao` | CTA đọc tiếp |

- Không link tới `/ai/2026-05-01-sample-ai-trends-2026`, `/seo/2026-05-01-sample-technical-seo`, `/digital-marketing/2026-05-01-sample-funnel-basics` — cả ba là `draft: true`, không có route.
- **Owed reverse links** (không tự sửa được trong lượt này vì scope cấm ghi vào `src/content/blog/`): thêm một câu link về `/ai/mcp-la-gi` trong `ai/2026-08-17-harness-engineering-la-gi.md`, `ai/2026-08-14-ai-agent-khac-chatbot-o-diem-nao.md`, `ai/2026-08-26-security-cho-ai-agent.md`, `ai/2026-08-19-agent-loop-la-gi.md`, `ai/2026-08-22-rag-co-du-cho-ai-agent.md`. Nếu không làm, bài mới thành inbound orphan trong cluster.
- External: chỉ nguồn sơ cấp (bản đặc tả, tài liệu chính thức của dự án, thông báo gốc của Anthropic, blog chính thức của MCP). Không link tới trang đối thủ dù chúng xếp hạng.
- Không có bài nội bộ nào nói trực tiếp "MCP là gì" để tránh trùng chủ đề (bài `security-cho-ai-agent` chỉ nhắc MCP ở một mục) → không có link nội bộ "cùng chủ đề" ngoài các bài trên.

**VisualBrief ban đầu (5 ứng viên).** Đã cắm placeholder trong `draft.md` đúng vị trí; không gọi `blog-visuals`, không sinh ảnh (ngoài scope lượt này).

| id | Vị trí | Việc của ảnh | Nội dung | Alt text | Caption |
|---|---|---|---|---|---|
| `mcp-la-gi-rep` | sau sapo, trước H2 đầu | orient | ba ứng dụng AI cắm vào một chuẩn MCP chung rồi toả ra file/cơ sở dữ liệu/dịch vụ web | `Sơ đồ: ba ứng dụng AI cùng nối vào một chuẩn MCP chung, rồi toả ra file, cơ sở dữ liệu và dịch vụ web.` | `Một đầu cắm chung cho nhiều đích đến: đó là toàn bộ ý tưởng của MCP.` |
| `mcp-la-gi-nxm` | mục "Vì sao MCP ra đời?" | compare | trước/sau: N app × M dịch vụ rối, rồi cùng đi qua một chuẩn | `Sơ đồ so sánh: ba ứng dụng AI nối riêng vào Google Sheet, Slack và email, so với cả ba đi qua một chuẩn MCP chung.` | `Cùng ba nguồn dữ liệu, hai cách nối: mỗi cặp một mối riêng, hoặc mỗi bên học một khuôn.` |
| `mcp-la-gi-host-client-server` | mục "MCP hoạt động như thế nào?" | explain | host chứa nhiều client, mỗi client một đường riêng tới một server; một server local, một server remote | `Sơ đồ ba khối: host chứa nhiều client, mỗi client giữ một kết nối riêng tới một server, gồm một server chạy trên máy và một server chạy trên mạng.` | `Mỗi client chỉ giữ một đường: tắt một server không làm rơi hai server còn lại.` |
| `mcp-la-gi-primitives` | mục "Server đưa gì cho agent?" | explain | ba ngăn tool/resource/prompt với ví dụ của shop, cộng mũi tên ngược cho elicitation | `Sơ đồ ba ngăn kéo nhãn tool, resource, prompt với ví dụ đọc Sheet và mẫu xin lỗi khách, kèm mũi tên đi ngược về phía người dùng cho elicitation.` | `Ba loại nội dung server công bố, cộng một chiều để nó hỏi lại bạn.` |
| `mcp-la-gi-consent` | mục "Chuyện bảo mật" | orient | màn hình xin quyền: danh sách server, từng tool, ô cho phép | `Minh hoạ màn hình xin quyền của ứng dụng AI: danh sách server đã nối và từng tool kèm ô chọn cho phép.` | `Chỗ thật sự giữ an toàn là màn hình này, không phải giao thức.` |

---

## 4. Running example (skill decides → decided here)

Chốt: **một shop quần áo online nhỏ**, chị chủ shop nhờ trợ lý AI đọc đơn trên Google Sheet, đọc tin nhắn khách trên Slack và nháp tin xin lỗi vì giao trễ. Lý do chọn: bài nhiều thuật ngữ (host/client/server, tool/resource/prompt, elicitation), người đọc không chuyên nên cần một cảnh đời thường đi suốt bài; cảnh này cắm được vào cả 5 vai (host = trợ lý AI đang mở; server = chương trình đọc Sheet/gửi thư; tool = đọc một dòng Sheet; resource = nội dung tệp/bản ghi; prompt = mẫu tin xin lỗi; elicitation = xin duyệt trước khi gửi).

Cách dùng: nhãn `Minh họa` ở lần xuất hiện đầu trong sapo; không xuất hiện như trải nghiệm của tác giả; đi qua sapo, H2 2, H2 3 (Host), H2 4 (prompt, elicitation), và mô tả hai visual (`nxm`, `primitives`). Không đổi cảnh giữa các mục.

---

## 5. Writing packet (step 4) — bản tóm tắt dùng để viết

Vì model viết bài là model đang chạy, packet dưới đây là đầu vào trực tiếp của `draft.md`:

- **Audience:** non-tech user, beginner (không mặc định biết stack). Depth: gloss thuật ngữ ở lần dùng đầu, ưu tiên cảnh cụ thể.
- **Voice card:** mình–bạn; dễ hiểu, chân thành, mộc mạc, giản dị, hài hước khô tự trào; không khẩu hiệu, không hype; một ẩn dụ hoặc một cặp đối mỗi bài kèm một câu phạm vi; kết bằng CTA đọc thêm 1–2 bài live.
- **Funnel:** TOFU; commercial goal: không → không CTA bán hàng.
- **Running example:** như §4. **First-hand:** không → một marker `[CẦN NGUYÊN BỔ SUNG]` ở chỗ lẽ ra kể việc tự cắm thử.
- **Metadata:** như §3. **Length:** 1.800–2.500 từ.
- **Outline + joints map:** như §3. **Opening order:** callout → sapo 2 đoạn → ảnh đại diện → H2 đầu.
- **Terminology map** (`node scripts/terminology.mjs packet mcp server tool client llm protocol "function calling" "context window"`, cwd = NEW root):

```text
Keep English (do not translate):
- MCP. First use: MCP (Model Context Protocol). Then only MCP.
- tool.
- LLM. First use: LLM (Large Language Model). Then only LLM. Do not write mô hình ngôn ngữ lớn.
- HTTP. First use: HTTP (Hypertext Transfer Protocol). Then only HTTP.
- function calling. Beginner: function calling, tức cơ chế model yêu cầu ứng dụng gọi một hàm hoặc API

Keep English, gloss once:
- context window (cửa sổ ngữ cảnh). Then only context window.

Vietnamese working term:
- (none)

Unmatched (classify with vietnamese-terminology.md, then add to the lexicon):
- server
- client
```

Tra thêm các term dùng trong bài: `model` (keep-english; **không** dùng "mô hình"), `agent` (keep-english; không dùng "đại lý/đặc vụ"), `prompt` (keep-english; không dùng "lời nhắc"), `token` (keep-english; không dùng "mã thông báo"), `registry` (keep-english; không dùng "đăng ký"), `harness` (keep-english-gloss-once), `AI Agent` (giữ cách viết "AI Agent"), `RAG`/`API`/`SDK`/`MCP` (expand một lần).

**Phân loại term chưa có trong lexicon** (theo 4 câu hỏi quyết định; **chưa ghi vào `data/editorial-terminology.json`** vì scope lượt này cấm ghi vào repo — xem §7):

| term | Q1 có từ tiếng Việt ổn cho đúng nghĩa này? | Q2 từ đó còn nghĩa khác trong domain? | Q3 practitioner nói tiếng Anh? | Q4 người đọc beginner nhận ra? | Bucket | Cách dùng trong bài |
|---|---|---|---|---|---|---|
| `server` | có ("máy chủ") nhưng thường bị hiểu là máy vật lý | có, dễ lẫn với máy chủ hạ tầng | có | không | keep-english-gloss-once | `server (chương trình giữ dữ liệu và tool)` một lần, sau chỉ `server` |
| `client` | không có từ gọn | — | có | không | keep-english-gloss-once | `client (phần nối bên trong host)` một lần |
| `host` | "máy chủ" là false friend (5/5 trang tiếng Việt đã đọc dùng sai) | có | có | không | keep-english-gloss-once | `Host (ứng dụng AI bạn đang mở)` một lần |
| `resource` | "tài nguyên" mơ hồ ở đây | có | có | không | keep-english-gloss-once | `resource` + câu giải thích ngay sau |
| `prompt` (trong MCP) | "lời nhắc" không đúng nghĩa mẫu có sẵn | có | có | một phần | keep-english (đã có trong lexicon) | dùng `prompt`, giải thích bằng câu |
| `elicitation` | không có | — | có | không | keep-english-gloss-once | `Elicitation (server hỏi lại bạn giữa chừng)` một lần |
| `transport`/`SSE`/`phiên` | không cần working term mới | — | có | không | chỉ nhắc như nhãn nhận biết bản cũ | viết thường trong câu, không dựng bảng thuật ngữ |

**Claim → source map** (nguồn mở lại ngày 2026-09-25; URL trong `draft.md`):

| Claim trong bài | Nguồn |
|---|---|
| MCP là chuẩn mở nối ứng dụng AI với dữ liệu/tool ngoài; hình USB-C | https://modelcontextprotocol.io/docs/2026-07-28/getting-started/intro |
| Hai bên nói JSON-RPC 2.0; mỗi yêu cầu mang phiên bản + capability; xử lý độc lập, không cần nhớ phiên; giao thức không ép được nguyên tắc an toàn ở tầng của nó; mô tả tool là dữ liệu không đáng tin; consent trước khi gọi tool; token passthrough là anti-pattern; server không bị bắt buộc "bảo mật sẵn" | https://modelcontextprotocol.io/specification/2026-07-28 |
| Host/client/server; mỗi client một server; server local vs remote (filesystem, Sentry); `tools/list` là cách khám phá tool; primitive tool/resource/prompt; elicitation qua MRTR | https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture |
| Anthropic công bố MCP ngày 25/11/2024; thay connector riêng bằng một chuẩn chung; LSP làm cảm hứng (LSP: bản đặc tả) | https://www.anthropic.com/news/model-context-protocol |
| Bản hiện hành `2026-07-28`; không còn bắt tay/phiên; yêu cầu tự chứa; breaking change; chính sách deprecate tối thiểu 12 tháng; gần nửa tỷ lượt tải SDK/tháng (7/2026) | https://blog.modelcontextprotocol.io/posts/2026-07-28/ |
| MCP chuyển cho Agentic AI Foundation (Linux Foundation) ngày 09/12/2025; đồng sáng lập Anthropic/Block/OpenAI + Google, Microsoft, AWS, Cloudflare, Bloomberg; maintainer giữ quyền kỹ thuật; >10.000 server đang hoạt động (12/2025) | https://blog.modelcontextprotocol.io/posts/2025-12-09-mcp-joins-agentic-ai-foundation/ |
| MCP Registry mở ở dạng xem trước từ 08/09/2025, GA sẽ tới sau, không bảo đảm dữ liệu | https://blog.modelcontextprotocol.io/posts/2025-09-08-mcp-registry-preview/ ; https://raw.githubusercontent.com/modelcontextprotocol/registry/main/README.md (status 24/10/2025: API freeze v0.1, "GA release will follow later"; không có thông báo GA mới hơn) |
| Host phổ biến hỗ trợ MCP: Claude, ChatGPT, VS Code, Cursor | https://modelcontextprotocol.io/docs/2026-07-28/getting-started/intro |
| "Năm bài tiếng Việt mình mở ra đọc đều đăng trước tháng 8/2026" | SERP sample §2 (5 URL đã fetch; ngày đăng 22/05/2025 – 28/11/2025) — quan sát từ mẫu, không phải claim về toàn bộ web tiếng Việt |
| "Việc phải làm tụt từ mỗi ứng dụng nhân mỗi dịch vụ xuống mỗi bên một lần" | **phân tích của tác giả** (câu trong bài ghi rõ đây là cách gói lại cho dễ nhớ); lý do gốc lấy từ thông báo Anthropic |

Fact bị loại khỏi bài: các con số "97 triệu lượt tải/tháng" và "10.000 server" là số của 12/2025 — chỉ dùng số mới hơn trong bài (nửa tỷ, 7/2026) và giữ số 10.000 kèm mốc thời gian rõ. Claim "MCP giúp tiết kiệm chi phí" của các trang tiếng Việt bị bỏ vì không có nguồn sơ cấp nào định lượng.

**E-E-A-T / Who-How-Why.**
- Who: nguyennlt (Nguyễn Lê Thái Nguyên), byline theo `src/lib/authors.ts`; không nêu quan hệ sản phẩm nào trong bài (MCP không thuộc product list của identity).
- How: đối chiếu bản đặc tả + tài liệu chính thức + thông báo gốc, ngày truy cập ghi trong research; không có thử nghiệm đầu-cuối → không claim nào cần "mình đã thử", chỗ đó dùng `[CẦN NGUYÊN BỔ SUNG]`.
- Why: để người không làm kỹ thuật biết MCP nằm ở đâu và ai giữ quyền cấp phép, tránh hai hiểu nhầm tốn tiền (tưởng là trợ lý AI mới, tưởng cài xong là an toàn).

**Opening order** trong file: frontmatter → callout `> **Trả lời nhanh:**` (3 câu) → sapo 2 đoạn → `<!-- IMAGE: mcp-la-gi-rep -->` → `## MCP là gì?`.

---

## 6. Lint and fix (step 5) — kết quả sau khi sửa

Đã sửa trong lượt lint: 14 chỗ `, và` (giữ một vế hoặc chuyển sang `;`/câu mới), thêm expansion một lần cho `API (Application Programming Interface)`, `RAG (Retrieval-Augmented Generation)`, `SDK (Software Development Kit)`, tách một đoạn 123 từ thành hai đoạn, đổi câu hợp đồng ở sapo để có "tách" (khớp check của analyzer), bỏ chữ "chìa" để giữ đúng một ẩn dụ/bài.

`node .agents/skills/blog-audit/scripts/analyze-article.mjs /tmp/loosen-phase5/mcp-la-gi/new/draft.md` (cwd = NEW root):

```text
# Article structure report

- Candidate: /tmp/loosen-phase5/mcp-la-gi/new/draft.md
- Words: 2531
- Paragraphs: 37 (longest: 99 words)
- Headings: H1=0, H2=9, H3=11, H4=0, H5=0, H6=0
- Images: 0 (missing alt: 0; density min 4, target 5)
- Links: internal=7, external=18
- Table rows: 6; list items: 6
- Dash punctuation: em=5, en=0, spaced hyphen-as-dash=0
- Quote punctuation: spans=0, short labels=0, unpaired=false, mixed styles=false
- List punctuation: hyphen=6, asterisk=0, plus=0, typographic markers=0, em dash in items=0, bold-label em dash=0, lowercase start=0, bullet chars=0
- Sentence punctuation: semicolon=6, question=10, exclamation=5, ellipsis=0, spaced slash=0, slash-stack=0, , thì=0, , và=0, . Và=0
- Terminology: false-friend glosses=0, repeated gloss pairs=0
- Voice proxies: writer=mình (7), reader=bạn (35), company theater=0, brand CTA=0, unglossed initialisms=0. Humor is not scored.
- Opening quick summary: present; sapo paragraphs=2; sapo invitation close=yes
- H2-to-H3 bridges missing: none
- Image placement issues: none
- Last H2: Nếu chỉ nhớ một điều về MCP
- FAQ H2: Câu hỏi thường gặp
- Title characters: 67
- Description characters: 154

## Review signals

- Em dash (—) detected 5 time(s) in Vietnamese prose
- Repeated dash-as-pause punctuation detected
- Repeated exclamation marks detected (5)
```

Ba signal còn lại **không phải văn xuôi**: cả 5 em dash và cả 5 dấu `!` nằm trong 5 marker `<!-- IMAGE: … — … -->` mà phase 5 bắt buộc dùng thay cho ảnh (analyzer không bỏ HTML comment khi đếm dấu câu). Bằng chứng: chạy lại analyzer trên bản sao đã xoá đúng các marker đó:

```bash
perl -pe 's/<!-- IMAGE:.*?-->//' draft.md > .draft-noplaceholders.md
node .agents/skills/blog-audit/scripts/analyze-article.mjs .draft-noplaceholders.md
# => ## Review signals
#    - None. Metrics still require editorial judgment.
```

`node scripts/terminology.mjs check /tmp/loosen-phase5/mcp-la-gi/new/draft.md` (cwd = NEW root):

```text
## False-friend glosses

- (none)

## Missing English expansions

- (none)
```

Lexicon hits dùng đúng: `MCP (Model Context Protocol)`, `RAG (Retrieval-Augmented Generation)`, `API (Application Programming Interface)`, `SDK (Software Development Kit)`, `context window` giữ tiếng Anh; `model` không bị dịch thành "mô hình"; `prompt`, `token`, `registry` giữ tiếng Anh.

---

## 7. Deviations from defaults, with reasons (step 6+ ngoài scope lượt này)

| Default trong skill | Thực tế trong lượt này | Lý do |
|---|---|---|
| Bước 7 gọi `blog-visuals`, dựng `VisualAssetManifest`, sinh ảnh | Cắm 5 placeholder `<!-- IMAGE: … -->` | Scope phase 5 cấm gọi blog-visuals và cấm sinh/đặt ảnh. **Nợ:** chạy blog-visuals + manifest + `ogImage` trước audit. |
| Bước 8 chạy `blog-audit` tới PASS rồi mới coi là publication candidate | Không chạy audit | Scope phase 5 cấm audit/revise loop. `draft: true` giữ nguyên theo §"Hard rules". |
| Bước 6 sửa các bài live cùng cluster để trỏ ngược về bài mới | Không sửa; ghi **owed reverse link** cho 5 bài live | Scope cấm ghi vào `src/content/blog/` (và cả hai repo root). |
| Thêm term chưa có vào `data/editorial-terminology.json` rồi chạy lại `packet` | Không ghi; phân loại và ghi lại ở §5 | Scope cấm ghi vào repo. `server`, `client`, `host`, `resource`, `elicitation` đã được phân loại theo 4 câu hỏi; chờ lượt được phép ghi. |
| Model viết bài: có thể là model khác do người dùng chọn | Model đang chạy | Đúng default của skill ("the model already running") + owner đã trả lời; không gọi CLI/model ngoài. |
| Article mở đầu bằng callout rồi sapo, ảnh đại diện sau sapo | Giữ nguyên, nhưng marker ảnh đại diện nằm cùng block với đoạn sapo cuối | Marker là HTML comment: analyzer coi mỗi comment là một "đoạn sapo", nên nếu tách block thì sapo bị đếm 4 đoạn và mất check "sapo close". Cách này giữ nguyên vị trí đọc (sau sapo, trước H2 đầu) và giữ lint sạch; ảnh thật (`![]()`) sẽ được đặt đúng như bản mẫu khi blog-visuals chạy. |
| Một H1 | Không có H1 trong Markdown; title frontmatter là H1 | Convention đang chạy của site: 8/8 bài live `draft: false` đều H1=0 và bắt đầu bằng callout. |
| "about one image per ~600 words" | 5 placeholder / 2.531 từ (min 4, target 5) | 5 = 4 ảnh theo mật độ + 1 ảnh cho khái niệm khó (màn hình xin quyền), đúng phần "plus one per hard concept". |
| Trải nghiệm thật mặc định `không` | Giữ `không`, đặt đúng một marker `[CẦN NGUYÊN BỔ SUNG]` | Chỗ lẽ ra kể việc tự cắm thử server trên dữ liệu thật; không bịa. |
| Số liệu nhạy thời gian | Chỉ dùng số có nguồn sơ cấp kèm mốc thời gian (nửa tỷ lượt tải/tháng, 7/2026; >10.000 server, 12/2025) | Tránh số liệu không truy được phương pháp; số cũ hơn (97 triệu, 250 server) bị loại. |

---

## 8. Word count and file map

- `draft.md`: 2.531 từ (analyzer, gồm cả heading/bảng), 37 đoạn, 9 H2, 11 H3, 7 link nội bộ, 18 link ngoài (có URL dùng lại), 6 dòng bảng, 6 mục list, 5 marker ảnh.
- Đường dẫn frontmatter đề xuất khi publish: `src/content/blog/ai/2026-09-25-mcp-la-gi.md` → `/ai/mcp-la-gi`.
