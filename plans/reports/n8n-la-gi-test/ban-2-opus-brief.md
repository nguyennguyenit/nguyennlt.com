# Brief: viết bài "n8n là gì?" (tiếng Việt)

Hôm nay: 26/09/2026. Bạn làm việc độc lập trong thư mục này. Không có bài mẫu, không có style guide; tự quyết giọng văn và cấu trúc tốt nhất cho người đọc.

## Blog và người đọc
- Blog cá nhân tiếng Việt về AI, AI Agent, tự động hóa. Người đọc: marketer/dev/founder biết công nghệ ở mức khá, muốn hiểu nhanh và quyết định có nên dùng không.
- Từ khóa chính: `n8n là gì`.

## Quy trình BẮT BUỘC (làm đúng thứ tự, ghi lại từng bước vào `out/process.md`)
1. **Search intent**: phân tích ý định tìm kiếm của `n8n là gì` (intent chính, sub-intent).
2. **Đọc 10 bài tốt nhất**: đã có sẵn báo cáo đọc 10 bài top SERP ở `research/serp-top10.md`. Đọc kỹ; nếu cần, dùng WebFetch mở lại vài bài để tự kiểm chứng. Số liệu gốc đã đối chiếu nguồn chính thức nằm ở `research/primary-facts.md` (nguồn nào `unverified` thì không dùng như sự thật).
3. **Dựng outline** (v1).
4. **Cải tiến outline** (v2): tự phản biện v1 — chỗ nào chỉ lặp lại đối thủ, chỗ nào tạo được giá trị mới, thứ tự có đúng câu hỏi người đọc không.
5. **Viết bài** theo outline v2 vào `out/article.md` (Markdown, KHÔNG frontmatter; H1 không cần, bắt đầu từ đoạn mở đầu; dùng H2/H3).
6. **Chèn internal link + external link**:
   - Internal: chỉ dùng các URL dưới đây, chỉ khi thật sự liên quan, anchor tự nhiên:
     - /ai/vi-sao-ai-agent-can-platform-thay-vi-prompt — Vì sao AI Agent cần một platform, không chỉ một prompt?
     - /ai/goclaw-la-gi — GoClaw là gì? Nhìn AI Agent từ góc độ Platform Engineering
     - /ai/ai-agent-khac-chatbot-o-diem-nao — AI Agent khác Chatbot ở điểm nào?
     - /ai/harness-engineering-la-gi — Harness Engineering là gì?
     - /ai/agent-loop-la-gi — Agent Loop là gì?
     - /ai/memory-trong-ai-agent-context-window — Memory trong AI Agent: vì sao context window không bao giờ đủ
     - /ai/multi-agent-orchestration-la-gi — Multi-Agent Orchestration là gì?
     - /ai/rag-co-du-cho-ai-agent — RAG có đủ cho AI Agent không?
     - /ai/security-cho-ai-agent — Security cho AI Agent: Prompt Injection, Tool Permission, Sandbox và MCP
     - /ai — chuyên mục AI
   - External: ưu tiên nguồn gốc (docs.n8n.io, n8n.io, github.com/n8n-io, blog.n8n.io, NVD/CISA, help.zapier.com, help.make.com). Mọi URL dùng phải có trong file research hoặc bạn tự mở được (HTTP 200). Lưu ý: `docs.n8n.io/sustainable-use-license/` đã 404, dùng `https://docs.n8n.io/n8n-community-license` hoặc `https://github.com/n8n-io/n8n/blob/master/LICENSE.md`.
7. **Chèn ảnh**: tự quyết số lượng và vị trí ảnh (sơ đồ giải thích, không phải ảnh trang trí). Với mỗi ảnh:
   - Vẽ file SVG `out/images/<ten-file>.svg`, kích thước đúng `width="1200" height="675"`, chữ tiếng Việt dùng `font-family="Be Vietnam Pro"` (weight 400/700), không dùng ký tự đặc biệt ngoài Latin/Vietnamese (ví dụ không dùng ✓ ✗ →; vẽ bằng path). Không dùng ảnh ngoài, không dùng filter phức tạp.
   - Trong bài chèn: `![alt mô tả đầy đủ nội dung sơ đồ](/images/blog/n8n-la-gi/<ten-file>.webp)` (đuôi .webp, bên tích hợp sẽ convert), kèm một dòng chú thích ngay dưới nếu hữu ích.
   - Ảnh đầu tiên sẽ dùng làm ảnh chia sẻ mạng xã hội.

## Ràng buộc nội dung
- Chính xác trên hết. Không bịa số liệu. Giá, phiên bản, CVE phải khớp `primary-facts.md`; ghi rõ thời điểm kiểm tra (26/09/2026) khi nêu giá/phiên bản.
- Sửa các ngộ nhận phổ biến mà báo cáo SERP đã chỉ ra, nhưng không cần công kích đối thủ, không nêu tên bài đối thủ.
- Không link tiếp thị, không CTA bán hàng.
- Tiếng Việt tự nhiên, dễ đọc; thuật ngữ tiếng Anh giữ nguyên khi đó là từ người dùng thật sự gặp trong giao diện n8n.

## Đầu ra (đủ cả 4)
- `out/process.md` — intent, tóm tắt 10 bài, outline v1, phản biện, outline v2, danh sách link đã chèn.
- `out/article.md` — bài hoàn chỉnh.
- `out/meta.md` — đề xuất title (≤ 100 ký tự) và meta description (≤ 155 ký tự), 5 tag dạng kebab-case.
- `out/images/*.svg` — toàn bộ ảnh được tham chiếu trong bài.
