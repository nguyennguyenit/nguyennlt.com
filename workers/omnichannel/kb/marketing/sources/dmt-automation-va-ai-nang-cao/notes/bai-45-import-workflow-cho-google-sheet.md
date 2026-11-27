# Bài 45 — DMT: Import workflow cho Google Sheet

> Nguồn: `videos/Bài 45 DMT – Import workflow cho Google Sheet.mp4` (05:46). Transcript: `transcripts/bai-45.md`. Ảnh màn hình: `frames/bai-45/` (17 khung hình: trang n8n Pricing, Docs Self-hosting, bảng giá NVMe VPS 123host, đăng ký n8n Cloud, canvas workflow "Google Sheet").
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **n8n** (Pricing, Export and import, Hosting) và **Meta** (Ad Account Insights), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 44](bai-44-huong-dan-setup-template-google-sheet.md) (template Google Sheet), [Bài 43](bai-43-huong-dan-lay-token-facebook-voi-api-tiep-thi.md) (token), [Bài 04](bai-04-cai-dat-de-chuan-bi-hoc-ve-n8n.md) (cài đặt n8n).

## 1. Tóm tắt

- Chọn **n8n** để chạy workflow kéo dữ liệu Facebook Ads về Google Sheet [00:03–00:14].
- Bảng giá n8n Cloud: Starter **€20/tháng** (2.5k executions) — theo giảng viên "không đáng"; nên **self-host** trên VPS (ví dụ 123host, gói 2 core 4 GB RAM) [00:22–02:24].
- Người mới: dùng thử **n8n Cloud 14 ngày** — đăng ký, tạo workspace [02:24–04:19].
- Import: copy **link template** trên video → **Ctrl + V** vào canvas → **Yes, import** → workflow "Google Sheet" hiện ra; các node Google Sheets báo đỏ, cần kết nối credential ở bài sau [04:19–05:31].

```mermaid
flowchart LR
  A["Chọn nơi chạy n8n"] --> B{"Cloud hay self-host?"}
  B -->|"thử 14 ngày"| C["n8n Cloud: Get started → workspace"]
  B -->|"lâu dài, rẻ"| D["VPS (2 core / 4 GB) + n8n self-host"]
  C --> E["Copy link template → Ctrl+V → Yes, import"]
  D --> E
  E --> F["Workflow 'Google Sheet' (node Sheets báo đỏ)"]
  F -.->|"bài sau"| G["Kết nối Google Sheets credential"]
```

## 2. Bảng giá n8n & self-host [00:14–02:24] (frame 002–008)

- Trang **n8n.io → Pricing** (frame 003, 005; bật **Annual (20% saving)**):
  - **Starter** €20/month — "2.5k workflow executions with unlimited steps", "5 active workflows and unlimited test ones", Hosted by n8n, 1 shared project, Unlimited users, Forum support.
  - **Pro** €50/month — 10k executions, 15 active workflows; 3 shared projects, Admin roles, Global variables, Workflow history, Execution search…
  - **Enterprise** — Contact us; unlimited executions/active workflows, Self-hosted (or hosted by n8n), SSO SAML and LDAP…
- Theo giảng viên: gói cơ bản €20 chỉ 5 workflow chạy và 2.500 lượt chạy → "không đáng"; n8n có **bản self-host** cài trên VPS [00:58–01:16].
- **Docs → Self-host n8n** (frame 004): "This section provides guidance on setting up n8n for both the Enterprise and Community self-hosted editions. The Community edition is free, the Enterprise edition isn't." [00:41–00:56]
- VPS: giảng viên hay mua ở **123host**; có thể nhờ nhà cung cấp cài sẵn n8n self-host [01:16–01:36].
- **Bảng giá NVMe VPS** 123host (frame 007–008): NVMe-P1 1 Core/2 GB RAM 239.000 ₫/tháng; **NVMe-P2 2 Core/4 GB RAM/60 GB NVMe 529.000 ₫/tháng** (trả 1 năm: 423.200 ₫/tháng); NVMe-P3 4 Core/8 GB 886.000 ₫/tháng (1 năm 708.800 ₫); NVMe-P4 6 Core/12 GB 1.199.000 ₫/tháng. Theo giảng viên: mới bắt đầu chọn **2 core 4 RAM** là "chạy rất thoải mái", "khá rẻ" [01:40–02:15].

## 3. Đăng ký n8n Cloud dùng thử [02:24–04:19] (frame 009–015)

- **Get started** → form "Start automating today": Full name, Company email, Password, Account name (`….app.n8n.cloud`) → **Try for free** [02:24–03:16].
- Giảng viên dùng **email tạm** (Temp Mail) cho demo [02:33–03:12].
- Dùng thử **14 ngày** [03:21–03:25]; trả lời câu hỏi khảo sát ("What team are you on?"), bỏ qua mời thành viên (**Skip**) → chờ 1–2 phút tạo workspace → "Your workspace is ready!" → **Start automating** [03:25–04:04].
- Thanh trên canvas: "14 days left in your n8n trial", "0/1000 Executions" (frame 016–017).

## 4. Import workflow [04:19–05:31] (frame 016–017)

- Bấm đường link template phía trên video (file JSON trên GitHub — dialog hiện "…Facebook-Ads/n8n-…_Sheet_Share.json") → **copy link** → mở workflow trống → **Ctrl + V** → hộp thoại hỏi import → **Yes, import** [04:35–05:04].
- Sau import: các node **Google Sheets báo đỏ** (chưa có credential) — hướng dẫn kết nối ở phần sau; đổi tên workflow (ví dụ "Google Sheet") và sắp xếp lại canvas [05:04–05:31].
- Cấu trúc workflow (frame 017, đọc từ ảnh native):
  - Nhánh chính: `Webhook (POST) → base_info (manual) → Google Sheets (read: sheet) → Loop Over Items1 → API TKQC (POST tới webhook n8n)`.
  - `Webhook TKQC → API_Ads` → success: `Wait3 → Google Sheets1 (update: sheet) → API Campaign → Wait4 → API Ads → Wait5 → API Adset` (gọi tiếp các webhook con); error: `Google Sheets2 (update: sheet)`.
  - `Webhook campaign → code_date_campaign → data_campaign → code_data_campaign → Loop2 → status_camp → Date & Time → Wait2 → Google Sheets5 (appendOrUpdate: sheet)`.
  - `Webhook Adset → code_date_adset → data_adset → code_data_adset → Loop → status_adset → Date & Time1 → Wait1 → Google Sheets7 (appendOrUpdate)`.
  - `Webhook Ads → code_date_ads → data_ads → code_data_ads → Loop3 → status_ad → Date & Time2 → Wait → Google Sheets6 (appendOrUpdate)`.
- Sticky **Base_info** (frame 016): "date_preset: today, yesterday, last_3d, last_7d. time_increment: 1. time_ranges_since và time_ranges_until nếu tồn tại giá trị thì date_preset sẽ bị hủy bỏ. time_ranges_since và time_ranges_until là lấy giá trị trong khoảng thời gian".
- Sticky **"Thông tin chỉ số"** (frame 017, nguyên văn rút gọn): date_start (ngày lấy số liệu), account_name, campaign_name/id, adset_id/name, ad_id/name, objective (mục tiêu chiến dịch), optimization_goal (mục tiêu nhóm quảng cáo), reach, impressions, frequency, spend, clicks, ctr, cpc, cpm, cpp; `action_values_*` (onsite_web_app_purchase, onsite_conversion_purchase, omni_purchase, purchase, onsite_web_purchase, onsite_app_purchase, offsite_conversion_fb_pixel_purchase); `actions_*` (link_click, các loại purchase, post, comment, onsite_conversion_messaging_order_created_v2, total_messaging_connection, messaging_conversation_replied_7d, messaging_first_reply, messaging_welcome_message_view, messaging_conversation_started_7d, messaging_block, offsite_conversion_fb_pixel_complete_registration, offsite_conversion_fb_pixel_lead…).

## 5. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Starter €20/tháng, 2.5k executions, **5 active workflows** | n8n Pricing (hiện tại): Starter "20€ /mo, billed annually", "2.5K workflow executions with unlimited steps"; bảng so sánh: "**Max active workflows Unlimited**", "Concurrent executions 5", "Max execution duration **5 min**" | ⚠ **Đã thay đổi**: không còn giới hạn 5 active workflows (con số 5 hiện là **5 lượt chạy đồng thời**); giá & 2.5k executions vẫn khớp |
| Self-host Community miễn phí | n8n Docs Self-hosting: "The Community edition is free, the Enterprise edition isn't." | **Khớp** |
| Import bằng copy link → Ctrl+V | n8n Export and import: "n8n saves workflows in JSON format… You can copy and paste a workflow… (`Ctrl + v`) into the Editor UI" | **Khớp** (paste JSON; paste link tới file JSON thì n8n hỏi import — như video) |
| Workflow chia sẻ có thể chứa thông tin nhạy cảm | Cùng trang: "HTTP Request nodes may contain authentication headers when imported from cURL. Remove or anonymize this information…" | **Bổ sung**: kiểm tra node HTTP sau khi import [INFERENCE] |
| `date_preset` today/yesterday/last_3d/last_7d; `time_increment: 1`; khoảng thời gian thì bỏ date_preset | Ad Account Insights: `date_preset` gồm "today, yesterday, … last_3d, last_7d …" — "This field is ignored if time_range or time_ranges is specified"; `time_increment` "integer… number of days from 1 to 90" | **Khớp** |
| Starter "chạy được" workflow nhiều Wait/loop | Pricing: Starter "Max execution duration 5 min" | ⚠ **Bổ sung**: workflow nhiều Wait + loop trên Cloud Starter có thể chạm giới hạn 5 phút/lượt [INFERENCE] — thêm lý do để self-host |

Nguồn: [n8n — Pricing](https://n8n.io/pricing/); [n8n Docs — Hosting / Self-hosting](https://docs.n8n.io/hosting/); [n8n Docs — Export and import](https://docs.n8n.io/build/manage-workflows/export-and-import/); [Meta — Ad Account Insights](https://developers.facebook.com/docs/marketing-api/reference/ad-account/insights).

## 6. Nội dung xác nhận hoặc bổ sung từ màn hình

- Bảng giá n8n/123host, các bước đăng ký, cấu trúc workflow và 2 sticky note chỉ có trên màn hình.
- **Không chép:** email tạm và mật khẩu dùng để đăng ký, Account name/subdomain n8n Cloud, đường dẫn webhook/instance trong node API (`POST https://…`), URL GitHub đầy đủ của template, thanh bookmark trình duyệt.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 7. Điểm đã xác minh / cần xem lại

- ASR: "sell hot / xe hot / tấm nào xe hot" = self-host; "20 ơn" = 20 euro; "bộ phân loại" ⚠ = active workflows; "bơ vị cung cấp" = đơn vị cung cấp; "123 hot" = 123host; "can dung v/c" = Ctrl + V/C; "vụ follow / cái bạn ấy" = workflow.
- ⚠ Giá VPS đọc từ màn hình tại thời điểm quay — có thể đã thay đổi.
- ⚠ Video không nói cách cập nhật webhook URL trong các node "API …" sau khi import (chúng trỏ tới instance của giảng viên trên màn hình) — có thể ở bài setup tiếp theo.
- ⚠ Dùng email tạm để đăng ký trial chỉ là demo; dùng thật nên dùng email chính để không mất workspace [INFERENCE].
