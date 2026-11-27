---
title: Funnel Ads theo giai đoạn (cách làm Facebook Ads Funnel, bản 2023–2025)
domain: marketing
site_pillar: digital-marketing
aliases: [facebook ads funnel, funnel ads, ads funnel cách làm, phễu TOFU MOFU BOFU, chạy ads đầu phễu, upsell bằng ads, community funnel, ads mess recurring]
applies_as_of: 2025-05
reviewed:
  marketing/sources/facebook-ads-funnel-update/notes/bai-01-gioi-thieu.md: 10f2ec0dcfb5
  marketing/sources/facebook-ads-funnel-update/notes/bai-02-nguyen-tac-muc-tieu.md: e506c1048626
  marketing/sources/facebook-ads-funnel-update/notes/bai-09-nguyen-tac-mix-ads-chuyen-doi-ads-mess-tham-khao.md: f078d6a5038d
  marketing/sources/facebook-ads-funnel-update/notes/bai-10-huong-dan-dung-funnel-ads-cho-khach-hang-vao-he-thong-ma-chua-mua-hang-tham-khao.md: b8569c8ecdff
  marketing/sources/facebook-ads-funnel-update/notes/bai-11-huong-dan-dung-funnel-ads-dau-pheu-tham-khao.md: 5969d7e21181
  marketing/sources/facebook-ads-funnel-update/notes/bai-12-huong-dan-dung-chay-ads-mess-recurring-dua-vao-pheu-san-sale-tham-khao.md: 3afc672c9aa1
  marketing/sources/facebook-ads-funnel-update/notes/bai-13-xay-dung-community-de-lam-funnel-tham-khao.md: f2a54e3f1cb9
  marketing/sources/facebook-ads-funnel-update/notes/bai-14-upsale-bang-ads-tham-khao.md: 45c49dc3fdbb
  marketing/sources/facebook-ads-funnel-update/notes/bai-15-gioi-thieu-so-bo.md: 1b05a7c0fbec
  marketing/sources/facebook-ads-funnel-update/notes/bai-17-tong-hop-theo-cach-moi.md: 4687f332dace
---

# Funnel Ads theo giai đoạn (cách làm Facebook Ads Funnel, bản 2023–2025)

> Cách dựng một hệ thống quảng cáo Facebook chạy theo từng tầng phễu: tạo tệp từ sự kiện, cho nội dung TOFU/MOFU/BOFU chảy vào đúng tệp, loại trừ người đã mua, rồi upsell. Dùng khi đã có sản phẩm, có nội dung và muốn một hệ thống chạy dài hạn thay vì từng chiến dịch rời rạc. Khái niệm nền (remarketing, retargeting, chiều thuận/nghịch) ở topic [ads-funnel-remarketing-retargeting](./ads-funnel-remarketing-retargeting.md); khoá này là phần thực hành.

## Cốt lõi

### 1. Khoá này là gì và dựa trên gì

- Đây là bản cập nhật 2025 của bộ Facebook Ads Funnel 2023. Theo giảng viên (Giáp Đức Thắng), cách cũ vẫn dùng được nhưng rườm hơn; bản 2025 dễ hơn vì Meta đã thay đổi, và trọng tâm là **dataset phải thiết lập chuẩn** ([Giới thiệu](../../sources/facebook-ads-funnel-update/notes/bai-01-gioi-thieu.md)). Phần mô tả như "Audit" trong bản 2023 là chỗ nguyên tắc còn đúng nhưng phải dùng công cụ mới để kiểm soát vì công cụ cũ sắp đóng; bài chưa nêu tên công cụ cụ thể.
- Toàn bộ là kinh nghiệm cá nhân đã dạy cho cộng đồng STTTv4 từ giữa tháng 3/2025, kèm tin nhắn học viên báo các chiến dịch retargeting vẫn chạy đều. Học viên cũng nhắc rằng ngân sách retargeting khoảng 26.000 ₫/ngày vẫn "hiển thị dày đúng tệp", và dặn giữ dataset/database thật kỹ, sao lưu nhiều nơi ([Giới thiệu sơ bộ](../../sources/facebook-ads-funnel-update/notes/bai-15-gioi-thieu-so-bo.md)). Đó là lời kể, không phải số liệu đã kiểm chứng.
- Bài "Tổng hợp theo cách mới" ([bài 17](../../sources/facebook-ads-funnel-update/notes/bai-17-tong-hop-theo-cach-moi.md)) chỉ là trang dẫn tới tài liệu tổng hợp nằm trong Messenger; nội dung chưa được lấy, nên không có gì để rút ra từ đó.
- Cách "siêu bám" ngân sách thấp của bản 2025 đã được tổng hợp ở topic [ads-funnel-remarketing-retargeting](./ads-funnel-remarketing-retargeting.md).

### 2. Nguyên tắc nền (mục tiêu của Ads Funnel)

Từ [bài 2 – Nguyên tắc](../../sources/facebook-ads-funnel-update/notes/bai-02-nguyen-tac-muc-tieu.md):

- Phạm vi: chỉ chạy quảng cáo trên Facebook, áp dụng cho hai loại: **quảng cáo chuyển đổi** (theo dõi bằng Pixel) và **quảng cáo tin nhắn** (theo dõi bằng sự kiện bắt trong tin nhắn).
- **Phân tầng theo hành động:** mỗi hành động càng cao thì người dùng càng gần việc mua. Trong tin nhắn minh họa bốn bậc: bắt đầu nhắn → trò chuyện → để lại thông tin/được tư vấn → mua. Bậc thang là mô hình của giảng viên, không phải danh sách sự kiện chuẩn của Meta.
- **Ad Funnel phụ thuộc Content Funnel.** Lập luận: quảng cáo luôn là "biến số" do nền tảng điều khiển (nền tảng cân bằng ba nhóm creator – người dùng – nhà quảng cáo, nên giá và phân phối lúc lên lúc xuống), còn chất lượng nội dung thì người làm kiểm soát được. Ba tầng nội dung TOFU/MOFU/BOFU đều bắt buộc có.
- **Chiều đi:** quảng cáo chuyển đổi dễ nhất đi theo chiều thuận (trên xuống); quảng cáo Messenger đặc thù hơn nên dùng chiều ngược (bắt đầu từ người đã để lại thông tin/đã mua rồi dồn xuống). Phần chi tiết chiều nghịch ở [topic nền](./ads-funnel-remarketing-retargeting.md).
- **Lên quy trình cho từng sản phẩm** gồm ba nhánh: nội dung (đủ số lượng, đủ ba loại), cách lấy đối tượng (4 sự kiện Pixel: ViewContent, CompleteRegistration, AddToCart, Purchase), chạy ads. Sau Purchase còn chăm sóc sau mua và upsell. Nguyên tắc tệp: lấy **đúng nhất chứ không phải nhiều nhất** vì khi mở rộng, sai số của tệp ban đầu bị nhân lên cùng ngân sách.
- Nên có Insight sản phẩm, Insight khách hàng và phân tích đối thủ trước khi làm nội dung (nội dung ở [content-va-insight](../content/content-va-insight.md)).

### 3. Sự kiện và pixel/dataset

- Quy ước 3 sự kiện dùng xuyên suốt cho tệp: **ViewContent** (đầu phễu), **CompleteRegistration** (giữa phễu), **Purchase** (cuối phễu). Với Messenger, ánh xạ: vào Mess/nhắn tin ~ ViewContent, để lại SĐT ~ CompleteRegistration, đặt hàng ~ AddToCart/Purchase (tuỳ có CRM trả thông tin hay không) ([bài 10](../../sources/facebook-ads-funnel-update/notes/bai-10-huong-dan-dung-funnel-ads-cho-khach-hang-vao-he-thong-ma-chua-mua-hang-tham-khao.md)). Cách bắn các sự kiện này nằm ở [su-kien-chuyen-doi-landing-page](../dataset-capi/su-kien-chuyen-doi-landing-page.md) và [su-kien-messenger](../dataset-capi/su-kien-messenger.md).
- **Nguyên tắc mix** chuyển đổi + tin nhắn: dùng **một pixel duy nhất** nhận sự kiện của cả hai luồng, và giữ pixel sống càng lâu càng tốt vì đó là tài sản tích luỹ; đổi tài khoản/BM/page liên tục làm phễu khó chạy. Có thể thêm pixel thứ hai, thứ ba để sao lưu ([bài 9](../../sources/facebook-ads-funnel-update/notes/bai-09-nguyen-tac-mix-ads-chuyen-doi-ads-mess-tham-khao.md)). Đơn vị gom sự kiện hiện nay là dataset; "một pixel duy nhất" chỉ đúng khi nguồn web và page dùng chung dataset đó.

### 4. Cho khách đã vào hệ thống mà chưa mua (BOFU "dễ nhất")

[Bài 10](../../sources/facebook-ads-funnel-update/notes/bai-10-huong-dan-dung-funnel-ads-cho-khach-hang-vao-he-thong-ma-chua-mua-hang-tham-khao.md) là phần cốt lõi:

1. Tạo ba **đối tượng tùy chỉnh từ Pixel** (nguồn Website): ViewContent, hoàn tất đăng ký, Purchase. Mỗi tệp là cửa sổ trượt (hôm nay lấy N ngày lùi lại); tạo một lần rồi dùng lâu. Giảng viên thường giữ 15–30 ngày.
2. Tạo chiến dịch mục tiêu Doanh số, nhóm quảng cáo ở vị trí chuyển đổi Trang web, chọn Pixel và sự kiện (ví dụ hoàn tất đăng ký).
3. Ở phần đối tượng: **bao gồm** ViewContent + hoàn tất đăng ký, **loại trừ** Purchase. Kết quả là những người đã vào landing hoặc nhắn tin fanpage nhưng chưa đặt hàng.
4. Nội dung chạy là nội dung **BOFU** (voucher, coupon, review, timeline mua/pre-order, FOMO). Lý do: khách còn nhớ sản phẩm nên thông điệp mới dễ được chú ý. Chạy lặp lại với nhiều nội dung; tệp nhỏ nên chi phí thấp.
5. Chạy tin nhắn cũng dùng được cách này, chọn sự kiện ViewContent/hoàn tất đăng ký.

Lưu ý khi áp dụng: ước tính chi phí miệng của giảng viên (~500 nghìn cho tệp ~10.000 người) chỉ đúng khi mỗi người thấy khoảng một lần; hộp "Đối tượng tùy chỉnh Advantage" trong demo đang được tích nên quảng cáo có thể phát ra ngoài tệp; bài không nêu retention cho tệp mua/đăng ký, nên người đã mua quá cửa sổ loại trừ có thể quay lại nhóm mục tiêu.

### 5. Chạy đầu phễu để có tệp

[Bài 11](../../sources/facebook-ads-funnel-update/notes/bai-11-huong-dan-dung-funnel-ads-dau-pheu-tham-khao.md) nối tiếp: lấy người vào hệ thống bằng quảng cáo TOFU.

- Chạy thẳng nội dung TOFU (nhu cầu phát sinh từ nỗi đau, so sánh gây tò mò, KOL/KOC xuất hiện, nỗi sợ, FOMO "đi ngược", đặt cạnh sản phẩm đầu ngành) và cả bài thông tin sản phẩm trên fanpage, dẫn về website/Messenger/pre-landing; landing page đầy đủ thường không dùng ở tầng này.
- Lý do chạy TOFU thay vì bán luôn: sản phẩm giá cỡ 1–2 triệu cần được nhận biết trước; quảng cáo này cũng kéo khách từ trạng thái "chỉ thấy organic" sang "phát sinh nhu cầu" để khép vòng funnel.
- Sự kiện sinh ra trên website/Messenger → tạo tệp → tái sử dụng như bài 10. Cần thời gian và đủ lượng sự kiện; không "làm một phát ăn ngay"; hệ thống ổn định ít phải đụng lại, chỉ thêm nội dung khi có sản phẩm mới.
- Trên màn hình demo, mục tiêu là Lưu lượng truy cập, ngân sách 400.000 ₫/ngày và đối tượng rộng không dùng tệp nào (chạy lạnh); giảng viên không bình luận các thiết lập này nên đừng lấy làm chuẩn.

### 6. Săn sale bằng Ads Mess + Recurring

[Bài 12](../../sources/facebook-ads-funnel-update/notes/bai-12-huong-dan-dung-chay-ads-mess-recurring-dua-vao-pheu-san-sale-tham-khao.md): dùng mẫu "Gửi tin nhắn marketing" trong quảng cáo tin nhắn, nội dung hướng người thích săn giá sốc để họ bấm nhận tin; người bấm được lưu vào danh sách nhận khuyến mãi (gọi là "phễu một tầng"). **Cơ chế Recurring này đã lỗi thời ở Việt Nam** (xem phần "Các nguồn nói khác nhau").

### 7. Community + Notification

[Bài 13](../../sources/facebook-ads-funnel-update/notes/bai-13-xay-dung-community-de-lam-funnel-tham-khao.md): dùng một nhóm Facebook công khai làm kênh giữ khách.

- Điều kiện theo giảng viên: nhóm công khai (để chạy quảng cáo), nhóm gắn thẻ được toàn bộ thành viên bằng "@mọi người" (khoảng một lần mỗi ngày), page là admin đã liên kết nhóm, đăng bài trong nhóm và chạy quảng cáo tương tác bài đó. Giảng viên nói không biết điều kiện để nhóm có tính năng gắn thẻ này và gợi ý thử: tạo nhóm, đợi 1–2 tuần xem có hiện không.
- Nội dung chạy là TOFU hữu ích (ví dụ hướng dẫn chọn sản phẩm theo nhu cầu); ai tương tác thì vào nhóm. Khi có chương trình hay sản phẩm mới thì đăng trong nhóm và gắn thẻ mọi người, chi phí gần như bằng 0.
- Kênh thông báo khác: SMS, ZNS, email; cộng đồng khác: nhóm chat Zalo. ZNS chỉ gửi cho người từng có giao dịch; lạm dụng gắn thẻ hàng loạt có thể bị coi là spam. Hiệu quả chưa có số liệu; các điều kiện trên chưa đối chiếu được với tài liệu chính thức.

### 8. Upsell bằng Ads

[Bài 14](../../sources/facebook-ads-funnel-update/notes/bai-14-upsale-bang-ads-tham-khao.md): sau mua có hai cách – Recurring (đã lỗi thời) hoặc quảng cáo nhắm tệp người đã mua.

- Chiến dịch Doanh số, tệp = người đã mua hàng (từ Pixel); nội dung BOFU: giảm giá, coupon, voucher, review kết hợp thông tin sản phẩm.
- **Sản phẩm liên quan nhau**: mua áo thì chạy quần, mua bàn phím thì chạy bàn ghế; hình ảnh thể hiện hai sản phẩm đi cùng nhau; không chạy lại đúng món vừa mua.
- Giảng viên ước tính tệp từ ~5.000 người và chi phí khoảng 5 lần CPM; lên quảng cáo một lần rồi để chạy như hệ thống khép kín, giống Dynamic Ads nhưng "cấp cao hơn"; thường chạy chuyển đổi vì ít phải tư vấn.
- Meta có sẵn Advantage+ catalog ads cho bán chéo theo danh mục (màn hình demo dùng định dạng danh mục). Demo chọn sự kiện hoàn tất đăng ký, trong khi mục tiêu mua lại thường nên tối ưu Purchase.

### 9. Trình tự gợi ý khi dựng hệ thống

1. Thiết lập dataset chuẩn và quy ước sự kiện (3 sự kiện + Messenger).
2. Chuẩn bị nội dung đủ ba tầng.
3. Chạy TOFU để có người vào hệ thống.
4. Tạo tệp ViewContent/hoàn tất đăng ký/Purchase; chạy BOFU vào "đã vào, chưa mua" với loại trừ Purchase.
5. Thêm upsell và các kênh giữ khách (community, thông báo hợp lệ).
6. Giữ ổn định, chỉ bổ sung nội dung khi có sản phẩm mới.

## Các nguồn nói khác nhau / đã lỗi thời

- **Recurring/N-Time:** [bài 12](../../sources/facebook-ads-funnel-update/notes/bai-12-huong-dan-dung-chay-ads-mess-recurring-dua-vao-pheu-san-sale-tham-khao.md) và [bài 14](../../sources/facebook-ads-funnel-update/notes/bai-14-upsale-bang-ads-tham-khao.md): giảng viên nói thu người đăng ký Recurring để gửi khuyến mãi. Theo ghi chú nguồn, Meta thu hẹp Recurring Notifications từ 9/2025 và ngừng ở hầu hết khu vực (gồm Việt Nam) từ 10/02/2026; thay bằng Marketing Messages (tính phí, qua đối tác, hạn mức tin). Chủ đề opt-in trong demo ("cập nhật đơn hàng") cũng không khớp mục đích khuyến mãi. Khuyến nghị hiện tại: không dạy lại luồng Recurring; nếu cần nhắn khuyến mãi thì dùng Marketing Messages hoặc quảng cáo.
- **Sự kiện Messenger qua pixel:** [bài 9](../../sources/facebook-ads-funnel-update/notes/bai-09-nguyen-tac-mix-ads-chuyen-doi-ads-mess-tham-khao.md) đẩy sự kiện Messenger qua Pixel ID/Token như sự kiện web. Tài liệu Meta yêu cầu sự kiện nhắn tin gắn đúng nguồn messaging (page-scoped) và chỉ biểu thị tương tác trong luồng chat; các bài Messenger của khoá được ghi nhận là đã lỗi thời. Xem [su-kien-messenger](../dataset-capi/su-kien-messenger.md).
- **Giữ chân tệp:** giảng viên nói tối đa 180 ngày; tài liệu Meta ghi 180 cho tham số API nhưng FAQ cùng trang ghi 365, nên cần kiểm tra trên giao diện. "Cửa sổ trượt tự cập nhật" khớp tài liệu (có thể trễ vài giờ khi sửa tệp).
- **Mục tiêu chiến dịch TOFU:** lời giảng nói "chạy chuyển đổi thì chọn lưu lượng truy cập", nhưng màn hình chọn Lưu lượng truy cập cho TOFU và Doanh số cho bài 10 – Meta tách hai mục tiêu này. Coi đây là lựa chọn của giảng viên, không phải quy tắc.
- **Phân tầng, chiều thuận/ngược, "tệp đúng hơn tệp nhiều":** là khung của giảng viên, không có trong tài liệu Meta.
- **Bài "tham khảo" (9–14):** không có kết quả chạy thật nào để đối chiếu; đừng trích như bằng chứng hiệu quả.

## Gợi ý góc viết blog

- "Phễu quảng cáo Facebook cho người mới: ba tệp cần tạo và ba loại nội dung cần có" – TOFU/MOFU; kèm sơ đồ bao gồm/loại trừ.
- "Làm sao chỉ cho người chưa mua xem quảng cáo?" – MOFU→BOFU; dựa trên cách bao gồm ViewContent + đăng ký, loại trừ Purchase, nêu thêm lưu ý Advantage+ và cửa sổ loại trừ.
- "Vì sao nên chạy quảng cáo đầu phễu dù sản phẩm chưa ai biết" – TOFU; dùng lập luận awareness với sản phẩm giá cao.
- "Upsell bằng quảng cáo: bán gì cho người vừa mua" – BOFU; sản phẩm liên quan + nội dung kết hợp hai món.
- "Một pixel/dataset cho cả chat và website: lợi ích và giới hạn" – BOFU, đối tượng kỹ thuật.
- "Dùng nhóm Facebook làm kênh giữ khách: điều kiện và rủi ro" – MOFU; trình bày như một thủ thuật cần thử, nhấn mạnh phần không chắc chắn.

## Liên quan

- [Ads Funnel, Remarketing và Retargeting](./ads-funnel-remarketing-retargeting.md)
- [Funnel cho ngành chốt khách lâu](./funnel-nganh-chot-khach-lau.md)
- [Nội dung và insight](../content/content-va-insight.md) (bài "Content cực kì quan trọng" của khoá này nằm ở đó)
- [Dataset và CAPI cơ bản](../dataset-capi/dataset-va-capi-co-ban.md)
- [Sự kiện chuyển đổi trên landing page](../dataset-capi/su-kien-chuyen-doi-landing-page.md)
- [Sự kiện Messenger](../dataset-capi/su-kien-messenger.md)
- [Zalo OA và ZNS](../zalo/zalo-oa-zns.md)

## Nguồn

| Note | Vai trò |
|---|---|
| [FB Funnel — Bài 1: Giới thiệu](../../sources/facebook-ads-funnel-update/notes/bai-01-gioi-thieu.md) | định hướng |
| [FB Funnel — Bài 2: Nguyên tắc (mục tiêu của Ads Funnel)](../../sources/facebook-ads-funnel-update/notes/bai-02-nguyen-tac-muc-tieu.md) | gốc |
| [FB Funnel — Bài 9: Nguyên tắc mix Ads Chuyển đổi + Ads Mess](../../sources/facebook-ads-funnel-update/notes/bai-09-nguyen-tac-mix-ads-chuyen-doi-ads-mess-tham-khao.md) | bổ sung |
| [FB Funnel — Bài 10: Funnel Ads cho khách vào hệ thống mà chưa mua](../../sources/facebook-ads-funnel-update/notes/bai-10-huong-dan-dung-funnel-ads-cho-khach-hang-vao-he-thong-ma-chua-mua-hang-tham-khao.md) | gốc |
| [FB Funnel — Bài 11: Funnel Ads đầu phễu](../../sources/facebook-ads-funnel-update/notes/bai-11-huong-dan-dung-funnel-ads-dau-pheu-tham-khao.md) | gốc |
| [FB Funnel — Bài 12: Ads Mess Recurring đưa vào phễu săn sale](../../sources/facebook-ads-funnel-update/notes/bai-12-huong-dan-dung-chay-ads-mess-recurring-dua-vao-pheu-san-sale-tham-khao.md) | bổ sung |
| [FB Funnel — Bài 13: Xây dựng community để làm funnel](../../sources/facebook-ads-funnel-update/notes/bai-13-xay-dung-community-de-lam-funnel-tham-khao.md) | bổ sung |
| [FB Funnel — Bài 14: Upsale bằng Ads](../../sources/facebook-ads-funnel-update/notes/bai-14-upsale-bang-ads-tham-khao.md) | bổ sung |
| [FB Funnel — Bài 15: Giới thiệu sơ bộ](../../sources/facebook-ads-funnel-update/notes/bai-15-gioi-thieu-so-bo.md) | định hướng |
| [FB Funnel — Bài 17: Tổng hợp theo cách mới](../../sources/facebook-ads-funnel-update/notes/bai-17-tong-hop-theo-cach-moi.md) | định hướng |
