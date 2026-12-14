---
title: 'Hreflang là gì? Tình huống áp dụng, cách khai báo và lỗi hay gặp'
seoTitle: 'Hreflang là gì? Cách khai báo và lỗi hay gặp'
description: 'Tìm hiểu hreflang là gì, các tình huống áp dụng, cách khai báo, mã ngôn ngữ và khu vực, giá trị x-default và các lỗi hay gặp.'
pubDatetime: 2026-12-13T00:00:00.000Z
category: SEO
tags: ['SEO', 'Google', 'Technical SEO']
draft: false
featured: false
author: nguyennlt
ogImage: /images/blog/hreflang-la-gi/hreflang-ban-ngon-ngu-tro-qua-lai.webp
lang: vi
---

> **Trả lời nhanh:** Hreflang báo cho Google các biến thể ngôn ngữ hoặc khu vực, giúp Google Search đưa người dùng tới phiên bản phù hợp nhất.
> - **Không khai báo có sao không?** Google vẫn có thể tự tìm thấy các phiên bản ngôn ngữ khác, nhưng thường tốt nhất là bạn khai báo rõ ràng.
> - **Google có dùng hreflang để nhận diện ngôn ngữ không?** Không, Google dùng thuật toán để xác định ngôn ngữ của trang, không dùng hreflang hay thuộc tính lang của HTML.
> - **Có mấy cách khai báo?** Với Google, có 3 cách khai báo tương đương nhau: thẻ link trong HTML, HTTP header và XML sitemap.
> - **Khi nào thẻ bị bỏ qua?** Nếu 2 trang không cùng trỏ về nhau, các thẻ sẽ bị bỏ qua.

Bạn làm website có cả bản tiếng Việt và tiếng Anh, nhưng người tìm tiếng Việt lại gặp đúng link tiếng Anh.

Bài viết này giới thiệu hreflang là gì, các tình huống áp dụng và các cách khai báo. Bạn cũng sẽ nắm cách viết mã chuẩn, giá trị `x-default` và các lỗi hay gặp.

## Hreflang là gì?

Hreflang là cách bạn báo cho Google biết các biến thể nội dung theo ngôn ngữ hoặc khu vực trên trang web. Dùng hreflang để báo Google về các biến thể nội dung, để Google có thể hiểu rằng các trang đó là biến thể bản địa hóa của cùng một nội dung.

![Người tìm tiếng Việt hỏi Google Search. Google Search chọn bản tiếng Việt (vi) là phiên bản phù hợp nhất. Bản tiếng Việt (vi) và bản tiếng Anh (en) có mũi tên hai chiều, ghi chú trỏ qua lại.](/images/blog/hreflang-la-gi/hreflang-ban-ngon-ngu-tro-qua-lai.webp)

_Hreflang báo cho Google các bản của cùng một nội dung, để đưa người dùng tới đúng phiên bản._

Nhờ thông tin này, [Google Search đưa người dùng tới phiên bản phù hợp nhất](https://developers.google.com/search/docs/specialty/international/localized-versions) theo ngôn ngữ hoặc khu vực, dựa trên cài đặt trình duyệt của họ. Để minh họa, giả sử bạn có một bài viết với bản tiếng Việt cho người đọc ở Việt Nam và bản tiếng Anh cho người đọc ở Mỹ. Khi người dùng có cài đặt trình duyệt tiếng Việt tìm kiếm, khai báo này giúp Google đưa họ tới đúng bản tiếng Việt phù hợp.

Dù bạn không khai báo gì, Google vẫn có thể tự tìm thấy các phiên bản ngôn ngữ khác của trang. Tuy nhiên, tài liệu từ Google Search Central cho biết thường tốt nhất là bạn vẫn khai báo rõ ràng các trang theo ngôn ngữ hoặc khu vực.

Google không dùng hreflang hay thuộc tính `lang` của HTML để nhận diện ngôn ngữ, mà dùng thuật toán để xác định ngôn ngữ của trang.

## Khi nào cần khai báo hreflang?

Khi website có nhiều phiên bản của một trang cho các ngôn ngữ hoặc khu vực khác nhau, bạn nên báo cho Google biết các biến thể đó. Có 3 tình huống cụ thể nên khai báo trang thay thế.

- **Chỉ dịch phần khung giao diện:** nội dung chính giữ 1 ngôn ngữ và chỉ dịch phần khung như thanh điều hướng, chân trang. Các trang có nội dung do người dùng tạo như diễn đàn thường làm vậy.
- **Cùng ngôn ngữ nhưng khác khu vực:** nội dung cùng 1 ngôn ngữ, chỉ khác chút theo khu vực, ví dụ nội dung tiếng Anh nhắm tới Mỹ, Anh và Ireland.
- **Dịch đầy đủ sang nhiều ngôn ngữ:** nội dung site được dịch đầy đủ sang nhiều ngôn ngữ, ví dụ mỗi trang có cả bản tiếng Đức lẫn bản tiếng Anh.

Về vấn đề trùng lặp, các phiên bản bản địa hóa của một trang chỉ bị coi là trùng lặp nếu nội dung chính của trang vẫn chưa được dịch.

## Các cách khai báo hreflang

Google hỗ trợ 3 cách khai báo các phiên bản ngôn ngữ hoặc khu vực của một trang. Với Google, 3 cách này tương đương nhau nên bạn có thể chọn cách thuận tiện nhất cho site của mình.

| Cách khai báo | Hữu ích khi nào | Điểm cần chú ý |
|---|---|---|
| Thẻ `<link>` trong HTML | Khi không có sitemap hoặc không thể khai báo HTTP header | Phải nằm trong thẻ `<head>` hợp lệ |
| HTTP header | Khi khai báo cho file không phải HTML như PDF | URL phải nằm trong cặp dấu `<` và `>` |
| XML sitemap | Khi muốn gom khai báo biến thể của từng URL vào sitemap | Chỉ chứa URL con của thư mục đặt sitemap |

### Thẻ link trong HTML

Cách này thêm các phần tử `<link rel="alternate" hreflang="lang_code"...>` vào phần đầu trang để báo Google mọi biến thể của trang. Với mỗi biến thể, bạn đặt 1 bộ thẻ `<link>` vào trong `<head>`, gồm 1 link cho từng biến thể và cả chính trang đó. Bộ link này giống hệt nhau trên mỗi biến thể của trang.

Trong thẻ đó, `lang_code` là mã ngôn ngữ hoặc khu vực được hỗ trợ mà phiên bản trang này nhắm tới, hoặc `x-default` để khớp với mọi ngôn ngữ không được liệt kê rõ bằng thẻ hreflang trên trang. Ví dụ minh họa thẻ `<link>` cho bản tiếng Việt và bản tiếng Anh với tên miền giả định `example.com`.

```html
<link rel="alternate" hreflang="vi" href="https://example.com/vi/gioi-thieu" />
<link rel="alternate" hreflang="en" href="https://example.com/en/about" />
```

Các thẻ `<link>` phải nằm trong một phần `<head>` hợp lệ của HTML. Nếu chưa chắc chắn, bạn nên dán mã từ trang đã render vào công cụ kiểm tra HTML để bảo đảm các link nằm đúng trong `<head>`. Ngoài ra, không gộp hreflang với thuộc tính khác như `media` trong cùng một thẻ `<link>`.

### HTTP header

Với file không phải HTML như PDF, bạn có thể trả về HTTP header cùng response GET để báo mọi biến thể cho Google.

Trong header, bạn phải khai báo bộ giá trị `<url>`, `rel="alternate"` và `hreflang` cho mọi phiên bản, kể cả bản đang được yêu cầu. Các bộ giá trị ứng với từng phiên bản cách nhau bằng dấu phẩy, và header `Link:` trả về cho mọi phiên bản của trang là giống hệt nhau. URL thay thế trong header phải là URL đầy đủ và có dấu `<` cùng `>` bao quanh.

### XML sitemap

Nếu bạn chưa rõ cách tạo tệp sơ đồ trang web, có thể xem trước bài [sitemap là gì và cách gửi lên Google](/seo/sitemap-la-gi). Khi dùng XML sitemap, mỗi URL được khai báo bằng 1 phần tử `<loc>` kèm các mục con `<xhtml:link>` liệt kê mọi biến thể, kể cả chính nó.

Ví dụ, nếu 1 trang có 3 phiên bản, sitemap sẽ có 3 mục cho 3 URL đó, và mỗi mục đều chứa 3 mục con giống hệt nhau. File sitemap khai báo namespace xhtml theo mẫu `xmlns:xhtml="http://www.w3.org/1999/xhtml"`. Ngoài ra, sitemap chỉ được chứa các URL con của thư mục nơi sitemap được đặt.

## Lưu ý chung khi khai báo hreflang

- **Tự liệt kê chính mình:** mỗi phiên bản ngôn ngữ phải liệt kê chính nó cùng tất cả các phiên bản ngôn ngữ khác.
- **Dùng URL đầy đủ:** URL thay thế phải bao gồm cả giao thức `http` hoặc `https`, ví dụ `https://example.com/foo`, thay vì viết tắt dạng `//example.com/foo` hay `/foo`.
- **Không bắt buộc cùng tên miền:** các URL thay thế không cần nằm trên cùng một tên miền.
- **Liên kết 2 chiều:** nếu 2 trang không cùng trỏ về nhau, các thẻ sẽ bị bỏ qua. Quy tắc của Google Search Central này giúp [ngăn site khác tùy ý tạo thẻ tự nhận là bản thay thế trang của bạn](https://developers.google.com/search/docs/specialty/international/localized-versions).

Nếu có nhiều URL cho cùng ngôn ngữ nhưng khác khu vực, bạn nên thêm 1 URL chung cho người dùng không xác định khu vực. Chẳng hạn, khi có trang riêng cho người nói tiếng Anh ở Ireland (`en-IE`), Canada (`en-CA`) và Úc (`en-AU`), bạn nên thêm 1 trang tiếng Anh chung (`en`).

## Cách viết mã ngôn ngữ và khu vực trong hreflang

Giá trị hreflang gồm phần đầu là mã ngôn ngữ theo chuẩn ISO 639-1, và phần thứ 2 không bắt buộc là mã khu vực theo chuẩn ISO 3166-1 Alpha 2. Nếu muốn gắn nhãn đơn giản hơn, bạn có thể chỉ ghi mã ngôn ngữ độc lập, không phụ thuộc khu vực.

Hệ thống chỉ hỗ trợ mã ngôn ngữ trong ISO 639-1 và mã khu vực trong ISO 3166-1 Alpha 2; mọi mã ngoài các chuẩn này đều không được hỗ trợ. Với biến thể chữ viết, chữ viết phù hợp sẽ tự được suy ra từ quốc gia đi kèm, hoặc bạn có thể khai báo rõ chữ viết theo chuẩn ISO 15924.

| Ví dụ mã | Google nói gì | Ý nghĩa hoặc lý do |
|---|---|---|
| `de` | Có thể dùng | Nội dung tiếng Đức không phụ thuộc khu vực |
| `de-BE` | Đúng | Nội dung tiếng Đức cho người dùng ở Bỉ |
| `zh-TW` | Dùng cho biến thể chữ viết | Với biến thể chữ viết, khi dùng `zh-TW` cho người dùng ở Đài Loan, chữ viết tự được suy ra là tiếng Trung phồn thể |
| `zh-Hant` | Có thể khai báo | Khai báo rõ chữ Trung phồn thể theo chuẩn ISO 15924 |
| `es-419` | Không được hỗ trợ | Không nằm trong chuẩn ISO 639-1 và ISO 3166-1 Alpha 2 nên không được hỗ trợ |
| `be` | Sai | Mã đầu tiên luôn là mã ngôn ngữ, mà `be` là mã tiếng Belarus |

## x-default dùng làm gì?

Giá trị dành riêng `x-default` được dùng khi không có ngôn ngữ hay khu vực nào khác khớp với cài đặt trình duyệt của người dùng. Google khuyến nghị dùng giá trị này để chỉ định trang dự phòng cho người dùng có ngôn ngữ không khớp với bất kỳ phiên bản bản địa hóa nào trên site.

![Người dùng có ngôn ngữ không khớp. Mũi tên tới trang vi và trang en bị gạch X đỏ. Mũi tên đậm dẫn tới khối x-default, ghi chú trang dự phòng.](/images/blog/hreflang-la-gi/hreflang-x-default-trang-du-phong.webp)

_x-default là trang dự phòng cho người dùng có ngôn ngữ không khớp bản nào._

Bạn có thể dùng `x-default` cho bất kỳ trang nào, nhưng nó hoạt động tốt nhất với trang chọn ngôn ngữ. Giá trị này thường phù hợp với trang chọn ngôn ngữ/quốc gia hoặc trang chủ tự chuyển hướng. Không cần khai báo mã ngôn ngữ cho `x-default`, vì trang này nhắm tới nhóm cài đặt ngôn ngữ không khớp nên ngôn ngữ của trang không quan trọng.

Để triển khai, bạn thêm 1 thẻ `<link>` với `hreflang="x-default"` vào bộ chú thích hiện có và đặt `href` trỏ tới URL dự phòng mong muốn. Dưới đây là ví dụ ngắn với tên miền giả định `example.com`.

```html
<link rel="alternate" hreflang="vi" href="https://example.com/vi/" />
<link rel="alternate" hreflang="en" href="https://example.com/en/" />
<link rel="alternate" hreflang="x-default" href="https://example.com/" />
```

## Các lỗi hay gặp khi khai báo hreflang

Khi khai báo sai quy tắc, thẻ hreflang có thể bị bỏ qua hoặc không phát huy tác dụng như mong muốn.

![Trang X trỏ tới trang Y bằng mũi tên liền. Mũi tên nét đứt quay về từ trang Y sang trang X bị gạch X đỏ, nhãn thiếu link trả về. Ô nét đứt bên dưới: chú thích có thể bị bỏ qua.](/images/blog/hreflang-la-gi/hreflang-thieu-link-tra-ve.webp)

_Trang X trỏ tới trang Y thì Y phải trỏ ngược lại X, nếu không chú thích có thể bị bỏ qua._

- **Thiếu link trả về:** nếu trang X trỏ tới trang Y thì trang Y phải trỏ ngược lại trang X. Nếu thiếu chiều ngược lại trên các trang dùng hreflang, chú thích đó có thể bị bỏ qua hoặc hiểu sai.
- **Sai mã ngôn ngữ:** mọi mã phải xác định ngôn ngữ theo ISO 639-1 và có thể kèm khu vực theo ISO 3166-1 Alpha 2. Việc chỉ khai báo mỗi mã khu vực là không hợp lệ.
- **Sai mã khu vực:** nếu bạn dùng mã đã dành cho mục đích khác, Google Search sẽ bỏ qua phần đó của chú thích. Chẳng hạn, dùng `EU`, `UN` hay `UK` trong hreflang đều không có tác dụng trên Google Search.

Để rà lại lỗi sau khi gắn thẻ, hiện có nhiều công cụ bên thứ ba hỗ trợ gỡ lỗi chú thích hreflang. Tuy vậy, các công cụ này không do Google duy trì hay kiểm tra.

## Câu hỏi thường gặp

### Có thể dùng nhiều cách khai báo hreflang cùng lúc không?

Bạn có thể dùng cả 3 cách cùng lúc, nhưng việc này không mang lại lợi ích gì thêm trên Search. Ngược lại, quản lý 3 cách triển khai cùng lúc có thể khó hơn nhiều so với chỉ chọn 1 cách.

### Đặt sẵn subdomain theo ngôn ngữ (như en, de) thì Google có tự hiểu không?

Không, các subdomain theo ngôn ngữ trong URL như `en`, `en-gb`, `en-us` hay `de` không được Google dùng để xác định đối tượng của trang. Bạn vẫn phải khai báo rõ đối tượng nhắm tới.

### Khó duy trì đủ liên kết 2 chiều cho mọi ngôn ngữ thì sao?

Nếu khó duy trì đủ liên kết 2 chiều cho mọi ngôn ngữ, bạn có thể bỏ bớt một số ngôn ngữ trên một số trang. Google vẫn xử lý bình thường những trang có trỏ về nhau.

### Giá trị hreflang có phân biệt chữ hoa chữ thường không?

Giá trị hreflang không phân biệt chữ hoa chữ thường vì Google chấp nhận cả 2 kiểu viết. Tuy nhiên, viết hoa mã khu vực (ví dụ `en-GB`) là đúng quy ước của chuẩn ISO 3166-1 Alpha 2.

### Phần tử con xhtml:link trong sitemap có tính vào giới hạn URL không?

Không, các phần tử con `<xhtml:link>` trong XML sitemap không bị tính vào giới hạn URL của sitemap. Ngoài ra, thứ tự các phần tử con này không quan trọng, dù giữ cùng thứ tự sẽ giúp bạn dễ kiểm tra lỗi hơn.

## Kết luận

- **Mục đích của hreflang:** dùng hreflang để báo Google về các biến thể nội dung theo ngôn ngữ hoặc khu vực, giúp Google có thể hiểu đó là các biến thể bản địa hóa của cùng một nội dung và giúp Google Search đưa người dùng tới phiên bản trang phù hợp nhất.
- **3 cách triển khai tương đương:** với Google, 3 cách này tương đương nhau và bạn có thể chọn 1 cách thuận tiện nhất cho site giữa thẻ `<link>` trong HTML, HTTP header hoặc XML sitemap.
- **Quy tắc cốt lõi:** mỗi phiên bản tự liệt kê chính nó, dùng URL đầy đủ, giữ liên kết 2 chiều và viết đúng mã ngôn ngữ/khu vực.
- **Trang dự phòng:** có thể thêm `x-default` cho người dùng có ngôn ngữ không khớp với phiên bản nào trên site.

Trước khi đóng bài, bạn thử tự hỏi 2 câu cho site của mình: hiện tại các bản dịch trên web đã khai báo đầy đủ 2 chiều cho nhau chưa? Những người dùng ở ngoài danh sách ngôn ngữ có sẵn sẽ rơi về trang dự phòng nào?

Nếu bạn đang xử lý tiếp phần thẻ canonical trên website, đọc thêm bài [canonical tag là gì và cách Google chọn URL](/seo/canonical-tag-la-gi) để nắm trọn bộ khai báo cơ bản cho site.
