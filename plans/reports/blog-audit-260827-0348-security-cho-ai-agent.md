Verdict: REVISE

## Decision summary

Bản ở commit `262e994` vẫn đúng về kỹ thuật bảo mật, có cấu trúc rõ và vượt toàn bộ gate repository. Tuy nhiên, theo `blog-audit` mới, bài chưa sẵn sàng xuất bản vì còn bốn lỗi MAJOR: opening không đúng hợp đồng mới, ví dụ hoàn tiền chưa đi xuyên qua callout và bộ hình, dấu câu `, và` / `, thì` / `. Và` lặp thành nhịp dịch, và bảy PNG chưa tối ưu tạo payload 7,4 MB. Không phát hiện claim sai, Trust failure hay fabricated experience.

## Brief and applicability

- Candidate: `src/content/blog/ai/2026-08-26-security-cho-ai-agent.md` trên `post/security-cho-ai-agent`, commit `262e994`, Draft PR #43.
- Audience đã chốt: người dùng non-tech, beginner.
- Voice đã chốt: `mình/bạn`; dễ hiểu, chân thành, mộc mạc, giản dị, hài hước nhẹ.
- Funnel: TOFU; mục tiêu giáo dục, không thương mại.
- Running example: agent hỗ trợ xử lý hoàn tiền giả định.
- First-hand: không; bài phải dựa trên nguồn và không bịa trải nghiệm.
- Draft model: Opus 5 qua Claude CLI.
- Primary intent: giúp người mới phân biệt prompt injection, tool permission, sandbox và MCP, rồi biết hỏi gì trước khi cấp quyền thật.
- Non-goal: không hướng dẫn cấu hình production, không chứng minh một sản phẩm cụ thể an toàn.
- AEO: HIGH vì đây là explainer định nghĩa, phân biệt, checklist và FAQ.
- GEO: HIGH vì bài chứa claim kỹ thuật có thể được truy hồi/trích dẫn, kèm nguồn chính thức và qualifier theo phiên bản.

Identity đã đối chiếu với `src/content/pages/author-identity.yaml` và `src/lib/authors.ts`: byline `Nguyễn Lê Thái Nguyên`, speaker `mình`, reader `bạn`, default audience beginner non-tech. Không có thiếu trường identity.

## Structural metrics and before/after delta

| Metric             | Bản trước `bbb36cd` | Candidate `262e994` | Nhận định                                                   |
| ------------------ | ------------------: | ------------------: | ----------------------------------------------------------- |
| Analyzer words     |               2.488 |               4.420 | +77,7%; đầy đủ hơn nhưng không ngắn hoặc đọc nhanh hơn      |
| Paragraphs         |                  50 |                  62 | +24%; không có paragraph vượt ngưỡng analyzer               |
| H2 / H3            |               9 / 9 |               9 / 9 | Không nhảy cấp, không trùng heading, đủ bridge H2→H3        |
| Images             |                   4 |                   7 | Đạt min 7; target 8 theo mật độ mới                         |
| Internal links     |                   2 |                   2 | Bài mới không bị inbound orphan vì có hai backlink cùng cụm |
| External links     |                  25 |                  22 | Ít lặp hơn; các nhóm claim vật chất vẫn có nguồn chính thức |
| Conjunction stacks |                   0 |                  31 | Regression vật chất: `, thì=2`, `, và=27`, `. Và=2`         |
| Image payload      |    khoảng 19 KB SVG |          7,4 MB PNG | Regression tải trang lớn dù hình hiển thị đúng              |

Title dài 72 ký tự và description 146 ký tự đều hợp schema. Title được giữ nguyên theo quyết định của Nguyên, không phải finding.

## Findings ordered by severity

### MAJOR — Opening vi phạm format mới

- Severity: MAJOR
- Location: dòng 15 và 21.
- Evidence: `Trả lời nhanh` hiện có sáu câu, vượt hợp đồng 2–4 câu. Sapo dòng 21 viết “Bài này viết cho người dùng phổ thông, không cần biết gì về kiến trúc bảo mật”, đúng fail-test thông báo audience/skip; phần còn lại liệt kê những gì bài sẽ lần lượt giải quyết thay vì tiếp tục một hình dung.
- Impact: opening tự nói về cách bài được viết thay vì giữ người đọc trong vấn đề; nhịp mở đầu không đạt chuẩn mới của requested rewrite.
- Action: gom `Trả lời nhanh` còn 2–4 câu; viết lại sapo đoạn ba thành hợp đồng đi tiếp trong giọng `mình`, không thông báo audience/skip và không dump các H2.

### MAJOR — Ví dụ hoàn tiền chưa đi xuyên suốt callout, representative và captions

- Severity: MAJOR
- Location: `Trả lời nhanh` dòng 15; representative dòng 23–25; captions dòng 67, 90, 123 và 174; ví dụ chỉ được công bố rõ ở dòng 37.
- Evidence: brief đã chốt một ca hoàn tiền giả định. Body dùng ca này tốt, nhưng callout không nhắc tới nó; representative đặt AI Agent chung chung ở tâm; phần lớn caption trở lại định nghĩa trừu tượng. Skill mới yêu cầu một running example đã chốt phải đi qua `Trả lời nhanh`, body, captions và representative.
- Impact: người mới phải đổi mental model giữa ca hoàn tiền và sơ đồ khái niệm; visual set chưa thực hiện đầy đủ quyết định người dùng.
- Action: đưa ca hoàn tiền giả định vào callout ngắn; sửa caption để nối lại cùng ca; điều chỉnh hoặc tạo lại representative để bốn ranh giới bao quanh cùng ticket/ca hoàn tiền, không phải một agent vô danh.

### MAJOR — Dấu câu chồng với liên từ lặp thành giọng dịch

- Severity: MAJOR
- Location: 31 chỗ toàn bài; ví dụ dòng 17, 21, 31, 53, 55, 59, 69, 109, 127, 135, 141, 170, 176–186, 198, 202 và 218.
- Evidence: analyzer mới báo `, thì=2`, `, và=27`, `. Và=2`. Base trước đó có 0. Skill mới yêu cầu chọn dấu ngắt hoặc liên từ, không dùng cả hai; pattern lặp là MAJOR.
- Impact: câu có nhịp tiếng Anh/dịch máy, làm giảm độ mộc mạc và tự nhiên của Voice card.
- Action: sửa từng câu theo nghĩa: bỏ dấu phẩy khi chỉ nối hai vế, bỏ `và` khi dấu đã đủ, hoặc tách câu khi hai ý độc lập. Không thay máy móc toàn bộ bằng một kiểu.

### MAJOR — Bộ ảnh chưa tối ưu, tổng payload 7,4 MB

- Severity: MAJOR
- Location: bảy file `public/images/blog/security-cho-ai-agent/*.png`.
- Evidence: mỗi PNG nặng 926 KB–1,3 MB; tổng 7,4 MB. Sáu file là 1672×941, một file 1536×864. Các SVG cũ cộng lại khoảng 19 KB. Trang dùng đường dẫn public trực tiếp nên browser nhận raster gốc.
- Impact: chi phí tải lớn trên mobile và mạng chậm; đây là regression publication/performance dù responsive layout pass.
- Action: tối ưu lossless/lossy có kiểm soát hoặc chuyển body assets sang WebP/AVIF; giữ riêng định dạng cover nếu social compatibility cần. Cập nhật manifest, checksum, Markdown và tests rồi đo lại kích thước.

### MINOR — Manifest thiếu quyết định `styleVariant` theo skill mới

- Severity: MINOR
- Location: `plans/260826-1653-rewrite-security-ai-agent/reports/visual-manifest.json`.
- Evidence: cả bảy decision có `styleFamily: explainer-sketchnote` nhưng không có `styleVariant`; không có record đã liệt kê ba variant, phân tích và xin Nguyên xác nhận trước khi gen. Kiểm tra asset thực tế cho thấy cả bộ nhất quán với `whiteboard-doodle`, không trộn family.
- Impact: process/provenance chưa tái lập được theo skill mới; chưa thành lỗi thẩm mỹ vật chất.
- Action: Nguyên xác nhận `whiteboard-doodle` hoặc chọn lại; ghi variant vào manifest/brief cho mọi asset và ghi layout catalog phù hợp từng tấm.

### MINOR — Agent Loop chưa có reciprocal link

- Severity: MINOR
- Location: `src/content/blog/ai/2026-08-19-agent-loop-la-gi.md`.
- Evidence: bài security link tới Agent Loop ở close, nhưng Agent Loop chưa link ngược. Hai bài platform và AI Agent vs chatbot đã có backlink nên trang mới không phải inbound orphan.
- Impact: topic cluster còn một cạnh một chiều; không chặn discovery hiện tại.
- Action: chỉ thêm backlink ở đoạn Agent Loop nói về tool/action hoặc điều kiện dừng nếu đọc tự nhiên; không thêm “Xem thêm” gượng ép.

## Claim audit ledger

| Claim family                                                                                                        | Nguồn chính thức mở lại ngày 2026-08-27                                                                                                                                                                              | Status   | Kết quả                                           |
| ------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ------------------------------------------------- |
| AI Agent cần least privilege, approval cho hành động nhạy cảm, validation, monitoring và audit trail                | [OWASP AI Agent Security](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html)                                                                                                         | verified | Scope trong bài phù hợp                           |
| Prompt injection trực tiếp/gián tiếp đi qua user input, website, document, email và tool output                     | [OWASP Prompt Injection Prevention](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html)                                                                                 | verified | Ví dụ ticket là hypothetical hợp lệ               |
| Prompt injection là vấn đề mở; nên giảm đường từ nguồn không tin cậy tới sink nhạy cảm                              | [OpenAI: Understanding prompt injections](https://openai.com/index/prompt-injections/), [OpenAI: Designing agents to resist prompt injection](https://openai.com/index/designing-agents-to-resist-prompt-injection/) | verified | Qualifier “giảm xác suất” được giữ                |
| Permission gate không phải sandbox; sandbox giới hạn file/network; credential có thể nằm ngoài boundary             | [Anthropic secure deployment](https://code.claude.com/docs/en/agent-sdk/secure-deployment)                                                                                                                           | verified | Phân biệt trong bài chính xác                     |
| MCP chuẩn hoá host/client/server nhưng không cưỡng chế mọi nguyên tắc security ở protocol level                     | [MCP 2025-03-26](https://modelcontextprotocol.io/specification/2025-03-26/index)                                                                                                                                     | verified | Ngày phiên bản được nêu rõ                        |
| Tool annotations từ server không tin cậy phải xem là không tin cậy; tool list có thể đổi; human có khả năng từ chối | [MCP tools draft](https://modelcontextprotocol.io/specification/draft/server/tools)                                                                                                                                  | verified | Bài giữ qualifier “draft/khuyến nghị”             |
| Token cần audience binding; MCP server không được passthrough token client xuống upstream                           | [MCP authorization 2025-06-18](https://modelcontextprotocol.io/specification/2025-06-18/basic/authorization)                                                                                                         | verified | Claim dòng 141 đúng MUST/MUST NOT                 |
| MCP server/tool descriptions/results tạo attack surface; cần allowlist, integrity checks, isolation và scope hẹp    | [OWASP MCP Security](https://cheatsheetseries.owasp.org/cheatsheets/MCP_Security_Cheat_Sheet.html), [OWASP MCP Tool Poisoning](https://owasp.org/www-community/attacks/MCP_Tool_Poisoning)                           | verified | Không thấy claim bị cường điệu                    |
| Agent identity + least privilege; human oversight giảm rủi ro nhưng vẫn có human error/over-trust                   | [Google Cloud MCP security](https://docs.cloud.google.com/mcp/ai-security-safety)                                                                                                                                    | verified | Trang cập nhật 2026-08-11; attribution đúng scope |

## AEO/GEO and discovery audit

- AEO HIGH: mỗi khái niệm có một H2 sở hữu và câu trả lời gần đầu section; FAQ giải quyết bốn nhầm lẫn thật; close không phải FAQ. Opening cần rút còn 2–4 câu trước khi coi là answer block đạt chuẩn mới.
- GEO HIGH: claim consequential có nguồn authoritative gần claim; phiên bản MCP ngày 26/3/2025, draft tools và authorization 18/6/2025 được phân biệt; fact, recommendation và hypothetical example nhìn chung tách rõ.
- Discovery technical: `draft: false` trên branch tạo route/canonical/OG/sitemap/RSS; focused Playwright 34/34 pass. Đây vẫn là Draft PR, chưa phải production evidence.
- Topic cluster: platform và AI Agent vs chatbot link ngược; Agent Loop còn thiếu reciprocal link như MINOR ở trên.
- Không yêu cầu FAQ schema, special AI schema hoặc cam kết featured snippet/citation.

## Validation evidence

- Updated analyzer từ `main` chạy trên candidate `262e994` và base `bbb36cd`: 4.420 words, 9 H2, 9 H3, 7 images, 0 missing alt, 0 heading jumps; một warning vật chất với 31 conjunction stacks.
- `node scripts/terminology.mjs check`: không false-friend gloss. Cảnh báo LLM/SDK đến từ URL/title nguồn, không phải reader-facing prose; updated analyzer báo 0 unglossed initialism.
- Visual manifest validator: PASS shape/sanitized summary. Full-manifest audit vẫn phát hiện thiếu `styleVariant` process evidence.
- Asset audit: 7/7 SHA-256 khớp manifest; dimensions 16:9; actual images cùng `whiteboard-doodle`, text đọc được và không có logo/UI/metric giả.
- `pnpm launch:content-check`: PASS.
- `pnpm check`: 0 errors, 0 warnings, 10 existing deprecation hints.
- `pnpm lint`: PASS.
- `pnpm test`: 29 files, 176 tests PASS.
- `pnpm build`: 35 pages PASS; route `/ai/security-cho-ai-agent` được tạo.
- Focused Playwright: 34/34 PASS cho article render, responsive 375/1280 light/dark, SEO endpoints, RSS, sitemap, `llms.txt` và Pagefind.
- 11 authoritative source URLs trong bài được mở lại ngày 2026-08-27; không phát hiện source-scope conflict.

## Human evidence required

None. Nguyên đã chọn không dùng trải nghiệm thật; bài ghi rõ ca hoàn tiền là giả định và không đưa benchmark, screenshot hay production outcome tự dựng.

## Unresolved questions

1. Nguyên có xác nhận giữ `whiteboard-doodle` cho cả bộ ảnh, hay muốn đổi sang một variant khác trước khi sửa manifest?
