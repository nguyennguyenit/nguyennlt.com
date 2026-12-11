# Bài 12 — Super Ads: Lưu ý khi upload data cũ lên dataset qua cổng business_messaging

> Nguồn: `Bài 12 Super Ads – Lưu ý khi upload data cũ lên dataset qua cổng business_messaging.mp4` (12:45). Transcript: `transcripts/bai-12.md`. Ảnh màn hình: `frames/bai-12/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Meta:** = đối chiếu tài liệu chính thức của Meta. Khi lời giảng/slide khác tài liệu Meta, **lấy Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.

## 1. Tóm tắt

- 5 lưu ý khi upload data cũ qua cổng **business_messaging**: page nối dataset qua partner (page và dataset nằm trong BM); dùng đúng dataset đã nối; **page nào dùng data của page đó**; **không fake số liệu**; data khách cũ **không upload sang dataset khác** qua cổng mess (cổng website thì được) [00:04–04:14].
- Lý do không chéo được: **PSID khác nhau theo từng page**; dataset cần đúng cặp **page ID + PSID** để tìm ra người dùng Facebook [04:14–08:09].
- Hai cổng cần dữ liệu **hoàn toàn khác nhau**: business_messaging cần `page_pid, pid, money`; website cần `phone, name, email, zipcode, location, ip, user agent, fbc, fbp, money, external_id…` [08:36–11:06].
- **"Thà không có còn hơn up sai"**: dataset tốt rất khó xây, up sai phải xây lại [11:35–12:41].

## 2. Danh sách lưu ý trên Lark (frame 023, chép nguyên văn)

**Tiêu đề:** "Lưu ý khi upload data cũ lên dataset qua cổng business_messaging"

1. Page phải nối với dataset thông qua các partner (QLBH, chatbot, chatpage ..). Page nằm trong BM, dataset tạo ra nằm trong BM.
2. Phải dùng dataset đã nối trước đó để upload data cũ
3. Data upload lên dataset phải là data của page (page nào dùng của page đó)
4. Data upload lên dataset không được fake số liệu (đúng 100%, thà không có còn hơn là up sai)
5. Data khách hàng cũ không upload được sang dataset khác (nếu dùng cổng business_messaging thì không up được nhưng dùng cổng website thì lại up được)

## 3. Giải thích từng lưu ý

### 3.1. Page nối dataset qua partner; page và dataset nằm trong BM [00:12–02:15] (frame 002–005)
- Partner: phần mềm quản lý bán hàng, chatbot, chat page — ví dụ Pancake, Smax ⚠, Nhanh ⚠, Haravan, Sapo, KiotViet ⚠ [00:20–00:41].
- Ví dụ POS cake: Cấu hình → **Sự kiện chuyển đổi** → **"Kết nối Meta CAPI"** (giống Bài 10) [00:41–00:59].
- **Page phải nằm trong một BM**, và khi tạo dataset thì **dataset nằm trong BM đó**; page phải ở BM với **quyền cao nhất**, không phải chỉ được cấp quyền sử dụng ⚠ [00:59–01:34].
- **Giữ BM** để tránh bị chết; dataset tạo qua partner hiện tên ngay trong phần **Sự kiện** của BM → nối với nó, dữ liệu sẽ đẩy lên đó [01:34–02:15].

### 3.2. Dùng dataset đã nối [02:15–03:08]
- Page đã liên kết dataset thì **data của page chỉ up được lên dataset đã liên kết**, up sang dataset khác không được [02:25–02:37].
- Theo giảng viên: một page **chỉ liên kết được một dataset** cho sự kiện trong tin nhắn; hiện chưa cho một page nối nhiều dataset; tương lai không biết [02:42–03:08].

### 3.3. Page nào dùng data page đó [03:08–03:15; 04:14–08:09] (frame 008–014)

```mermaid
flowchart LR
  ADS["Ads"] --> U["User Fb"]
  U --> PA["Page A<br/>(page_pid)"] --> MA["Mess ID A<br/>(pid)"]
  U --> PB["Page B<br/>(page_pid)"] --> MB["Mess ID B<br/>(pid)"]
  PA --> DA["Dataset A"]
  PB --> DB["Dataset B"]
  MA --> DA
  MB --> DB
  DA --> U
  DB --> U
```

- Cùng **một người dùng Facebook** nhắn tin cho **page A** thì tạo ra **mess ID (PSID) A**; nhắn cho **page B** tạo ra **PSID B** khác — bản chất là một người nhưng mỗi page một ID [04:43–06:07].
- Mỗi page liên kết một dataset (A → Dataset A, B → Dataset B); data page B chỉ up được lên Dataset B [06:07–06:37].
- Khi up lên, dataset cần **cặp dữ liệu này để "giải mã ngược"** ra đó là khách hàng nào trên Facebook; dùng PSID của page B để update dataset A thì **không có dữ liệu mapping**, không ra kết quả [06:37–07:10].
- Có map ra được người dùng thì quảng cáo mới biết **khách nào đã tiếp xúc quảng cáo**, phản hồi lại và hiển thị chỉ số [07:10–07:27].
- Giảng viên nói nhiều người trên cộng đồng nhầm rằng data page này up cho page khác được — **chỉ khả thi qua cổng website**, không khả thi qua cổng tin nhắn [07:37–08:30].

### 3.4. Không fake số liệu [03:15–03:40; 11:35–12:41]
- Upload lên dataset phải **đúng nhất, chuẩn 100 %**; **thà không có còn hơn** fake rồi gửi lên làm **số liệu sai, tập khách hàng sai** [03:22–03:40].
- Xây được dataset "ngon" rất mệt, tốn thời gian; khi ngon thì quảng cáo rất "nhạy" ⚠. Dataset ngon dựa vào chính dữ liệu gửi lên — dữ liệu phải **khớp được** để kiểm tra có phải khách thực tế không. Fake thì không khớp → dataset sai, "sai một ly đi một dặm"; up sai thì phải xây lại, rất mất thời gian [11:41–12:41].

### 3.5. Không upload chéo dataset qua cổng mess; cổng website thì được [03:40–04:14; 08:30–11:06] (frame 015–018)

| Cổng | Dữ liệu cần (chữ trên bảng) |
|---|---|
| `business_messaging` | page_pid, pid, money |
| `website` | phone, name, email, zipcode, location, ip, user agent, fbc, fbp, money, (external_id) |

- Ngoài ra cả hai cổng đều cần **ID và token của dataset** (mặc định) [09:09–09:19].
- Cổng website còn nhiều chỉ số khác: giới tính, quốc gia, external ID… [10:06–10:23].
- Hai cổng dùng **dữ liệu up lên hoàn toàn khác nhau**: data trong mess qua cổng business_messaging **không áp chéo** page này sang page khác / dataset này sang dataset khác; qua cổng **website** thì **áp được**, vì khi chốt đơn qua tin nhắn khách vẫn cung cấp số điện thoại, họ tên, địa chỉ… [10:23–11:06].
- Cách up qua cổng website: xem lại video Bài 08 [03:55–04:14].

## 4. Meta (chuẩn)

- **PSID theo từng page — đúng.** Meta định nghĩa `page_scoped_user_id` là ID người dùng **theo page** gắn với bot Messenger, gửi kèm `page_id`; cùng một người có PSID khác nhau ở mỗi page. Nguồn: [Meta — Customer information parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/customer-information-parameters).
- **Một page – một dataset cho sự kiện nhắn tin — khớp.** Tài liệu Conversions API cho nhắn tin: tạo dataset bằng `page_id` qua Dataset API; nếu page **đã có dataset liên kết** thì API **trả về đúng dataset_id đó**. Dataset do **doanh nghiệp sở hữu**; partner được cấp quyền truy cập. Nguồn: [Meta — Conversions API for Business Messaging (Set up Dataset)](https://developers.facebook.com/documentation/ads-commerce/conversions-api/business-messaging).
- **"Cổng website thì up chéo được" — cần đính chính.** Về kỹ thuật, sự kiện website khớp người dùng bằng thông tin khách (phone, email, tên…) nên không phụ thuộc page. Nhưng đơn **chốt trong tin nhắn** gửi với `action_source = website` là **khai sai nơi chuyển đổi** — Meta yêu cầu `action_source` đúng nơi chuyển đổi xảy ra (đơn qua chat thuộc `chat`/`business_messaging`), và sự kiện **website** bắt buộc có `event_source_url` và `client_user_agent` thật. Nguồn: [Meta — Server event parameters (`action_source`, `event_source_url`)](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event).
- **IP, user agent, fbc, fbp** trong danh sách cổng website là dữ liệu **trình duyệt thật** của lượt truy cập (`client_ip_address` phải là IP thật, `fbc`/`fbp` lấy từ cookie). Data khách cũ từ mess **không có** các giá trị này; tự điền là **fake** — trái lưu ý 4 của chính giảng viên. Nguồn: [Meta — Customer information parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/customer-information-parameters).
- **"Không fake" khớp Meta:** khi dùng Conversions API, nhà quảng cáo **cam kết `action_source` chính xác**; `event_time` phải là lúc sự kiện thật xảy ra và không cũ quá **7 ngày** — gửi đơn cũ với giờ hiện tại cũng là một dạng sai số liệu (xem Bài 05, Bài 08). Nguồn: [Meta — Server event parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event).
- Nhận định "page phải ở BM với quyền cao nhất" và "giữ BM kẻo chết" là kinh nghiệm của giảng viên; tài liệu Meta đã đọc chỉ nêu dataset do doanh nghiệp sở hữu và partner được cấp quyền.

## 5. Nội dung xác nhận hoặc bổ sung từ màn hình

- Danh sách 5 lưu ý (mục 2) — chữ trên Lark; phần "(đúng 100%, thà không có còn hơn là up sai)" được giảng viên thêm vào ở cuối video (frame 022–023).
- Sơ đồ User Fb → Page A/B → Mess ID A/B → Dataset A/B (mục 3.3) và bảng dữ liệu hai cổng (mục 3.5).
- Màn hình POS cake → Cấu hình → Sự kiện chuyển đổi (frame 002–005), giống Bài 10.
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 6. Điểm đã xác minh / cần xem lại

- "business messaging", "binimessing", "Binance Messing", "BMSC" = **business_messaging**.
- "fmax, nhanh, haravan, shopo, kiếp Việt" [00:34–00:41] ⚠ — đoán là Smax, Nhanh.vn, Haravan, Sapo, KiotViet.
- "cách này nó có tình" [00:47] ⚠ — có thể là "POS cake".
- "m", "bm" = BM; "Metacarp" = Meta CAPI; "tết", "bếp", "path", "phép", "pet" = page; "METAIDI", "mẹ đi", "tên đi" = mess ID (PSID); "PAD" = page ID; "PID" = PSID.
- "kích liệt sử dụng" [01:12] ⚠ — có thể là "quyền sử dụng".
- "trạng cáo rất là nhạt" [11:48] ⚠ — có thể là "quảng cáo rất là nhạy".
- "nó sẽ không để sách thường đồng thẳng khách hàng đấy" [12:06] ⚠ — nhiễu; ý là dữ liệu fake không khớp được khách hàng.
