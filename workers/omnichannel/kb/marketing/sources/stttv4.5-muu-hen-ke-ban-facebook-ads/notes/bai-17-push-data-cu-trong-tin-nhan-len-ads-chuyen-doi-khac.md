# Bài 17 — STTTv4.5: Push data cũ trong tin nhắn lên Ads chuyển đổi khác

> Nguồn: `videos/Bài 17 STTTv4.5 – Push data cũ trong tin nhắn lên Ads chuyển đổi khác.mp4` (09:08). Transcript: `transcripts/bai-17.md`. Ảnh màn hình: `frames/bai-17/` (29 khung hình: sơ đồ Lark, Trình quản lý quảng cáo, điện thoại, phần mềm chat, n8n).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **Meta** (Conversions API, Ads Manager), **lấy tài liệu Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 14](bai-14-push-data-cu-tu-quang-cao-tin-nhan-nay-len-ads-tin-nhan-khac.md) (node đẩy tin nhắn), [Bài 15](bai-15-push-data-cu-tu-quang-cao-chuyen-doi-nay-len-ads-chuyen-doi-khac.md) (node đẩy chuyển đổi), [Bài 16](bai-16-push-data-cu-tu-quang-cao-chuyen-doi-nay-len-ads-tin-nhan-khac.md) (chiều ngược: data chuyển đổi → Ads mess), [Bài 13](bai-13-luu-y-khi-day-du-lieu-cu-len-dataset.md) (lưu ý).

## 1. Tóm tắt

- Dùng **data cũ từ Messenger** đẩy lên **quảng cáo chuyển đổi web** đang chạy — "campaign khá hay", nhưng tùy doanh nghiệp có phù hợp hay không [00:03–00:28].
- Setup: **Chiến dịch Doanh số** → nhóm quảng cáo chuyển đổi **Trang web**, dataset, sự kiện **Hoàn tất lượt mua** → quảng cáo **tạo bài mới** (không dùng bài cũ) có URL website và bật **Tiện ích bổ sung trên trình duyệt: Messenger** (nút gửi tin nhắn trên landing) [00:38–05:29].
- Khách bấm nút Messenger trong landing → thành hội thoại có gắn **AD ID** của quảng cáo chuyển đổi (kiểm chứng trên phần mềm chat) [05:34–08:16].
- Đẩy data: dùng node tin nhắn (Bài 14), chỉ thay **Campaign ID / Ad Set ID / Ad ID** bằng ID của quảng cáo chuyển đổi; data chuyển đổi thì dùng node chuyển đổi (Bài 15) [08:16–08:49].
- Điều kiện tiên quyết: **chờ quảng cáo duyệt và cắn tiền rồi mới đẩy** — "đừng ai put sớm, chết đấy" [08:49–08:59].

## 2. Sơ đồ

Lark (frame 001, nguyên văn):

```mermaid
flowchart LR
  QTN["Quảng cáo tin nhắn"] -->|"tạo ads"| DUYET["Ads duyệt và cắn tiền"]
  QCD["Quảng cáo chuyển đổi"] -->|"tạo ads"| DUYET
  DUYET --> PUSH["Push data cũ"]
  DCD["Data chuyển đổi"] --> AM["Ads mess"]
  AM --> L1["Content Ads có liên kết"]
  AM --> L2["Trong tin nhắn cho chứa liên kết"]
  DCM["Data cũ mess"] --> ACW["Ads chuyển đổi website"]
```

Luồng khách trong bài [INFERENCE từ demo]:

```mermaid
flowchart LR
  AD["Quảng cáo Doanh số (chuyển đổi web)"] -->|"Tìm hiểu thêm"| LP["Landing/website (trình duyệt trong app)"]
  LP -->|"đặt hàng trên web"| WEB["Chuyển đổi web (Pixel/dataset)"]
  LP -->|"nút Messenger"| MS["Hội thoại Messenger có AD ID"]
  MS -->|"chốt đơn trong chat"| CAPI["Purchase business_messaging (n8n) gán AD ID quảng cáo chuyển đổi"]
```

## 3. Tạo chiến dịch chuyển đổi [00:31–01:30] (frame 002–003)

- Trong tài khoản quảng cáo có sẵn chiến dịch "test nhỏ" (frame 002) [00:31–00:47].
- Tạo **Chiến dịch Doanh số** (chạy chuyển đổi) → nhóm quảng cáo: vị trí chuyển đổi **Trang web**, **Tập dữ liệu** (dataset), sự kiện **Hoàn tất lượt mua** [00:38–01:12].
- Theo giảng viên: kiểu này chỉ hiệu quả với quảng cáo **tạo trong Trình quản lý quảng cáo**, không chạy được **bài cũ** → chọn **tạo bài** [01:14–01:30].

## 4. Quảng cáo: nội dung, đích đến, nút Messenger [01:34–05:29] (frame 004–015)

- Thêm "nút Mess" trong trang đích: quảng cáo vừa chạy chuyển đổi, vừa có nút gửi tin nhắn bên dưới landing khi khách mở website [01:41–01:54].
- Chọn ảnh từ thư viện (frame 005, "Tệp phương tiện"), copy nội dung bài có sẵn vào **Văn bản chính**, điền **Tiêu đề**, **Mô tả**, **Nút kêu gọi hành động** "Tìm hiểu thêm" (frame 006–010) [01:56–03:32].
- **Đích đến** (frame 011–012, nguyên văn): "Trang web — Chuyển mọi người đến trang web của bạn"; **"* URL trang web"** (website của giảng viên); ☑ "Tối ưu hóa đích đến trên trang web"; "Liên kết hiển thị"; **"Tiện ích bổ sung trên trình duyệt — Khi nhấn vào quảng cáo, mọi người sẽ thấy trang web của bạn. Bạn có thể bổ sung phương thức liên hệ vào trình duyệt này để mọi người dễ dàng kết nối với bạn."** với các lựa chọn: Không thêm / Gọi / **Messenger** ("Thêm nút Messenger trên trang web của bạn", đang chọn) / Instagram Direct / WhatsApp / Mẫu phản hồi tức thì (gợi ý) [03:32–04:26].
- Theo giảng viên: nút Messenger **chỉ thấy trên thiết bị di động** → chọn **vị trí hiển thị trên di động** (tùy cách target) [04:10–04:48]. Frame 013–014: mục vị trí quảng cáo, Nền tảng Facebook/Instagram/Audience Network/Messenger/Threads.
- Frame 015: mục **Theo dõi** — ☑ Sự kiện trên trang web (dataset của page), ☑ Sự kiện offline.
- Nội dung phải là **quảng cáo chuyển đổi** (nút Tìm hiểu thêm/Mua ngay…) rồi **Đăng** [05:17–05:34].

## 5. Kiểm chứng hội thoại có AD ID [05:34–08:16] (frame 016–024)

- Người bấm nút gửi tin nhắn trong landing đều tính **một lượt nhắn tin đến**, và khách đó kèm theo **AD ID** ("SID" trong ASR ⚠) [05:39–06:00].
- Demo trên điện thoại (frame 018–021): bài quảng cáo trên Facebook → bấm "Tìm hiểu thêm" → mở website trong trình duyệt của app, phía dưới có nút **Messenger** → mở chat, tin nhắn chào mừng tự động (với các câu hỏi gợi ý) và dòng "Bạn đã mở cuộc trò chuyện này thông qua quảng cáo…" → nhắn "test" [06:16–06:48].
- Trên phần mềm chat (frame 023): hội thoại vừa nhắn hiện bài quảng cáo bắt được; copy **ID bài** rồi Ctrl+F trên Trình quản lý quảng cáo → khớp đúng quảng cáo này [07:12–07:50].
- Diễn giải theo giảng viên: khách đặt hàng trên landing → **một chuyển đổi trên web**; khách bấm nút gửi tin nhắn rồi chốt đơn trong chat → **một chuyển đổi trên Meta** [07:52–08:16].

## 6. Đẩy data cũ bằng n8n [08:16–08:59] (frame 025–029)

- Canvas n8n (frame 025/027/029) có 2 nhóm: **Push Dataset Messenger** (When clicking 'Execute workflow' / Schedule Trigger → Wait → Get row(s) in sheet → Limit → `Dataset - Push campaign mới` → Update row in sheet) và **Push Dataset Chuyển đổi** (Schedule Trigger1 → Wait1 → Get row(s) in sheet1 → Limit1 → HTTP Request2 → `Dataset - Push campaign cđ1` → Update row in sheet).
- Data từ tin nhắn: dùng node Messenger, kéo xuống **Attribution Data** và chỉ thay **Campaign ID**, **Ad Set ID**, **Ad ID** bằng ID của quảng cáo chuyển đổi rồi gửi [08:21–08:37]. Cấu hình node (frame 026, nguyên văn):

| Trường | Giá trị |
|---|---|
| Event Name | `Purchase` |
| Action Source | `Business Messaging` |
| Messaging Channel | `Facebook Messenger` |
| Event Time | `{{Math.floor(Date.now() / 1000)}}` |
| User Data → Page ID | `{{ $json.page_id }}` |
| User Data → Page Scoped User ID | `{{ $json.psid }}` |
| Custom Data → Value | `{{ $json.money }}` |
| Currency | `VND` |
| Content Type | `Product` |
| Attribution Data | Campaign ID / Ad Set ID / Ad ID (ID của quảng cáo đích — không chép) |
| Advanced Options | No properties |

- Data chuyển đổi thì dùng luồng chuyển đổi bên dưới (node `Dataset - Push campaign cđ1`, frame 028: External ID, Client IP Address, Client User Agent, FBP, Value, Currency `VND`, Content Type `Product`, Attribution Data) và thay ID tương tự [08:37–08:49].
- **Tiên quyết**: quảng cáo phải được duyệt và **cắn tiền** rồi mới đẩy [08:49–08:59].

## 7. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Khách vào chat từ quảng cáo → hội thoại mang AD ID | Messenger `messaging_referrals`: vào thread từ quảng cáo thì `referral` có `ad_id`, `source: ADS` | **Khớp** cho quảng cáo Click-to-Messenger; với nút Messenger trong trình duyệt (browser add-on) — giảng viên kiểm chứng thực tế bằng phần mềm chat, tài liệu chưa đối chiếu được ⚠ |
| Sự kiện chat gửi `Purchase` + `business_messaging` + `page_id` + `page_scoped_user_id` | Business Messaging CAPI hỗ trợ Purchase, yêu cầu page_id + page_scoped_user_id; Purchase cần value + currency | **Khớp** về cấu trúc |
| Gán Campaign/Ad Set/Ad ID của quảng cáo chuyển đổi cho **data cũ** trong tin nhắn | Sự kiện messaging chỉ nên đại diện tương tác trong thread; cam kết dữ liệu chính xác; Business Tools Terms | ⚠ **Lệch** (như Bài 11/14/15/16): khách cũ không đến từ quảng cáo này |
| `Event Time` = `Date.now()` cho đơn cũ | `event_time` = thời điểm sự kiện thật, tối đa 7 ngày | ⚠ **Lệch** |
| Nút Messenger chỉ thấy trên di động | Mô tả trên màn hình: tiện ích "bổ sung phương thức liên hệ vào **trình duyệt** này" (trình duyệt trong app) | ⚠ **Chưa xác minh** bằng tài liệu; hợp lý [INFERENCE] vì in-app browser chỉ có trên app di động |
| Bài cũ không dùng được, phải tạo bài mới | — | ⚠ **Chưa xác minh** (kinh nghiệm giảng viên) |

Nguồn: [Meta — Conversions API for Business Messaging](https://developers.facebook.com/documentation/ads-commerce/conversions-api/business-messaging); [Meta — Server event parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event); [Meta — Custom data](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/custom-data); [Meta — Conversions API Best Practices](https://developers.facebook.com/documentation/ads-commerce/conversions-api/best-practices); [Meta Business Tools Terms](https://www.facebook.com/legal/businesstech). Về `messaging_referrals` xem đối chiếu ở [STTTv4 Bài 11](../../stttv4-automation-va-ai/notes/bai-11-huong-dan-su-dung-template-content-ai.md).

## 8. Nội dung xác nhận hoặc bổ sung từ màn hình

- Cấu hình đích đến/tiện ích trình duyệt, cấu hình node, canvas n8n và demo điện thoại chỉ có trên màn hình.
- **Không chép:** Campaign/Ad Set/Ad ID, ID tài khoản quảng cáo, Dataset/Pixel ID, ID bài viết, PSID/page ID, giá trị IP/user agent/fbp/hash trong OUTPUT node chuyển đổi, nội dung bài quảng cáo, tên chiến dịch cũ, danh sách tên khách hàng và tin nhắn trên phần mềm chat, tên người dùng Messenger.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 9. Điểm đã xác minh / cần xem lại

- ASR: "Chuyên dịch danh số" = Chiến dịch Doanh số; "Hoàn tất lực mua" = Hoàn tất lượt mua; "nút MET/mét" = nút Messenger; "Nói ti.edu.vn/nighty.vn" = website của giảng viên; "SID" ⚠ = AD ID; "like chat" ⚠ = phần mềm chat; "cam ID/Access ID/Add ID" = Campaign/Ad Set/Ad ID; "lương" = luồng.
- ⚠ Video không chạy node với ID quảng cáo chuyển đổi và không xem kết quả trên Trình quản lý quảng cáo.
- ⚠ Giảng viên hẹn demo loại quảng cáo hiện ra khi bấm nút Messenger "ngay sau video này" [05:10–05:15].
