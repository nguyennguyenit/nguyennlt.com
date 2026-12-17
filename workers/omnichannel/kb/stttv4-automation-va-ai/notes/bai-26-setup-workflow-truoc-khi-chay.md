# Bài 26 — STTTv4: Setup workflow trước khi chạy

> Nguồn: `videos/Bài 26 STTTv4 – Setup workflow trước khi chạy.mp4` (02:40). Transcript: `transcripts/bai-26.md`. Ảnh màn hình: `frames/bai-26/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của công cụ (n8n, Zalo OA/ZNS, Meta), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 24 — Các node hay dùng](bai-24-cac-node-hay-dung-trong-automation.md), [Bài 25 — Nguyên tắc khi dùng các node cơ bản](bai-25-nguyen-tac-khi-dung-cac-node-co-ban.md).

## 1. Tóm tắt

- Trước khi dựng workflow, vào **⋯ (góc trên phải) → Settings** để cài **Workflow settings** [00:03–00:18].
- Theo giảng viên: **Timeout** để khoảng **1 phút**; workflow nặng thì tăng lên **2–5 phút**; đừng đẩy cao hơn để chạy ổn định [00:18–01:01].
- **Error Workflow**: chọn workflow khác để báo khi workflow này lỗi — giảng viên nói "không cần quan tâm lắm" [01:01–01:26].
- **Timezone**: mặc định **(GMT+07:00) Bangkok** vì host/server ở Việt Nam [01:26–01:41].
- Workflow nặng (dữ liệu nặng) thì tăng thời gian timeout để tránh lỗi [02:09–02:25].

## 2. Workflow settings (frame 002, chép nguyên văn)

Hộp thoại **"Workflow settings for My workflow 55"** (menu ⋯: Duplicate, Download, Import from URL…, Import from File…, Settings, Delete — frame 001):

| Mục | Giá trị trên màn hình |
|---|---|
| Execution Order | v1 (recommended) |
| Error Workflow | - No Workflow - |
| Timezone | Default - (GMT+07:00) Bangkok |
| Save failed production executions | Default - Save |
| Save successful production executions | Default - Save |
| Save manual executions | Save |
| Save execution progress | Default - Do not save |
| Timeout Workflow | (bật) |
| Timeout After | 0 hours · 5 minutes · 0 seconds |

```mermaid
flowchart LR
  W["Tạo workflow mới"] --> S["⋯ → Settings"]
  S --> T["Timeout Workflow: bật, 1-5 phút"]
  S --> E["Error Workflow: workflow báo lỗi (tuỳ chọn)"]
  S --> Z["Timezone: GMT+07:00 Bangkok"]
  T --> R["Save → bắt đầu dựng node"]
```

## 3. Lời giảng [00:03–02:25]

- Tạo workflow (demo có node **Webhook**) → **⋯ → Settings** [00:03–00:18].
- **Timeout**: "hết hạn trong khoảng 1 phút"; nặng thì 2 hoặc 5 phút; trong quá trình hoạt động, để ổn định thì **không đẩy cao**, thường **1–5 phút** là ok [00:18–01:01]. Màn hình đặt **5 phút** (frame 002).
- **Error Workflow**: nếu workflow lỗi thì báo sang một workflow khác; giảng viên cho là không cần quan tâm lắm [01:01–01:26].
- **Timezone**: chọn múi giờ cho workflow; mặc định +7 Bangkok vì host/server ở Việt Nam [01:26–01:41].
- Các mục lưu execution là mặc định khi gặp lỗi/vấn đề; thường chỉnh **Timeout** là chính [01:41–02:09].
- Tạo workflow nào cũng vào Settings bật timeout để hoạt động ổn định; workflow/dữ liệu nặng thì tăng thời gian [02:09–02:25].

## 4. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức (n8n Docs) | Kết luận |
|---|---|---|
| Timeout "hết hạn trong khoảng 1 phút" như mặc định | **Timeout Workflow**: tuỳ chọn có/không huỷ execution sau một khoảng thời gian; bật mới hiện **Timeout After**. Self-host: `EXECUTIONS_TIMEOUT` mặc định **-1 (tắt)**; `EXECUTIONS_TIMEOUT_MAX` mặc định **3600 giây** là mức tối đa đặt cho từng workflow; n8n Cloud có mức tối đa theo gói | Mặc định n8n **không có timeout**; 1 phút là giá trị giảng viên/host của giảng viên đặt. Timeout là **soft timeout** (có hiệu lực sau khi node hiện tại chạy xong) |
| Error Workflow "không cần quan tâm lắm" | **Error Workflow**: chọn workflow sẽ chạy khi workflow hiện tại lỗi (xem trang error workflows) | Đúng chức năng; với workflow chạy thật (gửi ZNS, đẩy dataset) nên đặt error workflow để **được báo khi lỗi** — đây là khuyến nghị, không phải bắt buộc |
| Timezone mặc định +7 vì server ở VN | Timezone quan trọng với **Schedule Trigger**; nếu **không cấu hình** múi giờ workflow hoặc instance, n8n mặc định **EDT (New York)**; self-host đặt bằng biến môi trường | GMT+7 là mặc định **của instance giảng viên đã cấu hình**, không phải mặc định n8n — tự host phải đặt timezone, nếu không Schedule chạy lệch giờ |
| Các mục Save … executions | Save failed/successful production executions: lưu execution của workflow đã publish; Save manual executions: lưu lần chạy thủ công trong editor; Save execution progress: lưu dữ liệu từng node | Bổ sung giải thích; video để mặc định |

Nguồn: [n8n Docs — Workflow settings](https://docs.n8n.io/workflows/settings); [n8n Docs — Configure workflow timeouts](https://docs.n8n.io/hosting/configuration/configuration-examples/execution-timeout); [n8n Docs — Executions environment variables](https://docs.n8n.io/hosting/configuration/environment-variables/executions).

## 5. Nội dung xác nhận hoặc bổ sung từ màn hình

- Menu ⋯ và hộp thoại Workflow settings (mục 2) — chỉ có trên màn hình; ID workflow trong tiêu đề không chép.
- Bên phải là mind map "Khóa học n8n cơ bản" (nhánh Nguyên tắc khi dùng, Mẹo khi dùng n8n (8), Một số workflow hay dùng).
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 6. Điểm đã xác minh / cần xem lại

- "tham out" = timeout; "follow" = workflow; "hot" = host; "nốt Workflow" = node/workflow.
- "Về phần hold" [00:49] ⚠ — có thể là "host".
- ⚠ [00:41–00:49] câu về thời gian chờ bị cắt, không rõ.
