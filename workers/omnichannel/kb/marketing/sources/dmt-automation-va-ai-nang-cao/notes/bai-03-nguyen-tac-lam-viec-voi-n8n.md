# Bài 03 — DMT: Nguyên tắc làm việc với n8n

> Nguồn: `videos/Bài 03 DMT – Nguyên tắc làm việc với n8n.mp4` (07:35). Transcript: `transcripts/bai-03.md`. Ảnh màn hình: `frames/bai-03/` (9 khung hình mindmap Lark).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **n8n**, **lấy tài liệu n8n làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 02](bai-02-gioi-thieu-ve-cong-cu-su-dung-trong-khoa-hoc.md) (vì sao chọn n8n); khoá cũ [STTTv4 Bài 25](../../stttv4-automation-va-ai/notes/bai-25-nguyen-tac-khi-dung-cac-node-co-ban.md) (nguyên tắc node cơ bản).

## 1. Tóm tắt

Bảy nguyên tắc giảng viên đúc kết sau "vài năm" dùng n8n, để công việc hiệu quả nhất so với thời gian bỏ ra [00:02–00:32, 07:20–07:29]:

1. **Hiểu rõ luồng làm việc** — đầu vào/đầu ra dữ liệu, logic workflow, phác thảo workflow [00:02–01:34].
2. **Sử dụng Trigger đúng cách** — đặt lịch, nhận dữ liệu từ API/hệ thống ngoài, trigger từ ứng dụng ngoài, app trigger [01:37–03:31].
3. **Tận dụng JavaScript trong Function Node** — node **Code** ("node mạnh nhất của n8n") [03:31–03:53].
4. **Sử dụng biến động** — lấy lại dữ liệu từ các node trước, giảm số node [03:55–04:36].
5. **Kết hợp API và Webhook** để mở rộng workflow [04:36–04:49].
6. **Quản lý lỗi** — Error Workflow ghi lỗi vào sheet / gửi về Telegram [04:49–05:59].
7. **Tối ưu hiệu suất** — giảm số node, tránh lặp quá nhiều vòng lặp; vẽ sơ đồ trước rồi dựng workflow [05:59–07:20].

## 2. Mindmap "Nguyên tắc làm việc với n8n" (frame 008–009, nguyên văn)

```mermaid
flowchart LR
  R["Nguyên tắc làm việc với n8n"] --> A["Hiểu rõ luồng làm việc"]
  A --> A1["đầu vào đầu ra dữ liệu"]
  A --> A2["logic workflow"]
  A --> A3["Phác thảo workflow"]
  R --> B["Sử dụng Trigger đúng cách"]
  B --> B1["Đặt lịch để workflow chạy"]
  B --> B2["Nhận dữ liệu trả về API hoặc hệ thống bên ngoài"]
  B --> B3["Trigger từ các ứng dụng bên ngoài"]
  B --> B4["App trigger"]
  R --> C["Tận dụng JavaScript trong Function Node để xử lý dữ liệu"]
  C --> C1["node code (node mạnh nhất của n8n)"]
  R --> D["Sử dụng biến động trong workflow để tối ưu hiệu suất"]
  D --> D1["lấy lại dữ liệu từ các node trước"]
  R --> E["Kết hợp API và Webhook để mở rộng workflow"]
  R --> F["Quản lý lỗi trong workflow"]
  F --> F1["Error Workflow (khi workflow lỗi -> ghi dữ liệu đó vào sheet/ gửi về telegram)"]
  R --> G["Tối ưu hiệu suất workflow"]
  G --> G1["giảm số lượng node chạy trong workflow"]
  G --> G2["Tránh lặp lại quá nhiều vòng lặp"]
```

## 3. Hiểu rõ luồng làm việc [00:02–01:34] (frame 001–003)

- Luồng làm việc: workflow đi từ đâu đến đâu, nhận dữ liệu thế nào, làm gì → nắm **đầu vào, đầu ra của dữ liệu** [00:16–00:46].
- **Logic workflow**: giảng viên hướng dẫn theo 3 mức — (1) làm được, (2) làm hiệu quả, (3) **tối giản và hiệu quả**; workflow "không phải càng dài càng rắc rối thì càng hiệu quả" — phải rút ngắn, tối ưu [00:46–01:17].
- **Phác thảo workflow**: vẽ từng bước "step by step" trước khi làm [01:19–01:34].

## 4. Sử dụng Trigger đúng cách [01:37–03:31] (frame 003–006)

- Chi tiết trigger sẽ học ở phần Node; ở đây chỉ nêu nguyên tắc [01:40–01:50].
- **Đặt lịch** cho workflow chạy [01:52–02:01].
- **Nhận dữ liệu trả về từ API hoặc hệ thống bên ngoài** [02:04–02:18].
- **Trigger từ các ứng dụng bên ngoài** — ví dụ dữ liệu từ đơn vị ship trả về; khi **dòng mới trong Google Sheets** được cập nhật thì gửi dữ liệu đến trigger → n8n nhận thay đổi và chạy workflow [02:18–02:55].
- **App trigger** — giảng viên "không biết giải thích thế nào": kích hoạt từ ứng dụng, dữ liệu từ ứng dụng trả về ⚠ (đoạn ASR vụn) [02:55–03:31].

## 5. Node Code, biến động, API/Webhook [03:31–04:49] (frame 006–007)

- Tận dụng **JavaScript** để xử lý dữ liệu bằng **node Code** — "node mạnh nhất" theo giảng viên; hướng dẫn ở phần sau [03:31–03:53].
- **Biến động**: lấy lại dữ liệu có sẵn từ các node trước thay vì thêm node xử lý → giảm số node [03:55–04:36].
- **Kết hợp API và Webhook** để mở rộng workflow — n8n "hỗ trợ rất mạnh" [04:36–04:49].

## 6. Quản lý lỗi [04:49–05:59] (frame 007)

- Workflow nào cũng có lúc lỗi → cần **control** lỗi: khi workflow lỗi thì hệ thống gửi tin báo "workflow này đang lỗi tại thời điểm này" để vào xem, điều chỉnh [04:53–05:15].
- Thường dùng node **Error Workflow**: khi workflow lỗi → **ghi dữ liệu lỗi vào sheet** hoặc **gửi về Telegram**, rồi dành thời gian phát hiện và xử lý lỗi [05:16–05:59].

## 7. Tối ưu hiệu suất [05:59–07:29] (frame 008–009)

- **Giảm số node** chạy trong workflow: cùng một chức năng, dùng tối thiểu node → workflow **nhẹ**, **chạy nhanh**, **ít lỗi** [06:04–06:41].
- **Tránh lặp lại quá nhiều vòng lặp** [06:43–07:11].
- Tốt nhất: vẽ các bước xử lý ra sơ đồ rồi từ đó xây workflow phù hợp [07:11–07:19].

## 8. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức n8n | Kết luận |
|---|---|---|
| "Function Node" để chạy JavaScript | "The Code node **replaces the Function and Function Item nodes** from n8n 0.198.0"; Code node chạy JavaScript hoặc Python | ⚠ **Lệch tên**: trên mindmap ghi "Function Node" (tên cũ); n8n hiện dùng node **Code** — chính giảng viên cũng chỉ node code |
| Quản lý lỗi bằng "node Error Workflow" ghi sheet/gửi Telegram | Error handling: đặt **error workflow** trong **Workflow Settings**; error workflow **phải bắt đầu bằng node Error Trigger**; chạy khi execution lỗi; dùng chung cho nhiều workflow | **Khớp** về ý; bổ sung: "Error Workflow" là **một workflow riêng** bắt đầu bằng **Error Trigger** và được gán trong Workflow Settings — không phải một node đặt trong workflow chính |
| Các loại trigger: lịch, API/hệ thống ngoài, ứng dụng ngoài (Google Sheets dòng mới), app trigger | n8n có Trigger nodes: Schedule Trigger, Webhook, các app trigger (ví dụ Google Sheets Trigger) | **Khớp** |
| "Biến động" lấy dữ liệu từ node trước | Data mapping: dùng expressions để tham chiếu dữ liệu từ node trước | **Khớp** (thuật ngữ chính thức: **expressions / data mapping**) |

Nguồn: [n8n docs — Code node](https://docs.n8n.io/code/code-node/); [n8n docs — Error handling](https://docs.n8n.io/flow-logic/error-handling/); [n8n docs — Error Trigger](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.errortrigger/); [n8n docs — Trigger nodes](https://docs.n8n.io/integrations/builtin/trigger-nodes/); [n8n docs — Data mapping](https://docs.n8n.io/data/data-mapping/).

## 9. Nội dung xác nhận hoặc bổ sung từ màn hình

- Mindmap (mục 2) được gõ dần trong bài; chép theo frame cuối.
- Không có thông tin nhạy cảm. Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 10. Điểm đã xác minh / cần xem lại

- ASR: "n tấm ngỏ/đào tấm nào/nào tâm nào/NLN" = n8n; "gục follow/cuộc follow/vô flow" = workflow; "trích gơ/trích gỡ" = trigger; "nốt" = node; "Error of flow" = Error Workflow; "tin tâm" ⚠ = tin nhắn; "tối hữu xuất" = tối ưu hiệu suất; "vòng lập" = vòng lặp.
- ⚠ [02:55–03:31] phần "App trigger" ASR vụn ("pool này là bệnh kỳ này") — giảng viên tự nói không biết giải thích.
