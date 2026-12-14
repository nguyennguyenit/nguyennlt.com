---
title: 'Thẻ title là gì? Khác gì title link, H1 và cách viết đúng'
seoTitle: 'Thẻ title là gì? Khác gì title link, H1 và cách viết'
description: 'Tổng quan về thẻ title, khác biệt với title link và H1, các nguồn tạo tiêu đề tìm kiếm, cách viết phần tử title và cách xử lý khi tiêu đề hiển thị thay đổi.'
pubDatetime: 2026-12-14T00:00:00.000Z
category: SEO
tags: ['SEO', 'Google', 'Technical SEO']
draft: false
featured: false
author: nguyennlt
ogImage: /images/blog/the-title-la-gi/title-the-title-va-title-link.webp
lang: vi
---

> **Trả lời nhanh:** Thẻ title là phần tử `<title>` khai báo tiêu đề cho trang web, còn title link là tiêu đề của kết quả tìm kiếm dẫn tới trang đó.
> - **Google có dùng nguyên thẻ title không?** Không hẳn; Google dùng nhiều nguồn khác nhau để tự động tạo title link, trong đó có phần tử `<title>`.
> - **Viết dài bao nhiêu thì bị cắt?** Không có giới hạn độ dài cho `<title>`, nhưng title link bị cắt bớt khi cần, thường để vừa chiều rộng thiết bị.
> - **Vì sao Google tự đổi tiêu đề?** Google có thể sửa title link khi `<title>` không phản ánh đúng nội dung trang hoặc lệch ngôn ngữ, hệ chữ viết với nội dung chính.
> - **Sửa xong bao lâu mới cập nhật?** Google phải thu thập và xử lý lại trang mới nhận ra thay đổi, việc này có thể mất vài ngày tới vài tuần.

Bạn viết một dòng tiêu đề chỉn chu cho bài blog, nhưng khi tìm trên Google thì dòng chữ xanh hiện lên lại khác.

Bài này giúp bạn phân biệt thẻ title với title link và thẻ tiêu đề trên trang, xem Google lấy tiêu đề từ những nguồn nào, cách viết phần tử `<title>` rõ ràng và hướng xử lý khi tiêu đề trên kết quả tìm kiếm bị đổi.

## Thẻ title là gì và khác gì title link, H1?

Theo [Google Search Central](https://developers.google.com/search/docs/appearance/title-link), title link là tiêu đề của kết quả tìm kiếm trên Google Search và sản phẩm khác như Google News, dẫn tới trang web.

![Sơ đồ ba bước: khối vàng vẽ như cửa sổ code ghi thẻ title (Bạn viết trong HTML), mũi tên tới bánh răng và kính lúp (Google tự chọn từ nhiều nguồn), rồi tới khối xanh lá vẽ như một kết quả tìm kiếm (Title link trên Google); ô nét đứt ghi Hai thứ có thể khác nhau.](/images/blog/the-title-la-gi/title-the-title-va-title-link.webp)

_Thẻ title là phần bạn viết trong HTML, title link là tiêu đề Google tự tạo trên kết quả tìm kiếm._

Title link rất quan trọng để người dùng nhanh chóng hiểu nội dung kết quả và vì sao nó liên quan tới truy vấn. Nó thường là thông tin chính để người dùng quyết định bấm kết quả nào, nên việc dùng nội dung tiêu đề chất lượng cao trên trang rất quan trọng. Mục tiêu của title link là thể hiện và mô tả đúng nhất từng kết quả.

Còn thẻ title là phần tử `<title>` bạn khai báo trên mỗi trang, là một nguồn để Google xác định title link. Việc Google tạo title link trên trang kết quả hoàn toàn tự động, nhưng bạn có thể nêu mong muốn bằng cách làm theo các cách làm tốt.

| Thành phần | Nằm ở đâu | Vai trò với Google Search |
|---|---|---|
| Phần tử `<title>` | Khai báo trên từng trang web | Một nguồn để xác định title link |
| Title link | Tiêu đề kết quả trên Google Search và sản phẩm khác | Được Google tạo tự động để mô tả kết quả |
| Thẻ `<h1>` | Phần tử heading trên trang | Cân nhắc đặt tiêu đề chính trong `<h1>` hiển thị đầu tiên |

Dưới đây là một ví dụ HTML giả định cho một trang của site Example:

```html
<title>Bảng giá dịch vụ thiết kế web - Example</title>
<h1>Bảng giá thiết kế website cho doanh nghiệp nhỏ</h1>
```

## Google tạo tiêu đề trên kết quả tìm kiếm từ những nguồn nào?

Việc Google tạo title link hoàn toàn tự động, dựa trên cả nội dung của trang lẫn các tham chiếu tới trang đó trên web. Google dùng nhiều nguồn khác nhau để tự động xác định title link, bao gồm:

- Nội dung trong phần tử `<title>`.
- Tiêu đề hiển thị chính trên trang.
- Các phần tử heading, chẳng hạn như `<h1>`.
- Nội dung trong thẻ meta `og:title`.
- Nội dung khác to và nổi bật nhờ cách định dạng.
- Các đoạn chữ khác nằm trên trang.
- Anchor text có trên chính trang đó.
- Chữ trong các link từ nơi khác trỏ tới trang.
- Dữ liệu có cấu trúc `WebSite`.

![Sơ đồ khối xanh dương Title link ở giữa, sáu thẻ xung quanh có mũi tên chỉ vào: thẻ title, Tiêu đề chính trên trang, Thẻ h1, og:title, Anchor text, Link trỏ về trang; ô nét đứt góc dưới ghi Cập nhật: vài ngày tới vài tuần.](/images/blog/the-title-la-gi/title-google-lay-tu-dau.webp)

_Một số nguồn Google dùng để tạo title link, không chỉ riêng thẻ title._

## Cách viết thẻ title tốt theo khuyến nghị của Google

Tài liệu [cách làm tốt trên Google Search Central](https://developers.google.com/search/docs/appearance/title-link) tổng hợp các hướng dẫn giúp bạn nêu mong muốn về tiêu đề hiển thị trên kết quả tìm kiếm.

### Nội dung mô tả và độ dài tiêu đề

Trước hết, bạn cần đảm bảo mọi trang trên site đều có tiêu đề khai báo trong phần tử `<title>`. Hãy viết nội dung phần tử `<title>` mô tả rõ và ngắn gọn. Bạn tránh đặt mô tả mơ hồ như "Home" cho trang chủ hay "Profile" cho trang hồ sơ của một người.

Ngoài ra, cần tránh nội dung dài dòng không cần thiết trong phần tử `<title>`.

### Nhồi từ khóa và tiêu đề rập khuôn

Trong phần tử `<title>`, bạn cần tránh nhồi từ khóa (keyword stuffing). Đôi khi vài từ mô tả là hữu ích, nhưng không có lý do để cùng một từ hay cụm từ xuất hiện nhiều lần. Tiêu đề kiểu "Foobar, foo bar, foobars, foo bars" không giúp gì người dùng, và kiểu nhồi từ khóa này có thể làm kết quả trông như spam với Google và người dùng.

Bên cạnh đó, hãy tránh nội dung lặp lại hoặc rập khuôn (boilerplate) trong phần tử `<title>`. Mỗi trang trên site cần có nội dung riêng trong `<title>` để mô tả đúng nội dung trang đó. Ví dụ đặt tên mọi trang của một site thương mại là "Cheap products for sale" khiến người dùng không thể phân biệt hai trang với nhau. Tiêu đề dài chỉ khác nhau đúng một thông tin (tiêu đề rập khuôn) cũng là không tốt. Một cách xử lý là cập nhật `<title>` động để phản ánh đúng nội dung thật, ví dụ chỉ thêm chữ "video" và "lyrics" khi trang thật sự có nội dung đó.

### Tên thương hiệu và tiêu đề chính trên trang

Bạn hãy gắn thương hiệu vào tiêu đề một cách ngắn gọn. Phần tử `<title>` của trang chủ là chỗ hợp lý để thêm một số thông tin về site. Vậy với các trang khác trên site thì sao? Khi đó, cân nhắc chỉ đặt tên site ở đầu hoặc cuối mỗi `<title>`, ngăn với phần còn lại bằng dấu gạch ngang, dấu hai chấm hoặc dấu gạch đứng.

Dưới đây là ví dụ giả định cách đặt tên site Example với các dấu ngăn vừa nêu:

```html
<title>Example: Tiêu đề trang chủ</title>
<title>Hướng dẫn làm bánh mì - Example</title>
<title>Cách bảo quản bột | Example</title>
```

Song song đó, bạn cần làm rõ đâu là tiêu đề chính của trang. Google xem tiêu đề hiển thị chính, phần tử heading và chữ to nổi bật, nên việc nhiều heading có cùng độ nổi bật có thể gây nhầm lẫn. Hãy cân nhắc làm tiêu đề chính khác biệt và nổi bật nhất trên trang, ví dụ dùng cỡ chữ lớn hơn hoặc đặt trong phần tử `<h1>` hiển thị đầu tiên.

### Lưu ý về ngôn ngữ và giá vé máy bay

Bạn hãy dùng cùng ngôn ngữ và hệ chữ viết với nội dung chính của trang. Google cố hiển thị title link khớp với ngôn ngữ và hệ chữ viết chính của trang. Nếu xác định `<title>` không khớp hệ chữ viết hoặc ngôn ngữ của nội dung chính, Google có thể chọn một nội dung khác làm title link. Riêng với trang chuyến bay, bạn nên tránh đưa thông tin giá vé vào `<title>` vì hệ thống của Google nhiều khả năng sẽ không hiện giá khi tạo title link.

Bảng dưới đây tóm tắt nhanh một vài việc cần làm, kèm ví dụ tiếng Việt giả định cho một tiệm bánh online:

| Việc nên làm | Ví dụ giả định |
|---|---|
| Mô tả rõ và ngắn gọn cho từng trang | Cách nướng bánh bông lan tại nhà - Tiệm Bánh ABC |
| Tránh tên chung chung cho trang chủ, hồ sơ | Tiệm Bánh ABC: Bánh kem và bánh mì tươi mỗi ngày |
| Tránh lặp lại một từ khóa nhiều lần | Bánh mì hoa cúc bơ Pháp thay cho lặp chữ "bánh mì" |
| Gắn thương hiệu vào tiêu đề một cách ngắn gọn | Chính sách giao hàng \| Tiệm Bánh ABC |

## Vì sao Google tự đổi tiêu đề trên kết quả tìm kiếm?

Bảng dưới đây tổng hợp các lỗi phổ biến được liệt kê trong tài liệu của Google:

| Lỗi thường gặp | Biểu hiện trên `<title>` | Cách Google xử lý |
|---|---|---|
| Trống một nửa | Thiếu một phần nội dung tiêu đề | Xem phần tử header hoặc chữ to, nổi bật trên trang để tạo title link |
| Lỗi thời | Trang dùng lại hằng năm cho tin định kỳ nhưng không cập nhật ngày mới | — |
| Không chính xác | Nội dung `<title>` không phản ánh đúng nội dung trang | Có thể sửa title link nếu thấy tiêu đề không phản ánh nội dung |
| Nội dung rập khuôn nhỏ | Nội dung rập khuôn nhỏ (micro-boilerplate) trong phần tử `<title>` | Google Search có thể phát hiện số mùa trong chữ tiêu đề lớn, nổi bật và chèn số mùa vào title link |
| Không có tiêu đề chính rõ | Nếu Google Search phát hiện có nhiều heading lớn, nổi bật | Có thể dùng heading đầu tiên làm nội dung cho title link |
| Lệch ngôn ngữ hoặc hệ chữ | Ngôn ngữ hay hệ chữ viết trong `<title>` khác nội dung chính | Có thể tạo title link khớp hơn với nội dung chính của trang |
| Lặp tên site | Phần tử `<title>` lặp lại tên site cấp tên miền đã hiện trong kết quả | Với tên site cấp tên miền, Google có thể bỏ tên site khỏi title link nếu lặp với tên site đã hiện trong kết quả tìm kiếm |

![Bốn thẻ có dấu X đỏ: Title trống một nửa, Title ghi năm cũ, Title không đúng nội dung, Nhiều tiêu đề to ngang nhau, cùng có mũi tên dẫn tới khối vàng có bánh răng Google viết lại title link; thẻ xanh lá nét đứt bên dưới ghi Sửa title cho khớp trang.](/images/blog/the-title-la-gi/title-vi-sao-google-doi.webp)

_Vài lỗi phổ biến khiến Google viết lại title link._

## Cần làm gì khi thấy Google viết lại thẻ title?

Khi thấy trang xuất hiện với title link đã bị sửa, hãy kiểm tra xem trang có mắc một trong các lỗi Google tự điều chỉnh hay không. Nếu trang không mắc các lỗi đó, bạn cân nhắc xem title link đang hiện trong kết quả có phù hợp với truy vấn tìm kiếm hơn không.

Google không thể đổi title link thủ công cho từng site riêng lẻ.

## Câu hỏi thường gặp

### Thẻ title dài bao nhiêu thì bị cắt?

Không có giới hạn độ dài cố định cho phần tử `<title>`. Tuy nhiên, title link bị cắt bớt trong kết quả Google Search khi cần thiết, thường là để vừa với chiều rộng thiết bị.

### Thẻ title có khác thẻ H1 không?

Có, `<title>` là phần tử dùng làm một nguồn xác định title link trên kết quả tìm kiếm, còn `<h1>` là phần tử heading nằm trên nội dung trang. Cân nhắc đặt tiêu đề chính trong phần tử `<h1>` hiển thị đầu tiên để làm nổi bật nó trên trang, vì Google xem cả heading khi tạo title link.

### Sửa thẻ title bao lâu Google cập nhật?

Google phải thu thập và xử lý lại trang mới thấy các thay đổi ở nguồn tạo tiêu đề, việc này có thể mất vài ngày tới vài tuần. Sau khi sửa xong, bạn có thể yêu cầu Google thu thập lại trang.

### Gắn tên site vào mọi thẻ title có bị Google xóa không?

Với tên site cấp tên miền, Google có thể bỏ phần tên site khỏi title link nếu nó lặp với tên site đã hiển thị sẵn trong kết quả.

### Chặn bằng robots.txt thì Google có còn hiện title link không?

Có thể vẫn còn, vì dùng `robots.txt` có thể chặn Google thu thập dữ liệu trang nhưng không phải lúc nào cũng ngăn trang được lập chỉ mục. Lúc không đọc được nội dung trang, Google sẽ lấy thông tin bên ngoài như anchor text từ site khác để tạo title link. Muốn ngăn một URL được lập chỉ mục hẳn, bạn có thể dùng quy tắc `noindex`.

## Kết luận

- Title link là tiêu đề của kết quả tìm kiếm dẫn tới trang web, được Google tạo hoàn toàn tự động từ nội dung trang và tham chiếu bên ngoài.
- Bạn nêu mong muốn qua phần tử `<title>` bằng cách làm theo các hướng dẫn tốt: viết mô tả rõ, ngắn gọn cho từng trang và tránh rập khuôn.
- Đặt tiêu đề chính rõ ràng trên trang và kiểm tra các lỗi phổ biến nếu thấy tiêu đề bị Google điều chỉnh.

Khi tự kiểm tra nhanh vài trang trên site mình, liệu có trang nào đang dùng tiêu đề chung chung hoặc giống hệt nhau chưa? Và những trang bạn không muốn xuất hiện trên kết quả tìm kiếm đang được chặn đúng cách chưa?

Để kiểm soát việc Google thu thập dữ liệu và lập chỉ mục trang, bạn đọc tiếp bài [robots.txt là gì](/seo/robots-txt-la-gi) và bài [noindex là gì](/seo/noindex-la-gi) nhé.
