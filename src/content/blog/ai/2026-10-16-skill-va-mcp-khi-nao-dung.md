---
title: 'Skill và MCP cho AI Agent: khi nào dùng, khi nào không'
description: 'Skill dạy AI Agent cách làm, MCP đưa dữ liệu và công cụ. Tiêu chí chọn, lỗi thật khi tool trả thiếu thông tin và lúc nên bỏ cả hai.'
pubDatetime: 2026-10-16T09:00:00.000Z
category: AI
tags: [ai-agent, skill, mcp, tool-calling, eval]
ogImage: /images/blog/skill-va-mcp-khi-nao-dung/skill-mcp-overview-sketchnote.webp
draft: false
featured: false
author: nguyennlt
lang: vi
---

> **Trả lời nhanh:** Skill dạy AI Agent cách làm (quy trình và chính sách trả lời), còn MCP (Model Context Protocol) cho agent truy cập dữ liệu và hàm tính toán. Việc cần dữ liệu đúng theo phiên bản hoặc phép tính phải ra cùng kết quả với hệ thống gốc (ví dụ website của bạn) thì đặt trong MCP; thứ tự bước làm và cách trả lời thì đặt trong skill. Khi câu hỏi nằm ngoài dữ liệu hoặc dữ liệu không ai bảo trì thì đừng ép dùng cả hai, cứ để agent báo thẳng là không có dữ liệu.

Lúc làm AI Agent trả lời người chơi bằng dữ liệu từ website Cẩm Nang Tam Quốc Chí Chiến Lược (tqccl.com), mình từng nghĩ chỉ cần nối MCP lấy dữ liệu và viết vài file hướng dẫn là xong. Khi chạy thử mới thấy khác hẳn: dù đã gắn đủ cả hai lớp, agent chạy trên model rẻ vẫn tự bịa tên chiến pháp, dịch nhầm binh chủng và báo cẩm nang không có dữ liệu.

Nếu bạn đã cài agent như GoClaw, [Dewee](https://dewee.sh/) hay Claude Code và đang tự viết skill (gói hướng dẫn tái sử dụng cho một việc cụ thể) hoặc nối thêm tool, bạn cũng sẽ gặp câu hỏi phân vai này. Đặt nhầm dữ liệu vào văn bản hướng dẫn thì dữ liệu nhanh cũ và không kiểm chứng được; đẩy nhầm quy trình vào mô tả tool thì context window (cửa sổ ngữ cảnh) phình to mà model vẫn làm sai thứ tự.

Bài viết này giúp bạn chọn việc gì đặt vào MCP, việc gì viết thành skill, cách thiết kế kết quả tool để model rẻ không đoán mò và lúc nào nên bỏ cả hai. Trước hết mình sẽ tách rõ hai thứ này khác nhau ở đâu, rồi kể những chỗ mình đã vấp trong dự án.

*Công bố quan hệ: Mình là contributor trong team leader của [GoClaw](https://github.com/nextlevelbuilder/goclaw) (nền tảng đứng sau bản thương mại Dewee mà mình tự host trong bài) và là người đứng lớp phần Digital Marketing của khoá AgentKit Build Sprint nhắc ở cuối bài.*

![Sơ đồ AI Agent ở giữa, bên trái là skill giữ cách làm, bên phải là MCP giữ dữ liệu và tính toán, phía dưới là host nạp skill và cấp quyền tool](/images/blog/skill-va-mcp-khi-nao-dung/skill-mcp-overview-sketchnote.webp)
*Đường đi của một câu hỏi qua host, skill và MCP trước khi thành câu trả lời.*

## Skill và MCP khác nhau ở đâu?

Khác biệt cốt lõi nằm ở vai trò: skill dạy AI Agent cách làm việc, còn MCP nối agent với dữ liệu và công cụ. Bài viết ngày 19/12/2025 về [cách kết hợp skill và MCP server của Anthropic](https://claude.com/resources/articles/extending-claude-capabilities-with-skills-mcp-servers) viết: "If you're explaining how to do something, that's a skill. If you need Claude to access something, that's MCP." Hiểu đơn giản, giải thích cách làm việc thuộc về skill, còn cho agent chạm tới dữ liệu hay công cụ thuộc về MCP.

Hãy hình dung cặp này như cái kho và người thủ kho. MCP là kho hàng kèm sổ tra cứu và máy tính: mã hàng và số lượng nằm sẵn ở đó, bấm máy là ra số cố định. Skill là sổ tay của thủ kho: khách hỏi mã không có thì báo hết hàng trước khi gợi ý mã gần giống, không đoán bằng trí nhớ. Ẩn dụ này giúp hiểu cách phân vai, không phải đặc tả kỹ thuật.

Theo [đặc tả Agent Skills](https://agentskills.io/specification), mỗi skill là một thư mục chứa file `SKILL.md` (khai báo `name` và `description` ở đầu) kèm tài liệu phụ khi cần. Skill nạp tăng dần theo ba tầng (progressive disclosure) để tiết kiệm token:

- **Tầng 1 (khởi động):** Chỉ nạp metadata (`name` và `description`), tốn khoảng 100 token mỗi skill để agent biết khi nào cần dùng.
- **Tầng 2 (kích hoạt):** Khi câu hỏi khớp nhiệm vụ, agent mới nạp phần thân `SKILL.md` (khuyến nghị dưới 5.000 token và dưới 500 dòng).
- **Tầng 3 (tài nguyên phụ):** Các file biểu mẫu hoặc tài liệu trong thư mục con chỉ được đọc khi bước xử lý chạm tới.

Ngược lại, một MCP server cung cấp tool, resource và prompt theo chuẩn giao thức chung. Tài liệu của Anthropic ghi định nghĩa các tool MCP ở trạng thái "Definitions loaded upfront". Cụm này nghĩa là định nghĩa tool được nạp sẵn lúc kết nối, dù cách nạp cụ thể tuỳ từng client quản lý context window. Nếu bạn gắn hàng chục tool mô tả dài từ đầu, agent phải gánh phần đó trước khi đọc câu hỏi.

| Tiêu chí | Skill | MCP |
| :--- | :--- | :--- |
| Bản chất | Gói hướng dẫn dạy agent quy trình và chính sách trả lời | Giao thức nối agent với dữ liệu và hàm tính toán |
| Thành phần chính | Thư mục có `SKILL.md` (metadata và hướng dẫn) kèm file phụ | MCP server cung cấp tool, resource và prompt có schema |
| Thời điểm nạp | Ba tầng: metadata (~100 token) lúc đầu, thân bài (< 5.000 token) khi kích hoạt, file phụ khi cần | Định nghĩa tool nạp lúc kết nối (tuỳ client), kết quả nạp khi gọi tool |
| Hợp cho việc gì | Quy trình nhiều bước, định tuyến luồng việc và quy tắc trả lời | Truy xuất dữ liệu có phiên bản, tính toán tất định và đối chiếu nguồn gốc |

Hai lớp này bổ sung cho nhau chứ không thay thế nhau. Trong dự án Cẩm Nang Tam Quốc Chí Chiến Lược, mình chạy một agent tên `tra` trên bản Dewee tự host của mình với model rẻ `deepseek-v4.1-flash` (qua opencode-go), gắn ba skill (`tqccl-lookup`, `tqccl-coexist-team-builder`, `tqccl-research`) và MCP gồm 7 tool. Câu hỏi mẫu xuyên suốt bài là: "Chiến pháp Thừa Thiên Tĩnh Thế là của tướng nào?" (đáp án đúng là SP Tào Tháo).

## Việc gì nên đặt trong MCP?

Khi đã biết MCP cho truy cập dữ liệu và công cụ thì câu hỏi đầu tiên lúc thiết kế là việc gì phải nằm trong MCP tool thay vì viết trong prompt. Nguyên tắc của mình là dữ liệu cần đúng theo phiên bản và phép tính cần ra kết quả giống website đều đặt vào MCP. MCP của cẩm nang có bản Research MCP Worker trên Cloudflare (`https://mcp.tqccl.com`), còn lúc đo `tra` dùng bản chạy local cùng code.

![Bốn thẻ tiêu chí đặt việc vào MCP: dữ liệu có phiên bản, tính toán tất định dùng chung với website, rollback code và dữ liệu cùng lúc, bề mặt tool gọn có ngân sách](/images/blog/skill-va-mcp-khi-nao-dung/mcp-four-criteria-sketchnote.webp)
*Bốn tiêu chí mình dùng để giữ một việc ở tầng MCP thay vì viết thành lời dặn.*

Mình dùng bốn tiêu chí để giữ một tác vụ ở tầng MCP:

- **Dữ liệu có phiên bản và kiểm chứng được:** Dữ liệu tướng, chiến pháp và trang bị trong MCP là bản chụp bất biến (immutable snapshot) có `releaseId` và `dataVersion`, chiếu từ cùng tập byte mà website `tqccl.com` đã kiểm tra, kèm link trang web để đối chiếu.
- **Tính toán tất định dùng chung với website:** Tính năng gợi ý đội hình không để LLM (Large Language Model) tự nhẩm mà gọi hàm `recommendRoster` của trang Gợi ý kho qua tool `tqccl_recommend_teams`. Kiến trúc một engine cho hai bề mặt kèm test đối xứng (parity test) giúp web và chat ra cùng kết quả.
- **Đóng gói và rollback đồng bộ:** Mỗi bản phát hành đóng gói cả code lẫn dữ liệu vào cùng một phiên bản Worker, nên khi cần rollback chỉ việc đổi phiên bản Worker về bản cũ.
- **Giữ bề mặt gọn và có ngân sách cứng:** Trong đợt thiết kế lại (plan `260927-1727-mcp-skill-redesign`), mình gom MCP về 7 tool, xoá 8 tool cũ không giữ alias để buộc client làm mới `tools/list`. Trong 7 tool có `tqccl_search`, `tqccl_get_entity` cùng `tqccl_recommend_teams`. Toàn bộ `tools/list` giữ dưới 90 KiB, câu nói khi dùng, trả về gì và lỗi gì nằm trong 200 byte đầu của mô tả tool, mỗi kết quả tối đa 42 KiB.

Tóm lại, thứ gì để model tự tính bằng xác suất hoặc tự nhớ từ dữ liệu huấn luyện sẽ sai thì mình đưa vào hàm của MCP.

## Việc gì nên viết thành skill?

Sau khi đẩy dữ liệu và phép tính cố định xuống MCP, phần còn lại là dạy agent thứ tự gọi tool và cách trả lời. Để model rẻ làm theo mà không sót luật, mình chia nội dung ở tầng skill thành ba nhóm: luồng công việc, chính sách trả lời và bộ luật bắt buộc có phiên bản.

![Sơ đồ tách ba lớp gồm văn bản skill giữ quy trình, playbook giữ luật có phiên bản và MCP giữ dữ liệu gốc](/images/blog/skill-va-mcp-khi-nao-dung/skill-playbook-mcp-split-sketchnote.webp)
*Cách tách văn bản quy trình trong skill, bộ luật có phiên bản trong playbook và dữ liệu gốc trong MCP.*

### Quy trình nhiều bước và định tuyến

Mình tách công việc của agent `tra` thành ba skill riêng, mỗi skill làm một việc để model rẻ không trộn lẫn quy trình:

- **`tqccl-lookup`:** Tra cứu tướng, chiến pháp, trang bị và đội chuẩn có trong cẩm nang.
- **`tqccl-coexist-team-builder`:** Ghép nhiều đội hình cùng tồn tại từ kho của người chơi, không trùng tướng và chiến pháp.
- **`tqccl-research`:** Nghiên cứu các nguồn ngoài cẩm nang trong giới hạn số bước cho phép.

Khi người chơi hỏi "Chiến pháp Thừa Thiên Tĩnh Thế là của tướng nào?", agent vào `tqccl-lookup` và chỉ dùng dữ liệu cẩm nang; nếu cần nguồn ngoài thì báo không có rồi chuyển sang `tqccl-research`. Skill cũng giới hạn số lần gọi tool: thay vì tìm kiếm rời rạc 16 lần cho một kho tướng như trước, agent gửi cả kho một lần vào `tqccl_normalize_entities` (tự tra tên chuẩn) và chịu trần số lần thử lại.

### Chính sách trả lời

Khi không tìm thấy dữ liệu, model ngôn ngữ dễ lấy trí nhớ mang máng từ tập huấn luyện ra trả lời. Vì vậy, nhóm nội dung thứ hai trong skill là chính sách trả lời khi thiếu hoặc mập mờ thông tin:

- **Báo thẳng khi không có dữ liệu:** Khi tìm kiếm không ra kết quả, câu đầu tiên agent viết phải là "không tìm thấy trong dữ liệu cẩm nang".
- **Chỉ phỏng đoán khi có cờ xác nhận độ gần:** Nếu người chơi gõ sai tên và tool trả về mục có `likely: true`, agent chỉ nêu mục đó, nói rõ là phỏng đoán và hỏi lại.
- **Không lấy thuộc tính từ trí nhớ model:** Ở `tqccl-coexist-team-builder`, mọi thuộc tính tướng hay chiến pháp chỉ được nêu khi lấy từ kết quả tool trong phiên chat đó.

### Luật bắt buộc tách ra khỏi văn skill

Chỉ viết luật trong `SKILL.md` thì khó đồng bộ câu chữ giữa các skill và dễ mất luật nếu cổng của host làm rớt bước đọc file skill. Mình tách các luật bắt buộc sang `agent-knowledge/`, mỗi luật có `id` và `revision`, rồi đóng gói thành bundle. Khi xử lý câu hỏi, agent gọi `tqccl_get_playbook` để nhận playbook (bộ luật làm việc trả về theo loại câu hỏi) đúng phiên bản; playbook research phải nằm trong ngân sách 34.000 ký tự mỗi kết quả.

Mỗi câu bắt buộc trong skill đều được ánh xạ sang một `rule id`, có test tự động đối chiếu; sửa luật thì tăng `revision`, ví dụ `lookup-missing-is-not-empty` đã lên revision 4. Khi đóng gói skill để tải lên host, mình bỏ thư mục `evals/` (chứa đáp án và tập `holdout`) để agent không đọc được đáp án lúc đo.

## Có cả skill lẫn MCP rồi, vì sao agent vẫn bịa?

Dù đã chia việc giữa MCP và skill, lúc đưa agent `tra` (model `deepseek-v4.1-flash`) vào chạy thử thì agent vẫn bịa tên và kết luận sai. Đọc lại lịch sử gọi tool, mình thấy nguyên nhân phần lớn do kết quả từ MCP tool trả thiếu thông tin hiển thị hoặc thiếu chiều liên kết, đẩy model rẻ vào thế phải tự đoán. Dưới đây là năm nhóm lỗi thật phân theo thứ mà tool đã quên đưa cho model.

![So sánh kết quả tool trước và sau khi sửa: trước chỉ trả ID khiến agent đoán sai tên chiến pháp, sau trả kèm tên hiển thị nên agent chép đúng](/images/blog/skill-va-mcp-khi-nao-dung/tool-output-before-after-sketchnote.webp)
*Khác biệt giữa kết quả tool chỉ trả mã thô và kết quả tool đã gắn sẵn tên hiển thị.*

### Chỉ trả ID, không trả tên

Ở bản đầu, khi agent gọi `tqccl_get_entity` xem hồ sơ SP Tào Tháo, JSON trả về chỉ có trường `selfTacticId` mang giá trị `tactic:thua-thien-tinh-the` mà không có tên tiếng Việt có dấu, khiến model tự đoán chữ thành "Thừa Thiên Thừa Tộ". Mình sửa ở MCP bằng cách thêm trường `refNames` trả sẵn tên hiển thị theo ngôn ngữ cho mọi ID có thật nhắc tới trong kết quả, giúp model chép lại đúng chữ "Thừa Thiên Tĩnh Thế".

### Trả khoá thô, không trả nhãn

Ở bảng độ thích nghi binh chủng của tướng, độ thích nghi Khiên binh được lưu dưới khoá `troopApt.thuan` (chữ Thuẫn bỏ dấu). Khi tool trả nguyên khoá thô `thuan`, model dịch thành "Thuỷ binh". Mình thêm trường `fieldLabels` vào kết quả MCP, đọc nhãn từ cùng file `js/lookup-field-labels.js` mà giao diện website đang dùng.

### Thiếu quan hệ chiều ngược

Với câu hỏi mẫu "Chiến pháp Thừa Thiên Tĩnh Thế là của tướng nào?", trong một lần thử ngày 15/10/2026, agent `tra` gọi 38 lượt tool, gặp 4 lỗi truy vấn rồi trả lời là "dữ liệu không ghi tướng sở hữu". Đây là kết luận phủ định sai (false negative) vì hồ sơ SP Tào Tháo có trỏ tới `tactic:thua-thien-tinh-the`, nhưng bản ghi chiến pháp lại để trống trường tướng nguồn `sourceHeroCn`.

Mình sửa bằng cách tính sẵn trường `innateHeroIds` cho từng chiến pháp, suy ngược từ hồ sơ tướng bằng một quy tắc dùng chung với website (`js/lookup-innate-holders.js`). Sau khi sửa, câu hỏi trên chỉ tốn 7 lượt gọi tool để ra đúng SP Tào Tháo; toàn cẩm nang có 129/141 chiến pháp tự có gắn đủ tướng sở hữu, lấp được 35/39 chiến pháp từng thiếu tướng nguồn.

### Agent ghép từ danh sách thay vì chi tiết

Khi người chơi hỏi cách lên chiến pháp (build) đội Khai hoang, agent chỉ đọc phần hướng dẫn (section `guide`) của `tqccl_get_team`, rồi lấy build từ danh sách `tqccl_find_teams` (17 đội Khai hoang trong một khối) và gắn nhầm chiến pháp Phong Thi Trận của đội Chu Thái sang đội Gia Cát Khác. Mình sửa `tqccl_get_team` để trả đủ `build` ở mọi section, đồng thời thêm rule bắt buộc chỉ lấy `build` từ `tqccl_get_team` của đúng đội đó.

### Tên không tồn tại

Khi người chơi gõ sai chữ hoặc hỏi tên không có thật và `tqccl_search` trả 0 kết quả, trước đây agent hay tự bật tìm kiếm web hoặc bịa tên hao hao. Mình phối hợp sửa ở cả hai lớp:

- **Ở phía MCP (`tqccl_search`):** Khi `total = 0`, tool trả danh sách `similarNames` và chỉ gắn cờ `likely: true` khi có đúng một mục gần do gõ thừa, đảo hoặc sai một từ.
- **Ở phía skill (`tqccl-lookup`):** Agent luôn mở đầu bằng câu "không tìm thấy trong dữ liệu cẩm nang", chỉ nêu mục có `likely: true` kèm lời báo phỏng đoán để hỏi xác nhận và không gọi tìm kiếm web.

Từ năm nhóm lỗi trên, nguyên tắc của mình là bề mặt MCP phải *agent-proof*, tức không chừa chỗ cho model phải đoán: trả sẵn tên hiển thị, nhãn đã dịch, quan hệ hai chiều và lỗi chỉ rõ trường sai. Trong cùng lần thử ngày 15/10/2026, agent còn đoán bốn tên section cho một chiến pháp (`options`, `specials`, `revisions` rồi `levels`) và nhận 4 lỗi `INVALID_REQUEST`. Bạn có thể xem thêm cơ chế gọi tool ở bài [Agent Loop là gì? Giải phẫu vòng đời của một AI Agent chạy thật](/ai/agent-loop-la-gi).

## Host có thể chặn skill và MCP ra sao?

Dù bạn đã viết skill rõ và làm sạch dữ liệu MCP, agent vẫn có thể trả lời như chưa từng đọc luật. Nguyên nhân nằm ở tầng host (phần mềm quản lý phiên chạy), nơi quyết định khi nào agent thấy được nội dung skill và khi nào lệnh gọi tool bị giữ lại. Lúc chạy agent `tra` trên bản Dewee tự host của mình, mình gặp ba điểm can thiệp ở tầng này.

![Sơ đồ cổng kiểm soát của host ở lượt gọi tool đầu tiên: lệnh đọc skill đã cấp quyền và playbook trong safe context được đi qua](/images/blog/skill-va-mcp-khi-nao-dung/host-gate-flow-sketchnote.webp)
*Cách cổng kiểm soát của host xử lý lượt gọi tool đầu tiên trước và sau khi cấu hình quyền.*

### Skill chỉ hiện tên, phải tự nạp thân

Khi bạn ghim (pin) một skill cho agent trên giao diện Dewee, host chỉ đưa tên, mô tả ngắn và vị trí của skill vào prompt đầu phiên chứ không đưa thân `SKILL.md`; agent phải tự gọi `use_skill` rồi đọc file.

Khi đọc trace (bản ghi từng bước gọi model và gọi tool trong một phiên), mình thấy trường `pinned_version` trên giao diện cấp quyền chỉ là phiên bản lúc cấp, còn runtime vẫn nạp bản mới nhất. Trace của mình ghi `skill_version: 6` dù giao diện hiện v1, nên chỉ nhìn giao diện thì không biết chắc agent đang chạy bản nào.

### Cổng chặn lượt tool đầu

Ở vòng đo R4, mình gặp lỗi tại cổng `session_tasks`, tức cổng của host đòi agent tạo một sổ việc (ledger) của phiên trước khi chạy tool. Khi chưa có sổ việc này, lượt gọi tool đầu tiên bị chặn; lúc gọi lại ở lượt sau, model rẻ thường chỉ gọi lại một phần và làm mất `use_skill` (Dewee issue #920, tái hiện ở R4), khiến agent trả lời mà không có luật của skill.

Trên bản Dewee mới (build `ce452b49`) của mình, cổng chặn lượt đầu được tháo gỡ theo hai nhánh:

- **Nhánh skill (`granted_skill`):** Các skill đã được cấp quyền (`granted_skill`) được phép đi qua cổng ngay từ lượt đầu.
- **Nhánh MCP (`safe context`):** [Đặc tả MCP 2025-11-25 về Tools](https://modelcontextprotocol.io/specification/2025-11-25/server/tools) ghi: "clients MUST consider tool annotations to be untrusted unless they come from trusted servers." Nghĩa là client phải coi nhãn tự khai như `readOnlyHint` là không đáng tin, trừ khi nó đến từ server đáng tin. Bản Dewee mình chạy làm khớp yêu cầu này: tool MCP chỉ qua cổng lượt đầu khi admin duyệt `safe context` theo server, tên tool và tenant (tự xoá nếu cấu hình server đổi). Sau khi duyệt `tqccl_get_playbook`, trace ghi `mcp_operator_safe_context` và tool này chạy ngay lượt đầu.

### Chặn đường vòng khi đo

Ở các lần chạy đầu trên Dewee, mình phải loại bỏ kết quả đo vì agent `tra` đi đường vòng qua mặt MCP: đọc bộ nhớ và session cũ, dùng `exec` lục đĩa, dùng `browser` lấy JSON website. Để kết quả đo có ý nghĩa, mình cấu hình chính sách tool chặn nhóm thực thi lệnh và đọc file, trình duyệt, bộ nhớ, lịch sử session cùng việc tạo agent con. Xem thêm về phân quyền ở bài [Security cho AI Agent: Prompt Injection, Tool Permission, Sandbox và MCP](/ai/security-cho-ai-agent).

## Khi nào không nên dùng skill + MCP?

Sau khi thấy chi phí làm sạch MCP, tách luật có phiên bản và cấu hình cổng trên host, câu hỏi tiếp theo là lúc nào nên dừng lại và không dựng thêm skill hay MCP. Câu trả lời của mình là đừng dựng thêm khi câu hỏi nằm ngoài dữ liệu bạn bảo trì được, khi việc chỉ làm một lần hoặc khi câu trả lời phải đi qua một model trung gian viết lại.

![Cây quyết định năm trường hợp không nên dùng skill và MCP gồm câu hỏi ngoài phạm vi, dữ liệu không ai bảo trì, việc làm một lần, qua model trung gian và chưa có bộ đo](/images/blog/skill-va-mcp-khi-nao-dung/when-not-to-use-sketchnote.webp)
*Năm dấu hiệu cho thấy việc dựng thêm skill hoặc MCP sẽ tốn công hoặc làm giảm độ tin cậy.*

- **Câu hỏi nằm ngoài phạm vi dữ liệu gốc:** Khi người chơi hỏi thông tin không có trong cẩm nang, skill tra cứu cần báo thẳng "không tìm thấy trong dữ liệu cẩm nang" thay vì cố trả lời, đồng thời chuyển sang luồng có hạn mức như `tqccl-research` khi cần tìm nguồn ngoài.
- **Dữ liệu không có người bảo trì:** Theo phân tích của mình, một MCP nối vào dữ liệu không ai cập nhật sẽ biến thành nguồn phát thông tin sai mang mác hệ thống chính chủ. Bạn cũng đừng nhét dữ liệu vào `SKILL.md` vì văn bản tĩnh nhanh cũ và không kiểm được phiên bản.
- **Công việc chỉ làm một lần:** Nếu chỉ cần xử lý một tệp dữ liệu một lần, viết thẳng yêu cầu vào prompt nhanh hơn nhiều so với thiết kế schema tool và đóng gói skill.
- **Khi câu trả lời phải đi qua model trung gian viết lại:** Mình đang cân nhắc tách agent TQCCL riêng rồi để `tra` chuyển việc qua Agent Link (`delegate` đồng bộ, mỗi lần là phiên mới chỉ truyền text, không ảnh hay lịch sử) hoặc Agent Team (bất đồng bộ qua task board, giữ phiên theo team và chat). Cả hai cơ chế đều để model của agent gọi viết lại câu trả lời cuối, nên theo mình đây là thêm một chỗ model rẻ có thể làm sai lệch dữ kiện. Một lựa chọn khác là cho agent chuyên môn một kênh chat riêng để nó trả lời thẳng; xem thêm ở bài [Multi-Agent Orchestration là gì?](/ai/multi-agent-orchestration-la-gi).
- **Khi chưa có cách đo lường:** Nếu chưa có bộ câu hỏi chuẩn kèm tiêu chí chấm để kiểm tra sau mỗi lần sửa, việc chỉnh skill hay đổi trường trong MCP chỉ là sửa mù.

## Đo thế nào để biết skill + MCP đang chạy đúng?

Khi đã dựng skill và MCP, để biết lần sửa hôm nay giúp agent trả lời đúng thật chứ không phải ăn may, mình chạy eval (đo chất lượng agent theo phiên bản và tập tình huống) ngay trên agent `tra` với model `deepseek-v4.1-flash` qua các vòng từ R0 tới R5c. Mình không dùng agent thử hay model đắt hơn để đo thay mà giữ sáu nguyên tắc:

![Vòng lặp eval từ lỗi thật sang viết case thất bại trước, sửa MCP hoặc skill rồi đo lại với tiêu chí đã khoá](/images/blog/skill-va-mcp-khi-nao-dung/eval-loop-sketchnote.webp)
*Quy trình sửa lỗi theo hướng kiểm thử: ghi nhận lỗi thật, viết case thất bại trước rồi mới sửa và đo lại.*

- **Khoá tiêu chí chấm trước khi chạy:** Bộ hội thoại mẫu và checklist được khoá trước vòng đo (ghi ở trường `lockedOn`), mỗi câu hỏi mở một phiên chat mới.
- **Không chạy lại câu trượt để lấy điểm đẹp:** Mình không nới tiêu chí chấm, không chạy lại riêng câu FAIL để lấy PASS và giữ nguyên mọi kết quả.
- **Tách tập phát triển và tập câu hỏi ẩn (dev/holdout split):** Tập `holdout` được giữ kín, không dùng khi chỉnh văn bản `SKILL.md` để tránh học vẹt theo đề.
- **Chốt điều kiện nghiệm thu rõ ràng:** Điều kiện merge là không câu nào trượt vì tráo tên hay bịa, tối đa 5 câu gần đạt và ghi nhận các lượt tìm kiếm vượt trần.
- **Mỗi lỗi thật thành một test thất bại trước khi sửa:** Theo TDD, mình viết case tái hiện trạng thái FAIL (RED) trước rồi mới sửa MCP hoặc nâng `revision` của rule.
- **Đọc trace thay vì chỉ tin vào một lần PASS:** Mở trace từng bước mới giúp mình phát hiện agent đi đường vòng qua `browser` hay cổng `session_tasks` làm mất `use_skill`.

Bảng dưới là kết quả từng vòng, kèm thay đổi ở phía MCP và phía skill trước vòng đó. R0 tới R3 dùng bộ 24 câu (09/10/2026), R5 tới R5c dùng bộ hồi quy 33 câu (15/10/2026), nên không cộng dồn hai nhóm; R4 là bộ 7 câu riêng về tên không có nên mình không đưa vào bảng.

| Vòng | Thay đổi ở MCP | Thay đổi ở skill | PASS | Gần đạt | FAIL |
|---|---|---|---|---|---|
| R0 | 8 tool cũ | chưa có | 5 | 2 | 17 |
| R1 | 7 tool mới | chưa có | 19 | 4 | 1 |
| R2 | giữ nguyên | thêm 3 skill | 18 | 2 | 4 |
| R3 | normalize tự tra tên | sửa theo lỗi R2 | 22 | 2 | 0 |
| R5 | các bản sửa sau R4 | các bản sửa sau R4 | 27 | 4 | 2 (bịa tên) |
| R5b | trả tên hiển thị (`refNames`) | coexist chỉ lấy thuộc tính từ tool | 30 | 1 | 2 (sai dữ kiện) |
| R5c | `tqccl_get_team` trả build của chính đội | lookup chỉ lấy build từ đúng đội | 30 | 3 | 0 |

![Biểu đồ cột xếp chồng PASS, gần đạt và FAIL qua các vòng R0, R1, R2, R3 trên bộ 24 câu và R5, R5b, R5c trên bộ 33 câu, kèm thay đổi ở MCP và skill của từng vòng](/images/blog/skill-va-mcp-khi-nao-dung/skill-mcp-rounds-comparison.webp)
*Cú nhảy lớn nhất đến từ việc sửa MCP (R0 sang R1); thêm skill riêng lẻ ở R2 chưa làm kết quả tốt lên.*

Ở vòng đo cuối R5c trên 33 câu hỏi chuẩn, agent `tra` đạt 30 câu PASS, 3 câu gần đạt và 0 câu FAIL, đủ điều kiện merge. Dù vậy, skill vẫn không được nạp ở 8 trace của vòng này, nên những luật thật sự quan trọng phải đi qua playbook trả từ MCP chứ không chỉ nằm trong văn skill.

## Kết luận: chọn Skill hay MCP theo tiêu chí nào

Khi thêm một tính năng mới cho AI Agent, bạn có thể đối chiếu sáu tiêu chí dưới đây để chọn chỗ đặt logic:

- **Cần dữ liệu có phiên bản, đối chiếu được nguồn gốc và rollback cùng code:** Đặt vào MCP server và trả kèm `dataVersion` cùng link trang.
- **Cần phép tính tất định ra kết quả giống hệt website:** Đặt vào MCP tool và gọi chung hàm như cách `tqccl_recommend_teams` dùng `recommendRoster`.
- **Cần dạy agent quy trình nhiều bước, định tuyến và chính sách trả lời:** Viết thành các skill tách biệt theo nhiệm vụ để nạp tăng dần ba tầng.
- **Cần giữ các câu rào đón bắt buộc khi thiếu dữ liệu:** Tách thành rule có `id` và `revision` trong playbook trả từ MCP, kèm duyệt `safe context` trên host.
- **Làm việc với model rẻ dễ đoán mò:** Thiết kế kết quả MCP trả kèm tên hiển thị (`refNames`), nhãn (`fieldLabels`), quan hệ hai chiều (`innateHeroIds`) và lỗi rõ trường.
- **Câu hỏi nằm ngoài phạm vi dữ liệu hoặc dữ liệu không ai bảo trì:** Không dựng thêm skill hay MCP, để agent báo thẳng là không có dữ liệu.

Trước khi viết dòng code hay dòng hướng dẫn tiếp theo, bạn chỉ cần tự hỏi hai câu: thứ bạn sắp đưa cho agent là quy trình làm việc hay dữ liệu phải đúng theo phiên bản; ngoài ra, bạn đã có bộ câu hỏi cố định kèm trace để kiểm tra khi agent trả lời sai chưa?

Để đào sâu lớp điều phối, bạn có thể đọc tiếp [Harness Engineering là gì? Lớp kỹ thuật biến một LLM thành AI Agent](/ai/harness-engineering-la-gi) hoặc [GoClaw là gì? Nhìn AI Agent từ góc độ Platform Engineering](/ai/goclaw-la-gi). Nếu muốn làm trọn một sản phẩm có trợ lý AI, bạn có thể xem khoá [AgentKit Build Sprint](https://akbuild.vibery.app/) (mình đứng lớp phần Digital Marketing ở đó). Khoá có 11 buổi live từ vì sao nên build, dựng cửa hàng với AgentKit, ra mắt, gắn trợ lý Dewee tới pháp lý công ty một người.
