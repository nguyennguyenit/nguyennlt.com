# Bài 08 — Super Ads: Đẩy data cũ lên dataset dùng cổng website (có template)

> STTTv4 bài 40 dùng **cùng video** với Super Ads v1 Bài 8 (mã video Bunny `039316ac-b620-4ba5-a8c0-5b07eb5f3ebc`). Nội dung dưới đây chép từ [ghi chú Super Ads](../../super-ads-v1/notes/bai-08-day-data-cu-len-dataset-dung-cong-website-co-template.md); timestamp giữ nguyên.

> Nguồn: `Bài 8 Super Ads – Đẩy data cũ lên dataset dùng cổng website (có template).mp4` (30:51). Transcript: `transcripts/bai-40.md`. Ảnh màn hình: `frames/bai-40/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Meta:** = đối chiếu tài liệu chính thức của Meta. Khi lời giảng/slide khác tài liệu Meta, **lấy Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.

## 1. Tóm tắt

- Bài thực hành A→Z: đưa **data cũ** (xuất từ phần mềm quản lý bán hàng) vào bảng **NocoDB**, rồi dùng **n8n** đọc từng dòng, chuẩn hoá, **băm SHA256**, gửi sự kiện `Purchase` lên dataset qua **Conversions API** (Graph API `/{dataset_id}/events`) với `action_source = "website"`, rồi đánh dấu dòng đã gửi [00:03–28:00].
- Có **template** n8n kèm bài để học viên thay ID dataset và token của mình [00:26–00:51; 19:59–20:20].
- Nguyên tắc giảng viên nhấn mạnh: **bắn rải rác, không bắn liên tục** — mỗi lần một dòng, cách nhau vài phút đến ~30 phút, chạy dần trong vài ngày/tuần [06:28–07:31; 29:18–29:38].
- **Meta (chuẩn) — cần biết trước khi dùng template:** Conversions API **không nhận sự kiện có `event_time` cũ hơn 7 ngày**; `event_time` phải là **thời điểm sự kiện thực sự xảy ra**; `action_source` phải **đúng nơi chuyển đổi xảy ra**. Gửi đơn hàng cũ thành `Purchase` "trên website" với **giờ hiện tại** như trong bài là **trái với định nghĩa của Meta** (chi tiết mục 8).

## 2. Workflow n8n hoàn chỉnh (frame 075, 079)

```mermaid
flowchart LR
  T1["When clicking 'Test workflow'"] --> N1["NocoDB<br/>getMany: status sync = 0"]
  T2["Schedule Trigger"] --> N1
  N1 --> L["Limit (1 dòng)"] --> H1["HTTP Request<br/>API zip code theo city"]
  H1 --> TS["Code: timestamp"] --> SET["Edit Fields: set-data-sync"]
  SET --> PV["Code: propVal"] --> CR["Crypto<br/>SHA256 / HEX"] --> AG["Aggregate<br/>hashVal[]"]
  AG --> EF["Edit Fields<br/>id_dataset, token_dataset"] --> H2["HTTP Request1<br/>POST graph.facebook.com/…/events"]
  H2 --> N2["NocoDB1<br/>update row: status sync = 1"]
```

Ghi chú trên canvas: **"cơ chế bắn — ưu tiên bắn rời nhau, đừng bắn liên tục"** (frame 009).

## 3. Chuẩn bị dữ liệu trên NocoDB [00:51–05:27]

- Dùng **NocoDB** (đã giới thiệu ở bài no code cơ bản); tạo **Base "Data Cũ"** và **Table "Data cũ"** (frame 004, 006) [01:08–02:18].
- Cột của bảng (frame 012): `Order ID`, `name`, `phone`, `city`, `money`, **`status sync`** [02:32–04:04].
  - `phone` để dạng **text** [02:52–03:02].
  - `city`: giảng viên chỉ lấy thành phố; muốn gửi thêm thông tin thì đọc tài liệu API để bổ sung [03:02–05:02].
  - **`status sync`**: trạng thái đã bắn hay chưa — **mặc định 0** (chưa bắn), bắn xong chuyển **1** [04:04–04:30].
- Xuất file **CSV** từ phần mềm quản lý bán hàng rồi **upload** vào bảng [03:46–05:27].

## 4. Đọc từng dòng chưa gửi [05:27–09:26]

- Tạo workflow n8n, kết nối NocoDB (cách liên kết ở bài cơ bản) [05:27–05:53].
- Node **NocoDB → Get Many rows** (frame 008, 010): Workspace `n8n.notification`, Base `Data cũ`, Table `Data cũ`, **Filter By Formula `(status sync,eq,0)`** — chỉ lấy dòng chưa đồng bộ [06:02–08:00].
- Thử đổi một dòng sang 1 thì lấy không ra → filter hoạt động [08:00–08:10].
- Đặt Limit = 1 trong NocoDB vẫn trả **nhiều dòng** (giảng viên không rõ vì sao) → thêm node **Limit** (Data transformation) = **1** để mỗi lần chỉ lấy dòng đầu tiên [08:12–09:15; 28:21–28:33].

## 5. Chuẩn bị các trường gửi lên [09:15–18:14]

### 5.1. Zip code [09:15–10:50] (frame 017–021)
- Gọi **API zip code** do giảng viên tự làm (POST form-data `order_id`, `tracking_id`, `city`) — trả về ví dụ `"zipcode": "10000 - 14000"` cho Hà Nội; API dành riêng cho học viên (membership) [09:24–10:50].

### 5.2. Mốc thời gian [10:50–11:52] (frame 023)
- Node **Code "timestamp"** (JavaScript):
  ```js
  // Lấy thời gian hiện tại
  const currentTime = new Date();
  // Điều chỉnh theo múi giờ +7
  const adjustedTime = new Date(currentTime.getTime() - 0.05 * 60 * 60 * 1000);
  // Chuyển đổi sang timestamp (đơn vị giây) và làm tròn
  const timestamp = Math.round(adjustedTime.getTime() / 1000);
  return { timestamp: timestamp };
  ```
- Kiểm tra bằng công cụ đổi Unix timestamp: ra **ngày giờ hiện tại** [11:26–11:44].
- Lưu ý: dòng `- 0.05 * 60 * 60 * 1000` thực tế lùi **3 phút**, không phải đổi múi giờ +7; Unix timestamp vốn không phụ thuộc múi giờ (Meta yêu cầu theo GMT).

### 5.3. Node "set-data-sync" (Edit Fields) [11:52–15:47] (frame 026–033)

| Trường | Biểu thức / giá trị | Ví dụ kết quả |
|---|---|---|
| `ho` | `{{ $('Limit').item.json["name"].split(" ")[0] }}` | giáp |
| `ten` | `{{ $('Limit').item.json["name"].split(" ").last() }}` | thắng |
| `phone` | `{{ $('Limit').item.json["phone"] }}` | 0<9 số> |
| `money` | `{{ $('Limit').item.json["money"] }}` | 123456789 |
| `city` | `normalize("NFD")` → bỏ dấu `[\u0300-\u036f]` → gộp khoảng trắng → `Đ→D`, `đ→d` → `toLowerCase()` | ha noi |
| `country` | `vn` | vn |
| `zp` | `{{ $('HTTP Request').item.json["zipcode"] }}` | 10000 - 14000 |
| `external_id` | `{{ $('Limit').item.json["Order ID"] }}` (thêm ở [24:38–25:16]) | 123456789 |

- Theo giảng viên: chuẩn của Meta là tách **họ** và **tên** riêng; tên tiếng Việt viết thường **có dấu hay không dấu đều được** — giảng viên chọn "in thường có dấu" ⚠ (nhưng biểu thức `city` trên màn hình lại **bỏ dấu**) [12:12–14:53].
- Biểu thức dùng **Regex**; không biết thì hỏi ChatGPT; đã hướng dẫn ở phần cơ bản [14:53–15:07].
- Có thể thêm **ID khách hàng** nếu có ("ycom ID" ⚠) [15:07–15:22].

### 5.4. Băm SHA256 [15:47–18:14] (frame 035–043, 057–058)
- Node **Code "propVal"** tách object thành danh sách `{propKey, propVal}`:
  ```js
  const res = []
  const item = items[0].json
  for (let key in item) {
    res.push({json:{propKey:key, propVal:item[key]}})
  }
  return res
  ```
- Giảng viên mở tài liệu Meta (Trình trợ giúp tải trọng) cho thấy thông số khách hàng **phải băm** [16:17–16:41].
- Node **Crypto**: Action **Hash**, Type **SHA256**, Value `{{ $json.propVal }}`, Property Name `hashVal`, Encoding **HEX** [16:41–17:41].
- Node **Aggregate** gộp `hashVal` thành **một mảng** để chạy **một luồng** (không thì chạy 7 luồng) [17:41–18:14].
- Thứ tự phần tử mảng `hashVal` (giảng viên chụp ra và đánh số, frame 058): **0 = ho, 1 = ten, 2 = phone, 3 = money, 4 = city, 5 = country, 6 = zp**, sau khi thêm external_id thì **7 = external_id** [22:20–25:34].

## 6. Gửi lên dataset qua Conversions API [18:14–26:12]

- Node **Edit Fields**: `id_dataset`, `token_dataset` — để học viên thay bằng của mình khi dùng template [18:36–19:08; 19:59–20:20].
- Lấy **ID dataset** và **mã truy cập** trong Trình quản lý sự kiện → Nguồn dữ liệu → dataset → **Cài đặt** → "Thiết lập thủ công / Tạo mã truy cập" (frame 048–051). Màn hình ghi: "Sao chép và lưu mã truy cập ở nơi an toàn vì Facebook sẽ không lưu trữ mã này" [19:08–19:59].
- Node **HTTP Request1**: **POST** `https://graph.facebook.com/v{phiên bản}/{{id_dataset}}/events?access_token={{token_dataset}}`; màn hình (frame 052) hiện `v19.0`, giảng viên nói "20.0" ⚠ và dặn **dùng phiên bản mới nhất** [20:12–20:27].
- Body **JSON** (frame 054–056, 064):
  ```json
  {
    "data": [{
      "event_name": "Purchase",
      "event_time": {{ $('timestamp').item.json["timestamp"] }},
      "action_source": "website",
      "user_data": {
        "country": ["{{ hashVal[5] }}"],
        "ct": ["{{ hashVal[4] }}"],
        "st": ["{{ hashVal[4] }}"],
        "zp": ["{{ hashVal[6] }}"],
        "external_id": ["{{ hashVal[7] }}"],
        "ph": ["{{ hashVal[2] }}"],
        "ln": ["{{ hashVal[0] }}"],
        "fn": ["{{ hashVal[1] }}"]
      },
      "custom_data": {
        "currency": "VND",
        "value": {{ $('Limit').item.json["money"] }},
        "order_id": "{{ $('Limit').item.json["Order ID"] }}",
        "content_type": "product"
      }
    }]
  }
  ```
  (`hashVal[n]` viết tắt cho `$('Aggregate').item.json["hashVal"][n]`; chỉ số theo bản giảng viên sửa lại ở [23:29–26:04]. Bản dán ban đầu ở frame 055–056 lệch chỉ số — ví dụ `zp` ra `undefined`, `fn` lấy nhầm hash của `money` — nên phải đối chiếu lại thứ tự mảng.)
- Theo giảng viên: `action_source` = **website** "vì bắn qua cổng website"; `event_name` = **Purchase**; `event_time` = mốc thời gian vừa tạo, "quy định thời gian lúc nào nó được đẩy lên"; `st` (tiểu bang) để giống `city` vì ở Việt Nam thành phố và tỉnh như nhau; **`value` và `order_id` không băm** [20:51–24:10].
- **Càng nhiều dữ kiện thì điểm trên dataset càng cao** (theo giảng viên) [24:54–25:02].
- Chạy thử, trả về `events_received` và `fbtrace_id` → **đẩy thành công** (frame 066) [26:04–26:18].

## 7. Đánh dấu đã gửi và đặt lịch [26:18–30:39]

- Node **NocoDB1 → Update a row** (frame 066–068): `Id = {{ $('Limit').item.json["Id"] }}`, **`status sync = 1`** — để không gửi trùng [26:22–27:56].
- Refresh bảng thấy dòng đã chuyển 1; chạy lại thì chỉ lấy các dòng còn 0 [27:56–28:33].
- Thêm **Schedule Trigger**: giảng viên đặt **khoảng 5 phút** chạy một lần cho đến hết bảng (màn hình lúc đầu hiện tuỳ chọn theo Months, frame 073) [28:37–29:04].
- Có thể đặt theo giờ hoặc tuỳ chỉnh, nhưng giảng viên **khuyên không bắn trực tiếp/liên tục** — "dục tốc bất đạt"; bật workflow (Active) là chạy [29:04–29:52].
- Muốn gửi thêm thông tin thì thêm trường; nhớ **số thứ tự** trong mảng hash sẽ thay đổi [30:18–30:33]. Giảng viên để lại link tài liệu Meta dưới video [30:03–30:11].

## 8. Meta (chuẩn) — đối chiếu toàn bộ cách làm

| Điểm trong bài | Tài liệu Meta | Kết luận |
|---|---|---|
| `event_time` = **giờ hiện tại** cho **đơn hàng cũ** | `event_time` là **Unix timestamp (giây, GMT) lúc sự kiện thực sự xảy ra**; được sớm hơn lúc gửi **tối đa 7 ngày**, quá 7 ngày thì **cả request lỗi** | Gửi đơn cũ với giờ hiện tại là **khai sai thời điểm mua**. Đơn thật cũ hơn 7 ngày **không gửi được** thành sự kiện qua Conversions API |
| `action_source = "website"` cho đơn lấy từ phần mềm quản lý bán hàng | `action_source` phải **đúng nơi chuyển đổi xảy ra**, nhà quảng cáo cam kết điều này; giá trị gồm `website`, `physical_store`, `phone_call`, `chat`, `email`, `app`, `system_generated`, `business_messaging`, `other` | Đơn bán tại cửa hàng / qua điện thoại / qua chat **không phải `website`**; chọn giá trị đúng kênh |
| Sự kiện website thiếu `event_source_url`, `client_user_agent` | Với sự kiện **website** gửi qua Conversions API, `event_source_url` và `client_user_agent` là **bắt buộc** | Payload trong bài thiếu hai trường này |
| `ph` = `0<9 số>` | Bỏ ký hiệu, chữ và **số 0 đầu**; **bắt buộc có mã quốc gia** | Phải chuẩn hoá thành `84<9 số>` rồi mới băm |
| `ct` = `ha noi` | Chữ thường, **không dấu câu, không ký tự đặc biệt, không khoảng trắng** | Phải là `hanoi` trước khi băm |
| `zp` = `10000 - 14000` | Chữ thường, **không khoảng trắng, không gạch** | Khoảng "10000 - 14000" không phải mã zip hợp lệ |
| `st` = thành phố | Ngoài Mỹ: chữ thường, không dấu câu, không ký tự đặc biệt, không khoảng trắng | Cùng quy tắc như `ct` |
| `fn`/`ln` tiếng Việt | Khuyến nghị chữ Latin a–z, chữ thường, không dấu câu; nếu dùng ký tự đặc biệt thì mã hoá **UTF-8** | Có dấu hay không đều được nếu UTF-8 — khớp ý giảng viên; bỏ dấu là an toàn hơn |
| `country` = `vn` | Mã ISO 3166-1 alpha-2, chữ thường; luôn gửi kể cả khi cùng một nước | Đúng |
| `external_id` = **Order ID** | `external_id` là **ID duy nhất của khách hàng** (ID thành viên, user ID, cookie ID), nên băm, phải cùng định dạng ở mọi kênh | Order ID là ID **đơn hàng**, đã có trong `custom_data.order_id`; không phải ID khách |
| Băm cả `money` | Chỉ thông số khách hàng cần băm; `value` gửi dạng số trong `custom_data` | Băm `money` là thừa (bài vẫn gửi `value` chưa băm — đúng) |
| "Bắn rải rác 5–30 phút, không bắn liên tục" | Meta khuyến nghị gửi **realtime** hoặc **theo lô gần realtime**; không có quy tắc giãn cách | Giãn cách là thói quen của giảng viên; không giải quyết được giới hạn 7 ngày |
| "Càng nhiều dữ kiện điểm càng cao" | **Event Match Quality** (thang 10) đo mức đối khớp của thông tin khách hàng | Đúng hướng: thông tin khách đúng chuẩn → EMQ cao hơn |
| Lưu mã truy cập | Màn hình Meta: lưu mã truy cập ở nơi an toàn, Facebook không lưu lại | Không để lộ token trong template chia sẻ |

Nguồn: [Meta — Server event parameters (`event_time`, `action_source`, `event_source_url`)](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event); [Meta — Customer information parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/customer-information-parameters); [Meta — Conversions API Best Practices](https://developers.facebook.com/documentation/ads-commerce/conversions-api/best-practices).

**Cách hợp chuẩn cho data cũ (theo tài liệu Meta):** đơn mua trong **7 ngày gần nhất** thì gửi `Purchase` với `event_time` đúng lúc mua và `action_source` đúng kênh; data cũ hơn dùng để tạo **Custom Audience từ danh sách khách hàng** (tệp đối tượng, không phải sự kiện) — xem Bài 05, mục 7. Nguồn: [Meta — Customer File Custom Audiences](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/custom-audiences).

## 9. Nội dung xác nhận hoặc bổ sung từ màn hình

- Tiêu đề Lark: **"Hướng dẫn bắn data cũ lên dataset"** (frame 001).
- Thông báo chống khoá học lậu (frame 005, [02:11]): khoá học lậu không có template nên không thực hành được, không được support; giảng viên khuyên mua chính thức trên web.
- Toàn bộ cấu hình node n8n, biểu thức, code JavaScript, payload JSON (mục 4–7) — chỉ có trên màn hình.
- Kết quả API zip code: `{"error":0,"message":"Success","zipcode":"10000 - 14000","tracking_id":"12345678","copyright":"giapducthang.com - noti.education - course stttv4"}` (frame 017, 021).
- Màn hình Meta "Nguồn dữ liệu": danh sách dataset của giảng viên (Mega, Dataset page giapducthang…, clone…), mục "API Chuyển đổi — Thiết lập thủ công", "Hạn chế dữ liệu", "Chia sẻ" (frame 048–051).
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 10. Điểm đã xác minh / cần xem lại

- "nôco DB", "logo DB", "NoCodeDB" = **NocoDB**; "tấm nào", "con nó tấm nào" ⚠ = n8n.
- "bay", "ta cũ" [01:22] = Base "Data cũ".
- "status sinh", "sinh status" = cột `status sync`.
- "ghét mấy miro", "ghét" = Get Many / get.
- "H265" [16:41] = **SHA256** (màn hình: Type SHA256).
- "Replic" [13:10] = replace; "đoạn clip nhỏ" [14:42] = đoạn code nhỏ.
- "Uplift", "Upload Draw" [26:28; 27:01] = **Update a row**.
- "ycom ID" [15:13] ⚠ — không rõ, có thể là ID khách hàng.
- "20.0" [20:20] ⚠ — phiên bản Graph API giảng viên nói; màn hình frame 052 hiện `v19.0`.
- "cứ tầm 5 phút" [28:51] vs "tầm 30 phút" [07:13] — hai mốc giãn cách giảng viên nói ở hai chỗ.
