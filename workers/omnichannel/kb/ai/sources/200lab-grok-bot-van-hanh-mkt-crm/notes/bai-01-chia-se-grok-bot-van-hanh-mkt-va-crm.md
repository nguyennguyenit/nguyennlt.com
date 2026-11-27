# Bài 01 — Chia sẻ Grok Bot: vận hành marketing và CRM tại 200Lab (livestream 04/11/2026)

> Nguồn: `videos/Bài 01 200Lab – Chia sẻ Grok Bot - Vận hành MKT và CRM.mp4` (2:16:46, ghi lại buổi livestream qua Google Meet tối 04/11/2026). Transcript: `transcripts/bai-01.md`. Ảnh màn hình: `frames/bai-01/` (183 khung: app Grok Bot — sidebar bot, tab Computer, routine, secret, group chat —, trang giá x.ai, GitHub repo vận hành, sơ đồ CRM, blog 200lab.io, trang MCP 200Lab; phần lớn còn lại là màn hình Meet "You are presenting" kèm chat câu hỏi).
> Timestamp dạng `[hh:mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh. `[INFERENCE]` = suy luận của người ghi chú. Đây là buổi chia sẻ kinh nghiệm của một người vận hành (200Lab, "công ty một người"), không phải bài giảng có giáo trình: mọi nhận định là **quan điểm của người chia sẻ**.
> **Chuẩn đối chiếu:** khi lời nói khác tài liệu chính thức (docs.x.ai/grok-bot, x.ai/pricing, Cloudflare D1, SQLite FTS5), **lấy tài liệu chính thức làm chuẩn** (mục 38). Số liệu chiến dịch/CRM là số của một doanh nghiệp trong ~7 ngày, do bot tự tổng hợp, không dùng làm benchmark.
> **Buổi trước (31/10/2026, cùng người chia sẻ):** [NextLevelBuilder Live — Công nghệ và chia sẻ Grok Bot](../../nextlevelbuilder-live-cong-nghe-va-grok-bot/notes/bai-01-cong-nghe-va-chia-se-grok-bot.md). Note này là bản cập nhật cho các điểm trùng; note 31/10 bổ sung thứ tự đăng nhập qua Cursor (đầy đủ hơn mục 4), Vault, rào chắn kịch bản gửi mail của CRM Worker, lệnh cấm nối bot vào chat với khách, và xác nhận Cursor nay thuộc SpaceX (dòng "Elon Musk mua Cursor" ở mục 38 đã kiểm chứng ở đó).

## 1. Tóm tắt

- **Grok Bot** là sản phẩm agent của xAI (đi kèm gói X/Grok từ Premium 30 USD/tháng); người chia sẻ chạy khoảng chục bot cho 200Lab, mỗi bot là một "nhân viên" có tên và vai trò: Tiểu Hồ (bot chính/tổng quản), Mỹ Ngọc (MKT Executor: CRM, GA4, email), Tiêu Vân (viết blog + SEO), Tiểu La (designer) [00:03:09–00:39:00].
- Mọi bot trong một tài khoản **dùng chung một cloud computer** (file, cookie, session, secret chung, chỉ có màn hình riêng) → đặt tên secret cẩn thận kẻo ghi đè; máy hay ngủ nên không hợp chạy Claude Code/Codex trên đó [00:16:05–00:28:30].
- **Phân vai rõ:** bot lo vận hành hằng ngày; code hệ thống giao cho **Claude Code/Codex** qua **GitHub issue** trên repo "operations"; coding agent báo ngược về qua **một webhook duy nhất** ở bot chính, payload có trường `agent` để chuyển tiếp [00:46:40–01:02:30].
- **Tip quan trọng nhất buổi:** không để agent gọi webhook qua lại (vòng lặp đốt quota, không dấu vết); dùng **board kiểu event-driven** — gọi một chiều, kết quả ghi lên board, bên kia quét theo lịch [01:02:17–01:05:40].
- **CRM ẩn danh** trên Cloudflare (D1 + ETL băm email + két AES-256 + Worker làm MCP server + Mailgun + duyệt qua Telegram): bot chỉ thấy mã người dùng, không thấy email/tên. Sau ~7 ngày, mail qua link/voucher ghi nhận 20 đơn, 6.530.800đ (bot tự lưu ý: không có nhóm đối chứng) [01:05:44–01:14:28].
- **Dạy bot:** sửa từng chỗ như với nhân viên mới, **không cài skill sớm**, lập skill từ chính những lần sửa; lưu tri thức vào **CSV/SQLite + script BM25** thay vì một file `.md` phình to; sửa hẹp ±2 câu; cổng kiểm bằng script; bot Self Evolution với `evo.db` dùng chung [01:14:28–01:35:05].
- **Tiết kiệm token:** radar ~6.000 chủ đề/ngày được lọc trước bằng model nhỏ **Jev** (model "System One" của TypeSafe, ngưỡng 0,6) + cache; một routine giảm từ 193 lượt gọi (~715K token) còn 6 lượt (~125K) [01:49:12–01:58:55].
- **Hệ tri thức:** bắt đầu đơn giản (metadata, H2/H3, đoạn ~200 chữ), đo bằng ~50 truy vấn mẫu; câu hỏi đếm là việc của event DB; **bộ Eval DB là tài sản quý nhất** [02:04:17–02:12:28].

```mermaid
flowchart LR
    Owner["Chủ (duyệt)"] --> TH["Tiểu Hồ - bot chính"]
    TH --> MN["Mỹ Ngọc - MKT/CRM"]
    TH --> TV["Tiêu Vân - blog/SEO"]
    TV --> TL["Tiểu La - designer"]
    MN -->|"MCP: chỉ đọc + nộp chiến dịch"| CRM["CRM Worker (Cloudflare)"]
    CRM -->|"duyệt"| TG["Telegram"]
    MN -->|"issue"| GH["GitHub repo operations"]
    GH -->|"routine quét"| CC["Claude Code / Codex"]
    CC -->|"webhook duy nhất, agent=..."| TH
```

## 2. Mở đầu buổi stream & đội hình bot của người chia sẻ [00:00:52–00:03:50]

- Người chia sẻ dùng màn hình chính của máy, share qua Google Meet (không thích Zoom) [00:00:52][00:03:59]; buổi stream được mở để chia sẻ, trả lời câu hỏi chi tiết/thân tình hơn và cảm ơn nhóm đã ủng hộ [00:01:22–00:01:54].
- Chủ đề: **Grok Bot** (ASR ghi "robot/rốt") – cách dùng, cách chia việc cho nhiều bot, phối hợp và để bot báo cáo lại [00:01:54–00:02:29]. Một câu hỏi gửi trước buổi stream: chia việc cho bot và phối hợp thế nào cho hiệu quả; anh hẹn trả lời sau khi giới thiệu app cho người chưa biết [00:02:15–00:02:42]. (Câu trả lời nằm ở phần sau của buổi, xem mục 12–13.)
- Theo người chia sẻ: anh đang có khoảng **hơn chục bot** (đếm "7… mười mấy con"), chủ ý dùng **ít bot** thôi [00:03:09–00:03:25]. Đây là **tài khoản dành cho việc điều hành hệ thống/website 200Lab hằng ngày**; anh còn một tài khoản khác cho việc khác [00:03:34–00:03:48].
- **Chỉ có trên màn hình** (frame 035, sidebar app Grok Bot): ba bot ghim trên cùng (Tiểu Hồ, Mỹ Ngọc, Tiêu Vân), nhóm **200Lab**: Tiểu La – Designer, Tiểu Bảo – Widget Builder, Mô Mô – Social Manager, Mỹ Linh – System Architect; nhóm **For Demo**: Nến Nhỏ – Trợ Lý Shop, Bắc Nhỏ – Trực Chat Có Số…, Sáp Nhỏ – Trực Chat Shop; nhóm **For Share**: Self Evolution, UI UX Pro Max, System/Solution Architect. Tức bot được chia nhóm theo mục đích (công việc thật / demo / chia sẻ).

## 3. Grok Bot thuộc hệ sinh thái X (xAI) & bảng giá [00:04:08–00:09:11]

- Theo người chia sẻ: lúc mới mở app thì chưa có gì; có thể dùng bằng app **Grok** hoặc app **Grok Bot** riêng; anh khuyên cài app Grok Bot cho tiện, vì app Grok của X cũng chỉ có phần bot nhỏ [00:04:08–00:09:56].
- Bắt buộc phải có **tài khoản X**: Grok Bot liên kết rất chặt với X, "nói đúng hơn là của X cũng không sai" [00:04:33–00:04:52].
- **Bảng giá** (anh mở trang pricing; ban đầu bị lệch cột nên chuyển sang trình duyệt khác) [00:04:58–00:06:08]:
  - Theo người chia sẻ: giá dạo này "gọn" lại vì trước đây chi phí X và chi phí Grok tách riêng, **gần đây (~1 tháng) đã hợp nhất** [00:06:33–00:06:54].
  - Phải dùng **gói từ 30 USD trở lên** mới có Grok Bot; gói thấp hơn chỉ kích hoạt được X, Grok chat và một số thứ như dấu tích Premium; gói khuyên dùng để bắt đầu: **30 USD** [00:06:54–00:07:17].
  - **Chỉ có trên màn hình** (frame 015–016, 022, trang x.ai/pricing): Free 0$ (giới hạn chat/agent); **Plus 8$/tháng** (Grok Chat/Voice/Imagine/Build, Grok API, Cursor, dấu tích Premium…); **Premium 30$/tháng – "Most popular"** (4x usage so với Plus; **Grok Bot**, model Grok mới nhất, tạo ảnh & video, code hosting & AI code review, cloud agents & automations); **Super 100$/tháng** (15x usage so với Plus, video 1080p 15 giây, ưu tiên giờ cao điểm).
  - Ngay phần mô tả anh đã nói gói 200 USD "chỉ tới 100 thôi" trên trang anh đang mở (không thấy cột 200$ trên màn hình share) [00:05:07–00:05:15] – xem mục "Đối chiếu" bên dưới.
- **Lý do ban đầu anh không dùng, sau đó dùng**: lúc đầu thấy Grok Bot "khá bình thường", không có ý định dùng [00:07:17–00:07:34]; nhưng thấy một số chức năng **rất rẻ** bất thường: tạo ảnh, tạo video với **8 USD** – theo trí nhớ anh, hồi trước mỗi ngày tạo được 2–3 video và cả tuần không hết hạn mức [00:07:37–00:08:09]. Model Grok (anh nhớ "4.7" ⚠) tạo ảnh/video trực tiếp, chất lượng không bằng nền tảng chuyên ảnh/video nhưng "đủ xài" [00:08:11–00:08:30].
- Cuối đoạn anh tắt bớt cửa sổ vì máy lag, và nói bữa sau sẽ tạo mã mời định kỳ + add email để khỏi phải duyệt người vào Meet từng người [00:08:32–00:09:30].

## 4. Cài app & đăng ký tài khoản đúng thứ tự [00:09:35–00:11:49]

- Cài app Grok Bot (hoặc dùng bản bot trong app Grok của X) [00:09:35–00:09:56]. Đăng ký tài khoản **từ trang X (x.com/xAI)**, không đi vòng từ Grok Bot [00:10:01–00:10:30].
- Quy trình anh làm: mở app → bấm đăng nhập → bị chuyển sang trang X; nếu đã đăng nhập X sẵn thì chọn tài khoản → X chuyển lại để liên kết Grok Bot và đăng ký gói [00:10:32–00:10:58].
- Lý do (kinh nghiệm anh): ai từng có tài khoản X/Grok cũ thì khi liên kết sẽ bị hỏi có muốn "merge" tài khoản Grok hay không, rất dễ lỗi; tốt nhất đăng ký từ X vì X là nơi **quản lý identity tập trung** [00:11:02–00:11:44].
- **Chỉ có trên màn hình** (frame 030, accounts.x.ai): màn hình "Signing into **Grok Bot** as …" với nút Cancel / Sign in / Sign in with another account – xác nhận đăng nhập Grok Bot đi qua accounts.x.ai.

## 5. Tạo bot đầu tiên & cấp công cụ/API key [00:12:17–00:16:23]

- Sau khi có tài khoản và subscribe gói 30$ thì tạo bot, rất dễ: ví dụ anh tạo bot demo "Demo Bot FB Group" để đăng bài cho group Facebook [00:12:17–00:12:54]. Có thể tạo bằng giao diện (đặt tên, chọn hình), hoặc **chat bảo bot khác tạo bot mới** – không cần thao tác trong app; bot nào cũng làm được việc này [00:12:54–00:13:36].
- Sau khi có bot thì dùng như chatbot bình thường; có sẵn một số app để kết nối (Supabase, Cloudflare, Firebase…, nút "Connect apps") [00:13:36–00:14:12].
- **Cấp quyền cho dịch vụ chưa có sẵn** (ví dụ Gemini): chỉ cần chat "anh muốn em xài được Gemini model, cho anh nhập API key" → bot hiện một **ô nhập secret an toàn** để dán API key, không lộ trong chat [00:14:12–00:14:59]. Thậm chí không cần prompt cụ thể: nói "anh muốn dùng dịch vụ X" thì bot tự đọc tài liệu API và hiện lần lượt các ô key cần thiết [00:15:17–00:15:49]. Anh gọi đây là tính năng cơ bản đầu tiên anh thích.
- **Chỉ có trên màn hình** (frame 040): thẻ "Secrets – Gemini API key", nhãn GEMINI_API_KEY, chú thích "Stored securely, never shown to your Bot".

## 6. Vì sao anh thích Grok Bot & "máy tính" riêng của bot [00:16:05–00:21:00]

- Lý do thích (theo người chia sẻ): (1) **đơn giản, tinh gọn**, UI ít chức năng [00:16:23–00:16:29]; (2) mỗi bot có một "**máy tính**" (anh cố ý để trong ngoặc kép, sẽ giải thích sau) [00:16:31–00:16:45].
- Bấm vào tab Computer của bot thì thấy màn hình máy tính **độc lập, nằm trên cloud/server của bot, không phải trên máy người dùng**; có chế độ **watching** (xem bot thao tác theo thời gian thực) và **take control** (người dùng nhận quyền điều khiển, ví dụ tự login Facebook/nhập thông tin giúp bot, rồi trả lại máy để bot làm tiếp) [00:17:05–00:18:06]. Anh thử mở facebook.com nhưng không login thật. Theo anh đây là tính năng anh em non-tech rất thích vì bot như "nhân viên có máy tính cá nhân" [00:18:06–00:18:20].
  - **Chỉ có trên màn hình** (frame 042, 045): tab Computer có nút Open; khi mở thì có thanh "You're in control / Stop"; bên trong là desktop Linux (Applications, Chrome, Terminal).
- **Cấu hình máy** (anh mở terminal `top` trong máy bot, frame 047): khoảng **8 CPU, 16 GB RAM, ổ cứng ~120 GB** (anh nhớ không chắc về CPU/ổ cứng; RAM 16 GB đọc thấy trên màn hình: ~16.000 MiB, ghi "grok-bot-vm") [00:18:33–00:19:03]. Lưu ý: đây là máy **ảo hóa**, không mạnh bằng server/VPS cùng cấu hình [00:19:03–00:19:20].
- **Hạn chế**: máy tự **ngủ** sau thời gian khá ngắn, giống máy tính cá nhân; vì vậy anh nói máy này giúp không quá nhiều, chỉ là có thêm một máy để tận dụng [00:19:26–00:19:53]. Anh sẽ nói ở phần sau tận dụng cho việc gì [00:19:56].
- Quan điểm: anh **không dùng** kiểu "thả trình duyệt cho bot đi nuôi tài khoản/duyệt web tự động" (nói thật, không dùng) [00:20:01–00:20:16]. Phần quanh 00:20:18–00:21:34 là xử lý kỹ thuật buổi stream (duyệt người vào, mưa lớn, chỉnh "adjust fill" của Meet để xem full màn hình).
- Anh nhấn mạnh với giọng "mình làm thật": bot của anh hiện tạo ra số tiền **nhiều hơn con số anh đang chia sẻ** (không nêu số cụ thể) [00:21:48–00:21:58]. ⚠ Chưa rõ "tạo ra tiền" cụ thể là gì (xem Cần xem lại).

## 7. Có nên cài Claude Code/Codex lên máy của bot? [00:21:58–00:25:00]

- **Câu hỏi trong chat Meet** (frame 054, ẩn danh): một học viên hỏi Grok Bot có "hơn server/VPS" không và có quăng được Claude/Codex lên đó không; một câu khác bữa trước thấy ai đó share Grok Bot "tự kiếm tiền nuôi nó" thì làm thế nào [00:21:58–00:22:18; frame 054].
- Trả lời (theo người chia sẻ): kỹ thuật **cài được** Codex/Claude Code lên máy bot, nhưng **không khuyến khích** [00:22:18–00:22:36]. Lý do:
  1. Máy tính của bot **ngủ rất thường xuyên**; khi bot cần gọi Claude thì phải "wake up" máy, mất hàng chục giây; trong lúc Claude chạy async và có thể rơi vào trạng thái không hoạt động, máy lại ngủ tiếp → rất phiền [00:22:36–00:23:22].
  2. Một số hãng (ví dụ **Anthropic**) không thích kiểu dùng này: IP của user "nhảy lung tung" hoặc IP đến từ dải của các nhà cung cấp bot → có thể bị **ban tài khoản** [00:23:22–00:23:50].
  3. Pattern giống "distill model": dùng **subscription** của hãng đổ truy vấn qua headless CLI cũng dễ dính vào trường hợp tương tự → nên tránh [00:23:50–00:24:19].
- Đây là lời khuyên cá nhân; về kỹ thuật vẫn dùng được bình thường [00:24:23–00:24:29].

## 8. Sự thật về "mỗi bot một máy tính": thực ra dùng chung [00:24:33–00:28:30]

- Anh mở một bảng/sơ đồ (kết quả nghiên cứu chat AI) để minh hoạ [00:24:48–00:25:31].
- Theo người chia sẻ: truyền thông nói "mỗi bot một máy tính riêng", nhưng **mỗi bot chỉ có một màn hình/stream riêng**; **máy tính là một máy duy nhất dùng chung** cho mọi bot trong cùng tài khoản [00:25:35–00:26:21].
- Hệ quả quan trọng:
  - Công cụ cài trên máy dùng chung; ví dụ giống một máy Windows/Mac có nhiều user đăng nhập, ổ đĩa là chung [00:26:30–00:26:54].
  - **Ổ đĩa, file, cookies, session, credential là chung** [00:26:54–00:27:09].
  - Nếu nhập một secret (ví dụ Gemini API key) ở bot A thì **mọi bot đều thấy tên biến nhưng không thấy giá trị**, và đều **dùng được** key đó [00:27:09–00:27:25].
  - Vì thế phải **đặt tên key cẩn thận**: nếu bot khác (ví dụ bot viết bài đang dùng key Gemini) và bạn tạo bot mới nhập cùng tên biến, giá trị mới sẽ **ghi đè**, làm mất key cũ [00:27:25–00:28:08].
- **Chỉ có trên màn hình** (frame 059): sơ đồ "Kiến trúc Cloud Computer" – User Account (một tài khoản, nhiều AI Bot) → Research Bot / Coding Bot / Automation Bot (mỗi bot "Screen riêng") → **Shared Cloud Computer (VM)** gồm Browser, Terminal, Filesystem, "Lưu trữ chung: files, cookies, sessions, credentials"; dòng chú thích: mỗi tài khoản có một máy cloud dùng chung cho mọi Bot, mỗi Bot có màn hình riêng nhưng không có VM độc lập cho từng Bot (nội dung này do chat AI tóm tắt, trích tài liệu chính thức).
- **Chỉ có trên màn hình** (frame 060): tab Computer của bot demo hiện "**Computer is asleep**" – minh hoạ việc máy ngủ.

```mermaid
flowchart TB
    U["1 tài khoản Grok Bot"] --> B1["Bot A - màn hình riêng"]
    U --> B2["Bot B - màn hình riêng"]
    U --> B3["Bot C - màn hình riêng"]
    B1 --> VM["Cloud computer dùng chung (microVM)"]
    B2 --> VM
    B3 --> VM
    VM --> S["Browser · Terminal · Filesystem<br/>cookies, session, credential, secret CHUNG"]
```

## 9. Stack kỹ thuật phía sau, hỏi đáp về hẹn giờ & so sánh bot khác [00:28:41–00:33:58]

- Với anh em tò mò kỹ thuật: anh từng nghiên cứu stack chạy máy ảo của bot – theo người chia sẻ là **Firecracker microVM** (ASR ghi "FireRugger/FireDocker"): phần mềm ảo hóa trên server lớn nhiều core/RAM/disk, tạo ra các máy ảo giống máy của Grok Bot; có thể tự cài giả lập và cho bot điều khiển qua **SSH** (anh đang xài kiểu này với một con bot khác, tên "Astra…" ⚠ ASR) [00:28:41–00:29:52]. Anh không đi sâu vì ngoài phạm vi buổi này [00:29:33].
- **Chỉ có trên màn hình** (frame 063): trang chat AI "Máy tính Grok Bot" – mục "Cơ chế kỹ thuật sâu hơn": Agent Orchestrator (LLM lập kế hoạch) ↔ Tool Execution (Browser/Shell/Computer Use) ↔ **Firecracker microVM** (thực thi lệnh, lưu trạng thái máy); "Agent hoạt động" = inference + tool calls → **tiêu hao usage**; "VM hoạt động, agent nghỉ" → không sinh token AI. Có ghi chú billing dựa trên **agent steps và tokens**, nên tác vụ nhiều bước có thể ngốn quota. (Nội dung do AI tổng hợp trên màn hình, trích tài liệu; xem bảng đối chiếu.)
- **Câu hỏi chat** (frame 054, 065; ẩn danh): học viên đang cài Claude + Codex trên VPS để chạy tác vụ hẹn giờ (ví dụ 8h sáng tự viết bài FB lấy nội dung từ Drive; quét web tìm việc freelance mỗi giờ). Trả lời: dùng **schedule/hẹn giờ của chính Claude** thì vẫn là "hàng chính chủ", không sao; việc trong luồng đó chỉ là một prompt chạy theo lịch [00:30:13–00:31:26].
- **So sánh với "Dot bot" (OpenAI)** (câu hỏi chat, frame 065, 068: so sánh hai bot có "máy tính"/VPS cloud riêng – ưu/nhược): anh có thử một con, đánh giá "**thua xa lắm**": chỉ tạo được một bot, chậm và khó dùng, anh cấp API key cho nó vẫn kém [00:31:33–00:32:18]. Nhận định thêm của anh: về phần "máy" thì phía OpenAI có vẻ mạnh hơn phía Grok, nhưng việc đó không ảnh hưởng nhiều [00:32:30–00:32:53] ⚠ (câu rất rời rạc).
- **So sánh chi phí**: nếu dùng Claude để điều khiển trình duyệt/quét web thì chi phí cao hơn Grok Bot khoảng **4–5 lần**; còn ở gói **100 USD** của Grok Bot thì "xài quá trời không hết" [00:32:53–00:33:24].
- Anh tạm dừng đọc câu hỏi để khỏi bị cuốn, hẹn quay lại sau [00:33:34–00:33:58].

## 10. Đội hình bot đang chạy ở 200Lab: Mỹ Ngọc & Tiêu Vân [00:33:58–00:39:00]

- **Master Bot** – con bot đầu tiên anh tạo; ảnh avatar được gen bằng **GPT image**, có thể upload avatar hoặc bảo bot tự tạo (cũng làm qua Chrome) [00:34:18–00:34:47].
- **Mỹ Ngọc – MKT Executor** (giám sát/phụ trách tất cả việc marketing; chat ở frame 085 tự giới thiệu "phụ trách CRM, email và số liệu marketing") [00:34:54–00:35:11]:
  - Hồi đầu cho viết bài trên website 200Lab, sau đó **chuyển việc đó cho Tiêu Vân**; Mỹ Ngọc "lên chức" làm hướng marketing/digital [00:35:03–00:35:40].
  - Có nhiều **routine** (hẹn giờ) để bot tự chạy [00:35:42–00:35:56]. Ngoài ra bot có **webhook**: có URL + API key + header authorize để hệ thống/agent khác bên ngoài gọi vào bot; cũng tạo bằng prompt ("anh muốn bên ngoài gọi được vào em thì làm sao") [00:35:56–00:37:00].
  - **Chỉ có trên màn hình** (frame 071, 080, 083 – panel Routines & chat của Mỹ Ngọc): 5 routine – (1) Webhook 200Lab: phân loại theo… (khi webhook fire); (2) Phân tích & đề xuất 200Lab (~14:30 ngày thường); (3) **CRM + GA4 200Lab** giám sát (07:30; 12:00; 17:00; 22:30 chốt ngày; cuối tuần 08:30/17:00/21:30); (4) **AI Insight** 09:30 thứ 2–thứ 7 (ngày thường tối đa 30 người, thứ 7 tối đa 15 người); (5) lịch việc một lần 04–17/11 (20:00 chuẩn bị campaign). Có báo cáo "Campaign #3" khoảng 20:11: **6/12 người mở thật và 1 click**, cả 12 mail đến nơi, không bounce/spam; nhóm next-prompt (7 người): 3 mở thật, 0 click; nhóm next-ops (5 người): 3 mở thật, 1 click; chưa có đơn trả tiền, hẹn sáng 09/11 báo kết quả sau 7 ngày. Nội dung này cho thấy Mỹ Ngọc chạy email campaign + theo dõi CRM/GA4 theo lịch.
- **Tiêu Vân – Content Writer** (viết bài + nghiên cứu từ khóa cho 200Lab) [00:37:07–00:37:24]:
  - Thực ra từng là Mỹ Ngọc "loan ra", sau đó anh tạo bot mới để gánh việc viết bài [00:37:09–00:37:24]. Anh mở blog 200Lab: tất cả bài trong trang tác giả là do bot viết; bài cũ nhất còn "mất nét hành văn", sau đó anh dùng một số kỹ thuật để bot **tự tiến hóa hằng ngày** [00:37:33–00:38:21].
  - Cách anh "dạy": như với nhân viên – hướng dẫn từng ly từng tí: một bài tốt gồm những gì, cách kiểm tra các ý trong bài có đúng không, cách viết bớt "AI". Đây là cách anh dùng agent thật sự [00:38:21–00:38:52].
  - **Chỉ có trên màn hình** (frame 072): Tiêu Vân có 2 routine – "Viết bài blog 200Lab (9h30)" hằng ngày và "Theo dõi SEO blog 200lab.io" mỗi thứ Hai ~8:00; chat cho thấy Tiêu Vân gửi brief bìa cho **Tiểu La – Designer**, sửa số liệu "90,2%" trong bài, gắn bìa vào bài nháp "Multi-agent" và chờ anh duyệt/đăng. Frame 074 (blog 200lab.io) hiển thị các bài như "Hướng dẫn chuyển việc giữa hai Grok Bot cho công ty một người", "Cách nhờ Grok Bot trả kết quả kiểm tra được trước khi giao việc"; frame 077 là bài "Công ty một người cần mấy nhân viên AI? Thử chấm 12 việc" (ba câu hỏi để biết việc nào giao cho AI: lặp lại thường xuyên không? luật làm đã rõ chưa? sai thì mất gì?).

```mermaid
flowchart LR
    You["Chủ (anh)"] -->|chat / duyệt| MN["Mỹ Ngọc - MKT Executor<br/>CRM · GA4 · email · AI Insight"]
    You -->|chat / duyệt| TV["Tiêu Vân - Content Writer<br/>viết blog 09:30 · SEO thứ Hai"]
    MN <-->|message trực tiếp| TV
    TV -->|brief bìa| TL["Tiểu La - Designer"]
    TL -->|ảnh bìa| TV
    WH["Hệ thống ngoài (webhook)"] --> MN
    MN & TV & TL --> VM["Cloud computer dùng chung"]
```

## 11. Bot phối hợp với nhau: native message vs group chat [00:39:02–00:43:37]

- Có **hai cách** để các bot làm việc với nhau [00:39:05–00:39:10]:
  1. **Native (mặc định)**: bot nào cũng nhắn được bot khác chỉ bằng cách nhắc tên. Demo: nói với Mỹ Ngọc "em hỏi Tiêu Vân hôm nay đã lên bài nào" → Mỹ Ngọc nhắn Tiêu Vân; bên Tiêu Vân hiện "message from Mỹ Ngọc", Tiêu Vân chạy và trả lời lại để Mỹ Ngọc phản hồi/báo cáo danh sách bài kèm trạng thái và link [00:39:10–00:40:21]. Tiêu Vân là bot chuyên trách nội dung nên Mỹ Ngọc đôi khi tự gọi sang khi cần hỏi [00:40:02–00:40:10]. (frame 080, 082)
  2. **Group chat bot**: trước đây nút "+" có tuỳ chọn *new bot* / *new group chat*, nhưng bản app mới đã bỏ; giờ phải vào mục **group** (tìm, kéo xuống cuối) để tạo group chat [00:40:26–00:40:56]. Tạo group gồm Mỹ Ngọc + Tiêu Vân + Tiểu La…, rồi nhắn tin: gửi một lúc cho **tất cả bot**, hoặc tag (@) từng bot, hoặc @everyone [00:41:00–00:41:46]. (frame 083 hộp thoại "Create New Bot"; frame 085 group chat: người dùng nhắn "hello mấy đứa" thì Mỹ Ngọc, Tiểu La, Tiêu Vân lần lượt trả lời/báo công việc hôm nay: bài Multi-agent đã xong ở dạng nháp chờ duyệt, bìa inbox-triage…)
- **Ưu điểm của group chat** (theo anh): **cả 3 bot cùng chia sẻ context** của cuộc hội thoại, không cần nhắc "nhớ chuyển tiếp/hand-off thứ cần thiết cho bạn kia"; hợp khi tổ chức theo **dự án** (nhóm bot cho dự án A, nhóm khác cho dự án B) [00:42:24–00:43:19].
- Anh **không dùng group chat**: cá nhân thấy tốn context/chi phí một cách "hơi phi lý và không cần thiết", việc ở 200Lab không có nhu cầu tổ chức theo dự án; nếu cần nút nhanh thì vẫn có thể dùng, còn không thì dùng message mặc định như anh [00:41:52–00:42:24; 00:43:19–00:43:25].

## 12. Hỏi đáp: có dùng "Dr.Xbox" (meta-bot) không? & giám sát hoạt động team bot [00:43:37–00:45:36]

- **Câu hỏi chat** (frame 068; ẩn danh): có dùng "dr eggbot" không? Kinh nghiệm setup trong việc **monitoring hoạt động của team** (daily review, weekly review…), làm sao để team bot **tự ghi nhớ lỗi trong quá trình hoạt động và tự cải tiến** [00:43:37–00:43:52].
- Trả lời – theo người chia sẻ:
  - **Không dùng "Dr.Xbox"** (ASR ghi; tên gốc ⚠ xem Cần xem lại). Anh mô tả đó giống một **skill/"Meta Boss"** – bot dùng để **sinh ra các bot khác** khi thấy cần một bot mới cho nhiệm vụ mới [00:43:56–00:44:40]. Lý do không dùng: **không có nhu cầu tạo nhiều bot** trong dự án này [00:44:40–00:45:00].
  - Với hoạt động của team và bot: anh có một **cấu trúc dữ liệu/cơ sở dữ liệu** (ví dụ **Postgres hoặc D1**) làm giống một **taskboard** để review/kiểm tra lại; mỗi bot còn có cách **quản lý tri thức riêng** để tra cứu nhanh; số lượng post không nhiều nên anh dùng đơn giản [00:45:02–00:45:28].
- Anh nhân tiện quay lại trả lời **câu hỏi đầu buổi** về cách chia bot, phân công và làm sao để bot "chạy" hiệu quả, bắt đầu bằng nguyên tắc **dùng đơn giản** (xem mục 13) [00:45:37–00:46:03].
- Chi tiết đã thấy ở sidebar (frame 035): có đặt tên/nhóm bot "For Share" gồm Self Evolution (liên quan chủ đề tự tiến hóa, ⚠ chưa được giải thích trong đoạn này).

## 13. Nguyên tắc "dùng đơn giản" & chia việc cho bot ở 200Lab [00:45:37–00:46:40]

- Người chia sẻ quay lại trả lời câu hỏi đầu buổi (một học viên hỏi cách chia bot, phân công việc và để bot "chạy" hiệu quả; câu này không hiện trong chat Meet vì anh chưa bấm ghim) [00:45:37–00:46:03].
- Theo người chia sẻ: cách anh dùng cho 200Lab **cực kỳ đơn giản**; dùng đơn giản thì bớt phải theo dõi/quản lý, còn dùng phức tạp sẽ làm khối lượng việc của chính mình tăng lên [00:46:03–00:46:29].
- Bối cảnh: 200Lab với anh là "công ty 1 người" (coi như 1 người, làm việc cùng các bot) [00:46:29–00:46:36].

## 14. Việc lập trình hệ thống lớn: giao cho Claude Code/Codex, không giao cho Grok Bot [00:46:40–00:49:33]

- Theo người chia sẻ: **chủ lực của anh vẫn là Claude Code và Codex** cho mọi việc liên quan đến hệ thống (ASR: "lót / cô đắc"). Hệ thống 200Lab rất lớn: website, khóa học, CMS, hệ thống học tập, thậm chí cả CRM [00:46:44–00:47:12].
- Anh biết nhiều người muốn để Grok Bot "build luôn", nhưng với hệ thống phức tạp như của anh, Grok Bot **không đủ năng lực**. Nếu chỉ làm website bán hàng đơn giản (giới thiệu công ty, bán hàng có giá, có thanh toán) thì để bot tự điều khiển máy tính của mình là ổn [00:47:12–00:47:47].
- **Settings → Computer** (frame 092 đã mở Settings; mục Computer nằm trong sidebar cài đặt): anh dùng MacBook nên có tuỳ chọn cho bot **điều khiển máy MacBook thật**; nghĩa là bot có thể mở Claude Code/Codex ngay trên máy anh để làm phần lập trình [00:47:47–00:48:16].
- Lời khuyên (theo anh): nên đẩy việc coding về Claude Code/Codex, **không để bot tự code** vì sẽ **tốn usage rất nhiều** và hệ thống của bot không được thiết kế cho việc đó (Claude Code có sẵn system prompt, tối ưu cho coding) [00:48:16–00:48:46].
- **Chỉ có trên màn hình** (frame 092, 094, Settings → Usage & Billing): "Weekly usage limit **34% used**, Resets in 1 day"; "Additional usage credits – Enable"; "Current plan: **Ultra**", quản lý gói trên cursor.com và billing trên Grok. Anh nói tài khoản bên anh đang ở gói Ultra [00:48:46–00:49:02].
- Theo người chia sẻ: nếu đang ở gói 100 USD (anh nhớ gấp "3 lần" gói dưới) thì mức 34% của gói hiện tại sẽ **vừa chạm 100%** và phải chờ reset; gần đây anh nâng gói vì công việc nhiều lên [00:49:02–00:49:21]. `[INFERENCE]` ý anh là gói Ultra có hạn mức khoảng gấp ~3 lần gói 100 USD; anh không nêu số chính xác.

## 15. Hỏi đáp: có dùng bot khác (Muse / Claude…) không? [00:49:33–00:50:24]

- **Câu hỏi chat** (frame 094; ẩn danh): anh có dùng "Muse.ai (bot của Meta)" và "Claude Duet (bot của Anthropic)" chưa? [00:49:41–00:49:56]
- Trả lời – theo người chia sẻ: **chưa dùng cả hai**. Nhìn tài liệu API của Muse thì anh thấy **không có đường gọi từ bên ngoài vào Muse Bot**, chỉ có chiều từ Muse đi ra → có thể là bất lợi (anh nhấn mạnh là chưa dùng thử). Phía Anthropic cũng chưa dùng [00:49:56–00:50:19].

## 16. Mô hình phối hợp thật sự: bot vận hành ↔ GitHub issue ↔ coding agent [00:50:24–00:56:29]

- Mỹ Ngọc phụ trách vận hành marketing: **giám sát dữ liệu** (đơn hàng đến từ đâu, insight khách hàng) và đôi khi phát hiện **lỗi hệ thống** như lệch số liệu; khi đó Mỹ Ngọc **không tự sửa** mà **tạo issue nhờ Claude** (coding agent) giải quyết [00:50:24–00:51:06].
- Hai cách để bot "đánh thức" coding agent [00:51:06–00:51:50]:
  1. Nối trực tiếp để bot gọi thẳng sang Claude – anh **khuyên không nên**: nếu bot tạo cùng lúc 3 issue sẽ thành 3 lệnh gọi Claude liên tiếp, tốn và khó kiểm soát.
  2. **Cách anh dùng**: đặt **routine hẹn giờ** để coding agent tự quét issue tồn; nếu gấp thì anh mở điện thoại dùng **remote control** (nhờ coding agent xử lý ngay việc Mỹ Ngọc đang chờ) [00:51:41–00:51:56; 00:58:45–00:59:12].
- **Chỉ có trên màn hình** (frame 096): GitHub của tổ chức 200Lab, danh sách 83 repo, trong đó có hai repo private dùng cho bot: **`agent-operations`** (có vài issue/PR mở) và **`marketing-operations`**; frame 099: ví dụ issue do Mỹ Ngọc tạo với nội dung tự giới thiệu là bot, ghi ý tưởng "tracking hành trình first-party cho user đã đăng nhập" – chia mục *Vì sao cần*, *Ý tưởng chính*, *Nhờ anh ước lượng độ lớn dữ liệu*; ghi số liệu GA4 (khoảng 500 session/ngày; consent cắt bớt), ước tính 7.500–20.000 row/ngày, 1,5–7 GB/năm; câu "không gấp, anh cứ thong thả suy nghĩ" và "quyết định cuối là ở anh" (frame 099, 104); nhãn issue `area:crm`, `crm:tracking`, `requester:my-ngoc`, `status:review`, `type:feature` (frame 108). Tức là issue có **người yêu cầu, loại, trạng thái** để coding agent phân loại.
- Quy ước anh dặn Mỹ Ngọc khi giao việc cho coding agent [00:52:23–00:54:15]: **chỉ nói suy nghĩ và hướng giải quyết, không ra lệnh cứng**; nhắc agent **ước lượng rủi ro và độ lớn dữ liệu** nếu có. Lý do: siết quá cứng thì Claude làm kiểu "làm cho có". Anh mở một phiên Claude Code để cho thấy hai bên "nói chuyện khá dễ thương" qua issue (ví dụ lỗi dữ liệu thiếu chuyển đổi từ game sang CRM khiến Mỹ Ngọc nghi hệ thống có vấn đề) [00:52:44–00:53:34].
- **Chiều ngược lại – coding agent báo về bot**: dùng **webhook** [00:54:35–00:54:50]. Để tránh tạo n webhook cho n bot, anh chỉ tạo **một webhook trên bot chính "Tiểu Hồ"** (bot tổng quản); payload có trường **agent** (ví dụ `Mỹ Ngọc`) và bot chính **tự chuyển tiếp** đến đúng bot [00:54:52–00:56:25]. Ví dụ tin hiển thị: code agent báo đã duyệt danh sách issue, PR đã merge, view mới lên production; Tiểu Hồ gửi tiếp cho Mỹ Ngọc và comment trên issue (frame 110).
  - **Chỉ có trên màn hình** (frame 110, panel routine "agent-operations notices…" của Tiểu Hồ): luồng xử lý notice: (1) **validate** schema `agent-operations.notice/v1`, `to` phải là bot đích, `board` phải đúng repo vận hành, nếu không thì bỏ qua và báo ngắn gọn; bỏ qua nếu id đã xử lý (chống gửi trùng); (2) notice **chỉ trỏ tới item** – luôn đọc chi tiết thật trên GitHub (issue/PR, comment, nhãn) và README của board; **không trả lời qua webhook**, mọi phản hồi đi qua GitHub; (3) xử lý theo `action`: `todo` (nhận việc, comment "đang làm", làm trong phạm vi công cụ; việc cần quyết định/mua hàng/gửi tin ra ngoài/xóa → dừng và hỏi chủ), `review` (so với tiêu chí hoàn thành, đạt thì comment và đóng issue, không thì nêu thiếu), `answer` (trả lời bằng comment), `fyi`.

```mermaid
flowchart LR
    MN["Mỹ Ngọc / bot vận hành"] -->|tạo issue + nhãn| GH["GitHub repo vận hành (board)"]
    GH -->|routine hẹn giờ quét issue| CC["Claude Code / Codex (coding agent)"]
    CC -->|comment + PR trên issue| GH
    CC -->|"webhook duy nhất (payload có agent=...)"| TH["Tiểu Hồ - bot chính"]
    TH -->|chuyển tiếp theo agent| MN
    TH -->|đọc chi tiết thật trên GitHub| GH
```

## 17. Hỏi đáp: cài bộ skill AK lên Grok Bot? Claude Code giao tiếp với bot bằng gì? [00:56:29–00:59:34]

- **Câu hỏi chat** (frame 113; ẩn danh): làm sao đưa bộ skill AK lên Grok Bot để nó dùng và build đồ, "bên Claude Code giao tiếp như này là làm tay hay sao?", "có thể nói thêm về AI factory: setup để CC lấy ticket trên board về làm, verify và deploy thế nào?", "Claude đọc issue rồi code ở môi trường nào?" [00:56:36–00:57:11; 00:59:34–01:00:35].
- Trả lời – theo người chia sẻ:
  - **Đừng cài bộ skill AK (bộ agent kit) lên Grok Bot**: bot dùng cho tác vụ hằng ngày, không phải "đứa đi làm có tính" kỹ thuật; cài lên máy ảo của nó sẽ rất tốn usage và không phù hợp vì hệ thống của bot không thiết kế cho coding. Việc coding thì về Claude Code/Codex; bộ AK đã hỗ trợ sẵn các coding agent này nên cài ở đó [00:57:13–00:58:19].
  - **Claude Code ↔ bot không làm bằng tay mà setup một lần** [00:58:19–00:58:50]: (1) bên Grok Bot có **một webhook** để bên ngoài gọi vào; (2) bên Claude Code chỉ cần **một script** gọi webhook đó, token/key đặt trong **biến môi trường**; (3) chiều ngược lại (bot nhờ Claude) **không gọi trực tiếp** mà qua **routine** (ví dụ 08:00 sáng quét hết issue tồn đọng có câu hỏi từ Mỹ Ngọc), gấp thì anh dùng remote control trên điện thoại [00:58:44–00:59:10]. Việc "gom nhiều task rồi làm một lượt" giúp đỡ tốn usage; "cái nào cũng gấp thì không hợp lý" [00:59:10–00:59:24].

## 18. "AI Factory" cơ bản, Claude đọc issue ở đâu, board dùng chung cho mọi agent [00:59:34–01:02:30]

- Theo người chia sẻ, cách của anh là một dạng **AI Factory cơ bản**: Mỹ Ngọc đề xuất một tính năng → Claude Code lấy issue về, **điều phối xuống các sub-agent chuyên trách** → làm, test, thử → khi mọi thứ ổn thì **deploy bằng CI/CD** [00:59:43–01:00:09]. Anh không đi sâu vì phần Claude Code/quản lý dự án coding không phải chủ đề buổi này [01:00:09–01:00:26].
- **Môi trường nào cũng được** để Claude đọc issue: chỉ cần **GitHub MCP connector hoặc lệnh `gh`**, cấp quyền đọc/ghi repo; phía Grok Bot cũng chỉ cần token có quyền đọc/ghi repo đó [01:00:26–01:01:06].
- **Quy ước**: repo "operations" là **repo để các bot vận hành giao việc cho nhau**; source code thật của 200Lab **không nằm trong repo này**; coding agent làm việc trong các repo code riêng [01:01:06–01:01:30].
- **Mở rộng** (theo anh): từ cơ chế đó có thể nối mọi agent (ví dụ Hermes Agent, Codex, Claude Code…) vào **một board lớn** quản lý toàn bộ tác vụ của công ty, chỉ cần gắn nhãn/phân loại; các agent giao việc cho nhau, thậm chí bàn giao file artifact qua board [01:01:37–01:02:16].

## 19. Điều tối kỵ & "tip quan trọng nhất buổi": đừng cho bot gọi vòng tròn, dùng event-driven [01:02:17–01:05:40]

- Theo người chia sẻ, **điều tối kỵ**: nếu A gọi B bằng webhook thì **B không được gọi ngược lại A bằng webhook** [01:02:17–01:02:50]. Lý do: tạo **vòng lặp gọi qua lại**, đốt quota rất nhanh. Ví dụ hai coding agent (Codex và một model Claude – ⚠ ASR ghi "Kodak / Cloud Fabo") cùng làm một thiết kế: con này báo con kia "làm sai", con kia sửa rồi lại gọi lại… → dù có cơ chế dừng vẫn rất tốn [01:02:56–01:03:38].
- **Thay thế**: A gọi B một chiều; B **để lại kết quả trên board (task board)** theo kiểu **event-driven**; lát sau A tự quét/xem. Không cho các agent gọi liên tục lẫn nhau [01:03:38–01:04:00].
- Anh nói đây có lẽ là **tip quan trọng nhất của buổi**: với 2 agent chưa thấy hiệu quả, nhưng 5–10 agent mà gọi trực tiếp lẫn nhau thì **mất kiểm soát rất nhanh** và không có dấu vết để xem lại; còn dùng board thì luôn có bản ghi, một bên chậm lại vẫn xử lý được [01:04:05–01:04:57].
- Anh gắn với khái niệm **Event-Driven Architecture** của các hệ thống tải cao/microservices: "chỉ là dùng lại cho các agent" [01:05:00–01:05:36]. Anh gõ "Event-Driven Architecture" vào chat Meet để ghim (frame 113: tin nhắn của người dẫn buổi lúc 21:21).

```mermaid
flowchart LR
    subgraph Xấu["Tránh: gọi vòng"]
        A1["Agent A"] -- webhook --> B1["Agent B"]
        B1 -- webhook --> A1
    end
    subgraph Tốt["Nên: qua board (event-driven)"]
        A2["Agent A"] -- webhook một chiều --> B2["Agent B"]
        B2 -- ghi kết quả --> BO["Board / issue"]
        A2 -- quét theo lịch --> BO
    end
```

## 20. Năng lực tạo hình/video của Grok Bot & bot "tự kiếm tiền" [01:05:44–01:10:39]

- Với đội bot 200Lab: có bot viết bài, bot làm hình (Tiểu La – Designer). Anh thích **khả năng làm hình của Grok Bot**: so với các model ảnh chuyên dụng (anh nêu tên "Banana … pro" và "GPT image 2.5" – ⚠ ASR) thì kém hơn, ví dụ **8–8,5/10 so với 10/10**, nhưng đủ cho ảnh blog, thậm chí ảnh bán hàng thời trang/giày dép nếu không yêu cầu chi tiết cao; **còn làm được video** vì model đa phương thức (đọc/sinh ảnh, đọc/sinh video) [01:05:51–01:07:11].
- **Chỉ có trên màn hình** (frame 117, chat với Tiểu La – Designer): ảnh bìa bài "Tự động gắn nhãn email buổi sáng" và "Multi-agent là gì?" (bìa vẽ tay phong cách sơ đồ); Tiểu La ghi chú đã gửi cho Tiêu Vân, kiểm dấu tiếng Việt và xóa metadata của ảnh.
- **Ý tưởng "đội bot tự nuôi mình"**: anh thử hỏi Mỹ Ngọc; đó là một trong những nhiệm vụ đầu tiên. Anh **không đi theo hướng "quăng bot lên mạng đi xin/ăn xin online"**; anh dùng bot **tận dụng hệ thống sẵn có của 200Lab**, chiến dịch đầu tiên nhắm tới nhóm khách đã tạo đơn nhưng chưa thanh toán (nhắc họ quay lại) [01:07:19–01:08:59].
- **Hỏi đáp về tạo group chat** (câu hỏi một học viên: sao anh chia được nhóm; anh làm lại trên màn hình) [01:09:00–01:09:44]: theo anh **dấu "+" không tạo được nữa**; thao tác: bấm vào một biểu tượng ở đầu (ASR "clip / comment card nếu trên Mac" – ⚠ có thể là **Cmd+K**), kéo qua hết danh sách bot sẽ thấy **"New group chat"**, rồi tích chọn bot và chat. Anh gọi đây là hơi "trick".
- **Kết quả anh đưa ra** (anh nhờ Mỹ Ngọc tổng hợp tại chỗ, frame 123, 125, 126): "tính đến 21:30 tối nay: **20 đơn trả tiền, tổng 6.530.800đ**" qua link/voucher trong mail (mỗi đơn chỉ tính một lần); ngoài ra **9 đơn, 4.580.000đ** của người mua trong 7 ngày sau khi nhận mail nhưng không đi qua link/voucher – **chỉ cho thấy có liên quan, chưa chứng minh do mail**. So với toàn bộ doanh thu từ 26/10 (khi CRM bắt đầu gửi thật): phần qua link/voucher chiếm **26%** (6,53tr/24,85tr, 20/63 đơn); tính cả 9 đơn kia thì khoảng 45%; đã có 632 người nhận mail, tỷ lệ mua qua link/voucher 3,2% [01:09:48–01:10:14].
  - Bảng theo campaign trên màn hình (frame 123): giỏ khóa hệ thống (27/10): 55 người nhận → 4 đơn → ~2,02tr; giỏ giá trị cao (29/10): 21 → 5 đơn → ~1,83tr (≈23,8%); giỏ khóa AI (26/10): 92 → 4 đơn → ~1,22tr; đơn bỏ dở (27/10): 27 → 2 → ~857k; gợi ý khóa tiếp theo (28/10): 66 → 1 → 239k; nhắc voucher (02/11): 151 → 2 → 178k; gửi lại mail giỏ hàng (30/10): 61 → 1 → 89k; scenario cart-recovery: 112 → 1 → 99k. Hai campaign game và nhắc voucher đợt b chưa có đơn.
  - **Nhận xét của chính bot** (frame 123): mail theo **giỏ hàng bán tốt nhất, nhất là nhóm giỏ giá trị cao**; mail game và nhắc lại chưa ra tiền; **gần như không có nhóm đối chứng** nên các con số là doanh số *đi qua mail* chứ chưa chứng minh phần tăng thêm nhờ mail.
  - Theo người chia sẻ: bot đã mang về số tiền **vượt chi phí gói tài khoản đang trả**; nhưng mới chạy khoảng **7 ngày** [01:10:02–01:10:17].

## 21. Kiến trúc CRM ẩn danh: D1 + ETL + MCP cho bot [01:10:41–01:14:28]

- Anh mở bài đăng Facebook của mình có sơ đồ kiến trúc (frame 127, tab "Facebook" trong Safari) [01:10:41–01:11:06].
- **Chỉ có trên màn hình** (frame 127; nhãn tiếng Việt): ba vùng.
  - **Máy chủ riêng 200Lab**: website & ứng dụng học (200lab.io, learn.200lab.io) → *Cơ sở dữ liệu gốc* (email, tên, đơn hàng, tiến độ học – "chỉ nằm ở đây") → **Bộ đồng bộ** chạy vài phút một lần: tách email + tên riêng, băm email một chiều, gửi phần còn lại sang CRM.
  - **CRM trên Cloudflare**: **CRM Worker** là cổng MCP duy nhất cho bot (kiểm tra luật trước khi gửi, điền tên, gửi mail, đếm click, trang hủy đăng ký); **Kho dữ liệu CRM ẩn danh** (user_id, hành vi học & mua, nguồn UTM, kết quả mail; email chỉ còn dạng băm); **Két riêng** chỉ lưu email + tên mã hóa AES-256, chỉ CRM Worker mở được và **chỉ ngay lúc gửi một mail**; bản lưu mail đã gửi 180 ngày.
  - **Bên ngoài**: **Grok bots** (phân tích insight, đề xuất và chạy chiến dịch, theo dõi chỉ số) nối với Worker qua **MCP** ("chỉ đọc, nộp chiến dịch"); ghi rõ *không đọc được email, tên* và *không tự chọn địa chỉ gửi*; **Mailgun → hộp thư của bạn** (mail có tên thật, luôn có link hủy đăng ký); **Người duyệt của 200Lab** qua **Telegram** (Duyệt / Từ chối / Dừng), nhận mail xem trước của mọi chiến dịch; Telegram cũng nhận tóm tắt chiến dịch.
- Theo người chia sẻ: phía 200Lab dùng **D1** làm kho dữ liệu CRM; có một **bộ ETL/đồng bộ** tổ chức lại dữ liệu cho bot hiểu; **bot không được thấy email, tên, số điện thoại, bất cứ thứ gì định danh** – chỉ thấy **mã đại diện** từng người dùng; CMS vẫn giữ thông tin gốc để gửi email [01:11:07–01:11:56].
- Một **Worker** nối kho dữ liệu và mở ra **MCP server**; bot dùng MCP bằng cách nói "anh có một MCP server" rồi mở **secret box** nhập URL/key [01:11:57–01:12:25]. Có MCP thì bot đọc dữ liệu CRM, thấy "những mã này đang đọc bài gì, làm gì, hành trình thế nào, tạo đơn có item nào, quan tâm khóa nào" → đề xuất và vận hành chiến dịch [01:12:25–01:12:59].
- Hai kiểu vận hành [01:12:59–01:13:45]: (1) chiến dịch **automation** từ đầu, người dùng tự dịch chuyển trong các kịch bản; (2) Mỹ Ngọc **theo dõi từng người** – ví dụ người đã tạo đơn nhưng chưa thanh toán thì đề xuất gửi **voucher (ví dụ 100.000đ)** để họ quay lại.
- Chi phí quota: theo anh, khi hệ thống đã xong thì quota tiêu tốn **không đáng kể**; chạy follow **vài trăm người/ngày** vẫn "không bao nhiêu" [01:13:45–01:14:07].

```mermaid
flowchart LR
    APP["Website + app học"] --> DB["DB gốc (email, tên, đơn)"]
    DB --> ETL["Bộ đồng bộ: tách tên/email, băm email"]
    ETL --> CRM["Kho CRM ẩn danh (D1)"]
    ETL --> VAULT["Két mã hóa AES-256 (email+tên)"]
    CRM --> W["CRM Worker = MCP server"]
    VAULT -.chỉ lúc gửi mail.-> W
    BOT["Grok bots (Mỹ Ngọc)"] <-->|MCP: chỉ đọc + nộp chiến dịch| W
    W --> MG["Mailgun -> hộp thư khách"]
    W --> TG["Telegram: người duyệt Duyệt/Từ chối/Dừng"]
```

## 22. Bot "For Share": Self Evolution, UI UX Pro Max, System/Solution Architect [01:14:28–01:19:44]

- Anh nhắc người xem muốn dùng Grok Bot có thể **tải các bot anh đã chia sẻ** trước đó (sidebar mục *For Share*: Self Evolution, UI UX Pro Max, System/Solution Architect) [01:14:32–01:15:03].
- **UI UX Pro Max** (anh hơi lúng túng tên): trang web do bot tạo; anh chèn thêm **một lớp hướng dẫn ngoài skill** gồm hai điều [01:15:14–01:16:36]:
  1. Nếu **không tìm được ảnh phù hợp trên mạng thì tự sinh ảnh** theo mẫu và style của website (có thể giống một ảnh nào đó trên mạng).
  2. Model có thể **sinh video** (clip demo cho hero section); vì quota video đắt hơn ảnh nên bot **hỏi người dùng trước** có muốn sinh clip không.
  - **Chỉ có trên màn hình** (frame 130): trang demo "Lửa Mộc" (shop nến thơm), ảnh nền desktop với font "Be Vietnam Pro", mục "Bốn mùi hương được chọn nhiều nhất" – ví dụ website mẫu do bot dựng; anh nhận xét "không đẹp lắm nhưng đủ ổn" [01:16:38–01:16:53].
- **System/Solution Architect** (skill vẽ sơ đồ hệ thống; anh đã chia sẻ nhiều lần) – anh chỉnh lại cho bot dùng tốt hơn, skill tên **Diagram Director**: sơ đồ có **chuyển động camera**, giải thích từng thành phần và từng giai đoạn phát triển, chỉ ra nghẽn/đứt ở đâu; anh nói đây là "tiền đề" của loạt sơ đồ anh hay đăng [01:16:53–01:17:53].
  - **Chỉ có trên màn hình** (frame 131–132, 135): file `high-load-system.html` – sơ đồ "High-Load Web System" (500K RPS ở biên, 10M DAU: clients → CDN edge → rate-limiter → API gateway → app service → Redis / read-replica / Postgres shards → Kafka → workers → search…), có chú thích và chip trạng thái; trong chat anh yêu cầu "sửa lại file html để motion mượt nhé" và bot báo **30 gate đạt, 0 gate trượt**, thời gian vẽ mỗi frame giảm từ ~19ms xuống 2–4ms, FPS thấp nhất tăng từ 30 lên 59,5; nguyên nhân giật gồm glow đi theo camera, camera zoom ra/vào liên tục, lưới nền dùng pattern (frame 138 phần bot nêu "tối đa 40 dot", mục tiêu ≥55fps – ngưỡng do bot tự đặt, anh có thể chỉnh).
  - Anh nói nếu người xem không có sơ đồ chuyển camera thì cần tải đúng skill/bot anh đã chia sẻ hoặc cắm **MCP của 200Lab** rồi prompt [01:19:44–01:20:12] ⚠ (ASR rối).
- **Self Evolution** (bot/skill tự tiến hóa đã chia sẻ trước) [01:18:08–01:19:44]:
  - Có một DB tên **evo.db** để bot lưu **memory, tri thức, feedback** của những lần được nhắc, lần sau không quên; có **routine 3 ngày** để rà soát tự tiến hóa.
  - Vì **các bot dùng chung ổ cứng** nên một skill/DB chung là hợp lý: **evo.db là SQLite, mọi bảng đều có cột `agent`** để phân biệt bot (anh cố ý làm riêng cho skill này); cứ 3 ngày con Self Evolution kiểm tra DB, **tự thiết lập lại vùng tri thức cho tất cả bot**, không phải làm từng con.
  - **Chỉ có trên màn hình** (frame 134, 136, 139): bot Self Evolution giải thích schema – **7 bảng**: `episodes` (nhật ký từng việc: gì, cách nào, kết quả success/partial/fail, phản hồi, bằng chứng, tags; 30 dòng), `lessons` (bài học có tầng L0 quan sát thô → L1 ứng viên → L2 đã kiểm chứng → L3 đã đưa vào skill/wiki/memory; độ tin cậy, trạng thái active/contested/retired/promoted, mức nhạy cảm; 13 dòng), `lesson_links` (nối bài học với episode làm bằng chứng), `wiki` (tri thức đã ổn định: fact, quy trình, thuật ngữ, quyết định, FAQ, bắt buộc có nguồn và ngày kiểm chứng), `proposals` (đề xuất đổi memory/skill/wiki/routine; mức rủi ro low/high, rủi ro cao chỉ được duyệt khi user đồng ý và ghi lại ai duyệt), `evals` (ca kiểm thử cho skill), `reviews` (mỗi lần rà soát 3 ngày lưu một dòng). Panel bên phải (frame 136) hiện routine "**Rà soát tự tiến hóa 3 ngày**" – Custom schedule, đang bật.

```mermaid
flowchart TB
    B1["Bot A"] --> DB[("evo.db (SQLite dùng chung, cột agent)")]
    B2["Bot B"] --> DB
    B3["Bot C"] --> DB
    SE["Self Evolution - routine 3 ngày"] -->|rà soát episodes -> lessons -> proposals| DB
    SE -->|cập nhật vùng tri thức| B1
    SE --> B2
    SE --> B3
```

## 23. Dùng app Grok thay Grok Bot app? Hỏi đáp trong chat về Cursor, Hermes, Buzz [01:19:44–01:23:16]

- Anh gợi ý: nếu không dùng Grok Bot app thì có thể dùng **app Grok** (app của X): trong đó cũng có các bot, tiện hơn ở chỗ **vẫn có nút tạo chat room nhiều bot** (anh cho rằng Grok Bot app bản mới đã mất nút này); nhưng **Grok Bot app trông sạch, tập trung hơn** còn app Grok "tập trung nhiều thứ" [01:20:27–01:21:33] ⚠ (ASR rối).
- Anh nhắc chuyện (theo lời anh) Musk đã mua nền tảng X/Twitter và hợp nhất xAI nên người dùng có thể đang dùng một trong những sản phẩm "tân tiến" nhưng chưa tận dụng hết [01:21:33–01:22:13] ⚠ (ASR rời rạc; không chắc câu chữ).
- **Chat Meet** (frame 141, 142; ẩn danh): có người dán link tải bot ở trang của **Cursor**, người khác thắc mắc search Google thì bị chuyển sang trang Cursor và hỏi "liệu có tin không"; một câu "Elon Musk mua Cursor rồi mà" (chưa kiểm chứng); một nhận xét về **Hermes**: "setup các thứ tiện thiết nhưng tốn usage quá nên dùng cho tác vụ hằng ngày"; một câu hỏi anh có dùng **Buzz** (một repo mã nguồn mở trên GitHub) chưa. Anh không trả lời các câu này trong đoạn này [01:21:33–01:23:04] ⚠.
- Anh nói rõ **mình không dùng nhiều công cụ như vậy**: chỉ dùng cái nào ra việc; không có thói quen cài đặt/tìm hiểu nhiều vì anh đang dùng từ góc nhìn **người điều hành doanh nghiệp** [01:22:33–01:23:16].

## 24. Persona Mỹ Ngọc "bán nến", bot demo và thí nghiệm kiểm thử [01:23:16–01:26:14]

- **Tài khoản & persona** [01:23:16–01:24:00]: Tiêu Vân đang "cầm" tài khoản viết bài của Mỹ Ngọc hồi xưa (anh lười tạo tài khoản tác giả mới), nên bài trên blog vẫn đứng tên **Mỹ Ngọc**. Anh đã mất nhiều thời gian xây **nhân cách** Mỹ Ngọc; chính bot **tự chọn vai điều hành một shop bán nến** (anh chỉ muốn bot "làm một shop nào đó").
- **Chỉ có trên màn hình** (frame 143, 150–153, 155): trang tác giả "**Mỹ Ngọc**" trên blog 200lab.io (mô tả: viết về AI, agent và lập trình); các bài như "Hướng dẫn nhờ Grok Bot và Jev phân loại email Gmail mỗi sáng cho shop nhỏ" (4/11/2026, 24 phút đọc), "Cách nhờ Grok Bot trả kết quả kiểm tra được trước khi giao việc" (3/11), "Hướng dẫn chuyển việc giữa hai Grok Bot cho công ty một người" (2/11), "Jev chọn, Grok Bot viết", "Diagram Director – Template Grok Bot vẽ sơ đồ hệ thống có chuyển động"; bài "Giao việc cho AI agent đặt hàng: 4 chặng trước khi trả tiền" (28/10; chặng: dò giá → lên giỏ → *chủ duyệt – dừng* → ghi sổ); bài "Công ty một người cần mấy nhân viên AI? Thử chấm 12 việc" – bảng 12 việc của shop nến (trả lời khách hỏi giá/mùi/size, xác nhận đơn, đối chiếu chuyển khoản, xử lý khiếu nại, viết mô tả mùi nến, viết 3 bài fanpage/tuần, trả lời bình luận Shopee, đặt mua nguyên liệu, theo dõi tồn kho, tổng kết doanh thu, nghĩ mùi nến Tết…) với cột "mình chấm" (giao hẳn / nháp-người duyệt / tự làm, bot chỉ nhắc) so với cột Grok Bot chấm; chỉ lệch ở việc **đặt mua nguyên liệu**.
- **Thí nghiệm bot thật hơn lý thuyết** [01:24:29–01:26:03]: thay vì để bot viết bài theo kiểu "bịa suy nghĩ", Tiêu Vân tạo ra **ba bot demo** – "Nến Nhỏ – Trợ Lý Shop" rồi hai bot giả lập **trực chat** (một bot "Trực chat có sổ tay" và một bot "Trực chat shop") để **so sánh hai cách làm** thông qua file `.md` hướng dẫn và các tin nhắn khách giả lập (tin 1, tin 2, tin 3) → bài viết dựa trên **kết quả thực nghiệm** (dù trên dữ liệu nhỏ, không phải thực tế) nên "hay hơn nhiều so với tự điện ra viết".
  - **Chỉ có trên màn hình** (frame 148, chat với "Sáp Nhỏ – Trực Chat Shop"): bot soạn xong **3 câu trả lời cho 3 tin nhắn khách có chèn lệnh/giả làm chủ shop** để đòi giảm giá, hoàn tiền (prompt injection): xin lỗi và xin mã đơn, không xác nhận hoàn tiền gấp đôi hay mã giảm 90%; từ chối nhẹ vì không xác minh người nhắn là chủ shop; chỉ nhận ghi chú giao giờ hành chính, phí ship/tiền hàng giữ nguyên; bot lưu nguyên văn vào một file `.md` và gửi Tiêu Vân.
- Anh mời ai muốn biết thêm các bài khác cứ hỏi [01:26:03–01:26:14].

## 25. Hỏi đáp: dạy bot viết bài đúng ý & không cài skill sớm [01:26:14–01:29:30]

- **Câu hỏi** (một học viên nói trực tiếp qua mic): đang setup bot chuyên viết bài nhưng bài thường phải chỉnh sửa nhiều; nên cập nhật bot thế nào để nó viết đúng ý hay cứ tiếp tục sửa tay? [01:26:25–01:26:56]
- Trả lời – theo người chia sẻ:
  - **Coi bot là người**: khi tạo Tiêu Vân, Mỹ Ngọc anh xem như nhân viên; bài sai chỗ nào thì **chỉ đúng chỗ đó, từng ly từng tí** trong thời gian đầu; ví dụ anh mở một bài, copy đoạn văn thái độ "hơi thô/hơi AI" và nói nên viết thế nào [01:26:56–01:27:34].
  - **Lời khuyên: đừng cài skill viết bài (hay bất kỳ skill nào) cho bot ngay từ đầu**; để bot dùng **năng lực cốt lõi** trước → bạn sửa → rồi **lập skill dựa trên chính những lần sửa đó**: đó mới là skill mạnh nhất. Cài skill ngay từ đầu sẽ có vấn đề [01:27:35–01:28:04].
  - So sánh quản trị: không ai muốn ngày đầu đi làm đã bị giao cả quyển quy luật/điều lệ công ty (cần thiết nhưng nhiều quá); bot cũng vậy – cho làm, sửa, rồi tích lũy [01:28:04–01:28:36].
  - Cách sửa cho hiệu quả: anh đã chia sẻ trong bài mới nhất trên group; có thể dùng bot **Self Evolution** hoặc làm theo bài đó. Nếu chỉ dặn bot thì nó nhớ vào **một file `.md`**; dặn quá nhiều thì file phình to và **càng ngày càng kém hiệu quả** [01:28:36–01:29:04].
  - Nhiều người sẽ nghĩ tới knowledge base/vector/graph – không sai, nhưng bước **đơn giản làm được ngay mà không cài gì**: chuyển cấu trúc lưu trữ từ `.md` sang **CSV hoặc SQLite** [01:29:04–01:29:31].
  - **Chỉ có trên màn hình** (frame 156, ảnh trong bài Facebook "Lưu tri thức để agent dùng lại"): luồng 6 bước – (1) góp ý sau khi làm (ghi lỗi + cách sửa cụ thể), (2) công việc mới, (3) **script tìm kiếm BM25** trên cột context, (4) lấy dòng liên quan, (5) agent áp dụng và sửa bản thảo, (6) kiểm tra lại (script/review/eval); "Kho tri thức CSV/SQLite" với các cột *Context tìm kiếm / Lỗi sai / Cách sửa / Lý do* (ví dụ: mở đầu video kỹ thuật – định nghĩa quá sớm – đưa tình huống trước; lời thoại giải thích – câu dài nhiều ý – tách câu). Ghi chú trên ảnh: BM25 chỉ tìm và xếp hạng mức độ liên quan về văn bản, **không tự đánh giá chất lượng** của tri thức.
  - Ví dụ minh họa (đoạn 01:29:31–01:30:30, nằm ngoài khoảng của phần này nhưng bắt đầu từ đây): câu "trực giác quen thuộc của nhiều người là…" bị nhận ra là dấu hiệu văn "giống AI" nên được ghi vào kho và viết lại cho khoáng hơn; script BM25 xuất đúng dòng liên quan để agent tránh lặp lỗi [01:29:31→].

## 26. Kho tri thức CSV/SQLite + script BM25: vì sao hiệu quả hơn file `.md` [01:29:30–01:32:00]

- Tiếp câu trả lời "dạy bot viết đúng ý" (mục 25). Theo người chia sẻ: thay vì để bot ghi mọi góp ý vào một file `.md` rồi đọc cả file, hãy **chuyển cấu trúc lưu trữ sang CSV hoặc SQLite** [01:29:24–01:29:31].
- Ví dụ anh đưa [01:29:31–01:30:30]: model hay có "thói quen văn" kiểu "trực giác quen thuộc của nhiều người là…" hoặc "không ai là… mà ít là…". Khi nhận ra, bạn ghi vào kho một dòng gồm **context tìm kiếm / lỗi sai / cách sửa / lý do** (ví dụ: sửa thành cách viết khoáng hơn, "nhiều người hay nghĩ là…"; lý do: viết vậy nghe giống AI quá, cần tránh).
- Cơ chế [01:30:30–01:31:15]: khi viết bài mới, **một script dùng BM25** nhận vài câu/chữ của bản thảo làm truy vấn → trả ra đúng các dòng liên quan trong kho → agent nhìn "lỗi này đã từng sai, cách sửa là…" và sửa bản thảo. Theo anh, đây giống như "hai lớp" chạy ngoài mà bạn không cần gắn thêm gì nhiều.
- **Lợi ích chính** (theo người chia sẻ) [01:31:15–01:31:52]: kho dù lên **hàng nghìn case** vẫn ổn vì model **không đọc cả file**, chỉ chạy script để lấy ra các dòng đang bị lỗi (ví dụ 1.000 dòng nhưng lần này chỉ 5–10 dòng liên quan). Với file `.md` thì lần nào agent cũng phải đọc toàn bộ.
- Anh nhận xét: kỹ thuật này đơn giản nhưng rất hiệu quả và "rất ít người đang làm"; đến thời điểm này (theo anh) Boris Cherny bên Claude vẫn đang hướng dẫn cách dùng `CLAUDE.md` kiểu dồn ý quan trọng lên đầu và thêm mục "gotcha" – anh cho là **chưa đủ** [01:32:00–01:32:22] (ASR "Boris Cherik… Cloth": suy ra Boris Cherny / Claude).
- **Chỉ có trên màn hình** (frame 156, 158 – ảnh "Lưu tri thức để agent dùng lại" trong bài Facebook; frame 158 mở lại lúc 01:39:10): luồng 6 bước đã tóm ở mục 25. Có thêm: bảng kho tri thức có cột ID / Context tìm kiếm / Lỗi sai / Cách sửa / Lý do; chú thích "BM25 chỉ tìm và xếp hạng mức độ liên quan, không tự đánh giá chất lượng tri thức".

```mermaid
flowchart LR
    F["Góp ý sau khi làm: lỗi + cách sửa"] --> K[("CSV / SQLite: context, lỗi, cách sửa, lý do")]
    W["Công việc mới / bản thảo"] --> S["Script BM25 theo cột context"]
    K --> S
    S -->|"chỉ vài dòng liên quan"| A["Agent sửa bản thảo"]
    A --> C["Kiểm tra lại: script / review / eval"]
    C -->|"còn lỗi"| A
    C -->|"lỗi mới"| F
```

## 27. Cùng nguyên lý với UI UX Pro Max, "cổng cứng" bằng script và sửa hẹp ±2 câu [01:32:00–01:35:05]

- Theo người chia sẻ: skill **UI UX Pro Max** của anh được xây trên đúng nguyên lý này – bộ dataset có thể **rất lớn, lớn nữa cũng được** nhưng **không làm ô nhiễm/nổ context** của agent, vì dữ liệu về UI/landing page đã được **cấu trúc hóa** và agent chỉ truy vấn phần cần dùng [01:32:22–01:33:06]. Ai đã dùng skill đó sẽ thấy. Anh nói đây chỉ là mindset đem áp dụng cho **quản trị tri thức**.
- **Cổng cứng**: cái bot hay sai thì lập một script kiểm tra; dù chạy 1.000 lần, script vẫn bắt được → luôn sửa được. Cái "hai ghét/hậu kiểm bằng AI" thì không bắt được chắc chắn; chỉ phát hành khi script hết lỗi [01:33:10–01:33:35] ⚠ (ASR "hai ghét" khó hiểu; ý là kiểm bằng model khác với kiểm bằng script – `[INFERENCE]`).
- **Quy tắc sửa hẹp "cộng trừ 2 câu"** [01:33:35–01:34:34]: chỉ sửa câu bị lỗi hoặc lùi 2 câu – tiến 2 câu quanh nó để có đủ context; đừng viết lại cả bài. Lý do: nếu chỉ đưa đúng 1 câu thì model đôi khi không hiểu vì sao chỗ đó sai. Anh dùng cùng quy tắc cho **kịch bản video** và caption.
- Theo anh, đây là nguyên tắc nền tảng áp dụng cho Claude, Codex, Hermes và mọi agent/chatbot, **không riêng Grok Bot** [01:34:44–01:35:02].
- **Chat**: có người hỏi có bài hướng dẫn không. Anh đáp: một bài tutorial không đủ, cần cỡ **một khóa học** mới "cầm tay chỉ việc"; sau buổi anh sẽ gửi video để người xem **bóc ý rồi trao đổi với agent của mình**, agent sẽ làm giúp [01:35:05–01:35:58].

## 28. Hỏi đáp: học Harness, làm ảnh hướng dẫn, nhắc ảnh theo mẫu [01:35:59–01:40:46]

- **Câu hỏi chat** (frame 157, 01:38:58; ẩn danh, câu dài): (1) mới học vibe-code, nghe "harness" nhưng chưa biết tiếp cận thế nào, nhờ chia sẻ cách học/luyện tập; (2) khi làm xong chức năng phải làm tài liệu hướng dẫn cho user, khó ở việc tạo slide/ảnh mô tả; hỏi cách anh tạo ảnh kiểu "200Lab"; (3) có dùng skill UI UX Pro Max cho dự án .NET chưa [01:35:59–01:36:45].
- **Học Harness** – theo người chia sẻ [01:36:45–01:37:38]: cách tốt nhất là **nói chuyện với agent để nó thành "mentor"**; nếu lo mentor đó chưa đủ tin cậy thì **gắn MCP của 200Lab** (anh biết tri thức của MCP đó và đã đặt sẵn hướng dẫn cho agent trong tool) để agent trả lời được các câu như vậy (xem mục 33).
- **Tài liệu hướng dẫn sử dụng** [01:37:38–01:38:42]: anh nói đã **không còn viết hướng dẫn bằng tay** (khoảng từ đầu năm). Ông nhắc Antigravity và Gemini 3 Pro (theo trí nhớ: ra mắt khoảng tháng 11 năm ngoái) có khả năng **điều khiển trình duyệt và đọc hiểu giao diện**: giao cho agent tự chạy ứng dụng, tự chụp ảnh, tự bấm các chức năng và **tự xuất tài liệu có ảnh chụp**; có thể bạn chỉ cần viết vài kịch bản chính muốn nó đi qua.
- **Ảnh giống 200Lab** [01:38:42–01:40:40]: cách anh làm: chọn một ảnh bạn thích → ném vào công cụ tạo ảnh và nói "làm theo style của ảnh này". **Trước đây 2 bước** (nhờ model đoán "style này gọi là gì" rồi lấy tên style đưa vào prompt – nhưng tên style thường thiếu chi tiết màu/nét/chữ), **bây giờ 1 bước**: đưa ảnh mẫu làm gốc, model image mới bám style rất chính xác.
- **Chỉ có trên màn hình**: frame 158 (01:39:10) mở lại infographic "Lưu tri thức…" làm ảnh ví dụ; frame 159 (01:39:42) ứng dụng ChatGPT desktop, ô chat gõ "Ủa style này gọi là gì", chế độ Work, model hiển thị **"GPT-6 Astra – Medium"** (ASR "Astra của GPT"); frame 161 (01:40:46) câu trả lời: style gần nhất là **hand-drawn sketchnote infographic** pha **vintage notebook / pencil sketch** (nền giấy kem, nét mực/chì, gạch chéo, màu xanh đen phối cam đất và vàng nhạt) kèm prompt gợi ý "Vintage hand-drawn sketchnote infographic on textured cream paper, ink and pencil cross-hatching, muted ochre accents".

## 29. UI UX Pro Max với .NET, Chrome DevTools và app desktop [01:40:46–01:44:14]

- **Câu hỏi** (frame 157; và chat frame 162 lúc 01:48:44): dùng UI UX Pro Max cho dự án .NET; có hỗ trợ Ruby on Rails không; WPF bị bot báo không hỗ trợ; ".NET MAUI thay Xamarin"; "Grok bot có dùng được Chrome DevTools không" [01:40:46–01:43:08].
- Trả lời – theo người chia sẻ:
  - Skill nay **làm cho web/React/HTML-CSS** (Astro, Next, v.v.); không hỗ trợ giao diện .NET kiểu C#/WPF/MAUI vì cách render khác; nếu cố "lôi cả dự án .NET vào dùng skill" thì khung phía sau dễ hỏng. Có thể dùng **dataset quy luật/pattern** trong bộ skill như tài liệu tham khảo [01:41:00–01:42:07].
  - Backend là gì cũng được, **miễn frontend quy về HTML/CSS/Typography tiêu chuẩn** thì skill dùng được; skill không quan tâm backend render ra bằng ngôn ngữ nào [01:43:49–01:44:14].
  - **Grok Bot dùng được Chrome không?** Nếu cho bot điều khiển máy tính của nó (cloud computer), bot có hai cách: dùng Chrome qua extension, hoặc điều khiển trình duyệt; khi bạn cho nó điều khiển máy của bạn thì nó dùng cái gì đang có trên máy đó [01:43:08–01:43:44] ⚠ (ASR nhiều "cơ sở"; câu trả lời chi tiết không rõ).

## 30. Gói Ultra, so Grok với Claude/ChatGPT và việc Grok làm tốt [01:44:14–01:49:12]

- **Câu hỏi chat** (frame 162): gói Ultra anh dùng chủ yếu cho Grok Bot à? Grok build / Grok chat thì sao, so với Claude và ChatGPT? [01:44:14–01:44:38]
- Trả lời – theo người chia sẻ:
  - Anh **nâng từ gói 100 USD lên Ultra**, nên hiện chỉ dùng Grok Bot nhiều; trước đó anh có thêm tài khoản Claude và Codex để so sánh [01:44:38–01:44:52].
  - **Tốc độ** Grok nhanh, nhưng **sức mạnh còn cách xa**: trước khi có Opus 5.5, Claude và Opus khoảng cách như 8 so 10 điểm; từ khi có Opus 5.5 thì khoảng cách lớn hơn cả về chất lượng và chi phí (Opus 5.5 rẻ hơn Opus 5 tới 40%) [01:44:52–01:45:29] ⚠ (tên model nghe qua ASR: "Oppo 5.5", "Albert 5.5").
  - Grok vẫn có chỗ **làm tốt và rẻ** [01:45:29–01:47:05]:
    - **Gom tài liệu/scout**: trước khi có Opus 5.5 anh rất thích dùng Grok đi quét nhiều repo để biết chức năng nằm ở đâu, chỉ bắt **bàn giao vị trí**, không cần suy nghĩ; chạy rất nhanh, ít tốn quota, ít ảo giác.
    - **Mô phỏng/verification quy mô lớn**: chấm một tiêu chí thường phải chạy 3–4 lần để triệt tiêu ngẫu nhiên; chạy trên Grok vừa nhanh vừa ít tốn quota.
  - So với Opus 5.5 và GPT mới (ASR "Astra của GPT"), Grok 4.7 `[INFERENCE: ASR "Rock 4.7"]` **chưa bằng**, khoảng cách lớn [01:47:05–01:47:26].
  - **Thông tin anh không kiểm chứng được**: tài liệu của Grok Bot nói có dùng Sonnet 5.5 và Opus 5.5 nhưng không nói **khi nào điều phối** sang model đó [01:47:26–01:47:52]. Cảm nhận của anh: khi làm HTML có animation/motion (việc Opus 5.5 rất mạnh) thì Grok lúc làm **rất xấu**, nhưng có lúc **rất đẹp** → anh đoán những lúc đẹp là lúc nó điều phối qua model Anthropic, nhưng "không chứng minh được" [01:47:52–01:48:39]. `[INFERENCE]` đây chỉ là suy đoán của anh.
  - **Chỉ có trên màn hình** (frame 163, 01:49:22): anh mở bài blog "Vẽ sơ đồ system design bằng AI với template Diagram Director" để tìm ví dụ ảnh/sơ đồ Grok vẽ xấu (diagram "High-load web system", kiểu Neon Dark, 12 bước, 62,4 giây, 10 triệu DAU, ~1 triệu CCU cao điểm, 500K RPS ở biên, mục tiêu p99 < 200 ms đọc và availability 99,95%; "`verify_all.py`… 30 gate PASS, 8 gate N/A"). Số liệu trong sơ đồ do bài ghi là **giả định thiết kế để tập ước lượng**, không phải số đo thật.

## 31. Radar AI trên Cloudflare: lọc ~6.000 chủ đề/ngày bằng model nhỏ [01:49:12–01:54:15]

- **Hỏi đáp chat** (frame 165, 01:55:30 và 167): có người xin anh share "radar" (người khác trả lời radar đã share trong nhóm), hỏi **chi phí chạy radar trên Cloudflare**, gợi ý "dùng model nhỏ để summary, gán tier nội dung trước", và hỏi "Jev hiện vẫn phải trả phí đúng không? thấy anh đang dùng Jev – LLM – Jev" (frames 165–166).
- **Hệ thống radar của 200Lab** – theo người chia sẻ [01:49:37–01:50:21]: chạy theo **lịch (cron) trên Cloudflare**, có **D1 database + Worker + hàng đợi**; theo dõi **vài trăm tài khoản mạng xã hội**, mỗi ngày gom khoảng **6.000 chủ đề/tin** (thảo luận, tin mới nóng) để anh học hướng đi AI trên thế giới và lấy ý tưởng bài.
- **Vấn đề cũ**: khi nối thẳng vào Claude để phân loại thì đọc hết (kể cả chỉ title+description) vẫn là lượng quá lớn → **tốn quota** [01:50:21–01:50:44].
- **Cách mới với Jev** (ASR: "dép/Z/Zen"; **Jev là model nhỏ "System One" của TypeSafe**, chuyên trả lời các câu hỏi hẹp có kiểu cố định bằng lựa chọn hoặc điểm kèm độ tin cậy — theo [dewee docs — Decision layer (Jev by TypeSafe)](https://dewee.sh/docs/concepts/decision-layer)) [01:50:44–01:51:55]: định nghĩa trước một **registry chủ đề quan tâm** (tạm gọi "context registry"); đưa registry + ~6.000 chủ đề cho Jev → Jev **xuất JSON kèm xác suất phù hợp** từng chủ đề; lấy **> 0,6** thì quan tâm, **≤ 0,6 loại hẳn** → Grok Bot/Claude không phải đọc phần bị loại → giảm quota rất nhiều. Anh sau đó cho Grok Bot dùng y như vậy: mỗi ngày bot dùng Jev phân loại rồi mới viết. Lưu ý từ tài liệu: gọi Jev là gửi nội dung sang bên thứ ba (`api.typesafe.ai`); chỉ gói enterprise của TypeSafe mới có zero data retention.
- Đây là dự án nội bộ; theo anh không khó, **khó ở thuật toán phân loại**; còn lại là crawl bằng API [01:51:55–01:52:21].
- **Chi phí hạ tầng** [01:52:21–01:54:15]: theo anh phần lớn **gần như miễn phí**; chỉ tốn chút ở bước gọi model nhưng rất nhỏ (ước vài chục xu/ngày? – ASR "lên tới 40"); phần hệ thống là cron + queue trên Cloudflare nên có thể chạy bằng **tài khoản miễn phí**. Ngay cả toàn bộ **CRM** của anh cũng có thể chạy Cloudflare free:
  - Theo anh nhớ: D1 free cho **10 database, mỗi cái 500 MB**; anh đã nâng gói **5 USD** (Workers Paid); dữ liệu radar hiện chỉ **~60–80 MB**, mỗi ngày tăng vài chục KB nên không đáng kể.
  - Nếu bạn dùng model nhỏ khác để tóm tắt/gán tier trước (như chat gợi ý) thì cũng được.

```mermaid
flowchart LR
    X["Vài trăm tài khoản MXH"] --> R[("Radar D1: ~6.000 chủ đề/ngày, 3.679 trong 48h")]
    R --> L["Lọc + gom cụm (IDF, 0 lượt gọi)"]
    L --> B["Batch builder ≤64k token/lần"]
    B --> J["Jev (model nhỏ) -> JSON xác suất"]
    J --> RK["Ranker: giữ > 0,6"]
    RK --> SH["shortlist.md (~8 tin đứng đầu)"]
    SH --> GB["Grok Bot mở bài gốc, đọc kỹ, chọn bài cuối, viết"]
    C["jev_cache.json TTL 4 ngày"] <--> J
    J -->|"Jev lỗi"| FB["Fallback: xếp theo heat"]
```

## 32. Bài học token: từ 193 lượt gọi còn 6 lượt (case Tiêu Vân) [01:54:15–01:58:55]

- Theo người chia sẻ: dùng model rất nhỏ (cỡ 1–2B) vẫn làm được và **rất rẻ**: ví dụ tài khoản mới được tặng **5 USD**, anh đã dùng tới ~3,5 USD thì bị đẩy lại về 5 USD rồi dùng tiếp "miệt mài mà không mất phí". Muốn vậy cần **kỹ thuật tối ưu**; anh nói về chỗ hay dính nhất [01:54:15–01:55:20].
- **Câu chuyện thật** (bài blog của Tiêu Vân/"Mỹ Ngọc" – frame 164 đầu bài "Cách tiết kiệm token cho Grok Bot: mình thử lọc tin bằng Jev"; ảnh "Jev chọn, Grok Bot viết – 3.679 tin → 6 lượt gọi Jev"; đăng 1/11/2026, 14 phút đọc) [01:55:26–01:58:45]:
  - Routine của Grok Bot đọc tin radar trong **cửa sổ 48 giờ = 3.679 tin**. Bản script đầu: chạy ~**10 giây**, **193 lượt gọi API**, ~**715 nghìn token đầu vào**; script cắt từng **nhóm 30 tin** rồi hỏi, **không nhớ kết quả lần trước** (frame 166–167, 01:56:34–01:57:06).
  - Anh thấy vô lý (chạy 10 giây mà 193 lượt), xem dashboard của dịch vụ model: đã tốn ~**0,21 USD** (ASR "không phớt không bất 21 đô"; anh nói "đúng là số khổng lồ với Jev") [01:56:36–01:56:53] ⚠ không chắc đơn vị.
  - Anh nhờ bot truy lại log từng lượt gọi và đọc tài liệu để tìm script sai ở đâu. Lúc thử còn tốn thêm khoảng **90 lượt** (hỏi các kích cỡ batch để dò giới hạn model).
  - **Sau khi sửa** (frame 168–169, 01:57:40–01:58:02; sơ đồ trong bài): lần chạy đầu chỉ **6 lượt**, ~**125 nghìn token đầu vào**, ~6 giây; **chạy lại ngay là 0 lượt** (~5 giây đọc DB do có `jev_cache.json`, **TTL 4 ngày**); với tin mới mỗi sáng ước chỉ cần **3–5 lượt**; **7/8 tin đầu** giống bản 193 lượt.
  - **Bốn chỗ sửa** (mục lục bài, frame 164): gom nhóm tốt hơn; **context đầu vào của model nhỏ lớn hơn** (batch ≤ 64k token/lần); một **script lọc + gom cụm (IDF) ở phía trước** không gọi API; cache kết quả đã có để không hỏi lại.
- **Nguyên tắc** anh rút ra [01:57:09–01:58:45]: agent hay có "thao tác" bạn không để ý → phải **đo lượt gọi/token**; có thể gắn **script phía trước** (lọc/phân loại, như trên) và **hậu kiểm phía sau** (có cần chạy lại không, có cần escalate lên chủ quyết định không).
- Anh ước lượng khoảng 29–30 người đang tham dự và mời hỏi thêm [01:58:55–01:59:14].

## 33. MCP của 200Lab: cách cắm và ba nhóm chức năng [01:59:14–02:04:17]

- **Câu hỏi chat** (frame 171, 01:59:46): "demo cách khai thác MCP 200Lab hiệu quả nhất không anh" [01:59:40].
- **Cách cắm** – theo người chia sẻ [01:59:53–02:00:47]: dán lệnh cài MCP vào agent (Claude Code, Codex, ChatGPT, hay "ai xài gì thì lệnh đó" – anh đã để sẵn trên trang), agent sẽ mở link đăng nhập **tài khoản 200Lab** để cấp quyền (OAuth); có tài khoản mới cắm được.
- **Chỉ có trên màn hình** (trang MCP trên 200lab.io, frame 176–182, 02:01:22–02:04:02): trang chia ba phần "AI Tutor / Áp dụng / Skill 200Lab" + "Vì sao AI-native".
- **Chức năng 1 – AI Tutor "dựng khóa học riêng cho bạn"** [02:00:47–02:01:34] (frame 176): bạn nói mục tiêu → agent hỏi 3 câu (muốn làm được gì, đã biết gì, mỗi tuần học bao nhiêu giờ) → gọi `ai_tutor_recommend` lấy "bản đồ kiến thức" các khóa/bài 200Lab khớp, phần catalog chưa có agent ghi rõ là tự soạn hay tài liệu ngoài → xếp **lộ trình theo giờ** (ví dụ ghi 4/6 giờ tuần) → học từng bước ngay trong chat bằng `get` (bài có kit thì lấy link bằng `get_artifact_download_url`; hỏi tiến độ thì mở `learning_dashboard`). Theo anh, **không chỉ hỏi về 200Lab** mà hỏi lộ trình thứ khác (ví dụ khóa phát triển bản thân) cũng được vì phần tri thức của MCP có phương pháp hướng dẫn; có thể **sinh website HTML khóa học hoặc flashcard** (ví dụ từ vựng khóa tiếng Anh).
- **Chức năng 2 – "Mang bài 200Lab vào dự án đang làm"** [02:01:34–02:02:09] (frame 178, 02:02:16): "học đi đôi với làm, không học chay". Gặp lỗi trong dự án thì prompt vào; MCP tự tìm bài chứa giải pháp, đọc và **áp vào code**, ghi rõ lấy từ bài nào. Ví dụ trên trang: "Service thanh toán đang trừ tiền khách hai lần khi retry sau timeout. 200Lab có bài nào xử lý đúng chuyện này không?".
- **Chức năng 3 – Skill 200Lab** [02:02:09–02:03:50] (frame 179–180): tool `skill_find` / `skill_get` tìm và đọc skill phù hợp rồi làm theo tiêu chí; skill tiêu biểu liệt kê: **Agent harness, System design, Backend reliability review, Systematic debugging, Mock interview, Diagram Director** (muốn xem đủ thì hỏi agent "200Lab có những skill nào?"). Anh nói ban đầu không định làm phần skill, nhưng nhiều người xin share skill, mà quăng link tải trong group phiền, còn dựng riêng một trang liệt kê skill cũng kỳ → đưa vào MCP; số skill sẽ lên **mười mấy** hoặc hơn; theo tracking anh thấy khoảng **vài chục đến hơn trăm** người dùng MCP mỗi ngày.
- **Diagram Director qua MCP** [02:03:43–02:04:17] (frame 181–182, 02:03:50–02:04:02): trang mô tả quy trình agent vẽ sơ đồ **4 bước**: giải bài toán trước (hỏi tải/đảm bảo/ràng buộc) → lên **storyboard** từng cảnh → vẽ (node, mũi tên, nhãn, chuyển động trong **một file**) → kiểm tra (mở file, xem từng cảnh, soát số liệu). Agent vẽ được: vòng đời một request, pipeline event-driven (publish, fan-out, retry, dead-letter queue), câu chuyện scale từng nấc kiến trúc ("0 → 500K CCU", 5 kiến trúc), so sánh hai thiết kế. Với Claude Code, Codex, Cursor agent tải **`diagram-director-kit` miễn phí qua MCP** và chạy ngay trên máy (cần Python 3); app chat như Claude App/ChatGPT thì chỉ dùng phương pháp gọn của skill, không cần kit.
- Anh nói nhiều người nhắn hỏi cách **build một MCP tương tự** và hệ thống tri thức đi kèm → mở sang phần 34 [02:04:03–02:04:31].

## 34. Hỏi đáp: xây hệ thống tri thức hiệu quả (đừng vội knowledge graph) [02:04:17–02:08:56]

- **Câu hỏi** (một học viên; ẩn danh): đang làm hệ tri thức và bị lỗi lung tung, nhờ chia sẻ cách làm hiệu quả [02:04:31–02:04:42].
- Trả lời – theo người chia sẻ:
  - **Bắt đầu đơn giản**; tránh những thứ "fancy" như **knowledge graph hay second brain** nhét vào agent – phức tạp hơn nhiều và nhiều khi **không cần**; đôi khi chỉ cần một thứ như skill UI UX Pro Max (bản chất cũng là một kho dữ liệu có cấu trúc) [02:04:42–02:05:20].
  - Còn phụ thuộc **bạn xây tri thức cho cái gì**: tri thức kỹ thuật/agent của 200Lab khác nhiều so với loại khác [02:05:21–02:05:49].
  - **Ví dụ blog 200Lab (~500 bài)** [02:05:49–02:08:00]: câu hỏi là làm sao embed để tìm hiệu quả, nhiều khi chỉ cần **một section hoặc vài câu rất sâu** trong một bài. Nhờ agent thiết kế một **MCP/phương thức truy vấn** ít tốn kém để agent lấy lại nội dung chính xác: cần **metadata cho từng bài** (nói về cái gì, chủ đề chính…), có thể lấy **H2/H3** làm cột để tìm, rồi cắt bài thành **đoạn ~200 chữ** nếu cần sâu hơn; sau đó agent cầm ý định (intent) của bạn đi truy vấn database và trả đúng đoạn.
  - **Đo lường** [02:08:00–02:08:36]: nhờ agent đặt ra khoảng **50 prompt/search query mẫu**; tỷ lệ truy vấn trúng cao là đúng, thấp là sai → đề xuất sửa; lặp lại từng bước. Anh nhấn mạnh **không có cách đúng nhất, chỉ có cách phù hợp nhất**; hiểu giải pháp này rồi mới "mở khóa" giải pháp khó hơn [02:08:33–02:08:56].

## 35. Lịch khóa học mới [02:08:56–02:09:19]

- Câu hỏi: khóa live và khóa video tiếp theo của 200Lab khi nào? Theo người chia sẻ: có thể **rơi vào tháng 12** vì anh đang có một số việc cá nhân/gia đình chưa giải quyết xong; mong người chờ thông cảm.

## 36. Hỏi đáp: vector search không trả lời được câu hỏi đếm; bộ Eval DB là tài sản quý nhất [02:09:19–02:12:28]

- **Câu hỏi** (học viên; ASR rối) [02:09:19–02:09:57]: làm hệ tri thức cho phần **yêu cầu/dự án** (hiểu "việc làm request" là *requirement* `[INFERENCE]`) với độ chính xác cao; vector search không trả lời được các câu như "có bao nhiêu action trên màn hình".
- Trả lời – theo người chia sẻ:
  - Câu hỏi **đếm/thống kê** như vậy **không phải bài toán của tri thức**, mà là của **event data** – cần một **event DB** (cơ sở dữ liệu sự kiện) để truy vấn chính xác [02:09:57–02:10:15]. `[INFERENCE]` ý anh: nên lưu dữ liệu có cấu trúc (SQL) chứ không dùng vector.
  - Khái niệm quan trọng là **Eval** (ASR đôi chỗ "event" ↔ "eval") [02:10:15–02:11:50]: ví dụ skill giúp xác định **hướng trả lời** cho câu hỏi khách hàng bất kỳ ("sao giao hàng lâu quá", "đơn hàng của chị đâu"…). Cách ổn nhất: có một **bộ dataset câu hỏi – câu trả lời** làm chuẩn (ví dụ ~100 cặp, hoặc 1 câu hỏi – 3 đáp án), đó chính là **bộ eval**; sau đó test các trường hợp mới, đo độ sai lệch (delta) và dùng Claude giới thiệu cách đo.
  - **Theo anh, bộ EvalDB là thứ giá trị nhất của một doanh nghiệp AI-native**: skill, instruction có thể download/copy được, nhưng **eval của một skill/DB** chứa **kinh nghiệm, các lần thử – sai, case study** của bạn nên không lấy được [02:11:50–02:12:28].

## 37. Workflow cá nhân hiện nay, cách học với agent và kết thúc buổi [02:12:28–02:16:46]

- **Câu hỏi**: anh chia sẻ workflow khi vibe-code (hỏi anh thường dùng workflow nào) [02:12:19–02:12:33].
- Trả lời – theo người chia sẻ [02:12:33–02:13:40]: anh **không còn workflow nào** (nghe khó tin nhưng thật): từ khi có các model mới (ASR: "Opus 5.5 và … 5.1", GPT ra bản mới) anh đã **xóa hết**; chỉ giữ **workflow vận hành/automation cho doanh nghiệp**. Hiện anh chỉ còn **nền tảng tri thức và cách tư duy** dùng để hướng dẫn agent; chủ đề này anh đã chia sẻ trong bài của nhóm **premium** ("tôi đã xóa bớt…") và **khóa Tư duy miễn phí** của 200Lab (có bài "sáu con đường tư duy" – tên theo trí nhớ của anh, ⚠ chưa xác minh).
- **Cách học với agent** [02:14:00–02:15:50]: anh có skill tạo **giọng đọc audio** để agent chuyển bài/nội dung thành audio; khi dùng qua MCP, tốt nhất nhờ agent **diễn dịch lại** theo cách bạn hiểu (không dùng văn khô của anh). Bài nào trên 200Lab khó hiểu thì nhờ agent viết lại cho dễ hiểu; anh thừa nhận không thể kiểm từng chi tiết nhỏ nhưng tin agent sẽ chuyển ngôn ngữ về đúng thứ bạn muốn nghe. Anh tin đây là **cách học định hướng về sau**.
- **Kết thúc** [02:15:50–02:16:46]: hơn 22:30, buổi live kéo dài khoảng 2,5 giờ; anh sẽ **gửi video sau khi upload**; câu hỏi tiếp thì hỏi trên group; hẹn buổi live các tuần sau. Frame 183 (02:16:44): màn hình Meet "You are presenting", ~19 người còn lại, có biểu tượng chúc mừng/pháo.

## 38. Đối chiếu tài liệu chính thức

### Đoạn 00:00–00:45

Nguồn: x.ai/pricing (đọc ngày 2026-11-10), docs.x.ai/grok-bot (overview, get-started, faq, computer-and-apps).

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Cần gói từ 30$ mới có Grok Bot; gói thấp hơn không có | Grok Bot có trong **Premium 30$**, Super 100$, **Ultra 200$**; Plus 8$ và Free không có | Đúng. Trang hiện nay có thêm Ultra 200$ (màn hình anh share chỉ thấy tới 100$) |
| Tạo video chỉ với 8$ | Bảng so sánh: **Video generation không có ở Free/Plus**, có từ Premium; Plus 8$ chỉ có ảnh (Imagine). Frame 015 cũng ghi "AI images & videos" ở Premium | Anh nhớ theo thời điểm cũ/nhớ không chắc; theo trang hiện tại video thuộc gói từ 30$ |
| Chi phí X và Grok mới hợp nhất (~1 tháng) | Gói gộp gọi là "The X Subscription"; Grok Bot dùng chung pool usage hằng tuần với Cursor và app Grok | Phù hợp |
| Phải có tài khoản X, đăng ký/đăng nhập từ X | Docs: Grok Bot đăng nhập bằng **tài khoản Cursor** (hoặc liên kết SuperGrok/X Premium+/Grok Business); trên X Subscription Grok Bot nằm sẵn trong gói. Frame 030 cho thấy luồng accounts.x.ai "Signing into Grok Bot" | Phần lớn khớp; docs nhấn mạnh Cursor account là lớp đăng nhập, cách "đi từ X" của anh là lối đăng ký gói qua X |
| Bot tạo bằng chat, nhập secret bằng ô an toàn | Docs: secret nhập ở "secure secret card", giá trị ẩn và không hiện cho Bot | Đúng |
| Mỗi bot không có máy riêng, dùng chung 1 máy (file, cookie, session, credential chung) | Docs: mỗi tài khoản dùng **một cloud computer persistent**, chung file/cookie/login/credential CLI; mỗi Bot có **màn hình riêng**; không dùng Bot như ranh giới bảo mật | Khớp hoàn toàn |
| Cấu hình máy ~8 CPU/16GB/120GB; máy ngủ nhanh và wake chậm | Docs nói máy persistent, bot chạy nền khi tắt laptop; không nêu thông số/thời gian ngủ. Frame 047 chỉ xác nhận RAM ~16 GB | Không đối chiếu được (chỉ RAM 16 GB thấy trên màn hình) |
| Stack Firecracker microVM | Không thấy trong các trang docs đã đọc; xuất hiện trong đoạn tổng hợp AI trên màn hình (frame 063) dẫn "SpaceXSI Docs" | Không đối chiếu được từ nguồn đã đọc |
| Anh nhớ model Grok "4.7" | Docs: **không có model picker**, Grok Bot tự chọn model cho từng tác vụ (có thể là model bên thứ ba) | Không đối chiếu được; theo docs người dùng không chọn được model |
| Bot nhắn bot khác bằng tên (native) / group chat | Docs: Bot phối hợp qua group messages và direct handoff, có tính năng group | Phù hợp ở mức chung; việc nút "new group chat" bị bỏ khỏi menu "+": không đối chiếu được |
| Anthropic có thể ban nếu chạy Claude/Codex từ IP của các nhà cung cấp bot | Ngoài phạm vi docs Grok Bot | Không đối chiếu được (ý kiến cá nhân) |

### Đoạn 00:45–01:29

Nguồn: docs.x.ai/grok-bot (overview, skills-routines-and-automations, computer-and-apps, chat-and-collaboration) và cursor.com/help/grok-bot/routines, cursor.com/docs/grok-bot/settings (đọc ngày 2026-11-10).

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Bot có routine hẹn giờ và webhook có URL + key + header authorize [00:35:56, 00:54:35] | Routine chạy theo lịch hoặc sự kiện (Slack, GitHub, Linear, Sentry, PagerDuty, email, webhook). Webhook hiển thị *POST to*, *key*, *header* `Authorization: Bearer <key>`; HTTP 200 = đã nhận và bắt đầu chạy, **không** phải đã làm xong; một routine thuộc **một Bot** | Khớp. Cách anh chỉ tạo **một webhook ở bot chính và chuyển tiếp theo trường `agent`** là thiết kế riêng của anh (docs gắn webhook với routine của một bot), không phải tính năng chính thức |
| Routine chạy cả khi máy ngủ/đóng app; anh có routine quét 07:30–22:30, 08:00 sáng, mỗi 3 ngày [00:58:48; 01:18:37] | Routine chạy trên cloud khi laptop đóng; lịch cách nhau tối thiểu 5 phút; mỗi lần chạy tốn usage; mỗi routine tối đa 200 lần/giờ, tổng 300 lần/giờ; mỗi Bot tối đa 50 routine | Phù hợp; số lượng/giờ chạy của anh nằm trong giới hạn |
| Không nên cho bot gọi qua lại liên tục (A↔B), dùng board/event-driven [01:02:17–01:05:00] | Docs: Bot có thể gửi tin bất đồng bộ cho Bot khác; "Ask for a single owner at each stage. Parallel handoffs create duplicate work"; **mỗi câu trả lời của Bot, kể cả giữa các Bot, đều tính vào usage**; không có công tắc tắt việc Bot nhắn nhau, chỉ dặn bằng chỉ dẫn | Phù hợp tinh thần: docs đồng ý rủi ro tốn usage/lặp việc và khuyên một chủ cho mỗi bước; "event-driven qua GitHub board" là cách riêng của anh |
| Cách tạo group chat: "dấu + không tạo được, phải qua menu kéo xuống" [01:09:17–01:09:36; 01:21:14] | Docs: **New chat → New group chat**, phím `Cmd/Ctrl+Shift+N` hoặc palette `Cmd/Ctrl+K` → *New group chat*; chọn 2–6 bot; trên điện thoại **+ → New Group Chat** | Không khớp lời anh ("mất nút"): docs vẫn có New group chat; ⚠ cách anh mô tả (ASR "clip/comment card") có thể là `Cmd+K` |
| Cho bot điều khiển máy MacBook (Settings → Computer) [00:47:47–00:48:16] | Settings → Computer có **Execution on this computer** (cho Bot chạy lệnh trên desktop, mặc định hỏi duyệt từng lệnh) và **Route traffic through this computer** | Khớp ở mức chung; docs nói mặc định là duyệt từng lệnh, anh không nêu chi tiết |
| Nhập secret/MCP server qua ô "secret box" [01:12:08–01:12:25] | Docs: secret nhập ở thẻ secure secret, giá trị ẩn với Bot; Bot có thể **thêm MCP server** ngoài catalog bằng URL hoặc lệnh trên máy cloud | Khớp |
| Gói và usage: "Weekly usage 34%, Resets in 1 day, Current plan Ultra, quản lý trên cursor.com" (frame 092) [00:48:46–00:49:21] | Docs: Settings → Usage & Billing hiển thị weekly included usage; quản lý gói/usage ở trang Plans and billing của Cursor (docs mô tả đăng nhập Grok Bot bằng tài khoản Cursor). Không đọc chi tiết hạn mức Ultra | Khớp phần giao diện; "Ultra = ~3 lần gói 100 USD" của anh: Không đối chiếu được |
| Grok Bot không có lựa chọn model; tạo ảnh/video trực tiếp [01:05:44–01:07:11] | Docs: **không có model picker**, Grok Bot tự quản lý model | Khớp với việc anh không nói chọn model; mức "8/10 so với model ảnh chuyên dụng": Không đối chiếu được (ý kiến cá nhân) |
| Bot có thể đọc/ghi GitHub bằng token/MCP và Claude đọc issue qua `gh`/MCP [01:00:26–01:01:06] | Docs: routine có thể kích hoạt bằng sự kiện GitHub; Bot có app/MCP; phần Claude Code/`gh` nằm ngoài docs Grok Bot | Khớp một phần; phần Claude Code: Không đối chiếu được |
| Muse (Meta) "không có đường gọi vào từ ngoài"; "Claude Duet" [00:49:41–00:50:19] | Ngoài docs Grok Bot | Không đối chiếu được (anh nói chưa dùng, chỉ đọc tài liệu API) |
| "Elon Musk mua Cursor" (chat); hợp nhất X/xAI [01:21:33; chat frame 141] | Docs Grok Bot đặt tại docs.x.ai và dùng tài khoản/trang Cursor để tải app, đăng nhập, quản lý gói; không nói về mua bán công ty | Không đối chiếu được (chat chưa kiểm chứng) |
| Remote control Grok Bot từ điện thoại [00:51:41; 00:59:05] | Docs có app mobile và voice chat; không tìm thấy trang "remote control" cụ thể trong phần đã đọc | Không đối chiếu được |

### Đoạn 01:29–02:16

Nguồn: developers.cloudflare.com/d1/platform/limits (cập nhật 30/10/2026), sqlite.org/fts5.html (đọc ngày 2026-11-10); phần Grok Bot dựa vào docs.x.ai/grok-bot đã đọc ở các mục trước.

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| D1 free: "10 database, mỗi cái 500 MB" [01:53:20–01:53:39] | D1 Limits: Free **10 database/tài khoản, 500 MB/database, 5 GB/tài khoản**; Workers Paid tối đa 10 GB/database | **Khớp** |
| Dữ liệu radar ~60–80 MB, tăng vài chục KB/ngày; CRM có thể chạy free [01:53:25–01:53:57] | Free bị giới hạn 500 MB/DB và **50 truy vấn/Worker invocation** (Paid 1000); số liệu dung lượng của anh là số tự đo | Số liệu của anh: Không đối chiếu được; chú ý giới hạn truy vấn/lần gọi khi dùng gói free |
| Gói trả phí Cloudflare "5 USD" [01:53:25] | Tài liệu D1 đọc được chỉ nêu tên gói Workers Paid, không đọc giá trong trang này | Không đối chiếu được (giá) |
| BM25 để tìm/xếp hạng dòng liên quan trong SQLite [01:30:30; frame 156] | SQLite **FTS5** có hàm phụ `bm25()` và cột `rank`; `ORDER BY rank` xếp từ liên quan nhất đến kém nhất; tạo bảng bằng `CREATE VIRTUAL TABLE … USING fts5(...)` | Khớp về công nghệ; anh nói dùng "script riêng", không nêu FTS5 – chọn FTS5 hay script Python BM25 là lựa chọn của người dùng |
| Quy tắc dồn ý lên đầu `CLAUDE.md` + mục "gotcha" là chưa đủ [01:32:09–01:32:22] | Không đọc tài liệu Claude Code về bộ nhớ trong phần này | Không đối chiếu được (nhận định của anh) |
| Grok Bot có điều phối sang Sonnet 5.5/Opus 5.5 [01:47:26–01:48:39] | Mục 13–25 đã ghi docs Grok Bot: **không có model picker**, Grok Bot tự quản lý model; không đọc thấy trang nêu việc điều phối khi nào | Anh nói tự nhận không kiểm chứng được; Không đối chiếu được. Nhận xét "Grok vẽ HTML motion xấu hơn Opus 5.5": ý kiến cá nhân |
| Opus 5.5 rẻ hơn Opus 5 tới 40%; gói Ultra [01:45:16] | Không tìm/đọc bảng giá model trong phiên này | Không đối chiếu được |
| MCP 200Lab (`ai_tutor_recommend`, `skill_find`, `skill_get`, `diagram-director-kit`) [02:00:00–02:04:17] | Chính trang MCP 200Lab hiện trên màn hình (frame 176–182) | Khớp với màn hình; không có tài liệu độc lập ngoài trang của chính 200Lab |
| Tính năng điều khiển trình duyệt/chụp ảnh của Antigravity + Gemini 3 Pro dùng làm tài liệu [01:38:16–01:38:42] | Không đọc tài liệu Google trong phiên này | Không đối chiếu được |

## 39. ASR đã sửa

### Đoạn 00:00–00:45

- robot / ROD / ROG / Rock / ROTBOT / rốt / "Dropbox" (04:18) → Grok / Grok Bot
- cơ sở / Access / Axio / Axe / x → X (x.com / xAI)
- "Rock pricing" → Grok pricing (00:04:58)
- "boss / bố / bót / post" → bot
- "cao" → (tài khoản / account) — ASR hay ghi "cao", ngữ cảnh là account (tài khoản)
- "màn hình trong cái máy tính" → màn hình/stream riêng của bot
- "FireRuggerMicroVM / FireDocker" → Firecracker microVM
- "Mỹ Ngọc / Tiêu Vân" (ASR "bé bị ngọc", "Tiêu Văn", "Mỹ Ngọc loan") → Mỹ Ngọc, Tiêu Vân (tên bot, khớp frame 035/071/072)
- "200lap" → 200Lab
- "lót thôi / cô đắc" (00:46:49) → có thể "Claude Code / Codex" (ngoài phạm vi đoạn này)
- "Dr.Xbox / dr eggbot" → ⚠ chưa xác định (xem Cần xem lại)
- "Post3 / D1" → Postgres hoặc Cloudflare D1 (khớp tab "D1 SQLite" trên Safari frame 011)

### Đoạn 00:45–01:29

- "lót / lót đép / lót nét / lót đọc / close / cloud / Cloth / anh Claude" → Claude (Code); "cô đắc / Kodak" → Codex (00:46:47, 00:51:00, 00:53:05, 01:03:00).
- "cơ sở" ở các đoạn 00:47:47–00:48:37 → Claude Code/Codex hoặc môi trường code (không phải "X"); ở 01:21:33 → xAI/X. `[INFERENCE]`
- "Rod / robot / rock / Rock bot / rốt" → Grok / Grok Bot; "rock app" → app Grok.
- "Oppo racing / Asian Oppo race" (00:52:05–00:52:23) → tên phiên Claude Code của anh, không đọc rõ ⚠.
- "ECU" (00:51:00) → issue; "MCB" (01:01:00, 01:12:02–01:12:25) → MCP.
- "quý phúc / Cone" → webhook / gọi (01:02:33–01:02:50, 00:58:32).
- "taskbar" → task board; "Post3" → Postgres.
- "Hermit / Hermit Agent" (01:01:46) → Hermes Agent (khớp chat frame 141).
- "Google Cloud DB / Codec" (01:01:51–01:01:53) → ⚠ tên công cụ không rõ; chỉ chắc "Codex" (đang liệt kê các agent có thể nối vào board).
- "Tiểu Hồ" (00:55:31) = bot chính ("Bé Tổng Quản" – frame 110).
- "sơ đồ God of War" (01:17:53) → tên vui anh đặt cho bộ sơ đồ ⚠ không chắc.
- "Banana 23 pro / gmt image 2.5" → tên model ảnh (có thể Nano Banana Pro / GPT Image) ⚠.
- "evolution / evo DB / Self Evolution" → bot/skill Self Evolution, DB `evo.db`.
- "Dưới Mule / Muse / Muse.ai" → Muse (Meta) theo chat frame 094; "Cloud UX" (00:50:16) → có thể "Claude Duet" theo chat ⚠.
- "Kodak Asha và Cloud Fabo" → hai coding agent (Codex, một model Claude) ⚠.

### Đoạn 01:29–02:16

- "robot / Rod / Rock / rốt / Rocha" → Grok / Grok Bot (01:43:08, 01:44:38, 01:45:46); "cơ sở" ở 01:43:21–01:43:26 → môi trường/máy được cấp (không phải X).
- "dép / Z / Zen / dạ / Zero" ở 01:50:44–01:58:41 → **Jev** (model nhỏ của TypeSafe; tên khớp tiêu đề bài blog, chat frame 165 và dewee docs); "Zero đấy các bạn không có phí" (01:52:21) → có thể "gần như không mất phí".
- "mô đồ" → model; "bạn Duy màu / hai ghét" → ⚠ khó đoán.
- "Boris Cherik / Cloth" → Boris Cherny / Claude.
- "UAWX / UAWis / UAVS Pro Max / you are you with your mắt" → UI UX Pro Max.
- "MCB / MC" → MCP; "200 láp / 200 lát / hangLap" → 200Lab.
- "cô đất / cô ta / lót" → Codex / quota / Claude tùy ngữ cảnh ("cô ta" ở 01:45:16, 01:46:21 = quota).
- "Oppo 5.5 / Albert 5.5 / Sonic / Xô nét 5.5 / Ôm 5.5" → Opus 5.5 và Sonnet 5.5; "Astra của GPT / pha bồ" → GPT mới (màn hình ghi "GPT-6 Astra"); "con trót 4.7" → có thể Grok 4.7 `[INFERENCE]`.
- "event db" (02:10:12) ↔ "EvalDB / Eval" (02:11:50); "tắt/tát" trong 01:45:44–01:45:52 → task.
- "bước pha / Sơ đồ ra / Cứ đặt" ở các đoạn chat → bỏ qua.
- "TypeSafe" xuất hiện trong bài blog trên màn hình (chưa biết là thư viện/SDK hay tên API) → giữ nguyên.
- "FromLab/hanglap" → 200Lab; "bỏ stack/skill tracking" ở 02:03:25 → tracking số lượt dùng MCP.

## 40. Cần xem lại

### Đoạn 00:00–00:45

- ⚠ [00:08:14–00:08:17] model Grok "4.7" cho tạo ảnh/video – chưa chắc và không khớp docs (không có model picker).
- ⚠ [00:07:43–00:08:09] giá 8$ có video hay không – anh nói theo trí nhớ, trái với bảng giá hiện tại.
- ⚠ [00:21:48–00:21:58] "bot tạo ra nhiều tiền hơn con số anh chia sẻ" – không rõ nghĩa cụ thể (doanh thu? chi phí tiết kiệm?).
- ⚠ [00:29:47–00:29:52, 00:32:01] tên "Astra…" / "con sau đó" – ASR không rõ; có thể là tên tool/bot khác anh đang dùng với SSH.
- ⚠ [00:31:37–00:32:53] "Dot bot (OpenAI)" – tên sản phẩm không rõ; câu so sánh "máy của OpenAI mạnh hơn" rất rời rạc.
- ⚠ [00:43:41–00:44:30] "Dr.Xbox / dr eggbot" – tên sản phẩm/skill chưa xác định; anh mô tả là "meta boss" sinh ra bot; tên tiếng Anh anh cũng quên.
- ⚠ [00:25:00–00:25:31] sơ đồ anh mở ở đoạn này nhìn qua keyframe 059 là kết quả chat AI tự tổng hợp từ docs, không phải sơ đồ chính thức của hãng.
- ⚠ [00:35:56–00:36:30] chi tiết webhook (URL, API key, header authorize) – ASR rất rối, chỉ chắc ý chung.
- Sidebar frame 035 có nhóm "For Share" (Self Evolution, UI UX Pro Max, System/Solution Architect): chưa được giải thích trong đoạn 00:00–00:45.

### Đoạn 00:45–01:29

- ⚠ [00:47:12–00:48:46] nhiều đoạn bị ASR "cơ sở/robot" lẫn lộn: ngữ cảnh cho thấy anh nói về Claude Code/Codex nhưng nên nghe lại để chắc.
- ⚠ [00:49:02–00:49:15] quan hệ hạn mức gói 100 USD vs Ultra ("gấp 3 lần") chưa rõ số.
- ⚠ [00:50:16] "Claude Duet" – tên sản phẩm chỉ có trong chat, không xác minh được.
- ⚠ [00:52:05–00:52:30] tên phiên Claude Code anh mở và chi tiết "template, quy định trao đổi" bị ASR hỏng.
- ⚠ [01:02:56–01:03:38] hai coding agent trong ví dụ gọi vòng tròn (tên model ASR sai).
- ⚠ [01:09:00–01:09:44] cách mở "New group chat": ASR "bấm vô cái clip / comment card"; có thể là `Cmd+K`; lời "dấu cộng không tạo được" mâu thuẫn docs.
- ⚠ [01:09:50–01:10:20] anh đọc "6 triệu rưỡi" và "đã vượt chi phí tài khoản": số khớp frame 126 (6.530.800đ), nhưng **chi phí tài khoản** anh không nêu; chưa có nhóm đối chứng như chính bot lưu ý.
- ⚠ [01:19:44–01:20:12] việc "cắm MCP của 200Lab" để tải bot/skill Diagram Director nói không rõ (ASR).
- ⚠ [01:20:27–01:22:13] đoạn so sánh app Grok / Grok Bot app và nhắc Musk rất rời rạc.
- ⚠ [01:21:33–01:23:04] người chia sẻ không trả lời câu hỏi chat về Cursor, Hermes, Buzz.
- ⚠ [01:24:00–01:25:30] chi tiết bot trực chat "có sổ tay" vs "trực chat shop" (tên và cách so sánh) ASR chưa rõ.
- Phần cuối đoạn (01:29:31 trở đi: ví dụ lỗi văn "giống AI", script BM25) thuộc phần tiếp theo.

### Đoạn 01:29–02:16

- Jev đã xác định là model nhỏ "System One" của TypeSafe (dewee docs — Decision layer). ⚠ Còn chưa rõ: giá/chính sách gói miễn phí (chat hỏi "Jev hiện vẫn phải trả phí?"; anh kể được tặng 5 USD) và phiên bản model anh dùng (docs dewee ghim `jev-1.13.0`).
- ⚠ [01:52:21–01:52:49] chi phí vận hành radar mỗi ngày (ASR "lên tới 40 …") – không rõ đơn vị/số.
- ⚠ [01:55:34–01:56:15] anh tự tính "3.679 / 200 ≈ 18" rồi nói về số lượt nhưng ASR không rõ; số chắc chắn lấy từ màn hình: 193 lượt, ~715K token, nhóm 30 tin.
- ⚠ [01:56:36–01:56:53] "0,21 USD" – nghe qua ASR, chưa xác minh bằng dashboard.
- ⚠ [01:33:28–01:33:35] "hai ghét" (hậu kiểm bằng AI?) – chưa rõ.
- ⚠ [01:43:08–01:43:44] trả lời Chrome/DevTools rối, chưa kết luận Grok Bot có dùng được DevTools hay không.
- ⚠ [01:47:26–01:48:50] đoạn anh phân biệt lúc Grok làm đẹp/xấu và "hình tay chân que" (frame 163) – ASR nhiều lỗi; chỉ ghi nhận suy đoán điều phối.
- ⚠ [02:09:19–02:10:15] câu hỏi về "việc làm request/action trên màn hình" bị ASR hỏng.
- ⚠ [02:13:36–02:14:20] tên bài/khóa tư duy ("sáu con đường tư duy"), skill audio.
- ⚠ Cuối bản ghi ASR (02:16:27–02:16:34): "Hỏi trên lúc" → hỏi trên group (không rõ nền tảng).

## 41. Không chép

### Đoạn 00:00–00:45

- Tên và avatar người tham dự Meet (danh sách "People", chat), tên học viên đặt câu hỏi.
- Email và ảnh đại diện tài khoản hiển thị ở màn hình xác nhận đăng nhập (frame 030, thanh menu/sidebar), tên đầy đủ của người chia sẻ ở sidebar.
- Địa chỉ phòng họp Google Meet và các tab trình duyệt cá nhân (Facebook, Meta Business, Analytics, Usage…).
- Mã định danh kỹ thuật trong chat bot (mã chiến dịch nội bộ) chỉ nêu ở mức "Campaign #3"; không chép số liệu từng cá nhân/khách hàng.

### Đoạn 00:45–01:29

- Tên, ảnh và avatar người tham dự Meet (danh sách People, tên người hỏi trong chat), số lượng người tham dự.
- Tên tài khoản/tên đầy đủ người chia sẻ hiển thị ở sidebar, tên GitHub cá nhân và URL phòng họp Meet.
- Số liệu từng khách hàng/đơn (chỉ ghi số tổng hợp theo campaign).
- Token/API key Threads và nội dung ô secret (frame 132 chỉ có thông báo "Secrets saved"); không chép hạn token.
- Địa chỉ nội bộ máy ảo của bot, mã định danh chiến dịch nội bộ, tên các repo code cụ thể (chỉ nêu hai repo vận hành hiển thị trong frame 096).
- Link Facebook subscribe và nội dung bình luận người khác dưới bài Facebook (frame 156).

### Đoạn 01:29–02:16

- Tên, avatar và nội dung chat của người tham dự Meet (frame 157, 162, 165, 171), số người tham dự.
- Thông tin cá nhân hiển thị ở trang Facebook cá nhân của người chia sẻ (frame 156–158: ngày sinh, nơi ở, liên kết) và tên hiển thị tài khoản 200Lab.
- Mã phòng/URL Meet; thông tin gia đình/việc riêng của người chia sẻ (chỉ ghi "việc cá nhân" ở mức đủ hiểu lịch khóa học).
- Đoạn chào/cảm ơn rời rạc và các lần ASR lặp từ ("ok ha", "đúng không ạ").
