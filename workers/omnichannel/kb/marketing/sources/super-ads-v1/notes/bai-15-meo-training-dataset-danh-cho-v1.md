# Bài 15 — Super Ads: Mẹo training dataset dành cho V1

> Nguồn: `Bài 15 Super Ads – Mẹo training dataset dành cho v1.mp4` (12:06). Transcript: `transcripts/bai-15.md`. Ảnh màn hình: `frames/bai-15/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Meta:** = đối chiếu tài liệu chính thức của Meta. Khi lời giảng/slide khác tài liệu Meta, **lấy Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.

## 1. Tóm tắt

- Chủ đề: **"Training Dataset từ data khách hàng cũ"** — tận dụng data khách cũ để quảng cáo hiệu quả nhất [00:03–00:37].
- **Cách phổ thông (ai cũng biết):** upload thẳng data cũ lên dataset qua cổng **web**; lưu ý **upload giãn theo thời gian**, đừng up một lượt [00:39–02:43].
- **Cách ít người biết:** cũng upload giãn theo thời gian nhưng qua cổng **Business_Messaging**; hoặc **mỗi ngày cắt một ít** (vài chục đến trăm data) để **làm mới dataset** khi quảng cáo kém hiệu quả [02:43–04:36].
- **Mẹo chính của giảng viên:** cho **khách hàng cũ tương tác lại với page** (nhắn tin lấy tài liệu, game dành cho khách cũ, kích hoạt bảo hành…), xác minh là khách thật rồi **bắn sự kiện lên dataset như một lượt mua** [04:36–08:34; 10:12–11:56].
- Không tương tác lại được với khách thì chỉ còn **bắn tay từ từ**; giảng viên **không khuyến khích** vì ảnh hưởng chỉ số campaign, có thể bị báo [08:34–10:08].
- **Meta (chuẩn):** gửi sự kiện **`Purchase`** cho hành động **không phải mua hàng** (lấy tài liệu, xác minh thành viên, chơi game, kích hoạt bảo hành) là **khai sai sự kiện** — xem mục 7.

## 2. Sơ đồ "Training Dataset từ data khách hàng cũ" (frame 004–007, 012–013, 021)

### 2.1. Có phổ thông ai cũng biết

```mermaid
flowchart LR
  DC["Data cũ"] -->|"up thẳng"| DS["Dataset"]
  DS -->|"lưu ý"| GT["up giải theo thời gian"]
  DS --> WEB["Web"]
```

### 2.2. Cách ít người biết

```mermaid
flowchart LR
  DC["Data cũ"] -->|"up thẳng"| DS["Dataset"]
  DS -->|"lưu ý"| GT["up giải theo thời gian"]
  DS --> BM["Bussiness_Messaging"]
  DC2["Data cũ"] --> TT["Tương tác với page"] --> DS2["Dataset"]
  TT --> BR["Brand có khả năng tương tác lại với khách hàng"]
```

Ghi chú: chữ trên bảng viết "up giải theo thời gian" (= rải theo thời gian) và "Bussiness_Messaging" — chép nguyên văn.

## 3. Cách phổ thông: upload thẳng lên dataset [00:39–02:43]

- Có data cũ (1.000, 10.000, 20.000 khách…) thì upload thẳng lên dataset trong 1–2 ngày là xong; dataset có rất nhiều "lượt mua hàng" [00:39–01:19].
- Cách chạy dataset sau đó: xem lại **Bài 07** [01:19–01:37].
- Theo giảng viên: up **liên tục, số lượng lớn trong một khoảng thời gian** thì dataset "không ổn lắm" → phải **up rải theo thời gian**, đừng up một lô [01:58–02:40].

## 4. Cách ít người biết [02:43–04:36]

- Cũng up data cũ rải theo thời gian nhưng qua cổng **mess (business_messaging)** — khác hoàn toàn cổng web; theo giảng viên ở Việt Nam ngoài partner chỉ có giảng viên làm được [02:43–03:55].
- **Mỗi ngày cắt một ít**: ngày đầu up vài chục đến trăm data khách cũ thành lượt mua, ngày sau up tiếp từ từ [03:55–04:20].
- Dùng khi quảng cáo **cảm thấy không hiệu quả** để **làm mới dữ liệu dataset** [04:20–04:36].

## 5. Mẹo chính: cho khách cũ tương tác lại với page [04:36–08:34; 10:12–11:56]

### 5.1. Ví dụ page của giảng viên [04:36–05:23; 10:12–11:16] (frame 016–020)
- Page giảng viên chạy nhiều bài; giảng viên hay **dẫn học viên vào page để lấy tài liệu**; khi học viên lấy tài liệu, giảng viên **up hành vi đó lên dataset thành một lượt mua** [04:36–05:04].
- Theo giảng viên: 3–4 ngày, 1 tuần sau, kết quả quảng cáo **tốt hơn những ngày trước khá nhiều**; dạo gần đây dùng cách này nhiều [05:04–05:19].
- Demo trên **Smax → Bot-Auto → Thư viện block** (frame 016–020):
  - Kịch bản **"Check-member-STTTv4"**: Messenger Text, Messenger User Input, JsonAPI, Go to Block → **"STTTv4-member"**.
  - Block **"STTTv4-member"**: Set Attributes, Messenger Text, **Messenger CAPI**, JsonAPI, Messenger Text ("Tải file PDF tại đây nhé bạn…").
  - Cấu hình **Messenger CAPI** (frame 019): **Event Name: Purchase**, **Currency: VND**, **Content Type: product**, **Value in money** (một số tiền); JsonAPI **POST** tới webhook n8n của giảng viên (URL không chép).
  - Học viên STTTv4 vào mess nhập thông tin membership để nhận **mindmap** → giảng viên bắn sự kiện lên; dùng **Smax** cho tiện; dữ liệu có cả trên mess và web nên dataset "rất kỹ" [10:28–11:16].

### 5.2. Áp dụng rộng hơn [05:23–06:39]
- Áp dụng khi bạn **làm tốt cho khách hàng** (như page giảng viên cho tài liệu) [05:30–05:45].
- Bán hàng có **group/cộng đồng cho người đã mua**: khi quảng cáo "hơi tù" thì làm **game chỉ dành cho khách cũ** — khách vào **bot**, **điền mã đơn hàng**, xác minh đúng đã mua thì **tặng quà**; hệ thống nhận diện khách thật và **bắn lên dataset**, dataset nhận biết là **"một lượt mua mới"** [05:45–06:31].
- Theo giảng viên: đây là cách có **dữ liệu thật** — kích thích khách vào page nhắn tin [06:31–06:39].

### 5.3. Với chạy chuyển đổi: hệ thống kích hoạt bảo hành [06:39–08:34] (frame 009–011)
- Ví dụ **Beecube** (máy chiếu; theo giảng viên từng gọi vốn trên Shark Tank ⚠) — giảng viên làm **hệ thống kích hoạt bảo hành** [06:45–07:34].
- Form **"Kích hoạt bảo hành"** trên beecube.vn (frame 010–011): Họ và Tên, Số điện thoại, Địa chỉ, Tỉnh/thành, Quận/huyện, Phường/xã, Sản phẩm, Số Serial; nút **"Kích hoạt"**. Ghi chú form: "Vui lòng điền đầy đủ các thông tin vào form dưới đây. Thông tin bạn cung cấp sẽ được hệ thống kích hoạt bảo hành điện tử cho sản phẩm của bạn".
- Cơ chế: trang **lấy FBP** (như bài trước); khách điền sản phẩm và mã → hệ thống **kiểm tra đơn hàng thật**; thật thì lấy thông tin **up lên dataset**; cách này còn **thu khách hàng từ sàn** (khách mua trên sàn) [07:39–08:18].
- Google Sheet "Super Ads v1 v2" (frame 014): cột thời gian, họ tên, sđt, địa chỉ, city, quận, phường, quốc gia, sản phẩm, fbp, fbc, user_agent, link landingpage, money.

### 5.4. Lời khuyên [11:16–11:56]
- Tối ưu **trải nghiệm khách hàng**, tìm cách **tiếp cận lại khách cũ**; mỗi lần ra sản phẩm mới hoặc khi quảng cáo kém, **kích hoạt lại khách đã mua** bằng cách cho họ **chủ động nhắn tin** đến page (ví dụ chương trình dành cho khách cũ) rồi bắn thông tin lên [11:16–11:46].
- Theo giảng viên: lên khoảng **vài trăm lượt mua** là quảng cáo chạy khác ngay [11:46–11:56].

## 6. Khi không tương tác lại được với khách [08:34–10:12]

- Chỉ còn cách **bắn tay, bắn từ từ** dùng **form** từ bài trước (frame 014–015): nhân bản form, thay các chỉ số, **hàm thời gian**, rồi gửi trạng thái lên [08:41–09:42].
- Giảng viên nói nguyên văn: "nếu… các bạn có thể **fake** được cái này"; nếu không thì dùng **những khách gần nhất**, ví dụ khách mua 2–3 lần [09:42–09:54].
- Cách này **ảnh hưởng chỉ số trên campaign**, có thể **bị báo**; giảng viên **không khuyến khích**, chỉ khuyến khích cách tương tác lại (mục 5) [09:54–10:08].

## 7. Meta (chuẩn)

| Điểm trong bài | Tài liệu Meta | Kết luận |
|---|---|---|
| Học viên **lấy tài liệu / xác minh membership** → bắn **`Purchase`** (Smax Messenger CAPI, Event Name: Purchase) | `Purchase` = **khi mua hàng được thực hiện hoặc hoàn tất thanh toán**; sự kiện nhắn tin hỗ trợ `LeadSubmitted`, `QualifiedLead`, `ViewContent`… | Nhận tài liệu là **lead/tương tác**, không phải mua. Gắn `Purchase` là **khai sai sự kiện**, làm lệch đo lường và tối ưu — trái chính nguyên tắc "dữ liệu đúng 100 %" ở Bài 07, Bài 12 |
| **Game cho khách cũ**: xác minh mã đơn → dataset nhận là **"một lượt mua mới"** | `event_time` = **thời điểm sự kiện thực sự xảy ra**; nhà quảng cáo cam kết dữ liệu chính xác | Đơn đã mua từ trước bị gửi lại như mua mới = **mua hàng không có thật tại thời điểm đó** |
| **Kích hoạt bảo hành** → up lượt mua | Như trên; với website, sự kiện cần `event_source_url`, `client_user_agent` thật | Kích hoạt bảo hành là hành động riêng; chỉ hợp lệ là `Purchase` nếu đúng thời điểm mua trong 7 ngày. Nên dùng **sự kiện tuỳ chỉnh** (ví dụ "KichHoatBaoHanh") |
| "Bắn tay… có thể **fake**", up data cũ rải theo thời gian | `event_time` sớm hơn lúc gửi tối đa **7 ngày**; request có sự kiện cũ hơn bị lỗi toàn bộ | Giãn cách không hợp thức hoá data cũ (xem Bài 05, Bài 08, Bài 13) |
| Cho khách cũ **chủ động nhắn page** | Khách nhắn mở **cửa sổ 24 giờ**; trong cửa sổ được gửi nội dung khuyến mãi | Khớp — cách tiếp cận lại qua mess là hợp lệ |

**Cách hợp chuẩn theo Meta để tận dụng khách cũ:**
- Gửi đúng loại sự kiện: `LeadSubmitted`/`QualifiedLead` (nhắn tin) hoặc **sự kiện tuỳ chỉnh** (tên tự đặt) cho nhận tài liệu, xác minh thành viên, kích hoạt bảo hành — `event_name` của Conversions API nhận **sự kiện chuẩn hoặc sự kiện tuỳ chỉnh**.
- Data khách cũ dùng tạo **Custom Audience từ danh sách khách hàng** (để retarget, loại trừ, hoặc làm nguồn tệp tương tự).
- Nguồn: [Meta — Pixel standard events reference (`Purchase`)](https://developers.facebook.com/documentation/meta-pixel/reference); [Meta — Conversions API for Business Messaging (danh sách sự kiện)](https://developers.facebook.com/documentation/ads-commerce/conversions-api/business-messaging); [Meta — Server event parameters (`event_name`, `event_time`, `action_source`)](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event); [Meta — Customer File Custom Audiences](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/custom-audiences); [Meta — Send a message (cửa sổ 24 giờ)](https://developers.facebook.com/documentation/business-messaging/messenger-platform/send-messages).
- Nhận định "vài trăm lượt mua thì quảng cáo chạy khác ngay", "3–4 ngày sau kết quả tốt hơn" là kinh nghiệm của giảng viên, Meta không công bố.

## 8. Nội dung xác nhận hoặc bổ sung từ màn hình

- Tiêu đề Lark **"Training Dataset từ data khách hàng cũ"**, các dòng "Có phổ thông ai cũng biết.", "Cách ít người biết" và toàn bộ sơ đồ (mục 2).
- Frame 002: danh sách bài trong khoá "2024 | Super Ads v1: Fb Ads + Dataset + Ads Funnel" (20/20 bài, 100 % hoàn thành), bài hiện tại "Bài 15: Super Ads – Mẹo training dataset dành cho v1".
- Cấu hình Smax Bot-Auto / Messenger CAPI (frame 016–020), form kích hoạt bảo hành Beecube (frame 009–011), Google Sheet (frame 014) — chỉ có trên màn hình. URL webhook trên màn hình không chép.
- Frame 008: trang Google trống (chuyển tab) — không có nội dung.
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 9. Điểm đã xác minh / cần xem lại

- "chênh in", "training" = training (huấn luyện) dataset.
- "áp giải", "up giải" = up rải (theo thời gian).
- "mét", "net" = mess; "Tết", "pet", "phép" = page.
- "Giáp đang chống con" [04:41] ⚠ — page giapducthang.com.
- "BQ", "đi kiêu", "bê đây" [06:52–07:34] = **Beecube** (theo màn hình beecube.vn); "gọi vốn trên sắc tanh… 8 tỷ" ⚠ — có thể là Shark Tank, con số không chắc; "anh Vũ… founder" ⚠.
- "FBA đi" [07:45] ⚠ — có thể là FBP.
- "HTTV4" [10:29] = STTTv4; "trách membership" = check membership; "mai mát" = mindmap; "mẹ cà phê" [10:56] ⚠ — có thể là "Messenger CAPI"; "em mắc" [10:58] = Smax.
- "răng rắn" [10:15] ⚠ — không rõ.
- Số tiền trong ô "Value in money" (frame 019) bị bôi chọn, không đọc chắc ⚠.
