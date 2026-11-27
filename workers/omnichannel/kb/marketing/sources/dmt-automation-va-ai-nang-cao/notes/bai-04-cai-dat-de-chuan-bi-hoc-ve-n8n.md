# Bài 04 — DMT: Cài đặt để chuẩn bị học về n8n

> Nguồn: `videos/Bài 04 DMT – Cài đặt để chuẩn bị học về n8n.mp4` (08:06). Transcript: `transcripts/bai-04.md`. Ảnh màn hình: `frames/bai-04/` (28 khung hình: mindmap, n8n.io, Gmail, n8n Cloud, docs, nhóm Facebook, 123HOST).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **n8n**, **lấy tài liệu n8n làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 02](bai-02-gioi-thieu-ve-cong-cu-su-dung-trong-khoa-hoc.md), [Bài 03](bai-03-nguyen-tac-lam-viec-voi-n8n.md); khoá [STTTv4.5 Bài 03](../../stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-03-huong-dan-cai-dat-phan-mem-automation-nocode.md) (cài n8n trên VPS 123HOST).

## 1. Tóm tắt

- Hai cách dễ nhất để dùng n8n: (1) **trang chủ n8n.io** (n8n Cloud), (2) **self-host trên VPS** ("n8n là opensource"); ngoài ra có local host [00:03–00:34].
- **n8n Cloud**: Get started → điền thông tin + Gmail → email "Verify your n8n account" → Verify my email → workspace khởi tạo → **dùng thử 14 ngày**; gói thấp nhất **Starter 20 €/tháng** (2.500 workflow executions, 5 active workflows trên màn hình) — theo giảng viên "khá mặn/chát" [00:34–04:40].
- **Self-host**: hướng dẫn trong nhóm **Cộng đồng n8n AI Automation Việt Nam** → bài "Hướng dẫn cài n8n selfhost trên VPS" (123HOST, Ubuntu); cấu hình gợi ý **2 core, RAM 4 GB, ổ ≥ 40 GB**; RAM/CPU thấp quá thì chạy không ổn định [04:40–07:03].
- Self-host tự làm thì **cần kiến thức quản trị**; hoặc **liên hệ giảng viên mua tài khoản n8n** self-host sẵn (theo giảng viên ~2 triệu/năm, không giới hạn) [06:27–07:52].

## 2. Mindmap (frame 001, 026–028, nguyên văn)

```mermaid
flowchart LR
  C["Cài đặt để chuẩn bị học về n8n"] --> S["sử dụng"]
  S --> H["trang chủ n8n.io"]
  S --> SH["selfhost (n8n là opensource)"]
  SH --> V["VPS"]
  V --> K["cần biết kiến thức để quản trị"]
  S --> L["liên hệ mình để mua tài khoản n8n"]
```

## 3. Dùng n8n Cloud trên trang chủ [00:34–04:40] (frame 002–015)

- Vào **n8n.io** → **Get started** (frame 002: "Secure, AI-native workflow automation") [00:34–00:48].
- Form **"Start automating today"** (frame 003): Full name, Company email, Password, **Account name** (`….app.n8n.cloud`), ô newsletter → **Try for free**; dưới có "Looking to self-host? The Community Edition is for individuals with basic automation needs…" [00:48–01:14].
- Trang **"Welcome aboard!"** — "Your account has been successfully created. Check your email to verify your account and proceed." (nút Resend verification) [01:20–01:48].
- Gmail: thư **"Verify your n8n account"** — "Thank you for creating an n8n account. To continue setting up your workspace, please verify your email by clicking the link below:" → **Verify my email** [01:48–02:24].
- Điền thêm thông tin khảo sát → **"Your workspace is starting up… This typically only takes a minute."** → **"Your workspace is ready!"** → **Start automating** [02:24–03:02].
- Giao diện: banner **"14 days left in your n8n trial"**, "0/1000 Executions", **Overview** (Workflows / Credentials / Executions), "Welcome NT! Create your first workflow" → **Start from scratch** / **Test a ready-to-go AI Agent example**; menu trái Admin Panel, Templates, Variables, Help [03:02–04:02].
- Theo giảng viên: tài khoản thử nghiệm dùng **14 ngày**, chạy được khoảng **1.000** (executions) [03:06–03:20, 03:55–04:00].
- **Pricing** (frame 014–015, trên màn hình lúc quay): **Starter €20/month** — 2.5k workflow executions with unlimited steps, **5 active workflows** and unlimited test ones, Hosted by n8n, 1 shared project, 5 concurrent executions, Unlimited users, Forum support; **Pro €50/month** — 10k executions, 15 active workflows, 3 shared projects, 20 concurrent executions, Admin roles, Global variables, Workflow history, Execution search; **Enterprise — Contact us** (unlimited executions, Self-hosted (or hosted by n8n), SSO SAML and LDAP…) ("ANNUAL (17% SAVING)") [04:12–04:40]. Giảng viên: dùng trên trang chủ "khá mặn, khá chát" [04:33–04:40].

## 4. Self-host trên VPS [04:40–07:52] (frame 016–028)

- Menu **Docs → Self-host n8n** (frame 016–017: "Self-hosting n8n — This section provides guidance on setting up n8n for both the Enterprise and Community self-hosted editions. The Community edition is free, the Enterprise edition isn't."; Installation: npm, Docker, Server setups) [04:44–04:56].
- Nhóm Facebook **Cộng đồng n8n AI Automation Việt Nam** (giảng viên quản trị) → mục **Hướng dẫn** → "Hướng dẫn 1: **Hướng dẫn cài n8n seflhost trên VPS**" (link bài knowledge base của 123HOST) và "Hướng dẫn 2: Hướng dẫn sử dụng về n8n" (docs.n8n.io/video-courses, YouTube n8n, hỏi ChatGPT) [05:02–05:22].
- Bài 123HOST **"Hướng dẫn cài đặt N8N trên Ubuntu"** (frame 020): mục lục Mua VPS tại 123HOST → Trỏ tên miền để truy cập N8N về VPS → Cài đặt N8N (docker, PostgreSQL, thư mục docker n8n, nginx); cấu hình tối thiểu **CPU: 2 core, RAM: 4 GB, DISK: 40GB trở lên**; VPS Pro hoặc NVMe VPS [05:22–05:55].
- Theo giảng viên: hướng dẫn do người bên 123HOST làm theo đề nghị của ông; link để ở trên video [05:11–05:37].
- Chi phí: xem bảng giá Cloud VPS Pro (frame 022); gói thấp nhất RAM 2 GB nhưng **RAM/CPU thấp quá chạy không ổn định, không mượt** → nên dùng gói **4 GB/2 CPU/40 GB**, theo giảng viên khoảng **6,2 triệu/năm** [05:39–06:25].
- Muốn tiết kiệm: **liên hệ giảng viên mua tài khoản n8n self-host sẵn** — theo giảng viên **2 triệu/năm, dùng không giới hạn**, tương tự self-host trên VPS [06:27–06:44].
- Tự self-host thì **cần chút kiến thức quản trị**; mua tài khoản của giảng viên thì không cần quản trị host [07:12–07:48].

## 5. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức n8n | Kết luận |
|---|---|---|
| Dùng thử Cloud 14 ngày | Màn hình n8n Cloud: "14 days left in your n8n trial"; trang Pricing: "Start free trial — No credit card required" | **Khớp** (theo màn hình trong video) |
| Starter 20 €/tháng, 2.500 executions, 5 active workflows | Pricing hiện tại: **Starter 20€/mo, billed annually**, 2.5K workflow executions with unlimited steps, 5 concurrent executions; **không còn ghi giới hạn "5 active workflows"** | **Khớp** giá/executions; ⚠ **Bổ sung**: giá 20 € là **khi trả theo năm**; giới hạn active workflows trên màn hình lúc quay đã thay đổi — kiểm tra lại trang Pricing trước khi mua |
| "n8n là opensource" nên self-host được | Self-host bằng Docker/npm…; không có license key thì chạy **Community edition miễn phí**; giấy phép **fair-code** (Sustainable Use License) | **Khớp** về self-host miễn phí; ⚠ thuật ngữ "opensource" chưa chính xác (xem [Bài 02](bai-02-gioi-thieu-ve-cong-cu-su-dung-trong-khoa-hoc.md)) |
| Self-host cần kiến thức quản trị | Choose how to use n8n: "Don't have technical expertise → **n8n Cloud**"; "Have infrastructure and technical resources → **Self-hosted**" | **Khớp** |
| Cấu hình 2 core/4 GB/40 GB (theo 123HOST) | — (khuyến nghị của nhà cung cấp VPS) | Không có tài liệu n8n để đối chiếu |
| Mua tài khoản n8n self-host của giảng viên | — | Dịch vụ riêng của giảng viên; không có tài liệu chính thức |

Nguồn: [n8n — Pricing](https://n8n.io/pricing/); [n8n docs — Host n8n](https://docs.n8n.io/hosting/); [n8n docs — Choose how to use n8n](https://docs.n8n.io/choose-how-to-use-n8n/); [n8n docs — Community edition features](https://docs.n8n.io/hosting/community-edition-features/).

## 6. Nội dung xác nhận hoặc bổ sung từ màn hình

- Luồng đăng ký n8n Cloud, nội dung email xác minh, banner dùng thử, bảng giá lúc quay, trang Docs, nhóm Facebook và bài 123HOST chỉ có trên màn hình.
- **Không chép:** email đăng ký, tên workspace/subdomain `app.n8n.cloud`, mật khẩu/trình quản lý mật khẩu, tên thành viên nhóm và thông báo Facebook, giá cụ thể từng gói VPS.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 7. Điểm đã xác minh / cần xem lại

- ASR: "sell hot/6 hot/tự hot" = self-host; "tấm r.eu/tấm là chấm yêu" = n8n.io; "guest started" = Get started; "verifire/veri" = verify; "L8N/N8M/nào tấm nào" = n8n; "123hot" = 123HOST; "mặn/chát" = đắt; "xe vũ" = CPU.
- ⚠ [03:17–03:20] "chứa được khoảng tầm 1.000 cái" — màn hình ghi "0/1000 Executions".
- ⚠ Giá 6,2 triệu/năm (VPS) và 2 triệu/năm (tài khoản của giảng viên) là lời giảng viên lúc quay.
