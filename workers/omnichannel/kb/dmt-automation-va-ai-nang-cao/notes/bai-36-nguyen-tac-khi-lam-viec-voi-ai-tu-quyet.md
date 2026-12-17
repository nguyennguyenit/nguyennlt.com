# Bài 36 — DMT: Nguyên tắc khi làm việc với AI (tự quyết)

> Nguồn: `videos/Bài 36 DMT – Nguyên tắc khi làm việc với AI (tự quyết).mp4` (04:12). Transcript: `transcripts/bai-36.md`. Ảnh màn hình: `frames/bai-36/` (3 khung hình: sơ đồ tư duy khoá học).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** bài là quan điểm/mindset; đối chiếu với khuyến nghị chính thức về **human-in-the-loop** của **OpenAI** và cơ chế duyệt của **n8n**. Lời giảng được ghi rõ là của giảng viên.
> Liên quan: [Bài 20](bai-20-su-dung-ai-de-lam-workflow-n8n-hieu-qua-hon.md) (dùng AI để làm workflow), [Bài 21](bai-21-cac-node-ve-ai-trong-n8n.md) (các node AI trong n8n), [Bài 16](bai-16-mindset-toi-uu-workflow.md) (mindset tối ưu workflow).

## 1. Tóm tắt

- Mở phần **AI và AI Automation**; trước khi build workflow, giảng viên nêu **Nguyên tắc làm việc với AI** gồm 2 ý: **tự quyết** (bài này) và **data** [00:03–00:39].
- Nguyên tắc (theo trường phái của giảng viên): **"không để AI tự quyết bất kì điều gì"** [00:30–00:39].
- Ví dụ bị gạch bỏ: **tự động tạo nội dung rồi đăng bài trực tiếp lên page**; **tự động tạo bài viết rồi đăng lên web** [00:54–01:30].
- Cách đúng: AI tạo nội dung → để ở **trạng thái chờ** → **nhân sự phụ trách duyệt** → mới public [01:38–02:19].
- Dùng AI **hỗ trợ xử lý công việc**: đồng ý; **trao quyền tự quyết**: không [03:58–04:06].

```mermaid
flowchart LR
  AI["AI tạo nội dung"] --> WAIT["Trạng thái chờ"]
  WAIT --> HUMAN{"Nhân sự phụ trách duyệt"}
  HUMAN -->|"đạt"| PUB["Public lên page / web / YouTube"]
  HUMAN -->|"không đạt"| FIX["Sửa / bỏ"]
  AI -.->|"✗ không làm: tự đăng thẳng"| PUB
```

## 2. Sơ đồ tư duy [00:04–04:10] (frame 001–003)

Nhánh **AI và AI Automation** (nguyên văn):
- **Nguyên tắc làm việc với AI**
  - **tự quyết** → "không để AI tự quyết bất kì điều gì" → ~~"Tự động tạo nội dung rồi đăng bài trực tiếp lên page"~~, ~~"Tự động tạo bài viết rồi đăng lên web"~~ (gạch ngang = không làm)
  - **data** (bài sau)
- **Build workflow**

Các nhánh khác: Automation nocode/lowcode cơ bản (116), Chatbot cơ bản (62), Chatbot và automation nâng cao (ứng dụng thực tế) — đã gạch; Dataset Meta áp dụng Automation Nocode; Tự động tìm insight trong đoạn hội thoại với khách hàng áp dụng Automation Nocode áp dụng AI; Nội dung đã có sẵn (2).

## 3. Lý do không cho AI tự quyết [00:39–03:55]

- Khoá học focus **digital marketing cho doanh nghiệp**, phần lớn học viên làm **e-commerce** → không chạy theo trào lưu "phô mô" trên thị trường [00:39–01:00].
- Mọi nội dung đưa lên kênh khách hàng nhìn thấy (fanpage, website, YouTube, social) **phải được kiểm duyệt**; không giao toàn quyền cho AI [01:38–02:01].
- "Sai một li đi một dặm" — sai một lần là "chết luôn" [02:19–02:24].
- Phân biệt 2 level (theo giảng viên) [02:26–02:55]:
  - **AI automation**: ứng dụng AI vào tự động hoá — mức doanh nghiệp e-com hiện đang làm.
  - **"AI engine"**: trao toàn quyền, AI tự quyết và control mọi thứ — doanh nghiệp e-com "chưa đạt đến trình đấy".
- Rủi ro: lúc testing chạy trơn tru, nhưng "một ngày đẹp trời" AI tạo nội dung có vấn đề, đăng lên là "có sập cả doanh nghiệp" [03:12–03:30].
- AI **không tự kiểm duyệt được** nội dung; ở Việt Nam có nhiều **rào cản, vùng cấm** — dù xác suất nhỏ (~1%) vẫn có cơ sở xảy ra [03:30–03:47].
- Kết luận: "tự quyết hiện tại là tạch luôn" [03:47–03:53].

## 4. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Nội dung AI phải được người duyệt trước khi public | OpenAI Safety best practices — Human in the loop (HITL): "Wherever possible, we recommend having a human review outputs before they are used in practice. This is especially critical in high-stakes domains" | **Khớp** |
| AI để ở trạng thái chờ, nhân sự duyệt rồi mới đăng | n8n Human-in-the-loop for tools: "the workflow pauses and sends an approval request through your configured channel (such as Slack, Telegram, or the n8n Chat interface)"; **Approve** → tool chạy, **Deny** → huỷ | **Khớp**; **bổ sung**: n8n có sẵn cơ chế duyệt cho AI Agent tool; node Wait cũng dùng để tạm dừng workflow [INFERENCE: cách triển khai] |
| Người duyệt cần đủ thông tin để kiểm tra | OpenAI HITL: "Humans should be aware of the limitations of the system, and have access to any information needed to verify the outputs" | **Bổ sung** — bài không nói |
| "Không để AI tự quyết **bất kì điều gì**" | OpenAI dùng "Wherever possible" — khuyến nghị, không cấm tuyệt đối | Lập trường của giảng viên **chặt hơn** khuyến nghị chính thức |
| Phân loại "AI automation" vs "AI engine" | — | Thuật ngữ riêng của giảng viên; không có định nghĩa chính thức |

Nguồn: [OpenAI — Safety best practices](https://developers.openai.com/api/docs/guides/safety-best-practices); [n8n — Human-in-the-loop for tools](https://docs.n8n.io/build/integrate-ai/ai-examples/human-in-the-loop-for-tools/); [n8n — Wait node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.wait/).

## 5. Nội dung xác nhận hoặc bổ sung từ màn hình

- Cấu trúc nhánh "AI và AI Automation" và hai ví dụ bị gạch chỉ có trên sơ đồ tư duy.
- Không có thông tin nhạy cảm trên màn hình. Popup thông báo nhỏ ở góc dưới phải (frame 002) — bỏ qua.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 6. Điểm đã xác minh / cần xem lại

- ASR: "phô mô" = FOMO; "tỉnh đáo" = tỉnh táo; "hẹ lụy" = hệ luỵ; "kiểm dật" = kiểm duyệt; "trách lại" = check lại; "sai một đi đi một dặm" = sai một li đi một dặm.
- Bài 35 không có video (bài dạng văn bản): xem [Bài 35](bai-35-day-cac-don-hang-cu-len-dataset-dung-smax-ai.md).
- ⚠ Phần "data" của nguyên tắc làm việc với AI chưa có trong video này.
