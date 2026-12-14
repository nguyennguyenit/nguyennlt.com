---
title: 'Crawl budget là gì? Khi nào cần lo, cách hoạt động và cách tối ưu'
seoTitle: 'Crawl budget là gì? Khi nào cần lo và cách tối ưu'
description: 'Giải thích khái niệm crawl budget, phạm vi áp dụng, các yếu tố liên quan, cách quản lý danh sách URL và các câu hỏi thường gặp.'
pubDatetime: 2026-12-13T00:00:00.000Z
category: SEO
tags: ['SEO', 'Google', 'Technical SEO']
draft: false
featured: false
author: nguyennlt
ogImage: /images/blog/crawl-budget-la-gi/crawl-budget-co-the-va-muon.webp
lang: vi
---

> **Trả lời nhanh:** Crawl budget là tập hợp URL mà Google có thể và muốn thu thập dữ liệu trên một site.
> - **Web nhỏ có cần lo không?** Nếu site không có nhiều trang thay đổi nhanh hoặc các trang có vẻ được thu thập dữ liệu ngay trong ngày xuất bản, bạn không cần đọc hướng dẫn này.
> - **Crawl budget do gì quyết định?** Nó được quyết định bởi 2 yếu tố chính: crawl capacity limit và crawl demand.
> - **Dùng noindex có tiết kiệm được không?** Không, vì Google vẫn gửi yêu cầu tới trang rồi mới bỏ khi thấy thẻ meta hoặc header noindex trong HTTP response.
> - **Có tăng được crawl budget không?** Có 2 cách: thêm tài nguyên máy chủ khi site không thể được thu thập dữ liệu vì giới hạn năng lực máy chủ phía bạn, hoặc tối ưu chất lượng nội dung cho sản phẩm Google nhắm tới.

Bạn tự làm web hoặc tự học SEO rồi nghe người ta nhắc tới crawl budget (ngân sách thu thập dữ liệu). Nghe tới chữ "ngân sách", nhiều bạn giật mình lo bài viết mới của mình bị Google bỏ sót ngoài cổng.

Bài viết này giải đáp các câu hỏi cốt lõi cho người mới. Bạn sẽ biết crawl budget là gì, khi nào cần lo và yếu tố nào quyết định nó. Phần sau chỉ rõ cách giúp Google thu thập dữ liệu gọn hơn và cách tăng crawl budget.

## Crawl budget là gì?

Không gian web gần như vô hạn, vượt quá khả năng của Google để khám phá mọi URL công khai. Vì vậy, thời gian và tài nguyên Google dành để thu thập dữ liệu một site luôn có giới hạn. Phần tài nguyên được phân bổ đó thường được gọi là crawl budget của site.

![Ba khối nối bằng dấu cộng và dấu bằng: Có thể thu thập (máy chủ chịu được, crawl capacity limit) cộng Muốn thu thập (trang đáng thu thập, crawl demand) bằng Crawl budget (tập hợp URL của site).](/images/blog/crawl-budget-la-gi/crawl-budget-co-the-va-muon.webp)

_Crawl budget là tập hợp URL Google có thể và muốn thu thập trên một site._

Gộp cả khả năng thu thập lẫn nhu cầu thu thập, [tài liệu của Google Crawling Infrastructure định nghĩa crawl budget](https://developers.google.com/crawling/docs/crawl-budget) là tập hợp URL Google có thể và muốn thu thập dữ liệu.

Ví dụ, địa chỉ `https://www.example.com/` và `https://code.example.com/` được tính là 2 site khác nhau và có crawl budget riêng.

## Site của bạn có cần lo về crawl budget không?

Hướng dẫn tối ưu crawl budget mô tả cách tối ưu việc Google thu thập dữ liệu trên các site rất lớn và cập nhật thường xuyên. Các khuyến nghị trong hướng dẫn này nhìn chung là cách làm tốt, nhưng đây là tài liệu nâng cao dành cho một số loại site nhất định.

![Ba thẻ: từ 1 triệu trang đổi mỗi tuần; từ 10.000 trang đổi hằng ngày; nhiều URL Discovered - currently not indexed. Khối nét đứt bên dưới: site nhỏ có trang được thu thập ngay trong ngày thì chưa cần lo.](/images/blog/crawl-budget-la-gi/crawl-budget-khi-nao-can-lo.webp)

_Hướng dẫn tối ưu crawl budget chủ yếu dành cho site lớn hoặc đổi nhanh, không phải site nhỏ._

Nếu site không có nhiều trang thay đổi nhanh, hoặc trang có vẻ được thu thập dữ liệu ngay trong ngày xuất bản, bạn không cần đọc hướng dẫn tối ưu này. Riêng với Google Search, giữ sitemap luôn cập nhật và thường xuyên xem báo cáo Page Indexing là đủ.

Cụ thể, hướng dẫn nâng cao này chủ yếu dành cho các loại site sau:

| Nhóm site | Dấu hiệu nhận biết theo Google |
|---|---|
| Site lớn | Từ 1 triệu trang riêng biệt trở lên, nội dung thay đổi ở mức vừa phải (mỗi tuần 1 lần). |
| Site trung bình trở lên | Từ 10.000 trang riêng biệt trở lên, nội dung thay đổi rất nhanh (hằng ngày). |
| Site tồn đọng URL chưa lập chỉ mục | Có một tỷ lệ lớn tổng số URL bị Search Console xếp vào trạng thái Discovered - currently not indexed. |

Trang web của bạn hiện có tới 10.000 trang riêng biệt hay rơi vào trạng thái tồn đọng trên chưa?

## Crawl budget do yếu tố nào quyết định?

Crawl budget của một site được quyết định bởi 2 yếu tố chính: crawl capacity limit (giới hạn khả năng thu thập dữ liệu) và crawl demand (nhu cầu thu thập dữ liệu). Kể cả khi chưa chạm crawl capacity limit, nếu crawl demand thấp thì Google vẫn thu thập dữ liệu site ít hơn.

### Crawl capacity limit (giới hạn khả năng thu thập dữ liệu)

Google muốn thu thập dữ liệu site mà không làm quá tải máy chủ của bạn. Để tránh điều đó, crawler của Google tính ra một mức giới hạn gọi là crawl capacity limit, hay còn gọi là hostload. Giới hạn này khống chế tổng thời gian máy chủ giữ kết nối mở cho Google, tính cả số kết nối song song và thời lượng của chúng.

Mọi site đều bắt đầu với cùng một crawl capacity limit mặc định và thận trọng. Nếu có nhu cầu thu thập nhiều hơn và site vẫn ổn định, hệ thống của Google sẽ tự điều chỉnh giới hạn này theo thời gian:

- **Khi giới hạn tăng lên:** Nếu site phản hồi ổn định và thời gian phản hồi (gồm độ trễ và Time-to-First Byte) giữ nguyên hoặc cải thiện, giới hạn tăng lên. Lúc đó, Google có thể dùng nhiều kết nối hơn để thu thập dữ liệu.
- **Khi giới hạn giảm xuống:** Nếu site chậm đi, hoặc trả về lỗi máy chủ (mã HTTP 5xx) hay tín hiệu giới hạn tốc độ (như HTTP 429), giới hạn sẽ giảm. Kết quả là Google thu thập dữ liệu ít hơn.

Tài nguyên của Google tuy lớn nhưng vẫn hữu hạn. Vì vậy, Google phải ưu tiên phân bổ tài nguyên thu thập dữ liệu trên toàn web.

### Crawl demand (nhu cầu thu thập dữ liệu)

Mỗi crawler của Google có "nhu cầu" thu thập dữ liệu riêng, do những yếu tố riêng của crawler đó quyết định. Với Googlebot, nhu cầu này thay đổi theo quy mô site, tần suất cập nhật, chất lượng trang và mức độ liên quan khi so với các site khác.

Một số yếu tố tác động tới crawl demand gồm:

- **Perceived inventory:** Khi không có chỉ dẫn từ bạn, Google cố thu thập dữ liệu tất cả hoặc phần lớn URL mà Google biết trên site. Nếu nhiều URL trong số đó trùng lặp hoặc bạn không muốn chúng được thu thập (như trang đã gỡ, trang không quan trọng), việc này làm phí nhiều thời gian thu thập. Đây là yếu tố bạn kiểm soát tích cực được nhiều nhất.
- **Độ phổ biến:** Các URL phổ biến hơn trên Internet thường được thu thập dữ liệu thường xuyên hơn để giữ chúng mới hơn trong hệ thống của Google.
- **Độ cũ (staleness):** Hệ thống của Google muốn thu thập lại tài liệu đủ thường xuyên để nhận ra mọi thay đổi trên trang.

Bên cạnh đó, các sự kiện trên toàn site như chuyển site có thể làm tăng crawl demand để Google xử lý lại nội dung dưới các URL mới.

## Cách giúp Google thu thập dữ liệu hiệu quả hơn

Nguyên tắc gốc là quản lý danh sách URL: dùng công cụ phù hợp để báo Google trang nào nên và không nên thu thập dữ liệu. Nếu Google tốn quá nhiều thời gian thu thập những URL thừa, crawler có thể không khám phá phần còn lại của site, hoặc có thể không tăng crawl budget của bạn.

![Ba thẻ gạch X đỏ: URL trùng lặp, trang soft 404, chuỗi chuyển hướng dài, cùng dẫn tới khối đồng hồ Tốn thời gian thu thập, rồi tới ô nét đứt: phần còn lại của site có thể bị bỏ sót.](/images/blog/crawl-budget-la-gi/crawl-budget-url-thua-ton-thoi-gian.webp)

_URL thừa tốn thời gian thu thập, nên crawler có thể chưa khám phá phần còn lại của site._

Bảng dưới đây gom các việc cụ thể từ hướng dẫn của Google và lý do chúng giúp việc thu thập gọn hơn:

| Việc nên làm | Tác dụng với việc thu thập dữ liệu |
|---|---|
| Gộp và loại bỏ nội dung trùng lặp | Giúp việc thu thập tập trung vào nội dung riêng biệt thay vì chạy theo nhiều URL riêng biệt. |
| Trả mã trạng thái `404` hoặc `410` cho trang đã gỡ vĩnh viễn | Google không quên URL mà Google đã biết, nhưng mã `404` là tín hiệu mạnh để không thu thập lại URL đó. |
| Kiểm tra lỗi soft `404` trong báo cáo Page Indexing | Trang soft `404` vẫn tiếp tục bị thu thập và làm phí crawl budget; xem báo cáo Page Indexing để tìm lỗi soft `404`. |
| Giữ sitemap luôn cập nhật | Google đọc sitemap thường xuyên, nên hãy đưa vào mọi nội dung bạn muốn Google thu thập. |
| Thêm thẻ `<lastmod>` nếu site có nội dung được cập nhật | Nếu site có nội dung được cập nhật, Google khuyến nghị thêm thẻ `<lastmod>`. |
| Tránh chuỗi chuyển hướng dài | Chuỗi chuyển hướng dài ảnh hưởng xấu tới việc thu thập dữ liệu. |
| Tốc độ tải và hiển thị trang | Nếu Google tải và hiển thị trang nhanh hơn, Google có thể đọc được nhiều nội dung hơn từ site. |
| Hỗ trợ mã trạng thái HTTP `304` (Not Modified) | Khi trang không đổi từ lần thu thập gần nhất, mã `304` báo Google dùng lại bản đã lưu, giúp tiết kiệm băng thông và tài nguyên máy chủ. |
| Kiểm tra sự cố truy cập trong lúc thu thập dữ liệu | Kiểm tra xem site có gặp sự cố truy cập nào trong lúc được thu thập không, và tìm cách làm việc thu thập hiệu quả hơn. |

Nếu không thể gộp những trang không quan trọng đó như mô tả ở mục đầu tiên, hãy chặn chúng bằng `robots.txt`. Ví dụ gồm các trang cuộn vô hạn lặp lại thông tin trên các trang đã liên kết, hoặc các bản sắp xếp khác nhau của cùng một trang.

Chặn URL bằng `robots.txt` ngăn Google thu thập dữ liệu chúng. Cách này cũng giảm đáng kể khả năng các URL đó được hệ thống khác của Google xử lý, như được lập chỉ mục trên Google Search. Nếu bạn mới làm quen với tệp này, bài [robots.txt là gì](/seo/robots-txt-la-gi) sẽ giúp bạn nắm rõ công dụng và cú pháp cơ bản trước khi chỉnh sửa.

## Những cách tối ưu crawl budget dễ dùng sai

### Dùng noindex để tiết kiệm crawl budget

Google khuyến nghị không dùng `noindex` để chặn thu thập dữ liệu và tiết kiệm crawl budget. Lý do là Google vẫn phải gửi yêu cầu tới trang đó, rồi mới bỏ trang khi đọc thấy thẻ meta hoặc header `noindex` trong HTTP response. Cách làm này vẫn tốn thời gian thu thập dữ liệu của site.

### Dùng robots.txt để chuyển crawl budget tạm thời

Bạn cũng không nên dùng `robots.txt` để tạm thời chuyển crawl budget sang trang khác. Hãy chỉ dùng `robots.txt` để chặn những trang hoặc tài nguyên mà bạn hoàn toàn không muốn Google thu thập dữ liệu.

Thực tế, Google sẽ không chuyển phần crawl budget vừa trống sang trang khác, trừ khi Google đã chạm crawl capacity limit của site.

## Làm sao để tăng crawl budget?

Theo [hướng dẫn tối ưu của Google Crawling Infrastructure](https://developers.google.com/crawling/docs/crawl-budget), có 2 cách để tăng crawl budget cho một site:

1. **Thêm tài nguyên máy chủ:** Cách này áp dụng nếu site không được thu thập dữ liệu vì giới hạn năng lực máy chủ phía bạn, ví dụ công cụ URL Inspection báo `Hostload exceeded`. Khi đó, hãy thêm tài nguyên máy chủ nếu điều đó hợp lý với việc kinh doanh của bạn.
2. **Tối ưu chất lượng nội dung cho sản phẩm Google bạn nhắm tới:** Google quyết định tài nguyên thu thập dữ liệu cho mỗi site dựa trên các yếu tố liên quan tới từng sản phẩm Google. Riêng với Google Search, các yếu tố này gồm độ phổ biến, giá trị tổng thể với người dùng, mức độ độc đáo của nội dung và năng lực phục vụ.

## Câu hỏi thường gặp

### Hai địa chỉ khác hostname có dùng chung crawl budget không?

`https://www.example.com/` và `https://code.example.com/` được tính là 2 site khác nhau, mỗi site có crawl budget riêng.

### Chặn URL bằng robots.txt có giúp trang khác được thu thập ngay không?

Google sẽ không chuyển phần crawl budget vừa trống sang trang khác, trừ khi Google đã chạm crawl capacity limit của site.

### Trang đã xóa nên chặn bằng robots.txt hay trả mã 404/410?

Với trang đã gỡ vĩnh viễn, bạn nên trả mã trạng thái `404` hoặc `410`. Google không quên URL đã biết, nhưng mã `404` là tín hiệu mạnh để không thu thập lại URL đó. Ngược lại, URL bị chặn sẽ nằm trong hàng đợi thu thập lâu hơn nhiều và sẽ được thu thập lại khi bỏ chặn.

## Kết luận

- **Hiểu đúng khái niệm:** Crawl budget của một site là tập hợp URL mà Google có thể và muốn thu thập dữ liệu.
- **Biết khi nào cần lo:** Nếu site không có nhiều trang thay đổi nhanh hoặc các trang có vẻ được thu thập dữ liệu ngay trong ngày xuất bản, bạn không cần đọc hướng dẫn này.
- **Tập trung vào thứ kiểm soát được:** Danh sách URL Google biết trên site là yếu tố bạn kiểm soát tích cực được nhiều nhất.
- **Muốn tăng thì làm đúng gốc:** Có 2 cách tăng crawl budget: xử lý nút thắt năng lực máy chủ khi cần thiết hoặc nâng chất lượng nội dung cho sản phẩm Google nhắm tới.

Website của bạn hiện đang vướng ở trang trùng lặp hay tốc độ phản hồi máy chủ?

Để biết cách ẩn trang khỏi kết quả tìm kiếm, bạn đọc tiếp bài [noindex là gì](/seo/noindex-la-gi) để nắm rõ cách khai báo và điểm khác với `robots.txt`.
