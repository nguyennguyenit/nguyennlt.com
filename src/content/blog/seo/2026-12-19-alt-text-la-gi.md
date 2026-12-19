---
title: 'Alt text là gì? Cách viết, ảnh nào nên để trống và kiểm ở đâu'
seoTitle: 'Alt text là gì? Cách viết và ảnh nào nên để trống'
description: 'Alt text là dòng chữ mô tả ảnh, hiện ra khi ảnh không tải được. Bài chỉ cách viết alt cho từng loại ảnh, ảnh nào nên để trống và alt giúp SEO tới đâu.'
pubDatetime: 2026-12-19T00:00:00.000Z
category: SEO
tags: ['Alt text', 'SEO', 'SEO hình ảnh', 'Khả năng tiếp cận', 'Google Images']
draft: false
featured: false
author: nguyennlt
lang: vi
---

> **Trả lời nhanh:** Alt text là dòng chữ mô tả ảnh viết trong mã của trang, dùng thay cho ảnh khi người đọc không xem được ảnh.
> - **Ảnh nào cũng cần alt?** Ảnh mang thông tin thì cần. Ảnh trang trí thì để alt trống, đừng xóa thuộc tính.
> - **Viết thế nào?** Nói đúng thứ ảnh truyền, ngắn, không nhồi từ khóa. Ảnh làm link thì nói link dẫn đi đâu.
> - **Có giúp lên top không?** Giúp ảnh hiện trên Google Images. Với tìm kiếm web, alt chỉ như chữ thường.
> - **Kiểm ở đâu?** Lighthouse sẵn trong Chrome, miễn phí.

Tải ảnh lên web là bạn gặp ô "Văn bản thay thế", kèm lời dặn phải có từ khóa và giới hạn ký tự. Alt text là gì mà ảnh nào cũng phải điền?

Đọc xong bạn biết alt text là gì, ảnh nào cần, ảnh nào để trống, cách viết, giúp SEO tới đâu và kiểm miễn phí ở đâu.

Nói trước: ô đó trước hết cho người không xem được ảnh, Google đứng sau. Con số ký tự thì mình không tìm thấy ở Google.

## Alt text là gì?

Alt text là dòng chữ mô tả ảnh trong mã trang, thay cho ảnh khi người đọc không xem được. Tiếng Việt gọi là văn bản thay thế, hay gọi tắt là thẻ alt, alt ảnh.

Ví dụ mã một tấm ảnh: `<img src="banh-su-kem.jpg" alt="Bánh su kem nhân vani xếp trong hộp giấy">`. Phần `src` là địa chỉ ảnh, `alt` là thuộc tính chứa alt text của thẻ `<img>`.

Theo [bài về văn bản thay thế trên web.dev](https://web.dev/articles/text-alternatives-for-images?hl=vi), alt dùng khi ảnh không tải được, bot ghé qua hoặc trình đọc màn hình gặp ảnh (phần mềm đọc trang thành tiếng cho người khiếm thị). Alt không phải chữ hiện khi rê chuột vào ảnh: đó là thuộc tính `title`, còn alt chỉ dùng khi không có ảnh.

Hình dung cuộc gọi tới một tiệm bánh giả định: khách hỏi trong tủ có gì, họ không thấy tủ, bạn tả bằng lời. Alt là câu tả viết sẵn đó. Hình này chỉ để nhớ alt thay cho ảnh khi không ai thấy ảnh, không mô tả cách Google chấm điểm.

Bạn không cần mở mã: trong WordPress là ô "Văn bản thay thế" ở Media hoặc khối ảnh, trong Markdown (cách viết bằng ký hiệu đơn giản) là ngoặc vuông của `![alt text](anh.webp)`.

## Alt text để làm gì, có giúp lên top không?

Trước hết để người không xem được ảnh vẫn hiểu trang. Với Google, alt giúp ảnh lên Google Images, còn ở tìm kiếm web thì chỉ như chữ thường trên trang.

### Người không xem được ảnh là ai?

Theo [hướng dẫn SEO hình ảnh của Google](https://developers.google.com/search/docs/appearance/google-images), đó là người dùng trình đọc màn hình và người mạng chậm. Theo ví dụ tiệm bánh giả định, khách mạng yếu chỉ thấy ô trống, có alt thì còn đọc được là bánh su kem.

Đầu năm 2025, John Mueller của Google viết chọn alt trước hết không phải quyết định SEO, đồng thời gợi ý cây quyết định của W3C (tổ chức soạn chuẩn web), theo [Search Engine Journal ngày 28/1/2025](https://www.searchenginejournal.com/google-confirms-alt-text-is-not-primarily-an-seo-decision/538412/).

### Còn với Google thì sao?

- **Hiểu ảnh:** Cũng trang của Google ghi họ dùng alt cùng nhận diện ảnh và nội dung trang để hiểu ảnh, coi alt là thuộc tính quan trọng nhất.
- **Google Images:** Năm 2018 Mueller nói alt cực kỳ hữu ích để xếp hạng ở Google Images (tab Hình ảnh), theo [Search Engine Roundtable](https://www.seroundtable.com/google-alt-text-images-seo-26316.html).
- **Ảnh làm link:** Alt làm chữ của link, xem ví dụ ở bài [internal link là gì](/seo/internal-link-la-gi).

Ở tìm kiếm web, Mueller nói năm 2022 rằng Google không coi trang có alt là giá trị hơn mà xem alt như chữ thường trên trang, theo [Search Engine Journal ngày 22/3/2022](https://www.searchenginejournal.com/google-alt-text-only-a-factor-for-image-search/442865/). Đây là lời hỏi đáp do báo ngành ghi lại, không phải tài liệu chính thức, cũng không có nghĩa alt vô dụng với SEO. Theo mình, cứ viết cho người đọc trước.

## Ảnh nào cần alt, ảnh nào nên để trống?

Ảnh mang thông tin thì cần alt, ảnh trang trí thì để trống. Muốn quyết nhanh, bạn đi qua 4 câu hỏi theo [cây quyết định về alt của W3C](https://www.w3.org/WAI/tutorials/images/decision-tree/):

1. **Ảnh có chữ không?** Chữ chưa có ở đâu khác trên trang thì chép nguyên chữ; đã có chữ thật bên cạnh thì để trống.
2. **Ảnh nằm trong link hay nút không?** Có thì nói link dẫn đi đâu hoặc nút làm gì, không tả hình.
3. **Ảnh góp thêm ý cho trang không?** Có thì tả ngắn đúng ý; chữ bên cạnh đã nói hết thì để trống.
4. **Ảnh chỉ để cho đẹp?** Để trống.

Áp vào 5 ảnh của tiệm bánh giả định:

| Ảnh trên trang tiệm bánh | Rơi vào câu hỏi nào | Alt nên là |
|---|---|---|
| Banner có dòng chữ khuyến mãi | Câu 1: ảnh có chữ | "Miễn phí giao hàng nội thành cuối tuần" |
| Logo bấm về trang chủ | Câu 2: ảnh làm link | "Trang chủ" kèm tên tiệm, không phải "logo" kèm tên tiệm |
| Ảnh hộp bánh su kem | Câu 3: ảnh mang thông tin | "Bánh su kem nhân vani xếp trong hộp giấy" |
| Icon điện thoại cạnh số điện thoại | Câu 3: ảnh thông tin đơn giản | "Điện thoại" |
| Đường viền hoa văn | Câu 4: trang trí | `alt=""` (để trống) |

Theo [trang ảnh trang trí của W3C](https://www.w3.org/WAI/tutorials/images/decorative/), alt rỗng `alt=""` báo trình đọc màn hình bỏ qua ảnh để đỡ ồn. Để trống là vẫn giữ thuộc tính `alt` không chữ, khác với xóa hẳn thuộc tính làm máy đọc tên file kiểu `/160204193356-01-cat-500.jpg` như web.dev nêu.

Còn theo [trang ảnh chức năng của W3C](https://www.w3.org/WAI/tutorials/images/functional/), ảnh làm link thiếu alt thì máy thường đọc tên file hoặc địa chỉ đích, người nghe không biết đi đâu. Ảnh thuộc loại nào do bạn quyết: khách gọi điện hỏi bánh, không ai tả viền khăn trải bàn. Cây quyết định không phủ mọi trường hợp, gặp ảnh lạ cứ hỏi không thấy ảnh thì mất gì.

## Viết alt text thế nào cho đúng?

Viết đúng thứ ảnh muốn truyền bằng một cụm từ hoặc câu ngắn, dùng chữ hợp ngữ cảnh trang và đừng nhồi từ khóa.

- **Hữu ích, đúng ngữ cảnh:** Cũng hướng dẫn của Google khuyên viết nội dung giàu thông tin, dùng từ khóa hợp ngữ cảnh trang - tức từ khóa có mặt vì ảnh đúng là về thứ đó.
- **Truyền ý, không tả chi tiết:** Theo [trang ảnh thông tin của W3C](https://www.w3.org/WAI/tutorials/images/informative/), alt truyền ý nghĩa ảnh chứ thường không tả hình theo nghĩa đen.
- **Đừng nhồi từ khóa:** Google cảnh báo lặp một tràng từ khóa vào alt gây trải nghiệm xấu và có thể làm site bị coi là spam.

Google minh họa bằng ảnh chó đốm con với 4 bậc từ thiếu alt, nhồi từ khóa, `alt="puppy"` tới `alt="Dalmatian puppy playing fetch"` (chó đốm con chơi nhặt bóng). Áp khuôn đó vào ảnh bánh su kem giả định:

| Bậc | Alt của ảnh bánh su kem |
|---|---|
| Tệ: không có alt | (không có gì) |
| Tệ: nhồi từ khóa | "bánh su kem, bánh su kem ngon, bánh su kem giá rẻ, tiệm bánh su kem, mua bánh su kem" |
| Tạm được | "bánh" |
| Tốt | "Bánh su kem nhân vani xếp trong hộp giấy" |

Đọc dòng thứ 2 qua điện thoại thì khách cúp máy, dòng thứ 4 thì khách biết tủ có gì. Nhiều nơi khuyên dồn từ khóa chính lên đầu alt kèm từ khóa phụ, nhưng mình không tìm thấy ý đó trong tài liệu Google. Biết người ta gõ gì khi [nghiên cứu từ khóa](/seo/nghien-cuu-tu-khoa-la-gi) là để gọi đúng tên món, không phải chép vào mọi ảnh. Cùng một ảnh, đặt trong bài thì tả ảnh, làm link thì nói đích đến.

## Ngoài alt, Google còn dựa vào gì để hiểu ảnh?

Vào chính cách bạn chèn ảnh, chữ nằm quanh ảnh và tên file. Alt viết hay tới đâu cũng không cứu được một tấm ảnh Google không nhìn thấy.

- **Ảnh phải là ảnh thật trong mã:** Cũng trang của Google ghi họ tìm ảnh qua thẻ `<img>` và không lập chỉ mục ảnh chèn bằng CSS, tức phần mã trình bày hay dùng đặt ảnh nền. Theo ví dụ giả định, banner của tiệm bánh đặt làm ảnh nền thì không có chỗ viết alt và không vào Google Images, nên ảnh quan trọng phải chèn như ảnh bình thường.
- **Chữ quanh ảnh:** Google lấy thêm thông tin từ nội dung trang, gồm chú thích và tiêu đề ảnh, nên bạn đặt ảnh gần đoạn chữ nói về nó.
- **Tên file:** Đây chỉ là gợi ý rất nhẹ, nhưng ngắn mà mô tả vẫn hơn: `banh-su-kem.jpg` tốt hơn `IMG00023.JPG`.

Alt cũng không làm ảnh nhẹ đi. Ảnh nặng làm chậm trang là chuyện khác, mình viết ở bài [Core Web Vitals là gì](/seo/core-web-vitals-la-gi). Giờ tới phần xem site mình đang thiếu alt ở đâu.

## Kiểm tra alt ảnh ở đâu?

Dùng Lighthouse có sẵn trong Chrome để tìm ảnh thiếu alt, hoặc bấm chuột phải vào từng ảnh rồi chọn Inspect để xem tận mắt. Cả 2 cách đều miễn phí.

Lighthouse là công cụ chấm trang nằm sẵn trong DevTools của Chrome, tức bộ công cụ cho người làm web có sẵn trong trình duyệt. Trong nhóm Accessibility có mục kiểm "Image elements have [alt] attributes" (ảnh phải có thuộc tính alt), mang trọng số 10 theo [trang chấm điểm của Lighthouse](https://developer.chrome.com/docs/lighthouse/accessibility/scoring). Cách thứ 2 là bấm chuột phải vào ảnh, chọn Inspect, tìm thẻ `<img>` xem có `alt` không.

Giới hạn là Lighthouse chỉ báo ảnh thiếu hẳn thuộc tính alt, không biết alt viết có đúng nghĩa không. Ảnh mang `alt=""` vẫn được tính là có. Theo mình, điểm xanh mới là nửa việc, nửa còn lại là tự đọc lại alt của vài trang chính. Theo ví dụ giả định, chủ tiệm bánh chạy Lighthouse sẽ thấy danh sách ảnh thiếu alt, còn đường viền có `alt=""` thì không nằm trong đó.

## Câu hỏi thường gặp

### Alt text dài bao nhiêu ký tự thì vừa?

Không có con số nào từ Google: trang hướng dẫn hình ảnh không đặt giới hạn ký tự. W3C chỉ nói ảnh thông tin đơn giản thì viết bằng một cụm từ hoặc một câu ngắn. Mọi con số cố định bạn nghe đều không tới từ 2 nơi này.

### Biểu đồ hay ảnh nhiều thông tin thì viết alt thế nào?

Đừng cố nhét hết vào alt. Theo cây quyết định của W3C, thông tin phức tạp trong biểu đồ nên đặt ở chỗ khác trên trang, theo mình như viết thành đoạn chữ ngay bên dưới.

### Ảnh stock minh họa cho đẹp có cần viết alt không?

Ảnh stock là ảnh tải từ kho ảnh có sẵn. Theo W3C, ảnh chỉ để đẹp mắt, không thêm thông tin thì để alt trống. Về SEO, Mueller nói năm 2022 rằng nếu không cần ảnh đó lên Google Images thì viết hay không tùy bạn.

## Kết luận

- **Alt text là gì:** chữ thay cho ảnh khi không ai thấy ảnh, như câu tả tủ bánh qua điện thoại.
- **Ảnh nào cần:** ảnh có chữ, làm link, mang thông tin. Ảnh trang trí thì để trống, đừng xóa thuộc tính.
- **Viết thế nào:** đúng ý ảnh, ngắn, không nhồi từ khóa, không có giới hạn ký tự từ Google.
- **SEO và cách kiểm:** giúp ở Google Images và khi ảnh làm link. Kiểm bằng Lighthouse rồi tự đọc lại.

Trên trang chủ của bạn, tấm ảnh nào mất đi thì người đọc hết hiểu trang? Còn tấm nào đang mang cái alt không ai cần nghe?
