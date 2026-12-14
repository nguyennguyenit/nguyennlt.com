---
title: 'noindex là gì? Cách khai báo, khác gì robots.txt và cách kiểm tra'
seoTitle: 'noindex là gì? Cách khai báo và kiểm tra trên Google'
description: 'Bài viết giải thích noindex là gì, so sánh với robots.txt, cách khai báo, các câu hỏi thường gặp và cách kiểm tra.'
pubDatetime: 2026-12-11T00:00:00.000Z
category: SEO
tags: ['SEO', 'Google', 'Technical SEO']
draft: false
featured: false
author: nguyennlt
ogImage: /images/blog/noindex-la-gi/noindex-khong-lap-chi-muc.webp
lang: vi
---

> **Trả lời nhanh:** noindex là quy tắc đặt bằng thẻ `<meta>` hoặc HTTP response header để ngăn công cụ tìm kiếm hỗ trợ nó, như Google, lập chỉ mục nội dung.
> - **Khai báo bằng cách nào?** Đặt thẻ `<meta>` trên trang hoặc trả về HTTP header `X-Robots-Tag` trong response, 2 cách này có cùng tác dụng.
> - **Đặt trong robots.txt được không?** Không, Google không hỗ trợ khai báo quy tắc noindex trong file `robots.txt`.
> - **Gắn rồi vẫn còn trên Google vì sao?** Có lẽ vì Google chưa thu thập lại trang, hoặc `robots.txt` đang chặn URL khiến crawler không thấy thẻ.
> - **Kiểm tra bằng cách nào?** Dùng công cụ URL Inspection để xem HTML Googlebot nhận được và theo dõi báo cáo Page Indexing trong Search Console.

Bạn tự làm web rồi muốn ẩn vài trang khỏi kết quả tìm kiếm, đọc hướng dẫn thấy nhắc tới noindex nhưng lại lẫn sang robots.txt.

Bài viết này giải thích noindex là gì, khác gì với chặn bằng robots.txt và các cách khai báo. Bạn cũng sẽ biết ý nghĩa quy tắc none, lý do gắn rồi trang vẫn còn trên Google và cách kiểm tra lại.

## noindex là gì?

noindex là quy tắc đặt bằng thẻ `<meta>` hoặc HTTP response header nhằm ngăn công cụ tìm kiếm hỗ trợ quy tắc này, như Google, lập chỉ mục nội dung. Quy tắc này báo cho hệ thống không hiển thị trang, media hoặc tài nguyên đó trong kết quả tìm kiếm. Nếu bạn không khai báo noindex, trang, media hoặc tài nguyên đó có thể được lập chỉ mục và xuất hiện trên kết quả tìm kiếm.

![Thẻ Trang có noindex, mũi tên tới khối Công cụ tìm kiếm như Google kèm kính lúp, rồi bị biển STOP chặn trước hộp nét đứt Không lập chỉ mục nội dung có dấu X đỏ. Tiêu đề: noindex.](/images/blog/noindex-la-gi/noindex-khong-lap-chi-muc.webp)

_noindex ngăn các công cụ tìm kiếm hỗ trợ quy tắc này, như Google, lập chỉ mục nội dung._

Theo [Google Search Central](https://developers.google.com/search/docs/crawling-indexing/block-indexing), khi Googlebot thu thập dữ liệu và đọc được thẻ hoặc header này, Google sẽ loại hoàn toàn trang đó khỏi Google Search. Việc loại bỏ này diễn ra bất kể các site khác có liên kết tới trang đó hay không.

## noindex khác chặn bằng robots.txt ở đâu?

Nhiều người mới tự làm web hay gộp chung 2 thứ này, nhưng thực tế Google không hỗ trợ khai báo quy tắc noindex trong file `robots.txt`. Nếu bạn chưa nắm rõ file này dùng để làm gì, đọc thêm bài [robots.txt là gì](/seo/robots-txt-la-gi) trước khi chỉnh sửa cấu hình.

![Bốn bước nối mũi tên: robots.txt chặn URL, Googlebot không vào được trang, Không thấy thẻ noindex, Trang vẫn có thể còn trên Google. Tiêu đề: Vì sao noindex không có tác dụng?](/images/blog/noindex-la-gi/noindex-bi-robots-chan.webp)

_Nếu robots.txt chặn URL, Googlebot không đọc được thẻ noindex nên trang vẫn có thể còn trên Google._

Thẻ meta robots và HTTP header `X-Robots-Tag` được phát hiện khi một URL được thu thập dữ liệu. Google phải thu thập dữ liệu trang thì mới thấy được thẻ `<meta>` và HTTP header. Các cài đặt này chỉ được đọc và tuân theo nếu crawler được phép truy cập những trang chứa chúng.

Nếu một trang bị chặn thu thập dữ liệu qua `robots.txt`, [mọi quy tắc lập chỉ mục hoặc hiển thị sẽ không được tìm thấy và bị bỏ qua](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag). Vì vậy, nếu muốn các quy tắc lập chỉ mục hoặc hiển thị được tuân theo, những URL chứa quy tắc đó không được bị chặn thu thập dữ liệu.

| Tiêu chí | Dùng `noindex` | Liên quan tới `robots.txt` |
|---|---|---|
| Cách đặt | Đặt bằng thẻ `<meta>` hoặc HTTP response header | Khai báo quy tắc `noindex` trong file `robots.txt` không được Google hỗ trợ |
| Thu thập dữ liệu | Googlebot thu thập dữ liệu trang để đọc được thẻ hoặc header | Có thể file `robots.txt` đang chặn URL với các crawler web của Google, nên chúng không thấy được thẻ |
| Khi dùng chung | Chỉ được đọc và tuân theo nếu crawler được phép truy cập trang chứa quy tắc | Nếu một trang bị chặn thu thập dữ liệu qua file `robots.txt`, mọi thông tin về quy tắc lập chỉ mục hoặc hiển thị sẽ không được tìm thấy và do đó bị bỏ qua |

## Khai báo noindex bằng cách nào?

Có 2 cách triển khai noindex: bằng thẻ `<meta>` và bằng HTTP response header. 2 cách này có cùng tác dụng; bạn chọn cách thuận tiện hơn cho site và phù hợp với loại nội dung.

![Thẻ Thẻ meta trên trang và thẻ Header X-Robots-Tag cùng dẫn tới khối noindex, ghi chú cùng tác dụng. Ô nét đứt bên dưới: chữ robots.txt bị gạch X đỏ, cạnh nhãn Google không hỗ trợ noindex ở đây.](/images/blog/noindex-la-gi/noindex-hai-cach-khai-bao.webp)

_Thẻ meta và header X-Robots-Tag có cùng tác dụng; Google không hỗ trợ noindex trong robots.txt._

| Cách khai báo | Dùng cho | Ghi chú |
|---|---|---|
| Thẻ `<meta>` (`robots meta tag`) | Kiểm soát từng trang HTML riêng lẻ | Đặt thẻ `<meta>` `noindex` vào phần `<head>` của trang để ngăn các công cụ tìm kiếm hỗ trợ nó lập chỉ mục |
| HTTP header `X-Robots-Tag` | Mọi quy tắc của robots meta tag và tài nguyên không phải HTML như file PDF, video, ảnh | Trả về HTTP header `X-Robots-Tag` với giá trị `noindex` hoặc `none` trong response |

### Thẻ meta robots hoạt động như thế nào?

Robots meta tag cho phép bạn kiểm soát chi tiết theo từng trang HTML riêng lẻ về cách trang đó được lập chỉ mục và hiển thị trên Google Search. Để ngăn tất cả công cụ tìm kiếm hỗ trợ quy tắc noindex lập chỉ mục một trang, đặt thẻ `<meta>` `noindex` vào phần `<head>` của trang.

Thuộc tính `name` mang giá trị `robots` cho biết quy tắc áp dụng cho tất cả crawler. Cả thuộc tính `name` và `content` đều không phân biệt chữ hoa chữ thường.

Để nhắm tới một crawler cụ thể, bạn thay giá trị `robots` của thuộc tính `name` bằng user agent token của crawler đó. Google hỗ trợ 2 user agent token trong robots meta tag và bỏ qua các giá trị khác. Trong đó, `googlebot` dành cho tất cả kết quả dạng văn bản, còn `googlebot-news` dành cho kết quả tin tức.

### X-Robots-Tag hoạt động như thế nào?

Thay cho thẻ `<meta>`, bạn có thể trả về HTTP header `X-Robots-Tag` với giá trị `noindex` hoặc `none` trong response. Cách response header này dùng được cho các tài nguyên không phải HTML, như file PDF, video và hình ảnh.

Với các tài nguyên không phải HTML như PDF, video hoặc hình ảnh, cách chặn lập chỉ mục là dùng `X-Robots-Tag` response header thay thế. Mọi quy tắc dùng được trong robots meta tag cũng có thể khai báo dưới dạng `X-Robots-Tag`.

## none có ý nghĩa gì và có kết hợp nhiều quy tắc được không?

Quy tắc `none` tương đương với `noindex, nofollow`. Bạn cũng có thể kết hợp quy tắc `noindex` với các quy tắc khác kiểm soát việc lập chỉ mục. Ví dụ, bạn có thể ghép gợi ý `nofollow` với quy tắc `noindex`.

Bạn tạo chỉ dẫn nhiều quy tắc bằng cách kết hợp các quy tắc robots meta tag bằng dấu phẩy hoặc dùng nhiều thẻ meta. Khi các quy tắc robots xung đột nhau, [quy tắc hạn chế hơn sẽ được áp dụng](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag).

## Vì sao đã gắn noindex mà trang vẫn còn trên Google?

Nếu một trang vẫn xuất hiện trong kết quả, có lẽ vì Google chưa thu thập dữ liệu trang đó kể từ khi bạn thêm quy tắc noindex. Tùy mức độ quan trọng của trang trên internet, Googlebot có thể mất vài tháng mới quay lại thu thập dữ liệu trang đó. Trong trường hợp này, bạn có thể [yêu cầu Google thu thập lại trang bằng công cụ URL Inspection](https://developers.google.com/search/docs/crawling-indexing/block-indexing).

Một lý do khác có thể là file `robots.txt` đang chặn URL đó với các crawler web của Google, nên chúng không thấy được thẻ. Để bỏ chặn trang cho Google, bạn phải sửa file `robots.txt`.

## Cách kiểm tra noindex đã hoạt động chưa

Để kiểm tra việc triển khai noindex có đúng không, bạn dùng công cụ URL Inspection để xem HTML mà Googlebot nhận được khi thu thập dữ liệu trang. Bạn cũng có thể dùng báo cáo Page Indexing trong Search Console để theo dõi các trang trên site mà Googlebot đọc được quy tắc noindex.

## Câu hỏi thường gặp

### Gắn noindex có chắc chắn ẩn trang trên mọi công cụ tìm kiếm không?

Một số công cụ tìm kiếm có thể hiểu quy tắc noindex theo cách khác. Vì vậy, trang của bạn vẫn có thể xuất hiện trong kết quả của các công cụ tìm kiếm khác.

### Không có quyền root trên máy chủ thì có dùng noindex được không?

Có, dùng noindex hữu ích nếu bạn không có quyền root trên máy chủ, vì nó cho phép kiểm soát quyền truy cập site theo từng trang.

### Dùng WordPress, Wix hay Blogger không sửa trực tiếp HTML thì sao?

Nếu bạn dùng CMS như Wix, WordPress hoặc Blogger, bạn có thể không sửa trực tiếp được HTML hoặc không muốn làm vậy. Thay vào đó, CMS có thể có trang cài đặt công cụ tìm kiếm hoặc cơ chế khác để báo cho công cụ tìm kiếm về các thẻ meta.

### Đặt thẻ meta noindex trong phần body của HTML thì Google có chấp nhận không?

Google Search không bắt buộc `robots meta` phải nằm trong phần `head` của HTML. Google Search vẫn chấp nhận thẻ `robots meta` nằm trong phần `body` của tài liệu HTML.

## Kết luận

- **Bản chất:** noindex là quy tắc đặt bằng thẻ `<meta>` hoặc HTTP response header để ngăn công cụ tìm kiếm hỗ trợ nó lập chỉ mục nội dung.
- **Cách chọn:** 2 cách khai báo có cùng tác dụng, bạn chọn cách thuận tiện cho site và phù hợp loại nội dung.
- **Điều kiện giữ hiệu lực:** các URL chứa quy tắc lập chỉ mục hoặc hiển thị không được bị chặn thu thập dữ liệu trong `robots.txt`.

Trước khi đóng bài, bạn tự hỏi 2 câu cho web của mình: bạn muốn ẩn trang nào, và crawler có vào được URL đó để đọc quy tắc chưa?

Nếu bạn muốn hiểu rõ hơn về file robots.txt khi đặt cạnh quy tắc noindex đã nêu trong bài, đọc tiếp bài [robots.txt là gì](/seo/robots-txt-la-gi).
