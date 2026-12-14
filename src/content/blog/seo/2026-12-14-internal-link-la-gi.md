---
title: 'Internal link là gì? Vai trò với Google và cách đặt cho blog nhỏ'
seoTitle: 'Internal link là gì? Vai trò và cách đặt cho blog nhỏ'
description: 'Internal link là gì, vì sao quan trọng với Google, cách tạo liên kết thu thập được, viết anchor text và đặt liên kết nội bộ cho blog nhỏ.'
pubDatetime: 2026-12-14T09:00:00.000Z
category: SEO
tags: ['SEO', 'Internal Link', 'Content']
draft: false
featured: false
author: nguyennlt
ogImage: /images/blog/internal-link-la-gi/il-cau-truc.webp
lang: vi
---

> **Trả lời nhanh:** Liên kết đúng cách nghĩa là mọi trang bạn coi là quan trọng đều đến được qua một hình thức điều hướng, có thể là menu của site hoặc liên kết đặt trên trang.
> - **Vì sao quan trọng với Google?** Google dùng liên kết làm tín hiệu xác định mức liên quan của trang và để tìm trang mới cần thu thập.
> - **Liên kết dạng nào thì Google thu thập được?** Thông thường Google chỉ thu thập được liên kết là phần tử HTML `<a>` có thuộc tính `href`.
> - **Chữ hiển thị của liên kết thế nào là tốt?** Phần chữ nhìn thấy tốt có tính mô tả, ngắn gọn vừa phải và liên quan tới cả trang chứa lẫn trang đích.
> - **Blog nhỏ nên đảm bảo điều gì trước?** Mọi trang bạn quan tâm nên có liên kết từ ít nhất 1 trang khác trên site.

Khi mới làm blog, ai cũng hay tập trung viết bài mới cho đủ lịch đăng mà quên mất việc nối các bài lại với nhau.

Bài viết này giải thích rõ internal link là gì và vì sao Google quan tâm tới liên kết nội bộ. Bạn cũng sẽ nắm được cách tạo liên kết thu thập được, cách viết chữ hiển thị cho liên kết và danh sách kiểm tra cho blog nhỏ.

## Internal link là gì?

Bạn có thể hình dung các bài viết trên blog như các phòng trong cùng một ngôi nhà, còn liên kết nội bộ là cửa nối giữa những phòng đó. Hình ảnh này chỉ để dễ hiểu mối quan hệ giữa các trang, không phải quy chuẩn kỹ thuật.

Để dễ theo dõi các ví dụ trong bài, giả sử bạn đang làm một blog nấu ăn tại nhà trên tên miền `example.com`.

| Tiêu chí | Internal link (liên kết nội bộ) | External link (liên kết ngoài) |
|---|---|---|
| Tác dụng được nêu | Chú ý hơn tới anchor text của liên kết nội bộ có thể giúp người đọc và Google hiểu site dễ hơn và tìm thấy các trang khác trên site | Liên kết ra site khác có thể giúp xây dựng độ tin cậy, ví dụ khi trích dẫn nguồn |

## Vì sao internal link quan trọng với Google?

Phần lớn trang mới mà [Google tìm thấy mỗi ngày là nhờ liên kết](https://developers.google.com/search/docs/fundamentals/seo-starter-guide). Google chủ yếu tìm trang thông qua liên kết từ những trang khác mà họ đã thu thập.

Quá trình này diễn ra ngay trên cấu trúc blog quen thuộc. Một số trang được phát hiện khi Google [lấy được liên kết từ một trang đã biết](https://developers.google.com/search/docs/fundamentals/how-search-works) tới trang mới, ví dụ trang chuyên mục dẫn tới bài blog mới.

Ngoài ra, tài liệu của [Google Search Central nêu rằng Google dùng liên kết](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) làm tín hiệu khi xác định mức liên quan của trang và để tìm trang mới cần thu thập. Liên kết có thể cung cấp thêm ngữ cảnh về chủ đề cho người dùng và công cụ tìm kiếm. Điều này có thể giúp thể hiện hiểu biết của bạn về chủ đề.

## Liên kết thế nào thì Google thu thập được?

Hãy [làm cho liên kết thu thập được](https://developers.google.com/search/docs/essentials) để Google tìm thấy các trang khác trên site qua liên kết trên trang. Thông thường Google chỉ thu thập được liên kết là phần tử HTML `<a>` có thuộc tính `href`.

![Hai khung Link nào Google đi theo được?: khung xanh a href=/seo/sitemap-la-gi với robot giơ ngón cái, ghi Google đi theo được; khung cam span onclick với robot nhún vai, ghi Khó trích xuất URL.](/images/blog/internal-link-la-gi/il-link-doc-duoc.webp)

_Thẻ a có href là liên kết Google đi theo được; span bắt sự kiện onclick thì Google khó trích xuất URL._

Phần lớn liên kết ở định dạng khác sẽ không được crawler của Google phân tích và trích xuất. Cụ thể, Google không trích xuất URL một cách đáng tin cậy từ phần tử `<a>` không có `href` hoặc từ thẻ khác hoạt động như liên kết nhờ sự kiện script.

Trên blog nấu ăn giả định, 3 đoạn mã dưới đây minh họa sự khác nhau giữa liên kết thu thập được và 2 dạng Google không trích xuất URL đáng tin cậy:

```html
<!-- Thu thập được -->
<a href="https://example.com/cach-ham-xuong">cách hầm xương bò</a>

<!-- Không trích xuất URL đáng tin cậy -->
<a>cách hầm xương bò</a>
<span onclick="window.location='https://example.com/cach-ham-xuong'">cách hầm xương bò</span>
```

## Viết anchor text thế nào cho tốt?

Anchor text (còn gọi là link text) là phần chữ nhìn thấy của liên kết, cho người đọc và Google biết về trang được liên kết. Anchor text tốt có tính mô tả, ngắn gọn vừa phải và liên quan tới cả trang chứa liên kết lẫn trang được liên kết.

![Hai cột Anchor text: cột đỏ Chưa tốt gồm bấm vào đây, xem thêm; cột xanh Tốt hơn gồm cách tạo sitemap, canonical tag là gì.](/images/blog/internal-link-la-gi/il-anchor-tot-xau.webp)

_Anchor như bấm vào đây không nói trang đích về gì; anchor mô tả đúng chủ đề giúp cả người đọc lẫn Google._

Anchor text càng tốt thì người đọc càng dễ điều hướng site và Google càng dễ hiểu trang được liên kết nói về gì. Bạn nên viết tự nhiên nhất có thể, đừng nhồi mọi từ khóa liên quan vào anchor vì nhồi từ khóa vi phạm chính sách spam.

Xét ví dụ bài nấu phở bò trỏ sang bài hầm xương trên blog giả định `example.com`, dưới đây là các cách đặt anchor text để đối chiếu:

| Cách viết anchor text | Đối chiếu với hướng dẫn |
|---|---|
| bấm vào đây | Thiếu tính mô tả cho người đọc và Google biết trang đích nói về gì |
| cách hầm xương bò hầm xương nấu phở nước dùng ngon | Nhồi nhiều từ khóa liên quan vào anchor, vi phạm chính sách spam |
| cách hầm xương bò trong veo | Có tính mô tả, ngắn gọn vừa phải và liên quan tới cả hai trang |

Nếu bạn dùng hình ảnh để tạo liên kết, Google dùng thuộc tính `alt` của phần tử `img` làm anchor text. Với một ảnh minh họa nồi nước dùng trên blog giả định, đoạn mã sẽ có dạng như sau:

```html
<a href="https://example.com/cach-ham-xuong">
  <img src="https://example.com/images/ham-xuong.jpg" alt="Cách hầm xương bò lấy nước dùng">
</a>
```

## Cách đặt internal link cho blog nhỏ

Tài liệu [Google Search Console Help khuyến nghị mạnh việc đảm bảo trang chủ được lập chỉ mục](https://support.google.com/webmasters/answer/7440203?hl=en). Từ trang chủ, Google có thể lập chỉ mục các trang khác nếu site có điều hướng đầy đủ và đúng cách.

![Sơ đồ cây: Trang chủ trỏ xuống Chuyên mục SEO và Chuyên mục AI, mỗi chuyên mục trỏ xuống hai ô Bài viết, mũi tên cam nối ngang giữa các bài; khung nét đứt ghi Trang quan trọng nào cũng có ít nhất 1 link trỏ tới.](/images/blog/internal-link-la-gi/il-cau-truc.webp)

_Liên kết nội bộ trong một blog nhỏ: trang chủ dẫn tới chuyên mục, chuyên mục dẫn tới bài, các bài liên quan nối ngang với nhau._

Với blog nhỏ, bạn có thể đối chiếu nhanh các điểm dưới đây:

- **Đường đi từ menu hoặc bài viết.** Liên kết đúng cách nghĩa là mọi trang bạn coi là quan trọng đều đến được qua menu hoặc liên kết đặt trên trang.
- **Không bỏ quên trang quan trọng.** Mọi trang bạn quan tâm nên có liên kết từ ít nhất 1 trang khác trên site.
- **Chú ý câu chứa liên kết.** Với liên kết ngữ cảnh, chữ đứng trước và sau liên kết đều quan trọng nên cần chú ý cả câu.
- **Không xếp liên kết thành chùm.** Đừng đặt nhiều liên kết sát nhau vì người đọc khó phân biệt và mỗi liên kết mất phần chữ xung quanh.
- **Xếp bài theo cấu trúc rõ.** Tổ chức site hợp lý có thể giúp công cụ tìm kiếm và người dùng hiểu các trang liên quan với phần còn lại của site như thế nào.

Trước khi đóng trình soạn thảo bài mới, bạn thử tự hỏi những câu sau nhé. Bạn đã đặt đường link từ các bài cũ liên quan sang bài mới chưa? Người đọc đi từ trang chủ của bạn có tìm thấy các trang quan trọng không?

## Internal link và sitemap liên quan nhau thế nào?

Một số trang khác được phát hiện khi bạn gửi danh sách trang (sitemap) để Google thu thập. Trong mục giải đáp về sitemap, [Google Search Central cho biết nếu các trang được liên kết đúng cách](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview), Google thường phát hiện được phần lớn site.

Điều này có nghĩa là Googlebot có thể tìm thấy mọi trang quan trọng trên site bằng cách đi theo liên kết bắt đầu từ trang chủ. Theo mốc trong tài liệu đó, site nhỏ nghĩa là khoảng 500 trang trở xuống. Thông thường, trên các site lớn, việc đảm bảo mọi trang đều được ít nhất một trang khác trên site liên kết tới khó hơn; do đó, có nhiều khả năng hơn là Googlebot có thể không phát hiện được một số trang mới.

Nếu bạn muốn biết thêm về các định dạng sitemap, cách tạo và cách gửi lên Google, hãy đọc tiếp bài [Sitemap là gì](/seo/sitemap-la-gi).

## Câu hỏi thường gặp

### Khi nào nên dùng thuộc tính nofollow cho liên kết?

Bạn [chỉ nên dùng nofollow khi không tin nguồn](https://developers.google.com/search/docs/crawling-indexing/links-crawlable), không dùng cho mọi liên kết ngoài trên site.

### Nếu chèn anchor text bằng JavaScript thì kiểm tra bằng cách nào?

Nếu bạn chèn anchor text bằng JavaScript, hãy dùng URL Inspection Tool để chắc chắn phần chữ đó có trong HTML đã render.

### Nếu thẻ `<a>` bị trống chữ thì Google lấy anchor text từ đâu?

Khi phần tử `<a>` trống vì lý do nào đó, Google có thể dùng thuộc tính `title` làm anchor text dự phòng.

### Site lớn thì cách tổ chức nội dung có ảnh hưởng tới Google không?

Với site có hơn vài nghìn URL, cách tổ chức nội dung có thể ảnh hưởng tới cách Google thu thập và lập chỉ mục.

## Kết luận

Trước khi rời trang quản trị blog, bạn thử tự hỏi mình 2 câu: bài viết mới đã có liên kết từ trang chủ hay bài cũ nào chưa? Phần chữ hiển thị của từng liên kết có giúp người đọc đoán ngay được trang đích nói về gì không?

Nếu bạn muốn tìm hiểu thêm, hãy đọc tiếp bài [Topic cluster là gì](/seo/topic-cluster-la-gi).
