---
title: Dùng AI trong workflow automation (nhờ AI viết code, node AI trong n8n, API AI, nguyên tắc làm việc với AI)
domain: ai
site_pillar: ai
aliases: [AI trong n8n, node AI n8n, Basic LLM Chain, Structured Output Parser, nhờ ChatGPT viết code n8n, API AI, human in the loop, AI tự quyết, nạp data cho AI]
applies_as_of: 2026-10
reviewed:
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-20-su-dung-ai-de-lam-workflow-n8n-hieu-qua-hon.md: e613c5619c46
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-21-cac-node-ve-ai-trong-n8n.md: 5651549e8426
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-36-nguyen-tac-khi-lam-viec-voi-ai-tu-quyet.md: 8c2ee32c74ab
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-37-nguyen-tac-khi-lam-viec-voi-ai-data.md: f62ac0adfbd2
  marketing/sources/stttv4-automation-va-ai/notes/bai-03-cac-api-ai-danh-cho-stttv4.md: fe28899ea61a
  marketing/sources/stttv4-automation-va-ai/notes/bai-04-mindset-su-dung-api-xem-boi-dam-bao-co-dau-tien-tai-viet-nam.md: 013b2f67e702
  marketing/sources/stttv4-automation-va-ai/notes/bai-28-su-dung-chat-gpt-de-lam-workflow-automation-hieu-qua-hon.md: 0625b4d709a3
  marketing/sources/stttv4-automation-va-ai/notes/bai-50-update-api-ai-lay-sdt-tren-hoa-don-shopee.md: 03246e830a0c
  marketing/sources/stttv4-automation-va-ai/notes/bai-53-update-api-ai-stttv4.md: 7e75ffde56ee
---

# Dùng AI trong workflow automation

> Có ba cách khác nhau để đưa AI vào một workflow: (1) nhờ chatbot AI viết code/biểu thức cho node Code và Set, (2) dùng các node AI có sẵn của n8n (chain, model, output parser), (3) gọi một API AI dựng sẵn qua webhook. Kèm hai nguyên tắc vận hành: người duyệt trước khi AI đăng gì đó ra ngoài, và nạp dữ liệu thực của doanh nghiệp quan trọng hơn viết prompt cầu kỳ. Cần khi bạn là người làm marketing/vận hành, không phải lập trình viên, nhưng muốn workflow xử lý văn bản, ảnh, hội thoại khách hàng.

## Cốt lõi

### 1. Ba "tầng" AI, đừng nhầm lẫn

- Giảng viên tách rõ hai việc: **dùng AI để làm ra workflow** (nhờ ChatGPT viết đoạn code) và **node AI nằm sẵn trong n8n** (AI là một bước chạy bên trong workflow). Hai việc này giải quyết vấn đề khác nhau ([DMT bài 21](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-21-cac-node-ve-ai-trong-n8n.md), [DMT bài 20](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-20-su-dung-ai-de-lam-workflow-n8n-hieu-qua-hon.md)).
- Tầng thứ ba là **API AI gọi từ xa** (một webhook nhận ảnh/văn bản, trả JSON): workflow của bạn chỉ POST dữ liệu rồi đọc kết quả ([STTTv4 bài 3](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-03-cac-api-ai-danh-cho-stttv4.md)).
- Tầng nào cũng chịu cùng hai nguyên tắc ở mục 5 và 6.

### 2. Nhờ AI viết code cho n8n (khi không biết lập trình)

Quy trình hai khoá dạy giống nhau, chỉ khác ví dụ:

1. Mô tả việc cần làm bằng một câu rõ ràng ("viết đoạn code trong n8n để …").
2. Dán kèm **JSON đầu vào lấy ngay từ n8n** (output của node trước) để AI biết đúng tên trường. Giảng viên nhấn mạnh đây là mẹo quan trọng nhất: một lần AI viết sai chỉ vì dữ liệu nằm ở `body.name` chứ không phải `text`, dán JSON thật vào là sửa được ([DMT bài 20](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-20-su-dung-ai-de-lam-workflow-n8n-hieu-qua-hon.md), [STTTv4 bài 28](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-28-su-dung-chat-gpt-de-lam-workflow-automation-hieu-qua-hon.md)).
3. Copy code vào node **Code** (JavaScript), bấm test.
4. Sai hoặc thiếu thì **nhắn lại đúng hiện tượng** ("không chạy được", "muốn in hoa", "chia 2"), AI trả bản mới; lặp lại vài vòng. Ví dụ các bài làm: xoay vòng nhiều tài khoản gửi mail bằng số ngẫu nhiên + Switch, tách email/số điện thoại bằng regex, cộng các chữ số, tách một chuỗi thành nhiều item, định dạng giờ.
5. Một số việc không cần Code node: biểu thức trong node Set (ví dụ gắn `.toUpperCase()` hoặc `.match(regex)` vào trường) là đủ.

Theo tài liệu n8n về nhờ AI viết code: code AI sinh ra là điểm xuất phát, thường phải chỉnh; AI chỉ biết **cấu trúc (schema)** dữ liệu chứ không biết dữ liệu thật; prompt tốt nên nêu **ví dụ đầu ra mong muốn**, **các bước theo thứ tự** và **tên trường cụ thể** ([n8n — Get coding help from AI](https://docs.n8n.io/code/ai-code.md)). Tab "Ask AI" trong Code node chỉ có trên n8n Cloud, không có khi tự host; cả hai khoá đều dùng ChatGPT bên ngoài rồi dán vào.

Những chỗ code do AI sinh hay trượt khi dán vào n8n (đều có đối chiếu tài liệu n8n trong note):

- AI hay gọi "Function node". Node này đã bị node **Code** thay từ n8n 0.198.0; cứ dán code vào node Code.
- Code chỉ `console.log` mà không `return` thì báo lỗi "Code doesn't return items properly"; phải trả về object/mảng object. n8n tự bọc `json` và mảng nếu thiếu, nên `return { … }` vẫn chạy.
- `$json` là item của **node liền trước**; muốn lấy từ node xa hơn dùng cú pháp chọn node (`$('Tên node').item.json…`). Node trống chen giữa làm `$json` thành `undefined`. Trong Code node, `$json` đúng chuẩn chỉ dùng được ở mode *Run Once for Each Item*; ở mode *All Items* dùng `$input.all()`. Ví dụ trên video chạy được với 1 item nhưng trình soạn thảo đã cảnh báo.
- Về thời gian: `new Date()` thuần không theo múi giờ của workflow (xem mục "Các nguồn nói khác nhau").

### 3. Node AI có sẵn trong n8n

- Mô hình của n8n: **root node** (Basic LLM Chain, AI Agent, Question and Answer Chain, Summarization Chain…) và các **sub-node** gắn dưới (Language model, Output parser, Memory, Tool). Trên canvas, Basic LLM Chain là root, Gemini Chat Model và Structured Output Parser là sub-node ([DMT bài 21](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-21-cac-node-ve-ai-trong-n8n.md); [n8n — LangChain in n8n](https://docs.n8n.io/advanced-ai/langchain/overview/)).
- Ví dụ chuẩn trong bài: Webhook nhận câu khách hàng → Basic LLM Chain (prompt dạng *Define below*, có biểu thức lấy văn bản từ webhook và danh sách chủ đề cần nhận diện như mẫu mã, giá, kích thước, bảo hành, đổi trả, khiếu nại, khuyến mãi) → kết quả ghi vào Google Sheets. Chi tiết dùng cho phân tích hội thoại ở [topic phân tích hội thoại](../chatbot/phan-tich-hoi-thoai-va-cuoc-goi.md).
- **Temperature = 0** để đầu ra ổn định cho bài toán phân loại; tài liệu n8n xác nhận temperature cao thì đa dạng hơn nhưng tăng nguy cơ "hallucination" ([n8n — Google Gemini Chat Model](https://docs.n8n.io/integrations/builtin/cluster-nodes/sub-nodes/n8n-nodes-langchain.lmchatgooglegemini/)).
- **Ép đầu ra có cấu trúc**: bật *Require Specific Output Format* → n8n bắt nối một output parser (Auto-fixing, Item List hoặc Structured Output Parser). Với Structured Output Parser, kiểu *Generate From JSON Example* chỉ đọc **tên khoá và kiểu dữ liệu**, bỏ qua giá trị mẫu, và coi **mọi trường là bắt buộc** ([n8n — Structured Output Parser](https://docs.n8n.io/integrations/builtin/cluster-nodes/sub-nodes/n8n-nodes-langchain.outputparserstructured/)). Hệ quả thực tế:
  - Đổi một khoá từ mảng thành chuỗi là đổi schema (giảng viên dùng cách này để ghi một ô Sheet).
  - Chỉ nối **một** parser cho mỗi chain; nối hai thì kết quả "loạn" (quan sát của giảng viên, docs chỉ nói "một trong các parser").
  - Đặt khoá không dấu, không chú thích (kiểu `mausac`, `baohanh`) buộc model đoán nghĩa; nên ghi rõ giá trị hợp lệ và ngôn ngữ trong prompt. Lần đầu bài demo model trả `yes/no` tiếng Anh, thêm một dòng "trả lời bằng tiếng Việt" thì ra "quan tâm/không quan tâm".
- **Chat Messages (System)** có thể tách chỉ dẫn hành vi khỏi dữ liệu; bài dồn hết vào ô Text, docs cho phép tách nhưng không bắt buộc.
- **AI Agent** chỉ được nhắc miệng, giảng viên coi là "khó giải thích"; tài liệu n8n: phải nối ít nhất một tool sub-node. Text Classifier (nhiều nhãn, có nhánh "Other") là lựa chọn có sẵn mà bài không dùng và có thể hợp hơn cho bài toán gán nhãn ([DMT bài 21](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-21-cac-node-ve-ai-trong-n8n.md), đánh dấu là suy luận của người ghi chú).
- Một ví dụ cộng đồng: lấy trang web dưới dạng markdown qua dịch vụ trung gian (HTTP Request) rồi nhờ node OpenAI trích danh sách URL bài viết dạng JSON, node Code tách mỗi URL thành một item.

### 4. API AI dựng sẵn gọi qua webhook (bộ API riêng của một khoá)

- Pattern: Postman/JsonAPI của chatbot gửi `POST form-data` tới webhook n8n của nhà cung cấp, kèm mã kích hoạt, mã tracking và dữ liệu (link ảnh hoặc văn bản). Các chức năng demo: đọc chữ trong ảnh, xác định vấn đề khách quan tâm trong tin nhắn/comment (so với danh sách vấn đề do bạn cung cấp), đọc mã đơn hàng trong ảnh hóa đơn, đọc mã sản phẩm trong ảnh (mã kẹp giữa hai ký tự `#`, tránh ngoặc và dấu nháy), cùng nhóm API "xem bói" (thần số học, tuổi hợp mệnh, sim số đẹp, tarot) ([STTTv4 bài 3](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-03-cac-api-ai-danh-cho-stttv4.md)).
- Ứng dụng giảng viên đưa ra: khách gửi ảnh sản phẩm → API đọc mã + phân loại vấn đề → chatbot gửi thông tin phù hợp. Bài cập nhật cho phép đọc ảnh "Thông tin đơn hàng" của khách để lấy số điện thoại, mã đơn, tiền, địa chỉ ([STTTv4 bài 50](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-50-update-api-ai-lay-sdt-tren-hoa-don-shopee.md)). Bản collection mới hơn được phát hành dưới dạng file (không có video) ([STTTv4 bài 53](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-53-update-api-ai-stttv4.md)).
- Phần "xem bói" được giảng viên trình bày như minigame chỉ dành cho khách đã mua hàng trên sàn, đi qua nhiều bước rồi thu số điện thoại ([STTTv4 bài 4](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-04-mindset-su-dung-api-xem-boi-dam-bao-co-dau-tien-tai-viet-nam.md)). Phần thu thập dữ liệu này có rủi ro pháp lý, xem mục dưới.
- Đây là API riêng cấp cho học viên một khoá, không phải dịch vụ công khai: khi viết blog chỉ dùng **ý tưởng** (AI OCR ảnh, phân loại vấn đề), không giới thiệu endpoint hay bộ file.

### 5. Nguyên tắc 1: không để AI tự quyết

- Quan điểm giảng viên: mọi nội dung đi ra kênh khách nhìn thấy (fanpage, website, YouTube) phải qua người duyệt; AI tạo nội dung để ở trạng thái chờ, người phụ trách duyệt rồi mới public. Gạch bỏ các ví dụ "tự tạo bài rồi tự đăng". Lý do: một lỗi là hậu quả lớn, AI không tự kiểm duyệt nội dung và ở Việt Nam có nhiều vùng cấm nhạy cảm ([DMT bài 36](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-36-nguyen-tac-khi-lam-viec-voi-ai-tu-quyet.md)).
- Giảng viên phân biệt "AI automation" (AI là một bước trong quy trình, mức doanh nghiệp e-commerce đang làm) và "AI engine" (trao toàn quyền cho AI, chưa phù hợp). Đây là cách gọi riêng, không phải thuật ngữ chính thức.
- Hướng chính thức khớp: OpenAI khuyến nghị có người duyệt đầu ra trước khi dùng thật, nhất là lĩnh vực rủi ro cao ([OpenAI — Safety best practices](https://developers.openai.com/api/docs/guides/safety-best-practices)); n8n có cơ chế duyệt cho tool của AI Agent (tạm dừng, gửi yêu cầu duyệt qua Slack/Telegram…) ([n8n — Human-in-the-loop for tools](https://docs.n8n.io/build/integrate-ai/ai-examples/human-in-the-loop-for-tools/)) và node Wait để tạm dừng workflow.

### 6. Nguyên tắc 2: nạp data, đừng thần thánh hoá prompt

- AI không biết doanh nghiệp bạn; không có dữ liệu thực thì plan/nội dung nó đưa ra không sát. Giảng viên coi **data quan trọng hơn prompt**: có dữ liệu thì prompt chỉ cần câu hỏi đơn giản kèm ngữ cảnh, rồi chỉnh qua lại. Dữ liệu nạp nên là dữ liệu thực **không nhạy cảm**. Mục tiêu của hai nguyên tắc: làm chủ AI, không phụ thuộc AI ([DMT bài 37](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-37-nguyen-tac-khi-lam-viec-voi-ai-data.md)).
- OpenAI mô tả cùng ý: đưa thêm ngữ cảnh/dữ liệu riêng cho model (retrieval-augmented generation) ([OpenAI — Prompt engineering](https://developers.openai.com/api/docs/guides/prompt-engineering)).

## Các nguồn nói khác nhau / đã lỗi thời

- **"Không để AI tự quyết bất kỳ điều gì"** (giảng viên, 2025): chặt hơn tài liệu chính thức, vốn dùng "wherever possible". Khuyến nghị hiện tại: bắt buộc người duyệt cho nội dung công khai và hành động khó đảo ngược; việc nội bộ rủi ro thấp (gán nhãn, tóm tắt) có thể tự động.
- **"Đừng quan tâm prompt"**: tài liệu OpenAI vẫn coi chỉ dẫn rõ ràng, ví dụ, ngữ cảnh là các phần của prompt tốt; data là một phần chứ không thay thế. Lời giảng đúng ở hướng "ngữ cảnh thật hơn câu chữ màu mè".
- **Tên model đã cũ**: các bài dùng `models/gemini-2.0-flash-exp`; theo note, trang model hiện hành của Google không còn liệt kê tên này. Đừng dùng nguyên tên, chọn model còn hiển thị trong danh sách động của node Gemini trên n8n. Phần OpenAI node trong video (thao tác "Message a Model") là bản cũ; n8n từ 1.117.0 đổi tên thành "Generate a Chat Completion" và thêm "Generate a Model Response". Chưa kiểm tra được đối chiếu các tài liệu OpenAI/Anthropic/DeepSeek về năng lực model (một số trang trả lỗi khi note được viết).
- **Giờ Việt Nam**: ChatGPT đưa code `Date` với `toISOString()` (UTC) hoặc `getHours()` (giờ máy chủ). Tài liệu n8n khuyến nghị Luxon (`$now`, `$today`) và đặt múi giờ workflow; có thể dùng `Asia/Ho_Chi_Minh`. Token định dạng Luxon cụ thể trong note chưa được chạy thử.
- **Gửi Gemini key sang bên thứ ba**: các API dùng `key_gemini` bắt học viên gửi khoá của mình trong body. Google yêu cầu giữ khoá bí mật; bên nhận có thể dùng khoá trên project của bạn. Nếu bắt buộc, dùng khoá riêng có giới hạn, theo dõi usage và thu hồi sau đó ([STTTv4 bài 3](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-03-cac-api-ai-danh-cho-stttv4.md); [Google — Gemini API keys](https://ai.google.dev/gemini-api/docs/api-key)).
- **Thu số điện thoại "khách không biết"** ([STTTv4 bài 4](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-04-mindset-su-dung-api-xem-boi-dam-bao-co-dau-tien-tai-viet-nam.md), [bài 50](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-50-update-api-ai-lay-sdt-tren-hoa-don-shopee.md)): theo Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 (hiệu lực 01/01/2026, tóm tắt trên [trang Bộ Công an](https://bocongan.gov.vn/chinh-sach-phap-luat/bai-viet/luat-bao-ve-du-lieu-ca-nhan-chinh-thuc-co-hieu-luc-thi-hanh-tu-ngay-01-01-2026-1767186124)), chủ thể dữ liệu có quyền được biết và đồng ý; không dùng số điện thoại của người thân để quảng cáo khi chưa có đồng ý của họ. Note chưa đọc nguyên văn luật/nghị định hướng dẫn và chưa kiểm điều khoản của từng sàn TMĐT. Dữ liệu khách thật nên ẩn danh khi hỏi AI; với ChatGPT miễn phí/cá nhân, nội dung có thể được dùng để huấn luyện trừ khi tắt trong cài đặt, còn API/Business mặc định không.
- **"~90% yêu cầu ChatGPT xử lý được"** (STTTv4 bài 28), **"đọc real time, chính xác khá cao"** (DMT bài 21): ước lượng cá nhân, video chỉ thử một câu mẫu, không có phép đo.

## Gợi ý góc viết blog

- "Người không biết code nhờ ChatGPT viết đoạn code cho n8n thế nào để chạy ngay?" → công thức prompt (JSON đầu vào + mô tả đầu ra + ví dụ) và 4 lỗi hay gặp khi dán code (Function vs Code, thiếu return, `$json`, múi giờ). TOFU/MOFU.
- "Basic LLM Chain, AI Agent, Text Classifier: node AI nào của n8n hợp việc gì?" → bảng so sánh root/sub-node, khi nào cần output parser. MOFU.
- "Làm sao để AI trả về JSON ổn định trong n8n (không bị lúc trả yes/no, lúc trả tiếng Anh)?" → temperature, structured output, nêu rõ giá trị hợp lệ. MOFU.
- "Có nên cho AI tự đăng bài lên fanpage/website không?" → human-in-the-loop, cách tạo bước chờ duyệt. TOFU, hợp với chủ đề rủi ro của AI marketing.
- "Nạp dữ liệu nào cho AI để gợi ý sát doanh nghiệp, và dữ liệu nào không nên đưa?" → data trước prompt, quyền riêng tư và Luật BVDLCN. TOFU/MOFU.
- Không giới thiệu API riêng, template hay file của khoá; tên khoá và tên giảng viên không xuất hiện trong bài public.

## Liên quan

- [Phân tích hội thoại và cuộc gọi bằng AI](../chatbot/phan-tich-hoi-thoai-va-cuoc-goi.md) (ứng dụng cụ thể nhất của các node AI ở đây)
- [Chatbot Messenger](../chatbot/chatbot-messenger.md) (trả lời tin nhắn/comment bằng AI)
- [n8n cơ bản](../n8n/n8n-co-ban.md) và [Thiết kế và vận hành workflow](../n8n/thiet-ke-va-van-hanh-workflow.md)
- [Đồng bộ đơn hàng và webhook](../data-pipeline/dong-bo-don-hang-va-webhook.md) (case thu thông tin khách trên sàn)
- [Content và insight](../../../marketing/topics/content/content-va-insight.md) (dùng vấn đề khách quan tâm làm nội dung)
- [Đội AI agent vận hành doanh nghiệp nhỏ](../ai-agent/doi-agent-van-hanh-doanh-nghiep.md) (agent tự chạy routine, người duyệt trước khi gửi ra ngoài)

## Nguồn

| Note | Vai trò |
|---|---|
| [DMT — Bài 20: Sử dụng AI để làm workflow n8n hiệu quả hơn](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-20-su-dung-ai-de-lam-workflow-n8n-hieu-qua-hon.md) | gốc |
| [DMT — Bài 21: Các node về AI trong n8n](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-21-cac-node-ve-ai-trong-n8n.md) | gốc |
| [DMT — Bài 36: Nguyên tắc làm việc với AI (tự quyết)](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-36-nguyen-tac-khi-lam-viec-voi-ai-tu-quyet.md) | gốc |
| [DMT — Bài 37: Nguyên tắc làm việc với AI (data)](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-37-nguyen-tac-khi-lam-viec-voi-ai-data.md) | gốc |
| [STTTv4 — Bài 28: Dùng ChatGPT làm workflow hiệu quả hơn](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-28-su-dung-chat-gpt-de-lam-workflow-automation-hieu-qua-hon.md) | bổ sung (cùng chủ đề với DMT bài 20, khoá trước) |
| [STTTv4 — Bài 3: Các API – AI](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-03-cac-api-ai-danh-cho-stttv4.md) | gốc |
| [STTTv4 — Bài 4: Mindset API xem bói](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-04-mindset-su-dung-api-xem-boi-dam-bao-co-dau-tien-tai-viet-nam.md) | bổ sung |
| [STTTv4 — Bài 50: API AI lấy SĐT trên hóa đơn Shopee](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-50-update-api-ai-lay-sdt-tren-hoa-don-shopee.md) | cập nhật (API "mã đơn hàng trong hóa đơn" của bài 3) |
| [STTTv4 — Bài 53: Update API AI](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-53-update-api-ai-stttv4.md) | cập nhật (bản API mới hơn bài 3; chỉ có link file, không nội dung) |
