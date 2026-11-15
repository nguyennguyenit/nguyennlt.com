# Bài 17 — Super Ads: Cấu hình Tools + Template (LadiPage)

> STTTv4 bài 47 dùng **cùng video** với Super Ads v1 Bài 17 (mã video Bunny `57c94c1c-6210-4efb-8d4f-bfe40fc900f6`). Nội dung dưới đây chép từ [ghi chú Super Ads](../../super-ads-v1/notes/bai-17-cau-hinh-tools-template-landipage.md); timestamp giữ nguyên.

> Nguồn: `Bài 17 Super Ads – Cấu hình Tools + Template (LandiPage).mp4` (16:22). Transcript: `transcripts/bai-47.md`. Ảnh màn hình: `frames/bai-47/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Meta:** = đối chiếu tài liệu chính thức của Meta. Khi lời giảng/slide khác tài liệu Meta, **lấy Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Bài này nối tiếp [Bài 16](../../super-ads-v1/notes/bai-16-tools-day-dataset-chuyen-doi-landingpage-chuan-p1.md) (giới thiệu bộ tool). Các đối chiếu Meta đã có ở Bài 16 mục 6 **không lặp lại**; chỉ nêu điểm mới ở mục 8.

## 1. Tóm tắt

- Hướng dẫn **cài đặt (setup) bộ tool** của Bài 16: clone **template Google Sheet**, khai báo dataset, cấu hình **LadiPage** (form, mã chuyển đổi, Facebook Conversion API), bật **Apps Script + trigger** [00:03–14:04].
- **Google Sheet:** bấm "Tạo một bản sao", chờ ~30 giây; **không đổi tên 2 sheet** `LadiPage` và `Dataset`; xoá dòng dữ liệu mẫu; mỗi dataset muốn chạy thì thêm 1 dòng gồm ID, token, version, status `on` [00:03–02:55].
- **LadiPage:** chọn tài khoản Google Sheets liên kết → nhập ID bảng tính + trang tính `LadiPage` → thêm tài khoản **Facebook Conversion API** (pixel/dataset ID + token) → đặt sự kiện chuyển đổi **`CompleteRegistration`** (không điền giá trị) → điền **Facebook Pixel ID** theo số dataset muốn đẩy → xuất bản [03:04–06:46].
- Cấu hình ô **số điện thoại** của form đúng chuẩn ngay từ đầu (bật biểu thức kiểm tra số 0 đầu) và **đánh lại "vị trí phần tử" 1, 2, 3…** khi thêm trường mới [07:42–08:46].
- **Test:** điền form demo 1 → dữ liệu về Google Sheet → **căn lại cột** (ip/form/money) → xoá dòng test đầu tiên → điền `money` + đổi `status` = "mua hàng" → cột `city`/`zipcode`/`country` tự điền và `fbtrace_id_1` có giá trị [08:52–15:04].
- **Apps Script:** mở Tiện ích → Apps Script → Chạy → cấp quyền ("Google chưa xác minh ứng dụng này" → Nâng cao → cho phép) → thêm **trigger** `onEdit` / Từ bảng tính / Đang chỉnh sửa, báo lỗi **hằng tuần** [12:17–14:04].
- Form **demo 2** cấu hình tương tự; hai cơ chế (demo 1 redirect, demo 2 script) khác nhau, ai thích dùng cách nào thì dùng [15:12–16:07].

## 2. Sơ đồ quy trình setup (tổng hợp từ lời giảng, không phải slide)

```mermaid
flowchart TD
  A["Clone template Google Sheet"] --> B["Sheet Dataset: ID, token, version, status on"]
  B --> C["LadiPage: liên kết Google Sheets"]
  C --> D["Thêm tài khoản Facebook Conversion API"]
  D --> E["Mã chuyển đổi: Facebook Pixel ID theo số dataset"]
  E --> F["Xuất bản và test form"]
  F --> G["Căn lại cột trong sheet LadiPage"]
  G --> H["Apps Script: cấp quyền và thêm trigger onEdit"]
  H -->|"status = mua hàng"| I["Đẩy lên dataset và ghi fbtrace_id"]
```

Chân trang các màn hình: **"Tools by: giapducthang.com | noti.edu.vn | noti.education"**.

## 3. Clone và cấu hình Google Sheet [00:03–02:55] (frame 002–004, 021, 045)

- Link template nằm **phần mô tả** của bài học; mở link thấy trang **"Sao chép tài liệu"** (Google Sheets) → bấm **"Tạo một bản sao"**, chờ ~30 giây để clone [00:08–00:46]. Trên màn hình có cảnh báo "Tập Apps Script đính kèm với các tài liệu này" và nút "Xem tập Apps Script" (frame 002).
- **Không đổi tên** hai sheet (tab) `LadiPage` và `Dataset` [00:50–00:57; 02:47–02:55]. Màn hình xác nhận mã Apps Script gọi đúng tên này: `getSheetByName("LadiPage")` và `getSheetByName("Dataset")` (frame 038).
- Sau khi clone: **xoá các dòng dữ liệu mẫu** [00:57–01:03].
- Sheet **Dataset** — mỗi dataset muốn đẩy thì thêm **một dòng** [01:03–02:40]:

| Cột | Cách điền (theo giảng viên) | Ghi chú từ màn hình |
|---|---|---|
| `stt` | số thứ tự 1, 2, 3… | frame 021, 045: 3 dòng stt 1–3 |
| `id_dataset` | vào **Trình quản lý sự kiện → Nguồn dữ liệu → dataset → Cài đặt**, copy **ID tập dữ liệu** [01:13–01:28] | frame 005: tab "Cài đặt", mục "ID tập dữ liệu" |
| `token_dataset` | trong **Cài đặt** kéo xuống phần thiết lập tích hợp trực tiếp → **tạo mã truy cập** (access token), copy dán vào [01:34–01:47] | frame 006: "Sao chép và lưu mã truy cập ở nơi an toàn vì Facebook sẽ không lưu trữ mã này" |
| `version` | chọn **v20.0 hoặc v21.0** — giảng viên chọn 20.0 [01:47–02:03] | frame 004: ô tô xanh "v20.0" |
| `status_dataset` | muốn chạy dataset nào thì bật **`on`**; không bật thì dữ liệu **không bắn lên** [02:03–02:21] | frame 004: "on" |

- Khi thêm dataset mới, **kéo (copy) công thức/định dạng xuống** cho các dòng; giảng viên nói ai thích làm "hàn xích" thì làm, bản thân không làm "tự nhảy dòng" [02:21–02:40] ⚠ (nghe không rõ).
- Các phần khác (token ipinfo ở ô F1…) **điền như hướng dẫn Bài 16** [02:39–02:47]. Mã Apps Script đọc token ipinfo từ ô **`F1` của sheet `Dataset`** (frame 038 dòng 6).
- Mã Apps Script **chỉ chạy các dòng có `status_dataset` = `on`**; nếu không có dòng nào thì ghi log "Không có dòng nào có 'status_dataset' là 'on'." rồi dừng (frame 038 dòng 15–20).
- Trên màn hình ID dataset và token **đều hiện rõ — không chép** (xem mục 7).

## 4. Cấu hình LadiPage [03:04–06:46] (frame 008–020, 022)

### 4.1. Gắn Google Sheets vào form [03:04–03:58]

- Chọn form (FORM2) → bấm **"Lưu Data"** trên thanh công cụ form → hộp **"Tạo cấu hình Form"** (2 bước: *Chọn tài khoản liên kết* → *Điền cấu hình Form*) [03:24–03:36] (frame 010–011).
- Chọn tài khoản **Google Sheets** (danh sách có nhiều tài khoản Google/Email liên kết; không chép email) [03:36–03:43].
- Bước 2: chọn **"Nhập ID bảng tính"**, dán **ID Google Sheet** vừa clone, bấm **"Đồng bộ"**, **Trang tính = `LadiPage`**, bấm **"Tiếp tục"** [03:43–03:58] (frame 012). Footer hộp thoại hiện "Tài khoản đã liên kết (0/3)" — ý nghĩa ⚠ chưa rõ.

### 4.2. Thêm tài khoản Facebook Conversion API [04:40–05:11] (frame 015–017)

- Trong **LadiPage → Tích hợp → Tạo tài khoản liên kết** → chọn **Facebook Conversion API** [04:40–04:56].
- Điền: **Tên tài khoản liên kết** → **Pixel ID** (ID dataset) → **Token** → **"Thêm tài khoản"** [04:56–05:08]. (Trường Token bị che; không chép.)

### 4.3. Mã sự kiện chuyển đổi (trong cấu hình form) [03:58–04:19] (frame 013, 019)

- Mục **"3. MÃ SỰ KIỆN CHUYỂN ĐỔI"**: ô **"Sự kiện chuyển đổi Facebook / TikTok / GA"** chọn **`CompleteRegistration`**; **không điền "Giá trị chuyển đổi"** [04:07–04:16]. Ô "Mã chuyển đổi Google Ads", "Nhãn chuyển đổi" để trống.
- Hộp "Mã tuỳ chỉnh nâng cao (Không bắt buộc)" chỉ có placeholder mẫu `fbq('track', 'Purchase', {currency: "VND", value: 300000});` (gợi ý của LadiPage, **không phải** mã giảng viên nhập) (frame 019).
- Hành động sau khi hoàn thành form: **"Hiện popup mặc định - Cảm ơn bạn"** (frame 013); khi test, form báo hộp "Alert — Cảm ơn bạn" [11:02] (frame 034).

### 4.4. Facebook Pixel ID — theo số dataset muốn đẩy [04:19–06:28] (frame 014, 018)

- Vào **Thiết lập trang → Mã chuyển đổi → ô "Facebook Pixel ID"** [04:19–04:37; 05:11–05:18].
- Theo giảng viên: **muốn đẩy bao nhiêu dataset thì điền bấy nhiêu**; dataset thứ 2, 3… thì copy thêm mục rồi đánh số 2, 3 [05:18–05:32; 06:16–06:28].
- Định dạng trên màn hình (frame 018): mỗi mục là `<ID dataset>|API`, các mục cách nhau dấu phẩy; mục thứ 2, 3 có hậu tố `_2`, `_3` — dạng: `<ID>|API,<ID>_2|API,<ID>_3|API` (ID thật không chép). Frame 014 cho thấy ô này lúc đầu có giá trị mẫu dạng `…API`.
- Mục "Zalo Ads Pixel ID" để **"Không sử dụng"** (frame 014, 018).
- Theo giảng viên: **đăng ký form → chỉ đẩy `CompleteRegistration`; sự kiện mua hàng không đẩy ở đây mà đẩy qua sheet** (khi sale chốt đơn và cập nhật `status`, dữ liệu lên các dataset đang `on`) [05:36–06:16].

### 4.5. Xuất bản [06:28–06:57] (frame 022)

- Bấm **"Xuất bản"** → "Mừng quá, xuất bản thành công rồi!" → ra link trang; giảng viên nói đây chính là **link demo 1** [06:34–07:06].
- Có lời mời của LadiBoost/LadiFlow trong hộp thoại (quảng cáo của LadiPage).

### 4.6. Form và trường cấu hình [07:06–08:49] (frame 023–026)

- Trong form: phần **trên (đóng khung đỏ)** là khách điền (Họ và Tên, Số điện thoại, Địa chỉ, Tỉnh/thành, Quận/huyện, Phường/xã, Sản phẩm); phần **dưới** (`fbp`, `fbc`, `user_agent`) **hệ thống tự điền** [07:16–07:37] (frame 024: ô `fbp`/`fbc` hiện chuỗi giá trị `fb.1.…`, ô user agent hiện chuỗi `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 …`).
- Thêm trường mới tuỳ ý, nhưng chú ý [07:37–08:49]:
  1. **Số điện thoại:** chọn **đúng kiểu trường số điện thoại** (loại có sẵn ở phía trên) rồi **cấu hình** — vào phần nâng cao, **bật "biểu thức"** (regex) để dữ liệu **có số 0 ở đầu** (dạng `09…`). Theo giảng viên `+84…` cũng được nhưng đẩy lên dataset sẽ **phải xử lý nhiều**, nên chuẩn từ đầu [07:54–08:20].
  2. Có **email** thì đặt đúng trường email [08:21–08:25].
  3. **Đánh lại "Vị trí phần tử (Tab)"** theo thứ tự 1, 2, 3… khi thêm/bớt trường [08:28–08:46] (frame 026: trường `user_agent` có "Tên lấy dữ liệu = `user_agent`", "Chữ gợi nhắc = `user_agent`", "Giá trị mặc định = `user_agent`", "Vị trí phần tử (Tab) = 10").

## 5. Test và căn lại cột trong sheet `LadiPage` [08:49–11:56] (frame 027–036)

1. Điền form demo 1 rồi bấm **KÍCH HOẠT** → dữ liệu về Google Sheet [08:49–09:16] (frame 027–028). URL demo 1 khi test chứa tham số `fbp=…&fbc=…` (frame 033).
2. Dòng đầu về **bị lệch cột** vì template ban đầu: giảng viên chỉnh lại để dữ liệu rơi đúng cột [09:18–10:40]:
   - Họ tên → `name`; số điện thoại → `phone`; cột thông tin `fbp`, `fbc`, `user_agent` ⚠ (transcript "mpc mpc và yêu rằng" = fbp, fbc, user_agent) [09:25–09:41].
   - Sau cột `link landingpage` còn có **`ip`, `form`, `money`**. Khi thêm trường thì dữ liệu nhảy sai nên phải **thêm/xoá cột** cho `ip` và `form` nằm đúng chỗ [09:41–10:35]. Trên màn hình sau chỉnh: `ip` ở cột S, `form` T, `money` U, `city` V, `zipcode` W, `country` X, `status` Y, `fbtrace_id_1…` từ cột Z (frame 044; trước chỉnh là R, S, T, U, V, W, X, Y — frame 028).
   - **Cột tô vàng = cột quan trọng**, bắt buộc có dữ liệu đúng [10:35–10:44; 11:39–11:48].
3. Điền form test lần 2 → dữ liệu mới về **dòng 2** → **xoá dòng đầu tiên** (dòng test bị lệch) [10:44–11:28].
4. Cột `thời gian` hiện số (ví dụ `45583.58596`) → giảng viên nói **định dạng lại thành thời gian** [11:28–11:39] (frame 028 → 036: `18/10/2024 14:05:46`).

## 6. Kích hoạt đẩy "mua hàng" + Apps Script + trigger [11:56–15:04] (frame 037–044)

### 6.1. Chốt đơn → đổi status [11:56–12:17; 14:04–15:04]

- Sale gọi chốt được đơn → điền **`money`** (ví dụ 555.000) → đặt **`status` = "mua hàng"** [11:56–12:17].
- **`city`, `zipcode`, `country` không cần nhập**; khi bấm "mua hàng", hệ thống điền (ví dụ `hanoi`, `10000`, `vn`) và đẩy lên dataset [14:04–14:28] (frame 044).
- Cột **`fbtrace_id_1`** hiện giá trị = đã đẩy **thành công** lên dataset; nhìn dòng nào có giá trị này là biết đã cập nhật xong [14:28–14:44].
- `city`/`zipcode`/`country` **lấy từ địa chỉ IP** của người đăng ký (tra IP ra thông tin rồi cập nhật) [14:44–15:01].
- Dataset nào chưa điền hoặc không bật `on` thì **không đẩy** [15:09–15:18].

### 6.2. Apps Script [12:17–13:27] (frame 037–042)

- Mở **Tiện ích → Apps Script**; mã trong `Mã.gs` xử lý toàn bộ [12:17–12:32]. Bấm **Chạy** → hộp **"Yêu cầu ủy quyền"** → chọn tài khoản → cảnh báo **"Google chưa xác minh ứng dụng này"** → chọn **Nâng cao** → vào dự án (không an toàn) → **Cho phép** [12:32–13:09] (frame 039–040).
- Theo giảng viên: script **không đẩy dữ liệu ra ngoài**, **trừ** việc đẩy lên **Conversions API của Facebook** [12:51–13:20]. *(Màn hình cho thấy mã còn gọi **ipinfo.io** — xem mục 8 / ⚠.)*
- Thành phần mã nhìn thấy trên màn hình (đọc từ frame 038, 041, 042 — **tóm tắt**, một số dòng 44–120 không có trong khung hình):
  - Hàm `onEdit(e)`; lấy dòng đang sửa `e.range.getRow()`; chỉ xử lý khi **`rowData[statusIndex] === "mua hàng"`**.
  - `timestamp = Math.floor(Date.now() / 1000)`; `ip` lấy từ cột `ip`.
  - Gọi `https://ipinfo.io?token=${tokenIpinfo}` bằng `UrlFetchApp.fetch` để tra thông tin IP.
  - Phần tạo sự kiện (dòng 121–127): `action_source: "website"`, `user_data: hashedData`, `custom_data: { currency: "VND", value: rowData[…"money"…], order_id: rowData[…"phone"…], content_type: "product" }`.
  - `sendDataToFacebook(body, version, idDataset, tokenDataset, sheet, fbtraceColumn, editedRow)` gửi `POST` tới `https://graph.facebook.com/${version}/${idDataset}/events?access_token=${tokenDataset}`; nếu phản hồi có `fbtrace_id` thì ghi vào ô `fbtrace_id_N` và log "fbtrace_id đã được cập nhật: …"; lỗi thì log "Lỗi khi gửi dữ liệu: …".
  - Hàm `hashSHA256(value)` băm SHA-256 (comment "Hàm băm SHA-256").
  - Tên cột mà mã tìm theo header: `stt`, `id_dataset`, `token_dataset`, `version`, `status_dataset` (sheet `Dataset`); `status`, `zipcode`, `country`, `city`, `ip`, `money`, `phone` (sheet `LadiPage`).

### 6.3. Trigger (kích hoạt) [13:20–14:04] (frame 043)

- Menu **Kích hoạt (đồng hồ)** → **Thêm trình kích hoạt** với cấu hình trên màn hình:

| Tuỳ chọn | Giá trị |
|---|---|
| Chọn hàm sẽ chạy | `onEdit` |
| Chọn hoạt động triển khai sẽ chạy | Phần đầu |
| Chọn nguồn sự kiện | Từ bảng tính |
| Chọn loại sự kiện | Đang chỉnh sửa |
| Cài đặt thông báo lỗi | **Thông báo cho tôi hằng tuần** |

- Theo giảng viên: có thể chọn **báo lỗi ngay lập tức**; khi chạy ổn định thì **1 tuần/lần** — giảng viên chọn 1 tuần [13:35–14:04]. Sau đó bấm **Lưu**.

## 7. Form demo 2 và code JavaScript [15:09–16:21] (frame 009, 047–049)

- Các bước trên đang làm với **form demo 1**; **form demo 2 setup tương tự** [15:18–15:42].
- Giảng viên **đọc đoạn mã** ở landing 2 (Thiết lập toàn trang → **Mã JavaScript/CSS** → ô "Trước thẻ `</body>`"): đoạn script **tự lấy giá trị và cập nhật vào các `input` của form** [15:40–15:58].
- Nội dung nhìn thấy trên màn hình (frame 009, 048 — **chép nguyên văn phần đọc được**, phần đầu script từ dòng 1–53 không có trong khung hình):

```js
// Khai báo timestamp hiện tại để dùng trong form
const timestamp = Math.floor(Date.now() / 1000);

// Điền các giá trị vào form nếu các input tồn tại
const fbpInput = document.querySelector('input[name="fbp"]');
const fbcInput = document.querySelector('input[name="fbc"]');
const userAgentInput = document.querySelector('input[name="user_agent"]');
const timestampInput = document.querySelector('input[name="timestamp"]');

if (fbpInput && fbpValue) fbpInput.value = fbpValue;
if (fbcInput && fbcValue) fbcInput.value = fbcValue;
if (userAgentInput) userAgentInput.value = userAgent;
if (timestampInput) timestampInput.value = timestamp;
};
</script>
```

- Hai cơ chế **demo 1 (redirect)** và **demo 2 (script)** khác nhau; thực tế **ai thích dùng cách nào thì dùng** [15:58–16:07]. (Nhận xét của giảng viên về demo 2 ở Bài 16 mục 3.)

## 8. Meta (chuẩn)

> Các điểm đã có ở **Bài 16 mục 6** (`Lead`/`CompleteRegistration` vs `Purchase`, `fbp/fbc/user_agent`, `event_source_url`, `action_source` phone_call vs website, `event_time` ≤ 7 ngày, `ct/zp/country` từ IP, chuẩn hoá `ph`, nhiều dataset, bảo mật token, vòng đời version) **vẫn áp dụng cho bài này** — xem [Bài 16](../../super-ads-v1/notes/bai-16-tools-day-dataset-chuyen-doi-landingpage-chuan-p1.md) mục 6. Dưới đây là điểm **mới** xuất hiện ở Bài 17.

| Điểm trong bài | Tài liệu Meta | Kết luận |
|---|---|---|
| Chọn `CompleteRegistration`, **không điền giá trị** [04:07–04:16] | `CompleteRegistration` là sự kiện chuẩn (hoàn tất đăng ký); `value` không bắt buộc cho sự kiện này, còn `Purchase` cần `value` + `currency` | **Khớp** — mã tuỳ chỉnh mẫu `Purchase` (frame 019) chỉ là placeholder của LadiPage |
| Đẩy "mua hàng" qua script có `currency: "VND"`, `value` = `money` (frame 042) | `Purchase` yêu cầu `value` và `currency` (mã tiền tệ ISO 4217 3 chữ) | **Khớp** về cấu trúc `custom_data` |
| `event_time` = `Math.floor(Date.now()/1000)` lúc đổi status (frame 038) | `event_time` = thời điểm sự kiện thật xảy ra, sớm hơn lúc gửi **tối đa 7 ngày** | **Khớp** nếu đơn được chốt/đổi status đúng lúc; thời điểm là lúc **sale đổi status**, không phải lúc khách điền form |
| `action_source: "website"` (frame 042) cho đơn **sale gọi điện chốt** [11:56–12:17] | `action_source` phải đúng nơi chuyển đổi xảy ra; `phone_call` = chuyển đổi qua điện thoại | **Lưu ý** — xem Bài 16 mục 6; nếu chốt qua điện thoại thì nhãn đúng là `phone_call`, nếu không tách được thì ghi rõ giả định |
| `order_id` = **số điện thoại** (frame 042) | `order_id` (custom data) = "mã đơn của giao dịch này, dạng chuỗi" | **Cần xem lại** — `order_id` nên là **mã đơn nội bộ**; dùng số điện thoại (dữ liệu cá nhân) làm `order_id` là đưa PII vào tham số không phải `user_data`; xem ⚠ mục 10 |
| Cấu hình ô số điện thoại giữ số `0` đầu (`09…`) [07:54–08:20] | `ph`: **bỏ số 0 đầu, thêm mã quốc gia** (`84…`), chỉ chữ số, rồi băm SHA-256 | **Khác chuẩn** nếu mã không chuẩn hoá — mã script có `hashSHA256` nhưng phần chuẩn hoá `ph` không thấy trong khung hình ⚠ |
| Đẩy `CompleteRegistration` qua LadiPage (`<ID>|API`) và có thể cả Pixel | Gửi **cùng sự kiện từ Pixel và Conversions API** phải có `event_name` + `event_id` giống nhau để **loại trùng** | Trong bài chỉ thấy kênh `|API`; nếu site còn chạy Pixel cho cùng sự kiện thì dùng `event_id` để dedup |
| Token dataset nằm ở URL (`…/events?access_token=${tokenDataset}`) (frame 042) | Dataset access token cho phép gửi sự kiện; nên lưu an toàn, Facebook **không lưu lại** để xem sau (frame 006) | Giới hạn người xem sheet/Apps Script; không chia sẻ bản clone đã có token |
| Script chạy trên Apps Script, **gọi Graph API** (`graph.facebook.com/${version}/${idDataset}/events`) | Endpoint gửi sự kiện server tới dataset là `/{dataset_id}/events` | **Khớp** về endpoint |

Nguồn: [Meta — Server event parameters (`event_time`, `action_source`, `event_source_url`)](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event); [Meta — Customer information parameters (`ph`, `fbc`, `fbp`, `client_ip_address`, `client_user_agent`, `ct`, `zp`, `country`)](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/customer-information-parameters); [Meta — Deduplicate Pixel and server events](https://developers.facebook.com/documentation/ads-commerce/conversions-api/deduplicate-pixel-and-server-events); [Meta — Pixel standard events reference (`CompleteRegistration`, `Purchase`)](https://developers.facebook.com/documentation/meta-pixel/reference).

Bổ sung: [Meta — Custom data parameters (`value`, `currency`, `order_id`)](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/custom-data).

## 9. Nội dung xác nhận hoặc bổ sung từ màn hình

- Sheet `Dataset`: cột `stt`, `id_dataset`, `token_dataset`, `version`, `status_dataset`; ô F1 (token ipinfo, đã bị làm mờ) và ô G1 là link `https://ipinfo.io/` (frame 004, 021).
- Sheet `LadiPage`: cột tô vàng `thời gian`, `name`, `phone`, `địa chỉ`…, `ip`, `money`, `status`; cột `fbtrace_id_1…` tô đỏ (frame 003, 028, 044).
- Hộp "Tạo cấu hình Form", form FORM2, Mã chuyển đổi, Mã JavaScript/CSS, trang Tích hợp LadiPage, Apps Script, hộp trigger — chỉ có trên màn hình.
- Cảnh báo OAuth "Google chưa xác minh ứng dụng này" (frame 040).
- Trên màn hình **xuất hiện** (không chép vào notes): ID và token dataset, ID Google Sheet, danh sách email tài khoản liên kết, token ipinfo, token Facebook (trường mật khẩu), mã access token Meta (frame 006), URL demo kèm `fbp`/`fbc` thật, số điện thoại và IP thử nghiệm, `fbtrace_id`.
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 10. Điểm đã xác minh / cần xem lại

- "mét", "tết/phép/pet" = (mess/page); "data xét", "ai đi ra là xét", "ra sẽ", "data sẽ" [01:05–15:18] = **dataset**; "túc cần", "tút cần" [01:41–01:47] = **access token** (token); "user angle", "user gần" = `user_agent`; "Google ship" = Google Sheet; "LandiPage"/"landing" = LadiPage; "ip.info" = ipinfo.io.
- "để mua một/hai" [06:57; 03:04] = **demo 1**, **demo 2**.
- "bà ta", "lưu bà ta" [03:30] ⚠ — có thể là "Lưu Data" (nút trên thanh công cụ form, frame 010).
- "mpc mpc / yêu" [09:34–11:48] ⚠ — là `fbp`, `fbc`, `user_agent`.
- "Starter" [12:04] = **status** ("đặt status = mua hàng"); "Starter ký" [14:04] ⚠ — chưa rõ (có thể "Lưu").
- "đẩy ra sẽ công", "đẩy về" [14:34] ⚠ — hiểu là: cột `fbtrace_id_1` có giá trị thì đã đẩy thành công.
- "Cộng 84 thì nó cũng được" [08:14] = `+84…`; "chứa số 0 ở đầu" [08:11] = số `0` đầu (dạng `09…`).
- "hàn xích" [02:26] ⚠ — có thể là "hàm/kéo công thức"; "không làm cái nó tự nhảy dòng" ⚠ — chưa rõ ý.
- ⚠ "Tài khoản đã liên kết (0/3)" ở cuối hộp "Tạo cấu hình Form" (frame 012) — không được giảng viên giải thích; chưa rõ có giới hạn 3 tài khoản liên kết/form không.
- ⚠ **Mâu thuẫn nhỏ:** giảng viên nói script "không đẩy dữ liệu ra ngoài ngoài Conversions API" [13:09–13:20], nhưng mã trên màn hình còn gọi `ipinfo.io` (gửi IP khách tới dịch vụ bên thứ ba để tra thành phố/zipcode) — xem Bài 16 mục 4.3.
- ⚠ `order_id` = `phone` (frame 042) — số điện thoại không băm nằm ở `custom_data.order_id`; Meta chỉ định `order_id` là mã đơn của giao dịch, nên dùng mã đơn nội bộ.
- ⚠ Chuẩn hoá `ph` (bỏ `0`, thêm `84`) **không thấy** trong phần mã hiển thị; khung hình chỉ cho thấy hàm `hashSHA256` (dòng 156–164) và dòng 121–131. Cần xem trực tiếp mã (dòng 44–120) để xác nhận.
- ⚠ Đoạn script ở frame 009/048 chỉ hiển thị dòng 54–68; cách `fbpValue`, `fbcValue`, `userAgent` được tính (đọc cookie `_fbp`, `_fbc`, hoặc `fbclid`) **chưa thấy** trên màn hình.
- ⚠ Giá trị **timestamp** (`thời gian` / input `timestamp`) trong form là Unix giây (`Math.floor(Date.now()/1000)`), nhưng bài chỉ nói "định dạng thành thời gian" cho cột A [11:28–11:39]; chưa rõ cột A lấy từ Google Sheet hay từ input `timestamp`.
- **Khung hình không đọc được:** frame 006 (token Meta bị che bằng nền xanh "Đã sao chép vào bộ nhớ tạm"), frame 016–017 (token bị che), các dòng 44–120 của mã Apps Script (không xuất hiện ở frame nào), nửa trên của script JavaScript landing (dòng 1–53).
