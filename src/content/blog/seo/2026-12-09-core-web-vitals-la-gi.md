---
title: 'Core Web Vitals là gì? Các chỉ số, cách đo và cách cải thiện'
seoTitle: 'Core Web Vitals là gì? Các chỉ số, cách đo và đọc báo cáo'
description: 'Tìm hiểu Core Web Vitals là gì, cách đánh giá từng chỉ số, mối liên hệ với Google Search, cách đọc báo cáo Search Console và hướng cải thiện trang web.'
pubDatetime: 2026-12-09T00:00:00.000Z
category: SEO
tags: ['Core Web Vitals', 'SEO', 'Google', 'Technical SEO']
draft: false
featured: false
author: nguyennlt
ogImage: /images/blog/core-web-vitals-la-gi/cwv-ba-chi-so-nguong-tot.webp
lang: vi
---

> **Trả lời nhanh:** Core Web Vitals đo trải nghiệm người dùng thực tế về tốc độ tải, phản hồi tương tác và ổn định hình ảnh của trang.
> - **Ngưỡng tốt là bao nhiêu?** Hiệu năng tải (LCP) nên trong 2,5 giây đầu, phản hồi (INP) dưới 200 mili giây và ổn định hình ảnh (CLS) dưới 0,1.
> - **Có ảnh hưởng xếp hạng Google không?** Core Web Vitals được hệ thống xếp hạng của Google sử dụng, nhưng đạt kết quả tốt không bảo đảm trang lên top.
> - **Xem chỉ số này ở đâu?** Dữ liệu người dùng thật được cấp cho Chrome DevTools, PageSpeed Insights và báo cáo Core Web Vitals trong Search Console.
> - **Nên sửa mục nào trước?** Google khuyên sửa mọi mục "Poor" trước; các URL "Need improvement" có thể cải thiện nhưng ít quan trọng hơn.

Khi mới tìm hiểu về Core Web Vitals, rất dễ thấy ngợp nếu bạn không có nền lập trình. Đọc thêm vài bài hướng dẫn lại gặp lời khuyên phải kéo mọi điểm số lên mức tuyệt đối, càng đọc càng rối.

Bài viết này giúp bạn hiểu rõ từng chỉ số, ngưỡng đạt, vai trò trong xếp hạng Google, cách đọc báo cáo và việc nên ưu tiên sửa trước.

## Core Web Vitals là gì?

Core Web Vitals là bộ chỉ số đo trải nghiệm người dùng thực tế về tốc độ tải, khả năng phản hồi tương tác và độ ổn định hình ảnh của trang. Trên web.dev, [Web Vitals là sáng kiến của Google](https://web.dev/articles/vitals) nhằm đưa ra hướng dẫn thống nhất về các tín hiệu chất lượng cần thiết cho trải nghiệm tốt trên web.

Các chỉ số tạo nên Core Web Vitals sẽ thay đổi theo thời gian, và bộ hiện tại tập trung vào 3 khía cạnh gồm tải, tương tác và ổn định hình ảnh. Để hình dung các khía cạnh đó ngoài đời thực, giả sử bạn mở một trang tin tức giả định trên điện thoại.

Trang đó có ảnh bìa mãi mới hiện, nút menu bấm vào bị khựng và chữ vừa đọc bỗng nhảy xuống vì khung khác chèn vào.

Ở góc độ làm site, [Google khuyến nghị chủ site đạt Core Web Vitals tốt](https://developers.google.com/search/docs/appearance/core-web-vitals) để thành công trên Search và để có trải nghiệm người dùng tốt nói chung.

## Các chỉ số Core Web Vitals và ngưỡng đạt

Bộ Core Web Vitals hiện tại gồm 3 chỉ số tương ứng với tải, tương tác và ổn định hình ảnh.

![Sketchnote ba thẻ chỉ số Core Web Vitals với ngưỡng Tốt: LCP (tải) trong 2,5 giây đầu, INP (phản hồi) dưới 200 mili giây, CLS (ổn định hình ảnh) dưới 0,1.](/images/blog/core-web-vitals-la-gi/cwv-ba-chi-so-nguong-tot.webp)

_Core Web Vitals gồm 3 chỉ số cho tải, tương tác và ổn định hình ảnh, mỗi chỉ số có một ngưỡng Tốt._

| Chỉ số | Đo khía cạnh nào | Ngưỡng Tốt | Ngưỡng Kém |
|---|---|---|---|
| LCP | Hiệu năng tải | Trong 2,5 giây đầu | 4 giây là ngưỡng "kém" hợp lý |
| INP | Khả năng phản hồi | Dưới 200 mili giây | Trên 200 đến 500 mili giây là cần cải thiện; trên 500 mili giây là kém |
| CLS | Độ ổn định hình ảnh | Dưới 0,1 | 0,25 là ngưỡng "kém" chấp nhận được |

### LCP là gì?

LCP đo hiệu năng tải; để có trải nghiệm tốt, LCP nên xảy ra trong 2,5 giây đầu kể từ khi trang bắt đầu tải. Cụ thể, [LCP báo thời điểm hiển thị của ảnh, khối chữ hoặc video lớn nhất](https://web.dev/articles/lcp) nhìn thấy trong khung nhìn, tính từ lúc người dùng bắt đầu mở trang.

### INP là gì?

INP đo khả năng phản hồi; để có trải nghiệm tốt, INP nên dưới 200 mili giây. Dữ liệu sử dụng Chrome cho thấy 90% thời gian người dùng ở trên trang là sau khi trang đã tải xong.

Vì vậy, [INP đánh giá khả năng phản hồi tổng thể của trang](https://web.dev/articles/inp) bằng cách quan sát độ trễ của mọi lần bấm chuột, chạm và gõ phím trong suốt lượt truy cập. Giá trị INP cuối cùng là tương tác lâu nhất, bỏ qua giá trị ngoại lai.

Nếu INP trên 200 mili giây và không quá 500 mili giây, khả năng phản hồi thuộc mức cần cải thiện. Còn khi INP vượt quá 500 mili giây, khả năng phản hồi được tính là kém.

### CLS là gì?

CLS đo độ ổn định hình ảnh; để có trải nghiệm tốt, điểm CLS nên dưới 0,1. Về cách đo, [CLS đo đợt dịch chuyển bố cục lớn nhất](https://web.dev/articles/cls), gộp từ các lần dịch chuyển bố cục bất ngờ trong suốt vòng đời của trang.

Bạn có thể hình dung ví dụ giả định quen thuộc khi định bấm một nút nhưng chữ hay nút đó bỗng tụt vị trí ngay trước mắt.

### Khi nào một trang được tính là đạt?

Ngưỡng nên đo là phân vị thứ 75 của các lượt tải trang, tách riêng thiết bị di động và máy tính.

![Ba thẻ LCP, INP, CLS đều có dấu tích xanh, mũi tên dẫn tới khối Trang đạt, ghi chú đạt ở phân vị thứ 75. Bên dưới là hai thẻ Di động và Máy tính kèm chú thích đo riêng.](/images/blog/core-web-vitals-la-gi/cwv-trang-dat-phan-vi-75.webp)

_Trang được tính là đạt khi cả 3 chỉ số đạt mục tiêu ở phân vị thứ 75, đo riêng cho di động và máy tính._

Các công cụ đánh giá Core Web Vitals nên coi một trang là đạt nếu trang đạt mục tiêu khuyến nghị ở phân vị thứ 75 cho cả 3 chỉ số.

## Core Web Vitals có ảnh hưởng xếp hạng Google không?

[Core Web Vitals được hệ thống xếp hạng của Google sử dụng](https://developers.google.com/search/docs/appearance/page-experience), nhưng không có một "tín hiệu trải nghiệm trang" duy nhất; hệ thống xếp hạng cốt lõi xem nhiều tín hiệu.

Google Search Central cũng nêu rõ kết quả tốt trong báo cáo Core Web Vitals hay công cụ bên thứ 3 không bảo đảm trang lên top kết quả Google. Lý do là [Google Search luôn tìm cách hiển thị nội dung liên quan nhất](https://developers.google.com/search/docs/appearance/page-experience), kể cả khi trải nghiệm trang chưa tốt.

Vì thế, cố đạt điểm hoàn hảo chỉ vì lý do SEO có thể không phải cách dùng thời gian tốt nhất. Khi thấy một trang đối thủ trải nghiệm kém hơn nhưng viết trúng ý hơn vẫn đứng trên mình, bạn nghĩ vấn đề lúc đó nằm ở kỹ thuật hay ở nội dung?

## Đo Core Web Vitals ở đâu?

Điểm quan trọng là [lab không thay thế được đo thực tế (field)](https://web.dev/articles/vitals).

Dữ liệu thực tế đến từ Chrome User Experience Report (CrUX), hệ thống thu dữ liệu đo từ người dùng thật đã ẩn danh cho từng chỉ số. Nguồn CrUX này cấp dữ liệu cho Chrome DevTools, PageSpeed Insights và báo cáo Core Web Vitals trong Search Console.

## Cách đọc báo cáo Core Web Vitals trong Search Console

Theo tài liệu Google Search Console Help, [báo cáo Core Web Vitals nhóm URL theo trạng thái, loại chỉ số và nhóm URL](https://support.google.com/webmasters/answer/9205520?hl=en).

![Hai thẻ nối bằng mũi tên: thẻ Poor đánh số 1 kèm ghi chú sửa trước, thẻ Need improvement đánh số 2 kèm ghi chú ít quan trọng hơn. Tiêu đề: Nên sửa mục nào trước?](/images/blog/core-web-vitals-la-gi/cwv-sua-poor-truoc.webp)

_Google khuyên sửa mọi mục Poor trước, còn URL Need improvement ít quan trọng hơn._

Trạng thái gồm 3 mức là Kém, Cần cải thiện và Tốt; loại chỉ số gồm CLS, INP, LCP; còn nhóm URL gộp các trang tương tự nhau. Chỉ những URL đã được lập chỉ mục mới có thể xuất hiện trong báo cáo này.

Khi nhóm URL đủ dữ liệu cho cả LCP và CLS, trạng thái của nhóm là trạng thái của chỉ số kém nhất. Vì vậy, một nhóm trang có thể mang trạng thái xấu chỉ vì vướng 1 trong các chỉ số đo được.

Về thứ tự ưu tiên, [Google khuyên sửa mọi mục "Poor" trước](https://support.google.com/webmasters/answer/9205520?hl=en), còn URL "Need improvement" có thể cải thiện nhưng ít quan trọng hơn. Thay vì dàn trải khắp site, việc phân nhóm theo trạng thái giúp bạn khoanh đúng nhóm URL bị "Poor" để gửi bên kỹ thuật xử lý trước.

## Cải thiện từng chỉ số: bắt đầu từ đâu?

Dù không trực tiếp chỉnh sửa mã nguồn, việc nắm đúng tên vấn đề vẫn giúp bạn trao đổi gọn với người làm web. Dưới đây là những hướng xử lý chính theo từng chỉ số.

### Cải thiện LCP

Theo số liệu trên web.dev, khoảng [40% site trong Chrome UX Report chưa đạt ngưỡng LCP khuyến nghị](https://web.dev/articles/top-cwv). Về phần thẻ ảnh LCP:

- Thêm thuộc tính `fetchpriority="high"` cho thẻ ảnh LCP để ảnh được ưu tiên tải sớm hơn.
- Bỏ `loading="lazy"` khỏi thẻ ảnh LCP.

Ngoài thẻ ảnh, khi dùng CDN để tối ưu TTFB, khuyến nghị là phục vụ nội dung ở vị trí càng gần người dùng về địa lý càng tốt.

### Cải thiện INP

Tác vụ vượt quá 50 mili giây là tác vụ dài, và tác vụ dài có thể chặn luồng chính phản hồi nhanh với tương tác của người dùng. Để cải thiện INP, [code nên làm ít việc nhất có thể khi xử lý một tương tác](https://web.dev/blog/inp-cwv-launch).

Cụ thể, đội kỹ thuật nên tránh hoặc chia nhỏ các khối JavaScript chạy lâu, tránh JavaScript không cần thiết và tránh cập nhật hiển thị lớn.

### Cải thiện CLS

Thống kê cho thấy 66% trang có ít nhất 1 ảnh không khai kích thước. [Cách tốt nhất để sửa dịch chuyển bố cục do ảnh không khai kích thước](https://web.dev/articles/top-cwv) là đặt rõ thuộc tính `width` và `height` hoặc thuộc tính CSS tương đương.

## Câu hỏi thường gặp

### FID đi đâu rồi? INP có thay thế FID không?

Có. [INP đã trở thành chỉ số Core Web Vital ổn định, thay thế First Input Delay (FID)](https://web.dev/blog/inp-cwv-launch).

### Core Web Vitals có thay đổi liên tục không?

Các chỉ số Core Web Vitals ổn định sẽ không thay đổi quá 1 lần mỗi năm.

### Chỉ số TBT có thuộc Core Web Vitals không?

TBT là chỉ số lab giúp phát hiện và chẩn đoán vấn đề tương tác có thể ảnh hưởng INP, nhưng không thuộc Core Web Vitals.

### Vì sao Search Console báo "No data available"?

Theo Google Search Console Help, màn hình "No data available" nghĩa là property mới hoặc chưa đủ dữ liệu CrUX cho loại thiết bị đã chọn (máy tính hay di động).

## Kết luận

Tóm lại, Core Web Vitals là bộ chỉ số đo trải nghiệm người dùng thực tế về tốc độ tải, khả năng phản hồi tương tác và độ ổn định hình ảnh của trang. Bộ chỉ số này được hệ thống xếp hạng của Google sử dụng, nhưng Google Search luôn tìm cách hiển thị nội dung liên quan nhất.

Google khuyên sửa mọi mục "Poor" trước, còn việc cố đạt điểm hoàn hảo chỉ vì SEO có thể không phải cách dùng thời gian tốt nhất. Trước khi gửi yêu cầu cho bên kỹ thuật, bạn thử tự rà lại trang của mình.

Nhóm trang mang lại nhiều người đọc nhất hiện có vướng mục "Poor" nào không, và khi mở bằng điện thoại bạn thấy vướng ở điểm nào nhất?

Khi tốc độ tải đã gọn, bạn có thể đọc tiếp bài [E-E-A-T là gì](/seo/e-e-a-t-la-gi) để làm nội dung đáng tin hơn với người đọc. Nếu muốn hiểu cách gắn dữ liệu có cấu trúc cho bài viết, bạn xem thêm bài [Schema markup là gì](/seo/schema-markup-la-gi).
