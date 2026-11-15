# Bài 01 — Skills Claude: Hướng dẫn sử dụng skills

> Nguồn: `videos/Bài 01 Skills Claude – Hướng dẫn sử dụng skills.mp4` (12:47). Transcript: `transcripts/bai-01.md`. Ảnh màn hình: `frames/bai-01/` (25 khung hình: trang Facebook giảng viên, Customize Claude, danh sách Skills + hộp thoại Replace, nội dung `SKILL.md` / `references/`, màn hình chọn thư mục "Work in a project", hội thoại tạo plan, bản plan Pocket 3, bản plan "bản cũ" + file Google Sheets Tracking).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **Anthropic** (Help Center Claude, Claude Docs, Anthropic News), **lấy tài liệu Anthropic làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên. Số liệu marketing trong bản plan do AI sinh ra là **minh hoạ** — ghi lại nhưng không coi là lời giảng viên (trừ chỗ anh ấy tự nói).
> Liên quan: [Trang bài học](00-trang-bai-hoc.md) · khung kiến thức mà skill dựa vào (mindset của 2 khóa gốc): [FB Funnel — Bài 03: Content cực kì quan trọng](../../facebook-ads-funnel-update/notes/bai-03-content-cuc-ki-quan-trong.md), [Super Ads v1 — Bài 01: Ads Funnel là gì](../../super-ads-v1/notes/bai-01-ads-funnel-la-gi.md).

## 1. Tóm tắt

- Theo giảng viên: skill chỉ là **công cụ để dùng với AI**, **không chứa nội dung 2 khóa gốc** (2 khóa dài hơn 10 giờ); skill dựng trên **mindset của 2 khóa đó** → hợp với người đã học, chưa học thì mindset khó hiểu hơn [00:04–00:50].
- Mẹo giảng viên: ai chưa học có thể **import skill lên AI rồi hỏi đáp chi tiết** để nắm mindset trước khi dùng [00:54–01:03].
- Cài: mở Claude → **Cowork → Customize → Skills → dấu "+"** → upload skill (bắt buộc làm trước khi dùng) [01:17–01:48]. Skill thực chất là **các file Markdown** hệ thống hóa cách làm, "kiểu Knowledge Base" [01:50–01:57]; có thể import lên AI khác để hỏi cơ chế, không nhất thiết dùng Claude [01:59–02:12].
- Trước khi dùng phải **tạo project / chọn thư mục làm việc** (Windows: chọn trong Documents của user; macOS: tạo thư mục ở Desktop) [02:20–03:18].
- Gọi skill bằng **dấu `/`** trong ô chat rồi chọn skill; prompt mẫu: "Lên cho tôi plan để chạy sản phẩm pocket 3 từ ngày 1/5 - 1/6. Sử dụng skills /content-insight-funnel-branding-planing để lên plan." [03:22–04:05].
- Skill bao 5 mảng **Content, Insight, Funnel, Branding, Planning** — muốn mảng nào thì ghi rõ trong yêu cầu (vd chỉ làm content, hoặc chỉ plan/file) [04:22–04:43].
- AI phân tích rồi **đòi số liệu thật**: tải file chỉ số tài khoản quảng cáo + ngân sách thật; có số thật thì plan được "chuốt lại" theo chỉ số cũ [04:53–05:20, 07:10–07:56]. Giảng viên cố ý upload dữ liệu của tài khoản khác nên số không đúng sản phẩm Pocket 3 → **thực tế phải upload số thật** [06:48–07:04].
- Kết quả: plan 30 ngày (khung timeline, mô hình "1 KOL cá mập + nhiều KOC cá con", ngân sách, CPA/ROAS target, số đơn, doanh thu) + checklist triển khai + phần Tracking; giảng viên đánh giá "tạm dùng được", dùng làm khung rồi chỉnh theo dữ liệu thật [08:25–09:35, 11:23–11:34].
- Có thể yêu cầu thêm Google (xuất file chạy Google), file Tracking, và đẩy file sang **Google Drive** để sửa tiếp [10:24–10:31, 12:23–12:26].
- **Bản cũ vs bản mới** của Claude Cowork: bản cũ hiện **bảng câu hỏi** (tích chọn hoặc gõ trả lời); bản mới (vừa cập nhật đúng ngày quay) **không hỏi, chạy luôn** [11:47–12:10].

```mermaid
flowchart TD
  A["Tải skill (file .skill)"] -->|"Cowork > Customize > Skills > +"| B["Upload skill vào Claude"]
  B -->|"Create project: chọn thư mục trong Documents"| C["Project làm việc (Cowork)"]
  C -->|"Gõ / rồi chọn skill + yêu cầu"| D["AI phân tích đầu mục công việc"]
  D -->|"Yêu cầu dữ liệu thật"| E["Upload file chỉ số tài khoản quảng cáo + ngân sách thật"]
  E --> F["Plan 30 ngày: insight, funnel, branding, ngân sách, timeline"]
  F -->|"Yêu cầu thêm: Tracking, Google, Media Plan"| G["File Excel / Google Sheets + Drive"]
  D -->|"Bản cũ: hiện bảng câu hỏi"| H["Người dùng trả lời câu hỏi"]
  H --> F
```

## 2. Skill là gì, không là gì [00:04–02:12]

- Theo giảng viên: đây là skill "để mọi người dùng với AI", **không phải khóa học** và không chứa nội dung 2 khóa gốc [00:04–00:21]. Khớp với chữ trên [trang bài học](00-trang-bai-hoc.md).
- Phần giới thiệu lúc đăng ký đã ghi: phù hợp người đã học hoặc từng xem 2 khóa; chưa học thì "có khả năng mindset khó hiểu hơn" [00:21–00:42].
- Bản thân skill là các file Markdown hướng dẫn, hệ thống hóa như Knowledge Base [01:50–01:57].
- **Cấu trúc skill trên màn hình** (frame 004–005, [01:54–02:14]): tên `content-insight-funnel-branding-planing` (nguyên văn, ghi "planing" một chữ n); thư mục gồm `SKILL.md` và thư mục `references` chứa:
  - `01-content-insight.md`
  - `02-content-funnel.md`
  - `03-branding-performance.md`
  - `04-plan-optimization.md`
  - `case-studies.md`
- Thông tin skill (frame 004): Added by "You"; Last updated "Apr 9, 2026"; Trigger "Slash command + auto".
- Mô tả (Description) của skill (chép lại phần đọc được): "Hệ thống Content Insight, Funnel & Branding for Performance (Noti Education). Khai thác Insight (SWOT tách biệt, brainstorming đối kháng, quy đổi nỗi đau→chi phí), xây phễu TOFU-MOFU-BOFU, COC, VSL, Make Color, FOMO, Verify 2 bước, Key Message, booking KOL, plan ngân sách, timeline 30 ngày, tracking hàng ngày. TRIGGERS: …" (danh sách từ khóa kích hoạt như "content insight", "tìm insight", "phân tích insight", "content funnel", "phễu nội dung", "TOFU", "MOFU", "BOFU", "branding performance", "SWOT", "COC", "Make Color", "FOMO", "verify thương hiệu", "booking KOL", "viết content ads", "plan content", "spark ads", "hack traffic", "trust báo chí", "retargeting", …; một phần chữ nhỏ ⚠ đọc không hết).
- Nội dung `SKILL.md` (frame 004): tiêu đề **"Content Insight, Funnel & Branding for Performance"**; **4 Mindset bắt buộc**: (1) **Branding = Dòng tiền** — thương hiệu phải tạo doanh thu, không "đốt tiền" event; (2) **Data-driven** — mọi quyết định cần data lịch sử hoặc data test, không "áng chừng"; (3) **Plan khả thi** — dùng số liệu phản biện KPI phi lý; (4) **Chia để trị** — băm KPI ra từng ngày, lệch ngày nào xử lý ngay. Sau đó **PHẦN 1: CONTENT INSIGHT** (1A Khai thác data; 1B Phân tích "Con người" — Chân dung KH: Tuổi, Giới tính, Vị trí địa lý, Sở thích, Hành vi, Platform, Mức độ hiểu biết; 1C SWOT tách biệt — SWOT Sản phẩm → Tìm USP …). Ví dụ trong 1A: "Data khách hàng cũ là mỏ vàng… TUYỆT ĐỐI KHÔNG upsell", "Lấy mẫu data mới", "Quy đổi 'Nỗi đau' → 'Chi phí'", "Timing insight: Google Trends và SMCC".
- `case-studies.md` (frame 005): "Case Studies Chi Tiết" — Case 1 ghế công thái học (SWOT sản phẩm thực tế + Make Color + COC), Case 2 bàn phím (SWOT doanh nghiệp + Đại dương xanh) — hiển thị rất nhanh, giảng viên không đọc.
- Trong danh sách Skills còn nhiều skill khác của giảng viên (vd `design-landingpage-vip`, `6-cong-thuc-viet-content-co-ban`, `cong-thuc-viet-content-by-noti`) — không giảng ở bài này [01:30–01:54].

## 3. Cài đặt (upload) skill vào Claude [01:09–02:16]

- Giảng viên dùng skill trên **Claude Cowork**, "quen dùng nên dùng luôn" [01:09–01:17, 02:09–02:12].
- Đường dẫn trong app (theo giảng viên): vào Claude → phần **Cowork → Customize → Skill → ấn dấu cộng** → **Upload** skill [01:17–01:28] ⚠ (ASR: "CloudyCoworks, Customize, Skill và Ấn Động Cộng").
- Màn hình **Customize Claude** (frame 002, [01:24]): "Skills, connectors, and plugins shape how Claude works with you." với 3 thẻ: **Connect your apps** ("Let Claude read and write to the tools you already use."), **Create new skills** ("Teach Claude your processes, team norms, and expertise."), **Browse plugins** ("Add pre-built knowledge for your field."). Cột trái: **Skills**, **Connectors**, **Personal plugins** (nút **Browse plugins**).
- Upload trùng tên: hộp thoại **"Replace "content-insight-funnel-branding-planing" skill?"** — "There's an existing skill with the same name. Uploading this skill will replace the existing one, which can't be restored." với nút **Cancel** / **Upload and replace** (frame 003, [01:38]). Giảng viên nói "ở đây mình đã có sẵn skill đó rồi" [01:37].
- Nhấn mạnh: **phải import skill trước thì mới dùng được** [01:45–01:48].
- File skill tải ở đâu: trên trang bài học (xem trang bài học); video không nói định dạng file/ZIP ⚠.

## 4. Tạo project / chọn thư mục làm việc [02:16–03:18]

- Sau khi cài, quay lại **cửa sổ làm việc**; trước khi dùng phải **tạo project** cho AI làm việc (nút ở phần dưới ô chat) [02:16–02:30].
- Màn hình khởi động (frame 006–007): sidebar **New task, Projects, Scheduled, Customize, Dispatch**; tiêu đề **"Let's knock something off your list"** ("Learn how to use Cowork safely"); ô "How can I help you today?"; nút **Work in a project**, chọn mô hình **Opus 4.6**; menu thả xuống có danh sách thư mục gần đây, **Choose a different folder** và **Projects**.
- Theo giảng viên: Claude "làm trên cái document, cái user của các bạn" → chọn **Documents** và tạo thư mục làm việc ở đó [02:33–02:45]; anh ấy đã tạo sẵn thư mục tên **Planning**, bấm **Select** [02:49–02:57]. Chọn xong sẽ thấy đường dẫn ổ C → User → tên user — Cowork chạy trên "cửa sổ người dùng" đó [02:58–03:11].
- **macOS:** tạo thư mục ngay ở **Desktop** là được [03:12–03:16].
- Panel bên phải khi chạy (frame 008): **Progress**, mục theo tên project có **Instructions · CLAUDE.md** và file kết quả, **Scratchpad**, **Context → Skills** liệt kê skill đang dùng.

## 5. Gọi skill và chạy lần đầu [03:19–05:20]

- Gõ yêu cầu (tiếng Việt, theo transcript) — kết hợp ảnh chụp (frame 008, [05:12]): "Lên cho tôi plan để chạy sản phẩm pocket 3 từ ngày 1/5 - 1/6. Sử dụng skills `/content-insight-funnel-branding-planing` để lên plan." [03:22–04:00]. Trong câu, tên skill hiện dạng **liên kết xanh** sau khi chọn.
- Cách gọi: gõ **dấu gạch chéo `/`** → hiện danh sách skill → chọn skill [03:41–03:52].
- Ấn gửi/chạy; chờ AI làm việc [04:05–04:09]. Theo giảng viên, **một plan như vậy mất khoảng 15 phút** [04:15] ⚠ (video cắt, chưa kiểm chứng thời gian thực).
- Chọn mảng cần dùng bằng cách ghi trong yêu cầu: ví dụ "lên cho một content chạy cho sản phẩm này" hoặc muốn kế hoạch thì ghi "plan" / "một file" [04:22–04:43]. AI sẽ **phân tích đầu mục công việc** rồi làm [04:43–04:53].
- Kết quả đầu tiên trong chat (frame 008, nguyên văn rút gọn): "Plan 30 ngày cho DJI Osmo Pocket 3 (01/05 – 01/06) đã xong, áp dụng đầy đủ framework Content Insight → Funnel → Branding → Plan ngân sách." **Điểm nhấn chính:** 3 tệp KH rõ ràng (Creator 40% · Bố mẹ trẻ 35% · Shop/KOC 25%); USP chốt; Make Color (SteadyPocket™ · FaceLock Mode · VlogKit Pro Setup); **Verify 2 bước** (PR báo chính thống ngày 5–10 → KOL 1 Cá Mập + 25–30 Cá Con ngày 10–25, "KHÔNG đảo thứ tự"); ngân sách mẫu 1 tỷ: 45% Media · 18% PR · 23% KOL/KOC · 8% sản xuất · 6% offer+dự phòng; Timeline 30 ngày không trống; Hack (Google Ads trỏ link báo, Spark Ads trên kênh KOL, QR vỏ hộp rút data sàn). AI hỏi tiếp: "Bạn cho mình ngân sách thật để mình scale lại số cho chuẩn, hoặc muốn mình tách thêm Media Plan Google Sheets chi tiết theo ngày không?" [04:53–05:12].

## 6. Cấp dữ liệu thật và chốt lại plan [05:00–09:35]

- Theo giảng viên: khi phân tích xong, skill **yêu cầu số liệu thật** → người dùng **upload file chỉ số trên tài khoản quảng cáo** của mình [05:00–05:20]. Khi nhận số, AI "ráp số thực tế vào" và nhắc **đây là plan thật, về số thật**; nó phát hiện dữ liệu "số ảo" / lệch sản phẩm [05:45–08:09] ⚠ (ASR rời rạc).
- Trong video: tin nhắn người dùng gửi kèm file: "Đây là chi tiết trên tài khoản quảng cáo của tôi." (frame 009, 012). Giảng viên giải thích: dữ liệu này **upload từ tài khoản khác nên không phải của sản phẩm Pocket 3** → thực tế phải import số thật [06:48–07:04].
- Tin nhắn tiếp theo (frame 015, 017): "Tên trên camp tôi để sai đó. Đó là tài khoản chạy cho pocket 3 đó. Ngân sách tháng 5 dự kiến là 500tr." [07:10–07:39] — giảng viên nói về sau AI sẽ "chuốt lại" dựa trên file dữ liệu quảng cáo cũ [07:39–07:56]. AI phản hồi: "Rồi. Tôi calibrate lại plan với số thật + ngân sách 500tr." với 3 quyết định chiến lược theo data (cắt TOF còn ~15%, dồn ~58% Media vào BOF, nâng MOF lên ~27%) (frame 016).
- **Bản plan hoàn chỉnh** hiện ở khung bên phải (frame 012–017, [07:02–10:42]): tiêu đề **"PLAN CONTENT + FUNNEL + BRANDING — DJI OSMO POCKET 3"** (Thời gian 01/05/2026–01/06/2026 (30 ngày); Người lập: Noti Education — Performance; Planning Mindset: Branding = Dòng tiền · Data-driven · Khả thi · Chia để trị). Các mục nhìn thấy:
  - **I. TỔNG QUAN SẢN PHẨM & BỐI CẢNH** (có Bối cảnh thời vụ — Timing Insight – Google Trends: 01/05–04/05 lễ 30/4–1/5; 15/05–31/05 mùa tốt nghiệp; hè 6–8).
  - **II. PHẦN 1 — CONTENT INSIGHT** (1.1 Chân dung khách hàng 3 tệp chính A/B/C; … SWOT/USP).
  - KPI dự phóng: Ngân sách 500.000.000 VND; CPA blended mục tiêu 700.000 VND; số đơn mục tiêu ~700; AOV blended 9.500.000 VND; doanh thu dự kiến 6,65 tỷ; ROAS mục tiêu 13,3x. Chia KPI theo ngày: trung bình 23 đơn/ngày · 16,7tr spend/ngày · 221tr doanh thu/ngày; theo tuần (30 → 20 → 22 → 22 → 25 đơn/ngày). **Rule chặn lệch:** lệch >15% trong 2 ngày → họp fast; CPA tăng 30% → content cạn → kích quỹ 5% dự phòng làm content mới.
  - **III. PHÂN BỔ NGÂN SÁCH 500TR** — 3.1: Media Ads (Performance) 76% = 380.000.000 (Kênh chính FB+IG 64,6% = 323tr; Kênh test TikTok Shop 7,6% = 38tr; Quỹ dự phòng content cạn 3,8% = 19tr); PR báo chí (Verify B1) 10% = 50tr; KOL 1 Cá Mập 7% = 35tr; KOC 10 Cá Con 3% = 15tr; Sản xuất COC/VSL 3% = 15tr; Quà Minigame rút data 1% = 5tr; Tổng 100% = 500.000.000. 3.2: Phân bổ Media 380tr theo PHA: BOF 58% (220tr, CPA target 550k, 400 đơn), MOF 27% (103tr, 650k, 158 đơn), TOF 15% ("KIỀM CHẾ").
  - **VII. TIMELINE 30 NGÀY** (bảng Ngày / Pha / Budget/ngày / Hoạt động): 1–5 Lễ 30/4–1/5 (peak du lịch), 25tr; 5–10 Verify B1 (báo chí), 15tr; 10–15 Cá Mập + Make Color, 16tr; 15–20 Cá Con + BOFU tốt nghiệp, 18tr; 20–25 BOFU đỉnh + Retargeting, 18tr; 25–31 Chốt tháng + Loyalty, 17tr.
  - **VIII. TRACKING HÀNG NGÀY (Google Sheets 4 sheet):** 1. Input (Brief, KPI, ngân sách 500tr); 2. Data Raw (kéo qua n8n từ Meta + GA4); 3. Media Plan (380tr chia theo pha + theo ngày); 4. Tracking Ngày (Spend · Đơn · CPA · ROAS · Chênh KPI · Ghi chú tối ưu). **Trigger can thiệp:** CPA >1tr trong 48h → họp + đổi creative; ROAS <8x cuối tuần → review audience + cắt camp lỗ; content cạn (CTR giảm 30%) → kích 19tr dự phòng.
  - **IX. CHECKLIST TRƯỚC 01/05** (ô tick: đổi tên camp thật; import CPA/AOV lịch sử 98 ngày vào sheet Input; landing page Pocket 3 + Pixel Meta + GA4 + CAPI; 20 kịch bản COC + 3 VSL sản xuất trước ngày 28/4; ký PR 3 báo (bài lên 5–8/5); deal 1 Cá Mập + shortlist 10 KOC; in QR + quà Minigame; setup n8n kéo data hằng ngày).
- Giảng viên lướt qua: "checklist triển khai 5 bước" gồm **Import data, Video selector, …** [06:11–06:47] ⚠ — chữ trong video ASR rời rạc, đối chiếu màn hình mục IX ở trên (khác số bước).
- Timeline: giảng viên bảo chú ý chỗ nó lên timeline, đánh giá "tạm tạm", **có thể dựa theo khung này** [08:25–08:33]; AI tự chọn hình thức **1 KOL làm "cá mập" và nhiều KOC làm "cá con"**, theo format **1 core ở trung tâm, chạy xung quanh core** — "có nhiều kiểu" [08:35–09:00].
- Các chỉ số giảng viên đọc lên: ngân sách giả định, CPA target, CPA trung bình lịch sử, ROAS target, ROAS thật, số đơn, doanh thu [09:00–09:22]. Kết luận: "thì nó sẽ ra cái khung như này, mọi người sẽ **tùy chỉnh vào dữ liệu thực tế**" [09:26–09:35].
- Các số trong plan (ngân sách 500tr, ROAS 13,3x, CPA 700k, tỷ lệ BOF/MOF/TOF…) là **minh hoạ** do AI sinh từ dữ liệu tài khoản khác — không phải khuyến nghị của giảng viên.

## 7. Loại dữ liệu nên upload [09:35–10:20]

- Khi lên plan cho **một hoặc nhiều sản phẩm**: upload **dữ liệu doanh thu thực tế** theo **từng SKU / từng combo / từng offer** để AI phân tích lại [09:43–10:04].
- Ngoài ra có thể upload thêm **chương trình hợp tác** hoặc nội dung khác liên quan [10:07–10:18]; "tóm lại cứ upload lên như thế này" [10:18].
- Chạy Facebook, TikTok hoặc Google thì upload **chỉ số quảng cáo của nền tảng đó** và cung cấp thêm thông tin để AI làm [12:14–12:21].

## 8. Mở rộng yêu cầu: Google, Tracking, Drive [10:20–10:31, 11:05–11:34, 12:21–12:30]

- Muốn chạy thêm Google: nói với AI "tôi muốn chạy ở trên cả Google nữa" → AI xuất file chạy cả Google; sau đó tải lên để nó dùng [10:24–10:29] ⚠ video không cho xem kết quả phần Google.
- Phần còn lại giảng viên mô tả: yêu cầu làm thêm vài việc → "tạo ra cái plan" và **cái dưới là phần liên quan đến Tracking** [11:05–11:34]. Plan đánh giá "tạm dùng được" [11:27].
- Sau này có thể **đẩy sang Google Drive** để chỉnh sửa thông tin khác [12:23–12:26]. Trên màn hình, thẻ file kết quả có nút **Google Drive** (frame 019–022, [11:00–11:48]) ⚠ (ASR "đẩy sang được Google Drive").
- Bảng Tracking (frame 020, [11:28]): bảng **"TRACKING NGÀY — THÁNG 5/2026"** với cột Ngày · Plan Spend · Actual Spend · Plan Đơn · Actual Đơn · Plan DT · Actual DT · CPA thực · ROAS · Trạng thái; dòng TỔNG cuối; thẻ tab **1. Briefing & Target · 2. Media Plan · 3. Tracking Ngày · 4. Phân Tích Funnel**. Cột "Actual" tô vàng để người dùng điền số thật.

## 9. Bản Claude Cowork cũ vs bản mới [10:31–12:10]

- Theo giảng viên: phần vừa làm (Pocket 3) là **bản Claude mới** vừa cập nhật **đúng hôm quay hướng dẫn** [10:31–10:37, 11:40–11:47].
- Ở **bản cũ**: gọi skill, đặt yêu cầu → AI **hiện bảng câu hỏi** → người dùng trả lời (tích chọn hoặc gõ) → rồi ra kết quả [10:50–10:59, 11:49–11:57]. Giảng viên cho xem ví dụ làm trước đó trên bản cũ [10:42–11:00].
- Ví dụ bản cũ (frame 019, [11:00]): yêu cầu "/content-insight-funnel-branding-planing tôi muốn làm funnel cho sản phẩm đồ câu cá thì phải làm gì" → AI hỏi 4 câu (Sản phẩm đồ câu cụ thể là gì? Giai đoạn hiện tại của brand/shop là gì? Phân khúc giá nằm ở đâu? Bạn đang bán trên kênh nào và muốn chạy ads ở đâu?) kèm lựa chọn; sau đó tạo bộ "Content Funnel Strategy", "Plan Digital MKT" và "Plan Tracking" dưới dạng file, nêu "3 việc quan trọng nhất cần làm ngay": **Make Color / Verify đúng thứ tự (báo chí TRƯỚC, KOL/KOC SAU) / Quy đổi nỗi đau thành tiền**.
- Ví dụ bản cũ với data thật (frame 020–022, [11:28–11:48]): AI tóm tắt "Data của bạn RẤT ĐẸP" (ROAS hiện tại 12,11x vượt xa target 5x; AOV thực tế 8,6 triệu/đơn; BOFU conversions ROAS 16,5x; MOFU đang underspend) và kết luận khả thi: target 1 tỷ với 200tr ngân sách; xuất 2 file — plan tài liệu **"DIGITAL MARKETING PERFORMANCE PLAN"** (Phương pháp Noti/GDT — SOP 7 bước) và file Excel/Google Sheets 4 sheet (Briefing, Media Plan, Tracking Ngày 30 ô vàng để điền actual, Phân Tích Funnel). Blueprint Sheets (frame 021): Sheet 1 Briefing & Target; Sheet 2 Data Raw ("API đổ tự động mỗi ngày (gợi ý dùng n8n)"); Sheet 3 Media Plan; Sheet 4 Tracking Ngày (31 dòng, conditional formatting).
- Ở **bản mới**: **không ra câu hỏi, cứ chạy luôn**; sau khi có kết quả thì người dùng **upload thêm** (chỉ số quảng cáo FB/TikTok/Google, thông tin bổ sung) [12:02–12:21].

## 10. Mẹo và lưu ý của giảng viên [00:54–02:12, 12:26–12:46]

- Skill dùng được cho nhiều trường hợp; có thể áp dụng cho doanh nghiệp của mình [12:30–12:35]. Anh ấy làm khá nhiều để mọi người hiểu "cơ chế vận hành" [12:38–12:43]. ⚠ ASR cuối bài ("ưu dụng thành công" = "ứng dụng thành công").
- Import skill lên AI khác để hỏi cơ chế / đọc mindset trước [00:54–01:03, 01:59–02:12].
- Luôn upload **số liệu thật** (không dùng dữ liệu tài khoản khác) [06:48–07:04].
- Chọn thư mục làm việc đúng chỗ (Documents / Desktop trên macOS) vì Claude làm trên thư mục đó [02:33–03:16].

## 11. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức Anthropic | Kết luận |
|---|---|---|
| Cài skill: **Customize → Skills → dấu "+" → upload** [01:17–01:28] | Using skills in Claude: "Package your skill folder as a ZIP file. Navigate to Customize > Skills. To add custom skills, click the "+" button, then "+ Create skill." Select "Upload a skill." Upload a ZIP file containing your skill folder." | **Khớp** đường đi chính; **Bổ sung**: tài liệu nói rõ phải **ZIP** thư mục skill, có bước "+ Create skill" → "Upload a skill"; video không nêu ZIP/định dạng ⚠ (trang bài học nói file `.skill`) |
| Skill là các file Markdown hướng dẫn, "kiểu Knowledge Base" [01:50–01:57] | Agent Skills overview: Skill là thư mục có `SKILL.md` (YAML `name`, `description`) + file tham chiếu/script; Anthropic News: "Skills are folders that include instructions, scripts, and resources that Claude can load when needed" | **Khớp** về bản chất (SKILL.md + references/*.md); **Bổ sung**: skill còn có thể chứa script chạy được, và không chỉ là "knowledge base" — Claude chỉ nạp khi liên quan |
| Gọi skill bằng **`/`** rồi chọn [03:41–03:52]; skill có Trigger "Slash command + auto" (màn hình) | Help Center chỉ nêu rõ: trong add-in Microsoft 365 "Type `/` in the sidebar to see available skills and select one"; và Claude "recognizes when a skill applies" khi mô tả tự nhiên; mô tả (`description`) quyết định khi nào Claude dùng skill | **Khớp một phần / Không đối chiếu được** cho Cowork: tài liệu đã đọc không mô tả `/` trong Cowork; hành vi hiển thị trên màn hình (Slash command + auto) là chuẩn thực tế tại thời điểm quay |
| "Phải import skill trước thì mới dùng được" [01:45–01:48] | Using skills in Claude: sau khi upload, skill "appear in your skills list and can be toggled on or off"; "Disabled skills won't be available to Claude" | **Khớp**; **Bổ sung**: còn phải **bật (toggle) skill**; màn hình có công tắc bật ở góc phải (frame 003–004) |
| Upload trùng tên bị **thay thế** (hộp thoại Replace) | Hộp thoại trên màn hình: "…will replace the existing one, which can't be restored." Docs "Upload errors" nêu lỗi do tên thư mục không khớp tên skill; xóa skill = Delete trong Customize > Skills | **Bổ sung** (giảng viên không nói; màn hình xác nhận không thể khôi phục) |
| Skill dùng được trên Claude Cowork; import lên **AI khác** cũng hỏi đáp được [02:00–02:12] | Anthropic News (cập nhật 18/12/2025): "published Agent Skills as an open standard for cross-platform portability"; Agent Skills overview: custom skills **không tự đồng bộ giữa các bề mặt** (claude.ai / API / Claude Code) — phải upload riêng từng nơi | **Khớp một phần**: chuẩn mở có thể dùng ở nền tảng khác; nhưng việc "AI khác đọc được" phụ thuộc nền tảng đó hỗ trợ; trong hệ sinh thái Anthropic phải upload riêng từng bề mặt |
| Skills có cho mọi gói? (giảng viên không nêu gói) | Help Center: Skills cho Free, Pro, Max, Team, Enterprise, **cần bật Code execution and file creation**; Agent Skills overview (bản docs) ghi custom skills trên claude.ai cho Pro/Max/Team/Enterprise; Cowork: **chỉ gói trả phí** (Pro, Max, Team, Enterprise) | **Bổ sung**: có chênh lệch giữa các trang tài liệu về gói Free; dùng được trong Cowork cần gói trả phí. Giảng viên không nói điều kiện gói |
| Chọn thư mục làm việc trên máy (Documents / Desktop) [02:33–03:16] | Getting started with Cowork: "Direct local file access: On desktop, Claude can read from and write to your local files"; cần Claude Desktop app "open and connected"; "Claude can only read and write files in folders you've connected"; folder instructions khi chọn thư mục cục bộ | **Khớp**: chỉ làm việc trong thư mục đã cấp quyền. Lưu ý: tài liệu mô tả phiên chạy trên đám mây, truy cập file cục bộ qua app Desktop — giảng viên nói "chạy trên user" là cách nói đơn giản |
| Project để AI làm việc [02:20–02:30] | Getting started with Cowork: "Projects: Group related tasks into workspaces with their own files, context, instructions, and memory" | **Khớp** (Project = không gian làm việc có file/hướng dẫn/bộ nhớ); khung "Instructions · CLAUDE.md" trên màn hình là hướng dẫn thư mục [INFERENCE] |
| Mất khoảng **15 phút** để ra plan [04:15] | Cowork: tác vụ "can run for extended periods depending on complexity" | **Không đối chiếu được** con số 15 phút (tài liệu chỉ nói thời gian tùy độ phức tạp) |
| Bản mới **không hỏi câu hỏi**, bản cũ có bảng câu hỏi [11:47–12:10] | Cowork doc: giao diện mới "combines chat and Cowork… some steps in this article may look different"; chế độ quyền Manual/Auto/Skip; "You can jump in to course-correct" | **Không đối chiếu được**: tài liệu không nói skill hết hỏi câu hỏi ở bản mới; chỉ xác nhận giao diện đã thay đổi (gộp Chat + Cowork) |
| Xuất file / đẩy **Google Drive** [12:23–12:26] | Cowork: tạo "Excel spreadsheets with working formulas, PowerPoint presentations, and formatted documents" | **Khớp một phần**: tạo file Excel/tài liệu có trong tài liệu; việc **đẩy sang Google Drive** trong tài liệu đã đọc **không thấy** → **Không đối chiếu được** ⚠ |
| Cảnh báo nguồn skill | Using skills in Claude / Agent Skills overview: "Only install skills only from trusted sources"; "Use Skills only from trusted sources"; nên xem nội dung file trong skill trước khi bật | **Bổ sung**: giảng viên không nhắc; skill tải từ nguồn ngoài nên xem lại nội dung trước khi dùng |

Nguồn: [Using skills in Claude](https://support.claude.com/en/articles/12512180-using-skills-in-claude); [How to create custom skills](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills); [Agent Skills overview](https://docs.claude.com/en/docs/agents-and-tools/agent-skills/overview); [Anthropic — Introducing Agent Skills](https://www.anthropic.com/news/skills); [Get started with Claude Cowork](https://support.claude.com/en/articles/13345190-getting-started-with-cowork).

## 12. Nội dung xác nhận hoặc bổ sung từ màn hình

- Chỉ có trên màn hình (giảng viên không đọc): cấu trúc `SKILL.md` + `references/` (5 file `.md`), mô tả skill và 4 mindset bắt buộc, hộp thoại Replace, các mục I–IX của plan Pocket 3, bảng Tracking 4 sheet, câu hỏi bản cũ, thẻ file có nút Google Drive.
- **Không chép:** đường dẫn thư mục trên máy có tên người dùng (dạng `C:\Users\<user>\…`) trong menu thư mục và thẻ file kết quả; danh sách thư mục dự án/tên task cũ trong sidebar và Pinned/Recents (một phần bị làm mờ); tên chiến dịch / tên nhóm quảng cáo trong bảng dữ liệu tài khoản quảng cáo đã upload; tên file dữ liệu upload; thông tin cá nhân hiển thị trên trang Facebook ở khung 001 ngoài tên giảng viên.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.
- Khung 001 (trang Facebook của giảng viên) hiện trong lúc giảng viên mở đầu [01:08]; không có thông tin kỹ thuật.

## 13. Điểm đã xác minh / cần xem lại

- ASR: "Cloudy / CloudyCoworks / Cloudy Codebook" = Claude / Claude Cowork; "sờ kiu" = skill; "Pocket 3 / phúc kết 3" = DJI Osmo Pocket 3; "rast / RAS" = ROAS; "sell một cái model" ⚠ không rõ (có thể "sẽ ra một mô hình"); "Ấn Động Cộng" = ấn dấu cộng; "đổ chuốt" = chuốt lại.
- ⚠ Video không cho thấy **khoảng 15 phút chờ** thực tế (đã cắt); thời gian "15 phút" chỉ là lời giảng viên.
- ⚠ Chưa rõ định dạng file skill khi upload (ZIP hay `.skill`) — video không nói; trang bài học nêu file `.skill`. Theo Anthropic, cần ZIP thư mục skill (xem mục 11). Chưa tải file về xem cấu trúc [INFERENCE: `.skill` có thể là ZIP đổi đuôi].
- ⚠ Mô tả (description) của skill trên màn hình dài hơn 200 ký tự; Help Center ghi tối đa 200 ký tự, còn Claude Docs ghi tối đa 1.024 ký tự — hai tài liệu Anthropic mâu thuẫn, nhưng skill vẫn hiện trong danh sách (đã upload thành công).
- ⚠ Tên skill "planing" (thiếu n so với "planning") giữ nguyên như trên màn hình/tên file.
- ⚠ Kết quả phần "chạy cả Google" [10:24–10:31] không hiển thị.
- ⚠ Các "checklist 5 bước" [06:11–06:47] (Import data, Video selector…) — transcript rời rạc, không khớp rõ với mục IX trên màn hình (8 mục); cần tua lại.
- Sanity-check số trong plan [INFERENCE]:
  - Plan 500tr: 380 + 50 + 35 + 15 + 15 + 5 = **500tr** ✔; % 76+10+7+3+3+1 = 100% ✔; 323 + 38 + 19 = 380 ✔; Media theo pha 58% + 27% + 15% = 100% ✔ (220 + 103 + 57 = 380 ✔).
  - KPI: 500tr ÷ 700k ≈ 714 đơn (≈ "~700") ✔; 700 đơn × 9,5tr = 6,65 tỷ ✔; 6,65 tỷ ÷ 500tr = **13,3x** ✔; 23 đơn × 31 ngày ≈ 713 ✔; 16,7tr × 30 ≈ 501tr ✔.
  - ⚠ Bảng Timeline: cộng Budget/ngày × số ngày mỗi pha (25tr×5 + 15tr×5 + 16tr×5 + 18tr×5 + 18tr×5 + 17tr×6) ≈ **562tr**, vượt cả ngân sách 500tr và Media 380tr; các khoảng ngày lại chồng nhau (1–5, 5–10, …) → bảng timeline chưa khớp phần phân bổ ngân sách (có thể "Budget/ngày" gồm cả PR/KOL, vẫn lệch).
  - ⚠ Phần "ngân sách mẫu 1 tỷ" ở câu trả lời đầu (45/18/23/8/6) cộng = **100%** ✔ nhưng khác cấu trúc bản 500tr (Media 45% vs 76%) — hai bản không so sánh trực tiếp được.
  - Bản "đồ câu cá": ROAS 3,56 tỷ ÷ 294tr = 12,1x ✔; AOV 3,56 tỷ ÷ 414 đơn ≈ 8,6tr ✔; CPA 294tr ÷ 414 ≈ 710k ✔; CPL 294tr ÷ 265 lead ≈ 1,11tr ✔; Media 200tr: 55+15+12+8+5+5 = 100% ✔; Tracking sheet: 210 đơn × ~8,6tr ≈ 1,81 tỷ ✔, nhưng nhắn "dự kiến ~1,7 tỷ (vượt 67% target)" lệch nhẹ so với 1,8 tỷ ở sheet (1,7/1 = +70%, không phải +67%) ⚠.
  - ROAS plan Pocket 3 (13,3x) cao hơn ROAS lịch sử trong bản tóm tắt (12,14x) — tính theo AI: "nhích" nhờ cắt TOF; không có lời giảng viên.
- Các con số CPA/ROAS/ngân sách trong plan đều **minh hoạ** từ dữ liệu một tài khoản khác (giảng viên xác nhận ở [06:48–07:04]); không dùng làm benchmark.
