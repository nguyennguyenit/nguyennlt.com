# Report — Bài blog "GoClaw là gì?"

- **Run:** claude-opus, 2026-08-05 02:00–02:20 Asia/Ho_Chi_Minh
- **Model identity:** Claude Opus 5 (`claude-opus-5`), Claude Agent SDK / Claude Code harness. Skill: `/Users/plateau/.codex/skills/nguyennlt-seo-blog`.
- **Repo:** `/Users/plateau/Project/nguyennlt.com`, branch `post/ai-agent-platform-reader-friendly` (không tạo branch mới theo yêu cầu)
- **Checkpoint đạt tới:** Research → Outline → Draft (`draft: true`). Dừng trước PR/preview/merge theo phạm vi được giao.

---

## 1. Brief và assumptions

### Đã cho

| Mục               | Giá trị                                           |
| ----------------- | ------------------------------------------------- |
| Seed topic        | "GoClaw là gì?"                                   |
| Đối tượng chủ thể | `nextlevelbuilder/goclaw` + `docs.goclaw.sh`      |
| Ngôn ngữ          | Tiếng Việt                                        |
| Category          | AI → `src/content/blog/ai/` → route `/ai/<slug>`  |
| Trạng thái        | `draft: true`, không branch/commit/push/PR/deploy |

### Assumptions (không hỏi lại, vì không đổi bản chất bài)

1. **Audience:** beginner → practitioner VN. Beginner cần định nghĩa + phân biệt tên trùng; practitioner cần kiến trúc, yêu cầu hạ tầng, license, rủi ro. Bài phục vụ cả hai bằng cách trả lời định nghĩa ở câu đầu rồi tăng dần độ sâu.
2. **Funnel stage:** awareness → consideration. Mục tiêu là giúp reader quyết định _có nên đánh giá tiếp không_, không phải push cài đặt.
3. **Không có first-hand evidence** của Nguyên NLT về GoClaw → toàn bộ bài viết ở giọng evidence-based, không "tôi đã chạy production", không benchmark tự đo. Không có section nào cần `[CẦN NGUYÊN NLT BỔ SUNG]` vì bài không hứa hẹn trải nghiệm cá nhân.
4. **pubDatetime** dùng offset `+07:00` (`2026-08-05T02:10:00+07:00`) thay vì `Z`, để date trong frontmatter khớp với date prefix `2026-08-05` trong tên file mà brief chỉ định. UTC lúc chạy là `2026-08-04T19:10Z`; nếu dùng `Z` sẽ lệch 1 ngày so với filename. `z.coerce.date()` parse OK (đã verify).
5. **Không tạo ảnh** (theo brief) → không set `ogImage`, dùng generated OG fallback `/og/goclaw-la-gi.png`.

### Keyword / entity / question

- **Primary keyword:** `goclaw là gì`
- **Supporting queries:** `goclaw ai agent gateway`, `goclaw cài đặt`, `goclaw vs openclaw`, `goclaw license`, `goclaw multi-tenant`, `goclaw github`
- **Entities:** GoClaw, NextLevelBuilder, OpenClaw, Go 1.26, PostgreSQL 18 / 15+, pgvector, MCP, Telegram/Discord/Slack/Zalo OA/Zalo Personal/Feishu/WhatsApp, Anthropic/OpenAI/DeepSeek/Gemini/Groq/OpenRouter, AES-256-GCM, RBAC, SSRF, prompt injection, CC BY-NC 4.0, OSI, Wails, SQLite, Docker Compose, WebSocket RPC, knowledge graph, Knowledge Vault
- **Reader questions thu được từ SERP + docs:**
  1. GoClaw là gì, khác gì OpenClaw?
  2. Nó là framework hay platform hay app?
  3. Cần gì để chạy? Có khó không?
  4. Miễn phí không? Có phải open source không?
  5. Dùng vào việc gì trong doanh nghiệp?
  6. Có an toàn để đưa vào production không?
  7. "GoClaw" tôi tìm thấy có phải cái tôi đang đọc không? (name collision)

---

## 2. Intent synthesis

- **Research date:** 2026-08-05. **Locale:** người dùng Việt Nam (queries VN + EN; công cụ search chạy US-region, xem Access limitations).
- **Queries đã chạy:** `GoClaw là gì` · `goclaw nextlevelbuilder multi-tenant AI agent gateway Go` · `GoClaw hướng dẫn cài đặt AI agent gateway tiếng Việt` · `goclaw.org OR goclaw.app OR goclaw.ai product` · `GoClaw đánh giá AI agent gateway Go review 2026` · `"GoClaw" AI agent platform open source review architecture`

| Chiều                     | Kết luận                                                                                                                                                                         |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Goal chính**            | Learn — hiểu GoClaw là gì và nó thuộc loại phần mềm nào                                                                                                                          |
| **Goal phụ**              | Choose (có nên đánh giá tiếp không) + Execute (cài thử)                                                                                                                          |
| **Content type dominant** | Definitional explainer + install guide. SERP đang bị chia đôi giữa "giới thiệu sản phẩm" (official + agency) và "hướng dẫn cài" (blog cá nhân)                                   |
| **Audience state**        | Beginner tới practitioner; awareness → consideration                                                                                                                             |
| **Freshness**             | Time-sensitive. Repo tạo 22/02/2026, commit gần nhất 04/08/2026, dòng beta `v3.15.0-beta.192`. Nội dung >2 tháng có nguy cơ lệch                                                 |
| **Success condition**     | Reader (a) biết mình đang nói về GoClaw nào, (b) phân loại đúng gateway/runtime/framework, (c) biết yêu cầu hạ tầng, (d) biết ràng buộc license trước khi tính chuyện thương mại |

**Xung đột intent đáng chú ý:** không có xung đột chặn việc viết. Nhưng có một **lỗ hổng chất lượng hệ thống** trên toàn SERP: gần như mọi trang đều lặp lại nguyên văn con số marketing (20+ provider, 25 MB, <1s, 5 lớp bảo mật) và mô tả GoClaw là "open-source", trong khi LICENSE thực tế là CC BY-NC 4.0 (cấm dùng thương mại) — không trang nào trong 10 trang phân tích nêu điểm này.

---

## 3. Ma trận 10 trang organic

**Query set:** như mục 2. **Access date:** 2026-08-05.

**Access limitations (khai báo minh bạch):**

- `vietnix.vn/goclaw/` — xếp hạng cao cho query chính nhưng trả `HTTP 307` redirect loop với mọi client tự động (WebFetch + curl, nhiều UA/header khác nhau). **Không đọc được body → loại khỏi ma trận**, thay bằng `blog.brightcoding.dev`.
- `dev.to/truongpx396/goclaw-deep-dive-…` — **trùng bài** với mục #6 (cùng tác giả, cùng nội dung, đăng chéo Viblo). Loại theo quy tắc "obvious duplicates", giữ bản Viblo vì phù hợp audience VN hơn.
- `docs.goclaw.sh` render client-side (SPA). Không verify được anchor id bằng HTML tĩnh → nội dung docs được xác minh qua **mã nguồn docs công khai** `nextlevelbuilder/goclaw-docs@master` (cùng nội dung, canonical, verify được).
- Search engine chạy US-region; đây **không phải** một bảng xếp hạng khách quan và có thể khác SERP thực tế tại VN.

| #   | Trang                                                                                                                                                                                              | Intent/format                                 | Coverage & evidence                                                                        | Điểm mạnh thực dụng                                                                            | Gap/cơ hội                                                                                                                                 |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- | ------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | [github.com/nextlevelbuilder/goclaw](https://github.com/nextlevelbuilder/goclaw) — README chính thức                                                                                               | Navigate/learn; repo README                   | Feature list, Quick Start, Docker, Lite vs Standard, tool table, webhook, license          | Nguồn sự thật số 1; lệnh chạy được; nêu rõ nhánh mặc định là `dev`                             | Tiếng Anh; đặc tả kỹ thuật chứ không giải thích khái niệm; không nói ai _không_ nên dùng                                                   |
| 2   | [docs.goclaw.sh](https://docs.goclaw.sh/) (+ source `goclaw-docs@master`)                                                                                                                          | Learn/execute; docs site                      | What Is / How It Works / Multi-Tenancy / Installation / Security Hardening / 428 file docs | Chi tiết nhất; có mermaid, bảng scheduler lane, ma trận permission                             | SPA khó deep-link; **số liệu lệch giữa các trang** (18+/20+/22 provider; 32/50+ tool); dùng từ "open-source" trong khi license là CC BY-NC |
| 3   | [goclaw.sh](https://goclaw.sh/) — trang chủ sản phẩm                                                                                                                                               | Transact/persuade; landing page               | Hero stats, so sánh đối thủ, integrations, partner                                         | Tóm tắt value prop nhanh; có bản VI                                                            | Marketing copy; terminal mock hiển thị `v1.0.0` (lỗi thời so với v3.14.0); số tool ghi 40+ khác README                                     |
| 4   | [goclaw.sh/vi/blog/so-sanh-goclaw-va-openclaw…](https://goclaw.sh/vi/blog/so-sanh-goclaw-va-openclaw-chon-dung-nen-tang-ai-agent)                                                                  | Compare; blog chính thức VI (07/04/2026)      | Bảng 18 tiêu chí, orchestration, security, channel, FAQ                                    | Tiếng Việt, khung quyết định 3 dòng ở đầu                                                      | Nguồn là chính nhà sản xuất → thiên vị; ghi "13+ LLM providers" lệch với README (20+)                                                      |
| 5   | [goonnguyen.substack.com/p/goclaw-30-mot-buoc-ngoat-lon](https://goonnguyen.substack.com/p/goclaw-30-mot-buoc-ngoat-lon) — Duy /zuey/, 12/04/2026                                                  | Learn/persuade; essay của người trong đội ngũ | Vì sao chọn Go, pipeline, memory, security-first, multi-tenancy, diff v3.0.0               | Giải thích _lý do thiết kế_ — thứ docs không có; phủ nhận rõ "GoClaw không phải fork OpenClaw" | Góc nhìn nội bộ; không phân biệt tuyên bố với đo lường; không nói giới hạn                                                                 |
| 6   | [viblo.asia/p/goclaw-deep-dive…](https://viblo.asia/p/goclaw-deep-dive-a-builders-guide-to-a-multi-tenant-ai-agent-platform-2vJPdW5xJeK) — Truong Phung, 28/04/2026                                | Learn/execute; deep dive kỹ thuật             | 11 nguyên tắc, 8 pattern cross-cutting, blueprint 9 milestone                              | Sâu nhất về pattern; hữu ích để _tự xây_ hệ tương tự                                           | Tiếng Anh trên nền tảng VN; dành cho senior; không trả lời "GoClaw là gì" cho beginner; không nhắc license                                 |
| 7   | [vanducng.dev/2026/02/28/From-Theory-to-Gateway…](https://vanducng.dev/2026/02/28/From-Theory-to-Gateway-Building-a-Production-AI-Agent-System-in-Go/)                                             | Learn; bài cuối series 22 phần                | Agent loop, context window 3 lớp, tool policy, lane scheduling, provider abstraction       | Đặt GoClaw vào khung lý thuyết agent tổng quát                                                 | Xuất bản 28/02/2026 (6 ngày sau khi repo ra đời) → mô tả v1/v2, đã lệch so với v3                                                          |
| 8   | [locnguyendata.com/blog/…goclaw-multi-agent-ai-gateway…](https://locnguyendata.com/blog/blog-tu-dong-hoa-6/goclaw-multi-agent-ai-gateway-huong-dan-cai-dat-ung-dung-cho-doanh-nghiep-41)           | Execute; hướng dẫn VI cho doanh nghiệp        | 3 đường cài, pipeline 8 stage, custom tool, Lite vs Standard, bảo mật 5 lớp                | Tiếng Việt, gọn, có custom tool runtime                                                        | Chủ yếu dịch/rút gọn README; không kiểm chứng độc lập; không nêu rủi ro                                                                    |
| 9   | [hxd.vn/cai-goclaw-truc-tiep-len-ubuntu…](https://hxd.vn/cai-goclaw-truc-tiep-len-ubuntu-tu-dau-khong-docker-buoc-nao-cung-lam-duoc)                                                               | Execute; tutorial bare-metal VI               | 8 bước Ubuntu 24.04+, Go tarball, PG 17 + pgvector, systemd, lỗi hay gặp                   | Thực chiến nhất trong nhóm VI; cảnh báo `apt install golang` bị outdated                       | Chỉ 1 kịch bản (Ubuntu, không Docker); không giải thích khái niệm; gọi GoClaw là "open-source"                                             |
| 10  | [cesglobal.com.vn/chuyen-doi-tu-vibe-coding-sang-agentic-engineering](https://cesglobal.com.vn/chuyen-doi-tu-vibe-coding-sang-agentic-engineering) — recap workshop 11/04/2026                     | Persuade/transact; recap sự kiện B2B          | Harness engineering, 5 lớp bảo mật, 3 đột phá, use case theo ngành, ROI                    | Đưa use case theo ngành VN (BĐS, agency, giáo dục, bán lẻ)                                     | Nội dung bán hàng; con số ROI/kết quả ngành không có phương pháp công bố → **không trích dẫn**                                             |
| —   | [blog.brightcoding.dev/…goclaw-the-single-binary-ai-gateway…](https://www.blog.brightcoding.dev/2026/06/03/goclaw-the-single-binary-ai-gateway-top-teams-are-switching-to) _(thay cho vietnix.vn)_ | Learn/execute; review EN 13 phút              | What is / features / install / code examples / comparison / FAQ                            | Có ví dụ code lấy từ repo; cấu trúc đầy đủ                                                     | Giọng hype ("military-grade", "top teams are switching"), không dẫn nguồn cho tuyên bố                                                     |

### Content gap tổng hợp

1. **Không trang nào phân biệt các sản phẩm trùng tên GoClaw.** Có ≥4 thứ khác nhau cùng tên (xem mục 4). Beginner rất dễ chạy nhầm lệnh cài.
2. **Không trang nào nêu license CC BY-NC 4.0 và hệ quả thương mại.** Nhiều trang gọi thẳng là "open-source".
3. **Không trang nào chỉ ra số liệu lệch giữa chính các trang tài liệu chính thức.**
4. **Không trang nào phân biệt gateway / runtime / framework** — reader không biết GoClaw thay thế cái gì trong stack của họ.
5. **Không trang nào có phần "ai KHÔNG nên dùng"** hay checklist đánh giá có thể thực hiện được.
6. **Tuyên bố hiệu năng của nhà sản xuất bị lặp lại như sự thật đã đo** (25 MB, <1s, VPS $5, giảm 90% chi phí).

→ **Differentiator của bài:** disambiguation + phân loại khái niệm + license/risk honesty + checklist đánh giá, dựa hoàn toàn trên nguồn chính thức verify được.

---

## 4. Verification log — mọi claim kiểm chứng bằng nguồn chính thức

Nguồn cấp 1 dùng: `raw.githubusercontent.com/nextlevelbuilder/goclaw/main/README.md`, `…/main/LICENSE`, `raw.githubusercontent.com/nextlevelbuilder/goclaw-docs/master/**`, GitHub REST API. Truy cập 2026-08-05.

| Claim trong bài                                                                                                                    | Nguồn                                                                                                                | Trạng thái                                                                           |
| ---------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| "Multi-agent AI gateway built in Go. 20+ LLM providers. 7 channels. Multi-tenant PostgreSQL"                                       | README main                                                                                                          | ✅ verbatim                                                                          |
| Định nghĩa "cầu nối giữa LLM provider và thế giới thực"                                                                            | docs `getting-started/what-is-goclaw.md`                                                                             | ✅ paraphrase                                                                        |
| 7 kênh: Telegram, Discord, Slack, Zalo OA, Zalo Personal, Feishu/Lark, WhatsApp                                                    | README main                                                                                                          | ✅                                                                                   |
| Provider: Anthropic, OpenAI, OpenRouter, Groq, DeepSeek, Gemini, Mistral, xAI, OpenAI-compatible                                   | README main                                                                                                          | ✅                                                                                   |
| AES-256-GCM cho API key                                                                                                            | README + docs multi-tenancy                                                                                          | ✅                                                                                   |
| Endpoint `/v1/chat/completions` tương thích OpenAI + header `X-GoClaw-User-Id`                                                     | docs `core-concepts/multi-tenancy.md` (có curl mẫu)                                                                  | ✅                                                                                   |
| WebSocket RPC + Webhook API (Bearer + HMAC)                                                                                        | README (curl mẫu HMAC)                                                                                               | ✅                                                                                   |
| MCP: `stdio` / `sse` / `streamable-http`, auto-discover tool                                                                       | docs `advanced/mcp-integration.md`                                                                                   | ✅                                                                                   |
| Pipeline 8 giai đoạn `context → history → prompt → think → act → observe → memory → summarize`                                     | README + docs how-goclaw-works                                                                                       | ✅                                                                                   |
| Chỉ tool read-only chạy song song; mutating/async/`mcp_*`/`exec`/`bash`/unknown chạy tuần tự; lô lẫn → tuần tự toàn bộ             | docs `core-concepts/how-goclaw-works.md` (ToolStage)                                                                 | ✅ verbatim logic                                                                    |
| Message flow 8 bước (validate → route → queue → context → loop → sanitize → deliver)                                               | docs how-goclaw-works "Message Flow"                                                                                 | ✅                                                                                   |
| Memory 3 tầng working/episodic/semantic + consolidation worker chạy nền                                                            | README + docs                                                                                                        | ✅                                                                                   |
| Knowledge Vault: `[[wikilinks]]`, hybrid BM25 + pgvector                                                                           | README                                                                                                               | ✅                                                                                   |
| 2 chế độ Personal / SaaS trên cùng binary                                                                                          | docs multi-tenancy                                                                                                   | ✅                                                                                   |
| Tenant resolve từ API key, **không** từ header client; mọi query kèm `tenant_id`; fail-closed                                      | docs multi-tenancy ("Tenant impersonation: Tenant resolved from API key binding, not client headers"; "fail-closed") | ✅                                                                                   |
| Bảo mật 5 lớp: transport / input / tools / output / isolation                                                                      | docs `deployment/security-hardening.md`                                                                              | ✅                                                                                   |
| 6 mẫu prompt injection; `injection_action` mặc định `warn`, phải đổi sang `block`                                                  | docs security-hardening                                                                                              | ✅                                                                                   |
| Gateway token rỗng → cấp quyền admin, chỉ dùng dev cục bộ                                                                          | docs security-hardening (Layer 1, "Dev mode")                                                                        | ✅                                                                                   |
| Go 1.26+                                                                                                                           | README Prerequisites                                                                                                 | ✅                                                                                   |
| PostgreSQL: docs installation ghi 15+, Docker dùng `pgvector/pgvector:pg18`, README ghi 18                                         | docs installation + README                                                                                           | ✅ — bài nêu cả hai, không chọn hộ                                                   |
| Docker Compose khuyến nghị, ≥2 GB RAM                                                                                              | docs installation (bảng path)                                                                                        | ✅                                                                                   |
| 4 đường cài + `onboard` sinh `.env.local` và chạy migration                                                                        | docs installation                                                                                                    | ✅                                                                                   |
| Nhánh mặc định là `dev`, phải `git clone -b main`                                                                                  | README note + GitHub API `default_branch=dev`                                                                        | ✅ double-verified                                                                   |
| Cổng dashboard ghi khác nhau: 18790 (README, docs installation) vs 3777 (docs multi-tenancy)                                       | 3 trang chính thức                                                                                                   | ✅                                                                                   |
| Lite: Wails v2 + React ~30 MB, SQLite, max 5 agent / 1 team, không channel/KG/RBAC/vector                                          | README bảng "Lite vs Standard" + docs multi-tenancy "Edition Model"                                                  | ✅                                                                                   |
| **LICENSE = CC BY-NC 4.0, "You may not use the material for commercial purposes"**                                                 | `raw…/main/LICENSE` (đọc verbatim)                                                                                   | ✅ trích nguyên văn                                                                  |
| GitHub không nhận diện license → hiển thị "Other"                                                                                  | GitHub API: `license.spdx_id = NOASSERTION`, `name = Other`                                                          | ✅                                                                                   |
| CC BY-NC không thỏa mãn OSD                                                                                                        | opensource.org/osd (điều 6: No Discrimination Against Fields of Endeavor)                                            | ✅                                                                                   |
| Docs chính thức vẫn dùng từ "open-source"                                                                                          | docs what-is-goclaw: "GoClaw is an open-source AI agent gateway written in Go"                                       | ✅                                                                                   |
| Số liệu lệch: provider 20+/22/18+/20+; tool 30+/32/50+/40+                                                                         | README, docs what-is-goclaw, docs how-goclaw-works + tools-overview, goclaw.sh                                       | ✅ đối chiếu 4 nguồn                                                                 |
| Repo tạo 22/02/2026; ~3.500 star; ~1.000 fork; push cuối 04/08/2026; 287 issue mở                                                  | GitHub API `/repos/nextlevelbuilder/goclaw`                                                                          | ✅ (làm tròn trong bài)                                                              |
| Release ổn định mới nhất v3.14.0 (15/06/2026); tag beta `v3.15.0-beta.192`                                                         | GitHub API `/releases/latest` + `/tags`                                                                              | ✅                                                                                   |
| Breaking change: `config.json5 tools.web.*` bị gỡ từ v3.2+                                                                         | docs `core-concepts/tools-overview.md`                                                                               | ✅                                                                                   |
| GitHub description = "OpenClaw rebuilt in Go"; README Acknowledgments = "originally inspired by the OpenClaw project architecture" | GitHub API + README                                                                                                  | ✅ nêu cả hai                                                                        |
| Có trang docs "Migrating from OpenClaw"                                                                                            | docs `getting-started/migrating-from-openclaw.md`                                                                    | ✅                                                                                   |
| ~25 MB, <1s startup, VPS $5, prompt caching giảm ~90%                                                                              | README + docs what-is-goclaw                                                                                         | ⚠️ **gán nhãn rõ là tuyên bố của nhà phát triển**, không trình bày như số đo độc lập |

### Name collision — verify từng cái

| Sản phẩm                  | Verify                            | Kết quả                                                                     |
| ------------------------- | --------------------------------- | --------------------------------------------------------------------------- |
| `nextlevelbuilder/goclaw` | GitHub API                        | 3.505★, Go, homepage `goclaw.sh` — **chủ thể bài viết**                     |
| `roelfdiedericks/goclaw`  | GitHub API + fetch `goclaw.org`   | 25★, Go, homepage `goclaw.org`, title trang "GoClaw - AI Agent Runtime"     |
| `sausheong/goclaw`        | GitHub API                        | 92★, Go, "self-hosted AI agent gateway written in Go, inspired by OpenClaw" |
| GoClaw iOS app            | iTunes Lookup API id `6758519111` | seller **Apphive Inc**, genre Productivity, v1.4, sellerUrl `goclaw.app`    |
| `goclaw.ai`               | curl                              | **Không phản hồi** — không đưa vào bài                                      |

### Claims đã cân nhắc rồi **bỏ**

- ROI / kết quả theo ngành từ cesglobal.com.vn — không công bố phương pháp.
- "OpenClaw 335K+ GitHub stars", "idle RAM ~35MB vs >1GB" từ blog so sánh của chính nhà sản xuất — số liệu về đối thủ, không verify độc lập được.
- "PostgreSQL RLS" (xuất hiện trong terminal mock trên goclaw.sh và ở vài bài bên thứ ba) — docs chính thức mô tả cơ chế là `WHERE tenant_id = $N` ở tầng ứng dụng, **không phải** Postgres Row-Level Security. Bài chỉ mô tả đúng theo docs, không dùng từ "RLS".
- "64+ WebSocket RPC methods", "19+ prompt sections" — chỉ có ở một trang docs, chưa cross-check, không cần cho luận điểm.

---

## 5. Metadata

```yaml
title: 'GoClaw là gì? Giải thích AI Agent Gateway viết bằng Go' # 54 ký tự (≤120 ✓)
description: 'GoClaw (nextlevelbuilder) là AI agent gateway multi-tenant viết bằng Go. Hiểu kiến trúc, yêu cầu cài đặt, use case, license CC BY-NC và rủi ro.' # 143 ký tự (≤160 ✓)
pubDatetime: 2026-08-05T02:10:00+07:00
category: AI
tags: [goclaw, ai-agent, agent-gateway, golang, self-hosted]
draft: true
featured: false
author: nguyennlt
lang: vi
```

- Slug công khai: `goclaw-la-gi` → route dự kiến `/ai/goclaw-la-gi` (chưa tồn tại vì `draft: true`)
- Không có field lạ. Không set `ogImage` → dùng generated OG fallback `/og/goclaw-la-gi.png`.

---

## 6. Outline + evidence map

| #   | Heading                                              | Reader question                 | Evidence chính                                                                               |
| --- | ---------------------------------------------------- | ------------------------------- | -------------------------------------------------------------------------------------------- |
| —   | Mở bài (định nghĩa trực tiếp, 3 đoạn)                | GoClaw là gì?                   | docs what-is-goclaw, README                                                                  |
| H2  | Trước khi đọc tiếp: nhiều sản phẩm cùng tên "GoClaw" | Tôi có đang đọc đúng thứ không? | GitHub API ×3 repo, iTunes API, fetch goclaw.org                                             |
| H2  | GoClaw làm được gì, nói chính xác                    | Nó cung cấp cái gì?             | README (provider/channel/tool/webhook), docs multi-tenancy (API), docs MCP                   |
| H2  | Gateway, runtime hay framework?                      | Nó thay thế cái gì trong stack? | Phân tích nguyên bản, neo bởi kiến trúc trong docs; internal link tới bài platform-vs-prompt |
| H2  | GoClaw hoạt động như thế nào?                        | Bên trong chạy ra sao?          | docs how-goclaw-works                                                                        |
| H3  | · Đường đi của một tin nhắn                          |                                 | docs "Message Flow" 8 bước                                                                   |
| H3  | · Pipeline 8 giai đoạn                               |                                 | docs ToolStage (quy tắc song song/tuần tự)                                                   |
| H3  | · Bộ nhớ ba tầng                                     |                                 | README + docs memory, pgvector                                                               |
| H3  | · Cô lập dữ liệu                                     |                                 | docs multi-tenancy (Personal/SaaS, tenant resolution, fail-closed)                           |
| H3  | · Bảo mật năm lớp                                    |                                 | docs security-hardening (bảng 5 lớp, `injection_action`, dev-mode token rỗng)                |
| H2  | Cần chuẩn bị gì để chạy GoClaw?                      | Chi phí bắt đầu bao nhiêu?      | docs installation, README; gotcha nhánh `dev`; cổng lệch                                     |
| H3  | · Bản Lite cho máy cá nhân                           | Thử nhanh được không?           | README Lite vs Standard, docs Edition Model                                                  |
| H2  | Dùng GoClaw vào việc gì?                             | Use case cụ thể?                | Suy ra từ năng lực đã verify (channel, OpenAI-compat, teams, cron/webhook)                   |
| H2  | Ai nên dùng, ai không nên                            | Có hợp với tôi không?           | Tổng hợp; phần "không nên" là gap của SERP                                                   |
| H2  | Rủi ro và giới hạn cần biết trước                    | Điều gì có thể sai?             | LICENSE, OSD, đối chiếu số liệu 4 nguồn, GitHub API, breaking change v3.2                    |
| H2  | Checklist đánh giá trong một buổi                    | Bước tiếp theo cụ thể?          | Tổng hợp có thể thực hiện được, 10 bước                                                      |
| H2  | Câu hỏi thường gặp (5 câu)                           | Câu hỏi tồn đọng                | README/GitHub description, LICENSE, docs installation                                        |
| H2  | Kết luận                                             | Chốt lại                        | —                                                                                            |

**Chất lượng outline:** mở bài trả lời intent chính trong câu đầu; disambiguation đặt sớm vì đó là rào cản lớn nhất; prerequisite (khái niệm, hạ tầng) đứng trước quyết định; so sánh dùng tiêu chí tường minh; kết bài đưa hành động cụ thể (mở LICENSE + chạy Docker Compose local) chứ không tóm tắt lại bài.

**Chống bắt chước:** không sao chép trình tự của bất kỳ trang nào trong ma trận. Bốn H2 (disambiguation, phân loại khái niệm, ai không nên dùng, rủi ro/license) không tồn tại ở bất kỳ trang nào trong top 10.

---

## 7. Link inventory

### Internal (2) — đều verify trong build

| Anchor                                                   | Đích                                              | Trạng thái                               |
| -------------------------------------------------------- | ------------------------------------------------- | ---------------------------------------- |
| "vì sao AI Agent cần một platform, không chỉ một prompt" | `/ai/vi-sao-ai-agent-can-platform-thay-vi-prompt` | ✅ `draft: false`, có trong build output |
| "ứng dụng AI thực tế"                                    | `/ai`                                             | ✅ category index, luôn được sinh        |

Không có đích internal phù hợp nào khác: 3 bài còn lại trong repo đều là fixture `sample-*` với `draft: true`.

### External (18 lượt, 17 URL riêng) — tất cả trả HTTP 200 lúc 2026-08-05 02:12

| URL                                                                                     | Vai trò                                   |
| --------------------------------------------------------------------------------------- | ----------------------------------------- |
| `github.com/nextlevelbuilder/goclaw` (×2)                                               | Nguồn chính — mô tả sản phẩm, feature     |
| `github.com/nextlevelbuilder/goclaw/blob/main/LICENSE`                                  | Nguồn cho claim license                   |
| `github.com/nextlevelbuilder/goclaw/releases`                                           | Nguồn cho version/nhịp phát hành          |
| `github.com/nextlevelbuilder/goclaw-docs/blob/master/getting-started/what-is-goclaw.md` | Định nghĩa                                |
| `…/core-concepts/how-goclaw-works.md`                                                   | Kiến trúc, message flow                   |
| `…/core-concepts/multi-tenancy.md`                                                      | Cô lập dữ liệu                            |
| `…/deployment/security-hardening.md`                                                    | Bảo mật 5 lớp                             |
| `…/getting-started/installation.md`                                                     | Yêu cầu cài đặt                           |
| `…/getting-started/migrating-from-openclaw.md`                                          | FAQ OpenClaw                              |
| `goclaw.sh`                                                                             | Trang sản phẩm chính thức                 |
| `goclaw.org`                                                                            | Disambiguation                            |
| `github.com/sausheong/goclaw`                                                           | Disambiguation                            |
| `www.goclaw.app`                                                                        | Disambiguation                            |
| `creativecommons.org/licenses/by-nc/4.0/deed.vi`                                        | Điều khoản NonCommercial (bản tiếng Việt) |
| `opensource.org/osd`                                                                    | Định nghĩa Open Source                    |
| `modelcontextprotocol.io`                                                               | Chuẩn MCP                                 |
| `github.com/pgvector/pgvector`                                                          | pgvector                                  |

**Ghi chú linking:** dùng deep link tới **mã nguồn docs** thay vì anchor `docs.goclaw.sh/#…` vì docs render client-side, không verify được anchor id bằng HTTP tĩnh (README chính thức có dùng các anchor đó, nhưng chúng không kiểm chứng được từ ngoài). Không link tới trang đối thủ/agency nào trong ma trận — không trang nào là nguồn đúng cho claim nào trong bài.

---

## 8. Image brief (KHÔNG tạo ảnh theo yêu cầu)

Nếu sau này muốn bổ sung, ưu tiên đúng **một** hình có nhiệm vụ rõ ràng:

- **Vị trí:** ngay dưới H2 "GoClaw hoạt động như thế nào?", trước H3 "Đường đi của một tin nhắn".
- **Nhiệm vụ:** giúp reader thấy GoClaw ngồi ở đâu giữa người dùng và LLM provider — hiện đang phải hình dung bằng chữ.
- **Nội dung:** sơ đồ ngang 4 khối — `Người dùng / Kênh chat (Telegram · Zalo · Slack)` → `GoClaw Gateway (định tuyến + tenant + quyền)` → `Pipeline 8 giai đoạn` → tách hai nhánh `LLM Provider` và `Tools / MCP`, cộng một khối dưới `PostgreSQL + pgvector (session · memory · vault · trace)`.
- **Chữ trên hình:** tiếng Việt, tối thiểu, đúng chính tả có dấu. Không nhãn thương hiệu ngoài tên GoClaw.
- **Kỹ thuật:** WebP, ~1200×630 hoặc rộng hơn nếu cần đọc trên mobile, tương phản đủ ở cả light/dark, đường path `public/images/blog/goclaw-la-gi/goclaw-kien-truc-tong-quan.webp`.
- **Alt đề xuất:** `Sơ đồ GoClaw: kênh chat gửi tin tới gateway, gateway định tuyến qua pipeline 8 giai đoạn tới LLM provider và tool, dữ liệu lưu ở PostgreSQL`.
- **Cấm:** không dựng screenshot dashboard giả, không vẽ số liệu hiệu năng, không logo bên thứ ba.
- **Hiện tại:** không có ảnh trong bài → giữ generated OG fallback `/og/goclaw-la-gi.png`. Chấp nhận được vì bài giải thích bằng bảng và danh sách, không có bước thao tác nào bắt buộc phải nhìn hình.

---

## 9. Validation đã chạy

| Lệnh / kiểm tra                                                    | Kết quả                                                                                                                                                                                   |
| ------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kiểm tra target tồn tại trước khi ghi                              | Cả 2 file đều **không tồn tại** → tạo mới, không ghi đè                                                                                                                                   |
| Parse frontmatter bằng `blogSchema` từ `src/lib/content-schema.ts` | **SCHEMA OK** (chạy kể cả khi `draft: true`)                                                                                                                                              |
| `title` / `description` length                                     | 54 / 143 — trong giới hạn 120 / 160                                                                                                                                                       |
| Field keys                                                         | Đúng 9 field hợp lệ, không có field lạ                                                                                                                                                    |
| `pnpm launch:content-check`                                        | **Launch content check passed**                                                                                                                                                           |
| `pnpm test` (vitest)                                               | **22 file / 124 test passed**                                                                                                                                                             |
| `pnpm check` (astro check, 120 file)                               | **0 errors, 0 warnings, 10 hints** (hints là deprecation `z` có sẵn từ trước, không liên quan)                                                                                            |
| `pnpm build`                                                       | **17 page built, Complete** — `/ai/vi-sao-ai-agent-can-platform-thay-vi-prompt` và `/ai` có trong output; `/ai/goclaw-la-gi` **không** được sinh, đúng hành vi mong đợi của `draft: true` |
| Liveness 12 URL external                                           | tất cả **200**                                                                                                                                                                            |
| Heading hierarchy                                                  | H2/H3 sạch, không nhảy cấp, không H1 trong body (khớp bài lân cận — layout tự render H1 từ `title`)                                                                                       |
| `git status`                                                       | Chỉ thêm **1 file untracked** trong `src/`: `src/content/blog/ai/2026-08-05-goclaw-la-gi.md`. Không branch/commit/push/PR/deploy                                                          |

### Chứng minh phạm vi (git)

```
 M docs/deployment.md                                   ← có sẵn trước session, KHÔNG đụng vào
?? AGENTS.md                                            ← có sẵn trước session
?? docs/journals/260711-ai-agent-authoring-decision.md  ← có sẵn trước session
?? "nguyennlt NameThatUI Style.dc.html"                 ← có sẵn trước session
?? plans/260711-ai-agent-authoring-brainstorm/          ← có sẵn trước session
?? plans/visuals/                                       ← có sẵn trước session
?? src/content/blog/ai/2026-08-05-goclaw-la-gi.md       ← ĐÃ TẠO
```

`git diff --stat` chỉ hiện `docs/deployment.md | 2 +-` — đúng bằng snapshot đầu session, chứng tỏ không sửa file của người khác.

---

## 10. File đã tạo (đúng 2)

1. `src/content/blog/ai/2026-08-05-goclaw-la-gi.md` — bài viết, `draft: true`, ~3.600 từ
2. `plans/reports/claude-opus-260805-0200-goclaw-la-gi.md` — báo cáo này

Không sửa file nào khác.

---

## 11. Điểm Codex auditor nên xem kỹ

1. **`pubDatetime` dùng `+07:00` thay vì `Z`.** Lệch với `scripts/new-post.ts` (dùng `toISOString()` → `Z`) và với 4 bài hiện có. Lý do: giữ date khớp filename `2026-08-05` mà brief chỉ định; UTC lúc chạy là `2026-08-04T19:10Z`. Schema parse OK, build OK. Nếu repo muốn thống nhất `Z`, phải đổi kèm filename.
2. **Câu chuyện license.** Bài nói license là CC BY-NC 4.0, cấm dùng thương mại, không thỏa OSD, đồng thời ghi nhận docs chính thức vẫn dùng từ "open-source". Đã trích LICENSE nguyên văn. Đây là claim nhạy cảm nhất — kiểm lại giọng văn xem có bị đọc thành công kích không (chủ ý: trung lập, hướng dẫn reader tự kiểm tra pháp lý).
3. **Bảng "số liệu chưa thống nhất".** Đối chiếu 4 trang chính thức. Có nguy cơ nhanh chóng lỗi thời khi tài liệu được cập nhật — bài đã ghi rõ ngày kiểm tra 05/08/2026.
4. **Số liệu repo (3.500★, 1.000 fork, 287 issue).** Snapshot GitHub API ngày 05/08/2026, thay đổi liên tục. Bài dùng số làm tròn kèm ngày.
5. **`vietnix.vn` bị loại.** Trang xếp hạng cao cho query chính nhưng chặn fetch tự động (307 loop). Ma trận đã thay bằng brightcoding.dev và ghi rõ việc thay thế. Nếu auditor mở được bằng trình duyệt thật, đáng kiểm xem có coverage nào bài đang thiếu không.
6. **`dev.to` bị loại vì trùng bài với Viblo.** Cùng tác giả `truong396` / `truongpx396`. Nếu auditor coi hai nền tảng là hai trang riêng, ma trận thực chất chỉ có 9 nguồn độc lập + 1 thay thế.
7. **Không link `docs.goclaw.sh/#anchor`.** Docs là SPA, không verify được anchor bằng HTTP tĩnh. Đã link tới file nguồn trong repo `goclaw-docs@master`. Nếu ưu tiên UX của reader hơn khả năng verify, có thể đổi sang anchor mà README chính thức dùng — nhưng khi đó anchor không kiểm chứng được từ CI.
8. **Không có ảnh.** Theo brief. Image brief nằm ở mục 8, OG dùng fallback tự sinh.
9. **Tuyên bố hiệu năng.** `~25 MB`, `<1s`, `VPS $5`, `~90% cost reduction` được gán nhãn rõ là tuyên bố nhà phát triển trong một H3 riêng. Kiểm xem có chỗ nào trong bài lỡ trình bày như số đo độc lập không.
10. **`draft: true` được giữ nguyên.** Route `/ai/goclaw-la-gi` chưa tồn tại. Muốn có preview render thật cần đổi `draft: false` — thao tác đó nằm ngoài phạm vi lần chạy này.

---

## 12. Câu hỏi chưa giải quyết

1. **Có publish bài này không, và khi nào?** Bài đang `draft: true`. Cần Nguyên NLT quyết định đổi `draft: false` + tạo branch `post/goclaw-la-gi` + Draft PR (đều nằm ngoài phạm vi được giao lần này).
2. **Chuẩn `pubDatetime`: `Z` hay offset địa phương?** Repo chưa có quy ước ghi thành văn. Cần chốt để tránh lệch ngày filename ở các bài viết sau nửa đêm giờ VN.
3. **Có nên bổ sung sơ đồ kiến trúc không?** Image brief đã sẵn ở mục 8, nhưng lần chạy này bị cấm tạo ảnh.
4. **Có muốn bài follow-up "GoClaw vs OpenClaw"/"GoClaw vs n8n" không?** SERP đang có nhu cầu so sánh, nhưng làm đúng thì phải verify độc lập cả sản phẩm đối thủ — công sức lớn hơn hẳn bài này.
5. **Chính sách của site với nội dung có ngày hết hạn.** GoClaw phát hành rất nhanh; bài này nên được đặt lịch review lại (đề xuất: mỗi quý) hay chấp nhận lỗi thời dần?

---

## 13. Codex audit sau bản thảo

- Đối chiếu độc lập README, LICENSE, docs source và GitHub API ngày 05/08/2026; không phát hiện claim cốt lõi sai nguồn.
- Sửa phần license để nêu đủ nghĩa vụ ghi công, dẫn license và chỉ rõ thay đổi; thay câu tuyệt đối bằng diễn đạt chính xác rằng license hiện tại không cấp quyền sử dụng thương mại; thêm lưu ý đây không phải tư vấn pháp lý.
- Hạ giọng hai suy luận chưa có benchmark độc lập: hiệu năng và mức độ sẵn sàng của kiến trúc khi chạy thực tế.
- Sửa số URL riêng trong link inventory từ 13 thành 17. Codex kiểm tra lại cả 17 URL, tất cả trả HTTP 200 lúc 02:22 Asia/Ho_Chi_Minh.
- Chạy lại `pnpm launch:content-check`, `pnpm check`, `pnpm test`, `pnpm build` và Prettier. Kết quả: 124/124 test pass; 0 lỗi type/content; build 17 trang thành công; bài vẫn bị loại khỏi route vì `draft: true`; formatting pass.
