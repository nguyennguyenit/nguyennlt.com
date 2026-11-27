---
title: Đội AI agent vận hành doanh nghiệp nhỏ (Grok Bot, phối hợp agent, dạy bot, tiết kiệm token)
domain: ai
site_pillar: ai
aliases: [Grok Bot, AI agent vận hành, đội bot, công ty một người, multi-agent, agent gọi nhau, event-driven agent, task board agent, webhook agent, routine agent, CRM ẩn danh, MCP CRM, dạy bot viết bài, tri thức agent BM25, self evolution, tiết kiệm token agent, eval DB, Grok Bot Vault, đăng nhập Grok Bot Cursor, bot lưu thẻ thanh toán, bot chăm sóc khách]
applies_as_of: 2026-11
reviewed:
  ai/sources/200lab-grok-bot-van-hanh-mkt-crm/notes/bai-01-chia-se-grok-bot-van-hanh-mkt-va-crm.md: 411723f3283a
  ai/sources/nextlevelbuilder-live-cong-nghe-va-grok-bot/notes/bai-01-cong-nghe-va-chia-se-grok-bot.md: 00b148950cde
---

# Đội AI agent vận hành doanh nghiệp nhỏ

> Cách một người vận hành doanh nghiệp giáo dục online (200Lab) giao việc marketing, CRM và nội dung hằng ngày cho một nhóm agent có tên, có vai trò, trong khi việc lập trình vẫn để cho coding agent chuyên dụng. Topic gom: chọn nền tảng agent (Grok Bot) và giới hạn của nó, cách agent phối hợp mà không đốt quota, cách cho agent đụng tới dữ liệu khách hàng an toàn, và cách "dạy" agent làm đúng ý lâu dài. Nguồn là hai buổi chia sẻ kinh nghiệm của cùng một người (31/10 và 04/11/2026; chỗ hai buổi nói khác nhau thì lấy buổi 04/11), nên phần lớn là quan điểm thực hành của một người, đã đối chiếu tài liệu chính thức ở chỗ có thể.

## Cốt lõi

### 1. Nền tảng: Grok Bot và giới hạn cần biết

- Grok Bot là agent của xAI, có app riêng; mỗi bot là một cuộc chat có tên, avatar, routine (lịch hoặc webhook) và quyền dùng công cụ. Có trong gói từ Premium 30 USD/tháng trở lên (Super 100 USD, Ultra 200 USD); Plus 8 USD không có Grok Bot ([x.ai pricing](https://x.ai/pricing), [buổi 04/11](../../sources/200lab-grok-bot-van-hanh-mkt-crm/notes/bai-01-chia-se-grok-bot-van-hanh-mkt-va-crm.md)). Gói cao hơn không chỉ nhiều quota hơn mà theo người chia sẻ còn trả lời nhanh hơn (cảm nhận cá nhân, tài liệu không nêu).
- Grok Bot đăng nhập bằng **tài khoản Cursor**. Thứ tự người chia sẻ thấy ổn định: mua gói trên X → cài/cập nhật Cursor bản mới, đăng nhập Cursor bằng "Login with X" → dùng tài khoản Cursor đó vào Grok Bot; đăng nhập X trước rồi link ngược sang Cursor dễ lỗi, lòng vòng ([buổi 31/10](../../sources/nextlevelbuilder-live-cong-nghe-va-grok-bot/notes/bai-01-cong-nghe-va-chia-se-grok-bot.md)).
- Bot cần API key của dịch vụ ngoài thì người dùng nhập vào thẻ secret riêng; giá trị không hiện cho bot. Muốn nối dịch vụ mới chỉ cần nói với bot, bot tự đọc tài liệu API và xin đúng các key ([Grok Bot docs](https://docs.x.ai/grok-bot)).
- **Điểm dễ hiểu sai nhất:** mọi bot trong một tài khoản dùng **chung một cloud computer**: ổ đĩa, cookie, phiên đăng nhập và secret là chung, mỗi bot chỉ có màn hình riêng. Hệ quả: bot là vai trò, không phải ranh giới bảo mật; hai bot nhập secret cùng tên thì bản sau ghi đè bản trước ([Grok Bot docs — Computer and apps](https://docs.x.ai/grok-bot)).
- Người chia sẻ không khuyên cài Claude Code/Codex lên máy của bot: máy hay ngủ, đánh thức mất hàng chục giây, chạy kém; anh cài CLI Claude/Codex trên máy của chính mình và cho bot điều khiển máy đó (Settings → Computer). Về rủi ro tài khoản: Anthropic không cho bên thứ ba định tuyến yêu cầu qua credential của gói thuê bao, sản phẩm dựng cho người khác phải dùng API key ([Claude Code — Legal and compliance](https://code.claude.com/docs/en/legal-and-compliance)). Lời anh rằng Anthropic "nhận diện" bot qua file identity/nhân cách kiểu "Claw" là suy đoán, tài liệu không nói.
- Việc code hệ thống lớn không nên giao cho bot vận hành: tốn usage và bot không được thiết kế cho coding. Website bán hàng đơn giản thì để bot tự làm được. Cho bot điều khiển trình duyệt cũng đốt usage rất nhanh vì nó phải đọc từng màn hình rồi mới quyết định.
- Khi gọi coding agent, chọn model theo độ khó: việc khó cho model mạnh, việc dễ cho model nhẹ ở mức effort trung bình; dùng thêm một model khác để audit trước khi deploy ([buổi 31/10](../../sources/nextlevelbuilder-live-cong-nghe-va-grok-bot/notes/bai-01-cong-nghe-va-chia-se-grok-bot.md)).
- **Vault** (ra khoảng 30/10/2026): lưu login, thẻ thanh toán, thông tin liên hệ để bot tự điền khi đăng nhập hay đặt hàng; bot không thấy mật khẩu, số thẻ, mã bảo mật, nhưng Vault dùng chung **toàn tài khoản** và thẻ được tự điền khi thanh toán, không có bước duyệt từng khoản ([Grok Bot docs — Vault](https://docs.x.ai/grok-bot/vault)). Người chia sẻ dùng login được, **không khuyến khích lưu thẻ**.
- **Không nối Grok Bot thẳng vào kênh chat với khách** (web chat, fanpage): bot không phân biệt được người đang chat và dùng chung credential của cả tài khoản. Dùng một nền tảng agent biết tách người dùng, chỉ gọi bot qua đường một chiều khi cần. Người chia sẻ chọn **dewee**: agent, session, memory tách theo tenant; widget web chat giữ token ở backend, mỗi khách là một user riêng có lịch sử riêng, có giới hạn tin nhắn; người gửi mới trên kênh phải được duyệt ([dewee docs — What is dewee](https://dewee.sh/docs/get-started/what-is-dewee), [Embed an agent on your website](https://dewee.sh/docs/integrations/website-chat)). Agent chat với người lạ chỉ nên có tool và tri thức dành cho công chúng.

### 2. Phân vai: mỗi agent một việc, người chủ duyệt

| Agent | Việc | Cách chạy |
|---|---|---|
| Bot chính (tổng quản) | nhận một webhook duy nhất từ bên ngoài, chuyển tiếp cho bot đích | routine webhook |
| Bot marketing/CRM | theo dõi CRM + GA4 nhiều lần/ngày, đề xuất và chạy chiến dịch email, phát hiện lỗi số liệu và mở issue | routine theo giờ |
| Bot nội dung | viết một bài blog mỗi sáng, theo dõi SEO hằng tuần, gửi brief ảnh bìa | routine theo giờ |
| Bot thiết kế | làm ảnh bìa theo brief | được bot khác nhắn |
| Coding agent (Claude Code/Codex) | sửa hệ thống theo issue, test, deploy CI/CD | routine quét issue, gấp thì người chủ gọi |

Nguồn: [ghi chú buổi chia sẻ](../../sources/200lab-grok-bot-van-hanh-mkt-crm/notes/bai-01-chia-se-grok-bot-van-hanh-mkt-va-crm.md). Người chia sẻ cố ý dùng ít bot và không dùng group chat (tốn context), chỉ dùng tin nhắn trực tiếp giữa các bot; group chat hợp khi tổ chức theo dự án vì các bot chia sẻ chung ngữ cảnh.

### 3. Phối hợp agent: một chiều + board, không gọi vòng

- Quy tắc cứng: nếu A gọi B bằng webhook thì B **không** gọi ngược A bằng webhook. Hai agent "góp ý" cho nhau qua lại sẽ thành vòng lặp đốt quota; 5–10 agent gọi trực tiếp lẫn nhau thì mất kiểm soát và không còn dấu vết để xem lại.
- Thay vào đó: gọi một chiều, kết quả ghi lên **board** (ở đây là GitHub issue trên một repo vận hành riêng, tách khỏi repo code), bên kia quét theo lịch. Đây là event-driven architecture áp cho agent; board luôn giữ bản ghi ai yêu cầu, trạng thái, ai duyệt (nhãn kiểu `requester:*`, `status:*`, `type:*`).
- Webhook nhận thông báo chỉ "trỏ tới" việc; bot luôn đọc chi tiết thật trên board, kiểm schema, bỏ thông báo trùng id, và mọi phản hồi đi qua board chứ không trả lời qua webhook. Việc cần quyết định, mua hàng, gửi tin ra ngoài hay xoá dữ liệu thì dừng và hỏi chủ.
- Khi bot giao việc cho coding agent: nêu vấn đề, hướng nghĩ, yêu cầu ước lượng rủi ro/độ lớn dữ liệu; không ra lệnh cứng từng bước.
- Tài liệu Grok Bot cùng tinh thần: mỗi câu trả lời giữa các bot đều tính usage, nên giao **một chủ cho mỗi bước** vì chuyển việc song song sinh việc trùng ([Grok Bot docs — Chat and collaboration](https://docs.x.ai/grok-bot)). Cách dùng GitHub làm board là thiết kế riêng của người chia sẻ.

```mermaid
flowchart LR
    A["Bot vận hành"] -->|"mở issue"| B["Board (GitHub issue)"]
    B -->|"quét theo lịch"| C["Coding agent"]
    C -->|"comment, PR"| B
    C -->|"webhook một chiều, có trường agent"| H["Bot chính"]
    H -->|"chuyển tiếp"| A
    A -->|"đọc chi tiết"| B
```

### 4. Cho agent làm CRM mà không thấy dữ liệu cá nhân

- Kiến trúc của 200Lab: CSDL gốc (email, tên, đơn) ở máy chủ riêng → bộ đồng bộ tách email/tên và băm email → kho CRM ẩn danh trên Cloudflare D1 → một Worker làm **MCP server duy nhất** cho bot (chỉ đọc + nộp chiến dịch). Email và tên nằm ở két mã hoá, chỉ Worker mở ra lúc gửi từng mail; gửi qua Mailgun (chọn vì quen, Resend cũng được), luôn có link huỷ đăng ký; mọi chiến dịch qua người duyệt trên Telegram (duyệt/từ chối/dừng).
- **Bot không tự viết truy vấn chọn người nhận.** Kịch bản gửi là các câu SQL cố định nằm trong code của Worker (kèm mục tiêu và điều kiện gửi); bot chỉ được gọi kịch bản theo tên, nên không agent nào nới rộng được tập người nhận. Muốn kịch bản mới thì bot mở issue, người/coding agent viết và chủ duyệt ([buổi 31/10](../../sources/nextlevelbuilder-live-cong-nghe-va-grok-bot/notes/bai-01-cong-nghe-va-chia-se-grok-bot.md)).
- Tracking hành vi cho bot đọc: tên event để dạng text tự do (thêm event không cần migration), CRM chỉ nhận **bảng tổng hợp theo ngày** chứ không nhận event thô. Luật tự động kiểu "bỏ giỏ 24 giờ" được chạy không cần duyệt từng lần nhưng luôn có giới hạn số mail/ngày, thời gian nghỉ giữa hai lần gửi, công tắc dừng khẩn và tự dừng khi tỉ lệ huỷ đăng ký/bounce tăng.
- Bot thấy hành vi theo mã người dùng (đọc gì, tạo đơn gì, quan tâm khoá nào) nên vẫn đề xuất được chiến dịch: ví dụ bot phát hiện khoảng 150 giỏ hàng bỏ dở, đề xuất thư mời quay lại kèm ngân sách voucher.
- Kết quả sau ~7 ngày (số do bot tự tổng hợp, bản 04/11): 632 người nhận, 20 đơn qua link/voucher trong mail (6.530.800đ, khoảng 26% doanh thu cùng kỳ), mỗi đơn chỉ tính một lần; mail theo giỏ hàng, nhất là giỏ giá trị cao, ra tiền tốt nhất; mail game và nhắc lại chưa ra đơn. Chính bot ghi chú: **không có nhóm đối chứng**, nên đây là doanh số đi qua mail chứ chưa chứng minh doanh thu tăng thêm. Không dùng làm benchmark.
- Bot kiếm được tiền là nhờ nền tảng có sẵn: lượng người dùng (game → khoá miễn phí → MCP tri thức) và dữ liệu hành vi. Người chia sẻ dùng MCP vừa làm kênh bán (tri thức có phí dẫn về khoá học) vừa đo nhu cầu người dùng còn thiếu.
- Cloudflare D1 gói Free: 10 database, 500 MB mỗi database, 5 GB mỗi tài khoản; Free còn giới hạn 50 truy vấn mỗi lần gọi Worker ([D1 limits](https://developers.cloudflare.com/d1/platform/limits/)).
- Phần duyệt trước khi gửi ra ngoài trùng với nguyên tắc "không để AI tự quyết" ở [AI trong workflow](../ai-api/ai-trong-workflow.md).

### 5. Dạy agent làm đúng ý và giữ tri thức

- Coi bot như nhân viên mới: sai chỗ nào chỉ đúng chỗ đó; **đừng cài skill ngay từ đầu**. Để bot dùng năng lực gốc, sửa, rồi lập skill từ chính các lần sửa.
- Đừng để mọi góp ý dồn vào một file `.md` (phình to, lần nào agent cũng đọc hết, kém dần). Lưu thành bảng **CSV/SQLite** với các cột context tìm kiếm / lỗi / cách sửa / lý do; khi làm việc mới, một script **BM25** lấy vài câu của bản nháp làm truy vấn, trả về vài dòng liên quan để agent tự sửa. SQLite có sẵn FTS5 với hàm `bm25()` cho việc này ([SQLite FTS5](https://sqlite.org/fts5.html)). BM25 chỉ xếp hạng độ liên quan, không đánh giá tri thức đúng hay sai.
- Lỗi lặp lại thì viết **script kiểm tra** làm cổng cứng (chạy bao nhiêu lần cũng bắt được), không chỉ nhờ model khác hậu kiểm. Sửa hẹp: chỉ câu lỗi và khoảng ±2 câu quanh nó, không viết lại cả bài.
- Vì các bot dùng chung ổ đĩa, một DB tri thức dùng chung (`evo.db`, mọi bảng có cột `agent`) với một bot rà soát mỗi 3 ngày giúp cập nhật bài học cho cả đội. Bài học có tầng từ quan sát thô đến đã kiểm chứng; đề xuất rủi ro cao phải có người duyệt.
- Viết bài từ thực nghiệm: bot nội dung dựng bot demo để thử hai cách làm (ví dụ bot trực chat có và không có sổ tay, thử tin nhắn có chèn lệnh đòi hoàn tiền) rồi viết từ kết quả, thay vì "bịa" lý thuyết.

### 6. Tiết kiệm token: lọc rẻ trước, đo lượt gọi

- Mẫu chung: script lọc/gom cụm không tốn API ở trước → model nhỏ chấm điểm phù hợp (JSON xác suất, giữ trên ngưỡng 0,6) → chỉ shortlist mới tới model lớn → cache kết quả. Model nhỏ người chia sẻ dùng là **Jev** của TypeSafe, loại model chỉ trả lời câu hỏi hẹp có kiểu cố định (chọn một nhãn hoặc cho điểm kèm độ tin cậy). Lưu ý dữ liệu: nội dung gửi cho Jev rời khỏi máy chủ của bạn, zero data retention chỉ có ở gói enterprise ([dewee docs — Decision layer](https://dewee.sh/docs/concepts/decision-layer)). Radar ~6.000 chủ đề/ngày chạy bằng cron + queue + D1 trên Cloudflare, gần như không tốn phí hạ tầng.
- Case thật: một routine đọc 3.679 tin trong 48 giờ ban đầu gọi API 193 lần (~715K token đầu vào) vì chia nhóm 30 tin và không nhớ kết quả cũ; sau khi gom batch lớn hơn (≤64K token), lọc trước và cache 4 ngày còn 6 lượt (~125K token), chạy lại ngay là 0 lượt, top tin gần như không đổi.
- Bài học: agent hay có thao tác thừa mà người dùng không để ý → luôn đo lượt gọi và token, gắn script ở trước (lọc) và sau (hậu kiểm, quyết định có cần chạy lại hay hỏi chủ).

### 7. Hệ tri thức và eval

- Bắt đầu đơn giản trước khi nghĩ tới knowledge graph/second brain: metadata cho từng tài liệu, tìm theo H2/H3, cắt đoạn ~200 chữ khi cần sâu. Đo bằng ~50 truy vấn mẫu, sửa đến khi tỷ lệ trúng cao.
- Câu hỏi đếm/thống kê ("có bao nhiêu…") không phải việc của vector search mà của dữ liệu sự kiện có cấu trúc (truy vấn SQL).
- Bộ **eval** (cặp câu hỏi – câu trả lời chuẩn cho một skill) là tài sản khó sao chép nhất: skill và prompt copy được, kinh nghiệm thử–sai đóng gói trong eval thì không.

## Các nguồn nói khác nhau / đã lỗi thời

- **Tạo video ở gói 8 USD** (người chia sẻ nhớ, 11/2026): trang giá hiện hành chỉ có tạo video từ Premium 30 USD; gói Plus 8 USD chỉ có ảnh.
- **"Nút tạo group chat đã mất"**: tài liệu Grok Bot vẫn có New group chat (`Cmd/Ctrl+Shift+N` hoặc bảng lệnh `Cmd/Ctrl+K`; trên điện thoại: + → New Group Chat), 2–6 bot mỗi nhóm.
- **Chọn model "Grok 4.7"** và suy đoán Grok Bot đôi khi chuyển sang model Anthropic: tài liệu ghi Grok Bot không có bộ chọn model, tự quản lý model; việc điều phối cụ thể không công bố. Đừng viết như sự thật.
- **Đăng ký "đi từ X"** (04/11): buổi 31/10 nói đầy đủ hơn — Cursor là lớp tài khoản ở giữa (X → Cursor "Login with X" → Grok Bot), khớp tài liệu (Grok Bot dùng tài khoản Cursor). Cách này là kinh nghiệm để tránh lỗi gộp tài khoản, không phải bước bắt buộc.
- **Cấu hình máy (~8 CPU, 16 GB RAM, ~120 GB) và stack Firecracker microVM**: không có trong tài liệu; chỉ RAM 16 GB thấy trên màn hình.
- **Số liệu chiến dịch email**: buổi 31/10 báo 21 đơn, 8.613.800đ vì cộng theo từng campaign (một đơn có thể bị đếm ở nhiều campaign); buổi 04/11 đếm mỗi đơn một lần còn 20 đơn, 6.530.800đ. Dùng số 04/11.
- **Bot nuôi tài khoản mạng xã hội**: 31/10 người chia sẻ nói có một tài khoản riêng cho bot "nuôi" profile Facebook/Instagram (ở mức giới hạn, không khuyến khích người khác); 04/11 nói không dùng kiểu này. Không viết thành khuyến nghị; tài khoản do bot dựng từ đầu dễ bị nền tảng khoá.
- **Lịch routine** thay đổi giữa hai buổi (coding agent quét issue 2–3 giờ/lần → 08:00 sáng; lịch CRM/GA4 của bot marketing cũng đổi): lịch cụ thể là chi tiết vận hành, không phải quy tắc.

## Gợi ý góc viết blog

- "Công ty một người dùng AI agent thế nào: phân vai, duyệt, và chỗ không nên giao cho agent" → TOFU/MOFU; bảng vai trò, nguyên tắc người duyệt trước khi gửi ra ngoài.
- "Vì sao các AI agent không nên gọi nhau trực tiếp: dùng task board kiểu event-driven" → MOFU, người đã chạy 2+ agent; vẽ sơ đồ một chiều + board.
- "Cho AI làm CRM mà không lộ email khách: ẩn danh hoá, MCP chỉ đọc, duyệt qua Telegram" → MOFU/BOFU cho chủ shop có dữ liệu khách; nhấn Luật bảo vệ dữ liệu cá nhân.
- "Agent của bạn nhớ góp ý kém dần? Đổi file ghi chú sang bảng + BM25" → MOFU; ví dụ cột context/lỗi/cách sửa, SQLite FTS5.
- "Cho AI agent giữ mật khẩu và thẻ thanh toán: an toàn tới đâu?" → TOFU/MOFU; Vault dùng chung cả tài khoản, thẻ tự điền không duyệt từng khoản, vì sao không nối bot chung credential vào chat với khách.
- "Để agent gửi mail cho khách mà không tự chọn người nhận: kịch bản SQL cố định, cap, kill switch" → MOFU/BOFU; thiết kế rào chắn cho automation có AI.
- "Từ 193 xuống 6 lượt gọi API: lọc rẻ trước khi đưa cho model lớn" → MOFU; nêu cách đo lượt gọi/token. Không trích nguyên văn, không nêu tên người chia sẻ hay khoá.

## Liên quan

- [Dùng AI trong workflow automation](../ai-api/ai-trong-workflow.md) — nguyên tắc người duyệt, nạp data thay vì prompt cầu kỳ.
- [Data table trong automation](../n8n/data-table-trong-automation.md) — kho dữ liệu trung gian (NocoDB/Supabase) cho workflow.
- [Đồng bộ đơn hàng và webhook](../data-pipeline/dong-bo-don-hang-va-webhook.md) — webhook, database trung gian.

## Nguồn

| Note | Vai trò |
|---|---|
| [200Lab — Bài 01: Chia sẻ Grok Bot vận hành marketing và CRM](../../sources/200lab-grok-bot-van-hanh-mkt-crm/notes/bai-01-chia-se-grok-bot-van-hanh-mkt-va-crm.md) | gốc (04/11/2026) |
| [NextLevelBuilder Live — Bài 01: Công nghệ và chia sẻ Grok Bot](../../sources/nextlevelbuilder-live-cong-nghe-va-grok-bot/notes/bai-01-cong-nghe-va-chia-se-grok-bot.md) | bổ sung (31/10/2026, quay trước; chỗ khác nhau lấy bản 04/11) |
