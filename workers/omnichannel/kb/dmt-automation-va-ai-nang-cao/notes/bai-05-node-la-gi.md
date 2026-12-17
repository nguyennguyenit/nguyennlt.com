# Bài 05 — DMT: Node là gì

> Nguồn: `videos/Bài 05 DMT – Node là gì.mp4` (02:55). Transcript: `transcripts/bai-05.md`. Ảnh màn hình: `frames/bai-05/` (7 khung hình: canvas n8n Cloud).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **n8n**, **lấy tài liệu n8n làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 03](bai-03-nguyen-tac-lam-viec-voi-n8n.md), [Bài 04](bai-04-cai-dat-de-chuan-bi-hoc-ve-n8n.md) (tài khoản n8n Cloud dùng trong demo).

## 1. Tóm tắt

- Theo giảng viên: **node là thành phần nhỏ nhất cấu tạo nên một workflow**; một workflow gồm nhiều node [01:12–01:50].
- Demo: tạo workflow mới, bấm **+** → chọn trigger, rồi thêm các node app/AI/data — mỗi "cục" hiện ra trên canvas là **một node** [00:02–01:12].
- Các nhóm node hay dùng sẽ học: **Trigger, Data, Logic, kết nối (Integration), Utility** [02:14–02:34].
- Nhắc học viên phân biệt **node** với **flow** (workflow) [02:42–02:51].

```mermaid
flowchart LR
  T["When clicking 'Test workflow' (trigger)"] --> A["Action Network (attendance: create)"]
  A --> AI["AI Agent (Tools Agent)"]
  AI --> E["Edit Fields (manual)"]
  AI -.->|"Chat Model*"| CM["(chưa gắn)"]
  AI -.->|"Memory"| ME["(chưa gắn)"]
  AI -.->|"Tool"| TO["(chưa gắn)"]
```

## 2. Demo trên canvas [00:02–01:12] (frame 001–005)

- Vào tài khoản n8n (Cloud, banner "14 days left in your n8n trial", "0/1000 Executions") → tạo workflow **"My workflow"** → bấm **+** → danh sách trigger hiện ra → chọn trigger bắt đầu (**When clicking 'Test workflow'**) [00:02–00:38].
- Bấm **+** tiếp: bảng **"What happens next?"** (frame 003, nguyên văn): **Advanced AI** — "Build autonomous agents, summarize or search documents, etc."; **Action in an app** — "Do something in an app or service like Google Sheets, Telegram or Notion"; **Data transformation** — "Manipulate, filter or convert data"; **Flow** — "Branch, merge or loop the flow, etc."; **Core** — "Run code, make HTTP requests, set webhooks, etc."; **Human in the loop** — "Wait for approval or human input before continuing"; **Add another trigger** — "Triggers start your workflow. Workflows can have multiple triggers." [00:39–00:58].
- Thêm node app (**Action Network**, "attendance: create"), node **AI Agent** ("Tools Agent", các cổng Chat Model*, Memory, Tool), node **Edit Fields** ("manual", node set/data) — "mỗi một cái hiện ra là một cái node" [00:49–01:12]. Hai node đầu có dấu ⚠ đỏ (chưa cấu hình).

## 3. Định nghĩa và phân loại [01:12–02:51] (frame 005–007)

- **Node là thành phần nhỏ nhất để cấu tạo lên một flow**; workflow ví dụ gồm 4 node (1, 2, 3, 4) — "workflow được cấu tạo lên từ nhiều node" [01:12–01:50].
- n8n có "rất rất nhiều" loại node — "trên trời dưới biển" [01:51–02:05].
- Node hay dùng chia thành: **Trigger**, **Data**, **Logic**, **kết nối**, **Utility**; sẽ hướng dẫn cách dùng từng nhóm ở các bài sau [02:14–02:34].

## 4. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức n8n | Kết luận |
|---|---|---|
| Node là thành phần nhỏ nhất cấu tạo workflow | "Nodes are the **key building blocks of a workflow**… individual components that you compose to create workflows. Nodes define when the workflow should run, allow you to fetch, send, and process data, can define flow control logic, and connect with external services." | **Khớp** |
| Nhóm node: Trigger, Data, Logic, kết nối, Utility | Tài liệu nêu chức năng node: định thời điểm chạy (trigger), lấy/gửi/xử lý dữ liệu, logic luồng, kết nối dịch vụ ngoài; bảng chọn node trong editor chia Advanced AI / Action in an app / Data transformation / Flow / Core / Human in the loop | **Khớp** về ý; tên nhóm của giảng viên là cách phân loại riêng, khác nhãn trong bảng chọn node |
| Workflow có thể nhiều trigger | Editor: "Triggers start your workflow. Workflows can have multiple triggers." | **Bổ sung** (chỉ có trên màn hình) |

Nguồn: [n8n docs — Nodes](https://docs.n8n.io/workflows/components/nodes/).

## 5. Nội dung xác nhận hoặc bổ sung từ màn hình

- Bảng "What happens next?" và các node trên canvas chỉ có trên màn hình.
- **Không chép:** tên tài khoản/workspace.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 6. Điểm đã xác minh / cần xem lại

- ASR: "nốt" = node; "tấm lời" = n8n; "cuộc follow/vụ follow/Nguồn flow" = workflow; "trị cờ" = trigger; "node set" = node Edit Fields (Set); "Unity" = Utility.
