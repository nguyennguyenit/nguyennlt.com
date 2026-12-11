# Bài 04 — STTTv4.5: Hướng dẫn cài đặt Meta Dataset Noti (nâng cao) để đẩy dữ liệu

> Nguồn: `videos/Bài 04 STTTv4.5 – Hướng dẫn cài đặt Meta Dataset Noti (nâng cao) để đẩy dữ liệu.mp4` (01:54). Transcript: `transcripts/bai-04.md`. Ảnh màn hình: `frames/bai-04/` + frame lấy thêm tại 00:42, 00:55, 01:22.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức (n8n Community nodes), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 02](bai-02-noi-dung-khoa-hoc.md) (mindmap có link npm), [Bài 03](bai-03-huong-dan-cai-dat-phan-mem-automation-nocode.md) (cài n8n self-host).

## 1. Tóm tắt

- Cài **community node "Meta Dataset - noti.vn"** vào n8n self-host để đẩy dữ liệu lên dataset [00:03–00:23].
- Lấy tên package từ link npm `https://www.npmjs.com/package/n8n-nodes-meta-dataset-noti-vn` (mindmap Bài 02; link cài để phía trên video) [00:23–00:35].
- n8n → **Settings → Community nodes → Install** → dán `n8n-nodes-meta-dataset-noti-vn` → xác nhận → **Install** [00:35–01:05].
- Cài xong: tạo workflow, tìm "Meta" → node **Meta Dataset - noti.vn** (action `sendEvent`) xuất hiện [01:05–01:24].
- Bài sau: lấy **credential/key** riêng cho mỗi tài khoản học viên [01:25–01:36].
- Đối chiếu n8n: cài community node từ npm là cài **mã chưa kiểm duyệt**, có quyền truy cập toàn bộ máy chủ và dữ liệu workflow — chỉ Owner/Admin cài được, chỉ có trên bản self-host.

## 2. Sơ đồ

```mermaid
flowchart LR
  A["npm: n8n-nodes-meta-dataset-noti-vn"] -->|"copy tên package"| B["n8n Settings → Community nodes"]
  B --> C["Install a community node: npm Package Name"]
  C -->|"tick I understand the risks… → Install"| D["Node Meta Dataset - noti.vn (sendEvent)"]
  D --> E["Bài sau: tạo credential/key riêng"]
```

## 3. Các bước [00:23–01:24]

1. Mở link cài (mindmap Bài 02, frame 001): `https://www.npmjs.com/package/n8n-nodes-meta-dataset-noti-vn` → copy tên package [00:23–00:35].
2. Vào n8n (bản self-host ở Bài 03) → **Settings**; trang "Usage and plan" ghi "You're on the Community Edition", "Version 1.120.4" (frame 00:42) [00:37–00:44].
3. Menu **Community nodes** → **Install a community node**; hộp thoại **"Install community nodes"** (frame 00:55):
   - "Find community nodes to add on the npm public registry." (nút **Browse**)
   - **npm Package Name**: `n8n-nodes-meta-dataset-noti-vn`
   - Tick: **"I understand the risks of installing unverified code from a public source"**
   - **Install** → đợi cài [00:44–01:01].
4. Báo cài xong → quay lại tạo workflow → gõ "Meta" → node **Meta Dataset - noti.vn**, action **sendEvent**, nối sau trigger **When clicking 'Execute workflow'** (frame 002, 01:22) [01:01–01:24]. Biểu tượng cảnh báo đỏ trên node do chưa có credential.

## 4. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức n8n | Kết luận |
|---|---|---|
| Settings → Community nodes → Install → nhập tên npm → Install | n8n "GUI installation": **Settings > Community Nodes > Install**, nhập npm package name (có thể kèm phiên bản `@x.y`), tick "I understand the risks…", **Install**; chỉ **Owner/Admin** cài được | **Khớp** |
| Dùng n8n self-host | "Installing from npm only available on self-hosted instances" — node chưa kiểm duyệt không dùng được trên n8n Cloud | **Khớp** (lý do khoá yêu cầu self-host) |
| Cài node của bên thứ ba (Noti) | n8n "Risks": community node có **toàn quyền truy cập máy chạy n8n**, truy cập **dữ liệu workflow**, có thể có **breaking changes** khi nâng cấp; báo node xấu tới security@n8n.io; có thể tắt bằng `N8N_COMMUNITY_PACKAGES_ENABLED=false` | **Bổ sung rủi ro** (giảng viên không nhắc): chỉ cài node từ nguồn tin cậy, cẩn trọng khi update. Package npm: license MIT, maintainer là tài khoản của giảng viên (kiểm tra registry 25/10/2026, bản mới nhất `0.0.3`) |

Nguồn: [n8n — Community nodes installation and management](https://docs.n8n.io/integrations/community-nodes/installation-and-management); [n8n — GUI installation](https://docs.n8n.io/integrations/community-nodes/installation-and-management/gui-installation); [n8n — Community node risks](https://docs.n8n.io/integrations/community-nodes/risks); [npm — n8n-nodes-meta-dataset-noti-vn](https://www.npmjs.com/package/n8n-nodes-meta-dataset-noti-vn).

## 5. Nội dung xác nhận hoặc bổ sung từ màn hình

- Hộp thoại Install community nodes, trang Usage and plan, node "Meta Dataset - noti.vn" chỉ có trên màn hình.
- **Không chép:** tên miền instance n8n của giảng viên trên thanh địa chỉ.
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 6. Điểm đã xác minh / cần xem lại

- "làn tấm đầu/đặt tấm n/tấm nờ" = n8n; "nốt" = node; "tùy chẳng về" ⚠ = tuỳ chỉnh/vừa cài; "Crianso" = credential; "kia" = key; "đăng ký khoa học" = đăng ký khoá học.
