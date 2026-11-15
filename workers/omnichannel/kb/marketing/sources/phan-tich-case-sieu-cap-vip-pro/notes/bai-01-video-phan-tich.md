# Bài 01 — Phân tích case: Video phân tích

> Nguồn: `videos/Bài 01 Phân tích case – Video phân tích.mp4` (48:44). Transcript: `transcripts/bai-01.md`. Ảnh màn hình: `frames/bai-01/` (69 khung hình: file PDF "Thông tin cơ bản", file PDF "workflow" dạng swimlane 5 giai đoạn, webcam giảng viên góc phải dưới).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **Meta** (Conversions API for Business Messaging, Server event parameters, Website/Customer File Custom Audiences, Marketing Messages on Messenger), **lấy tài liệu Meta làm chuẩn**; lời giảng vẫn giữ và ghi rõ là "theo giảng viên". Phần Zalo OA/ZNS, TikTok Shop, Shopee, Haravan, KiotViet, Pancake **không thuộc Meta** nên không đối chiếu được.
> Liên quan: [FB Funnel Bài 06](../../facebook-ads-funnel-update/notes/bai-06-tao-va-gui-su-kien-trong-messenger-noi-dung-da-outdate.md)/[Bài 07](../../facebook-ads-funnel-update/notes/bai-07-tao-va-gui-su-kien-trong-messenger-nang-cao-qua-crm-noi-dung-da-outdate.md) (sự kiện Messenger qua CRM), [Bài 09](../../facebook-ads-funnel-update/notes/bai-09-nguyen-tac-mix-ads-chuyen-doi-ads-mess-tham-khao.md) (mix chuyển đổi + Mess), [Bài 12](../../facebook-ads-funnel-update/notes/bai-12-huong-dan-dung-chay-ads-mess-recurring-dua-vao-pheu-san-sale-tham-khao.md) (Recurring), [Bài 14](../../facebook-ads-funnel-update/notes/bai-14-upsale-bang-ads-tham-khao.md) (upsale bằng ads), [STTTV4.5 Bài 05](../../stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-05-huong-dan-lay-key-de-su-dung-meta-dataset.md)/[Bài 06](../../stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-06-gioi-thieu-so-qua-cac-chuc-nang-cua-meta-dataset-tren-noti.md)/[Bài 11](../../stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-11-cac-thong-tin-quan-trong-can-chu-y-voi-dataset-messenger-tin-nhan.md)/[Bài 12](../../stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-12-cac-thong-tin-quan-trong-can-chu-y-voi-dataset-website-chuyen-doi.md) (dataset Messenger/website), [DMT Bài 33](../../dmt-automation-va-ai-nang-cao/notes/bai-33-nguyen-tac-chung-khi-day-du-lieu-len-dataset.md) (nguyên tắc đẩy dữ liệu lên dataset), [Super Ads Bài 02](../../super-ads-v1/notes/bai-02-remarketing-va-retargeting-trong-ads-funnel.md)/[Bài 03](../../super-ads-v1/notes/bai-03-remarketing-ket-hop-voi-retargeting-su-dung-ads-funnel-trong-thuc-te.md) (remarketing/retargeting).

## 1. Tóm tắt

- **Bản chất video:** giảng viên giải thích một case tư vấn/triển khai thật (theo giảng viên: nhận cuối 2023, bắt đầu triển khai 19/2/2024) — từ input, mục tiêu, workflow 5 giai đoạn, tới lý do chọn từng khối [00:03–00:50, 01:20–01:35, 13:56]. Brand/doanh thu không công khai; chỉ đưa số đơn hàng [01:28–01:50].
- **Doanh nghiệp:** ngành tiêu dùng nhanh/thực phẩm; bán gần như toàn bộ trên sàn TMĐT (theo giảng viên: Shopee ~5%, TikTok Shop ~90%, Facebook + Zalo OA ~5%), thế mạnh là **livestream** [02:34–02:39, 06:00, 08:01–08:09]. Dữ liệu 2023: ~9,8 nghìn đơn Shopee/~3,3 nghìn khách (2,97 đơn/khách); TikTok Shop kênh chính ~355 nghìn đơn/~199 nghìn khách (1,78); kênh phụ ~23 nghìn đơn/~15 nghìn khách (1,55) [02:46–03:17].
- **Vấn đề:** sàn không cho lưu dữ liệu khách → dữ liệu cũ (từ 2022) "lạnh"; website "làm cho có"; không ads social, chỉ đăng reels; chat/đơn hàng/web chạy 3 phần mềm rời; data backup trên Google Sheet lộn xộn (có thể chỉ có SĐT) [03:29–05:57, 14:08–14:40].
- **Chiến lược lõi (theo giảng viên):** (1) tập trung mọi kênh về **1 core** (livechat + chatbot + quản lý bán hàng + dataset), ưu tiên **dữ liệu mới đang phát sinh** trước, xử lý dữ liệu cũ sau [15:28–16:40, 17:19–21:30]; (2) **kéo khách từ sàn về kênh official** (Facebook, Zalo OA, web) bằng minigame, mã giảm giá, đánh giá sản phẩm, check hàng giả [23:08–23:45]; (3) **chuyển mua lại lên web** vì web chủ động khuyến mãi và dataset bắt dữ liệu mạnh [09:42–10:12, 27:14–27:44].
- **Kỹ thuật đáng chú ý:** khách chụp màn hình đơn hàng sàn → AI trích xuất tên/SĐT/địa chỉ/mã vận đơn/mã đơn → đối chiếu với quản lý bán hàng để xác thực người mua thật và lấy SĐT mà không cần hỏi [24:38–26:43]; **database trung gian** để tra cứu nhanh khi chạy campaign lớn [39:44–40:22].
- **Ads/tracking:** khối "Sync Ads" gồm Purchase Messenger, Conversion API, Audience (+ Dynamic Ads) đẩy từ quản lý bán hàng/chatbot/live chat để làm retargeting/remarketing [21:53–22:12, 27:31–28:02].
- **Xử lý data cũ (giai đoạn sau):** lọc SĐT có Zalo, lấy tên, gửi tin từ Zalo cá nhân rồi Zalo OA/ZNS; tỷ lệ gửi được ~50% (file 10.000 → ~5.000) [43:44–45:19]. Giới hạn ZNS: ~21 ngày để mở cấp 5; ~4.000 ZNS/ngày mới bắt đầu gửi cho khách hàng cũ (ghi chú trên workflow) [28:22].
- **Chi phí/kết quả:** giảng viên nhận ~10.000 USD (gồm thuế) cho tư vấn + setup, tương đương "vài nghìn đồng/khách" [46:17–47:17]; **không có số liệu kết quả ads** (giảng viên nói không biết hệ thống còn chạy hay không) [46:39–46:49].
- **Bài học:** dùng **ít phần mềm nhất**, gom về một core rồi build thêm; chọn phần mềm đáp ứng ~50–70% nhu cầu và customize 30% còn lại qua API — nên hệ thống phải mở; cần kinh nghiệm dữ liệu + nền tảng + digital/ads để plan khớp thực tế doanh nghiệp [18:52–20:05, 31:07–35:15, 47:43–48:13].

```mermaid
flowchart TD
  S["Khảo sát cơ sở hạ tầng (GĐ1, trước Tết âm lịch)"] -->|"data cũ rải rác"| O["Đưa khách cũ về kênh Official"]
  S -->|"data mới luôn phát sinh từ sàn"| C["Core tập trung về 1 hệ thống"]
  S -->|"chưa có hệ thống hoàn chỉnh"| C
  C --> L["Livechat + Chatbot"]
  C --> Q["QLBH (quản lý bán hàng)"]
  L -->|"lên đơn trực tiếp"| Q
  Q -->|"Sync Ads"| A["Purchase Messenger / Conversion API / Audience"]
  O --> D["Database trung gian"]
  D -->|"kéo về kênh Official"| K["Minigame / Nhận mã giảm giá / Đánh giá sản phẩm / Check hàng giả"]
  K --> FZ["Facebook ↔ Zalo OA (mapping)"]
  FZ -->|"Recurring / ZNS"| U["Upsale"]
  U -->|"coupon chỉ hiệu quả khi mua trên web"| W["Web → QLBH"]
  W -.->|"đồng bộ"| A
```

```mermaid
flowchart LR
  G1["GĐ1: Khảo sát + chọn công cụ + workflow chung"] -->|"trước Tết âm lịch"| G2["GĐ2: Xử lý data cũ + core + website + chạy thử"]
  G2 -->|"~45 ngày, từ 19/2/2024"| G3["GĐ3: Tối ưu workflow"]
  G3 --> G4["GĐ4: Bàn giao"]
  G4 --> G5["GĐ5: Mini App + Affiliate"]
```

## 2. Mở đầu: input – mục tiêu – output [00:03–01:50]

- Giảng viên nói video dài, không giới hạn thời gian, mong xem từ đầu đến cuối [00:13–00:21]. Góc nhìn: người **trực tiếp triển khai + tư vấn** [00:39–00:59].
- Để phân tích cần biết **input đầu vào → mục tiêu → output** [01:15–01:26]. Không công khai brand, bỏ thông tin doanh thu, chỉ giữ số đơn hàng [01:28–01:50].
- Khung hình 001 (01:06) cho thấy workflow PDF đang mở kèm một ảnh chụp ứng dụng điện thoại (thông tin khách; **không ghi lại**).

## 3. Input: tài liệu "Thông tin cơ bản" [01:52–12:20] (frame 002–019, nguyên văn)

**Thực trạng hệ thống ecom** (frame 002–004, 007):

- Quản lý bán hàng chưa sync được tất cả các kênh về một nơi, rời rạc.
- **Tập trung chủ yếu trên TikTokShop tỷ lệ (Shopee 5%, TikTok Shop 90%, Fb và Zalo OA 5%)**
  1. Shopee 2023: ~9,8 nghìn đơn hàng / ~3,3 nghìn khách hàng ⇒ **2,97 đơn / 1 khách**
  2. TikTok Shop kênh chính: ~355 nghìn đơn hàng / ~199 nghìn khách hàng ⇒ **1,78 đơn / 1 khách**
  3. TikTok Shop kênh phụ: ~23 nghìn đơn hàng / ~15 nghìn khách hàng ⇒ **1,55 đơn / 1 khách**
- Không lưu giữ được data khách hàng cũ (do chính sách nền tảng). Data trên sàn hiện có là data cũ từ 2022 (data lạnh → rất khó có thể khai thác lại).
- Website làm cho có, chưa có hoạt động doanh thu.
- Ads social không, đơn thuần làm reels Fb (đăng lên rồi có khách hàng tự nhiên).
- Hệ thống quản lý khách hàng, call center không có (do không có thông tin liên hệ của khách hàng).
- Hệ thống quản lý chat độc lập với hệ thống quản lý đơn hàng (trên Fb quản lý chat dùng Pancake, quản lý bán hàng dùng KiotViet).
- Các phần mềm đang dùng: Haravan (website), Pancake (chat), KiotViet (quản lý bán hàng), dùng trực tiếp Shopee và TikTok Shop để vận đơn.
- Data backup trên sheet chưa phân loại rõ ràng, không đủ các trường thông tin cần thiết, chưa thống nhất định dạng (tóm lại là đoạn này rất khó xử lý).

**Thế mạnh:** Có thế mạnh về livestream (kênh đem lại doanh thu cao nhất).

**Đánh giá sơ bộ + giải pháp** (frame 009–019):

1. Chưa có hệ thống hoàn chỉnh, rời rạc, các phần mềm quản lý không liên kết với nhau. Cần xây dựng nền càng sớm càng tốt để phục vụ cho việc sale sau này tránh phải đập đi xây lại. Web, Zalo OA, Fanpage … chưa có dữ liệu thống nhất. ⇒ Dễ dàng cho việc thay đổi vì khi thay đổi vẫn không làm ảnh hưởng tới hoạt động doanh thu hiện tại.
2. Tỷ lệ đơn hàng / khách hàng có thể nâng cao nếu có được thông tin khách hàng để tối ưu được khách hàng cũ.
3. Kênh chăm sóc khách hàng sau mua chưa có (để xử lý các trường hợp liên quan đến sản phẩm nhưng hỏng, lỗi …) xử lý các vấn đề khiếu nại đến chất lượng sản phẩm tránh đánh giá tiêu cực trên các kênh social.
4. Kênh thu thập đánh giá khách hàng sau mua chưa có (để khai thác các insight từ khách hàng chủ động hơn phục vụ R&D sản phẩm).
5. Mở đăng ký nhận khuyến mãi trên Fb để phục vụ cho việc livestream sau này cũng như để gửi thông tin KM khi có chương trình.
6. Website có thể dùng cho các chương trình KM dùng coupon (educate khách hàng mua hàng trên web mới được dùng mã để giảm tải nhân sự phụ trách).
7. Data cũ trên sheet nếu xử lý thì cần phân loại chi tiết và testing dữ liệu gần nhất. Đề xuất là giờ sẽ lấy dữ liệu bằng tay mới nhất và đầy đủ thông tin (phone, name, sản phẩm …) để xử lý đống này trước. Dữ liệu cũ tỷ lệ rủi ro khá cao.

Lời giảng bổ sung cho từng mục:

- Sàn (Shopee/TikTok) không giữ thông tin khách; chỉ có SĐT thì khó nhắc lại — khách có thể không nhớ đã mua và nghi lừa đảo/lộ dữ liệu [03:29–04:37]. Mua lại trên Shopee nhiều hơn TikTok Shop [03:18–03:28]. Với hàng tiêu dùng, 4–5 lần mua/năm là hợp lý, cao hơn nhiều so với số hiện tại [08:01–08:28] (theo giảng viên; chưa có benchmark).
- Tính nhẩm: ~355 nghìn đơn/365 ≈ 1.000 đơn/ngày — sale không thể xử lý tay [06:33–06:55]. `[INFERENCE]` 355 nghìn là số từ 2023 trở đi (có thể >1 năm, [02:25–02:30]) nên ~1.000/ngày là xấp xỉ cao; ngoài ra cộng 3 kênh ≈ 388 nghìn đơn nên "5/90/5" theo đơn thực tế ≈ Shopee ~2,5%, TikTok chính ~91%, TikTok phụ ~6% (tỷ lệ 5/90/5 có thể tính theo doanh thu, giảng viên không nói rõ).
- **Vì sao chọn web** làm nơi chuyển khách cũ (theo giảng viên) [09:42–10:12, 10:20–10:50]: (1) web gắn **branding**/domain; (2) **chủ động khuyến mãi** (giá công khai có thể bằng giá sàn nhưng cấp coupon/voucher riêng cho khách đã mua); (3) khi mua trên web, hệ thống dataset quảng cáo đa kênh **bắt dữ liệu mạnh, phân tích đúng, bám quảng cáo**. Thêm: nhắn tin tay không xử lý nổi ~1.000 đơn/ngày, thời điểm đó AI tự động chưa phát triển [10:24–10:47].
- Lý do dễ thuyết phục: khách đã dùng sản phẩm tốt thì dễ rủ sang "nhà mình" hơn khách mới (ví von rủ bạn thân vs người lạ) [11:05–11:56].
- Data cũ trên sheet có SĐT/sản phẩm/tên → xử lý ở giai đoạn sau [12:02–12:22].

## 4. Workflow swimlane (frame 020–069, nguyên văn)

Tiêu đề: **"Workflow này chỉ để khách hàng dễ dàng hình dung các bước cũng như các chức năng của hệ thống. Workflow này không có giá trị trong việc setup hệ thống dành cho đội ngũ thực thi"** [12:40–13:10]. Theo giảng viên đây là tài liệu đẩy cho client, không phải chuẩn vẽ sơ đồ [12:53–13:27].

| Giai đoạn | Công việc (nguyên văn) | Thời gian (nguyên văn) |
|---|---|---|
| Giai đoạn 1 | Khảo sát cơ sở hạ tầng + lựa chọn nền tảng công cụ phù hợp + xây dựng workflow chung | Trước tết âm lịch |
| Giai đoạn 2 | Xử lý data cũ + Thiết lập hệ thống core + Website + Chạy thử nghiệm (chưa tính upsale) | 19/2/2024 bắt đầu (10/1 âm lịch) - GĐ7. Thời gian dự kiến triển khai 45 ngày (không tính triển khai website) (⚠ "GĐ7" đọc chưa rõ) |
| Giai đoạn 3 | Tối ưu workflow | — |
| Giai đoạn 4 | Bàn giao | — |
| Giai đoạn 5 | Mini App + Affiliate | — |

### 4.1 Giai đoạn 1 — khảo sát và ba nhánh vấn đề [13:46–17:05] (frame 021–024)

- Điểm bắt đầu "Bắt đầu" → "Khảo sát cơ sở hạ tầng" → ba hộp cam: **"Data cũ rất nhiều, lưu trữ rải rác, chưa thống nhất"**; **"Data mới luôn có từ hoạt động kinh doanh trên sàn"**; **"Hệ thống hoàn chỉnh chưa có"** [14:03–14:58].
- Lời giảng: data cũ nằm nhiều sheet/bảng, không format chung; cột SĐT lẫn cột tên [14:08–14:40]. Giải pháp: kéo hàng về kênh official [15:03]. Doanh nghiệp "không đứng yên" — ưu tiên giải quyết dữ liệu **hiện tại** đang phát sinh, nếu không chỉ vài tuần dữ liệu hiện tại sẽ thành data cũ; dữ liệu cũ xử lý sau, trước mắt thu thập bằng tay [15:17–16:40].
- Hộp "Đưa khách hàng cũ về kênh Official của doanh nghiệp nhất là trên sàn TMĐT và TikTok Shop" và hộp "Thu thông tin bằng tay" (frame 022–023). Hộp "Livestream" có mũi tên chú thích **"điều hướng về hệ thống official"** [16:44–16:58].
- Diamond "Xử lý" → hộp lớn **"Core tập trung về 1 hệ thống"** [17:01–17:25].

### 4.2 Khối core (nền đỏ) [17:19–22:26] (frame 025–035)

Nguyên văn các node: **Chat web**, **Zalo OA**, **Fanpage** (nhóm xanh lá "kênh chat") → **Livechat** ⇄ **Chatbot** (nhãn "hỗ trợ giao tiếp CSKH online") → **QLBH**; mũi tên "Lên đơn trực tiếp" từ Livechat sang QLBH; mũi tên "upsale"; nhóm xanh lá bên phải: **Zalo Miniapp, Web, Sàn TMĐT, Page, Zalo OA** (nguồn đơn đổ vào QLBH). Hộp tím phía dưới **"Sync Ads"** → **Purchase Messenger**, **Conversion API**, **Audience**; nhãn **"Dynamics Ads"** [21:53–22:12].

Lời giảng:
- Tập trung các kênh (web, Zalo OA, Fanpage; live chat ở sàn) về một màn hình chat; bot hỗ trợ trả lời/tự động; mọi đơn lên trên QLBH; upsell và chăm khách mới/cũ đều qua QLBH [20:09–21:30].
- Tốt nhất **chatbot và QLBH cùng một hệ sinh thái** [18:01–18:16]; không nêu tên phần mềm để tránh đóng khung tư duy; mỗi doanh nghiệp khác nhau [18:16–18:46].
- **Tư duy chọn phần mềm:** tìm phần mềm (trong nước/quốc tế) đáp ứng ~50–70% nhu cầu; phần 30% còn lại customize bên ngoài — điều kiện: hệ thống **mở API/dữ liệu** [18:52–20:05]. Năm 2024 build như vậy; hiện có thể dùng AI/vibe-code, giảng viên không rõ tương lai [19:14–19:33].
- Cụm trên là **core vận hành** (gom dữ liệu vận hành); cụm dưới (Sync Ads) là **core marketing** cho retargeting/remarketing [22:02–22:26].
- Sync Ads từ QLBH/chatbot/livechat: "Purchase Messenger, Conversion API hoặc Audience" [21:53–22:06].

### 4.3 Kéo khách từ sàn về kênh official [22:46–30:08] (frame 033–040)

Nguyên văn các node: diamond **"Phân loại, xử lý"** → **"Database trung gian"** → diamond **"Kéo về kênh Official"** → 3 nhánh: **Minigame**, **Nhận mã giảm giá**, **Đánh giá sản phẩm**; hộp vàng **"Check hàng giả hàng nhái"** → **"Key message để điều hướng khách hàng khi mua sản phẩm. Vừa thu được thông tin khách hàng, vừa nâng cao hình ảnh thương hiệu. => Chi phí sản xuất sẽ tăng lên ít"**. Khối xanh lá **Facebook ⇄ (maping) ⇄ Zalo OA**; từ Zalo OA → **Flow**, **ZNS**; từ Facebook → **Recurring** → diamond **Upsale** → nhãn **"coupon chỉ có hiệu quả khi mua trên web"** → **Web** → **QLBH**; QLBH → "upsale" quay lại. Hộp "V1" (vàng), "Check" → QLBH → **"Áp dụng toàn hệ thống"**; nhánh "Triển khai hệ thống ở giai đoạn 1" và "Dynamics Ads" ở phần giai đoạn sau [34:44–35:12, 42:48] (frame 036, 061).

Hộp cam **Minigame** (nguyên văn, frame 028–040): **"Minigame có thể đẩy doanh thu. Key: với đơn hàng trên 100K sẽ được 1 lần dự thưởng. Không giới hạn mã dự thưởng. Hàng tháng sẽ quay số trúng thưởng cho những đơn hàng đã mua trong tháng. Cuối năm sẽ quay số những đơn hàng đã mua trong năm. Quà tặng cho quay số hàng tháng sẽ nhỏ hơn của năm. Giá trị càng cao kích cầu càng lớn, chi phí tính vào chi phí MKT"**.

Lời giảng:
- Dữ liệu dù nằm đâu cũng phải phân loại → đẩy ra database trung gian → kéo về kênh official bằng "mọi cách": minigame, nhận mã giảm giá, đánh giá sản phẩm [23:01–23:45].
- **Mapping Facebook ↔ Zalo:** mapping được dữ liệu khách để gửi thông tin đồng thời cả hai kênh [23:45–24:09]. Khi dữ liệu ở cả hai, gửi một lần khách thấy ở cả Facebook và Zalo.
- **Mẹo xác thực đơn bằng ảnh + AI** [24:25–26:43]: khách chụp màn hình "Thông tin đơn hàng" trên sàn → gửi vào fanpage/Zalo/Telegram → AI trích xuất họ tên, SĐT, địa chỉ, mã vận chuyển, mã đơn → mapping với QLBH để xác nhận đơn thật và cho tham gia ưu đãi → có sẵn SĐT, không phải xin. Tham chiếu: giảng viên từng làm tương tự với một case ngành sim số đẹp ("xem sim/phong thủy/tuổi vợ chồng") [24:20–24:38, 29:45–30:08].
- Ví dụ ưu đãi dành riêng người mua: xem sim số đẹp/ví/bát tự/tuổi vợ chồng cho nhóm khách nữ 2x–3x; nhóm khách công nghệ sẽ không quan tâm → **phải biết khách là ai**, không copy máy móc [29:40–30:46]. Mọi thứ chỉ ở mức tham khảo, không đúng 100% [30:46–31:00].
- Sau khi kéo về: dùng **Recurring** nhắn tin upsell [27:07–27:13]; **coupon chỉ hiệu quả trên web** nên đẩy lên web, khách đặt hàng web → vào QLBH [27:14–27:26]; khi khách chơi web thì làm Purchase/Messenger, hoặc đẩy **Dataset qua Conversion API**, Audience → retargeting/remarketing trên social [27:26–27:44].
- Khi khách đặt hàng web → pixel bắt được; khi vào fanpage nhắn tin → "cũng bắt được dữ liệu" nên bị quảng cáo của page "đập vào mặt" là bình thường — vì thế phải kéo khách về kênh official [27:47–28:16] (xem đối chiếu Meta, mục 8).
- Zalo: dùng flow và **ZNS** [28:16–28:22].
- **Phiên bản:** đây là **V1** khi triển khai; phần database khác và **Affiliate** làm ở **V2** [28:24–28:57]. Có thể dùng làm mẫu tham khảo [28:57–29:05].

### 4.4 Ghi chú dưới workflow (hàng "Note", nguyên văn, frame 033, 042, 044)

**Giai đoạn 1 – Note:**
- Chưa có hệ thống hoàn chỉnh, rời rạc, các phần mềm quản lý không liên kết với nhau. Cần xây dựng nền càng sớm càng tốt để phục vụ cho việc sale sau này tránh phải đập đi xây lại. Web, Zalo OA, Fanpage … chưa có dữ liệu thống nhất.
- Tỷ lệ đơn hàng / khách hàng có thể nâng cao nếu có được thông tin khách hàng để tối ưu được khách hàng cũ.
- Kênh chăm sóc khách hàng sau mua chưa có (để xử lý các trường hợp liên quan đến sản phẩm nhưng hỏng, lỗi …) xử lý các vấn đề khiếu nại đến chất lượng sản phẩm tránh đánh giá tiêu cực trên các kênh social.
- Kênh thu thập đánh giá khách hàng sau mua chưa có (để khai thác các insight từ khách hàng chủ động hơn phục vụ R&D sản phẩm).
- Mở đăng ký nhận khuyến mãi trên Fb để phục vụ cho việc livestream sau này cũng như để gửi thông tin KM khi có chương trình.
- Website có thể dùng cho các chương trình KM dùng coupon (educate khách hàng mua hàng trên web mới được dùng mã để giảm tải nhân sự phụ trách).
- Data cũ trên sheet nếu xử lý thì cần phân loại chi tiết và testing dữ liệu gần nhất. Đề xuất là giờ sẽ lấy dữ liệu bằng tay mới nhất và đầy đủ thông tin (phone, name, sản phẩm …) để xử lý đống này trước. Dữ liệu cũ tỷ lệ rủi ro khá cao.

**Giai đoạn 2 – Note:**
- Tổng hợp tất cả data cũ về database trung gian, và kéo khách hàng tương tác lại với các kênh official. Với data cũ thì rất khó để chuyển qua Messenger Facebook nên sẽ chọn kênh Zalo OA là kênh chính.
- Ưu tiên khách hàng gần nhất để dễ tương tác cũng như chuyển đổi cao nhất (data mới không xử lý thì cũng thành data lạnh -> rất khó để xử lý sau này).
- Tăng cường điểm chạm tới khách hàng (khách hàng đặt hàng trên hệ thống -> gửi ZNS/Mess Fb thông báo. Để gửi được thì cần có data và maping dữ liệu thành công).
- Bằng mọi cách phải đưa khách hàng về hệ thống kênh Official (minigame, nhận mã giảm giá, gửi đánh giá sản phẩm …).
- Dùng minigame để đẩy doanh khá tốt cũng như để maping dữ liệu đa kênh với nhau.
- Website cần có chức năng tạo mã coupon bằng API, tự động áp coupon dạng URL.
- Educate khách hàng mua hàng qua website để tối ưu nhân sự care, nâng cao hiệu quả.
- Khi chạy thử nghiệm, bắt buộc phải hoàn thành website để đo lường hiệu quả của khách hàng cũ.
- Ưu tiên setup core QLBH trước, chuyển data mới về trên QLBH tránh bỏ không data.
- ZNS mất khoảng 21 ngày để mở cấp 5 (gửi CTKM tới SĐT khách hàng) nên phải ưu tiên xử lý trước và để mở giới hạn gửi ZNS/ ngày. Khoảng 4000 ZNS/ ngày thì bắt đầu triển khai gửi đến khách hàng cũ.

**Giai đoạn 3 – Note:** Đo lường toàn bộ hệ thống thử nghiệm tối ưu quy trình.

**Giai đoạn 4 – Note:** Hệ thống hoàn thành -> đưa vào triển khai thực tế.

**Giai đoạn 5 – Note (⚠ bị webcam che nên chỉ đọc được phần đầu):** "Khi phát sinh đơn hàng trên hệ thống -> gửi ZNS thông báo trạng thái đơn hàng. Do khách hàng đã … tin từ Zalo OA) nên việc làm Mi[ni] App mà không phải out ra bên[ngoài]…"; "Giỏ quà, quà tết, đẩy ngày sale…"; "Zalo Mini App và Website sử d[ụng]… hàng, tồn kho …"; "Upsale khách hàng cũ đẩy thầ[n]…"; "Xây dựng tính năng Affiliate/R[…]"; "Tính năng trên Web sẽ đưa vào[…]".

## 5. Điều kiện để làm được: kinh nghiệm, không copy [30:40–35:24]

- Phải hiểu khách hàng thực của từng doanh nghiệp; không áp mô hình "bên A làm vậy" [30:33–30:46].
- Ba loại kinh nghiệm cần có (theo giảng viên): **xử lý dữ liệu** (phân loại, đánh giá mức độ khả thi); **nền tảng** (Meta, Zalo, TikTok hiện tại); **core xử lý** (phần mềm nào hợp doanh nghiệp nào) [31:07–31:45].
- Không ép một phần mềm quen tay cho mọi doanh nghiệp ("bắt cá trèo cây") [31:45–31:57]. Plan chung chung lấy từ khuôn mẫu sẽ bị doanh nghiệp nhận ra ngay; giảng viên kể từng gặp agency vẽ plan chung chung dù đã cung cấp đủ input [32:07–32:52].
- Có phần mềm làm A→B dễ nhưng B→C không được; có phần mềm khó dùng và đắt vì phải "cho 5% còn lại"; doanh nghiệp chỉ cần Google Sheet thì không nên ép dùng CRM/ERP nặng (⚠ giảng viên nhắc một phần mềm CRM tên nghe như "xeo phọc", có thể là Salesforce, chưa chắc) [32:57–34:31].
- Cụm dưới (Sync Ads/dataset): cần kinh nghiệm digital/quảng cáo/hệ thống; đội làm nền tảng chưa chắc hiểu phần này [34:38–35:15].

## 6. Logic kinh doanh: livestream → Facebook → dataset [35:24–39:20]

- Cốt lõi doanh nghiệp là **livestream** (TikTok Shop mua nhiều); đang dịch chuyển dần sang Facebook, nên fanpage sẽ gắn like/chat/đơn [35:24–36:10] (frame 047–048).
- Trên Facebook: chạy ads; thêm **short cắt từ video live**; **page vẫn phải chạy ads** [36:20–36:45].
- Nếu làm chuẩn thì **dataset** đã có rất nhiều dữ liệu → "chạy ads là thắng"; nhiều người chạy lùng nhùng vì không setup luồng này [36:45–36:51]. Con số đơn từ 2021 gần **~1 triệu đơn** (theo giảng viên, "chưa đủ vì còn các shop khác") — đồng bộ được vào hệ thống thì quảng cáo "bám như đỉa" [37:00–37:21].
- Học viên STTTV4.5 sẽ hiểu retargeting/remarketing liên tục dựa trên dataset [37:29–37:44] (xem [STTTV4.5 Bài 11](../../stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-11-cac-thong-tin-quan-trong-can-chu-y-voi-dataset-messenger-tin-nhan.md), [Bài 12](../../stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-12-cac-thong-tin-quan-trong-can-chu-y-voi-dataset-website-chuyen-doi.md)). Doanh nghiệp mạnh content + dataset chuẩn thì ads bắt mạnh hơn [38:22–38:30].
- Giảng viên mời tự thử: vào web hoặc lướt Facebook sẽ thấy quảng cáo bám theo [38:50–38:58]. (⚠ đoạn [37:50–38:22] transcript hỏng — không đọc được nội dung.)
- Chặng thứ nhất ghi nhận "gần 40 phút nói liên tục" rồi sang phần 2 [39:17–39:28].

## 7. Giai đoạn 2 chi tiết và xử lý data cũ [39:28–46:08]

### 7.1 Database trung gian [39:44–40:28]
- Vì sao có database trung gian khi QLBH đã có dữ liệu: chạy campaign số lượng lớn mà gọi liên tục vào QLBH sẽ **lag/chậm**; nên đồng bộ sang DB riêng để tra nhanh (người làm automation sẽ hiểu) [39:44–40:28]. `[INFERENCE]` thực chất là read-replica/cache layer; cần cơ chế đồng bộ và dedupe khi dữ liệu thay đổi (video không nói).

### 7.2 Check hàng giả hàng nhái [40:28–42:45] (hộp vàng trên workflow)
- Theo giảng viên nhiều bên làm check hàng giả nhưng **fail ~99%** (không educate đủ mạnh) [40:37–40:48].
- Lý do làm ở case này: kênh/nội dung của doanh nghiệp rất mạnh nên đẩy được thông điệp: có đơn vị làm hàng giả, ai mua ở đâu thì vào kênh này check; đồng thời kênh có **hệ thống Affiliate rất nhiều** với nội dung do bên thứ ba làm → check giúp xác thực thông tin các kênh Affiliate [41:18–42:14]. Gây tò mò để khách tự vào check; xây trên kênh official [42:14–42:30].
- Chọn **Zalo OA** làm kênh check vì OA cần xác thực "tích vàng"; (⚠ "PetPet thì không nên xây" — ASR, có thể là "Fanpage thì không nên"). Đưa về Zalo OA dưới dạng brand [42:30–42:45].
- Mục đích chuỗi này: thu data khách + nâng cao hình ảnh thương hiệu; chi phí sản xuất tăng ít (hộp vàng trên workflow).

### 7.3 Vòng ổn định rồi mới xử lý data cũ [43:00–43:50]
- Khi hoàn thành vòng core, doanh nghiệp vẫn chạy bình thường (đơn về, livestream hằng ngày); sau đó mới sang phase xử lý khách cũ [43:16–43:38].

### 7.4 Xử lý data chỉ có SĐT [43:44–46:01]
1. Dùng tool lấy SĐT, **kiểm tra SĐT nào có Zalo**, lấy tên người dùng [43:54–44:07].
2. Gửi tin từ **Zalo cá nhân** (một nhân viên sales của brand gửi lại thông tin đơn hàng năm trước) để cập nhật [44:07–44:47].
3. Sau đó chỉ lọc những khách đã qua bước 2 để gửi tiếp qua **Zalo OA/ZNS** nhằm xác thực [44:47–45:03].
4. **Tỷ lệ thành công ~50%** (ví dụ file 10.000 khách chỉ gửi thành công ~5.000) → cập nhật vào QLBH và setup chương trình gửi [45:03–45:19].
5. Gửi cả Zalo cá nhân và Zalo OA [45:19–45:28].
- **Chính sách Zalo (theo giảng viên, không đối chiếu được):** năm 2024 muốn gửi khuyến mãi qua Zalo OA phải nâng OA lên "tầng 5" qua các giai đoạn (từ "tầng 2"); năm 2026 "tầng 5" đã đổi thành "tag 3" (⚠ ASR, có thể "tier 3"), giới hạn nhưng chính sách đã thoáng hơn [45:28–46:01].

## 8. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Sync Ads gồm "Purchase Messenger / Conversion API / Audience" từ chatbot/QLBH [21:53–22:12, 27:31–27:38] | Meta: Conversions API for Business Messaging gửi sự kiện (ví dụ `Purchase`) với `action_source: business_messaging`, `messaging_channel: messenger`, `user_data.page_id` + `page_scoped_user_id` (PSID), qua dataset; cần quyền `page_events`. Server event parameters: `business_messaging` = "conversion was made from ads that click to Messenger, Instagram or WhatsApp" | **Khớp** (cơ chế); **Bổ sung:** cần PSID + page_id, và là chuyển đổi từ **quảng cáo click-to-Messenger** — xem hàng kế |
| "Vào fanpage nhắn tin thì pixel/hệ thống bắt được dữ liệu, nên bị quảng cáo bám" [27:52–28:10] | Meta chỉ mô tả `business_messaging` cho chuyển đổi từ ads click-to-Messenger/Instagram/WhatsApp; sự kiện web gửi bằng Pixel/CAPI `action_source: website`. Không có tài liệu nói pixel tự bắt hành vi nhắn tin organic | **Lệch nhẹ / không đủ cơ sở:** muốn "bắt" khách nhắn tin phải **chủ động gửi sự kiện** (CAPI Business Messaging) hoặc dùng Custom Audience theo tương tác; pixel không tự làm việc đó (giảng viên có thể nói gọn, `[INFERENCE]`) |
| Đẩy Purchase từ web/QLBH lên dataset qua CAPI để retargeting [27:26–27:44] | Meta: CAPI nhận sự kiện máy chủ với `action_source` (`website`, `business_messaging`, `other`, …), dedupe Pixel + server bằng `event_name` + `event_id`, khớp trong 48 giờ | **Khớp**; **Bổ sung:** nếu dùng cả Pixel lẫn CAPI phải gửi `event_id` giống nhau để khử trùng lặp |
| Audience từ QLBH (khách cũ) để retargeting/remarketing [22:02–22:12] | Meta: Customer File Custom Audiences: chọn `customer_file_source`; dữ liệu nhận dạng (email/SĐT…) phải **băm SHA256** sau chuẩn hóa (SĐT bỏ ký hiệu/số 0 đầu, kèm mã nước); phải chấp nhận Custom Audience Terms | **Bổ sung** (video không nêu hash/chuẩn hóa/điều khoản — xem [DMT Bài 33](../../dmt-automation-va-ai-nang-cao/notes/bai-33-nguyen-tac-chung-khi-day-du-lieu-len-dataset.md)) |
| Khách vào web mua → dataset "bắt dữ liệu rất mạnh" [09:57–10:07] | Meta: Website Custom Audiences dựa trên Pixel/on-platform events, lưu `retention_days` từ 1–180 ngày, Meta tự cập nhật audience | **Khớp** (không nêu số ngày trong video) |
| Recurring để nhắn upsell [27:07–27:13] | Marketing Message API FAQ (đã đối chiếu ở [FB Funnel Bài 08](../../facebook-ads-funnel-update/notes/bai-08-gui-tin-nhan-hang-ngay-cho-khach-hang-da-dat-hang-noi-dung-da-outdate.md)): "On February 10th, 2026, Recurring Notifications on the Messenger API will be discontinued … globally, except for the AU, EU, JP, KR, and UK geos"; thay thế là Marketing Messages — cần **opt-in** (tự đăng ký qua Click to Messenger ads, yêu cầu opt-in, hoặc danh sách khách đã đồng ý), tính phí từng tin | ⚠ **Outdate** ở Việt Nam (case triển khai 2024, khi Recurring còn chạy); nay dùng Marketing Messages với opt-in hợp lệ — khách kéo từ sàn về page chưa chắc có opt-in |
| Kéo SĐT khách sàn (hash hoặc mapping sang Facebook) để mapping Facebook ↔ Zalo [23:45–24:09] | Meta: hash SHA256 + khớp bằng email/SĐT cho custom audience; PSID chỉ có khi khách nhắn tin page | **Không đối chiếu được** phần "mapping Facebook ↔ Zalo" (Meta không cung cấp ánh xạ PSID↔SĐT; phụ thuộc dữ liệu khách tự cung cấp/chatbot) |
| AI đọc ảnh đơn hàng sàn → xác thực người mua [24:38–26:43] | Không thuộc tài liệu Meta | **Không đối chiếu được** (`[INFERENCE]`: cần đồng ý của khách và bảo vệ dữ liệu cá nhân; video không đề cập) |
| ZNS cấp 5, ~4.000 ZNS/ngày, "tag 3" năm 2026 [28:22, 45:28–45:53] | Không thuộc Meta (Zalo) | **Không đối chiếu được**; **Outdate?** vì giảng viên tự nói chính sách đã đổi so với 2024 |
| Dữ liệu sàn TikTok Shop/Shopee không lưu được [03:29–03:41] | Không thuộc Meta | **Không đối chiếu được** |
| Dữ liệu nhắn tin hiệu năng "lag" nên cần database trung gian [39:44–40:22] | Không thuộc Meta | **Không đối chiếu được** (kiến trúc hệ thống nội bộ) |

Nguồn: [Meta — Conversions API for Business Messaging](https://developers.facebook.com/documentation/ads-commerce/conversions-api/business-messaging) (HTTP 200, đọc được: `Purchase`, `action_source: business_messaging`, `messaging_channel`, `page_id`/PSID, quyền `page_events`); [Meta — Server event parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event) (HTTP 200, đọc được: danh sách `action_source`, `event_id`/dedupe 48 giờ); [Meta — Website Custom Audiences](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/website-custom-audiences) (HTTP 200, `retention_days` 1–180); [Meta — Customer File Custom Audiences](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/custom-audiences) (HTTP 200, hash SHA256, `customer_file_source`, Custom Audience Terms); [Meta — Customer information parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/customer-information-parameters) (HTTP 200, hashing dữ liệu khách); [Meta — Grow your Audience for Marketing Messages (Messenger)](https://developers.facebook.com/documentation/business-messaging/messenger-platform/marketing-messages-on-messenger/grow-marketing-messages-audience) (HTTP 200, opt-in qua Click to Messenger ads/opt-in request/customer list đã có consent).

## 9. Nội dung xác nhận hoặc bổ sung từ màn hình

- PDF "Thông tin cơ bản" (2 trang, frame 002–019): xác nhận số liệu đơn/khách, tỷ lệ kênh, danh sách phần mềm (Haravan, Pancake, KiotViet) và 7 mục đánh giá/giải pháp — **nguyên văn đã ghi ở mục 3**. Số tuyệt đối đã làm tròn để tránh định danh tài khoản.
- PDF `workflow.pdf` (frame 020–069): bổ sung tiêu đề, bảng giai đoạn/công việc/thời gian, toàn bộ node và Note từng giai đoạn (mục 4); lịch "19/2/2024 bắt đầu (10/1 âm lịch)", dự kiến 45 ngày (chưa tính website) mà lời giảng chỉ nói "bắt đầu 2024".
- Lời giảng nói phần mềm bán hàng; màn hình chỉ ghi chung "QLBH", không có UI phần mềm cụ thể, không có Ads Manager/dataset thật, **không có số liệu kết quả ads**.
- **Đã lược (bí mật/PII/định danh):** ảnh chụp ứng dụng điện thoại thông tin khách (frame 001, ~01:06); ảnh chụp màn hình thông tin đơn hàng sàn có tên/SĐT/địa chỉ/mã vận đơn/mã đơn (frame 037, ~27:02); tên thương hiệu, tên shop/sàn con, số tiền đơn; tên/ID tài khoản không xuất hiện thêm. Webcam giảng viên không ghi lại.
- Khoảng ~1 s Bandicam đầu/cuối không tính.

## 10. Điểm đã xác minh / cần xem lại

- ⚠ ASR: "cam" = campaign; "gục flow" = workflow; "co/cò" = core; "mưu hèn kế bẩn" = cách "lách"/mẹo; "ANC" (bên agency/"A&C"?); "xeo phọc" = ⚠ có thể Salesforce; "PetPet" = ⚠ có thể Fanpage; "tag 3" = ⚠ có thể "tier 3"; "tầng 2/tầng 5" = cấp OA (⚠ chưa rõ).
- ⚠ [00:00–00:35, 37:50–38:22] đoạn mở đầu/giữa nhiễu, một đoạn lặp "Các bạn hãy đăng ký kênh" — không có nội dung chuyên môn.
- ⚠ Hộp "GĐ7" trong dòng thời gian GĐ2 chưa đọc rõ.
- ⚠ Note GĐ5 bị webcam che; chỉ ghi được phần đầu từng dòng.
- `[INFERENCE]` tỷ lệ 5/90/5 khác tỷ lệ tính theo số đơn (Shopee ~2,5%/TikTok ~97%); ~1.000 đơn/ngày là xấp xỉ.
- `[INFERENCE]` "vài nghìn đồng/khách": ~10.000 USD gồm thuế ÷ ~217 nghìn khách (3 kênh) ≈ ~1,2 nghìn đồng/khách ở tỷ giá ~25.000 đ/USD — cùng bậc với lời giảng nhưng thấp hơn "vài nghìn"; chưa rõ giảng viên tính khách đã gửi thành công hay toàn bộ.
- Lời giảng "kéo SĐT khách sàn" bằng AI/tool lọc Zalo: rủi ro quyền riêng tư/ĐK sử dụng dữ liệu (chưa có trong video) — ghi `[INFERENCE]`, không đối chiếu được trong tài liệu Meta.
- Không có số liệu kết quả (CPM/CPA/ROAS, doanh thu tăng) để kiểm tra; giảng viên nói không biết hệ thống còn chạy hay không [46:39–46:49] → bài mang tính **kiến trúc/giải pháp**, chưa phải case có kết quả được chứng minh.
