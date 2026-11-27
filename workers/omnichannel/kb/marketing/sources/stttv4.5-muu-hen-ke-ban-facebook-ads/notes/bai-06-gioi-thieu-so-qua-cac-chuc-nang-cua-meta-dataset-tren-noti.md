# Bài 06 — STTTv4.5: Giới thiệu sơ qua các chức năng của Meta Dataset trên Noti

> Nguồn: `videos/Bài 06 STTTv4.5 – Giới thiệu sơ qua các chức năng của Meta Dataset trên Noti.mp4` (02:40). Transcript: `transcripts/bai-06.md`. Ảnh màn hình: `frames/bai-06/` (1 frame) + frame lấy thêm tại 00:30, 01:10, 01:50, 02:30.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **Meta Conversions API**, **lấy tài liệu Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 04](bai-04-huong-dan-cai-dat-meta-dataset-noti-nang-cao-de-day-du-lieu.md), [Bài 05](bai-05-huong-dan-lay-key-de-su-dung-meta-dataset.md), [Bài 02](bai-02-noi-dung-khoa-hoc.md) (dữ liệu cần cho tin nhắn/chuyển đổi).

## 1. Tóm tắt

- Node **Meta Dataset - noti.vn** được viết dựa trên **API của Meta (Conversions API)**; giúp đẩy dữ liệu mà không phải viết code [00:02–00:14], [02:14–02:27].
- **Event Name**: nhiều loại sự kiện chuẩn — Purchase, thêm thông tin thanh toán, bắt đầu thanh toán, thêm vào giỏ hàng, hoàn tất đăng ký, Contact… [00:14–00:24].
- **Action Source**: hỗ trợ đủ loại; khoá chỉ dùng **Website** và **Business Messaging** (kèm Messaging Channel) [00:24–00:38].
- **User Data**: email, SĐT, họ tên, giới tính, ngày sinh, city, state, country, zip, External ID; web thêm **Client IP, User Agent, FBC, FBP**; tin nhắn dùng **Page ID** và **Page Scoped User ID** [00:41–01:21].
- **Custom Data**: Value, Currency (VND), Content Type (Product) [01:23–01:45].
- **Attribution Data**: campaign ID, adset ID, ad ID — đẩy dữ liệu gắn với chiến dịch/nhóm quảng cáo/quảng cáo [01:46–02:05].

## 2. Sơ đồ cấu trúc node

```mermaid
flowchart LR
  N["Meta Dataset - noti.vn (Send Event)"] --> E["Event Name: Purchase, AddPaymentInfo, InitiateCheckout, AddToCart, CompleteRegistration, Contact…"]
  N --> A["Action Source: Website / Business Messaging (+ Messaging Channel)…"]
  N --> T["Event Time"]
  N --> U["User Data"]
  N --> C["Custom Data: Value, Currency, Content Type"]
  N --> AT["Attribution Data: Campaign ID, Adset ID, Ad ID"]
  N --> AO["Advanced Options"]
  U --> UW["Web: IP, User Agent, FBC, FBP"]
  U --> UM["Mess: Page ID, Page Scoped User ID"]
```

## 3. Chi tiết các nhóm trường (chép từ màn hình)

### 3.1. Sự kiện và nguồn [00:02–00:38] (frame 00:30)
- Event Name (theo lời giảng): purchase, thêm thông tin thanh toán, ⚠ "thêm hướng thức thanh toán", thêm vào giỏ hàng, hoàn tất đăng ký, contact… [00:14–00:24].
- Dropdown **Action Source** (frame 00:30): `Website`, `Email`, `App`, `Phone Call`, `Chat`, `Physical Store`, `System Generated`, `Business Messaging`.
- Khoá dùng **Website** (1) và **Business Messaging** (2) [00:31–00:38]; chọn Business Messaging thì có thêm **Messaging Channel**: `Facebook Messenger` (frame 01:50).

### 3.2. User Data [00:41–01:21] (frame 01:10)
- Theo lời giảng: email, số điện thoại, họ tên, giới tính, ngày sinh, city, state, country, zip code, External ID [00:41–01:01].
- Dropdown (frame 01:10, phần cuối danh sách): `Postal Code`, `External ID`, `Client IP Address`, `Client User Agent`, `FBC (Facebook Click ID)`, `FBP (Facebook Browser ID)`, `Page ID`, `Page Scoped User ID`.
- Web: IP, user agent, FBC, FBP [01:01–01:11]; nguồn tin nhắn: **Page ID** và **Page Scoped User ID** [01:11–01:21].

### 3.3. Custom Data [01:23–01:45] (frame 01:50)
- `Value` (giá trị đơn, ví dụ `0`), `Currency` (`VND`), `Content Type` (`Product`) [01:23–01:45].

### 3.4. Attribution Data [01:46–02:05]
- Đẩy kèm **campaign ID, adset ID, ad ID** — gắn sự kiện với chiến dịch, nhóm quảng cáo, quảng cáo [01:46–02:05].

## 4. Đối chiếu tài liệu chính thức Meta (chuẩn)

| Điểm trong bài | Tài liệu chính thức Meta | Kết luận |
|---|---|---|
| Action Source: Website, Email, App, Phone Call, Chat, Physical Store, System Generated, Business Messaging | Server event `action_source` gồm các giá trị `website`, `email`, `app`, `phone_call`, `chat`, `physical_store`, `system_generated`, `business_messaging`… | **Khớp** |
| Business Messaging + Messaging Channel; dùng Page ID + Page Scoped User ID | CAPI for Business Messaging: `action_source: "business_messaging"`, `messaging_channel: "messenger"`, `user_data.page_id`, `page_scoped_user_id` | **Khớp** |
| Web dùng Client IP, User Agent, FBC, FBP | Customer information parameters: `client_ip_address`, `client_user_agent` (**bắt buộc** với sự kiện website), `fbc`, `fbp` — đều **không hash**; email/SĐT/tên… phải **hash SHA-256** | Khớp; [INFERENCE] cần kiểm tra node có tự hash các trường PII hay không |
| Custom Data: Value, Currency, Content Type Product | Custom data: `value` và `currency` (ISO 4217) **bắt buộc với Purchase**; `content_type` là `product` hoặc `product_group` | **Khớp** |
| Attribution Data: campaign/adset/ad ID | Meta Payload Helper có nhóm **Attribution Data Parameters** ("for ads attribution or ads delivery optimization"), gồm `attribution_share`… và ID quảng cáo | Khớp hướng; dùng ID thật của quảng cáo đã đưa khách đến — gắn ID tuỳ ý cho đơn không đến từ quảng cáo đó là sai dữ liệu [INFERENCE] |

Nguồn: [Meta — Server event parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event); [Meta — Conversions API for Business Messaging](https://developers.facebook.com/documentation/ads-commerce/conversions-api/business-messaging); [Meta — Customer information parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/customer-information-parameters); [Meta — Custom data parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/custom-data); [Meta — Payload Helper](https://developers.facebook.com/documentation/ads-commerce/conversions-api/payload-helper).

## 5. Nội dung xác nhận hoặc bổ sung từ màn hình

- Danh sách Action Source, danh sách User Data, cấu hình Custom Data/Messaging Channel chỉ có trên màn hình.
- **Không chép:** tên miền/URL workflow n8n của giảng viên, giá trị Dataset ID/Access Token, thông báo cá nhân hiện góc màn hình.
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 6. Điểm đã xác minh / cần xem lại

- "nốt" = node; "cốt lại" = code lại; "dọa hàng" = giỏ hàng; "action suộc" = action source; "user angle" = user agent; "FPC, FPP" = FBC, FBP; "biến phép sinh" ⚠ = business messaging; "PES ID, SCOPE User ID" = Page ID, Page Scoped User ID; "asset ID" = adset ID; "SID" ⚠ = ad ID.
- ⚠ [00:14–00:24] danh sách Event Name chỉ nghe qua lời giảng, không có frame mở dropdown.
