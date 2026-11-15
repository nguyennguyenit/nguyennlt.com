# Bài 11 — STTTv4.5: Các thông tin quan trọng cần chú ý với Dataset Messenger (tin nhắn)

> Nguồn: `videos/Bài 11 STTTv4.5 – Các thông tin quan trọng cần chú ý với Dataset Messenger (tin nhắn).mp4` (11:28). Transcript: `transcripts/bai-11.md`. Ảnh màn hình: `frames/bai-11/` + frame lấy thêm tại 01:00, 02:30, 04:00, 05:30.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **Meta** (Conversions API, Business Messaging, Messenger Platform), **lấy tài liệu Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 02](bai-02-noi-dung-khoa-hoc.md) (nguyên tắc "khách cũ mua lại"), [Bài 06](bai-06-gioi-thieu-so-qua-cac-chuc-nang-cua-meta-dataset-tren-noti.md) (Attribution Data trong node), [Bài 07](bai-07-lay-thong-tin-khach-hang-tren-messenger-neu-dung-phan-mem-chat-pancake.md)/[Bài 08](bai-08-lay-thong-tin-khach-hang-tren-messenger-neu-khong-dung-phan-mem-chat-pancake.md) (lấy PSID, page ID, money).

## 1. Tóm tắt

- Giảng viên nhấn mạnh phải **hiểu đúng** trước khi làm — "sai một cái là ảnh hưởng rất nhiều", không làm mò [00:03–00:40].
- **Data đến từ tin nhắn** gồm: **Mess ID (PSID)**, **Page ID**, **Quảng cáo → AD ID** (nếu vào từ quảng cáo), **Value** (giá trị đơn), **thông tin liên hệ** (Phone, Email) [00:46–04:41].
- Một **UID** vào các page khác nhau sẽ có **Mess ID khác nhau**; Meta "map ngược" PSID + Page ID ra người dùng [01:27–03:20].
- Để lại phone/email → sự kiện **Lead**; chốt đơn → **Purchase** (chắc hơn) [04:46–05:21].
- **Dataset đẩy mặc định** → sự kiện **"ăn theo"** quảng cáo (AD ID) khách đã click; không cần đẩy thêm dữ liệu quảng cáo [05:21–07:59].
- **Dataset đẩy "mưu hèn kế bẩn"**: thay AD ID bằng **AD ID khác** của quảng cáo đang chạy muốn "training"; coi khách cũ như **mua lại lần 2, 3, 4** từ quảng cáo khác [07:59–11:17].
- ⚠ Đối chiếu Meta: sự kiện tin nhắn chỉ tính trong **7 ngày**; đơn chốt qua tin nhắn dùng `LeadSubmitted`/`Purchase`; gắn AD ID của quảng cáo **khách không tương tác** là dữ liệu **không đúng thực tế**.

## 2. Sơ đồ (Lark, frame 001–006; chép nguyên văn nhãn)

```mermaid
flowchart LR
  D["Data đến từ tin nhắn"] --> M["Mess ID (PSID)"]
  D --> P["Page ID"]
  D --> Q["Quảng cáo: AD ID"]
  D --> V["Value: Giá trị đơn hàng"]
  D --> C["Thông tin liên hệ của khách hàng: Phone, Email"]
  U["UID"] --> PA["Page A → Mess ID A"]
  U --> PB["Page B → Mess ID B"]
  U --> PC["Page C → Mess ID C"]
  DM["Dataset đẩy mặc định"] --> AN["Ăn theo quảng cáo AD ID"]
  MH["Dataset đẩy 'mưu hèn kế bẩn'"] --> AD2["Đẩy lên AD ID khác"]
  AD2 --> TR["Quảng cáo đang chạy mà bạn muốn training"]
```

## 3. Data đến từ tin nhắn [00:46–04:41]

- **Mess ID**: vào một page sẽ tạo một Mess ID; vào page khác tạo Mess ID khác — một **UID** (người dùng Facebook) → Page A/B/C → Mess ID A/B/C [01:08–02:10]. Giảng viên không biết cơ chế tạo; Meta "dò ngược" được nhờ mỗi page có ID khác nhau [02:12–02:38].
- Tên gọi: PSID (đúng hơn, "page-scoped ID") hoặc Mess ID; **PSID + Page ID** là dữ liệu **bắt buộc** khi đẩy lên, Meta map ngược ra UID [02:41–03:20]. Chỉ cần khách **nhắn tin** với page là đã có 2 thông tin này [03:20–03:32].
- **Quảng cáo**: ai vào từ quảng cáo có thêm **AD ID** (campaign ID, adset ID, ad ID) [03:32–04:08].
- Mua hàng có **Value** (giá trị đơn); để lên đơn cần **phone/email** [04:08–04:41].

## 4. Lead và Purchase [04:46–05:21]

- Khách để lại phone/email → đẩy sự kiện "khách để lại thông tin liên hệ" — event name **Lead** [04:46–05:07].
- Đã chốt đơn → **Purchase**; mua hàng "bao giờ cũng chắc hơn" thông tin liên hệ [05:07–05:21].

## 5. Dataset đẩy mặc định [05:21–07:59] (frame 001–003)

- Khách có đủ thông tin → đẩy lên dataset thì sự kiện **mặc định ứng với quảng cáo** khách đến từ đó (vì đã chứa AD ID) [05:21–05:58].
- "Đẩy mặc định" (trong dataset của Messenger) → **ăn theo quảng cáo AD ID**; không cần đẩy thêm dữ liệu quảng cáo, chương trình quảng cáo vẫn nhận được [06:02–06:51].
- Ví dụ trên phần mềm chat (frame 002): hội thoại đến từ quảng cáo có **nhãn "AD"**; khách tự nhắn page (không bấm nút gửi tin nhắn trên quảng cáo, "đi vòng vèo") thì **không có** nhãn [06:51–07:43].
- Theo giảng viên: đẩy lên thì mặc định ăn theo AD ID đó, **"kể cả data cũ tầm xa lắc xa lơ"** [07:43–07:59].

## 6. Dataset đẩy "mưu hèn kế bẩn" [07:59–11:17] (frame 004–006)

- Thay **AD ID** bằng **AD ID mới/khác** → dữ liệu được đưa vào **quảng cáo đang chạy mà bạn muốn training** [08:08–08:50]. Cách đẩy sẽ hướng dẫn sau [08:50].
- Lý do "thay được" (theo giảng viên): khách đã mua rồi, mua lại lần 2, 3, 4 **không qua quảng cáo** mình vẫn biết thông tin → giả định khách cũ **mua lại** và **đang tiếp cận một quảng cáo khác** của mình, nên đẩy theo quảng cáo đó; khách có thể đã **nhìn thấy** quảng cáo nhưng không click, rồi tự nhắn page [09:06–09:57].
- Theo giảng viên: đã **hỏi Meta cuối năm 2024**, "về nguyên tắc là ok" (⚠ không có bằng chứng) [09:57–10:14].
- So sánh: giống cửa hàng hỏi khách "anh chị biết đến store từ đâu, từ post quảng cáo nào" — ở đây "mặc định" khách đến từ quảng cáo đó [10:14–10:41].
- Nhắc lại nguyên tắc: khách cũ vẫn là khách và vẫn có nhu cầu; chỉ **giả lập** mua lần 1 rồi quay lại mua lần 2, 3 [10:41–11:00]. Hướng dẫn chi tiết để phần sau [11:07–11:17].

## 7. Đối chiếu tài liệu chính thức Meta (chuẩn)

| Điểm trong bài | Tài liệu chính thức Meta | Kết luận |
|---|---|---|
| Mỗi page một Mess ID khác nhau cho cùng người dùng; PSID + Page ID bắt buộc | Customer information parameters: `page_scoped_user_id` — ID người dùng **theo page**, gửi kèm `page_id` cho sự kiện business messaging (không băm) | **Khớp** |
| Hội thoại từ quảng cáo có nhãn "AD"/AD ID | Messenger `messaging_referrals`: khi vào thread từ quảng cáo Click-to-Messenger, payload `referral` có `ad_id`, `source: ADS` | **Khớp** (xem [STTTv4 Bài 11](../../stttv4-automation-va-ai/notes/bai-11-huong-dan-su-dung-template-content-ai.md)) |
| Để lại SĐT → event **Lead** | CAPI for Business Messaging hỗ trợ: **LeadSubmitted**, **QualifiedLead**, Purchase, InitiateCheckout, AddToCart, ViewContent, OrderCreated/Shipped/Delivered/… | ⚠ **Lệch tên**: với sự kiện tin nhắn dùng **`LeadSubmitted`** (không phải `Lead`) |
| "Kể cả data cũ xa lắc xa lơ vẫn ăn theo AD ID" | Server event: `event_time` sớm hơn lúc gửi **tối đa 7 ngày**, cũ hơn thì **cả request bị lỗi**; phân bổ mặc định 7-day click / 1-day view | ⚠ **Lệch**: data cũ hơn 7 ngày **không gửi được** thành sự kiện (trừ khi khai sai thời gian) |
| Thay AD ID bằng quảng cáo khác để "training" | Meta: sự kiện tin nhắn "should only represent customer interactions that occur in the messaging thread"; Best practices: bạn cam kết `action_source` **đúng trong phạm vi hiểu biết**; dữ liệu gửi qua Business Tools phải tuân thủ **Meta Business Tools Terms** | ⚠ **Lệch**: gắn sự kiện mua (giả lập "mua lại") với quảng cáo khách **không tương tác** là dữ liệu phân bổ **không đúng thực tế**; lời "Meta xác nhận ok" **không kiểm chứng được** trong tài liệu |
| Khách cũ dùng để training | Meta: khách cũ đưa vào **Custom Audience từ danh sách khách hàng** (tệp khách hàng) | Kênh chính thức thay thế cho việc giả lập sự kiện |

Nguồn: [Meta — Customer information parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/customer-information-parameters); [Meta — Conversions API for Business Messaging](https://developers.facebook.com/documentation/ads-commerce/conversions-api/business-messaging); [Meta — Server event parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event); [Meta — Conversions API Best Practices](https://developers.facebook.com/documentation/ads-commerce/conversions-api/best-practices); [Meta Business Tools Terms](https://www.facebook.com/legal/businesstech); [Meta Help — About attribution](https://www.facebook.com/business/help/460276478298895); [Meta — Custom Audiences](https://developers.facebook.com/docs/marketing-api/audiences/guides/custom-audiences).

## 8. Nội dung xác nhận hoặc bổ sung từ màn hình

- Sơ đồ Lark (mục 2) và danh sách hội thoại có nhãn "AD" trên phần mềm chat (frame 002) chỉ có trên màn hình.
- **Không chép:** tên khách hàng và nội dung tin nhắn trong danh sách hội thoại, tên doanh nghiệp.
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 9. Điểm đã xác minh / cần xem lại

- "PET/test/path/Tết/PED" = page; "METID/match ID/map ID" = Mess ID (PSID); "SCOPE ID/PESID" = page-scoped ID/PSID; "ID ID/add ID/SID/SD" = AD ID; "asset ID" = adset ID; "list" = Lead; "put" = push/đẩy; "con F1" ⚠ = tên page/doanh nghiệp demo.
- ⚠ [09:57–10:14] lời "đã hỏi Meta cuối 2024, về nguyên tắc là ok" — không có văn bản/nguồn.
