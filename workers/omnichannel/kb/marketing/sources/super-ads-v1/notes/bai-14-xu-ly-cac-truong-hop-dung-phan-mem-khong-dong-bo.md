# Bài 14 — Super Ads: Xử lý các trường hợp dùng phần mềm không đồng bộ

> Nguồn: `Bài 14 Super Ads – Xử lý các trường hợp dùng phần mềm không đồng bộ.mp4` (47:55). Transcript: `transcripts/bai-14.md`. Ảnh màn hình: `frames/bai-14/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Meta:** = đối chiếu tài liệu chính thức của Meta. Khi lời giảng/slide khác tài liệu Meta, **lấy Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.

## 1. Tóm tắt

- Giảng viên tự đánh giá đây là phần **"hại não nhất"** của khoá; dặn **dừng video xem lại, đừng tua** [00:03–00:57].
- **Nguyên tắc**: **tuyệt đối không** cài kiểu *khách để lại SĐT trong mess → dataset "lượt mua hàng"*. Ví dụ của giảng viên: 1000 tin nhắn → 100 SĐT → chỉ ~10 đơn; chỉ **10 đơn thật** mới là thứ nên lên dataset [01:06–02:56].
- **Trường hợp mess + phần mềm không đồng bộ** (chat Pancake, đơn lên Nhanh.vn): giảng viên dựng luồng **lên đơn ở chat Pancake → POS (Pancake POS) → auto sync sang Nhanh.vn**; POS đồng bộ với chat và đẩy đơn lên dataset; Nhanh chỉ để vận hành nội bộ. Việc này liên quan nhiều code, giảng viên gợi ý **thuê bên ngoài (~10 triệu)**; còn cách khác (mapping thông tin…) "khó hơn rất nhiều" [02:56–05:03].
- **Trường hợp chạy chuyển đổi (website)** — cách "chuẩn": khách → landing → điền form → data về **Google Sheet** → **sale chốt** → đơn thành công mới **đẩy lên dataset** [05:03–06:40].
- Cách làm: form LadiPage có **3 trường ẩn `fbp`, `fbc`, `user_agent`** → lưu vào Google Sheet; thêm cột **"trạng thái"**; khi đổi sang **"mua hàng"**, **Apps Script** bắn dòng đó vào **webhook n8n**; n8n chuẩn hoá + băm SHA-256 + gọi **Graph API `/{dataset_id}/events`** → ghi `fbtrace_id` ngược về cột **"sync dataset"** [06:42–44:04].
- Lỗi gặp khi chạy: mỗi lần sửa sheet bắn **2 dòng** → đổi hàm thành **`onEdit(e)`**, chỉ gửi **dòng vừa sửa** [43:56–46:28].
- **Meta (chuẩn):** phần "chỉ đẩy đơn thật, đúng 100%" **khớp** Meta; còn payload (mục 9) còn các điểm **cần chỉnh theo Meta**: `ph` thiếu mã quốc gia, `ct`/`zp`/`country` lấy từ **IP geolocation** (không phải thông tin khách khai), thiếu `event_source_url`, `action_source = "website"` cho đơn do sale chốt.

## 2. Sơ đồ / bảng Lark

### 2.1. Slide "Xử lý các trường hợp dùng phần mềm không đồng bộ." (frame 001, 003, 005) — chép nguyên văn

- Tiêu đề: **"Xử lý các trường hợp dùng phần mềm không đồng bộ."**
- **"Tuyệt đối KHÔNG cài đặt kiểu KHÁCH HÀNG ĐỂ LẠI SĐT trong mess -> DATASET LƯỢT MUA HÀNG"**
- **"Đối với Mess thì bạn nên lên đơn bằng phần mềm chat và đồng bộ về phần mềm QLBH đang dùng"**

### 2.2. Ví dụ "1000 tin nhắn" [01:31–02:56] (frame 001)

```mermaid
flowchart LR
  A["1000 tin nhắn"] --> B["100 SĐT"]
  B --> C["10 đơn hàng"]
```

- Giảng viên: xin được 100 SĐT **không có nghĩa** có 100 đơn; thực tế chỉ chốt ~10 đơn, **10 đơn này mới là thứ lên dataset** để chạy quảng cáo "chính xác và hiệu quả" [01:47–02:35]. Tương tự form: không phải 100% người điền form là người mua, nên **đẩy lên dataset phải đúng 100%** [02:36–02:56].

### 2.3. Luồng mess với phần mềm không đồng bộ [02:56–05:03] (frame 002–003, 005)

```mermaid
flowchart LR
  P["Pancake để chat"] -->|"lên đơn"| POS["POS"]
  POS -->|"auto sync"| N["Nhanh.vn"]
```

- Theo giảng viên: Pancake và Nhanh.vn **không có liên hệ gì với nhau** nên khó làm cho "cùng một đơn"; thay vì thế **lên đơn trên chat Pancake**, đơn đẩy về **POS** (ASR: "podcast"/"post" ⚠ = Pancake POS), từ POS **auto-sync về Nhanh** [03:17–03:36]. POS và chat là phần mềm **đồng bộ** → khi lên đơn, POS **đẩy thông tin đơn hàng lên dataset**; POS → Nhanh để vận hành nội bộ [04:00–04:40].
- Cách này là **dễ nhất**; cách khác (mapping thông tin…) khó hơn nhiều; đây là "mindset" giảng viên đưa ra [04:43–05:03]. Phần code liên quan có thể **book đội bên ngoài xử lý tầm 10 triệu**, khi đó chạy rất ổn định [03:42–03:56].

### 2.4. Luồng chạy chuyển đổi [05:03–06:40] (frame 005)

```mermaid
flowchart LR
  K["Khách hàng"] --> L["Landingpage"]
  L --> F["Điền form"]
  F -->|"data"| S["Sheet"]
  S -->|"sale chốt"| T["Thành công"]
  T --> D["Dataset"]
```

- Giảng viên: "cách chuẩn" để chạy chuyển đổi — khách vào landing, điền form, data đổ về sheet, **sale chốt**, **chỉ đơn thành công mới đẩy lên dataset** → chuẩn 100%, về lâu dài dataset "rất ngon" [05:46–06:30].

## 3. Form landing LadiPage [06:42–08:26; 46:28–47:30] (frame 004, 006–011)

- Form mẫu "**Form điền thông tin**" gồm: `Họ và Tên`, `Số điện thoại`, `Địa chỉ`, `Tỉnh/thành`, `Quận/huyện`, `Phường/xã`, `Sản phẩm` (dropdown), và **3 trường `fbp`, `fbc`, `user_agent`** [06:42–07:06].
- Giảng viên: 3 trường này dùng để lấy thông tin gửi lên dataset về sau; **code trong landing tự lấy** `fbp` (1), `fbc` (2), `user agent` (3) rồi điền vào 3 ô [07:47–08:06]. Khi giao cho khách thì **ẩn 3 trường** — khách không biết; dữ liệu vẫn về sheet [08:06–08:26].
- Cuối video nhắc lại: **ẩn trên cả di động và máy tính** [46:40–46:58].
- Cấu hình form ("Cấu hình FORM2", frame 009): mục **"3. MÃ SỰ KIỆN CHUYỂN ĐỔI"**, ô "Sự kiện chuyển đổi Facebook / TikTok / GA" đang chọn `CompleteRegistration`; "Giá trị chuyển đổi" để trống (gợi ý `Ví dụ: 300000`); ô "Mã tuỳ chỉnh nâng cao" gợi ý `fbq('track', 'Purchase', {currency: "VND", value: 300000});`. Giảng viên dặn ở phần mã thực hiện **chọn như trên và đừng điền giá trị** [07:08–07:20].
- **Thiết lập trang → Mã chuyển đổi → Facebook Pixel ID**: ô đang chứa `dataset|API` (frame 010) ⚠ — chỗ điền ID dataset/API theo hướng dẫn riêng của LadiPage, giảng viên nói tự tìm hướng dẫn "trên anh Tết" ⚠ [07:20–07:47].
- **Thiết lập trang → Mã JavaScript/CSS → "Trước thẻ `</body>`"** (frame 132, 47:12): đoạn code chuyển hướng sang URL có tham số; **chép nguyên văn phần đọc được** (dòng 41–47):

  ```js
  // Kiểm tra và chuyển hướng nếu tìm thấy fbp và fbc, và URL chưa chứa tham số fbp hoặc fbc
  if (fbpValue && fbcValue && !urlHasFbpFbcParams()) {
      // Chuyển hướng với fbp, fbc và user-agent
      const redirectUrl = `https://www.chuyendoiso.co/demo1?fbp=${encodeURIComponent(fbpValue)}&fbc=${encodeURIComponent(fbcValue)}&user_agent=${encodeURIComponent(userAgent)}`;
      window.location.href = redirectUrl;
  } else if ((!fbpValue || !fbcValue) && reloadCount < 1) {
      // Nếu không tìm thấy fbp hoặc fbc và số lần tải lại nhỏ hơn 1, tăng số lần tải lại và tải lại sau 1 giây
  ```

  Giảng viên: khi xuất bản landing, copy **link đã xuất bản dán thay vào chỗ `https://www.chuyendoiso.co/demo1`** (ô "direct URL") rồi xuất bản lại [47:05–47:23].

## 4. Lưu form vào Google Sheet [08:26–12:52] (frame 012–020)

- Form → "Lưu Data" → **Tạo cấu hình Form** (2 bước: "Chọn tài khoản liên kết", "Điền cấu hình Form"); loại tài khoản **Google Sheets**; tạo bảng tính mới tên **"Super Ads v1 v2"** (ASR "SuperSV1V2"); tên tài khoản liên kết **"Super Ads v1 v2 - LadiPage"**; hoàn tất → cập nhật → xuất bản [08:35–09:20] (frame 012–014).
- Điền thử form (dữ liệu bừa) → sheet nhận dòng; tên sheet con: **`LadiPage`** [09:25–12:34] (frame 015–016).
- Cột trên sheet (chép nguyên văn tiêu đề, frame 018, 020): `thời gian`, `họ tên`, `sđt`, `địa chỉ`, `city`, `quận`, `phường`, `quốc gia`, `sản phẩm`, `fbp`, `fbc`, `user_agent`, `link landigpage`, `ip`, (cột T: `FORM2`) [11:12–12:08]. Sau đó thêm cột **`trạng thái`** (cột U), **`money`** (cột N) và **`sync dataset`** (cột V) (frame 029, 099, 110).
- Giảng viên **ẩn bớt cột không cần** (frame 017: chuột phải → "Ẩn cột M – R") và test lần 2 với dữ liệu `GDT / 999999999 / test / Hải Phòng / Huyện An Lão / Xã An Thái / Sản phẩm D` [11:57–12:52] (frame 019–020).
- Giảng viên nhận xét: sheet chứa **toàn bộ thông tin có thể gửi lên dataset**; dữ liệu độ khớp (EMQ) "khoảng 8,5" ⚠ [11:47–12:46].

## 5. Import template n8n và nối Google Sheets Trigger [12:52–17:26] (frame 021–033)

- Giảng viên dùng **n8n** ("khá phổ biến, dạo gần đây dùng nhiều") [12:52–12:59]. Lấy **template** ở **Bài 08** ("đẩy data cũ lên dataset dùng **cổng website**") → mục "Tải template tại đây" → copy JSON → dán vào canvas n8n ("import of flow") [13:00–13:54]. Frame 022: URL file `giapducthang.com/…/template-data-cu-dataset.json`; ghi chú trong flow: **"cơ chế bắn — Ưu tiên bắn rời nhau, đừng bắn liên tục"**.
- Canvas mẫu (frame 047, 098): hàng trên **When clicking 'Test workflow' / Schedule Trigger → NocoDB → Limit → HTTP Request → timestamp → set-data-sync → propVal → Crypto → Aggregate → Edit Fields → HTTP Request1 → NocoDB1** (là luồng của Bài 08, giữ nguyên — xem `notes/bai-08-day-data-cu-len-dataset-dung-cong-website-co-template.md`).
- **Google Sheets Trigger** [14:06–17:26]: credential Google OAuth2 (Client ID/Secret; hướng dẫn trong docs n8n); **Poll Times: Every Minute**; **Document** `Super Ads v1 v2`, **Sheet** `LadiPage`; **Trigger On** `Row Updated` (frame 028) rồi `Row Added or Updated`, **Include in Output** `Both Versions`, **Columns to Watch** `trạng thái`, **Header Row** `1` (frame 033) [14:21–17:57].
- Cột **trạng thái**: dropdown "**mới**", "**mua hàng**"… (ASR còn nghe "mua hàng thất bại" ⚠) [15:19–15:50]. Ý: khi đơn thành công, sale chọn **"mua hàng"**; hệ thống bắt thay đổi và đẩy đi [16:01–16:46].
- Trigger của n8n **chỉ bắt khi sheet đổi**, nhưng giảng viên chuyển sang cách **Apps Script bắn webhook** (mục 6) [17:34–17:47]; Google Sheets Trigger không còn nối trong flow cuối (frame 098, 120: node Webhook thay Trigger).

## 6. Apps Script → webhook n8n [17:26–20:35] (frame 034–046)

- Trên sheet: **Tiện ích mở rộng → Apps Script** [17:51–17:58] (frame 034).
- Thêm node **Webhook** (POST) trong n8n; copy **Test URL** dán vào script; lưu → chạy → cấp quyền Gmail [18:22–19:01] (frame 036–037).
- Webhook nhận **body**: `thời gian`, `họ tên`, `sđt`, `địa chỉ`, `city`, `quận`, `phường`, `quốc gia`, `sản phẩm`, `fbp`, `fbc`, `user_agent`, `link.landigpage`, … [19:01–19:07] (frame 039–040).
- **Trình kích hoạt** (frame 041–042): "Thêm trình kích hoạt" — hàm `sendOrderData`, triển khai "Phần đầu", nguồn "Từ bảng tính", loại sự kiện **"Đang thay đổi"** (on change), thông báo lỗi "hằng tuần" [19:09–19:37].
- **Phiên bản 1 — `sendOrderData()`** (frame 035; chép nguyên văn, URL webhook rút gọn vì là URL cá nhân):

  ```js
  function sendOrderData() {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const data = sheet.getDataRange().getValues(); // Lấy toàn bộ dữ liệu trong sheet
    const headers = data[0]; // Dòng tiêu đề (header)
    const url = "https://go.n8n.app/webhook-test/<uuid>";

    for (let i = 1; i < data.length; i++) { // Bỏ qua dòng tiêu đề
      const rowData = data[i]; // Lấy dữ liệu của từng hàng
      const trangThai = rowData[headers.indexOf("trạng thái")]; // Tìm giá trị cột 'trạng thái'

      if (trangThai === "mua hàng") {
        let payload = {};
        // Tạo object chứa dữ liệu của hàng dựa trên tiêu đề và giá trị tương ứng
        headers.forEach((header, index) => {
          payload[header] = rowData[index];
        });

        const options = {
          method: "POST",
          contentType: "application/json",
          payload: JSON.stringify(payload)
        };

        try {
          const response = UrlFetchApp.fetch(url, options);
          Logger.log("Gửi thành công hàng: " + JSON.stringify(payload));
          Logger.log(response.getContentText());
        } catch (error) {
          Logger.log("Lỗi khi gửi hàng: " + JSON.stringify(payload) + ". Chi tiết lỗi: " + error);
        }
      }
    }
  }
  ```

- Giảng viên: ai biết code thì tự viết; không thì **lấy đoạn code của giảng viên** (để lại ở phần mô tả bài), **thay URL webhook** của mình [20:16–20:39].
- **n8n gói Starter 20 USD/tháng** (frame 048: Starter $20/month, 2.5k workflow executions, 5 active workflows); nếu mua qua giảng viên **"2 triệu một năm trên một tài khoản"** ⚠ (theo giảng viên) — cài xong "cứ thế chạy", không phải quan tâm việc upload lên dataset nữa [20:39–21:20].

## 7. Flow n8n nhánh Webhook (nhánh "Sheet → dataset") [21:20–31:44] (frame 049–085)

```mermaid
flowchart LR
  W["Webhook"] --> T["timestamp1"]
  T --> H2["HTTP Request2<br/>ipinfo.io"]
  H2 --> S["set-data-sync1"]
  S --> P["propVal1"]
  P --> C["Crypto1<br/>hash"]
  C --> A["Aggregate1"]
  A --> E["Edit Fields1<br/>id_dataset, token_dataset"]
  E --> H3["HTTP Request3<br/>POST graph.facebook.com/v20.0/dataset_id/events"]
  H3 --> G["Google Sheets<br/>ghi fbtrace_id → sync dataset"]
```

(Thứ tự node theo frame 098, 120, 121; node `Google Sheets` cuối là "read sheet"/update — xem mục 8.4.)

### 7.1. `timestamp1` [21:38–21:55]
- Giảng viên copy node **timestamp** từ nhánh cũ sang → ra `timestamp` (Unix, ví dụ `1728936091`, frame 062/077). Dùng làm **`event_time`** trong payload.

### 7.2. `set-data-sync1` — Manual Mapping (frame 053–084) [21:57–31:44]
Biểu thức chép từ màn hình (lấy dữ liệu từ node `Webhook`):

| Trường | Biểu thức | Ghi chú |
|---|---|---|
| `ho` | `{{ $('Webhook').item.json["body"]["họ tên"].split(" ")[0].toLowerCase() }}` | họ = từ đầu tiên, chữ thường (frame 055–058) [22:17–22:52] |
| `ten` | `{{ $('Webhook').item.json["body"]["họ tên"].split(" ").last().toLowerCase() }}` | tên = từ cuối, chữ thường |
| `phone` | `0{{ $('Webhook').item.json["body"]["sđt"].toString().slice(-9) }}` | lấy **9 số cuối** rồi thêm số `0` đầu (kết quả `0<9 số>`) (frame 059) [23:15–24:22] |
| `money` | `{{ $('Webhook').item.json["body"]["money"] }}` | ví dụ `500000` (cột `money` trên sheet; giảng viên thêm cột này) [24:22–25:24] |
| `city` | `{{ $('HTTP Request2').item.json["city"].normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").replace(/Đ/g, 'D').replace(/đ/g, 'd').toLowerCase() }}` (bản đọc ở frame 077/078; sau đó đơn giản thành `…["city"].toLowerCase()`) | bỏ dấu, chữ thường [29:42–30:18] |
| `country` | `{{ $('HTTP Request2').item.json["country"].toLowerCase() }}` | `vn` |
| `zp` | `{{ $('HTTP Request2').item.json["postal"] }}` | ví dụ `10000` |
| `external_id` | `{{ $('Webhook').item.json["body"]["sđt"] }}` (frame 084) | giảng viên: dùng SĐT làm ID (ban đầu mẫu là `$('Limit').item.json["Order ID"]`) [30:41–30:55] |

- Giảng viên: phần **9 số cuối + thêm 0** là vì có thể số đến dạng `84…` hoặc nhiều dạng khác nên khó nhận biết → quy về 10 số bắt đầu bằng `0` [23:24–24:22].
- **Lưu ý của người ghi:** các biểu thức dạng `$('Limit')…` còn lại từ template cũ hiện lỗi "No path back to node" (frame 053) — giảng viên thay bằng `$('Webhook')` / `$('HTTP Request2')` ở các trường [22:14–31:02].

### 7.3. `HTTP Request2` — tra IP qua ipinfo.io [25:30–29:38] (frame 063–076)
- Mục đích: lấy **city / country / zip (postal)** từ **IP khách** (cột `ip` của sheet) [25:28–25:40; 29:23–29:38].
- Đăng ký tài khoản ipinfo.io (đăng nhập Google) → mục **Token**; trang Billing màn hình ghi **"You're on the Free plan — $0.00 billed monthly — 50k lookups per month. No additional lookups. — Geolocation data"**; gói tiếp theo **Basic $99/tháng, 150k lookups, $20 / 10k extra lookups** (frame 067) [25:42–27:09]. Giảng viên nói gói free "500.000 request/tháng" ⚠ — **màn hình ghi 50k**, lấy theo màn hình.
- Docs ipinfo: lệnh mẫu `curl ipinfo.io/<ip>?token=…`; trả `ip, hostname, city, region, country, loc, org, postal, timezone` (frame 066, 071–072) [27:22–28:14].
- Node HTTP Request: **POST**, URL dạng `https://ipinfo.io/token=…` (⚠ chữ ở frame 073 nhỏ), **Send Body → JSON**: `{ "ip": "{{ $('Webhook').item.json["body"]["ip"] }}" }`; test ra `ip <IP>, hostname dynamic-ip-adsl.viettel.vn, city Hanoi, region Hanoi, country VN, loc 21.0245,105.8412, org AS7552 Viettel Group, postal 10000, timezone Asia/Bangkok` (frame 072, 076) [28:22–29:38].

### 7.4. `propVal1` → `Crypto1` → `Aggregate1` [31:12–31:44]
- Copy cả cụm (`propVal`, `Crypto`, `Aggregate`) từ nhánh cũ: **propVal** gom giá trị thành mảng, **Crypto** băm **SHA-256**, **Aggregate** gộp mảng `hashVal` (giảng viên không mở code từng node; frame 087: `hashVal[0…7]` là chuỗi hex) — **tóm tắt** [31:23–31:44].
- Thứ tự `hashVal` đọc trên màn hình (frame 088, 093, 097): `ln` = `hashVal[0]`, `fn` = `hashVal[1]`, `ph` = `hashVal[2]`, `ct`/`st` = `hashVal[4]`(⚠ hai trường cùng chỉ số), `country` = `hashVal[5]`, `zp` = `hashVal[6]`, `external_id` = `hashVal[7]` (⚠ chữ nhỏ). Giảng viên lưu ý: thêm/bớt trường thì **số thứ tự** thay đổi (xem Bài 08 mục 7).

### 7.5. `Edit Fields1` — ID dataset và token [31:26–31:49; 37:37–38:40] (frame 087, 101, 103)
- Node **Edit Fields** (Manual Mapping), 2 trường `id_dataset` và `token_dataset`. Demo: lúc đầu điền số giả (`1111111111111`, `3123123123123`), sau đó **dán trực tiếp ID + mã truy cập** của dataset **"Demo"** (ID `1191478825352230`) vì cột `sync dataset` chưa nối [37:17–38:40].
- Lấy ID/token: giảng viên đã hướng dẫn ở bài trước ("mọi người biết lấy rồi") — trên Meta: **Nguồn dữ liệu → Tập dữ liệu → Demo → Cài đặt → ID tập dữ liệu / Tạo mã truy cập** (frame 101–102) [31:38–31:44; 38:03–38:27].
- **Token đang hiện đầy đủ trên màn hình** (frame 103–104) — **không chép lại** trong ghi chú này; xem mục Meta.

### 7.6. `HTTP Request3` — gọi API Meta [31:44–39:03] (frame 088–097, 104)
- **POST** tới (chép từ frame 104): `https://graph.facebook.com/v20.0/{{ $('Edit Fields1').item.json["id_dataset"] }}/events?access_token={{ $('Edit Fields1').item.json["token_dataset"] }}` — **Send Body** bật, **Body Content Type** `JSON`, **Specify Body** `Using JSON`.
- **Body JSON** (chép các dòng đọc được từ frame 088, 093–097):

  ```json
  {
    "data": [
      {
        "event_name": "Purchase",
        "event_time": {{ $('timestamp1').item.json["timestamp"] }},
        "action_source": "website",
        "user_data": {
          "country": ["{{ $('Aggregate1').item.json["hashVal"][5] }}"],
          "ct": ["{{ $('Aggregate1').item.json["hashVal"][4] }}"],
          "st": ["{{ $('Aggregate1').item.json["hashVal"][4] }}"],
          "zp": ["{{ $('Aggregate1').item.json["hashVal"][6] }}"],
          "external_id": ["{{ $('Aggregate1').item.json["hashVal"][7] }}"],
          "ph": ["{{ $('Aggregate1').item.json["hashVal"][2] }}"],
          "ln": ["{{ $('Aggregate1').item.json["hashVal"][0] }}"],
          "fn": ["{{ $('Aggregate1').item.json["hashVal"][1] }}"],
          "client_ip_address":"{{$('Webhook').item.json["body"]["ip"]}}",
          "client_user_agent":"{{$('Webhook').item.json["body"]["user_agent"]}}",
          "fbc":"{{$('Webhook').item.json["body"]["fbc"]}}",
          "fbp":"{{$('Webhook').item.json["body"]["fbp"]}}"
        },
        "custom_data": {
          "currency": "VND",
          "value": {{$('Webhook').item.json["body"]["money"]}},
          "order_id":"0{{ $('Webhook').item.json["body"]["sđt"].toString().slice(-9) }}",
          "content_type":"product"
        }
      }
    ]
  }
  ```

  (Các chỉ số `hashVal[4]` ở `ct`/`st` và vài dòng ở frame 088/093 bị nhỏ/mờ ⚠; dòng `order_id` lúc đầu là `{{ $('Webhook').item.json["body"]["sđt"] }}` → giảng viên sửa thành `0` + 9 số cuối để ra **10 số** [36:35–37:09].)
- Lúc đầu `client_ip_address`, `client_user_agent`, `fbc`, `fbp` để rỗng `""` rồi giảng viên điền từ `Webhook` [32:58–36:03]. Giảng viên mở **công cụ tạo payload của Meta** (giao diện tiếng Việt: "Tạo mã / Nhận mã / Thử nghiệm phần tải dữ liệu này") để giải thích các trường `client_user_agent`, `client_ip_address`, `fbc`, `fbp` — **tóm tắt** [33:17–34:13] (frame 089–092).
- Ví dụ **kết quả** (frame 097): `client_ip_address":"<IP>"`, `client_user_agent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/129.0.0.0 Safari/537.36"`, `"value": 500000`, `"order_id":"0<9 số>"`, `"content_type":"product"`.
- **Kết quả gọi API** (frame 104) [38:40–39:03]: `events_received = 1`, `messages = [empty array]`, `fbtrace_id = A0AQoiRmgtA0xl3AgFHCmFY` ⚠ (chữ nhỏ). Giảng viên: "gửi thành công".

## 8. Ghi ngược trạng thái lên sheet và hoàn thiện [37:17–47:55] (frame 099, 105–128)

### 8.1. Cột `sync dataset`
- Thêm cột **`sync dataset`** để ghi ngược kết quả gửi [37:17–37:33] (frame 099). Lúc đầu chạy báo lỗi vì chưa có ID dataset → thêm trực tiếp ID + token như mục 7.5 [37:33–38:40].

### 8.2. Tìm lại đúng dòng trên sheet [39:03–41:00] (frame 105–110)
- Nhận định giảng viên: khi dữ liệu từ webhook đến, **không có số dòng** (row number) → cần node **Google Sheets → Get Row(s)** (Document `Super Ads v1 v2`, Sheet `LadiPage`), **Filters** khớp theo `sđt`, rồi thêm `fbp`, `fbc`, `ip` (lấy từ `Webhook`), **Combine Filters = AND** — để **khớp chính xác** dòng, phòng khi nhiều người cùng bấm [39:37–41:02].

### 8.3. Cập nhật dòng [41:02–42:54] (frame 111–116)
- Node **Google Sheets1 → Update Row**, Mapping Column Mode **Map Each Column Manually**, **Column to Match On** `row_number`; **Values to Update**: `row_number (using to match)` = `{{ $('Google Sheets').item.json["row_number"] }}`, `sync dataset` = `{{ $('HTTP Request3').item.json["fbtrace_id"] }}` (kết quả `A0AQoiRmgtA0xl3AgFHCmFY`) [41:44–42:16].
- Giảng viên **xoá các cột không cần cập nhật** để tránh ghi sai thông tin [41:55–42:05].
- Lỗi n8n: **"Problem in node 'Google Sheets1' — Column names were updated after the node's setup"** (cần refresh danh sách cột) [42:16–42:54] (frame 115). Giảng viên không tìm ra ngay nguyên nhân, đoán do **mới liên kết sheet nên chưa nhận cột cập nhật** ⚠ [42:54–43:07]; ở frame 120–121 canvas chỉ còn node cuối **`Google Sheets`** sau `HTTP Request3` — **không rõ node update đã nối hay chưa** ⚠.

### 8.4. Bật Active và chạy thật [43:07–46:28] (frame 117–129)
- Bật **Active**; thay **Test URL → Production URL** trong Apps Script (`https://go.n8n.app/webhook/<uuid>`) [43:09–43:56] (frame 117–118).
- Chạy: đổi trạng thái → n8n nhận → **thành công** (execution `15 Oct at 03:32:38 … Succeeded`, frame 120) [43:56–44:21].
- **Lỗi lặp**: mỗi lần đổi 1 dòng lại thấy **2 execution** [44:27–45:07] (frame 121–124). Giảng viên: do script `sendOrderData` **gửi lại tất cả dòng đang "mua hàng"** mỗi khi sheet đổi.
- **Sửa**: đổi sang hàm **`onEdit(e)`** (cài trình kích hoạt "Từ bảng tính — Đang chỉnh sửa") — chỉ lấy **dòng vừa sửa**; các trình kích hoạt cũ `sendOrderData` phải xoá/đổi [45:07–46:28] (frame 125–129, 135–136). Sau sửa, mỗi lần chỉnh sheet chỉ ra **1 execution** [46:14–46:28].
- **Phiên bản 2 — `onEdit(e)`** (frame 136; chép nguyên văn, URL webhook rút gọn):

  ```js
  function onEdit(e) {
    const sheet = e.range.getSheet(); // Lấy sheet đang chỉnh sửa
    const editedRow = e.range.getRow(); // Lấy số dòng vừa chỉnh sửa
    const headers = sheet.getDataRange().getValues()[0]; // Lấy tiêu đề (header)
    const statusIndex = headers.indexOf("trạng thái"); // Vị trí của cột 'trạng thái'

    if (statusIndex === -1) {
      Logger.log("Không tìm thấy cột 'trạng thái'.");
      return;
    }

    const data = sheet.getRange(editedRow, 1, 1, sheet.getLastColumn()).getValues()[0]; // Lấy dữ liệu của dòng chỉnh sửa
    const trangThai = data[statusIndex]; // Lấy giá trị của cột 'trạng thái'

    if (trangThai === "mua hàng") {
      let payload = {};
      // Tạo object chứa dữ liệu của hàng dựa trên tiêu đề và giá trị tương ứng
      headers.forEach((header, index) => {
        payload[header] = data[index];
      });

      const url = "https://go.n8n.app/webhook/<uuid>";
      const options = {
        method: "POST",
        contentType: "application/json",
        payload: JSON.stringify(payload)
      };

      try {
        const response = UrlFetchApp.fetch(url, options);
        Logger.log("Gửi thành công hàng: " + JSON.stringify(payload));
        Logger.log(response.getContentText());
      } catch (error) {
        Logger.log("Lỗi khi gửi hàng: " + JSON.stringify(payload) + ". Chi tiết lỗi: " + error);
      }
    }
  }
  ```

  Giảng viên cũng nhắc: do dùng `onEdit` nên **tạo lại trình kích hoạt** (Hàm `onEdit`, Phần đầu, Từ bảng tính, **Đang chỉnh sửa**, lưu) [45:22–45:48].

### 8.5. Chốt và tài liệu giao kèm [46:28–47:55]
- Giảng viên sẽ để dưới video **3 thứ**: **link template landing**, **template n8n**, **mẫu Apps Script** để chạy automation [46:28–47:45]. Nhắc lại **ẩn các trường dữ liệu ẩn** cho khách, cả di động và máy tính [46:40–46:58].

## 9. Meta (chuẩn)

| Điểm trong bài | Tài liệu Meta | Kết luận |
|---|---|---|
| **"Tuyệt đối không cài SĐT để lại trong mess → lượt mua hàng"; đẩy lên dataset phải đúng 100%** (Lark; [01:06–02:56]) | Khi dùng Conversions API, nhà quảng cáo **cam kết `action_source` chính xác**; sự kiện nhắn tin chỉ đại diện cho tương tác **trong luồng chat** | **Khớp Meta** (và Bài 12 "không fake số liệu"). Lead (SĐT) ≠ Purchase |
| **Mess: Pancake chat → POS → Nhanh; POS đẩy đơn lên dataset** ([03:17–05:03]) | Business Messaging CAPI qua **partner** (`page_events`); **một dataset cho mỗi page** qua Dataset API; sự kiện nhắn tin chỉ cho tương tác **trong luồng chat**; tối ưu **Purchase** chỉ cho quảng cáo **Click-to-Messenger/WhatsApp** | Ý "đồng bộ phần mềm bán hàng/chat với partner để đẩy đúng đơn" **hợp Meta**; cách hợp chuẩn do **partner (POS) gửi** chứ không tự ghép bằng sheet |
| **`event_time` = `timestamp` lúc n8n chạy** ([21:38–21:55]) | `event_time` = Unix timestamp (giây, GMT) **lúc sự kiện thực sự xảy ra**; tối đa **7 ngày** trước lúc gửi, quá hạn thì **cả request lỗi** | **Khớp** nếu sale đổi trạng thái đúng lúc chốt đơn (gần real-time). Nếu sửa trạng thái trễ hoặc gửi lại đơn cũ thì sai thời điểm — xem Bài 08 mục 8 |
| **`action_source = "website"`** cho đơn **sale chốt sau khi khách điền form** | `action_source` phải **đúng nơi chuyển đổi xảy ra** (giá trị: `email`, `website`, `app`, `phone_call`, `chat`, `physical_store`, `system_generated`, `business_messaging`, `other`); `website` = chuyển đổi **làm trên website** | Đơn do sale chốt qua điện thoại/chat **không xảy ra trên website**. Chọn giá trị đúng kênh thực tế (`phone_call`, `chat`, `other`…); Meta **không** có hướng dẫn riêng cho "lead form + sale chốt" |
| **Payload không có `event_source_url`** (frame 088–097) | Với sự kiện **website**, `event_source_url` và `client_user_agent` là **bắt buộc** | Thiếu `event_source_url`; sheet **đã có** cột `link landigpage` — nên dùng giá trị đó |
| **`ph` = `0` + 9 số cuối** (ví dụ `0<9 số>`) rồi băm ([23:15–24:22]) | `ph`: bỏ ký hiệu, chữ và **số 0 đầu**; **bắt buộc có mã quốc gia** | **Sai chuẩn**: phải chuẩn hoá thành `84<9 số>` rồi mới SHA-256 (cùng lỗi với Bài 08) |
| **`ct`/`zp`/`country` lấy từ IP qua ipinfo.io** (`city "hanoi"`, `zp 10000`, `country vn`) ([25:28–31:02]) | `ct`, `zp`, `country` là **thông tin khách hàng**; `ct` chữ thường, **không khoảng trắng**; `zp` chữ thường, không khoảng trắng/gạch; `country` ISO 3166-1 alpha-2 | Tài liệu Meta đã đọc chỉ nêu **định dạng**, **không có hướng dẫn suy luận qua IP**. `postal` của ipinfo là mã theo **vị trí IP/nhà mạng**, không phải mã khách khai; form đã có `city`/`quận`/`phường` — nên dùng giá trị khách khai. `city` còn thừa khoảng trắng nếu địa danh có 2 từ (ví dụ `ha noi` → cần `hanoi`) |
| **`st` = `hashVal[4]` (cùng chỉ số với `ct`)** (⚠ chữ nhỏ) | Ngoài Mỹ: `st` chữ thường, không dấu câu, không ký tự đặc biệt, **không khoảng trắng** | Cần kiểm tra lại: `st` nên là tỉnh/thành đã chuẩn hoá, không phải cùng giá trị `ct` |
| **`fbp`, `fbc`, `client_ip_address`, `client_user_agent` lấy từ trường ẩn của landing, không băm** (mục 3, 7.6) | `client_ip_address`, `client_user_agent`, `fbc`, `fbp`: **không băm**; IP phải là **IP thật**; `fbc`/`fbp` lấy từ cookie `_fbc`/`_fbp` | **Khớp**: đây là dữ liệu **thật của lượt truy cập** (khác Bài 08/12 phải tự điền). `ph`, `fn`, `ln`, `ct`, `st`, `zp`, `country` (Meta yêu cầu băm) được băm SHA-256 |
| **`external_id` = SĐT; `order_id` = SĐT (hoặc "không dùng cũng được")** ([32:47–32:58]; [30:41–30:55]) | `external_id`: ID duy nhất của nhà quảng cáo (ID thành viên, user ID…), khuyến nghị băm; cần **`event_id` duy nhất** để phân biệt các sự kiện giống nhau | Payload **không có `event_id`**; `order_id` = SĐT trùng nếu cùng khách mua nhiều lần. Nên dùng mã đơn duy nhất nếu có |
| **Gửi trùng: mỗi lần sửa sheet bắn 2 dòng; sửa bằng `onEdit`** ([44:27–46:28]) | Meta dùng cặp **`event_id` + `event_name`** để phân biệt/loại trùng (Pixel `eventID` ↔ server `event_id` trong 48 giờ); `event_id` nên là chuỗi duy nhất | **Sửa `onEdit` là đúng hướng** (gửi 1 sự kiện/đơn). Payload không có `event_id`; nên thêm `event_id` duy nhất + chặn gửi lại nếu `sync dataset` đã có giá trị |
| **Token dataset dán trực tiếp trong node và hiện trên video** (frame 103–104); `access_token` nằm **trong URL** | Màn hình Meta: lưu mã truy cập ở nơi an toàn, Facebook không lưu lại; partner chỉ gửi dữ liệu doanh nghiệp đã cấp quyền | Token = **quyền gửi sự kiện vào dataset**; lộ là bị gửi sai. Tạo lại token sau khi quay video; dùng credential n8n thay vì dán thẳng |
| **Đẩy từng sự kiện khi sale đổi trạng thái (gần real-time)** | Meta khuyến nghị gửi **real-time hoặc theo lô gần real-time** | **Khớp** (và khác Bài 08/13 đẩy data cũ theo lịch) |

Nguồn: [Meta — Server event parameters (`event_time`, `action_source`, `event_source_url`, `event_id`)](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event); [Meta — Customer information parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/customer-information-parameters); [Meta — Conversions API for Business Messaging](https://developers.facebook.com/documentation/ads-commerce/conversions-api/business-messaging); [Meta — Deduplicate Pixel and server events](https://developers.facebook.com/documentation/ads-commerce/conversions-api/deduplicate-pixel-and-server-events); [Meta — Conversions API Best Practices](https://developers.facebook.com/documentation/ads-commerce/conversions-api/best-practices).

**Cách hợp chuẩn (theo tài liệu Meta):** đơn thật chốt trong 7 ngày gần nhất gửi `Purchase` đúng `event_time`, `action_source` đúng nơi chốt, `ph` có mã quốc gia, `event_source_url` cho sự kiện website; đơn cũ hơn 7 ngày dùng **Custom Audience từ danh sách khách hàng** — xem [Meta — Customer File Custom Audiences](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/custom-audiences) và Bài 05, Bài 08 mục 8. Gửi tin nhắn chủ động qua Messenger ngoài khung 24 giờ chịu giới hạn riêng (không dùng tag để quảng cáo) — xem [Meta — Messenger send messages](https://developers.facebook.com/documentation/business-messaging/messenger-platform/send-messages) (không liên quan trực tiếp đến luồng bài này, chỉ để đối chiếu khi dùng chat).

## 10. Nội dung xác nhận hoặc bổ sung từ màn hình

- Slide Lark "Xử lý các trường hợp dùng phần mềm không đồng bộ." và 3 sơ đồ (1000 tin nhắn → 100 SĐT → 10 đơn; Pancake → POS → Nhanh.vn; Khách hàng → Landingpage → Điền form → Sheet → Thành công → Dataset) — frame 001–005.
- Form LadiPage, cấu hình FORM2, "Thiết lập trang → Mã chuyển đổi / Mã JavaScript/CSS" — frame 004–011, 131–133.
- Cấu trúc Google Sheet **Super Ads v1 v2 / LadiPage** (cột, dropdown `trạng thái`, `sync dataset`) — frame 016–020, 029, 099, 110.
- Toàn bộ cấu hình node n8n (Google Sheets Trigger, Webhook, set-data-sync1, HTTP Request2/3, Edit Fields1, Google Sheets/Google Sheets1), mã Apps Script 2 phiên bản, trình kích hoạt, lịch sử execution — chỉ có trên màn hình (frame 021–128, 134–136).
- Trang ipinfo.io (đăng ký, free plan **50k lookups/tháng**, docs Geolocation) — frame 063–072.
- Màn hình Meta: công cụ tạo payload (frame 089–092); Business Suite → Tập dữ liệu → dataset "Demo" (ID 1191478825352230, chủ sở hữu GDT Automation; 3 người có quyền kiểm soát, gồm "Conversions API System User") và trang Cài đặt (frame 101–102).
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 11. Điểm đã xác minh / cần xem lại

- "mét", "MET", "map" = mess/Messenger; "tết", "phép", "bếp", "pet", "PES" = page; "ban cách", "fan cách" = **Pancake**; "podcast", "post" [03:33–04:13] ⚠ = **Pancake POS**; "nhanh này", "nhanh.vn" = **Nhanh.vn**; "Nucodb", "nôco" = NocoDB; "tấm nào", "l8n", "tấm giờ" = **n8n**; "binimessing", "BMSC" = business_messaging; "copy", "KP" = CAPI; "data xét", "data set" = dataset; "STV4", "STTV4" = khoá STTTv4 (credential `n8n.automation - STTTv4` ở frame 022); "PID", "PSID", "mess ID" = PSID; "PAD", "page_pid" = page ID.
- "ship xe", "sheet"/"xít" = **sheet** (Google Sheets); "nhá hát"/"áp clip"/"app script"/"áp script" = **Apps Script**; "webhack", "webhub", "kia" = **webhook**; "trigger"/"kích hoạt" = trình kích hoạt Apps Script; "mpc"/"NBC" = `fbc`; "mp3"/"FPC"/"fbq" [33:41; 35:50] ⚠ có thể là `fbp`/`fbc`; "User Angle" = **User Agent**; "ip.info.io" = **ipinfo.io**; "ro5 bờ" [40:55] ⚠ = row number.
- "chuyển đổi/chạy truyền đổi" = chạy chuyển đổi (conversion); "đơn trên nhanh này" = đơn trên Nhanh.vn; "post.net" [28:06] ⚠ — có thể chỉ nói "POST".
- "tên: Super SV1 V2" [08:47] = sheet **Super Ads v1 v2** (theo màn hình).
- ⚠ [03:42–03:56]: "thuê bên ngoài xử lý tầm chục triệu" — số tiền theo lời giảng viên, ASR không rõ ("tầm 10 triệu").
- ⚠ [07:27–07:47]: hướng dẫn điền "Facebook Pixel ID = `dataset|API`" của LadiPage — giảng viên nói lướt, nội dung chính xác cần tua lại; "trên anh Tết" có thể là "trên trang của LadiPage".
- ⚠ [11:47–12:46]: "độ khớp ở trên Dataset khoảng 8,5 điểm" — ASR mơ hồ; có thể là điểm Event Match Quality (xem bảng Meta trong Bài 08).
- ⚠ [15:34–15:50]: tên các giá trị dropdown `trạng thái` ("mới", "mua hàng", "mua hàng thất bại"?) — chỉ thấy rõ `mua hàng` ở frame 029.
- ⚠ [20:53–21:13]: giá "2 triệu một năm một tài khoản" khi mua n8n qua giảng viên — theo lời giảng viên, không có trên slide.
- ⚠ [27:00–27:09]: giảng viên nói free "500.000 request/tháng"; màn hình ipinfo ghi **50k lookups per month** — lấy theo màn hình.
- ⚠ [38:55–39:20]: đoạn nói về **"điều kiện so sánh để cập nhật"** và node "ghép row" rất rối trong transcript; nội dung dựa vào frame 105–116 (Get Row(s) lọc theo `sđt`, `fbp`, `fbc`, `ip`).
- ⚠ [42:54–43:09]: nguyên nhân lỗi "Column names were updated after the node's setup" không được xác nhận; node update không rõ có nối ở bản cuối.
- ⚠ payload: chỉ số `hashVal` của `ct`/`st`, và vài dòng JSON ở frame 088/093 chữ nhỏ; kiểm tra lại bằng template giảng viên chia sẻ.
- ⚠ URL webhook, token dataset, `fbtrace_id`, `access_token` hiện trên màn hình — **không chép** (URL rút gọn thành `<uuid>`).
- ⚠ Đoạn 17:26–17:47 (transcript nói "áp clip … gửi dữ liệu lên n8n") và 46:28–47:45 (3 file bàn giao) mô tả bằng giọng nói; danh sách 3 thứ là **tóm tắt** theo transcript, chưa có slide xác nhận.
