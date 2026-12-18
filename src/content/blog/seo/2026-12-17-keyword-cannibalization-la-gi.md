---
title: 'Keyword cannibalization là gì? Khi nào đáng lo, cách kiểm tra và cách xử lý'
seoTitle: 'Keyword cannibalization là gì? Khi nào đáng lo, cách xử lý'
description: 'Keyword cannibalization là nhiều trang cùng site giành một từ khóa và kéo nhau xuống. Bài chỉ khi nào đáng lo, cách kiểm tra miễn phí và cách gộp bài cho đúng.'
pubDatetime: 2026-12-17T00:00:00.000Z
category: SEO
tags: ['Keyword cannibalization', 'SEO', 'Từ khóa', 'Search Console']
draft: false
featured: false
author: nguyennlt
lang: vi
---

> **Trả lời nhanh:** Keyword cannibalization (ăn thịt từ khóa) là khi nhiều trang trên cùng một website nhắm cùng một từ khóa, cùng một ý định tìm kiếm và làm hại kết quả tìm kiếm chung của site.
> - **2 trang cùng lên một từ khóa có phải lỗi không?** Không hẳn. Google vẫn có thể hiện 2 kết quả của cùng một site và các trang thường còn lên cho nhiều từ khóa khác.
> - **Khi nào đáng lo?** Khi các trang cùng ý định tìm kiếm, thay nhau lên xuống và cùng không lên nổi.
> - **Kiểm tra ở đâu?** Ở báo cáo Hiệu suất trong Search Console, miễn phí.
> - **Xử lý thế nào?** Gộp về một trang rồi redirect 301 trang còn lại. Đừng vội noindex hay xóa.

Viết blog được một hai năm là thế nào cũng có ngày một công cụ SEO hay một bên dịch vụ báo "site bị ăn thịt từ khóa". Nghe xong ai cũng muốn mở danh sách bài ra xóa bớt cho yên tâm.

Đọc xong bài này bạn sẽ biết keyword cannibalization là gì, 2 bài cùng lên một từ khóa có phải lỗi không, tự kiểm tra miễn phí ở đâu và nếu phải xử lý thì làm gì trước, tránh làm gì.

Nói trước cho đỡ sốt ruột: chuyện này có thật, nhưng theo mình hiếm hơn người ta dọa. Khoan xóa bài nào, đi từ định nghĩa trước.

## Keyword cannibalization là gì?

Keyword cannibalization là khi nhiều trang trên cùng một website nhắm cùng một từ khóa và làm hại kết quả tìm kiếm tự nhiên của chính site đó. Tiếng Việt hay gọi là "ăn thịt từ khóa", cái tên nghe như phim kinh dị chiếu khuya, dù chuyện ngoài đời hiền hơn nhiều.

Đây là cách hiểu trong [bài của Ahrefs (Joshua Hardwick, cập nhật 10/1/2024)](https://ahrefs.com/blog/keyword-cannibalization/): chỉ có vấn đề thật khi nhiều trang nhắm cùng một từ khóa và làm hại hiệu quả tìm kiếm tự nhiên của site. Mấu chốt nằm ở vế sau: có hại thật thì mới tính. Trong bức tranh chung của [SEO là gì](/seo/seo-la-gi), chuyện này thuộc phần nội dung và cách bạn sắp xếp bài vở trên site.

Giả sử bạn có một shop cà phê hạt nhỏ, tự chăm blog, không biết code (ví dụ giả định). Qua 2 năm, blog có 3 bài quanh chuyện pha phin: bài hướng dẫn "cách pha cà phê phin", bài "pha phin ngon như quán" và bài "lỗi khi pha phin". Một ngày công cụ SEO thấy cả 3 cùng dính tới cụm "cách pha cà phê phin" nên báo site bị ăn thịt từ khóa.

Hình dung 3 nhân viên cùng chạy ra đón một vị khách, khách hỏi một câu, cả 3 chen nhau trả lời mỗi người một nửa. Hình này chỉ để dễ nhớ, không mô tả cách Google chọn trang để hiển thị.

Nghe thì đáng sợ, nhưng 2 trang của bạn cùng hiện trên Google có thật là đang cắn nhau không?

## Hai trang cùng lên một từ khóa có phải là lỗi không?

Không hẳn. Cả người của Google lẫn Ahrefs đều nói việc nhiều trang cùng xuất hiện cho một từ khóa tự nó chưa phải vấn đề. Chỉ đáng lo khi các trang có cùng ý định tìm kiếm (thứ người dùng thật sự muốn khi gõ từ khóa) và kéo kết quả chung đi xuống.

### Phía Google nói gì?

Theo [Search Engine Journal (Roger Montti, 22/9/2025)](https://www.searchenginejournal.com/google-answers-seo-question-about-keyword-cannibalization/556472/), John Mueller của Google trả lời một câu hỏi trên Bluesky về chuyện này với 3 ý:

- Search Console chỉ ghi lượt hiển thị cho trang thật sự được hiện ra, nên nếu bạn thấy nhiều trang trong báo cáo thì đó là chuyện đã xảy ra, không phải lý thuyết.
- 3 trang của cùng một site trong một trang kết quả thì theo ông không có vẻ là vấn đề. Ông còn hỏi lại đây có phải việc đáng bỏ thời gian không.
- Giảm trùng lặp không cần thiết và dồn sức làm một trang thật tốt thì vẫn hợp lý.

Đây là lời trả lời do báo ngành ghi lại, không phải tài liệu chính thức của Google.

Xa hơn, theo [Search Engine Roundtable ngày 7/6/2019](https://www.seroundtable.com/google-search-domain-diversity-update-27696.html), Google thông báo qua tài khoản SearchLiaison ngày 6/6/2019 rằng thường sẽ không hiện quá 2 kết quả từ cùng một site trong nhóm kết quả đầu, trừ khi thấy đặc biệt liên quan. Thay đổi này chỉ tính các kết quả thông thường, không tính featured snippet, bản đồ hay tính năng khác.

Theo mình, nghĩa là 2 trang cùng site xuất hiện cho một từ khóa vốn là chuyện bình thường.

### Ahrefs nói gì?

Cũng bài Ahrefs ở trên đưa ra một phép thử: nếu gộp các trang đó lại thì tổng traffic tự nhiên có tăng không. Các trang bị nghi thường còn lên cho nhiều từ khóa khác, nên gộp vội đôi khi mất nhiều hơn được. Thứ cần tìm là những trang nhắm cùng từ khóa với cùng hoặc gần cùng ý định tìm kiếm, không phải mọi từ khóa có từ 2 URL trở lên.

### Vậy khi nào mới đáng lo?

Theo mình, chỉ nên xắn tay vào khi thấy đủ 3 dấu hiệu:

- **Cùng ý định tìm kiếm:** 2 trang trả lời cùng một câu hỏi của người đọc. Cách phân loại ý định có trong bài [search intent là gì](/seo/search-intent-la-gi).
- **Thay nhau lên xuống:** lúc trang này hiện, lúc đổi sang trang kia cho cùng một từ khóa.
- **Cùng không lên nổi:** cả 2 lẹt đẹt ở dưới, không trang nào trụ được.

3 dấu hiệu này là cách mình gom ý từ 2 nguồn trên cho dễ nhớ, không phải tiêu chuẩn chính thức của Google hay Ahrefs.

Áp vào shop cà phê: bài hướng dẫn và bài "pha phin ngon như quán" nhiều khả năng cùng trả lời một câu hỏi là pha sao cho ngon, nên đây là cặp đáng soi. Bài "lỗi khi pha phin" trả lời câu khác (pha hỏng rồi thì chữa sao), nên dù chung chủ đề vẫn có lý do đứng riêng. Quay lại quầy hàng: 2 nhân viên mỗi người phụ trách một việc thì không ai gọi là chen nhau.

## Kiểm tra keyword cannibalization miễn phí ở đâu?

Ở báo cáo Hiệu suất trong Google Search Console, miễn phí. Lọc theo một truy vấn (cụm chữ người tìm gõ vào Google) rồi chuyển sang tab Trang là thấy những URL nào của mình từng hiện cho truy vấn đó.

### Xem trong Search Console thế nào?

Nếu site chưa gắn công cụ này, đọc bài [Search Console là gì](/seo/search-console-la-gi) trước. Nói trước để khỏi hiểu lầm: cách dưới đây là mẹo mình suy ra từ chức năng lọc dữ liệu, Google không viết thành quy trình riêng để dò cannibalization.

Dựa trên [trang trợ giúp về báo cáo Hiệu suất](https://support.google.com/webmasters/answer/7576553) và [hướng dẫn lọc nâng cao](https://support.google.com/webmasters/answer/17011165), bạn làm 3 bước:

1. Mở báo cáo Hiệu suất, ở tab Truy vấn bấm vào dòng truy vấn đang nghi, hoặc bấm "+ Thêm bộ lọc" rồi lọc theo truy vấn đó.
2. Chuyển sang tab Trang ngay trên bảng số liệu.
3. Đọc danh sách URL: đây là những trang của bạn từng hiện cho truy vấn vừa chọn.

Như Mueller nói ở trên, danh sách này là chuyện đã xảy ra thật, không phải ước tính của công cụ bên ngoài.

Theo ví dụ giả định, chủ shop lọc cụm "cách pha cà phê phin" rồi sang tab Trang. Chỉ có một bài thì lời cảnh báo là báo động giả. Có 2 hay 3 bài thì mới đối chiếu tiếp với 3 dấu hiệu ở trên.

### Đọc kết quả cần nhớ gì?

Cũng theo trang trợ giúp báo cáo Hiệu suất:

- Vị trí trung bình trên biểu đồ tính theo kết quả đứng cao nhất của site bạn.
- Trên biểu đồ, 2 kết quả cùng site xuất hiện cho một truy vấn chỉ tính là 1 lượt hiển thị.
- Kết quả có thể khác nhau theo thời điểm, nơi tìm, thiết bị và lịch sử tìm kiếm.

Theo mình, thấy 2 trang trong tab Trang mới là bước nhận diện, chưa chứng minh chúng kéo chân nhau. Muốn thấy rõ cảnh trồi sụt theo thời gian thì Ahrefs gợi ý xem lịch sử thứ hạng, nhưng đó là tính năng trả phí.

## Xử lý keyword cannibalization thế nào?

Cách chính là gộp: dồn nội dung về một trang rồi chuyển hướng trang còn lại sang đó. Canonical, noindex hay "bỏ tối ưu" không phải cách sửa chính, còn xóa bài thì chỉ tính khi trang thật sự hết giá trị.

### Gộp bài rồi redirect 301

Theo Ahrefs, khi đã chắc 2 trang làm hại nhau thì có 2 hướng:

- Chuyển hướng trang cũ sang trang liên quan hơn đang có trên site.
- Gom phần tốt nhất của cả 2 trang vào một URL, rồi chuyển hướng trang còn lại về URL đó.

Chuyển hướng ở đây là redirect 301, tức chuyển hướng vĩnh viễn, xem thêm ở bài [redirect 301 là gì](/seo/redirect-301-la-gi). Theo [tài liệu của Google về gộp URL trùng lặp](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls), redirect là tín hiệu mạnh giúp Google chọn URL chính và chỉ nên dùng khi bạn bỏ hẳn trang trùng.

Xong bước đó, Ahrefs nhắc sửa các link trong site đang trỏ về bài cũ cho trỏ thẳng sang bài giữ lại. Vì sao việc này quan trọng thì có ở bài [internal link là gì](/seo/internal-link-la-gi).

Theo ví dụ giả định, chủ shop nhặt các mẹo hay của bài "pha phin ngon như quán" gộp vào bài hướng dẫn, rồi đặt redirect 301 từ bài kia về bài hướng dẫn. Bài "lỗi khi pha phin" cứ để yên làm việc của nó.

### Vì sao không bắt đầu bằng canonical, noindex hay "bỏ tối ưu"?

Nhắc nhanh 2 thuật ngữ: canonical là thẻ báo Google đâu là địa chỉ chính giữa các bản nội dung trùng nhau ([canonical tag là gì](/seo/canonical-tag-la-gi)), noindex là lệnh bảo Google đừng đưa trang vào kết quả tìm kiếm ([noindex là gì](/seo/noindex-la-gi)).

| Cách làm | Vì sao không phải cách sửa chính |
|---|---|
| Canonical | Ahrefs nói chỉ hợp với trang gần trùng nhau. Tài liệu Google dành canonical cho lúc bạn vẫn cần giữ trang trùng còn sống. |
| Noindex | Ahrefs gọi đây là cách sửa tệ. Google không khuyến nghị dùng noindex để chọn URL chính trong cùng một site. |
| "Bỏ tối ưu" (xóa bớt từ khóa khỏi bài) | Ahrefs nói không thể bỏ tối ưu một trang cho riêng một từ khóa mà không vạ lây các từ khóa khác. |

Canonical và noindex không vô dụng, chỉ là sinh ra cho bài toán khác. Khuyến nghị về noindex của Google cũng nằm trong tài liệu về trang trùng lặp, không viết riêng cho cannibalization.

### Có nên xóa bài không?

Theo Ahrefs, chỉ xóa khi chắc chắn trang không còn giá trị gì. Xóa xong vẫn nên redirect về một trang liên quan. Nhớ phép thử ở trên: một bài yếu ở từ khóa chính vẫn có thể đang kéo người đọc về từ nhiều từ khóa ngách. Nút xóa là nút dễ bấm nhất trong trang quản trị, cũng là nút khó hoàn tác nhất.

## Làm sao tránh từ đầu?

Mỗi ý định tìm kiếm giao cho một trang. Viết nhiều bài quanh một chủ đề vẫn bình thường, miễn mỗi bài trả lời một câu hỏi khác.

3 thói quen nhỏ:

- **Gán từ khóa cho trang:** một bảng đơn giản ghi từ khóa nào, ý định nào thuộc URL nào, dân SEO gọi là keyword map. Làm ngay từ bước [nghiên cứu từ khóa](/seo/nghien-cuu-tu-khoa-la-gi).
- **Sắp bài theo cụm chủ đề:** một trang trụ cột cho câu hỏi lớn, mỗi bài vệ tinh trả lời một câu hỏi hẹp, xem [topic cluster là gì](/seo/topic-cluster-la-gi).
- **Ghi từ khóa chính vào brief:** chốt câu hỏi của bài ngay trong [content brief](/seo/content-brief-la-gi). Người viết trùng lên bài cũ của bạn nhiều khi chính là bạn của 2 năm sau, lúc đã quên sạch mình từng viết gì.

Theo ví dụ giả định, nếu bảng đã ghi "cách pha cà phê phin" thuộc bài hướng dẫn, thì lúc nảy ý "pha phin ngon như quán", chủ shop thêm một mục mẹo vào bài cũ thay vì tạo URL mới. Giống phân việc ở quầy từ sáng: mỗi câu hỏi cử đúng một người trả lời.

Đây là thói quen cho ngăn nắp, không phải công thức lên top.

## Câu hỏi thường gặp

### Công cụ SEO báo site bị cannibalization, có cần sửa ngay không?

Chưa cần vội. Theo Ahrefs, không phải từ khóa nào có từ 2 URL trở lên cũng là bị ăn thịt từ khóa. Kiểm tra lại trong Search Console bằng mẹo ở trên, đối chiếu đủ 3 dấu hiệu rồi hãy gộp hay xóa.

### Dùng toán tử site: để kiểm tra có được không?

Được, nhưng nhiễu. Gõ `site:tenmien.com "chủ đề"` vào Google sẽ ra các trang của site có nhắc chữ đó. Theo Ahrefs, danh sách thường lẫn nhiều trang không liên quan. Theo mình, cách này chỉ giúp nhớ site có những bài nào về chủ đề đó, không cho biết trang nào thật sự hiện trước người tìm.

## Kết luận

- **Keyword cannibalization là gì:** nhiều trang cùng site chen nhau trả lời một câu hỏi và kéo kết quả chung đi xuống, như 3 nhân viên cùng nói chen trước một vị khách.
- **Có phải lúc nào cũng là lỗi:** không. Chỉ đáng sửa khi các trang cùng ý định tìm kiếm, thay nhau lên xuống và cùng không lên nổi.
- **Kiểm tra ở đâu:** báo cáo Hiệu suất trong Search Console, lọc theo truy vấn rồi xem tab Trang.
- **Xử lý thế nào:** gộp về một trang, redirect 301, sửa link nội bộ. Canonical, noindex hay nút xóa để sau cùng.

Site của bạn có 2 bài nào đang trả lời chung một câu hỏi không? Thử mở tab Trang cho truy vấn quan trọng nhất của mình xem.
