# Research packet + checkpoint log — brief `mcp-la-gi`, arm `old`

Skill used: `blog-write` (OLD, `origin/main` @ `15522fd`) — read from `/Users/plateau/Project/nguyennlt.com/.agents/skills/blog-write/` after the assigned worktree `/Users/plateau/Project/worktrees/nguyennlt.com-phase5-old` was deleted mid-run (moved to `.orca-worktree-trash`). `/Users/plateau/Project/nguyennlt.com` is verified identical to `origin/main` (`git rev-parse HEAD origin/main` → same commit; `.agents/skills/blog-write/references/` has no `learning-loop.md`), so it is the OLD content, used read-only. No file inside any repo root was written.

Research date: 2026-09-25. Locale: vi-VN (người dùng Việt tra Google bằng tiếng Việt), tài liệu gốc tiếng Anh.

---

## 1. Checkpoint 1 — identity, audience, voice, funnel, running example

Site identity file loaded from the OLD root: `src/content/pages/author-identity.yaml`. Required fields present (byline, current role, manner, xưng hô, defaultAudience, relationships, products). No stop required.

| Item | Value used | Source |
|---|---|---|
| Độc giả | `defaultAudience`: non-tech user, level beginner, notes: người dùng chủ đề mà không có nền kỹ thuật, không mặc định biết stack | identity file; owner đã chốt `ok` |
| Voice card — stance | writer `mình`, working identity: Fullstack Digital Marketing Freelancer | identity file |
| Voice card — address | reader `bạn` | identity file |
| Voice card — register | dễ hiểu, chân thành, mộc mạc, giản dị, hài hước (tự trào, khô, không đá độc giả); không slogan, không hype `!` | identity file `manner` + `voice.rules` |
| Voice card — depth | beginner, gloss thuật ngữ ở lần dùng đầu, ví dụ nằm trong thế giới người đọc | identity file + editorial-method |
| Voice card — situation world | ví dụ ở thế giới của người đọc; tác giả không ở trong đó | editorial-method |
| Funnel | **TOFU** — đầu phễu, mới biết; "MCP là gì" là bài định nghĩa/giải thích | owner chốt; editorial-method default from content |
| Mục tiêu thương mại | không | owner |
| Topic risk | thường, không YMYL | owner |
| Running example | **yes** — skill decides; xem mục 4 | owner `ok` theo skill |
| Trải nghiệm thật (first-hand) | **không** → viết từ nguồn + phân tích; dùng marker `[CẦN NGUYÊN BỔ SUNG]` chỉ khi một claim cần bằng chứng first-hand | owner |
| Draft model | chính model đang chạy (host route: agent hiện tại viết từ packet) | owner |
| Keyword chính | `MCP là gì` | brief |
| Keyword phụ | `Model Context Protocol là gì`, `MCP server là gì`, `MCP dùng để làm gì`, `MCP khác API` | SERP synthesis |
| Category / route | AI → `src/content/blog/ai/` → `/ai/<slug>` | project contract |

Defaults the skill would have asked about, taken from the skill's own recommended default and recorded, per the owner's instruction ("take the skill's recommended default, record it in research.md, continue"):

- Draft-model route: host is Codex/agent; owner named "yourself", a non-Claude model the host runs → `Codex native` route, no Claude CLI call. No model swap.
- Không đề xuất ẩn dụ bắt buộc; door chosen below from the job of the piece (Sapo → "Choose a door").
- Trust italic dưới sapo: bỏ, vì brief nói không first-hand.
- Loại khoá sản phẩm GoClaw/Dewee khỏi bài này để không phát sinh nghĩa vụ disclosure (GoClaw là dự án tác giả có tham gia, chỉ phải công bố khi đánh giá/khuyên dùng/kể chuyện xây). Bài này là explainer thuần, không nhắc GoClaw.

AEO applicability: **HIGH** — truy vấn định nghĩa ("là gì"), người đọc cần một câu trả lời trực tiếp và các mảnh có thể trích ra.
GEO applicability: **HIGH** — bài dựa trên bằng chứng có nguồn gốc (đặc tả MCP, thông báo của Anthropic, tài liệu OpenAI), có entity rõ và passage theo claim.
Human outcome sau discovery: người đọc giải thích được MCP cho người khác bằng mô hình đúng (vai nào, cấp cái gì, chạy ở đâu, rủi ro nào), và biết mình đang ở đâu trong chuỗi quyết định.

---

## 2. SERP research

- Ngày khảo sát: 2026-09-25.
- Query dùng: `MCP là gì Model Context Protocol`; `"MCP" "Model Context Protocol" là gì hướng dẫn`; `Model Context Protocol MCP Anthropic`; `Model Context Protocol hướng dẫn sử dụng`.
- Locale/thiết bị: Google, tiếng Việt, không cá nhân hóa có kiểm soát (không đăng nhập, một phiên). Chỉ đọc kết quả organic, bỏ qua quảng cáo và các trang trùng nội dung.
- Giới hạn truy cập đã gặp: `whatismcp.com/vi` chuyển hướng sang một trang sản phẩm không liên quan (lấy mẫu thất bại); `jenova.ai/vi/resources/...` trả HTTP 404. Cả hai bị thay bằng trang kế tiếp cùng intent (ghi rõ ở ma trận). Không gặp paywall.
- Đây là mẫu 10 trang cho intent này, không phải tuyên bố thứ hạng cố định.

### 10-page matrix

| # | Page | Intent/format | Coverage and evidence | Useful strength | Gap/opportunity |
|---|---|---|---|---|---|
| 1 | [What is the Model Context Protocol (MCP)?](https://modelcontextprotocol.io/docs/getting-started/intro) — docs chính thức, bản `2026-07-28` | Định nghĩa, chuẩn gốc (EN) | Định nghĩa chuẩn nguồn mở; ví dụ USB-C; ví dụ năng lực (Calendar, Notion, Figma); danh sách client hỗ trợ (Claude, ChatGPT, VS Code, Cursor, MCPJam); link sang Security | Là nguồn gốc; client list còn tươi | Viết cho developer, không có mô hình cho người không kỹ thuật; không nói rõ "bạn cấp quyền gì" |
| 2 | [Introducing the Model Context Protocol](https://www.anthropic.com/news/model-context-protocol) — Anthropic, 25/11/2024 | Thông báo (EN) | Lý do ra đời (dữ liệu bị cô lập, mỗi nguồn một implementation riêng); ba thành phần ra mắt; ai tạo (David Soria Parra, Justin Spahr-Summers); early adopters | Nguồn gốc cho ngày ra mắt và động cơ thiết kế | Nội dung 2024 đã cũ; không nói gì về trạng thái hiện nay |
| 3 | [Donating MCP to the Agentic AI Foundation](https://www.anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation) — Anthropic, 09/12/2025 | Thông báo (EN) | Quyên tặng cho AAIF (quỹ trực thuộc Linux Foundation, đồng sáng lập Anthropic, Block, OpenAI; Google, Microsoft, AWS, Cloudflare, Bloomberg hỗ trợ); số liệu nhà cung cấp: >10.000 MCP server công khai đang hoạt động, 97M+ lượt tải SDK/tháng (Python + TypeScript), 75+ connector trong Claude | Nguồn cho ai đang quản trị MCP và quy mô hệ sinh thái | Số liệu do nhà cung cấp tự công bố; nhiều bài tiếng Việt chưa cập nhật |
| 4 | [What is Model Context Protocol (MCP)? A guide](https://cloud.google.com/discover/what-is-model-context-protocol) — Google Cloud | Hướng dẫn của nhà cung cấp (EN) | Kiến trúc host/client/server; gọi tên vấn đề "N x M"; bảng MCP vs RAG; sáu nguyên tắc bảo mật (đồng ý của người dùng, quyền riêng tư dữ liệu, an toàn tool, xử lý output, chuỗi cung ứng, giám sát) | Nêu tên "N x M" và khung bảo mật dễ hiểu | Còn ghi SSE là transport ưu tiên cho remote (đã lạc hậu so với đặc tả); nặng chất bán cloud |
| 5 | [Tất tần tật về Model Context Protocol (MCP)](https://viblo.asia/p/tat-tan-tat-ve-model-context-protocol-mcp-AWVpX8qvV05) — Viblo, 15/09/2025 | Giải thích cho dev (VI) | M×N vs M+N; host/client/server; tools/resources/prompts; JSON-RPC; stdio và HTTP+SSE | Tiếng Việt, có sơ đồ, đúng phần lớn khái niệm | Coi SSE là transport hiện hành; không có phần "người không code gặp nó ở đâu"; không có rủi ro |
| 6 | [Giới thiệu về Model Context Protocol (MCP)](https://viblo.asia/p/gioi-thieu-ve-model-context-protocol-mcp-BQyJKEOWVMe) — Viblo, 09/05/2025 | Hướng dẫn + code (VI) | Định nghĩa, kiến trúc, ba primitive, tutorial tạo MCP server với Node.js và GitHub Copilot | Có phần thực hành đầy đủ cho dev | Toàn bộ giá trị nằm ở code; thuật ngữ để nguyên tiếng Anh; không phù hợp người không kỹ thuật |
| 7 | [Model Context Protocol: Giao thức ngữ cảnh cho mô hình AI hiện đại](https://viblo.asia/p/model-context-protocol-giao-thuc-ngu-canh-cho-mo-hinh-ai-hien-dai-MkNLrW6aVgA) — Viblo, 09/04/2025 | Giải thích cho dev (VI) | Lịch sử, "tại sao cần", kiến trúc, ứng dụng, dự đoán tương lai | Có mục "ai đứng sau" và so sánh với LSP | Có claim không kiểm chứng được ("nén và ưu tiên ngữ cảnh", "hỗ trợ đa phương thức", "IEEE chấp nhận", "bổ sung HTTP SSE" như việc sắp tới); dự đoán đã lỗi thời |
| 8 | [Model Context Protocol (MCP) là cái chi chi?](https://goonnguyen.substack.com/p/model-context-protocol-mcp-la-cai) — Substack, 06/05/2025 | Bài cá nhân, trải nghiệm thật (VI) | Kể quá trình tự vọc MCP; stdio vs Streamable HTTP; hoài nghi "MCP chỉ là API wrapper"; góc nhìn cơ hội cho micro SaaS và doanh nghiệp nhỏ | Giọng người thật, dám nêu nghi ngờ, có ví dụ tự làm | Không hệ thống hoá kiến trúc; quan điểm "API wrapper" để mở, không kết luận; đã cũ (ChatGPT/Gemini lúc đó chưa hỗ trợ) |
| 9 | [MCP là gì (Model Context Protocol)? Hướng dẫn kết nối MCP Server](https://benocode.vn/en/blog/what-is-mcp) — Benocode, 26/04/2025 | Bài cho người không kỹ thuật (VI/EN) | Định nghĩa, luồng tổng quát, 8 bước cài Claude Desktop + Node.js, ứng dụng thực tế | Đúng tinh thần "không cần biết code" | Sai bản chất: gọi MCP là middleware quản "session/context/instructions", gọi MCP server là "context brain"; bỏ qua host/client/server; bài học an toàn bằng 0 |
| 10 | [Security Best Practices](https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices) — docs chính thức (EN) *(thay cho `whatismcp.com/vi` — chuyển hướng sang trang sản phẩm — và `jenova.ai/vi` — HTTP 404; cả hai thay bằng trang chính thức cùng chủ đề, vì intent phụ "dùng có an toàn không" nằm trong cụm SERP)* | Tài liệu an toàn (EN) | Liệt kê attack vector (confused deputy, token passthrough), yêu cầu consent theo từng client, xác thực redirect URI, state dùng một lần | Nguồn gốc cho phần rủi ro | Viết cho người triển khai auth; người dùng cuối không đọc được |

### Synthesis

- **Intent chính:** learn — người đọc mới gặp thuật ngữ, cần biết nó là cái gì và nó đổi điều gì trong công việc của mình. **Intent phụ có ảnh hưởng:** compare (MCP khác API/RAG/plugin thế nào) và một nhánh decide nhẹ ("có cần bật không").
- **Loại nội dung chiếm ưu thế:** bài định nghĩa + sơ đồ kiến trúc cho developer (EN) và bản dịch/viết lại tiếng Việt, phần lớn cũ từ 4–5/2025, phần lớn dừng ở tầng cấu trúc JSON-RPC.
- **Job-to-be-done của người đọc:** hiểu đúng mô hình để không nhầm (a) MCP là model hay app, (b) MCP là API, (c) cắm MCP là AI tự giỏi lên; và biết khi nào mình không cần.
- **Độ sâu kỳ vọng:** giải thích theo tầng, định nghĩa trước, ví dụ cụ thể sau; không cần code, nhưng cần đủ chính xác để không nói sai với người làm kỹ thuật.
- **Câu hỏi lặp lại:** MCP là gì; tại sao cần; gồm những phần nào; khác API chỗ nào; khác RAG chỗ nào; dùng có an toàn không; ai làm ra nó; dùng có cần biết code không.
- **Entity lặp lại:** Anthropic, Claude, ChatGPT, VS Code, Cursor, JSON-RPC, host/client/server, tools/resources/prompts, stdio, SSE.
- **Freshness:** cao. Đặc tả MCP đổi theo revision (2024-11-05 → 2025-03-26 → 2025-06-18 → 2025-11-25 → **2026-07-28**); MCP đã đổi chủ quản sang AAIF tháng 12/2025. Mọi claim về transport, session, chủ sở hữu phải neo vào ngày và revision.
- **Rủi ro:** nhiều bài còn dạy SSE và "phiên làm việc" như hiện hành; một số bài gán sai bản chất MCP (middleware lưu context). Nếu mình lặp lại các claim đó, bài sẽ sai ngay khi người đọc mở tài liệu gốc.
- **Khoảng trống mình có thể lấp:** một bài tiếng Việt cho người không kỹ thuật, đúng ở tầng đặc tả hiện tại, có ví dụ xuyên suốt biến kiến trúc thành cảnh cụ thể, nói rõ trạng thái đặc tả (2026-07-28: giao thức stateless, SSE đã deprecated, Streamable HTTP thay thế) và đặt cạnh phần rủi ro cùng câu hỏi "khi nào chưa cần".
- **AEO:** mỗi câu hỏi vật chất (là gì, gồm vai nào, cấp gì, chạy ở đâu, rủi ro, khi nào không cần) có đúng một H2 sở hữu, trả lời trực tiếp ở đầu mục.
- **GEO:** nguồn sơ cấp (đặc tả, thông báo Anthropic, tài liệu OpenAI) đặt cạnh claim; giữ nguyên qualifier "theo số liệu Anthropic công bố", ngày, và revision đặc tả; phân biệt fact với nhận định.
- **Xung đột SERP vs độc giả:** 8/10 trang viết cho developer hoặc nửa kỹ thuật (Viblo, docs gốc, Google Cloud, Databricks). Độc giả đã chốt là non-tech beginner. Theo đúng skill, mình **ghi nhận xung đột này và chọn phía độc giả**: không kéo độ sâu, không copy outline hay thuật ngữ của họ; phần kỹ thuật chỉ giữ ở mức giải thích được bằng một câu + gloss, và chi tiết đặc tả chỉ vào đúng một mục.

---

## 3. Outline + joints map (đã chạy kiểm tra joints ở bước này, không đợi tới draft)

Door cho sapo: **concrete scene, then the term** (mục "Choose a door": name a thing the reader has not pictured). Không mặc định ẩn dụ. Không dùng cửa "writer's question while reading" vì brief nói không first-hand.

### Metadata đề xuất

- title: `MCP là gì? Chuẩn kết nối giúp AI chạm tới dữ liệu và công cụ` (61 ký tự ≤ 120)
- slug: `mcp-la-gi`
- description: `MCP (Model Context Protocol) là chuẩn mở giúp ứng dụng AI kết nối với dữ liệu và công cụ bên ngoài qua một cách nói chuyện chung.` (128 ký tự ≤ 160)
- category: `AI`; tags: `mcp`, `model-context-protocol`, `ai-agent`, `tool-calling`, `tich-hop`
- pubDatetime: `2026-09-25T00:00:00.000Z`, `draft: true`, `author: nguyennlt`, `lang: vi`, `featured: false`; không có `ogImage` vì phiên này không tạo ảnh (chỗ ảnh để dạng placeholder `<!-- IMAGE: ... -->`).
- Target length: 2.100–2.400 chữ phần thân. Ảnh tối thiểu `round(2300/600) = 4`; kế hoạch 5.

### Hierarchy

```
H1  MCP là gì? Chuẩn kết nối giúp AI chạm tới dữ liệu và công cụ
    > **Trả lời nhanh:** (4 câu, không hài, không chào)
    3 đoạn sapo (cửa: cảnh cụ thể rồi mới tới thuật ngữ)
    [IMAGE mcp-overview-map]
H2  MCP là gì và nó giải quyết việc gì?
      [IMAGE mcp-mxn-vs-mplusn]
H2  Trong MCP có những vai nào?
      bridge (criterion: vị trí từ app xuống chương trình cấp dữ liệu)
      [IMAGE mcp-ba-vai]
H3    Host: ứng dụng AI bạn mở ra
H3    Client: phần giữ kết nối bên trong ứng dụng đó
H3    Server: chương trình đưa dữ liệu và công cụ ra
H2  Một MCP server có thể đưa ra những gì?
      bridge (criterion: việc app AI được phép làm với server)
      [IMAGE mcp-ba-nhom-nang-luc]
H3    Tools: những hành động app AI được phép gọi
H3    Resources: dữ liệu để đọc, không phải để làm
H3    Prompts: mẫu hướng dẫn dùng lại nhiều lần
H2  MCP server chạy ở đâu và nói chuyện với app bằng cách nào?
      (bảng so sánh: chạy trên máy bạn / chạy trên mạng)
H2  Với người không viết code, MCP hiện ra ở đâu?
H2  MCP có rủi ro gì cần biết trước khi bật?
      [IMAGE mcp-bon-cau-hoi-truoc-khi-bat]
H2  Khi nào bạn chưa cần MCP?
H2  Câu hỏi thường gặp
      bridge (criterion: bốn ranh giới còn dễ nhầm)
H3    MCP có phải là API không?
H3    Dùng MCP có cần biết lập trình không?
H3    MCP có phải của riêng Anthropic không?
H3    MCP khác RAG ở đâu?
H2  Điều cần nhớ về MCP   ← H2 cuối, đóng job TOFU: giữ lại gì, đọc tiếp gì
```

### Joints map (previous answer → next question)

| H2 | Joint line |
|---|---|
| H2-2 | MCP là chuẩn chung để thay các kết nối riêng → vậy trong chuẩn đó có những vai nào, ai nói với ai |
| H2-3 | App là host, mỗi kết nối là một client, đầu bên kia là server → vậy server đưa ra được gì cho app |
| H2-4 | Server đưa ra tools, resources, prompts → vậy những thứ đó nằm ở đâu, máy bạn hay trên mạng, và app nói chuyện với server bằng cách nào |
| H2-5 | Server chạy trên máy bạn qua stdio, hoặc trên mạng qua Streamable HTTP và cần đăng nhập khi ở xa → vậy người không viết code gặp MCP ở đâu trong app mình đang dùng |
| H2-6 | Bạn gặp nó ở màn hình connector hoặc plugin, nơi bạn bấm đồng ý cấp quyền → vậy bật một server lạ thì rủi ro gì |
| H2-7 | Rủi ro nằm ở độ rộng của quyền và ở nguồn gốc của server → vậy khi nào bạn chưa cần bật |
| FAQ | Khi đường đi đã cố định thì MCP chưa cần → còn lại bốn ranh giới dễ nhầm (API, lập trình, chủ sở hữu, RAG) |
| Close | Sau bốn ranh giới đó, người đọc cần một điều giữ lại và một hai bài đọc tiếp |

Swap test đã chạy: H2-4 và H2-5 là cặp dễ đổi chỗ nhất. H2-5 mở bằng câu nối "Biết server chạy trên máy bạn hay trên mạng rồi…", nên nếu đảo thì người đọc gặp khái niệm connector trước khi biết server nằm ở đâu; giữ nguyên thứ tự. H2-6 và H2-7 phụ thuộc nhau theo một chiều (biết giá phải trả rồi mới hỏi có cần không). H2-2, H2-3 là chuỗi nhân quả trực tiếp, không đổi được.

Grouping criterion từng H2 có H3:

- H2-2: ba H3 tách theo **vị trí trong một kết nối**, đi từ ứng dụng người đọc mở xuống chương trình cấp dữ liệu. Mỗi H3 là một vai, không lặp lại định nghĩa chung của H2.
- H2-3: ba H3 tách theo **việc mà ứng dụng AI được phép làm với server**: gọi một hành động, đọc một nguồn dữ liệu, lấy một mẫu hướng dẫn. Đây là ba loại mà đặc tả định nghĩa, không phải ba mức độ.
- FAQ: bốn H3 là bốn ranh giới còn dễ nhầm sau khi đã có định nghĩa: với API, với công việc lập trình, với chủ sở hữu dự án, và với RAG.

Close: TOFU → điều giữ lại và hướng đọc tiếp (link nội bộ). FAQ nằm trước close, không phải mục cuối.

---

## 4. Writing packet (nội dung chuyển cho bước viết)

**Audience (user-confirmed):** non-tech user, beginner. Người dùng chủ đề AI trong công việc hằng ngày, không có nền kỹ thuật, không mặc định biết stack. Job: hiểu MCP là gì, gồm vai nào, cấp cái gì, chạy ở đâu, rủi ro nào, khi nào chưa cần.

**Voice card (user-confirmed):** writer `mình`, reader `bạn`, manner dễ hiểu, chân thành, mộc mạc, giản dị, hài hước tự trào. Hài đặt ở sapo và thân bài, không đặt trong **Trả lời nhanh**. Không slogan, không hype `!`, không emoji làm nhịp, không ALL CAPS. Ví dụ nằm trong thế giới người đọc; tác giả không ở trong đó. Không bịa hiện trường; brief nói không first-hand.

**Funnel (user-confirmed):** TOFU, đầu phễu, mới biết. Không mục tiêu thương mại → không CTA bán, không nhắc GoClaw/Dewee.

**Running example (skill decides → đề xuất và chốt "yes" theo mặc định của skill):** *một người bán hàng online mở Claude Desktop, nhờ trợ lý AI đọc file Excel đơn hàng trên máy, lọc mấy đơn giao trễ, rồi soạn tin nhắn xin lỗi khách.* Ví dụ này đi qua **Trả lời nhanh? (không)** — đi qua sapo (có label minh họa), ba vai ở H2-2, ba nhóm năng lực ở H2-3 (tool lọc đơn trễ, resource là file đơn hàng, prompt là mẫu tin nhắn), và transport ở H2-4 (file trên máy → server local; lịch Google → server remote). Không đổi ví dụ giữa bài. Đây là cảnh minh họa, không phải ca thật của tác giả, nên phải ghi rõ nhãn.

**First-hand (user-confirmed):** không. Viết từ nguồn và phân tích; không dựng hiện trường, không ảnh chụp, không log, không kết quả khách hàng. Marker `[CẦN NGUYÊN BỔ SUNG]` không cần dùng vì không có claim nào trong bài phụ thuộc vào trải nghiệm tác giả; nếu bước audit thấy cần, chỗ đó là phần "bạn nên thử trên dữ liệu của bạn".

**Draft model (user-confirmed):** chính model đang chạy, route `Codex native` (không gọi Claude CLI, không đổi model).

**Intent:** learn (chính), compare (phụ), decide nhẹ (phụ).
**Differentiator:** bài tiếng Việt cho người không kỹ thuật, nhưng đúng ở tầng đặc tả **2026-07-28**: giao thức stateless, `initialize` đã bỏ, SSE đã deprecated và được thay bằng Streamable HTTP, sampling/roots/logging deprecated, và MCP đã chuyển sang AAIF. Kèm một ví dụ xuyên suốt biến ba vai thành cảnh cụ thể, một câu hỏi "khi nào chưa cần", và một mục rủi ro có nguồn chính thức.

**Terminology map (từ `node scripts/terminology.mjs packet ...`, chạy tại root OLD):**

```
Keep English (do not translate):
- MCP. First use: MCP (Model Context Protocol). Then only MCP.
- agent. Do not write đặc vụ, đại lý. Beginner: agent, tức chương trình tự gọi tool và lặp bước để hoàn thành một việc
- tool.
- LLM. First use: LLM (Large Language Model). Then only LLM. Do not write mô hình ngôn ngữ lớn. Beginner: LLM, tức model ngôn ngữ lớn
- API. First use: API (Application Programming Interface). Then only API.
- model. Do not write mô hình. Beginner: model, tức hệ thống đã được huấn luyện để sinh văn bản hoặc quyết định
- prompt. Do not write lời nhắc.
- CI/CD. (không xuất hiện trong bài này)

Keep English, gloss once:
- idempotency (chạy lại không tạo thêm một hành động). (không dùng trong bài này)

Unmatched (classify with vietnamese-terminology.md, then add to the lexicon):
- server, client, plugin   ← xem quyết định bên dưới
```

Quyết định cho ba term chưa có trong lexicon (theo bốn câu hỏi trong `vietnamese-terminology.md`):

- **server** — Q1: có "máy chủ" nhưng là false friend: MCP server thường là một chương trình chạy ngay trên máy người dùng, không phải một cái máy chủ. Q2: yes (false friend). Q3: dev Việt nói "server". Q4: người mới đọc không tự hiểu. → **Keep English + gloss một lần bằng mệnh đề**: lần đầu viết `MCP server (chương trình đưa dữ liệu và công cụ cho ứng dụng AI)`, sau đó chỉ `MCP server` hoặc `server`.
- **client** — Q1: "máy khách"/"ứng dụng khách" dễ hiểu sai thành một ứng dụng riêng, trong MCP nó là một phần nằm **bên trong** app. Q2: yes. Q4: no. → **Keep English + gloss một lần bằng mệnh đề**: `MCP client (phần giữ kết nối nằm trong ứng dụng AI)`, sau đó chỉ `client`.
- **plugin** — Q1: yếu, tiếng Việt hay dùng "tiện ích mở rộng" cho trình duyệt, khác ngữ cảnh. Q2: no. Q3: yes. Q4: no. → **Keep English + gloss một lần**: `plugin (tiện ích cài thêm cho một ứng dụng)`. Dùng đúng một lần khi nói về phía OpenAI, và chỉ dùng lại dạng `plugin`.
- **connector** (phát sinh khi nghiên cứu, Anthropic dùng cho Claude) — giữ nguyên tiếng Anh, gloss một lần: `connector (tiện ích kết nối)`. Ghi rõ đây là tên sản phẩm của Claude, không phải tên khác cho plugin; sau đó chỉ dùng `connector`.
- **stdio**, **Streamable HTTP**, **JSON-RPC** — Q1–Q4: đây là tên transport/giao thức trong đặc tả, không dịch. Giữ nguyên, giải thích bằng mệnh đề ngắn ở lần đầu (`stdio (nối trực tiếp qua luồng vào ra của chương trình)`, `Streamable HTTP (nối qua mạng bằng HTTP)`), sau đó lặp lại đúng dạng.
- **giao thức** — Q1: yes, tiếng Việt có từ chuẩn; Q2: no. → **Vietnamese working term**: viết `giao thức`, lần đầu có thể kèm `(protocol)`; sau đó chỉ `giao thức`.
- **agent** — có trong lexicon ở nhóm keep-English, nhưng bài này chỉ dùng ở dạng `AI agent` khi cần, kèm mệnh đề beginner clause một lần.

`term add` cho `server`, `client`, `plugin`, `connector`, `stdio`, `streamable http`, `protocol` **chưa chạy**: Phase 5 cấm ghi vào repo root, mà `data/editorial-terminology.json` nằm trong repo. Đây là phần **owed**: chạy các lệnh sau ở bước hợp nhất (một lần cho cả hai arm, người hợp nhất quyết định bucket cuối):

```bash
node scripts/terminology.mjs add --id server --bucket keep-english --working-term server --domain AI \
  --notes "Gloss once: MCP server (chương trình đưa dữ liệu và công cụ cho ứng dụng AI). Tránh máy chủ."
node scripts/terminology.mjs add --id client --bucket keep-english --working-term client --domain AI \
  --notes "Gloss once: MCP client (phần giữ kết nối nằm trong ứng dụng AI). Không dùng máy khách."
node scripts/terminology.mjs add --id plugin --bucket keep-english --working-term plugin --domain AI \
  --gloss "tiện ích cài thêm cho một ứng dụng"
node scripts/terminology.mjs add --id connector --bucket keep-english --working-term connector --domain AI \
  --gloss "tiện ích kết nối" --notes "Tên sản phẩm phía Claude, không thay cho plugin."
node scripts/terminology.mjs add --id streamable-http --bucket keep-english --working-term "Streamable HTTP" --domain AI
node scripts/terminology.mjs add --id stdio --bucket keep-english --working-term stdio --domain AI
node scripts/terminology.mjs add --id protocol --bucket vietnamese --working-term "giao thức" --english protocol --domain AI
```

**VisualBriefs (đặt chỗ bằng `<!-- IMAGE: ... -->`, không gọi `blog-visuals`, không tạo ảnh theo phạm vi Phase 5):**

1. `mcp-overview-map` — slug `mcp-la-gi`; owning section: sau sapo, trước H2 đầu (ảnh đại diện); role `summarize`; reader need: nắm bản đồ thông tin của cả bài trong một hình; ground truth: app AI (host) → client → server → ba nhóm năng lực; claim/source: docs kiến trúc 2026-07-28; prohibited: không vẽ UI giả, không thêm số liệu, không biến thành sơ đồ kiến trúc hệ thống nhiều tầng.
2. `mcp-mxn-vs-mplusn` — owning section: H2-1, sau đoạn trả lời đầu; role `compare`; ground truth: trái là nhiều kết nối riêng cho từng cặp, phải là một chuẩn chung; claim/source: Anthropic 25/11/2024 + cách gọi "N x M" của Google Cloud; prohibited: không ghi số lượng kết nối như số liệu đo được.
3. `mcp-ba-vai` — owning section: H2-2, sau bridge trước H3 đầu; role `explain`; ground truth: host, client, server và dòng chảy yêu cầu; claim/source: trang Architecture; prohibited: không vẽ màn hình ứng dụng cụ thể, không gán ví dụ bán hàng thành ca thật.
4. `mcp-ba-nhom-nang-luc` — owning section: H2-3, sau bridge trước H3 đầu; role `compare`; ground truth: tools, resources, prompts với ví dụ file đơn hàng, mẫu tin nhắn; claim/source: trang Architecture; prohibited: không thêm loại thứ tư, không vẽ số liệu.
5. `mcp-bon-cau-hoi-truoc-khi-bat` — owning section: H2-6, sau đoạn trả lời đầu; role `summarize`; ground truth: bốn câu hỏi trước khi bật một server, lấy từ nguyên tắc consent và tool safety của docs; prohibited: không dựng màn hình đồng ý giả, không ghi tên sản phẩm nào như đang được chứng thực.

**Link plan:**

- Internal (đã kiểm tra route tồn tại trong repo live, tất cả `draft: false`):
  - `/ai/agent-loop-la-gi` — ở H2-3, khi giải thích model chọn gọi tool và code mới thực thi.
  - `/ai/harness-engineering-la-gi` — ở H2-3 hoặc H2-6, cho lớp runtime/guardrail.
  - `/ai/security-cho-ai-agent` — ở H2-6, cho câu hỏi rủi ro và quyền.
  - `/ai/rag-co-du-cho-ai-agent` — ở FAQ, cho ranh giới MCP vs RAG.
- **Reverse link owed** (không được sửa repo trong Phase 5, ghi lại để hợp nhất):
  - `src/content/blog/ai/2026-08-19-agent-loop-la-gi.md` — thêm một câu link về `/ai/mcp-la-gi` ở chỗ nói về danh sách tool và quyền của tool.
  - `src/content/blog/ai/2026-08-26-security-cho-ai-agent.md` — thêm một câu link về `/ai/mcp-la-gi` ở chỗ nói về công cụ bên ngoài và cấp quyền.
  - `src/content/blog/ai/2026-08-22-rag-co-du-cho-ai-agent.md` — thêm một câu link về `/ai/mcp-la-gi` ở chỗ tách truy xuất tài liệu với kết nối công cụ.
- External (nguồn sơ cấp): docs MCP `getting-started/intro`, `learn/architecture`, `specification/2026-07-28/changelog`, `tutorials/security/security_best_practices`; Anthropic 25/11/2024 và 09/12/2025; `developers.openai.com/api/docs/mcp`; Google Cloud discover page (nguồn thứ cấp, chỉ dùng cho cách gọi "N x M" và khung nguyên tắc bảo mật).
- Không thêm link đối thủ nào chỉ vì họ xếp hạng.

**E-E-A-T evidence map:**

- **Experience:** không có. Brief chốt không first-hand. Trong bài không có câu nào ở ngôi "mình đã làm/đã thấy". Ví dụ bán hàng ghi rõ là minh họa.
- **Expertise:** giải thích đúng theo đặc tả hiện hành; nêu rõ revision `2026-07-28`, các thay đổi lớn (bỏ handshake, stateless, `server/discover`, SSE deprecated, sampling/logging/roots deprecated); sửa lại hiểu nhầm phổ biến (SSE đang dùng; MCP là middleware lưu context; MCP = API).
- **Authoritativeness:** byline `nguyennlt`, tác giả là Fullstack Digital Marketing Freelancer, không nâng vai; không claim chuyên môn lập trình MCP; nguồn sơ cấp đặt cạnh claim; không có quan hệ sản phẩm nào cần công bố trong bài này.
- **Trustworthiness:** ngày kiểm tra nguồn ghi trong bài; phân biệt số liệu do Anthropic công bố với fact đã kiểm chứng độc lập; nêu giới hạn (đặc tả đổi, hành vi cụ thể tùy app); không có affiliate; không hứa AI "chính xác hơn" như một kết quả chắc chắn.
- **Who/How/Why:** người viết là chủ blog nguyennlt; cách làm: đọc đặc tả và tài liệu gốc, đối chiếu các bài đang có trên mạng, ghi ngày kiểm tra; lý do trang tồn tại: cho người không kỹ thuật một mô hình đúng và biết khi nào không cần.

---

## 5. Claim → source map

| # | Claim trong bài | Nguồn | Trạng thái |
|---|---|---|---|
| 1 | MCP là chuẩn nguồn mở để nối ứng dụng AI với hệ thống bên ngoài; ví von "cổng USB-C cho ứng dụng AI" | modelcontextprotocol.io `getting-started/intro`, bản `2026-07-28`, đọc 25/09/2026 | verified |
| 2 | Anthropic công bố MCP ngày 25/11/2024; lý do: dữ liệu nằm trong silo, mỗi nguồn cần implementation riêng | anthropic.com/news/model-context-protocol | verified |
| 3 | MCP do David Soria Parra và Justin Spahr-Summers tạo tại Anthropic | cùng nguồn #2 | verified |
| 4 | Ngày 09/12/2025 Anthropic quyên tặng MCP cho AAIF, quỹ trực thuộc Linux Foundation, đồng sáng lập bởi Anthropic, Block, OpenAI, có hỗ trợ của Google, Microsoft, AWS, Cloudflare, Bloomberg | anthropic.com/news/donating-the-model-context-protocol-... | verified |
| 5 | Theo Anthropic công bố cùng ngày: hơn 10.000 MCP server công khai đang hoạt động; 97M+ lượt tải SDK/tháng (Python + TypeScript); hơn 75 connector trong Claude; MCP đã được ChatGPT, Cursor, Gemini, Microsoft Copilot, VS Code dùng | cùng nguồn #4 | verified như **số liệu nhà cung cấp tự công bố** (ghi rõ "theo Anthropic") |
| 6 | Claude và ChatGPT, VS Code, Cursor là các client hỗ trợ MCP | docs `getting-started/intro`; với ChatGPT: developers.openai.com/api/docs/mcp (dùng MCP cho plugin, deep research, API, Codex) | verified |
| 7 | Kiến trúc: host là ứng dụng AI; client giữ một kết nối riêng cho mỗi server; server là chương trình cấp dữ liệu, chạy local hay remote đều gọi là MCP server; server local qua stdio thường phục vụ một client, server remote qua Streamable HTTP phục vụ nhiều client | docs `learn/architecture` | verified |
| 8 | Hai tầng: data layer (JSON-RPC 2.0, `server/discover`, tools/resources/prompts, notifications) và transport layer (stdio, Streamable HTTP, có xác thực, khuyến nghị OAuth để lấy token) | cùng nguồn #7 | verified |
| 9 | Revision hiện tại là `2026-07-28`; bỏ handshake `initialize`, giao thức stateless, mỗi request mang protocol version và capability trong `_meta`; `server/discover` bắt buộc; subscriptions thay cho HTTP GET + `resources/subscribe`; sampling, roots, logging deprecated | `specification/2026-07-28/changelog` | verified |
| 10 | HTTP+SSE deprecated từ `2025-03-26`, nay xếp hạng Deprecated; di chuyển sang Streamable HTTP | cùng nguồn #9 | verified |
| 11 | Ba primitive phía server: tools (hàm để app AI gọi), resources (nguồn dữ liệu), prompts (mẫu hướng dẫn); listing động qua các method `*/list`, gọi tool qua `tools/call` | docs `learn/architecture` | verified |
| 12 | Tool description không nên tin nếu server không đáng tin; người dùng nên hiểu tool trước khi cho chạy; cần consent, kiểm soát dữ liệu, xử lý output, chuỗi cung ứng, giám sát | cloud.google.com/discover/what-is-model-context-protocol (nguyên tắc bảo mật) | verified như **khuyến nghị của nhà cung cấp** |
| 13 | Docs bảo mật chính thức liệt kê confused deputy và token passthrough, yêu cầu consent theo từng client, xác thực redirect URI khớp tuyệt đối, state dùng một lần | docs `security_best_practices` (đọc phần mở đầu, confused deputy, token passthrough) | verified; phần còn lại của tài liệu chưa đọc hết nên bài chỉ dùng hai vector này ở mức khái quát |
| 14 | "N x M" là cách gọi vấn đề tích hợp trước MCP; MCP đưa về việc mỗi bên làm một lần | cloud.google.com (cách gọi), Databricks (N×M → N+M), Anthropic #2 | verified |
| 15 | Ví dụ số: 3 ứng dụng × 5 nguồn = 15 kết nối; thêm ứng dụng thành 20 | phép tính của mình trên mô hình N×M | verified (số học tự tính, không phải số liệu nguồn) |
| 16 | MCP không phải model, không phải ứng dụng, không phải tính năng; nó tập trung vào trao đổi context và không quy định app dùng LLM thế nào | docs `learn/architecture` (note: MCP focuses solely on the protocol for context exchange) | verified |
| 17 | Nhiều bài giới thiệu vẫn nói MCP dùng SSE hoặc còn phiên làm việc | Google Cloud page (SSE), Databricks (stateful, HTTP/SSE/WebSocket), Viblo x2 (SSE) | verified (so với đặc tả #9, #10) |

Claim đã **loại bỏ** khỏi bài vì không kiểm được: con số 4.000+ server trên một chợ tự phát (nguồn cá nhân, 2025); "MCP dựa trên LSP" (không có nguồn sơ cấp trong phiên này); "MCP nén và ưu tiên ngữ cảnh" (claim của một bài Viblo, không có trong đặc tả); mọi dự đoán tương lai.

---

## 6. Deviations from defaults (có lý do)

1. **Root OLD bị xoá giữa phiên.** Dùng `/Users/plateau/Project/nguyennlt.com` (đã xác minh bằng `git rev-parse` là đúng commit `origin/main` `15522fd`, và skill OLD không có `learning-loop.md`) làm nguồn đọc read-only và `cwd` cho script. Không tạo worktree mới để tránh ghi vào repo.
2. **`terminology.mjs add` cho 7 term chưa có trong lexicon không chạy** vì sẽ ghi vào `data/editorial-terminology.json` trong repo root, mà phạm vi Phase 5 cấm. Đã ghi đủ lệnh ở mục 4 để hợp nhất chạy.
3. **Reverse cluster links không thêm** vào ba bài live (cùng lý do trên). Ghi thành owed ở mục 4.
4. **Không có `ogImage`** trong frontmatter vì phiên này không tạo ảnh; chỗ ảnh là placeholder `<!-- IMAGE: ... -->`. Khi có ảnh, đặt `ogImage` cho ảnh đại diện nếu `blog-visuals` xác nhận.
5. **Không gọi `blog-visuals`, không chạy `blog-audit`, không mở vòng audit/revise** theo phạm vi Phase 5. Phần ảnh chỉ dừng ở VisualBrief + placeholder.
6. **Không dùng marker `[CẦN NGUYÊN BỔ SUNG]`**: skill chỉ yêu cầu khi một claim cần bằng chứng first-hand; bài này không có claim như vậy.
7. **Không stop để hỏi.** Mọi câu hỏi của checkpoint 1 đã có câu trả lời của chủ nhà; phần skill nói "ask" đã thay bằng "lấy default do skill khuyến nghị, ghi lại, đi tiếp", theo đúng chỉ dẫn của chủ nhà.
8. **Không viết H1 trong body.** Trang này dựng H1 từ frontmatter `title`; các bài live cùng category cũng không có `# ` trong file. Thêm H1 sẽ tạo H1 thứ hai và một mục thừa trong table of contents. Một "H1" của skill vì vậy nằm ở frontmatter, không nằm trong Markdown.
9. **5 placeholder ảnh, không ép lên target 6.** 5 là đúng mức tối thiểu `round(3099/600)`; hình thứ sáu không có đoạn nào cần thêm hình để hiểu, nên không thêm cho đủ số.
10. **Bốn cảnh báo analyzer còn lại là hiện tượng của placeholder** (`—` và `!` trong `<!-- IMAGE: ... -->`, và block chú thích bị tính là đoạn sapo). Chi tiết và cách kiểm chứng ở mục 7.4.

---

## 7. Tool output sau khi sửa

Cả hai lệnh chạy với `cwd` = root OLD (`/Users/plateau/Project/nguyennlt.com`, xác minh bằng `git rev-parse HEAD origin/main` = `15522fd`), file đầu vào nằm ở `/tmp` nên không ghi gì vào repo.

### 7.1 `node scripts/terminology.mjs check /tmp/loosen-phase5/mcp-la-gi/old/draft.md`

```text
## Lexicon hits in article

- agent [keep-english] do not use: đặc vụ, đại lý
- Agent Loop [keep-english-gloss-once] first use: Agent Loop (vòng lặp vận hành của agent)
- AI Agent [keep-english]
- API [keep-english] first use: API (Application Programming Interface)
- harness [keep-english-gloss-once] first use: harness (lớp điều khiển hành vi agent)
- Harness Engineering [keep-english-gloss-once] first use: Harness Engineering (kỷ luật thiết kế lớp điều khiển hành vi quanh model)
- HTTP [keep-english] first use: HTTP (Hypertext Transfer Protocol)
- MCP [keep-english] first use: MCP (Model Context Protocol)
- model [keep-english] do not use: mô hình
- prompt [keep-english] do not use: lời nhắc
- RAG [keep-english] first use: RAG (Retrieval-Augmented Generation)
- registry [keep-english] do not use: đăng ký
- truy xuất [vietnamese-working]
- tool [keep-english]

## False-friend glosses

- (none)

## Missing English expansions

- (none)
```

Vòng lặp đầu còn hai lỗi, đã sửa xong ở vòng cuối nên phần "Missing English expansions" đã sạch. Cách sửa:

- `API` lần đầu giờ nằm trong H2-1 cùng expansion `API (Application Programming Interface)`, thay vì để lần xuất hiện đầu là tiêu đề H3 trong FAQ.
- `RAG` lần đầu giờ nằm trong bridge của FAQ cùng expansion `RAG (Retrieval-Augmented Generation)`.
- `HTTP` phải khớp đúng mẫu expansion ở lần đầu; đã đổi phần giới thiệu transport thành `HTTP (Hypertext Transfer Protocol)` và để ô bảng gọn thành `Streamable HTTP (nối qua mạng, qua HTTP)`.
- Chỗ nói việc RAG làm đổi từ "tìm/lục tài liệu" sang working term `truy xuất`, để một khái niệm chỉ có một working term trong bài.

### 7.2 `node .agents/skills/blog-audit/scripts/analyze-article.mjs /tmp/loosen-phase5/mcp-la-gi/old/draft.md`

```text
# Article structure report

- Candidate: /tmp/loosen-phase5/mcp-la-gi/old/draft.md
- Words: 3254
- Paragraphs: 50 (longest: 106 words)
- Headings: H1=0, H2=9, H3=10, H4=0, H5=0, H6=0
- Images: 0 (missing alt: 0; density min 5, target 6)
- Links: internal=6, external=11
- Table rows: 6; list items: 5
- Dash punctuation: em=5, en=0, spaced hyphen-as-dash=0
- Quote punctuation: spans=1, short labels=0, unpaired=false, mixed styles=false
- List punctuation: hyphen=5, asterisk=0, plus=0, typographic markers=0, em dash in items=0, bold-label em dash=0, lowercase start=0, bullet chars=0
- Sentence punctuation: semicolon=16, question=11, exclamation=5, ellipsis=0, spaced slash=0, slash-stack=0, , thì=0, , và=0, . Và=0
- Terminology: false-friend glosses=0, repeated gloss pairs=0
- Voice proxies: writer=mình (10), reader=bạn (42), company theater=0, brand CTA=0, unglossed initialisms=0
- Opening quick summary: present; sapo paragraphs=4; sapo invitation close=missing
- H2-to-H3 bridges missing: none
- Image placement issues: none
- Last H2: Điều cần nhớ về MCP
- FAQ H2: Câu hỏi thường gặp
- Title characters: 60
- Description characters: 129

## Review signals

- Em dash (—) detected 5 time(s) in Vietnamese prose
- Repeated dash-as-pause punctuation detected
- Repeated exclamation marks detected (5)
- Sapo is not 2 or 3 paragraphs before the first H2 (4)
```

### 7.3 Đã sửa theo analyzer (vòng trước → vòng cuối)

| Cảnh báo | Trước | Sau |
|---|---|---|
| `, và` | 25 | 0 |
| `, thì` | 2 | 0 |
| `. Và` | 0 | 0 |
| Đoạn ≥ 120 chữ | 3 (122, 143, 173) | 0 (dài nhất 106) |
| `brand CTA` | 1 (regex bắt nhầm "đi cùng bài… Cùng mình tìm hiểu") | 0 |
| `unglossed initialisms` | 2 (API, RAG) | 0 |
| Sapo TOC dump / audience announce / epoch cliché | không có | không có |
| H2→H3 bridge thiếu | 0 | 0 |

Cách sửa dấu: mỗi chỗ `, và` chuyển thành một trong ba dạng licensed: bỏ dấu phẩy trước `và` (danh sách `A, B và C`), dùng dấu chấm khi vế sau là một claim mới, hoặc dấu chấm phẩy khi hai vế độc lập song song. Không chỗ nào đổi dấu này sang dấu khác để giữ nguyên nhịp tiếng Anh.

### 7.4 Bốn cảnh báo còn lại là hiện tượng của placeholder, không phải prose

Cả 5 dấu `—`, cả 5 dấu `!`, và cặp "sapo paragraphs=4 / sapo invitation close=missing" đều đến từ 5 dòng `<!-- IMAGE: ... -->` mà Output contract của Phase 5 bắt buộc: mỗi chú thích có một `—` làm dấu phân cách, mỗi `<!--` có một `!`, và script coi block bắt đầu bằng `<!--` là một đoạn sapo (hàm `isSapoParagraph` chỉ loại block bắt đầu bằng `#`, `>`, `![`, `- `, `* `, `+ `, `1. `). Kiểm chứng: đếm `—` trên bản đã xoá chú thích cho ra 0, và trong bản này mọi excerpt của analyzer đều trỏ vào dòng `IMAGE`. Trong một phiên bình thường, bước visuals thay chú thích bằng ảnh Markdown thật, và `isSapoParagraph` loại block `![`, nên cả bốn cảnh báo tự hết. Mình giữ đúng định dạng chú thích theo Output contract và không gộp chú thích vào đoạn sapo, để chỗ ảnh vẫn nằm đúng slot khi thay bằng ảnh thật.

Vì chưa có ảnh thật nên analyzer báo `Images: 0 (density min 5, target 6)`. Số placeholder là 5, bằng đúng mức tối thiểu `round(3099/600) = 5`. Mức target 6 chưa đạt; mình không thêm hình thứ sáu vì không có đoạn nào cần thêm hình mới hiểu được (bảng transport và hình ba nhóm năng lực đã phủ hai chỗ khó). `blog-visuals` quyết ở bước sau.

### 7.5 Các kiểm tra khác

- Route nội bộ: `/ai/agent-loop-la-gi`, `/ai/harness-engineering-la-gi`, `/ai/security-cho-ai-agent`, `/ai/rag-co-du-cho-ai-agent` đều tồn tại trong `src/content/blog/ai/` và `draft: false`.
- Frontmatter đối chiếu `src/lib/content-schema.ts`: đủ field, `category: AI`, `draft: true`, `author: nguyennlt`, `lang: vi`, `featured: false`, không có `ogImage` (chưa có ảnh), title 60 ký tự ≤ 120, description 129 ký tự ≤ 160, `pubDatetime` theo brief, không có `modDatetime` (chỉ dùng khi cập nhật).
- Không có H1 trong file: trang lấy H1 từ frontmatter `title`, và các bài live (ví dụ `2026-08-19-agent-loop-la-gi.md`) cũng không có `# ` trong body. Thêm `# ` sẽ tạo H1 thứ hai và lọt vào table of contents.
- Độ dài cuối: 3.099 chữ phần thân (không tính heading, chú thích ảnh, URL), 9 H2, 10 H3, một bảng 4 dòng, hai danh sách 2 và 3 mục.
- Ba chỉnh sửa độ chính xác sau khi đối chiếu nguồn: bỏ câu mô tả vị trí mục cấu hình MCP trong UI của VS Code và Cursor (chưa mở UI để kiểm), thay câu "phần lớn ứng dụng hiện nay hỏi bạn một lần trước khi dùng" bằng khuyến nghị consent có nguồn, và neo lời khuyên hạn chế dữ liệu nhạy cảm vào cùng khuyến nghị đó.
