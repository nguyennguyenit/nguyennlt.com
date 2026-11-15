# Bài 08 — STTTv4: Test workflow đã setup và một số chú ý

> Nguồn: `videos/Bài 08 STTTv4 – Test workflow đã setup và một số chú ý.mp4` (06:49). Transcript: `transcripts/bai-08.md`. Ảnh màn hình: `frames/bai-08/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của công cụ (n8n, Zalo OA/ZNS, Meta), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Test flow đã dựng ở [Bài 07](bai-07-huong-dan-setup-workflow-tu-dong-tra-loi-tin-nhan-hoac-cmt-bang-ai.md).

## 1. Tóm tắt

- Test flow **Auto rep cmt** (Smax.Ai) trên page **HH Store**: đăng bài → dùng nick phụ comment → bot trả lời qua **Messenger** [00:03–04:45].
- Bài **chưa có hashtag** → bot **không trả lời** (đi block `bot rỗng`); sửa bài thêm **hashtag mã sản phẩm** (viết thường) thì bot trả lời [01:02–02:52].
- Kết quả: hỏi giá → trả **giá trong Google Sheet**; hỏi "còn hàng không" → trả **cột Tồn kho**; đổi **Trạng thái = OFF** → trả lời "sản phẩm **đang ngừng kinh doanh**" [02:28–04:45].
- Mẹo bài **nhiều ảnh**: gắn **hashtag riêng vào từng ảnh** [04:48–05:41].
- Lưu ý: nội dung trong Sheet phải **soạn tay** cho câu trả lời ổn; làm automation nhiều thì **đồng bộ tồn kho** từ phần mềm quản lý bán hàng về Sheet để AI/bot đọc [05:55–06:26].

## 2. Sơ đồ các ca test (theo màn hình)

```mermaid
flowchart LR
  P["Bài viết trên page HH Store"] --> C["Nick phụ comment"]
  C --> H{"Bài có hashtag mã sản phẩm?"}
  H -->|"không"| R["bot rỗng: không trả lời"]
  H -->|"có, vd #hd1111"| V{"AI phân loại vấn đề"}
  V -->|"giá sản phẩm"| G["Inbox: giá từ cột Giá sản phẩm"]
  V -->|"tồn kho"| T["Inbox: nội dung cột Tồn kho"]
  S{"Trạng thái trong Sheet"} -->|"OFF"| N["Inbox: sản phẩm đang ngừng kinh doanh"]
```

## 3. Các bước test

### 3.1. Đăng bài và comment khi chưa có hashtag [00:03–01:33] (frame 001–006)
- Màn hình flow `Auto rep cmt` trong **Bot-Auto** của Smax (frame 001): các block auto rep cmt, bot rỗng, xử lý vấn đề quan tâm, auto rep tồn kho, auto rep giá sản phẩm, sản phẩm ngừng bán.
- Đăng bài "Test" có ảnh trên page **HH Store**, copy link bài, mở bằng **nick phụ** và comment "Cho mình xin giá sản phẩm" [00:11–01:15].
- Bot chỉ **thích bình luận**, **không phản hồi** gì vì bài **chưa có hashtag** [01:15–01:38]. Thông báo hiện "HH Store thích bình luận của bạn" (frame 006).

### 3.2. Thêm hashtag và test lại [01:38–03:18] (frame 007–011)
- Lấy **Mã sản phẩm** trong Sheet "All in page" (vd `#hd1111`), **sửa bài viết** dán hashtag vào, lưu [01:38–01:49].
- Theo giảng viên: hashtag nên để **chữ viết thường** [01:42–01:48].
- Comment "Giá cái này như nào thế bạn" → bot **inbox** trả lời giá: "250K giảm còn 199K" (lấy từ cột Giá sản phẩm) [02:09–02:52] (frame 009–010).
- Muốn câu trả lời khác thì **sửa nội dung trong Sheet** — giảng viên sửa ô Giá sản phẩm thành "giá gốc sản phẩm này là 250K giảm còn 199K nhé bạn" rồi test lại [02:52–03:18] (frame 011).

Sheet "All in page" (frame 007, 011, 021):

| SKU | Mã sản phẩm | Tên sản phẩm | Trạng thái | Số lượng có thể bán | Tồn kho | Chất liệu | Giá sản phẩm | Phí ship | Thời gian giao hàng |
|---|---|---|---|---|---|---|---|---|---|
| 123213231 | #hd1111 | Giáp Đức Thắng | ON | 1 | sản phẩm này bên em còn hàng a | vải cotton 100% a | giá gốc sản phẩm này là 250K giảm còn 199K nhé bạn | phí vận chuyển là 30K với đơn hàng trên 500K thì bên em miễn phí vận chuyển a | 3 - 5 ngày tùy khu vực a |

### 3.3. Hỏi giá và tồn kho [03:18–04:15] (frame 012–016)
- Comment "b ơi giá sao nhỉ" → bot trả lời giá đã sửa [03:21–03:46].
- Comment "còn hàng không bạn" → bot lấy **cột Tồn kho**: "sản phẩm này bên em còn hàng a" [03:47–04:13].

### 3.4. Trạng thái OFF [04:15–04:45] (frame 016–017, 021)
- Chuyển **Trạng thái** sang **OFF** trong Sheet, comment "cái này còn hàng không bạn" → bot trả lời sản phẩm **hiện tại đang ngừng kinh doanh** [04:15–04:45].

## 4. Mẹo bài viết nhiều ảnh [04:48–05:41] (frame 018–020)
- Bài đăng nhiều ảnh sản phẩm: mở **từng ảnh** → **Chỉnh sửa** → gắn **hashtag đúng mã sản phẩm** của ảnh đó → lưu [04:53–05:25].
- Theo giảng viên: bài nhiều ảnh gồm nhiều đường link khác nhau, **mỗi ảnh là một liên kết** riêng nên gắn hashtag theo ảnh [05:25–05:41].
- Màn hình: ô mô tả ảnh "Ảnh này nằm trong một bài viết", sửa thành hashtag rồi **Chỉnh sửa xong** (frame 018–019); bài "Test" sau khi sửa có `#hd1111` (frame 020).

## 5. Lưu ý [05:41–06:26]
- Bot dùng nhiều phần AI (nhận diện vấn đề) [05:41–05:55].
- Các ô nội dung trả lời trong Sheet phải **soạn bằng tay** để câu trả lời ổn nhất [05:55–06:08].
- Làm automation nhiều: **đồng bộ tồn kho** từ phần mềm quản lý bán hàng về Sheet; dữ liệu thay đổi trên QLBH thì đồng bộ về, AI đọc và bot lấy dữ liệu trả lời [06:08–06:26].

## 6. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Mỗi comment, bot gửi một tin vào Messenger của người comment | Meta **Private Replies**: **một tin nhắn duy nhất** cho mỗi bài đăng/comment, trong **7 ngày**; chỉ khi người dùng **trả lời** mới tiếp tục trong cửa sổ 24 giờ | **Khớp** cách demo (mỗi comment một tin). Comment mới của cùng người thì là comment khác, được 1 private reply riêng |
| Bot tự **thích** comment (không có hashtag vẫn thích) | — | Tùy chọn "Thích bình luận" trong trigger Smax (Bài 07); không có quy định Meta cần đối chiếu |

Nguồn: [Meta — Private Replies](https://developers.facebook.com/documentation/business-messaging/messenger-platform/discovery/private-replies).

## 7. Nội dung xác nhận hoặc bổ sung từ màn hình

- Flow `Auto rep cmt` trong Smax Bot-Auto (frame 001), bảng Sheet "All in page" (mục 3.2), nội dung comment test và tin bot trả lời (frame 006–017), thao tác gắn hashtag theo ảnh (frame 018–020) — chỉ có trên màn hình.
- Tin Messenger đầu hội thoại có lời chào mặc định của page: "Chào mừng bạn ghé thăm page. Hãy gửi cho chúng tôi bất kỳ câu hỏi nào của bạn. Thanks for getting in touch with us. Please send us any questions you may have." (frame 010).
- Không chép: link bài viết, tên người trong thông báo Facebook.
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 8. Điểm đã xác minh / cần xem lại

- "lưng nó lại" [00:22] ⚠; "nick con" = nick phụ; "sao không chứ cái hashtag" = chưa chứa hashtag.
- "ọp" [04:15–04:19] = OFF (Trạng thái trong Sheet).
- "mẹo mỹ thuật" [05:01] = mẹo kỹ thuật; "chứng cái ảnh" = từng cái ảnh; "hát tác" = hashtag; "bếp", "to tổng" [05:25] ⚠.
- "con boss" = con bot; "quanh cho Nina" [05:55] ⚠ — không rõ.
- "tiêm hàng" [06:16] ⚠ — có thể là "tồn kho"/"phần mềm quản lý bán hàng".
- Tên sản phẩm trong Sheet là "Giáp Đức Thắng" — dữ liệu demo.
