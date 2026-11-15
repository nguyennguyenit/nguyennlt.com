# Bài 52 — STTTv4: Update – Hướng dẫn sử dụng bot GPT viết kịch bản Video Sales Letter

> Nguồn: `videos/Bài 52 STTTv4 – Update – Hướng dẫn sử dụng bot GPT viết kịch bản Video Sales Letter.mp4` (06:17). Transcript: `transcripts/bai-52.md`. Ảnh màn hình: `frames/bai-52/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức (OpenAI: GPTs, GPT Actions, Canvas; Luật Quảng cáo), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: dùng ChatGPT trong workflow [Bài 28](bai-28-su-dung-chat-gpt-de-lam-workflow-automation-hieu-qua-hon.md); Content AI [Bài 10](bai-10-zoom-content-ai.md), [Bài 11](bai-11-huong-dan-su-dung-template-content-ai.md).

## 1. Tóm tắt

- Bot GPT **"Trợ lý VSL"** (by giapducthang) trên ChatGPT viết **kịch bản Video Sales Letter (VSL)**; mở bằng link khoá cung cấp [00:02–00:20].
- Bước 1 — **xác thực OrderId** (mã đơn kích hoạt STTTv4 trên Noti Education); bot gọi hệ thống ngoài ("Đã nói chuyện với auto.webhook.vn") để kiểm tra [00:20–00:55].
- Bước 2 — cung cấp **tên sản phẩm, công dụng, tính năng nổi bật, giá bán, insight khách hàng, USP** càng chi tiết càng tốt [00:55–03:09].
- Bot trả kịch bản **9 phần** (Giới thiệu → Xác định vấn đề → Khuấy động → Giải pháp → USP → Chứng thực xã hội → Ưu đãi → CTA → Kết thúc); sửa từng phần bằng cách gõ số phần + yêu cầu [03:09–05:40].
- Theo giảng viên: VSL là video dài bán hàng trực tiếp; bot dựa trên **hơn 200 video VSL** doanh thu cao, thiên về **sản phẩm vật lý** [01:02–01:46].
- ⚠ Kịch bản mẫu có **số liệu và "chuyên gia/khách hàng" do AI tạo** — phải kiểm chứng/thay bằng dữ liệu thật trước khi dùng quảng cáo.

## 2. Sơ đồ quy trình (theo hướng dẫn của bot, frame 001–003)

```mermaid
flowchart LR
  A["Mở Trợ lý VSL"] --> B["Gửi OrderId"]
  B -->|"GPT Action gọi auto.webhook.vn"| C{"OrderId hợp lệ?"}
  C -->|"không"| X["Từ chối dịch vụ"]
  C -->|"có"| D["Cung cấp thông tin sản phẩm"]
  D --> E["Kịch bản VSL 9 phần"]
  E -->|"gõ số phần + yêu cầu sửa"| F["Canvas: bản kịch bản đã sửa"]
```

## 3. Hướng dẫn của bot (frame 001–003, chép nguyên văn)

> **Hướng dẫn sử dụng bot tạo kịch bản Video Sales Letter (VSL):**
> 1. **Xác thực đơn hàng:** Khi bắt đầu, bạn cần cung cấp **OrderId**. Tôi sẽ kiểm tra tính hợp lệ của OrderId. Nếu hợp lệ, bạn có thể tiếp tục sử dụng bot. Nếu không, dịch vụ sẽ bị từ chối.
> 2. **Cung cấp thông tin sản phẩm:** Sau khi xác thực OrderId, bạn cần cung cấp thông tin chi tiết về sản phẩm. Càng cụ thể, kết quả càng tốt. Thông tin cần thiết gồm: Tên sản phẩm; Công dụng; Tính năng nổi bật; Giá bán; Insight khách hàng (nhu cầu, nỗi đau, mong muốn); USP (giá trị độc đáo).
> 3. **Quy trình viết kịch bản:** Tôi sẽ sử dụng template mẫu (từ file bạn cung cấp) để tùy chỉnh kịch bản phù hợp với sản phẩm của bạn. Kịch bản sẽ gồm các phần chính: **Giới thiệu** (thu hút sự chú ý và nêu vấn đề); **Xác định vấn đề** (đánh mạnh vào nỗi đau của khách hàng); **Khuấy động vấn đề** (làm rõ tác hại nếu không giải quyết); **Giới thiệu giải pháp** (đề xuất sản phẩm là giải pháp tối ưu); **USP** (nêu bật tính năng độc đáo); **Chứng thực xã hội** (ý kiến từ chuyên gia, khách hàng); **Ưu đãi** (đưa ra giá trị và ưu đãi hấp dẫn); **Kêu gọi hành động** (thúc đẩy khách hàng thực hiện ngay); **Kết thúc** (nhấn mạnh thông điệp chính).
> 4. **Kết quả:** Tôi sẽ gửi bạn kịch bản hoàn chỉnh để sử dụng cho video quảng cáo.
>
> Hãy cung cấp **OrderId** để bắt đầu!

## 4. Demo [00:32–05:40] (frame 003–013)

- Nhập mã test (dạng `GDT-123`) → "**Đã nói chuyện với auto.webhook.vn**" → "OrderId đã được xác thực thành công!" + danh sách thông tin cần cung cấp [00:32–00:55] (frame 004).
- Theo giảng viên: VSL là video dài bán hàng luôn, thường "tầm 50 phút" ⚠; tổng hợp hơn 200 video VSL doanh thu cao nhất thế giới (có video "vài triệu đô"), Việt Nam cũng có; hiện thiên về sản phẩm vật lý [01:02–01:46].
- Prompt ví dụ (frame 005): "Viết cho tôi kịch bản video về sản phẩm ghế công thái học epione easychair. Đặc điểm nổi bật của sản phẩm: giảm đau lưng đau mỏi cổ vai gáy, giúp cột sống đúng tư thế. Sản phẩm thích hợp với dân văn phòng, designer, coder người ngồi nhiều … Giá sản phẩm 8.000.000đ giảm còn 6.700.000đ" [01:52–03:09].
- Kết quả: kịch bản 9 phần (frame 006–012), ví dụ mục 1 **Giới Thiệu (Introduction)** có "Mở đầu cuốn hút" và "Sự thật đáng sợ" kèm số liệu; mục 6 **Chứng Thực Xã Hội** có "Ý kiến chuyên gia" và "Khách hàng hài lòng"; mục 8 **Kêu Gọi Hành Động (CTA)**; mục 9 **Kết Thúc và Nhấn Mạnh Thông Điệp** [03:09–03:40].
- Theo giảng viên: phải **quyết định/biên tập lại**, "đừng có lấy cả cái này" [03:40–03:59].
- Sửa: "Tôi cần sửa phần 5. Đề Xuất Giá Trị Độc Đáo (Unique Selling Proposition - USP). Bổ sung cơ chế ASPA hiết lập trên ghế Epione ErgoChair Pro để tự động lắng nghe chuyển động của cơ thể! Đáp ứng cho nhu cầu làm việc, giải trí và thư giãn." (copy từ bài Facebook của hãng, frame 009) → bot mở tài liệu **"Epione Easychair Vsl"** (canvas) và trả lời "Phần USP đã được bổ sung cơ chế ASPA theo yêu cầu…" [04:00–05:28] (frame 010–013).
- Gõ thẳng **số phần** cần sửa/bổ sung [05:28–05:40]. Theo giảng viên: đang tiếp tục huấn luyện từ các video/kịch bản; sắp tới có thể train thêm bot khác (⚠ "trắng đích cái xeo sâu phết") [05:47–06:06].

## 5. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Bot xác thực OrderId qua hệ thống ngoài ("Đã nói chuyện với auto.webhook.vn") | OpenAI GPT Actions: GPT gọi API bên thứ ba theo schema OpenAPI; endpoint đánh dấu `x-openai-isConsequential: true` luôn hỏi người dùng xác nhận, `false` thì có nút "always allow" | **Khớp**: đây là GPT Action; nút "xác nhận" giảng viên nhắc [00:44] là hộp cho phép gọi API của ChatGPT |
| Sửa từng phần, kết quả hiện thành tài liệu riêng | OpenAI Help — Canvas: chỉnh sửa dự án bằng cách yêu cầu trong chat, sửa trực tiếp trong canvas | Khớp (tài liệu "Epione Easychair Vsl" là canvas) |
| Dùng nguyên kịch bản có số liệu ("70%…", "năm 2023… tăng 25%"), "Tiến sĩ…" và lời khách hàng do AI viết | Luật Quảng cáo 2012, Điều 8 khoản 9: cấm "quảng cáo không đúng hoặc gây nhầm lẫn" về chất lượng, công dụng… sản phẩm; ChatGPT có thể mắc lỗi | **Rủi ro**: số liệu, chuyên gia, khách hàng trong kịch bản mẫu chưa có nguồn — thay bằng dữ liệu thật, có căn cứ (đúng với lời khuyên "đừng lấy cả" của giảng viên) |
| Bot dựa trên "hơn 200 video VSL" | — | Nhận định của giảng viên, không kiểm chứng được |

Nguồn: [OpenAI — GPT Actions (introduction)](https://developers.openai.com/api/docs/actions/introduction); [OpenAI — GPT Actions in production (consequential flag)](https://developers.openai.com/api/docs/actions/production); [OpenAI Help — Configuring actions in GPTs](https://help.openai.com/en/articles/9442513-configuring-actions-in-gpts); [OpenAI Help — Canvas](https://help.openai.com/en/articles/9930697-what-is-the-canvas-feature-in-chatgpt-and-how-do-i-use-it); [Luật Quảng cáo 2012 (Wikisource)](https://vi.wikisource.org/wiki/Lu%E1%BA%ADt_Qu%E1%BA%A3ng_c%C3%A1o_n%C6%B0%E1%BB%9Bc_C%E1%BB%99ng_h%C3%B2a_x%C3%A3_h%E1%BB%99i_ch%E1%BB%A7_ngh%C4%A9a_Vi%E1%BB%87t_Nam_2012).

## 6. Nội dung xác nhận hoặc bổ sung từ màn hình

- Hướng dẫn của bot, dòng "Đã nói chuyện với auto.webhook.vn", prompt mẫu, cấu trúc 9 phần, tài liệu canvas — chỉ có trên màn hình.
- **Không chép:** link bot GPT, OrderId thật (chỉ thấy mã test), nội dung chi tiết toàn bộ kịch bản (dài, do AI sinh), tên/ảnh người dùng trong bài Facebook của hãng.
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 7. Điểm đã xác minh / cần xem lại

- "Noity" = Noti Education; "video selector/sơ tờ/sạc sơ tờ/sửa tờ" = Video Sales Letter (VSL); "F1 easy chair" = Epione EasyChair; "ngân phòng" = văn phòng; "unit"/"ủng đáo" = USP / độc đáo; "SPS" ⚠ = ASPA; "quất đinh" = quyết định.
- ⚠ [01:12] "VSL thường tầm 50 phút" — có thể ASR (15 phút?).
- ⚠ [05:59–06:06] câu cuối về bot sắp tới nghe không rõ.
- Bản test dùng mã `GDT-123` vẫn được "xác thực thành công" — [INFERENCE] mã test do giảng viên tạo trong hệ thống.
