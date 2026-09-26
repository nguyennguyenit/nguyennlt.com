# Research packet, brief `security-opening`, arm `old`

- Skill followed: `.agents/skills/blog-write/SKILL.md` (origin/main) plus its references. Root used read-only: `/Users/plateau/Project/nguyennlt.com` (clean `main` @ `15522fd`, skills identical to the earlier `nguyennlt.com-phase5-old` worktree).
- Research date: 2026-09-25. Locale: vi-VN reader, Vietnamese queries. Browser-less fetch through the session reader; no personalization, no signed-in account.
- Draft model: the model already running this session (`opencode-go/deepseek-v4.1-flash`). Route: session native. No external CLI or other model was called.
- Draft model writes from this packet only. Research, SERP analysis, outline, links, and verification stayed with the primary agent.
- Scope of this arm (phase-5 contract): opening only, meaning frontmatter, `Trả lời nhanh` callout, sapo, representative image placeholder, and the complete first H2. The rest of the outline is planned here but not drafted.
- Not read, by instruction: `src/content/blog/ai/2026-08-26-security-cho-ai-agent.md` and its plans/reports. Its frontmatter was already visible in the repository listing (title, description, tags); nothing else from that file informed this packet.

## 1. Checkpoint 1: identity, audience, voice, funnel

Site identity file `src/content/pages/author-identity.yaml` exists and carries every required field: byline, current role, `defaultAudience`, `manner`, `voice.writer`, `voice.reader`, `relationships`, `products`. No stop needed.

Owner answers supplied with the brief (treated as the user's decision, so no re-ask):

> Độc giả: non-tech user, beginner (`defaultAudience` trong identity file). Không lệch default, dù chủ đề nghe kỹ thuật.
> Lý do từ nội dung: bài là explainer TOFU cho người mới biết vấn đề, và SERP tiếng Việt đang viết cho dân bảo mật (xem mục 2.3).
> Giọng: dễ hiểu, chân thành, mộc mạc, giản dị, hài hước nhẹ (`manner` trong identity file).
> Xưng hô: mình/bạn (`voice.writer` / `voice.reader` trong identity file).
> Mục đích bài: TOFU, đầu phễu, mới biết. BOFU không áp dụng; đây không phải bài bán, không có mục tiêu thương mại.
> Ví dụ xuyên suốt: một AI Agent xử lý yêu cầu hoàn tiền cho khách của một shop online. Đây là ví dụ minh họa, không phải trải nghiệm của tác giả.
> Trải nghiệm thật: không. Bài viết từ nguồn và phân tích.
> Model viết bài: model đang chạy.
> Mục tiêu thương mại: không.

Additional recorded decisions:

- Topic risk: thường, không YMYL. Bảo mật là chủ đề có hậu quả, nhưng bài chỉ giải thích ở mức khái niệm, không đưa hướng dẫn vận hành cho hệ thống thật. Vì vậy giữ nguyên manner, không chuyển sang giọng doanh nghiệp lạnh, nhưng có thêm câu giới hạn phạm vi ở H2-1 và H2-5.
- Voice card dùng cho mọi phần: stance `mình`, address `bạn`, register theo `manner`, depth theo non-tech beginner, situation world là thế giới của người đọc (shop online trong ví dụ), không dựng công ty hay sếp cho tác giả.
- AEO applicability: **HIGH**. Lý do: đây là bài định nghĩa và giải thích, người đọc có câu hỏi thật (prompt injection là gì, cấp quyền thế nào, MCP có an toàn không), trả lời trực tiếp được mà không làm hỏng giọng bài.
- GEO applicability: **MEDIUM**. Lý do: nội dung thông tin và ra quyết định, có nguồn sơ cấp để trích dẫn (OWASP, spec MCP, NSA, OpenAI), nên có giá trị truy xuất; nhưng đây là blog cá nhân tiếng Việt, không có dữ liệu gốc, và không có mục tiêu thương mại để đo. Không hứa hẹn citation hay thứ hạng.
- Không thêm FAQ schema, không thêm thẻ máy đọc nào cho AI, không nhồi entity hay số liệu để lấy citation.

Defaults taken where the skill would stop and no human is in the loop: none beyond the items above. Every other skill question (draft model, first-hand, running example, audience, voice, funnel) was already answered by the owner's message.

## 2. SERP research

### 2.1 Queries, date, access limits

Queries run 2026-09-25, Vietnamese-first: `security cho AI agent`; `bảo mật AI agent prompt injection`; `bảo mật cho AI agent là gì`; `prompt injection là gì AI agent`; `"AI agent" bảo mật rủi ro doanh nghiệp Việt Nam`; `AI agent là gì bảo mật prompt injection OWASP tiếng Việt hướng dẫn`; `OWASP Top 10 for LLM Applications 2025 excessive agency prompt injection`; `Model Context Protocol security best practices spec official`; `CISA NSA joint guidance Model Context Protocol security design implementation considerations June 2026`.

Access limits and substitutions, recorded:

- The literal phrase `security cho AI agent` did not return a clean organic set through the available tool (the query is a Vietnamese/English hybrid; the tool asked for clarification instead of a result page). I fell back to the Vietnamese variants above and treated the union as the intent sample. This is a limitation of the sample, not a claim that no such page ranks on Google.
- `genai.owasp.org/llm-top-10/` and `genai.owasp.org/llmrisk/*` return HTTP 403 to this fetch path. I verified the OWASP LLM01 and LLM06 text from the same project's canonical Markdown in the OWASP GitHub repository (`OWASP/www-project-top-10-for-large-language-model-applications`, `2_0_vulns/LLM01_PromptInjection.md`, `LLM06_ExcessiveAgency.md`) and kept `genai.owasp.org` URLs in the draft as the canonical destinations.
- The NSA/CISA MCP document (CSI, 20/05/2026) is 403 to this fetch path at both `media.defense.gov` and `nsa.gov`; its content was cross-checked through the search tool's excerpts of the PDF plus two independent write-ups. Any MCP claim that names NSA guidance must be re-opened by hand before publication.
- Excluded as off-intent or duplicate: `fptshop.com.vn` (consumer news rewrite), `toponseek.com`, `gimasys.com`, `kienthuc247.com`, `base.vn`, `thegioididong.com` and `dienmayxanh.com` (AI Agent adoption listicles with no security scope), `ultralytics.com` glossary (English glossary with a Vietnamese label).

### 2.2 Ten-page matrix

Sample: 10 distinct organic pages surfaced for the target intent across the queries above. Sample date 2026-09-25, locale vi-VN. Snippet-only entries are marked; all others were opened and their heading structure read.

| # | Page | Intent/format | Coverage and evidence | Useful strength | Gap/opportunity |
|---|------|---------------|-----------------------|-----------------|-----------------|
| 1 | goonnguyen.substack.com, "Prompt Injection trong Agent Skills", 13/02/2026 | Practitioner blog post, case-study heavy | OWASP LLM01 rank; direct vs indirect; the "Attacker Moves Second" paper result that 12 defenses were bypassed above 90% under adaptive attack; Cato Networks ransomware case through a Claude Skill; Meta "Agents Rule of Two"; the six design patterns paper | Real incidents and an architectural framing ("trust boundaries", not "write a better prompt") | Assumes a coding-agent user (Cursor, Skills, `--dangerously-skip-permissions`); no on-ramp for a non-tech reader and no business scene |
| 2 | kaspersky.com.vn, "Prompt injection là gì", published 02/03/2026, updated 30/03/2026 | Vendor explainer for end users | What it is; why the model cannot separate developer instructions from user input; direct, indirect and stored types; hidden-text tricks; Bing Chat "Sydney", hidden CV text, ChatGPT Atlas case; consumer prevention list; FAQ | Closest to the confirmed beginner audience; names the root cause in one sentence; sources OWASP and Simon Willison | Consumer tool lens only: limit "AI access" stays abstract, nothing about tool permission, sandbox, or MCP as a connection layer |
| 3 | iahn.fpt.edu.vn, "Tấn công Prompt Injection vào các Mô hình Ngôn ngữ Lớn" | Academic lab write-up | Nine prompt-injection classes including RAG poisoning, multi-chain injection, and MCP tool poisoning/shadowing; defense survey | Only Vietnamese page in the sample that names MCP tool poisoning as its own attack class | Written for practitioners; taxonomies come before any picture of what the reader controls |
| 4 | essvn.vn, "NCSC cảnh báo: không thể ngăn chặn hoàn toàn tấn công prompt injection" | Security vendor news repost | Agency warning that prompt injection cannot be fully blocked; shift to impact mitigation | Authoritative signal and freshness; gives the "cannot be fully prevented" framing a public-sector source | News brief. No method, no checklist, nothing a shop owner can act on |
| 5 | asiccybersecurity.vn, "Prompt Injection là gì? Rủi ro bảo mật AI mà doanh nghiệp không thể bỏ qua" | Vendor B2B explainer | What it is; how an attack runs; "how should a business approach AI security" | Business framing, Vietnamese vocabulary for risk | Lead-in to SOC/Zero Trust services; access advice stays generic; no permission model |
| 6 | microsoft.com/vi-vn, "Cẩm nang của Microsoft về bảo mật cho doanh nghiệp ứng dụng AI" | Localized enterprise guide | Three top AI security risks (data oversharing, new attack surface, compliance); agentic AI risks: hallucination, overreliance, new attack vectors, accountability; staged adoption | Vendor-authoritative, strong on governance and accountability | CISO register, long, no beginner scene; answers "who owns this" rather than "what do I switch on or off" |
| 7 | cyberjutsu.io, "Prompt Injection: kỹ thuật tấn công AI" | Training-academy article | Six injection families from direct jailbreak to tool-use injection, with a CTF walkthrough | Shows the jump from text output to tool action better than most | Red-team/CTF framing; attacks without a mitigation model a non-tech reader can use |
| 8 | hoccodeai.com, "Prompt Injection là gì" | Glossary entry | One definition plus related terms | Fast definition, Vietnamese label | Thin. No agent context, no evidence, no next step |
| 9 | evvolabs.vn, prompt-injection article for a product called PromptDome | Vendor article | "Prompt injection is not malware"; layered defense argument; why perimeter tools miss it | Clear statement that classic perimeter defenses do not apply | Product-first; the argument ends at a purchase |
| 10 | cafedev.vn, "Triển khai LLMs một cách an toàn với OWASP Top 10" | Translated checklist | OWASP **web application** Top 10 (auth, XSS, CSRF, XXE, deserialization) applied to "LLM deployment" | Vietnamese phrasing for security controls | Wrong OWASP list: explains web-app controls instead of LLM01/LLM06, so a reader who searches "OWASP bảo mật AI" lands on the wrong document |

### 2.3 Synthesis

- Primary intent: hiểu bảo mật cho AI Agent là gì và cái gì thực sự cần chốt trước khi trao quyền. Secondary intents: nhận diện prompt injection, biết cách giới hạn thiệt hại, và biết MCP/chuẩn kết nối công cụ đóng góp rủi ro gì.
- Dominant content type: giải thích dài, phần lớn neo vào prompt injection như mối đe dọa số một, phần còn lại hoặc là tin cảnh báo hoặc là bài bán giải pháp.
- Job-to-be-done: ra được một quyết định cụ thể (cấp quyền gì, cho chạy ở đâu, có cần người duyệt không) mà không phải đọc tài liệu bảo mật.
- Recurring entities and questions: prompt injection (direct/indirect/stored), jailbreak, OWASP LLM Top 10, quyền của tool, sandbox, MCP, human approval, quyền tối thiểu, log/audit. Câu hỏi lặp lại nhiều nhất: "chặn được hoàn toàn chưa", "khác gì jailbreak", "người dùng thường có bị ảnh hưởng không".
- Freshness: high. MCP spec version 2026-07-28, OWASP 2025 list, NSA MCP guidance 20/05/2026. Any MCP, OWASP or vendor-policy claim must be re-opened right before final review, and the bài nên giữ ngày cập nhật khi có thay đổi thật.
- Gaps this site can fill: (1) một bài tiếng Việt cho người không kỹ thuật, đặt câu hỏi "bạn đang cấp cái gì" thay vì "kẻ tấn công làm gì"; (2) gom bốn ranh giới vào một khung duy nhất thay vì tách thành bốn bài rời; (3) ví dụ xuyên suốt duy nhất (agent hoàn tiền) để cùng một cảnh đi từ đầu tới cuối; (4) nói thẳng giới hạn: không có cách chặn hoàn hảo, nên phần lớn việc là giảm thiệt hại; (5) nguồn sơ cấp đặt cạnh claim (OWASP, spec MCP, NSA, OpenAI) mà không biến bài thành danh sách tài liệu.
- Differentiator, một câu: bài này trả lời "tôi đang cấp cái gì" bằng bốn câu hỏi ra quyết định, kèm một ví dụ duy nhất đi suốt bài, thay vì liệt kê kỹ thuật tấn công như phần còn lại của SERP.
- What this packet will not copy from competitors: their section order, their depth for practitioners, their case-study lists, their product pitches, and their use of English security jargon without a Vietnamese on-ramp.
- AEO/GEO actions mapped: mỗi câu hỏi trọng yếu có đúng một H2/H3 sở hữu, câu trả lời trực tiếp nằm ở đầu mục; entity giữ một dạng duy nhất; nguồn sơ cấp đặt cạnh claim; không thêm FAQ cho máy đọc, chỉ thêm cho câu hỏi thật còn lại.

### 2.4 SERP so với độc giả đã chốt

SERP tiếng Việt cho chủ đề này nghiêng về hai nhóm: dân bảo mật/red team (goonnguyen, cyberjutsu, iahn.fpt.edu.vn) và nhà cung cấp giải pháp cho doanh nghiệp (ASIC, Microsoft, Evvo, ESS). Độc giả đã chốt là non-tech beginner. Đây là lệch pha thật, và skill yêu cầu nêu ra trước khi dựng outline.

Cách xử lý: độc giả đã được owner chốt làm default của site, nên đây là bên được chọn. Hệ quả bắt buộc cho outline và bản nháp: không sao chép độ sâu kỹ thuật, không dùng CVE, không dùng tên paper hay tên framework làm điểm tựa, không mở bài bằng taxonomy. Bài thay vào đó dùng một cảnh cụ thể, bốn câu hỏi dạng ra quyết định, và chỉ giữ những thuật ngữ có trong lexicon kèm gloss một lần.

## 3. Outline và joints map

### 3.1 Metadata đề xuất

- Title: `Bảo mật cho AI Agent: bốn ranh giới trước khi cấp quyền thật` (60 ký tự).
- Description: `AI Agent tự gọi tool và tự hành động. Bảo mật cho AI Agent là chốt bốn ranh giới trước khi bạn cấp quyền thật cho nó.` (117 ký tự).
- Slug `security-cho-ai-agent`; filename dự kiến `src/content/blog/ai/2026-09-25-security-cho-ai-agent.md`; route `/ai/security-cho-ai-agent`.
- Category `AI`. Tags `[ai-agent, ai-security, prompt-injection, sandbox, mcp]`. `lang: vi`, `author: nguyennlt`, `draft: true`, `featured: false`, `pubDatetime: 2026-09-25T00:00:00.000Z`. Không `ogImage` (giữ fallback của site), không thêm field ngoài schema.
- Route collision, ghi lại để owner quyết: route `/ai/security-cho-ai-agent` hiện đã có bài live cùng slug. [INFERENCE] Bản này là bản viết lại của route đó, nên file live bị thay trong cùng PR, không tạo route thứ hai. Nếu owner muốn bài mới song song thì phải đổi slug, ví dụ `security-cho-ai-agent-bon-ranh-gioi`.
- Target length: 1.800 tới 2.000 chữ cho toàn bài. Số ảnh: `min = round(1900 / 600) = 3`; `target = max(3, round(1900 / 550)) = 3`. Vậy ba visual: một ảnh đại diện và hai explainer.

### 3.2 Hierarchy và joints

| # | Heading | Nhiệm vụ |
|---|---------|----------|
| mở | `> **Trả lời nhanh:**` + 3 đoạn sapo + ảnh đại diện | Trả lời thẳng, dựng hình, giá của sự nhầm, hợp đồng đi tiếp |
| H2-1 | Bảo mật cho AI Agent khác gì bảo mật phần mềm thường? | Vì sao agent đổi câu hỏi: thiệt hại đo bằng quyền, và chỉ dẫn lẫn dữ liệu đi chung một kênh |
| H2-2 | Vì sao prompt injection là chỗ dễ bị lợi dụng nhất? | Hai cửa vào, và vì sao dặn dò bằng lời không thay được kiến trúc |
| H2-3 | Tool permission: agent được phép làm gì? | Cấp quyền theo việc, nguyên tắc quyền tối thiểu, human-in-the-loop cho việc quan trọng |
| H2-4 | Sandbox: chỗ agent được phép chạy | Giới hạn file, lệnh, mạng; vì sao sandbox không phải bản sao của môi trường thật |
| H2-5 | MCP thêm tầng rủi ro nào? | MCP là chuẩn kết nối, không tự ép bảo mật; consent, token, provenance, tool poisoning |
| H2-6 | Câu hỏi thường gặp | Ba câu còn lại của người mới, không lặp `Trả lời nhanh` |
| H2-7 | Việc nên làm tiếp theo | Chốt TOFU: bốn câu hỏi trước khi cấp quyền, cộng link nội bộ |

Joints map, mỗi H2 sau là câu người đọc hỏi tiếp sau câu trả lời trước:

- H2-1 → H2-2: agent tự quyết bước tiếp theo, và chỉ dẫn lẫn dữ liệu không được dán nhãn tin cậy → vậy kẻ xấu vào bằng đường nào?
- H2-2 → H2-3: injection không chặn được 100 phần trăm, nên phần còn lại là giảm thiệt hại → giới hạn đó bắt đầu ở quyền của tool.
- H2-3 → H2-4: quyền đã thu về mức tối thiểu theo việc → nếu agent vẫn sai thì nó được chạy ở đâu và chạm được vào gì.
- H2-4 → H2-5: sandbox giới hạn file, lệnh và mạng của chính agent → còn đường kết nối ra công cụ bên ngoài thì sao.
- H2-5 → H2-6: MCP là chuẩn kết nối, tự nó không ép bảo mật → người đọc còn vài câu hỏi vặt trước khi cấp quyền.
- H2-6 → H2-7: các câu hỏi vặt đã trả lời → giờ chốt việc nên làm.
- Swap test: H2-2 và H2-3 không đổi chỗ được (biết vì sao phải giả định có chỉ dẫn lạ mới hiểu vì sao quyền phải tối thiểu); H2-4 và H2-5 không đổi chỗ được (sandbox thuộc chính agent vừa cấp quyền, MCP là lớp kết nối ngoài cùng); H2-6 phải đứng trước H2-7 theo luật đóng bài.

Grouping criterion cho mỗi H2 có H3:

- H2-2: hai H3 tách đúng hai câu hỏi, một về cửa vào (ai nhét chỉ dẫn, nhét ở đâu), một về giới hạn của cách chặn bằng lời.
- H2-3: hai H3 tách cách nghĩ (cấp quyền theo việc) khỏi cách áp vào chính agent hoàn tiền trong ví dụ xuyên suốt.
- H2-6: bridge nói ba câu dưới đây là ba câu mình gặp nhiều nhất khi giải thích phần trên, trả lời gọn để không phải đọc lại.

Last H2 (H2-7): đóng đúng việc TOFU, tức người đọc biết cần xem gì tiếp và tự trả lời được bốn câu hỏi trước khi cấp quyền. Không lặp `Trả lời nhanh`, không CTA bán, không `Kết luận` máy móc. FAQ nằm trước, không phải H2 cuối.

### 3.3 Running example

Scene: một AI Agent tự xử lý yêu cầu hoàn tiền cho khách của một shop online. Đây là ví dụ minh họa do owner chốt, luôn được dán nhãn `Ví dụ minh họa` và không được kể như trải nghiệm của tác giả. Đường đi: callout (nêu tên scene), sapo đoạn 2 (kể scene, có câu dựng hình trước), H2-1 (so hai bộ quyền), H2-3 (áp nguyên tắc quyền tối thiểu), H2-4 (chạy ở đâu), H2-5 (nếu nối MCP thì thêm cửa nào), caption và alt của visual. Không đổi scene giữa bài.

### 3.4 Cửa vào của sapo

Door đã chọn: **failure the reader can see** (làm cái gãy hiện ra trước). Lý do: bài đã có ví dụ xuyên suốt, nên mở trên chính cảnh đó và hậu quả của nó, không dựng ẩn dụ mới. Ba job của sapo đi qua cửa này: hình dung (cửa sổ chat gọn gàng, phía sau là một cú bấm vào hệ thống thật), giá của sự nhầm (đoạn 2, có câu dựng hình trước và nhãn `Ví dụ minh họa`), hợp đồng đi tiếp (đoạn 3, giữ nguyên hình đó và chốt bốn câu hỏi trước khi cấp quyền, kết bằng lời mời `Cùng mình tìm hiểu nhé`).

Không dùng: ẩn dụ cái tủ, lời chào, giới thiệu hồ sơ, `Phần dưới sẽ`, `trong bài này bạn sẽ`, câu thông báo độc giả (`Mình viết cho người không làm kỹ thuật`), và không thêm đoạn sapo thứ tư.

## 4. Writing packet (phần dùng cho lượt viết này)

Bản nháp trong lượt này chỉ gồm mở bài và H2-1, nhưng packet đầy đủ đã dựng cho cả bài theo yêu cầu của skill.

### 4.1 Terminology map

Kết quả `node scripts/terminology.mjs packet` (chạy trong root cũ), dán nguyên:

```text
## Terminology map (from data/editorial-terminology.json)

Keep English (do not translate):
- AI Agent. Beginner: AI Agent, AI Agent, tức chương trình dùng model để tự chọn bước và gọi tool hướng tới một mục tiêu
- prompt injection.
- sandbox. Do not write hộp cát.
- tool.
- MCP. First use: MCP (Model Context Protocol). Then only MCP.
- secrets. Do not write bí mật.

Keep English, gloss once:
- tool permission (quyền dùng tool). Then only tool permission.
- tool poisoning (gài chỉ dẫn độc hại vào mô tả hoặc kết quả của tool). Then only tool poisoning.
- human-in-the-loop (có người duyệt trong vòng lặp). Then only human-in-the-loop.
- guardrail (hàng rào an toàn). Then only guardrail.

Vietnamese working term:
- nguyên tắc quyền tối thiểu (least privilege). Then only nguyên tắc quyền tối thiểu.

Unmatched (classify with vietnamese-terminology.md, then add to the lexicon):
- (none)
```

Thuật ngữ chưa có trong lexicon, tự phân loại bằng câu hỏi quyết định (không ghi vào repo, vì lượt này chỉ được ghi trong `/tmp`):

- `security` → nhóm 3, working term tiếng Việt `bảo mật`. Q1 có từ ổn định, Q2 không phải false friend. Đề xuất thêm vào lexicon: id `security-ai`, bucket `vietnamese-working`, working term `bảo mật`, domain `AI`.
- `excessive agency` → nhóm 2, giữ English, gloss một lần `quyền hành động quá rộng`. Đây là tên nhóm rủi ro của OWASP, dịch hết sẽ mất tham chiếu. Đề xuất thêm: id `excessive-agency`, bucket `keep-english-gloss-once`.
- `log` (dùng trong bản nháp) → viết `nhật ký`, không cần thêm lexicon.
- `credential` → tránh, viết `quyền truy cập`.
- Không dùng `LLM` mà không mở một lần: bản nháp viết `LLM (Large Language Model)` ở lần đầu.
- `prompt injection` là keep-english theo lexicon, nhưng độc giả là người mới nên lần đầu xuất hiện trong thân bài có thêm một mệnh đề giải thích: "tức việc có người nhét chỉ dẫn độc hại vào nội dung mà agent đọc". Sau đó chỉ dùng lại đúng cụm `prompt injection`.
- Giữ một dạng duy nhất cho mỗi khái niệm trong cả bài: `AI Agent`, `tool`, `sandbox`, `prompt injection`, `tool permission`, `MCP`, `bảo mật`, `nguyên tắc quyền tối thiểu`.

### 4.2 Punctuation and style constraints

Theo `references/vietnamese-punctuation.md`: không gạch dài `—` trong câu văn tiếng Việt; `–` chỉ cho tên ghép, khoảng số, hoặc một câu chêm hiếm; `-` không có khoảng trắng trong phiên âm và ngày rút gọn; list dùng `- ` và viết hoa chữ đầu; dấu `;` cho hai mệnh đề song song; không ghép dấu phẩy với `thì` hoặc `và`, không mở câu bằng `Và`; ngoặc kép chỉ cho lời trích nguyên văn hoặc tên tác phẩm; `/` chỉ cho lựa chọn ngắn, ngày rút gọn, phân số, đường dẫn; không `•`.

Cách viết: mở bằng đáp án, câu ngắn, động từ cụ thể, không khẩu hiệu, không `!` trong tiêu đề hay thân bài, không emoji, không phóng đại, không số liệu bịa, không kể trải nghiệm không có.

### 4.3 Links

Internal links hợp lệ (đã đối chiếu file live và cách site sinh route: loader `glob` trong `src/content.config.ts` gọi `stripDatePrefix` khi tạo id, `src/pages/[category]/[slug].astro` chỉ dựng route cho bài `draft: false`, nên route là `/ai/<slug-bỏ-tiền-tố-ngày>`):

- Dùng trong bản nháp: `/ai/ai-agent-khac-chatbot-o-diem-nao` (bài live `2026-08-14`, draft false).
- Dự kiến cho phần chưa viết: `/ai/harness-engineering-la-gi`, `/ai/agent-loop-la-gi`, `/ai/memory-trong-ai-agent-context-window`, `/ai/vi-sao-ai-agent-can-platform-thay-vi-prompt`, `/ai/goclaw-la-gi`.
- Không link tới bài `draft: true` (ba bài sample), không link tới bài bị redirect hay không tồn tại.

Reverse links còn nợ (bài mới phải được link ngược từ các bài chị em, mỗi bài một câu ngữ cảnh, ghi lại vì lượt này chỉ đọc):

- `2026-08-14-ai-agent-khac-chatbot-o-diem-nao.md`, ở đoạn nói agent có quyền hành động.
- `2026-08-17-harness-engineering-la-gi.md`, ở đoạn nói harness quyết định tool và điểm dừng.
- `2026-08-04-vi-sao-ai-agent-can-platform-thay-vi-prompt.md`, ở đoạn platform kiểm soát rủi ro.
- Không ép reverse link từ bài không liên quan. Nếu file chị em đang trong một đợt viết lại khác, ghi nợ link thay vì trộn vào.

External sources đặt cạnh claim: OWASP Top 10 for LLM Applications 2025 (canonical), LLM01 và LLM06 (canonical), spec Security Best Practices của MCP, blog Security của Google về indirect prompt injection, trang OpenAI về prompt injection, tài liệu NSA về MCP khi claim MCP được viết.

### 4.4 VisualBrief ban đầu

| ID | Section | Reader need | Role | Ground truth | Evidence | Prohibited | Placement |
|----|---------|-------------|------|--------------|----------|------------|-----------|
| security-agent-overview-01 | Sau sapo, trước H2-1 | Thấy cả bài gồm bốn ranh giới nào | summarize | Bốn ranh giới: dữ liệu đi vào, quyền của tool, sandbox, MCP | OWASP LLM01/LLM06; spec MCP | Không vẽ UI giả, không số liệu, không logo vendor | Sau sapo, trước H2-1, đúng một ảnh ở khe này |
| security-agent-same-channel-02 | H2-1, sau đoạn trả lời mở đầu | Hiểu vì sao chỉ dẫn và dữ liệu không tách được, và vì sao thiệt hại phụ thuộc bộ quyền | explain | Chỉ dẫn của người viết và dữ liệu agent đọc về cùng một khe văn bản; bộ quyền của tool là van giới hạn thiệt hại | OWASP LLM01; OpenAI | Không bịa log, không bịa dashboard, không thêm nhãn kỹ thuật chưa gloss | Sau đoạn mở đầu của H2-1 |
| security-agent-sandbox-03 | H2-4 | Thấy sandbox giới hạn ba thứ gì | explain | Sandbox giới hạn file, lệnh và mạng của agent | spec MCP (local server, sandbox); OpenAI (sandbox khi agent chạy code) | Không vẽ môi trường thật của độc giả, không CVE, không logo | Sau đoạn trả lời mở đầu của H2-4 |

Style handoff để lại cho bước visual: bài là terminology/system explainer, nên cần một `styleVariant` duy nhất cho cả bài và một layout theo loại thông tin (map cho ảnh đại diện, two-band cho ảnh 02, three-band cho ảnh 03). Ba variant của catalog, phân tích và đề xuất:

- `whiteboard-doodle`: hợp với bài kỹ thuật, nhiều nhãn, độc giả đã quen sơ đồ. Với bài này thì hơi khô và dễ thành bảng vẽ tay khó đọc trên mobile.
- `colorful-learning-poster`: hợp bài giải thích cho người mới, cần nhãn tiếng Việt ngắn và thứ tự đọc rõ. Khớp với độc giả non-tech beginner và với ảnh đại diện dạng map bốn ranh giới.
- `conceptual-metaphor-sketch`: hợp bài mở bằng ẩn dụ. Bài này mở bằng một cảnh cụ thể (agent hoàn tiền) chứ không phải ẩn dụ, nên variant này không cộng thêm gì.

Đề xuất: `colorful-learning-poster`, dùng cho cả ba visual, không trộn variant. Đây là đề xuất để bước visual chốt, không phải quyết định cuối; lượt này không gọi `blog-visuals`, không tạo ảnh, chỉ đặt placeholder `<!-- IMAGE: ... -->` đúng chỗ.

## 5. Claim → source map

Đã mở và đọc nguồn ngày 2026-09-25. Trạng thái nói về claim trong phần đã viết.

| # | Claim trong bản nháp | Nguồn | Trạng thái |
|---|----------------------|-------|-----------|
| 1 | OWASP xếp prompt injection ở vị trí số một trong Top 10 rủi ro cho ứng dụng LLM năm 2025, mã LLM01:2025 | Tiêu đề `LLM01:2025 Prompt Injection` trong `2_0_vulns/LLM01_PromptInjection.md` (repo OWASP), trang resource OWASP Top 10 for LLM Applications 2025 (công bố 17/11/2024) | verified. Số thứ tự đến từ chính mã LLM01 của OWASP |
| 2 | OWASP nói chưa có cách chặn nào là chắc chắn | LLM01, nguyên văn: "it is unclear if there are fool-proof methods of prevention for prompt injection" | verified (diễn giải) |
| 3 | OWASP khuyên tách nội dung bên ngoài ra và đánh dấu rõ phần không đáng tin | LLM01, cách giảm thiểu 6: "Segregate and identify external content", "separate and clearly denote untrusted content" | verified (diễn giải) |
| 4 | OWASP gọi nhóm rủi ro đó là excessive agency, ba nguyên nhân gốc gồm quá nhiều tool, quá nhiều quyền, quá nhiều tự chủ | LLM06, nguyên văn: "The root cause of Excessive Agency is typically one or more of: excessive functionality; excessive permissions; excessive autonomy" | verified. Gloss tiếng Việt `quyền hành động quá rộng` là của bài |
| 5 | OpenAI khuyên chỉ cấp cho agent đúng dữ liệu và quyền truy cập mà việc đó cần | OpenAI, "Understanding prompt injections", nguyên văn: "limit an agent's access to only the sensitive data or credentials it needs to complete the task" | verified (diễn giải) |
| 6 | agent có tool và có quyền hành động | Bài live nội bộ `/ai/ai-agent-khac-chatbot-o-diem-nao` | verified (link nội bộ) |
| 7 | Cảnh agent hoàn tiền | Ví dụ minh họa do owner chốt | Không phải claim về thế giới, luôn có nhãn minh họa, không có trải nghiệm tác giả |

Nguồn đã thu thập cho phần chưa viết, chưa dùng ở lượt này: blog Security của Google (indirect prompt injection nằm trong email, tài liệu, lời mời lịch; cách giảm thiểu phân tầng), spec Security Best Practices của MCP (per-client consent, xác thực redirect URI, token passthrough, sandbox server local), tài liệu NSA về MCP (20/05/2026: hành động tự động không kiểm soát, thiếu sàng lọc đầu vào, lan truyền tác vụ không xác thực, session hijacking; quyền tối thiểu theo từng hành động), NIST AI 100-2 E2025 (DOI 10.6028/NIST.AI.100-2e2025, 24/03/2025) làm nguồn phân loại cho prompt injection, và `data/editorial-terminology.json` cho `tool poisoning`.

## 6. Deviations from defaults and reasons

1. SERP mẫu không lấy được cho đúng cụm từ khóa tiếng Anh-pha-tiếng-Việt. Dùng các biến thể tiếng Việt và ghi lại giới hạn thay vì giả vờ có một bảng xếp hạng.
2. Tiêu đề và description dùng `bảo mật` chứ không dùng nguyên chuỗi `security`. Lý do: câu hỏi quyết định cho ra working term tiếng Việt, và `bảo mật cho AI Agent` là cách người Việt gõ. Ý định tìm kiếm của cụm gốc vẫn được phục vụ; nếu owner muốn bám đúng chuỗi tiếng Anh thì đổi description, không đổi cả bài.
3. Placeholder ảnh giữ đúng dạng `<!-- IMAGE: <visual-id> — <one line> -->` theo yêu cầu phase 5, nên còn hai tín hiệu gạch dài trong báo cáo analyzer. Hai tín hiệu đó nằm trong comment, không nằm trong câu văn; khi bước visual thay comment bằng ảnh thật thì hết.
4. Comment ảnh đại diện được dán liền dưới đoạn sapo cuối, không có dòng trống, để analyzer đếm đúng ba đoạn sapo. Khi ảnh thật vào chỗ, comment biến thành block ảnh và dòng trống được thêm lại.
5. Trải nghiệm thật: không. Không thêm italic tin cậy dưới sapo, không thêm marker `[CẦN NGUYÊN BỔ SUNG]`, vì không claim nào trong phần đã viết phụ thuộc vào trải nghiệm của Nguyên. Nếu Nguyên có ca thật về agent bị lạm quyền thì marker thuộc H2-3, chỗ bài sẽ dễ bị đọc như chuyện tác giả từng gặp.
6. Không gọi `blog-visuals`, không audit, không tạo ảnh, không đổi `draft`. Đây là phạm vi phase 5, khác với pipeline đầy đủ ở bước 6 tới 9 của skill.
7. Ba thuật ngữ chưa có trong lexicon được phân loại trong packet nhưng không ghi vào `data/editorial-terminology.json`, vì root cũ chỉ được đọc trong lượt này.
8. Đụng route với bài live cùng slug; đã ghi ở mục 3.1 để owner quyết thay thế hay đổi slug.

## 7. Verification output

`node .agents/skills/blog-audit/scripts/analyze-article.mjs /tmp/loosen-phase5/security-opening/old/draft.md` sau khi sửa:

```text
# Article structure report

- Candidate: /tmp/loosen-phase5/security-opening/old/draft.md
- Words: 835
- Paragraphs: 10 (longest: 109 words)
- Headings: H1=0, H2=1, H3=0, H4=0, H5=0, H6=0
- Images: 0 (missing alt: 0; density min 1, target 2)
- Links: internal=1, external=3
- Table rows: 0; list items: 3
- Dash punctuation: em=2, en=0, spaced hyphen-as-dash=0
- Quote punctuation: spans=0, short labels=0, unpaired=false, mixed styles=false
- List punctuation: hyphen=3, asterisk=0, plus=0, typographic markers=0, em dash in items=0, bold-label em dash=0, lowercase start=0, bullet chars=0
- Sentence punctuation: semicolon=1, question=1, exclamation=2, ellipsis=0, spaced slash=0, slash-stack=0, , thì=0, , và=0, . Và=0
- Terminology: false-friend glosses=0, repeated gloss pairs=0
- Voice proxies: writer=mình (2), reader=bạn (12), company theater=0, brand CTA=0, unglossed initialisms=0. Humor is not scored.
- Opening quick summary: present; sapo paragraphs=3; sapo invitation close=yes
- H2-to-H3 bridges missing: none
- Image placement issues: none
- Last H2: Bảo mật cho AI Agent khác gì bảo mật phần mềm thường?
- FAQ H2: none
- Title characters: 60
- Description characters: 117

## Review signals

- Em dash (—) detected 2 time(s) in Vietnamese prose

## Dash punctuation excerpts

- em dash: é. <!-- IMAGE: security-agent-overview-01 — ảnh đại diện, sơ đồ bốn ranh giới của mộ
- em dash: !-- IMAGE: security-agent-same-channel-02 — explainer, hai loại văn bản (chỉ dẫn của

## Exclamation excerpts

- ối ra bên ngoài. Cùng mình tìm hiểu nhé. <!-- IMAGE: security-agent-overview-01 — ản
- ): agent có tool và có quyền hành động. <!-- IMAGE: security-agent-same-channel-02
```

Ghi chú về báo cáo trên:

- Bản paste ở trên là nguyên văn output của script sau khi đã sửa cảnh báo.
- Tín hiệu gạch dài duy nhất còn lại đến từ hai comment placeholder ảnh, đúng dạng mà phase 5 quy định. Comment không phải câu văn, và văn bản gốc của bài không có `—`. Khi bước visual thay comment bằng ảnh thật thì tín hiệu này hết.
- `Words: 835` là số analyzer đếm cho phần đã viết, gồm cả callout và H2-1. Số từ từ sau callout tới hết file là 909 theo `wc -w`.
- `density min 1, target 2` là mật độ ảnh tính trên riêng phần đã viết này, không phải con số của cả bài. Cả bài dài 1.800 tới 2.000 chữ nên min là 3, target là 3, đúng ba VisualBrief ở mục 4.4.
- `longest: 109 words` là đoạn trả lời mở đầu của H2-1. Bài live cùng chủ đề trên site có đoạn dài nhất 124 tới 137 từ và trung vị khoảng 55 từ, nên 109 nằm trong nhịp của site.
- `Images: 0` vì bản nháp chỉ có placeholder comment, đúng phạm vi phase 5.
- Đoạn sapo cuối được đếm chung với comment ảnh đại diện vì comment dán liền không có dòng trống. Cách đặt đó giữ cho bộ đếm đọc đúng ba đoạn sapo; khi ảnh thật vào chỗ, comment biến thành block ảnh và dòng trống được thêm lại.
- Số câu mỗi đoạn sapo: đoạn 1 bốn câu, đoạn 2 bốn câu, đoạn 3 bốn câu, nằm trong khoảng 2 tới 4 câu mà skill cho phép.
- Các tín hiệu khác đều sạch: ba đoạn sapo, có lời mời kết sapo, không `, thì`, không `, và`, không `. Và`, không gloss sai bạn giả, không initialism thiếu mở một lần, không lỗi đặt ảnh.

`node scripts/terminology.mjs check /tmp/loosen-phase5/security-opening/old/draft.md` sau khi sửa:

```text
## Lexicon hits in article

- agency [keep-english] do not use: đại lý, đặc vụ
- agent [keep-english] do not use: đặc vụ, đại lý
- AI Agent [keep-english]
- chatbot [keep-english]
- nguyên tắc quyền tối thiểu [vietnamese-working]
- LLM [keep-english] first use: LLM (Large Language Model)
- MCP [keep-english] first use: MCP (Model Context Protocol)
- model [keep-english] do not use: mô hình
- prompt [keep-english] do not use: lời nhắc
- prompt injection [keep-english]
- sandbox [keep-english] do not use: hộp cát
- tool [keep-english]

## False-friend glosses

- (none)

## Missing English expansions

- (none)
```

Hai việc đã sửa theo cảnh báo máy: mở một lần cho `LLM (Large Language Model)`, và bỏ toàn bộ dấu phẩy đứng trước `và` trong câu. Một việc đã sửa vì đúng luật của skill chứ không phải vì cảnh báo: lời mời kết sapo đổi thành `Cùng mình tìm hiểu nhé` sau khi câu trước đã nêu rõ việc bài này chốt.
