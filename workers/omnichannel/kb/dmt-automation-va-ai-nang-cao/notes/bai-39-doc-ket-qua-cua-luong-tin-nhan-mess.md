# Bài 39 — DMT: Đọc kết quả của luồng tin nhắn (mess)

> Nguồn: `videos/Bài 39 DMT – Đọc kết quả của luồng tin nhắn (mess).mp4` (11:12). Transcript: `transcripts/bai-39.md`. Ảnh màn hình: `frames/bai-39/` (33 khung hình: n8n Executions/Webhook, Basic LLM Chain, Google Gemini Chat Model, Structured Output Parser, Edit Fields, Google Sheets, Google Sheets thật).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh / có điểm lệch cần xem lại. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **n8n** (docs.n8n.io), **Google Gemini API** (ai.google.dev) hoặc **Smax** (tailieu.smax.ai), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ và ghi rõ là của giảng viên. Video không gọi Meta Graph API trực tiếp nên không đối chiếu Meta.
> Liên quan: [Bài 38](bai-38-chuan-bi-he-thong-cho-luong-tin-nhan-mess.md) (Smax → Webhook n8n, bài trực tiếp trước), [Bài 21](bai-21-cac-node-ve-ai-trong-n8n.md) (các node AI trong n8n), [Bài 37](bai-37-nguyen-tac-khi-lam-viec-voi-ai-data.md) (nguyên tắc data).

## 1. Tóm tắt

- Bài này nối tiếp Bài 38: dữ liệu tin nhắn (`text`, `source`) đã về **Webhook n8n**; giờ **đọc nội dung tin → phân loại "vấn đề" của khách → ghi vào Google Sheet** để tracking [00:03–00:15; 06:31–06:41].
- Theo giảng viên: lấy một tin mẫu từ Webhook, sửa lại cho "đủ dữ liệu" để phân tích (không dùng tin chào chung chung) [00:07–00:48].
- Node phân tích: **Basic LLM Chain** + **Google Gemini Chat Model** (đầu tiên `models/gemini-1.5-flash-latest`, Temperature 0; sau đổi sang `models/gemini-2.0-flash-exp`) [00:56–01:34; 05:35–05:54]. Prompt dạng "Phân tích nội dung dưới đây: `{{ $json.body.text }}` … các vấn đề dưới đây: tồn kho, màu sắc, giá bán, bảo hành, đổi trả, phí ship, kích cỡ, size." [01:48–03:42].
- Khó đọc vì kết quả là văn bản tự do → bật **Require Specific Output Format** + node **Structured Output Parser** với JSON ví dụ `{"vande": [...]}` → ra danh sách vấn đề đúng định dạng [03:53–04:29]. Lúc đầu mảng, sau đổi thành **chuỗi** `"vande": "vande1, vande2, vande3"` để ghi một ô Sheet [09:36–10:21].
- Ghi kết quả bằng **Google Sheets → Append Row** (chỉ thêm dòng, không update): bảng **"Vấn đề của khách hàng"** / sheet **"tracking vấn đề"** với 3 cột **nguồn | text | vấn đề** [06:15–08:12; 10:29–10:56].
- Kết luận giảng viên: phần **text** là cách "dễ dàng nhất, rất nhanh, ngắn gọn" để ghi dữ liệu chat vào Sheet; toàn bộ chat trên page sẽ được ghi vào Sheet [06:31–06:39; 10:51–11:01]. ⚠ Theo docs Smax, Default chỉ nhận tin **không khớp trigger khác** (mục 7).

```mermaid
flowchart LR
  S["Smax AI: trigger default + JsonAPI"] -->|"POST: text, source"| W["n8n: Webhook"]
  W -->|"1 item"| C["Basic LLM Chain"]
  G["Google Gemini Chat Model"] -.->|"Model"| C
  P["Structured Output Parser1"] -.->|"Output Parser"| C
  C -->|"output.vande"| GS["Google Sheets: Append Row"]
  GS -->|"nguồn, text, vấn đề"| T["Sheet: tracking vấn đề"]
```

## 2. Lấy dữ liệu mẫu từ Webhook [00:03–00:56]

- Mở workflow **"Tracking vấn đề khách hàng trên smax ai"** (frame 001 [00:10]): **Active**, tab **Executions** (Auto refresh) có hai lần chạy, ví dụ "Succeeded in 0.006s" [00:03–00:12].
- Theo giảng viên: "copy" dữ liệu của lần chạy vừa gửi (đúng ra là dữ liệu của execution) rồi vào Webhook → ra dữ liệu mẫu để cấu hình [00:12–00:17]. Node **Webhook** (frame 002 [00:48]): *Test URL | Production URL*, *HTTP Method* = POST, *Authentication* = None, *Respond* = Immediately, *Options* = "No properties"; bên phải có banner "This data is pinned"; OUTPUT JSON: `headers` (`content-type: application/x-www-form-urlencoded`, `user-agent: axios/1.4.0`…), `params`, `query`, `body.text`, `body.source`, `executionMode: "production"`.
- Vấn đề: tin gốc từ Bài 38 là câu chào ngắn → "không đủ vấn đề" nên giảng viên **sửa trực tiếp output** của Webhook (Edit Output) [00:17–00:51]. Câu mẫu nhập vào `body.text` (giảng viên tự gõ, không phải tin khách thật) [00:30–00:43]: `Bạn ơi cái váy này còn hàng không với có size M không bạn` (frame 002, 006). Sau đó sửa lại thêm chữ "hồng" cho rõ [05:06–05:12; frame 014]: `Bạn ơi cái váy hồng này còn hàng không với có size M không bạn`.
- Lý do (theo giảng viên): dữ liệu quá chung chung thì khó phân tích [00:43–00:51]. `[INFERENCE]` Edit Output là chức năng "pin"/sửa dữ liệu test, không đổi dữ liệu thật từ Smax.

## 3. Node Basic LLM Chain + Google Gemini Chat Model [00:56–03:42]

### 3.1 Thêm node
- Mở panel **AI Nodes** ("Select an AI Node to add to your workflow") với danh sách (frame 003 [01:00]): *AI Templates, AI Agent, OpenAI, Basic LLM Chain, Information Extractor, Question and Answer Chain, Sentiment Analysis, Summarization Chain, Text Classifier, Other AI Nodes* → giảng viên chọn **Basic LLM Chain** [00:56–01:02] (ASR "một cái basic"). Có node mặc định kèm "quần quẻ" (ASR ⚠) mà giảng viên bảo xoá [01:02–01:05].
- Theo giảng viên: chọn **model**, ở đây là model của **Gemini** [01:05–01:16].

### 3.2 Model và Temperature (frame 004 [01:34])
- Node **Google Gemini Chat Model**: *Credential to connect with* (tài khoản Google, lược); *Model* = `models/gemini-1.5-flash-latest`; *Options → Sampling Temperature* đang sửa từ `0,4` (frame 004) [01:20–01:34].
- Theo giảng viên: chọn "1.5 flash" vì "nó chỉ phân tích thôi, không cần quá khó" [01:20–01:27]; Temperature "chọn không cho mình" (= 0) [01:29–01:36]. Frame 016 [05:52] xác nhận *Sampling Temperature* = `0,0` và input debug `temperature: 0`, `model_name: gemini-1.5-flash-latest` (lần chạy cũ).

### 3.3 Prompt của Basic LLM Chain
- Giảng viên bật **Expression** cho ô prompt, kéo trường `body.text` từ INPUT vào ("kéo cái tích này vào") [01:40–02:12]. Cấu hình: *Prompt* = **Define below**, *Text* là expression (frame 005–006 [01:46; 03:18]).
- **Prompt nguyên văn** (frame 006 [03:18], phiên bản đầu, có lỗi chính tả như trên màn hình):

```
Phân tích nội dung dưới đây:
{{ $json.body.text }}

Hãy cho tôi biết vấn đề của nội dung trên là gì trong các vấn đề dưới đây: tồn kho, màu sắc, giá bán, bảo hành, đổi trả, phí ship.

Nếu có vấn đề thì xuất ra còn không thì thôi
```

- Theo giảng viên: sau dấu hai chấm liệt kê "những vấn đề mà các bạn muốn tracking" — tồn kho, màu sắc, giá bán, bảo hành, đổi trả, phí ship…, **ngăn cách bằng dấu phẩy** [02:30–02:57]; "nếu có vấn đề thì xuất ra, còn không có thì thôi" [03:05–03:16].
- Vị trí `Result` hiển thị câu mẫu đã nội suy vào prompt (frame 006) [03:18].

### 3.4 Chạy thử lần đầu (chưa có định dạng)
- Kết quả dạng văn bản tự do, ví dụ (frame 007 [03:40]) khách đang hỏi sản phẩm còn hàng và có size M hay không; "tồn kho và size" [03:20–03:35]. Đầu ra là một ô `text` (frame 008 [03:50]) dạng "Vấn đề trong nội dung là **kích cỡ**. Khách hàng đang hỏi xem váy còn hàng và có size M hay không." [03:44–03:51].
- Theo giảng viên: "nó chưa được định dạng", khó dùng tiếp [03:25–03:30]. Giảng viên **thêm "kích cỡ"** vào danh sách vấn đề [03:38–03:44]; prompt sau đó (frame 008, 016 [03:50; 05:52]) kết thúc bằng `…tồn kho, màu sắc, giá bán, bảo hành, đổi trả, phí ship, kích cỡ, size.` (thêm cả "size" ở lần sửa sau [05:21–05:32]).

## 4. Structured Output Parser — ép định dạng [03:51–06:04]

- Bật **Require Specific Output Format** trên Basic LLM Chain; n8n hiện cảnh báo "Connect an output parser on the canvas to specify the output format you require" (frame 011 [04:44]) [03:51–04:00]. Panel **Output Parsers** (frame 009 [04:00]): *Auto-fixing Output Parser, Item List Output Parser, Structured Output Parser* → giảng viên chọn **Structured Output Parser** [03:59–04:05].
- Node **Structured Output Parser** (frame 010 [04:26]): *Schema Type* = **Generate From JSON Example**. **JSON Example nguyên văn** lần đầu:

```json
{
	"vande": ["vande1", "vande2", "vande3"]
}
```

- Theo giảng viên: sửa thành "vấn đề 1, vấn đề 2, vấn đề 3" [04:06–04:27]. Chạy → "xuất ra định dạng rất là đẹp" [04:27–04:29].
- Kết quả lần chạy (frame 011 [04:44]): `{"output": {"vande": ["kích cỡ"]}}` — chỉ 1 vấn đề; giảng viên nhận thấy thiếu "tồn kho" và nói để mình sửa [04:29–04:58].
- Sau khi sửa dữ liệu mẫu (váy hồng) [05:06–05:16] và thêm "kích cỡ, size" vào prompt [05:21–05:32], frame 015 [05:26]: `"vande": ["tồn kho", "kích cỡ"]`.
- **Đổi model**: giảng viên "thử chuyển một cái model khác xem nó có nhạy hơn không" [05:35–05:44]; ASR "255 plastic" = **2.0 flash exp** ⚠. Frame 016 [05:52]: *Model* = `models/gemini-2.0-flash-exp`; log chạy: `generations[0][0].text` = chuỗi bọc ```json `{"output": {"vande": ["kích cỡ", "size"]}}` ```; `finishReason: "STOP"`; `tokenUsageEstimate`: `completionTokens 22`, `promptTokens 401`, `totalTokens 423`. Input debug cho thấy n8n tự chèn hướng dẫn "You must format your output as a JSON value that adheres to a given "JSON Schema" instance" vào prompt (frame 016).
- Chạy lại → frame 017 [06:00]: `"vande": ["tồn kho", "kích cỡ", "size"]`, "Executed successfully", Execution time ~1740 ms [05:54–06:00]. Theo giảng viên: "tồn kho, cỡ, size … ra định dạng rất đẹp" [05:54–06:02].

## 5. Ghi vào Google Sheets [06:02–08:30; 10:21–11:01]

### 5.1 Tạo Sheet và node
- Theo giảng viên: phân tích xong thì ghi vào Sheet, "thêm một cái node sheet" [06:08–06:22]. Danh sách hành động Google Sheets (frame 018 [06:22]): *Create spreadsheet, Delete spreadsheet, Append or update row in sheet, Append row in sheet, Clear sheet, Create sheet, Delete sheet, Delete rows or columns from sheet, Get row(s) in sheet, Update row in sheet*.
- Node Google Sheets ban đầu mặc định *Resource* = Sheet Within Document, *Operation* = Append or Update Row (frame 019 [06:34]) → đổi thành **Append Row** (frame 023, 031) [07:54–07:58].
- Giảng viên tạo file Google Sheets mới (frame 021–022 [06:54–07:26]): tên **"Vấn đề của khách hàng"**, tab **"tracking vấn đề"**, hàng 1 là tiêu đề: **A1 `nguồn` | B1 `text` | C1 `vấn đề`** [06:59–07:25]. Giảng viên: "3 cái này là dễ nhất"; nguồn = "suộc" (source), text = đoạn nội dung truyền về, vấn đề = kết quả phân tích [07:14–07:25; 08:00–08:12].
- Cấu hình node (frame 023, 031 [08:00; 10:34]): *Resource* = Sheet Within Document; *Operation* = **Append Row**; *Document* = From list → "Vấn đề của khách hàng"; *Sheet* = From list → "tracking vấn đề"; *Mapping Column Mode* = **Map Each Column Manually**; *Options* = No properties. Theo giảng viên: "nó cứ tạo mới thôi, nó không có update" [07:54–07:58].

### 5.2 Values to Send (frame 031 [10:34])
| Cột Sheet | Expression nguyên văn (màn hình) |
|---|---|
| `nguồn` | `{{ $('Webhook').item.json.body.source }}` |
| `text` | `{{ $('Webhook').item.json.body.text }}` |
| `vấn đề` | `{{ $json.output.vande }}` |

- Theo giảng viên: nhớ bật nguồn để biết dữ liệu về từ kênh nào [07:58–08:08]; kéo `text` từ Webhook [08:06–08:12].
- Khi thử kéo từng phần tử mảng, expression `{{ $json.output.vande… }}` hiện `[invalid syntax]` (frame 024 [08:28]) — giảng viên "từ từ để xử lý cái vấn đề này" [08:27–08:35]. ⚠ không rõ chính xác ký tự gõ dở.

### 5.3 Xử lý mảng "vande" thành một ô
- Vấn đề (theo giảng viên): `output.vande` là mảng gồm nhiều mục (`vande[0]`, `vande[1]`, `vande[2]` = "tồn kho", "kích cỡ", "size") nên khó ghi vào Sheet; muốn gộp lại thành một chuỗi "dấu phẩy" [08:33–09:36; 09:36–10:21].
- Cách thử 1 — node **Edit Fields** (Set), frame 025–027 [08:44–09:28]: *Mode* = Manual Mapping; *Fields to Set*: tên `vande`, kiểu String; giá trị expression nguyên văn:

```
{{ Object.values($json["output"]["vande"]).join(', ') }}
```

  Output Edit Fields: `{"vande": "tồn kho, kích cỡ, size"}`; *Include Other Input Fields* tắt [09:08–09:58]. Frame 026 [09:10] còn có thử `{{$('Basic LLM Chain').item.json.output}}` → "[Object: {"vande": ["tồn kho", "kích cỡ", "size"]}]".
- Cách thử 2 (cuối cùng) — **đổi schema parser** thay vì thêm node [09:40–10:21]: tạo **Structured Output Parser1** (frame 028 [09:58]), *Schema Type* = Generate From JSON Example, **JSON Example nguyên văn**:

```json
{
	"vande": "vande1, vande2, vande3"
}
```

  → `vande` là chuỗi chứ không phải mảng. Theo giảng viên: "cho nó thành một dòng như thế này … ghi dễ vào Sheet hơn" [10:15–10:23]. Frame 031 [10:34] cho thấy `output.vande` = `"kích cỡ, size"` (chuỗi) và frame 029 [10:20] canvas: Basic LLM Chain nối **trực tiếp** sang Google Sheets; Edit Fields và Structured Output Parser cũ nằm rời (không nối); **Structured Output Parser1** nối vào chain.
- Giảng viên: "tuỳ vào việc các bạn ghi vào đâu" thì chọn dạng dữ liệu phù hợp [10:08–10:15].

### 5.4 Kết quả trên Sheet (frame 032 [10:44])
- Sau khi chạy node Google Sheets, dòng 2 xuất hiện: cột `nguồn` = chuỗi ID có tiền tố `zlw…` (lược), cột `text` = `Em đây a`, cột `vấn đề` = `kích cỡ, size` [10:29–10:48]. Theo giảng viên: "kích cỡ vào size" đã ghi được; "mình chưa sửa dữ liệu nó thôi" [10:27–10:45].
- ⚠ Cột `text` là câu chào của Bài 38 (`Em đây a`), còn cột `vấn đề` là kết quả của câu hỏi váy/size — hai dữ liệu không cùng một tin (mục 9).
- Canvas cuối (frame 033 [11:11]): **Webhook → Basic LLM Chain → Google Sheets**, Basic LLM Chain có hai sub-node **Google Gemini Chat Model** và **Structured Output Parser1**; workflow vẫn **Active**, trạng thái "Saved"; nút *Test workflow*.

## 6. Cách dùng/đọc kết quả (logic tổng hợp)

- Theo giảng viên: khi cả luồng chạy, "toàn bộ dữ liệu chat trên page của bạn sẽ được ghi vào sheet; cứ ra gì nó sẽ phân tích dữ liệu và ghi vào sheet" [06:31–06:41]. Đây là **tracking**: mỗi tin → một dòng gồm nguồn, tin gốc, danh sách vấn đề do AI gán [07:23–07:25; 10:49–11:01].
- Danh sách "vấn đề" là **do người cấu hình tự liệt kê trong prompt** (tồn kho, màu sắc, giá bán, bảo hành, đổi trả, phí ship, kích cỡ…) — "những vấn đề mà các bạn muốn tracking" [02:36–02:57]; hiện chưa có node lọc tin không có vấn đề (xem mục 9).
- Phần **text** là "dễ dàng nhất", rất nhanh, ngắn gọn [10:49–10:57]; phần call/ghi âm không có trong bài này.

## 7. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Dùng **Basic LLM Chain**, prompt "Define below" bằng expression; bật **Require Specific Output Format** để gắn parser [00:56–02:12; 03:51–04:00] | n8n — Basic LLM Chain: "Use the Basic LLM Chain node to set the prompt that the model will use along with setting an optional parser for the response"; *Prompt* gồm "Take from previous node automatically" hoặc **"Define below"**; *Require Specific Output Format*: khi bật, n8n yêu cầu nối Auto-fixing / Item List / **Structured Output Parser** | **Khớp** (trùng frame 005–011) |
| Structured Output Parser + JSON mẫu `"vande": [...]` → "định dạng rất đẹp" [03:59–04:29] | n8n — Structured Output Parser: *Schema Type* **Generate from JSON Example**: "The node uses the object property types and names. It ignores the actual values. n8n treats every field as mandatory when generating schemas from JSON examples" | **Khớp**; bổ sung: chỉ **tên và kiểu** (mảng vs chuỗi) có tác dụng, giá trị `vande1…` chỉ là mẫu — nên đổi mảng → chuỗi (frame 028) là đổi kiểu schema. Mọi trường **bắt buộc** nên mô hình luôn phải trả `vande` |
| Prompt "Nếu có vấn đề thì xuất ra còn không thì thôi" [03:05–03:16] | n8n — Structured Output Parser: mọi field từ JSON Example là **mandatory** | ⚠ **Mâu thuẫn tiềm ẩn**: khi bật schema bắt buộc, mô hình luôn phải trả `vande` (có thể rỗng/bịa) nên "không có thì thôi" không dừng luồng; node Google Sheets vẫn ghi dòng. Cần node lọc (IF) nếu muốn bỏ tin không có vấn đề `[INFERENCE]` |
| Gemini model `gemini-1.5-flash-latest`, sau đó `gemini-2.0-flash-exp` ("1.5 flash"… "nhạy hơn") [01:20–01:36; 05:35–05:54] | n8n — Google Gemini Chat Model: *Model* "n8n dynamically loads models from the Google Gemini API and you'll only see the models available to your account"; options gồm *Sampling Temperature* (cao hơn = đa dạng hơn, tăng nguy cơ hallucination). Google — Deprecations: bảng Gemini 2.0 liệt kê `gemini-2.0-flash`, `gemini-2.0-flash-001` shutdown **June 1, 2026** (thay bằng `gemini-3.6-flash`); `gemini-2.5-flash` "No shutdown date announced"; trang **không liệt kê** `gemini-1.5-flash-latest` và `gemini-2.0-flash-exp` | ⚠ **Cần cập nhật**: model dùng trong video là phiên bản cũ/thử nghiệm, tên model trong danh sách n8n tuỳ tài khoản; khi làm lại hãy chọn model đang còn trong danh sách (ví dụ dòng 2.5/3.x Flash) — chưa xác minh trạng thái của hai tên model trong video vì trang không nêu |
| Temperature "chọn không" [01:29–01:36] | n8n — *Sampling Temperature*: "A higher temperature creates more diverse sampling, but increases the risk of hallucinations" | **Khớp** (0 = ổn định hơn cho phân loại) `[INFERENCE]` |
| Google Sheets: chọn **Append Row**, "chỉ tạo mới, không update" [07:54–07:58] | n8n — Sheet operations: **Append Row** "append a new row at the end of the data in a sheet"; **Append or Update Row** "update an existing row or add a new row … if a matching entry isn't found"; *Map Each Column Manually*: "Enter Values to Send for each column"; gợi ý dùng **Edit Fields** trước node Sheets để đổi tên trường | **Khớp** |
| Dùng **Edit Fields** với `Object.values(...).join(', ')` rồi bỏ đi [08:44–09:58] | n8n — Edit Fields (Set): "set workflow data… crucial in workflows which expect incoming data from previous nodes, such as when inserting values to Google Sheets or databases"; *Manual Mapping* kéo thả INPUT → expression | **Khớp**; giảng viên cuối cùng chọn cách đổi schema parser để khỏi cần Edit Fields |
| Phân loại "vấn đề" bằng Basic LLM Chain + parser (không dùng Text Classifier/Information Extractor) [00:56–04:29] | n8n — Text Classifier: *Categories* (tên + mô tả), *Allow Multiple Classes To Be True*, *When No Clear Match* = Discard Item hoặc nhánh **Other**; Information Extractor: *Schema Type* gồm From Attribute Descriptions / Generate From JSON Example / Define using JSON Schema | **Bổ sung** `[INFERENCE]`: Text Classifier có sẵn nhiều nhãn và nhánh "Other" cho tin không khớp nên hợp bài toán "tracking vấn đề" hơn; cách của bài vẫn hợp lệ |
| "Toàn bộ dữ liệu chat trên page sẽ được ghi vào sheet" [06:31–06:41] | Smax — Messenger Default: gửi kịch bản khi khách nhắn "bất kỳ nội dung nào vào fanpage… **nhưng không trùng khớp với bất kỳ trigger cụ thể nào khác** (ví dụ: welcome, comment, keyword…)" | ⚠ **Lệch nhẹ** (như Bài 38): chỉ tin không khớp trigger khác đi qua Default → không phải "toàn bộ" |
| Webhook: dữ liệu về `body.text`, `body.source`; `executionMode: production` [00:10–00:48] | n8n — Webhook node: Production URL chạy khi workflow active; dữ liệu xem ở **Executions** | **Khớp** (frame 001–002); chi tiết xem Bài 38 |

Nguồn: [n8n — Basic LLM Chain](https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.chainllm.md) (200); [n8n — Structured Output Parser](https://docs.n8n.io/integrations/builtin/cluster-nodes/sub-nodes/n8n-nodes-langchain.outputparserstructured.md) (200); [n8n — Google Gemini Chat Model](https://docs.n8n.io/integrations/builtin/cluster-nodes/sub-nodes/n8n-nodes-langchain.lmchatgooglegemini.md) (200); [n8n — Google Sheets: Sheet operations](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.googlesheets/sheet-operations.md) (200); [n8n — Edit Fields (Set)](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.set.md) (200); [n8n — Text Classifier](https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.text-classifier.md) (200); [n8n — Information Extractor](https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.information-extractor.md) (200); [n8n — Webhook node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook.md) (200); [Google — Gemini API deprecations](https://ai.google.dev/gemini-api/docs/deprecations) (200); [Smax — Messenger Default](https://tailieu.smax.ai/bot-auto/trigger/facebook/messenger-default.md) (200).

## 8. Nội dung xác nhận hoặc bổ sung từ màn hình

- Xác nhận: workflow **"Tracking vấn đề khách hàng trên smax ai"**; node **Webhook**, **Basic LLM Chain**, **Google Gemini Chat Model**, **Structured Output Parser** → **Structured Output Parser1**, **Edit Fields** (đã bỏ), **Google Sheets** (Append Row); file Sheets **"Vấn đề của khách hàng"**, tab **"tracking vấn đề"**, cột `nguồn`, `text`, `vấn đề` (frame 022, 031, 033).
- Bổ sung: model chat là `models/gemini-1.5-flash-latest` rồi `models/gemini-2.0-flash-exp`; *Sampling Temperature* 0; token một lần chạy 401 prompt + 22 completion = 423 (frame 016); thời gian chạy ~1740 ms (frame 017). Panel AI Nodes có thêm *OpenAI, Information Extractor, Sentiment Analysis, Summarization Chain, Question and Answer Chain, Text Classifier* mà giảng viên không dùng (frame 003). Trong frame 020 [06:44] node Google Sheets có dấu cảnh báo tam giác (chưa cấu hình xong).
- Màn hình hiển thị thời gian "17 Feb at 20:34:10 / 20:30:34" ở Executions (frame 001) và "Start Time: 17 Feb at 20:41:50, Execution Time: 1740 ms" (frame 017).
- **Đã lược (bí mật/PII):** email tài khoản Google của credential (Gemini, Google Sheets) [01:34; 05:52; 06:34]; **URL/Path Webhook n8n** (test + production) và domain instance [00:48; 05:16]; **giá trị `source`** (ID Zalo người dùng, tiền tố `zlw…`) trong Webhook và cột `nguồn` của Sheet [00:48; 10:44]; ID trong URL file Google Sheets (frame 032) [10:44]; ID Execution.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 9. Điểm đã xác minh / cần xem lại

- ASR: "vector này"/"MDN" ⚠ ≈ "dữ liệu này/text này" (không rõ); "mess/mét" = Messenger; "basic mà trên này" = Basic LLM Chain; "quần quẻ" ⚠ ≈ node/query mặc định; "model 1.5 flat/flat" = 1.5 flash; "255 plastic" ⚠ = 2.0 flash exp; "tồn kho/tốn kho/tồn kho này" = tồn kho; "vấn đề/vande"; "suộc" = source; "cái sheet/node sheet" = Google Sheets; "ghi 5 dữ liệu" [10:29] ⚠ không rõ (màn hình có 3 cột).
- ⚠ Prompt gốc nói "Hãy cho tôi biết vấn đề… là gì trong các vấn đề dưới đây" nhưng khi mô hình trả cả "size" (không nằm trong danh sách ban đầu) thì giảng viên thêm "kích cỡ, size" vào danh sách [03:38–03:44; 05:21–05:32]; danh sách bị lẫn "kích cỡ" và "size" (trùng nghĩa) — chất lượng phân loại phụ thuộc cách đặt tên nhãn.
- ⚠ Lần chạy đầu (frame 011) chỉ ra `["kích cỡ"]` trong khi câu hỏi có cả tồn kho; giảng viên chưa giải thích nguyên nhân, chuyển sang đổi model [04:29–05:44]. `[INFERENCE]` kết quả phụ thuộc model/prompt, nên cần test nhiều mẫu trước khi dùng thật.
- ⚠ Dòng Sheet cuối (frame 032): cột `text` = `Em đây a` (Bài 38) nhưng `vấn đề` = `kích cỡ, size` từ tin váy/size; trong Google Sheets node `text`/`nguồn` lấy `$('Webhook').item…` còn `vấn đề` lấy `$json.output.vande` từ Basic LLM Chain, nên hai giá trị có thể đến từ hai lần dữ liệu khác nhau khi test bằng dữ liệu pin/sửa tay `[INFERENCE]`; nên chạy end-to-end bằng tin thật từ Smax để kiểm tra lại.
- ⚠ Giảng viên nói "toàn bộ dữ liệu chat trên page sẽ được ghi vào sheet" — chưa đúng theo docs Smax (mục 7); và chưa thấy bài kiểm chứng bằng tin thật qua Smax (chỉ test thủ công ở n8n) [06:31–06:41].
- ⚠ Không có node lọc (IF) cho tin "không có vấn đề": mọi item đều đi thẳng vào node Google Sheets (frame 033).
- ⚠ [08:27–08:35] expression `[invalid syntax]` (frame 024) và việc bỏ Edit Fields + Structured Output Parser cũ (frame 029 → 033): giảng viên không nói rõ khi nào xoá các node này; theo frame 033 canvas cuối chỉ còn 4 node + parser mới.
- ⚠ Model `gemini-1.5-flash-latest` / `gemini-2.0-flash-exp` có thể không còn dùng được ở thời điểm xem lại; docs Google ghi `gemini-2.0-flash` shutdown 01/06/2026 (mục 7).
- Phần **call/ghi âm** chưa có trong video này; phần **phân tích vấn đề từ nhiều tin của cùng một khách/hội thoại** chưa được nói tới (mỗi tin là một item riêng).
