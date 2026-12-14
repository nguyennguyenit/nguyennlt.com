---
title: 'Embedding là gì? Vì sao biến văn bản thành vector lại tìm được theo nghĩa'
seoTitle: 'Embedding là gì? Cách hoạt động và vai trò trong RAG'
description: 'Giải thích khái niệm embedding, không gian vector, số chiều, các tác vụ ứng dụng, vector search và vai trò trong RAG.'
pubDatetime: 2026-12-14T04:00:00.000Z
category: AI
tags: ['llm', 'rag', 'vector-search', 'knowledge']
draft: false
featured: false
author: nguyennlt
ogImage: /images/blog/embedding-la-gi/emb-van-ban-thanh-vector.webp
lang: vi
---

> **Trả lời nhanh:** Embedding là biểu diễn vector ít chiều của dữ liệu bằng các số thực, thường dùng để nắm quan hệ ngữ nghĩa giữa các đối tượng.
> - **Vì sao tìm được theo nghĩa?** Embedding đặt các đối tượng tương tự gần nhau hơn, nên khoảng cách giữa 2 vector cho thấy mức liên quan.
> - **Embedding dùng để làm gì?** Các tác vụ gồm tìm kiếm, phân cụm, gợi ý và phân loại.
> - **Liên quan RAG thế nào?** Mô hình embedding chuyển dữ liệu thành biểu diễn số và lưu vào cơ sở dữ liệu vector (cho phép truy xuất dựa trên độ tương đồng ngữ nghĩa), còn câu hỏi của người dùng được chuyển thành vector và so khớp với cơ sở dữ liệu vector.
> - **Chi phí và tài nguyên ra sao?** Yêu cầu tạo embedding tính phí theo số token đầu vào, còn vector lớn thường tốn chi phí, bộ nhớ và dung lượng hơn.

Khi mới tìm hiểu về AI hay RAG, bạn dễ bị ngợp khi tài liệu nào cũng nhắc tới embedding và vector. Nhiều bài giải thích lại nhảy thẳng vào công thức toán hoặc mã nguồn, khiến người không có nền kỹ thuật rất khó theo.

Bài viết này giới thiệu khái niệm embedding và so sánh nó với cách mã hóa one-hot. Nội dung tiếp theo đi qua không gian embedding, số chiều, các tác vụ ứng dụng, vector search và RAG.

## Embedding là gì?

Theo tài liệu của Google for Developers, [embedding là biểu diễn ít chiều của dữ liệu nhiều chiều](https://developers.google.com/machine-learning/crash-course/embeddings/embedding-space), thường dùng để nắm quan hệ ngữ nghĩa giữa các đối tượng. Nói gọn hơn, một embedding là biểu diễn vector của dữ liệu trong không gian embedding.

![Sơ đồ: 3 ô con chó, con mèo, xe hơi đi qua khối Mô hình embedding có bánh răng thành 3 dãy số; 2 dãy của chó và mèo nằm trong khung nét đứt ghi gần nhau, dãy của xe hơi ghi khác xa.](/images/blog/embedding-la-gi/emb-van-ban-thanh-vector.webp)

_Mô hình embedding đổi chữ thành dãy số; các con số trong hình chỉ để minh họa, khái niệm giống nhau cho ra dãy số gần nhau._

Cụ thể hơn, [embedding là một vector gồm danh sách các số thực](https://platform.openai.com/docs/guides/embeddings), trong đó khoảng cách giữa 2 vector đo mức liên quan. Khoảng cách nhỏ cho thấy mức liên quan cao, còn khoảng cách lớn cho thấy mức liên quan thấp.

Riêng với văn bản, text embedding của OpenAI đo mức liên quan giữa các chuỗi văn bản.

## Vì sao cần embedding thay cho mã hóa one-hot?

Để hiểu vì sao cần embedding, mình thử đặt nó cạnh mã hóa one-hot. [Mã hóa one-hot tạo ra vector đầu vào lớn](https://developers.google.com/machine-learning/crash-course/embeddings), dẫn tới số trọng số khổng lồ trong mạng nơ-ron. Hệ quả là mô hình cần nhiều dữ liệu, tính toán và bộ nhớ hơn.

Bên cạnh đó, vector one-hot còn thiếu quan hệ có nghĩa và không thể hiện được độ tương đồng ngữ nghĩa. Trong ví dụ của Google for Developers, hot dog giống shawarma hơn là giống salad, nhưng vector one-hot không thể hiện được điều đó.

Embedding giải quyết bài toán này bằng biểu diễn vector dày đặc, nắm được quan hệ ngữ nghĩa và giảm số chiều dữ liệu. Nhờ vậy, mô hình học máy hoạt động hiệu quả hơn.

| Tiêu chí | Mã hóa one-hot | Embedding |
|---|---|---|
| Kích thước vector | Tạo vector đầu vào lớn, nhiều trọng số trong mạng nơ-ron | Vector dày đặc, giảm số chiều dữ liệu |
| Chi phí tài nguyên | Cần nhiều dữ liệu, tính toán và bộ nhớ hơn | Giúp mô hình học máy hiệu quả hơn |
| Quan hệ ngữ nghĩa | Thiếu quan hệ có nghĩa, không thể hiện độ tương đồng ngữ nghĩa | Nắm được quan hệ ngữ nghĩa giữa các đối tượng |

## Không gian embedding và khoảng cách hoạt động thế nào?

Trong không gian embedding, các đối tượng tương tự được đặt gần nhau hơn. Khoảng cách giữa 2 đối tượng có thể tính bằng toán và hiểu như thước đo độ tương đồng tương đối giữa chúng.

![Hệ trục vẽ tay: hot dog và shawarma nằm sát nhau trong vòng nét đứt ghi gần = giống nhau, salad và apple strudel ở xa, nối bằng mũi tên đỏ ghi xa = khác nhau.](/images/blog/embedding-la-gi/emb-khong-gian.webp)

_Minh họa không gian embedding phỏng theo ví dụ món ăn của Google: món giống nhau nằm gần nhau._

Bạn có thể hình dung như một sơ đồ chỗ ngồi: món hot dog ngồi cạnh shawarma, còn salad ngồi ở bàn xa hơn. Đây chỉ là hình ảnh cho dễ nhớ quan hệ gần xa, không phải mô tả chính xác không gian nhiều chiều.

Vậy làm sao mô hình biết từ nào nên xếp gần từ nào? Các mô hình học dự đoán ngữ cảnh của từ giả định rằng những từ xuất hiện trong ngữ cảnh tương tự sẽ liên quan về nghĩa.

### Yếu tố nhiệm vụ và khái niệm static embedding

Embedding thường gắn với một nhiệm vụ cụ thể và khác nhau khi nhiệm vụ khác nhau. Khi mỗi từ chỉ có một vector embedding duy nhất, cách biểu diễn đó gọi là static embedding.

Các static embedding như word2vec dùng một điểm duy nhất để biểu diễn mọi nghĩa của một từ. Cách biểu diễn một điểm này có thể là hạn chế trong một số trường hợp.

## Embedding có bao nhiêu chiều?

Một embedding biểu diễn mỗi đối tượng trong không gian n chiều bằng n số thực. Các giá trị này thường nằm trong khoảng từ -1 tới 1 hoặc từ 0 tới 1.

Với word embedding, số chiều d thường là 256, 512 hoặc 1024.

Ở nhóm mô hình của OpenAI, vector embedding mặc định dài 1536 với text-embedding-3-small và 3072 với text-embedding-3-large. Có thể giảm số chiều embedding mà không mất khả năng biểu diễn khái niệm bằng tham số dimensions.

### Kích thước embedding và chi phí vận hành

Embedding lớn hơn, chẳng hạn khi lưu trong vector store để truy xuất, thường tốn chi phí, tính toán, bộ nhớ và dung lượng hơn embedding nhỏ. Bên cạnh đó, yêu cầu tạo embedding được tính phí theo số token đầu vào.

## Embedding dùng để làm gì?

Tài liệu của OpenAI liệt kê các tác vụ gồm:

- **Tìm kiếm:** Kết quả được xếp hạng theo mức liên quan với chuỗi truy vấn.
- **Phân cụm:** Các chuỗi văn bản được nhóm lại theo độ tương đồng.
- **Gợi ý:** Hệ thống đề xuất các mục có chuỗi văn bản liên quan.
- **Phân loại:** Chuỗi văn bản được gán vào nhãn giống nhất.

Để lấy tài liệu liên quan nhất, một ví dụ của OpenAI dùng cosine similarity giữa vector của truy vấn và từng tài liệu rồi trả về tài liệu điểm cao nhất.

## Embedding trong RAG và vector search hoạt động ra sao?

Nếu bạn đang tìm hiểu để xây hệ thống hỏi đáp tài liệu nội bộ, đây là phần nối embedding với tìm kiếm và RAG.

### Vector search và tìm kiếm kết hợp

Theo tài liệu của Microsoft Learn, [vector search là cách truy xuất thông tin hỗ trợ lập chỉ mục và truy vấn trên biểu diễn số của nội dung](https://learn.microsoft.com/en-us/azure/search/vector-search-overview). Ví dụ, "dog" và "canine" giống nhau về khái niệm nhưng khác nhau về mặt ngôn ngữ.

![Người que gõ cún con; nhánh Tìm theo từ khóa dẫn tới tài liệu chó con bị dấu X Không khớp chữ, nhánh Tìm theo nghĩa (vector) dẫn tới cùng tài liệu với dấu tích Vẫn tìm thấy.](/images/blog/embedding-la-gi/emb-tim-theo-nghia.webp)

_Tìm theo từ khóa cần khớp chữ, tìm theo vector vẫn thấy tài liệu cùng nghĩa dù khác chữ (ví dụ minh họa)._

Một ví dụ khác trong tài liệu là nội dung đa ngôn ngữ, chẳng hạn "dog" tiếng Anh và "hund" tiếng Đức. Chạy song song vector search và tìm theo từ khóa rồi gộp thành kết quả hybrid thường cho kết quả tốt hơn dùng riêng từng cách.

### Vai trò của embedding trong RAG

Trong quy trình RAG, [mô hình embedding chuyển dữ liệu thành biểu diễn số và lưu vào cơ sở dữ liệu vector](https://aws.amazon.com/what-is/retrieval-augmented-generation/). Theo Google Cloud, [cơ sở dữ liệu vector lưu tài liệu dưới dạng embedding trong không gian nhiều chiều](https://cloud.google.com/use-cases/retrieval-augmented-generation), cho phép truy xuất nhanh và chính xác dựa trên độ tương đồng ngữ nghĩa.

Khi người dùng đặt câu hỏi, hệ thống chuyển câu hỏi đó thành vector rồi so khớp với cơ sở dữ liệu vector. Để thông tin truy xuất luôn mới, cần cập nhật tài liệu và cập nhật biểu diễn embedding của tài liệu theo cách bất đồng bộ.

## Câu hỏi thường gặp

### Một bộ embedding có dùng chung cho mọi nhiệm vụ được không?

Không hẳn, vì embedding thường gắn với một nhiệm vụ cụ thể và khác nhau khi nhiệm vụ khác nhau.

### Có giảm số chiều của vector embedding để tiết kiệm tài nguyên được không?

Có thể giảm số chiều embedding mà không mất khả năng biểu diễn khái niệm bằng tham số dimensions. Việc này liên quan trực tiếp đến chi phí vì embedding lớn hơn thường tốn chi phí, tính toán, bộ nhớ và dung lượng hơn embedding nhỏ.

### Chỉ dùng vector search có tốt hơn tìm theo từ khóa không?

Chạy song song vector search và tìm theo từ khóa rồi gộp kết quả hybrid thường cho kết quả tốt hơn dùng riêng từng cách.

### Khi tài liệu gốc thay đổi, có cần tạo lại embedding không?

Để thông tin truy xuất luôn mới, cần cập nhật tài liệu và cập nhật biểu diễn embedding của tài liệu theo cách bất đồng bộ.

## Kết luận

- **Embedding là gì:** Là biểu diễn vector ít chiều của dữ liệu nhiều chiều, thường dùng để nắm quan hệ ngữ nghĩa.
- **Vì sao tìm được theo nghĩa:** Các đối tượng tương tự nằm gần nhau hơn trong không gian embedding, nên khoảng cách vector đo được mức liên quan.
- **Vector search và hybrid:** Vector search hỗ trợ lập chỉ mục và truy vấn trên biểu diễn số của nội dung, và chạy song song với tìm theo từ khóa rồi gộp kết quả thường cho kết quả tốt hơn dùng riêng từng cách.
- **Vai trò trong RAG:** Dữ liệu và câu hỏi đều được chuyển thành vector để so khớp trong cơ sở dữ liệu vector.

Trước khi bắt tay thử nghiệm, bạn có thể tự hỏi xem dữ liệu của mình có hay dùng từ đồng nghĩa hay đa ngôn ngữ không? Nếu tài liệu gốc thường xuyên thay đổi, bạn đã có cách cập nhật lại phần dữ liệu đó chưa?

Hiểu embedding mới là bước đầu khi xây hệ thống AI đọc tài liệu. Nếu bạn muốn biết vector search đã đủ cho hệ thống tự chủ hay còn thiếu mảnh ghép nào, mời bạn đọc tiếp bài [RAG có đủ cho AI Agent không](/ai/rag-co-du-cho-ai-agent). Còn nếu bạn quan tâm đến chủ đề tổ chức thông tin đưa vào mô hình, mời bạn xem thêm bài [Context engineering là gì](/ai/context-engineering-la-gi).
