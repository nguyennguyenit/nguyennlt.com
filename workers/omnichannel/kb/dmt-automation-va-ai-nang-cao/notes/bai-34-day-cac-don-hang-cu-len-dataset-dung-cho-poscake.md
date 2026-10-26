# Bài 34 — DMT: Đẩy các đơn hàng cũ lên dataset (dùng cho Poscake)

> Nguồn: `videos/Bài 34 DMT – Đẩy các đơn hàng cũ lên dataset (dùng cho poscake).mp4` (03:26). Transcript: `transcripts/bai-34.md`. Ảnh màn hình: `frames/bai-34/` (7 khung hình: sơ đồ tư duy khoá học, Messenger của page giảng viên, màn Đơn hàng Poscake).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **Meta** (Conversions API), **lấy tài liệu Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên. Cổng kích hoạt API là công cụ riêng của khoá — không có tài liệu công khai để đối chiếu.
> Liên quan: [Bài 33](bai-33-nguyen-tac-chung-khi-day-du-lieu-len-dataset.md) (nguyên tắc chung khi đẩy data cũ lên dataset), [Bài 30](bai-30-day-data-cua-don-hang-mua-hang-tai-landingpage-website-len-dataset-mess.md) (đẩy Purchase lên dataset mess qua Smax).

## 1. Tóm tắt

- Mở phần **"Hướng dẫn chi tiết cách làm"** của nhánh "Đẩy Dataset Meta áp dụng Automation Nocode"; phần này dự kiến 2–3 video: **đăng ký sử dụng API** (bài này) và **Cách dùng API** [00:03–00:35].
- API đồng bộ đơn cũ trên **Poscake** lên dataset **chỉ dành cho học viên đã đăng ký khoá học** [00:03–00:35, 01:00–01:03].
- Đăng ký qua chatbot Messenger của page giảng viên: ấn link trên video → khai **ID đơn hàng** (mã đơn mua khoá trên Noti Education) → **Shop ID Poscake** → **SĐT đăng ký khoá học** → hệ thống kiểm tra → báo thành công [00:35–02:05].
- Ràng buộc: **một mã đơn khoá học chỉ kích hoạt được cho một Shop ID Poscake**; đăng ký lại sẽ bị báo lỗi [02:10–03:04].

```mermaid
flowchart LR
  L["Link trên video"] --> M["Chatbot Messenger page giảng viên"]
  M -->|"chưa nhắn page: ấn Bắt đầu"| Q1["ID đơn hàng khoá học"]
  Q1 --> Q2["Shop ID Poscake"]
  Q2 --> Q3["SĐT đăng ký khoá học"]
  Q3 --> CHK{"Hệ thống kiểm tra"}
  CHK -->|"lần đầu"| OK["✅ Đăng ký thành công cho Shop ID"]
  CHK -->|"mã đơn đã dùng"| ERR["❌ Đã được đăng ký từ trước"]
```

## 2. Vị trí trong khoá học [00:03–00:42] (frame 001–002)

Sơ đồ tư duy "Digital Marketing Technical", nhánh **Đẩy Dataset Meta áp dụng Automation Nocode** (nguyên văn):
- "Nguyên tắc khi đẩy data cũ lên dataset" (36)
- "Hướng dẫn chi tiết cách làm" → "đăng ký sử dụng API" → "chỉ dành cho học viên đăng ký khóa học"; "Cách dùng API"

Các nhánh khác đã gạch (đã học): Automation nocode/lowcode cơ bản, Chatbot cơ bản, Chatbot và automation nâng cao (ứng dụng thực tế); còn lại: AI và AI Automation, Tự động tìm insight trong đoạn hội thoại với khách hàng áp dụng Automation Nocode áp dụng AI, Nội dung đã có sẵn.

## 3. Đăng ký sử dụng API [00:35–02:10] (frame 003–007)

1. Ấn đường link phía trên video → mở hội thoại Messenger với page của giảng viên [00:35–00:39].
2. Chưa từng nhắn page → ấn **Bắt đầu**; đã nhắn rồi mà bot không gửi tin → **nhắn chủ động một tin** cho page trước rồi ấn lại link [00:39–00:57].
3. Bot giới thiệu cổng (nguyên văn một phần, frame 005): "…đồng bộ dataset từ đơn hàng cũ trên Poscake dành cho học viên khóa học "Digital Marketing Technical (Automation và AI) nâng cao" dành riêng tại Noti Education." [00:57–01:03]
4. Bot hỏi: **"ID đơn hàng mà bạn đã đăng ký khóa học "Digital Marketing Technical (Automation và AI) nâng cao" là gì? Vui lòng điền đúng ID đơn hàng"** → điền ID đơn đã kích hoạt trên trang Noti Education [01:03–01:18].
5. **"Shop ID Poscake của bạn là gì"** → lấy ID shop trên Poscake (màn **Đơn hàng** của Poscake, frame 004) và dán vào [01:18–01:35].
6. **"Số điện thoại đăng ký khóa học "Digital Marketing Technical (Automation và AI) nâng cao" là gì?"** → điền SĐT [01:36–01:46].
7. Bot: "Vui lòng đợi hệ thống kiểm tra trong giây lát." → **"✅ Chúc mừng bạn, đơn hàng: <mã đơn> đã được đăng ký thành công cho Shop ID: <shop id>"** [01:46–01:56].
8. Theo giảng viên: từ đó mã đơn khoá học đã được kích hoạt cho shop này, "về sau dùng thoải mái" [01:56–02:05].

## 4. Đăng ký lại cùng mã đơn [02:10–03:10]

- Ấn lại link → bot hỏi lại ID đơn, Shop ID, SĐT → trả lời: **"❌ Đơn hàng: <mã đơn> đã được đăng ký từ trước đó cho Shop ID: <shop id>. Vui lòng liên hệ admin nếu xảy ra lỗi."** [02:15–02:53]
- Theo giảng viên: **mỗi order ID trên Noti chỉ đăng ký được cho một Shop ID Poscake** — cần chú ý chọn đúng shop [02:53–03:04].

## 5. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Cổng đăng ký API, ràng buộc 1 mã đơn – 1 Shop ID | Công cụ riêng của khoá (Noti Education) | Không có tài liệu công khai — **không đối chiếu được** |
| Phải nhắn page trước / ấn Bắt đầu để bot gửi được tin | Meta: page chỉ trả lời trong cửa sổ 24 giờ sau khi người dùng nhắn (đã xác minh ở [Bài 28](bai-28-ban-thong-tin-mua-hang-qua-messenger-khi-khach-hang-mua-hang-tren-website-landingpage-hoac-cua-hang-offline-phan-1.md)) | **Khớp** |
| Mục đích: đồng bộ **đơn hàng cũ** trên Poscake lên dataset | Using the API: `event_time` "can be up to 7 days before you send an event to Meta. If any `event_time` in `data` is greater than 7 days in the past, we return an error for the entire request" | ⚠ **Cần lưu ý**: đơn cũ hơn 7 ngày không gửi được với thời gian thật; bài chưa nói API của khoá xử lý thế nào (xem [Bài 33](bai-33-nguyen-tac-chung-khi-day-du-lieu-len-dataset.md)) |
| Đẩy đơn Poscake (đơn chốt qua chat) lên dataset mess | Business Messaging CAPI: sự kiện messaging "should only represent customer interactions that occur in the messaging thread" | **Khớp** nếu đơn thực sự chốt trong hội thoại Messenger; ⚠ đơn bán tại quầy/website không nên gửi như sự kiện messaging |

Nguồn: [Meta — Conversions API: Using the API](https://developers.facebook.com/documentation/ads-commerce/conversions-api/using-the-api); [Meta — Conversions API for Business Messaging](https://developers.facebook.com/documentation/ads-commerce/conversions-api/business-messaging); [Pancake POS](https://pos.pancake.vn).

## 6. Nội dung xác nhận hoặc bổ sung từ màn hình

- Toàn bộ câu hỏi/trả lời của chatbot đăng ký và sơ đồ tư duy chỉ có trên màn hình.
- **Không chép:** mã đơn khoá học, Shop ID Poscake, SĐT đăng ký, danh sách và số liệu đơn hàng trong màn Đơn hàng Poscake (frame 004, đã làm mờ một phần), thanh bookmark trình duyệt.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 7. Điểm đã xác minh / cần xem lại

- ASR: "podcast" = Poscake; "PED" = page; "noity.edu.vn" = trang Noti Education của giảng viên; "kích hoạt / kế hoạch lên cái shop ID" = kích hoạt cho Shop ID; đoạn lặp "các bạn có thể thử thách…" [00:03–00:35] là lỗi ASR (nhiễu lặp).
- ⚠ Chưa rõ API xử lý đơn quá 7 ngày thế nào — có thể sẽ nói ở video "Cách dùng API".
- ⚠ Chưa rõ muốn dùng cho nhiều shop Poscake thì cần nhiều mã đơn hay liên hệ admin.
