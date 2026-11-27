# Bài 37 — DMT: Nguyên tắc khi làm việc với AI (data)

> Nguồn: `videos/Bài 37 DMT – Nguyên tắc khi làm việc với AI (data).mp4` (03:57). Transcript: `transcripts/bai-37.md`. Ảnh màn hình: `frames/bai-37/` (1 khung hình: sơ đồ tư duy khoá học).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** bài là quan điểm/mindset; đối chiếu với hướng dẫn **Prompt engineering** và chính sách dữ liệu API của **OpenAI**. Lời giảng được ghi rõ là của giảng viên.
> Liên quan: [Bài 36](bai-36-nguyen-tac-khi-lam-viec-voi-ai-tu-quyet.md) (nguyên tắc 1: tự quyết), [Bài 20](bai-20-su-dung-ai-de-lam-workflow-n8n-hieu-qua-hon.md) (dùng AI để làm workflow n8n).

## 1. Tóm tắt

- Nguyên tắc thứ 2 khi làm việc với AI: **data** — "nạp dữ liệu cho AI" [00:02–00:26].
- Theo giảng viên: AI giỏi đến đâu cũng **không biết doanh nghiệp của bạn đang thế nào**; không có dữ liệu thì nội dung/plan/định hướng AI đưa ra không sát thực trạng [00:02–00:45].
- Dù dùng ChatGPT, Gemini, Claude hay công cụ khác, nên nạp **dữ liệu thực tế, không nhạy cảm** của doanh nghiệp để AI phân tích và gợi ý [01:03–01:28].
- **Coi trọng data hơn prompt**: có data thì prompt "không cần màu mè", càng đơn giản càng tốt, thêm chút ngữ cảnh là đủ; "đừng thần thánh hoá prompt" [02:01–03:03].
- Mục tiêu hai nguyên tắc (tự quyết + data): **làm chủ AI**, không phụ thuộc AI [03:23–03:43].

```mermaid
flowchart LR
  D["Dữ liệu thực tế, không nhạy cảm của doanh nghiệp"] --> AI["AI: ChatGPT / Gemini / Claude"]
  P["Prompt đơn giản + ngữ cảnh"] --> AI
  AI --> OUT["Phân tích, gợi ý sát thực trạng"]
  OUT --> H["Con người quyết định (Bài 36)"]
```

## 2. Sơ đồ tư duy (frame 001)

Nhánh **AI và AI Automation → Nguyên tắc làm việc với AI** (nguyên văn):
- **tự quyết** → "không để AI tự quyết bất kì điều gì" → ~~"Tự động tạo nội dung rồi đăng bài trực tiếp lên page"~~, ~~"Tự động tạo bài viết rồi đăng lên web"~~
- **data** → **"nạp dữ liệu cho AI"**
- **Build worklfow** (nguyên văn, lỗi chính tả trên màn hình)

## 3. Vì sao phải nạp data [00:02–01:53]

- AI không có thông tin gì về doanh nghiệp thì "làm sao nó focus được đúng với thực trạng doanh nghiệp" [00:31–00:43].
- Cái quan trọng nhất của AI hiện tại là **data**: AI phải đọc một lượng lớn dữ liệu để phân tích [00:45–00:56].
- Ví dụ của giảng viên: hai người **hiểu rõ nhau** thì gợi ý cho nhau sát thực tế; hai người không hiểu gì về nhau thì chỉ "chém gió" [01:28–01:51].

## 4. Data quan trọng hơn prompt [01:53–03:22]

- Theo giảng viên: nạp data lên thì data **đại diện cho doanh nghiệp**; prompt chỉ cần đặt câu hỏi, yêu cầu AI đưa ra gợi ý, rồi điều chỉnh "tôi muốn như nào" [02:01–02:25].
- "Đặt lên bàn cân thì mình coi trọng data hơn là prompt" [02:27–02:40].
- Học AI không cần quá quan tâm "phải viết prompt như thế nào" — góc nhìn thực tế của giảng viên sau khi "đốt khá nhiều tiền" dùng AI trong doanh nghiệp (training AI trả lời, phân tích vấn đề khách hàng…) [02:53–03:22].

## 5. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Nạp dữ liệu thực tế của doanh nghiệp để AI trả lời sát | OpenAI Prompt engineering: "include additional context information… To give the model access to proprietary data, or any other data outside the data set the model was trained on"; kỹ thuật này gọi là **retrieval-augmented generation (RAG)** | **Khớp** |
| Prompt chỉ cần câu hỏi + "một số ngữ cảnh" | OpenAI: thành phần **Context** — "Give the model any additional information it might need… like private/proprietary data" | **Khớp** |
| "Không cần quan tâm viết prompt như thế nào", "đừng thần thánh hoá prompt" | Cùng hướng dẫn OpenAI vẫn mô tả cấu trúc prompt (Identity, Instructions, Examples, Context) như các phần nên có | ⚠ **Lệch nhẹ**: tài liệu coi data/context là **một phần** của prompt tốt, không thay thế hoàn toàn chỉ dẫn rõ ràng |
| Chỉ nạp dữ liệu **không nhạy cảm** | OpenAI API: "data sent to the OpenAI API is not used to train or improve OpenAI models (unless you explicitly opt in…)" | **Bổ sung**: chính sách khác nhau giữa **API** và **ứng dụng chat** cá nhân; vẫn nên ẩn dữ liệu khách hàng (SĐT, tên…) [INFERENCE] — lời khuyên của giảng viên là an toàn |

Nguồn: [OpenAI — Prompt engineering](https://developers.openai.com/api/docs/guides/prompt-engineering); [OpenAI — Data controls in the OpenAI platform](https://developers.openai.com/api/docs/guides/your-data).

## 6. Nội dung xác nhận hoặc bổ sung từ màn hình

- Nhánh "data → nạp dữ liệu cho AI" chỉ có trên sơ đồ tư duy.
- Không có thông tin nhạy cảm trên màn hình.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 7. Điểm đã xác minh / cần xem lại

- ASR: "ChatsGPT" = ChatGPT; "Cloudy" = Claude; "lạp data" = nạp data; "prom" = prompt; "thần thành hoá" = thần thánh hoá; "bàn kênh" = bàn cân; "trí tạo" = trí tuệ nhân tạo; "một mớ hôn lộn / một lời đầu tập cầm" ⚠ = (khoảng) một lượng lớn dữ liệu.
- ⚠ Giảng viên không nói cụ thể dữ liệu nào là "nhạy cảm" hay cách nạp (file, RAG, datatable) — có thể ở phần Build workflow.
