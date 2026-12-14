---
title: 'Redirect 301 là gì? Khi nào dùng, khác gì 302 và cách Google xử lý'
seoTitle: 'Redirect 301 là gì? Khác gì 302 và cách Google hiểu'
description: 'Tìm hiểu redirect 301 là gì, khi nào dùng, khác gì 302 và 307, các cách thiết lập và vì sao URL cũ vẫn hiện.'
pubDatetime: 2026-12-11T00:00:00.000Z
category: SEO
tags: ['SEO', 'Google', 'Technical SEO']
draft: false
featured: false
author: nguyennlt
ogImage: /images/blog/redirect-301-la-gi/redirect-301-url-cu-sang-url-moi.webp
lang: vi
---

> **Trả lời nhanh:** Mã 301 báo trang đã chuyển vĩnh viễn sang vị trí mới, qua đó phân giải URL cũ sang URL khác cho khách và Google Search.
> - **Khi nào dùng?** Khi bạn đã dời site sang domain mới và muốn chuyển đổi liền mạch nhất có thể, gộp 2 website và muốn bảo đảm link tới URL cũ về đúng trang, hoặc đã xóa một trang và muốn đưa người dùng tới một trang mới; dùng chuyển hướng vĩnh viễn khi bạn chắc chắn chuyển hướng sẽ không bị đảo ngược.
> - **Khác gì 302 hay 307?** Chuyển hướng vĩnh viễn hiển thị đích mới trên kết quả tìm kiếm, còn loại tạm thời như 302 hay 307 giữ trang nguồn.
> - **Cách nào Google dễ hiểu nhất?** Chuyển hướng phía máy chủ có khả năng được Google hiểu đúng cao nhất; nếu bạn cần đổi URL của một trang như nó hiển thị trong kết quả công cụ tìm kiếm, Google khuyến nghị dùng chuyển hướng vĩnh viễn phía máy chủ bất cứ khi nào có thể.
> - **Vì sao URL cũ vẫn hiện?** Ví dụ khi bạn chuyển sang tên miền mới, rất có thể Google vẫn thỉnh thoảng hiển thị URL cũ trong kết quả dù URL mới đã được lập chỉ mục, và khi người dùng quen với tên miền mới, các tên thay thế sẽ dần biến mất mà bạn không phải làm gì.

Khi tự làm web, sớm muộn bạn cũng gặp cảnh đổi đường dẫn bài viết, xóa trang cũ hoặc dọn sang domain mới. Khi đó, bạn chọn kiểu chuyển hướng nào cho phù hợp với từng tình huống?

Bài viết này giúp bạn hiểu rõ chuyển hướng vĩnh viễn là gì, khi nào dùng và khác gì chuyển hướng tạm thời. Bạn cũng sẽ biết Google xử lý từng cách thiết lập ra sao và vì sao URL cũ vẫn thỉnh thoảng hiện lại.

## Redirect 301 là gì?

Chuyển hướng URL là việc [phân giải một URL hiện có sang URL khác](https://developers.google.com/search/docs/crawling-indexing/301-redirects), báo cho khách và Google Search biết trang đã có vị trí mới. Trong nhóm chuyển hướng vĩnh viễn, mã trạng thái 301 và 308 đều có nghĩa là một trang đã chuyển vĩnh viễn sang vị trí mới.

![Thẻ URL cũ bên trái, biển chỉ đường 301: đã chuyển vĩnh viễn ở giữa, thẻ URL mới bên phải. Người que và kính lúp nhãn khách và Google cùng đi tới URL mới. Tiêu đề: Redirect 301.](/images/blog/redirect-301-la-gi/redirect-301-url-cu-sang-url-moi.webp)

_Redirect 301 báo cho khách và Google rằng trang đã chuyển vĩnh viễn sang URL mới._

Về phía người dùng, họ thường không nhận ra sự khác biệt giữa các loại chuyển hướng. Tuy nhiên, Google Search lại dùng một số loại chuyển hướng như tín hiệu cho biết đích chuyển hướng nên là URL ưu tiên (canonical).

Để dễ hình dung, ví dụ giả định bạn dọn sang nhà mới và dán tờ giấy ghi địa chỉ mới ngay cửa cũ. Hình ảnh này chỉ giúp hiểu chuyện đổi địa chỉ, không phải mô tả kỹ thuật của giao thức web.

## Khi nào bạn dùng chuyển hướng URL?

- **Chuyển sang domain mới:** bạn đã dời site sang tên miền mới và muốn quá trình chuyển đổi liền mạch nhất có thể.
- **Một trang có nhiều URL:** khi người dùng vào qua nhiều đường dẫn, bạn nên chọn 1 làm đích ưu tiên (canonical) và chuyển hướng các URL còn lại về đó.
- **Gộp 2 website:** chuyển hướng giúp bạn bảo đảm các liên kết tới URL cũ được đưa về đúng trang đích.
- **Xóa một trang cũ:** chuyển hướng hữu ích khi bạn đã xóa một trang và muốn đưa người dùng tới một trang mới.

Về thời gian áp dụng, bạn dùng chuyển hướng vĩnh viễn khi chắc chắn chuyển hướng đó sẽ không bị đảo ngược. Ngược lại, nếu chỉ muốn đưa người dùng sang trang khác trong thời gian ngắn, bạn dùng chuyển hướng tạm thời. Ví dụ, khi một dịch vụ trên site tạm ngưng, chuyển hướng tạm thời giúp đưa khách tới trang giải thích mà không ảnh hưởng URL gốc trong kết quả tìm kiếm.

![Lưới bốn thẻ: Chuyển sang domain mới, Một trang có nhiều URL, Gộp 2 website, Xóa một trang cũ, mỗi thẻ có icon và mũi tên nhỏ. Tiêu đề: Khi nào dùng chuyển hướng.](/images/blog/redirect-301-la-gi/redirect-khi-nao-dung.webp)

_Bốn tình huống hay dùng chuyển hướng: đổi domain, một trang nhiều URL, gộp 2 website và xóa trang cũ._

## Chuyển hướng vĩnh viễn và tạm thời khác nhau thế nào?

Việc chọn loại chuyển hướng phụ thuộc vào thời gian bạn dự kiến giữ chuyển hướng và trang bạn muốn Google Search hiển thị trong kết quả tìm kiếm.

![Hai hàng so sánh: Vĩnh viễn (301, 308) dẫn tới Google hiển thị: đích mới; Tạm thời (302, 307) dẫn tới Google hiển thị: trang nguồn.](/images/blog/redirect-301-la-gi/redirect-vinh-vien-va-tam-thoi.webp)

_Chuyển hướng vĩnh viễn để Google hiển thị đích mới, chuyển hướng tạm thời giữ trang nguồn trong kết quả._

| Loại chuyển hướng | Các cách và mã phổ biến | Trang Google hiển thị | Tín hiệu canonical |
|---|---|---|---|
| Vĩnh viễn | HTTP 301, HTTP 308, meta refresh 0 giây, HTTP refresh 0 giây, JavaScript location | Đích chuyển hướng mới | Quy trình lập chỉ mục dùng chuyển hướng làm tín hiệu chọn đích làm canonical |
| Tạm thời | HTTP 302, HTTP 303, HTTP 307, meta refresh và HTTP refresh sau hơn 0 giây | Trang nguồn | Quy trình lập chỉ mục không dùng chuyển hướng làm tín hiệu chọn đích làm canonical |

Với chuyển hướng vĩnh viễn, Googlebot đi theo chuyển hướng, và quy trình lập chỉ mục dùng chuyển hướng đó như một tín hiệu cho biết đích chuyển hướng nên là canonical; với chuyển hướng tạm thời, Googlebot đi theo chuyển hướng, nhưng quy trình lập chỉ mục không dùng chuyển hướng đó như một tín hiệu cho biết đích chuyển hướng nên là canonical. Chuyển hướng tạm thời giúp Google không bị ảnh hưởng bởi chuyển hướng, nhờ đó có thể giữ URL cũ trong kết quả tìm kiếm.

Với chuyển hướng tạm thời, trang đích vẫn có thể được lập chỉ mục nếu có các tín hiệu canonicalization khác. Nếu bạn muốn hiểu sâu hơn về [canonical tag là gì](/seo/canonical-tag-la-gi) và cách Google chọn URL chuẩn giữa nhiều phiên bản, bài viết đó sẽ giải thích chi tiết từng bước.

## Các cách thiết lập chuyển hướng phía máy chủ

Theo tài liệu Google Search Central, các cách chuyển hướng được xếp theo mức độ Google có khả năng hiểu đúng, trong đó chuyển hướng phía máy chủ đạt mức cao nhất. Ở phía máy chủ, bạn có thể tạo cả chuyển hướng vĩnh viễn lẫn chuyển hướng tạm thời.

Nếu bạn cần thay đổi URL hiển thị trong kết quả tìm kiếm, [Google khuyến nghị dùng chuyển hướng vĩnh viễn phía máy chủ](https://developers.google.com/search/docs/crawling-indexing/301-redirects) bất cứ khi nào có thể. Đây là cách tốt nhất để bảo đảm Google Search và người dùng được đưa tới đúng trang.

Để thiết lập ở phía máy chủ, bạn cần quyền truy cập file cấu hình máy chủ (như file.htaccess trên Apache) hoặc đặt header bằng script phía máy chủ (như PHP). Cách triển khai cụ thể phụ thuộc vào môi trường hosting, máy chủ hoặc ngôn ngữ script ở backend của site. Chẳng hạn khi thiết lập chuyển hướng vĩnh viễn bằng PHP, bạn dùng hàm `header()` và phải đặt header trước khi gửi bất kỳ nội dung nào ra màn hình.

Bạn đang dùng nền tảng nào và đã có quyền sửa cấu hình máy chủ hay chưa?

## Meta refresh, JavaScript và crypto redirect hoạt động ra sao?

Khi nền tảng không cho thiết lập phía máy chủ, bạn vẫn còn các lựa chọn thay thế khác với khả năng Google hiểu đúng thấp hơn.

### Chuyển hướng bằng meta refresh

Nếu không thể thiết lập chuyển hướng phía máy chủ trên nền tảng đang dùng, meta refresh có thể là lựa chọn thay thế khả thi. Bạn đặt chuyển hướng này trong phần tử `<head>` của HTML hoặc trong HTTP header bằng code phía máy chủ.

Google phân biệt 2 loại chuyển hướng meta refresh:

- **Meta refresh tức thì:** kích hoạt ngay khi trang tải trong trình duyệt, được Google Search hiểu là chuyển hướng vĩnh viễn.
- **Meta refresh có độ trễ:** chỉ kích hoạt sau một số giây tùy ý do chủ site đặt, được Google Search hiểu là chuyển hướng tạm thời.

### Chuyển hướng bằng JavaScript

Google Search hiểu và thực thi JavaScript bằng Web Rendering Service sau khi việc thu thập dữ liệu URL hoàn tất. Để thiết lập kiểu này, bạn đặt thuộc tính `location` thành URL đích trong một khối `script` ở phần `head` của HTML. Tuy vậy, bạn chỉ nên dùng chuyển hướng JavaScript nếu không thể dùng chuyển hướng phía máy chủ hoặc meta refresh.

### Crypto redirect là gì?

Nếu không thể triển khai bất kỳ cách chuyển hướng nào khác, bạn vẫn nên cố gắng báo cho người dùng biết trang hoặc nội dung đã chuyển đi. Cách đơn giản nhất là thêm một liên kết trỏ tới trang mới kèm lời giải thích ngắn.

Cách này giúp người dùng tìm thấy site mới, còn Google có thể hiểu đây là một crypto redirect. Google Search Central nêu rằng giống quái vật hồ Loch Ness, sự tồn tại của nó có thể gây tranh cãi; không phải công cụ tìm kiếm nào cũng có thể nhận diện pseudo-redirect này là một chuyển hướng chính thức. Vì vậy, đừng dựa vào crypto redirect để báo cho công cụ tìm kiếm biết nội dung đã chuyển đi, trừ khi bạn không còn lựa chọn nào khác.

## Vì sao URL cũ vẫn thỉnh thoảng hiện trên Google?

Khi bạn chuyển hướng một URL, Google theo dõi cả nguồn chuyển hướng (URL cũ) lẫn đích chuyển hướng (URL mới). 1 trong 2 URL sẽ đóng vai trò canonical tùy thuộc các tín hiệu như chuyển hướng tạm thời hay vĩnh viễn, còn URL kia thành tên thay thế.

Tên thay thế là các phiên bản khác của URL canonical mà người dùng có thể nhận ra và tin tưởng hơn. Tên thay thế có thể xuất hiện trong kết quả tìm kiếm khi truy vấn của người dùng gợi ý rằng họ có thể tin URL cũ hơn.

Ví dụ, nếu bạn chuyển sang domain mới, rất có thể Google vẫn thỉnh thoảng hiển thị URL cũ dù URL mới đã được lập chỉ mục. Hiện tượng này là bình thường; khi người dùng quen với domain mới, các tên thay thế sẽ dần biến mất mà bạn không phải làm gì.

## Câu hỏi thường gặp

### Redirect 301 và 308 khác gì nhau?

Cả HTTP 301 và HTTP 308 đều là chuyển hướng vĩnh viễn phía máy chủ. Cả 2 mã trạng thái này đều có nghĩa là một trang đã chuyển vĩnh viễn sang vị trí mới.

### Người dùng có nhận ra sự khác biệt giữa 301 và 302 không?

Người dùng thường không nhận ra sự khác biệt giữa các loại chuyển hướng. Về phía Google Search, chuyển hướng vĩnh viễn hiển thị đích chuyển hướng mới trong kết quả tìm kiếm. Với chuyển hướng vĩnh viễn, quy trình lập chỉ mục dùng chuyển hướng như một tín hiệu cho biết đích chuyển hướng nên là canonical. Ngược lại, chuyển hướng tạm thời giữ trang nguồn trong kết quả và không dùng chuyển hướng đó làm tín hiệu canonical.

### Chuyển hướng tạm thời có khiến trang đích được lập chỉ mục không?

Trong trường hợp chuyển hướng tạm thời, Googlebot vẫn đi theo chuyển hướng, nhưng quy trình lập chỉ mục không dùng chuyển hướng như một tín hiệu cho biết đích chuyển hướng nên là canonical. Với chuyển hướng tạm thời, trang đích vẫn có thể được lập chỉ mục nếu có các tín hiệu canonicalization khác đi kèm.

### Không truy cập được file cấu hình máy chủ thì dùng cách nào?

Nếu nền tảng không cho thiết lập chuyển hướng phía máy chủ, bạn có thể cân nhắc meta refresh như một phương án thay thế khả thi. Chỉ dùng chuyển hướng JavaScript nếu không thể dùng chuyển hướng phía máy chủ hoặc meta refresh, và đừng dựa vào crypto redirect để báo cho công cụ tìm kiếm biết nội dung đã chuyển đi trừ khi bạn không còn lựa chọn nào khác.

## Kết luận

- **Hiểu đúng 301:** chuyển hướng URL giúp phân giải đường dẫn cũ sang đường dẫn mới, và mã 301 báo sự chuyển đổi đó là vĩnh viễn.
- **Chọn đúng loại:** dùng chuyển hướng vĩnh viễn để hiển thị trang đích mới khi chắc chắn không đảo ngược, còn tạm thời giúp giữ trang nguồn.
- **Ưu tiên phía máy chủ:** chuyển hướng phía máy chủ có khả năng được Google hiểu đúng cao nhất, và Google khuyến nghị dùng chuyển hướng vĩnh viễn phía máy chủ bất cứ khi nào có thể nếu bạn cần thay đổi URL của một trang như nó hiển thị trong kết quả công cụ tìm kiếm.
- **Đừng quá lo nếu URL cũ còn hiện:** khi người dùng quen với tên miền mới, các tên thay thế sẽ dần biến mất mà bạn không phải làm gì.

Trước khi cài chuyển hướng cho website của mình, bạn có thể tự hỏi: đường dẫn cũ này sẽ bỏ hẳn hay chỉ đổi tạm một thời gian? Nền tảng hiện tại có cho bạn sửa cấu hình ở phía máy chủ không?

Nếu muốn tìm hiểu thêm về cách Google chọn URL canonical xoay quanh các tình huống chuyển hướng đã nêu ở trên, bạn có thể đọc tiếp bài [canonical tag là gì](/seo/canonical-tag-la-gi).
