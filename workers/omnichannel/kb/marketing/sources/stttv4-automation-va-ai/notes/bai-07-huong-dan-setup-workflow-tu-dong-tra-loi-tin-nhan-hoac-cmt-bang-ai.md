# Bài 07 — STTTv4: Hướng dẫn setup workflow tự động trả lời tin nhắn hoặc cmt bằng AI

> Nguồn: `videos/Bài 07 STTTv4 – Hướng dẫn setup workflow tự động trả lời tin nhắn hoặc cmt bằng AI.mp4` (20:14). Transcript: `transcripts/bai-07.md`. Ảnh màn hình: `frames/bai-07/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của công cụ (n8n, Zalo OA/ZNS, Meta, Google Gemini), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Bài này dùng tiếp: giới thiệu Smax.Ai ở [Bài 06](bai-06-gioi-thieu-ve-chatbot-automation-trong-stttv4.md); API AI "Vấn đề quan tâm trong đoạn hội thoại" và Gemini key ở [Bài 03 mục 4.2](bai-03-cac-api-ai-danh-cho-stttv4.md).

## 1. Tóm tắt

- Mục tiêu: build **một flow** (kịch bản) trên Smax.Ai trả lời **comment** của khách bằng **tin nhắn** (inbox); áp dụng cho **một page hoặc tất cả page** thêm trong cùng business (1/10/100/1000 page) [00:03–00:32; 03:50–04:05].
- **3 quy định (rule)** trước khi setup (mind map, frame 002) [00:32–01:31]:
  1. Mọi bài viết phải có **hashtag = mã sản phẩm**, để hệ thống biết khách đang quan tâm sản phẩm nào [00:48–01:02].
  2. Có **bảng quản lý hashtag + thông tin sản phẩm** (Google Sheet demo) [01:13–01:17].
  3. Mọi bài viết trên page **tuân theo quy định** đó (luôn có hashtag) [01:19–01:31].
- Flow gồm khoảng **5 bước** [02:41–02:55]: trigger Posts Comment → kiểm tra hashtag → gọi API AI xác định vấn đề → rẽ nhánh theo vấn đề → đọc Google Sheet → gửi tin nhắn.
- Nhánh nào **không xác định được** hashtag hoặc vấn đề → block **"bot rỗng"**: bot **im lặng, không trả lời** [06:08–06:13; 11:01–11:28].
- Demo xử lý **2 vấn đề**: **tồn kho** và **giá sản phẩm** (clone block từ tồn kho sang giá) [12:52–18:10]. Trạng thái sản phẩm **OFF** → trả lời "ngừng kinh doanh" [15:03–16:16].
- Hành động ở trigger: **Thích bình luận** + **Trả lời trong tin nhắn** (block) [04:55–05:09]; có thể chọn trả lời bằng comment hoặc tin nhắn tùy ý [19:32–19:57].
- Lộ **key Gemini** là rủi ro: giảng viên dán key để test rồi **xóa khỏi video/cấu hình** [09:19–09:43] — xem mục 8.

## 2. Sơ đồ flow (dựng lại từ frame 005, 018, 025, 039, 043)

```mermaid
flowchart LR
  T["Trigger Posts Comment: Auto rep cmt<br/>(lưu hashtag, content; Thích bình luận; Trả lời trong tin nhắn)"] -->|"Inbox to customer"| A["Block: auto rep cmt"]
  A -->|"hashtag = Null"| R["Block: bot rỗng (không trả lời)"]
  A -->|"JsonAPI: API AI Vấn đề quan tâm"| Q["Thuộc tính: vandequantam"]
  Q -->|"vandequantam = Null"| R
  Q -->|"có vấn đề"| P["Block: xử lý vấn đề quan tâm"]
  P -->|"vandequantam = tồn kho"| S1["Block: auto rep tồn kho<br/>(Google Sheet)"]
  P -->|"vandequantam = giá sản phẩm"| S2["Block: auto rep giá sản phẩm<br/>(Google Sheet)"]
  S1 -->|"status = OFF"| O["Block: sản phẩm ngừng bán"]
  S2 -->|"status = OFF"| O
  S1 -->|"status ON"| M1["Messenger Text: tonkho"]
  S2 -->|"status ON"| M2["Messenger Text: giasanpham"]
```

> Ghi chú sơ đồ: thứ tự "Go to Block" trong block `auto rep cmt` (hashtag Null → vandequantam Null → `xử lý vấn đề quan tâm`) theo frame 018/020/043. Nhánh "status ON" là suy ra từ cấu hình (không có Go To Block riêng cho ON) — xem ⚠ mục 8.

## 3. Quy định và bảng quản lý sản phẩm [00:32–02:34]

### 3.1. Rule (frame 002, chép nguyên văn mind map)

| Nhánh | Nội dung |
|---|---|
| Rule → 1 | bài viết cần có hashtag và hashtag là mã sản phẩm → *để hệ thống nhận diện được sản phẩm khách hàng đang quan tâm.* |
| Rule → 2 | table quản lý hashtag và thông tin sản phẩm |
| Rule → 3 | tất cả các bài viết phải làm theo chuẩn đã quy định |

- Theo giảng viên, dùng hashtag là **cách rẻ nhất** để hệ thống biết sản phẩm; nên phân loại kỹ [01:02–01:13] ⚠ (câu nói rời rạc).

### 3.2. Bảng Google Sheet "All in page" — tab "Sản phẩm" (frame 003, 040)

Cột **vàng = cố định**; cột **trắng = tự thêm** [01:39–01:47].

| Cột | Ý nghĩa (theo giảng viên) | Ví dụ trên màn hình |
|---|---|---|
| SKU | mã/ID sản phẩm trên phần mềm quản lý bán hàng [01:47–01:55] ⚠ "Nirvana" = có thể là phần mềm quản lý bán hàng | `123213231` |
| Mã sản phẩm | **chính là hashtag** để lại khi đăng bài [01:55–02:02; 14:19–14:29] | `#hd1245` |
| Tên sản phẩm | tên | Giáp Đức Thắng |
| Trạng thái | **ON** = đang bán; **OFF** = tạm ngừng không bán [02:02–02:13] | ON / OFF (dropdown) |
| Tồn kho | câu trả lời tồn kho | sản phẩm này bên em còn hàng ạ |
| Chất liệu | | vải cotton 100% ạ |
| Giá sản phẩm | | 250K giảm còn 199K |
| Phí ship | | phí vận chuyển là 30K, với đơn hàng trên 500K thì bên em miễn phí vận chuyển ạ |
| Thời gian giao hàng | | 3 - 5 ngày tùy khu vực ạ |
| *(thêm sau, frame 040)* Số lượng có thể bán | số lượng; dùng hàm Sheet để sinh câu trả lời hết hàng [18:39–19:07] | 1 |

- Các cột "vấn đề khách quan tâm": **tồn kho, chất liệu, giá, phí ship, thời gian giao hàng** [02:13–02:34].
- Ý tưởng mở rộng (theo giảng viên): thêm cột **số lượng có thể bán**; nếu = 0 dùng **hàm Sheet** tạo câu "sản phẩm này hiện tại bên em đang hết hàng, anh chị có thể tham khảo sản phẩm khác" [18:39–19:07]; SKU + số lượng để **tự đồng bộ tồn kho** từ phần mềm quản lý bán hàng về Sheet [19:07–19:19] ⚠ chỉ nói ý tưởng, không demo.

## 4. Setup trên Smax.Ai — từng bước

### 4.1. Tạo nhóm block [03:01–03:42] (frame 004–008)

1. Vào **Bot-Auto** → **Thư viện block** [03:01–03:14].
2. **+** → **Tạo nhóm mới** → popup **Add Group**, Group Name = `Auto rep cmt` → lưu [03:11–03:37].
3. **Tạo block mới** → popup **Tạo mới block**: Tên Block = `auto rep cmt`; Nền tảng = Facebook; Trong Nhóm = `[Auto rep cmt]` → **Lưu** [03:26–03:42].

### 4.2. Tạo trigger Posts Comment [03:43–05:09] (frame 009–013)

Trong **Kịch bản** → cột trigger chọn **Posts Comment** → **Tạo mới trigger** [03:43–03:48].

| Trường (nguyên văn trên màn hình) | Giá trị trong demo | Nguồn |
|---|---|---|
| Tên trigger | `Auto rep cmt` (nghe "ô tô ghép có mẹ" ⚠) | [03:43–03:50] |
| Phạm vi | tích "toàn bộ kênh" **hoặc** chọn page cụ thể; demo chọn **1 page (HH Store)** | [03:50–04:09] |
| Bài viết trên Facebook | **Tất cả bài viết** (các lựa chọn: Tất cả bài viết / Bài viết cụ thể / Hashtag) — "set up một lần, dùng lâu dài" | [04:09–04:23], frame 010 |
| Nếu người dùng bình luận | (không tích: là bình luận level 1 / chứa email / chứa số điện thoại / có nội dung) | frame 010 |
| Thì → Thuộc tính → **Lưu hashtag bài viết vào thuộc tính** | tích; thuộc tính `hashtag` | [04:25–04:47] |
| Thì → Thuộc tính → **Lưu nội dung (text) bình luận vào thuộc tính** | tích; thuộc tính `content` | [04:47–04:52] |
| Hành động | **Thích bình luận** | [04:55–04:57], frame 042 |
| Trả lời | **Trả lời trong tin nhắn** → chọn block `auto rep cmt` | [04:57–05:09], frame 012, 042 |
| Trả lời bình luận / Trả lời tự động bằng block | không tích trong demo (frame 042) | frame 042 |

- Nếu gõ `hashtag` mà **không hiện nhãn màu nâu**: bấm **Thêm mới** rồi **Lưu**, sau đó chọn lại [04:36–04:44]. Dropdown còn có thuộc tính hệ thống `facebook.post_hashtag` (tím) — không dùng (frame 010).
- Nếu chưa có block `auto rep cmt` trong dropdown: chọn **Thêm mới** để tạo (dropdown liệt kê: vấn đề quan tâm, tồn kho, sản phẩm OFF, giá sản phẩm, Block 23, auto rep cmt…; frame 012) [05:02–05:09].
- Sau bước này, theo giảng viên "đã set up xong những bước quan trọng nhất": **mọi comment** sẽ chạy vào block `auto rep cmt`, từ đây là xử lý và đưa kết quả [05:09–05:30].
- Cảnh báo đỏ của Smax ở phần "Trả lời tự động bằng block" (frame 042, chép nguyên văn):
  > Để tránh Facebook cho là Spam khi trả lời nhiều lần bằng một mẫu câu các bạn lưu ý: 1. Soạn ít nhất **3 mẫu câu** tự động trả lời. Khi trả lời hệ thống sẽ lựa chọn ngẫu nhiên. 2. Bắt buộc bạn phải sử dụng từ khóa **{{facebook.name}}** để gán tên khách hàng. 3. Nên sử dụng kiểu {Chào|Hi|Xin chào} để hệ thống tạo ra các mẫu câu khác nhau tránh trùng lặp. 4. Chỉ sử dụng 1 thẻ nội dung (+ 1 thẻ quick reply nếu cần) để trả lời trong các block.
  - Giảng viên **không** nhắc đến cảnh báo này trong lời giảng; có trên màn hình ở [19:58].

### 4.3. Block `auto rep cmt` — kiểm tra hashtag [05:35–06:25] (frame 013–015)

1. Mở block `auto rep cmt` → thêm thẻ **Go To Block** [05:35; 06:05].
2. Bộ lọc: **Attribute** `hashtag` — điều kiện **Null** → **Dẫn tới Block** = `bot rỗng` (tạo bằng **Thêm mới** nếu chưa có) [06:05–06:13], frame 014.
3. Ý nghĩa (theo giảng viên): bài **không có hashtag** → bot **không trả lời, im lặng** [06:08–06:13].
- Transcript đoạn [05:38–06:08] bị nhiễu (lời quảng cáo kênh YouTube); nội dung lấy từ frame 013–014 ⚠.

### 4.4. Block `auto rep cmt` — JsonAPI "Vấn đề quan tâm" [06:13–10:31] (frame 015, 016, 022)

- Thêm thẻ **JsonAPI** (frame 015: ô method + ô "Nhập URL…", mục Tích hợp, Tiêu đề, Body, Ánh xạ phản hồi) [06:13–06:36].
- Theo giảng viên: API này **dùng chung cho cả tin nhắn và comment**; xem lại video Bài 03; copy cấu hình từ Postman sang [06:23–06:47].
- **URL webhook** lấy từ request Postman "Vấn đề quan tâm trong đoạn hội thoại" (collection "API - AI STTTv4", frame 016) — **không chép** (xem mục 7).

Body (tab **PARAMS**, frame 022) đối chiếu với Postman (frame 016):

| Tên | Giá trị trong Smax | Mô tả (Description trong Postman, nguyên văn) | Ghi chú theo giảng viên |
|---|---|---|---|
| `order_id` | (giá trị test, **không chép**) | mã đơn hàng khi đăng ký khóa học STTTv4 trên Noti Education | ID đơn hàng khi kích hoạt khóa STTTv4 trên Noti Education; **không có chữ "DH"**, chỉ phần số; học viên phải điền đúng vì hệ thống kiểm tra [06:59–07:21] |
| `tracking_id` | `123456789` (demo) | id để tracking | mã duy nhất mỗi lần chạy, để lưu log/phân biệt từng action khi dùng hệ thống ngoài bot [08:06–09:00] ⚠ (ASR nhiễu) |
| `content` | `giá sao thế bạn` (test, [09:51–09:54]) | tin nhắn hoặc là cmt | nội dung khách comment; trong flow thật dùng thuộc tính `content` đã lưu ở trigger [07:21–07:37] |
| `vande` | `giá sản phẩm, chất lượng sản phẩm, bảo hành, màu sắc, kích thước, loại sản phẩm, tồn kho` | các vấn đề cách nhau bằng dấu , | danh sách vấn đề cần phân loại, cách nhau dấu phẩy [07:37–07:54] |
| `key_gemini` | thuộc tính `key_gemini` (token nâu) | Key API Gemini | Key Gemini hướng dẫn ở video trước; điền trực tiếp [07:54–08:03] |

- **Ánh xạ phản hồi** (frame 022): Đường dẫn JSON `vandequantam` → **Lưu vào thuộc tính** `vandequantam` [10:18–10:31].
- Cách test (theo giảng viên): điền `tracking_id` và `content` (+ key), **chạy thử**, dừng video để thay key, chạy xong **xóa key** vì lộ key bất tiện [09:19–09:43]; kết quả trả về vấn đề quan tâm (ví dụ nội dung "giá sao thế bạn" → `giá sản phẩm`) [09:43–10:53].
- Frame 018/020/025 còn có thẻ **Set Attributes** trong block `auto rep cmt` — giảng viên không nói; ⚠ cần tua lại (có thể set `key_gemini`, vì tham số trong frame 022 là thuộc tính).

### 4.5. Xử lý khi không tìm thấy vấn đề [10:53–11:47] (frame 017–019)

- Thêm **Go To Block** thứ 2: Attribute `vandequantam` điều kiện **Null** → **Dẫn tới Block** = `bot rỗng` [11:01–11:28], frame 017.
- Nếu API không xác định được vấn đề (nội dung comment không thuộc danh sách `vande`) → thuộc tính Null → bot rỗng, **không chạy nữa, không trả lời** [11:01–11:28].
- Thêm **Go To Block** thứ 3 (không lọc) → block mới `xử lý vấn đề quan tâm` (khi vấn đề tồn tại) [11:35–11:47], frame 019–020.

### 4.6. Block `xử lý vấn đề quan tâm` [12:02–13:28] (frame 021–024, 037)

- Thẻ **Note** (ghi chú nhớ danh sách vấn đề, 88/2000 ký tự): `giá sản phẩm, chất lượng sản phẩm, bảo hành, màu sắc, kích thước, loại sản phẩm, tồn kho` [12:14–12:19].
- Thẻ **Go To Block** cho từng vấn đề (một thẻ/ vấn đề) [12:25–12:47]:

| Điều kiện | Dẫn tới Block | Nguồn |
|---|---|---|
| Attribute `vandequantam` = `tồn kho` | `auto rep tồn kho` | [12:52–13:12], frame 023–024 |
| Attribute `vandequantam` = `giá sản phẩm` | `auto rep giá sản phẩm` | [17:09–17:28], frame 037 |

- Giảng viên làm **tồn kho trước, giá sản phẩm sau**; các vấn đề khác (chất liệu, phí ship, thời gian giao…) lặp lại tương tự [12:52–12:56; 17:34–18:00] — demo chỉ làm 2 vấn đề.

### 4.7. Block `auto rep tồn kho` — Google Sheet + trạng thái [13:28–16:46] (frame 025–035)

**Thẻ Google Sheet** (frame 026–030):

| Trường (nguyên văn) | Giá trị | Nguồn |
|---|---|---|
| Nền tảng | tài khoản Google đã kết nối (nếu chưa: **Thêm mới**, đăng nhập Google) — email **không chép** | [13:33–13:44] |
| Loại | **Lấy dữ liệu từ sheet** | [13:33–13:38] |
| Spreadsheet | **Tệp có sẵn** → chọn file (ID **không chép**); lỗi thì tích ra ngoài và quét lại | [13:44–14:09] |
| Sheet | `Sản phẩm` | [14:09–14:16] |
| Cột tìm kiếm | `Mã sản phẩm` ↔ Thuộc tính `hashtag` (mã sản phẩm = hashtag) | [14:16–14:29] |
| Thuộc tính / Tên cột (dòng 1) | `status` ↔ Trạng thái | [14:29–14:42] |
| Thuộc tính / Tên cột (dòng 2) | `tonkho` ↔ Tồn kho (chưa có thuộc tính → **Thêm mới** → Lưu) | [14:42–14:57] |

- Thẻ có gợi ý của Smax trên màn hình: "Nên sử dụng tính năng này trong **Thẻ dữ liệu bảng**" (frame 028) — giảng viên không nhắc.
- Có nút **Test Demo Data** trên thẻ (frame 030).
- Giảng viên đặt tên thuộc tính `status`, `tonkho` bằng tiếng Anh/không dấu "cho dễ" [14:36–14:42].

**Thẻ Go To Block — kiểm tra trạng thái** (frame 032–035) [14:59–16:16]:
1. Điều kiện: Attribute `status` **=** `OFF` → **Dẫn tới Block** `sản phẩm ngừng bán` (tạo mới nếu chưa có) [15:01–15:55].
2. Ý nghĩa: ON = đang bán → chạy tiếp; OFF → thông báo dừng [15:03–15:13].

**Block `sản phẩm ngừng bán`** — thẻ **Messenger Text** (frame 034, chép nguyên văn):
> Dạ sản phẩm này hiện tại bên em đang tạm dừng kinh doanh ạ. Bạn có thể lựa chọn sản phẩm khác ạ.

(Giảng viên đọc gần như vậy: "hiện tại bên em đang ngừng kinh doanh rồi…" [16:05–16:16].)

**Thẻ Messenger Text — trả lời tồn kho** (frame 035) [16:22–16:46]: thêm thẻ text, chèn thuộc tính `tonkho` ("kéo tồn kho ra") → **Lưu**. Đến đây xong flow tồn kho [16:44–16:48].

### 4.8. Block `auto rep giá sản phẩm` — clone [16:48–18:19] (frame 036–039)

1. Mở `auto rep tồn kho` → menu **Clone Block**: Block Name = `auto rep giá sản phẩm`; To The Group = `Auto rep cmt` → Clone [16:50–17:03], frame 036.
2. Trong `xử lý vấn đề quan tâm`: thêm Go To Block `vandequantam` = `giá sản phẩm` → `auto rep giá sản phẩm` [17:09–17:28].
3. Mở block clone: refresh Sheet; thẻ Google Sheet đổi cột lấy về thành **Giá sản phẩm** (xóa dòng `tonkho`, thêm dòng `giasanpham`); thẻ Messenger Text đổi thuộc tính thành `giasanpham` → Lưu [17:34–18:10], frame 038.
4. Frame 038: thẻ Go To Block `status = OFF → sản phẩm ngừng bán` được giữ nguyên khi clone.
5. Theo giảng viên, các vấn đề khác (chất liệu, phí ship, thời gian giao) làm tương tự; "5 bước là tự động làm được hết" [18:10–18:35] ⚠ ("5 bước" lặp lại ở [02:48]).
- Frame 039 (tổng quan flow): `Auto rep cmt` → `auto rep cmt` → {`bot rỗng`, `xử lý vấn đề quan tâm` → {`auto rep tồn kho`, `auto rep giá sản phẩm`} → `sản phẩm ngừng bán`}.

## 5. Chọn cách trả lời trong trigger [19:23–20:13] (frame 041–043)

- Theo giảng viên: tùy chọn dùng **block** để **trả lời comment bằng comment** (bình luận công khai trên Facebook) **hoặc** **trả lời comment bằng tin nhắn**; thích cái nào cũng được [19:32–19:57].
- Trên màn hình trigger `Auto rep cmt` (frame 042): mục **Trả lời** có 3 tùy chọn — *Trả lời bình luận*, *Trả lời trong tin nhắn*, *Trả lời tự động bằng block*; demo tích **Trả lời trong tin nhắn** (block `auto rep cmt`) [19:58].
- Video kết thúc bằng sơ đồ flow tổng thể; **chưa có bước test thực** trên Facebook ("mọi người sẽ test…" [19:27] nhưng đoạn cuối chỉ nói chọn cách trả lời) ⚠.

## 6. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Flow dùng "Trả lời trong tin nhắn" (inbox cho người comment) | Meta **Private Replies**: gửi được **một tin nhắn duy nhất** cho người comment; phải gửi **trong 7 ngày** kể từ khi comment/bài tạo; tin kèm link tới bài/comment; chỉ khi người dùng **trả lời** mới tiếp tục trong **cửa sổ 24 giờ** (đã xác minh) | Flow chỉ nhắn **1 tin/comment** trong 7 ngày; muốn gửi thêm (vd. cả giá + tồn kho) phải chờ khách phản hồi. Flow demo gửi **1 Messenger Text mỗi vấn đề** — nên gộp một tin hoặc chấp nhận khách hỏi tiếp |
| Giảng viên: bot "trả lời" cả comment (công khai) hoặc inbox, tùy chọn | Meta Private Replies chỉ nói về tin nhắn riêng; phần trả lời bình luận công khai (Comment) không nằm trong tài liệu đã kiểm | Phần trả lời comment công khai: chưa có tài liệu Meta để đối chiếu trong bài |
| Cảnh báo Smax: Facebook coi là Spam nếu trả lời nhiều lần cùng một mẫu câu; soạn ≥ 3 mẫu, dùng `{{facebook.name}}`, `{Chào\|Hi\|Xin chào}` | Trang **Messenger policy** đã kiểm tra không có đoạn tương ứng về "spam/mẫu câu" (tìm từ khoá không thấy kết quả) | Là hướng dẫn của **giao diện Smax**, chưa đối chiếu được với Meta; vẫn nên làm theo vì bài chỉ có 1 mẫu câu cố định mỗi vấn đề |
| Dán **Gemini key** vào tham số `key_gemini` gửi tới webhook của giảng viên; dán key trước camera rồi "xóa key" | Google: **Keep keys confidential** (không đưa vào source control), **không để lộ phía client**; key lộ có thể bị dùng trái phép (đã xác minh) | Gửi key sang dịch vụ bên thứ ba (webhook n8n của giảng viên) là chấp nhận rủi ro; [INFERENCE] nên dùng key riêng có giới hạn/quota, xoay key nếu lộ. Làm đúng việc **xóa key sau khi test** |
| Bot "chạy ngầm", không xung đột phần mềm chat page | Meta **Conversation Routing** (đã nêu ở Bài 06) | Xem [Bài 06 mục 5](bai-06-gioi-thieu-ve-chatbot-automation-trong-stttv4.md): chỉ không xung đột khi routing cấu hình đúng |
| API AI "Vấn đề quan tâm" là webhook **n8n**; Google Sheet làm nguồn dữ liệu | — | Không có tài liệu n8n/Google để đối chiếu về hành vi API riêng của giảng viên; xem Bài 03 |

Nguồn: [Meta — Private Replies](https://developers.facebook.com/documentation/business-messaging/messenger-platform/discovery/private-replies); [Meta — Conversation Routing](https://developers.facebook.com/documentation/business-messaging/messenger-platform/conversation-routing); [Meta — Send messages](https://developers.facebook.com/documentation/business-messaging/messenger-platform/send-messages); [Meta — Messenger policy](https://developers.facebook.com/documentation/business-messaging/messenger-platform/policy); [Google — Gemini API key](https://ai.google.dev/gemini-api/docs/api-key).

## 7. Nội dung xác nhận hoặc bổ sung từ màn hình

- Mind map Rule (mục 3.1), bảng Google Sheet (mục 3.2), các popup Add Group / Tạo mới block / Clone Block, form trigger Posts Comment, cấu hình JsonAPI / Google Sheet / Go To Block, nội dung Note và Messenger Text, cảnh báo Spam của Smax, sơ đồ flow tổng thể — chỉ có trên màn hình.
- Thẻ **Note** trong `xử lý vấn đề quan tâm`, thẻ **Set Attributes**, cột **Số lượng có thể bán** trong Sheet, thuộc tính `facebook.post_hashtag` — chỉ thấy trên màn hình, giảng viên không (hoặc chỉ nói qua) giải thích.
- **Không chép:** URL webhook n8n của API (có trong Postman/Smax), `order_id` (kể cả giá trị test), email Google và ID Spreadsheet, ID page/kênh hiển thị dưới tên page, giá trị `key_gemini` (đã xóa/che trên video; video được dừng để thay key [09:40]).
- Tên page demo "HH Store"; dữ liệu sản phẩm trong Sheet là dữ liệu mẫu.
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 8. Điểm đã xác minh / cần xem lại

- ASR: "gục Follow", "bộ follow", "luồng" = flow; "tết/phép" = page; "mét" = mess (message); "bóp/bót" = bot; "chắc kinh/chắc khi ngay đi/Checking ID" = `tracking_id`; "con ten/con kèm" = `content`; "key gaming/con ghen" = Gemini; "bit" = business; "ô tô ghép có mẹ" = `Auto rep cmt` ⚠; "bot rỗng/bót rỗng" = block `bot rỗng`; "S-Max" = Smax.Ai; "Nirvana" [01:47] ⚠ không rõ (phần mềm quản lý bán hàng?).
- Transcript [05:38–06:08] có câu quảng cáo kênh YouTube chèn do ASR — **bỏ**; nội dung bước đó lấy từ frame 013–014 ⚠.
- Đoạn [06:36–09:00] giải thích `tracking_id`/"chắc kinh" nhiễu ⚠; chỉ chắc: `tracking_id` dùng để theo dõi/log mỗi lần gọi API (cũng nêu ở Bài 03).
- ⚠ Phương thức HTTP của thẻ JsonAPI (GET/POST) không đọc rõ trên frame; Postman dùng **POST** `form-data`, Body ở Smax dạng PARAMS (frame 016, 022).
- ⚠ Thẻ **Set Attributes** trong block `auto rep cmt` không được giải thích.
- ⚠ `status = OFF` chỉ được cấu hình ở block tồn kho/giá; nhánh ON của bảng chỉ có thẻ Messenger Text.
- ⚠ "5 bước" [02:48] vs sơ đồ thực tế nhiều block hơn; chỉ là cách nói tắt của giảng viên.
- ⚠ Không có demo chạy thật (comment thật → tin nhắn); chưa kiểm chứng tốc độ/độ chính xác.
- ⚠ Không có đoạn "test" cuối [19:27] như lời hứa — video dừng ở chọn cách trả lời.
- ⚠ Rủi ro key Gemini: key đi qua webhook bên thứ ba; xem mục 6.
