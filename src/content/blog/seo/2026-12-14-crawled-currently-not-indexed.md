---
title: 'Crawled currently not indexed là gì? Có đáng lo không và cách xử lý'
seoTitle: 'Crawled currently not indexed: Nguyên nhân và cách xử lý'
description: 'Trạng thái Crawled - currently not indexed nghĩa là gì, có đáng lo không? Cách chẩn đoán bằng URL Inspection, cải thiện nội dung và gửi lập chỉ mục.'
pubDatetime: 2026-12-14T02:00:00.000Z
category: SEO
tags: ['SEO', 'Google', 'Technical SEO']
draft: false
featured: false
author: nguyennlt
ogImage: /images/blog/crawled-currently-not-indexed/cnci-hai-trang-thai.webp
lang: vi
---

> **Trả lời nhanh:** "Crawled - currently not indexed" là trạng thái cho biết trang đã được Google thu thập nhưng chưa được lập chỉ mục.
> - **Có đáng lo không?** Google không lập chỉ mục mọi trang trên web, nên đây là thông báo phổ biến và không nhất thiết là vấn đề cần xử lý.
> - **Kiểm tra trang quan trọng bằng gì?** Nếu trang quan trọng gặp thông báo này, dùng URL Inspection và công cụ khác để chẩn đoán vấn đề trên site.
> - **Khi nào yêu cầu thu thập lại?** Google tự động thu thập lại trang, nên chỉ yêu cầu thu thập lại khi có thay đổi quan trọng mà Google dường như chưa nhận ra trong một thời gian (từ 1 tuần trở lên).
> - **Gửi yêu cầu có chắc lên chỉ mục không?** Không, gửi yêu cầu lập chỉ mục không đảm bảo trang sẽ xuất hiện trong chỉ mục Google.

Bạn mở Google Search Console lên xem báo cáo, thấy một loạt bài viết nằm gọn trong mục "Crawled - currently not indexed". Cảm giác đầu tiên rất dễ là hoảng, vì mình đã viết bài đàng hoàng mà Google vẫn chưa cho vào chỉ mục.

Bài viết này giúp bạn hiểu đúng ý nghĩa của trạng thái đó, phân biệt lúc nào cứ bỏ qua và lúc nào cần kiểm tra. Mình cũng chia sẻ ca thật đang gặp trên nguyennlt.com, các bước chẩn đoán bằng URL Inspection và giới hạn của nút Request indexing.

## Crawled - currently not indexed là gì?

Trong [tài liệu Google Search Console Help](https://support.google.com/webmasters/answer/7440203?hl=en), báo cáo Page indexing cho biết bao nhiêu URL trên site đã được Google thu thập và lập chỉ mục. Trong báo cáo đó, trạng thái "Crawled - currently not indexed" cho biết trang đã được Google thu thập nhưng chưa được lập chỉ mục.

Trang tài liệu của [Google Search Central](https://developers.google.com/search/docs/fundamentals/how-search-works) mô tả Google Search hoạt động qua 3 giai đoạn, và không phải trang nào cũng đi qua được từng giai đoạn. Ở bước thu thập, Google render trang và chạy JavaScript tìm thấy bằng một phiên bản Chrome gần đây. Việc lập chỉ mục không được đảm bảo; không phải trang nào Google xử lý cũng được lập chỉ mục.

Bạn có thể hình dung bước này giống người thủ thư đã cầm cuốn sách lên xem qua trang bìa và mục lục, nhưng chưa xếp nó lên kệ cho người khác tìm. Cách ví von này chỉ giúp dễ hình dung mối quan hệ giữa thu thập và lập chỉ mục, không phải mô tả kỹ thuật của Google.

## Trạng thái này có đáng lo không?

Chưa chắc, vì trạng thái Not indexed không nhất thiết là xấu. Google không lập chỉ mục mọi trang trên web, nên đây là thông báo phổ biến với nhiều site và không nhất thiết là vấn đề cần xử lý.

Bạn cũng không nên kỳ vọng mọi URL trên site đều được lập chỉ mục, mà chỉ kỳ vọng các trang canonical. Mục tiêu đúng là bản canonical của mọi trang quan trọng được lập chỉ mục, còn trang trùng lặp hoặc trang thay thế không nên được lập chỉ mục. Cụ thể hơn, Google không lập chỉ mục bản sao trùng lặp của một trang. Những URL redirect cũng không được lập chỉ mục, mà chỉ URL đích của redirect mới được lập chỉ mục.

Ngoài ra, khi bạn thêm nội dung mới, quá trình lập chỉ mục có thể mất vài ngày và có thể giảm độ trễ bằng cách yêu cầu lập chỉ mục.

## Khác gì Discovered - currently not indexed và trạng thái trùng lặp?

Trong báo cáo Page indexing, nhiều người dễ nhầm vài trạng thái nghe na ná nhau. Nếu bạn chưa quen khái niệm bản chính thức, bài [Canonical tag là gì](/seo/canonical-tag-la-gi) giải thích rõ cách khai báo và cách Google chọn URL.

![Ba ô Tìm thấy URL, Thu thập, Vào chỉ mục nối mũi tên; dấu X giữa ô 1 và 2 ghi Discovered - currently not indexed: Đã thấy, chưa thu thập; dấu X giữa ô 2 và 3 ghi Crawled - currently not indexed: Đã thu thập, chưa vào chỉ mục.](/images/blog/crawled-currently-not-indexed/cnci-hai-trang-thai.webp)

_Hai trạng thái kẹt ở hai bước khác nhau: Discovered là chưa thu thập, Crawled là đã thu thập nhưng chưa vào chỉ mục._

| Trạng thái | Google đã làm gì | Kết quả hiện tại |
|---|---|---|
| Crawled - currently not indexed | Đã thu thập trang | Chưa được lập chỉ mục |
| Discovered - currently not indexed | Mới tìm thấy trang, chưa thu thập | Thường là Google muốn thu thập nhưng dự kiến làm quá tải site nên dời lịch |
| Duplicate without user-selected canonical | Xác định là bản trùng lặp không khai báo canonical ưu tiên | Google đã chọn trang khác làm canonical nên sẽ không hiển thị trang này |

## Trường hợp thật trên nguyennlt.com

Khi kiểm tra bằng URL Inspection, bài "RAG có đủ cho AI Agent không?" trên nguyennlt.com báo trạng thái Crawled - currently not indexed. Ở bài này, trạng thái robots.txt là cho phép (ALLOWED). Lần thu thập cuối của bài là ngày 26/09/2026. Với bài "Security cho AI Agent", lần thu thập cuối là ngày 26/09/2026. Với ca này, mình đi tiếp theo các bước chẩn đoán bên dưới thay vì đoán mò nguyên nhân.

## Cách chẩn đoán từng bước khi trang quan trọng chưa được lập chỉ mục

### URL Inspection và Live test

Báo cáo này không dùng để tra trạng thái lập chỉ mục của từng trang cụ thể; để biết trạng thái lập chỉ mục của một trang cụ thể, hãy dùng công cụ URL Inspection. Nếu trang quan trọng gặp thông báo này, dùng URL Inspection và công cụ khác để chẩn đoán vấn đề trên site khiến trang không xuất hiện, ví dụ bạn đã chặn crawler. Lưu ý thêm: trong báo cáo Page indexing, nhìn chung bạn chỉ sửa được những vấn đề có nguồn (Source) là "Website".

![Lưu đồ: hình thoi Trang có quan trọng không, nhánh Không dẫn tới người que thư giãn Để yên, không sao; nhánh Có dẫn qua 5 ô Mở URL Inspection, Chạy live test, Xem trùng lặp và canonical, Làm nội dung tốt hơn, Request indexing.](/images/blog/crawled-currently-not-indexed/cnci-chan-doan.webp)

_Gặp Crawled - currently not indexed: trang không quan trọng thì để yên, trang quan trọng thì chẩn đoán lần lượt trước khi xin index._

Trong [hướng dẫn của Google Search Console Help](https://support.google.com/webmasters/answer/9012289?hl=en), URL Inspection cung cấp thông tin về bản đã lập chỉ mục của một trang cụ thể và kiểm tra khả năng lập chỉ mục. Khi bấm kiểm tra trực tiếp, Live test tải và kiểm tra URL theo thời gian thực. Tuy vậy, Live test chỉ xác nhận Google-InspectionTool truy cập được trang để lập chỉ mục, còn không có phép kiểm tra nào đảm bảo trang sẽ vào chỉ mục Google.

### Điều kiện lập chỉ mục

Trong quá trình lập chỉ mục, Google xác định một trang là bản trùng lặp của trang khác hay là bản canonical. Bản canonical là trang có thể được hiển thị trong kết quả tìm kiếm. Một điều kiện lập chỉ mục là trang không trùng với trang khác đã lập chỉ mục; nó phải duy nhất hoặc được chọn làm bản canonical của nhóm trang tương tự.

Một điều kiện khác để được lập chỉ mục là chất lượng trang phải đủ cao. Ngoài ra, việc lập chỉ mục còn phụ thuộc vào nội dung của trang và metadata của nó. Trong mục Indexing, tài liệu của Google Search Central nêu các điểm sau:

- Chất lượng nội dung trên trang thấp.
- Quy tắc robots meta không cho lập chỉ mục.
- Thiết kế website có thể khiến việc lập chỉ mục khó khăn.

### Khi nào dùng biểu mẫu báo lỗi lập chỉ mục?

Nếu bạn đã chẩn đoán đầy đủ các vấn đề tiềm ẩn và nghi có lỗi lập chỉ mục do sự cố lập chỉ mục toàn diện trên toàn site, hãy dùng biểu mẫu báo lỗi lập chỉ mục. Bạn đã loại trừ xong các lỗi trên từng trang trước khi nghĩ tới sự cố toàn site chưa?

## Cách tự rà soát nội dung và cấu trúc site

### Trang chủ, điều hướng và cách báo trang mới

Google khuyến nghị mạnh việc đảm bảo trang chủ được lập chỉ mục. Từ trang chủ, Google có thể lập chỉ mục các trang khác nếu site có điều hướng đầy đủ và đúng cách. Nếu tự làm site không qua dịch vụ hosting, bạn có thể dùng sitemap hoặc các cách khác để báo Google về site hoặc trang mới.

### Nội dung lấy con người làm trọng tâm (people-first)

[Hệ thống xếp hạng tự động của Google](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) được thiết kế để ưu tiên thông tin hữu ích, đáng tin cậy giúp con người, không phải nội dung thao túng thứ hạng. Nội dung lấy con người làm trọng tâm (people-first) là nội dung tạo ra chủ yếu cho con người, không phải để thao túng thứ hạng.

![Trang giấy có dấu tích ở giữa, nối tới 5 bong bóng: Thông tin nguyên bản, Nói đủ chủ đề, Không chỉ viết lại nguồn, Tiêu đề mô tả đúng, Người đọc thấy đủ.](/images/blog/crawled-currently-not-indexed/cnci-noi-dung-dang-index.webp)

_5 câu tự soát nội dung people-first, tóm từ bộ câu hỏi của Google._

Về Effort (công sức), đó là mức độ công sức con người bỏ vào việc tạo nội dung hoặc hệ thống tạo ra nó. Còn Originality (tính nguyên bản) là mức độ nội dung đưa ra thông tin hoặc góc nhìn riêng chưa có trên website khác. Bạn có thể tự soi bài viết của mình qua các câu hỏi sau:

- Nội dung có cung cấp thông tin, tường thuật, nghiên cứu hoặc phân tích nguyên bản không?
- Nội dung có mô tả chủ đề một cách đáng kể, đầy đủ hoặc toàn diện không?
- Nếu dựa vào nguồn khác, nội dung có tránh chỉ sao chép hoặc viết lại, mà thêm giá trị và tính nguyên bản đáng kể không?
- Heading chính hoặc tiêu đề trang có tóm tắt nội dung một cách mô tả và hữu ích không?
- Đọc xong, người đọc có thấy đã học đủ về chủ đề để đạt được mục tiêu của họ không?
- Người đọc có phải đi tìm lại ở nguồn khác để có thông tin tốt hơn không?

Ngoài tự hỏi, bạn có thể nhờ người bạn tin cậy nhưng không liên quan tới site đánh giá trung thực.

## Khi nào nên dùng Request indexing và giới hạn của nó

Google lập chỉ mục lại trang dựa trên nhiều tiêu chí, trong đó có việc Google cho rằng trang thay đổi thường xuyên tới đâu. Google tự động thu thập lại trang, nên chỉ yêu cầu thu thập lại khi có thay đổi quan trọng mà Google dường như chưa nhận ra từ 1 tuần trở lên.

Để [yêu cầu lập chỉ mục trong URL Inspection](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl), bạn phải là chủ sở hữu (owner) hoặc full user của property Search Console. Khi bấm Request indexing, nếu trang qua bước kiểm tra nhanh lỗi lập chỉ mục thì được đưa vào hàng đợi. Ngược lại, trang bị live test coi là không lập chỉ mục được thì không yêu cầu được.

Số yêu cầu lập chỉ mục mỗi ngày có giới hạn; nếu muốn nhiều trang được lập chỉ mục, hãy thử gửi sitemap cho Google. Ngoài hạn mức gửi từng URL, việc yêu cầu thu thập lại nhiều lần cho cùng một URL không làm nó được thu thập nhanh hơn. Gửi yêu cầu lập chỉ mục cũng không đảm bảo trang sẽ xuất hiện trong chỉ mục Google. Sau khi yêu cầu, việc lập chỉ mục có thể mất tới 1 hoặc 2 tuần, và bạn có thể kiểm tra tiến độ bằng công cụ này.

## Câu hỏi thường gặp

### Web nhỏ có cần theo dõi báo cáo Page indexing không?

Nếu site của bạn có dưới 500 trang, bạn có lẽ không cần dùng báo cáo này.

### Validate fix trong báo cáo Page indexing mất bao lâu?

Quá trình xác thực thường mất tới khoảng 2 tuần, nhưng trong một số trường hợp có thể lâu hơn nhiều.

### Trạng thái "URL is on Google" có đảm bảo trang hiện trên kết quả tìm kiếm không?

Không hẳn. Trạng thái "URL is on Google" nghĩa là URL đủ điều kiện xuất hiện trong kết quả tìm kiếm nhưng không được đảm bảo có mặt.

### Vì sao Search Console báo đã lập chỉ mục nhưng tìm trên Google vẫn không thấy?

Search Console có thể báo trang đã được lập chỉ mục nhưng bạn không thấy nó trong kết quả tìm kiếm. Tài liệu của Google có nêu tình huống nội dung trên trang không liên quan tới truy vấn của người dùng.

## Kết luận

Thấy thông báo "Crawled - currently not indexed" không nhất thiết là dấu hiệu cho thấy có vấn đề cần xử lý. Mục tiêu là bản canonical của mọi trang quan trọng được lập chỉ mục, còn trang trùng lặp hoặc trang thay thế không nên được lập chỉ mục.

Trước khi bấm gì thêm, bạn tự hỏi mấy câu sau:

- Trang này có phải là bản chính thức mà người đọc thật sự cần tìm từ Google không?
- Nếu bạn là người mới đọc bài này lần đầu, thông tin trên trang đã đủ rõ để họ không phải quay ra tìm nguồn khác chưa?
- Trang đã thật sự có thay đổi lớn đáng để gửi yêu cầu thu thập lại chưa?

Nếu bạn muốn rà soát lại độ tin cậy và chiều sâu bài viết, đọc thêm bài [E-E-A-T là gì](/seo/e-e-a-t-la-gi). Nếu bạn cũng đang thắc mắc về ngân sách thu thập dữ liệu của Google, xem thêm bài [Crawl budget là gì](/seo/crawl-budget-la-gi).
