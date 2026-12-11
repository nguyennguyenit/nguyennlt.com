# Bài 04 — Super Ads: Dataset và CAPI

> STTTv4 bài 17 dùng **cùng video** với Super Ads v1 Bài 4 (mã video Bunny `7214b09c-bdb3-4105-949b-0e2f5b0238a3`). Nội dung dưới đây chép từ [ghi chú Super Ads](../../super-ads-v1/notes/bai-04-dataset-va-capi.md); timestamp giữ nguyên.

> Nguồn: `Bài 4 Super Ads – Dataset và CAPI.mp4` (09:38). Transcript: `transcripts/bai-17.md`. Ảnh màn hình: `frames/bai-17/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Meta:** = đối chiếu tài liệu chính thức của Meta. Khi lời giảng/slide khác tài liệu Meta, **lấy Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.

## 1. Tóm tắt

- Bài giải thích hai cụm từ hay bị nhầm từ đầu 2024: **dataset** và **CAPI** (Conversions API) [00:03–00:30].
- **Dataset** = "kho" chứa sự kiện từ nhiều nguồn (tin nhắn, website, mua hàng offline, ứng dụng) [00:39–01:31; 04:55–05:48].
- **CAPI** = **phương thức** truyền tải và xử lý sự kiện từ các nguồn để đẩy về dataset — "người vận chuyển" xếp hàng vào kho. CAPI **khác hoàn toàn** dataset [06:00–07:26].
- Hiểu sai hai khái niệm này dẫn tới mô tả sai khi thuê đơn vị ngoài làm tracking, bàn giao sự kiện không đúng [08:01–09:16].

## 2. Sơ đồ "Hiểu đúng về Dataset và Conversion API - CAPI" (frame 002–006)

```mermaid
flowchart LR
  DS[("Dataset")] --> N["nguồn dữ liệu"]
  DS --> CC["Cơ chế đẩy"]
  N --> TN["Sự kiện trong tin nhắn"] --> TN1["mua hàng / lead"]
  N --> WEB["Sự kiện trên website"]
  WEB --> PX["pixel (sự kiện trên trình duyệt)"]
  WEB --> API["api chuyển đổi (lead, giỏ hàng,<br/>mua hàng, thanh toán ..)"]
  N --> OFF["Sự kiện mua hàng Offline"]
  N --> APP["Sự kiện trong ứng dụng<br/>(app mobi)"]
  CC --> C1["Giống hệt với pixel từ 2024 trở về trước"]
  CC --> C2["Dataset 2024 chỉ là gom tất cả về một<br/>mối để dễ dàng quản lý"] --> C3["Và có thêm nguồn từ messenger"]
  SRC["4 nguồn sự kiện<br/>(khung cam)"] --> CAPI{"Conversion API<br/>CAPI"} --> DS
```

Ghi chú: trên bảng, khung cam bao 4 ô sự kiện (tin nhắn, website, offline, ứng dụng) có mũi tên đi lên ô **Conversion API – CAPI**, rồi từ CAPI đi xuống **Dataset**. Ô "nguồn" ở frame 001 sau đó được sửa thành "nguồn dữ liệu" (frame 002).

## 3. Dataset

### 3.1. Nguồn dữ liệu [00:39–01:31]

| Nguồn | Lời giảng |
|---|---|
| Sự kiện trong tin nhắn | Tin nhắn trên fanpage [00:49–00:53] |
| Sự kiện trên website | Website của doanh nghiệp [00:53–00:59] |
| Sự kiện mua hàng offline | Mua tại cửa hàng: đơn vị bán offline hoàn toàn có thể đẩy sự kiện khách mua offline lên dataset [01:01–01:20] |
| Sự kiện trong ứng dụng (app mobi) | Đơn vị làm app điện thoại cũng đẩy được sự kiện từ ứng dụng lên dataset [01:20–01:31] |

- Giảng viên chỉ đưa ra **4 nguồn hay dùng nhất**; thực tế dataset có nhiều nguồn hơn [05:20–05:25].
- **Meta:** đúng — dataset kết nối và quản lý sự kiện từ nhiều nguồn: website, ứng dụng di động, cửa hàng (offline), nhắn tin doanh nghiệp. Nguồn: [Meta — Conversions API for Business Messaging (Set up Dataset)](https://developers.facebook.com/documentation/ads-commerce/conversions-api/business-messaging); [Meta — Conversions API](https://developers.facebook.com/documentation/ads-commerce/conversions-api).

### 3.2. Sự kiện trong tin nhắn [01:33–01:44]

- Gồm **mua hàng** và **lead** — lead là khách để lại số điện thoại hoặc email.
- **Meta:** Conversions API cho nhắn tin doanh nghiệp (Messenger, Instagram, WhatsApp) có các sự kiện như `Purchase`, `LeadSubmitted`, `QualifiedLead`, `AddToCart`, `InitiateCheckout`, `ViewContent`, `OrderCreated`, `OrderShipped`, gửi với `action_source = business_messaging`. "Mua hàng / lead" là hai sự kiện giảng viên dùng nhiều, không phải toàn bộ. Nguồn: [Meta — Conversions API for Business Messaging](https://developers.facebook.com/documentation/ads-commerce/conversions-api/business-messaging).

### 3.3. Sự kiện trên website: pixel và API chuyển đổi [01:45–03:29]

Giảng viên nói phần này "hơi lằng nhằng", gồm cả **pixel** và **API chuyển đổi**:

- **Pixel** = sự kiện trên trình duyệt; theo giảng viên gồm các sự kiện cơ bản: xem trang (PageView), xem nội dung (ViewContent), thời gian on-site / time on page [02:00–02:33].
- **API chuyển đổi** = theo giảng viên là các sự kiện hành động của người dùng dẫn tới mua hàng: lead (điền form), thêm giỏ hàng, mua hàng (Purchase), thanh toán [02:33–03:06].
- Theo giảng viên: pixel **cũng bắt được sự kiện mua hàng nhưng chậm hơn**; chạy chuyển đổi thì gắn **cả pixel và Conversion API**, khi đó hệ thống **lọc trùng** và đẩy một sự kiện lên [03:11–03:29].

**Meta (chuẩn):**
- Pixel (trình duyệt) và Conversions API (máy chủ) **đều gửi được cùng các sự kiện** — Pixel cũng gửi `Purchase`, CAPI cũng gửi `PageView`/`ViewContent`. Cách chia "pixel = sự kiện xem trang, API = sự kiện mua" là cách giảng viên hay cấu hình, **không phải giới hạn** của hai công cụ. Ví dụ trong tài liệu Meta: `fbq('track', 'Purchase', …)` là Pixel gửi sự kiện mua.
- Meta **khuyến nghị dùng cả hai** ("redundant setup") và **bắt buộc thiết lập khử trùng lặp** khi gửi cùng một sự kiện qua cả Pixel và CAPI: hai sự kiện được coi là trùng khi khớp `event_name` và `event_id` (Pixel `eventID` = CAPI `event_id`), hoặc dùng nhất quán `fbp`/`external_id`. Việc "lọc trùng" **không tự động đúng** nếu không gắn các tham số này. Không gửi cùng sự kiện hai lần thì không cần khử trùng lặp.
- Tài liệu Meta không nêu "Pixel bắt mua hàng chậm hơn"; Meta chỉ nói khi hai sự kiện không khác nhau đáng kể thì thường ưu tiên sự kiện đến trước. Nhận định "chậm hơn" là kinh nghiệm của giảng viên.
- Nguồn: [Meta — Deduplicate Pixel and Server Events](https://developers.facebook.com/documentation/ads-commerce/conversions-api/deduplicate-pixel-and-server-events).
- `TimeOnPage_*` không phải sự kiện chuẩn của Meta, là sự kiện tùy chỉnh do website tự gửi (xem Bài 01, mục 5).

### 3.4. Cơ chế đẩy [03:29–04:45]

- Theo giảng viên, dataset **mới ra từ đầu năm 2024**; trước 2024 vẫn là cơ chế **Pixel** và **Conversion API** [03:38–03:58].
- Cơ chế đẩy của dataset **giống hệt pixel cũ** (từ 2024 trở về trước), không khác gì [03:58–04:06].
- Dataset chỉ là **gom tất cả sự kiện, dữ liệu thời trước về một mối** để dễ quản lý: pixel, sự kiện mua hàng offline, tải số điện thoại lên… giờ gọi chung là dataset [04:06–04:45]; **thêm nguồn từ messenger** (frame 002).
- **Meta:** tài liệu hiện hành mô tả dataset là nơi kết nối và quản lý sự kiện từ nhiều nguồn; sự kiện máy chủ gắn với **dataset ID** và được xử lý như sự kiện gửi bằng Meta Pixel, SDK iOS/Android, offline event set hoặc tải file .csv. Hai tài liệu đã đọc **không nêu ngày ra mắt** dataset; mốc "đầu năm 2024" là của giảng viên. Nguồn: [Meta — Conversions API](https://developers.facebook.com/documentation/ads-commerce/conversions-api).

### 3.5. Ví dụ "kho hàng" [04:55–05:48]

- Dataset giống **một cái kho**; trong kho có nhiều **ngành sản phẩm** (tin nhắn, website, offline, ứng dụng…).
- Mỗi ngành xếp ở **một giá/hàng khác nhau**; mỗi loại sự kiện là một hàng trong kho.

## 4. Conversions API (CAPI) [06:00–07:43]

- "CAPI" là **viết tắt của Conversion API**, ngoài thị trường gọi tắt cho nhanh; hai tên là một [06:03–06:17].
- CAPI **khác hoàn toàn** dataset [06:22–06:31].
- CAPI là **một phương thức** để **truyền tải và xử lý** sự kiện từ các nguồn (khung cam) **đẩy về dataset** [06:33–06:57].
- Ví dụ: dataset là **kho**, CAPI là **người vận chuyển** — chở hàng từ các nguồn và **xếp phân loại** vào đúng chỗ trong kho [06:58–07:26].
- **Kết nối CAPI** thực chất là **kết nối một phương thức lấy dữ liệu** [08:01–08:06].
- **Meta:** đúng với tài liệu. Conversions API tạo kết nối giữa dữ liệu marketing của nhà quảng cáo (sự kiện website, app, nhắn tin doanh nghiệp, chuyển đổi offline) từ **máy chủ, nền tảng website, app hoặc CRM** tới Meta; một tích hợp gửi được nhiều loại sự kiện; sự kiện gắn với dataset ID. Nguồn: [Meta — Conversions API](https://developers.facebook.com/documentation/ads-commerce/conversions-api).
- Lưu ý: CAPI là **một** cách đưa sự kiện vào dataset; Pixel, SDK app, tải file .csv cũng đưa sự kiện vào (cùng nguồn trên). Sơ đồ của giảng viên vẽ mọi nguồn đi qua CAPI — đó là giản lược.

## 5. Vì sao phải phân biệt rõ [07:26–09:32]

- Trên mạng xã hội, trong các group, rất nhiều người nhầm lẫn dataset với CAPI; **kể cả một số nền tảng làm công cụ** cũng nhầm [07:26–08:01].
- Khi **thuê hoặc outsource** đơn vị ngoài làm, phải hiểu mình đang nói gì để mô tả đúng; không hiểu thì người ta làm sai, đến lúc bàn giao sự kiện không đúng — sai từ khâu mô tả [08:06–08:37].
- Kinh nghiệm giảng viên (cuối 2023 – giữa 2024, xử lý các case tối ưu và làm hệ thống dataset/tổng hợp dữ liệu chạy quảng cáo): khách hỏi "em ơi CAPI, anh ơi CAPI" nhưng thực ra đang nói về dataset, vì trên mạng dùng từ CAPI quá nhiều [08:41–09:16].
- Giảng viên nhấn mạnh phần này **cực kỳ quan trọng**, ảnh hưởng nhiều bài sau trong khoá [09:16–09:32].

## 6. Nội dung xác nhận hoặc bổ sung từ màn hình

- Tiêu đề: **"Hiểu đúng về Dataset và Conversion API - CAPI"** (frame 001).
- Toàn bộ sơ đồ (mục 2), đặc biệt nhánh "Cơ chế đẩy" và ô "Và có thêm nguồn từ messenger" — chữ trên bảng.
- Ô "api chuyển đổi (lead, giỏ hàng, mua hàng, thanh toán ..)" và "pixel (sự kiện trên trình duyệt)".
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 7. Điểm đã xác minh / cần xem lại

- "copy", "KP" trong transcript = **CAPI** [00:08–09:18].
- "API truyền đổi", "Conversion PA" = API chuyển đổi / Conversion API [01:55; 03:23].
- "clip" [01:41–01:44] = **lead** (theo màn hình "mua hàng / lead").
- "chương trình Việt" [02:03; 02:19] = trình duyệt (browser).
- "front page" [00:50] = fanpage; "website của London" [00:55] ⚠ — không rõ, có thể là "website của mình".
- "đèn tảng" [07:53] = nền tảng.
