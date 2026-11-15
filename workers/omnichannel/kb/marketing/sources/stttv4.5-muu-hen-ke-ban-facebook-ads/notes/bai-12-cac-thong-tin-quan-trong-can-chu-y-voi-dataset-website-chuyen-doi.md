# Bài 12 — STTTv4.5: Các thông tin quan trọng cần chú ý với Dataset Website (chuyển đổi)

> Nguồn: `videos/Bài 12 STTTv4.5 – Các thông tin quan trọng cần chú ý với Dataset Website (chuyển đổi).mp4` (13:01). Transcript: `transcripts/bai-12.md`. Ảnh màn hình: `frames/bai-12/` (3 khung hình sơ đồ Lark).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **Meta** (Conversions API, Events Manager), **lấy tài liệu Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 09](bai-09-chuan-hoa-thong-tin-tu-ladipage-danh-cho-chay-chuyen-doi.md)/[Bài 10](bai-10-chuan-hoa-thong-tin-cho-webcake-danh-cho-chay-chuyen-doi.md) (thu fbc/fbp/user agent/IP từ landing), [Bài 11](bai-11-cac-thong-tin-quan-trong-can-chu-y-voi-dataset-messenger-tin-nhan.md) (bản Messenger của bài này).

## 1. Tóm tắt

- Cùng một dataset dùng được cho cả Messenger và Website, nhưng **nguồn dữ liệu khác hẳn nhau**; Meta "chỉ gom lại cho gọn" — dữ liệu Messenger chỉ dùng cho Messenger, Website chỉ cho Website [00:12–00:44].
- **Data đến từ chuyển đổi** gồm: name/email/phone; địa chỉ (city, country, zipcode); `external_id`; **thông tin ẩn** (IP, User_agent, fbc, fbp); **quảng cáo** (Camp ID, Ads ID, AD ID) [00:47–09:07].
- Thứ tự ưu tiên theo giảng viên (chú thích trên sơ đồ): **`fbc > fbp -> email/phone`** [07:14–07:36].
- **fbc không fake được** → khi đẩy **data cũ** thì **bỏ fbc**, giữ fbp và các thông tin còn lại; điểm chất lượng giảm từ ~9.3 xuống ~8.7 "vẫn ok" [07:40–08:00, 10:01–12:34].
- Muốn "chuyển" khách cũ sang một quảng cáo khác thì cập nhật Camp ID/Ads ID/AD ID — cùng nguyên tắc "khách cũ mua lại" như Bài 11 [09:07–09:59].
- ⚠ Đối chiếu Meta: sự kiện website cũng chỉ nhận trong **7 ngày** (`event_time`), cũ hơn thì **cả request lỗi** — "data cũ" thực tế chỉ gửi được trong khung này.

## 2. Sơ đồ (Lark, frame 001 và 003; chép nguyên văn nhãn)

```mermaid
flowchart LR
  D["Data đến từ chuyển đổi"] --> N["name, email, phone"]
  D --> A["địa chỉ: city, country, zipcode"]
  D --> E["external_id"]
  D --> H["Thông tin ẩn"]
  H --> IP["IP → location"]
  H --> UA["User_agent → thông tin thiết bị"]
  H --> FBC["fbc (8)"]
  H --> FBP["fbp (10)"]
  D --> Q["Quảng cáo: Camp ID, Ads ID, AD ID"]
  NEW["Data mới"] -->|"dataset"| ALL["All"]
  OLD["Data cũ"] -->|"dataset"| NOFBC["bỏ fbc"]
```

Nhánh chi tiết fbc/fbp trên sơ đồ (frame 001, nguyên văn):

- **fbc** → "user click vào liên kết" → "user bấm quảng cáo -> có fbclid" → **"Không fake được"**; lợi ích: "xác định user click vào quảng cáo" (vào lúc nào, từ quảng cáo nào), "nội dung quảng cáo -> hành vi click -> hành vi sau click -> chuyển đổi".
- **fbp** → "phiên của thiết bị, user vào site": "đại diện cho thiết bị", "được tạo ra từ cookie user (pixel)", "phải đúng trình duyệt gốc", **"có thể dùng fbp cũ"**; lợi ích: "Ghép phiên chuẩn xác hơn", "Attribution chuẩn hơn", "Remarketing độ chính xác cao hơn", "Machine learning".
- Chú thích góc phải: `fbc > fbp -> email/phone`.
- Frame 003: số **8** cạnh fbc (bị gạch) và **10** cạnh fbp ⚠ — có lẽ là mức độ ưu tiên/điểm cho data cũ (bỏ fbc) [INFERENCE].

## 3. Thông tin cơ bản [00:47–02:40]

- **Tên** (First Name, Last Name), **email**, không có email thì **số điện thoại** — "thông tin cơ bản bắt buộc"; thông tin đơn/sản phẩm có nữa nhưng không đưa vào sơ đồ [00:51–01:13].
- **Địa chỉ** (nhận hàng hoặc hiện tại): **city**, **country** (dataset chuyển đổi dùng toàn cầu, đơn ở nước nào ghi nước đó), **zipcode** (mã bưu điện) để tracking chính xác địa chỉ [01:13–01:49].
- **external_id**: ID do hệ thống tạo để định danh **một khách hàng duy nhất** — "gần như căn cước công dân"; thường lấy **email hoặc số điện thoại đã mã hóa** [01:49–02:40].

## 4. Thông tin ẩn [02:40–07:14]

- Theo giảng viên: nhà quảng cáo ở Việt Nam thường bỏ qua, nhưng dataset "lại rất cần" [02:40–02:57].
- **IP** của thiết bị khi bấm quảng cáo, mở landing và điền form → chứa **location** (vị trí, nhà mạng, zip code) [02:57–03:26].
- **User agent**: chuỗi dài mô tả thiết bị [03:28–03:38].
- **fbc** [03:38–05:37]:
  - Chỉ có khi **user click vào quảng cáo** và mở website/landing → có **fbclid** (đoạn dài sau liên kết) do Facebook tạo — **"không thể fake được"**.
  - Lợi ích: biết user click quảng cáo nào, lúc nào; theo dõi đường đi nội dung quảng cáo → click → hành vi sau click → chuyển đổi (phễu bình thường: xem → đọc → click → mở landing → điền thông tin → chốt đơn).
  - Theo giảng viên: **fbc quan trọng nhất**, rồi fbp, rồi các thông tin sau.
- **fbp** [05:40–07:10]:
  - Đại diện **phiên thiết bị** khi user vào website/landing; tạo từ **cookie** khi site **đã gắn Pixel** — chưa gắn Pixel thì không tạo được.
  - Phải đúng **trình duyệt gốc**; "fake thì fake được nếu biết cách nhưng hạn chế".
  - **Có thể dùng fbp cũ**; theo giảng viên, Meta nói dùng fbp cũ thế nào cũng được "miễn cùng một phiên" (cùng cookie tạo ra) để mapping dữ liệu [06:36–06:59] (⚠ transcript nói "FPC cũ" ở 06:46 nhưng sơ đồ ghi "có thể dùng fbp cũ").
  - Lợi ích (giống fbc): ghép phiên chuẩn hơn, attribution chuẩn hơn, retargeting chính xác hơn, machine learning cho quảng cáo Facebook học [06:59–07:14].

## 5. Ưu tiên và đẩy data cũ [07:14–08:43]

- Trên "bàn cân": **fbc ưu tiên hơn fbp**, fbp ưu tiên hơn email/phone [07:14–07:36].
- Vì fbc không fake được → đẩy **dữ liệu cũ** lên dataset thì dùng **fbp + các thông tin còn lại**, **không dùng fbc** [07:40–07:59].
- Lần đẩy đầu (khách mua lần đầu): fbc và fbp đi cùng bộ. Khách **mua lại lần 2** mà vẫn đẩy fbp đó lên thì Facebook vẫn map được khách đến từ quảng cáo nào [08:03–08:43].

## 6. Thông tin quảng cáo [08:43–09:59]

- Sự kiện chuyển đổi cũng có thể mang **Campaign ID, Adset ID, AD ID** [08:45–09:07].
- Muốn đẩy data cũ và "**training** cho một quảng cáo khác" thì cập nhật các ID này — cùng nguyên tắc Bài 11: khách mua từ quảng cáo A, một tháng sau mua lại "từ quảng cáo B" dù không bấm vào quảng cáo, chỉ là biết sản phẩm qua quảng cáo đó [09:10–09:51].
- Cả hai (fbp cũ và ID quảng cáo) đều đẩy được [09:51–09:59].

## 7. Lưu ý "cực kỳ quan trọng" [10:01–12:46]

- Khi đẩy **data cũ**, **đừng dùng fbc**. Theo giảng viên, nhiều bên ngoài đẩy và **fake** cả những dữ liệu Facebook tạo ra → **không matching được** với nhau, vì các thông tin này đều sinh ra cùng lúc khi user click/thao tác với quảng cáo; fake một trường là các trường còn lại không khớp. Nhiều người đẩy data cũ bị báo **điểm thấp** "đều có lý do" [10:01–11:08].
- Giảng viên nói đã tìm hiểu Dataset/Pixel từ 2020; nội dung này kỹ hơn STTTv4 [11:10–11:39].
- Ghi nhớ (frame 003): **Data mới → dataset → All** (đẩy tất cả); **Data cũ → dataset → bỏ fbc**. Đẩy đủ dữ liệu được khoảng **9.3/10**; bỏ fbc còn khoảng **8.7** — "dữ liệu vẫn ok" [11:46–12:34].

## 8. Đối chiếu tài liệu chính thức Meta (chuẩn)

| Điểm trong bài | Tài liệu chính thức Meta | Kết luận |
|---|---|---|
| Một dataset chứa cả nguồn Messenger và Website, dữ liệu mỗi nguồn riêng | Conversions API hỗ trợ web, app, offline, business messaging qua cùng dataset; mỗi sự kiện khai `action_source` riêng | **Khớp** |
| Tên, email, phone, city, country, zipcode | Customer information parameters: `fn`, `ln`, `em`, `ph`, `ct`, `country`, `zp` — đều **phải băm SHA-256** sau chuẩn hóa | **Khớp**; bổ sung: bắt buộc băm |
| external_id = ID duy nhất, thường email/SĐT mã hóa | `external_id`: "Any unique ID from the advertiser, such as loyalty membership IDs, user IDs, and external cookie IDs"; **khuyến nghị băm**; phải cùng định dạng giữa các kênh | **Khớp** về ý; Meta gợi ý ID nội bộ (user ID, mã thành viên) chứ không riêng email/SĐT |
| fbc chỉ có khi click quảng cáo (fbclid), "không fake được" | fbc dạng `fb.1.creationTime.<fbclid>`; nếu không có cookie `_fbc` vẫn có thể **tự dựng fbc từ tham số `fbclid`** trên URL; ClickID phân biệt hoa thường, không được sửa | **Khớp một phần**: chuỗi fbc *có thể* tự dựng hợp lệ từ fbclid; cái không giả được là **giá trị fbclid** do Meta sinh |
| fbp từ cookie Pixel, chưa gắn Pixel thì không có | `_fbp` do Meta Pixel đặt trên domain, hạn **90 ngày** | **Khớp**; bổ sung hạn 90 ngày ⇒ "fbp cũ" cũng chỉ là cookie trong thời hạn [INFERENCE] |
| Ưu tiên `fbc > fbp -> email/phone` | Meta không công bố thứ hạng cố định; EMQ đánh giá tổng hợp các khóa khớp | ⚠ Thứ tự ưu tiên là **quan điểm giảng viên** |
| Đẩy "data cũ" (khách mua lần trước) lên dataset | `event_time` sớm hơn lúc gửi **tối đa 7 ngày**; có sự kiện cũ hơn 7 ngày thì **Meta trả lỗi cho cả request** | ⚠ **Lệch**: data cũ hơn 7 ngày không gửi được nếu ghi đúng thời gian thật |
| Đổi Camp/Ads/AD ID để training quảng cáo khác | Best practices: bạn cam kết `action_source` **chính xác trong phạm vi hiểu biết**; dữ liệu theo **Meta Business Tools Terms** | ⚠ **Lệch**: gán sự kiện cho quảng cáo khách không tương tác là dữ liệu phân bổ không đúng thực tế (như Bài 11) |
| Điểm 9.3 vs 8.7 trên thang 10 | Event Match Quality là điểm **trên thang 10** trong Events Manager | **Khớp** thang điểm; con số là ví dụ của giảng viên |

Nguồn: [Meta — Customer information parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/customer-information-parameters); [Meta — fbp and fbc](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/fbp-and-fbc); [Meta — Server event parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event); [Meta — Conversions API Best Practices](https://developers.facebook.com/documentation/ads-commerce/conversions-api/best-practices); [Meta — Dataset Quality API (EMQ out of 10)](https://developers.facebook.com/documentation/ads-commerce/conversions-api/dataset-quality-api); [Meta Help — Event match quality](https://www.facebook.com/business/help/765081237991954); [Meta Business Tools Terms](https://www.facebook.com/legal/businesstech).

## 9. Nội dung xác nhận hoặc bổ sung từ màn hình

- Toàn bộ nhánh chi tiết fbc/fbp, chú thích `fbc > fbp -> email/phone`, số 8/10 và khối "Data mới/Data cũ" chỉ có trên màn hình (mục 2).
- Frame 002 (09:56) cuộn lên sơ đồ Bài 11, có thêm nhánh **"mapping"** từ UID → **Dataset** (Mess ID A/B/C đổ vào Dataset).
- Không có thông tin nhạy cảm trên màn hình. Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 10. Điểm đã xác minh / cần xem lại

- ASR: "FPC/FBP/FPP" = fbc/fbp; "user angle" = user agent; "Bêta/Betan" = Meta; "asset ID" = adset ID; "ID ID" = AD ID; "số an toàn/sở thoại" = số điện thoại; "AdWords" ⚠ = dataset/Events Manager; "Merchandising" ⚠ = machine learning; "chênh in" = training.
- ⚠ [06:46] "dùng cái FPC cũ" — theo sơ đồ là fbp cũ.
- ⚠ [07:22] transcript "FBP sẽ ưu tiên hơn FBP" — theo sơ đồ là fbc ưu tiên hơn fbp.
- ⚠ Lời "đội Meta nói dùng fbp cũ thế nào cũng được" — không có nguồn.
