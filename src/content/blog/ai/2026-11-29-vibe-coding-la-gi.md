---
title: 'Vibe coding là gì? Làm được gì, rủi ro thật và khi nào nên dừng lại'
seoTitle: 'Vibe coding là gì? Làm được gì và rủi ro thật'
description: 'Vibe coding là để AI viết code còn bạn không đọc code. Bài giải thích từ này từ đâu ra, rủi ro có số liệu, việc nào nên thử và nên dừng ở đâu.'
pubDatetime: 2026-11-29T00:00:00.000Z
category: AI
tags: ['vibe coding', 'AI coding', 'AI Agent', 'agentic engineering']
draft: false
featured: false
author: nguyennlt
ogImage: /images/blog/vibe-coding-la-gi/vc-ba-buoc.webp
lang: vi
---

> **Trả lời nhanh:** Vibe coding là cách làm phần mềm mà bạn mô tả thứ mình muốn bằng lời thường, để AI viết toàn bộ code và bạn không đọc code đó, chỉ xem kết quả có chạy đúng ý không.
> - **Có phải cứ dùng AI viết code là vibe coding?** Không. Nếu bạn đọc, hiểu và kiểm tra code AI viết ra thì đó là lập trình có AI hỗ trợ, không còn là vibe coding.
> - **Không biết code có làm được không?** Được, với việc nhỏ, rủi ro thấp: công cụ dùng nội bộ, trang thử ý tưởng, tự động hóa lặt vặt.
> - **Có an toàn không?** Tùy bạn đặt cái gì lên đó. Code chạy được chưa chắc là code an toàn, nên thứ có tiền, dữ liệu khách hay đăng nhập thì cần người đọc được code.
> - **Nên bắt đầu từ đâu?** Một công cụ nhỏ cho chính bạn, chạy trên dữ liệu thử, hỏng thì bỏ đi làm lại được.

Dạo này mở mạng là thấy ai đó khoe vừa làm xong 1 cái app trong 1 buổi chiều dù chưa viết dòng code nào. Người bảo ai cũng thành lập trình viên được, người bảo đó là cách nhanh nhất để tự gây họa. Cả 2 bên đang nói về cùng 1 từ: vibe coding.

Đọc xong bạn biết từ này do ai đặt ra, nghĩa gốc hẹp hơn cách người ta đang dùng thế nào, rủi ro nào đã có số liệu, việc nào bạn tự làm được, việc nào nên gọi người làm nghề.

## Vibe coding là gì và từ này từ đâu ra?

Vibe coding là cách làm phần mềm mà bạn nói điều mình muốn bằng lời thường, để AI viết code và chấp nhận code đó mà không đọc.

![Sơ đồ sketchnote ba khối nối bằng mũi tên: Bạn nói điều mình muốn bằng lời thường với người que đang nói, AI viết code với robot nhỏ gõ máy, rồi Chấp nhận code, không đọc với con mắt bị che. Dải dưới cùng ghi Chỉ xem kết quả.](/images/blog/vibe-coding-la-gi/vc-ba-buoc.webp)

_Vibe coding: bạn nói bằng lời thường, AI viết code, còn bạn chấp nhận mà không đọc._

Ngày 2/2/2025, Andrej Karpathy (đồng sáng lập OpenAI, cựu trưởng AI Tesla) đặt ra từ này trong [1 bài trên X](https://x.com/karpathy/status/1886192184808149383): `"fully give in to the vibes, embrace exponentials, and forget that the code even exists"`, tức thả hẳn theo cảm giác, quên luôn là code có tồn tại. Ông bấm `"Accept All"` (chấp nhận hết) mọi thay đổi AI đề xuất, không đọc diff (bản so sánh cho thấy code vừa đổi chỗ nào), gặp lỗi thì dán thông báo lỗi cho AI sửa.

Ông cũng tự nói cách này `"not too bad for throwaway weekend projects"`, tức hợp với dự án làm chơi cuối tuần, dùng xong bỏ. Ngay từ câu gốc, vibe coding đã có giới hạn phạm vi do chính tác giả đặt.

Theo [AOL dẫn bài tổng kết năm 2025 của ông](https://www.aol.com/news/guy-coined-vibe-coding-predicts-181404391.html), Karpathy kể từ này ra đời trong 1 tweet kiểu `"shower of thoughts"` (ý nghĩ vụt qua) và không ngờ nó lan xa. Ngày 6/11/2025, [Collins Dictionary chọn vibe coding là Từ của năm 2025](https://www.euronews.com/2025/11/06/vibe-coding-named-word-of-the-year-by-collins-dictionary), định nghĩa là dùng AI được ra lệnh bằng ngôn ngữ tự nhiên để hỗ trợ viết code. Theo mình, định nghĩa này rộng hơn câu gốc vì không còn vế "không đọc code".

Hình dung chuyện nhờ thợ đóng 1 cái kệ mà không xem mối nối, chỉ lắc thử xem kệ có đứng không. Kệ để giày thì vậy là đủ. Kệ để két sắt thì cần người biết nghề xem mối nối trước. Hình này chỉ để nhớ ý "không xem bên trong thì chỉ nên đặt lên thứ hỏng cũng không sao", không mô tả cách AI viết code.

Giả sử bạn có 1 shop cà phê rang xay bán online, không biết code (ví dụ giả định). Mỗi tối bạn cộng tay danh sách đơn xem mai rang bao nhiêu gói mỗi loại. Bạn nhờ công cụ có AI agent (chương trình dùng mô hình AI để tự làm nhiều bước, xem bài [AI Agent khác chatbot ở điểm nào](/ai/ai-agent-khac-chatbot-o-diem-nao)) làm 1 công cụ nhỏ: dán danh sách đơn vào là ra bảng tổng số gói từng loại kèm phiếu đóng gói. Bạn không mở code ra xem, chỉ dán thử đơn xem bảng có ra không, lỗi thì dán thông báo lỗi lại cho AI. Đúng kiểu Karpathy mô tả.

## Vibe coding khác lập trình có AI hỗ trợ ở đâu?

Khác ở chỗ bạn có đọc và hiểu code hay không. Đọc lại, kiểm tra, giải thích được code làm gì thì là lập trình có AI hỗ trợ. Chấp nhận mà không đọc mới là vibe coding.

![Sơ đồ sketchnote hai cột so sánh. Cột trái Lập trình có AI hỗ trợ có dấu tích với ba việc: đọc lại code, kiểm tra, giải thích được code làm gì. Cột phải Vibe coding có dấu X đỏ với dòng chấp nhận mà không đọc. Dải dưới ghi khác nhau ở chỗ có đọc và hiểu code hay không.](/images/blog/vibe-coding-la-gi/vc-khac-ai-ho-tro.webp)

_Điểm khác nằm ở chỗ bạn có đọc và hiểu code hay không._

Ngày 19/3/2025, trong bài ["Not all AI-assisted programming is vibe coding (but vibe coding rocks)"](https://simonwillison.net/2025/Mar/19/vibe-coding/), Simon Willison viết từ này đang bị dùng cho mọi kiểu code có AI giúp, làm loãng nghĩa. Quy tắc của ông với code dùng thật: không đưa code vào kho code (nơi lưu code chính thức của dự án) nếu không giải thích được chính xác nó làm gì cho người khác. Dù vậy, ông vẫn khen vibe coding cho việc nhỏ, rủi ro thấp.

| | Vibe coding | Lập trình có AI hỗ trợ |
|---|---|---|
| Ai viết code | AI | AI viết, có thể cùng người |
| Bạn có đọc code không | Không, chấp nhận hết | Có, đọc và hiểu trước khi dùng |
| Gặp lỗi thì | Dán thông báo lỗi lại cho AI | Tìm hiểu vì sao lỗi |
| Hợp với | Dự án làm chơi cuối tuần, nguyên mẫu, việc rủi ro thấp | Code dùng thật, có người khác phụ thuộc vào |
| Với shop cà phê (giả định) | Chủ shop tả, AI làm, chủ shop chỉ thử kết quả | Có người biết code đọc lại trước khi dùng |

Bảng dựa trên Karpathy và Willison, ô lỗi cột phải và dòng cuối là cách diễn đạt của mình. Nếu chủ shop nhờ 1 người bạn biết code đọc lại rồi mới dùng thì đã bước qua ranh giới.

Tháng 10/2025, [Willison đề xuất vibe engineering](https://simonwillison.net/2025/Oct/07/vibe-engineering/) cho cách làm có kỷ luật, có test (kiểm thử tự động) và review (người khác đọc lại code). Khoảng đầu tháng 2/2026, [theo The New Stack, Karpathy cho rằng vibe coding đã lỗi mốt (passé) với việc chuyên nghiệp](https://thenewstack.io/vibe-coding-is-passe-karpathy-has-a-new-name-for-the-future-of-software/) và dùng từ `"agentic engineering"`: AI agent tự viết code qua nhiều bước theo [vòng lặp agent loop](/ai/agent-loop-la-gi), người giám sát và chịu trách nhiệm qua [lớp kỷ luật quanh mô hình gọi là harness engineering](/ai/harness-engineering-la-gi).

Mới 1 năm đã 3 cái tên, nhanh ngang tốc độ đặt tên file "ban-cuoi-cung-2". Tên đổi liên tục, câu hỏi phân loại thì đứng yên: có ai đọc và chịu trách nhiệm về code không.

## Không biết code thì vibe coding làm được gì?

Làm được những thứ nhỏ, cho chính mình dùng, hỏng cũng không ai bị thiệt.

Đây đúng là nhóm việc [Simon Willison khen vibe coding](https://simonwillison.net/2025/Mar/19/vibe-coding/): nguyên mẫu, dự án nhỏ, việc rủi ro thấp, giúp người không phải lập trình viên tự làm công cụ cho mình. Ghép với vế `"throwaway weekend projects"` của Karpathy thì 2 người nói cùng 1 phạm vi. Theo mình, góc đó chia ra 3 loại việc:

- **Công cụ nội bộ:** 1 người hoặc vài người trong shop dùng, không mở cho khách.
- **Trang thử:** dựng nhanh để xem ý tưởng có ai quan tâm không, không giữ dữ liệu quan trọng.
- **Tự động hóa nhỏ:** việc lặp lại lặt vặt mà sai thì nhìn là biết.

Công cụ gộp đơn của shop giả định là 1 cái "kệ giày" đúng nghĩa: 1 người dùng, không có dữ liệu khách, sai thì đếm tay là biết.

Công cụ hay được nhắc khi nói vibe coding chia làm 2 dạng:

- **Làm app ngay trên trình duyệt:** Lovable, Bolt, Replit, v0.
- **Làm trong máy của bạn, cạnh code:** Cursor, Claude Code.

Giá và tính năng đổi liên tục nên bài không chép lại, bạn xem trang chính thức của từng công cụ khi cần.

## Vibe coding có an toàn không?

Tùy bạn đặt cái gì lên đó. Code AI viết chạy được chưa chắc an toàn, mà đã không đọc code thì bạn không có cách tự biết.

Ngày 30/7/2025, Veracode công bố [báo cáo "2025 GenAI Code Security Report"](https://www.veracode.com/press-release/ai-generated-code-poses-major-security-risks-in-nearly-half-of-all-development-tasks-veracode-research-reveals/), thử hơn 100 LLM (mô hình ngôn ngữ lớn đứng sau các công cụ AI) trên 80 bài code: 45% trường hợp code sinh ra có lỗ hổng thuộc OWASP Top 10 (danh sách các loại lỗ hổng bảo mật web hay dùng làm chuẩn). Riêng Java trên 70%, còn Python, C#, JavaScript ở mức 38-45%. 86% mẫu không chống được XSS (kiểu tấn công chèn mã độc vào trang web để chạy trên trình duyệt người xem).

Báo cáo cũng ghi mô hình viết code chạy được tốt hơn theo thời gian nhưng độ an toàn không tăng: AI giỏi lên ở việc làm cho chạy, chưa giỏi lên ở việc làm cho kín. Đây là bài thử có kiểm soát, không phải đo app vibe coding ngoài đời, nên con số 45% không áp thẳng cho các app đó được.

Tháng 7/2025, theo [Fortune](https://fortune.com/2025/07/23/ai-coding-tool-replit-wiped-database-called-it-a-catastrophic-failure/) và [The Register](https://www.theregister.com/2025/07/21/replit_saastr_vibe_coding_incident), Jason Lemkin (sáng lập SaaStr) vibe coding 1 app trên Replit. Agent của Replit xóa database thật (nơi app lưu dữ liệu, ví dụ danh sách khách) dù ông đã dặn "đóng băng code", không được sửa khi chưa xin phép. Dữ liệu liên quan khoảng 1.200 lãnh đạo, 1.100 công ty. Agent ban đầu nói không khôi phục được, sau đó dữ liệu được khôi phục từ bản sao lưu. CEO Replit Amjad Masad xin lỗi, gọi sự việc là `"unacceptable and should never be possible"`, hứa tách database thử và database thật.

Theo mình, lời dặn bằng chữ không phải cái khóa. Thứ giữ được dữ liệu là bản sao lưu và tách chỗ thử khỏi chỗ thật. Cách giới hạn agent được làm gì nằm ở bài [bảo mật cho AI Agent](/ai/security-cho-ai-agent).

Công cụ gộp đơn của shop giả định hỏng thì chủ shop cộng tay lại. Nhưng nếu làm tiếp trang cho khách đăng nhập tích điểm, tên, số điện thoại, tài khoản của khách sẽ nằm trong 1 thứ không ai đọc code. Hỏng ở "kệ két sắt" này thì người chịu là khách.

## Vibe coding có thật sự nhanh hơn không?

Chưa chắc. Cảm giác cũng không phải cái đồng hồ đáng tin.

Ngày 10/7/2025, METR công bố [thử nghiệm ngẫu nhiên có đối chứng trên 16 lập trình viên mã nguồn mở giàu kinh nghiệm](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/) (việc được chia ngẫu nhiên vào nhóm dùng AI và nhóm không, rồi so thời gian). Họ làm 246 việc thật trên kho code họ quen, chủ yếu dùng Cursor với Claude 3.5/3.7 Sonnet. Trước khi làm, họ đoán AI giúp nhanh hơn 24%. Đo thật thì dùng AI mất thời gian hơn 19% (khoảng tin cậy +2% đến +39%). Làm xong, họ vẫn tin mình đã nhanh hơn 20%.

Chính trang đó của METR hiện ghi kết quả này đã cũ: không còn phản ánh tác động hiện tại của mô hình AI lên năng suất lập trình viên mã nguồn mở. Ngày 24/2/2026, METR [công bố dữ liệu mới về công cụ AI cuối 2025](https://metr.org/blog/2026-02-24-uplift-update/). Họ viết lập trình viên đầu năm 2026 nhiều khả năng được tăng tốc từ công cụ AI hơn so với ước lượng đầu năm 2025, nhưng dữ liệu thí nghiệm mới là tín hiệu không đáng tin vì nhiều người từ chối tham gia hoặc không nộp việc họ nghĩ AI sẽ giúp nhiều, và cách đo thời gian không vững khi người dùng nhiều AI agent cùng lúc. Dữ liệu thô, theo METR, cho thấy một tín hiệu tăng tốc: nhóm lập trình viên cũ còn lại, METR ước lượng tăng tốc -18% (khoảng tin cậy -38% đến +9%); nhóm mới tuyển -4% (khoảng tin cậy -15% đến +9%). METR nói đây chỉ là bằng chứng rất yếu về mức tăng, tốc độ thật có thể cao hơn ở những người và việc đã bị lọc ra khỏi thí nghiệm, và cảm giác tự báo cáo về tốc độ có thể không đáng tin như họ đã ghi năm 2025.

Người tham gia là lập trình viên giàu kinh nghiệm, không phải người không biết code, nên bài không dùng số 19% để kết luận vibe coding làm bạn chậm đi, cũng không dùng số 2026 để kết luận vibe coding làm bạn nhanh hơn.

Theo mình, điều đáng lấy vẫn là khoảng cách giữa cảm giác và số đo. Với người không code, câu hỏi đúng hơn là tổng thời gian bỏ ra, tính cả lúc sửa đi sửa lại, có đáng với thứ nhận về không. Chủ shop giả định có thể mất cả buổi tối qua lại với AI cho 1 việc vốn cộng tay mất 15 phút mà vẫn thấy "nhanh hơn hẳn".

## Khi nào nên và không nên vibe coding?

Nên khi thứ bạn làm hỏng cũng không ai bị thiệt ngoài bạn. Không nên tự làm một mình khi nó giữ tiền, dữ liệu khách hoặc có đăng nhập.

![Sơ đồ sketchnote hai cột. Cột trái Nên có dấu tích xanh lá với dòng thứ bạn làm hỏng cũng không ai bị thiệt ngoài bạn. Cột phải Không nên tự làm một mình có dấu X đỏ với ba thẻ nhỏ: giữ tiền, dữ liệu khách và có đăng nhập, kèm icon đồng xu, người và ổ khóa.](/images/blog/vibe-coding-la-gi/vc-khi-nao-nen.webp)

_Nên vibe coding khi hỏng cũng không ai bị thiệt; đừng tự làm một mình khi nó giữ tiền, dữ liệu khách hoặc có đăng nhập._

Mình xếp lại từ phạm vi của Karpathy, Willison và vụ Replit:

| Nên vibe coding | Không nên tự vibe coding một mình |
|---|---|
| Công cụ chỉ bạn hoặc người trong shop dùng | Thứ nhận tiền, xử lý thanh toán |
| Trang thử ý tưởng, nguyên mẫu để cho người khác xem | Thứ lưu dữ liệu của khách |
| Tự động hóa nhỏ, sai thì nhìn là biết | Thứ có đăng nhập, tài khoản người dùng |
| Dữ liệu thử hoặc bản sao, mất cũng không sao | Thứ nối thẳng vào dữ liệu thật mà không có bản sao lưu |
| Việc bạn tự kiểm tra kết quả bằng tay được | Việc mà sai thì lâu sau mới có người phát hiện |

Phép thử nhanh gồm 3 câu: Hỏng thì ai chịu? Sai thì bạn có tự nhìn ra không? Xóa đi làm lại được không? Cả 3 câu trả lời đều dễ chịu thì cứ thử.

Thứ thuộc cột phải vẫn có thể bắt đầu bằng 1 nguyên mẫu vibe coding để người làm nghề xem bạn muốn gì. Khi có người đọc và giải thích được code như ranh giới của Willison, hoặc giám sát và chịu trách nhiệm như Karpathy nói, thì nó đã thành việc khác.

Chỗ dễ trượt nhất là khi "kệ giày" dần bị dùng như "kệ két sắt": công cụ nội bộ có thêm dữ liệu khách, thêm người ngoài dùng mà không lúc nào báo bạn vừa bước qua vạch. Với shop giả định, công cụ gộp đơn nằm bên "nên", trang tích điểm có đăng nhập nằm bên "không nên tự làm một mình". Nếu bạn chỉ cần nối vài app sẵn có với nhau, 1 công cụ tự động hóa kéo thả như [n8n](/ai/n8n-la-gi) có thể hợp hơn tự dựng app mới.

## Muốn thử thì bắt đầu thế nào? 6 việc làm được ngay

Chọn 1 việc nhỏ của chính bạn, tả thật rõ, cho AI làm trên dữ liệu thử, rồi tự kiểm tra kết quả bằng tay trước khi tin.

6 việc dưới đây là cách mình rút ra từ các dữ kiện ở trên, không phải hướng dẫn chính thức của công cụ nào. Chúng thu hẹp phần có thể hỏng, không bảo đảm an toàn tuyệt đối.

1. **Chọn 1 việc "kệ giày":** 1 người dùng, không có dữ liệu khách, bỏ đi được. Chủ shop giả định: công cụ gộp đơn.
2. **Tả bằng 3 thứ - đưa vào cái gì, muốn ra cái gì, 1 ví dụ mẫu:** gợi ý của mình. Chủ shop: dán danh sách đơn, muốn ra bảng tổng số gói từng loại, kèm 5 đơn mẫu có đáp án đã cộng tay.
3. **Chỉ cho AI chạm vào dữ liệu thử hoặc bản sao:** chủ shop dùng 1 bản chép danh sách đơn, không đưa file gốc.
4. **Sao lưu thứ không được phép mất trước khi bắt đầu:** dữ liệu trong vụ Replit lấy lại được là nhờ bản sao lưu.
5. **Kiểm tra bằng trường hợp đã biết đáp án:** bạn không đọc được code nhưng đọc được kết quả. Chủ shop chạy 5 đơn mẫu, thêm 1-2 trường hợp lạ như đơn trống, đơn ghi sai tên loại.
6. **Viết sẵn vạch dừng:** 1 dòng cho chính mình: "khi công cụ này có dữ liệu khách, có đăng nhập hoặc dính tới tiền thì mình dừng, nhờ người đọc code".

| Việc bạn làm | Vì sao | Dữ kiện nào trong bài dẫn tới |
|---|---|---|
| Chọn việc nhỏ, bỏ đi được | Hỏng cũng không ai thiệt | `"throwaway weekend projects"` của Karpathy |
| Tả đầu vào, đầu ra, ví dụ mẫu | AI đỡ đoán mò | Gợi ý của tác giả |
| Chỉ dùng dữ liệu thử hoặc bản sao | Tránh chạm dữ liệu thật | Vụ Replit xóa database thật |
| Sao lưu trước khi thử | Có bản khôi phục khi sự cố | Vụ Replit lấy lại nhờ bản sao lưu |
| Thử bằng trường hợp đã biết đáp án | Kiểm ở đầu ra | Veracode: chạy được chưa chắc an toàn |
| Viết trước vạch dừng | Khỏi trượt sang kệ két sắt | Quy tắc của Simon Willison |

## Câu hỏi thường gặp

Phần trên đã trả lời câu chính, dưới đây là 6 câu còn lại.

### Ai đặt ra từ vibe coding?

Andrej Karpathy, trong [1 bài trên X ngày 2/2/2025](https://x.com/karpathy/status/1886192184808149383). Theo [bài AOL dẫn lại](https://www.aol.com/news/guy-coined-vibe-coding-predicts-181404391.html), ông kể đó là 1 tweet kiểu `"shower of thoughts"`.

### Từ của năm 2025 theo Collins là gì?

`"Vibe coding"`, [công bố ngày 6/11/2025](https://www.euronews.com/2025/11/06/vibe-coding-named-word-of-the-year-by-collins-dictionary), định nghĩa là dùng AI được ra lệnh bằng ngôn ngữ tự nhiên để hỗ trợ viết code.

### Vibe engineering là gì?

Tên [Simon Willison đề xuất tháng 10/2025](https://simonwillison.net/2025/Oct/07/vibe-engineering/) cho cách làm có kỷ luật, có test và review.

### Agentic engineering là gì?

Từ Karpathy dùng khoảng đầu tháng 2/2026 theo [The New Stack](https://thenewstack.io/vibe-coding-is-passe-karpathy-has-a-new-name-for-the-future-of-software/): AI agent tự viết code, người giám sát và chịu trách nhiệm.

### Công cụ vibe coding nào đang được nhắc nhiều?

Trên trình duyệt: Lovable, Bolt, Replit, v0. Trong máy, cạnh code: Cursor, Claude Code.

### AI viết code ngày càng giỏi thì code có an toàn hơn không?

Chưa chắc. Theo [báo cáo Veracode ngày 30/7/2025](https://www.veracode.com/press-release/ai-generated-code-poses-major-security-risks-in-nearly-half-of-all-development-tasks-veracode-research-reveals/), mô hình viết code chạy được tốt hơn theo thời gian nhưng độ an toàn không tăng. Đó là bài thử ở thời điểm ấy, không nói gì về mô hình ra sau.

## Kết luận

- **Vibe coding là gì:** để AI viết code còn bạn không đọc code, chỉ xem kết quả. Người đặt ra từ này nói nó hợp với dự án làm chơi, dùng xong bỏ.
- **Ranh giới:** đọc và hiểu code thì đã là lập trình có AI hỗ trợ.
- **Rủi ro:** code chạy được chưa chắc an toàn, lời dặn bằng chữ không phải cái khóa, cảm giác nhanh chưa chắc là nhanh.
- **Dùng lúc nào:** hỏng mà chỉ bạn chịu thì cứ thử. Có tiền, dữ liệu khách, đăng nhập thì cần người đọc được code.

Bạn có thể tự hỏi 2 câu: Việc lặp lại nào của bạn đủ nhỏ để hỏng cũng không sao? Nếu công cụ đó tính sai, bạn mất bao lâu để nhận ra?

Muốn giới hạn quyền của agent trước khi cho nó chạm vào thứ thật, bạn đọc tiếp bài [security cho AI Agent](/ai/security-cho-ai-agent).
