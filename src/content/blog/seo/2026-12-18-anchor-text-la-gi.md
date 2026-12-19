---
title: 'Anchor text là gì? Cách viết, có cần chia tỉ lệ không và xem ở đâu'
seoTitle: 'Anchor text là gì? Cách viết và có cần chia tỉ lệ không'
description: 'Anchor text là dòng chữ bấm được của một link. Bài giải thích Google dùng nó ra sao, cách viết anchor nội bộ, có cần chia tỉ lệ không và xem ở Search Console.'
pubDatetime: 2026-12-18T00:00:00.000Z
category: SEO
tags: ['Anchor text', 'SEO', 'Internal link', 'Backlink', 'Search Console']
draft: false
featured: false
author: nguyennlt
lang: vi
---

> **Trả lời nhanh:** Anchor text là phần chữ bạn nhìn thấy và bấm được của một link, cho người đọc lẫn Google biết trang đích nói về gì.
> - **Viết thế nào cho đúng?** Mô tả được trang đích, ngắn vừa phải, đọc tự nhiên trong câu. Tránh chữ chung chung như "xem thêm", "tại đây".
> - **Có cần chia tỉ lệ không?** Không. Google không công bố tỉ lệ nào, còn anchor của backlink là do người khác viết.
> - **Cái gì mới đáng lo?** Anchor nhồi từ khóa ở link đặt để đẩy thứ hạng như link mua, guest post, bình luận. Đó là ví dụ link spam của Google.
> - **Xem ở đâu?** Bảng "Văn bản liên kết hàng đầu" trong Search Console, miễn phí.

Viết blog được ít lâu là thế nào bạn cũng nghe ai đó dặn "phải chia tỉ lệ anchor", kèm một bảng phần trăm trông nghiêm túc như công thức pha chế. Câu hỏi bật ra ngay: anchor text là gì mà phải cân đo từng phần trăm.

Đọc xong bạn biết anchor text là chữ nào trong link, viết sao cho đúng, có cần chia tỉ lệ không và xem anchor của site mình ở đâu mà không tốn đồng nào.

Nói trước cho đỡ sốt ruột: phần lớn việc cần làm nằm ở những link bạn tự đặt trong site, còn mấy bảng tỉ lệ thì mình không tìm thấy trong tài liệu nào của Google.

## Anchor text là gì?

Anchor text là phần chữ nhìn thấy và bấm được của một link. Tiếng Việt hay gọi là văn bản neo, giao diện tiếng Việt của Google thì ghi là văn bản liên kết. "Văn bản neo" nghe như giấy tờ hàng hải, nên cả bài mình xin gọi là anchor text.

Trong mã của trang web, một link trông như dòng `<a href="https://example.com/cach-pha-ca-phe-phin">cách pha cà phê phin tại nhà</a>`. Phần chữ nằm giữa 2 thẻ `<a>` là anchor text, phần trong `href` là địa chỉ trang đích. Theo [hướng dẫn về link của Google Search Central](https://developers.google.com/search/docs/crawling-indexing/links-crawlable), link phải là thẻ `<a>` có `href` trỏ tới một địa chỉ thật thì Google mới đi theo ổn định, phần nền này mình có nhắc ở bài [technical SEO là gì](/seo/technical-seo-la-gi).

Giả sử bạn có một quán cà phê nhỏ, website có blog chia sẻ cách pha chế (ví dụ giả định). Trong bài về cách chọn hạt, bạn đặt link sang bài pha phin: mấy chữ được gạch chân trong câu chính là anchor text. Cứ hình dung nhãn dán trên hũ cà phê: đọc nhãn là biết trong hũ có gì trước khi mở nắp.

Trong bức tranh chung của [SEO là gì](/seo/seo-la-gi), link nội bộ bạn tự nối giữa các trang có anchor, backlink từ site khác trỏ về bạn cũng có anchor. Khác nhau lớn nhất nằm ở chỗ ai cầm bút: bạn hay người khác.

## Vì sao Google để ý tới anchor text?

Vì anchor là lời mô tả trang đích, nhiều khi do người khác viết, nên nó giúp cả người đọc lẫn Google đoán được trang phía sau có gì trước khi bấm.

Theo [SEO Starter Guide của Google](https://developers.google.com/search/docs/fundamentals/seo-starter-guide), chữ của link cho người dùng và Google biết điều gì đó về trang được link tới. Cũng nhờ đi theo link mà Google tìm ra trang mới để đưa vào chỉ mục, chuyện mình kể ở bài [Google index là gì](/seo/google-index-la-gi).

Ý này có từ rất sớm. Trong [bài nghiên cứu năm 1998 của Sergey Brin và Larry Page](https://research.google/pubs/the-anatomy-of-a-large-scale-hypertextual-web-search-engine/), 2 nhà sáng lập Google gắn chữ của link với cả trang mà link trỏ tới, vì anchor thường mô tả trang chính xác hơn chính trang đó tự mô tả. Lần thu thập 24 triệu trang trong bài đó lập chỉ mục hơn 259 triệu anchor. Đó là bài nghiên cứu, không phải mô tả hệ thống Google hôm nay. Nhưng thứ gì có giá trị thì sớm muộn cũng bị lạm dụng, nên mới sinh ra chuyện nhồi từ khóa vào link.

## Có những loại anchor text nào?

Người làm SEO hay chia anchor thành vài kiểu theo chữ nó chứa. Đây là từ vựng của giới SEO và các công cụ bên thứ ba, không phải cách phân loại của Google. Áp vào quán cà phê giả định:

| Kiểu anchor | Ví dụ (giả định) | Nhận xét |
|---|---|---|
| Khớp chính xác (exact match) | "cách pha cà phê phin" | Không sai nếu đọc tự nhiên. Ép vào cho bằng được thì thành nhồi từ khóa |
| Khớp một phần (partial match) | "hướng dẫn pha phin tại nhà của quán" | Vẫn mô tả được trang đích |
| Thương hiệu (branded) | tên quán | Kiểu người khác hay dùng khi nhắc tới bạn |
| URL trần (naked URL) | `example.com/cach-pha-ca-phe-phin` | Hay gặp ở link từ site khác |
| Chung chung (generic) | "xem thêm", "tại đây" | Google khuyên tránh vì không nói gì về trang đích |
| Ảnh làm link | một tấm ảnh bấm được | Google lấy thuộc tính `alt` của ảnh làm anchor |

Thuộc tính `alt` là dòng mô tả ảnh viết trong mã. Theo [hướng dẫn SEO cho hình ảnh của Google](https://developers.google.com/search/docs/appearance/google-images), nhồi từ khóa vào `alt` gây trải nghiệm xấu và có thể khiến site bị coi là spam. Còn anchor "tại đây" thì giống hũ cà phê dán nhãn "hũ".

Tài liệu về link của Google cũng ghi nhồi từ khóa vào anchor là vi phạm chính sách spam. Từ khóa tìm được qua bước [nghiên cứu từ khóa là gì](/seo/nghien-cuu-tu-khoa-la-gi) là để viết nội dung, không phải để chép nguyên cụm vào mọi link. Chuyện link trống hay link chèn bằng JavaScript thì mình đã viết ở bài [internal link là gì](/seo/internal-link-la-gi).

## Anchor bạn tự đặt trong site: viết thế nào cho đúng?

Viết sao cho người đọc chỉ nhìn mấy chữ đó là đoán được trang phía sau: mô tả được trang đích, ngắn vừa phải, nằm tự nhiên trong câu. Đây là nửa duy nhất bạn nắm trọn trong tay.

Tài liệu về link của Google Search Central có 4 nguyên tắc đáng nhớ:

- **Mô tả và vừa đủ:** chữ link liên quan tới cả trang chứa nó lẫn trang đích, không chung chung, không dài cả câu.
- **Để ý chữ xung quanh:** link nằm trong một câu có đầu có đuôi vẫn hơn đứng trơ trọi.
- **Đừng dồn link sát nhau:** nhiều link liền kề thì người đọc khó phân biệt cái nào dẫn đi đâu.
- **Đừng ép từ khóa:** đọc lên thấy gượng là dấu hiệu nên viết lại.

Với quán cà phê giả định, câu trước khi sửa là: "Muốn pha phin tại nhà thì xem thêm tại đây." Sau khi sửa: "Chọn được hạt rồi thì tới cách pha cà phê phin tại nhà." Câu sau không dài hơn mà người đọc biết trước mình sắp tới đâu.

Có bị phạt vì tối ưu quá đà không? Năm 2019 Gary Illyes của Google trả lời rằng theo hiểu biết của ông thì không có hình phạt tối ưu quá đà cho link nội bộ, theo [Search Engine Roundtable ghi lại ngày 11/2/2019](https://www.seroundtable.com/google-no-internal-linking-overoptimization-penalty-27092.html). Đó là câu trả lời trên Reddit, không phải tài liệu chính thức, càng không phải giấy phép nhồi từ khóa. Năm 2020 John Mueller thì nói anchor nội bộ giúp Google hiểu thêm ngữ cảnh nhưng không tạo ra thay đổi thấy rõ trên kết quả tìm kiếm (Search Engine Journal ghi lại ngày 24/6/2020). Theo mình, viết anchor tử tế là làm cho người đọc trước, phần Google hiểu thêm là lãi.

Một mẹo nhỏ khi nối các bài trong một [topic cluster](/seo/topic-cluster-la-gi): nếu cùng một cụm chữ mà bạn lưỡng lự không biết trỏ về bài nào trong 2 bài, có thể 2 bài đó đang giành nhau một chủ đề, chuyện mình kể ở bài [keyword cannibalization là gì](/seo/keyword-cannibalization-la-gi).

## Anchor người khác đặt: có cần chia tỉ lệ không?

Theo mình là không. Google không công bố tỉ lệ anchor nào, còn chữ trên backlink là do người đặt link viết. Thứ đáng lo là link bạn chủ động đi đặt kèm anchor nhồi từ khóa.

### Mấy bảng "tỉ lệ vàng" lấy ở đâu ra?

Tìm một vòng trên mạng là bạn gặp nhiều bộ số cho từng loại anchor, bộ nào cũng tự tin, có điều các bộ không khớp nhau và không bộ nào dẫn về tài liệu của Google.

Mình đã đọc các trang của Google về link, chính sách spam, SEO Starter Guide, hướng dẫn hình ảnh và hướng dẫn đánh dấu link ra ngoài, không thấy tỉ lệ phần trăm hay "mật độ anchor" nào. Một blog khác link về bài pha phin của quán thì họ tự chọn chữ: nhãn do người khác dán, chủ quán không cầm bút.

### Thứ Google nêu tên là gì?

Theo [chính sách spam của Google](https://developers.google.com/search/docs/essentials/spam-policies), phần link spam nhắc thẳng tới anchor qua 3 ví dụ:

- Link có anchor tối ưu từ khóa trong bài viết, guest post (bài bạn viết để đăng trên site người khác), thông cáo báo chí phát tán trên site khác.
- Link giàu từ khóa gắn trong widget, tức mảnh giao diện nhúng sẵn vào trang người khác.
- Bình luận diễn đàn có link tối ưu trong bài hoặc chữ ký.

Thứ bị nêu tên không phải một tỉ lệ bị vượt, mà là anchor nhồi từ khóa trong link đặt để đẩy thứ hạng. Đi đặt link rồi cố trộn chữ cho ra vẻ tự nhiên thì vẫn là đặt link để thao túng, chỉ khác ở khâu trang điểm. Link quảng cáo trả tiền gắn `sponsored` hoặc `nofollow` thì không vi phạm, phần này mình viết kỹ ở bài [backlink là gì](/seo/backlink-la-gi).

### Còn Penguin thì sao?

Penguin là thuật toán chống link spam Google ra mắt năm 2012. Theo [bài đăng của Google ngày 23/9/2016](https://developers.google.com/search/blog/2016/09/penguin-is-now-part-of-our-core), Penguin đã thành một phần của thuật toán lõi, chạy theo thời gian thực và làm mất giá trị của spam thay vì tác động tới thứ hạng của cả site.

Theo [bài đăng ngày 14/12/2022 về bản cập nhật link spam](https://developers.google.com/search/blog/2022/12/december-22-link-spam-update), link spam bị vô hiệu hóa thì lợi ích nó từng mang lại cũng mất. Theo mình, với link đi đặt kèm anchor nhồi từ khóa, kịch bản dễ gặp nhất là tiền mất mà link không còn tác dụng.

## Xem anchor text của site mình ở đâu?

Trong Google Search Console, mở Báo cáo đường liên kết, phần Đường liên kết ngoài, bảng "Văn bản liên kết hàng đầu". Miễn phí.

Chưa cài Search Console thì bạn xem bài [Search Console là gì](/seo/search-console-la-gi). Theo [trang trợ giúp về báo cáo đường liên kết](https://support.google.com/webmasters/answer/9049606?hl=vi), bảng này chỉ tính link từ ngoài site, các chữ giống nhau được gộp lại không phân biệt hoa thường, dòng "(empty)" là link không có chữ như link ảnh. Đây chỉ là mẫu chứ không đầy đủ, tối đa 1.000 dòng và không cho biết link nào là nofollow.

Mở ra thấy chủ yếu là tên thương hiệu, URL và những cụm chữ mô tả thì đó là bình thường. Thấy hàng loạt dòng giống hệt một cụm từ khóa bán hàng từ những site lạ thì nên xem lại nguồn gốc các link đó, dù bảng này không nói site đang bị phạt.

Với link nội bộ, báo cáo không có bảng anchor. Muốn xem thì cần công cụ quét website, còn với site nhỏ thì theo mình tự mở lại vài bài chính mà đọc cũng đủ.

## Câu hỏi thường gặp

### Nhiều link cùng một anchor trỏ về một trang có sao không?

Không sao. Năm 2025, John Mueller nói vài link giống hệt nhau từ menu hay chân trang trỏ tới cùng một trang là bình thường (Search Engine Journal ghi lại ngày 29/4/2025).

### Link không có chữ thì Google lấy gì làm anchor?

Với link là ảnh, Google dùng thuộc tính `alt` của ảnh. Với thẻ link trống, Google có thể lấy thuộc tính `title` của link làm dự phòng, nhưng đó vẫn là cách làm kém. Thuộc tính này khác với thẻ tiêu đề trang ở bài [thẻ title là gì](/seo/the-title-la-gi).

## Kết luận

- **Anchor text là gì:** phần chữ bấm được của link, cái nhãn báo trước trang đích có gì.
- **Anchor bạn tự đặt:** viết mô tả, ngắn, tự nhiên. Không có phạt tối ưu quá đà cho link nội bộ, nhưng đừng mong nó kéo thứ hạng lên thấy rõ.
- **Anchor người khác đặt:** không cần chia tỉ lệ. Thứ thuộc chính sách spam là anchor nhồi từ khóa ở link đi đặt.
- **Xem ở đâu:** bảng "Văn bản liên kết hàng đầu" trong Search Console, miễn phí.

Trong bài gần nhất bạn viết, còn link nào ghi "tại đây" không?
