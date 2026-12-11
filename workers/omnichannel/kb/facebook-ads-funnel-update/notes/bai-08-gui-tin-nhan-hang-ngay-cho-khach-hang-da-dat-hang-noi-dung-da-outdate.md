# Bài 08 — FB Funnel: Gửi tin nhắn hàng ngày cho khách hàng đã đặt hàng (nội dung đã outdate)

> Nguồn: `videos/Bài 08 FB Funnel – Gửi tin nhắn hàng ngày cho khách hàng đã đặt hàng (nội dung đã outdate).mp4` (11:27). Transcript: `transcripts/bai-08.md`. Ảnh màn hình: `frames/bai-08/` (24 khung hình: sơ đồ tư duy "Ads Funnel", chatbot Smax — nhóm block Recurring, Messenger của khách khi bấm "Nhận tin nhắn", trang Mega Digital, Broadcast "Messenger N-Time").
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **Meta** (Messenger Platform — Send messages / Policy / Marketing Messages / Utility Messages), **lấy tài liệu Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên. Tên video đã ghi "nội dung đã outdate" — phần **Recurring Notifications** trong bài đã **bị Meta ngừng** (xem mục 7).
> Liên quan: [Bài 07](bai-07-tao-va-gui-su-kien-trong-messenger-nang-cao-qua-crm-noi-dung-da-outdate.md) (sự kiện Purchase qua CRM, thẻ POST_PURCHASE_UPDATE đã outdate), [Bài 06](bai-06-tao-va-gui-su-kien-trong-messenger-noi-dung-da-outdate.md) (bắn Purchase ở tin chốt đơn), [DMT Bài 28](../../dmt-automation-va-ai-nang-cao/notes/bai-28-ban-thong-tin-mua-hang-qua-messenger-khi-khach-hang-mua-hang-tren-website-landingpage-hoac-cua-hang-offline-phan-1.md) (Utility Messages — thay thế hợp lệ cho thông báo đơn), [STTTV4.5 Bài 11](../../stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-11-cac-thong-tin-quan-trong-can-chu-y-voi-dataset-messenger-tin-nhan.md) (dataset Messenger).

## 1. Tóm tắt

- Mở rộng sơ đồ sự kiện Messenger (Bài 06–07): tại thời điểm khách **đặt hàng** (Purchase / Add to Cart) bot xin thêm quyền **"Recurring"** để sau này mỗi ngày gửi được **1 tin** cho khách, trong khoảng "3 tháng hay 6 tháng" (giảng viên không nhớ chắc) [00:16–01:00].
- Cách xin: block Recurring (loại **N-Time** của Smax) hiện ảnh + tiêu đề + nút **Nhận tin nhắn**; token lưu vào thuộc tính `{{send-daily-messenger}}` [01:29–03:21, 04:34–04:59].
- Mẹo của giảng viên: đừng xin "nhận tin khuyến mãi" (khách hiếm bấm), mà **khéo léo** ghi là "nhận thông tin cập nhật đơn hàng" để khách bấm; sau đó dùng quyền này gửi khuyến mãi/upsell [02:03–02:36, 06:12–06:25, 11:14–11:20].
- Nối vào luồng: block Add to Cart / Purchase kết thúc bằng **Go To Block → Recurring**; chỉ cần chọn 1 trong 2 trường hợp, giảng viên khuyên chọn **Purchase** (đơn giản, khỏi nối CRM) [08:11–09:36].
- Gửi hàng ngày: **Broadcast** → Standard Broadcast → Target customer **Messenger N-Time** → N-Time attribute `{{send-daily-messenger}}` → Nội dung block "upsale"; mỗi ngày **chỉ 1 tin** (1 "thẻ") [09:45–11:11].
- ⚠ **Outdate / vi phạm chính sách hiện hành:** Recurring Notifications đã bị Meta ngừng (Việt Nam không nằm trong ngoại lệ); thay bằng Marketing Messages (trả phí, qua tech provider, opt-in rõ ràng). Cách "xin quyền bằng tiêu đề cập nhật đơn hàng rồi gửi khuyến mãi" lệch mục đích đã xin [INFERENCE] — xem mục 7.

```mermaid
flowchart LR
  A["Khách đặt hàng: Purchase / Add to Cart"] -->|"Go To Block"| B["Block Recurring: ảnh + tiêu đề + nút Nhận tin nhắn"]
  B -->|"khách bấm"| C["Lưu token vào send-daily-messenger"]
  C -->|"Send Block after click"| D["Block ok: xác nhận sẽ gửi cập nhật đơn hàng"]
  B -.->|"khách tắt thông báo"| E["Block stop"]
  C -->|"Broadcast Messenger N-Time, 1 tin/ngày"| F["Block upsale: khuyến mãi"]
  B -.->|"⚠ Recurring Notifications đã ngừng"| G["Thay bằng Marketing Messages hoặc Utility Messages"]
```

## 2. Vị trí trong sơ đồ "Quy định sự kiện trong Mess" [00:03–01:24, 08:15–08:41] (frame 001–003, 017)

- Theo giảng viên: mọi người đã biết cách setup và bắt sự kiện; bài này thêm một cách "tối ưu nhẹ" để có thể "chiến được luôn" [00:03–00:16].
- Sơ đồ (nguyên văn nhánh): Cách làm → Thuần Ads → Mess → Quy định sự kiện trong Mess:
  - **"Nếu bắt được đầy đủ sự kiện và có CRM trả thông tin"**: Vào Mess, nhắn tin → Viewcontent; Để lại SĐT → Complete Registration; Đặt hàng → Add to Cart; Nhận hàng thành công → Purchase [frame 001–002].
  - **"Hoặc đơn giản như này"**: Vào Mess, nhắn tin → Viewcontent; Để lại SĐT → Complete Registration; Đặt hàng → Purchase [frame 001–002].
- Giảng viên thêm nút con **"Recurring"** vào nhánh "Đặt hàng → Purchase" (frame 003 [01:30]); ở frame 017 [08:41] nút Recurring có ở cả nhánh "Đặt hàng → Add to Cart" (trường hợp có CRM) và "Đặt hàng → Purchase" (đơn giản).
- Theo giảng viên: sự kiện Purchase = nhận hàng/đặt hàng thành công, "bản chất là mình đã có thông tin người ta và người ta đã đặt hàng", nên xin được Recurring [00:16–00:33]. "Có 2 trường hợp" đặt hàng đều xin Recurring [01:08–01:13].

## 3. Recurring là gì (theo giảng viên) [00:29–01:24]

- Recurring = xin phép người dùng đăng ký nhận một chương trình (khuyến mãi…) [00:33–00:46]; khi khách đăng ký, Page "có thể gửi mỗi ngày một tin nhắn" trong khoảng "tầm 3 tháng hay 6 tháng thì bị quên mất rồi" [00:50–01:00] ⚠ (giảng viên tự nói không nhớ).
- Theo giảng viên: "rất mạnh ở chỗ đấy" [01:00–01:02].
- Ví dụ trực quan: nếu bạn đã từng đăng ký "nhận tin nhắn" trên trang **Mega Digital** thì đó chính là Recurring [01:13–01:24]. Giảng viên mở website (frame 008–009 [03:55–04:09]): đợi vài giây hiện popup chat nhỏ ở góc dưới phải, nội dung nguyên văn: **"Can we message you? We'd like to send you promotional messages"**, nút **"See details"**; bấm nút → nhận tin trên Messenger [03:21–04:07]. Giảng viên nói người xem sẽ "hình dung ra cái recurring nó sẽ như thế nào" [04:07].
- Theo giảng viên: khi khách bấm "Nhận tin nhắn" là đã xin được quyền gửi mỗi ngày 1 tin [04:34–04:59].

## 4. Thiết lập block Recurring trong Smax [01:29–04:59] (frame 004–007, 010–012, 014–016)

- Tạo bot "New Bot" (frame 004 [01:45]); trong cột bên trái có nhóm **EVENT PIXEL** (Viewcontent, Complete Registration, Add to Cart, Purchase, Purchase-2, Purchase-3) và nhóm mới **RECURRING** (block "Block" → đổi tên thành **Recurring**) [01:29–02:13].
- Thuộc tính lưu token: giảng viên đặt tên thuộc tính `{{send-daily-messenger}}` (ASR nghe là "linh/sen") [01:35–01:55, 02:36–02:56] ⚠ — frame 007, 011 xác nhận chữ `{{send-daily-messenger}}`.
- Phần tử **N-Time** trong block Recurring (frame 005, 007 [01:55–03:21]); trường nguyên văn:
  - Option: **Don't Use Template**
  - Ảnh: Add Image (giảng viên chọn một ảnh chân dung minh họa) [01:55]
  - Title: **"Nhận thông tin cập nhật đơn hàng bạn ấn vào nút NHẬN TIN NHẮN nhé"** [02:15–02:36] (frame 007, 010, 015)
  - Re-Optin: **ENABLED**
  - Save N-Time Token to: **`{{send-daily-messenger}}`**
  - Send Block after click button: ban đầu "Select Block", sau chọn **ok** (frame 010–012)
  - Send Block if customer stops notifications: ban đầu "Select Block", sau chọn **stop** (frame 010–012)
- Lý do chọn tiêu đề: theo giảng viên, khách đã đặt hàng mà xin "chương trình khuyến mãi" thì **rất ít** người bấm nhận; nên ghi "nhận thông tin cập nhật đơn hàng" [02:03–02:36]; nếu xin thẳng "nhận tin khuyến mãi" thì "rất làm phiền khách hàng, khách hàng sẽ không muốn ấn đâu" [06:12–06:25].
- Giảng viên giải thích mặt hiển thị cho khách là ảnh + tiêu đề + nút **Nhận tin nhắn**, tương tự popup trên Mega Digital [03:02–03:20].
- Nhóm RECURRING có thêm 2 block: **ok** (gửi sau khi bấm) và **stop** (khi khách ngừng nhận) (frame 010–012, 014) — ASR: "ok"/"stop" không được giảng viên đọc rõ [04:11–04:53] ⚠.

### Demo test với một Page thử [04:59–06:59] (frame 013–016)

- Giảng viên connect một Page thử vào bot, bấm **Start** → **Send** → hiện thông báo → Tiếp tục (frame 012 [05:39]) [04:59–05:23].
- Khi khách bấm nút Recurring, hội thoại hiện (frame 013 [06:17]; một phần chữ bị cửa sổ chat che): thẻ N-Time **"…Bạn muốn nhận thêm tin nhắn từ chúng tôi ư? Bất cứ lúc nào bạn cũng có …"** (⚠ bị cắt, phần giữa không đọc được) + nút **"Nhận tin nhắn"**; khách bấm → tin của khách **"Nhận tin nhắn"**; dòng hệ thống: **"Bạn đã chọn nhận tin nhắn về chủ đề: Nhận thông tin cập nhật đơn hàng bạn ấn vào nút NHẬN TIN NHẮN nhé. Quản lý"**; rồi bot trả lời (block ok): **"Chúng tôi sẽ gửi cập nhật tình trạng đơn hàng qua tin nhắn dành cho bạn"** [05:49–06:07].
- Theo giảng viên: Page thử mới chỉ có một "khách hàng" (chính giảng viên), khi gắn nhận tin nhắn thì lập tức nhận tin xác nhận "Chúng tôi sẽ cập nhật tình trạng đơn hàng của bạn qua tin nhắn" [05:47–06:07]. Test xong bấm **Stop** để hủy [06:29].
- Câu chuyện chính: theo giảng viên, sau khi xin được quyền thì sau này gửi được tin khuyến mãi [06:07–06:17].

### Gắn tin xin quyền vào luồng đặt hàng [06:35–08:11] (frame 015–016)

- Giảng viên làm "liền mạch": thêm **Text** trước phần tử N-Time (frame 015 [07:43]), nguyên văn:
  - "Chúng tôi sẽ gửi tình trạng đơn hàng (thời gian, địa điểm, quá trình đơn hàng) cho bạn qua tin nhắn."
  - "Để nhận thông tin này, bạn vui lòng ấn vào nút NHẬN TIN NHẮN bên dưới nhé." [06:43–07:22]
- Dùng nút **Test this Block** để chạy thử; luồng test hiển thị cùng nội dung trong Messenger (frame 016 [08:11]) [07:38–07:45].
- Theo giảng viên: nếu khách đã đăng ký Recurring rồi thì **không gửi lại** nút xin quyền nữa [07:51–07:59]. ⚠ Frame 016 [08:11] vẫn hiển thị tin text xin quyền trong lúc test, không rõ có phải do test lại block hay do khách chưa đăng ký.

## 5. Nối Recurring vào Add to Cart / Purchase [08:11–09:36] (frame 017–021)

- Theo giảng viên có 2 trường hợp: **Add to Cart** (có CRM — Bài 07) và **Purchase** (đơn giản — Bài 06). Với trường hợp mang CRM thì không cần nối Recurring ở đây vì sẽ nối ở bước đặt hàng... (ASR không rõ) [08:20–08:33] ⚠; giảng viên khuyên **chọn Purchase** vì "dễ nhất", đỡ phải kết nối CRM [09:17–09:29].
- Ở block **Add to Cart** (frame 018 [08:55]) và block **Purchase** (frame 019–021 [09:03–09:25]): kéo xuống cuối, thêm phần tử **Go To Block**, ô "Go to Block" chọn **Recurring**; ô điều kiện hiện chữ nguyên văn: **"Nếu bạn không muốn áp dụng cho tất cả người dùng. Thì có thể + Thêm bộ lọc"**; có nút "+ Random Block" [08:41–09:19].
- Cấu trúc block sau khi nối (frame 019, 021):
  - **Add to Cart / Purchase**: Json API → Split → Page Event (Add to Cart/Purchase) → Facebook Pixel → Go To Block → *Recurring*.
  - **Recurring**: Text → N-Time → "N-Time Notification" → nhánh sang block **ok**: Text.
- Theo giảng viên: khi đó luồng "chạy một mạch", người làm không phải làm gì thêm [08:57–09:02]; khi khách đã xin quyền xong thì các khuyến mãi sau này gửi được [09:36].

## 6. Gửi tin hàng ngày bằng Broadcast [09:36–11:20] (frame 022–024)

- Tạo block nội dung trong nhóm RECURRING, ví dụ tên **"upsale"** (frame 022 [09:43] block mới tên "Block"; frame 023 [10:27] đã đổi tên) [09:36–10:16].
- Nội dung ví dụ (frame 023 [10:27]): Text **"Page đang có chương trình KM giảm 20% tất cả sản phẩm của cửa hàng."** + dòng "xxxx" (ASR [09:55–10:16]: "Tết đang có chương trình, mã giảm 20% tất cả sản phẩm…") ⚠ khớp một phần.
- Theo giảng viên: **chỉ gửi được 1 "thẻ"** (1 tin/1 block) mỗi lần, nhưng gửi **ngày nào cũng được, mỗi ngày một tin** [09:50, 10:16–10:26].
- Màn hình **Broadcast** (frame 024 [11:25]; nguyên văn): trái: *Standard Broadcast* / *Recurring Broadcast*; tiêu đề **New Broadcast**; thanh: "Cards/ 1 month: 10.000", "Cards sent/ 1 month: 0", "Customer: 1"; nút **Check**, **Lưu nháp**, **Lên lịch (1 Mess)**.
  - **TARGET CUSTOMER**: **Messenger N-Time**; **N-TIME ATTRIBUTE**: `{{send-daily-messenger}}` (chú thích: "Vui lòng chọn attribute lưu trữ N-Time Token").
  - **THỜI GIAN**: ○ "Gửi ngay bây giờ" / ● "Gửi sau" — ô "Chọn thời gian…"; **GIỚI HẠN**: "Số tin nhắn trên phút" = 50.
  - **BỘ LỌC**: "Nếu bạn không muốn áp dụng cho tất cả người dùng. Thì có thể + Thêm bộ lọc" (không lọc).
  - **NỘI DUNG**: **upsale**.
- Theo giảng viên: có thể chọn mục "Recurring Broadcast", nhưng thường chọn **Start** và **Broadcast** (Standard) → Thêm mới → chọn "Messenger N-Time" → chọn attribute "send-daily-messenger" [10:26–10:54].
- Gửi cho những người đã bấm nút **Nhận tin nhắn** (đang đăng ký Recurring) [11:00–11:11].
- Lời khuyên cuối: "khéo léo để khách hàng người ta ấn vào nút nhận tin nhắn đấy" [11:14–11:20].

## 7. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức Meta | Kết luận |
|---|---|---|
| Dùng **Recurring** (Recurring Notifications) để gửi mỗi ngày 1 tin trong 3–6 tháng [00:29–01:00] | Marketing Message API FAQ: Recurring Notifications "will be deprecated"; từ 01/09/2025 không tích hợp mới; với đối tác đang dùng, hạn mức giảm từ 1 tin/ngày xuống **1 tin/48 giờ**; "On February 10th, 2026, Recurring Notifications on the Messenger API will be discontinued … globally, except for the AU, EU, JP, KR, and UK geos" → API trả lỗi khi gửi; khuyến nghị chuyển sang marketing messages | ⚠ **Outdate**: Việt Nam không nằm trong ngoại lệ → luồng Recurring/N-Time trong bài không còn dùng được ở VN. Chính FAQ nêu hai mốc (12/01/2026 và 10/02/2026) ở các câu khác nhau — mốc cuối cùng cho việc API báo lỗi là 10/02/2026 |
| Gửi khuyến mãi cho khách ngoài cửa sổ 24 giờ qua Broadcast [09:36–11:11] | Send messages: tin trong cửa sổ chuẩn (thường 24 giờ; tối đa 7 ngày sau tin đầu tiên khi click quảng cáo Click-to-Messenger) mới được chứa nội dung quảng bá; Message Tags "may not be used to send promotional content, including … deals, offers, coupons, and discounts"; muốn gửi quảng bá ngoài cửa sổ → One-Time Notification hoặc Sponsored Messages (trang này) | ⚠ **Lệch/outdate**: cách còn đúng là Marketing Messages (xem hàng dưới). Lưu ý trang Send messages vẫn dẫn tới Sponsored Messages/One-Time Notification, nhưng FAQ Marketing Messages ghi Sponsored Messages "deprecated on July 31, 2024" → hai trang Meta chưa đồng bộ; Bài này không dùng 2 cách đó |
| Thay thế hợp lệ: gửi tin quảng bá ngoài cửa sổ [thay cho 09:36–11:11] | Marketing Message API for Messenger: gửi tin khuyến mãi tới **subscriber đã opt-in**; Meta **tính phí từng tin** gửi thành công; **chỉ tech provider** đã qua App Review mới tích hợp được; doanh nghiệp tại **Vietnam (VN)** nằm trong danh sách khu vực được phục vụ; người dùng ở EU/Nhật/Hàn/Úc/Anh thì không nhận được; mỗi Page gửi tối đa **1 tin/ngày/người dùng**; token subscriber không hết hạn trừ khi người dùng opt-out; mỗi tin có link opt-out do Meta đặt | **Bổ sung**: nếu muốn "1 tin/ngày" đúng chính sách thì phải dùng Marketing Messages (trả phí, qua đối tác). Mức tối đa 1 tin/ngày **khớp** ý "mỗi ngày một tin" của giảng viên; "3–6 tháng" **không đối chiếu được** (Meta nêu token không hết hạn trừ khi opt-out) |
| Xin quyền bằng tiêu đề "Nhận thông tin cập nhật đơn hàng…" rồi dùng quyền để gửi khuyến mãi [02:03–02:36, 06:12–06:25, 11:14–11:20] | Marketing Message API — Grow audience: "To send marketing messages you need people who have agreed to receive marketing communication from your business"; cách tăng subscriber: Custom Audience upload (email/SĐT, tối thiểu 100 khách khớp để lấy token), quảng cáo Click-to-Messenger, yêu cầu opt-in (template `notification_messages`), tự động hóa của Meta | ⚠ **Có rủi ro vi phạm** [INFERENCE]: opt-in cho chủ đề "cập nhật đơn hàng" rồi gửi khuyến mãi là gửi nội dung khác mục đích đã xin; Meta yêu cầu khách đồng ý nhận **marketing**. Thông báo đơn hàng hợp lệ nên gửi bằng **Utility Messages** (không chứa marketing) |
| Tin cập nhật đơn hàng (thời gian, địa điểm, quá trình đơn) [06:43–07:22] | Utility Messages: mẫu (template) cho cập nhật đơn/tài khoản, nhắc lịch hẹn/sự kiện; có thể dùng mẫu của Meta (ví dụ `order_confirmation_1`, usecase `DELIVERY_CONFIRMATION`); cần quyền `page_utility_messaging`; "Utility messages must not contain marketing materials" | **Bổ sung**: cập nhật đơn nên đi qua Utility Messages, không dùng nút Recurring; xem [DMT Bài 28](../../dmt-automation-va-ai-nang-cao/notes/bai-28-ban-thong-tin-mua-hang-qua-messenger-khi-khach-hang-mua-hang-tren-website-landingpage-hoac-cua-hang-offline-phan-1.md) |
| Nội dung xin quyền ở dạng popup/tin có nút "Nhận tin nhắn" giống Mega Digital [03:02–04:07] | Marketing Messages: opt-in qua template `notification_messages` (có `title`, `image_url`, `notification_messages_timezone`), webhook `messaging_optins`; "Opt-in Requests: khách phải nhắn tin cho Page trước" | **Khớp một phần**: cấu trúc ảnh + tiêu đề + nút tương tự template opt-in; nhưng Meta gọi đây là opt-in marketing (token subscriber), và hiện chỉ qua tech provider onboard |
| Block "ok"/"stop" (khi khách bấm nhận / khi khách tắt thông báo) [04:34–04:59] | Marketing Messages FAQ: khách opt-out bất cứ lúc nào bằng link đi kèm mỗi tin marketing; "We currently do not send opt-out webhooks" | **Bổ sung**: với marketing messages Meta chưa gửi webhook opt-out, nên block "stop" kiểu Recurring cũ không có điểm kích hoạt tương ứng [INFERENCE] |
| Sự kiện Purchase/Add to Cart như Bài 06–07 [00:16–00:25] | (đối chiếu chi tiết ở Bài 06–07) | Xem lại Bài 07: thẻ POST_PURCHASE_UPDATE bị lỗi code 100 từ 27/04/2026; cách bắn sự kiện qua Page Event/Pixel cũ cần kiểm tra lại |
| "Mỗi ngày một thẻ" / chỉ gửi 1 block mỗi lần [10:16–10:26] | Marketing Messages FAQ: mỗi Page gửi tối đa 1 marketing message/ngày cho một người dùng; riêng Recurring giai đoạn thu hẹp: 1 tin/48 giờ | **Khớp một phần / Outdate**: mức 1 tin/ngày chỉ còn ở marketing messages (trả phí); quota Recurring đã bị hạ xuống 1 tin/48 giờ rồi ngừng |

Nguồn:
- [Meta — Messenger Platform: Send messages](https://developers.facebook.com/documentation/business-messaging/messenger-platform/send-messages)
- [Meta — Messenger Platform and IG Messaging API policy](https://developers.facebook.com/documentation/business-messaging/messenger-platform/policy)
- [Meta — Marketing Message API for Messenger (tổng quan)](https://developers.facebook.com/documentation/business-messaging/messenger-platform/marketing-messages-on-messenger)
- [Meta — Marketing Message API FAQ (Recurring Notifications deprecation, Utility vs Message Tags)](https://developers.facebook.com/documentation/business-messaging/messenger-platform/marketing-messages-on-messenger/faq)
- [Meta — Grow your Audience for Marketing Message API](https://developers.facebook.com/documentation/business-messaging/messenger-platform/marketing-messages-on-messenger/grow-marketing-messages-audience)
- [Meta — Send a utility message](https://developers.facebook.com/documentation/business-messaging/messenger-platform/send-messages/utility-messages)

## 8. Nội dung xác nhận hoặc bổ sung từ màn hình

- Chữ nguyên văn của block Recurring, tin xin quyền, tin xác nhận "ok", block "upsale" và màn hình Broadcast chỉ có trên màn hình (mục 4–6).
- Tên thuộc tính `{{send-daily-messenger}}` chỉ xác nhận được từ màn hình (frame 007, 011, 024); ASR nghe là "linh/sen".
- Nhóm block và cấu trúc luồng (Json API → Split → Page Event → Facebook Pixel → Go To Block → Recurring → ok) chỉ có trên màn hình (frame 019, 021).
- Tin nhắn thật của khách trong cửa sổ chat chỉ thấy một phần (frame 013, 016) — phần giữa tin xin quyền bị che.
- **Không chép:** ID Page/bot hiển thị cạnh tên bot và tên Page thử (frame 004, 012–016, 019–024); URL ảnh S3 của Smax (frame 007, 010–015); tên và ảnh hồ sơ các tài khoản/bạn bè trên bảng tin Facebook (frame 013, 016); thông tin phiên Smax và Facebook của người quay.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 9. Điểm đã xác minh / cần xem lại

- ASR: "Recruiting/rùi cưỡi/rờ cu ring" = **Recurring**; "Megadigital/Megaditor" = Mega Digital; "PAD" = Page; "linh/sen/nò tham" = thuộc tính `{{send-daily-messenger}}` / N-Time; "mét/mess" = Messenger; "thẻ" = tin/block (card); "ây/a-đô" = Add to Cart; "tu cạp" = Add to Cart; "go to blog" = Go To Block; "xe đắp/mục áp xe" = upsale; "Start" = bắt đầu/gửi; "Pape" = Page; "tích" = tag/thẻ ⚠.
- ⚠ Thời hạn Recurring "3 tháng hay 6 tháng" là lời giảng viên không chắc [00:52]; Meta không nêu con số này trong các trang đã đọc.
- ⚠ Đoạn [08:20–08:48] về hai trường hợp Add to Cart/Purchase và việc "nối CRM" ASR rất lủng củng; nội dung đã diễn giải theo frame 017–021.
- ⚠ Tin xin quyền ở frame 013 bị cửa sổ chat che nên không chép được nguyên văn phần giữa.
- ⚠ Video không chạy broadcast thật (chỉ dừng ở bước cấu hình, nút "Lên lịch (1 Mess)" chưa bấm); không có bằng chứng tin được gửi ngoài cửa sổ 24 giờ.
- ⚠ Video không kiểm tra Events Manager; không xác nhận sự kiện Purchase sau khi nối Recurring.
- ⚠ Không tìm được trang Meta riêng về Recurring Notifications còn truy cập được (404); thông tin Recurring dựa trên FAQ Marketing Message API. Không xác minh được Smax có chuyển sang Marketing Messages hay chưa [INFERENCE: nút "N-Time" trong video là tính năng Recurring cũ].
- ⚠ FAQ Meta ghi hai mốc ngày (12/01/2026 và 10/02/2026) cho việc ngừng Recurring Notifications/thẻ — ghi chú giữ cả hai, không tự thống nhất.
