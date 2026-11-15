# Bài 21 — DMT: Các node về AI trong n8n

> Nguồn: `videos/Bài 21 DMT – Các node về AI trong n8n.mp4` (12:13). Transcript: `transcripts/bai-21.md`. Ảnh màn hình: `frames/bai-21/` (29 khung hình: sơ đồ tư duy khoá học, canvas n8n, Webhook, API Tester, Basic LLM Chain, Google Gemini Chat Model, Structured Output Parser, Google Sheets, bài đăng cộng đồng, node OpenAI).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức (**n8n Advanced AI / LangChain nodes**), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên. Tên model Gemini/OpenAI chỉ đối chiếu được ở mức trang model của Google (mục 10); không đối chiếu được tài liệu OpenAI trong bài này.
> Liên quan: [Bài 20](bai-20-su-dung-ai-de-lam-workflow-n8n-hieu-qua-hon.md) (dùng AI/ChatGPT để *viết* workflow — khác bài này), [Bài 19](bai-19-workflow-thuc-te-co-su-dung-datatable.md) (workflow thực tế, Webhook + API Tester).

## 1. Tóm tắt

- Phân biệt (theo giảng viên): "**sử dụng AI để làm n8n**" (nhờ ChatGPT viết workflow/code — Bài 20) **khác hoàn toàn** "**các node về AI trong n8n**" (những node AI có sẵn trong n8n) [00:03–00:24]. Mục này nằm ở nhánh **Các node về AI trong n8n** của sơ đồ tư duy khoá học (frame 001, 025, 029).
- Bấm dấu cộng trên canvas → có mục **AI** chứa các node liên quan AI; giảng viên nói **AI Agent** "khó giải thích", không đi sâu [00:24–00:52]. Trước mục AI còn có kho **Template** "rất to" để tham khảo [00:56–01:16].
- Ví dụ chính (theo giảng viên "rất hay, rất thực tế"): khách nhắn tin → AI **phân tích khách quan tâm vấn đề gì**. Workflow: **Webhook → Basic LLM Chain** (sub-node **Google Gemini Chat Model** + **Structured Output Parser**) [01:16–09:02]. Câu mẫu: `Em ơi cái váy hoa màu đỏ này còn hàng không nhỉ và còn những size gì` (frame 005–006).
- Model trên màn hình: `models/gemini-2.0-flash-exp`, **Sampling Temperature = 0** (theo giảng viên: không sáng tạo, "dập khuôn") [02:58–03:20; frame 008].
- Prompt trong **Basic LLM Chain** (Prompt: **Define below**) dùng expression `{{ $json.body.text }}` + danh sách vấn đề (mẫu mã sản phẩm, giá sản phẩm, kích thước sản phẩm, bảo hành, đổi trả, khiếu nại, quan tâm chương trình khuyến mãi) [03:29–05:10; frame 010–011].
- Không bật **Require Specific Output Format** → AI trả văn bản tự do; bật + gắn **Structured Output Parser** (Schema Type: **Generate From JSON Example**) → đầu ra ổn định dạng `{mausac, size, gia, baohanh}` quan tâm / không quan tâm [05:10–09:02; frame 011–022]. Thêm dòng `Kết quả trả lại bằng tiếng việt.` để đầu ra tiếng Việt [06:44–06:57].
- Biến thể: parser thứ hai (`Structured Output Parser1`) với JSON Example `{"vande": [...]}` → danh sách vấn đề; nối **cả hai** parser thì "loạn", phải bỏ một [07:05–08:54; frame 019–021].
- Ứng dụng (theo giảng viên): phân tích hội thoại trên page, ghi kết quả vào **Google Sheets** để làm content [08:54–09:54; frame 023–024].
- Ví dụ cộng đồng [10:08–11:56]: template lấy URL bài viết của website — **HTTP Request** (GET qua `r.jina.ai`) → **OpenAI node** ("Tạo link bài viết") → **Code** ("Lấy từng link bài viết") → 9 items (frame 026–028).

```mermaid
flowchart LR
  WH["Webhook (POST, Respond: Immediately)"] -->|"1 item: body.text"| LLM["Basic LLM Chain (Prompt: Define below)"]
  LLM -->|"output"| GS["Google Sheets (appendOrUpdate: sheet)"]
  GM["Google Gemini Chat Model (models/gemini-2.0-flash-exp, Temperature 0)"] -.->|"Model"| LLM
  SP["Structured Output Parser (Generate From JSON Example)"] -.->|"Output Parser"| LLM
  SP1["Structured Output Parser1 (JSON Example vande)"] -.->|"Output Parser (thay thế, không nối cùng lúc)"| LLM
  AT["API Tester (POST, Form-Data: text)"] -->|"bắn dữ liệu"| WH
```

## 2. Hai khái niệm: dùng AI để làm n8n vs node AI trong n8n [00:03–01:16] (frame 001, 003)

- Giảng viên: phần "sử dụng AI để làm n8n" là nhờ/hướng dẫn **ChatGPT** làm workflow; phần này là các **node có sẵn trong n8n** liên quan AI [00:03–00:24].
- Thao tác: bấm **dấu cộng** trên canvas để thêm node → trong danh sách có nhóm **AI** gồm "những cái node liên quan đến AI" [00:24–00:42]. Khung hình 003 [01:26] chỉ cho thấy bảng "What triggers this workflow?" (Trigger manually, On app event, On a schedule, On webhook call, On form submission, When called by another workflow, On chat message, Other ways…); **nhóm AI không hiện rõ trong khung hình** — nội dung nhóm này lấy từ lời nói [00:37–00:42].
- **AI Agent**: giảng viên nói node này làm các tác vụ "khó giải thích" và chỉ nhắc qua [00:42–00:52]; ASR "AI anh rừng" ⚠ = AI Agent. Không có demo AI Agent, Text Classifier, Sentiment Analysis, Summarization Chain, Question and Answer Chain, vector store, embeddings, memory, tool trong bài này.
- Kho **Template** AI "to tổ bố" — khuyên vào xem tham khảo [00:56–01:16].

## 3. Dựng đầu vào: Webhook + API Tester [01:16–02:42] (frame 004–006)

- Giảng viên tạo node **Webhook**, bấm copy URL (hiện thông báo "URL copied", frame 004) rồi "bắn dữ liệu về" [01:24–01:35].
- Cấu hình Webhook (frame 004): **HTTP Method: POST**; **Authentication: None**; **Respond: Immediately**; Options: No properties. (URL test/production và Path không chép.)
- **API Tester** (trang test do giảng viên dựng, frame 005): method POST, tab **Body → Form-Data**, trường `text` = `Em ơi cái váy hoa màu đỏ này còn hàng không nhỉ và còn những size gì` [01:35–02:09]; phản hồi: Status 200 OK, `"massage": "Workflow was started"` (nguyên văn, sai chính tả "massage").
- Đầu ra Webhook (frame 006 [02:20]): `headers`, `params`, `query`, `body: { "text": "<câu trên>" }`, `webhookUrl`, `executionMode: test` → đường dẫn dữ liệu sẽ dùng: `$json.body.text`.
- Mục đích (theo giảng viên): dùng AI phân tích câu này nói về gì, **vấn đề quan tâm của khách hàng** là gì [02:14–02:24].

## 4. Basic LLM Chain + Google Gemini Chat Model [02:21–03:29] (frame 007–009)

- Thêm node AI **Basic LLM Chain** ("basic" trong ASR [02:29]) — trên canvas hiện biểu tượng cảnh báo đỏ vì chưa có model (frame 007 [02:42]); cổng **Model \*** (bắt buộc) bên dưới node.
- Bấm dấu `+` ở cổng **Model** → bảng **Language Models** với ghi chú: "Chat models are designed for interactive conversations and follow instructions well, while text completion models focus on generating continuations of a given text input" (frame 007). Danh sách hiển thị: **Anthropic Chat Model, Azure OpenAI Chat Model, AWS Bedrock Chat Model, Google Gemini Chat Model, Google Vertex Chat Model, Groq Chat Model, Mistral Cloud Chat Model, Ollama Chat Model, OpenAI Chat Model, Cohere Model, Ollama Model** [02:38–02:44].
- Giảng viên chọn **Google Gemini Chat Model** ("hay dùng chat Gemini") và nói **mọi node đều có hướng dẫn** (Docs), cứ đọc và làm theo "không khó gì" [02:38–02:58].
- Cấu hình **Google Gemini Chat Model** (frame 008 [03:18]): **Credential to connect with** (tài khoản Google/Gemini — không chép); **Model: `models/gemini-2.0-flash-exp`**; Options: **Sampling Temperature = `0`** (Fixed); nút **Add Option** [02:58–03:20].
- Theo giảng viên: trong danh sách có nhiều model; chỉ số quan tâm là **mức độ sáng tạo**: đặt **0 = không sáng tạo, "dập khuôn"** [03:02–03:20].
- Node **Basic LLM Chain** (frame 009 [03:30]): **Prompt: Define below**; ô **Text** (chuyển sang Expression), **Require Specific Output Format** (tắt lúc đầu), **Chat Messages (if Using a Chat Model)**: "Currently no items exist", nút **Add prompt**; thanh trên cùng có "Save time with an example of how this node works".

## 5. Viết prompt phân tích [03:29–05:10] (frame 010–011)

- Giảng viên gõ trong ô Text (cửa sổ **Expression**, frame 010 [04:52]). **Nguyên văn (frame 010–011):**

  ```text
  Phân tích câu sau: "{{ $json.body.text }}"

  Nội dung của câu trên đang quan tâm về vấn đề gì trong các vấn đề sau: mẫu mã sản phẩm, giá sản phẩm, kích thước sản phẩm, bảo hành, đổi trả, khiếu nại, quan tâm chương trình khuyến mãi,
  ```

  Kết quả xem trước (Result): câu của khách được thay vào `{{ $json.body.text }}` [03:29–04:52].
- Giảng viên đọc từng vấn đề khi gõ: mẫu mã sản phẩm, giá sản phẩm, kích thước sản phẩm, bảo hành, đổi trả, khiếu nại, khuyến mãi / quan tâm chương trình khuyến mãi [04:08–04:46]. ASR đoạn này lộn xộn ⚠ — lấy theo màn hình.
- Bấm **Test step** → AI đọc dữ liệu và trả lời [04:54–05:06]. Đầu ra (frame 011 [05:10]): trường `text` chứa **văn bản tự do** có định dạng markdown, tóm ý: câu hỏi tập trung vào **kích thước sản phẩm** (hỏi "những size gì") và **mẫu mã sản phẩm** (váy hoa màu đỏ còn hàng không). Giảng viên đọc: quan tâm kích thước sản phẩm, size, mẫu mã sản phẩm, váy hoa [05:03–05:09].
- Vấn đề (theo giảng viên): đầu ra mỗi lần có thể một kiểu → muốn **quy chuẩn đầu ra** [05:10–05:16].

## 6. Quy chuẩn đầu ra: Require Specific Output Format + Structured Output Parser [05:10–07:04] (frame 012–017)

- Bật **Require Specific Output Format** → xuất hiện cảnh báo: "Connect an **output parser** on the canvas to specify the output format you require" và cổng **Output Parser** ở dưới node (frame 014 [06:18]). Giảng viên chọn Output Parser → **Structured Output Parser** [05:16–05:28].
- Canvas (frame 012 [05:26]): Webhook → Basic LLM Chain (1 item); dưới Basic LLM Chain: **Google Gemini Chat Model** (cổng Model) và **Structured Output Parser** (cổng Output Parser).
- Cấu hình **Structured Output Parser** (frame 013 [06:04]): **Schema Type: Generate From JSON Example**; **JSON Example:**

  ```json
  {
    "mausac":"mausac",
    "size":"size",
    "gia":"gia"
  }
  ```

  Giảng viên: "hướng dẫn các bạn viết cái này" — mỗi khoá là một vấn đề (màu sắc, size, giá) [05:28–06:02]; chạy lại → đầu ra theo khoá `mausac`, `size`, `gia` [06:05–06:14].
- Kết quả đầu tiên (frame 014 [06:18], trường `output`): `mausac : quan tâm`, `size : quan tâm`, `gia : không quan tâm` — giảng viên: "màu sắc thì quan tâm, giá không quan tâm" [06:12–06:16].
- **Thêm vấn đề `bảo hành`** [06:16–06:42]: giảng viên thêm khoá mới vào JSON Example, nhắc **chú ý dấu chấm, dấu phẩy** khi viết JSON [06:31]. Đầu ra (frame 015 [06:42]): `mausac : yes`, `size : yes`, `gia : no`, `baohanh : no` — giá trị tiếng **Anh** (yes/no), giảng viên nhận xét "no no no yes" [06:37–06:42]. `[INFERENCE]` JSON Example cuối chứa 4 khoá `mausac`, `size`, `gia`, `baohanh` (chỉ thấy bản 3 khoá ở frame 013 và đầu ra 4 khoá).
- **Bắt trả bằng tiếng Việt** [06:44–06:57]: thêm cuối prompt (frame 016 [06:52]): `Kết quả trả lại bằng tiếng việt.` (kèm dấu `,` cuối dòng trong ô Text). Đầu ra (frame 022 [09:08], JSON):

  ```json
  [
    {
      "output": {
        "mausac": "quan tâm",
        "size": "quan tâm",
        "gia": "không quan tâm",
        "baohanh": "không quan tâm"
      }
    }
  ]
  ```

- Theo giảng viên: kết quả "quan tâm / không quan tâm" bằng tiếng Việt [06:44–06:57]. Trên canvas, thông báo "Node executed successfully" (frame 015, 020).

## 7. Biến thể: Parser thứ hai — danh sách vấn đề [07:04–08:54] (frame 018–021)

- Giảng viên **copy** node Structured Output Parser (thông báo "Copied to clipboard", frame 018 [07:16]) và dán ra node mới **`Structured Output Parser1`** [07:05–07:16].
- Cấu hình `Structured Output Parser1` (frame 019 [08:26]): **Schema Type: Generate From JSON Example**; **JSON Example:**

  ```json
  {
    "vande": ["vande1", "vande2", "vande"]
  }
  ```

  Ý (theo giảng viên): "vấn đề 1, vấn đề 2, vấn đề 3" — thay vì từng khoá riêng, trả **một mảng các vấn đề khách quan tâm** [07:27–08:14].
- Đầu ra khi dùng Parser1 (frame 020 [08:34], JSON): `{"output": {"vande": ["mẫu mã sản phẩm", "kích thước sản phẩm"]}}` [08:14–08:34].
- **Nối cả hai parser cùng lúc** (theo giảng viên): "không ra cái gì … chạy cả 2 nó loạn" vì **hai định dạng khác nhau** [08:36–08:46]; **xoá một node đi, chạy lại** thì ra đúng — "output nó khác nhau", "đã quy chuẩn được" [08:46–08:54]. Canvas (frame 021 [09:02]): chỉ một parser nối với Basic LLM Chain, `Structured Output Parser1` ở trạng thái chưa nối (viền xám).

## 8. Ứng dụng: ghi vào Google Sheets để làm content [08:54–09:54] (frame 023–024)

- Ứng dụng (theo giảng viên): workflow này dùng để **phân tích hội thoại trên page**, khách hàng quan tâm điều gì; "đơn giản như thế này thôi mà ứng dụng AI rất mạnh", đọc được "real time" và "chính xác khá là cao" [08:54–09:09].
- Có thể **ghi ra Google Sheets** phục vụ làm content; giảng viên nói đã hướng dẫn cách làm content trong khoá khác ("Zoom và Content AI" theo ASR ⚠) [09:09–09:50].
- Canvas (frame 023 [09:28], 024 [10:06]): Webhook → Basic LLM Chain → **Google Sheets** (phụ đề `appendOrUpdate: sheet`, có biểu tượng cảnh báo — chưa gán credential `[INFERENCE]`). Không cấu hình chi tiết node Google Sheets trong video.
- Nhận định (theo giảng viên): n8n tích hợp **node AI** + **node code** + **open source** → tính ứng dụng/mở rộng rất lớn [09:54–10:06]; ASR "giá cực kỳ cao" ⚠ (có thể là "giá cực kỳ rẻ"/"hiệu quả…").

## 9. Ví dụ cộng đồng: template lấy URL bài viết bằng OpenAI node [10:06–11:56] (frame 025–028)

- Giảng viên mở nhóm cộng đồng **n8n AI Automation Việt Nam** ("8N AI Automation Việt Nam" theo ASR ⚠) nhiều bài về AI [10:14–10:33]; clone một template mà ông đã đăng: **lấy nội dung bài viết trên web**, dùng AI ra danh sách link [10:33–11:30]. Bài đăng (frame 026 [10:40]): "Share cho mn template lấy url bài viết trên website … Mn copy link template rồi dán vào workflow là được nhé." và gợi ý **đặt lịch** kéo bài định kỳ, kiểm tra URL nào đã kéo rồi (PS trong bài đăng).
- Workflow (frame 026): **When clicking 'Test workflow'** → **API Get nội dung URL** (HTTP Request, "GET: https://r.jina.ai/https://…") → **Tạo link bài viết** (OpenAI node, phụ đề **Message Model**, có cổng **Tools**) → **Lấy từng link bài viết** (node Code, icon `{}`) → **9 items** [10:40–11:30].
- **API Get nội dung URL** (frame 027 [11:00]): **Method: GET**; **URL** (Expression): `https://r.jina.ai/<URL trang blog của giảng viên>`; Send Query Parameters / Send Headers / Send Body: **tắt**; Options: No properties; có nút **Import cURL**. Đầu ra: `data` = "Title: … URL Source: … Markdown Content: …" (toàn bộ trang dạng markdown) [10:48–11:09]. ASR "Yena" ⚠ = **Jina** (giảng viên bôi đen "jina" trong URL); giảng viên mô tả "nó dùng 1 con AI" [10:56].
- **Tạo link bài viết** (OpenAI node) (frame 028 [11:14]): hai message — message 1: Text `You are a helpful classifier.`, Role **User**; message 2: Text bắt đầu bằng `# Context You will analyze company websites and news sections. Your task is to identify and extract URLs specifically related to company announcements, press releases, news articles, and blog posts that are dated. Focus on entries that have clear publication dates or timestamps…` (prompt dài, phần sau không đọc được trong khung hình), Role **User**; **Simplify Output: bật**; **Output Content as JSON: bật**; ghi chú "Connect your own custom n8n tools to this node on the canvas"; Options: No properties. Tên model **không thấy** trong khung hình (phần trên bị cuộn). Giảng viên nói dùng "chat dbt" (= ChatGPT/OpenAI) với "một câu prom" để **lấy ra các link bài viết** [11:01–11:19].
- Đầu ra (frame 028, JSON): `index: 0`, `message: { role: "assistant", content: { news_urls: [ <9 URL bài viết> ] } }`, `refusal: null`, `logprobs: null`, `finish_reason: "stop"` (URL không chép).
- Node **Code** "Lấy từng link bài viết" xuất các link **dạng item** → **9 items**, để về sau kéo nội dung từng bài [11:09–11:25].
- Kết (theo giảng viên): ứng dụng AI trong n8n rất nhiều, "cần tìm tòi"; chúc ứng dụng node AI thành công [11:25–12:00].

## 10. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| **Basic LLM Chain**: đặt prompt cho model + parser tuỳ chọn; Prompt = **Define below** [02:29; 03:29–05:10] | n8n docs — *Basic LLM Chain*: "set the prompt that the model will use along with setting an optional parser"; Prompt có 2 lựa chọn: **Take from previous node automatically** (đầu vào `chatInput`) hoặc **Define below** (văn bản tĩnh hoặc expression) | **Khớp**. Bổ sung: còn lựa chọn "Take from previous node automatically" (cần trường `chatInput`) mà bài không dùng |
| **Require Specific Output Format** bật → phải nối **output parser** (cảnh báo "Connect an output parser…") [05:10–05:28; frame 014] | n8n docs — *Basic LLM Chain*: khi bật, n8n yêu cầu nối một trong: **Auto-fixing Output Parser, Item List Output Parser, Structured Output Parser** | **Khớp**. Bổ sung: còn 2 parser khác (Auto-fixing, Item List) giảng viên không nhắc — Item List Output Parser có thể phù hợp dạng danh sách "vande" `[INFERENCE]` |
| **Chat Messages** để trống ("Currently no items exist") (frame 009) | n8n docs — *Basic LLM Chain*: Chat Messages (kiểu **AI / System / User**) chỉ dùng khi có chat model; n8n bỏ qua nếu không nối chat model; **System** dùng để định tone/hướng dẫn hành vi | **Bổ sung**: giảng viên nhét toàn bộ chỉ dẫn vào ô Text, không dùng message **System**; docs cho phép tách (không bắt buộc) |
| **Structured Output Parser** — **Generate From JSON Example** với giá trị mẫu `"mausac":"mausac"` [05:28–06:14; 08:26] | n8n docs — *Structured Output Parser*: **Generate from JSON Example** "uses the object property types and names. It ignores the actual values"; **mọi trường đều bắt buộc**; lựa chọn khác **Define using JSON Schema** (không hỗ trợ `$ref`) | **Khớp**; giá trị mẫu bị bỏ qua, chỉ **tên khoá và kiểu** quan trọng — vì vậy "dấu chấm/dấu phẩy" JSON phải đúng [06:31] mới nhận schema. Bổ sung: mọi khoá (kể cả `baohanh`) luôn bắt buộc |
| Nối **hai** parser thì "loạn", phải xoá một [08:36–08:54] | n8n docs — *Basic LLM Chain*: "connect **one of** these output parsers" (một trong ba parser) | **Khớp về hướng dẫn thực hành** (dùng một parser cho mỗi chain); docs không mô tả riêng hậu quả khi nối hai parser — cách mô tả "loạn" là quan sát của giảng viên |
| **Google Gemini Chat Model**: chọn Model, **Sampling Temperature** [02:38–03:20; frame 008] | n8n docs — *Google Gemini Chat Model*: **Model** (n8n tải động từ Gemini API, chỉ thấy model tài khoản có quyền); options: **Maximum Number of Tokens, Sampling Temperature, Top K, Top P, Safety Settings**; "higher temperature … more diverse sampling, but increases the risk of hallucinations" | **Khớp**; temperature 0 = ít ngẫu nhiên là đúng hướng "ít sáng tạo/dập khuôn" của giảng viên (docs mô tả ngược lại: cao = đa dạng hơn, dễ "hallucination"). Bổ sung: còn Top K/Top P/Safety Settings |
| Model `models/gemini-2.0-flash-exp` [03:02–03:18; frame 008] | Google — trang *Gemini models* (fetch 200): trang model hiện hành **không liệt kê** `gemini-2.0-flash-exp` (không tìm thấy chuỗi này) | ⚠ **Cần xem lại**: tên là model thử nghiệm ("exp") của thời điểm quay; **không dùng nguyên tên này làm chuẩn** — chọn model hiện còn trong danh sách động của node (docs n8n: node chỉ hiện model tài khoản có) |
| Nhóm **AI** trong bảng thêm node; "AI Agent" và các tác vụ [00:24–00:52] | n8n docs — *LangChain in n8n*: AI nodes dùng LangChain JS; **cluster node** = **root node** (Chain: Basic LLM Chain, Question and Answer Chain, Summarization Chain; Agent: **AI Agent**; Vector store) + **sub-node** (Language model, Memory, Tool, Output parser…) | **Khớp** về khái niệm: Basic LLM Chain là **root**, Gemini Chat Model và Structured Output Parser là **sub-node** gắn dưới (frame 012). Giảng viên chưa dùng thuật ngữ root/sub-node |
| **AI Agent** "khó giải thích" [00:42–00:52] | n8n docs — *AI Agent*: nối chat model + tool; "You must connect at least one tool sub-node"; từ n8n 1.82.0 mọi AI Agent chạy kiểu **Tools Agent** | **Bổ sung** (không có trong bài): AI Agent cần ít nhất 1 tool sub-node; bài không demo |
| **Kho Template** AI "rất to" [00:56–01:16] | n8n docs (trang Basic LLM Chain, AI Agent, Output parser) đều dẫn tới trang template của n8n (`n8n.io/workflows`) | **Khớp về sự tồn tại**; "rất to" là nhận định chủ quan, số lượng không đối chiếu được |
| **Webhook**: POST, **Respond: Immediately**, Test URL, thông báo `Workflow was started` [01:16–02:09] | n8n docs — *Webhook node* (đã fetch 200): chọn **Test URL** / **Production URL**; **Respond → Immediately**: node trả mã phản hồi và thông báo "**Workflow got started**" | **Khớp về cơ chế**; ⚠ thông báo trên màn hình là `Workflow was started` (frame 005) khác chữ docs `Workflow got started` — `[INFERENCE]` do bản n8n khác hoặc API Tester hiển thị lại; không ảnh hưởng chức năng |
| **OpenAI node**, phụ đề "Message Model", **Simplify Output**, **Output Content as JSON**, message Role **User** [10:56–11:19; frame 028] | n8n docs — *OpenAI node / Text operations*: từ n8n **1.117.0** thao tác "Message a Model" được **đổi tên** thành **Generate a Chat Completion** và có thêm **Generate a Model Response** (Responses API); **Simplify Output** = trả bản rút gọn; **Output Content as JSON** = cố trả JSON (tương thích GPT-4 Turbo và GPT-3.5 Turbo mới hơn `gpt-3.5-turbo-1106`); Role **User / Assistant / System**; "instructions set in the system message are more effective" | **Khớp về tham số**, tên thao tác "Message Model" là **bản node cũ** (trước 1.117.0). **Bổ sung**: câu `You are a helpful classifier.` đặt ở Role **User**, docs khuyên đặt chỉ dẫn vai trò ở **System** hiệu quả hơn. Model dùng không đọc được từ ảnh |
| **HTTP Request** GET `r.jina.ai/<URL>` để lấy nội dung trang dạng markdown [10:48–11:09; frame 027] | n8n docs — *HTTP Request node*: node gọi REST API tuỳ ý, có **Method**, **URL**, Send Query Parameters/Headers/Body, **Import cURL** | **Khớp về node**; hành vi của dịch vụ `r.jina.ai` (chuyển trang web thành markdown) **không có trong tài liệu n8n/đã đối chiếu** — là lời giảng viên + quan sát đầu ra `data` ("Markdown Content") |
| Ghi kết quả vào **Google Sheets** (append/update) [08:54–09:50; frame 023] | n8n docs — *Google Sheets node*: thao tác **Append or Update Row** (trong nhóm Sheet Within Document) | **Khớp** về khả năng; node chưa được cấu hình trong video |
| "Nó đọc được real time và chính xác khá cao" [09:02–09:09] | — | ⚠ **Chưa xác minh**: nhận định chủ quan. Bằng chứng trong video chỉ là một câu mẫu (frame 011, 022); đầu ra lần đầu còn khác nhau giữa các lần chạy (yes/no vs "quan tâm", frame 015 vs 022 — đã đổi prompt) |

Nguồn: [n8n docs — Advanced AI](https://docs.n8n.io/advanced-ai/); [n8n docs — LangChain in n8n](https://docs.n8n.io/advanced-ai/langchain/overview/); [n8n docs — Root nodes](https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/); [n8n docs — Sub-nodes](https://docs.n8n.io/integrations/builtin/cluster-nodes/sub-nodes/); [n8n docs — Basic LLM Chain](https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.chainllm/); [n8n docs — Structured Output Parser](https://docs.n8n.io/integrations/builtin/cluster-nodes/sub-nodes/n8n-nodes-langchain.outputparserstructured/); [n8n docs — Google Gemini Chat Model](https://docs.n8n.io/integrations/builtin/cluster-nodes/sub-nodes/n8n-nodes-langchain.lmchatgooglegemini/); [n8n docs — AI Agent](https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.agent/); [n8n docs — OpenAI node](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-langchain.openai/); [n8n docs — OpenAI Text operations](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-langchain.openai/text-operations.md); [n8n docs — HTTP Request](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/); [n8n docs — Webhook](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/); [n8n docs — Google Sheets](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.googlesheets/); [Google AI — Gemini models](https://ai.google.dev/gemini-api/docs/models).

## 11. Nội dung xác nhận hoặc bổ sung từ màn hình

- **Sơ đồ tư duy** (frame 001, 025, 029): các nhánh Workflow → **Mindset tối ưu workflow** (Thiết kế workflow đơn giản, dễ bảo trì; Dùng ít nodes nhất có thể nhưng đảm bảo logic tối ưu; Tránh vòng lặp không cần thiết, dùng batch processing; Tận dụng biến động ($json, $node, $items()) để xử lý dữ liệu nhanh hơn; Ưu tiên Webhook/API thay vì đặt thời gian chạy để tối ưu hiệu suất; Thêm Error Handling để tránh workflow bị gián đoạn; Kiểm tra workflow trước khi chạy chính thức), **Datatable** (Datatable là gì? Tại sao lại dùng datatable với n8n → datatable là nơi để lưu trữ dữ liệu thao tác nhanh với n8n; SQL / Datatable kết hợp với n8n / Workflow thực tế có sử dụng datatable), **Sử dụng AI để làm n8n** → Sử dụng AI để làm workflow n8n hiệu quả hơn → "Ví dụ: Xoay vòng email để gửi email. Danh sách 1000 email. Dùng 5 mail để gửi hết 1000 email này", **Các node về AI trong n8n** (nhánh đang học, chưa có nhánh con), **Ví dụ workflow** (frame 025 [10:12]: giảng viên trỏ vào mục này).
- **Node AI xuất hiện thật:** Basic LLM Chain; Google Gemini Chat Model (model `models/gemini-2.0-flash-exp`); Structured Output Parser (Schema Type: Generate From JSON Example) + Structured Output Parser1; OpenAI node (phụ đề Message Model, tên node "Tạo link bài viết"). Chỉ **nhắc/ liệt kê**, không demo: Anthropic Chat Model, Azure OpenAI Chat Model, AWS Bedrock Chat Model, Google Vertex Chat Model, Groq Chat Model, Mistral Cloud Chat Model, Ollama Chat Model, OpenAI Chat Model, Cohere Model, Ollama Model (frame 007); **AI Agent** chỉ nhắc miệng.
- **Không xuất hiện** trong video: Information Extractor, Text Classifier, Sentiment Analysis, Summarization Chain, Question and Answer Chain, memory, tool (ngoài cổng "Tools" trên node OpenAI), vector store, embeddings.
- **Node khác:** Webhook (POST, Respond: Immediately), API Tester (Form-Data), Google Sheets (appendOrUpdate: sheet, chưa gán credential), HTTP Request ("API Get nội dung URL"), Code ("Lấy từng link bài viết"), trigger "When clicking 'Test workflow'".
- **Chỉ có trên màn hình, không có trong transcript:** nguyên văn prompt đầy đủ (frame 010–011), JSON Example của hai parser (frame 013, 019), đầu ra `mausac/size/gia/baohanh` (frame 014–015, 022), `vande` (frame 020), thông báo "Node executed successfully", message hệ thống `You are a helpful classifier.` và prompt `# Context …` trong node OpenAI (frame 028), "9 items" (frame 026), ghi chú trên bài đăng cộng đồng.
- **Không chép:** địa chỉ email tài khoản Google ở ô Credential của Gemini (frame 008), URL webhook (test/production) và domain instance n8n, tên/ảnh đại diện tài khoản người dùng và bạn bè trong bài đăng Facebook cùng số tương tác, thông báo ứng dụng khác ở góc màn hình (frame 015), URL bài viết trong đầu ra OpenAI, domain blog của giảng viên, header trình duyệt (user-agent…).
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua; khung cuối (frame 029) chỉ là sơ đồ tư duy.

## 12. Điểm đã xác minh / cần xem lại

- ASR: "nốt" = node; "tấm nào/N8N" = n8n; "gục follow/cuộc follow" = workflow; "chát/chat dbt" = ChatGPT; "prom" = prompt; "AI anh rừng" = AI Agent ⚠; "chiếc gương" [00:24] ⚠ = workflow/trigger (không rõ); "webhub" = webhook; "chat Gemini/Gemini" = Google Gemini Chat Model; "mẫu mã" nhiều chỗ bị ASR "bỏ má/hệ mã" ⚠; "Yena" [10:56] ⚠ = Jina (r.jina.ai); "Zoom và Content AI" [09:23] ⚠ (tên khoá khác, không xác định); "giá cực kỳ cao" [09:54] ⚠; "cộng đồng 8N AI Automation Việt Nam" ⚠ (tên nhóm).
- ⚠ Đoạn [01:35–02:09] transcript ghi câu khách hơi khác màn hình ("cái váy hoa màu đỏ này toàn hàng không nhỉ"); **theo màn hình (frame 005–006)**: `Em ơi cái váy hoa màu đỏ này còn hàng không nhỉ và còn những size gì`.
- ⚠ [03:02–03:18] ASR không rõ tên model; lấy theo frame 008: `models/gemini-2.0-flash-exp`. Tên này không còn trong trang model hiện tại (mục 10) — kiểm tra model khả dụng trước khi áp dụng.
- ⚠ [02:21–02:37] giảng viên nói "dùng cái nốt AI … basic": màn hình xác nhận là **Basic LLM Chain**, không phải AI Agent.
- ⚠ **Đầu ra phụ thuộc prompt:** lần đầu (frame 015) trả `yes/no` (tiếng Anh), sau khi thêm "Kết quả trả lại bằng tiếng việt." mới ra "quan tâm / không quan tâm" (frame 022). Khi không ghi rõ ngôn ngữ/giá trị cho phép, model tự chọn → nên ghi rõ giá trị hợp lệ trong prompt `[INFERENCE]` (giảng viên không nêu trực tiếp).
- ⚠ **Schema chỉ dựa trên tên khoá/kiểu:** các khoá `mausac/size/gia/baohanh` viết không dấu và không có chú thích, model phải suy ra ý nghĩa từ tên khoá + prompt — docs n8n xác nhận giá trị mẫu bị bỏ qua. Câu "Màu sắc thì quan tâm" của giảng viên [06:14] thực ra suy diễn từ câu "váy hoa màu đỏ" — khớp đầu ra frame 014, không phải kết luận tuyệt đối.
- ⚠ **Chỉ một ví dụ khách hàng** được chạy; độ chính xác "khá cao" [09:05] chưa được kiểm tra trên mẫu lớn; không thấy so sánh model hay đo chi phí/token.
- ⚠ Node **OpenAI** "Message Model" (frame 028) thuộc phiên bản node cũ; trong n8n ≥ 1.117.0 thao tác đổi tên (mục 10). Đầu ra hiển thị (`index`, `message`, `finish_reason`…) trông như phản hồi thô dù **Simplify Output** đang bật — `[INFERENCE]` do khác phiên bản node; không xác minh được từ ảnh.
- ⚠ `Structured Output Parser1` không còn nối khi kết thúc (frame 021, 023); workflow cuối giữ **một** parser. Google Sheets chưa gán credential → chưa chạy thật; hướng dẫn "ghi ra Sheets để làm content" chỉ là ý tưởng ứng dụng [09:09–09:50].
- ⚠ Không có thao tác cấu hình **credential** Gemini/OpenAI trong video (giảng viên chỉ nói "đọc hướng dẫn và làm theo" [02:44–02:58]); cách tạo API key không có trong bài.
- ⚠ Chưa đối chiếu tài liệu OpenAI/Google ngoài trang model; nhận định "n8n open source … tính mở rộng lớn" [09:54] không đối chiếu được (giấy phép n8n không được kiểm tra trong phiên này).
