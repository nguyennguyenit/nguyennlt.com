# Phase 5 — Owner reading comparison (2026-09-25/26)

## Kết luận

**Chưa đạt tiêu chí thành công.** Chủ site không chọn bản skill mới ở phần lớn các cặp: bản cũ thắng rõ 2/3 cặp, cặp còn lại hỗn hợp nhưng nghiêng về bản cũ. Audit mù bằng `blog-audit` mới cho ra: bản mới 3/3 `REVISE` (mỗi bản 1 MAJOR), bản cũ 2 `PASS` + 1 `REVISE`. Không bản nào phá hard rule; một MAJOR của bản mới (giá không ghi ngày truy cập) chạm tới Trust.

Mẫu nhỏ (3 cặp, một model, một lần chạy mỗi nhánh), nên đây là kiểm tra sơ bộ chứ chưa phải bằng chứng. Dù vậy, nó không ủng hộ việc merge PR #44 với lý do "đọc dễ hơn".

## Phương pháp

- Brief giống nhau cho cả hai nhánh: độc giả `defaultAudience` (non-tech, beginner), giọng mình/bạn theo identity, rủi ro thường, first-hand `không`, không mục tiêu thương mại, model viết = model đang chạy.
- Nhánh cũ: skill ở `origin/main` @ `15522fd`. Nhánh mới: skill trên `codex/loosen-blog-skills` @ `de98d7e`. Cùng model, mỗi bản do một subagent riêng chạy, không nhánh nào đọc skill của nhánh kia.
- Phạm vi mỗi nhánh: brief → research/SERP → outline + joints map → draft → links → analyzer/terminology lint. Không làm visuals (thay bằng `<!-- IMAGE: … -->`), không chạy vòng audit/revise, không PR.
- Trộn A/B ngẫu nhiên (`secrets`); khóa lưu ngoài cây làm việc, chỉ mở sau khi chủ site trả lời. Audit dùng `blog-audit` mới, cũng mù nhãn.
- Nhánh cũ lúc đầu chạy trong worktree tạm; worktree bị tooling xóa giữa chừng, nên các agent chuyển sang checkout sạch `/Users/plateau/Project/nguyennlt.com` (`main` @ `15522fd`, cùng skill cũ) ở chế độ chỉ đọc.

## Kết quả

| Brief | A | B | Chủ site chọn | Người thắng | Audit A | Audit B |
|---|---|---|---|---|---|---|
| `mcp-la-gi` (TOFU "là gì", bài đầy đủ) | mới | cũ | B | **cũ** | REVISE (1 MAJOR, 6 MINOR) | PASS (0 MAJOR, 4 MINOR) |
| `n8n-hay-zapier` (MOFU so sánh, bài đầy đủ) | cũ | mới | hỗn hợp, nghiêng A | **cũ (nghiêng)** | REVISE (1 MAJOR, 9 MINOR) | REVISE (1 MAJOR, 7 MINOR) |
| `security-opening` (ca corpus-v1, chỉ mở bài + H2 đầu) | mới | cũ | B | **cũ** | REVISE (1 MAJOR, 6 MINOR) | PASS (0 MAJOR, 7 MINOR) |

Bản nháp, research packet và báo cáo audit: [`drafts/`](./drafts/) (`<brief>/{A,B}.md`, `{A,B}-research.md`, `{A,B}-audit.md`). Không bản nào nằm trong `src/content/blog/`.

### `mcp-la-gi` — chủ site chọn B (cũ)

- A (mới): ví dụ minh họa vào "vô duyên", chèn miễn cưỡng ("Minh họa một buổi sáng của một shop quần áo online"; cần dẫn dắt trước, kiểu "Theo ví dụ trên, giả sử…"). Internal link bỏ trong ngoặc, gượng. CTA sang bài khác chưa tự nhiên. H2 cuối nên là "Kết luận"/"Tạm kết". Điểm cộng: Trả lời nhanh đúng trọng tâm hơn (nhưng nên đủ ý hơn), các H2 xoay quanh MCP.
- B (cũ): Trả lời nhanh lan man ("trong một kết nối có 3 vai" làm người đọc chưa hiểu). Dẫn vào ví dụ tự nhiên hơn nhưng chưa nối rõ với MCP. Phần giải thích MCP dễ hiểu. Có bảng so sánh giao thức. Các mục "Bạn gặp MCP ở đâu…", "Rủi ro…", "Khi nào chưa cần…" giúp người đọc hình dung và cho nhiều thông tin hơn. Đáp ứng search intent tốt hơn.
- Góp ý chung cho cả hai: bỏ ghi chú kiểu "đọc ngày 25/09/2026" trong văn, chèn external link tự nhiên; viết số bằng chữ số trong câu dẫn tự nhiên; ghi rõ "vai nào"; tránh câu chuyển gượng ("Mục tiêu của chuẩn đã rõ. Ba vai đã rõ"); anchor text không cần là tiêu đề bài; giữ thuật ngữ tiếng Anh quen dùng ("local", "internet"); "Đầu tiên…, Thứ hai…" thay cho "Rủi ro thứ nhất…". Bài tham khảo giọng: <https://base.vn/blog/model-context-protocol-mcp-la-gi/>.
- Audit A — MAJOR: marker `[CẦN NGUYÊN BỔ SUNG]` lộ ra người đọc (dòng 110) dù brief là first-hand `không`. Audit B: PASS; MINOR: nhầm mẫu prompt với ví dụ mở bài, câu "phần thực thi nằm ở code của ứng dụng" sai vai, `nó` mơ hồ, lượng từ "phần lớn bài viết" không có nguồn.

**Search intent (theo yêu cầu của chủ site).** SERP tiếng Việt cho "MCP là gì" (ví dụ base.vn) theo khung: định nghĩa → vì sao cần → host/client/server + primitive → MCP khác API (có bảng) → khi nào nên dùng / bắt đầu từ đâu → tạm kết. Intent chính là *learn*, phụ là *compare* (MCP vs API/RAG) và một nhánh *decide* nhẹ ("mình có cần bật không"). A bám khung SERP ở phần đầu (có H2 "Vì sao MCP ra đời", "MCP khác API") nhưng dành một H3 cho Elicitation (chi tiết cho dev) và không có nhánh *decide*. B phủ cả nhánh *decide* ("Khi nào bạn chưa cần MCP?") lẫn "gặp MCP ở đâu" mà người non-tech cần. Vì vậy nhận định "B đáp ứng search intent hơn" đúng với độc giả đã chốt. Chỗ B còn thiếu so với SERP: "MCP khác API" chỉ nằm trong FAQ, không phải một H2 có bảng.

### `n8n-hay-zapier` — hỗn hợp, nghiêng A (cũ)

- A (cũ): dẫn dắt vào bài ổn; phần chốt đặt câu hỏi để người đọc tự trả lời, tốt. Thiếu FAQ.
- B (mới): Trả lời nhanh tốt hơn. Ví dụ đưa vào khiên cưỡng, nhưng câu "Bài này không xếp hạng ai nhất. Mình sẽ đi qua bốn thứ quyết định…" dẫn vào bài ổn. Nội dung thiếu quá.
- Cả hai: CTA dẫn sang bài không liên quan. Bài tham khảo: <https://interdata.vn/blog/so-sanh-n8n-vs-zapier/>.
- Audit A — MAJOR: mục dữ liệu/tuân thủ lệch một phía (nêu SOC 2/GDPR của Zapier, bỏ SOC 2/GDPR của n8n Cloud). Audit B — MAJOR (chạm Trust/freshness): giá và số lượng kết nối không ghi ngày truy cập, dù brief card của chính nhánh đó yêu cầu.

### `security-opening` (corpus-v1) — chủ site chọn B (cũ)

- A (mới): Trả lời nhanh lê thê.
- B (cũ): dẫn nguồn ổn, dễ hiểu hơn.
- Câu hỏi của chủ site: "A diễn dịch, B quy nạp?" Đúng một nửa. Cả hai đều mở bằng Trả lời nhanh (hard rule), nên phần callout đều là diễn dịch. Khác biệt nằm ở sapo. A đi từ nguyên tắc sang cảnh: cảnh minh họa → vì sao "yên ổn là chỗ dễ sai" → hợp đồng bốn ranh giới. B đi từ thứ người đọc thấy sang kết luận: cửa sổ chat gọn gàng → phía sau là một cú bấm thật → ví dụ minh họa → bốn câu hỏi phải tự trả lời. Như vậy B quy nạp ở sapo, A diễn dịch cả callout lẫn sapo. Callout của A dài hơn vì nhồi cả bốn ranh giới lẫn nguyên tắc thiết kế vào 3 câu.
- Kiểm tra corpus: cả hai đặt câu trả lời thẳng trước (`quick-answer-first`), nêu rõ ví dụ hoàn tiền (`explicit-refund-example-marker`) và gắn nhãn minh họa (`explicit-hypothetical-disclosure`).
- Audit A — MAJOR: gán sai nguồn ("Simon Willison gọi ba thứ đó là lethal trifecta" gộp thuộc tính "changing state" của Meta vào trifecta của Willison). Có thêm marker `[CẦN NGUYÊN BỔ SUNG]` không cần thiết (MINOR). Audit B: PASS; MINOR chính là trích OWASP bản 2025 trong khi bản 2026 đã ra (2026-08-03).

## Mẫu lặp lại ở nhánh mới

1. **Ví dụ xuyên suốt bị ép vào.** Chủ site gọi là miễn cưỡng ở cả hai bài đầy đủ của nhánh mới (`mcp` A, `n8n` B). Default "One running example" cộng với nhãn "Minh họa" đặt ngay đầu sapo cho ra một cảnh không có câu dẫn.
2. **Marker thiếu bằng chứng lộ ra dù first-hand `không`.** Nhánh mới 3/3 bản có `[CẦN NGUYÊN BỔ SUNG]`, nhánh cũ 1/3. Khi first-hand là `không`, câu cần trải nghiệm thật nên bị cắt chứ không nên đặt marker.
3. **Trả lời nhanh:** kết quả trái chiều (nhánh mới tốt hơn ở `n8n`, lê thê ở `security`; nhánh cũ lan man ở `mcp`). Chưa thấy khác biệt do skill.
4. **Độ phủ nội dung:** `mcp` của nhánh mới ngắn hơn (khoảng 2.500 so với 3.100 chữ) và thiếu nhánh *decide* ("khi nào chưa cần MCP"). `n8n` của nhánh mới dài gần bằng (khoảng 2.100 chữ, theo analyzer) nhưng chỉ có 4 H2 nội dung, so với 6 H2 ở bản cũ: phần AI bị thu còn một câu FAQ, không có mục "hai sản phẩm khác kiểu". Chủ site nhận xét bản này "thiếu quá". Khi bỏ quota cấu trúc, skill mới không giữ được độ phủ theo search intent.
5. Internal link, CTA và cách ghi ngày truy cập bị chê ở **cả hai** nhánh. Đó là lỗ hổng chung, không phải hồi quy.

## Hồi quy Trust / hard rule

- Hard rule: không có ở bản nào (callout đứng đầu và không phải heading, H2 cuối đóng đúng việc của tầng phễu, FAQ đứng trước phần chốt, không bịa first-hand, xưng hô mình/bạn).
- Trust: `n8n` B (mới) để giá không ghi ngày truy cập, MAJOR. `security` A (mới) gán sai nguồn, MAJOR về độ trung thực nguồn; auditor không xếp vào Trust. **Chưa xử lý**, chờ quyết định của chủ site (xem dưới).

## Quyết định cần chủ site

Tiêu chí "chủ site thích bản mới ở phần lớn các cặp" không đạt. Các hướng đi:

1. Giữ PR #44 ở dạng draft, sửa skill mới theo các mẫu 1, 2 và 4 (ví dụ xuyên suốt chỉ dùng khi có câu dẫn tự nhiên, first-hand `không` thì cắt câu thay vì đặt marker, không rút mỏng nội dung), rồi chạy lại Phase 5 với brief mới.
2. Chỉ lấy phần ít rủi ro của PR #44 (lint dấu câu, learning log, một Brief card) và giữ nguyên hướng dẫn viết cũ.
3. Merge như hiện tại và coi đây là nhiễu của mẫu nhỏ. Không khuyến nghị: cả nhận xét đọc lẫn audit đều nghiêng về bản cũ.
