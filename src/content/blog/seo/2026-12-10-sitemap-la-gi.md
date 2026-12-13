---
title: 'Sitemap là gì? Khi nào cần, các định dạng, cách tạo và gửi lên Google'
seoTitle: 'Sitemap là gì? Khi nào cần, cách tạo và gửi lên Google'
description: 'Sitemap là gì và khi nào web cần sitemap? Bài giải thích các định dạng Google hỗ trợ, giới hạn kích thước, lastmod, cách tạo và gửi lên Search Console.'
pubDatetime: 2026-12-10T00:00:00.000Z
category: SEO
tags: ['SEO', 'Google', 'Technical SEO']
draft: false
featured: false
author: nguyennlt
ogImage: /images/blog/sitemap-la-gi/sitemap-danh-sach-trang-cho-google.webp
lang: vi
---

> **Trả lời nhanh:** Sitemap là file cung cấp thông tin về các trang, video, file khác trên site và mối quan hệ giữa chúng.
> - **Web nào cũng cần sitemap không?** Bạn có thể không cần sitemap nếu là site nhỏ (khoảng 500 trang trở xuống) hoặc site được liên kết nội bộ toàn diện.
> - **Google hỗ trợ định dạng nào?** Google hỗ trợ các định dạng sitemap do giao thức sitemaps định nghĩa và không ưu tiên định dạng nào; riêng sitemap HTML không phải định dạng bạn có thể gửi trong Search Console.
> - **Gửi sitemap rồi Google có chắc thu thập hết không?** Không; việc gửi chỉ là gợi ý, không bảo đảm Google sẽ tải hoặc dùng sitemap để thu thập dữ liệu.
> - **Tạo và gửi sitemap bằng cách nào?** Nhiều khả năng CMS như WordPress, Wix hoặc Blogger đã tạo sẵn sitemap; bạn có thể gửi qua Search Console, API hoặc file robots.txt.

Khi mới tự làm web hoặc bắt đầu làm SEO, bạn rất dễ bắt gặp lời khuyên phải tạo file này, cài công cụ kia cho có sitemap. Đọc qua vài hướng dẫn lại thấy đủ thứ khái niệm lạ như XML, canonical hay Search Console khiến nhiều người rối.

Đọc xong bài này, bạn sẽ hiểu rõ sitemap là gì, khi nào web cần nó, các định dạng Google hỗ trợ và cách gửi lên Search Console.

## Sitemap là gì và giúp gì cho việc thu thập dữ liệu?

Theo [Google Search Central](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview), sitemap là file cung cấp thông tin về các trang, video, file khác trên site và mối quan hệ giữa chúng. Các công cụ tìm kiếm như Google đọc file này để thu thập dữ liệu site của bạn hiệu quả hơn.

![Cụm thẻ Trang, video, file trên site dẫn tới tờ Sitemap có danh sách dấu tích, mũi tên tới khối Google kèm kính lúp, ghi chú gợi ý, không bảo đảm thu thập. Tiêu đề: Sitemap: danh sách các trang cho Google.](/images/blog/sitemap-la-gi/sitemap-danh-sach-trang-cho-google.webp)

_Sitemap cho Google biết các trang, video và file bạn xem là quan trọng, nhưng chỉ là gợi ý._

Cụ thể, sitemap cho công cụ tìm kiếm biết những trang và file nào bạn xem là quan trọng. File này cũng cung cấp thông tin về thời điểm trang cập nhật lần cuối hoặc các phiên bản ngôn ngữ khác của trang. Ngoài ra, bạn có thể dùng sitemap để bổ sung thông tin về nội dung video, hình ảnh và tin tức trên trang.

Bạn có thể hình dung sitemap giống trang mục lục đặt ở đầu một cuốn sách dày để người đọc tìm nhanh từng chương. Đây chỉ là cách ví von cho dễ nhớ về mối quan hệ giữa các trang, không phải mô tả kỹ thuật về cách máy tìm kiếm hoạt động.

## Khi nào bạn cần sitemap và khi nào không?

Nếu các trang trên site được liên kết đúng cách, Google thường có thể khám phá phần lớn site của bạn. Dù vậy, [tài liệu tổng quan sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview) ghi nhận sitemap có thể cải thiện việc thu thập dữ liệu với các site lớn, phức tạp hơn hoặc có file chuyên biệt hơn.

![Hai cột so sánh. Cột Có thể cần sitemap: Site lớn; Site mới, ít link ngoài trỏ tới; Nhiều media hoặc Google News. Cột Có thể không cần: Site nhỏ (khoảng 500 trang trở xuống); Liên kết nội bộ toàn diện.](/images/blog/sitemap-la-gi/sitemap-khi-nao-can.webp)

_Site lớn, site mới hay site nhiều media có thể cần sitemap; site nhỏ hoặc liên kết nội bộ toàn diện có thể không cần._

### Trường hợp bạn có thể cần sitemap

Google nêu bạn có thể cần sitemap trong các trường hợp sau: site lớn; site mới và ít link bên ngoài trỏ tới; site có nhiều nội dung media phong phú hoặc xuất hiện trên Google News.

- **Site lớn:** Trên site lớn thường khó bảo đảm mỗi trang được ít nhất 1 trang khác trên site liên kết tới. Vì vậy, Googlebot dễ không khám phá được một số trang mới.
- **Site mới và ít link bên ngoài trỏ tới:** Googlebot và các trình thu thập dữ liệu web khác thu thập dữ liệu web bằng cách truy cập các URL tìm thấy trong những trang đã thu thập dữ liệu trước đó.
- **Site có nhiều nội dung media phong phú hoặc xuất hiện trên Google News:** Google có thể cân nhắc thông tin bổ sung từ sitemap cho Search.

### Trường hợp bạn có thể không cần sitemap

Google nêu bạn có thể không cần sitemap trong các trường hợp sau: site nhỏ (khoảng 500 trang trở xuống) hoặc site được liên kết nội bộ toàn diện.

- **Site nhỏ:** Site được xem là "nhỏ" khi có khoảng 500 trang trở xuống. Chỉ những trang bạn nghĩ cần có trong kết quả tìm kiếm mới được tính vào tổng này.
- **Site liên kết nội bộ toàn diện:** Googlebot có thể tìm thấy tất cả trang quan trọng bằng cách đi theo link từ trang chủ.

## Các định dạng sitemap Google hỗ trợ

Theo [Google Search Central về tạo và gửi sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap), Google hỗ trợ các định dạng do giao thức sitemaps định nghĩa và không ưu tiên định dạng nào.

| Định dạng | Đặc điểm chính | Lưu ý và hạn chế |
|---|---|---|
| XML sitemap | Linh hoạt nhất và mở rộng được; có thể dùng để cung cấp dữ liệu bổ sung về nội dung hình ảnh, video, tin tức và các phiên bản bản địa hóa của trang. | Có thể khó làm việc và khó duy trì trên site lớn hoặc site có URL thay đổi thường xuyên. |
| RSS, mRSS, Atom 1.0 | Cấu trúc tương tự XML sitemap. | Thường dễ cung cấp nhất vì CMS tự động tạo chúng. |
| Sitemap dạng văn bản | Định dạng sitemap đơn giản nhất. | Chỉ liệt kê được URL của trang HTML và các trang lập chỉ mục được khác. |
| Sitemap HTML | Trang thông thường chứa link tới các trang quan trọng, có thể giúp khách truy cập và công cụ tìm kiếm điều hướng site. | Không phải định dạng sitemap bạn có thể gửi trong Search Console. |

## Best practices: giới hạn kích thước, vị trí và URL

### Giới hạn kích thước, nén gzip và sitemap index

Mọi định dạng được hỗ trợ đều giới hạn 1 sitemap ở mức 50MB chưa nén hoặc 50.000 URL. Bạn có thể nén file sitemap bằng gzip, ví dụ `sitemap.xml.gz`, để giảm băng thông sử dụng. Tuy nhiên, mức giới hạn 50MB vẫn áp dụng cho kích thước file chưa nén.

Nếu file lớn hơn hoặc có nhiều URL hơn mức này, bạn phải chia thành nhiều sitemap. Khi đó, bạn có thể tạo 1 file sitemap index và chỉ gửi file index đó cho Google. Ngoài ra, file sitemap phải được mã hóa UTF-8.

### Vị trí đặt sitemap trên site

Bạn có thể đặt sitemap ở bất kỳ đâu trên site. Tuy nhiên, trừ khi gửi qua Search Console, sitemap chỉ ảnh hưởng tới các file nằm dưới thư mục cha của nó. Vì vậy, sitemap đặt ở thư mục gốc có thể ảnh hưởng tới mọi file trên site, và đó là nơi Google khuyến nghị đặt sitemap.

### Quy tắc chọn URL và URL canonical

Khi tạo sitemap, bạn đang cho công cụ tìm kiếm biết những URL mình muốn hiển thị trong kết quả tìm kiếm, tức các URL canonical. Google thường hiển thị URL canonical trong kết quả, và bạn có thể tác động tới điều đó bằng sitemap. Vì thế, hãy đưa vào sitemap những URL bạn muốn thấy trong kết quả tìm kiếm của Google.

Nếu cùng 1 nội dung truy cập được qua nhiều URL khác nhau, hãy chọn URL bạn muốn đưa vào sitemap thay vì liệt kê tất cả. Đồng thời, hãy dùng URL đầy đủ, tuyệt đối trong sitemap, vì Google sẽ cố thu thập dữ liệu URL đúng như được liệt kê.

## Google dùng lastmod, priority và changefreq thế nào?

Theo [hướng dẫn tạo sitemap của Google](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap), Google bỏ qua các giá trị `<priority>` và `<changefreq>`. Ngược lại, Google dùng giá trị `<lastmod>` nếu giá trị đó chính xác nhất quán và kiểm chứng được, ví dụ khi đối chiếu với lần sửa đổi cuối của trang.

Giá trị `<lastmod>` nên phản ánh ngày giờ của lần cập nhật đáng kể gần nhất trên trang. Cập nhật nội dung chính, structured data hoặc link trên trang thường được coi là đáng kể, còn cập nhật ngày bản quyền thì không. Nếu bạn chưa quen khái niệm structured data, bạn có thể đọc thêm bài [schema markup là gì](/seo/schema-markup-la-gi) để nắm cách dùng.

## Cách tạo sitemap

Nếu bạn dùng CMS như WordPress, Wix hoặc Blogger, nhiều khả năng CMS đã cung cấp sẵn sitemap cho công cụ tìm kiếm.

Dưới đây là một mẫu minh họa để bạn dễ hình dung hình thức của file:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://example.com/bai-viet-mau</loc>
    <lastmod>2026-12-10</lastmod>
  </url>
</urlset>
```

Website của bạn đang chạy trên CMS có sẵn hay tự code riêng, và bạn đã thử kiểm tra xem file sitemap của mình đang nằm ở đâu chưa?

## Cách gửi sitemap cho Google

Việc gửi sitemap chỉ là một gợi ý, không bảo đảm Google sẽ tải sitemap hoặc dùng nó để thu thập dữ liệu các URL trên site. Theo [Google Search Console Help](https://support.google.com/webmasters/answer/7451001?hl=en), sitemap phải truy cập được với Googlebot và không bị chặn bởi yêu cầu đăng nhập. Bạn có thể kiểm tra điều này bằng cách chạy kiểm tra URL trực tiếp và xem `Page fetch` có phải `Successful` không.

![Tờ nhỏ Sitemap ở góc trên, ba thẻ Search Console, API, File robots.txt; ba mũi tên từ các thẻ tới khối Google. Tiêu đề: 3 cách gửi sitemap.](/images/blog/sitemap-la-gi/sitemap-ba-cach-gui.webp)

_Có 3 cách gửi sitemap cho Google: qua Search Console, qua API hoặc khai trong file robots.txt._

Dưới đây là 3 cách gửi sitemap cho Google:

- **Gửi trong Search Console qua báo cáo Sitemaps:** Cách này cho bạn thấy khi nào Googlebot truy cập sitemap và các lỗi xử lý có thể có. Bạn phải có quyền chủ sở hữu trên property để gửi bằng báo cáo này; nếu không có, bạn có thể liệt kê sitemap trong file `robots.txt` thay thế.
- **Dùng Search Console API:** Bạn có thể gửi sitemap theo cách lập trình qua API này.
- **Khai báo trong file `robots.txt`:** Chèn dòng chỉ định đường dẫn tới sitemap vào bất kỳ đâu trong file `robots.txt`; Google sẽ tìm thấy nó ở lần thu thập dữ liệu `robots.txt` tiếp theo.

## Đọc báo cáo Sitemaps trong Search Console

Theo [Google Search Console Help](https://support.google.com/webmasters/answer/7451001?hl=en), báo cáo Sitemaps dùng để báo cho Google về sitemap mới của property, xem lịch sử gửi và lỗi phân tích sitemap. Lưu ý rằng báo cáo này chỉ hiển thị các sitemap được gửi qua chính báo cáo này hoặc API. Sitemap được khám phá qua tham chiếu trong `robots.txt` hay cách khác sẽ không hiển thị tại đây.

Sitemap dự kiến sẽ được tìm nạp ngay lập tức. Tuy nhiên, việc thu thập dữ liệu các URL liệt kê bên trong có thể mất thời gian. Ngoài ra, có thể không phải mọi URL trong sitemap đều được thu thập, tùy kích thước, hoạt động và lưu lượng của site.

Trong phần đọc báo cáo, 2 trạng thái dưới đây cho biết việc tìm nạp và xử lý sitemap:

- **Success:** Sitemap được tải và xử lý thành công không có lỗi; tất cả URL sẽ được đưa vào hàng đợi thu thập dữ liệu.
- **Couldn't fetch:** Google không thể tìm nạp sitemap.

## Câu hỏi thường gặp

### Thứ tự các URL trong sitemap có quan trọng không?

Bạn không cần lo về thứ tự các URL trong sitemap, vì điều đó không quan trọng với Google.

### Trang có URL riêng cho bản di động và máy tính thì đưa URL nào vào sitemap?

Nếu một trang có URL khác nhau cho phiên bản di động và máy tính, Google khuyến nghị chỉ trỏ tới 1 phiên bản trong sitemap.

### File robots.txt khai báo được tối đa bao nhiêu sitemap?

Bạn có thể chỉ định nhiều dòng sitemap, và không có giới hạn số sitemap bạn có thể đưa vào `robots.txt`.

### Xóa sitemap khỏi Search Console có làm Google quên các URL đó không?

Xóa một sitemap khỏi báo cáo không làm Google quên sitemap đó hay các URL liệt kê bên trong. Nếu muốn Google ngừng truy cập các URL đó, bạn cần dùng quy tắc `robots.txt`.

## Kết luận

- **Bản chất:** Sitemap cung cấp thông tin về trang, video, file khác trên site và giúp Google thu thập dữ liệu hiệu quả hơn.
- **Khi nào sitemap hữu ích:** Site lớn, site mới và ít link bên ngoài trỏ tới, hoặc site có nhiều nội dung media phong phú hay xuất hiện trên Google News có thể cần sitemap; ngược lại, site nhỏ khoảng 500 trang trở xuống hoặc được liên kết nội bộ toàn diện có thể không cần sitemap.
- **Thẻ đáng chú ý:** Google bỏ qua giá trị `<priority>` và `<changefreq>`, và dùng giá trị `<lastmod>` nếu giá trị đó chính xác nhất quán và kiểm chứng được.
- **Kỳ vọng thực tế:** Gửi sitemap chỉ là gợi ý, và Google có thể không thu thập mọi URL bên trong tùy kích thước, hoạt động và lưu lượng của site.

Trước khi mở Search Console gửi file, bạn đã kiểm tra xem các trang quan trọng trên web đã được liên kết từ trang chủ chưa? Những URL bạn định đưa vào danh sách có đúng là địa chỉ duy nhất bạn muốn hiển thị không?

Nếu bạn muốn hiểu rõ hơn cách Google chọn URL chuẩn được nhắc ở phần trên, hãy đọc tiếp bài [canonical tag là gì](/seo/canonical-tag-la-gi).
