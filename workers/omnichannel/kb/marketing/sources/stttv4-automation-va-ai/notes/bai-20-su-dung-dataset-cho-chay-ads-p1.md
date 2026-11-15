# Bài 07 — Super Ads: Sử dụng dataset cho chạy ads (Phần 1)

> STTTv4 bài 20 dùng **cùng video** với Super Ads v1 Bài 7 (mã video Bunny `6392491d-c7fb-40f8-95b9-6c409b3115dc`). Nội dung dưới đây chép từ [ghi chú Super Ads](../../super-ads-v1/notes/bai-07-su-dung-dataset-cho-chay-ads-p1.md); timestamp giữ nguyên.

> Nguồn: `Bài 7 Super Ads – Sử dụng dataset cho chạy ads P1.mp4` (13:00). Transcript: `transcripts/bai-20.md`. Ảnh màn hình: `frames/bai-20/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Meta:** = đối chiếu tài liệu chính thức của Meta. Khi lời giảng/slide khác tài liệu Meta, **lấy Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.

## 1. Tóm tắt

- Bài trả lời: dùng dataset khi chạy quảng cáo trên page đang có hoặc page mới như thế nào cho hiệu quả [00:03–00:21].
- **Chạy quảng cáo là quá trình phản hồi 2 chiều** giữa quảng cáo và nhà bán: phải báo lại cho quảng cáo trong số người nó tìm được, ai thực sự mua, để hệ thống "máy học" tự điều chỉnh và phân phối tới người giống người mua [04:00–05:43].
- Chạy **chuyển đổi** (form để lại số điện thoại): sự kiện chỉ là **hoàn tất đăng ký**; chỉ khách sale chốt được mới cập nhật thành **mua hàng** [05:49–06:41].
- Chạy **mess**: phần mềm quản lý chat/đơn/chatbot liên kết với dataset (tự cài đặt); chạy tối đa hoá tin nhắn hay tối đa hoá lượt mua thì dữ liệu đều tự cập nhật; dataset trong mess hiện chỉ đo lường **mua hàng (Purchase)** [06:41–08:44].
- Lỗi phổ biến làm "dataset không hiệu quả": cài sai, **đẩy số điện thoại thành mua hàng**, hoặc không cài dataset. **Dữ liệu dataset cần đúng 100 %** [08:44–10:29].
- Cách giảng viên làm: chỉ đẩy `Purchase` cho người **thực sự mua** (thanh toán trước/đặt cọc, hoặc COD nhận hàng thành công); COD chưa nhận hàng để ở mức **bắt đầu thanh toán** [10:29–12:25].

## 2. Sơ đồ (frame 002–006, 008)

### 2.1. Phễu thực tế và vòng phản hồi qua QLBH

```mermaid
flowchart LR
  DS[("Dataset")] --> ADS["Ads"]
  ADS -- "1.000 người" --> HT["Hiển thị"]
  HT -- "100 người nhắn tin" --> NC["Nhu cầu"]
  NC -- "10 người mua hàng" --> MH["Mua hàng"]
  MH -- "CS/sale" --> LD["Lên đơn"] --> QLBH["QLBH"] --> DS
  ADS -.->|"tối ưu hóa lượt mua hàng"| MH
```

Ghi chú: trên bảng, các nhãn "1.000 người", "100 người nhắn tin", "10 người mua hàng" đặt phía trên các ô Hiển thị, Nhu cầu, Mua hàng. "QLBH" = phần mềm quản lý bán hàng.

### 2.2. Luồng chạy mess

```mermaid
flowchart LR
  ADS["Ads"] --> MP["Mess Page"] --> QL["QL chat / QL đơn /<br/>Chatbot"]
  QL -- "tự cài đặt" --> DSM[("Dataset<br/>(mua hàng)")] --> OK["đúng 100%"]
  DSM -- "định hình phân phối" --> ADS
```

## 3. Mô hình cơ bản: hiển thị → nhu cầu → mua → lên đơn [00:32–03:41]

- Quảng cáo hiển thị tới đối tượng dựa trên **target**, **nội dung**, **đối tượng của page** [01:20–01:37].
- Ví dụ minh hoạ (số cho dễ hiểu): hiển thị **1.000 người** → **100 người** có nhu cầu (nhắn tin) → **10 người** mua hàng. Thực tế nhắn tin thường chỉ khoảng 12 người ⚠ [01:38–02:17].
- Khi có người mua: **CS** (customer service — đội chăm sóc khách hàng, ở đơn vị hoạt động chính quy) hoặc **sale** (ở đơn vị bán online thuần) **lên đơn**, thường trên **phần mềm quản lý bán hàng** [02:17–03:02].
- Ngành đặc thù (thẩm mỹ, spa…) nhiều quy trình sale/chốt khác nhau: xin số điện thoại rồi ghi vào file sheet quản lý — giảng viên sẽ nói sau, hoặc học viên liên hệ để được hướng dẫn riêng [03:06–03:34].

## 4. Chạy quảng cáo là phản hồi 2 chiều [03:41–05:43]

- Phần mềm quản lý bán hàng **sync thẳng với dataset**; dataset cập nhật cho quảng cáo [03:41–03:53].
- Cập nhật gồm: (1) **số liệu** cho trình quản lý quảng cáo; (2) **phản hồi** để hệ thống tối ưu [03:56–04:14].
- Phải phản hồi cho quảng cáo: "trong 1.000 người mày hiển thị, có 100 người nhắn tin, chỉ 10 người mua" → để quảng cáo **đo lường** và **tự điều chỉnh** ("máy học") [04:17–04:56].
- Dataset giúp **định hướng** quảng cáo tiếp cận đối tượng **giống người mua hàng**; chạy **tối ưu hoá lượt mua hàng** thì hệ thống **định hình phân phối** tới người giống người mua. Áp dụng cho cả **mess** và **chuyển đổi** [04:56–05:49].
- **Meta:** sự kiện gửi lên dataset được dùng cho **đo lường, báo cáo và tối ưu** quảng cáo — khớp ý "phản hồi 2 chiều". Nguồn: [Meta — Conversions API](https://developers.facebook.com/documentation/ads-commerce/conversions-api).

## 5. Chạy chuyển đổi: đúng sự kiện cho đúng hành động [05:49–06:41]

- Chạy chuyển đổi thì **chọn thẳng dataset** khi tạo quảng cáo [05:49–05:58].
- Quảng cáo cho khách **điền số điện thoại, chọn sản phẩm** trên form: để sự kiện ở mức **hoàn tất đăng ký** — vì người để lại số chưa chắc đã chốt; 10 người để lại số có 7–8 người mua là cao lắm, có khi chỉ 1–2 người [05:58–06:27].
- Khách nào **sale chốt được** thì mới cập nhật lên thành **mua hàng** — để dữ liệu dataset đúng [06:31–06:41].
- **Meta (chuẩn) — định nghĩa sự kiện chuẩn của Pixel:**
  - `CompleteRegistration`: khi hoàn tất một form đăng ký (người dùng gửi form đăng ký/subscription).
  - `Lead`: khi hoàn tất đăng ký thông tin (sign up).
  - `InitiateCheckout`: khi người dùng **bắt đầu** luồng thanh toán, trước khi hoàn tất.
  - `Purchase`: khi **mua hàng được thực hiện** hoặc **hoàn tất luồng thanh toán**.
  - Form để lại số điện thoại có thể gắn `Lead` hoặc `CompleteRegistration`; điểm cốt lõi khớp với giảng viên: **không gắn `Purchase`** khi khách chỉ mới để lại thông tin. Nguồn: [Meta — Pixel standard events reference](https://developers.facebook.com/documentation/meta-pixel/reference).

## 6. Chạy mess: liên kết dataset qua phần mềm quản lý chat [06:41–08:44]

- Dùng phần mềm **quản lý chat / quản lý đơn / chatbot** — ví dụ Pancake, Botcake ⚠, Admark ⚠, Haravan, Sapo ⚠ ("tóm lại là bất kỳ phần mềm quản lý chat nào") [06:47–07:16].
- Qua các đơn vị này, page **mặc định được liên kết với một dataset**; việc liên kết phải **tự cài đặt** — không biết thì nhờ nền tảng đang dùng hỗ trợ [07:19–07:44].
- Cài xong, chạy quảng cáo tin nhắn với **tối đa hoá số lượng tin nhắn** hoặc **tối đa hoá lượt mua** thì dữ liệu **tự động cập nhật** lên dataset; **không cần chọn gì thêm** khi chạy ("chạy thuần") [07:46–08:22].
- Hiện tại dataset trong mess **chỉ đo lường mua hàng (Purchase)**: chạy ads mess tối đa hoá lượt mua thì có dữ liệu mua để đo lường, chạy lâu càng tối ưu [08:24–08:44].
- **Meta (chuẩn):**
  - Conversions API cho nhắn tin hỗ trợ nhiều sự kiện: `Purchase`, `LeadSubmitted`, `InitiateCheckout`, `AddToCart`, `ViewContent`, `OrderCreated`, `OrderShipped`, `OrderDelivered`, `OrderCanceled`, `OrderReturned`, `CartAbandoned`, `QualifiedLead`, `RatingProvided`, `ReviewProvided`.
  - Về **tối ưu quảng cáo**: Conversions API cho nhắn tin mở **tối ưu theo lượt mua (purchase optimization)** cho quảng cáo click-to-Messenger và click-to-WhatsApp; **chưa** áp dụng cho quảng cáo click-to-Instagram (Instagram chỉ tối ưu theo số cuộc trò chuyện). Vậy "chỉ đo lường mua hàng" đúng ở khía cạnh **tối ưu**, còn **đo lường** thì nhiều sự kiện hơn.
  - Sự kiện nhắn tin **chỉ được đại diện cho tương tác xảy ra trong luồng chat**; chuyển đổi xảy ra ở kênh khác (website, app) phải gửi bằng Conversions API của kênh đó.
  - Nguồn: [Meta — Conversions API for Business Messaging (FAQ)](https://developers.facebook.com/documentation/ads-commerce/conversions-api/business-messaging).

## 7. Vì sao nhiều người cho rằng dataset không hiệu quả [08:44–10:29]

- Nguyên nhân phần lớn: **cài dataset không đúng** [08:50–08:55].
- Lười phân loại: khách **để lại số điện thoại** cũng **đẩy luôn lên là mua hàng** → tỷ lệ sai rất nhiều. Để lại số điện thoại chỉ là một **contact / submit form**, chưa phải đơn hàng [08:58–09:17].
- **Dữ liệu trên dataset cần đúng 100 %** vì đó là data của chính mình; đẩy số điện thoại thành mua hàng là sai từ gốc — "sai một ly đi một dặm"; vẫn chạy tối ưu lượt mua thì quảng cáo **định hình phân phối sai** [09:19–09:57].
- Trường hợp khác: đã lên đơn trên phần mềm quản lý bán hàng nhưng **không cài dataset** → không có dữ liệu lên dataset → quảng cáo không được định hình, chạy như bình thường, rồi đổ lỗi cho dataset [09:59–10:22].
- Phải **kiểm tra bước cài đặt** đã đúng chưa [10:23–10:29].
- **Meta:** khớp định nghĩa — `Purchase` là khi mua hàng được thực hiện/hoàn tất thanh toán, không phải khi để lại thông tin (mục 5).

## 8. Cách giảng viên phân loại sự kiện trên website [10:29–12:25]

| Tình huống khách | Sự kiện giảng viên đẩy |
|---|---|
| **Thanh toán trước** (QR code chuyển khoản, Visa, quẹt thẻ…) | **Mua hàng (Purchase)** [10:42–11:01] |
| Điền thông tin để đặt hàng, **COD**, chưa nhận hàng | **Bắt đầu thanh toán** (event thanh toán trong dataset); sale vẫn phải làm việc lại với khách [11:01–11:52] |
| COD **nhận hàng thành công** | Upload **mua hàng** — vì COD có tỷ lệ hoàn/huỷ [11:52–12:01] |
| **Đã đặt cọc** | **Purchase** [12:01–12:08] |

- Chỉ **người mua thực sự** mới được upload là sự kiện mua hàng; làm càng chuẩn, chạy càng "mượt". Giảng viên dùng mẹo này lâu rồi ("từ thời build công ty đến năm 2009" ⚠ — có thể là 2019) [12:08–12:37].
- **Meta (chuẩn):**
  - Cách tách `InitiateCheckout` (bắt đầu thanh toán) và `Purchase` (mua hoàn tất) **khớp định nghĩa** sự kiện chuẩn của Meta (mục 5).
  - Với COD gửi `Purchase` **khi giao thành công**: `event_time` phải là thời điểm sự kiện mua hàng được ghi nhận, và **không quá 7 ngày** trước lúc gửi qua Conversions API — đơn giao lâu hơn hoặc gửi trễ quá 7 ngày sẽ bị từ chối (xem Bài 05, mục 5). Nguồn: [Meta — Server event parameters (`event_time`)](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event).

## 9. Ảnh Trình quản lý sự kiện (frame 007, 008)

Giảng viên dán ảnh chụp chi tiết sự kiện **"Bắt đầu thanh toán"** (Hoạt động) trong Trình quản lý sự kiện của Meta, kỳ 17/08/2024 – 13/09/2024 [11:27–12:59]:

| Chỉ số trên ảnh | Giá trị |
|---|---|
| Tổng số sự kiện nhận được trên trình duyệt | 628 |
| Tổng số sự kiện nhận được trên máy chủ | 929 |
| Tỷ lệ sự kiện phù hợp (Mới) | Đạt mức tốt nhất |
| Chất lượng so khớp sự kiện | 8.4/10 |
| Bỏ trùng lặp sự kiện | Đạt mức tốt nhất |
| Độ mới của dữ liệu | Hàng giờ |

- Chú thích trên ảnh: sự kiện mới có thể sau **tối đa 20 phút** mới hiển thị.
- **Meta:** "Chất lượng so khớp sự kiện" là **Event Match Quality (EMQ)**, thang điểm 10, cho biết thông tin khách hàng trong sự kiện máy chủ khớp với tài khoản Meta hiệu quả đến đâu. Nguồn: [Meta — Conversions API Best Practices](https://developers.facebook.com/documentation/ads-commerce/conversions-api/best-practices).

## 10. Nội dung xác nhận hoặc bổ sung từ màn hình

- Toàn bộ nhãn sơ đồ (mục 2): "1.000 người", "100 người nhắn tin", "10 người mua hàng", "CS/sale", "Lên đơn", "QLBH", "tối ưu hóa lượt mua hàng", "Mess Page", "QL chat / QL đơn / Chatbot", "tự cài đặt", "Dataset (mua hàng)", "đúng 100%", "định hình phân phối".
- Ảnh Trình quản lý sự kiện (mục 9) — chỉ có trên màn hình.
- Frame 001: mở đầu bằng sơ đồ "Sử dụng dataset sao cho hiệu quả" của Bài 06.
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 11. Điểm đã xác minh / cần xem lại

- "PAPE" [00:03] = page; "Tết" [06:48] = page; "mét" = mess; "AdMess" [08:39] = ads mess.
- "Vĩnh An" [01:38] ⚠ — nhiễu, không rõ.
- "SEO", "xeo" [02:45; 03:31; 06:35] = sale.
- "pancake, podcast, admark, harvan, suppo" [07:09–07:13] ⚠ — đoán là Pancake, Botcake, Admark(?), Haravan, Sapo; cần xác nhận.
- "đèn tảng" = nền tảng; "đa xét", "đá đá xét" = dataset.
- "đến năm 2009" [12:25] ⚠ — nhiều khả năng nghe nhầm năm.
- "thực tế nó sẽ không được thế này… tầm 12 người" [01:58–02:07] ⚠ — câu nhiễu, không chắc con số.
