# Bài 21 — STTTv4.5: Mẹo 3 – Quảng cáo Facebook chiếm newfeed dành cho brand

> Nguồn: `videos/Bài 21 STTTv4.5 – Mẹo 3 – Quảng cáo Facebook chiếm newfeed dành cho brand.mp4` (08:52). Transcript: `transcripts/bai-21.md`. Ảnh màn hình: `frames/bai-21/` (27 khung hình: sơ đồ Lark, Facebook cá nhân, Trình quản lý quảng cáo, Công cụ chuyên nghiệp).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **Meta** (Partnership ads, Ads Manager), **lấy tài liệu Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 18](bai-18-cach-retargeting-sieu-bam-khach-hang.md), [Bài 19](bai-19-meo-1.md), [Bài 20](bai-20-meo-2-tong-luc-training-campaign-bang-cac-campaign-khac.md) (các mẹo khác).

## 1. Tóm tắt

- Theo giảng viên đây "không phải mẹo", mà là tính năng có sẵn của Facebook: **quảng cáo hợp tác** (partnership ads) — chạy quảng cáo bài viết của **Facebook cá nhân** (KOC, người được booking, hoặc chính mình) **kèm một fanpage** [00:03–01:25].
- **Cách 1 — mã quảng cáo hợp tác**: chủ bài viết vào "…" → **Chia sẻ mã quảng cáo hợp tác** → bật **Lấy mã quảng cáo hợp tác** → copy mã `fbadcode-…` → nhà quảng cáo bật **Quảng cáo hợp tác** trong cấp quảng cáo → **Nhập mã quảng cáo hoặc thông tin bài viết** → chọn trang chạy cùng, **Danh tính động** [02:20–03:54].
- Hiển thị trên newsfeed: **nick cá nhân trước, page sau** ("A và B") [03:41–03:54]. Booking nhiều KOC rồi "dồn" về một page/brand → chiếm newsfeed [01:25–02:10, 04:03–04:10].
- Mẹo booking: để KOC đăng bài bình thường cho hết traffic tự nhiên, rồi **edit bài** thêm link website/landing → chạy chuyển đổi (dễ hơn chạy tin nhắn cần nhân sự trực) [04:10–04:49].
- **Cách 2 — mời cộng tác viên** khi đăng bài (collaborator) → page chấp nhận lời mời trong **Công cụ chuyên nghiệp → Cộng tác** → bài hiện trên page → chạy **chuyển đổi** với bài có sẵn; bài **phải có liên kết** đến trang đích, bài chỉ chữ báo lỗi [04:51–08:41].

## 2. Sơ đồ (Lark, frame 001/007/014; chép nguyên văn)

```mermaid
flowchart LR
  FB1["Facebook cá nhân"] --> AD["Ads"]
  K1["Facebook cá nhân"] --> FP["Fanpage"]
  K2["Facebook cá nhân"] --> FP
  K3["Facebook cá nhân"] --> FP
  K4["Facebook cá nhân"] --> FP
  K5["Facebook cá nhân"] --> FP
```

Luồng thao tác (tổng hợp từ demo):

```mermaid
flowchart LR
  P["Bài viết trên Facebook cá nhân / KOC"] -->|"Chia sẻ mã quảng cáo hợp tác"| C["Mã fbadcode"]
  C -->|"Nhập mã quảng cáo hoặc thông tin bài viết"| A["Quảng cáo hợp tác (Bật)"]
  P2["Bài đăng có mời cộng tác viên"] -->|"Page chấp nhận lời mời"| A
  A --> F["Newsfeed: Nick cá nhân và Page"]
```

## 3. Ý tưởng [00:03–02:20] (frame 001–007)

- Facebook cá nhân giờ "chạy quảng cáo được"; nút **Tạo quảng cáo** dưới bài viết cá nhân (frame 003) — nick của giảng viên bị vô hiệu hoá thanh toán nên không chạy trực tiếp được, nhưng cách này **vẫn chạy được trên nick đã bị vô hiệu hoá** (theo giảng viên) [00:19–00:46]. Frame 002: hộp "Chọn bài viết để quảng cáo" — "Bạn chưa có bài viết nào để quảng cáo".
- Lấy **mã hợp tác** của bài viết; tính năng tương tự quảng cáo video channel trên **TikTok** (Spark Ads) [00:46–01:10].
- Chạy bằng mã của nick cá nhân thì phải **kết nối với một fanpage** [01:14–01:25].
- **Booking KOC**: trước kia book KOC đăng review; giờ book KOC đăng trên Facebook cá nhân hoặc fanpage — theo giảng viên, với thuật toán mới thì đăng cá nhân hay fanpage "xêm xêm"; book nhiều rồi "dồn" về một Facebook/page (frame 007: 5 "Facebook cá nhân" → "Fanpage") [01:25–02:10].

## 4. Cách 1: mã quảng cáo hợp tác [02:20–04:49] (frame 005, 008–012)

- Chủ bài viết (nick cá nhân/KOC) mở menu "…" của bài → **"Chia sẻ mã quảng cáo hợp tác"** (frame 008) [02:22–02:37].
- Hộp **"Chia sẻ mã quảng cáo hợp tác"** (frame 009, nguyên văn): "Lấy mã quảng cáo hợp tác — Chia sẻ mã với đối tác quảng cáo để họ có thể quảng cáo bài viết này dưới dạng quảng cáo hợp tác." (bật) → "Mã cho bài viết này — Partnership ad code `fbadcode-…`" → "Đã sao chép mã vào bộ nhớ tạm" [02:35–02:40].
- Nhà quảng cáo tạo chiến dịch **Lượt tương tác**; nhóm quảng cáo chọn vị trí tương tác **Trên quảng cáo của bạn** (có thể chọn tin nhắn hoặc website), mục tiêu hiệu quả tối đa hóa lượt tương tác với bài viết; frame 010: ngân sách hằng ngày [02:40–03:12].
- Cấp quảng cáo (frame 011, nguyên văn): **"Quảng cáo hợp tác — Bật — Chạy quảng cáo cùng người sáng tạo nội dung, thương hiệu và doanh nghiệp khác. Những quảng cáo này tận dụng tín hiệu từ cả hai tài khoản để cải thiện hiệu quả chiến dịch."**; "Chọn cách tạo quảng cáo": **Nhập mã quảng cáo hoặc thông tin bài viết** / **Chọn quan hệ hợp tác**; "Danh tính": (1) nick cá nhân, (2) "Chưa kết nối Trang nào"; "Thiết lập quảng cáo: Sử dụng bài viết có sẵn" [03:16–03:25].
- Hộp **"Nhập mã quảng cáo hợp tác, ID bài viết hoặc URL bài viết"** (frame 012): dán mã → dấu tích; **Danh tính thứ hai**: Trang Facebook + Tài khoản Instagram; ghi chú "Nếu bài viết này là nội dung có thương hiệu, bạn sẽ được gắn thẻ là đối tác trả phí…"; **Danh tính hiển thị trong tiêu đề**: **Danh tính động** / Cả hai danh tính đều có trong tiêu đề / Chỉ có danh tính đầu tiên trong tiêu đề → Xong [03:25–03:41].
- Lên newsfeed: tiêu đề "**[nick] và [page]**" — "một cái nick trước và một cái page đằng sau" [03:41–03:54]. Frame 013: mục Theo dõi (Sự kiện offline, dataset).
- Mẹo booking: chờ KOC đăng bài bình thường, hết traffic tự nhiên thì nhờ **edit lại bài**, thêm **link** đến website/landing → chạy **chuyển đổi** (dễ nhất); chạy tin nhắn thì phải có nhân sự trực nên giảng viên ít dùng [04:10–04:49].

## 5. Cách 2: mời cộng tác viên (chạy performance) [04:51–08:41] (frame 015–027)

- Muốn chạy **performance** ngay từ đầu: khi đăng bài (mô phỏng KOC được book), trong phần soạn bài có **mời cộng tác viên** → gõ tên page để kết nối → đăng (frame 015–016: "Tạo bài viết" → "Cài đặt bài viết") [04:55–05:43].
- Page nhận lời mời trong **Công cụ chuyên nghiệp → Cộng tác** (frame 017, nguyên văn): "Bạn có 1 lời mời đang chờ từ … Chấp nhận để được thêm làm cộng tác viên trên bài viết của họ hoặc xem chi tiết lời mời."; "Ghi nhận đóng góp cho nội dung của bạn"; "Tăng số người tiếp cận — Nếu cộng tác viên chấp nhận, tên của họ sẽ được thêm vào thước phim/bài viết và thước phim/bài viết đó sẽ được chia sẻ trên Trang hoặc trang cá nhân của họ."; tab Lời mời đã nhận / Lời mời đã gửi / Tất cả quan hệ cộng tác → **Chấp nhận** [05:46–06:06]. Frame 018: "Xem trước bài viết" → Đã đồng ý.
- Bài hiện trên page dạng "**[nick] và [page]**" (frame 019) [06:06–06:20].
- Tạo **Chiến dịch Doanh số** (chuyển đổi, Lượt mua) → cấp quảng cáo bật **Quảng cáo hợp tác** / chọn Trang → **Thiết lập quảng cáo: Sử dụng bài viết có sẵn** → **Chọn bài viết** (frame 023: bảng Facebook / Instagram / Nội dung của đối tác) [06:20–07:39].
- Lỗi (frame 024, nguyên văn): **"Không thể quảng cáo bài viết này: Đã xảy ra sự cố với bài viết này. Hãy thử quảng cáo bài viết khác. (#2446187)"** và "Bài viết chỉ sử dụng văn bản. Bài viết phải chứa một hình ảnh hoặc video trên Instagram." — nguyên nhân theo giảng viên: **chưa thêm liên kết**; chạy chuyển đổi thì bài phải **dẫn đến trang đích** (website/landing) [06:27–07:51].
- Bài có liên kết (frame 026) thì chạy được; cần **kết nối đối tác**; booking thì KOC đăng được cả trên **fanpage** và **nick cá nhân** theo kiểu thêm đối tác [07:51–08:41].

## 6. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Quảng cáo hợp tác: nick/KOC + page cùng hiện trên tiêu đề | Meta: "Branded content ads are now called partnership ads" — chạy quảng cáo cùng creators, brands, businesses; tài khoản đối tác và nhà quảng cáo hiện trong **tiêu đề**; quảng cáo **tận dụng tín hiệu từ cả hai tài khoản** | **Khớp** |
| Mã `fbadcode` do chủ bài viết tạo và chia sẻ | Meta: creator tạo **partnership ad code** để nhà quảng cáo boost nội dung (kể cả nội dung lưu trữ) thành partnership ads | **Khớp** |
| Mời cộng tác viên → page chấp nhận → chạy quảng cáo | Partnership ad permissions: nhà quảng cáo cần **quyền** của đối tác (content-level qua ad code/collab, hoặc account-level qua quan hệ hợp tác) | **Khớp** |
| Booking KOC (trả tiền) đăng bài | Ghi chú trên màn hình: nội dung có thương hiệu sẽ được gắn thẻ **đối tác trả phí**; Meta yêu cầu nội dung có thương hiệu/được trả tiền gắn nhãn hợp tác | **Bổ sung**: nội dung KOC được trả tiền phải gắn **paid partnership**, không chỉ là "mẹo" |
| Chạy được cả trên nick đã bị vô hiệu hoá thanh toán | Quảng cáo chạy bằng **tài khoản quảng cáo của nhà quảng cáo**; chủ bài viết chỉ cấp quyền | **Khớp** về cơ chế [INFERENCE]; không phải lách hạn chế tài khoản — tài khoản bị hạn chế vẫn chịu chính sách của Meta ⚠ |
| Edit bài KOC sau khi hết traffic để thêm link rồi chạy chuyển đổi | Nội dung quảng cáo phải tuân thủ Tiêu chuẩn quảng cáo; bài sửa sau được xét duyệt lại khi dùng làm quảng cáo | **Bổ sung** [INFERENCE]; chưa đối chiếu được trang tài liệu cụ thể ⚠ |
| Lỗi #2446187 "Bài viết chỉ sử dụng văn bản…" | Partnership ad specs: định dạng hỗ trợ ảnh/video/carousel/Reels | **Khớp** một phần: lỗi do bài **chỉ có chữ** (không có ảnh/video), giảng viên quy cho "chưa thêm liên kết" ⚠ |

Nguồn: [Meta Help — About partnership ads](https://www.facebook.com/business/help/342728904797642); [Meta Help — How to create a partnership ad code](https://www.facebook.com/business/help/354752406906368); [Meta Help — About partnership ad permissions](https://business.facebook.com/business/help/711659943695726); [Meta Help — Partnership ad specifications for creators](https://www.facebook.com/business/help/443649089828680).

## 7. Nội dung xác nhận hoặc bổ sung từ màn hình

- Văn bản hộp "Chia sẻ mã quảng cáo hợp tác", "Quảng cáo hợp tác", "Nhập mã…", trang Cộng tác và lỗi #2446187 chép từ màn hình.
- **Không chép:** chuỗi mã `fbadcode` đầy đủ, ID bài viết, tên page/doanh nghiệp/tên miền, tên Instagram, tên bạn bè và người bình luận, nội dung bài viết cá nhân, ngân sách cụ thể.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 8. Điểm đã xác minh / cần xem lại

- ASR: "hàng cáo/thẳng cáo/khám cáo" = quảng cáo; "vội hóa" = vô hiệu hoá; "OC" = KOC; "dây chính động" = Danh tính động; "chích cửa" ⚠ = (ý: hơi tốn công); "cắt cửa nhân sự" = cắt cử nhân sự; "răng tí xanh" ⚠ = tên page demo; "lên test xe" ⚠ = landing page; "truyền đổi" = chuyển đổi.
- ⚠ Đoạn [05:19–05:23] transcript lặp "Cái" (ASR lỗi) — thao tác gõ tên page cộng tác.
- ⚠ Lỗi #2446187: màn hình nói bài chỉ có văn bản, giảng viên giải thích là thiếu liên kết.
