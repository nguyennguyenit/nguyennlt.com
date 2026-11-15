# Bài 04 — FB Funnel: Lưu trữ content và content khi chạy landing page

> Nguồn: `videos/Bài 04 FB Funnel – Lưu trữ conten và content khi chạy landingpage.mp4` (10:10). Transcript: `transcripts/bai-04.md`. Ảnh màn hình: `frames/bai-04/` (17 khung hình: 1 bảng Larksuite Base dùng để lưu content [00:14–01:53], 1 trang blog website công ty giảng viên [08:18–08:52], còn lại là sơ đồ tư duy "Ads Funnel" mở nhánh Cách làm → Content → Landingpage).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **Meta** (Meta Pixel, Đối tượng tùy chỉnh từ trang web…), **lấy tài liệu Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là "theo giảng viên".
> Liên quan: [Bài 02 — Nguyên tắc (mục tiêu)](bai-02-nguyen-tac-muc-tieu.md); [Bài 03 — Content (cực kì quan trọng)](bai-03-content-cuc-ki-quan-trong.md); [STTTV 4.5 — Bài 09 Chuẩn hoá thông tin từ LadiPage cho chạy chuyển đổi](../../stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-09-chuan-hoa-thong-tin-tu-ladipage-danh-cho-chay-chuyen-doi.md); [STTTV 4.5 — Bài 12 Thông tin cần chú ý với dataset website chuyển đổi](../../stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-12-cac-thong-tin-quan-trong-can-chu-y-voi-dataset-website-chuyen-doi.md).

## 1. Tóm tắt

- **Lưu content vào một file quản lý** theo **sản phẩm** và **định dạng** (theo giảng viên) [00:03–00:25]. Lý do: chạy tự động, cần chạy **lâu dài**, vòng đời sản phẩm dài [00:27–00:51]. Màn hình: bảng Larksuite Base với cột Sản phẩm / Funnel / Tiêu đề / Content (text) / Đính kèm (img/video) [00:14–01:53].
- Cách này hợp với **sản phẩm giá ~500 nghìn–1 triệu, đơn lặp lại**, vì vòng đời lâu và chất lượng sản phẩm ổn; **không hợp sản phẩm trend** [00:51–01:09]. Lợi ích: thành "hệ thống", quản trị dễ, tìm lại dễ [01:13–01:30].
- **Phân cấp content**: nội dung trên landing / nội dung trên website / nội dung khi chạy Meta; khi chạy chuyển đổi thì toàn bộ áp dụng theo chạy chuyển đổi [01:35–02:08].
- Khi chạy chuyển đổi bằng landing có **2 loại content**: (1) **content để chạy** (hiển thị trên bảng tin/newsfeed, người ta thấy quan tâm thì bấm) và (2) **nội dung trên landing** [02:29–03:16]. Content để chạy lấy từ **tầng TOFU**; landing nối **MOFU → BOFU** (màn hình: "Content để chạy → TOFU", "Landingpage → MOFU->BOFU") [03:16–03:53; 05:21–05:49].
- Landing có 2 phần: **cung cấp thông tin** (thân phễu) rồi **hỗ trợ nhận thức** (đáy phễu); chạy landing thì ngắn, chạy chuyển đổi trên web có thể dài hơn [04:09–05:49]. Landing về bản chất là web tĩnh, không mở rộng sang nhiều trang [04:22–05:08].
- **Khuyến nghị (theo giảng viên): chạy chuyển đổi trên website**, không chỉ landing — khách tìm hiểu sâu nơi mua; có thể kết hợp landing + website [05:53–06:08; 08:06–08:17; màn hình: "Khuyên mn nên chạy trên website"].
- Số liệu giảng viên đưa ra: khoảng **~25%** khách mua ngay từ lần nhấp đầu (ASR không chắc) [06:29–06:47] ⚠; còn lại đi lại trong website; giảng viên nói đã test 4–5 năm, hành động trên website cao hơn hẳn chỉ chạy landing [08:49–09:16]. Chưa có dữ liệu minh chứng trong video ⚠.
- Landing đẹp/mượt hơn web nhưng "mượt chưa đủ"; landing thiếu trang chủ/trang thông tin thì hành vi **bấm logo về trang chủ** rất cao [09:16–10:00].
- Các khẳng định về hành vi khách và hiệu quả web vs landing **là kinh nghiệm của giảng viên**, Meta không có tài liệu tương ứng (mục 6).

```mermaid
flowchart TD
  A["Content đã làm (Bài 03)"] -->|"lưu theo Sản phẩm / Funnel / Tiêu đề / Content / Đính kèm"| S["File quản lý (Larksuite Base)"]
  S --> C["Content để chạy = TOFU"]
  S --> L["Content trên landing / website = MOFU -> BOFU"]
  C -->|"người xem bấm khi quan tâm"| L
  L --> M["Cung cấp thông tin (thân phễu)"]
  M -->|"chuyển xuống"| B["Hỗ trợ nhận thức (đáy phễu)"]
  L -.->|"khuyên chạy trên website, không chỉ landing"| W["Website: trang chủ + trang thông tin + landing"]
```

## 2. Lưu trữ content vào file quản lý [00:03–01:30]

Theo giảng viên:

- Khi đã làm ra các content (từ Bài 03), **lưu lại trên một file để quản lý** [00:03–00:08].
- Quản lý **theo sản phẩm** (tên sản phẩm ghi ở một cột) và **theo định dạng** [00:13–00:25]; "làm dòng cái file để quản lý" = mỗi content một dòng [00:25] ⚠ (ASR: "làm dòng").
- Lý do cần file [00:27–00:51]:
  - để mang ra **chạy lâu dài** cho sản phẩm;
  - vì nguyên tắc là lên được hệ thống **tự động chạy**, nên phải tính sao cho sản phẩm chạy được lâu dài;
  - quan trọng nhất là **vòng đời sản phẩm** phải dài; với **sản phẩm trend** thì không làm được kiểu này [00:46–00:57].
- Đặc thù áp dụng: **sản phẩm 500 nghìn – 1 triệu, đơn lặp lại** (ASR "500, 1 triệu đơn liên" ⚠ = đơn lặp lại/đơn liền); vì giá như vậy thường có **vòng đời rất lâu** và **chất lượng sản phẩm ok** [00:57–01:13].
- Lợi ích: về sau thành **hệ thống**, quản trị content **dễ nhất**; kể cả khi lên mới (mở sản phẩm mới) hay tìm lại nội dung cũ [01:13–01:30] (ASR "lên mới hay tìm lại" ⚠).

### 2.1. Cấu trúc bảng lưu content (nguyên văn trên màn hình, frame 002 — 01:53; hiển thị từ 00:14)

Tên file: "Base không có tiêu đề" (Larksuite Base, thư mục "Công việc"); bảng "Table", chế độ xem "Grid". Các cột (nguyên văn):

| Cột | Kiểu | Ghi chú trên màn hình |
|---|---|---|
| Sản phẩm | văn bản (cột khoá, biểu tượng ổ khoá) | để trống |
| Funnel | chọn một giá trị | nhãn **TOFU** (vàng), **MOFU** (xanh lá), **BOFU** (đỏ) |
| Tiêu đề | văn bản | "Add a paragraph text here. Click to…" |
| Content (text) | văn bản | "Add a paragraph text here. Click to the te…" |
| Đính kèm (img/video) | văn bản | "URL đính kèm" |

- 13 dòng mẫu: dòng 1–5 = TOFU, dòng 6–10 = MOFU, dòng 11–13 = BOFU; ô còn trống (bảng mẫu chưa nhập nội dung) [theo màn hình].
- Thanh công cụ: Thêm bản ghi, Tùy chỉnh trường, Bộ lọc, Nhóm, Sắp xếp, Độ cao hàng, Cảnh báo, Tạo biểu mẫu [theo màn hình].
- [INFERENCE] Cột Funnel cho phép lọc/nhóm content theo tầng phễu khi cần chạy; transcript không nói rõ cách dùng bộ lọc. Transcript ghi "mọi người quản lý theo sản phẩm và định dạng" [00:18] — màn hình thực tế là Sản phẩm + Funnel (+ định dạng nằm ở cột Đính kèm img/video) ⚠.

## 3. Phân cấp nội dung: landing / website / Meta [01:35–02:29] (frame 002–003)

- Để nội dung **luôn sẵn sàng để chạy**, phân cấp xem: nội dung **trên landing** thế nào, nội dung **trên website** thế nào, nội dung **khi chạy Meta** thế nào [01:35–01:53] (ASR "chạy mét" = chạy Meta; "chẳng landing" = trên landing ⚠).
- **Khi chạy chuyển đổi**, toàn bộ nội dung áp dụng theo chạy chuyển đổi [01:53–02:08] (ASR "truyền đổi" = chuyển đổi).
- **Website** sẽ đưa thông tin theo từng khu vực (màn hình khi đó là sơ đồ tư duy, không có trang web demo ở đoạn này) [02:08–02:19].

## 4. Content khi chạy landing page [02:19–05:53] (frame 003–012)

Nhánh mới trên sơ đồ (xuất hiện từ frame 005 — 02:49), nguyên văn:

- **Landingpage** → **Content để chạy** → **TOFU** (frame 010 — 05:31)
- **Landingpage** → **Landingpage** → **MOFU->BOFU** (frame 008, 011 — 04:18, 05:49)
- **Landingpage** → **Khuyên mn nên chạy trên website** (từ frame 013 — 08:12)

Ý giảng (theo giảng viên):

- Khi chạy chuyển đổi bằng landing, để hướng khách vào landing thì luôn có **một content để chạy** và **content trên landing page** [02:29–02:40] (ASR "con tên" = content).
- Đặc điểm: có **hai lần content**: lần 1 là nội dung mang ra chạy quảng cáo; lần 2 là landing và luồng khách hàng: thấy content trên bảng tin, quan tâm thì **bấm vào**, rồi vào landing [02:51–03:16] (ASR "UFIT" = newsfeed/bảng tin ⚠; "Follow" = flow/luồng ⚠).
- **Content để chạy** lấy từ các content thuộc **tầng đầu phễu (TOFU)** [03:16–03:50; màn hình "TOFU"]; sau đó hướng người xem sang landing.
- **Landing** nối nội dung từ thân phễu đến cuối phễu [03:52–04:01] (màn hình "MOFU->BOFU"): phần trên **cung cấp thông tin**, phần dưới **hỗ trợ nhận thức** [04:09–04:14; 05:08–05:19; 05:36–05:49].
- Độ dài: chạy landing thì nội dung **hơi ngắn**; chạy chuyển đổi (trên website) thì có thể **dài hơn** [04:14–04:22].
- Bản chất landing: giảng viên tự sửa "không phải trang ngắn" mà là **web tĩnh**, **thông tin không thay đổi theo thời gian** (không cập nhật thêm trang khác); khó giải thích web tĩnh vs web động [04:22–04:47]. Landing **không hiển thị đầy đủ thông tin qua nhiều trang**; có thể giả bằng **pre-landing** (trang cung cấp thông tin trước trang bán hàng) nhưng bản chất không phải vậy [04:51–05:08] (ASR "Nanitech" ở [05:36] không rõ ⚠).
- Khi làm landing: tập trung **cung cấp thông tin (1)**, rồi xuống **hỗ trợ nhận thức (2)**; đây là cách "chuyển" nội dung từ thân phễu xuống đáy phễu [05:08–05:49].
- Liên hệ [Bài 03](bai-03-content-cuc-ki-quan-trong.md): MOFU = cung cấp thông tin, BOFU = hỗ trợ nhận thức (voucher, coupon, review, timeline mua hàng/pre-order).

## 5. Khuyến nghị chạy trên website thay vì chỉ landing [05:53–10:10] (frame 013–017)

Theo giảng viên:

- Khi chạy chuyển đổi, **khuyên chạy trên website** [05:53–06:08]; màn hình ghi "Khuyên mn nên chạy trên website".
- Lý do: **hành vi người dùng tìm hiểu sâu về hệ thống nơi mua hàng** [06:08–06:23]. Khi tracking hành vi trên website: khoảng **hai mấy phần trăm (~25%)** khách mua ngay từ lần nhấp quảng cáo vào landing và để lại thông tin mua hàng; phần quan trọng còn lại là khách **đi vào – đi lại trong hệ thống website** [06:23–06:52] ⚠ (ASR lẫn "mấy trăm đến mười mấy đến hai cao cao lắm này nó 25 phần trăm" — con số chính xác không chắc).
- Làm web thì **hứng được traffic** của khách [06:52–07:03].
- Ví dụ giảng viên (chạy một bài viết và khách bấm vào đọc thông tin phù hợp): khách cần biết **thương hiệu/đơn vị là gì** (ASR "Megadiddle" = tên thương hiệu công ty giảng viên ⚠), bấm vào tìm những thông tin như vậy và đọc nội dung [07:07–07:33]; đó là **hành vi trên social và trên website**, ở đâu người ta cũng có nhu cầu tìm hiểu nơi định mua và sản phẩm mình quan tâm [07:33–07:51].
- Giảng viên nói **số liệu có sẵn, đã test rất nhiều**; chạy trên website **hợp lý hơn** chạy landing [07:51–08:06]; **kết hợp** landing + website: ví dụ landing dùng ở một chỗ, website ở chỗ khác; **website thuần về cung cấp thông tin**, rồi dẫn đến hành vi mua [08:06–08:32].
- Trình diễn (frame 014 — 08:24): trang **blog của website công ty giảng viên** với thanh menu (Hệ sinh thái / Báo giá / Khách hàng / Chia sẻ / Về Mega Digital / Liên hệ tư vấn) và lưới bài viết (nhãn QUẢNG CÁO, E-COMMERCE, BRANDING). Giảng viên chạy quảng cáo **thẳng vào bài như vậy**, khách tìm hiểu thông tin, bấm xem "thằng này là thằng nào", **đi quanh** để chắc chắn nơi mua [08:32–08:49].
- Giảng viên nói chạy 4–5 năm khi làm doanh nghiệp, có **số liệu test** (ASR "IP testing" = số liệu testing ⚠): dùng **website + landing** thì mức độ **action** của khách **cao hơn rất nhiều** so với chỉ chạy landing [08:49–09:16].
- Thừa nhận landing **đẹp, mượt hơn** web rất nhiều, nhưng **"mượt mà thôi là chưa đủ"** vì khách có nhu cầu tìm hiểu thêm thông tin bên ngoài rất nhiều [09:16–09:33].
- Cảnh báo: người chỉ làm mỗi landing, **không có trang chủ / trang thông tin**; khách muốn vào thẳng đơn vị gốc thì không có. Thử gắn tracking sẽ thấy hành vi **bấm logo về trang chủ trên landing rất cao** (ASR "chắc kinh" = tracking ⚠) [09:33–10:00]. Chốt: vì vậy khuyên dùng website [10:00–10:10].

## 6. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Landing và website đều là trang web mà Meta Pixel theo dõi [02:19–03:16; 05:53–06:52] | Meta Pixel — Theo dõi chuyển đổi: "Bạn có thể sử dụng Meta Pixel để theo dõi hành động của khách truy cập trang web của bạn". Tài liệu tham khảo sự kiện: `ViewContent` — "Một lượt truy cập vào trang web mà bạn quan tâm (ví dụ: trang sản phẩm hoặc trang đích)" | **Khớp/Bổ sung** — Meta coi trang đích (landing) và trang web thường là cùng loại nguồn sự kiện; **không** ưu tiên web hơn landing hay ngược lại |
| Chạy chuyển đổi trên website tốt hơn chỉ landing; ~25% mua ngay lần nhấp đầu; web có action cao hơn "rất nhiều" [05:53–06:52; 08:49–09:16] | Meta không có tài liệu so sánh hiệu quả web và landing, cũng không công bố tỷ lệ này | **Không đối chiếu được** — số liệu/kinh nghiệm của giảng viên, không có dữ liệu trong video ⚠ |
| Khách "đi vào đi lại" trong hệ thống web → cần tracking hành vi trên web [06:23–06:52; 09:33–10:00] | `PageView` (Pixel tự gọi mỗi lần tải trang, ghi lại URL) — Meta Pixel — Theo dõi chuyển đổi. Đối tượng tùy chỉnh từ trang web: Pixel sự kiện + bộ lọc `url` (ví dụ `i_contains`), lưu giữ 1–180 ngày, `prefill` tối đa 180 ngày | **Bổ sung** — Meta cho phép tạo tệp theo URL đã truy cập/thời gian lưu giữ, nên có thể phân biệt người chỉ vào landing với người đi sâu vào web. Giảng viên không nói rõ dùng cơ chế nào ở bài này [INFERENCE] |
| Lưu content trong file quản lý theo sản phẩm + Funnel; sản phẩm 500k–1 triệu đơn lặp lại hợp [00:03–01:30] | Meta không có hướng dẫn lưu trữ/quản trị content của nhà quảng cáo hay ngưỡng giá sản phẩm | **Không đối chiếu được** — phương pháp của giảng viên |
| Content để chạy = TOFU, landing = MOFU→BOFU [03:16–05:49] | Meta không định nghĩa TOFU/MOFU/BOFU cho nội dung quảng cáo hay landing | **Không đối chiếu được** — khung marketing của giảng viên; không mâu thuẫn Meta |
| Landing = web tĩnh, không thể trình bày đầy đủ thông tin qua nhiều trang; pre-landing giả được [04:22–05:08] | Meta không mô tả loại trang web "landing" hay "web tĩnh/động" | **Không đối chiếu được** — định nghĩa do giảng viên nêu (cách dùng từ chuyên ngành của giảng viên) |

Nguồn: [Meta — Theo dõi chuyển đổi (Meta Pixel)](https://developers.facebook.com/docs/meta-pixel/implementation/conversion-tracking) (HTTP 200, nội dung tiếng Việt đọc được; cập nhật 30/06/2026 theo trang); [Meta — Tài liệu tham khảo API Meta Pixel](https://developers.facebook.com/docs/meta-pixel/reference) (HTTP 200, đọc được); [Meta — Đối tượng tùy chỉnh từ trang web](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/website-custom-audiences) (HTTP 200, đọc được).

## 7. Nội dung xác nhận hoặc bổ sung từ màn hình

- **Frame 001 (00:12):** sơ đồ tư duy "Ads Funnel", nhánh Cách làm → Content (TOFU, MOFU, BOFU); có một tab/khung phát nhạc ở góc phải bên dưới (không liên quan, bỏ qua).
- **Frame 002 (01:53; hiển thị từ 00:14):** bảng Larksuite Base — cột và nhãn như mục 2.1; 13 dòng mẫu (5 TOFU / 5 MOFU / 3 BOFU) nội dung trống.
- **Frame 003–004 (02:19–02:37):** sơ đồ thu nhỏ; nhánh Content (TOFU "Phát sinh nhu cầu và gây ấn tượng"; MOFU: Cung cấp thông tin / Gây tranh luận (2) / Trang cung cấp thông tin → Chuyển đổi; BOFU: Hỗ trợ nhận thức "Action mua hàng: Voucher, coupon, review, timline mua hàng ( pre order )", FOMO → Sợ bỏ lỡ cơ hội → Ví dụ → "ddos web"; Trang bán hàng; FOMO (badge 3); chi tiết xem [Bài 03](bai-03-content-cuc-ki-quan-trong.md)).
- **Frame 005 (02:49):** xuất hiện nút mới **"Landingpage"** → **"Content để chạy"** (nhánh mới tạo, đang mở).
- **Frame 006 (03:20):** "Landingpage" → "Content để chạy" và "Landingpage".
- **Frame 008–009 (04:18–05:20):** "Landingpage" → "Content để chạy", "Landingpage" → **"MOFU->BOFU"**.
- **Frame 010 (05:31):** "Content để chạy" → **"TOFU"**; con trỏ chuột trỏ vào nhãn BOFU/Trang bán hàng.
- **Frame 011 (05:49):** nút "MOFU->BOFU" đang được chọn.
- **Frame 012–013 (06:01–08:12):** hiện thêm dòng **"Khuyên mn nên chạy trên website"** (ASR/chữ viết tắt "mn" = mọi người).
- **Frame 014 (08:24):** trang blog website công ty giảng viên (menu và lưới bài viết như mục 5); thumbnail sơ đồ thu nhỏ ở góc trên trái. Không chép tên miền.
- **Frame 015–017 (08:56–10:09):** quay lại sơ đồ; cấu trúc nhánh Landingpage nguyên văn: "Landingpage → [Content để chạy → TOFU], [Landingpage → MOFU->BOFU], [Khuyên mn nên chạy trên website]"; frame 017 có nút phát (play) hiện trên sơ đồ ở vùng MOFU (nút của sơ đồ/video nhúng, không có nội dung phát).
- **Nội dung sơ đồ bổ sung (khác transcript):** badge "20" (Thuần Ads), "3" (Ads + Community + Notification), "3" (Upsale bằng Ads) ở cuối sơ đồ; link tới bài blog của giảng viên ở nhánh "Đứng cạnh TOP ngành" (đã nêu ở Bài 03).
- **Không chép:** tên miền website công ty giảng viên và đường dẫn bài blog/ID video YouTube, ảnh đại diện tài khoản, tên thư mục cá nhân. Không có ID tài khoản quảng cáo/BM/page/pixel/dataset, token, số điện thoại, email, ID file Drive/Sheet, dữ liệu khách hàng hay số liệu chi tiêu hiện trên màn hình.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 8. Điểm đã xác minh / cần xem lại

- ASR: "conten/con tên" = content; "chạy mét" = chạy Meta; "truyền đổi" = chuyển đổi; "chẳng landing" = trên landing; "UFIT" = newsfeed/bảng tin ⚠; "Follow" = flow/luồng ⚠; "phế ức" = phễu; "Megadiddle/Megadigital" = tên thương hiệu công ty giảng viên ⚠; "IP testing" = số liệu testing ⚠; "chắc kinh" = tracking ⚠; "Nanitech" ⚠ không rõ.
- ⚠ Tỷ lệ "~25% khách mua ngay từ lần nhấp đầu" [06:29–06:47]: ASR lộn xộn ("mấy trăm đến mười mấy đến hai cao cao lắm này nó 25 phần trăm"); con số không chắc, và không có nguồn dữ liệu kèm theo.
- ⚠ Khẳng định "chạy website hơn landing, action cao hơn rất nhiều" [07:54–09:16]: dựa trên số liệu testing của giảng viên nhưng video không trình bày dữ liệu.
- ⚠ Đoạn [04:22–05:08] (web tĩnh vs landing, pre-landing): giảng viên tự nói khó giải thích, ASR cụt; ý tóm tắt từ các mảnh.
- ⚠ Giảng viên nói quản lý "theo sản phẩm và định dạng" [00:18], màn hình mẫu là cột Sản phẩm + Funnel + Đính kèm (img/video) — chưa rõ "định dạng" ứng với cột nào.
- ⚠ Chưa rõ việc "phân cấp độ" [01:35–01:50] trong file có tương ứng cột nào của bảng không; transcript chỉ nói phân cấp nội dung landing / website / Meta.
- ⚠ Nhánh "Gây tranh luận" và nhãn "ddos web" (Bài 03) vẫn chưa được giải thích trong bài này.
- ⚠ Chưa xác minh nội dung blog và các link trên sơ đồ (không truy cập).
- Ngoài phạm vi bài: cách đưa content vào chạy (cấu trúc chiến dịch/nhóm quảng cáo) và mức thiết lập pixel/dataset cho landing/web — xem STTTV 4.5 Bài 09, Bài 12.
