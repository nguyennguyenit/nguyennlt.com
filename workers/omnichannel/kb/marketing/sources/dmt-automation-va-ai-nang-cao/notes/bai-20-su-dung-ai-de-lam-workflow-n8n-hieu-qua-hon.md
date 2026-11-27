# Bài 20 — DMT: Sử dụng AI để làm workflow n8n hiệu quả hơn

> Nguồn: `videos/Bài 20 DMT – Sử dụng AI để làm workflow n8n hiệu quả hơn.mp4` (20:29). Transcript: `transcripts/bai-20.md`. Ảnh màn hình: `frames/bai-20/` (65 khung hình: sơ đồ tư duy khoá học, bảng NocoDB, canvas n8n, cấu hình node, ChatGPT 4o, API Tester).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức (**n8n**), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên. Phần về ChatGPT/Gemini/Claude/DeepSeek **không đối chiếu được tài liệu OpenAI/Google/Anthropic/DeepSeek** trong bài này (trang help.openai.com trả HTTP 403 khi kiểm tra) — xem mục 8.
> Liên quan: [Bài 16](bai-16-mindset-toi-uu-workflow.md) (mindset: dùng ít node, tránh vòng lặp thừa, batch), [Bài 19](bai-19-workflow-thuc-te-co-su-dung-datatable.md) (datatable + node Code `randomNumber`), [STTTv4 Bài 28](../../stttv4-automation-va-ai/notes/bai-28-su-dung-chat-gpt-de-lam-workflow-automation-hieu-qua-hon.md) (bài cùng chủ đề của khoá trước — không nhắc lại ở đây).

## 1. Tóm tắt

- Mục tiêu bài (theo giảng viên): dùng AI (ChatGPT) để làm workflow n8n "hiệu quả hơn, nhanh hơn, gọn hơn, đỡ mệt hơn"; **không biết code vẫn làm được** vì n8n đã là nocode nhưng vẫn cần chút code ở node Code [00:03–00:52].
- Đề bài ví dụ (hiển thị trong sơ đồ tư duy, frame 005–006): "**Ví dụ: Xoay vòng email để gửi email. Danh sách 1000 email. Dùng 5 mail để gửi hết 1000 email này**" — lý do thực tế (theo giảng viên): 1 mail không gửi hết 1.000 địa chỉ vì **giới hạn gửi**, dễ **vào spam**, và chạm limit; nên mỗi lần gửi random 1 trong 5 mail [01:11–02:08].
- Luồng dựng: NocoDB (Get Many) → **Loop Over Items** → **Code** (số ngẫu nhiên 1–5, do ChatGPT viết) → **Switch** (5 nhánh) → **5 node Gmail** (Send message), mỗi nhánh một địa chỉ Gmail [02:41–07:34; frame 023–024].
- Quy trình "nhờ AI viết code" theo giảng viên: **mô tả việc cần làm** → ChatGPT trả code → **copy → dán vào node Code (JavaScript)** → bấm Test; nếu sai/thiếu, **nhắn tiếp yêu cầu chỉnh** và dán lại [04:09–04:50; 09:17–10:43; 13:02–14:52].
- Ba ví dụ nhỏ khác: tách email + số điện thoại từ chuỗi text bằng regex [07:47–10:43]; cộng các chữ số của một dãy số rồi chia 2 [11:00–14:52]; tách chuỗi số cách nhau dấu phẩy thành **13 item** [15:24–17:10].
- Mẹo prompt chính (giảng viên): **dán JSON đầu vào lấy từ n8n** + câu "viết cho tôi đoạn code trên n8n để …" [12:16–12:47; 15:01–15:15; 18:22–18:38]; "copy dữ liệu đầu vào, yêu cầu làm gì để ra dữ liệu đầu ra" [19:24–19:36].
- Kết bài: khuyên dùng ChatGPT "hoặc những con khác như Gemini, Claude, DeepSeek" như "cánh tay cực dài"; giảng viên nói bản thân dùng AI khá nhiều để viết workflow [19:40–20:15].

```mermaid
flowchart LR
  T["When clicking 'Test workflow'"] --> NC["NocoDB (Row → Get Many, Return All)"]
  NC -->|"3 item (ví dụ)"| LO["Loop Over Items (1 item / vòng)"]
  LO -->|"loop"| CD["Code: random_number 1..5 (ChatGPT viết)"]
  CD --> SW{"Switch (Rules): $json.random_number is equal to 1..5"}
  SW -->|"1"| G0["Gmail (Send message)"]
  SW -->|"2"| G1["Gmail1"]
  SW -->|"3"| G2["Gmail2"]
  SW -->|"4"| G3["Gmail3"]
  SW -->|"5"| G4["Gmail4"]
  G0 -.->|"quay lại vòng"| LO
  G1 -.->|"quay lại vòng"| LO
  G2 -.->|"quay lại vòng"| LO
  G3 -.->|"quay lại vòng"| LO
  G4 -.->|"quay lại vòng"| LO
  AI["ChatGPT 4o: prompt → code"] -.->|"copy / dán"| CD
```

## 2. Bối cảnh và đề bài [00:03–02:43] (frame 001–008)

- Mở bài [00:03–00:23]: "phần cực hay, cực độc … sử dụng AI để làm n8n"; mục này nằm trong sơ đồ tư duy khoá học ở nhánh **Sử dụng AI để làm n8n → Sử dụng AI để làm workflow n8n hiệu quả hơn** (frame 001, 004).
- Theo giảng viên: trước đó đã giới thiệu n8n thuộc dạng nocode nhưng thực tế "phải biết một tí về lập trình"; phần này dành cho người **không biết lập trình** [00:25–00:52].
- Giảng viên gõ đề bài vào sơ đồ tư duy (frame 004–006, [01:03–01:45]): **"Ví dụ: Xoay vòng email để gửi email. Danh sách 1000 email. Dùng 5 mail để gửi hết 1000 email này"**.
- Cơ chế (theo giảng viên): mỗi lần gửi **lấy random 1 trong 5 mail** để gửi lần lượt đến hết 1.000 địa chỉ [01:57–02:08]; thực tế nhiều đề bài kiểu "phải gửi hết N email" [05:34–05:59].
- Dữ liệu email nhận được lưu ở **NocoDB** [03:00–03:06] (frame 007–008): base "Demo n8n", bảng `Table-1`, cột `phone`, `name` (ban đầu 2 dòng), giảng viên thêm cột/dòng email để có 3 dòng [02:41–03:43; frame 012]. Giảng viên nói "điền bừa thông tin" [02:49].

## 3. Dựng workflow xoay vòng email [02:41–07:34]

### 3.1 NocoDB — lấy toàn bộ danh sách [03:00–03:46; 03:46–04:04] (frame 010–014)

- Thêm node NocoDB: danh sách action hiện **Create a row / Delete a row / Get a row / Get many rows / Update a row** (5 actions) và 2 trigger (On a Schedule, On a Webhook call) (frame 010) [03:00–03:12].
- Cấu hình (frame 011, 013): **Resource: Row**; **Operation: Get Many**; **Base Name: Demo n8n**; **Table Name: Table-1**; **Return All: bật**; **Download Attachments: tắt**; Options: No properties. (Credential và workspace không chép.)
- Theo giảng viên: Get Many với Return All = bật "sẽ quét toàn bộ mail ra" [03:19–03:29]; thêm 1 dòng (test C) rồi test lại thì ra **3 dòng** [03:29–03:46]; canvas hiển thị "3 items" ở đầu ra NocoDB (frame 014).

### 3.2 Code — số ngẫu nhiên 1–5 do ChatGPT viết [03:46–05:02] (frame 015–017)

- Ý tưởng [03:46–04:03]: tạo random từ 1 đến 5; mỗi số ứng với 1 luồng khác nhau.
- **Prompt nhập vào ChatGPT (nguyên văn, frame 015):** `Viết cho tôi đoạn code trong n8n để xuất ra ngẫu nhiên số từ 1 đến 5` [04:09–04:29]. Công cụ trên màn hình: **ChatGPT 4o** (tên model ở đầu cửa sổ chat, frame 015).
- Câu trả lời của ChatGPT (frame 015): "Bạn có thể sử dụng **Function node** trong n8n với đoạn code sau để xuất ra một số ngẫu nhiên từ 1 đến 5:"

  ```javascript
  return [
    {
      json: {
        random_number: Math.floor(Math.random() * 5) + 1
      }
    }
  ];
  ```

  Giải thích kèm theo (frame 015): `Math.random()` tạo số ngẫu nhiên 0 đến <1; `Math.random() * 5` tạo số 0 đến <5; `Math.floor(... + 1)` đảm bảo số nằm trong khoảng từ 1 đến 5; "Bạn có thể sử dụng giá trị `random_number` trong các node tiếp theo của workflow".
- Giảng viên thêm node Code, dán vào, bấm test: mỗi lần chạy ra một số khác (ví dụ "5", "1", "15" theo ASR ⚠) [04:33–04:57]. Cấu hình hiển thị (frame 017): **Mode: Run Once for All Items**, **Language: JavaScript**; đầu ra trường `random_number`.
- Giảng viên nói thao tác này "dành cho các bạn không biết code" [04:33–04:43].

### 3.3 Switch — 5 đường [05:02–05:59] (frame 018–021)

- Thêm node **Switch** (tìm "sw", frame 018); **Mode: Rules**; thêm 5 **Routing Rules**, mỗi rule: `{{ $json.random_number }}` — **is equal to** — 1 / 2 / 3 / 4 / 5; **Rename Output** tắt; **Convert types where required** tắt (frame 019–021) [05:13–05:59].
- Theo giảng viên: nếu Random = 1 chạy ra một đường, = 2 chạy ra đường khác, v.v. [05:13–05:34].

### 3.4 Gmail ×5 và vòng lặp [05:59–07:34] (frame 022–024)

- Mỗi nhánh Switch nối với một node **Gmail → Send a message** (frame 022: danh sách 26 Gmail actions); trên canvas có **Gmail, Gmail1, Gmail2, Gmail3, Gmail4** (subtitle "send: message"), icon cảnh báo trên các node (chưa gán credential — frame 023–024; `[INFERENCE]`).
- Theo giảng viên: mỗi Gmail dùng **một địa chỉ Gmail khác nhau** để gửi, nên mỗi lần chạy sẽ gửi bằng một mail khác [06:06–06:26].
- **Loop Over Items**: do dữ liệu có nhiều item (ví dụ 3), giảng viên thêm vòng lặp để **mỗi vòng lấy một item** — "thường mình sẽ để lên một" (batch size 1) [06:33–06:50]. Canvas (frame 023): *Trigger → NocoDB → Loop Over Items → Code → Switch → 5 Gmail*; đầu ra các Gmail nối ngược về Loop Over Items (frame 024).
- Giảng viên: node **done** của Loop (ASR "nốt đôn") là khi xử lý xong tất cả [07:03–07:16]; "gửi 1.000 mail bằng 5 địa chỉ Gmail" thì vòng lặp chạy từ 1 đến hết 1.000 dòng [07:16–07:34].
- Không chạy thật việc gửi mail trong video (chỉ dựng canvas, frame 023–024) — các node Gmail mang cảnh báo.

## 4. Ví dụ 2 — Tách email và số điện thoại bằng regex [07:47–10:43] (frame 025–033)

- Đầu vào: node **Edit Fields** (Mode: Manual Mapping) chứa một trường chuỗi tên `text` (nội dung: một đoạn gồm tên, email và số điện thoại — **không chép**) (frame 026) [07:49–08:18].
- **Prompt (nguyên văn theo transcript, [08:23], ASR "text" = "tách" ⚠):** `Viết cho tôi đoạn code trong N8N để tách email và phone ra và xuất nó ra ngoài`. Giảng viên nhấn mạnh: "nạp dữ liệu vào, xử lý rồi trả ra"; không cần đọc hiểu, copy dán [08:44–09:02].
- Code ChatGPT trả về (frame 027):

  ```javascript
  // Lấy dữ liệu đầu vào từ node trước
  const input = items[0].json.text || "";

  // Biểu thức regex để tách email và số điện thoại
  const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
  const phoneRegex = /\b\d{9,15}\b/g;  // Tách số điện thoại có 9-15 chữ số

  // Tìm email và số điện thoại trong chuỗi
  const emails = input.match(emailRegex) || [];
  const phones = input.match(phoneRegex) || [];

  return [
    {
      json: {
        emails: emails,
        phones: phones
      }
    }
  ];
  ```

  Giải thích (frame 027): lấy chuỗi `text` từ input; dùng regex tìm email và số điện thoại; nhiều kết quả thì xuất ra danh sách (`Array`); không tìm thấy thì trả mảng rỗng `[]`.
- Giảng viên thêm node **Code** (trong ảnh tên **Code1**) và chọn **JavaScript** ("ai biết Python thì chọn Python") [09:02–09:17]; chạy ra `emails: [...]` và `phones: [...]` (frame 028).
- **Chỉnh lần 1** [09:17–09:40]: yêu cầu "email xuất ra được in hoa toàn bộ" → code đổi thành `const emails = (input.match(emailRegex) || []).map(email => email.toUpperCase());` (frame 029) → dán lại → email ra chữ in hoa (frame 030). Giải thích trên màn hình: ".map(email => email.toUpperCase()): Chuyển toàn bộ email sang chữ in hoa".
- **Chỉnh lần 2** [09:47–10:36] — giảng viên đọc yêu cầu: lấy **phần trước `@gmail.com`** của email, **nối với phone bằng dấu gạch ngang**, xuất ra tham số tên **`test`**. Code (frame 031):

  ```javascript
  const emailRegex = /[a-zA-Z0-9._%+-]+@gmail\.com/g;
  const phoneRegex = /\b\d{9,15}\b/g;  // Tách số điện thoại có 9-15 chữ số
  // ... (emails, phones như trên)

  // Lấy phần trước @gmail.com từ email
  const extractedEmails = emails.map(email => email.split("@")[0]);

  // Ghép email với số điện thoại bằng dấu "-"
  const testResults = extractedEmails.map((email, index) => {
    return `${email}-${phones[index] || ""}`;  // Nếu không có phone, chỉ lấy email
  });

  // Xuất kết quả
  return [
    {
      json: {
        test: testResults
      }
    }
  ];
  ```

  Kết quả: trường `test` = mảng chuỗi dạng `<phần trước @>-<số điện thoại>` (frame 032; giá trị thật không chép) [10:31–10:41].
- Giảng viên chốt: "đây là lợi ích khi sử dụng AI để làm code"; muốn đổi đầu vào chỉ cần sửa lại dữ liệu rồi chạy lại [10:38–10:43; frame 033].

## 5. Ví dụ 3 — Cộng các chữ số rồi chia 2 [11:00–15:15] (frame 035–051)

- Chuẩn bị đầu vào [11:00–11:44]: tạo node **Webhook**, dùng **API Tester** (trang test do giảng viên dựng) gửi **POST**, tab **Body → Form-Data**, trường `number` = một dãy số (12 chữ số — không chép). Phản hồi API Tester: Status 200, `"massage": "Workflow was started"` (nguyên văn trên màn hình, sai chính tả "massage") (frame 037). Webhook ở chế độ **Respond: Immediately** (frame 038). Giảng viên bật test, bắn dữ liệu, rồi **pin** dữ liệu lại để dùng tiếp [11:31–11:38; frame 038]. Đầu ra Webhook có `headers`, `params`, `query`, `body: { number }`, `webhookUrl`, `executionMode: test` (URL không chép).
- Bài toán: "tính tổng mấy cái số này với nhau" [11:38–11:55].
- **Cách làm (theo giảng viên) [11:55–12:47]:** bấm copy toàn bộ output JSON của Webhook → **tạo chat mới** trong ChatGPT → dán JSON vào → viết yêu cầu. Cấu trúc prompt thể hiện trên màn hình (frame 049–050):
  - Dòng đầu: `Tôi có đoạn mã sau được trả từ json trong n8n` (transcript ASR: "được trả từ JSON trong n8n" [12:16]).
  - Tiếp theo: toàn bộ JSON của Webhook (header, body…).
  - Dòng cuối: `Viết cho tôi đoạn code trên n8n để tính tổng number trong body` [12:26–12:47].
- Kết quả lần 1 (frame 040): code chỉ `parseInt` giá trị `body.number` rồi trả `[{ total }]` — đầu ra `total` = chính số đó (ChatGPT hiểu "tổng" không phải cộng chữ số) `[INFERENCE]` từ frame 040 (đầu ra khớp số đầu vào).
- **Prompt chỉnh (nguyên văn, frame 041):** `Tôi muốn cộng tổng các chữ số có trong dẫy số number đó và xuất ra` [13:02–13:25]. Code ChatGPT trả về ("Code cho Function Node", frame 041):

  ```javascript
  // Lấy dữ liệu đầu vào từ node trước đó
  const inputData = $json;

  // Kiểm tra xem body có chứa trường number hay không
  if (inputData.body && inputData.body.number) {
      // Lấy giá trị number dưới dạng chuỗi
      const numberStr = inputData.body.number.toString();

      // Tính tổng các chữ số
      const total = numberStr.split('').reduce((sum, digit) => sum + parseInt(digit, 10), 0);

      return [{ total }];
  } else {
      return [{ error: "Không tìm thấy trường number trong body." }];
  }
  ```

  Giải thích (frame 041, 047): lấy `number` từ `body` và chuyển thành chuỗi; `.split('')` tách từng chữ số; `.reduce()` cộng tất cả; trả kết quả.
- Chạy với dãy số mới (API Tester gửi giá trị 10 chữ số, frame 044 — không chép): Code ra `"total": 30` (frame 045) [13:52–14:06]. Với dãy cũ, Code ra **35** [13:42; frame 043].
- Giảng viên thừa nhận "hơi ngại tính lắm nhưng chắc GPT làm đúng" [14:06–14:22] (xem ⚠ mục 9 về ví dụ minh hoạ của ChatGPT ghi 31).
- **Prompt chỉnh tiếp (nguyên văn, frame 046):** `tôi muốn kết quả này chia cho 2 và xuất ra` [14:22–14:36]. Code thêm (frame 047):

  ```javascript
  // Chia kết quả cho 2
  const result = total / 2;

  return [{ total, result }];
  ```

  Đầu ra (frame 048): `"total": 30`, `"result": 15` [14:36–14:51].
- Công thức prompt giảng viên chốt [14:51–15:15]: "**Tôi có đoạn mã sau được trả về từ JSON trong n8n** [dán JSON] → **Viết cho tôi đoạn code trên n8n để làm gì đó**"; dữ liệu khó hơn AI vẫn làm được.

## 6. Ví dụ 4 — Tách một chuỗi số thành nhiều item [15:24–17:21] (frame 052–055)

- Đầu vào: API Tester đổi sang **Raw (JSON)** với body `{"number": "1,2,3,4,5,6,7,5,1234,2345,65234,23432,5"}` (frame 052); Webhook nhận `body.number` là chuỗi trên, `content-type: application/json` (frame 053) [15:24–16:06].
- **Prompt (nguyên văn, frame 054):** `Viết cho tôi đoạn code trên n8n để xuất ra mỗi số là 1 item` (sau khi dán JSON của Webhook) [16:10–16:35]. Giảng viên giải thích: mỗi số một dòng/một item [16:35–16:45].
- Code trong node Code (frame 055):

  ```javascript
  // Lấy dữ liệu từ input
  const inputData = items[0].json;

  // Kiểm tra xem body.number có tồn tại không
  if (inputData.body && inputData.body.number) {
      // Chuyển chuỗi số thành mảng bằng cách tách dấu phẩy
      const numbers = inputData.body.number.split(',').map(num => num.trim());

      // Tạo mảng output chứa từng số là một item
      return numbers.map(number => ({ json: { number: number } }));
  } else {
      // Nếu không có dữ liệu, trả về item rỗng
      return [{ json: { error: "No numbers found" } }];
  }
  ```

- Kết quả: **13 items** (trang 1/2, mỗi item `{ "number": "…" }`) [16:45–17:11; frame 055]; đầu vào chỉ có **1 item**, nhiệm vụ đoạn code là xuất ra 13 item [16:57–17:09]. Giảng viên: "dùng AI rất mạnh" [17:13–17:20].

## 7. Ví dụ 5 — Chữ hoa/thường và cách xử lý khi code không chạy [17:22–19:36] (frame 056–062)

- **Prompt (nguyên văn, frame 056):** `Viết cho tôi đoạn code trong n8n để chuyển chữ thường thành chữ in hoa` [17:22–17:33]. ChatGPT trả code dùng `items[0].json` và `inputData.text` (`toUpperCase()`), trả `{ original, uppercase }` hoặc lỗi `"No text found"`.
- Giảng viên đặt `name` (tên người mẫu — không chép) vào Webhook rồi chạy; **không chạy được** [17:44–18:07]: đầu ra trong Code là `{"error": "No text found"}` (frame 058) vì dữ liệu nằm ở `body.name`, không phải `text`.
- **Cách xử lý (theo giảng viên) [18:15–19:05]:** nhắn lại có kèm JSON từ Webhook: `Tôi có đoạn JSON trong n8n …` + **prompt (nguyên văn, frame 059):** `Viết cho tôi đoạn code trong n8n để chuyển "name" thành chữ in hoa và chữ thường`.
- Code mới (frame 060, 062):

  ```javascript
  // Lấy dữ liệu đầu vào từ items[0]
  const inputData = items[0].json;

  // Kiểm tra xem có dữ liệu name không
  if (inputData.body && inputData.body.name) {
      const originalName = inputData.body.name;

      // Chuyển thành chữ in hoa
      const upperCaseName = originalName.toUpperCase();

      // Chuyển thành chữ thường
      const lowerCaseName = originalName.toLowerCase();

      // Trả về kết quả với cả 3 dạng
      return [{
          json: {
              original: originalName,
              uppercase: upperCaseName,
              lowercase: lowerCaseName
          }
      }];
  } else {
      // Nếu không có name, trả về lỗi
      return [{ json: { error: "No name found" } }];
  }
  ```

  Kết quả (frame 060, [19:05–19:17]): một item với `original`, `uppercase`, `lowercase` (giá trị mẫu không chép). Canvas cuối (frame 061): **Webhook → Code** (cạnh nhãn "POST").
- Bài học (theo giảng viên): "copy dữ liệu đầu vào, yêu cầu làm gì để ra dữ liệu đầu ra, và đầu ra như thế nào — yêu cầu hết và cho ChatGPT làm" [19:24–19:36].

## 8. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Nhờ ChatGPT viết code rồi dán vào node **Code** (JavaScript) [04:09–04:50] | n8n docs — *Get coding help from AI*: Code node có tab **Ask AI** (gọi ChatGPT sinh code) nhưng **chỉ trên n8n Cloud, không có ở self-hosted**; khuyên dùng AI làm **điểm khởi đầu**, rồi chỉnh sửa; "AI-generated code may work without changes, but you may have to edit it" | **Khớp về tinh thần**; giảng viên dùng ChatGPT ngoài (chat riêng) rồi copy/dán — không dùng tab Ask AI (không thấy trên màn hình, frame 017/040). Bổ sung: tài liệu n8n coi code AI là bản nháp cần kiểm tra |
| Prompt: dán JSON đầu vào + nói rõ cần làm gì [12:16–12:47; 15:01–15:15; 18:22–18:38] | n8n docs — *Get coding help from AI*, mục *Writing good prompts*: cho **ví dụ đầu ra mong muốn**, mô tả **các bước xử lý**, tránh mơ hồ, nói rõ đầu ra; "the AI doesn't know your data, just the schema" | **Khớp** (dán JSON = cung cấp dữ liệu/schema); giảng viên chưa nhắc **cho ví dụ đầu ra mong muốn** — bổ sung từ docs |
| Code phải trả đúng cấu trúc item (`[{ json: {...} }]`) [04:09–04:29] | n8n docs — *Understand n8n's data structure*: dữ liệu giữa node là **mảng object có khoá `json`**; trong Code/Function node, từ 0.166.0 n8n tự thêm `json` và bọc mảng nếu thiếu | **Khớp**; ví dụ `return numbers.map(number => ({ json: { number } }))` (frame 055) đúng cấu trúc |
| ChatGPT trả lời "Function node" nhưng giảng viên dán vào node **Code** [04:33–04:43; 09:02–09:15] | n8n docs — *Using the Code node*: "The **Code node replaces the Function and Function Item nodes** from n8n 0.198.0" | **Khớp** (dán vào Code node là đúng); lưu ý ChatGPT gọi tên node đã cũ. Code vẫn chạy được trong video (frame 017, 028, 043) |
| Code node: Mode **Run Once for All Items**, Language **JavaScript**; "ai biết Python thì chọn Python" [09:07–09:17] | n8n docs — *Using the Code node*: 2 mode (All Items là mặc định, Each Item); JavaScript + Python; **Python Pyodide (legacy) bị gỡ từ n8n 2.0**, Python native (task runner) có khác biệt (chỉ `_items`/`_item`, không có đa số built-in); trên Cloud Python không import được thư viện | **Cần bổ sung**: lời "chọn Python" đúng với bản n8n có Python nhưng code ChatGPT sinh ra trong bài đều là JavaScript; Python phụ thuộc phiên bản n8n |
| Switch 5 rule `{{ $json.random_number }}` is equal to 1..5 để chia 5 đường [05:02–05:59] | n8n docs — *Switch node*: Mode **Rules** (mỗi rule một output) hoặc **Expression** (một biểu thức trả về chỉ số output) | **Khớp**; `[INFERENCE]` có thể gọn hơn bằng mode **Expression** hoặc bỏ Switch nếu chỉ cần chọn tài khoản (xem mục 10) |
| Loop Over Items, 1 item/vòng, node `done` khi xong [06:33–07:34] | n8n docs — *Loop Over Items (Split in Batches)*: mỗi vòng trả `Batch Size` item qua output **loop**, xong thì gộp qua output **done**; "often you don't need the Loop Over Items node" vì node tự xử lý nhiều item | **Khớp** về cách dùng; ⚠ docs nhắc phần lớn node tự lặp theo item, chỉ cần Loop khi có ngoại lệ/rate limit (liên quan [Bài 16](bai-16-mindset-toi-uu-workflow.md): tránh vòng lặp không cần thiết) |
| Mỗi Gmail dùng địa chỉ khác để tránh limit/spam [01:51–02:08; 06:06–06:26] | n8n docs — *Gmail node*: node hỗ trợ gửi/nhận mail qua credentials Google | **Khớp** về node; **giới hạn gửi và rủi ro spam của Gmail không được n8n docs nêu** — không đối chiếu được tài liệu Google trong bài này, giữ là lời giảng viên |
| Webhook "Respond: Immediately" → API Tester thấy `Workflow was started` [11:44; frame 037–038] | n8n docs — *Webhook node*: Respond Immediately trả về thông báo bắt đầu workflow | **Khớp** (hành vi hiển thị trên màn hình) |
| ChatGPT/Gemini/Claude/DeepSeek là "cánh tay cực dài, cực mạnh" [19:40–20:02] | — | ⚠ **Chưa xác minh bằng tài liệu chính thức**: đây là nhận định chủ quan; trang trợ giúp OpenAI trả 403, không đối chiếu Google/Anthropic/DeepSeek. Bằng chứng trong video: code sinh ra có lúc sai ngữ cảnh (mục 7) |
| n8n có trợ lý AI tích hợp (Ask n8n AI / Ask AI trong Code) | n8n docs — *Use Ask n8n AI*: hỗ trợ debug, hỏi đáp n8n, coding/SQL/JSON, expression; ghi chú: "no longer actively developed" | **Bổ sung** (không có trong bài): giảng viên chỉ dùng ChatGPT bên ngoài, không dùng trợ lý tích hợp |

Nguồn: [n8n docs — Get coding help from AI](https://docs.n8n.io/code/ai-code.md); [n8n docs — Using the Code node](https://docs.n8n.io/code/code-node.md); [n8n docs — Understand n8n's data structure](https://docs.n8n.io/data/data-structure.md); [n8n docs — Switch node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.switch.md); [n8n docs — Loop Over Items](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.splitinbatches.md); [n8n docs — Gmail node](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.gmail.md); [n8n docs — NocoDB node](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.nocodb.md); [n8n docs — Webhook node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook.md); [n8n docs — Use Ask n8n AI](https://docs.n8n.io/manage-cloud/ai-assistant.md) (tất cả trả HTTP 200 khi kiểm tra).

## 9. Nội dung xác nhận hoặc bổ sung từ màn hình

- **Đề bài** gõ trong sơ đồ tư duy chỉ rõ trong khung hình: "Ví dụ: Xoay vòng email để gửi email. Danh sách 1000 email. Dùng 5 mail để gửi hết 1000 email này" (frame 005–006, 063–065). Sơ đồ tư duy hiển thị các nhánh: Workflow → Mindset tối ưu workflow, Datatable, **Sử dụng AI để làm n8n**, Các node về AI trong n8n, Ví dụ workflow (frame 001, 063).
- **Công cụ AI:** chỉ thấy **ChatGPT 4o** (giao diện ChatGPT, tiếng Việt); Gemini, Claude, DeepSeek chỉ được **nhắc miệng** [19:48–19:52], không demo.
- **Node n8n xuất hiện:** NocoDB (Get Many), Loop Over Items, Code, Switch, Gmail ×5 (Send message), Edit Fields (Manual Mapping), Webhook (POST, Respond: Immediately), trigger "When clicking 'Test workflow'".
- Prompt/đầu ra chỉ có trên màn hình, không có trong transcript: câu `Viết cho tôi đoạn code trên n8n để xuất ra mỗi số là 1 item` đầy đủ, mã nguồn từng đoạn, `"total": 30`/`"result": 15`, `random_number`, `"No text found"`, 13 items, 5 rule Switch, 5 node Gmail có cảnh báo.
- API Tester: POST, tab Body với Form-Data hoặc Raw (JSON), vùng Phản hồi "Status: 200 OK" (frame 036–037, 044, 052, 057).
- ChatGPT trong ảnh hiển thị phần giải thích tiếng Việt kèm nhãn "Function Node" — xem mục 8.
- **Không chép:** dãy số/số điện thoại mẫu trong Webhook và API Tester, email/số điện thoại/tên trong bảng NocoDB, trong node Edit Fields và trong đầu ra Code, tên người dùng mẫu ở ví dụ chữ hoa/thường, URL webhook (test) và domain instance n8n, tên credential NocoDB, workspace/tên base nội bộ, ảnh đại diện/tài khoản ChatGPT, lịch sử các cuộc chat khác ở thanh bên.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua; khung cuối (frame 065) chỉ là sơ đồ tư duy.

## 10. Điểm đã xác minh / cần xem lại

- ASR: "cuộc follow/gục follow" = workflow; "nốt" = node; "N8N/tấm nào/HL8N/L8N" = n8n; "chat GPT/Charity/chai GPT" = ChatGPT; "cốt" = code; "NoCodeB/NoCodeDB" = NocoDB; "Cloudy" ⚠ = Claude; "DeepSix" ⚠ = DeepSeek; "text" [08:23] ⚠ = tách; "Squig/Squid" ⚠ [05:02] = Switch; "webhub" = webhook; "Meal" = mail; "nốt đôn" = node done; "lốp" = loop; "giây sơn" = JSON; "upscale" [19:17] ⚠ = uppercase; "ghép" [03:09] ⚠ = Get Many / ghép dòng.
- ⚠ [05:13–05:34] giảng viên mô tả "random từ 1 đến 5" bằng "ứng với 1 số chạy ra 1 luồng"; trên màn hình có **5 rule** nhưng chỉ thấy rõ rule 1–5 qua cuộn (frame 021) — đã đối chiếu 5 node Gmail ở frame 023.
- ⚠ [04:50–04:57] số liệu kết quả khi bấm test liên tiếp ("5", "1", "15") không rõ; theo cấu hình code, kết quả hợp lệ chỉ từ 1 đến 5 — `[INFERENCE]` "15" là ASR ghép "1" và "5".
- ⚠ **ChatGPT tự mâu thuẫn số học [13:30–14:22]:** ví dụ minh hoạ ChatGPT ghi cho dãy 12 chữ số cộng ra **31**, nhưng cộng đúng các chữ số đó là **35** (đúng với đầu ra n8n 35 ở [13:42]). Code đúng, **phần giải thích bằng lời sai** → không tin phần diễn giải số học của AI; luôn đối chiếu đầu ra thực tế. Giảng viên nói "chắc GPT làm đúng" nhưng chưa tự kiểm tra tay [14:06–14:22].
- ⚠ **Lần 1 hiểu sai yêu cầu:** "tính tổng number trong body" ban đầu ra `total` = chính số đó (frame 040); phải nhắn lại "cộng tổng các chữ số" [13:02]. Bài học: prompt phải rõ nghĩa (tránh mơ hồ — khớp khuyến nghị n8n).
- ⚠ **Code sai ngữ cảnh dữ liệu [17:44–19:17]:** bản `chữ hoa` đọc `inputData.text` trong khi dữ liệu ở `body.name` → lỗi "No text found"; giảng viên sửa bằng cách dán JSON đầu vào để AI biết cấu trúc — khớp khuyến nghị n8n "AI chỉ biết schema" (mục 8).
- ⚠ **Regex email cứng `@gmail\.com`** [09:47–10:36]: khi chỉ nhờ lấy phần trước `@gmail.com`, ChatGPT thu hẹp `emailRegex` chỉ còn Gmail (frame 031) → email khác domain sẽ không được tách; ghép email với phone bằng **chỉ số `index`** (`phones[index]`) chỉ đúng nếu số lượng/thứ tự email và phone khớp nhau — `[INFERENCE]`, không được giảng viên nhắc.
- ⚠ **Tên node "Function node" của ChatGPT** đã lỗi thời (Code node thay thế từ n8n 0.198.0 — mục 8); code vẫn chạy trong node Code của bản n8n trên màn hình.
- ⚠ **Python:** giảng viên gợi ý chọn Python nếu biết [09:15]; Pyodide bị gỡ từ n8n 2.0 và Python native có hạn chế (mục 8) — kiểm tra phiên bản n8n trước khi dùng.
- ⚠ Workflow xoay vòng email **chưa chạy thật** (Gmail chưa gán credential, canvas có cảnh báo). Một số điểm kỹ thuật `[INFERENCE]` cần kiểm tra nếu triển khai: Code đặt **sau** Loop Over Items nên mỗi vòng random 1 lần (đúng ý đồ), nhưng Code trả 1 item mới không giữ liên kết item (item linking) với dòng email hiện tại — cần tham chiếu dữ liệu từ Loop khi điền người nhận (docs n8n: tự xử lý item linking khi số item vào/ra khác nhau); Switch không có **Fallback Output** nên nếu `random_number` ngoài 1–5 thì item bị bỏ qua (docs: Fallback mặc định None).
- ⚠ Giới hạn gửi/spam của Gmail và rủi ro khoá tài khoản khi xoay nhiều mail gửi hàng loạt **không được bài bàn tới**; chưa có tài liệu Google/OpenAI được đối chiếu trong bài này.
