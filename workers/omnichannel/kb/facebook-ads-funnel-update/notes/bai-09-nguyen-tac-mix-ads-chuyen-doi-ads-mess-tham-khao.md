# Bài 09 — FB Funnel: Nguyên tắc mix Ads Chuyển đổi + Ads Mess (tham khảo)

> Nguồn: `videos/Bài 09 FB Funnel – Nguyên tắc mix Ads Chuyển đổi + Ads Mess (tham khảo).mp4` (02:24). Transcript: `transcripts/bai-09.md`. Ảnh màn hình: `frames/bai-09/` (10 khung hình: sơ đồ tư duy "Ads Funnel", chatbot Smax — block Purchase, hộp thoại "Thêm kết nối mới").
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **Meta** (Conversions API, Business Messaging, datasets), **lấy tài liệu Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 05](bai-05-su-kien-tren-landingpage.md) (sự kiện chuyển đổi trên landing/website), [Bài 06](bai-06-tao-va-gui-su-kien-trong-messenger-noi-dung-da-outdate.md)/[Bài 07](bai-07-tao-va-gui-su-kien-trong-messenger-nang-cao-qua-crm-noi-dung-da-outdate.md) (sự kiện Messenger), [Bài 08](bai-08-gui-tin-nhan-hang-ngay-cho-khach-hang-da-dat-hang-noi-dung-da-outdate.md) (Recurring), [DMT Bài 33](../../dmt-automation-va-ai-nang-cao/notes/bai-33-nguyen-tac-chung-khi-day-du-lieu-len-dataset.md) (nguồn web vs nguồn messaging trong dataset).

## 1. Tóm tắt

- **MIX** = chạy song song **quảng cáo chuyển đổi** và **quảng cáo tin nhắn** [00:03–00:12].
- Nguyên tắc (theo giảng viên): dùng **duy nhất 1 pixel**, đẩy sự kiện của cả Messenger lẫn chuyển đổi lên pixel đó [00:12–00:33].
- "Nguyên tắc tối ưu của chạy Funnel là **giữ pixel sống lâu nhất có thể**" — pixel là tài sản; thay tài khoản/BM/page liên tục thì "rất khó chạy" [00:33–00:48].
- Muốn **sao lưu**: thêm pixel thứ 2, 3, 4… (Add New → Pixel ID + Pixel Token) để đẩy cùng dữ liệu [01:05–01:51].
- Quan trọng nhất vẫn là có đủ **content** như đã hướng dẫn [01:51–02:03].

```mermaid
flowchart LR
  W["Sự kiện web: ViewContent / CompleteRegistration / AddToCart / Purchase"] --> P["Pixel chính (duy nhất 1 pixel)"]
  M["Sự kiện Messenger (bot Smax)"] --> P
  P -.->|"sao lưu"| B["Pixel thứ 2, 3, 4…"]
  P --> A["Ads Chuyển đổi + Ads Mess chạy song song"]
```

## 2. Sơ đồ tư duy (frame 001–003, 009–010; nguyên văn)

Cách làm → Thuần Ads:
- **Chuyển đổi** → "Setup theo pixel vì pixel cung cấp sẵn sự kiện tracking" → Landingpage (Viewcontent, Complete Registration, Purchase); Website (Viewcontent, Complete Registration, Add to Cart, Purchase).
- **Mess** → Quy định sự kiện trong Mess → "Nếu bắt được đầy đủ sự kiện và có CRM trả thông tin" (… Đặt hàng → Add to Cart → **Recurring**; Nhận hàng thành công → Purchase) / "Hoặc đơn giản như này" (… Đặt hàng → Purchase → **Recurring**).
- **MIX** → **"Cđ + Mess"** → **"duy nhất 1 pixel"** (nhánh mới thêm trong bài) [00:14–00:58].

## 3. Một pixel cho cả hai luồng [00:03–01:05] (frame 004–006)

- Đẩy sự kiện Messenger và sự kiện chuyển đổi lên **cùng một pixel**, lưu giữ thông tin lại [00:12–00:33].
- Theo giảng viên: pixel là tài sản; thay tài khoản, BM, page (PES) liên tục thì "gần như áp dụng không hiệu quả" [00:40–00:52].
- Bot Smax (frame 004–006): group **EVENT PIXEL** gồm Viewcontent, Complete Registration, Add to Cart, Purchase, Purchase-2, Purchase-3; group **RECURRING** gồm Recurring, ok, stop, upsale; block **Purchase** có Page Event (AddToCart, VND, product, `{{sotien}}`) + **Facebook Pixel** (Integration, Event Name, Currency, Content ID, Content Type, Purchase price) + Go To Block → Recurring.

## 4. Thêm pixel dự phòng [01:05–01:51] (frame 007–008)

- Trong khối Facebook Pixel → Integration → **Add New** → hộp thoại **"Thêm kết nối mới"**: Nền tảng *Facebook Pixel*, Name, Description, **Pixel ID**, **Pixel Token**, ☑ Active → Update [01:27–01:38].
- Thêm bao nhiêu pixel cũng được (thứ 2, 3, 4…) — "back up luồng, lưu trữ lại để về sau dùng" [01:38–01:51].
- Có thể chạy chuyển đổi và tin nhắn song song; quan trọng là có content như đã hướng dẫn [01:51–02:03].

## 5. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức Meta | Kết luận |
|---|---|---|
| Gom sự kiện web + Messenger về một chỗ | CAPI for Business Messaging: "Datasets allow you to connect and manage event data from different sources–such as your website, mobile app, physical store location or business chats–in one place" | **Khớp** về ý tưởng — nhưng đơn vị chuẩn hiện nay là **dataset** (pixel là một nguồn web của dataset) |
| Sự kiện Messenger đẩy qua Pixel ID + Pixel Token như sự kiện web | Business Messaging: sự kiện tin nhắn gửi với `action_source: business_messaging`, `page_id`, `page_scoped_user_id`; "messaging events should only represent customer interactions that occur in the messaging thread"; Using the API: "you agree that the action_source parameter is accurate" | ⚠ **Outdate/Lệch** (như Bài 06–07): phải gắn đúng nguồn messaging, không trộn lẫn thành sự kiện web |
| Một pixel duy nhất | Business Messaging: "If there is already an existing `dataset_id` associated with the page, it will return that id" (mỗi page gắn 1 dataset) | **Bổ sung**: nguồn messaging gắn theo page → nhiều page có thể dẫn tới nhiều dataset; "1 pixel duy nhất" chỉ đúng khi dataset web và page dùng chung [INFERENCE] |
| Đẩy cùng dữ liệu sang pixel 2, 3, 4 để backup | — | Không có hướng dẫn chính thức; ⚠ tăng số nơi nhận dữ liệu khách hàng — cần quyền truy cập/tuân thủ dữ liệu [INFERENCE] |
| "Giữ pixel sống lâu nhất", pixel là tài sản | Business Messaging: "The business owns the dataset" | **Khớp** (dataset thuộc doanh nghiệp, độc lập với tài khoản quảng cáo) |

Nguồn: [Meta — Conversions API for Business Messaging](https://developers.facebook.com/documentation/ads-commerce/conversions-api/business-messaging); [Meta — Conversions API: Using the API](https://developers.facebook.com/docs/marketing-api/conversions-api/using-the-api).

## 6. Nội dung xác nhận hoặc bổ sung từ màn hình

- Nhánh MIX "Cđ + Mess → duy nhất 1 pixel", nhánh "Recurring" sau Đặt hàng, cấu trúc bot và hộp thoại "Thêm kết nối mới" chỉ có trên màn hình.
- **Không chép:** ID bot/page trên thanh trên của Smax (frame 004), Pixel ID/Token (ô trống trong demo).
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 7. Điểm đã xác minh / cần xem lại

- ASR: "PES" = page; "mở app lát" ⚠ = muốn đẩy lên; "dựng bút/bút" = đẩy (push); "thích nhắn" = tin nhắn; "sắp cái chuyển đổi" = setup chuyển đổi.
- ⚠ Bài ghi "(tham khảo)" — không có demo chạy MIX hay kết quả.
- ⚠ Không giải thích cách đặt sự kiện tối ưu cho chiến dịch tin nhắn khi dùng chung pixel.
