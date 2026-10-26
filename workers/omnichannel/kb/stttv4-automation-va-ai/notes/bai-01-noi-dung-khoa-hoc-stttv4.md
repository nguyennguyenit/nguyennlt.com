# Bài 01 — STTTv4: Nội dung khóa học STTTv4

> Nguồn: `videos/Bài 01 STTTv4 – Nội dung khóa học STTTv4.mp4` (04:28). Transcript: `transcripts/bai-01.md`. Ảnh màn hình: `frames/bai-01/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của công cụ (n8n, Zalo OA/ZNS, Meta), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.

## 1. Tóm tắt

- Video mở đầu khoá **STTTv4** trên hệ thống **Noti Education**; giảng viên đọc giải thích bài đăng Facebook "Update nội dung của STTTv4" (đăng **3 tháng 9 lúc 21:20**) [00:08–00:28].
- Khoá gồm 9 mảng: **API – AI cho học viên**, **Chatbot**, **Zalo OA – ZNS**, **Dataset**, **Ads**, **Automation Nocode**, **Zoom membership**, **Upload khách hàng cũ lên dataset**, **Course** [00:28–03:59].
- Theo giảng viên, phần 1–3 (ZNS, chatbot, AI) nếu thuê bên giảng viên setup thì thường lên **khoảng 2.000 đô** [02:34–02:45].
- Phần Dataset là **bản cập nhật của phần Pixel năm 2022** ở khoá STTTv3 [02:45–03:05].
- Video sau sẽ demo các **API AI** [04:11–04:19].

## 2. Sơ đồ nội dung khoá (theo bài đăng)

```mermaid
flowchart LR
  K["STTTv4"] --> A["1. API - AI cho học viên"]
  K --> B["2. Chatbot"]
  K --> C["3. Zalo OA - ZNS"]
  K --> D["4. Dataset"]
  K --> E["5. Ads"]
  K --> F["6. Automation Nocode"]
  K --> G["7. Zoom membership"]
  K --> H["8. Upload khách hàng cũ lên dataset"]
  K --> I["9. Course"]
```

## 3. Bài đăng "Update nội dung của STTTv4" (chép nguyên văn, frame 002, 006, 008)

> Update nội dung của STTTv4
>
> 1\. Cung cấp API - AI cho học viên.
> - API - AI tự động tracking vấn đề khách hàng quan tâm để làm Content bằng AI
> - API - AI đọc nội dung trên ảnh (Free 100%)
> - API - AI nhận diện mã đơn hàng trên hình ảnh.
> - API - AI nhận diện ảnh sản phẩm khi nhắn tin trên page.
>
> => Học viên chỉ cần tạo token AI để đưa vào hệ thống là có thể sử dụng, không giới hạn số lượng page. Chi phí cho token AI chắc khoảng 2$/ 1 tháng. Dùng bao nhiêu trả tiền bấy nhiêu. Kết hợp để build workflow automation. API được mã hóa dựa trên thông tin đăng ký khóa học STTTv4 của học viên.
>
> 2\. Chatbot
> - Workflow trả lời cmt trong tin nhắn cho các bài viết trên page. Dựa vào AI để xác định chính xác vấn đề của khách hàng và trả lời dựa theo kịch bản được setup trước. Chỉ cần 1 workflow có thể trả lời tất cả các cmt của tất cả các page.
> - Tracking vấn đề khách hàng quan tâm trpng mess kết hợp với AI để xử lý nhanh và chính xác hơn. Phục vụ cho làm nội dung, phân tích insight ẩn, chăm sóc khách hàng tốt hơn ...
> Vân vân mây mây (nhiều lắm, mình nhớ gì thì sẽ cập nhật cho mọi người)
>
> 3\. Zalo OA - ZNS
> - Hướng dẫn tự build và tự setup automation trên kênh Zalo OA - ZNS. Kết nối với các phần mềm QLBH.
> - Xử lý khách hàng cũ tồn động trên QLBH qua ZNS.
>
> 4\. Dataset
> - Nguyên tắc và mindset khi dùng dataset sao cho hiệu quả.
> - Upload data từ Offline hoặc sàn TMĐT lên dataset.
> - Upload chéo dataset
> - Upload data cũ lên dataset
> - Upload dataset trên tất cả nền tảng.
> - Mẹo và lưu ý sử dụng dataset cho hiệu quả nhất.
> - Mẹo kích hoạt data cũ trên dataset khi quảng cáo không hiệu quả để sử dụng giúp chạy quảng cáo hiệu quả hơn (hiểu đơn giản quá trình này là kích hoạt là nhu cầu của khách hàng và đẩy lên dataset để định hướng quảng cáo phân phối tới khách hàng)
>
> => Cái này STTTv3 2022 làm rồi nhưng mình sẽ update lại để phù hợp hơn với tên mới. STTTv3 thì gọi là pixel do lúc đó Meta chưa đổi tên thành dataset như hiện tại.
>
> => Dataset hỗ trợ cho quảng cáo cực kì nhiều, biết tận dụng dataset thì mọi thứ dễ thở hơn trên online.
>
> 5\. Ads
> - RMKT + Upsale Ads ...
>
> => Nội dung update cho STTTv3
>
> 6\. Automation Nocode
> - Build các minigame như check share fb, đề xuất page, đánh giá 5 sao trên google map để setup minigame.
> - Mindset để setup minigame sao cho hiệu quả nhất.
> Xây dựng workflow liên kết các kênh và tự động chăm sóc khách hàng theo ý muốn (QLBH + chatbot + Zalo OA + ZNS + Email + Dataset + Ads RMKT/up sale)
> Xây dựng workflow mua hàng Offline nhưng lại nhận được thông báo trên Messenger Page.
>
> 7\. Zoom membership
> - Ai đăng ký STTTv4 thì các zoom của mình về sau trong 1 năm sẽ được add trực tiếp mà không cần đăng ký.
>
> 8\. Upload khách hàng cũ lên dataset
> - Hướng dẫn upload khách hàng cũ lên dataset với số lượng lớn đến rất lớn. Sử dụng các tools đang free trên thị trường để làm với mức giá 0đ.
>
> 9\. Course
> - Các khóa học ra mắt trong vòng 1 năm (không tính các chương trình đặt biệt) khi học viên đã đăng ký STTTv4 mà đăng ký các khóa này sẽ tự động được kích hoạt.
>
> Mình sẽ cập nhật thêm tại đây

(Lỗi chính tả giữ nguyên như bài đăng: "trpng", "tồn động", "đặt biệt".)

## 4. Giải thích thêm của giảng viên [00:28–04:19]

### 4.1. API – AI [00:28–00:52]
- Đây là **mô-đun AI**, **chỉ dành cho học viên** đã kích hoạt khoá trên hệ thống Noti Education [00:33–00:46].
- Video tiếp theo sẽ demo các API AI này [00:46–00:52].

### 4.2. Chatbot [00:52–02:03]
- Xây **workflow** tự động trả lời **comment** trên bài viết page [00:55–01:03].
- Ví dụ: khách comment trên bài chạy quảng cáo → AI nhận diện **mục đích** (cần tư vấn, hỏi giá…) → trả lời dựa trên **dữ liệu có sẵn**; tránh kiểu khách hỏi mà chỉ trả lời "inbox" hoặc chỉ gửi khi báo giá [01:05–01:37].
- **Một workflow** dùng cho **tất cả bài viết** trên page; áp dụng **từ bài viết đăng sau khi cài**, bài viết trước đó **không xử lý được** [01:37–01:59]. ⚠ Lời giảng không nói rõ lý do giới hạn này.
- Tracking vấn đề khách quan tâm trong mess kết hợp AI → phục vụ **làm content bằng AI** [01:52–02:08].

### 4.3. Zalo OA – ZNS [02:03–02:34]
- Hướng dẫn build automation trên kênh **Zalo OA – ZNS**, kết nối **phần mềm quản lý bán hàng (QLBH)** để tạo các luồng follow tự động [02:08–02:21].
- Hướng xử lý **khách hàng còn tồn đọng trên QLBH** qua ZNS; có nhiều tips riêng [02:21–02:34].
- Theo giảng viên: phần 1–3 khi bên giảng viên nhận setup thì riêng ZNS + chatbot + AI thường **tầm 2.000 đô** [02:34–02:45].

### 4.4. Dataset, Ads, Automation [02:45–03:29]
- Dataset "chứa nhiều cái mới hơn" ⚠, là **bản cập nhật của Pixel năm 2022** đã làm ở **STTTv3** [02:45–03:05].
- Ads tập trung vào **remarketing** cộng với ⚠ ("bằng quảng cáo" — theo bài đăng là **Upsale Ads**) [03:05–03:15].
- Phần 6 (Automation Nocode): minigame đánh giá, đề xuất…; xây workflow chăm sóc khách theo ý muốn [03:15–03:29].

### 4.5. Zoom membership, Upload khách cũ, kết [03:29–04:19]
- Ai đăng ký khoá thì **trong 1 năm** kể từ khi khoá lên, các buổi **Zoom** giảng viên tổ chức sẽ **tự động được add** vào [03:29–03:51].
- Upload khách hàng cũ lên dataset [03:51–03:59].
- Trong **nhóm Zalo** giảng viên thông báo sẽ cung cấp thêm **API** ("để xem bói" ⚠) [03:59–04:11].

## 5. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| "STTTv3 gọi là pixel do lúc đó Meta chưa đổi tên thành dataset" | Meta: dataset là điểm nhận sự kiện qua **Meta Pixel và/hoặc Conversions API**; Pixel vẫn tồn tại, sự kiện server gắn với dataset ID | Gần đúng: **Pixel không biến mất**, dataset là nơi gom sự kiện từ Pixel lẫn Conversions API (xem Super Ads [Bài 02](../../super-ads-v1/notes/bai-02-remarketing-va-retargeting-trong-ads-funnel.md)) |
| "Upload data cũ lên dataset", "kích hoạt data cũ trên dataset" | Meta Conversions API: `event_time` phải là thời điểm thật, **không cũ quá 7 ngày**, nếu không cả request bị từ chối; data cũ dùng tạo **Custom Audience từ danh sách khách hàng** | Chỉ hợp chuẩn với sự kiện trong 7 ngày; data cũ hơn → tệp khách hàng. Chi tiết: [Bài 40](bai-40-day-data-cu-len-dataset-co-template-cho-moi-nguoi-hoc-cho-de-hieu.md), [Bài 49](bai-49-update-tools-broadcasts-data-chuyen-doi-cu-bang-google-sheet.md) |
| "Xử lý khách hàng cũ tồn đọng trên QLBH qua ZNS" | ZNS là dịch vụ gửi **thông báo chăm sóc khách hàng** tới số điện thoại trên Zalo, qua **mẫu (template) đã duyệt**. Từ 16/04/2024 có 3 mục đích: **Giao dịch**, **Chăm sóc khách hàng**, **Hậu mãi (PROMOTION)**; mẫu Hậu mãi (quảng bá/upsell/cross-sell) **bắt buộc user đã từng có giao dịch với doanh nghiệp** và có tên khách hàng | Gửi ZNS quảng bá chỉ hợp lệ với khách **đã từng giao dịch**; khách chỉ để lại số mà chưa mua thì không đủ điều kiện mẫu Hậu mãi |

Nguồn: [Meta — Datasets](https://developers.facebook.com/documentation/ads-commerce/ads-ai-connectors/ads-cli/datasets-and-catalogs); [Meta — Server event parameters (`event_time`)](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event); [Meta — Customer File Custom Audiences](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/custom-audiences); [Zalo — Giới thiệu ZNS](https://zalo.cloud/zns/guidelines/intro); [Zalo — Đơn giản hóa phân loại mục đích mẫu ZNS](https://zalo.cloud/news/don-gian-hoa-phan-loai-muc-dich-cua-mau-thong-bao-zns/cjsr4720ykauexxakd15sdgi).

## 6. Nội dung xác nhận hoặc bổ sung từ màn hình

- Trang Facebook cá nhân **Giáp Đức Thắng** (15K người theo dõi) ở đầu video (frame 001).
- Toàn văn bài đăng (mục 3) chỉ có trên màn hình; bài có 148 lượt cảm xúc, 27 bình luận, 19 lượt chia sẻ (frame 008).
- Phần **Automation Nocode** (minigame check share, đề xuất page, đánh giá 5 sao Google Maps; workflow mua offline báo về Messenger Page) và **Course** chỉ có trên bài đăng, giảng viên đọc lướt.
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 7. Điểm đã xác minh / cần xem lại

- "Noity Education", "IoT Education" = **Noti Education**; "SST v4", "STT V3" = STTTv4, STTTv3.
- "bộ follow", "nguồn follow" = **flow/workflow**; "sẽ đắp" = sẽ dựng; "ủng cáo" = quảng cáo; "Tết" [01:46] = page; "mét" = mess.
- "trách kinh" [01:52] = tracking; "làm có tên ai" [02:03] = làm content (bằng) AI.
- "Zalo ZS", "ZIS" = **ZNS**; "bưu" = build; "phần mình quán bán hàng" = phần mềm quản lý bán hàng.
- "data set… mai xét" [02:50] ⚠; "áp lệch của cái Pixel" = update của Pixel.
- "áp lát khách hàng cũ lên ta đã xét" [03:51] = upload khách hàng cũ lên dataset.
- "API để xem bói" [04:06] ⚠ — không rõ.
- ⚠ Chatbot "chỉ xử lý bài viết đăng sau khi cài" [01:46–01:59] — chưa rõ cơ chế; kiểm tra ở bài chatbot.
