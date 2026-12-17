# Bài 03 — STTTv4: Các API – AI dành cho STTTv4

> Nguồn: `videos/Bài 03 STTTv4 – Các API – AI dành cho STTTv4.mp4` (13:46). Transcript: `transcripts/bai-03.md`. Ảnh màn hình: `frames/bai-03/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của công cụ (n8n, Zalo OA/ZNS, Meta, Google Gemini), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Bản API mới hơn: [Bài 53 — Update API AI STTTv4](bai-53-update-api-ai-stttv4.md).

## 1. Tóm tắt

- Demo bộ **API – AI riêng cho học viên STTTv4**, gọi bằng **Postman** (`POST`, body `form-data`) tới các webhook trên **n8n** của giảng viên [00:03–00:33].
- Nhóm **"API - AI STTTv4"**: Đọc chữ trong ảnh, Vấn đề quan tâm trong đoạn hội thoại, Mã đơn hàng trong hóa đơn, Mã sản phẩm trong ảnh [00:33–01:20].
- Nhóm **"API xem bói STTTv4"**: Thần số học, Tuổi hợp mệnh, Sim số đẹp, Tarot [01:20–01:33; 10:26–12:34].
- Mọi request cần **`order_id`** (mã đơn hàng đăng ký khoá trên Noti Education) để kích hoạt và **`tracking_id`** [02:35–02:57].
- API **"Vấn đề quan tâm"** và **Tarot** cần **Gemini API key** của học viên (`key_gemini`) — tính phí trên tài khoản AI của học viên; các API còn lại giảng viên mở **free** [03:53–04:09; 05:47–06:01; 11:54–12:10].
- Ứng dụng: chatbot nhận ảnh sản phẩm khách gửi → đọc mã sản phẩm + phân loại vấn đề → tự gửi thông tin phù hợp [09:30–10:23].
- Lưu dùng: cài **Postman**, **Import** các file collection để phía trên video [12:42–13:28].

## 2. Sơ đồ ứng dụng (theo lời giảng [09:30–10:23])

```mermaid
flowchart LR
  K["Khách gửi ảnh sản phẩm qua tin nhắn page"] --> A["API Mã sản phẩm trong ảnh"]
  K --> B["API Vấn đề quan tâm trong hội thoại"]
  A -->|"mã sản phẩm, vd #HD112#"| C["Tìm thông tin sản phẩm"]
  B -->|"vd: giá sản phẩm, tồn kho"| C
  C --> D["Tự động gửi thông tin cho khách"]
```

## 3. Bộ API trong Postman [00:24–02:35] (frame 002)

Collection **"API - AI STTTv4"** — mô tả (chép nguyên văn): "Đây là hệ thống API - AI dành riêng cho học viên tham gia khóa học STTTv4. Chi tiết về khóa học xem tại đây. Admin: Giáp Đức Thắng. Blog: https://giapducthang.com/" (Created on 10 Sep 2024).

| Nhóm | Request (POST) | Chức năng (theo giảng viên) |
|---|---|---|
| API - AI STTTv4 | Đọc chữ trong ảnh | Lấy chữ ra từ ảnh có chữ [00:33–00:47] |
| | Vấn đề quan tâm trong đoạn hội thoại | Xác định vấn đề khách quan tâm trong đoạn hội thoại [00:47–00:53] |
| | Mã đơn hàng trong hóa đơn | Lấy mã đơn hàng từ ảnh hóa đơn, rồi đối chiếu phần mềm QLBH lấy thông tin khách — đã demo ở các buổi Zoom thương mại điện tử [00:53–01:20; 07:44–08:01] |
| | Mã sản phẩm trong ảnh | Lấy mã sản phẩm gắn trong ảnh sản phẩm [00:58–01:05; 08:01–09:26] |
| API xem bói STTTv4 | Thần số học, Tuổi hợp mệnh, Sim số đẹp, Tarrot | Module xem bói [01:20–01:33] |

- Sidebar còn 2 collection khác: **SmaxApp-CRM Public**, **Zoom Dataset 7/9** (không giảng trong bài).
- Theo giảng viên: các API này **chỉ cấp cho học viên**; có liên hệ case study tự động lấy số điện thoại khách mua trên sàn ⚠ [01:27–02:20].

### 3.1. Thông báo chống khoá học lậu [01:35–02:13] (frame 003, chép nguyên văn)

> Các khóa học leak (lậu) sẽ không có key API nên sẽ không thể học và thực hành được.
>
> Nội dung khóa học khá khó về mặt kỹ thuật mà các khóa học lậu sẽ không được suport nên bạn chỉ phí tiền khi mua khóa học lậu thôi.
>
> Mình khuyên thật, nếu học để hiểu để ứng dụng thì nên mua chính thức trên web nhé

(Kèm mã QR.)

## 4. Demo từng API

### 4.1. Đọc chữ trong ảnh [02:20–04:32]
- Tham số: **`order_id`** = mã đơn hàng đăng ký khoá STTTv4 trên Noti Education (bắt buộc để kích hoạt); **`tracking_id`** (giải thích ở phần ứng dụng thực tế); **`image`** = link ảnh [02:35–03:03].
- Lấy link ảnh: vào Facebook → chuột phải ảnh → **"Sao chép địa chỉ hình ảnh"** → dán vào `image` → Send; chờ một lúc vì chạy module AI [03:08–03:53].
- Kết quả trả về đoạn chữ đọc được, kèm `tracking_id` và `copyright` ("mã bản quyền, không có gì") [04:09–04:32].

### 4.2. Vấn đề quan tâm trong đoạn hội thoại [04:32–07:44]
- Tham số: `order_id`, `tracking_id`, **`content`** (nội dung — thường là **tin nhắn hoặc comment** trên page), **danh sách vấn đề** cách nhau dấu phẩy (vd: giá sản phẩm, chế độ sản phẩm, bảo hành, màu sắc…), **`key_gemini`** [04:42–06:01].
- Dùng khi build flow tự động trả lời tin nhắn/comment: phân loại nội dung khách đang nói về vấn đề gì [05:03–05:22].
- Demo: hỏi màu → "màu sắc"; hỏi kích thước; "còn hàng không" → "tồn kho"; "Mẫu này giá bao nhiêu… còn hàng không bạn" → **giá sản phẩm** + **tồn kho** [06:01–07:38]. Viết sai chính tả thì AI có thể không đọc được [06:40].

### 4.3. Mã đơn hàng trong hóa đơn [07:44–08:01]
- Demo **sau**, trong phần ứng dụng thực tế [07:51–07:57].

### 4.4. Mã sản phẩm trong ảnh [08:01–10:23] (frame 004–007)

| Key | Value (ví dụ) | Description (chép nguyên văn) |
|---|---|---|
| order_id | 111111111 | mã đơn hàng khi đăng ký khóa học STTTv4 trên Noti Education |
| tracking_id | 123456 | id để tracking |
| image | (link ảnh fbcdn) | url (chỉ dùng link ảnh đăng trên facebook) |
| demo_product_code | #xxx# | ví dụ về mã sản phẩm (không được dùng các ký tự như { } " ' ) |

- Ảnh demo có mã **`#HD112#`** dán trên ảnh sản phẩm [08:13–08:17].
- Mã **kẹp giữa 2 dấu `#`**; **không dùng** dấu ngoặc nhọn, nháy đơn, nháy đôi và ký tự đặc biệt khác; nên kẹp giữa `#` hoặc `*` [08:34–09:01].
- Kết quả trả về đúng mã trong ảnh [09:19–09:26].
- **Lưu ý:** cột Description ghi **chỉ dùng link ảnh đăng trên Facebook**.

### 4.5. API xem bói [10:26–12:34] (frame 008–011)
- **Thần số học**: `order_id`, `tracking_id`, `event` = `thansohoc`, `name`, `day`, `month`, `year` → trả phân tích chi tiết [10:30–10:53].
- **Tuổi hợp mệnh**: ví dụ tuổi 2000 → bảng kết quả [10:53–11:12].
- **Sim số đẹp**: nhập số sim, các trường bắt buộc [11:12–11:33].
- **Tarot** (frame 009): `order_id`, `tracking_id`, `event` = `tarot`, `sola` = 3 (*"số lá bài muốn xem (1, 3, 7, 10, 11, 12)"*), `xem` = công việc (*"công việc, tình yêu, gia đình, sức khỏe, tài chính"*), `moiquanhe` = độc thân (*"độc thân, đã có gia đình"*), `key_gemini` (*"Key API Gemini"*, bị che đỏ) [11:33–12:34].
- Theo giảng viên: module Tarot từng có bên **đặt làm khoảng 1.000 đô**; giảng viên **mở free** toàn bộ các API này [11:38–11:58].
- Hai API dùng **Gemini** (theo giảng viên, "con AI của Gemini" để render thông tin): **Vấn đề khách quan tâm** và **Tarot** [11:58–12:10].

## 5. Lưu lại để dùng: Postman [12:42–13:28] (frame 010)
1. Google "postman" → **Download Postman** (hoặc dùng bản web), giảng viên hay dùng bản tải về [12:48–13:00].
2. Cài đặt, tạo tài khoản [13:00–13:10].
3. **Import** → upload các file collection giảng viên để **phía trên video** (⚠ "23 cái file") [13:10–13:28].

## 6. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Học viên **dán Gemini API key** vào body request gửi tới webhook n8n của giảng viên (`key_gemini`) | Google — Using Gemini API keys: **"Keep keys confidential"**; không đưa key vào mã phía client; nên gọi API qua **backend proxy**. Key gắn với **Google Cloud project** để tính phí và quota | Gửi key cho máy chủ bên thứ ba nghĩa là bên đó dùng được key trên project của bạn. Nên tạo **key riêng, có giới hạn**, theo dõi usage và **thu hồi** khi thôi dùng |
| "Tính phí trên AI của mọi người" khi dùng `key_gemini` | Gemini API key gắn với Google Cloud project cho **billing và quota** | **Khớp**: chi phí/quota tính trên project của chủ key |
| Mã đơn hàng khoá học (`order_id`) dùng để kích hoạt API | (cơ chế riêng của giảng viên) | Không có tài liệu công cụ để đối chiếu |

Nguồn: [Google AI for Developers — Using Gemini API keys](https://ai.google.dev/gemini-api/docs/api-key).

## 7. Nội dung xác nhận hoặc bổ sung từ màn hình

- Bài đăng "Update nội dung của STTTv4" ở đầu video, bôi đen 4 dòng API (frame 001; toàn văn ở [Bài 01 mục 3](bai-01-noi-dung-khoa-hoc-stttv4.md)).
- Postman: tên collection, mô tả, danh sách request, bảng tham số và mô tả cột Description (mục 3–4) chỉ có trên màn hình.
- Kết quả JSON có khoá `tracking_id` và `"copyright": "giapducthang.com - noti.education - course stttv4"` (frame 008).
- Thông báo chống khoá học lậu (mục 3.1).
- **Không chép:** URL webhook n8n của từng API, link ảnh fbcdn, `key_gemini` (đã bị che trên video).
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 8. Điểm đã xác minh / cần xem lại

- "FTTv4", "SSTV4", "STT V4" = STTTv4; "IT" [02:40] = Noti Education (theo Description trên màn hình).
- "tracking anh đi", "chắc kinh ID", "Checking" = `tracking_id`; "con kèm", "con te" = `content`.
- "key về gaming night", "key gaming", "con ghen đi" = **Gemini** (`key_gemini`).
- "sương mạnh tử", "thương mại ảnh tử" = thương mại điện tử; "mát tin với quản bán hàng" = matching với (phần mềm) quản lý bán hàng.
- "thần thu học", "nó thật học" = thần số học; "tuổi hợp mạnh" = tuổi hợp mệnh; "xin số đẹp", "sinh số đẹp" = sim số đẹp.
- "portman" = Postman; "áp lát" = upload; "bưu của follow" = build flow; "tết" = page.
- ⚠ [01:33–02:16] "cây study để tự động lấy được số điện thoại khách hàng khi mua hàng trên sàn" — đoạn này trùng lúc màn hình đen chiếu thông báo chống lậu; nội dung case study chưa rõ.
- ⚠ "23 cái file" [13:16] — có thể là "2–3 file"; không thấy số file trên màn hình.
- ⚠ Trên màn hình request ghi "Tarrot"; lời giảng "tarot".
