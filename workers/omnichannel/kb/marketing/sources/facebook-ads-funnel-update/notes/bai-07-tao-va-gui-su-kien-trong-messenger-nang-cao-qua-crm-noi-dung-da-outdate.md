# Bài 07 — FB Funnel: Tạo và gửi sự kiện trong Messenger nâng cao qua CRM (nếu có) (nội dung đã outdate)

> Nguồn: `videos/Bài 07 FB Funnel – Tạo và gửi sự kiện trong Messenger nâng cao qua CRM (nếu có) (nội dung đã outdate).mp4` (07:19). Transcript: `transcripts/bai-07.md`. Ảnh màn hình: `frames/bai-07/` (17 khung hình: sơ đồ tư duy "Ads Funnel", chatbot Smax — Broadcast API, block Purchase-2/Purchase-3/Add to Cart, Keyword Group).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **Meta** (Messenger Platform — Send messages / Message tags; Conversions API for Business Messaging), **lấy tài liệu Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên. Tên video đã ghi "nội dung đã outdate".
> Liên quan: [Bài 06](bai-06-tao-va-gui-su-kien-trong-messenger-noi-dung-da-outdate.md) (bản đơn giản — cùng bot Smax), [DMT Bài 28](../../dmt-automation-va-ai-nang-cao/notes/bai-28-ban-thong-tin-mua-hang-qua-messenger-khi-khach-hang-mua-hang-tren-website-landingpage-hoac-cua-hang-offline-phan-1.md) (tin thông báo đơn qua Messenger, Utility Messages), [DMT Bài 33](../../dmt-automation-va-ai-nang-cao/notes/bai-33-nguyen-tac-chung-khi-day-du-lieu-len-dataset.md) (dataset Messenger).

## 1. Tóm tắt

- Phương án **đầy đủ** khi có **CRM** (Pancake/Poscake…) nối với đơn vị vận chuyển: khi khách **nhận hàng thành công**, CRM tự gửi tin Messenger cho khách bằng **Broadcast API** với thẻ **POST_PURCHASE_UPDATE** [00:03–03:13].
- Bot Smax bắt tin đó (Keyword "Tin của Page" bắt đầu với "Shop đã giao hàng thành công cho bạn") → bắn **Purchase** ("Purchase-3") kèm số tiền [03:26–04:56].
- Khi đó tin **chốt đơn** của page (Bài 06) chuyển thành **AddToCart** thay vì Purchase [05:39–06:54].
- Theo giảng viên: Purchase khi nhận hàng "đúng 100%"; Purchase lúc chốt đơn chỉ "đúng ~80%" vì 10–20% đơn hoàn [05:29–06:21].
- Muốn làm: hỏi đơn vị CRM đang dùng có hỗ trợ không [07:03–07:10].

```mermaid
flowchart LR
  A["Khách nhắn page"] -->|"ViewContent"| B["Để lại SĐT"]
  B -->|"CompleteRegistration"| C["Page gửi tin chốt đơn"]
  C -->|"AddToCart"| D["CRM + đơn vị vận chuyển"]
  D -->|"giao thành công"| E["CRM gửi tin POST_PURCHASE_UPDATE"]
  E -->|"bot bắt tin → Purchase + số tiền"| F["Dataset/Pixel"]
  E -.->|"⚠ từ 27/04/2026 thẻ này báo lỗi code 100"| G["Cần Utility Messages"]
```

## 2. Sơ đồ "Quy định sự kiện trong Mess" (frame 001, 006, 013–014, 017; nguyên văn)

Cách làm → Thuần Ads → Mess → Quy định sự kiện trong Mess:
- **"Nếu bắt được đầy đủ sự kiện và có CRM trả thông tin"**: Vào Mess, nhắn tin → **Viewcontent**; Để lại SĐT → **Complete Registration**; Đặt hàng → **Add to Cart**; Nhận hàng thành công → **Purchase**.
- **"Hoặc đơn giản như này"**: Vào Mess, nhắn tin → Viewcontent; Để lại SĐT → Complete Registration; Đặt hàng → Purchase.
- Các nhánh khác: Nguyên tắc (27), Content (46), Chuyển đổi (10), MIX, Ads + Community + Notification (3), Upsale bằng Ads (3).

## 3. CRM gửi tin "giao hàng thành công" [00:03–03:26] (frame 003, 007, 012)

- Theo giảng viên: CRM (ví dụ Pancake/Poscake ⚠) nối với đơn vị vận chuyển; khi shipper giao xong, trạng thái đơn chuyển "thành công" → cập nhật ngược về CRM → CRM tự gửi tin Messenger cho khách đã mua trên page [01:44–03:00].
- Hộp thoại **Broadcast API** của Smax (frame 003, 012; nguyên văn trường): API Name; API Token "Bot Token"; Send to Customer "Bid"; Messenger User ID; Send Block (ví dụ "Purchase-2"); Set Attributes; Send Messages; **Messenger Message Tag: POST_PURCHASE_UPDATE**; nút Close / Update [00:31–00:52].
- Theo giảng viên: gửi bằng thẻ này thì page "gửi được và không bị khóa, vì đúng chính sách" [03:02–03:13].
- Tin mẫu (block Purchase-2, frame 005/008): "Shop đã giao hàng thành công cho bạn. Bạn nhận được hàng chưa." [01:24–02:00].

## 4. Bắt tin để bắn sự kiện [03:26–05:29] (frame 004–005, 008–011, 015–016)

- Có thể dùng thẻ **Split** tách thông tin đơn (người nhận, SĐT, địa chỉ, sản phẩm, số tiền — mẫu tin chốt đơn như Bài 06) hoặc không cần tách [03:26–03:44].
- **Purchase-3** (frame 009): **Page Event** — Event Name *Purchase*, Currency *VND*, Content Type *product*, Purchase price `{{sotien}}`; **Facebook Pixel** — Integration "Test", Event Name *Purchase*, Currency *VND*, Purchase price `{{sotien}}` [03:44–04:23].
- **Keyword Group** (frame 010): thêm quy tắc **"Tin của Page" (Only Pro) — "Bắt đầu với nội dung"** — dán câu "Shop đã giao hàng thành công cho bạn." → phản hồi Block **Purchase-3** (cùng các quy tắc Bài 06: Trùng khớp → Viewcontent; Chứa từ khóa "giá/tư vấn/giá" → Viewcontent; Có SĐT → Complete Registration; "Em đã lên đơn cho anh chị ạ." → Purchase) [04:23–04:56].
- Muốn lấy ID đơn hàng và thông tin đơn thì cho tin qua **Split** tương tự [05:00–05:21].

## 5. Đổi tin chốt đơn thành AddToCart [05:29–07:03] (frame 015–016)

- Theo giảng viên: có CRM trả trạng thái thì sự kiện "đúng 100%" (Purchase khi nhận hàng); phương án đơn giản chỉ đúng ~80% vì 10–20% đơn hoàn [05:29–06:21].
- Block chốt đơn đổi thành **"Add to Cart"**: Page Event — *Add to Cart*, VND, Content Type product, "Price of item added" `{{sotien}}`; Facebook Pixel — *AddToCart*, VND [06:29–06:58].

## 6. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức Meta | Kết luận |
|---|---|---|
| CRM gửi tin bằng thẻ **POST_PURCHASE_UPDATE**, "không bị khoá, đúng chính sách" | Messenger Send messages: "Effective April 27th, 2026, all API requests containing the Message Tags CONFIRMED_EVENT_UPDATE, ACCOUNT_UPDATE, and POST_PURCHASE_UPDATE will receive **error code 100**"; tagged message phải "contains non-promotional content" | ⚠ **Outdate**: từ 27/04/2026 thẻ này không còn dùng được; ngoài 24 giờ phải chuyển sang **Utility Messages** (mẫu đã duyệt) — xem [DMT Bài 28](../../dmt-automation-va-ai-nang-cao/notes/bai-28-ban-thong-tin-mua-hang-qua-messenger-khi-khach-hang-mua-hang-tren-website-landingpage-hoac-cua-hang-offline-phan-1.md) |
| Nhận hàng thành công = **Purchase**; chốt đơn = **AddToCart** | CAPI for Business Messaging hỗ trợ: "Purchase, LeadSubmitted, InitiateCheckout, AddToCart, ViewContent, **OrderCreated, OrderShipped, OrderDelivered**, OrderCanceled, OrderReturned…" | **Bổ sung/Lệch nhẹ**: Meta có sẵn sự kiện chuyên biệt — chốt đơn → `OrderCreated`, giao thành công → `OrderDelivered`, hoàn → `OrderReturned`; gán lại `AddToCart`/`Purchase` là quy ước riêng của giảng viên |
| Bắn qua "Page Event" + "Facebook Pixel" (Pixel token) | CAPI Business Messaging: sự kiện gửi tới dataset với `"action_source": "business_messaging"`, `"messaging_channel": "messenger"`, `user_data.page_id` + `page_scoped_user_id` | ⚠ **Outdate/Lệch** (như [Bài 06](bai-06-tao-va-gui-su-kien-trong-messenger-noi-dung-da-outdate.md)); gửi song song 2 khối có nguy cơ đếm trùng [INFERENCE] |
| Sự kiện tin nhắn chỉ phản ánh tương tác trong hội thoại | "messaging events should only represent customer interactions that occur in the messaging thread" | **Khớp một phần**: tin "giao thành công" nằm trong thread, nhưng sự kiện thực chất do CRM/vận chuyển kích hoạt [INFERENCE] |
| "Đúng 100%" vs "~80%" | — | Con số của giảng viên, không đối chiếu được |

Nguồn: [Meta — Messenger Platform: Send Messages](https://developers.facebook.com/documentation/business-messaging/messenger-platform/send-messages); [Meta — Conversions API for Business Messaging](https://developers.facebook.com/documentation/ads-commerce/conversions-api/business-messaging).

## 7. Nội dung xác nhận hoặc bổ sung từ màn hình

- Hộp thoại Broadcast API, cấu hình block Purchase-3/Add to Cart, quy tắc Keyword Group chỉ có trên màn hình.
- **Không chép:** Graph API URL trong Json API (frame 004 — chứa ID hội thoại), tên/SĐT/địa chỉ trong mẫu tin chốt đơn, Bot Token, ID bot.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 8. Điểm đã xác minh / cần xem lại

- ASR: "podcast" = Pancake/Poscake ⚠; "CEM/CM" = CRM; "PostPurchase Applet/Purchase Applet" = POST_PURCHASE_UPDATE; "Paid/PES" = page; "bổ" = bóc tách (Split); "S2 CARD/ARD2Card" = Add to Cart; "tên nhà thuyết PID ONLY PRO" = "Tin của Page (Only Pro)"; "sốt đã giao hàng" = "Shop đã giao hàng".
- ⚠ Video không demo CRM thật gửi tin; chỉ giả lập bằng Broadcast API của Smax.
- ⚠ Không xác nhận sự kiện trong Events Manager.
- ⚠ Tin "giao thành công" gửi ngoài 24 giờ sau tin cuối của khách → hiện phải dùng Utility Messages; nội dung không được quảng bá.
