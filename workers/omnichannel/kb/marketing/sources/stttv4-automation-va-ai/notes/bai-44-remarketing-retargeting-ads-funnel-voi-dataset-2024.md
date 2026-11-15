# Bài 02 — Super Ads: Remarketing và Retargeting trong Ads Funnel

> STTTv4 bài 44 dùng **cùng video** với Super Ads v1 Bài 2 (mã video Bunny `801161c0-84dd-4cca-980a-52d7c2f54a65`). Nội dung dưới đây chép từ [ghi chú Super Ads](../../super-ads-v1/notes/bai-02-remarketing-va-retargeting-trong-ads-funnel.md); timestamp giữ nguyên.

> Nguồn: `Bài 2 Super Ads – Remarketing và Retargeting trong Ads Funnel.mp4` (08:27). Transcript: `transcripts/bai-44.md`. Ảnh màn hình: `frames/bai-44/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Meta:** = đối chiếu tài liệu chính thức của Meta. Khi lời giảng/slide khác tài liệu Meta, **lấy Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.

## 1. Tóm tắt

- Bài nền tảng nhắc lại 3 khái niệm dùng cho các bài sau: **remarketing**, **retargeting**, **Ads Funnel**, áp dụng cùng **Dataset 2024** (tiêu đề bảng) [00:02–00:16].
- Lý do học: nhiều người nhầm hai khái niệm, khi làm việc với nhau bị "lệch hệ quy chiếu" [00:22–00:48].
- Theo giảng viên: **remarketing** = có contact, chủ động gửi thông điệp trực tiếp; **retargeting** = khách chỉ ở dạng traffic, chưa có contact, chỉ tiếp cận lại bằng quảng cáo [02:44–03:15; 03:18–03:35].
- Chiều nghịch của phễu có **2 trường phái**: làm lại nội dung ở đúng tầng khách đang đứng, hoặc đẩy khách lên tầng trên để chạy xuống lại theo chiều thuận [05:11–06:14].
- Theo giảng viên, ở đáy phễu thứ khiến khách hành động là **lợi ích nhận được** (giá tốt, coupon, voucher…), không phải nhu cầu [06:14–07:08].
- Bảng phân biệt khách hàng tiềm năng / mục tiêu / mua hàng: giảng viên dặn chụp màn hình lưu lại để dùng cho các bài sau [07:08–08:11].

## 2. Khái niệm (chữ trên slide + lời giảng)

### 2.1. Remarketing (frame 003)

- **Định nghĩa (slide):** Remarketing thường liên quan đến việc thu thập thông tin khách hàng (như địa chỉ email) và sử dụng thông tin đó để gửi các thông điệp tiếp thị trực tiếp, thường qua email hoặc SMS.
- **Cách thức hoạt động (slide):** Khi khách hàng tương tác với doanh nghiệp (mua hàng, đăng ký nhận tin, tham gia sự kiện), doanh nghiệp thu thập thông tin liên lạc của họ. Sau đó, sử dụng dữ liệu này để gửi các thông điệp cá nhân hóa, như:
  1. Thông báo về sản phẩm mới.
  2. Chương trình khuyến mãi đặc biệt.
  3. Bản tin định kỳ với nội dung hữu ích.
- **Mục tiêu (slide):** Xây dựng mối quan hệ lâu dài với khách hàng, tăng cường lòng trung thành và thúc đẩy họ thực hiện các hành động mua hàng tiếp theo.
- **Ví dụ (slide):** Một khách hàng mua một chiếc áo tại cửa hàng trực tuyến và đăng ký nhận bản tin. Sau đó, cửa hàng gửi email cảm ơn kèm theo mã giảm giá cho lần mua tiếp theo, hoặc giới thiệu các sản phẩm phù hợp với phong cách của khách hàng.
- **Lời giảng:** khách để lại thông tin trên hệ thống của mình thì doanh nghiệp chủ động gửi lại thông điệp: gửi mail, gửi tin qua mess (ở Việt Nam), trả lời tin nhắn khách nhắn đến page, nhắn Zalo. Hình dung là "nắm được thông tin liên hệ" của khách [01:05–02:06].
  - **Meta (Messenger):** doanh nghiệp nhắn cho khách trong **cửa sổ nhắn tin tiêu chuẩn**, mở ra từ hành động của khách. Với đa số hành động, cửa sổ kéo dài **24 giờ**; nếu khách nhắn lần đầu sau khi bấm quảng cáo Click-to-Messenger thì có thể tới **7 ngày**. Tin trong cửa sổ **được phép** chứa nội dung khuyến mãi. Ngoài cửa sổ: tin gắn **message tag** chỉ dùng cho đúng trường hợp được duyệt và **không được chứa khuyến mãi** (ưu đãi, coupon, giảm giá); gửi tiếp thị ngoài cửa sổ phải qua cơ chế riêng, ví dụ **Marketing Messages** (xin và được khách đồng ý nhận tin tiếp thị). Từ 27/04/2026, ba tag `CONFIRMED_EVENT_UPDATE`, `ACCOUNT_UPDATE`, `POST_PURCHASE_UPDATE` bị từ chối (lỗi 100), Meta yêu cầu chuyển sang Utility Templates (tin cập nhật giao dịch, không tiếp thị). Kết luận: khách từng nhắn page **không** có nghĩa là được nhắn tiếp thị tùy ý cho họ. Nguồn: [Meta — Send a message](https://developers.facebook.com/documentation/business-messaging/messenger-platform/send-messages); [Meta — Messenger changelog (27/03/2026)](https://developers.facebook.com/documentation/business-messaging/messenger-platform/changelog).
  - Zalo, email, SMS không thuộc Meta; chính sách Messenger ở trên không áp sang các kênh đó.

### 2.2. Retargeting (frame 005)

- **Định nghĩa (slide):** Retargeting chủ yếu sử dụng cookie và pixel theo dõi để hiển thị quảng cáo đến những người đã ghé thăm trang web hoặc tương tác với nội dung trực tuyến của bạn nhưng chưa hoàn thành một hành động cụ thể (như mua hàng).
- **Cách thức hoạt động (slide):** Khi người dùng truy cập trang web, một cookie được đặt vào trình duyệt của họ. Khi họ duyệt web hoặc sử dụng mạng xã hội, hệ thống quảng cáo sẽ nhận diện và hiển thị quảng cáo nhắc nhở về sản phẩm hoặc dịch vụ mà họ đã quan tâm.
- **Mục tiêu (slide):** Nhắc nhở và khuyến khích người dùng quay lại trang web để hoàn tất hành động mong muốn, tăng tỷ lệ chuyển đổi.
- **Ví dụ (slide):** Một người dùng xem một đôi giày trên trang web của bạn nhưng không mua. Sau đó, khi họ truy cập Facebook hoặc các trang web khác, họ thấy quảng cáo về đôi giày đó hoặc sản phẩm tương tự, thúc đẩy họ quay lại và hoàn tất việc mua hàng.
- **Lời giảng:** vào một website, chưa mua, lướt Facebook lại thấy quảng cáo sản phẩm đó — đó là retargeting. Cơ chế "chủ yếu dựa vào cookie và pixel", hiện nay **quy hết về dataset** [02:11–02:41]. Khách ở dạng **traffic**: chưa để lại contact, mình không có cách liên hệ chủ động [02:44–03:02]; hiển thị lại thông điệp bằng quảng cáo "hoặc bằng một hình thức khác" [03:05], rồi chốt lại là "chỉ để hiển thị bằng quảng cáo" [03:25–03:35].
  - **Meta (dataset):** dataset đại diện cho một điểm nhận sự kiện qua **Meta Pixel và/hoặc Conversions API**, dùng để theo dõi sự kiện trên website (mua hàng, thêm giỏ, xem trang…) cho chiến dịch chuyển đổi và retargeting. Conversions API gửi được sự kiện web, app, cửa hàng và nhắn tin qua cùng một điểm kết nối; sự kiện máy chủ gắn với dataset ID và được xử lý như sự kiện từ Pixel. Nguồn: [Meta — Datasets](https://developers.facebook.com/documentation/ads-commerce/ads-ai-connectors/ads-cli/datasets-and-catalogs); [Meta — Conversions API](https://developers.facebook.com/documentation/ads-commerce/conversions-api).
  - **Meta (cơ chế):** chuỗi "vào web → cookie → thấy quảng cáo" trên slide là mô tả giản lược. Để retarget, website phải cài thu thập sự kiện (Pixel/CAPI), rồi tạo tệp đối tượng theo quy tắc và dùng tệp đó trong quảng cáo; chỉ ghé web không đồng nghĩa chắc chắn được ghi nhận hay được phân phối quảng cáo. Nguồn: [Meta — Website Custom Audiences](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/website-custom-audiences).
  - **Meta (nguồn dữ liệu):** retargeting trên Meta **không chỉ dựa vào website/cookie**: tệp tương tác Trang, Instagram, video, lead form được tạo từ hành vi ngay trên Facebook/Instagram. Nguồn: [Meta — Engagement Custom Audiences](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/engagement-custom-audiences).
  - **Meta (đối tượng):** tiếp cận lại bằng quảng cáo không giới hạn ở người **chưa mua**; có thể nhắm cả người đã mua (ví dụ tệp "People who purchased on my website" trong tài liệu Meta), đó là lựa chọn của chiến dịch. Nguồn: [Meta — Customer File Custom Audiences](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/custom-audiences).

### 2.3. Hai khái niệm "hoàn toàn khác nhau" (theo giảng viên)

| | Remarketing | Retargeting |
|---|---|---|
| Điều kiện | Có contact / có cách liên hệ trực tiếp | Không có contact, không có info trực tiếp |
| Kênh | Chủ động gửi: email, SMS, mess, Zalo | Chỉ hiển thị lại bằng quảng cáo |
| Nguồn | frame 003; [01:22–01:39; 03:20–03:25] | [02:44–03:05; 03:25–03:35] |

- **Meta:** ranh giới này là cách phân biệt của giảng viên (slide không nói retargeting chỉ dành cho người không có contact), không phải cách Meta dùng thuật ngữ:
  - Khách đã có email/số điện thoại vẫn có thể được tiếp cận lại **bằng quảng cáo** qua **Custom Audience từ danh sách khách hàng** (Meta đối khớp dữ liệu đã băm; không phải contact nào cũng khớp). Nguồn: [Meta — Customer File Custom Audiences](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/custom-audiences).
  - Chính tài liệu Meta gọi quảng cáo nhắm lại người đã xem video là **"Video ads remarketing"** — tức Meta dùng "remarketing" cho cả việc tiếp cận lại bằng quảng cáo. Nguồn: [Meta — Video ads, Remarketing](https://developers.facebook.com/documentation/ads-commerce/marketing-api/guides/videoads).
  - Xem thêm Bài 01, mục 2.

## 3. Ads Funnel và chiều nghịch

### 3.1. Phễu (frame 007, 008 — giống Bài 01)

```mermaid
flowchart TB
  A["Nhận thức (Awareness)"] --> TOFU["TOFU — Quan tâm (Interest)"]
  TOFU --> C["Cân nhắc (Consideration)"] --> MOFU["MOFU — Ý định (Intent)"]
  MOFU --> E["Đánh giá (Evaluation)"] --> BOFU["BOFU — Mua hàng"]
  TOFU -.-> K1["Khách hàng tiềm năng"]
  MOFU -.-> K2["Khách hàng mục tiêu<br/>(có nhu cầu nhưng chưa mua)"]
  BOFU -.-> K3["Khách hàng mua hàng<br/>(phát sinh hành vi mua)"]
  TOFU -- "chiều nghịch" --> A
  MOFU -- "chiều nghịch" --> A
  MOFU -- "chiều nghịch" --> C
  BOFU -- "chiều nghịch" --> C
  BOFU -- "chiều nghịch" --> E
```

- Phễu 3 tầng: đầu, thân, cuối phễu. Phễu 1–6 tầng chỉ là chia khe khác nhau, bản chất giống nhau [03:51–04:13].
- **Chiều thuận**: khách tiềm năng → khách mục tiêu (người có nhu cầu sản phẩm) → khách mua hàng [04:15–04:40].

### 3.2. Hai trường phái làm chiều nghịch [04:40–06:14]

Ví dụ: khách đang ở pha cân nhắc nhưng dừng lại, chưa mua.

1. **Ở lại tầng hiện tại**: khách đang ở tầng nào thì làm lại nội dung hiển thị cho tầng đó, giải quyết đúng vấn đề khiến họ dừng ở giai đoạn này [05:11–05:37].
2. **Đẩy lên tầng trên rồi chạy xuống**: đưa khách lên tầng trên cùng để đi lại theo chiều thuận. Ví dụ khách đã quan tâm sản phẩm nhưng chưa mua → cho xem lại nội dung "sản phẩm này giải quyết được vấn đề gì của bạn" rồi đưa xuống [05:37–06:14].
- Cách xử lý tương tự áp dụng cho giai đoạn cuối phễu [05:17–05:24].

Sơ đồ dưới do người ghi chú tổng hợp từ lời giảng (không có trên slide), dùng ví dụ MOFU:

```mermaid
flowchart LR
  K["Ví dụ: khách dừng ở MOFU<br/>(cân nhắc / có nhu cầu, chưa mua)"] --> P1["Trường phái 1:<br/>nội dung đúng tầng MOFU"]
  K --> P2["Trường phái 2:<br/>đưa lên TOFU"] --> X["Nội dung: sản phẩm giải quyết vấn đề gì"] --> D["Chạy xuống lại theo chiều thuận"]
```

### 3.3. Đáy phễu: kích hoạt hành vi mua [06:14–07:08]

- **Theo giảng viên**, ở tầng mua hàng thứ khiến khách hành động **không phải nhu cầu** mà là **khách nhận được gì**: giá tốt, coupon, voucher, các ưu đãi khác — để khách thấy có lợi khi mua [06:23–06:41].
- **Ví dụ của giảng viên:** khoá **STTTv4** giai đoạn đầu mở bán **mỗi ngày tăng giá một lần** — đây là cách chốt ở đáy phễu, làm khách hành động mua [06:43–07:08].

## 4. Bảng phân biệt 3 loại khách hàng (frame 009 — giảng viên dặn lưu lại)

| Tiêu chí | Khách hàng Tiềm năng | Khách hàng Mục tiêu | Khách hàng Mua hàng |
|---|---|---|---|
| Phạm vi | Rộng, bao gồm tất cả những ai có nhu cầu chung | Hẹp hơn, là một phần cụ thể trong khách hàng tiềm năng | Đã mua hàng |
| Nhận thức về doanh nghiệp | Thường chưa biết đến hoặc chưa tương tác với doanh nghiệp | Đã được doanh nghiệp xác định và hướng tới | Đã biết và có trải nghiệm thực tế với doanh nghiệp |
| Mức độ quan tâm | Nhu cầu chung, chưa cụ thể | Quan tâm cụ thể đến sản phẩm/dịch vụ | Đã thực hiện hành động mua hàng |
| Chiến lược tiếp cận | Tạo nhận thức, khơi gợi sự quan tâm | Tiếp cận trực tiếp, cá nhân hóa thông điệp | Duy trì, khuyến khích mua hàng lặp lại, xây dựng lòng trung thành |
| Khả năng chuyển đổi | Thấp hơn, cần nhiều nỗ lực để thuyết phục | Cao hơn, do phù hợp với sản phẩm/dịch vụ và được tập trung nguồn lực tiếp thị | Cao, tối ưu trải nghiệm khách hàng thì khả năng mua lại cao |
| Giá trị đối với doanh nghiệp | Tiềm năng cho doanh thu tương lai | Khả năng chuyển đổi cao hơn, trọng tâm của chiến lược tiếp thị | Đóng góp trực tiếp vào doanh thu và lợi nhuận hiện tại |

- Lời giảng: khách tiềm năng **luôn rộng hơn** khách mục tiêu; khách mục tiêu là vùng nằm trong vùng tiềm năng, là những người có thể mua hàng. Mọi người hay dùng sai hai khái niệm này [07:08–07:46].

## 5. Lưu ý

- Bài này là nền tảng khái niệm, sẽ được ứng dụng ở các bài sau; giảng viên dặn chụp lại hình phễu và bảng [07:57–08:11].
- Cảnh báo của giảng viên: hiểu sai khái niệm remarketing/retargeting thì rất khó làm việc và thực thi cùng người khác [00:30–00:48].
- **Meta:** nhắn lại khách qua Messenger theo cửa sổ nhắn tin tiêu chuẩn (thường 24 giờ, tới 7 ngày sau quảng cáo Click-to-Messenger); ngoài cửa sổ không được dùng message tag để gửi khuyến mãi — xem mục 2.1.

## 6. Nội dung xác nhận hoặc bổ sung từ màn hình

- Tiêu đề bảng: **"Remarketing - Retargeting - Ads Funnel - Dataset 2024"** (frame 001).
- Toàn bộ định nghĩa, cách thức, mục tiêu, ví dụ của remarketing và retargeting (mục 2) — chép nguyên văn từ frame 003, 005; giảng viên chỉ nói tóm tắt.
- Bảng 3 loại khách hàng (mục 4) — chỉ có trên màn hình, giảng viên không đọc từng ô.

## 7. Điểm đã xác minh / cần xem lại

- "STTP4", "kế tp4" [06:45; 06:57] = khoá **STTTv4** (đã xác nhận ở Bài 01).
- "S-Funnel", "phế úc" trong transcript = **Ads Funnel**, "phễu" [03:39–03:55].
- "vì mã tin", "về mà cái tình", "người ta cá tinh" = remarketing / retargeting [00:48–02:27].
- Cuối video: tại [08:11] giảng viên còn kết lời nhắc lưu thông tin để dùng về sau; transcript ghi "ừ ừ" ở [08:22], [08:25]. Các mốc [08:33], [08:36] trong transcript vượt thời lượng video (08:27) ⚠, không dùng làm bằng chứng.
