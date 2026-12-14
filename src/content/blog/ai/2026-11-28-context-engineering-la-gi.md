---
title: 'Context engineering là gì? Khác prompt engineering ở đâu và việc bạn làm được ngay'
seoTitle: 'Context engineering là gì? Khác prompt engineering ở đâu'
description: 'Context engineering là việc chọn đúng thông tin đưa cho AI ở mỗi lượt. Bài giải thích nó khác prompt engineering ở đâu, context rot là gì, việc làm được ngay.'
pubDatetime: 2026-11-28T00:00:00.000Z
category: AI
tags: ['context engineering', 'prompt engineering', 'AI Agent', 'context window']
draft: false
featured: false
author: nguyennlt
ogImage: /images/blog/context-engineering-la-gi/ce-mo-hinh-thay-gi.webp
lang: vi
---

> **Trả lời nhanh:** Context engineering là việc chọn và sắp xếp những thông tin AI được nhìn thấy ở mỗi lượt trả lời, sao cho nó có đủ thứ cần để làm đúng việc mà không bị ngợp.
> - **Khác prompt engineering ở đâu?** Prompt engineering lo viết câu lệnh cho hay. Context engineering lo toàn bộ những gì AI thấy: hướng dẫn nền, tài liệu, công cụ, lịch sử trò chuyện.
> - **Đưa càng nhiều thông tin càng tốt?** Không. Ngữ cảnh càng dài thì AI nhớ đúng càng kém, hiện tượng này có tên là context rot.
> - **Có cần biết code không?** Không. Phần dành cho kỹ sư là dựng hệ thống, còn việc chọn gì đưa cho AI thì ai dùng ChatGPT hay Claude cũng làm được.
> - **Nên làm gì trước?** Gom thông tin nền về công việc của bạn vào một chỗ, chỉ đưa phần liên quan tới việc đang làm, mở cuộc trò chuyện mới khi cuộc cũ đã quá dài.

Bạn đã học cách viết prompt, đã thử "hãy đóng vai chuyên gia", vậy mà AI vẫn trả về một bài nghe như viết cho ai cũng được. Phản xạ quen thuộc là ngồi sửa câu lệnh thêm lần nữa.

Đọc xong bạn biết context engineering từ đâu ra, khác prompt engineering chỗ nào, vì sao nhồi nhiều tài liệu lại làm AI dở đi. Cuối bài là mấy việc làm được ngay hôm nay mà không cần viết dòng code nào.

## Context engineering là gì và thuật ngữ này từ đâu ra?

Context engineering (hay được gọi là kỹ thuật ngữ cảnh) là việc chọn và duy trì đúng lượng thông tin AI cần thấy ở mỗi lượt, tính cả những thứ nằm ngoài câu lệnh bạn gõ.

![Sơ đồ sketchnote vẽ tay: một khung nét đứt lớn ghi Mô hình thấy ở mỗi lượt, bên trong có năm thẻ pastel gồm System prompt, Công cụ, Dữ liệu ngoài, Lịch sử tin nhắn và Câu lệnh bạn gõ. Thẻ Câu lệnh bạn gõ được tô đậm hơn kèm chú thích chỉ là một phần, cạnh đó là robot nhỏ cầm kính lúp.](/images/blog/context-engineering-la-gi/ce-mo-hinh-thay-gi.webp)

_Câu lệnh bạn gõ chỉ là một phần của những gì mô hình thấy ở mỗi lượt._

Trong bài viết ngày 29/9/2025 về [cách làm context engineering cho AI agent của Anthropic](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents), đây là tập hợp chiến lược để chọn lọc và duy trì bộ token tối ưu khi LLM chạy. Token là đơn vị chữ mà mô hình đọc. LLM là mô hình ngôn ngữ lớn đứng sau ChatGPT, Claude. Theo Anthropic, ngữ cảnh gồm cả system prompt (phần hướng dẫn nền đặt sẵn trước khi bạn gõ gì), công cụ, dữ liệu ngoài, lịch sử tin nhắn.

Toàn bộ phần đó nằm trong [context window, tức lượng token mô hình được nhìn thấy trong 1 lần gọi](/ai/memory-trong-ai-agent-context-window). Dùng tiếp hình mặt bàn làm việc ở bài đó, context engineering là việc chọn bày gì lên mặt bàn ở mỗi lượt. Hình này chỉ để nhớ ý "chỗ có hạn, phải chọn", không mô tả cách mô hình chạy bên trong.

Theo [bài tổng hợp của Simon Willison ngày 27/6/2025](https://simonwillison.net/2025/Jun/27/context-engineering/), khoảng ngày 18-19/6/2025, Tobi Lütke (CEO Shopify) nói thích từ "context engineering" hơn "prompt engineering". Ông mô tả nó là `"the art of providing all the context for the task to be plausibly solvable by the LLM"`, tức đưa đủ ngữ cảnh để việc đó giải được. Ngày 25/6/2025, Andrej Karpathy đồng tình: `"the delicate art and science of filling the context window with just the right information for the next step"`, tức lấp cửa sổ ngữ cảnh bằng đúng thông tin cho bước kế tiếp.

Giới công nghệ cứ vài tháng lại đổi tên một việc, lần này hiếm hoi cái tên mới dễ hiểu hơn cái cũ. Willison nhận xét "prompt engineering" đã bị hiểu thành "gõ gì đó vào chatbot". Nghĩa người ta tự suy ra từ "context engineering" gần với nghĩa gốc hơn nên từ này có thể trụ lại.

Để dễ hình dung, giả sử bạn có một shop nến thơm handmade bán online, tự làm hết phần nội dung (ví dụ giả định). Cần 5 caption Facebook cho đợt khuyến mãi cuối năm, bạn gõ: "viết cho mình 5 caption bán nến thơm". Câu lệnh không sai, nhưng AI không biết shop bán mùi gì, giá nào, khách là ai, giọng shop ra sao. Theo chữ `"plausibly solvable"` của Lütke, việc này chưa đủ dữ kiện để giải.

## Context engineering khác prompt engineering ở đâu?

Prompt engineering lo viết lệnh. Context engineering lo toàn bộ những gì mô hình thấy ở mỗi lượt. Cái sau không thay cái trước.

![Sơ đồ sketchnote hai cột có dấu cộng ở giữa. Cột trái Prompt engineering lo viết lệnh với câu hỏi Mình nên nói thế nào. Cột phải Context engineering lo toàn bộ những gì mô hình thấy với câu hỏi AI đang thấy gì, còn thiếu gì, thừa gì. Dải dưới cùng ghi Cái sau không thay cái trước.](/images/blog/context-engineering-la-gi/ce-lenh-va-ngu-canh.webp)

_Prompt engineering lo viết lệnh, context engineering lo toàn bộ những gì mô hình thấy; cái sau không thay cái trước._

[Anthropic gọi context engineering là bước tiến tự nhiên của prompt engineering](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents). Bảng dưới tóm lại chỗ khác nhau.

| | Prompt engineering | Context engineering |
|---|---|---|
| Lo cái gì | Câu lệnh bạn viết | Toàn bộ những gì mô hình thấy |
| Gồm những gì | Lời hướng dẫn | System prompt, công cụ, dữ liệu ngoài, lịch sử tin nhắn |
| Làm lúc nào | Lúc viết lệnh | Làm lại ở mỗi lượt |
| Câu hỏi tự đặt ra | "Mình nên nói thế nào?" | "AI đang thấy gì, còn thiếu gì, thừa gì?" |
| Với shop nến (giả định) | Sửa câu "viết 5 caption" cho kỹ hơn | Đưa mô tả 3 mùi nến, chân dung khách, 2 caption cũ, điều kiện khuyến mãi |

3 dòng đầu lấy từ Anthropic. Dòng câu hỏi là cách diễn đạt của mình, dòng cuối là ví dụ giả định.

Khi 5 caption đầu bị chung chung, bạn có 2 hướng sửa. Hướng prompt là trau chuốt câu lệnh, thêm vai, thêm yêu cầu. Hướng context là đưa mô tả 3 mùi nến đang bán, chân dung khách, 2 caption cũ shop ưng nhất, điều kiện khuyến mãi. Câu lệnh trau chuốt tới đâu thì AI vẫn không tự biết shop bán gì. Thứ thiếu là dữ kiện, không phải cách hành văn.

Nhiều người gom cả một bộ sưu tập câu "hãy đóng vai chuyên gia 20 năm kinh nghiệm". Chuyên gia nào cũng giỏi, chỉ tội không ai biết shop bán gì.

Chữ "làm lại ở mỗi lượt" rõ nhất với một AI agent (chương trình dùng mô hình để tự làm nhiều bước). Qua [mỗi bước trong vòng lặp của agent](/ai/agent-loop-la-gi), hệ thống lại phải quyết định cho mô hình thấy gì. Phần quản lý ngữ cảnh này nằm trong [lớp kỹ thuật bao quanh mô hình gọi là harness engineering](/ai/harness-engineering-la-gi).

## Context rot là gì? Vì sao nhồi nhiều thông tin thì AI lại trả lời dở hơn?

Context rot là hiện tượng ngữ cảnh càng dài thì mô hình nhớ đúng thông tin trong đó càng kém. Nó giảm từ từ chứ không gãy một phát.

Theo [mô tả của Anthropic về context rot](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents), mô hình có một "ngân sách chú ý" (attention budget) bị trừ dần theo mỗi token. Nói bằng lời thường, mỗi thứ bạn đưa thêm đều tiêu một chút sự chú ý của AI, kể cả khi thứ đó không liên quan.

Ngày 14/7/2025, Chroma công bố [báo cáo "Context Rot" thử trên 18 mô hình](https://www.trychroma.com/research/context-rot), có GPT-4.1, Claude 4, Gemini 2.5, Qwen3. Kết luận là mô hình không dùng ngữ cảnh đồng đều. Đầu vào càng dài thì kết quả càng thiếu ổn định, kể cả với việc đơn giản.

Nguyên tắc Anthropic rút ra là tìm `"the smallest possible set of high-signal tokens"`, tức bộ thông tin nhỏ nhất mà giàu tín hiệu nhất. Giống đi họp được phát tập tài liệu 80 trang ngay lúc bước vào phòng, ai cũng gật, không ai đọc tới trang 3.

Quay lại shop nến, giả sử chủ shop rút kinh nghiệm quá đà. Bảng giá, toàn bộ tin nhắn khách, kế hoạch cả năm đều dán vào một cuộc trò chuyện kéo từ sáng tới chiều. Cuối buổi, AI có thể viết caption bằng giọng khác hẳn giọng đã dặn từ sáng. Bàn có hạn, bày thêm một tờ là tờ khác bị đè.

Nói rõ phạm vi: Chroma đo trên mô hình, Anthropic viết cho người dựng agent. Bài không khẳng định mức độ rot trong ứng dụng ChatGPT hay Claude bạn dùng hằng ngày, chỉ nói cùng một cơ chế nền. Thiếu ngữ cảnh là hỏng, thừa cũng là hỏng. Vì vậy mới cần chữ "engineering".

## Context engineering làm thế nào? 4 nhóm cách làm

Các cách làm gom được vào 4 nhóm: ghi ra ngoài, chọn đúng phần cần, nén cho gọn, tách ra chỗ riêng.

![Sơ đồ sketchnote bốn thẻ pastel xếp lưới hai nhân hai: Ghi là lưu ra ngoài ngữ cảnh với icon cuốn sổ, Chọn là kéo đúng phần cần vào với icon kính lúp, Nén là tóm tắt và cắt bớt với icon kẹp ép, Tách là chia việc ra chỗ riêng với icon hai ô tách đôi.](/images/blog/context-engineering-la-gi/ce-bon-nhom-cach-lam.webp)

_Các cách làm context engineering gom được vào 4 nhóm: ghi, chọn, nén, tách._

Cách chia này lấy từ bài viết ngày 2/7/2025 về [context engineering cho agent của LangChain](https://www.langchain.com/blog/context-engineering-for-agents). 4 chữ nghe như bài tập thể dục buổi sáng, nhưng thuộc rồi thì khỏi cần nhớ tên kỹ thuật nào.

| Nhóm | Nghĩa là gì | Ví dụ từ nguồn | Với shop nến (giả định) |
|---|---|---|---|
| Ghi (write) | Lưu ra ngoài ngữ cảnh | Sổ nháp, bộ nhớ dài hạn | Một file "hồ sơ shop" |
| Chọn (select) | Kéo đúng phần cần vào | (nguồn không nêu ví dụ riêng) | Chỉ dán phần về đợt khuyến mãi |
| Nén (compress) | Tóm tắt, cắt bớt | Tóm tắt, cắt bớt | Nhờ AI tóm tắt rồi sang cuộc mới |
| Tách (isolate) | Chia việc ra chỗ riêng | Agent con, sandbox (môi trường chạy tách riêng) | Caption một cuộc, trả lời khách một cuộc |

3 cột đầu lấy từ LangChain, cột cuối là ví dụ giả định của mình.

Cho các việc dài hơi, [Anthropic nêu 3 kỹ thuật giữ ngữ cảnh](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents). Mình xếp chúng vào 4 nhóm trên cho dễ nhớ:

1. **Compaction (nhóm Nén):** tóm tắt cuộc trò chuyện sắp đầy rồi bắt đầu lại từ bản tóm tắt.
2. **Ghi chú có cấu trúc (nhóm Ghi):** ghi ra file như `NOTES.md`, cần mới đọc lại.
3. **Agent con (nhóm Tách):** làm việc trong một ngữ cảnh sạch, trả về bản tóm tắt khoảng 1.000-2.000 token. Cách chia việc này nối tiếp ở bài [điều phối nhiều agent cùng làm việc](/ai/multi-agent-orchestration-la-gi).

Ở nhóm Chọn, Anthropic nêu cách "lấy đúng lúc" (just-in-time). Thay vì nạp sẵn mọi thứ, hệ thống giữ "địa chỉ" như đường dẫn file, link, câu truy vấn, cần tới mới tải. Claude Code (công cụ lập trình của hãng) là ví dụ, có kết hợp nạp sẵn một phần qua file `CLAUDE.md`. Bài [RAG có đủ cho AI Agent không](/ai/rag-co-du-cho-ai-agent) nói kỹ hơn chuyện chọn đúng thông tin đưa vào ngữ cảnh.

Anthropic cũng nêu 3 lời khuyên cho phần đặt sẵn:

- **System prompt ở "độ cao vừa phải":** không cứng nhắc kiểu if-else, không mơ hồ chung chung. Bắt đầu tối giản, thêm dần theo lỗi thấy được.
- **Ví dụ mẫu:** vài ví dụ đa dạng, tiêu biểu thay cho một danh sách dài các luật ngoại lệ.
- **Công cụ:** gọn, rõ, không chồng chéo. Bộ công cụ phình to là lỗi phổ biến.

## Không biết code thì làm được gì ngay?

Bạn không dựng được agent con, nhưng 4 nhóm trên đều có phiên bản làm bằng tay ngay trong khung chat.

Các nguồn ở trên viết cho người dựng AI agent. Những việc dưới đây là cách mình diễn lại cùng ý đó cho người dùng chat thường, không phải hướng dẫn chính thức của Anthropic hay LangChain.

1. **Viết một file "hồ sơ ngữ cảnh" (nhóm Ghi):** một file ghi chú riêng gồm bán gì, cho ai, giọng thương hiệu, điều cấm kỵ. Dán vào đầu cuộc trò chuyện khi cần. Bắt đầu ngắn, thêm dần mỗi khi thấy AI sai một kiểu. Với shop nến giả định thì chỉ cần mấy dòng về 3 mùi nến, khách mua quà, giọng văn ấm áp.
2. **Đưa 2-3 ví dụ mẫu thay cho danh sách luật (nhóm Ghi):** chủ shop dán 2 caption cũ ưng nhất thay vì viết 15 gạch đầu dòng "không được".
3. **Chỉ dán phần liên quan (nhóm Chọn):** viết caption khuyến mãi thì chỉ đưa điều kiện khuyến mãi, 3 mùi đang bán. Bảng giá cả năm để ngoài.
4. **Cuộc trò chuyện dài thì tóm tắt rồi mở cuộc mới (nhóm Nén):** nhờ AI tóm tắt những gì đã chốt, chép bản tóm tắt sang cuộc mới. Compaction trong hệ thống agent làm đúng việc này.
5. **Mỗi việc một cuộc trò chuyện (nhóm Tách):** viết caption với trả lời tin nhắn khách là 2 việc, đừng làm chung một chỗ.
6. **Hỏi ngược lại AI trước khi giao việc:** hỏi "để làm tốt việc này bạn cần biết thêm gì về shop mình?". Đây là mẹo riêng của mình.

| Việc bạn làm | Thuộc nhóm nào | Hệ thống agent làm việc tương ứng thế nào |
|---|---|---|
| Giữ 1 file hồ sơ ngắn, thêm dần theo lỗi | Ghi (write) | Ghi chú có cấu trúc ra file ngoài, system prompt thêm dần |
| Dán 2-3 ví dụ mẫu ưng nhất | Ghi (write) | Dùng ví dụ tiêu biểu thay danh sách luật ngoại lệ |
| Chỉ dán tài liệu của đúng việc đang làm | Chọn (select) | Giữ bộ token nhỏ nhất giàu tín hiệu, tải đúng lúc |
| Nhờ tóm tắt ý đã chốt rồi mở cuộc mới | Nén (compress) | Compaction tóm tắt cuộc trò chuyện sắp đầy |
| Tách mỗi đầu việc ra 1 cuộc riêng | Tách (isolate) | Agent con làm trong ngữ cảnh sạch rồi trả về bản tóm tắt |

Những việc này không phải phép màu. Chúng giúp bạn khỏi sửa mãi một câu lệnh khi thứ thiếu thật ra là ngữ cảnh.

## Khi nào bạn chưa cần bận tâm tới context engineering?

Hỏi một câu ngắn, dùng một lần rồi thôi thì chưa cần. Chuyện này đáng lo khi việc lặp lại, kéo dài hoặc cần đúng giọng của riêng bạn.

- **Chưa cần khi:** câu hỏi vặt một lượt, việc không phụ thuộc thông tin riêng của bạn, bạn chưa dùng AI cho việc nào lặp lại.
- **Nên bắt đầu khi:** bạn phải giải thích lại cùng một thông tin nền nhiều lần, cuộc trò chuyện hay kéo dài rồi AI lạc đề, kết quả đúng nhưng không ra giọng của bạn.

Với shop nến, hỏi "nến thơm tiếng Anh là gì" thì cứ hỏi. Viết caption mỗi tuần thì file hồ sơ shop bắt đầu có lời.

Nguyên tắc ["bắt đầu tối giản, thêm dần theo lỗi thấy được" của Anthropic](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) cũng đúng cho người dùng. Đừng xây cả hệ thống hồ sơ trước khi có lỗi nào để sửa. Nếu thời gian soạn ngữ cảnh dài hơn thời gian tự làm thì bạn đang làm context engineering cho vui.

## Câu hỏi thường gặp

### Context engineering tiếng Việt gọi là gì?

Hay được gọi là kỹ thuật ngữ cảnh. Bài giữ từ tiếng Anh vì đó là từ bạn sẽ gặp khi tìm đọc thêm.

### Ai đặt ra thuật ngữ context engineering?

Các nguồn hiện không xác định ai dùng đầu tiên. Thuật ngữ được chú ý rộng từ tháng 6/2025, sau khi Tobi Lütke nói thích từ này hơn (khoảng 18-19/6/2025) rồi Andrej Karpathy đồng tình ngày 25/6/2025, theo [tổng hợp của Simon Willison](https://simonwillison.net/2025/Jun/27/context-engineering/).

### Prompt engineering có lỗi thời không?

Không. Anthropic gọi context engineering là bước tiến tự nhiên của prompt engineering. Viết lệnh vẫn là một phần việc.

### Context window lớn hơn thì có hết context rot không?

Các nguồn trong bài không nói vậy. Trong [báo cáo của Chroma](https://www.trychroma.com/research/context-rot) trên 18 mô hình, đầu vào càng dài thì kết quả càng thiếu ổn định. Chỗ rộng hơn không có nghĩa là nên lấp đầy.

### Compaction là gì?

Theo Anthropic, đó là kỹ thuật tóm tắt cuộc trò chuyện sắp đầy rồi bắt đầu lại từ bản tóm tắt.

### Agent con (sub-agent) giúp gì cho ngữ cảnh?

Nó làm một phần việc trong ngữ cảnh sạch rồi chỉ trả về bản tóm tắt khoảng 1.000-2.000 token. Nhờ vậy ngữ cảnh chính không bị lấp bởi chi tiết.

## Kết luận

- **Context engineering là gì:** chọn và duy trì đúng thông tin AI thấy ở mỗi lượt, không chỉ câu lệnh.
- **Với prompt engineering:** là bước tiếp theo, không thay thế.
- **Điều dễ quên:** nhiều hơn không phải tốt hơn, ngữ cảnh dài thì AI nhớ đúng kém đi.
- **Làm trước:** một file hồ sơ ngữ cảnh ngắn, chỉ đưa phần liên quan, cuộc trò chuyện dài thì tóm tắt rồi mở cuộc mới.

Bạn có thể tự hỏi 2 câu. Lần gần nhất AI trả lời dở, nó đang thiếu thông tin gì về việc của bạn? Trong cuộc trò chuyện dài nhất của bạn, có bao nhiêu phần AI thật sự cần?

Muốn biết thông tin cất ra ngoài mặt bàn được lưu thế nào giữa các phiên, bạn đọc tiếp bài [memory và context window trong AI Agent](/ai/memory-trong-ai-agent-context-window). Tò mò các lớp kỹ thuật khác bao quanh mô hình thì bài [harness engineering là gì](/ai/harness-engineering-la-gi) sẽ đi tiếp phần đó.
