---
title: 'Google Search Console là gì? Cách thêm site, đọc báo cáo và xử lý lỗi'
seoTitle: 'Google Search Console là gì? Cách dùng cho người mới'
description: 'Google Search Console là gì, dùng để làm gì, cách thêm site và xác minh, đọc báo cáo Performance, Page indexing, URL Inspection và xử lý lỗi cho người mới.'
pubDatetime: 2026-12-15T01:00:00.000Z
category: SEO
tags: ['SEO', 'Google', 'Technical SEO']
draft: false
featured: false
author: nguyennlt
ogImage: /images/blog/search-console-la-gi/gsc-lam-duoc-gi.webp
lang: vi
---

> **Trả lời nhanh:** Google Search Console là dịch vụ miễn phí của Google giúp theo dõi, duy trì và khắc phục sự cố hiện diện của site trên Google Search.
> - **Không đăng ký có lên Google không?** Site vẫn có thể có mặt trong kết quả Google Search, nhưng công cụ này giúp bạn hiểu và cải thiện cách Google nhìn site.
> - **Cần chuẩn bị gì để dùng?** Bạn cần 1 tài khoản Google hợp lệ và phải chứng minh mình sở hữu site khi thêm vào tài khoản.
> - **Có phải vào kiểm tra mỗi ngày không?** Không cần đăng nhập mỗi ngày vì Search Console sẽ gửi email cảnh báo khi Google phát hiện vấn đề mới trên site.
> - **Thêm site xong bao lâu có dữ liệu?** Cần vài ngày để dữ liệu bắt đầu tích lũy cho property.

Bạn vừa làm xong một website, đăng vài bài đầu tiên rồi chờ khách tìm tới qua Google. Nhưng nhìn từ bên ngoài, bạn khó biết Google đã thấy bài viết chưa hay trang có đang gặp lỗi gì không.

Bài viết này giải thích Google Search Console là gì, làm được những việc nào, cách thêm site, đọc báo cáo chính và xử lý lỗi thường gặp.

## Google Search Console là gì?

[Google Search Console](https://support.google.com/webmasters/answer/9128668?hl=en) là dịch vụ miễn phí của Google giúp bạn theo dõi, duy trì và khắc phục sự cố hiện diện của site trên Google Search. Tài liệu [Google Search Central](https://developers.google.com/search/docs/monitor-debug/search-console-start) cho biết công cụ cung cấp thông tin về cách Google thu thập, lập chỉ mục và hiển thị website. Không cần đăng ký Search Console thì site vẫn có thể có mặt trong kết quả Google Search, nhưng công cụ này giúp bạn hiểu và cải thiện cách Google nhìn site.

## Search Console dùng để làm gì?

- Xác nhận Google có thể tìm thấy và thu thập được site.
- Sửa lỗi lập chỉ mục và yêu cầu lập chỉ mục lại cho nội dung mới hoặc vừa cập nhật.
- Xem dữ liệu lưu lượng Google Search của site: site xuất hiện bao nhiêu lần, truy vấn nào hiện site và số lần người tìm kiếm nhấp vào.
- Nhận cảnh báo khi Google gặp vấn đề về lập chỉ mục, spam hoặc sự cố khác trên site.
- Xem những site nào đang link tới website của bạn.

Ngoài ra, với web developer, Search Console giúp theo dõi và xử lý lỗi markup phổ biến như lỗi structured data. Báo cáo Core Web Vitals cũng cho thấy hiệu suất trang dựa trên dữ liệu sử dụng thực tế, còn gọi là field data. Nếu muốn hiểu rõ từng chỉ số đo hiệu suất trang trong báo cáo đó, bạn có thể đọc thêm bài [Core Web Vitals là gì](/seo/core-web-vitals-la-gi).

![Sơ đồ vẽ tay: laptop ở giữa hiện chữ Search Console và biểu đồ đi lên, 5 thẻ pastel có mũi tên trỏ vào laptop: Google thu thập được site? (robot nhện), Sửa lỗi index (cờ lê), Truy vấn và lượt nhấp (kính lúp và con trỏ), Cảnh báo qua email (phong bì và chuông), Site nào link tới bạn (mắt xích); ô nét đứt góc dưới ghi Miễn phí với dấu tích xanh.](/images/blog/search-console-la-gi/gsc-lam-duoc-gi.webp)

_Những việc chính Search Console giúp bạn làm: kiểm tra thu thập, sửa lỗi index, xem truy vấn và lượt nhấp, nhận cảnh báo và xem site nào link tới bạn._

## Cách thêm site vào Search Console và xác minh quyền sở hữu

Trong hướng dẫn của [Google Search Console Help](https://support.google.com/webmasters/answer/34592?hl=en), property là thuật ngữ chỉ một tài sản riêng lẻ bạn có thể xem xét hoặc quản lý trong Search Console. Muốn thêm property website hoặc nền tảng vào tài khoản, trước tiên bạn phải chứng minh mình sở hữu site.

### Nên chọn property Domain hay URL-prefix?

| Tiêu chí | Property Domain | Property URL-prefix |
|---|---|---|
| Phạm vi URL và giao thức | Gồm mọi tên miền phụ như `m`, `www` và nhiều giao thức `http`, `https`, `ftp` | Chỉ gồm các URL có đúng tiền tố đã khai báo, kể cả giao thức `http` hay `https` |
| Xác minh bằng bản ghi DNS | Bắt buộc thêm bản ghi DNS ở nhà cung cấp tên miền | Không bắt buộc dùng bản ghi DNS |

Để dễ phân biệt hai phạm vi trên, giả sử bạn quản lý một tên miền giả định là `example.com`. Nếu thêm dạng Domain là `example.com`, property sẽ bao gồm mọi tên miền phụ và nhiều giao thức như `http`, `https`, `ftp`. Ngược lại, nếu thêm dạng URL-prefix là `https://example.com`, property chỉ gồm các URL có đúng tiền tố và giao thức đã khai báo.

![Sơ đồ vẽ tay so sánh hai khối: khối xanh lá Domain với example.com, quả địa cầu tỏa nhánh www, m, http, https, dấu tích Gồm mọi tên miền phụ và ổ khóa Xác minh bằng DNS; khối vàng URL-prefix với https://example.com/, quả địa cầu trỏ vào một cửa sổ trình duyệt, dấu tích Đúng tiền tố và giao thức và tờ giấy Tệp HTML, thẻ HTML.](/images/blog/search-console-la-gi/gsc-domain-hay-url-prefix.webp)

_Property Domain gồm mọi tên miền phụ và giao thức, phải xác minh bằng DNS; property URL-prefix chỉ gồm đúng tiền tố đã khai báo._

### Quy trình thêm site và xác minh từng bước

Xác minh quyền sở hữu là chứng minh với [Google Search Console](https://support.google.com/webmasters/answer/9008080?hl=en) rằng bạn sở hữu một website cụ thể. Chủ sở hữu đã xác minh có mức quyền cao nhất.

1. Chuẩn bị 1 tài khoản Google hợp lệ để dùng Search Console.
2. Chọn loại property phù hợp giữa Domain và URL-prefix tùy theo bạn muốn theo dõi toàn tên miền hay một tiền tố cụ thể.
3. Thực hiện xác minh quyền sở hữu: bắt buộc thêm bản ghi DNS ở nhà cung cấp tên miền nếu chọn property Domain. Có một phương thức xác minh tương đối đơn giản nhưng đòi hỏi quyền tải một tệp lên và đăng tại một URL cụ thể trên site, và một phương thức khác cũng tương đối đơn giản nhưng đòi hỏi quyền sửa mã nguồn HTML của trang chủ.
4. Có thể thêm nhiều hơn 1 phương thức xác minh, phòng khi một phương thức đang dùng bị hỏng.
5. Chờ dữ liệu xuất hiện: hệ thống thu thập dữ liệu ngay khi có người thêm property, kể cả trước lúc xác minh. Tuy nhiên, cần vài ngày để dữ liệu bắt đầu tích lũy cho property.

Hiệu lực xác minh duy trì chừng nào Search Console còn xác nhận được token xác minh có mặt và hợp lệ, vì công cụ kiểm tra token định kỳ.

### Phân quyền người dùng trong Search Console

- **Owner:** theo [tài liệu phân quyền](https://support.google.com/webmasters/answer/7687615?hl=en), mức này có toàn quyền với property: thêm và xóa người dùng, cấu hình cài đặt, xem mọi dữ liệu, dùng mọi công cụ.
- **Full user:** xem được mọi dữ liệu và làm được một số thao tác.
- **Restricted user:** chỉ có quyền xem đơn giản với phần lớn dữ liệu.

## Cách đọc báo cáo Performance

[Báo cáo Performance](https://support.google.com/webmasters/answer/7576553?hl=en) cho thấy các chỉ số quan trọng về cách site hoạt động trong kết quả Google Search. Mặc định, báo cáo hiện dữ liệu click và impression trong 3 tháng gần nhất.

![Sơ đồ vẽ tay 4 thẻ màu xếp ngang: Clicks (con trỏ chuột, Số lần nhấp vào site), Impressions (con mắt, Số lần site xuất hiện), CTR (phân số con trỏ trên con mắt, Clicks ÷ Impressions), Average position (bục xếp hạng có ngôi sao, Vị trí trung bình); bên dưới là biểu đồ đường với đoạn cuối nét đứt ghi Dữ liệu sơ bộ.](/images/blog/search-console-la-gi/gsc-4-chi-so-performance.webp)

_4 chỉ số của báo cáo Performance; đoạn nét đứt cuối biểu đồ là dữ liệu sơ bộ còn có thể thay đổi._

- **Clicks:** số lần người dùng nhấp vào site từ kết quả Google Search.
- **Impressions:** số lần site xuất hiện trong kết quả tìm kiếm.
- **CTR (tỷ lệ nhấp):** số click chia cho số impression.
- **Average position:** vị trí trung bình của kết quả cao nhất từ site.

Dữ liệu trong bảng được nhóm theo chiều (dimension), ví dụ chiều queries nhóm dữ liệu theo truy vấn người dùng đã gõ. Dữ liệu mới nhất có thể là dữ liệu sơ bộ còn đang thu thập, có thể thay đổi trong vài giờ tới và hiện bằng nét đứt trên biểu đồ.

## Báo cáo Page indexing và công cụ URL Inspection

### Đọc báo cáo Page indexing đúng cách

[Báo cáo Page indexing](https://support.google.com/webmasters/answer/7440203?hl=en) cho thấy bao nhiêu URL trên site đã được Google thu thập và lập chỉ mục. Nếu site có dưới 500 trang, bạn có lẽ không cần dùng báo cáo này.

Ngoài ra, báo cáo Page indexing không dùng để tra trạng thái index của từng trang cụ thể, mà việc đó thuộc về công cụ URL Inspection. Bạn cũng không nên kỳ vọng mọi URL trên site đều được lập chỉ mục, mà chỉ các trang canonical.

Khi thấy trạng thái Not indexed, tình trạng đó không nhất thiết là xấu mà cần xem lý do không lập chỉ mục của từng URL. Nếu gặp nhóm trạng thái này trên blog, bạn có thể xem thêm bài [Crawled currently not indexed là gì](/seo/crawled-currently-not-indexed) để đối chiếu từng trường hợp. Riêng với trang chủ, Google khuyến nghị mạnh việc bảo đảm trang chủ được lập chỉ mục.

### Kiểm tra từng URL và Request indexing

Công cụ [URL Inspection](https://support.google.com/webmasters/answer/9012289?hl=en) cung cấp thông tin về phiên bản đã lập chỉ mục của một trang cụ thể. Công cụ này cũng cho phép kiểm tra URL có thể lập chỉ mục được không. Lưu ý rằng URL cần kiểm tra phải thuộc property bạn đang mở.

Trên trang kết quả kiểm tra, bạn bấm Request indexing để đưa trang vào hàng đợi lập chỉ mục nếu trang qua bước kiểm tra nhanh lỗi lập chỉ mục. Quá trình lập chỉ mục thường chỉ mất khoảng 1 ngày, nhưng có trường hợp lâu hơn nhiều.

Dù vậy, việc gửi yêu cầu không đảm bảo trang sẽ có trong chỉ mục Google. Số yêu cầu lập chỉ mục mỗi ngày có giới hạn, nên nếu muốn nhiều trang được lập chỉ mục thì nên gửi sitemap.

## Gửi sitemap trong Search Console

Theo [tài liệu báo cáo Sitemaps](https://support.google.com/webmasters/answer/7451001?hl=en), sitemap là tệp trên site cho Google biết những trang nào trên site Google nên biết. Google có thể tìm thấy các trang của site mà không cần gửi sitemap, nhưng gửi sitemap qua Search Console có thể giúp site được khám phá nhanh hơn.

Để gửi sitemap qua báo cáo Sitemaps, bạn phải có quyền owner; nếu không có quyền này, bạn có thể khai báo sitemap trong tệp robots.txt. Nếu bạn chưa rõ cách tạo tệp này hoặc chọn định dạng nào cho site mới, bài [Sitemap là gì](/seo/sitemap-la-gi) sẽ giải thích cụ thể hơn.

## Xử lý lỗi và cảnh báo trên Search Console

### Xác thực sửa lỗi (Validate fix)

Với lỗi cần sửa, bạn phải xử lý mọi chỗ có lỗi trên site, vì quá trình xác thực sẽ dừng nếu Google tìm thấy dù chỉ 1 chỗ còn sót. Sau đó, bạn bấm Validate fix để báo đã sửa và không bấm lại cho tới khi xác thực thành công hoặc thất bại. Quá trình này có thể mất vài ngày hoặc thậm chí lâu hơn, và bạn sẽ nhận thông báo tiến độ qua email.

Các URL bị chặn bởi robots.txt có lẽ là chặn có chủ đích. Bạn có thể xem lại bài [robots.txt là gì](/seo/robots-txt-la-gi) nếu muốn kiểm tra xem đường dẫn nào đang bị chặn đúng hay nhầm.

### Manual actions và Security issues

Google thực hiện [thao tác thủ công (manual action)](https://support.google.com/webmasters/answer/9044175?hl=en) khi người đánh giá của Google xác định trang trên site không tuân thủ chính sách spam của Google. Nếu site bị thao tác thủ công, một phần hoặc toàn bộ site có thể không hiện trong kết quả Google Search. Khi đó, Google thông báo trong báo cáo Manual actions và trong trung tâm thông báo của Search Console.

Còn [báo cáo Security issues](https://support.google.com/webmasters/answer/9044101?hl=en) hiện kết quả khi Google đánh giá site bị hack hoặc có hành vi có thể gây hại cho khách truy cập hay máy của họ. Trang hoặc site có vấn đề bảo mật có thể hiện nhãn cảnh báo trong kết quả tìm kiếm hoặc trang cảnh báo trong trình duyệt.

### Removals và Change of Address

Ngoài các báo cáo lỗi, công cụ Removals giúp gỡ nhanh nội dung của site khỏi kết quả Google Search, và yêu cầu thành công chỉ kéo dài khoảng 6 tháng. Khi chuyển website sang tên miền hoặc tên miền phụ khác, công cụ Change of Address báo cho Google biết thay đổi này.

## Bao lâu nên mở Search Console một lần?

Theo [Google Search Central](https://developers.google.com/search/docs/monitor-debug/search-console-start), bạn không cần đăng nhập mỗi ngày; khi Google phát hiện vấn đề mới trên site, Search Console sẽ gửi email cảnh báo. Bạn có thể kiểm tra tài khoản khoảng mỗi tháng 1 lần, hoặc khi thay đổi nội dung site, để chắc dữ liệu ổn định.

## Câu hỏi thường gặp

### Một tài khoản Search Console thêm được tối đa bao nhiêu property?

Một tài khoản Search Console có thể thêm tối đa 1.000 property.

### Không chứng minh được quyền sở hữu site thì làm thế nào?

Nếu không chứng minh được quyền sở hữu, bạn có thể nhờ một chủ sở hữu property khác cấp quyền truy cập cho tài khoản của mình.

### Vì sao đã khai báo sitemap trong robots.txt nhưng báo cáo Sitemaps không hiện?

Báo cáo Sitemaps chỉ hiện những sitemap gửi qua báo cáo hoặc API, không hiện sitemap Google phát hiện qua robots.txt hay cách khác.

### Live test trong URL Inspection có kiểm tra Manual action hay Security issue không?

Việc site có bị thao tác thủ công hay vấn đề bảo mật hay không nằm trong các nội dung không được kiểm tra.

## Kết luận

Search Console là dịch vụ miễn phí của Google giúp bạn theo dõi sự hiện diện của site trên Google Search.

Bạn đã thêm phương thức xác minh dự phòng cho property chưa? Trang chủ và các bài chính của bạn đã được kiểm tra trạng thái lập chỉ mục chưa?

Nếu muốn hiểu sâu hơn cơ chế lập chỉ mục khi dùng URL Inspection, bạn hãy đọc tiếp bài [Google index là gì](/seo/google-index-la-gi). Nếu muốn rà lại phần nền tảng kỹ thuật cho website mới, bài [Technical SEO là gì](/seo/technical-seo-la-gi) sẽ giúp bạn đi tiếp gọn hơn.
