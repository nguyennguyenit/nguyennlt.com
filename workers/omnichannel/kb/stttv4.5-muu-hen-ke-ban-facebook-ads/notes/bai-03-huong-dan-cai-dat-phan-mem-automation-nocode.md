# Bài 03 — STTTv4.5: Hướng dẫn cài đặt phần mềm automation nocode

> Nguồn: `videos/Bài 03 STTTv4.5 – Hướng dẫn cài đặt phần mềm automation nocode.mp4` (05:01). Transcript: `transcripts/bai-03.md`. Ảnh màn hình: `frames/bai-03/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức (n8n, NocoDB), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 01](bai-01-noi-dung-bat-buoc-phai-xem-truoc-khi-hoc.md) (yêu cầu n8n self-host), [Bài 02](bai-02-noi-dung-khoa-hoc.md); n8n & NocoDB ở STTTv4 — [Bài 23](../../stttv4-automation-va-ai/notes/bai-23-gioi-thieu-ve-cong-cu-automation.md), [Bài 29](../../stttv4-automation-va-ai/notes/bai-29-dung-automation-nocode-ket-hop-voi-data-table.md).

## 1. Tóm tắt

- Hướng dẫn có **n8n self-host** cho người chưa có: dùng **VPS n8n của 123HOST** — "cài rất dễ, không khó như trước" [00:03–00:32].
- Chọn gói **VPS n8n NVMe**, phần mềm **"N8N V2 (AlmaLinux Minimal 64bit)"** — cài sẵn **n8n + NocoDB**; muốn thử thì chọn gói thấp, sau nâng cấp [00:34–01:10].
- Đăng ký, nhập tên miền, thời hạn; mã giảm giá **`N8NVN`** (theo giảng viên giảm 30%) → thanh toán [01:10–02:10].
- Quản lý dịch vụ: hệ thống tự cài; xong hiện trang **Cấu hình N8N** (URL truy cập, Webhook, Email/Mật khẩu đăng nhập, "Truy cập vào N8N") [02:16–03:16].
- Đăng nhập n8n thành công; trong 123HOST có thể **nâng cấp/đổi phiên bản**, **đổi tên miền** (cấu hình bản ghi DNS A) và quản lý **NocoDB** [03:16–04:31].
- Dùng nhà cung cấp VPS nào cũng được, miễn có tài khoản n8n [04:31–04:52].

## 2. Sơ đồ quy trình

```mermaid
flowchart LR
  A["123host.vn → VPS → VPS n8n"] --> B["Chọn gói VPS n8n NVMe + phần mềm N8N V2"]
  B --> C["Đăng ký: tên miền, thời hạn, mã giảm giá"]
  C --> D["Thanh toán → Đặt hàng thành công"]
  D --> E["Quản lý dịch vụ: hệ thống tự cài n8n + NocoDB"]
  E --> F["Cấu hình N8N: URL truy cập, Webhook, tài khoản"]
  F --> G["Đăng nhập n8n"]
  E --> H["Tuỳ chọn: đổi tên miền (DNS A), đổi phiên bản, NocoDB"]
```

## 3. Các bước

### 3.1. Chọn gói [00:16–01:10] (frame 002–004)
- 123host.vn → **VPS** → **VPS n8n** ("VPS n8n - Máy chủ cài sẵn n8n") [00:16–00:27].
- **Bảng giá VPS n8n** (frame 003, thời điểm quay, giá/tháng, trả theo tháng; tab 3 tháng/6 tháng/1 năm/2 năm/3 năm có giảm thêm):

| Gói | Giá/tháng | CPU | RAM | Dung lượng |
|---|---|---|---|---|
| VPS n8n NVMe - P1 | 239.000 đ | 1 Core Intel Platinum | 2 GB | 35 GB NVMe |
| VPS n8n NVMe - P2 ("Lựa chọn phổ biến") | 529.000 đ | 2 Cores | 4 GB | 60 GB NVMe |
| VPS n8n NVMe - P3 | 886.000 đ | 4 Cores | 8 GB | 120 GB NVMe |
| VPS n8n NVMe - P4 | 1.199.000 đ | 6 Cores | 12 GB | 160 GB NVMe |
| VPS n8n NVMe - P5 | 1.679.000 đ | 8 Cores | 16 GB | 200 GB NVMe |
| VPS n8n NVMe - P6 | 2.039.000 đ | 10 Cores | 20 GB | 240 GB NVMe |

  Chung: Băng thông không giới hạn; Sao lưu miễn phí hàng tuần; "n8n được cài đặt và cấu hình sẵn"; Toàn quyền quản trị; Chứng chỉ SSL; Sử dụng tên miền tuỳ chỉnh. Giá có thể đã thay đổi.
- **Chọn phần mềm**: `N8N V2 (AlmaLinux Minimal 64bit)` — theo giảng viên cài cả n8n và NocoDB [00:46–00:56]. Giảng viên chọn gói P2, 1 năm [01:04–01:22] (frame 004).

### 3.2. Đăng ký và thanh toán [01:14–02:16] (frame 004–005)
- Tạo tài khoản 123HOST; nhập tên miền (ví dụ "noti"), thời hạn 1 năm [01:14–01:32].
- Mã giảm giá **`N8NVN`** — theo giảng viên giảm **30%** cho mọi gói [01:32–01:51]. ⚠ Mã khuyến mãi có thể hết hạn.
- Test/học thì chọn gói thấp, phát sinh nhu cầu thì nâng cấp [01:51–02:04]. Thanh toán xong: "Đặt hàng thành công!" kèm mã số đơn hàng [02:10–02:16].

### 3.3. Cài đặt tự động và đăng nhập [02:16–03:53] (frame 007–012)
- **Quản lý dịch vụ** → Dashboard có tab **VPS N8N NVMe** → vào dịch vụ [02:16–02:40].
- Trang dịch vụ hiển thị **"Đang Cài Đặt N8N"** với tiến trình và log cài đặt (frame 009) [02:40–02:57].
- Cài xong (frame 010): **Cấu hình N8N** — Tên miền, Trạng thái SSL, **URL truy cập**, **Webhook** (`https://<tên miền>/webhook/`), Phiên bản, **Thông tin đăng nhập** (Email, Mật khẩu), nút **"Truy cập vào N8N"**; menu Quản lý N8N (Thông tin chính, Đổi tên miền, Nâng cấp phiên bản, Thông tin cấu hình), Quản lý NocoDB, Thống kê, Quản lý máy chủ [02:57–03:13].
- Mở n8n → **Sign in** bằng email/mật khẩu → trang **Overview** ("Welcome … Create your first workflow") [03:13–03:38] (frame 011–012).

### 3.4. Phiên bản, NocoDB, tên miền [03:38–04:31] (frame 014–016)
- **Thay đổi phiên bản N8N** (frame 014): "Phiên bản hiện tại: v1.120.4 — HIỆN TẠI, MỚI NHẤT"; chọn bản khác (v1.120.3 — CŨ HƠN); ghi chú: "Quá trình thay đổi thường mất 2-5 phút; N8N sẽ tự động restart sau khi hoàn tất; Dữ liệu và workflows sẽ được bảo toàn (trong hầu hết trường hợp)" [03:38–03:53].
- **NocoDB** (frame 015): "Cấu Hình NocoDB", URL truy cập, Thông tin tài khoản xác thực, "Truy cập nhanh"; theo giảng viên cứ cài thêm, một số bài sẽ dùng kèm NocoDB [03:53–04:06].
- **Đổi tên miền N8N** (frame 016): hướng dẫn tạo **bản ghi A** trỏ về IP máy chủ, chờ DNS propagation, kiểm tra DNS [04:11–04:31].

## 4. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| "Cài n8n rất dễ" bằng VPS cài sẵn | n8n Docs "Choose how to use n8n": self-hosted **cần chuyên môn kỹ thuật** cho cài đặt/cấu hình, **bảo trì là trách nhiệm của bạn**; người không có chuyên môn được gợi ý dùng n8n Cloud | **Khớp hướng**: VPS cài sẵn giảm bước cài, nhưng cập nhật, bảo mật, sao lưu vẫn do người dùng/nhà cung cấp VPS chịu |
| Phiên bản trên màn hình v1.120.4 (11/2025); lựa chọn "N8N V2" | n8n đã có **2.x** và trang **v2.0 Breaking changes** | Bổ sung: "N8N V2" trên 123HOST là tên mẫu cài của nhà cung cấp [INFERENCE]; trước khi nâng lên n8n 2.x nên đọc breaking changes và sao lưu |
| Cài kèm NocoDB | NocoDB chuyển sang **Sustainable Use License** (fair-code) từ 29/01/2026 (xem [STTTv4 Bài 29](../../stttv4-automation-va-ai/notes/bai-29-dung-automation-nocode-ket-hop-voi-data-table.md)) | Bổ sung giấy phép; tự host dùng nội bộ được |
| Mã giảm giá, bảng giá 123HOST | — | Thông tin thương mại của nhà cung cấp tại thời điểm quay, không đối chiếu |

Nguồn: [n8n Docs — Choose how to use n8n](https://docs.n8n.io/choose-how-to-use-n8n); [n8n Docs — v2.0 Breaking changes](https://docs.n8n.io/changelog/v20-breaking-changes); [n8n Docs — Hosting](https://docs.n8n.io/hosting/).

## 5. Nội dung xác nhận hoặc bổ sung từ màn hình

- Bảng giá, các màn quản lý dịch vụ 123HOST (cài đặt, cấu hình N8N, đổi phiên bản, NocoDB, đổi tên miền) chỉ có trên màn hình.
- **Không chép:** tên miền/subdomain dịch vụ của giảng viên, IP máy chủ, email và mật khẩu đăng nhập n8n/NocoDB, mã số đơn hàng, hoá đơn, thông tin người quản lý tài khoản.
- Một số đoạn màn hình xanh trống (frame 006, 008, 013) — giảng viên tắt/bật quay.
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 6. Điểm đã xác minh / cần xem lại

- "nợ tấm nợ"/"N88N" = n8n; "NoCoreDB/NoCodeDB" = NocoDB; "123 hot/1, 2, 3 hot" = 123HOST; "quái cước" = gói cước; "tên miên" = tên miền; "Applet" ⚠ = update/upgrade; "Noity" = Noti.
- ⚠ Mức giảm 30% của mã `N8NVN` là lời giảng viên; frame 004 ở tab 1 năm hiện giá đã giảm theo kỳ hạn, không thấy rõ phần trừ của mã.
