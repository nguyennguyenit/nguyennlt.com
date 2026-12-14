---
title: 'Meta description là gì? Cách Google tạo snippet, cách viết và cách kiểm soát'
seoTitle: 'Meta description là gì? Cách Google dùng và cách viết'
description: 'Bài giải thích meta description là gì, cách Google tạo snippet, độ dài, cách viết tốt, khai báo HTML hay CMS và kiểm soát snippet.'
pubDatetime: 2026-12-14T00:00:00.000Z
category: SEO
tags: ['SEO', 'Google', 'Technical SEO']
draft: false
featured: false
author: nguyennlt
ogImage: /images/blog/meta-description-la-gi/meta-snippet-lay-tu-dau.webp
lang: vi
---

> **Trả lời nhanh:** Meta description là thẻ `<meta name="description">` thường cung cấp thông tin và tạo hứng thú cho người dùng bằng một bản tóm tắt ngắn, liên quan về nội dung của trang.
> - **Google có luôn dùng nó làm snippet không?** Không phải lúc nào cũng dùng: Google chủ yếu lấy nội dung trên trang, đôi khi mới dùng meta description nếu nó có thể mô tả trang chính xác hơn.
> - **Meta description dài bao nhiêu là vừa?** Không có giới hạn độ dài cho meta description, nhưng snippet bị cắt bớt trong kết quả Google Search khi cần, thường là để vừa chiều rộng thiết bị.
> - **Có ảnh hưởng đến xếp hạng không?** Trong bài blog tháng 9/2009, Google cho biết Google vẫn không dùng thẻ meta description để xếp hạng.
> - **Có kiểm soát được snippet không?** Có, bạn dùng thẻ `nosnippet`, `max-snippet: [number]` hoặc thuộc tính `data-nosnippet`.

Bạn tự làm web hay viết blog, nắn nót viết xong thẻ mô tả cho bài mới rồi háo hức gõ lên Google. Liệu đoạn mô tả bạn vừa viết có luôn xuất hiện ngay bên dưới tiêu đề trên trang kết quả không?

Bài này giúp bạn hiểu rõ meta description là gì và Google dùng thẻ này ra sao. Bạn cũng sẽ nắm được độ dài thẻ, cách viết tốt, cách khai báo và cách kiểm soát snippet.

## Meta description là gì?

Trước khi đi vào cách viết, ta phân biệt rõ hai khái niệm hay bị gọi chung là "đoạn mô tả". Snippet là phần mô tả hoặc tóm tắt của một kết quả tìm kiếm trên Google Search và các sản phẩm khác, ví dụ Google News.

Khái niệm còn lại là thẻ meta description. Thẻ này thường cung cấp cho người dùng một bản tóm tắt ngắn, liên quan về nội dung của trang, đủ để họ thấy hứng thú.

Nói dễ hiểu, meta description giống một lời chào hàng thuyết phục người dùng rằng trang đúng là thứ họ đang tìm.

Vì meta description không hiện trên trang người dùng nhìn thấy, phần này rất dễ bị bỏ bê. Dù vậy, mô tả chất lượng cao có thể được hiển thị trong kết quả tìm kiếm của Google và có thể giúp nhiều cho chất lượng và lượng traffic từ tìm kiếm.

## Google dùng meta description như thế nào?

Quay lại câu hỏi ở phần mở đầu. [Tài liệu về snippet của Google Search Central](https://developers.google.com/search/docs/appearance/snippet) cho biết snippet được tạo tự động từ nội dung trang.

![Sơ đồ vẽ tay: khối xanh lá Nội dung trang (nguồn chính) với mũi tên đậm và khối vàng nét đứt Meta description (khi mô tả đúng hơn) với mũi tên mảnh cùng dẫn tới khối đào Snippet trên Google; ô nét đứt bên dưới ghi Có thể khác theo từng truy vấn.](/images/blog/meta-description-la-gi/meta-snippet-lay-tu-dau.webp)

_Google tạo snippet chủ yếu từ nội dung trang, chỉ đôi khi dùng meta description khi nó mô tả trang chính xác hơn._

Cụ thể hơn, Google chủ yếu dùng nội dung trên trang để tự động xác định snippet phù hợp. Snippet được thiết kế để làm nổi bật và xem trước phần nội dung trang liên quan nhất tới truy vấn cụ thể của người dùng.

Vì vậy Google Search có thể hiện snippet khác nhau cho các truy vấn khác nhau.

Theo ví dụ giả định sau để dễ hình dung: giả sử bạn viết một bài hướng dẫn pha cà phê phin tại nhà. Trong bài có một mục nói về cỡ xay hạt và một mục nói về nhiệt độ nước. Khi một người tìm cách chọn cỡ xay còn người khác tìm nhiệt độ nước pha phin, liệu họ có luôn nhìn thấy cùng một đoạn trích hay không?

Vậy thẻ mô tả bạn viết khi nào mới xuất hiện? Đôi khi Google dùng phần tử HTML meta description nếu nó có thể cho người dùng mô tả trang chính xác hơn nội dung lấy trực tiếp từ trang.

## Meta description dài bao nhiêu?

Không có giới hạn độ dài cho meta description, nhưng snippet bị cắt bớt trong kết quả Google Search khi cần, thường là để vừa chiều rộng thiết bị.

Ý chính của trang nên nằm ở đâu trong đoạn mô tả để người đọc lướt qua là nắm được ngay?

## Cách viết meta description tốt

Để nội dung bạn viết thật sự giúp ích thay vì bị lướt qua, phần dưới đây tóm lại các nguyên tắc viết từ Google Search Central.

### Mô tả riêng theo từng trang

Mô tả giống hệt hoặc gần giống nhau trên mọi trang của site không có ích khi từng trang xuất hiện trong kết quả tìm kiếm.

Khi có thể, hãy tạo mô tả phản ánh chính xác trang cụ thể đó. Hãy dùng mô tả cấp site cho trang chủ hoặc các trang tổng hợp, và dùng mô tả cấp trang cho mọi trang còn lại.

Nếu không đủ thời gian viết mô tả cho từng trang, hãy ưu tiên nội dung. Tối thiểu là viết mô tả cho các URL quan trọng như trang chủ và trang phổ biến.

### Thông tin cụ thể về nội dung trang

Meta description không nhất thiết phải viết thành câu; đây cũng là chỗ tốt để đưa thông tin về trang. Ví dụ, bài tin tức hoặc bài blog có thể ghi tác giả, ngày xuất bản hoặc thông tin byline.

Những thông tin này có thể mang lại cho người truy cập tiềm năng thông tin rất liên quan mà nếu không thì snippet có thể không hiển thị.

Tương tự, trang sản phẩm có thể có các thông tin chính như giá, độ tuổi, nhà sản xuất nằm rải rác khắp trang. Một meta description tốt có thể gom các dữ liệu này lại.

### Mô tả tự động cho site lớn và chuỗi từ khóa

Với site lớn dựa trên cơ sở dữ liệu, như site tổng hợp sản phẩm, viết tay mô tả cho từng trang có thể là không thể. Trong trường hợp đó, tạo mô tả tự động bằng chương trình có thể phù hợp và được khuyến khích.

Dữ liệu riêng của từng trang là ứng viên tốt để tạo mô tả tự động. Mô tả tốt là mô tả con người đọc được và đa dạng.

Hãy đảm bảo mô tả thật sự mô tả được trang. Ngược lại, meta description chỉ gồm chuỗi dài từ khóa không cho người dùng hình dung rõ nội dung trang, và ít có khả năng được hiển thị làm snippet.

### Ví dụ chưa tốt và tốt hơn của Google

Bảng đối chiếu dưới đây giúp bạn dễ soi lại mô tả trên web của mình.

| Ví dụ chưa tốt của Google | Ví dụ tốt hơn của Google |
|---|---|
| Meta description chỉ là danh sách từ khóa. | Mô tả giải thích cửa hàng bán gì kèm chi tiết như giờ mở cửa và địa điểm. |
| Dùng cùng một mô tả cho mọi bài tin tức. | Dùng một đoạn trích từ chính bài tin tức đó. |
| Mô tả không tóm tắt trang. | Mô tả tóm tắt toàn bộ trang. |
| Mô tả quá ngắn. | Mô tả cụ thể và chi tiết. |

Diễn giải bằng một ví dụ giả định cho cặp đầu tiên: một shop giả định không nhồi chuỗi tên món đồ như "áo thun, quần jean, giày thể thao, mũ lưỡi trai". Thay vào đó, shop mô tả thẳng rằng shop bán đồ chạy bộ tại khu vực trung tâm và mở cửa từ sáng sớm đến tối muộn.

![Sơ đồ hai cột: cột Chưa tốt có dấu X đỏ gồm Chuỗi từ khóa, Mọi trang chung một mô tả, Quá ngắn; mũi tên xanh dẫn sang cột Tốt hơn có dấu tích gồm Nói rõ trang có gì, Riêng cho từng trang, Cụ thể, chi tiết.](/images/blog/meta-description-la-gi/meta-chua-tot-va-tot-hon.webp)

_Ba cặp meta description chưa tốt và tốt hơn, tóm từ ví dụ của Google._

## Cách khai báo meta description trong HTML và CMS

Nếu tự viết HTML, dưới đây là mẫu mã minh họa dùng tên miền giả định:

```html
<!doctype html>
<html lang="vi">
  <head>
    <meta charset="utf-8" />
    <meta
      name="description"
      content="Hướng dẫn tự pha cà phê phin tại nhà cho người mới, kèm cách chọn cỡ xay và nhiệt độ nước. Tác giả: Minh, đăng ngày 10/12/2026 tại example.com."
    />
    <title>Cách pha cà phê phin tại nhà</title>
  </head>
  <body></body>
</html>
```

Nếu dùng CMS như Wix, WordPress hay Blogger, bạn có thể không sửa được HTML trực tiếp, hoặc không muốn sửa.

Thay vào đó, CMS có thể có trang cài đặt cho công cụ tìm kiếm hoặc một cách khác để khai báo thẻ meta. Muốn thêm thẻ meta, hãy tìm hướng dẫn sửa phần `<head>` của trang trên CMS bạn đang dùng.

## Kiểm soát snippet: nosnippet, max-snippet, data-nosnippet và deep link

Phần dưới đây đi qua các quy tắc, thuộc tính liên quan tới snippet và deep link "Read more".

![Ba thẻ: nosnippet với biển STOP (Không hiện snippet), max-snippet với thước kẻ (Giới hạn số ký tự), data-nosnippet với trang giấy có dòng bị che (Giấu một đoạn); ô nét đứt bên dưới: Quy tắc mâu thuẫn, quy tắc chặt hơn được áp dụng.](/images/blog/meta-description-la-gi/meta-kiem-soat-snippet.webp)

_Ba cách kiểm soát snippet, và khi các quy tắc mâu thuẫn thì quy tắc chặt hơn được áp dụng._

### nosnippet

Muốn Google không hiển thị snippet cho trang trong kết quả tìm kiếm, dùng thẻ meta `nosnippet`. Cụ thể, quy tắc `nosnippet` yêu cầu không hiện đoạn văn bản snippet hay video preview trong kết quả tìm kiếm cho trang này.

```html
<meta name="robots" content="nosnippet" />
```

Theo [tài liệu robots meta tag của Google Search Central](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag), `nosnippet` áp dụng cho mọi dạng kết quả tìm kiếm. Cụ thể ở Google gồm web search, Google Images, Discover, AI Overviews, AI Mode, và còn ngăn nội dung được dùng làm đầu vào trực tiếp cho AI Overviews và AI Mode.

### max-snippet

Muốn đặt độ dài tối đa cho snippet, dùng thẻ meta `max-snippet: [number]`. Quy tắc `max-snippet: [number]` đặt số ký tự tối đa dùng làm snippet văn bản cho kết quả tìm kiếm này.

```html
<meta name="robots" content="max-snippet:120" />
```

Nếu không khai báo `max-snippet`, Google sẽ tự chọn độ dài snippet. Giá trị `0` là không hiện snippet, tương đương `nosnippet`. Giá trị `-1` để Google chọn độ dài snippet mà Google cho là hiệu quả nhất.

Khi các quy tắc robots mâu thuẫn nhau, quy tắc hạn chế hơn được áp dụng. Ví dụ, trang có cả `max-snippet:50` và `nosnippet` thì `nosnippet` được áp dụng.

### data-nosnippet

Nếu bạn vẫn muốn trang hiện snippet nhưng cần giấu một vài đoạn cụ thể, bạn có thể chặn một số phần của trang không hiện trong snippet bằng thuộc tính `data-nosnippet`. Thuộc tính này được đặt trên các phần tử `span`, `div` và `section`.

```html
<p>
  Hướng dẫn dùng thử tính năng mới trên example.com.
  <span data-nosnippet>Phần ghi chú nội bộ này không hiện trong snippet.</span>
</p>
```

Để tránh không chắc chắn do việc render, không thêm hay xóa thuộc tính `data-nosnippet` của các node có sẵn bằng JavaScript.

### Deep link "Read more"

Deep link "Read more" là một link nằm trong snippet, dẫn người dùng tới một mục cụ thể trên trang đó. Hãy đảm bảo nội dung hiện ngay cho người xem trên trang, ví dụ không bị giấu sau phần mở rộng hay giao diện tab.

Bên cạnh đó, tránh dùng JavaScript để điều khiển vị trí cuộn của người dùng khi trang tải, ví dụ ép cuộn về đầu trang. Nếu gọi history API hoặc sửa `window.location.hash` khi trang tải, đừng xóa phần hash fragment khỏi URL vì việc đó làm hỏng deep link.

## Câu hỏi thường gặp

### Meta description có ảnh hưởng đến xếp hạng Google không?

Trong [bài blog tháng 9/2009](https://developers.google.com/search/blog/2009/09/google-does-not-use-keywords-meta-tag), Google cho biết dù đôi khi dùng thẻ meta description cho snippet, Google vẫn không dùng thẻ meta description để xếp hạng.

Cũng trong bài blog tháng 9/2009 đó, Google cho biết web search của Google không dùng thẻ meta keywords để xếp hạng.

### Có thể yêu cầu Google đổi thủ công snippet cho web của mình không?

Google không thể đổi snippet thủ công cho từng site riêng lẻ, nhưng luôn cố làm snippet liên quan nhất có thể.

Bạn có thể giúp cải thiện chất lượng snippet hiển thị cho trang của mình bằng cách làm theo các cách làm tốt khi tạo meta description chất lượng.

## Kết luận

- **Vai trò thật của meta description:** Thẻ này thường cung cấp cho người dùng một bản tóm tắt ngắn, liên quan về nội dung của trang. Snippet được Google tạo chủ yếu từ nội dung trang. Đôi khi Google dùng phần tử HTML meta description nếu nó có thể cho người dùng mô tả trang chính xác hơn nội dung lấy trực tiếp từ trang.
- **Độ dài:** Không có giới hạn độ dài cho meta description, nhưng snippet bị cắt bớt trong kết quả Google Search khi cần, thường là để vừa chiều rộng thiết bị.
- **Xếp hạng và traffic:** Trong bài blog tháng 9/2009, Google cho biết không dùng thẻ meta description để xếp hạng. Dù vậy, mô tả chất lượng cao vẫn có thể giúp nhiều cho chất lượng và lượng traffic từ tìm kiếm.
- **Kiểm soát hiển thị:** Bạn dùng thẻ meta `nosnippet` để không hiển thị snippet, dùng `max-snippet: [number]` để đặt số ký tự tối đa cho snippet văn bản, hoặc dùng thuộc tính `data-nosnippet` để chặn một số phần của trang không hiện trong snippet.

Nếu chỉ chọn 3 trang quan trọng nhất trên web của bạn để kiểm tra ngay hôm nay, mô tả hiện tại của chúng đã nói rõ người đọc nhận được gì chưa?

Để hiểu thêm về thẻ kiểm soát hiển thị hay dữ liệu có cấu trúc cho trang, bạn có thể đọc tiếp bài [noindex là gì](/seo/noindex-la-gi) và bài [Schema markup là gì](/seo/schema-markup-la-gi).
