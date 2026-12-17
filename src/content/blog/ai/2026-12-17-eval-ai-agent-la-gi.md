---
title: 'Eval AI Agent là gì? Cấu trúc, chỉ số và lộ trình xây bộ eval'
seoTitle: 'Eval AI Agent là gì? Cách chấm và xây bộ eval'
description: 'Tìm hiểu eval AI agent là gì, các thành phần trong một bài đánh giá, các nhóm grader, chỉ số pass@k, pass^k và lộ trình bắt đầu.'
pubDatetime: 2026-12-17T01:00:00.000Z
category: AI
tags: ['ai-agent', 'llm', 'harness-engineering']
draft: false
featured: false
author: nguyennlt
ogImage: /images/blog/eval-ai-agent-la-gi/eval-cau-truc.webp
lang: vi
---

> **Trả lời nhanh:** Eval cho AI agent là bài kiểm đưa đầu vào cho hệ thống rồi áp logic chấm điểm lên đầu ra để đo mức thành công.
> - **Lỗi ở agent diễn ra ra sao?** Agent dùng tool qua nhiều lượt, thay đổi trạng thái trong môi trường và tự điều chỉnh trong lúc chạy, nên lỗi có thể lan ra và cộng dồn.
> - **Chấm kết quả bằng cách nào?** Eval cho agent thường kết hợp 3 loại grader: dựa trên code, dựa trên model và con người.
> - **Đo độ ổn định bằng gì?** Đo xác suất đúng ít nhất một lần, hoặc xác suất mọi lần chạy đều đạt tùy theo mức nhất quán sản phẩm cần.
> - **Nên bắt đầu từ đâu?** Gom khoảng 20–50 tình huống đơn giản từ các lỗi thật và các lỗi do người dùng báo cáo.

Bạn dựng xong một con AI agent, chạy thử vài lần thấy kết quả khá trơn tru. Nhưng nếu sau đó bạn chỉnh prompt hay đổi công cụ gọi ngoài, làm sao biết hệ thống vẫn hoạt động đúng như trước hay đã trục trặc từ bước nào?

Bài viết này giới thiệu eval AI agent là gì, các thành phần của một bộ eval và các nhóm grader. Bạn cũng sẽ nắm được cách chấm theo loại agent, cách đo độ ổn định và lộ trình bắt đầu bộ eval đầu tiên.

## Eval AI agent là gì?

Eval là viết tắt của evaluation, tức là [một bài kiểm cho hệ thống AI](https://www.anthropic.com/research/demystifying-evals-for-ai-agents): đưa đầu vào cho AI, rồi áp logic chấm điểm lên đầu ra để đo mức thành công.

[AI tạo sinh có tính biến thiên](https://developers.openai.com/api/docs/guides/evaluation-best-practices): model đôi khi cho đầu ra khác nhau từ cùng một đầu vào, khiến cách kiểm thử phần mềm truyền thống không đủ.

## Đặc điểm khi eval AI agent

Agent dùng tool qua nhiều lượt, thay đổi trạng thái của môi trường và tự điều chỉnh trong lúc chạy. Khi một bước đầu bị lệch, lỗi có thể lan ra và cộng dồn qua các bước tiếp theo. Ngoài ra, dù là loại agent nào, hành vi của agent cũng thay đổi giữa các lần chạy, khiến kết quả eval khó diễn giải hơn vẻ ngoài. Nếu chưa rõ một agent chạy qua từng lượt ra sao, bạn có thể đọc trước bài [Agent Loop là gì](/ai/agent-loop-la-gi).

## Một bài eval cho agent gồm những thành phần nào?

Dưới đây là các khái niệm chính được giới thiệu trong phần này:

![Sơ đồ vẽ tay: bốn khối pastel nối bằng mũi tên xanh từ trái sang phải, khối vàng Task ghi đầu vào + tiêu chí đạt, khối xanh dương Trial có robot đang chạy ghi chạy nhiều lần, khối xanh lá Transcript có cuộn giấy ghi mọi bước, mọi lệnh gọi tool, khối đào Grader có kính lúp và dấu tích ghi chấm điểm; bên dưới ô nét đứt có biểu tượng cơ sở dữ liệu ghi Outcome: trạng thái cuối trong môi trường, mũi tên chỉ lên Grader.](/images/blog/eval-ai-agent-la-gi/eval-cau-truc.webp)

_Một eval cho agent: task được chạy thành nhiều trial, mỗi trial để lại transcript và outcome, grader chấm dựa trên đó._

- **Task:** còn gọi là problem hay test case, là một bài kiểm đơn lẻ có đầu vào và tiêu chí thành công xác định.
- **Trial:** mỗi lần thử một task là một trial. Vì đầu ra của model thay đổi giữa các lần chạy, người làm eval chạy nhiều trial để có kết quả ổn định hơn.
- **Grader:** là logic chấm một khía cạnh trong kết quả làm việc của agent. Một task có thể có nhiều grader, và mỗi grader chứa nhiều assertion (đôi khi gọi là check).
- **Transcript:** còn gọi là trace hay trajectory, là bản ghi đầy đủ của một trial. Bản ghi này gồm đầu ra, lệnh gọi tool, phần suy luận, kết quả trung gian và mọi tương tác khác.
- **Outcome:** là trạng thái cuối cùng trong môi trường khi trial kết thúc. Ví dụ, agent đặt vé máy bay có thể nói "Vé của bạn đã được đặt" ở cuối transcript. Thế nhưng outcome thật sự là việc trong cơ sở dữ liệu SQL của môi trường có tồn tại đặt chỗ hay không.
- **Evaluation harness:** là hạ tầng chạy eval từ đầu đến cuối.
- **Agent harness:** khi đánh giá "một agent", thực chất là đánh giá harness và model cùng làm việc với nhau.
- **Evaluation suite:** là tập hợp các task được thiết kế để đo những năng lực hoặc hành vi cụ thể.

Nhìn vào ví dụ trên, lời nói của agent ở cuối phiên có thể khác hẳn trạng thái thật bên dưới hệ thống. Bạn đã kiểm tra outcome thật trong cơ sở dữ liệu của agent mình chưa, hay mới chỉ đọc câu trả lời trên màn hình?

## Vì sao cần xây eval cho AI agent?

Eval theo cảm giác (vibe-based evals) là việc dùng cách nghĩ "có vẻ chạy được" làm chiến lược đánh giá, hoặc đợi tới khi ra mắt mới triển khai eval.

Không có eval, việc gỡ lỗi mang tính bị động: chờ người dùng phàn nàn, tái hiện bằng tay, sửa lỗi rồi hy vọng không có gì khác bị hỏng theo.

Vậy khi đã có eval, quá trình phát triển agent thay đổi ra sao?

- **Định nghĩa thành công rõ ràng:** giai đoạn đầu, eval buộc đội sản phẩm phải nói rõ thế nào là thành công với agent. Về sau, eval giúp giữ một mức chất lượng nhất quán.
- **Chuyển đổi model nhanh hơn:** khi model mạnh hơn ra mắt, đội không có eval phải mất nhiều tuần thử nghiệm. Trong khi đó, đội có eval có thể nhanh chóng xác định điểm mạnh của model, chỉnh prompt và nâng cấp trong vài ngày.
- **Theo dõi chỉ số vận hành:** khi đã có eval, bạn có thể theo dõi độ trễ, lượng token, chi phí mỗi task và tỷ lệ lỗi trên một bộ task cố định.

## Các loại grader và cách tính điểm cho một task

Eval cho agent thường kết hợp 3 loại grader: dựa trên code, dựa trên model và con người.

![Sơ đồ vẽ tay ba cột pastel: cột xanh lá Grader bằng code có bánh răng, dấu tích Kiểm tool, tham số và dấu X đỏ Dễ gãy với cách làm khác; cột vàng Grader bằng LLM có robot cầm bút chì, dấu tích Linh hoạt và dấu X đỏ Cần hiệu chỉnh với người; cột đào Người chấm có người que đeo kính, hai dấu tích Xác thực thêm và Hiệu chỉnh grader LLM; băng nét đứt dưới cùng ghi Ưu tiên code, cần thì LLM, người để kiểm lại.](/images/blog/eval-ai-agent-la-gi/eval-3-loai-grader.webp)

_3 loại grader cho agent: code, LLM và người chấm, mỗi loại có điểm mạnh và giới hạn riêng._

| Loại grader | Dùng để chấm gì | Điểm cần lưu ý |
|---|---|---|
| Dựa trên code | Kiểm việc gọi tool: tool nào được dùng và tham số ra sao. | Dễ gãy trước những biến thể hợp lệ không khớp đúng mẫu mong đợi. |
| Dựa trên model | Dùng khi cần hoặc để tăng tính linh hoạt. | Cần được hiệu chỉnh với người chấm để đạt độ chính xác. |
| Con người | Xác thực thêm kết quả và hiệu chỉnh grader dựa trên model. | Nên dùng chọn lọc, để xác thực thêm. |

Anthropic khuyến nghị dùng grader tất định khi có thể, dùng grader LLM khi cần hoặc để linh hoạt hơn, và dùng người chấm một cách chọn lọc để xác thực thêm.

Khi một task có nhiều grader, bạn có thể gom điểm theo 3 cách:

- **Chấm theo trọng số:** tổng điểm các grader phải đạt một ngưỡng nhất định.
- **Chấm nhị phân:** mọi grader đều phải đạt thì task mới qua.
- **Chấm kết hợp:** mỗi task cũng có thể được chấm theo dạng kết hợp (hybrid).

## Capability eval và regression eval khác nhau thế nào?

- **Capability eval:** hỏi "agent này làm tốt được gì?" và nên bắt đầu ở tỷ lệ đạt thấp, nhắm vào những task agent còn vất vả.
- **Regression eval:** hỏi "agent còn xử lý được mọi task trước đây không?" và nên có tỷ lệ đạt gần 100%.

Sau khi agent ra mắt và được tối ưu, các capability eval có tỷ lệ đạt cao có thể "tốt nghiệp" thành regression suite chạy liên tục để bắt mọi sự trôi lệch.

## Cách eval theo từng loại AI agent

Dưới đây là các ví dụ đánh giá cho từng nhóm agent và tác vụ:

- **Coding agent:** grader tất định hợp với coding agent vì phần mềm thường dễ đánh giá qua việc code có chạy không và test có qua không.
- **Agent hội thoại:** eval cho agent hội thoại thường cần một LLM thứ hai để đóng vai người dùng. Thành công của agent hội thoại có thể nhiều chiều: ticket đã được giải quyết chưa qua kiểm trạng thái. Bạn cũng kiểm xem phiên có xong trong dưới 10 lượt không qua ràng buộc transcript, và giọng điệu có hợp không qua rubric LLM.
- **Research agent:** kiểm groundedness xác minh nhận định có được nguồn đã truy xuất hỗ trợ. Cũng trong nhóm research agent, kiểm độ bao phủ xác định các dữ kiện chính một câu trả lời tốt phải có, còn kiểm chất lượng nguồn xác nhận nguồn được tham khảo là nguồn có thẩm quyền.
- **Computer use agent:** một phương pháp chấm là kiểm tra trạng thái phía backend đối với các tác vụ thay đổi dữ liệu, ví dụ xác nhận đơn hàng thật sự được đặt chứ không chỉ là trang xác nhận hiện ra.

Agent bạn đang xây thuộc nhóm nào trong 4 nhóm trên? Nếu chọn một chiều quan trọng nhất để kiểm tra ngay hôm nay, bạn sẽ đặt thước đo ở trạng thái backend, số lượt hội thoại hay bộ test chạy thật?

## Phân biệt pass@k và pass^k

Dù là loại agent nào, hành vi của agent cũng thay đổi giữa các lần chạy, khiến kết quả eval khó diễn giải hơn vẻ ngoài. Bảng dưới đây so sánh `pass@k` và `pass^k`:

![Sơ đồ vẽ tay hai khối: khối xanh lá pass@k có hai ô X đỏ và một ô dấu tích, ghi Chỉ cần 1 lần đúng và mũi tên lên k tăng, điểm tăng; khối xanh dương nhạt pass^k có ba ô dấu tích, ghi Phải đúng cả k lần và mũi tên xuống k tăng, điểm giảm; ô vàng nét đứt dưới cùng ghi 75% mỗi lần, 3 lần: khoảng 42%.](/images/blog/eval-ai-agent-la-gi/eval-pass-k.webp)

_pass@k chỉ cần một lần đúng trong k lần thử, pass^k đòi cả k lần đều đúng._

| Tiêu chí | `pass@k` | `pass^k` |
|---|---|---|
| Ý nghĩa đo lường | Đo khả năng agent có ít nhất một lời giải đúng trong `k` lần thử. | Đo xác suất cả `k` lần thử đều thành công. |
| Sản phẩm phù hợp | Công cụ chỉ cần một lần thành công. | Agent cần sự nhất quán. |

Nếu agent có tỷ lệ thành công mỗi lần thử là 75% và chạy 3 lần, xác suất qua cả 3 lần là `(0,75)³`, khoảng 42%. Con số khoảng 42% này cho thấy xác suất qua cả 3 lần thấp hơn nhiều so với tỷ lệ 75% từng lần.

Việc chọn `pass@k` hay `pass^k` tùy thuộc vào yêu cầu sản phẩm. Người dùng có chấp nhận bấm thử lại vài lần để lấy 1 phương án đúng, hay buộc phải đúng ngay ở mọi lần chạy?

## Lộ trình bắt đầu xây bộ eval đầu tiên

Dưới đây là lộ trình thực tế đi từ lúc chưa có gì tới khi duy trì ổn định.

### Thu thập bộ task ban đầu

Khởi đầu tốt trên thực tế là gom 20–50 task đơn giản lấy từ các lỗi thật. Chuyển các lỗi người dùng báo thành test case giúp bộ eval phản ánh cách dùng thực tế, còn ưu tiên theo mức ảnh hưởng tới người dùng giúp dồn công đúng chỗ. [Dữ liệu test nên gồm case điển hình, case biên và case đối kháng](https://developers.openai.com/api/docs/guides/evaluation-best-practices).

Khi viết từng task, có các điểm sau:

- **Tiêu chí rõ ràng:** một task tốt là task mà 2 chuyên gia trong lĩnh vực sẽ độc lập đưa ra cùng một kết luận đạt hay không đạt.
- **Kiểm tra bài kiểm hỏng:** với model tiên phong, tỷ lệ đạt 0% qua nhiều trial (0% `pass@100`) thường là dấu hiệu task bị hỏng chứ không phải agent kém, và là lúc kiểm lại đặc tả task và grader.
- **Lời giải tham chiếu:** với mỗi task, nên tạo một lời giải tham chiếu là một đầu ra chạy được và qua mọi grader.
- **Cân bằng 2 chiều:** cần kiểm cả trường hợp một hành vi nên xảy ra lẫn trường hợp không nên xảy ra, vì eval một chiều tạo ra tối ưu một chiều.

### Thiết kế harness và grader ít sai lệch

Opus 4.5 ban đầu đạt 42% trên CORE-Bench. Sau khi [sửa lỗi và dùng scaffold ít ràng buộc hơn](https://www.anthropic.com/research/demystifying-evals-for-ai-agents), điểm của Opus 4.5 tăng lên 95%.

Dưới đây là các điểm liên quan đến thiết kế harness và grader:

- **Cô lập môi trường sạch:** mỗi trial nên được cô lập bằng cách bắt đầu từ một môi trường sạch. Trạng thái dùng chung không cần thiết giữa các lần chạy như file còn sót, dữ liệu cache hay cạn tài nguyên có thể gây ra các lỗi có tương quan do hạ tầng chập chờn thay vì do hiệu năng của agent.
- **Chấm kết quả thay vì đường đi:** để không phạt sự sáng tạo một cách không cần thiết, thường nên chấm cái agent làm ra chứ không chấm con đường nó đi.
- **Chia điểm từng phần:** với task có nhiều phần, nên có điểm từng phần.
- **Chống ảo giác ở grader LLM:** hãy cho grader LLM một lối thoát, như hướng dẫn trả về "Unknown" khi không đủ thông tin. Ngoài ra, có thể tạo rubric rõ ràng cho từng chiều của task rồi chấm mỗi chiều bằng một LLM-as-judge riêng thay vì một judge chấm mọi chiều.
- **Chống gian lận:** agent không được dễ dàng "gian lận" eval.

### Duy trì và sử dụng bộ eval lâu dài

Chạy xong một đợt eval mới chỉ là phần khởi đầu. Không đọc transcript và điểm của nhiều trial thì không biết grader có hoạt động tốt không. Khi một task thất bại, chính transcript sẽ cho biết agent sai thật hay grader đã loại một lời giải hợp lệ.

Theo thời gian, một eval đạt 100% theo dõi được hồi quy nhưng không còn cho tín hiệu để cải thiện. Bộ eval là một tài sản sống, cần được chăm sóc liên tục và có người chịu trách nhiệm rõ ràng để còn hữu ích.

Khi đã quen nhịp, bạn có thể áp dụng eval-driven development: xây eval để định nghĩa năng lực dự kiến trước khi agent làm được. Sau đó, bạn lặp lại cho tới khi agent làm tốt. Bức tranh đầy đủ về agent gồm giám sát production, phản hồi người dùng, A/B test, đọc transcript thủ công và đánh giá có hệ thống bởi con người.

## Eval agent trong hệ sinh thái OpenAI

[Tài liệu hướng dẫn của OpenAI](https://developers.openai.com/api/docs/guides/agent-evals) nêu việc chuyển các lỗi thành test lặp lại được để phát hiện hồi quy khi đổi prompt, tool hay workflow.

Khi dùng Agents SDK, tính năng tracing ghi lại lệnh gọi model, lệnh gọi tool, guardrail và handoff. Nhìn vào trace, bạn có thể kiểm agent có gọi đúng tool, truyền đúng tham số, hay có xin phê duyệt trước khi hành động không.

Eval chọn tool kiểm agent có chọn đúng tool cần dùng không. Còn eval độ chính xác dữ liệu kiểm agent có gọi tool với đúng tham số không. Để biến các bước kiểm tra này thành bộ test lặp lại được, hướng dẫn thực hành gồm các điểm sau:

- Đặt check cho câu trả lời cuối và cho các hành động trung gian quan trọng như một lệnh gọi tool hay handoff.
- Chạy mỗi case trước và sau một thay đổi.
- [Dùng Promptfoo để thiết lập test case và assertion](https://developers.openai.com/api/docs/guides/agent-evals).

Một lưu ý quan trọng về công cụ cũ: [OpenAI Evals API và dashboard đã ngừng hoạt động ngày 30/11/2026](https://developers.openai.com/api/docs/guides/evals).

## Câu hỏi thường gặp

### Cần bao nhiêu task để bắt đầu xây bộ eval?

Thực tế 20–50 task đơn giản lấy từ các lỗi thật là một khởi đầu tốt.

### Khi nào nên chọn pass@k và khi nào chọn pass^k?

Chỉ số `pass@k` đo khả năng agent có ít nhất một lời giải đúng trong `k` lần thử, hợp với công cụ chỉ cần một lần thành công. Ngược lại, `pass^k` đo xác suất cả `k` lần thử đều thành công, hợp với agent cần sự nhất quán.

### Tỷ lệ đạt 0% qua nhiều lần chạy có phải do agent kém không?

Với model tiên phong, tỷ lệ đạt 0% qua nhiều trial (0% `pass@100`) thường là dấu hiệu task bị hỏng chứ không phải agent kém, và là lúc kiểm lại đặc tả task và grader.

### OpenAI Evals API còn hoạt động không?

Không, Evals API và dashboard đó đã ngừng hoạt động ngày 30/11/2026. Tài liệu hướng dẫn của OpenAI gợi ý bắt đầu với Promptfoo để thiết lập test case và assertion.

### Có bộ eval rồi có cần theo dõi thêm trên production không?

Bức tranh đầy đủ về agent gồm giám sát production, phản hồi người dùng, A/B test, đọc transcript thủ công và đánh giá có hệ thống bởi con người.

## Kết luận

- **Eval đo kết quả của cả harness và model:** eval là bài kiểm đưa đầu vào cho AI rồi áp logic chấm điểm lên đầu ra để đo mức thành công, và khi đánh giá "một agent", thực chất là đánh giá cả harness lẫn model cùng làm việc.
- **Kết hợp 3 loại grader:** eval cho agent thường kết hợp grader dựa trên code, grader dựa trên model và con người.
- **Bắt đầu nhỏ nhưng đều đặn:** gom 20–50 task từ lỗi thật, chăm sóc bộ eval như một tài sản sống và kết hợp cùng giám sát production.

Trước khi đóng bài, bạn thử tự đặt câu hỏi cho agent của mình. Lỗi gần nhất người dùng gặp đã nằm trong bộ test chưa? Lần gần nhất bạn tự đọc lại transcript chạy thật là bao giờ?

Nếu muốn tìm hiểu sâu hơn cách dựng lớp hạ tầng điều khiển quanh model, bạn có thể đọc bài [Harness Engineering là gì](/ai/harness-engineering-la-gi). Nếu quan tâm tới khía cạnh bảo mật, bạn cũng có thể xem thêm bài [Security cho AI Agent](/ai/security-cho-ai-agent).
