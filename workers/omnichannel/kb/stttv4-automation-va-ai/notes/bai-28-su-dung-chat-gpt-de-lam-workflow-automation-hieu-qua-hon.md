# Bài 28 — STTTv4: Sử dụng ChatGPT để làm workflow automation hiệu quả hơn

> Nguồn: `videos/Bài 28 STTTv4 – Sử dụng Chat GPT để làm workflow automation hiệu quả hơn.mp4` (13:47). Transcript: `transcripts/bai-28.md`. Ảnh màn hình: `frames/bai-28/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ hoặc nội dung cần xem lại/đối chiếu.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của công cụ (n8n, OpenAI/ChatGPT, Lark, Meta, Zalo OA/ZNS), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên. Bài này chỉ dùng tới n8n và OpenAI/ChatGPT (không có thao tác Lark/Meta/Zalo).
> Tiếp nối [Bài 27](bai-27-midset-toi-uu-workflow.md) (mindset tối ưu workflow); node Set/Code ở [Bài 24](bai-24-cac-node-hay-dung-trong-automation.md); biểu thức/tham chiếu node ở [Bài 25](bai-25-nguyen-tac-khi-dung-cac-node-co-ban.md).

## 1. Tóm tắt

- Giảng viên **không phải dân code**; khi làm automation trên n8n gặp vấn đề gì không biết thì **hỏi ChatGPT nhiều nhất** [00:11–00:34]. Bài demo cách hỏi để ChatGPT viết code/biểu thức cho node **Code** và node **Set (Edit Fields)** [00:40–00:56].
- **Công thức prompt (theo giảng viên):** nói rõ *"tôi truyền tham số `text` từ JSON trong n8n"* + *việc cần làm* → ChatGPT trả đoạn JavaScript → copy dán vào node Code → Test [01:30–02:53].
- **Ví dụ 1 — chữ thường → IN HOA:** dán code vào Code node; hoặc dùng biểu thức `.toUpperCase()` ngay trong node Set [02:23–05:13].
- **Lưu ý tham chiếu dữ liệu:** `$json.text` chỉ lấy từ node **liền trước**; nếu cách nhiều node (hoặc có node trống chen giữa) thì phải **chọn đúng node** `$('Edit Fields').item.json["text"]` — cách này ổn định hơn, giảng viên ưu tiên dùng [03:41–06:23].
- **Ví dụ 2 — tách số điện thoại và email** từ một đoạn text bằng regex (`.match(...)`) [06:28–10:00].
- **Ví dụ 3 — xuất thời gian hiện tại**: code ChatGPT đưa lần đầu báo lỗi → báo lại "không chạy được" → có code mới → yêu cầu đổi định dạng `hh:mm:ss DD/MM/YYYY` [10:14–12:32].
- Kết luận: ChatGPT + n8n "cực kỳ mạnh", quan trọng là cách diễn đạt/khai thác; giảng viên ước chừng **~90% yêu cầu/ý tưởng** của mình ChatGPT xử lý được (theo giảng viên) [12:32–13:29].

## 2. Sơ đồ

Workflow demo "My workflow 54" (frame 001, 009, 037) và vòng lặp hỏi–dán–test–báo lỗi:

```mermaid
flowchart LR
  A["When clicking Test workflow"] --> B["Edit Fields (Set): text = đoạn mẫu"]
  B --> C["Code: toUpperCase / thời gian"]
  B --> D["Edit Fields1 (Set): biểu thức toUpperCase, match phone, match email"]
```

```mermaid
flowchart LR
  P["Viết prompt: tham số text từ JSON trong n8n + việc cần làm"] --> G["ChatGPT trả JavaScript"]
  G --> N["Copy dán vào node Code / biểu thức trong Set"]
  N --> T["Test step"]
  T -->|"chạy đúng"| OK["Dùng tiếp"]
  T -->|"lỗi"| R["Báo lại cho ChatGPT: không chạy được"]
  R --> G
```

- Ở frame 009 (≈04:05) workflow còn có nhánh: Edit Fields → **Edit Fields2** (node Set trống) → **Code**, và Edit Fields → **Edit Fields1**; cuối video (frame 037) gọn lại còn Edit Fields → {Edit Fields1, Code}.

## 3. Cách đặt câu hỏi cho ChatGPT [00:40–02:53] (frame 001–006)

- Giảng viên mở ChatGPT bản **3.5, chưa đăng nhập** (frame 004) — hiện banner "Don't share sensitive info. Chats may be reviewed and used to train our models" (frame 011) [không được giảng viên đề cập].
- Node Set (**Edit Fields**, Manual Mapping) có 1 trường String **`text`** = một chuỗi mẫu (tên giảng viên) (frame 002) [01:01–01:19]. Mục tiêu: đổi sang chữ in hoa [01:06–01:20].
- **Prompt đã gõ** (nguyên văn, frame 004) [01:30–02:16]:

```text
Tôi truyền tham số text từ json trong n8n. Viết cho tôi cách để chuyển chữ thường thành chữ in hoa trong n8n
```

- ChatGPT trả lời hướng dẫn dùng **node "Function"** (tạo workflow → thêm node Function → viết trong "Function Code" → nối node → chạy) kèm đoạn JavaScript sau (nguyên văn, frame 004/006) [02:16–02:38]. Giảng viên **không dùng node Function** mà tự thêm node **Code** (`{}`) để dán [02:41–02:50]:

```js
const text = $json.text; // Lấy giá trị của tham số text từ JSON

// Chuyển đổi chữ thường thành chữ in hoa
const textInUpperCase = text.toUpperCase();

return { textInUpperCase }; // Trả về kết quả là chữ in hoa
```

- Node Code cấu hình: Mode **Run Once for All Items**, Language **JavaScript**. Output: trường `textInUpperCase` = chuỗi mẫu viết hoa toàn bộ (frame 006) [02:50–02:56]. Trong editor dòng 1 có **dấu đỏ cảnh báo** ở `$json` nhưng node vẫn chạy thành công trên màn hình.
- Giảng viên giải thích vì sao prompt phải nói "tham số `text` từ JSON": khi kéo dữ liệu vào node thì dữ liệu là một JSON có trường `text`, nên cần nói rõ **cấu trúc** để ChatGPT viết đúng tên trường [02:56–03:38].

## 4. Chỉ áp dụng với node liền trước/liền sau [03:41–06:23] (frame 007–016)

- Theo giảng viên: cách `$json.text` **chỉ chạy khi hai node nằm cạnh nhau** (node trước → node sau) [03:41–04:26].
- Chèn thêm một **node Set trống** (`Edit Fields2`) ở giữa → Code **không chạy được vì không có dữ liệu truyền vào** [03:49–04:14]; nối lại cho hai node sát nhau thì chạy [04:26–04:29].
- **Cách 2 — dùng biểu thức trong node Set** (node `Edit Fields1`): đặt trường `text` (String) = `{{ $json.text }}` (frame 008) [03:13–03:39], rồi **chỉ copy phần hàm** `.toUpperCase()` từ code ChatGPT (frame 011–012) và nối vào biểu thức — vì biểu thức đọc cả chuỗi `text` rồi dùng chính hàm này để in hoa [04:35–05:13]. Mở **Edit Expression** (frame 014, 016) [05:15–05:45]:

```text
{{ $json.text.toUpperCase() }}

{{ $('Edit Fields').item.json["text"].toUpperCase() }}
```

  Cả hai cho kết quả viết hoa khi node đứng liền sau `Edit Fields` (frame 014) [05:39–05:45].
- **Khi cách nhiều node:** `$json.text` chỉ nhận node liền trước; nên **chọn thẳng node** ở panel Variable Selector → *Nodes → Edit Fields → Output Data → JSON → text*; biểu thức sinh ra có **tên node** nên cấu trúc khác (`$('Edit Fields').item.json["text"]`), rồi copy hàm `.toUpperCase()` dán vào cuối [05:15–05:41].
- **Demo so sánh** (frame 016) [05:46–06:15]: thêm một node Set **trống** làm node liền trước; kết quả: `{{ $json.text.toUpperCase() }}` → **`[undefined]`** (đỏ, báo lỗi vì node trước không có dữ liệu); `{{ $('Edit Fields').item.json["text"].toUpperCase() }}` → vẫn ra chữ in hoa vì biết lấy dữ liệu từ node nào.
- Khuyên (theo giảng viên): thường **chọn đúng node nguồn** rồi lấy dữ liệu từ đó [06:15–06:23].

## 5. Ví dụ 2 — lấy số điện thoại và email từ đoạn text [06:23–10:08] (frame 017–030)

- Đổi giá trị `text` thành một đoạn chứa **tên + số điện thoại + lời chào** (frame 018–019) [06:28–06:48]; sau đó thêm cả **email** vào đoạn text (frame 027–028) [08:33–09:12]. (Số điện thoại/email mẫu trên màn hình — không chép.)
- Mục tiêu: chỉ lấy số điện thoại [06:39–06:52]. Mở một chat mới với prompt (frame 020) [06:52–07:37]:

```text
Tôi truyền tham số text từ json trong n8n. Viết cho tôi cách lấy SĐT từ tham số được vào trong n8n
```

- ChatGPT lại gợi ý node "Function" kèm code (nguyên văn, frame 020–021) [07:37–08:05]:

```js
// Lấy giá trị text từ tham số đầu vào
const text = $node["Input Parameter"].json["text"];

// Định nghĩa mẫu biểu thức chính quy để tìm số điện thoại
const phoneRegex = /\b\d{10,11}\b/g; // Đây là một biểu thức đơn giản, bạn có thể ...

// Tìm tất cả các số điện thoại trong chuỗi
const phoneNumbers = text.match(phoneRegex);

// Trả về mảng các số điện thoại tìm được
return phoneNumbers;
```

  (Dòng comment ở `phoneRegex` bị cắt mép phải màn hình ⚠.) ChatGPT giải thích: regex tìm chuỗi **10–11 chữ số**, "đây là mẫu đơn giản, có thể cần điều chỉnh theo định dạng số điện thoại của bạn"; ngoài ra có thể dùng node "Regular Expression" (frame 021).
- Giảng viên chỉ lấy **biểu thức tìm số** (regex) + lệnh **`.match`** [07:58–08:13]. Thêm trường **`phone`** trong node Set; thử biểu thức dán `phoneRegex` chưa định nghĩa → kết quả `[Array: [""]]` (frame 023) [08:13–08:31]; sau đó thay bằng **regex viết thẳng** (frame 029–030) [08:31–09:57]:

```text
{{ $('Edit Fields').item.json["text"].match(/\b\d{10,11}\b/g) }}
```

- **Email:** prompt (frame 025) [08:33–08:57]:

```text
tương tự, hướng dẫn tôi cách lấy email
```

  Code ChatGPT trả (nguyên văn, frame 029) [08:57–09:43]:

```js
// Lấy giá trị text từ tham số đầu vào
const text = $node["Input Parameter"].json["text"];

// Định nghĩa mẫu biểu thức chính quy để tìm địa chỉ email
const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g;

// Tìm tất cả các địa chỉ email trong chuỗi
const emailAddresses = text.match(emailRegex);

// Trả về mảng các địa chỉ email tìm được
return emailAddresses;
```

  Biểu thức trường **`email`** trong node Set (frame 030) [09:35–09:57]:

```text
{{ $('Edit Fields').item.json["text"].match(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g) }}
```

- **Kết quả (frame 030, bảng Output)**: ba cột `text` (chữ in hoa), `phone`, `email`; `phone` và `email` hiển thị dạng **mảng một phần tử** (`["…"]`) dù trường khai báo kiểu String [09:51–10:08]. Cột `text` lặp hai lần chuỗi in hoa kèm `\n\n` vì ô `text` vẫn chứa **cả hai dòng biểu thức** của ví dụ 1 (frame 030).
- Giảng viên: "dùng n8n đã xuất được hết dữ liệu này ra" — đây là một trong các ứng dụng [10:00–10:14].

## 6. Ví dụ 3 — xuất thời gian hiện tại, lỗi và sửa [10:14–12:32] (frame 031–036)

- Prompt (frame 031) [10:14–10:37]:

```text
viết cho tôi đoạn javascrip trong n8n để xuất thời gian hiện tại
```

- Giảng viên nhắc n8n **có sẵn hàm `today`** nhưng **không dùng** mà muốn thử cách của ChatGPT [10:42–10:47].
- **Code lần 1** (frame 032–033) dán vào Code node (Run Once for All Items) [10:49–10:58]:

```js
// Lấy thời gian hiện tại
const currentTime = new Date();

// Xuất ra thời gian hiện tại dưới định dạng chuỗi
console.log(currentTime.toString());

// Nếu bạn muốn định dạng thời gian theo một chuẩn cụ thể, bạn có thể sử dụng các phương thức của đối tượng Date
// Ví dụ: Định dạng theo ISO
console.log(currentTime.toISOString());
```

  → Node báo **"Problem in node 'Code' — Code doesn't return items properly"** ("Please return an array of objects, one for each item you would like to output") [11:14–11:20].
- Gõ lại cho ChatGPT đúng một câu: **`không chạy được`** (frame 033) [11:20–11:26]. ChatGPT xin lỗi và đưa **code lần 2** (frame 034–035) [11:26–11:39]:

```js
// Lấy thời gian hiện tại
const currentTime = new Date();

// Chuyển đổi thời gian hiện tại sang định dạng chuỗi
const formattedTime = currentTime.toISOString();

// Gán giá trị vào biến output để xuất ra ngoài
return {
    currentTime: formattedTime
};
```

  Output: `currentTime` = chuỗi ISO 8601 kết thúc bằng `Z` (frame 034) [11:29–11:39].
- Yêu cầu tiếp (frame 035) [11:39–12:03]:

```text
tôi muốn xuất ra ở dạng hh:mm:ss DD/MM/YYYY
```

  (giảng viên diễn giải: giờ, phút, giây, ngày, tháng, năm [11:53–12:01]). **Code lần 3** (frame 036 hiện dòng 6–26; dòng 1–7 thấy ở khung chat lúc ≈12:12) [12:09–12:23]:

```js
// Lấy thời gian hiện tại
const currentTime = new Date();

// Tạo một hàm để định dạng số với định dạng 0X nếu số < 10
const formatNumber = (number) => {
    return number < 10 ? '0' + number : number;
}

// Lấy giờ, phút, giây từ thời gian hiện tại
const hours = formatNumber(currentTime.getHours());
const minutes = formatNumber(currentTime.getMinutes());
const seconds = formatNumber(currentTime.getSeconds());

// Lấy ngày, tháng, năm từ thời gian hiện tại
const day = formatNumber(currentTime.getDate());
const month = formatNumber(currentTime.getMonth() + 1); // Tháng bắt đầu từ 0 nên cần cộng thêm 1
const year = currentTime.getFullYear();

// Tạo chuỗi định dạng hh:mm:ss DD/MM/YYYY
const formattedTime = `${hours}:${minutes}:${seconds} ${day}/${month}/${year}`;

// Gán giá trị vào biến output để xuất ra ngoài
return {
    date: formattedTime
};
```

  Output: trường **`date`** dạng `hh:mm:ss dd/mm/yyyy` (frame 036) [12:23–12:25]. Muốn đổi tên trường chỉ cần sửa `date` trong `return` [12:25–12:32].
- Cách xử lý lỗi (theo giảng viên): **báo lại cho ChatGPT** thì nó xuất code mới; thời gian/định dạng đều có thể yêu cầu tuỳ ý [11:14–11:39].

## 7. Kết luận của giảng viên [12:32–13:29]

- "Ứng dụng ChatGPT với n8n cực kỳ mạnh"; quan trọng là **khai thác thế nào** [12:32–12:40].
- Cách diễn đạt để ChatGPT hiểu: **viết sao cho dễ hiểu nhất** [12:44–12:53].
- Không biết hoặc có ý tưởng gì cứ hỏi; khoảng **90%** yêu cầu/ý tưởng của giảng viên ChatGPT xử lý được (theo giảng viên — con số kinh nghiệm cá nhân, không có nguồn đối chiếu) [13:03–13:20].

## 8. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| ChatGPT gợi ý dùng node **"Function"** để chứa code (mục 3, 5) | n8n: node **Code** "replaces the Function and Function Item nodes from n8n 0.198.0" | Node Function là **cũ/đã bị thay**; giảng viên dùng node **Code** là đúng. Khi ChatGPT nhắc "Function", hãy nhập code vào node Code |
| `$json.text` trong node Code mode **Run Once for All Items** (mục 3) | n8n: `$json` là "shorthand for `$input.item.json`", trong Code node **chỉ khả dụng khi chạy "Run Once for Each Item"**; ở mode all-items dùng `$input.all()` / `$input.first()` | Trên màn hình chạy được với 1 item nhưng editor **cảnh báo đỏ** ở `$json`. Để đúng chuẩn và xử lý nhiều item: đổi Mode sang **Run Once for Each Item**, hoặc lặp `$input.all()` |
| Code trả `return { textInUpperCase }` (không có `json`, không bọc mảng) (mục 3, 6) | n8n data structure: dữ liệu là mảng object bọc khoá `json`; **từ 0.166.0, Code node tự thêm khoá `json` và bọc mảng nếu thiếu** | **Khớp** — lý do `return { ... }` vẫn chạy |
| Code lần 1 chỉ `console.log` → báo "Code doesn't return items properly" (mục 6) | n8n Code node – Common issues: lỗi này xảy ra khi code **không trả dữ liệu đúng định dạng** (không return, hoặc return `undefined`); `console.log` chỉ để debug (ghi ra console trình duyệt) | **Khớp**; lời giải đúng là phải `return` object (code lần 2/3) |
| `$json` chỉ lấy từ node liền trước; muốn lấy xa hơn phải chọn node (mục 4) | n8n "Reference previous nodes": `$json` = item của **input node hiện tại**; `$('<node-name>').item.json` = item được **liên kết (linked item)** ở node trước đó | **Khớp**. Bổ sung: node trống ở giữa không "mang" dữ liệu nên `$json` ra `undefined`; còn `$('Edit Fields').item` dựa trên **item linking** (n8n tự nối item khi đầu vào/đầu ra 1–1 theo thứ tự) nên vẫn ra |
| ChatGPT dùng `$node["Input Parameter"].json["text"]` (mục 5) | Tài liệu n8n (trang Reference previous nodes, Item linking) dùng cú pháp **`$('<node-name>')`**; tên node trong code này ("Input Parameter") **không có** trong workflow demo | Giảng viên **không dán code này** vào n8n mà chỉ lấy regex; nếu dán nguyên sẽ lỗi. Cú pháp `$node[...]` **không thấy** trong các trang n8n đã đọc → ⚠ chưa xác minh trạng thái hỗ trợ |
| Dùng `new Date()` để lấy giờ; giảng viên bỏ qua hàm `today` có sẵn (mục 6) | n8n "Work with dates and times": dùng **Luxon** (`$now`, `$today`, `DateTime`) là cách **được khuyến nghị**; `Date()` thuần "doesn't work with some n8n features" (vd **không theo Workflow-specific Time Zone**); múi giờ mặc định `America/New York` hoặc `GENERIC_TIMEZONE`/cài đặt workflow | **Khác chuẩn.** Code lần 3 dùng `getHours()...` theo giờ của máy chạy n8n, `toISOString()` luôn là UTC (`Z`) → có thể **lệch giờ Việt Nam**. Chuẩn: biểu thức `{{ $now.toFormat('HH:mm:ss dd/LL/yyyy') }}` (định dạng Luxon, cần đặt múi giờ workflow/instance, vd `Asia/Ho_Chi_Minh`) — token định dạng Luxon nên đối chiếu trang Luxon trước khi dùng ⚠ |
| Dán code do ChatGPT viết vào n8n rồi test, lỗi thì báo lại (mục 6) | n8n "Get coding help from AI": AI code "may work without any changes, but you may have to edit it"; n8n có tab **Ask AI** trong Code node (**chỉ n8n Cloud**, không có ở self-hosted); AI **chỉ biết schema, không biết dữ liệu thật**, nên cần mô tả cách tìm dữ liệu, ví dụ output mong muốn, các bước xử lý, tham chiếu trường dạng `a.b.c` | **Khớp** với cách làm của giảng viên; bổ sung mẹo prompt: nêu **ví dụ output**, **các bước theo thứ tự**, **tên node/trường cụ thể** thay vì chỉ mô tả mơ hồ |
| Regex số điện thoại `\b\d{10,11}\b` và email `[A-Za-z0-9._%+-]+@…` (mục 5) | ChatGPT tự ghi chú regex là "mẫu đơn giản, có thể cần điều chỉnh theo định dạng số điện thoại của bạn" (frame 021). `String.match()` với cờ `g` trả về **mảng** các kết quả (`null` nếu không khớp) theo tài liệu JavaScript chuẩn | Màn hình khớp (ra mảng một phần tử). **Hạn chế:** số có dấu cách/dấu chấm/`+84` sẽ không khớp; `[A-Z\|a-z]` trong regex email có **dấu `\|` thừa** (ký tự `|` cũng được chấp nhận trong TLD) ⚠ [INFERENCE theo cú pháp regex, chưa chạy thử]. Nếu không khớp, `match` trả `null` → biểu thức tiếp theo sẽ lỗi, nên kiểm tra trước |
| Gõ nội dung vào ChatGPT bản miễn phí chưa đăng nhập (mục 3); banner "Don't share sensitive info…" (frame 011) | OpenAI Help — *How your data is used to improve model performance* & *Data controls in ChatGPT*: với **Free/Plus/Pro** nội dung **có thể được dùng để huấn luyện** trừ khi tắt **Improve the model for everyone** (Settings → Data controls) hoặc chọn **Do not train on my content** ở Privacy Portal; nếu gửi feedback 👍/👎 thì **cả hội thoại** vẫn có thể được dùng; **Business/Enterprise/Edu/API** mặc định **không** dùng để huấn luyện | Bài demo chỉ dùng **dữ liệu mẫu** nên an toàn. Khi làm việc thật: **không dán** secret (appSecret, token, API key), webhook URL, danh sách khách hàng (tên/SĐT/email) vào ChatGPT; chỉ mô tả **cấu trúc/tên trường** hoặc dùng dữ liệu giả; cân nhắc tắt training hoặc dùng gói Business/API |
| Dữ liệu khách hàng (SĐT, email) đưa lên dịch vụ AI nước ngoài | Bộ Công an — Luật Bảo vệ dữ liệu cá nhân (Luật số **91/2025/QH15**), hiệu lực **01/01/2026**: chủ thể dữ liệu có quyền được biết, đồng ý/rút lại sự đồng ý, yêu cầu xoá…; **xử lý dữ liệu cá nhân trái quy định bị nghiêm cấm**; vi phạm quy định **chuyển dữ liệu cá nhân xuyên biên giới** bị phạt tối đa **5% doanh thu năm trước** của tổ chức (bản tóm tắt báo của Bộ Công an) | Chưa đọc nguyên văn luật/nghị định hướng dẫn (⚠); với dữ liệu khách thật nên **ẩn danh/giả lập** khi hỏi AI và xin tư vấn pháp lý trước khi chuyển dữ liệu ra ngoài |
| "~90% yêu cầu ChatGPT xử lý được" [13:13–13:20] | Không có tài liệu chính thức; n8n chỉ nêu giới hạn (AI không đọc dữ liệu lớn; có thể lỗi khi nhiều node trước Code node) | Là **ước tính cá nhân** của giảng viên, **không xác minh được** |

Nguồn: [n8n Docs — Code node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.code.md); [n8n Docs — Code node common issues](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.code/common-issues.md); [n8n Docs — Understand n8n's data structure](https://docs.n8n.io/build/work-with-data/understand-n8ns-data-structure.md); [n8n Docs — Reference previous nodes](https://docs.n8n.io/build/work-with-data/reference-data/reference-previous-nodes.md); [n8n Docs — How items link through workflows](https://docs.n8n.io/build/work-with-data/reference-data/link-data-items/how-items-link-through-workflows.md); [n8n Docs — Work with dates and times](https://docs.n8n.io/build/work-with-data/handle-special-data-types/work-with-dates-and-times.md); [n8n Docs — Get coding help from AI](https://docs.n8n.io/build/code-in-n8n/get-coding-help-from-ai.md); [OpenAI Help — Data controls in ChatGPT](https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt); [OpenAI Help — How your data is used to improve model performance](https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance); [Bộ Công an — Luật Bảo vệ dữ liệu cá nhân có hiệu lực từ 01/01/2026](https://bocongan.gov.vn/chinh-sach-phap-luat/bai-viet/luat-bao-ve-du-lieu-ca-nhan-chinh-thuc-co-hieu-luc-thi-hanh-tu-ngay-01-01-2026-1767186124).

## 9. Nội dung xác nhận hoặc bổ sung từ màn hình

- **Toàn bộ prompt và code** ở mục 3, 5, 6 chỉ có trên màn hình (ChatGPT 3.5 và node Code/Set); transcript chỉ đọc lướt.
- Biểu thức trong node Set, bảng Output ba cột `text`/`phone`/`email` (frame 030) và hộp **Edit Expression** (frame 014, 016, 023) — chỉ có trên màn hình.
- Lỗi "Code doesn't return items properly" (frame 032) và thông báo "Node executed successfully" — chỉ có trên màn hình.
- Giờ trên output: chuỗi ISO `…T09:18:45…Z` (ngày 26/04/2024) và `09:19:47 26/04/2024` (frame 034, 036) — tức thời điểm quay video; thể hiện dạng UTC/giờ máy chủ ⚠ (xem mục 8).
- **Không chép:** số điện thoại và email mẫu giảng viên gõ vào đoạn text (frame 018–030); các giá trị này chỉ là dữ liệu thử nhưng giống dữ liệu cá nhân. Bài này **không** xuất hiện credential/API key/token/URL webhook.
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 10. Điểm đã xác minh / cần xem lại

- ASR: "đảo tấm nở", "đoạn tấm n", "đoạn tấm l", "lò tấm lò", "lò tấm nở", "trong lò tấm lò" = **n8n**; "nốt", "nút" = **node**; "Note" = node; "chatGPT/chạy GPT/ChatGVT/ChaiGVT" = **ChatGPT**; "Charity" [06:52] = ChatGPT ⚠; "chat dbt" [01:20] = ChatGPT.
- "tích"/"đoạn tích"/"tham số tích" [01:01–01:55] = **text** (tham số `text`); "chữ yên hoa", "chữ in hoa", "viết hoa" = **chữ in hoa (uppercase)**; "RAM được thắng" [06:28] ⚠ không rõ (có thể "ví dụ là Giáp Đức Thắng" — tên mẫu).
- "biểu thức tìm số" [07:58] = regex (biểu thức chính quy); "Maths"/"mắt" [08:08, 08:25] = **match**; "Phone" = trường `phone`; "chấm Mark vào Mail Direct" [09:39] ⚠ không rõ, theo màn hình là `.match(...)` cho trường `email`.
- "hàm today" [10:42] = hàm/biến có sẵn `$today` của n8n; "định dạng thời gian... hát thân" [11:39] ⚠ không rõ.
- "Starter"/"bay trên luck" không xuất hiện trong bài này (chỉ có ở bài 27).
- ⚠ Giảng viên nói thời điểm 03:49–04:14 "thêm node Set trung gian → không chạy được" — đoạn thao tác xảy ra nhanh; phần mô tả node Set trống/`Edit Fields2` dựa trên khung hình 009 (04:05).
- ⚠ Mốc [10:49–11:14] "Code chạy được / bị lỗi" transcript chồng chéo; lỗi cụ thể lấy từ frame 032.
- ⚠ Chưa xác minh: tính hợp lệ của token định dạng Luxon trong ví dụ `$now.toFormat(...)` ở mục 8; `$node[...]` còn hỗ trợ hay không; nội dung điều/khoản cụ thể của Luật 91/2025/QH15 và văn bản hướng dẫn.
- ⚠ Màn hình chỉ chứng minh code chạy với **1 item**; chưa kiểm chứng với nhiều item ở mode "Run Once for All Items".
