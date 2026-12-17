# Bài 05 — Super Ads: Cơ chế, đặc điểm của dataset

> STTTv4 bài 18 dùng **cùng video** với Super Ads v1 Bài 5 (mã video Bunny `908dfbd9-a749-42d4-8424-62be0d0c3f05`). Nội dung dưới đây chép từ [ghi chú Super Ads](../../super-ads-v1/notes/bai-05-co-che-dac-diem-cua-dataset.md); timestamp giữ nguyên.

> Nguồn: `Bài 5 Super Ads – Cơ chế đặc điểm của dataset.mp4` (07:50). Transcript: `transcripts/bai-18.md`. Ảnh màn hình: `frames/bai-18/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Meta:** = đối chiếu tài liệu chính thức của Meta. Khi lời giảng/slide khác tài liệu Meta, **lấy Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.

## 1. Tóm tắt

- Bài nói về **đặc điểm của dataset** và cách giảng viên tận dụng **sự kiện cũ** (đơn hàng cũ) để đẩy lên dataset sao cho hiệu quả [00:03–00:41].
- Theo giảng viên: dataset **ưu tiên sự kiện realtime**; upload sự kiện cũ hiện chỉ hiệu quả khoảng **30–40 %** so với trước 2024 [01:16–02:42].
- Cách giảng viên cho là hiệu quả nhất: khiến **khách hàng cũ chủ động nhắn tin lại với page**, để lại mã đơn/số điện thoại, tra ra thông tin đơn rồi đẩy lên dataset qua partner (mess) hoặc Conversions API (web) — vừa lấy lại khách, vừa có sự kiện realtime [02:57–05:21].
- Giảng viên ưu tiên **hiệu quả hơn số lượng** dữ liệu; upload thẳng số điện thoại lên dataset là cách giảng viên **không ưu tiên** [00:43–00:57; 06:44–07:28].

## 2. Sơ đồ "Đặc điểm của Dataset" (frame 001–003, 007)

```mermaid
flowchart LR
  MESS["Mess"] --> RT["Ưu tiên sự kiện realtime"]
  DS[("Dataset")] --> RT
  DS --> OLD["Sự kiện cũ mà upload lên thì độ hiệu quả<br/>chỉ bằng khoảng 30% - 40%<br/>so với năm 2024 trở về trước"]
  RT -- "khi này thì sự kiện là realtime" --> KH["Cho khách hàng cũ chủ động<br/>nhắn tin lại với page"]
  OLD -- "cách tận dụng hiệu quả nhất" --> KH
  KH -.->|"lợi dụng cơ chế realtime"| RT
  KH -- "khách hàng nhập thông tin cần thiết" --> MAP{"mapping thông tin<br/>để lấy thông tin cần thiết"}
  MAP --> MSG["Messenger"] -- "qua partner để đẩy" --> DS
  MAP --> WEB["Web"] -- "đẩy bằng Conversion API" --> DS
```

Ghi chú: ở frame 001 ô sự kiện cũ ghi "so với năm **2023** trở về trước"; giảng viên sửa thành "**2024** trở về trước" (frame 002) — khớp lời giảng [02:25–02:31]. Ô "Mess" phía trên được thêm sau (frame 003). Ở [06:16–06:44] giảng viên gạch chéo đỏ cả sơ đồ khi nói về trường hợp không làm được cách này (frame 005–006).

## 3. Sự kiện cũ là gì [00:03–00:57]

- Sự kiện cũ = **đơn hàng cũ**, tức các sự kiện mua hàng từ trước đây mà doanh nghiệp muốn upload lên dataset.
- Đơn hàng thường được gọi là **event** (sự kiện).
- Cách của giảng viên **thiên về hiệu quả hơn số lượng**, ưu tiên tối ưu hiệu quả trước.

## 4. Đặc điểm 1 — Dataset ưu tiên sự kiện realtime [01:16–02:08]

- **Realtime** (theo giảng viên): khách phát sinh hành động/sự kiện trên mess, website hay bất kỳ đâu thì đẩy lên **ngay tại thời điểm đó**, hoặc **trễ khoảng 30 phút – 1 tiếng** vẫn gọi là realtime.
- Theo giảng viên, dataset ưu tiên hành động realtime để dễ tối ưu quảng cáo; cơ chế dataset tối ưu quảng cáo sẽ nói ở phần sau.
- **Meta:** đúng hướng. Meta khuyến nghị gửi sự kiện **ngay khi xảy ra**, hoặc theo lô **gần realtime**, để chiến dịch đạt kết quả tốt nhất; với dữ liệu offline, Meta khuyến nghị upload **realtime hoặc hằng ngày**. Mốc "30 phút – 1 tiếng" là cách hiểu của giảng viên, Meta không nêu ngưỡng phút cụ thể. Nguồn: [Meta — Conversions API Best Practices](https://developers.facebook.com/documentation/ads-commerce/conversions-api/best-practices); [Meta — Offline events qua Conversions API](https://developers.facebook.com/documentation/ads-commerce/conversions-api/offline-events).

## 5. Đặc điểm 2 — Sự kiện cũ upload lên kém hiệu quả [02:09–02:56]

- Theo giảng viên: hiện tại (2024) upload sự kiện cũ chỉ hiệu quả **khoảng 30–40 %** so với từ 2024 trở về trước, vì dataset ưu tiên realtime.
- Bổ sung quan trọng nhất của dataset: **dữ liệu từ mess** — hành vi trên mess giờ được đẩy về dạng realtime.
- **Meta (chuẩn):**
  - Mỗi sự kiện gửi qua Conversions API có `event_time` = **thời điểm sự kiện thực sự xảy ra**, và `event_time` **chỉ được sớm hơn tối đa 7 ngày** so với lúc gửi. Có bất kỳ sự kiện nào cũ hơn 7 ngày trong request thì **cả request bị lỗi, không sự kiện nào được xử lý** (áp dụng cả cho sự kiện offline qua Conversions API). Nghĩa là đơn hàng cũ hơn 7 ngày **không gửi được** thành sự kiện qua Conversions API. Nguồn: [Meta — Server event parameters (`event_time`)](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event); [Meta — Offline events](https://developers.facebook.com/documentation/ads-commerce/conversions-api/offline-events).
  - Con số "30–40 %" là nhận định của giảng viên; tài liệu Meta không công bố tỷ lệ này.

## 6. Cách tận dụng dữ liệu cũ hiệu quả nhất (theo giảng viên) [02:57–05:51]

1. Bằng một cách nào đó, khiến **khách hàng cũ chủ động nhắn tin** với page [03:00–03:29].
2. Khách **để lại thông tin** đối chiếu được, ví dụ **mã đơn hàng** hoặc **số điện thoại** đã mua hàng trên hệ thống [03:44–04:02].
3. Dùng thông tin đó **tra trên hệ thống của người bán** ("mapping thông tin") để lấy toàn bộ thông tin khách: họ tên, số điện thoại, số tiền… [04:02–04:21].
4. Đẩy lên dataset:
   - Qua **mess**: dùng **cổng của các đơn vị partner**, đẩy kèm số tiền; hiện có vài đơn vị trên mess làm được [04:21–04:43].
   - Qua **web**: đẩy bằng **Conversions API** [04:43–04:52].

**Ưu điểm theo giảng viên** [04:52–05:21]: dữ liệu khách cũ đẩy theo cách này "rất ngon"; upload thẳng thì thiếu nhiều sự kiện, gần như không khớp được. Vừa **lấy lại được khách hàng**, vừa **đẩy được dữ liệu lên dataset**, và là **sự kiện realtime**. Giảng viên dùng cách này **từ 2021 hoặc 2022**, cho rằng các đơn vị ngoài không ai nói vì không làm được; dùng được vì cơ chế dataset và pixel giống nhau [05:21–05:51].

**Meta (chuẩn) — đối chiếu cách làm trên:**
- Khách **tự nhắn** page mở **cửa sổ nhắn tin tiêu chuẩn** (thường 24 giờ), trong đó page được trả lời, kể cả nội dung khuyến mãi. "Bằng một cách nào đó khiến khách nhắn" không được là nhắn tiếp thị ngoài cửa sổ cho khách cũ (xem Bài 02, mục 2.1). Nguồn: [Meta — Send a message](https://developers.facebook.com/documentation/business-messaging/messenger-platform/send-messages).
- Sự kiện gửi lên phải mô tả **đúng hành động và đúng thời điểm thực tế** (`event_time` = lúc sự kiện xảy ra). Hành động mới của khách hôm nay (nhắn tin, để lại thông tin, đặt đơn mới) là sự kiện realtime hợp lệ; còn **gửi đơn hàng cũ như một lượt mua mới với thời gian hiện tại là sai định nghĩa `event_time`** của Meta. Nguồn: [Meta — Server event parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event).
- Đẩy sự kiện từ Messenger qua **partner** khớp với tài liệu Meta: Conversions API for Business Messaging được thiết kế cho **Business Messaging Partners** gửi dữ liệu của khách hàng doanh nghiệp (khi có quyền), với các sự kiện như `Purchase`, `LeadSubmitted`. Nguồn: [Meta — Conversions API for Business Messaging](https://developers.facebook.com/documentation/ads-commerce/conversions-api/business-messaging).

## 7. Khi không làm được cách trên [05:51–06:58]

- Chỉ còn cách **upload thẳng** thông tin khách hàng lên dataset [06:04–06:14].
- Ai dùng **Pancake** hoặc **Smax** ⚠ (transcript: "ban cách", "s mắt") lấy lại được thông tin khách trong khung chat (số điện thoại, email, ID, số tiền…) thì giảng viên có thể hỗ trợ đẩy lên dataset qua cổng partner, vì giảng viên **tự làm API** đó [06:14–06:41].
- Upload thẳng số điện thoại lên dataset: giảng viên **không ưu tiên**, nhưng vẫn có cách; cách làm sẽ nói ở phần **Automation / no code** [06:44–06:58].
- **Meta:** "upload thẳng số điện thoại/email khách cũ" để **tạo tệp đối tượng** là **Custom Audience từ danh sách khách hàng** (tệp, không phải sự kiện); còn **sự kiện** mua offline thì chịu giới hạn `event_time` ≤ 7 ngày ở mục 5. Nguồn: [Meta — Customer File Custom Audiences](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/custom-audiences).

## 8. Lưu ý

- Bài chỉ tập trung **mindset**; thao tác kỹ thuật ở phần Automation/no code [06:58–07:04].
- Theo giảng viên: đẩy đống số liệu lên chỉ tốn tiền, chạy quảng cáo cũng không giải quyết được gì — ưu tiên hiệu quả [07:13–07:31].
- **Meta:** đơn hàng cũ hơn 7 ngày không gửi được thành sự kiện qua Conversions API (mục 5).

## 9. Nội dung xác nhận hoặc bổ sung từ màn hình

- Tiêu đề **"Đặc điểm của Dataset"** và toàn bộ nhãn mũi tên trên sơ đồ (mục 2): "qua partner để đẩy", "đẩy bằng Conversion API", "mapping thông tin để lấy thông tin cần thiết", "lợi dụng cơ chế realtime", "khách hàng nhập thông tin cần thiết".
- Mốc trên slide được sửa từ "2023" thành "2024 trở về trước" (frame 001 → 002).
- Frame 004 (05:44–05:50): giảng viên quay lại sơ đồ "Hiểu đúng về Dataset và Conversion API - CAPI" của Bài 04, chỉ vào ô "Giống hệt với pixel từ 2024 trở về trước" khi nói cơ chế dataset và pixel giống nhau.
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 10. Điểm đã xác minh / cần xem lại

- "net", "mét", "Met" = mess/Messenger; "phép", "bếp", "tết" = page [01:29; 03:12–04:38].
- "Cognition API", "Cognizant API" [04:43–04:49] = Conversions API.
- "cái chìm của người bán hàng" [04:09] ⚠ — có thể là "hệ thống của người bán hàng".
- "ban cách", "s mắt" [06:18–06:21] ⚠ — đoán là Pancake, Smax (công cụ quản lý chat); cần xác nhận.
- "mẹ hay đi này biết ai đi" [06:27] ⚠ — có thể là "email, ID".
- "cổng phạt nơi" [06:38] = cổng partner.
