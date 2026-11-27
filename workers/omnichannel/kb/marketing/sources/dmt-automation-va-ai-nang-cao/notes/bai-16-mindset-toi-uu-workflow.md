# Bài 16 — DMT: Mindset tối ưu workflow

> Nguồn: `videos/Bài 16 DMT – Mindset tối ưu workflow.mp4` (08:06). Transcript: `transcripts/bai-16.md`. Ảnh màn hình: `frames/bai-16/` (17 khung hình: mindmap, canvas n8n self-host).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **n8n**, **lấy tài liệu n8n làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 03](bai-03-nguyen-tac-lam-viec-voi-n8n.md) (nguyên tắc), [Bài 07](bai-07-co-che-lay-du-lieu-cua-node.md) (lấy dữ liệu node trước), [Bài 14](bai-14-workflow-la-gi.md) (workflow ví dụ), [Bài 15](bai-15-quan-tri-workflow-bi-loi.md) (error workflow).

## 1. Tóm tắt

Tám nguyên tắc tối ưu workflow — theo giảng viên là **kinh nghiệm cá nhân** (~7–8 năm làm Make, n8n, chatbot) [00:02–00:18, 07:27–07:52]:

1. **Hiểu rõ mục tiêu workflow trước khi xây dựng** — hoạch định trước node, dữ liệu, gửi đâu, lưu đâu [00:18–00:49].
2. **Thiết kế workflow đơn giản, dễ bảo trì** — "chạy được và bảo trì được là 2 vấn đề khác nhau"; dùng **sticky note** chú thích từng cụm và mô tả workflow [00:49–03:51].
3. **Dùng ít nodes nhất có thể nhưng đảm bảo logic tối ưu**.
4. **Tránh vòng lặp không cần thiết, dùng batch processing** (Loop) [03:51–04:12].
5. **Tận dụng biến động** (`$json`, `$node`, `$items()`) — cách lấy dữ liệu node trước [04:12–04:35].
6. **Ưu tiên Webhook/API thay vì đặt thời gian chạy** — Schedule chỉ hợp với việc cố định (gửi lịch/việc trong ngày lúc 8h sáng), không nên dùng để cào dữ liệu định kỳ [04:35–05:48].
7. **Thêm Error Handling** để tránh workflow bị gián đoạn — kèm cài đặt **Settings** của từng node (Always Output Data, Retry On Fail, On Error) [05:48–07:15].
8. **Kiểm tra workflow trước khi chạy chính thức** [05:55–06:00].

## 2. Mindmap nhánh Workflow (frame 003, nguyên văn)

```mermaid
flowchart LR
  W["Workflow"] --> W1["Workflow là gì - ví dụ workflow"]
  W --> W2["Quản trị workflow bị lỗi"]
  W2 --> W21["Setup workflow để nhận báo lỗi -> gửi lỗi cho admin -> vào check -> xử lý"]
  W --> W3["Mindset tối ưu workflow"]
  W3 --> M1["Hiểu rõ mục tiêu workflow trước khi xây dựng"]
  W3 --> M2["Thiết kế workflow đơn giản, dễ bảo trì"]
  W3 --> M3["Dùng ít nodes nhất có thể nhưng đảm bảo logic tối ưu"]
  W3 --> M4["Tránh vòng lặp không cần thiết, dùng batch processing"]
  W3 --> M5["Tận dụng biến động ($json, $node, $items()) để xử lý dữ liệu nhanh hơn"]
  W3 --> M6["Ưu tiên Webhook/API thay vì đặt thời gian chạy để tối ưu hiệu suất"]
  W3 --> M7["Thêm Error Handling để tránh workflow bị gián đoạn"]
  W3 --> M8["Kiểm tra workflow trước khi chạy chính thức"]
```

## 3. Hiểu rõ mục tiêu [00:18–00:49] (frame 002)

- Ví dụ workflow báo lỗi (Error Trigger → Edit Fields → Google Sheets, từ Bài 15): ngay từ đầu phải xác định gồm những node gì, xử lý gì, gửi đến đâu, lưu trữ ở đâu — "hoạch định ngay trong đầu" [00:24–00:49].

## 4. Đơn giản, dễ bảo trì + chú thích [00:49–03:51] (frame 004–006)

- "Càng dễ, càng clean càng tốt", "đừng làm màu mè hoa lá cành"; càng nhiều node càng khó bảo trì [00:49–01:05].
- Làm một mình thì không sao, làm trong team/tổ chức thì người khác đọc workflow "hết hơi" → phải rõ ràng [01:13–01:29].
- Cách giảng viên hay làm: thêm **sticky note** (nút **+** → note, hoặc phím **Shift+S**) để chú thích từng cụm node (frame 004, nguyên văn): **"Nhận dữ liệu bắt về qua API của XXX"** (Webhook), **"So sánh điều kiện"** (If, If1), **"Gửi mail thông báo"** (Gmail, Gmail1) [01:30–02:44].
- Thêm sticky **"Mô tả workflow"**: "Dùng để làm gì", "Dữ liệu nhận về như thế nào", "Ai làm người làm" — để sau này bảo trì, truy lỗi biết workflow làm gì [03:07–03:51].

## 5. Vòng lặp, biến động [03:51–04:35] (frame 005–008)

- Tránh vòng lặp không cần thiết; khi nhiều dữ liệu thì dùng node lặp (**Loop Over Items** → Replace Me trên canvas, frame 007) — hướng dẫn chi tiết ở phần thực tế sau [03:51–04:12].
- Tận dụng **biến động**: mở bảng gợi ý biểu thức để lấy dữ liệu node trước (frame 008: danh sách `$json`, `$now`, `$if()`, `$ifEmpty()`, `$('If')`, `$('If1')`, `$('Webhook')`…; ô To `{{ }}`; Message `Xin chào: {{ $('Webhook').item.json.body.name }}`…) [04:12–04:35].

## 6. Webhook/API thay vì Schedule [04:35–05:48] (frame 009–011)

- Workflow bắt đầu bằng **Webhook**: hệ thống ngoài bắn dữ liệu vào thì workflow mới chạy → **chủ động** [04:43–04:53].
- **Schedule Trigger** (bị động): đặt lịch ~5 phút cào dữ liệu một lần → lâu dài **quá tải**, hoạt động nặng; nên dùng API bắn về [04:53–05:18].
- Schedule vẫn hợp với việc **cố định**: ví dụ 8 giờ sáng gửi danh sách việc cần làm, cuộc hẹn trong ngày [05:18–05:39]. Cào dữ liệu định kỳ thì "hơi tối kiến", webhook vẫn tốt nhất [05:39–05:48].

## 7. Error Handling + node Settings [05:48–07:15] (frame 013–016)

- Error handling như đã hướng dẫn ở Bài 15; kiểm tra trước khi chạy là bắt buộc [05:48–06:00].
- Mỗi node có tab **Settings** (frame 014, node Gmail, nguyên văn): **Always Output Data**, **Execute Once**, **Retry On Fail**, **On Error** (đang chọn "Continue"), **Notes**, **Display Note in Flow?**, "Gmail node version 2.1 (Latest)" [06:06–06:40].
- Dropdown **On Error** (frame 015, node If1): **Stop Workflow** — "Halt execution and fail workflow"; **Continue** — "Pass error message as item in regular output"; **Continue (using error output)** — "Pass item to an extra 'error' output" [06:40–06:53].
- Theo giảng viên: Stop Workflow = dừng không chạy nữa; Continue = vẫn chạy; Continue (using error output) = "báo một workflow lỗi ở đây" [06:40–06:53].
- Theo giảng viên: workflow báo lỗi "cực kỳ quan trọng" — ai làm bài bản hoặc xây hệ thống tự động hoá cho doanh nghiệp nên có [06:57–07:15].

## 8. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức n8n | Kết luận |
|---|---|---|
| Node Settings: Always Output Data, Execute Once, Retry On Fail | "Always Output Data: The node returns an empty item even if the node returns no data… **Be careful setting this on IF nodes, as it could cause an infinite loop**"; "Execute Once: executes once, with data from the first item"; "Retry On Fail: When an execution fails, the node reruns until it succeeds" | **Khớp**; bổ sung cảnh báo Always Output Data trên IF có thể gây vòng lặp vô hạn (video không nói) |
| On Error: Stop / Continue / Continue (using error output) | "Stop Workflow: Halts the entire workflow…"; "Continue: Proceeds to the next node despite the error, **using the last valid data**"; "Continue (using error output): …passing error information to the next node" | **Khớp**; bổ sung: "Continue (using error output)" tạo **nhánh error riêng** để xử lý, không phải "báo một workflow lỗi" — dùng nhánh đó để gửi báo lỗi |
| Chú thích bằng sticky note | Sticky notes dùng để ghi chú/mô tả trong workflow | **Khớp** |
| Batch processing bằng node lặp | **Loop Over Items (Split in Batches)**; trang Looping giải thích n8n tự xử lý từng item, chỉ cần node lặp trong một số trường hợp | **Khớp**; bổ sung: phần lớn node đã tự chạy cho mọi item nên thường **không cần** vòng lặp [INFERENCE từ trang Looping] |
| `$node`, `$items()` là biến động | Tài liệu hiện hành hướng dẫn `$('<node>')`… để lấy output node khác | ⚠ **Chưa xác minh**: `$node`/`$items()` là cú pháp cũ; nên dùng `$('<tên node>')` như Bài 07 [INFERENCE] |
| Ưu tiên Webhook thay vì Schedule cào dữ liệu | — | Lời khuyên vận hành của giảng viên; hợp lý (giảm số lần chạy vô ích) [INFERENCE] |

Nguồn: [n8n docs — Nodes (node settings)](https://docs.n8n.io/workflows/components/nodes/); [n8n docs — Sticky notes](https://docs.n8n.io/workflows/components/sticky-notes/); [n8n docs — Looping](https://docs.n8n.io/flow-logic/looping/); [n8n docs — Loop Over Items](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.splitinbatches/); [n8n docs — Output of other nodes](https://docs.n8n.io/code/builtin/output-other-nodes/).

## 9. Nội dung xác nhận hoặc bổ sung từ màn hình

- Mindmap, sticky note, tab Settings và dropdown On Error chỉ có trên màn hình.
- **Không chép:** tên miền instance (hiện trong thumbnail trình duyệt), tên workspace, nội dung mẫu mail có số liệu đơn hàng.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 10. Điểm đã xác minh / cần xem lại

- ASR: "lục follow/cuộc follow/kẹo của fellow" = workflow; "S-Node/Shift-Node" = Shift+S (sticky note) ⚠; "lốp" = loop; "webhub" = webhook; "tối kiến" ⚠ = (ý: không tối ưu); "đạp đờ" ⚠; "Mac" = Make; "InstaVita/Vita" ⚠ = (có lẽ tên công cụ/nền tảng khác).
- ⚠ Mindmap ghi 8 mục; giảng viên không giảng riêng mục "Dùng ít nodes nhất…" (đã nói ở Bài 03).
- ⚠ Phím tắt sticky note: transcript "S-Node hoặc Shift-Node" — chưa đối chiếu được trên màn hình.
