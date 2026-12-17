# Bài 18 — STTTv4.5: Cách retargeting siêu bám khách hàng

> Nguồn: `videos/Bài 18 STTTv4.5 – Cách retargeting siêu bám khách hàng.mp4` (16:37). Transcript: `transcripts/bai-18.md`. Ảnh màn hình: `frames/bai-18/` (41 khung hình: bảng Lark vẽ phễu + sơ đồ, Trình quản lý quảng cáo cấp **Nhóm quảng cáo**, máy tính Windows).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **Meta** (Custom Audiences, Advantage+ audience, Ads Manager), **lấy tài liệu Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên. Phần "bám khách" trong bài là **kinh nghiệm cá nhân** của giảng viên [03:55–04:14; 05:48–05:57; 15:47–16:16].
> Liên quan: [Bài 13](bai-13-luu-y-khi-day-du-lieu-cu-len-dataset.md) (lưu ý dữ liệu cũ), [Bài 17](bai-17-push-data-cu-trong-tin-nhan-len-ads-chuyen-doi-khac.md) (bài liền trước), [Bài 11](bai-11-cac-thong-tin-quan-trong-can-chu-y-voi-dataset-messenger-tin-nhan.md) và [Bài 12](bai-12-cac-thong-tin-quan-trong-can-chu-y-voi-dataset-website-chuyen-doi.md) (dataset Messenger / website); khóa cũ: [Super Ads Bài 01 — Ads funnel](../../super-ads-v1/notes/bai-01-ads-funnel-la-gi.md), [Bài 02 — Remarketing vs Retargeting](../../super-ads-v1/notes/bai-02-remarketing-va-retargeting-trong-ads-funnel.md), [Bài 03 — Remarketing kết hợp Retargeting](../../super-ads-v1/notes/bai-03-remarketing-ket-hop-voi-retargeting-su-dung-ads-funnel-trong-thuc-te.md), [Bài 20 — Record Zoom Remarketing/Retargeting 2024](../../super-ads-v1/notes/bai-20-record-zoom-remarketing-retargeting-2024.md).

## 1. Tóm tắt

- Nguyên tắc funnel: 3 tầng phễu, mỗi tầng dùng **content giải quyết từng vấn đề của khách ở giai đoạn đó**; chi tiết phễu đã giảng ở các bài trước (phần dùng từ 2023) nên không vẽ lại [00:02–01:32].
- Khách **không** đi thẳng từ đầu xuống cuối phễu mà **rớt ở từng tầng** → phải retargeting để "bám" lại người rớt [01:52–02:26]. Ví dụ của giảng viên: 1.000 người vào phễu ≈ 1 đơn hàng (chạy ads), ứng với 1 CPM ≈ 100.000 ₫ → chuyển thẳng rất ít [02:35–03:38].
- Sang 2025: Facebook coi trọng **dataset** (nối Website và Page/Messenger, ghi nhận mọi hành vi); bước 1 là gắn dataset chuẩn cho web/page — giảng viên không hướng dẫn chi tiết vì "khá dễ" [04:18–05:18].
- Kinh nghiệm cá nhân (không phải tài liệu Meta): ngân sách **thấp** → ads **ưu tiên phân phối tới khách đã tương tác với ads** (xem quảng cáo, vào website, nhắn tin tới page, kể cả đã mua hàng); ngân sách **cao** → vẫn chạm khách cũ nhưng chủ yếu **tìm khách mới** [05:21–07:52; 09:25–09:50].
- Cách làm: làm **thật nhiều content** (cỡ "hai chục" nội dung) và chạy **rất nhiều campaign ngân sách thấp** cùng lúc để khách mỗi lần thấy một nội dung khác → đỡ spam/nhàm; chạy **đồng thời** ngân sách thấp (bám) và cao (tìm khách mới) [08:24–09:21; 09:48–09:54; 13:20–13:41].
- Cấu trúc demo: **1 campaign – 1 nhóm quảng cáo – 1 quảng cáo** (tool auto, dễ kiểm soát); nhiều nhóm để ngân sách `26.000 ₫/ngày` chạy liên tục từ tháng 4, một số nhóm nâng lên cao rồi hạ về 26.000 ₫ [10:04–10:51; 15:15–15:41].
- Có thêm "action" **đợt sale ~1 tháng/lần** để dồn traffic → dữ liệu về mạnh, bù **độ trễ chuyển đổi (lag)** của nhóm retargeting [13:41–14:16].
- Bài **không tạo Custom Audience** nào trên màn hình; "retargeting" ở đây dựa vào cơ chế phân phối giảng viên quan sát được, không phải audience rule hay retention (xem mục 6).

## 2. Sơ đồ

Bảng Lark (frame 001/003/034, nguyên văn):

```mermaid
flowchart LR
  AF["Ads Funnel"] -->|"mỗi phễu"| T3["3 tầng phễu"]
  T3 --> CT["Content giải quyết từng vấn đề của khách hàng ở mỗi giai đoạn"]
  V1["1.000 người vào phễu"] --> D1["1 đơn hàng"]
  V1 --> CPM["1 CPM"]
  CPM --> P["100.000đ"]
  P --> D1
```

Chuỗi 2025 và hai nhánh ngân sách (frame 005–012, 034, nguyên văn; video [04:18–06:46; 14:00–14:16]):

```mermaid
flowchart LR
  Y["2025"] --> FB["Facebook"]
  FB --> DS["Dataset"]
  DS --> W["Website"]
  DS --> PG["Page (messenger)"]
  W -.->|"ghi nhận"| DS
  PG -.->|"ghi nhận"| DS
  CR["Camp chạy retargeting"] --> L["Khi chạy ads ngân sách thấp"]
  L --> L2["Ads ưu tiên phân phối tới kh đã tương tác với ads"]
  L2 --> L3["click vào xem quảng cáo, vào website, nhắn tin tới page, đã mua hàng"]
  CR -.->|"cạnh nhau"| H["Khi chạy ads ngân sách cao"]
  H --> H2["Ads ưu tiên phân phối tới kh đã tương tác với ads + mới"]
```

[INFERENCE] "kh" = khách hàng. Nhóm "Camp chạy retargeting" nối tới nhánh ngân sách thấp (frame 034); nhánh ngân sách cao đứng riêng bên dưới và có thêm "+ mới".

## 3. Nguyên tắc funnel và vì sao phải retargeting [00:02–03:55]

- Ad Funnel → **3 tầng phễu** → "Content giải quyết từng vấn đề của khách hàng ở mỗi giai đoạn" (frame 001, 01:06) [00:02–00:54].
- Khách chưa biết sản phẩm/ngành/dịch vụ dùng loại nội dung khác; đã tìm hiểu nhưng chưa mua dùng loại khác nữa [00:54–01:14].
- Nguyên tắc "rồn" (ASR ⚠ "dồn") traffic từ trên phễu xuống từng phần (frame 002, 02:56: phễu vẽ tay, 3 vòng mũi tên trái = người rớt ra ở mỗi tầng) [01:35–01:50].
- Thực tế không ai cũng đi hết phễu — "người ta sẽ rớt ở từng phần này"; muốn làm funnel phải **bám được người rớt** [01:52–02:26].
- Ước lượng **theo giảng viên**: ~1% đi từ trên xuống dưới; nếu chạy ads thì 1.000 người vào phễu ≈ 1 đơn; ứng với 1 CPM ≈ 100.000 ₫ làm tròn ví dụ; "rất ít trường hợp" chuyển được luôn nên phải retargeting người đang rớt [02:26–03:51]. Frame 003 (03:30) khớp ô: `1.000 người vào phễu → 1 đơn hàng`, `1 CPM → 100.000đ`. ⚠ ASR đoạn này lộn xộn ("1 CPM"/"100 100.000 trên 1 của CPM"); đơn vị chính xác cần tua lại.
- Cách tạo đối tượng retargeting kiểu cũ đã hướng dẫn "ở phần bên trên" [03:51–03:55]; bài này là bản "2025" dựa trên **test cá nhân** của giảng viên [03:55–04:14].

## 4. Cơ chế phân phối theo giảng viên [04:18–09:54]

### 4.1. Dataset làm nền [04:18–05:18] (frame 005–008)

- Facebook 2025 "quan trọng phần data set rất nhiều"; dataset có trên **Website** và **Page (messenger)**, mọi hành vi/action trên web hoặc page đều được dataset ghi nhận [04:18–04:58].
- Bước đầu: hệ thống page/website phải **gắn dataset chuẩn**; cách gắn tự tìm hiểu (liên quan phần funnel nên không nói kỹ) [04:58–05:18]. Xem [Bài 11](bai-11-cac-thong-tin-quan-trong-can-chu-y-voi-dataset-messenger-tin-nhan.md), [Bài 12](bai-12-cac-thong-tin-quan-trong-can-chu-y-voi-dataset-website-chuyen-doi.md), [Bài 13](bai-13-luu-y-khi-day-du-lieu-cu-len-dataset.md) về dữ liệu đẩy vào dataset (kể cả dữ liệu cũ, đã đối chiếu Meta ở các bài đó).

### 4.2. Ngân sách thấp [05:21–09:21]

- Quan sát: chạy ad **ngân sách thấp** → ad "ưu tiên phân phối tới khách hàng đã tương tác với quảng cáo" (frame 010 nguyên văn: "Khi chạy ads ngân sách thấp → Ads ưu tiên phân phối tới kh đã tương tác với ads") [05:21–05:47; 05:58 frame 010]. Giảng viên nhấn mạnh đây là **kinh nghiệm cá nhân**, đã chia sẻ cho "anh em trong STTT" (ASR "FTP4") ứng dụng và "cũng ra kết quả" [05:48–05:59].
- Thao tác: đem **content giải quyết từng vấn đề** theo giai đoạn phễu → chạy **campaign retargeting ngân sách thấp** để bám người đã tương tác [06:22–06:59].
- "Đã tương tác với ads" gồm: click xem quảng cáo, vào website, nhắn tin tới Facebook/page; **kể cả người đã mua hàng** vì "mua" cũng là hành động đáp lại quảng cáo [07:01–07:52]. Frame 034 (14:16): ô "click vào xem quảng cáo, vào website, nhắn tin tới page, đã mua hàng".
- Giảng viên cho rằng người đã mua vẫn "thích quảng cáo đấy", click thì ad "bám tiếp" (nhắc tới một trang của chính giảng viên làm ví dụ — tên trang không ghi lại) [07:55–08:10].
- Càng nhiều nội dung càng tốt vì khách có nhiều vấn đề cần trả lời; mang tuyến nội dung đó chạy các cam retargeting [08:24–08:49]. Khi chạy ngân sách thấp, nó "bám" người đã tương tác bằng rất nhiều nội dung khác nhau → **không gây cảm giác chán/spam**; nếu có ~hai chục nội dung thì mỗi lần khách thấy nội dung khác [08:49–09:21].

### 4.3. Ngân sách cao [05:59–06:22; 09:25–09:54]

- Ngân sách cao vẫn "ưu tiên" nhưng "đến một phong mới" (ASR ⚠), vì ad đang đi **tìm khách hàng** [05:59–06:22]. Frame 011–012 (06:18–06:26) nguyên văn: "Khi chạy ads ngân sách cao"; frame 034 nối sang "Ads ưu tiên phân phối tới kh đã tương tác với ads + mới".
- Khi ngân sách cao, ad vẫn chạm khách cũ (đã tương tác) **và tìm khách mới**, vì bản chất là vào **tầng đầu tiên của phễu**; vì không phải ai cũng mua lần đầu nên giảng viên **chạy đồng thời cả ngân sách thấp và cao** [09:25–09:54].

## 5. Demo tài khoản thật [09:55–16:16] (frame 021–041)

Giao diện Trình quản lý quảng cáo, tab **Nhóm quảng cáo** (đã chọn 1 mục), cột `Ngân sách`, `Lượt click vào liên kết`, `Số tiền đã chi tiêu`, `CPM`, `CTR (Tất cả)`, `Lượt mua`, `Lượt mua trên Meta`, `Chi phí trên mỗi lượt mua`; thống kê "Kết quả từ **128** nhóm quảng cáo" (frame 022, 037). Tên chiến dịch/nhóm bị làm mờ.

- **Cấu trúc**: giảng viên thường chạy 1 campaign – 1 nhóm quảng cáo – 1 quảng cáo vì dùng **tool auto** nên tỷ lệ 1:1 dễ control; theo giảng viên cách lên cấu trúc "không quan trọng lắm", quen tay thì cứ làm [10:04–10:31].
- **Hai loại ngân sách cùng tồn tại**: nhóm tiền lớn (ví dụ `1.000.000 ₫`/ngày, `200.000 ₫`, `100.000 ₫`) và nhóm nhỏ `26.000 ₫`/ngày, hiển thị `Hàng ngày` (frame 022/023, 10:32–10:38) [10:31–10:38]; giảng viên: "2 mấy nghìn một ngày", chạy liên tục từ tháng 4, đang chạy tới 28/4 [10:38–10:54]. ASR ⚠ "2 mấy nghìn" = 26.000 ₫.
- **Bộ lọc ngày** trên màn hình: `7 ngày qua: 1 Tháng 5, 2025 – 7 Tháng 5, 2025` (frame 022); `28 Tháng 4, 2025` (frame 026); `14 ngày qua: 24 Tháng 4, 2025 – 7 Tháng 5, 2025` (frame 029–035); `Tối đa: 8 Tháng 4, 2022 – 8 Tháng 5, 2025` (frame 037–041).
- **Lượt mua cao hơn lượt click liên kết** ở nhiều dòng; giải thích theo giảng viên: khách hôm qua đã action (vào) nhưng chưa mua, hôm sau vào lại hoặc tự tìm web rồi mua; số liệu hôm trước còn "cộng dồn" vào; khách từng vào web/page/tin nhắn rồi sau thấy bài trên page và vào thẳng → chênh lệch này "không quá quan trọng" [10:54–11:59]. Ví dụ số trong frame 022 (7 ngày, 1–7/5): dòng chọn có `Ngân sách 26.000 ₫`, `Lượt click vào liên kết` 23, `Số tiền đã chi tiêu` 161.824 ₫, `Lượt mua` 25; tổng 128 nhóm: chi 5.183.226 ₫, 321 lượt mua, CPM 35.477 ₫, CTR 5,77%.
- **Cảnh báo ngân sách** (frame 026, 12:06) khi đặt `1.000.000 ₫` hàng ngày, nguyên văn: "Ngân sách nhóm quảng cáo daily (1.000.000 ₫) của bạn có vẻ cao hơn mức bình thường. Nếu đúng thì bạn có thể bỏ qua cảnh báo này." (nút `Hủy` / `Lưu làm bản nháp` / `Đăng`). Giảng viên mở ô này khi nói về việc có ngày chạy vượt, có ngày giữ 26.000 [12:03–12:18].
- **14 ngày** (frame 029–036, 24/4–7/5/2025): hàng đầu có ngân sách `1.000.000 ₫`, chi 8.740.542 ₫, 429 lượt mua; nhiều nhóm `26.000 ₫` chi ~360.000 ₫ (ví dụ 360.793 ₫, 118 lượt mua); tổng 128 nhóm: chi 22.457.266 ₫, 1.276 lượt mua, CPM 40.042 ₫, CTR 5,58%. Máy tính (frame 035–036, 14:30–14:36): `360000 ÷ 26000 = 13.846…` → chi ~13,8 ngày ngân sách, tức nhóm gần như chạy đủ 14 ngày; giảng viên: "mười mấy ngày vẫn còn" [14:16–14:45; 14:20–14:36].
- **Tối đa** (frame 037–041, 8/4/2022–8/5/2025): các nhóm chạy tối đa; ví dụ chi ~23,9 triệu trên ngân sách `26.000 ₫`, máy tính `23000000 ÷ 26000 = 884.615…` (frame 038, 15:12) → ~884 "ngày ngân sách"; tổng 128 nhóm: chi 392.772.447 ₫, 5.778 lượt mua, CPM 58.789 ₫, CTR 4,73% [14:45–15:14]. Lời giảng "23 triệu 900" [14:53–15:06].
- **Mẹo tăng/giảm ngân sách** (theo giảng viên): cam có lúc chạy **rất cao** (vài triệu/ngày) một thời gian rồi **chuyển về 26.000 ₫/ngày** [15:15–15:41; 15:43–15:47]. Frame 040 (15:36) cho thấy các nhóm có ngân sách `30.000`, `40.000`, `200.000`, `300.000`, `400.000`, `1.000.000`, `1.500.000 ₫` cùng lúc [INFERENCE: minh họa nhiều mức ngân sách cùng tồn tại].

### 5.1. Chu kỳ vận hành theo giảng viên [13:08–14:16]

1. Làm nội dung đa dạng, bám vấn đề của khách [13:11–13:25].
2. Co cụm các cam bám về **ngân sách rất thấp**, chạy liên tục hằng ngày [13:25–13:37].
3. Song song, các cam **ngân sách cao** để tìm khách mới [13:37–13:41].
4. Chạy ~nửa tháng đến 1 tháng thì nhóm retargeting thường có **lag chuyển đổi**; để chuyển đổi cao hơn thêm một "action": **đợt campaign sale ~1 tháng/lần** để dồn traffic vào, đẩy xuống thì dữ liệu về "rất mạnh" [13:45–14:16].
5. Cuối bài giảng viên nói đây chỉ là **trick tham khảo**, có thể hữu ích với mình/một số anh em trong STTT, hoặc không hiệu quả với bạn [15:47–16:21].

## 6. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Dataset/Pixel ghi nhận hành vi web và page; gắn dataset chuẩn là bước đầu [04:18–05:18] | Website Custom Audiences: audience tạo từ khách truy cập web, dùng **Meta Pixel**/sự kiện và audience rule; Engagement: audience tạo từ tương tác **Page/Instagram/video…** (không cần web) | **Khớp một phần / Bổ sung:** dữ liệu web dùng cho audience qua Pixel; tương tác Page là nguồn riêng. "Dataset ghi nhận mọi action trên page" là mô tả của giảng viên; Meta tách nguồn website và nguồn engagement |
| "Retargeting" = ad tự ưu tiên người đã tương tác khi ngân sách thấp [05:21–05:59; 07:46–07:55] | Meta mô tả audience là **đối tượng bạn tạo bằng rule** (website, Page engaged, `page_messaged`…) rồi dùng làm target; không tài liệu nào đã đọc nêu "ngân sách thấp thì ad ưu tiên người đã tương tác" | ⚠ **Chưa xác minh** (kinh nghiệm giảng viên, không kiểm soát biến). Khác bản chất với targeting bằng Custom Audience (có rule, retention, loại trừ) |
| Người **đã mua** cũng nằm trong nhóm được bám [07:25–07:52] | Website Custom Audiences FAQ: có thể **Exclude** audience khách hiện tại ngay ở phần Đối tượng khi tạo quảng cáo | **Bổ sung:** Meta cho **loại trừ** người đã mua; giảng viên chủ động không loại để upsell/lặp mua — là lựa chọn, không phải mặc định của Meta |
| Ngân sách cao: vẫn chạm khách cũ + tìm khách mới [09:25–09:50] | Advantage+ audience: bật thì hệ thống **mở rộng** nhóm đối tượng được phân phối, trừ các ràng buộc cứng gồm **loại trừ Custom Audience**, vị trí, tuổi tối thiểu, ngôn ngữ; từ v23.0 thiết lập mới **mặc định bật** Advantage+ audience, kể cả khi truyền custom audience ở chế độ "relaxed" | **Bổ sung:** nếu ad set đang bật Advantage+ audience và custom audience chỉ là *gợi ý*, Meta có thể phân phối ra ngoài audience — phù hợp mô tả "tìm khách mới" của giảng viên, nhưng **bài không cho thấy cấu hình Đối tượng** nên không kết luận được ⚠ |
| Audience controls/suggestions: Custom audience chỉ là gợi ý hay giới hạn cứng | Help Center "About audience controls and audience suggestions in Advantage+ audience": **Audience suggestions** gợi ý ai phù hợp (hệ thống vẫn có thể phân phối rộng hơn); **Audience controls** giới hạn người xem (Locations, Min age, **Custom audiences to exclude**, Languages) | **Bổ sung:** nếu muốn *chỉ* bám khách cũ cần audience control/loại trừ phù hợp, không chỉ dựa "ưu tiên phân phối" |
| Retention (số ngày giữ khách) — **bài không nêu** | Website Custom Audiences: tham số `retention_days` **1–180**, prefill tối đa 180 ngày; FAQ cùng trang ghi tối đa **365 ngày** (tài liệu tự không nhất quán). Engagement: tối đa **730 ngày** cho Page / Instagram business profile / Instant Experiences, **365** cho Shopping và AR; Page likes **không có retention** | **Bổ sung** (Meta là chuẩn, giá trị khác nhau theo nguồn; xác nhận lại trên UI) |
| Số lượt mua > click liên kết; số liệu "cộng dồn" ngày sau [10:54–11:59] | Help Center "About attribution models and attribution settings": cửa sổ phân bổ (attribution setting) quyết định lượt chuyển đổi được tính cho quảng cáo, nên chuyển đổi có thể ghi nhận vào ngày sau khi click/xem | **Khớp ở mức khái niệm** (độ trễ do cửa sổ phân bổ); giải thích "người tự tìm lại web rồi mua" của giảng viên là suy đoán ⚠ — nội dung trang chỉ đọc được mô tả/tiêu đề trong phiên này |
| Nhiều content (~20) giảm cảm giác spam, tần suất thấp hơn [08:49–09:21] | Chưa đọc được tài liệu Meta riêng về giới hạn tần suất cho nhóm retargeting (trang Reach & Frequency là cho mua theo tiếp cận/tần suất) | ⚠ **Chưa xác minh**: đây là cách tránh nhàm của giảng viên, không có số liệu tần suất trên màn hình |
| Lag chuyển đổi; đợt sale 1 tháng dồn traffic → dữ liệu mạnh [13:45–14:16] | — | ⚠ **Chưa xác minh** (kinh nghiệm cá nhân); nhất quán với việc tín hiệu dataset/audience phụ thuộc lượng sự kiện thu được |
| Dữ liệu (kể cả cũ) đẩy vào dataset để phục vụ retargeting [04:18–05:18] | Business Tools Terms: người gửi dữ liệu cam kết dữ liệu chính xác/đủ quyền | Xem các bài 13–17: đẩy dữ liệu cũ gắn sai Ad ID/`Date.now()` là **Lệch**; bài này **không đẩy dữ liệu** nên không phát sinh vi phạm mới ⚠ |

Nguồn: [Meta — Website Custom Audiences](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/website-custom-audiences); [Meta — Engagement Custom Audiences](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/engagement-custom-audiences); [Meta — Advantage+ audience](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/reference/targeting-expansion/advantage-audience); [Meta Help — Audience controls and audience suggestions in Advantage+ audience](https://www.facebook.com/business/help/938372127764391); [Meta Help — Attribution models and attribution settings](https://www.facebook.com/business/help/460276478298895); [Meta Business Tools Terms](https://www.facebook.com/legal/businesstech).

## 7. Nội dung xác nhận hoặc bổ sung từ màn hình

- Các ô sơ đồ Lark (nguyên văn trong mục 2), ba vòng mũi tên vẽ tay trên phễu (frame 002), số liệu Trình quản lý quảng cáo cấp nhóm (ngân sách, chi tiêu, lượt mua, CPM, CTR), cảnh báo ngân sách 1.000.000 ₫ (frame 026), máy tính Windows (frame 035–038) **chỉ có trên màn hình**.
- **Không thấy trên màn hình:** màn Tạo đối tượng (Custom Audience), quy tắc, retention, cài đặt Đối tượng của nhóm quảng cáo (Advantage+ audience/gợi ý/loại trừ), tần suất, mục tiêu/vị trí chuyển đổi, nội dung quảng cáo. Vì vậy các "quy tắc audience" ở mục 6 là tham chiếu Meta, **không phải** cấu hình của giảng viên.
- Các cột `Lượt mua` và `Lượt mua trên Meta` khác nhau ở một số dòng (ví dụ 987 vs 623; 118 vs 48, frame 035/041) [INFERENCE: có thể một phần là mua ngoài Meta/đẩy từ dataset; không được giảng giải trong video].
- **Không chép:** tên chiến dịch/nhóm quảng cáo/quảng cáo (đã bị làm mờ), ID tài khoản quảng cáo và ID chiến dịch/nhóm/quảng cáo (thanh URL ở frame 030), tên trang, tên doanh nghiệp, tên miền website, tên thương hiệu trong tab trình duyệt.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 8. Điểm đã xác minh / cần xem lại

- ASR: "phế/phiếu/phễu Úc" = phễu; "rồn" = dồn; "ta cái tên/rebatting/redirecting" = retargeting; "data xét/data set" = dataset; "đối tượng" = audience; "cam/camry" = campaign; "kem pin" = campaign; "FTP4/STTV4" = STTTv4/STTTv4.5; "2 mấy nghìn" = 26.000 ₫; "ưu tiên phân phối … phọng mới" ⚠ [06:08]; "rớt/rột" = rớt (người rơi khỏi phễu); "chúng tôi/server tỷ lệ chuyên đổi" = tỷ lệ chuyển đổi.
- ⚠ Câu quan trọng ([05:21–05:47], [06:08–06:18]) bị ASR cắt vụn; ý "ngân sách thấp → ưu tiên người đã tương tác; ngân sách cao → ưu tiên … và tìm khách mới" suy từ sơ đồ frame 010–012/034.
- ⚠ Số "1% / 1.000 người = 1 đơn / 1 CPM = 100.000 ₫" [02:26–03:51] là ví dụ làm tròn của giảng viên (đơn vị CPM không rõ vì ASR).
- ⚠ Giảng viên không nêu kiểu audience cụ thể, **retention**, loại trừ người đã mua, hay cài đặt Advantage+ audience; không trình bày mục tiêu/tối ưu hóa của nhóm bám. Cần đối chiếu mục 6 nếu tự triển khai.
- ⚠ Kết quả demo (chi 5,2–392,8 triệu; 321–5.778 lượt mua trên 128 nhóm) là số liệu tổng của **toàn bộ** nhóm, gồm cả cam tìm khách mới, nên **không** chứng minh riêng hiệu quả của nhóm bám; "Lượt mua" chưa rõ nguồn đếm (xem mục 7).
- ⚠ Chênh lệch "lượt mua cao hơn click liên kết" được giải thích bằng hành vi khách và cộng dồn số liệu; chưa có đối chiếu số liệu theo từng ngày/cửa sổ phân bổ.
- ⚠ Giảng viên tự nêu: nội dung là **trick/kinh nghiệm cá nhân**, "ở mức tham khảo" [15:47–16:16].
