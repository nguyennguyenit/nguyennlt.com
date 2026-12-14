---
title: 'Canonical tag là gì? Cách Google chọn URL, cách khai báo và lỗi hay gặp'
seoTitle: 'Canonical tag là gì? Cách dùng đúng và lỗi hay gặp'
description: 'Canonical tag là gì, vì sao có trang trùng lặp, cách Google chọn URL đại diện, các cách khai báo đúng và cách kiểm tra trong Search Console.'
pubDatetime: 2026-12-09T00:00:00.000Z
category: SEO
tags: ['Canonical', 'SEO', 'Google', 'Technical SEO']
draft: false
featured: false
author: nguyennlt
ogImage: /images/blog/canonical-tag-la-gi/canonical-nhieu-url-mot-noi-dung.webp
lang: vi
---

> **Trả lời nhanh:** Thẻ `rel="canonical"` là phần tử trong phần `head` của HTML dùng để chỉ ra rằng một trang khác đại diện cho nội dung của trang này.
> - **Canonical hóa để làm gì?** Đó là quá trình chọn URL đại diện cho 1 nội dung để Google chỉ hiển thị 1 phiên bản trong kết quả tìm kiếm.
> - **Khai canonical thì Google có bắt buộc nghe theo không?** Không, khai báo canonical chỉ là gợi ý chứ không phải quy tắc, nên Google có thể chọn trang khác.
> - **Không khai canonical thì có sao không?** Có một ít nội dung trùng lặp là bình thường, không vi phạm chính sách spam và Google tự chọn URL tốt nhất để hiển thị.
> - **Kiểm tra URL nào đang được chọn ở đâu?** Dùng công cụ Kiểm tra URL để xem Google coi trang nào là canonical, vì Google có thể chọn URL khác.

Lo sợ bị Google đánh giá trùng lặp nội dung, nhiều người vội tìm đủ cách chặn hoặc xóa bớt URL.

Bài viết này giúp bạn hiểu canonical tag là gì, vì sao xuất hiện nhiều URL trùng lặp và cách Google chọn trang đại diện. Bạn cũng sẽ nắm được các cách khai báo đúng, những lỗi hay gặp và cách kiểm tra trong Search Console.

## Canonical tag là gì?

Canonical tag (thẻ `rel="canonical"`) là phần tử đặt trong phần `head` của HTML để chỉ ra rằng một trang khác đại diện cho nội dung của trang này. Khi web có một nhóm trang trùng lặp, quá trình [canonical hóa giúp Google chọn ra 1 URL đại diện nhất](https://developers.google.com/search/docs/crawling-indexing/canonicalization) gọi là URL canonical.

![Ba thẻ URL A, URL B, URL C nằm trong ô nét đứt cùng một nội dung, mũi tên dẫn tới khối URL canonical rồi tới khối Kết quả tìm kiếm: 1 phiên bản. Tiêu đề: Canonical hóa: chọn URL đại diện.](/images/blog/canonical-tag-la-gi/canonical-nhieu-url-mot-noi-dung.webp)

_Canonical hóa giúp Google chọn 1 URL đại diện cho một nhóm trang trùng lặp và chỉ hiển thị một phiên bản._

Quá trình này thường được gọi là khử trùng lặp. Quá trình này giúp Google chỉ hiển thị một phiên bản của nội dung trùng lặp trong kết quả tìm kiếm.

Để dễ hình dung, bạn có thể coi URL canonical như bản gốc nộp lưu chiểu, còn các URL kia là bản sao để tiện phát hành. Đây chỉ là cách ví von để nắm quan hệ giữa các trang, không phải mô tả kỹ thuật của hệ thống tìm kiếm.

Dưới đây là những vai trò chính của trang đại diện:

- **Đánh giá chất lượng tập trung:** Google dùng trang canonical làm nguồn chính để đánh giá nội dung và chất lượng.
- **Gom tín hiệu về 1 chỗ:** Khai canonical giúp gom các tín hiệu (như link trỏ tới) của các URL riêng lẻ về 1 URL ưu tiên.
- **Tiết kiệm công thu thập:** Khai canonical giúp tránh tốn thời gian thu thập dữ liệu cho trang trùng lặp.

## Vì sao một nội dung có nhiều URL?

Để thấy chuyện này xảy ra tự nhiên thế nào, giả sử bạn đang tự vận hành một shop bán áo thun online (đây là ví dụ giả định xuyên suốt bài viết).

Nguyên nhân đầu tiên là biến thể theo giao thức, ví dụ bản HTTP và HTTPS của cùng một site. Với shop giả định đó, cùng 1 trang áo thun trắng có thể tồn tại ở cả bản HTTP và HTTPS.

Nguyên nhân thứ 2 đến từ chức năng của site, ví dụ kết quả sắp xếp và lọc của trang danh mục. Với shop giả định đó, kết quả sắp xếp và lọc của trang danh mục là một ví dụ về chức năng của site tạo nội dung trùng lặp.

Tin nhẹ đầu cho bạn là có một ít nội dung trùng lặp trên site là bình thường và không vi phạm chính sách spam của Google.

## Google chọn URL canonical thế nào?

Nhiều người mới gắn thẻ `rel="canonical"` xong thường nghĩ Google chắc chắn phải lấy đúng URL mình ghi. Thực tế có đúng như vậy không?

![Người que cầm thẻ Trang A với bong bóng Bạn khai: trang A, mũi tên nét đứt tới khối Google với bong bóng Có thể chọn trang khác, rồi mũi tên tới thẻ Trang B. Ở giữa có ô nét đứt gợi ý, không phải quy tắc.](/images/blog/canonical-tag-la-gi/canonical-chi-la-goi-y.webp)

_Khai báo canonical là gợi ý, không phải quy tắc: Google có thể chọn trang canonical khác._

Bạn có thể báo lựa chọn của mình cho Google, nhưng Google có thể chọn trang canonical khác; khai báo canonical là gợi ý, không phải quy tắc. Ngoài ra, không cách nào là bắt buộc, vì nếu bạn không khai canonical, Google sẽ tự xác định phiên bản URL tốt nhất để hiển thị.

Với các bản trùng lặp theo giao thức, [Google ưu tiên trang HTTPS hơn trang HTTP tương đương](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) khi chọn canonical, trừ khi có vấn đề hoặc tín hiệu mâu thuẫn.

Sau khi chọn được bản đại diện, trang canonical được thu thập dữ liệu thường xuyên nhất. Các trang trùng lặp được thu thập ít hơn để giảm tải cho site.

## Các cách khai canonical và mức độ tín hiệu

Ngoài thẻ `rel="canonical"` trong phần `head` của HTML, Google Search Central còn nêu các cách khác như chuyển hướng, HTTP header `rel="canonical"` hay đưa URL vào sitemap. Các cách này có thể cộng dồn, nên dùng từ 2 cách trở lên làm tăng khả năng URL canonical bạn muốn xuất hiện trong kết quả tìm kiếm.

![Ba thẻ xếp dọc kèm thanh đo: Chuyển hướng và Thẻ canonical (HTML hoặc HTTP header) là tín hiệu mạnh, Sitemap là tín hiệu yếu. Ô nét đứt bên cạnh ghi dùng từ 2 cách trở lên: cộng dồn.](/images/blog/canonical-tag-la-gi/canonical-muc-do-tin-hieu.webp)

_Chuyển hướng và thẻ canonical là tín hiệu mạnh, sitemap là tín hiệu yếu; dùng từ 2 cách trở lên thì cộng dồn._

Bảng dưới đây tóm tắt từng cách khai báo theo mức độ tín hiệu và tình huống áp dụng:

| Cách khai báo | Mức độ tín hiệu | Khi nào dùng |
|---|---|---|
| Chuyển hướng (redirect) | Tín hiệu mạnh rằng đích chuyển hướng nên thành canonical | Dùng khi muốn bỏ các trang trùng lặp đang có |
| Thẻ `link rel="canonical"` trong HTML | Tín hiệu mạnh rằng URL được chỉ định nên thành canonical | Chỉ dùng được cho trang HTML, không cho file như PDF |
| HTTP header `rel="canonical"` | Tín hiệu mạnh rằng URL được chỉ định nên thành canonical | Dùng cho file không phải HTML như PDF |
| Đưa URL vào sitemap | Tín hiệu yếu giúp URL đó thành canonical | Dùng kết hợp cùng các cách khác để tăng khả năng URL mong muốn xuất hiện |

Có 2 cách cung cấp chú thích `rel="canonical"`: thẻ `link` trong phần `head` của HTML và HTTP header. Nên chọn 1 trong 2 cách đó và dùng theo cách đó. Dùng cả 2 cùng lúc tuy được hỗ trợ nhưng dễ sai hơn.

## Cách đặt thẻ rel="canonical" đúng

Thêm phần tử `<link>` có thuộc tính `rel="canonical"` vào phần `<head>` của các trang trùng lặp, trỏ tới trang canonical, ví dụ với tên miền giả định example.com:

```html
<head>
  <link rel="canonical" href="https://example.com/ao-thun-trang" />
</head>
```

Dưới đây là các điểm chính khi đặt thẻ trong HTML:

- **Vị trí hợp lệ:** Thẻ `rel="canonical"` chỉ được chấp nhận khi nằm trong phần `head` của HTML.
- **Định dạng đường dẫn:** Dùng đường dẫn tuyệt đối (như ví dụ trên) thay vì đường dẫn tương đối trong thẻ `rel="canonical"`.
- **Khai trên chính trang gốc:** Đặt `rel="canonical"` trên chính trang canonical, gọi là canonical tự tham chiếu.
- **Đồng bộ link nội bộ:** Khi đặt link nội bộ trong web, link tới URL canonical thay vì URL trùng lặp.
- **Khai trong mã nguồn HTML:** Với site render bằng JavaScript phía client, cách tốt nhất là [khai URL canonical trong mã nguồn HTML và bảo đảm JavaScript không đổi phần tử link canonical](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls).

## Những lỗi canonical hay gặp

Dưới đây là các trường hợp cụ thể:

### Dùng robots.txt để canonical hóa

Không dùng `robots.txt` để canonical hóa. Google vẫn có thể lập chỉ mục URL bị chặn trong `robots.txt` mà không có nội dung.

### Dùng noindex thay cho rel="canonical" trong cùng site

Google không khuyến nghị dùng `noindex` để ngăn chọn trang canonical trong cùng site vì nó chặn hẳn trang khỏi Search. Trong trường hợp này, `rel="canonical"` là cách được ưu tiên.

### Khai báo mâu thuẫn giữa các cách

Không chỉ định các URL canonical khác nhau cho cùng 1 trang bằng các cách khác nhau, ví dụ sitemap khai 1 URL còn thẻ `rel="canonical"` ghi 1 URL khác.

### CMS hoặc plugin trỏ sai URL

[Một số CMS hoặc plugin CMS có thể dùng sai kỹ thuật canonical](https://developers.google.com/search/docs/crawling-indexing/canonicalization-troubleshooting), trỏ tới URL không mong muốn.

### Dùng thẻ canonical với đối tác đăng lại nội dung

Không khuyến nghị dùng thẻ canonical để tránh trùng lặp với đối tác đăng lại nội dung (syndication). Cách hiệu quả nhất là đối tác chặn lập chỉ mục nội dung của bạn.

## Kiểm tra canonical trong Search Console

Hãy dùng [công cụ Kiểm tra URL để xem Google coi trang nào là canonical](https://developers.google.com/search/docs/crawling-indexing/canonicalization-troubleshooting).

Trong trạng thái của một URL đã lập chỉ mục, bạn có thể xem [trang Google đã chọn làm URL canonical khi tìm thấy các trang tương tự trên site](https://support.google.com/webmasters/answer/9012289?hl=en). Google có thể chọn trang bạn khai, nhưng đôi khi chọn một URL khác.

Một điểm dễ làm bạn mất kiên nhẫn nếu không biết trước: theo Google Search Console Help, chỉ xác định được bản canonical trong dữ liệu đã lập chỉ mục. Kiểm tra trực tiếp (live test) không dự đoán được bản thử có được coi là canonical hay không.

Ngoài ra, ngay cả sau khi sửa các vấn đề về nội dung, Google có thể giữ các trang trong nhóm trùng lặp tới 2 tuần.

## Câu hỏi thường gặp

### Không khai canonical thì web có sao không?

Không cách nào là bắt buộc và site của bạn nhiều khả năng vẫn hoạt động tốt khi không khai báo lựa chọn canonical, vì nếu bạn không chỉ định URL canonical, Google sẽ tự xác định phiên bản URL tốt nhất để hiển thị cho người dùng trong Search. Một ít nội dung trùng lặp trên site cũng là bình thường và không vi phạm chính sách spam.

### Tại sao đã gắn thẻ canonical mà Google vẫn chọn URL khác?

Khai báo canonical là gợi ý chứ không phải quy tắc, nên Google có thể chọn trang khác. Ngoài ra, không chỉ định các URL canonical khác nhau cho cùng một trang bằng các kỹ thuật canonical hóa khác nhau (ví dụ sitemap khai một URL, còn thẻ `rel="canonical"` cho chính trang đó lại khai một URL khác).

### Có nên dùng cả thẻ HTML lẫn HTTP header cùng lúc không?

Với chú thích `rel="canonical"`, khuyến nghị là chọn một trong các cách đó và dùng theo cách đó. Dùng cả 2 cùng lúc dễ phát sinh sai sót hơn.

### Chạy kiểm tra trực tiếp (live test) có biết ngay Google đã đổi canonical chưa?

Không, vì chỉ xác định được bản canonical trong dữ liệu đã lập chỉ mục; kiểm tra trực tiếp không dự đoán được bản thử có được coi là canonical hay không. Ngay cả sau khi khắc phục các vấn đề về nội dung, Google vẫn có thể giữ các trang trong nhóm trùng lặp tới 2 tuần.

## Kết luận

- **Bản chất của canonical:** Canonical hóa là chọn URL đại diện để Google chỉ hiển thị 1 phiên bản trong kết quả tìm kiếm.
- **Vai trò gợi ý:** Khai báo canonical là gợi ý chứ không phải quy tắc, còn việc dùng từ 2 cách trở lên làm tăng khả năng URL canonical bạn muốn xuất hiện trong kết quả tìm kiếm.
- **Cách đặt thẻ cơ bản:** Đặt thẻ `rel="canonical"` dùng đường dẫn tuyệt đối trong phần `head` HTML, có tự tham chiếu và đồng bộ link nội bộ.
- **Cách kiểm tra:** Dùng công cụ Kiểm tra URL để xem trang Google chọn làm canonical trong dữ liệu đã lập chỉ mục, vì kiểm tra trực tiếp không dự đoán được bản thử có được coi là canonical hay không.

Nếu muốn đọc tiếp về các chủ đề kỹ thuật trên blog, bạn có thể xem bài [Schema markup là gì](/seo/schema-markup-la-gi) và bài [llms.txt là gì](/seo/llms-txt-la-gi).
