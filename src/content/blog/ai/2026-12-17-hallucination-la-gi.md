---
title: 'Hallucination là gì? Vì sao AI hay bịa và cách giảm'
seoTitle: 'Hallucination là gì? Vì sao AI bịa và cách giảm'
description: 'Tìm hiểu hallucination là gì, các góc nhìn về nguyên nhân, những rủi ro đi kèm và các hướng giảm trong bài viết này.'
pubDatetime: 2026-12-17T01:30:00.000Z
category: AI
tags: ['llm', 'rag', 'ai-agent']
draft: false
featured: false
author: nguyennlt
ogImage: /images/blog/hallucination-la-gi/hal-vi-sao-doan.webp
lang: vi
---

> **Trả lời nhanh:** Hallucination là những phát biểu nghe hợp lý nhưng sai do mô hình ngôn ngữ tạo ra.
> - **Vì sao AI hay bịa?** Nghiên cứu của OpenAI lập luận rằng mô hình ngôn ngữ bị hallucination vì quy trình huấn luyện và đánh giá chuẩn thưởng cho việc đoán hơn là thừa nhận không chắc chắn.
> - **Mô hình lớn hơn có hết bịa không?** Chưa, vì hallucination vẫn là thách thức nền tảng với mọi mô hình ngôn ngữ lớn.
> - **Làm sao giảm tình trạng này?** Khi cho model truy cập nguồn dữ liệu cụ thể, grounding neo đầu ra vào dữ liệu đó và giảm khả năng bịa nội dung; ngoài ra, cho phép Claude nói 'Tôi không biết', tức cho phép rõ ràng Claude thừa nhận không chắc chắn, có thể giảm mạnh thông tin sai.

Bài viết này giúp bạn hiểu hallucination là gì, vì sao AI hay đoán thay vì nhận không biết, rủi ro đi kèm và cách giảm.

## Hallucination là gì?

[OpenAI dùng từ hallucination](https://openai.com/index/why-language-models-hallucinate/) để chỉ những trường hợp model tự tin đưa ra một câu trả lời không đúng sự thật. Nói gọn hơn, đây là những phát biểu nghe hợp lý nhưng sai do mô hình ngôn ngữ tạo ra.

Trong tài liệu của mình, [Google Cloud định nghĩa AI hallucination](https://cloud.google.com/discover/what-are-ai-hallucinations) là kết quả sai hoặc gây hiểu lầm do model AI tạo ra. Còn [NIST gọi hiện tượng này là confabulation](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf). Thuật ngữ đó chỉ việc tạo ra nội dung sai hoặc lỗi nhưng được nói tự tin, có thể khiến người dùng bị dẫn dắt sai hoặc bị lừa.

Khái niệm confabulation cũng bao gồm đầu ra lệch khỏi prompt hoặc đầu vào khác. Nó còn gồm cả trường hợp đầu ra mâu thuẫn với các phát biểu đã tạo trước đó trong cùng ngữ cảnh.

## Hallucination trông như thế nào trong thực tế?

Ngay cả những mô hình ngôn ngữ tiên tiến nhất như Claude [đôi khi cũng tạo ra văn bản sai sự thật](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations) hoặc không khớp với ngữ cảnh được đưa.

Chẳng hạn, một chatbot phổ biến từng được hỏi tên luận án tiến sĩ của Adam Tauman Kalai. Chatbot này tự tin đưa ra 3 câu trả lời khác nhau, nhưng không câu nào đúng.

Các ví dụ cụ thể:

- **Bịa đường link không tồn tại:** Hallucination có thể đến mức bịa ra đường link tới những trang web chưa từng tồn tại.
- **Tóm tắt sai bài gốc:** Model tóm tắt tin tức có thể đưa vào bản tóm tắt những chi tiết không có trong bài gốc, hoặc bịa hoàn toàn thông tin.

## Vì sao AI hay đoán thay vì nhận không biết?

Nghiên cứu của OpenAI lập luận rằng mô hình ngôn ngữ bị hallucination vì quy trình huấn luyện và đánh giá chuẩn thưởng cho việc đoán hơn là thừa nhận không chắc chắn.

![Sơ đồ vẽ tay: tờ bài thi bên trái ghi câu hỏi Ngày sinh của X?, ba mũi tên xanh tỏa sang ba khối: khối xanh lá Đúng có dấu tích ghi +1 điểm, khối đào Sai có dấu X đỏ ghi 0 điểm, khối vàng Tôi không biết có dấu hỏi ghi 0 điểm; ô nét đứt dưới cùng có biển cảnh báo ghi Chỉ chấm độ chính xác thì đoán luôn có lợi.](/images/blog/hallucination-la-gi/hal-vi-sao-doan.webp)

_Khi bảng điểm chỉ tính độ chính xác, đoán bừa còn có cơ hội được điểm, nói Tôi không biết thì chắc chắn 0 điểm._

Bản thân các bài đánh giá không trực tiếp gây ra hallucination. Tuy nhiên, phần lớn [các bài đánh giá đo hiệu năng model](https://openai.com/index/why-language-models-hallucinate/) theo cách khuyến khích đoán thay vì trung thực về sự không chắc chắn. Khi model chỉ được chấm theo độ chính xác, tức tỷ lệ câu trả lời đúng hoàn toàn, nó được khuyến khích đoán thay vì nói 'Tôi không biết'.

Chẳng hạn, nếu model đoán 'ngày 10 tháng 9', nó có 1 trên 365 cơ hội đúng. Qua hàng nghìn câu hỏi kiểm tra, model hay đoán sẽ trông tốt hơn trên bảng điểm so với một model cẩn thận biết thừa nhận không chắc chắn.

Bạn có thể hình dung tình huống giả định này giống như đi thi trắc nghiệm mà câu sai không bị trừ điểm.

Phần lớn bảng điểm xếp hạng model theo độ chính xác, nhưng trả lời sai tệ hơn từ chối trả lời.

Chẳng hạn, xét về độ chính xác, model cũ `o4-mini` của OpenAI nhỉnh hơn một chút nhưng tỷ lệ lỗi, tức tỷ lệ hallucination, cao hơn đáng kể. Tóm lại, đoán có chiến lược khi không chắc làm tăng độ chính xác nhưng cũng làm tăng lỗi và hallucination.

## Hallucination đến từ đâu trong lúc huấn luyện?

Mô hình ngôn ngữ học trước hết qua pretraining, tức quá trình dự đoán từ tiếp theo trên lượng văn bản khổng lồ. Khác với bài toán học máy truyền thống, quá trình này không có nhãn đúng hay sai gắn với từng phát biểu.

![Sơ đồ vẽ tay: khối xanh dương đậm Dự đoán từ tiếp theo có bánh răng, tách hai nhánh; nhánh trái khối xanh lá Có quy luật với ví dụ Chính tả, dấu ngoặc và dấu tích Sai ít dần khi model lớn hơn; nhánh phải khối đào Dữ kiện ngẫu nhiên, hiếm gặp với bánh sinh nhật, con mèo, ví dụ Ngày sinh thú cưng và dấu X đỏ Dễ bịa.](/images/blog/hallucination-la-gi/hal-du-doan-tu.webp)

_Dự đoán từ tiếp theo học tốt những gì có quy luật, còn dữ kiện tùy ý, ít gặp thì dễ bị bịa._

Nói theo ngôn ngữ kỹ thuật, confabulation là hệ quả tự nhiên của cách thiết kế mô hình tạo sinh. Chúng tạo đầu ra xấp xỉ phân phối thống kê của dữ liệu huấn luyện, ví dụ LLM dự đoán token hay từ tiếp theo trong câu.

Chính tả và dấu ngoặc đi theo mẫu nhất quán nên lỗi ở đó biến mất khi mở rộng quy mô. Còn những dữ kiện tùy ý, ít xuất hiện như ngày sinh của một con thú cưng thì không thể dự đoán chỉ dựa vào mẫu nên dẫn tới hallucination.

Theo [Google Cloud, lỗi này có thể xuất phát](https://cloud.google.com/discover/what-are-ai-hallucinations) từ dữ liệu huấn luyện không đủ, giả định sai của model hoặc thiên lệch trong dữ liệu huấn luyện. Nếu dữ liệu huấn luyện thiếu, thiên lệch hoặc có lỗi, model có thể học sai mẫu, dẫn tới dự đoán sai hoặc hallucination. Ngoài ra, một yếu tố khác có thể góp phần là thiếu grounding phù hợp.

## Những hiểu lầm thường gặp về hallucination

Khi đọc tin về các phiên bản AI mới, bạn dễ gặp vài suy nghĩ chưa chuẩn về lỗi này:

- **Model mạnh sẽ đúng 100%:** Độ chính xác sẽ không bao giờ đạt 100%. Dù model lớn cỡ nào, khả năng tìm kiếm và suy luận ra sao, vẫn có những câu hỏi thực tế vốn không thể trả lời.
- **Model không thể từ chối khi không chắc:** Thực tế, mô hình ngôn ngữ có thể từ chối trả lời khi không chắc.
- **Model lớn luôn biết giới hạn tốt hơn:** Thực tế, một model nhỏ có thể dễ biết giới hạn của mình hơn.
- **Chỉ cần thêm một bài kiểm tra hallucination là đủ:** Một bài hallucination eval tốt có ít tác dụng khi đặt cạnh hàng trăm bài đánh giá theo độ chính xác truyền thống. Những bài đánh giá truyền thống đó vốn phạt sự khiêm tốn và thưởng việc đoán.

## Rủi ro khi tin câu trả lời tự tin của AI

Hiện tượng này đặc biệt đáng chú ý với prompt mở đòi câu trả lời dài và với lĩnh vực đòi hỏi nhiều ngữ cảnh hoặc chuyên môn.

Theo NIST, [rủi ro từ confabulation có thể phát sinh](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf) khi người dùng tin nội dung sai, thường do giọng trả lời tự tin, từ đó dẫn đến việc họ hành động theo hoặc lan truyền thông tin sai đó.

Đầu ra của AI tạo sinh có thể kèm lập luận hoặc trích dẫn bịa ra nhằm biện minh cho câu trả lời. Điều này có thể tiếp tục dẫn dắt sai, khiến con người tin đầu ra của hệ thống một cách không phù hợp. Chẳng hạn, LLM đôi khi đưa ra các bước lập luận cho câu trả lời ngay cả khi bản thân câu trả lời sai.

Lần gần nhất dùng AI tra cứu việc quan trọng, bạn có thử kiểm tra chéo đường link hay nguồn trích dẫn thay vì tin ngay giọng văn trôi chảy đó chưa?

## Cách giảm hallucination

Phần dưới đây đi qua lần lượt từng nhóm: cách chấm điểm đánh giá, grounding và RAG, cùng kỹ thuật prompt và đầu ra.

![Sơ đồ vẽ tay: người que ở giữa cầm checklist, bốn khối pastel xung quanh có mũi tên chỉ vào: khối vàng Cho phép nói Tôi không biết có dấu hỏi, khối xanh lá Trích nguyên văn trước có dấu ngoặc kép, khối xanh dương Grounding vào nguồn có mỏ neo trên tờ tài liệu, khối đào Chạy nhiều lần, so kết quả có ba tờ giấy; ô nét đứt dưới cùng ghi Không tìm được trích dẫn thì rút lại.](/images/blog/hallucination-la-gi/hal-cach-giam.webp)

_Bốn cách giảm hallucination: cho phép nói không biết, trích nguyên văn, grounding vào nguồn và chạy nhiều lần để so._

### Cách chấm điểm đánh giá

Để cải thiện từ gốc đánh giá, OpenAI đề xuất phạt lỗi tự tin nặng hơn phạt sự không chắc chắn. Đồng thời, bài chấm cho điểm một phần khi model thể hiện sự không chắc chắn phù hợp. Các bài đánh giá dựa trên độ chính xác đang dùng rộng rãi cần được cập nhật để cách chấm không khuyến khích đoán.

### Grounding và RAG

Trong AI tạo sinh, [grounding là khả năng nối đầu ra](https://cloud.google.com/vertex-ai/generative-ai/docs/grounding/overview) của model với nguồn thông tin kiểm chứng được. Khi model được truy cập nguồn dữ liệu cụ thể, grounding neo đầu ra vào dữ liệu đó và giảm khả năng bịa nội dung.

Grounding giúp kiểm tra lại được nhờ cung cấp grounding support, tức các link tới nguồn. Một hướng triển khai là dùng retrieval-augmented generation (RAG) để nối model với dữ liệu website hoặc các bộ tài liệu của bạn được lưu trong agent search.

Để đi sâu vào cách tổ chức dữ liệu cho mô hình tra cứu, bạn có thể xem thêm bài [RAG là gì](/ai/rag-la-gi) và bài [Embedding là gì](/ai/embedding-la-gi).

### Prompt và đầu ra

Trong tài liệu hướng dẫn của Anthropic, việc [cho phép Claude nói 'Tôi không biết'](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations), tức cho phép rõ ràng Claude thừa nhận không chắc chắn, có thể giảm mạnh thông tin sai.

Ngoài ra, tài liệu này liệt kê các kỹ thuật kiểm soát bằng prompt và kiểm tra đầu ra:

- **Chỉ dùng tài liệu được cung cấp:** Hướng dẫn rõ để Claude chỉ dùng thông tin trong tài liệu được cung cấp, không dùng kiến thức chung của nó.
- **Trích nguyên văn trước:** Với tài liệu dài trên 20.000 token, yêu cầu Claude trích nguyên văn trước rồi mới làm nhiệm vụ giúp câu trả lời bám vào văn bản thật và giảm hallucination.
- **Trích nguồn từng nhận định:** Yêu cầu Claude trích dẫn câu và nguồn cho từng nhận định giúp câu trả lời của Claude kiểm tra lại được.
- **Tìm câu trích rồi rút lại nếu thiếu:** Có thể cho Claude kiểm từng nhận định bằng cách tìm câu trích hỗ trợ sau khi trả lời. Nếu không tìm được câu trích, Claude phải rút lại nhận định đó.
- **Chạy nhiều lần để so đầu ra:** Chạy cùng một prompt nhiều lần rồi so các đầu ra. Đầu ra không nhất quán có thể là dấu hiệu hallucination.
- **Lặp tinh chỉnh qua prompt nối tiếp:** Dùng đầu ra của Claude làm đầu vào cho prompt tiếp theo, yêu cầu nó kiểm hoặc mở rộng các phát biểu trước đó. Cách này có thể bắt và sửa chỗ không nhất quán.

### Bảng tóm tắt các cách giảm hallucination

| Cách giảm | Cách thực hiện | Kết quả ghi nhận |
|---|---|---|
| Sửa cách chấm đánh giá | Phạt lỗi tự tin nặng hơn phạt sự không chắc chắn và cho điểm một phần khi thể hiện sự không chắc chắn phù hợp | Các bài đánh giá theo độ chính xác dùng rộng rãi cần được cập nhật để cách chấm không khuyến khích đoán |
| Dùng grounding với dữ liệu | Nối đầu ra của model với nguồn thông tin kiểm chứng được | Khi model được truy cập nguồn dữ liệu cụ thể, grounding neo đầu ra vào dữ liệu đó và giảm khả năng bịa nội dung; đồng thời cung cấp link nguồn để kiểm tra lại |
| Grounding bằng RAG | Dùng RAG nối model với dữ liệu website hoặc các bộ tài liệu được lưu trong agent search | Neo đầu ra vào tập dữ liệu cụ thể của bạn |
| Cho phép nói 'Tôi không biết' | Cho phép rõ ràng việc thừa nhận không chắc chắn | Có thể giảm mạnh thông tin sai |
| Chỉ dùng tài liệu được cấp | Hướng dẫn rõ Claude chỉ dùng thông tin trong tài liệu được cung cấp, không dùng kiến thức chung của nó | Giới hạn nguồn dùng trong tài liệu được cung cấp |
| Trích nguyên văn trước | Với tài liệu dài trên 20.000 token, yêu cầu Claude trích nguyên văn trước khi làm nhiệm vụ | Câu trả lời bám vào văn bản thật và giảm hallucination |
| Trích câu và nguồn từng ý | Yêu cầu Claude trích dẫn câu và nguồn cho từng nhận định | Giúp câu trả lời kiểm tra lại được |
| Kiểm chứng và rút lại nhận định | Tìm câu trích hỗ trợ sau khi trả lời; không có thì rút lại | Rút lại những nhận định không có câu trích hỗ trợ |
| Chạy nhiều lần so đầu ra | Chạy cùng một prompt nhiều lần rồi đối chiếu các đầu ra | Nhận diện dấu hiệu hallucination qua chỗ không nhất quán |
| Lặp tinh chỉnh nối tiếp | Đưa đầu ra trước làm đầu vào cho prompt sau để kiểm hoặc mở rộng | Có thể bắt và sửa chỗ không nhất quán |

## Câu hỏi thường gặp

### Hallucination và confabulation có giống nhau không?

Theo NIST, hallucination (hoặc fabrication) là cách gọi thông tục của confabulation, chỉ việc tạo ra nội dung sai hoặc lỗi nhưng được nói tự tin. Tuy nhiên, confabulation còn gồm đầu ra lệch khỏi prompt hoặc đầu vào khác, hay mâu thuẫn với phát biểu trước đó trong cùng ngữ cảnh.

### Model trả lời sai và model từ chối trả lời khác nhau thế nào?

Trả lời sai tệ hơn từ chối trả lời, và mô hình ngôn ngữ có thể từ chối trả lời khi không chắc.

### Vì sao AI viết đúng chính tả nhưng vẫn bịa dữ kiện đời thường?

Chính tả và dấu ngoặc đi theo mẫu nhất quán nên lỗi ở đó biến mất khi mở rộng quy mô. Còn dữ kiện tùy ý, ít xuất hiện như ngày sinh thú cưng không thể dự đoán chỉ dựa vào mẫu nên dẫn tới hallucination.

## Kết luận

- Hallucination là khi mô hình ngôn ngữ tự tin đưa ra câu trả lời nghe hợp lý nhưng sai, và đầu ra có thể kèm lập luận hoặc trích dẫn bịa ra.
- Lỗi này gắn với việc học dự đoán từ tiếp theo không có nhãn đúng/sai và cách chấm điểm chuẩn thưởng cho việc đoán thay vì thừa nhận không chắc chắn.
- Mô hình ngôn ngữ có thể từ chối trả lời khi không chắc; cho phép Claude nói 'Tôi không biết', tức cho phép rõ ràng Claude thừa nhận không chắc chắn, có thể giảm mạnh thông tin sai, còn khi model được truy cập nguồn dữ liệu cụ thể, grounding neo đầu ra vào dữ liệu đó và giảm khả năng bịa nội dung.

Trước khi dùng kết quả của AI cho quyết định quan trọng, bạn đã có thói quen kiểm tra lại nguồn hoặc cho phép nó trả lời không biết chưa?

Nếu muốn tìm hiểu thêm về cách chuẩn bị ngữ cảnh cho AI, bạn đọc tiếp bài [Context engineering là gì](/ai/context-engineering-la-gi) hoặc xem bài [RAG vs fine tuning](/ai/rag-vs-fine-tuning).
