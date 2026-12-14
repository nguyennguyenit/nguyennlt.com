---
title: 'Schema markup là gì? Cách hoạt động và loại nào còn đáng làm'
seoTitle: 'Schema markup là gì? Loại nào còn đáng làm'
description: 'Schema markup là đoạn mã giúp Google hiểu trang của bạn nói về gì. Bài giải thích cách hoạt động, loại Google đã cắt, loại còn đáng làm và cách kiểm tra.'
pubDatetime: 2026-12-04T00:00:00.000Z
category: SEO
tags: ['Schema Markup', 'SEO', 'Structured Data', 'Rich Results']
draft: false
featured: false
author: nguyennlt
ogImage: /images/blog/schema-markup-la-gi/schema-doan-ma-nho.webp
lang: vi
---

> **Trả lời nhanh:** Schema markup là một đoạn mã nhỏ gắn vào trang web để nói rõ với Google trang đó là gì: một sản phẩm, một bài viết hay một cửa hàng, kèm thông tin như tên, giá, địa chỉ.
> - **Có giúp lên top không?** Không trực tiếp. Schema giúp trang đủ điều kiện hiện rich result (kết quả tìm kiếm có thêm hình, giá, sao đánh giá), bản thân nó không làm trang lên hạng.
> - **Làm xong có chắc hiện không?** Không. Google nói rõ họ không bảo đảm.
> - **Loại nào hết dùng được?** HowTo từ năm 2023, FAQ từ tháng 5/2026, cùng 6 loại ít dùng khác từ tháng 6/2025. Google từng thông báo 7 loại, nhưng Book Actions vẫn còn được hỗ trợ.
> - **Shop nhỏ nên làm gì?** Vài loại cơ bản như sản phẩm, cửa hàng, đường dẫn danh mục, kiểm bằng công cụ của Google. Đừng trả tiền cho lời hứa "lên top nhờ schema".

Làm web bán hàng một thời gian thì bạn sẽ nghe câu web phải cài schema thì Google mới ưu ái, có nơi chào luôn gói "lên top nhờ schema". Còn mấy bài hướng dẫn vẫn dạy làm FAQ schema để chiếm thêm chỗ trên Google, một chỗ Google đã dọn đi rồi.

Nói trước cho đỡ lo: rất có thể web của bạn đã có sẵn schema mà bạn không biết.

## Schema markup là gì?

Schema markup là một đoạn mã nhỏ gắn vào trang web để nói rõ với Google trang đó là gì và có những thông tin nào: đây là sản phẩm, tên này, giá này, còn hàng.

![Sơ đồ sketchnote: một khung trình duyệt web có thẻ sản phẩm, kèm khối Đoạn mã nhỏ gắn vào trang gồm bốn dòng Đây là sản phẩm, Tên này, Giá này, Còn hàng. Mũi tên dẫn tới kính lúp ghi Google hiểu trang, chú thích người đọc không thấy, chỉ máy đọc.](/images/blog/schema-markup-la-gi/schema-doan-ma-nho.webp)

_Schema markup là đoạn mã nhỏ nói rõ với Google trang đó là gì và có những thông tin nào; người đọc không thấy, chỉ máy đọc._

Markup là phần mã đánh dấu thêm vào HTML (mã dựng nên trang web) để máy đọc. Google gọi thứ này là structured data (dữ liệu có cấu trúc), trong bài mình gọi gọn là "schema". Theo [phần giới thiệu về structured data của Google](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data), đây là cách chuẩn hóa để mô tả thông tin về một trang và phân loại nội dung của nó.

Theo mình, người đọc nhìn là biết đâu là tên, đâu là giá, còn crawler (chương trình của công cụ tìm kiếm đi đọc trang web) chỉ thấy một mớ chữ. Schema là chỗ bạn khai thẳng cho nó khỏi đoán.

Chữ "schema" lấy từ schema.org, bộ từ vựng dùng chung kiểu "Product" cho sản phẩm, "price" cho giá. schema.org ra đời năm 2011 do Google, Microsoft (Bing) và Yahoo khởi xướng, Yandex tham gia sau đó.

Google hỗ trợ 3 cách viết là JSON-LD, Microdata và RDFa, khuyên chọn cách dễ làm, dễ bảo trì nhất, đa số trường hợp là JSON-LD: một khối chữ riêng đặt trong mã trang, tách khỏi phần hiển thị.

Bạn cứ hình dung schema như cái nhãn dán trên hộp hàng gửi vào siêu thị: trong hộp là gì, giá bao nhiêu, của ai. Nhờ nhãn mà người xếp kệ khỏi mở hộp ra đoán, hộp nhãn rõ mới được xét bày ở kệ đẹp. Bày hay không vẫn là quyền của siêu thị. Dán nhãn cũng không làm món hàng ngon hơn. Hình này chỉ để nhớ schema là phần khai cho máy đọc, không mô tả cách Google xếp hạng.

## Schema trông như thế nào trên một trang thật?

Trên một trang thật, schema là một khối chữ nằm trong mã của trang, mỗi dòng là một cặp tên trường và giá trị. Người đọc không thấy, chỉ máy đọc.

Blog này cũng có schema, sinh tự động từ code của site. Đây là khối JSON-LD của bài [n8n là gì](/ai/n8n-la-gi) (lấy ngày 4/12/2026), mình lược bớt vài dòng (description, image, publisher, mainEntityOfPage):

```json
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "n8n là gì? Cách hoạt động, chi phí thật và khi nào bạn chưa cần đến",
  "url": "https://nguyennlt.com/ai/n8n-la-gi/",
  "datePublished": "2026-09-26T00:00:00.000Z",
  "author": {
    "@type": "Person",
    "name": "Nguyễn Lê Thái Nguyên",
    "url": "https://nguyennlt.com/"
  }
}
```

Chỉ cần đọc 4 dòng: `@type` là loại nội dung (bài blog), `headline` là tiêu đề, `datePublished` là ngày đăng, `author` là người viết. Thông tin nào cũng đã hiện trên trang, schema chỉ xếp lại cho máy đọc khỏi nhầm.

Cùng trang còn một khối `BreadcrumbList` khai đường dẫn Trang chủ > AI > tên bài (breadcrumb là dòng đường dẫn nhỏ cho biết trang nằm ở đâu trong site).

## Schema làm được gì và không làm được gì?

Schema giúp Google hiểu trang và giúp trang đủ điều kiện hiện rich result. Nó không làm trang lên hạng, cũng không bảo đảm rich result sẽ hiện.

![Sơ đồ sketchnote hai cột. Cột trái Làm được có dấu tích xanh lá: giúp Google hiểu trang, giúp trang đủ điều kiện hiện rich result. Cột phải Không làm được có dấu X đỏ: không làm trang lên hạng, không bảo đảm rich result sẽ hiện.](/images/blog/schema-markup-la-gi/schema-lam-duoc-va-khong.webp)

_Schema giúp Google hiểu trang và đủ điều kiện hiện rich result, nhưng không làm trang lên hạng và không bảo đảm rich result hiện._

**Làm được: đủ điều kiện hiện rich result.** Rich result (kết quả nhiều định dạng, có nơi gọi rich snippet) là kết quả tìm kiếm có thêm hình, giá, sao đánh giá hay đường dẫn danh mục. Schema là vé vào vòng xét, không phải vé trúng.

**Không làm được: kéo trang lên hạng.** Khi cắt bớt rich result năm 2023 rồi năm 2025, cả 2 lần Google đều ghi thay đổi này không ảnh hưởng xếp hạng. Theo mình, bật tắt phần hiển thị mà thứ hạng không đổi thì schema không phải thứ kéo trang lên.

**Không làm được: bảo đảm hiện.** Theo [quy định chung về structured data của Google](https://developers.google.com/search/docs/appearance/structured-data/sd-policies), Google không bảo đảm dữ liệu bạn khai sẽ hiện trên kết quả tìm kiếm, kể cả khi đã qua Rich Results Test. Nhãn đúng chuẩn thì được xét, bày hay không vẫn do siêu thị.

Cũng trên trang giới thiệu đó, Google công bố 3 case study:

| Thương hiệu | Google ghi nhận gì |
|---|---|
| Rotten Tomatoes | CTR cao hơn 25% ở trang có structured data (trên 100.000 trang) |
| Food Network | Chuyển 80% trang sang có structured data, lượt truy cập tăng 35% |
| Nestlé | Trang hiện rich result có CTR cao hơn 82% so với trang không hiện |

CTR là tỷ lệ người thấy kết quả rồi bấm vào. Đây là case study của thương hiệu lớn do Google công bố, không phải kết quả bảo đảm cho shop nhỏ. Các con số nói về lượt bấm khi rich result có hiện, không nói thứ hạng.

**Luật chơi.** Google yêu cầu không khai nội dung người đọc không thấy trên trang, ví dụ sao đánh giá giả hay giá khác giá trên trang. Vi phạm có thể bị manual action (xử phạt thủ công, người của Google xem xét rồi phạt), trang mất điều kiện hiện rich result, theo Google thì không ảnh hưởng thứ hạng trong kết quả web. Nhãn ghi một đằng, hàng một nẻo thì khỏi mong kệ đẹp.

## Những loại schema Google đã cắt

Google đã ngừng hiện rich result cho HowTo từ năm 2023, cho FAQ từ tháng 5/2026. Từ tháng 6/2025 Google thông báo sẽ bỏ dần 7 loại ít dùng, rồi loại 6 loại; Book Actions vẫn còn được hỗ trợ. Hướng dẫn nào còn khuyên làm FAQ schema để chiếm chỗ là đã cũ.

| Thời điểm | Google làm gì | Loại |
|---|---|---|
| 8/8/2023 | Theo [bài trên Google Search Central Blog](https://developers.google.com/search/blog/2023/08/howto-faq-changes) của John Mueller: FAQ chỉ còn hiện cho website chính phủ và y tế uy tín, nổi tiếng. HowTo chỉ còn ở desktop (máy tính để bàn) | FAQ, HowTo |
| 13/9/2023 | HowTo không còn hiện | HowTo |
| 12/6/2025 | Theo [bài của Google về đơn giản hóa trang kết quả](https://developers.google.com/search/blog/2025/06/simplifying-search-results): thông báo sẽ bỏ dần 7 loại vì ít dùng, không còn thêm nhiều giá trị | Book Actions, Course Info, Claim Review, Estimated Salary, Learning Video, Special Announcement, Vehicle Listing |
| 8/9/2025 | Cùng bài trên, Google cập nhật: 6 loại đã bị loại khỏi Search results; Search Console gỡ hỗ trợ từ 9/9/2025 | Course Info, Claim Review, Estimated Salary, Learning Video, Special Announcement, Vehicle Listing |
| 5/11/2025 | Theo [nhật ký cập nhật tài liệu của Google](https://developers.google.com/search/updates): gỡ cảnh báo deprecation của Book Actions vì Search vẫn còn tính năng dùng markup này. [Tài liệu Book Actions](https://developers.google.com/search/docs/appearance/structured-data/book) vẫn hướng dẫn nhà cung cấp đủ điều kiện gửi feed để mua/mượn sách | Book Actions |
| 7/5/2026 | FAQ rich result không còn xuất hiện trên Google Search, theo [nhật ký cập nhật tài liệu của Google](https://developers.google.com/search/updates) ghi ngày 8/5/2026 | FAQ |
| 15/6/2026 | Google gỡ tài liệu FAQ rich result | FAQ |

FAQ schema là khai phần hỏi đáp để Google hiện câu hỏi xổ xuống dưới kết quả. HowTo schema là khai các bước hướng dẫn.

Đọc cho đúng:
- "Cắt" nghĩa là Google không còn hiện rich result cho loại đó, không phải cấm bạn khai.
- Năm 2023, Google nói không cần chủ động gỡ markup. Đó là lời ở thời điểm 2023.
- Với 7 loại năm 2025, Google ghi việc dùng chúng ngoài Google Search không bị ảnh hưởng. 6 loại đã bị loại khỏi Search; Book Actions vẫn còn tính năng được hỗ trợ.

Theo mình, cuối năm 2026 mà còn nơi bán gói "làm FAQ schema để chiếm thêm chỗ trên Google" thì gói đó đã hết hạn. Phần hỏi đáp thì vẫn đáng viết: bài này cuối bài vẫn có mục Câu hỏi thường gặp, mình viết cho bạn đọc chứ không còn trông gì ở Google.

## Schema có giúp web lên AI Overviews không?

Không có schema đặc biệt nào cho AI. Tài liệu của Google ghi structured data không phải điều kiện để xuất hiện trong tìm kiếm AI tạo sinh, cũng không cần thêm loại markup schema.org riêng nào.

AI Overviews là phần tóm tắt bằng AI ở đầu trang kết quả Google. Theo bản [tài liệu của Google về các tính năng AI và website của bạn](https://developers.google.com/search/docs/appearance/ai-features) mình đọc, Google vẫn khuyên dùng structured data vì nó giúp đủ điều kiện rich result. Nhật ký cập nhật ngày 2/12/2026 ghi trang này đã chuyển hướng sang hướng dẫn tối ưu cho AI.

Điều kiện để hiện trong các tính năng AI trên Google Search, như AI Overviews, là trang được index (Google đã lưu trang vào kho) và đủ điều kiện hiện kèm snippet (đoạn mô tả ngắn dưới tiêu đề), giống tìm kiếm thường.

Chưa có số liệu đã kiểm nào cho thấy schema làm tăng trích dẫn trong AI Overviews. Mình không nói schema giúp lên AI, cũng không nói nó vô ích với AI. Giống các lời hứa quanh GEO (tối ưu để nội dung xuất hiện trong câu trả lời của AI) hay llms.txt, việc thật vẫn là trang có nội dung rõ ràng.

## Shop nhỏ nên làm loại schema nào, làm thế nào?

Shop nhỏ chỉ cần 3-4 loại: cửa hàng, sản phẩm, đường dẫn danh mục và bài viết nếu có blog. Nhiều khả năng nền tảng web đã làm sẵn, việc của bạn là kiểm lại chứ không phải gõ mã.

![Sơ đồ sketchnote bốn thẻ pastel xếp lưới hai nhân hai: Cửa hàng với icon mái hiên, Sản phẩm với icon hộp quà, Đường dẫn danh mục với icon các mảnh nối, Bài viết nếu có blog với icon tờ giấy. Dải dưới ghi nền tảng web thường đã làm sẵn, kiểm lại chứ không phải gõ mã.](/images/blog/schema-markup-la-gi/schema-shop-nho.webp)

_Shop nhỏ chỉ cần 3-4 loại schema; nhiều khả năng nền tảng web đã làm sẵn, việc của bạn là kiểm lại._

| Loại | Khai gì | Trang nào (theo mình) |
|---|---|---|
| Organization hoặc LocalBusiness | Tên, logo, địa chỉ, giờ mở cửa, điện thoại | Trang chủ, liên hệ |
| Product (kèm Offer) | Tên, giá, còn hàng, đánh giá thật | Trang sản phẩm |
| BreadcrumbList | Đường dẫn danh mục | Mọi trang |
| Article hoặc BlogPosting | Tiêu đề, ngày đăng, tác giả | Bài blog |

Bỏ qua FAQPage và HowTo, lý do ở trên.

Giả sử bạn có shop nến thơm làm tay ở Đà Lạt, gọi tạm là nến Hiên Nhà (tên bịa cho ví dụ), tự quản web, không biết code. Cách làm gồm 5 bước:

1. **Kiểm xem web đã có gì.** Dán địa chỉ một trang sản phẩm vào [Rich Results Test](https://search.google.com/test/rich-results) (công cụ của Google cho biết trang đủ điều kiện rich result nào).
2. **Thiếu thì bật ở nền tảng.** Với WordPress, plugin SEO (phần mở rộng cài thêm) như Yoast, Rank Math tự sinh phần lớn schema cơ bản. Với Shopify, Haravan, theme (bộ giao diện) thường có sẵn Product schema.
3. **Điền thông tin thật:** địa chỉ, giờ mở cửa, giá, tình trạng hàng. Theo mình, ô trống thì schema thiếu.
4. **Kiểm lại bằng Rich Results Test.** Soát cú pháp schema.org nói chung thì có Schema Markup Validator (validator.schema.org).
5. **Theo dõi trong Search Console** (công cụ của Google cho chủ web xem site mình trên Google), nơi có báo cáo rich result.

Khối minh họa cho trang sản phẩm của nến Hiên Nhà (ví dụ giả định, `example.com` là tên miền giữ chỗ), nền tảng sinh hộ, bạn chỉ cần nhận mặt:

```json
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Nến thơm sả chanh 200g",
  "image": "https://example.com/hinh/nen-sa-chanh.jpg",
  "description": "Nến sáp đậu nành mùi sả chanh, hũ thủy tinh 200g.",
  "offers": {
    "@type": "Offer",
    "price": "185000",
    "priceCurrency": "VND",
    "availability": "https://schema.org/InStock"
  }
}
```

`name` là tên, `price` là giá, `availability` là còn hàng. Giá ở đây phải đúng với giá đang hiện trên trang.

Theo mình, đừng mua gói hứa "lên top nhờ schema", "FAQ schema để chiếm thêm chỗ" hay "schema để lên AI Overviews", Google đã trả lời cả 3 ở trên. Trước khi mua app schema, chạy Rich Results Test xem theme làm sẵn chưa. Đáng trả tiền là khi công cụ báo lỗi mà bạn không tự sửa được.

Song song đó, trang sản phẩm nên ghi rõ tên, giá, tình trạng hàng bằng chữ. Nhãn chỉ khai được thứ có trong hộp, trang sơ sài dán nhãn đẹp vẫn là trang sơ sài.

## Câu hỏi thường gặp

Phần trên đã trả lời câu chính, dưới đây là vài câu còn lại.

### Schema markup và structured data có khác nhau không?

Thực tế là một. Structured data là cách Google gọi, schema.org là bộ từ vựng để khai, "schema markup" là cách dân SEO gọi chung.

### Không biết code có thêm schema được không?

Được. Plugin SEO trên WordPress hay theme trên Shopify, Haravan thường làm sẵn. Việc của bạn là điền thông tin thật rồi kiểm lại bằng Rich Results Test.

### Web còn FAQ schema cũ thì có phải gỡ không?

Năm 2023 Google nói không cần chủ động gỡ. Từ tháng 5/2026 FAQ rich result không còn hiện, phần mã đó không mang lại gì trên Google Search. Theo mình, để hay gỡ đều được, miễn đừng trả tiền làm thêm.

### Khai sai hoặc khai quá thì bị gì?

Có thể bị xử phạt thủ công, trang mất điều kiện hiện rich result.

## Kết luận

- **Schema markup là gì:** đoạn mã khai cho Google biết trang là gì, theo từ vựng schema.org.
- **Làm được gì:** giúp trang đủ điều kiện hiện rich result. Không phải yếu tố xếp hạng, không bảo đảm hiện.
- **Loại nào đã cắt:** HowTo từ 2023, FAQ từ tháng 5/2026, 6 loại ít dùng từ tháng 6/2025. Google từng thông báo 7 loại, nhưng Book Actions vẫn còn được hỗ trợ. Với tìm kiếm AI, Google nói không cần schema đặc biệt.
- **Shop nhỏ nên làm gì:** vài loại cơ bản, kiểm bằng Rich Results Test, không trả tiền cho lời hứa lên top.

Trang sản phẩm bán chạy nhất của bạn đang khai gì với Google? Giá trong đó có khớp giá khách đang thấy không? Dán địa chỉ trang vào Rich Results Test, đọc kết quả. Thấy đủ rồi thì quay về lo món hàng trong hộp.
