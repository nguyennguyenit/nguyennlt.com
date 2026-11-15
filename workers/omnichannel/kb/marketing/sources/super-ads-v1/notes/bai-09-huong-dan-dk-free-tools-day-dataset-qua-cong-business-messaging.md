# Bài 09 — Super Ads: Hướng dẫn đăng ký FREE tool đẩy dataset qua cổng business_messaging

> Nguồn: `Bài 9 Super Ads – Hướng dẫn ĐK FREE tools đẩy dataset qua cổng business_messaging.mp4` (08:40). Transcript: `transcripts/bai-09.md`. Ảnh màn hình: `frames/bai-09/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Meta:** = đối chiếu tài liệu chính thức của Meta. Khi lời giảng/slide khác tài liệu Meta, **lấy Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.

## 1. Tóm tắt

- Giới thiệu tool của giảng viên đẩy **data cũ đã mua hàng trong Messenger** lên dataset qua cổng **`business_messaging`**; bài này chỉ hướng dẫn **đăng ký và kích hoạt**, cách sử dụng để video sau [00:03–00:24; 08:15–08:20].
- Theo giảng viên: tool trên thị trường chỉ đẩy qua cổng **website** (hoặc cửa hàng vật lý); muốn đẩy sự kiện trong mess phải qua **cổng của partner Facebook**; ngoài các partner, giảng viên tự nhận là **người duy nhất** làm được [00:24–01:36].
- Khoá học có **2 tool**: đẩy qua cổng website (Bài 08, có template) và đẩy qua cổng business_messaging (bài này) — chạy mess, chạy web hoặc cả hai thì chọn tool tương ứng [02:06–02:46].
- Đăng ký bằng **Telegram bot "Dataset_Messenger"**, rồi kích hoạt page qua **Messenger của page giapducthang.com**; học viên Super Ads V1/V2 được **1 page miễn phí**, page thêm **~500.000 đ/page, kích hoạt một lần dùng trọn đời** [03:12–08:13].

## 2. Nội dung trên tài liệu Lark (frame 004, chép nguyên văn)

**Tiêu đề:** "Đẩy data cũ đã mua hàng trong mess lên dataset theo cổng business_messaging"

> Hệ thống này dùng để đẩy data khách hàng cũ trong messenger lên dataset qua cổng business_messaging. Hiện tại trên thị trường chỉ mới có tool đẩy data cũ lên dataset qua cổng website. Tool đẩy qua cổng business_messaging hiện tại duy nhất bên mình hiện có trên thị trường.
>
> - business_messaging: có tác dụng để tối ưu hóa quảng cáo tin nhắn, hiển thị kết quả trên TKQC.
> - website: có tác dụng để tối ưu hóa quảng cáo chuyển đổi, hiển thị kết quả trên TKQC.
>
> Đặc biệt, tools đẩy qua cổng business_messaging này dùng tốt cho các đơn vị đang bán ở ĐNÁ (chạy quảng cáo tin nhắn ngoài lãnh thổ VN)
>
> Các bước đăng ký và kích hoạt tool
>
> Bước 1: Đăng ký tài khoản tại đây (tài khoản telegram)
> Bước 2: Kích hoạt page gắn với dataset tại đây

## 3. Hai cổng đẩy dữ liệu (theo giảng viên) [00:59–01:46]

| Cổng | Tác dụng (theo giảng viên) |
|---|---|
| `business_messaging` | Tối ưu quảng cáo **tin nhắn** |
| `website` | Tối ưu quảng cáo **chuyển đổi** |

- Tool qua cổng business_messaging dùng được **cho mọi quốc gia cho phép chạy mess**, không giới hạn Việt Nam [01:36–01:46].
- Cuối khoá giảng viên sẽ chia sẻ cơ chế **"training lại dataset"** khi thấy quảng cáo dạo gần đây không còn hiệu quả như trước [02:46–03:07].

**Meta (chuẩn):**
- Giá trị `action_source = business_messaging` theo Meta là **"chuyển đổi đến từ quảng cáo click-to-Messenger, Instagram hoặc WhatsApp"**; `website` là chuyển đổi trên website. Mọi giá trị `action_source` đều dùng được cho **đo lường, tạo tệp đối tượng và tối ưu**. Nguồn: [Meta — Server event parameters (`action_source`)](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event).
- Conversions API cho nhắn tin mở **tối ưu theo lượt mua** cho quảng cáo click-to-Messenger và click-to-WhatsApp (chưa áp dụng click-to-Instagram) — khớp ý "business_messaging để tối ưu quảng cáo tin nhắn".
- Conversions API cho nhắn tin được thiết kế cho **Business Messaging Partners** gửi dữ liệu của doanh nghiệp **mà họ có quyền**; partner cần quyền **`page_events`** (advanced access) và dataset gắn với page. Khớp ý "phải qua cổng partner".
- Sự kiện nhắn tin **chỉ được đại diện cho tương tác xảy ra trong luồng chat**; chuyển đổi ở kênh khác phải gửi bằng Conversions API của kênh đó.
- Nguồn: [Meta — Conversions API for Business Messaging](https://developers.facebook.com/documentation/ads-commerce/conversions-api/business-messaging).
- Giới hạn chung của Conversions API vẫn áp dụng cho "data cũ": `event_time` = **thời điểm sự kiện thực sự xảy ra**, sớm hơn lúc gửi **tối đa 7 ngày** — đơn mua trong mess cũ hơn 7 ngày không gửi được thành sự kiện (xem Bài 05, mục 5; Bài 08, mục 8). Nguồn: [Meta — Server event parameters (`event_time`)](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event).
- Nhận định "duy nhất trên thị trường" là của giảng viên, không kiểm chứng được qua tài liệu Meta.

## 4. Bước 1 — Đăng ký tài khoản qua Telegram [03:12–04:54] (frame 002–003)

- Cần **tài khoản Telegram**; chưa có thì tạo [03:25–03:43].
- Bấm link trong tài liệu → mở bot **Dataset_Messenger** (mô tả bot: "Đẩy data cũ mua hàng trong messenger lên dataset đầu tiên tại Việt Nam by: giapducthang.com | noti.edu.vn | noti.education") [03:46–04:20].
- Tool cấp cho học viên **Super Ads V1, Super Ads V2** và cả **STTTv4** [04:07–04:20].
- Vào **Menu → `/sign_up`** → bot báo **"Đăng ký tài khoản thành công!"** kèm **ID** và **KEY** tài khoản [04:20–04:38].
- **Bảo mật ID và KEY**; mỗi tài khoản có cặp riêng (giảng viên sẽ reset tài khoản demo) [04:31–04:54].

## 5. Bước 2 — Kích hoạt page gắn với dataset [04:54–07:03] (frame 005–011)

- Bấm link "tại đây" → mở **Messenger của page giapducthang.com**; chưa từng nhắn page thì bấm **"Bắt đầu"**, đã nhắn rồi thì nhắn trước một tin rồi bấm link [04:54–05:22].
- Page trả lời tự động (chữ trên màn hình): "Đây là hệ thống đăng ký page để đẩy dữ liệu khách hàng cũ lên dataset theo cổng business_messaging. Đây là cổng dành riêng cho học viên đăng ký khoá học Super Ads v1 và Super Ads v2." — "Chúng tôi sẽ gửi cho bạn một số thông tin dưới đây, hệ thống sẽ chờ nhập liệu trong vòng **2h**. Sau 2h, luồng sẽ bị hủy…" (frame 005).
- Lần lượt trả lời [05:22–06:57]:
  1. **ID tài khoản** (copy từ Telegram).
  2. **KEY tài khoản**.
  3. **ID đơn hàng Super Ads V1 hoặc Super Ads V2** (xem trong phần tài khoản khoá học; cần bảo mật).
  4. **ID page** muốn thêm vào hệ thống.
- Page báo **"Thêm page thành công."** kèm link bot `t.me/dataset_messenger_bot`; Telegram báo **"Page … được kích hoạt thành công!"** [06:44–07:03].
- **Bảo mật tất cả** các thông tin trên [06:15–06:27].

## 6. Các lệnh của bot Telegram [07:03–08:13] (frame 012–014)

| Lệnh | Chức năng (chữ trên màn hình) |
|---|---|
| `/sign_up` | đăng ký tài khoản trên hệ thống |
| `/account_info` | lấy thông tin tài khoản đã đăng ký (khi quên ID/KEY) |
| `/page_info` | lấy thông tin các page đã liên kết với tài khoản |
| `/add_page` | đăng ký page để đồng bộ dataset trong messenger |
| `/huongdan` ⚠ | hướng dẫn sử dụng tool (dòng bị che một phần) |

- **Mỗi học viên Super Ads V1/V2 được kích hoạt 1 page miễn phí** — chính là link kích hoạt qua Messenger ở bước 2 [07:39–08:00].
- Dùng **nhiều page hơn**: `/add_page` → "Đăng ký page mới liên kết với tài khoản của bạn để đồng bộ dataset trong messenger tại đây" → điền thông tin và thanh toán; **khoảng 500.000 đ/page, kích hoạt một lần, dùng trọn đời** [08:00–08:13].

## 7. Lưu ý

- Hướng dẫn sử dụng tool (đẩy dữ liệu) ở video sau [08:15–08:20].
- Bảo mật ID, KEY, ID đơn hàng khoá học [04:31–06:27].
- **Meta:** cho một tool bên ngoài gửi sự kiện lên dataset của page nghĩa là chia sẻ dữ liệu khách hàng với bên thứ ba; theo tài liệu Meta, partner chỉ được gửi dữ liệu mà doanh nghiệp đã cấp quyền, và doanh nghiệp tạo dataset phải chấp nhận **Meta Business Tools Terms**. Nguồn: [Meta — Conversions API for Business Messaging](https://developers.facebook.com/documentation/ads-commerce/conversions-api/business-messaging); [Meta — Datasets](https://developers.facebook.com/documentation/ads-commerce/ads-ai-connectors/ads-cli/datasets-and-catalogs).

## 8. Nội dung xác nhận hoặc bổ sung từ màn hình

- Toàn bộ đoạn mô tả trên Lark (mục 2), tin nhắn tự động của page (mục 5), danh sách lệnh bot (mục 6) — chữ trên màn hình.
- Mô tả bot Telegram "Dataset_Messenger" và link `t.me/dataset_messenger_bot` (frame 002, 010).
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 9. Điểm đã xác minh / cần xem lại

- "Minimessing", "Binance Messing", "Binimessing", "pin machine" [00:13–01:36] = **business_messaging**.
- "kênh ngắn" [00:03] = kênh nhắn tin; "Tết", "PES", "phép" = page; "ID PES" = ID page.
- "Sync up", "sinh áp" [04:25; 07:10] = `/sign_up`; "cao info" = `/account_info`; "pete for" = `/page_info`.
- "STT V1… Super S của V1 và Super S V2" [04:11–04:20] = **Super Ads V1, Super Ads V2**; "STT V4" = STTTv4.
- "con boss", "con bóp" = bot; "Super F1 V2" [07:46] = Super Ads V1/V2.
- "Miu hèn kế bẩn" [02:52] ⚠ — không rõ, ngữ cảnh là cơ chế "training lại dataset".
- Lệnh thứ 5 trong menu bot bị che (frame 012) ⚠ — đoán là `/huongdan`.
