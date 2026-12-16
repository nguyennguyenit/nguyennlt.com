---
title: 'SEO cho developer: checklist kỹ thuật cần soát trước khi launch'
seoTitle: 'SEO cho developer: checklist kỹ thuật trước khi launch'
description: 'Checklist SEO cho developer trước khi launch: link, JavaScript, mã trạng thái, robots.txt, noindex, canonical, sitemap, tốc độ và dữ liệu có cấu trúc.'
pubDatetime: 2026-12-16T00:00:00.000Z
category: SEO
tags: ['SEO', 'Google', 'Technical SEO']
draft: false
featured: false
author: nguyennlt
ogImage: /images/blog/seo-cho-developer/dev-checklist-launch.webp
lang: vi
---

> **Trả lời nhanh:** SEO là viết tắt của search engine optimization. Việc này có thể đưa thêm người dùng quan tâm tới site.
> - **Đưa trang lên Google có mất phí không?** Không tốn tiền. Chỉ cần đạt yêu cầu kỹ thuật tối thiểu là trang đủ điều kiện lập chỉ mục.
> - **Google có thấy giống hệt trình duyệt không?** Không phải lúc nào cũng vậy. Hãy kiểm tra bằng URL Inspection hoặc Rich Results Test.
> - **Google có chạy JavaScript không?** Có, nhưng vẫn có những khác biệt và giới hạn cần tính tới khi thiết kế trang và ứng dụng.
> - **Chặn bằng `robots.txt` có giấu được trang không?** Không, file này dùng để tránh quá tải request. URL bị chặn vẫn có thể hiện trên kết quả tìm kiếm không có mô tả.

Bài viết này tổng hợp checklist kỹ thuật SEO dành cho developer ngay từ lớp code, HTML, URL đến tốc độ và dữ liệu có cấu trúc. Bạn có thể rà từng mục trước khi bấm nút launch hoặc kiểm tra lại một site vừa lên sóng.

## SEO cho developer là gì và vì sao nên quan tâm?

SEO (search engine optimization) có thể đưa thêm người dùng quan tâm tới site. Nếu bạn mới làm quen khái niệm tổng quan, bài [SEO là gì](/seo/seo-la-gi) sẽ giúp bạn nắm khung cơ bản trước.

Google Search Central lưu ý nếu Google Search khó hiểu trang của bạn, [có thể bạn đang bỏ lỡ một nguồn traffic quan trọng](https://developers.google.com/search/docs/fundamentals/get-started-developers). Ngoài các mục kỹ thuật cho tìm kiếm, Google lưu ý đảm bảo site an toàn, nhanh, ai cũng truy cập được và chạy trên mọi thiết bị.

## Google thấy trang của bạn như thế nào?

Khi tự code web, bạn có đang mặc định máy tìm kiếm thấy y hệt giao diện trên trình duyệt cá nhân không? Thực tế, Google không phải lúc nào cũng thấy mọi thứ bạn thấy trên trình duyệt.

Để bắt đầu, kiểm tra site bằng công cụ URL Inspection hoặc Rich Results Test để xem Google thấy site như thế nào. Bạn có đang mở một trong 2 công cụ đó để kiểm thử trước khi đẩy code lên bản chính thức chưa?

## Yêu cầu kỹ thuật tối thiểu để Google lập chỉ mục

Tin vui đầu tiên là đưa trang lên kết quả tìm kiếm không tốn tiền, dù ai nói gì đi nữa. Tài liệu Google Search Central nêu rõ trang đạt yêu cầu kỹ thuật tối thiểu là [đủ điều kiện để Google Search lập chỉ mục](https://developers.google.com/search/docs/essentials/technical).

Dưới đây là các điểm được nêu trong tài liệu:
- Trang phải công khai và không chặn Googlebot thu thập; trang để riêng tư như phải đăng nhập mới xem được thì Googlebot không thu thập.
- Trang bị `robots.txt` chặn ít có khả năng hiện trên kết quả Google Search.
- Trang phải trả về mã HTTP 200 (thành công), còn trang lỗi phía client và phía server không được lập chỉ mục.

## Link và URL để Googlebot thu thập được

Googlebot đi từ URL này sang URL khác bằng cách tải và phân tích link, sitemap và redirect. Khi xây dựng [liên kết nội bộ](/seo/internal-link-la-gi), Google đọc link trong mã HTML ra sao?

Thường Google chỉ thu thập được link là thẻ HTML `<a>` có thuộc tính `href`. Phần lớn [link ở dạng khác không được trình thu thập phân tích và trích xuất](https://developers.google.com/search/docs/crawling-indexing/links-crawlable). Bạn hãy dùng thẻ `<a>` thu thập được và đảm bảo mọi trang đều tới được qua một link từ trang khác tìm thấy được.

Nói ngắn gọn, mỗi trang bạn quan tâm nên có link từ ít nhất một trang khác trên site. Với ảnh làm link, Google dùng thuộc tính `alt` của ảnh làm anchor text, nên cần `alt` mô tả rõ.

Với ứng dụng JavaScript chỉ có một trang HTML, mỗi màn hình hoặc mỗi nội dung riêng cần có URL riêng. Với ứng dụng một trang (SPA) định tuyến phía client, [dùng History API để định tuyến giữa các view](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) và không dùng fragment để tải nội dung trang khác nhau.

## JavaScript và cách Google render trang

Google có chạy JavaScript, nhưng có một số khác biệt và giới hạn cần tính tới khi thiết kế trang và ứng dụng. Phần này gom lại cách Google xử lý script và những chỗ bạn có thể tối ưu.

### Google xử lý JavaScript như thế nào?

Google Search chạy JavaScript bằng một phiên bản Chromium luôn được cập nhật (evergreen), nhưng vẫn có vài điểm bạn tối ưu được. Cụ thể, [Google xử lý ứng dụng web JavaScript qua 3 giai đoạn chính](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics).

![Sơ đồ vẽ tay dòng chảy bốn khối nối bằng mũi tên: Thu thập, Hàng đợi render, Chromium chạy JavaScript, Lập chỉ mục từ HTML đã render; từ Thu thập có nhánh xuống biển STOP đỏ robots.txt chặn kèm dấu X Không render; góc dưới phải ô nét đứt SSR / pre-render: nhanh hơn cho người dùng và crawler.](/images/blog/seo-cho-developer/dev-js-render.webp)

_Google thu thập, đưa trang vào hàng đợi render, chạy JavaScript bằng Chromium rồi lập chỉ mục từ HTML đã render; trang bị robots.txt chặn thì không được render._

Vài điểm cần biết trong quá trình đó:
- Nếu URL bị đánh dấu là không được phép (disallowed), Googlebot bỏ qua việc gửi yêu cầu HTTP và bỏ qua URL đó. Google Search cũng không render JavaScript từ file hay trang bị chặn.
- Một số site JavaScript có thể dùng mô hình app shell, khi đó HTML ban đầu không chứa nội dung thật. Trong trường hợp mô hình app shell mà HTML ban đầu không chứa nội dung thật, Google cần chạy JavaScript trước khi có thể thấy nội dung trang thực tế do JavaScript tạo ra. Googlebot đưa mọi trang trả mã HTTP 200 vào hàng đợi render, trừ khi thẻ robots meta hoặc header bảo không lập chỉ mục.
- Trang có thể nằm trong hàng đợi này vài giây, nhưng cũng có thể lâu hơn. Khi tài nguyên cho phép, Chromium headless render trang và chạy JavaScript. Sau đó Google dùng HTML đã render để lập chỉ mục trang.

### Cách giảm rủi ro khi render và cache

Nội dung không hiện trong HTML đã render thì Google không lập chỉ mục được. Server-side rendering hoặc pre-rendering làm site nhanh hơn cho người dùng lẫn crawler. Cách này cũng hữu ích vì không phải bot nào cũng chạy được JavaScript.

WRS có thể bỏ qua header cache và dùng file JavaScript hoặc CSS cũ. Gắn dấu vân tay nội dung vào tên file, như `main.2bb85551.js`, tránh được vấn đề này.

## Nội dung trang, thẻ title và meta description

Googlebot chỉ tìm được nội dung hiển thị dưới dạng văn bản; ví dụ chữ trong video là vô hình với Googlebot. Tương tự, Google không lập chỉ mục nội dung cần plugin (ví dụ Java hoặc Silverlight) hoặc nội dung vẽ trong canvas.

Thay vì dùng plugin, dùng HTML ngữ nghĩa cho nội dung bất cứ khi nào có thể. Bạn cũng lưu ý rằng nội dung thêm bằng thuộc tính CSS `content` không thuộc DOM và hiện tại Google Search bỏ qua nó.

Bên cạnh phần thân bài, hãy [đảm bảo mỗi trang trên site đều có tiêu đề trong thẻ `<title>`](https://developers.google.com/search/docs/appearance/title-link). Đồng thời, tránh chữ lặp lại hoặc rập khuôn trong thẻ `<title>`. Title và meta description riêng cho từng trang giúp Google cho thấy trang liên quan tới người dùng ra sao. Nhờ vậy, trang có thể tăng traffic tìm kiếm. Nếu muốn xem kỹ hơn cách viết tiêu đề chuẩn, bạn có thể đọc thêm bài [thẻ title là gì](/seo/the-title-la-gi).

## Mã trạng thái HTTP và redirect

Với mã 200, hệ thống lập chỉ mục có thể lập chỉ mục nội dung, nhưng điều đó không được đảm bảo.

Nếu trang trả mã 2xx nhưng nội dung gợi ý là lỗi, như trang trống hoặc thông báo lỗi, Search Console sẽ báo lỗi soft 404. Để báo Googlebot trang không thu thập hoặc lập chỉ mục được, dùng mã trạng thái có nghĩa. Ví dụ như 404 cho trang không tìm thấy hoặc 401 cho trang nằm sau đăng nhập.

Khi đổi đường dẫn, dưới đây là cách Google xử lý chuỗi chuyển hướng:
- Với mã 301, [Google theo redirect](https://developers.google.com/search/docs/crawling-indexing/http-network-errors) và hệ thống của Google coi redirect là tín hiệu mạnh rằng URL đích nên được xử lý.
- Mặc định, trình thu thập của Google theo tối đa 10 bước redirect.

## robots.txt, noindex và canonical

Khi muốn kiểm soát phần nội dung hiển thị trên tìm kiếm, điều gì xảy ra nếu kết hợp đồng thời các cơ chế này? Thực tế, kết hợp nhiều quy tắc thu thập và lập chỉ mục có thể khiến quy tắc này triệt tiêu quy tắc kia.

### robots.txt khác gì noindex?

Bảng dưới đây đối chiếu giữa [file robots.txt](/seo/robots-txt-la-gi) và [thẻ noindex](/seo/noindex-la-gi).

![Sơ đồ vẽ tay ba cột: robots.txt với cánh cổng, Chặn thu thập; noindex với trang giấy có dấu X đỏ, Chặn lập chỉ mục; canonical với ngôi sao trên trang giữa hai trang mờ, Chọn URL chính; bên dưới hai ô nét đứt có dấu X đỏ: Không đặt noindex trong robots.txt và robots.txt chặn thì Google không thấy noindex.](/images/blog/seo-cho-developer/dev-robots-noindex-canonical.webp)

_robots.txt chặn thu thập, noindex chặn lập chỉ mục, canonical chọn URL chính; đừng đặt noindex trong robots.txt vì trang bị chặn thì Google không thấy noindex._

| Cơ chế | Mục đích & cách hoạt động | Điểm dễ sai khi cấu hình |
|---|---|---|
| `robots.txt` | [Chủ yếu dùng để tránh site bị quá tải vì request](https://developers.google.com/search/docs/crawling-indexing/robots/intro), không phải cơ chế giữ trang khỏi Google | Trang bị chặn vẫn có thể hiện URL nhưng không có mô tả; đừng chặn file tài nguyên nếu thiếu chúng làm crawler khó hiểu trang |
| `noindex` | Khi Googlebot thu thập trang và trích xuất thẻ hoặc header `noindex`, [Google loại hẳn trang khỏi kết quả Google Search](https://developers.google.com/search/docs/crawling-indexing/block-indexing) dù site khác có link tới | Google không hỗ trợ khai quy tắc `noindex` trong `robots.txt`; nếu `robots.txt` chặn URL thì crawler không thấy được `noindex` |

### Khai báo canonical sao cho nhất quán

Google không tự biết site hay nội dung có nhiều phiên bản, ví dụ bản mobile và desktop hoặc bản cho từng quốc gia. Chú thích link `rel="canonical"` là [tín hiệu mạnh cho biết URL được chỉ định nên thành canonical](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls). Bạn có thể tìm hiểu thêm các lỗi hay gặp khi chọn bản chuẩn tại bài [canonical tag là gì](/seo/canonical-tag-la-gi).

Dưới đây là các điểm về `rel="canonical"` được nêu trong tài liệu:
- Cách tốt nhất để đặt canonical URL là dùng HTML; nếu buộc phải dùng JavaScript thì luôn đặt canonical URL đúng bằng giá trị trong HTML gốc.
- Nên đặt link `rel="canonical"` ngay trên chính trang canonical (canonical tự trỏ).
- Khi đặt link trong site, link tới URL canonical thay vì URL trùng lặp.
- Không khai các URL canonical khác nhau cho cùng một trang bằng các cách khác nhau, ví dụ sitemap một URL còn `rel="canonical"` một URL khác.
- Không dùng file `robots.txt` cho mục đích chọn canonical; Google vẫn có thể lập chỉ mục URL bị chặn trong `robots.txt` mà không có nội dung.

## Sitemap cần lưu ý gì?

Phần dưới đây tóm tắt các điểm về [sitemap cho website](/seo/sitemap-la-gi).

Mọi định dạng sitemap được hỗ trợ đều [giới hạn một sitemap ở 50MB (chưa nén) hoặc 50.000 URL](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap). Khi xuất file, dùng URL tuyệt đối, đầy đủ trong sitemap. Bạn cũng có thể khai đường dẫn sitemap bằng một dòng đặt ở bất kỳ đâu trong `robots.txt`.

Về các thẻ bên trong XML, Google bỏ qua giá trị `<priority>` và `<changefreq>`. Ngược lại, Google dùng giá trị `<lastmod>` nếu giá trị này chính xác nhất quán và kiểm chứng được, như so với lần sửa cuối. Dù vậy, gửi sitemap chỉ là gợi ý: việc này không đảm bảo Google sẽ tải sitemap hay dùng nó để thu thập URL trên site.

## Mobile, tốc độ và Core Web Vitals

Google dùng phiên bản mobile của nội dung, thu thập bằng smartphone agent, để lập chỉ mục và xếp hạng; cách này gọi là [mobile-first indexing](https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing). Google khuyến nghị Responsive Web Design vì đây là mẫu thiết kế dễ triển khai và bảo trì nhất.

[Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals) là bộ chỉ số đo trải nghiệm thực tế của người dùng về tốc độ tải, khả năng tương tác và độ ổn định hình ảnh. Google rất khuyến nghị chủ site đạt Core Web Vitals tốt để thành công với Search và đảm bảo trải nghiệm người dùng. Bạn có thể xem chi tiết cách đo và tối ưu từng chỉ số trong bài [Core Web Vitals là gì](/seo/core-web-vitals-la-gi).

| Chỉ số | Ngưỡng mục tiêu cần cố gắng đạt |
|---|---|
| LCP | Xảy ra trong 2,5 giây đầu kể từ khi trang bắt đầu tải |
| INP | Giữ dưới 200 mili giây |
| CLS | Giữ điểm dưới 0,1 |

## Dữ liệu có cấu trúc

Dữ liệu có cấu trúc là định dạng chuẩn để cung cấp thông tin về trang và phân loại nội dung trang. Nếu muốn xem thêm các loại đánh dấu thường dùng, bạn đọc tiếp bài [schema markup là gì](/seo/schema-markup-la-gi).

Google khuyên dùng [định dạng dễ triển khai và bảo trì nhất, trong đa số trường hợp là JSON-LD](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data). Cả 3 định dạng đều ổn với Google nếu markup hợp lệ và triển khai đúng tài liệu. Bạn cũng có thể dùng JavaScript tạo JSON-LD cần thiết rồi chèn vào trang, nhưng nhớ kiểm thử để tránh lỗi.

Hai nguyên tắc khi gắn dữ liệu có cấu trúc:
- Không thêm dữ liệu có cấu trúc về thông tin người dùng không nhìn thấy, kể cả khi thông tin đó chính xác.
- Kiểm tra bằng Rich Results Test khi phát triển và theo dõi báo cáo trạng thái rich result sau khi deploy. Dữ liệu có thể hỏng sau deploy do template hoặc lỗi phục vụ.

## Checklist kỹ thuật SEO trước khi launch

Bảng dưới đây tóm tắt lại các hạng mục kỹ thuật trước khi bạn đưa website ra public.

![Sơ đồ vẽ tay: bìa kẹp hồ sơ vàng nhạt với 6 dòng đã đánh dấu tích xanh: Trang trả HTTP 200, Link là thẻ <a href>, Không chặn bằng robots.txt, Canonical tự trỏ, Sitemap dùng URL tuyệt đối, Title riêng cho mỗi trang; bên phải người que developer cầm laptop, mũi tên trỏ khối xanh dương Kiểm bằng URL Inspection, bên dưới ô nét đứt Google không luôn thấy điều bạn thấy.](/images/blog/seo-cho-developer/dev-checklist-launch.webp)

_Checklist kỹ thuật trước khi launch; sau đó kiểm lại bằng URL Inspection vì Google không luôn thấy điều bạn thấy._

| Nhóm kiểm tra | Hạng mục cần rà | Điểm cần nhớ |
|---|---|---|
| Kiểm tra hiển thị & nền tảng | Công khai trang, trả HTTP 200, kiểm bằng URL Inspection hoặc Rich Results Test | Không để trang sau màn hình đăng nhập nếu muốn Google thu thập |
| Link & URL | Dùng thẻ `<a>` có `href`, đặt `alt` cho ảnh làm link, mọi trang đều có link trỏ tới | Ứng dụng JavaScript chỉ có một trang HTML cần có URL riêng cho từng màn hình hoặc nội dung riêng; ứng dụng một trang (SPA) định tuyến phía client dùng History API để định tuyến giữa các view, không dùng fragment để tải nội dung trang khác nhau |
| JavaScript & cache | Google Search không render JavaScript từ file hay trang bị chặn; gắn fingerprint nội dung vào tên file như `main.2bb85551.js` giúp tránh việc WRS dùng file JavaScript hoặc CSS cũ | Cân nhắc SSR hoặc pre-rendering; nội dung phải có trong HTML đã render |
| Nội dung & `<title>` | Nội dung dạng văn bản, HTML ngữ nghĩa, mỗi trang có `<title>` và meta description riêng | Tránh chữ lặp lại hoặc rập khuôn trong `<title>` |
| Mã HTTP & redirect | Trả mã có nghĩa như 404 hoặc 401 khi không thu thập được; tránh trang 2xx bị báo soft 404 | Mặc định, trình thu thập của Google theo tối đa 10 bước redirect; với mã 301, Google theo redirect và hệ thống của Google coi redirect là tín hiệu mạnh rằng URL đích nên được xử lý |
| `robots.txt` & `noindex` | Không chặn file tài nguyên nếu thiếu chúng làm crawler khó hiểu trang; khi Googlebot thu thập trang và đọc được thẻ hoặc header `noindex`, Google loại hẳn trang khỏi kết quả Google Search | Không viết `noindex` trong `robots.txt` và không dùng `robots.txt` chặn URL đang gắn `noindex` |
| Canonical | Đặt `rel="canonical"` trong HTML, bật tự trỏ, link nội bộ trỏ về URL canonical | Không khai mâu thuẫn giữa sitemap với thẻ canonical; không dùng `robots.txt` chọn canonical |
| Sitemap | Giới hạn một sitemap ở 50MB (chưa nén) hoặc 50.000 URL, dùng URL tuyệt đối đầy đủ, có thể khai đường dẫn trong `robots.txt` | Google dùng giá trị `<lastmod>` nếu giá trị này chính xác nhất quán và kiểm chứng được |
| Mobile & Core Web Vitals | Thiết kế Responsive Web Design; hướng tới LCP trong 2,5 giây, INP dưới 200 mili giây, CLS dưới 0,1 | Google lập chỉ mục và xếp hạng bằng phiên bản mobile |
| Dữ liệu có cấu trúc | Google khuyên dùng định dạng dễ triển khai và bảo trì nhất (trong đa số trường hợp là JSON-LD); không thêm dữ liệu có cấu trúc về thông tin người dùng không nhìn thấy | Kiểm tra bằng Rich Results Test trước và theo dõi sau khi deploy, kể cả khi chèn bằng JS |

## Câu hỏi thường gặp

### Trang trả về mã HTTP 200 thì có chắc được Google lập chỉ mục không?

Không, vì với mã 200 (thành công), hệ thống lập chỉ mục có thể lập chỉ mục nội dung, nhưng điều đó không được đảm bảo. Google chỉ lập chỉ mục trang trả về mã HTTP 200. Nếu trang trả mã 2xx mà nội dung trống hoặc báo lỗi, Search Console sẽ báo lỗi soft 404.

### Đặt noindex trong robots.txt có ẩn được trang khỏi Google không?

Không, vì Google không hỗ trợ khai quy tắc `noindex` trong file `robots.txt`. Khi Googlebot thu thập trang và đọc được thẻ hoặc header `noindex`, Google loại hẳn trang khỏi kết quả Google Search, kể cả khi site khác có link tới. Nếu `robots.txt` chặn URL, crawler của Google không thấy được thẻ `noindex`.

### Chặn trang trong robots.txt có ngăn URL hiện trên Google không?

Không hoàn toàn, vì `robots.txt` chủ yếu dùng để tránh site bị quá tải vì request chứ không phải cơ chế giữ một trang khỏi Google. Trang bị chặn vẫn có thể hiện URL trên kết quả tìm kiếm nhưng không có mô tả. Ngoài ra, trang vẫn có thể được lập chỉ mục mà không có nội dung.

### Có cần điền priority và changefreq trong sitemap không?

Không, vì Google bỏ qua giá trị `<priority>` và `<changefreq>`. Google dùng giá trị `<lastmod>` nếu giá trị này chính xác nhất quán và kiểm chứng được. Tuy vậy, gửi sitemap chỉ là gợi ý chứ không đảm bảo Google sẽ tải hay dùng nó để thu thập URL.

## Kết luận

Thường Google chỉ thu thập được link nếu đó là thẻ `<a>` có thuộc tính `href`, nội dung phải có trong HTML đã render, và trang cần trả mã HTTP 200 để được lập chỉ mục.

Trước khi bấm nút launch, bạn đã kiểm thử site qua các công cụ của Google chưa? Trang nào trên site bạn muốn soát lại đầu tiên?

Để đi sâu hơn vào nền tảng hạ tầng và theo dõi lập chỉ mục sau khi website đã chạy, mời bạn đọc tiếp [Technical SEO là gì](/seo/technical-seo-la-gi) và [Google index là gì](/seo/google-index-la-gi).
