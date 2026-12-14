---
title: 'robots.txt là gì? Công dụng, giới hạn, cú pháp và cách kiểm tra'
seoTitle: 'robots.txt là gì? Công dụng, cú pháp và cách kiểm tra'
description: 'Tìm hiểu khái niệm robots.txt, công dụng theo loại file, giới hạn, vị trí đặt file, quy tắc cơ bản và cách kiểm tra.'
pubDatetime: 2026-12-10T00:00:00.000Z
category: SEO
tags: ['SEO', 'Google', 'Technical SEO']
draft: false
featured: false
author: nguyennlt
ogImage: /images/blog/robots-txt-la-gi/robots-cong-vao-cua-crawler.webp
lang: vi
---

> **Trả lời nhanh:** File `robots.txt` cho các crawler của công cụ tìm kiếm biết chúng được truy cập những URL nào trên site của bạn.
> - **File này dùng để làm gì?** Chủ yếu để tránh làm quá tải site bởi các yêu cầu, chứ không phải cơ chế giữ trang web khỏi Google.
> - **File `robots.txt` đặt ở đâu?** File nằm ở thư mục gốc của site, chẳng hạn `www.example.com/robots.txt`.
> - **Muốn ẩn trang khỏi Google thì làm sao?** Chặn lập chỉ mục bằng `noindex` hoặc đặt mật khẩu bảo vệ trang.
> - **Kiểm tra file bằng cách nào?** Mở cửa sổ duyệt web riêng tư tới vị trí file để kiểm tra truy cập. Để sửa lỗi markup `robots.txt`, Google có 2 lựa chọn: báo cáo `robots.txt` trong Search Console và thư viện `robots.txt` mã nguồn mở của Google (với developer) dùng để kiểm tra file `robots.txt` trên máy.

Bạn tự dựng web hoặc tự làm SEO, mở thư mục gốc lên thấy file `robots.txt` và bắt đầu băn khoăn không biết nó làm gì. Có người còn chặn vội vài đường dẫn trong đó với hy vọng trang riêng tư sẽ biến mất khỏi Google.

Đọc xong bài này, bạn sẽ biết `robots.txt` là gì, công dụng theo từng loại file và các giới hạn đi kèm. Bạn cũng nắm được nơi đặt file, cách viết quy tắc cơ bản và cách tự kiểm tra lại.

## robots.txt là gì?

Theo tài liệu của Google Search Central, `robots.txt` là file văn bản thuần tuân theo Robots Exclusion Standard. File này cho các crawler của công cụ tìm kiếm biết chúng được truy cập những URL nào trên site của bạn.

![Robot nhỏ nhãn Crawler đứng trước tờ giấy robots.txt có ghi chú ở thư mục gốc của site, mũi tên đi qua tờ robots.txt tới các thẻ trang nhãn URL được truy cập. Tiêu đề: robots.txt: crawler được vào URL nào.](/images/blog/robots-txt-la-gi/robots-cong-vao-cua-crawler.webp)

_robots.txt cho crawler biết chúng được truy cập những URL nào trên site của bạn._

Một file `robots.txt` gồm 1 hoặc nhiều quy tắc. Mỗi quy tắc chặn hoặc cho phép tất cả hay 1 crawler cụ thể truy cập vào đường dẫn file xác định trên domain hoặc subdomain nơi file được đặt. Trừ khi bạn quy định khác trong `robots.txt`, tất cả file mặc định được phép thu thập dữ liệu.

## robots.txt dùng để làm gì theo từng loại file?

File `robots.txt` chủ yếu dùng để quản lý lưu lượng crawler đến site. Ngoài ra, nó thường dùng để giữ 1 file khỏi Google, tùy vào từng loại file.

![Ba thẻ theo loại file: Trang web với ghi chú quản lý lưu lượng thu thập, File media với ghi chú ngăn xuất hiện trên Google Search, File tài nguyên với ghi chú chỉ chặn nếu thiếu cũng không ảnh hưởng.](/images/blog/robots-txt-la-gi/robots-ba-loai-file.webp)

_Công dụng của robots.txt khác nhau theo loại file: trang web, file media và file tài nguyên._

| Loại file | Công dụng của `robots.txt` |
|---|---|
| Trang web (HTML, PDF hoặc định dạng không phải media khác mà Google đọc được) | Quản lý lưu lượng thu thập dữ liệu nếu sợ máy chủ quá tải vì yêu cầu từ crawler của Google, hoặc tránh thu thập trang không quan trọng hay tương tự nhau. |
| File media (hình ảnh, video, âm thanh) | Quản lý lưu lượng thu thập dữ liệu và ngăn file hình ảnh, video, âm thanh xuất hiện trong kết quả Google Search. |
| File tài nguyên (hình ảnh, script, style không quan trọng) | Chặn nếu bạn nghĩ trang tải thiếu các tài nguyên đó sẽ không bị ảnh hưởng đáng kể. |

Với nhóm tài nguyên, nếu việc thiếu chúng làm crawler của Google khó hiểu trang hơn thì đừng chặn. Nếu cứ chặn, Google sẽ không phân tích tốt các trang phụ thuộc vào những tài nguyên đó.

## robots.txt có dùng để ẩn trang khỏi Google không?

File `robots.txt` không phải cơ chế để giữ 1 trang web khỏi Google. Tài liệu cũng [cảnh báo không dùng file này để giấu trang web](https://developers.google.com/search/docs/crawling-indexing/robots/intro) của bạn khỏi kết quả Google Search.

![Khối robots.txt với ghi chú chủ yếu để tránh quá tải site, dấu X đỏ cạnh nhãn không phải cách ẩn trang. Bên dưới người que hỏi Muốn ẩn trang khỏi Google? và hai thẻ noindex, đặt mật khẩu.](/images/blog/robots-txt-la-gi/robots-khong-phai-cach-an-trang.webp)

_robots.txt không phải cách ẩn trang khỏi Google; muốn ẩn trang thì dùng noindex hoặc đặt mật khẩu._

### URL bị chặn và kết quả tìm kiếm

Google sẽ không thu thập dữ liệu hay lập chỉ mục nội dung bị `robots.txt` chặn. Tuy nhiên, Google vẫn có thể tìm thấy và lập chỉ mục URL đó nếu nó được liên kết từ nơi khác. Khi trang khác trỏ tới bằng văn bản mô tả, Google vẫn có thể lập chỉ mục URL mà không cần truy cập trang.

Vì vậy, địa chỉ URL và có thể cả thông tin công khai khác như anchor text trong các link trỏ tới trang vẫn có thể xuất hiện trên Google Search. Tuy nhiên, kết quả tìm kiếm cho URL bị chặn đó sẽ không có mô tả.

### Mức độ tuân thủ của crawler và vấn đề bảo mật

Các quy tắc trong `robots.txt` không thể ép buộc hành vi của crawler đối với site của bạn, vì việc tuân theo là tùy crawler. Googlebot và các crawler web đáng tin cậy khác tuân theo hướng dẫn trong `robots.txt`, nhưng crawler khác có thể không.

Ngoài ra, mỗi crawler có thể diễn giải các quy tắc khác nhau và một số crawler có thể không hiểu một số hướng dẫn. Vì vậy, người viết cần biết cú pháp phù hợp để nhắm tới từng crawler.

Nếu muốn giữ thông tin an toàn khỏi crawler web, tốt hơn là dùng cách chặn khác, như đặt mật khẩu bảo vệ các file riêng tư trên máy chủ. Để ngăn đúng cách URL xuất hiện trên Google Search, hãy đặt mật khẩu bảo vệ file trên máy chủ, dùng thẻ meta `noindex` hoặc response header, hoặc xóa hẳn trang.

## File robots.txt đặt ở đâu và quy tắc định dạng

Theo [hướng dẫn tạo file của Google Search Central](https://developers.google.com/search/docs/crawling-indexing/robots/create-robots-txt), việc tạo file `robots.txt` dễ truy cập và hữu ích gồm 4 bước.

1. Tạo file tên `robots.txt`.
2. Thêm quy tắc vào file `robots.txt`.
3. Tải file `robots.txt` lên thư mục gốc của site.
4. Kiểm tra file `robots.txt`.

Các quy tắc về tên file, vị trí và định dạng:

- **Tên file và số lượng:** File phải được đặt tên là `robots.txt`, và site của bạn chỉ có thể có 1 file `robots.txt`.
- **Vị trí đặt file:** File phải nằm ở thư mục gốc của host mà nó áp dụng và không thể đặt trong thư mục con. Với site `www.example.com`, file nằm ở `www.example.com/robots.txt`.
- **Phạm vi giao thức, host và cổng:** File chỉ áp dụng cho các đường dẫn trong cùng giao thức, host và cổng nơi nó được đặt. Ví dụ, quy tắc trong `https://example.com/robots.txt` không áp dụng cho subdomain như `https://m.example.com/` hay giao thức khác như `http://example.com/`.
- **Mã hóa và công cụ viết:** File phải là văn bản mã hóa UTF-8 (bao gồm ASCII). Google có thể bỏ qua các ký tự ngoài phạm vi UTF-8, khiến quy tắc có thể không hợp lệ. Đừng dùng trình soạn thảo văn bản có định dạng (word processor); chúng thường lưu file ở định dạng riêng và có thể thêm các ký tự ngoài ý muốn như dấu nháy cong, điều này có thể gây vấn đề cho crawler.

## Cách viết quy tắc trong file robots.txt

Một file `robots.txt` gồm 1 hoặc nhiều nhóm (tập quy tắc). Mỗi nhóm gồm nhiều quy tắc (còn gọi là directive), mỗi quy tắc 1 dòng, và bắt đầu bằng dòng `User-agent` cho biết nhóm nhắm tới ai.

Mỗi nhóm cho biết nhóm áp dụng cho user agent nào. Nhóm đó cũng nêu rõ user agent được truy cập và không được truy cập thư mục hay file nào. Crawler xử lý các nhóm từ trên xuống dưới. Một user agent chỉ khớp 1 bộ quy tắc, là nhóm đầu tiên và cụ thể nhất khớp với nó.

Mặc định, 1 user agent có thể thu thập dữ liệu bất kỳ trang hoặc thư mục nào không bị quy tắc `disallow` chặn. Các quy tắc phân biệt chữ hoa chữ thường. Ví dụ, `disallow: /file.asp` áp dụng cho `https://www.example.com/file.asp` nhưng không áp dụng cho `https://www.example.com/FILE.asp`. Ký tự `#` đánh dấu bắt đầu 1 chú thích và chú thích bị bỏ qua khi xử lý.

| Quy tắc | Ý nghĩa và cách dùng |
|---|---|
| `user-agent:` | Dòng đầu tiên của mọi nhóm quy tắc, cho biết tên crawler mà quy tắc áp dụng. Dấu `*` khớp với tất cả crawler trừ các crawler AdsBot, vốn phải được nêu tên rõ ràng. |
| `disallow:` | Thư mục hoặc trang, tính từ gốc domain, mà bạn không muốn user agent thu thập dữ liệu. |
| `allow:` | Dùng để ghi đè 1 quy tắc `disallow` nhằm cho phép thu thập dữ liệu 1 thư mục con hoặc trang nằm trong thư mục bị chặn. |
| `sitemap:` | Vị trí sitemap của site với URL đầy đủ, vì Google không tự giả định hay kiểm tra các biến thể http/https/www/không www. Sitemap cho biết nội dung nào Google nên thu thập, khác với nội dung có thể hay không thể thu thập. |

Mọi quy tắc, trừ `sitemap`, đều hỗ trợ ký tự đại diện `*` cho tiền tố, hậu tố đường dẫn hoặc cả chuỗi. Dưới đây là một ví dụ giả định về file `robots.txt` cơ bản để bạn thấy cách các dòng đứng cùng nhau:

```txt
# Ví dụ giả định cho site www.example.com
User-agent: *
Disallow: /nogooglebot/
Allow: /nogooglebot/cong-khai.html

Sitemap: https://www.example.com/sitemap.xml
```

## Cách kiểm tra file robots.txt

Để kiểm tra file `robots.txt` mới tải lên có truy cập công khai được không, [mở cửa sổ duyệt web riêng tư](https://developers.google.com/search/docs/crawling-indexing/robots/create-robots-txt) và đi tới vị trí file đó.

Để sửa lỗi markup trong `robots.txt`, Google có 2 lựa chọn.

- Báo cáo `robots.txt` trong Search Console (chỉ dùng được cho file `robots.txt` đã truy cập được trên site).
- Với developer, thư viện `robots.txt` mã nguồn mở của Google, dùng để kiểm tra file `robots.txt` trên máy.

## Câu hỏi thường gặp

### Dùng CMS như Wix hoặc Blogger thì có cần sửa trực tiếp robots.txt không?

Nếu bạn dùng CMS như Wix hoặc Blogger, bạn có thể không cần hoặc không thể sửa trực tiếp file `robots.txt`. Thay vào đó, CMS có thể có trang cài đặt tìm kiếm hoặc cơ chế khác để báo cho công cụ tìm kiếm có thu thập dữ liệu trang của bạn hay không.

### Trang bị chặn trong robots.txt có chặn luôn ảnh và PDF nhúng bên trong không?

Các file hình ảnh, video, PDF và file không phải HTML khác được nhúng trong trang bị chặn cũng sẽ không được thu thập dữ liệu, trừ khi chúng được các trang khác được phép thu thập dữ liệu tham chiếu tới.

### Chặn file media trong robots.txt có ngăn người khác dẫn link tới file đó không?

Không, việc chặn bằng `robots.txt` không ngăn các trang khác hoặc người dùng liên kết tới file hình ảnh, video hay âm thanh của bạn.

### Tải file robots.txt lên xong có cần gửi thủ công cho Google không?

Không, khi bạn đã tải lên và kiểm tra file `robots.txt`, crawler của Google sẽ tự tìm thấy và bắt đầu dùng file đó mà bạn không phải làm gì thêm.

## Kết luận

Tóm lại, `robots.txt` chủ yếu dùng để tránh làm quá tải site bởi các yêu cầu và không phải cơ chế để giữ một trang web khỏi Google.

Bên cạnh việc tìm hiểu về `robots.txt` và các cách ẩn trang khỏi kết quả tìm kiếm, nếu bạn muốn đọc tiếp về thẻ canonical, mời bạn xem bài [Canonical tag là gì](/seo/canonical-tag-la-gi).
