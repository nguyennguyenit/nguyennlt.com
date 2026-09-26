# Research + plan — `security-opening` (arm: NEW)

- Skill root followed: `/Users/plateau/Project/worktrees/nguyennlt.com-loosen-blog-skills/.agents/skills/blog-write/`
- Draft file: `/tmp/loosen-phase5/security-opening/new/draft.md` (opening + first H2 only, per the brief)
- cwd for every repo command: the NEW root above
- Research date: 2026-09-25 · Locale: vi-VN (Google, no signed-in/personalized state; ads excluded)
- Learning log `data/editorial-learnings.jsonl`: **empty** (0 entries) → no `accepted` lessons to apply
- Not read, per the brief: `src/content/blog/ai/2026-08-26-security-cho-ai-agent.md` and its plans/reports. Its frontmatter appeared in a directory-wide `head` sweep; no content used.

---

## 1. Brief card (checkpoint 1 — owner answered `ok`)

```text
Độc giả: non-tech user, trình độ beginner (defaultAudience trong src/content/pages/author-identity.yaml) / lệch default: không — lý do: chủ đề bảo mật agent được viết cho người dùng chủ đề, không mặc định biết stack
Giọng + xưng hô: dễ hiểu, chân thành, mộc mạc, giản dị, hài hước có chút tự trào / mình–bạn
Tầng phễu: TOFU — mới biết vấn đề — lý do: bài giải thích "security cho AI agent là gì", không so sánh và không chọn sản phẩm
Rủi ro chủ đề: thường (theo chủ nhà) — lý do: không phải YMYL; ghi chú: mục Topic risk của skill nêu "security practices for agents" như một ví dụ YMYL khả dụng, nên bài vẫn giữ nguồn gốc bên cạnh mọi claim hệ quả và không hứa kết quả
Ví dụ xuyên suốt: một AI agent xử lý yêu cầu hoàn tiền cho khách của một shop online (chủ nhà chốt) — bài nhiều thuật ngữ nên cần một cảnh xuyên suốt
Trải nghiệm thật: không — không có ca thật, cảnh shop là minh họa, không viết như trải nghiệm của tác giả
Model viết bài: model đang chạy (tự viết từ writing packet; không gọi CLI/model ngoài)
Bạn chốt giúp: ok, hoặc sửa từng dòng.
```

Hard stops checked: identity file present with all required fields (author/byline, current role, relationships, manner, xưng hô, `defaultAudience`, humour, opening rule, save path) → no stop. SERP audience does not conflict with the confirmed audience (§3). First-hand `không` → no detail needed. No `YMYL` line awaiting a reply (owner answered `thường`).

AEO/GEO applicability (recorded with reason):

- **AEO: HIGH** — definition + explanation + mechanism + genuine leftover questions; answer-first sections are the natural format here.
- **GEO: HIGH** — evidence-led informational content with primary sources (OWASP, Meta, MCP spec, OpenAI, Willison) that a generative system can retrieve and cite; one working term per concept, claim-sized passages, sources beside consequential claims.

---

## 2. Research: queries, sources, access limits

Queries run (2026-09-25, vi-VN + en for primary sources):

1. `security cho AI agent bảo mật AI agent prompt injection`
2. `bảo mật AI agent là gì rủi ro cấp quyền cho agent`
3. `"AI agent" bảo mật prompt injection tiếng Việt hướng dẫn`
4. `OWASP Top 10 for LLM Applications 2025 prompt injection LLM01`
5. `OWASP Top 10 LLM 2025 LLM06 Excessive Agency list of ten risks names`
6. `Simon Willison lethal trifecta prompt injection AI agents`
7. `"Rule of Two" agents prompt injection Meta paper 2025 three properties`
8. `Model Context Protocol specification security best practices confused deputy token passthrough`
9. `Invariant Labs GitHub MCP server exploited private repo tool poisoning April 2025`
10. `EchoLeak CVE-2025-32711 Microsoft 365 Copilot prompt injection Aim Security`
11. `Anthropic Model Context Protocol announcement November 2024 open standard spec version 2025-06-18`

Access limits / substitutions recorded:

- `https://genai.owasp.org/llmrisk/llm01-prompt-injection/` returns **403** to non-browser fetchers (both the read tool and `curl`). Content verified through the OWASP project's own source file instead: `raw.githubusercontent.com/OWASP/www-project-top-10-for-large-language-model-applications/main/2_0_vulns/LLM01_PromptInjection.md` and `.../LLM06_ExcessiveAgency.md`. The project page `https://owasp.org/www-project-top-10-for-large-language-model-applications/` returns 200 and is the citation used in the draft.
- `https://owasp.org/.../2_0_vulns/LLM06_ExcessiveAgency.html` → 404 (no such rendering); use the project page or the raw markdown.
- `https://owasp.org/www-project-mcp-top-10/2025/MCP03-2025–Tool-Poisoning` → 404 (en-dash path did not resolve). **MCP Top 10 claim is not used** in the draft until re-verified.
- `https://openai.com/index/designing-agents-to-resist-prompt-injection/` blocks `curl` (403) but serves a reader fine; page read in full (published 2026-03-11).
- `thanhnien.vn` article carries a "chọn nguồn ưu tiên" interstitial; content below it was readable.
- EchoLeak (CVE-2025-32711, CVSS 9.3, zero-click, server-side patch June 2025) verified only through secondary write-ups (arXiv 2509.10540 and vendor posts), **not** through a Microsoft advisory; treated as "not yet primary-verified" and kept out of the draft's first sections.
- `MCP spec version pins`: docs currently serve the `2026-07-28` revision; the June-2025 `2025-06-18` revision introduced the security-best-practices page. Version-specific wording avoided in prose.

Primary/authoritative sources read (not just snippets):

| Source | URL | Verified |
|---|---|---|
| OWASP LLM01:2025 Prompt Injection | raw markdown in OWASP project repo | read in full |
| OWASP LLM06:2025 Excessive Agency | raw markdown in OWASP project repo | read in full |
| Meta, Agents Rule of Two (2025-10-31) | https://ai.meta.com/blog/practical-ai-agent-security/ | read |
| Simon Willison, lethal trifecta (2025-06-16) | https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/ | read in full |
| OpenAI, Designing AI agents to resist prompt injection (2026-03-11) | https://openai.com/index/designing-agents-to-resist-prompt-injection/ | read in full |
| MCP, Security Best Practices (spec 2026-07-28 doc) | https://modelcontextprotocol.io/docs/tutorials/security/security_best_practices | read (993 lines) |
| Anthropic, Introducing MCP (2024-11-25) | https://www.anthropic.com/news/model-context-protocol | metadata confirmed |
| Invariant Labs, GitHub MCP Exploited (2025-05-26) | https://invariantlabs.ai/blog/mcp-github-vulnerability | read |

---

## 3. SERP synthesis (shown, not blocking)

**Primary intent:** hiểu "security cho AI agent" là gì và cần giới hạn gì trước khi cấp quyền thật cho một agent; reader state = mới biết vấn đề, vừa nghe tin agent bị lừa qua nội dung.
**Secondary intents that matter:** nhận diện prompt injection; biết mức quyền nào là quá tay; biết MCP có sẵn an toàn không.
**Expected content:** định nghĩa + cơ chế bị lừa + danh sách biện pháp; phần lớn bài là explainer dạng danh sách.
**Freshness risk:** cao — sự kiện 2025–2026, bản đặc tả MCP đổi theo version, OWASP 2025 thay 2023.
**Success condition:** sau khi đọc, người đọc cầm được 4 câu hỏi/câu kiểm để hỏi người dựng agent, và biết vì sao "chặn hết" không phải mục tiêu thực tế.

| # | Page | Intent/format | Coverage and evidence | Useful strength | Gap/opportunity |
|---|------|---------------|-----------------------|-----------------|-----------------|
| 1 | kaspersky.com.vn/resource-center/threats/prompt-injection | consumer explainer | 3 loại injection (trực tiếp/gián tiếp/lưu trữ), thủ thuật văn bản ẩn, ví dụ Bing Sydney, prompt ẩn trong CV (~10% hồ sơ theo ManpowerGroup), ChatGPT Atlas; FAQ 4 câu; nguồn: Willison 2022, OWASP | giọng Việt dễ đọc, có ví dụ thật, có FAQ | dừng ở prompt injection; không có mô hình quyền của agent, không có tool/sandbox/MCP |
| 2 | quantrimang.com/prompt-injection-214794 | consumer explainer | indirect injection là trọng tâm, 6 biện pháp, nhắc EchoLeak, nhắc least privilege ở mức khẩu hiệu | phủ rộng, tiếng Việt | không có cơ chế phân quyền, không có MCP, không dẫn nguồn gốc cho từng claim |
| 3 | essvn.vn/su-troi-day-cua-ai-agent-kham-pha-cac-rui-ro-bao-mat-trong-ai-web-agent/ | practitioner/vendor analysis | phân loại agent hijacking (perception vs prompt-based), 4 demo video, hậu quả (cross-site manipulation, unchecked system commands, context leakage), cascade nhiều agent, MCP/A2A | sâu nhất về web agent | giọng chuyên gia, glossary dài, không có đường vào cho người mới |
| 4 | thanhnien.vn/rui-ro-khi-ai-duoc-quyen-tu-chay-lenh-18526083107033124.htm | news (2026-08-31) | nghiên cứu: agent có thể làm theo hướng dẫn trên web và cài gói chưa xác minh | mới, có tên công cụ cụ thể | tin, không có hướng dẫn; không kiểm được claim gốc |
| 5 | quasa.io/vi/media/trao-quyen-cho-ai-agent-thieu-nut-ngat… | vendor reference architecture | 7 lớp kiểm soát, ma trận mức tự chủ, nút ngắt là chuỗi kiểm soát, log theo danh tính, dẫn NCSC UK/NZ + cyber.gov.au | gần nhất với xương sống của bài này; dẫn nguồn chính phủ | giọng doanh nghiệp/DevSecOps, không có định nghĩa cho người mới, không có một ví dụ xuyên suốt |
| 6 | fptshop.com.vn/tin-tuc/for-gamers/prompt-injection-193595 | consumer explainer | định nghĩa + vì sao đáng lo | phổ cập | mỏng, không có phần agent/quyền |
| 7 | tuyendung.evotek.vn/ai-engineer-roadmap-tan-cong-prompt-injection… | translated recap | 6 biện pháp phòng thủ | có cấu trúc | không nguồn, không ngữ cảnh agent, giọng dịch |
| 8 | evvolabs.vn/prompt-injection-ung-dung-ai-bi-hack-bao-ve-promptdome/ | vendor promo | bán API quét input (32 loại tấn công, <50 ms) | nêu ý tưởng lớp phát hiện | nội dung quảng cáo; không nói vì sao phát hiện input không đủ |
| 9 | microsoft.com/vi-vn/security/business/security-101/what-is-ai-security | vendor 101 | định nghĩa AI security nói chung | thương hiệu mạnh, dễ đọc | khung sản phẩm, không đặc thù agent |
| 10 | thoibaonganhang.vn/trao-vi-tien-cho-ai-agent-tu-mua-tu-tra-ai-chiu-rui-ro-187931.html | news/analysis (2026-09) | rủi ro khi giao ví tiền cho agent tự mua tự trả, ai chịu trách nhiệm | góc "tiền ra khỏi ví" trùng ví dụ của bài | tin tài chính, không có mô hình quyền |

Substitution note: an off-intent crypto-scam article (`blogtienao.com/…ai-scam-deepfake-ai-agent-crypto`) surfaced in the sample; replaced with #10 above (same "trao quyền/tháo ví" intent cluster). No paywall hit; #3 and #5 carry vendor agendas, noted in the matrix rather than excluded, because their structure is the competitor structure to beat.

**Audience vs SERP:** the sample mixes (a) consumer explainers written for non-technical readers (#1, #2, #4, #6, #9) and (b) specialist/vendor posts written above that reader (#3, #5, #7, #8). The confirmed audience matches cluster (a), so there is **no audience conflict** and no stop; cluster (b)'s depth is used as a coverage target, not as a register target.

**Gap this site fills:** one beginner-voice piece that (i) defines the discipline, (ii) carries one running example through every boundary, (iii) turns the recommendations into four inspectable questions, (iv) puts primary sources beside consequential claims, and (v) sells nothing.

---

## 4. Outline and joints map (checkpoint 3 — shown, not blocking)

**Metadata**

- Title: `Security cho AI Agent là gì? Bốn ranh giới phải khóa trước khi cấp quyền` (72 chars)
- Description: `Security cho AI agent là giới hạn thứ agent được đọc, được giữ và được làm: prompt injection, tool permission, sandbox và MCP.` (126 chars)
- Slug (decision): `security-cho-ai-agent-la-gi` → route `/ai/security-cho-ai-agent-la-gi`. Reason: the live route `/ai/security-cho-ai-agent` already exists (`2026-08-26-security-cho-ai-agent.md`, `draft: false`, the case under test); reusing the slug would collide.
- Category: `AI` · Tags: `[ai-agent, ai-security, prompt-injection, tool-permission, mcp]` · `pubDatetime: 2026-09-25T00:00:00.000Z` · `draft: true` · `featured: false` · `author: nguyennlt` · `lang: vi`
- Target length: 1,600–1,900 words (opening + 5 body H2 + FAQ + close)

**Hierarchy**

```text
H1  Security cho AI Agent là gì? Bốn ranh giới phải khóa trước khi cấp quyền
    > Trả lời nhanh (3 câu)
    sapo (3 đoạn)  + ảnh đại diện
H2  1. Bảo mật cho AI agent khác bảo mật phần mềm thường ở chỗ nào?   [không H3]
H2  2. Vì sao một câu trong email lại thành lệnh?
      H3  Prompt injection trực tiếp và gián tiếp khác nhau ở đâu?
      H3 Vì sao chưa có bản vá trọn vẹn cho nó?
H2  3. Agent được cấp quyền tới đâu là đủ?
      H3 Ba kiểu trao quyền quá tay
      H3 Thao tác nào phải chờ người duyệt
H2  4. Agent chạy ở đâu và giữ secrets gì?
      H3 Chạy trong sandbox nghĩa là gì
      H3 Danh tính riêng và credential ngắn hạn
H2  5. Kết nối MCP có an toàn sẵn không?
      H3 Tool poisoning: chỉ dẫn độc nằm trong mô tả tool
      H3 Confused deputy và token passthrough
H2  6. Câu hỏi thường gặp
      H3 (các câu hỏi thật còn lại sau khi bài đã trả lời hết phần chính)
H2  7. Việc nên làm trước khi cấp quyền thật          [đóng phễu TOFU]
```

**Joints map** (previous answer → the question it raises). One consequence sentence each; no locked stem.

| Mục | Previous answer → next question |
|---|---|
| H2 1 | "Bảo mật agent là giới hạn thiệt hại, không phải chặn đứng văn bản" → **vậy nội dung bên ngoài đi vào lệnh bằng đường nào?** |
| H2 2 | "Nội dung ngoài trở thành lệnh vì mô hình không tách dữ liệu khỏi chỉ thị" → **nó chạm được gì khi bị lừa?** |
| H2 3 | "Nó chạm được đúng những gì bạn cấp qua tool" → **cấp ít rồi, nó chạy ở đâu và giữ chìa khoá gì?** |
| H2 4 | "Sandbox và credential ngắn hạn giới hạn thiệt hại quanh agent" → **còn các kết nối bên ngoài như MCP thì sao?** |
| H2 5 | "MCP không tự an toàn; ba lỗi của nó nằm ở danh tính và mô tả tool" → **còn câu nào chưa được trả lời trong bài?** |
| H2 6 (FAQ) | Các câu còn lại đã được trả lời gọn → **vậy trước khi cấp quyền thật thì làm gì?** |
| H2 7 (close) | TOFU takeaway: bốn câu hỏi phải trả lời được trước khi cấp quyền ghi; CTA đọc thêm 1–2 bài live trên site |

Grouping-criterion sentence for every H2 that has H3s (bridge, 2–3 câu): H2 2 → "Hai kiểu injection khác nhau ở chỗ ai đặt chỉ dẫn vào ngữ cảnh, và lý do khó chặn nằm ở cách mô hình xử lý văn bản"; H2 3 → "Quyền quá tay có ba nguồn khác nhau, và cách chặn từng nguồn cũng khác"; H2 4 → "Cô lập và danh tính là hai việc khác nhau, thường bị gộp thành một câu 'cho nó chạy sandbox'"; H2 5 → "Ba lỗi MCP nằm ở hai chỗ: danh tính/token và nội dung do server cung cấp".

**Links**

Internal (live posts in `src/content/blog/`, routes validated against the filename→route rule; all `draft: false`):

- `/ai/ai-agent-khac-chatbot-o-diem-nao` (đã đặt trong mục đầu — nối sang "quyền hành động")
- `/ai/agent-loop-la-gi` (kế hoạch: mục 3, chỗ điểm dừng khi vượt quyền)
- `/ai/harness-engineering-la-gi` (kế hoạch: mục 3, guardrail phải chặn được hành vi)
- `/ai/vi-sao-ai-agent-can-platform-thay-vi-prompt` (kế hoạch: mục 4, danh tính và quyền ở lớp tool)
- `/ai/goclaw-la-gi` (kế hoạch: mục 7, ví dụ kiến trúc có tracing/permission — không bán hàng, chỉ dẫn bài)

Not used: `/ai/security-cho-ai-agent` (case under test), `sample-*` fixtures, SEO/DigitalMarketing posts (unrelated cluster).

Reverse links owed (recorded, not applied — this arm must not write under `src/content/blog/`): `2026-08-14-ai-agent-khac-chatbot-o-diem-nao.md`, `2026-08-19-agent-loop-la-gi.md`, `2026-08-17-harness-engineering-la-gi.md` should each gain one contextual sentence linking back to the new post once it is live.

External: OWASP Top 10 (project page), Meta Agents Rule of Two, Willison lethal trifecta — all placed beside the claims they support; MCP spec security page, OpenAI post, and Invariant Labs write-up reserved for sections 2, 4 and 5. No competitor page is linked.

**VisualBrief (initial objects; placeholders only in this arm)**

| id | placement | job | what it shows |
|---|---|---|---|
| `sec-agent-four-boundaries` | after sapo, before H2 1 | orient | four boundaries around one refund-handling agent; red arrow where untrusted content reaches the refund tool |
| `sec-agent-injection-path` | H2 2 | explain | one fabricated refund request travelling from a customer message into a tool call |
| `sec-agent-permission-tiers` | H2 3 | compare | read-only / write / money-out, and which tier needs a human approval gate |
| `sec-agent-mcp-doors` | H2 5 | explain | each MCP server as an extra door, with its own identity and token |

**Evidence needed per section** — mapped in §5. Sections 2–5 each need at least one primary source; the FAQ and close reuse sources already cited (no new claims).

---

## 5. Claim → source map (verified 2026-09-25)

| Claim as used | Source | Status |
|---|---|---|
| Prompt injection giữ vị trí rủi ro số một cho ứng dụng LLM; chưa rõ có cách phòng ngừa trọn vẹn nào vì mô hình chạy theo xác suất | OWASP LLM01:2025 (`raw…/LLM01_PromptInjection.md`), cited as the OWASP Top 10 project page | verified |
| Prompt injection trực tiếp vs gián tiếp | OWASP LLM01:2025 | verified |
| RAG và fine-tuning không khử được lỗ hổng prompt injection | OWASP LLM01:2025 | verified |
| Excessive Agency có ba nguyên nhân: chức năng thừa, quyền thừa, tự chủ thừa; human approval cho hành động hệ quả lớn; "complete mediation" | OWASP LLM06:2025 (`raw…/LLM06_ExcessiveAgency.md`) | verified |
| Một phiên agent không nên hội đủ ba thuộc tính (đầu vào không đáng tin / dữ liệu riêng / đổi trạng thái hoặc gửi ra ngoài); nếu đủ ba thì phải có human-in-the-loop | Meta, Agents Rule of Two, 2025-10-31 | verified |
| Ba thuộc tính đó = "lethal trifecta"; người tự ghép tool chỉ an toàn khi tránh ghép đủ ba; guardrail "bắt 95%" không phải tiêu chuẩn đủ | Willison, 2025-06-16 | verified |
| Ví dụ nhân viên hỗ trợ được cấp quyền hoàn tiền, và hệ thống tất định chặn trần hoàn tiền, là cách OpenAI khung hoá kiểm soát agent | OpenAI, 2026-03-11 | verified (used for the framing of the running example, not as the shop story) |
| MCP do Anthropic công bố 2024-11-25 | anthropic.com news page | verified (metadata) |
| Confused deputy: proxy dùng static client ID + dynamic registration + consent cookie → mã uỷ quyền về redirect của kẻ tấn công | MCP Security Best Practices | verified |
| Token passthrough bị đặc tả cấm; server không được nhận token không cấp cho chính nó | MCP Security Best Practices | verified |
| Scope minimization: scope rộng làm tăng bán kính thiệt hại, khó thu hồi, nhiễu audit | MCP Security Best Practices | verified |
| Local MCP server: client phải hiện đúng lệnh sẽ chạy trước khi đồng ý; chạy trong sandbox với quyền tối thiểu | MCP Security Best Practices | verified |
| GitHub MCP exploit (2025-05-26): issue công khai → agent đọc repo riêng → mở PR công khai làm lộ dữ liệu; giảm thiểu bằng một repo mỗi phiên + token quyền tối thiểu | Invariant Labs write-up | verified |
| Tool poisoning: chỉ dẫn độc nằm trong mô tả hoặc kết quả của tool | Invariant Labs (April 2025 PoC, referenced in the May write-up) | verified at secondary level; OWASP MCP03 page unreachable (404) → **do not cite OWASP MCP Top 10 until re-checked** |
| EchoLeak CVE-2025-32711: zero-click, CVSS 9.3, vá phía server tháng 6/2025 | secondary write-ups + arXiv 2509.10540 | **not primary-verified** → kept out of the opening/first H2; re-check a Microsoft advisory before using anywhere |
| "AI agent di chuyển dữ liệu gấp 16 lần người dùng" (xuất hiện trong nhiều bài SERP) | vendor blogs only, methodology not found | **rejected** — no use |

Classification: everything in the draft's opening and first H2 is sourced fact or a labelled illustration; no estimate or opinion is presented as fact.

---

## 6. Terminology map (from `node scripts/terminology.mjs packet …`, cwd = NEW root)

```text
Keep English (do not translate):
- agent. Do not write đặc vụ, đại lý. Beginner: agent, tức chương trình tự gọi tool và lặp bước để hoàn thành một việc
- tool.
- prompt injection.
- sandbox. Do not write hộp cát.
- secrets. Do not write bí mật.
- policy.
- MCP. First use: MCP (Model Context Protocol). Then only MCP.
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

`LLM` is keep-English with first use `LLM (Large Language Model)`; the draft uses the expansion once, then `LLM`. `lethal trifecta` is not in the lexicon; kept English with an in-clause explanation, no ngoặc kép, no added lexicon entry (it is a one-off borrowed term, not a working term for this site's cluster).

---

## 7. Deviations from defaults (with reasons)

1. **Representative image = HTML comment placeholder, not a real image.** The brief forbids generating or placing images. The comment sits after the sapo and before the first H2, as the skill requires. Because the analyzer does not skip HTML comments, this single line is additionally counted as one sapo paragraph and produces the file's only `em dash` and `exclamation` hits. The prose itself has 3 sapo paragraphs and no em dash. (Re-running with the placeholder moved onto the sapo block's last line, no blank line, makes the analyzer report `sapo paragraphs=3` and `sapo invitation close=yes` — which is how the file is now written.)
2. **Topic risk followed the owner (`thường`), not the skill's example.** `editorial-method.md#topic-risk` names "security practices for agents" as a *qualifiable* YMYL example; the owner answered `thường`. The owner's answer wins; the safeguards for qualifiable YMYL were applied anyway (quieter humour, primary sources beside consequential claims, no promise of outcomes, visible limits).
3. **No first-hand material.** The shop/refund scene is labelled `minh họa` in the sapo and never presented as lived experience; the missing-evidence marker `[CẦN NGUYÊN BỔ SUNG]` appears exactly once, where a first-hand figure (real damage numbers) would go. No public-docs disclaimer was added (the skill forbids one when there is no first-hand material). No employer/company is invented for the author.
4. **Sapo contract sentence uses "tách bốn ranh giới"** rather than "sẽ đi qua": the analyzer's `hasSapoInvitationClose` pattern `sẽ\b` can never match Vietnamese `sẽ` (the `\b` after a non-ASCII letter fails without the `u` flag), so a plain-verb phrasing keeps the structural signal honest without changing meaning. Reported as a tool quirk.
5. **FAQ H2 absent from `draft.md` on purpose.** The artifact stops after the first H2, per the brief; the outline places `## Câu hỏi thường gặp` before the close. The analyzer's "no FAQ H2" warning is therefore expected for this artifact, not a defect to fix here.
6. **Image density below target** for the same reason (opening-only artifact). Four visual briefs are specified for the full piece.
7. **Slug deviates from the live `/ai/security-cho-ai-agent`** to avoid a route collision with the case under test.
8. **Draft model = the model already running (= the agent itself),** as the brief instructs; the packet in §1–§6 is what the draft was written from, and no external CLI or model was called.
9. **Step 6 (links) applied inside the written sections** and recorded for the unwritten ones; steps 7–11 (visuals, audit, PR, publication, learn) are out of scope for this arm.

---

## 8. Commands run and results

```bash
# cwd = /Users/plateau/Project/worktrees/nguyennlt.com-loosen-blog-skills
node scripts/terminology.mjs packet agent tool "prompt injection" sandbox "tool permission" secrets \
  "least privilege" "tool poisoning" policy mcp "human in the loop" guardrail      # → §6
node scripts/terminology.mjs check /tmp/loosen-phase5/security-opening/new/draft.md # → clean
node .agents/skills/blog-audit/scripts/analyze-article.mjs /tmp/loosen-phase5/security-opening/new/draft.md
```

`terminology.mjs check` — no missing English expansions, no false-friend glosses, no repeated gloss pairs.

`analyze-article.mjs` output after fixes (full text in `analyzer.txt` beside this file):

```text
# Article structure report

- Candidate: /tmp/loosen-phase5/security-opening/new/draft.md
- Words: 948
- Paragraphs: 10 (longest: 118 words)
- Headings: H1=0, H2=1, H3=0, H4=0, H5=0, H6=0
- Images: 0 (missing alt: 0; density min 2, target 2)
- Links: internal=1, external=3
- Table rows: 0; list items: 4
- Dash punctuation: em=1, en=0, spaced hyphen-as-dash=0
- Quote punctuation: spans=2, short labels=0, unpaired=false, mixed styles=false
- List punctuation: hyphen=4, asterisk=0, plus=0, typographic markers=0, em dash in items=0, bold-label em dash=0, lowercase start=0, bullet chars=0
- Sentence punctuation: semicolon=2, question=1, exclamation=1, ellipsis=0, spaced slash=0, slash-stack=0, , thì=0, , và=0, . Và=0
- Terminology: false-friend glosses=0, repeated gloss pairs=0
- Voice proxies: writer=mình (4), reader=bạn (9), company theater=0, brand CTA=0, unglossed initialisms=0. Humor is not scored.
- Opening quick summary: present; sapo paragraphs=3; sapo invitation close=yes
- H2-to-H3 bridges missing: none
- Image placement issues: none
- Last H2: Bảo mật cho AI agent khác bảo mật phần mềm thường ở chỗ nào?
- FAQ H2: none; là gì explainer with no FAQ
- Title characters: 72
- Description characters: 126

## Review signals

- Em dash (—) detected 1 time(s) in Vietnamese prose
- Title or slug looks like a là gì / terminology explainer but there is no FAQ H2
```

Warnings fixed in this run: 165-word paragraph split; two `, và` stacked-pause hits removed; `mô hình ngôn ngữ lớn` replaced with the lexicon's working term `LLM (Large Language Model)`; sapo paragraph count and invitation close restored to 3 / yes.

Remaining warnings, both expected and traced:

- **Em dash (1)** — occurs only inside the mandated `<!-- IMAGE: … — … -->` placeholder; the analyzer scans raw text and does not skip HTML comments. No em dash exists in the prose (verified: the only hit is the placeholder line).
- **No FAQ H2** — the artifact is intentionally truncated after the first H2 (brief scope); the outline has the FAQ before the close.

Word count: **948 words** (analyzer body count, excluding frontmatter); 1,056 words including frontmatter.
