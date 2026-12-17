# Bài 12 — DMT: Các node cơ bản hay dùng với n8n — Utility Nodes

> Nguồn: `videos/Bài 12 DMT – Các node cơ bản hay dùng với n8n – Utility Nodes.mp4` (02:40). Transcript: `transcripts/bai-12.md`. Ảnh màn hình: `frames/bai-12/` (8 khung hình: canvas n8n self-host, mindmap).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **n8n**, **lấy tài liệu n8n làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 08](bai-08-cac-node-co-ban-hay-dung-voi-n8n-trigger-nodes.md), [Bài 09](bai-09-cac-node-co-ban-hay-dung-voi-n8n-data-processing-nodes.md), [Bài 10](bai-10-cac-node-co-ban-hay-dung-voi-n8n-integration-nodes.md), [Bài 11](bai-11-cac-node-co-ban-hay-dung-voi-n8n-logic-nodes.md).

## 1. Tóm tắt

- Theo giảng viên: **chưa tìm thấy tài liệu chính thống** nào chia nhóm "node tiện ích" (Utility); đây là cách phân loại theo kinh nghiệm của ông [00:03–00:35].
- Utility nodes = các node "nhỏ nhỏ" như ghi log, **trích xuất nội dung**, xử lý **HTML**, convert data — "add-on", ít dùng [00:03–01:51].
- n8n tự chia node khá kỹ theo nhóm riêng (Action in an app, Data transformation, Flow, Core, Advanced AI); cách chia 5 nhóm của giảng viên chỉ để dễ hình dung — thực tế một workflow dùng tất cả các loại node [01:00–02:22].

## 2. Mindmap tổng hợp nhánh Node (frame 007–008, nguyên văn)

```mermaid
flowchart LR
  N["Node"] --> A["Node là gì"]
  N --> B["Liên kết ứng dụng với n8n: trang chủ (cloud) / selfhost"]
  N --> C["Cơ chế lấy dữ liệu của các node trong n8n"]
  N --> T["Trigger Nodes: App trigger / đặt lịch/thời gian / Webhook"]
  N --> D["Data Processing Nodes: Node Set / Node Code (JavaScript, python)"]
  N --> L["Logic Nodes: IF / Switch / Merge / Wait / stop"]
  N --> I["Integration Nodes: http request / SQL / kết nối ứng dụng"]
  N --> U["Utility Nodes: HTML"]
```

## 3. Nội dung [00:03–02:22] (frame 001–008)

- Utility theo giảng viên: các node để **ghi log**, **trích xuất**, các phần nhỏ — ví dụ **thẻ HTML**, trích xuất nội dung khác [00:03–00:35].
- Ví dụ: các node **convert data** — "thuộc dạng tiện ích, add-on vào" [00:43–00:59].
- Bảng **What happens next?** của n8n (frame 003) chia: **Action in an app**, **Data transformation**, **Flow**, **Core** ("Run code, make HTTP requests, set webhooks, etc."), **Advanced AI** (nhãn New), **Add another trigger** — "trong n8n nó chia khá là kỹ rồi"; cách chia của giảng viên "thuận theo cách mình làm thôi" [01:00–01:21].
- Node tiện ích thiên về **trích xuất nội dung**, ví dụ **xuất nội dung từ một đoạn HTML**; "không hay dùng lắm", học viên có thể không dùng [01:21–01:56].
- Phân nhóm chỉ để tổng hợp cho dễ; khi làm workflow thực tế sẽ "gộp tất cả" các loại node — giảng viên sẽ chỉ ở phần sau (Workflow) [01:59–02:22].
- Mindmap cuối (frame 007): nhánh **Utility Nodes → HTML**; các nhánh tiếp theo: **Workflow** (3), **Datatable** (3), **Sử dụng AI để làm n8n** (1), **Các node về AI trong n8n**, **Ví dụ workflow**.

## 4. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức n8n | Kết luận |
|---|---|---|
| Không có tài liệu chính thống chia nhóm "Utility Nodes" | Docs n8n liệt kê **Core nodes**; editor chia Action in an app / Data transformation / Flow / Core / Advanced AI / Human in the loop | **Khớp**: "Utility Nodes" là cách chia riêng của giảng viên (giảng viên tự nói rõ) |
| Node HTML để trích xuất nội dung từ HTML | HTML node: **Generate HTML template**; **Extract HTML content** ("Extract contents from an HTML-formatted source. The source can be in JSON or a binary file (`.html`)"); Convert to HTML Table | **Khớp**; bổ sung node HTML còn tạo template HTML và bảng HTML |
| "Convert data" là tiện ích | Node **Convert to File** (và Extract from File) chuyển đổi dữ liệu ↔ file | **Khớp** về ý |

Nguồn: [n8n docs — Core nodes](https://docs.n8n.io/integrations/builtin/core-nodes/); [n8n docs — HTML node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.html/); [n8n docs — Convert to File](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.converttofile/).

## 5. Nội dung xác nhận hoặc bổ sung từ màn hình

- Bảng chọn node và mindmap tổng hợp chỉ có trên màn hình.
- **Không chép:** tên workspace/tài khoản, tên miền instance.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 6. Điểm đã xác minh / cần xem lại

- ASR: "tiện x" = tiện ích (utility); "ghi lốc" = ghi log; "call" = Core; "tấm đo" = n8n; "gục follow" = workflow.
- ⚠ Video không demo node HTML hay node utility cụ thể nào.
- ⚠ Mindmap ghi "rẽ nhánh (nếu thì" — thiếu dấu ngoặc đóng trên màn hình.
