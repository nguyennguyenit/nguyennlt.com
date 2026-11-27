# Bài 10 — STTTv4.5: Chuẩn hóa thông tin cho Webcake dành cho chạy chuyển đổi

> Nguồn: `videos/Bài 10 STTTv4.5 – Chuẩn hóa thông tin cho Webcake dành cho chạy chuyển đổi.mp4` (07:50). Transcript: `transcripts/bai-10.md`. Ảnh màn hình: `frames/bai-10/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức (Meta Conversions API, Webcake), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 09](bai-09-chuan-hoa-thong-tin-tu-ladipage-danh-cho-chay-chuyen-doi.md) (LadiPage), [Bài 02](bai-02-noi-dung-khoa-hoc.md); Super Ads v1 [Bài 18 — Cấu hình Tools + Template (Webcake)](../../super-ads-v1/notes/bai-18-cau-hinh-tools-template-webcake.md).

## 1. Tóm tắt

- Dành cho người chạy **chuyển đổi** trên **Webcake**: tải **template** của giảng viên (link phía trên video) → **import** vào Webcake [00:03–00:30].
- Template có sẵn các ô **fbc, fbp, user_agent** trong form và đoạn **code JavaScript** (Cài đặt → HTML/JavaScript → "Trước thẻ </body>") tự điền các ô này [00:30–01:12].
- Lúc test để ô hiển thị; chạy thật thì **ẩn** đi — code chạy ngầm, điền vào form, khách bấm gửi là dữ liệu đổ về sheet [00:50–01:14].
- **Kết nối** form với **Google Sheets** (tạo cấu hình mới, tài khoản Google, bảng tính/trang tính), bật **"Sắp xếp trường mặc định"** và kéo **IP** lên trước [01:30–03:06].
- Test: mở link **trực tiếp** chỉ có user agent; phải **click link từ Facebook** thì mới có **fbc, fbp** [03:33–05:52].
- Kết quả sheet: dữ liệu form + **fbc, fbp, user_agent, IP** — các thông số quan trọng để đẩy lên dataset [05:52–07:00].
- Theo giảng viên: rất ít dùng Webcake, dùng LadiPage nhiều hơn; ai quen phần mềm nào thì dùng phần mềm đó [07:00–07:33].

## 2. Sơ đồ

```mermaid
flowchart LR
  T["Template Webcake (.pke) của giảng viên"] -->|"import"| W["Landing Webcake: form name, phone, fbc, fbp, user_agent"]
  W -->|"code JS trước thẻ body tự điền fbc/fbp/user_agent"| F["Khách bấm Đăng ký"]
  F -->|"Kết nối: Google Sheets"| S["Sheet: thông tin form + fbc, fbp, user_agent, IP"]
  S -->|"bài sau: node Meta Dataset"| D["Dataset"]
```

## 3. Các bước

### 3.1. Import template và code [00:12–01:30] (frame 001–008)
- Webcake → Quản lý Landing Pages → **Tải lên file .pke** (template của giảng viên) → trang "Template demo1 (điền form)" [00:12–00:30] (frame 001–003).
- Form có các ô: `name`, `phone`, `fbc`, `fbp`, `user_agent` (ID trường, ví dụ `user_agent`) [00:30–00:38] (frame 004).
- **Cài đặt → HTML/JavaScript → "Trước thẻ </body>"**: đoạn code lấy dữ liệu (frame 005, trích một phần nhìn thấy):

```js
// Tìm form bằng id 'dewzrex3'
const form = document.getElementById('dewzrex3');

if (form) {
    // Điền các giá trị vào form nếu các input tồn tại
    const fbpInput = form.querySelector('input[name="fbp"]');
    const fbcInput = form.querySelector('input[name="fbc"]');
    …
```

  ⚠ Chỉ thấy dòng 33–41; phần còn lại (lấy cookie `_fbp`/`_fbc`, `navigator.userAgent`) không hiển thị.
- Test thì để các ô **hiện**; chạy thật thì **ẩn** để khách không thấy — code chạy ngầm và tự điền [00:50–01:14].
- **Xuất bản** → "Trang của bạn đã được xuất bản thành công" → link test (frame 007); mở link: ô user_agent tự điền (frame 008) [01:14–01:30].

### 3.2. Kết nối Google Sheets [01:30–03:06] (frame 009–014)
- Trang landing → tab **Kết nối** → **Thêm mới** → "Thêm cấu hình": Chọn điều kiện (Hoàn thành form), Chọn mục tiêu (Gửi về form), Chọn cấu hình → **Thêm mới** [01:35–01:48] (frame 009–010).
- **Cấu hình Form**: đặt tên cấu hình, chọn **tài khoản Google** liên kết → **Chọn trang tính**: Spreadsheet ID (hoặc **Tạo mới**), Tên trang tính (ví dụ `Test`) [01:48–02:17] (frame 011–013).
- Tuỳ chọn trên màn hình (frame 013): "Đồng bộ đơn chưa hoàn tất vào Google sheet" (bật), "Chọn trang cho đơn chưa hoàn tất"; Cài đặt trang tính: "Tách cột địa chỉ thành nhiều cột", "Định dạng dữ liệu cột theo sheet", "Không đồng bộ form trùng số điện thoại trùng", "Bỏ trường vô sheet", **"Sắp xếp trường mặc định"** (bật) với các thẻ `IP`, `Link`, `UTM`, `Draft form`.
- Giảng viên: kéo **IP** lên đầu cho gọn; còn lại tuỳ ý → OK → **Lưu** → quay lại landing → Kết nối → chọn cấu hình vừa tạo → **Save** [02:19–03:06].

### 3.3. Test lấy fbc/fbp [03:06–06:50] (frame 015–030)
- Mở link landing **trực tiếp**: chỉ lấy được **user agent** của trình duyệt [03:33–03:46].
- fbc, fbp chỉ đầy đủ khi **link được click từ Facebook**; vào trực tiếp thì không có [04:09–04:20].
- Giảng viên đăng bài Facebook "Chỉ mình tôi", gặp lỗi link "dính cách", chuyển sang đăng link ở comment rồi click → form có đủ fbc, fbp [04:20–05:52]. Theo giảng viên: trên nick của mình có cài tiện ích chặn nội dung (⚠) nên lúc đầu không hiện.
- Điền form test → Submit → sheet nhận dòng dữ liệu gồm tên, phone, **fbc, fbp, user_agent, IP**, link [05:52–06:50] (frame 029–030).
- Có thể ẩn bớt cột; quan trọng nhất: thông tin form + **FBC, FBP, User Agent, IP** để đẩy dataset [06:44–07:00].

### 3.4. Kết bài [07:00–07:33]
- Giảng viên rất ít dùng Webcake, dùng LadiPage nhiều hơn; đã làm template Webcake chứa fbc/fbp; mục tiêu loạt bài: **chuẩn hoá** dữ liệu từ **Messenger** và từ **chuyển đổi** để các bước sau dễ hơn [07:00–07:33].

## 4. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| fbc chỉ có khi click link từ Facebook | Meta "fbp and fbc": ClickID (`fbclid`) do Meta gắn vào URL khi click quảng cáo/link; Pixel lưu vào cookie `_fbc`; không có Pixel vẫn gửi được `fbc` nếu URL có `fbclid` | **Khớp** (vào trực tiếp không có `fbclid` → không có fbc) |
| fbp | `_fbp` là cookie trình duyệt do **Meta Pixel** đặt | Bổ sung: fbp cần Pixel đã cài trên landing [INFERENCE: template/landing phải có Pixel thì code mới đọc được `_fbp`] |
| Lấy user agent + IP gửi kèm | Customer information: `client_user_agent` **bắt buộc** với sự kiện website; nên gửi cả `client_ip_address`; IP phải là **IP thật** của trình duyệt, không băm | **Khớp**; IP Webcake ghi về là IP của người gửi form [INFERENCE] |
| Kết nối form → Google Sheet | Tài liệu Webcake/Pancake có mục **Đồng bộ Google sheet** | Khớp hướng (tên tuỳ chọn trên màn hình có thể khác bản tài liệu) |
| Ẩn các ô tracking khi chạy thật | — | Cách làm của giảng viên; lưu ý quyền riêng tư: nên nêu trong chính sách của landing rằng có thu thập dữ liệu trình duyệt [INFERENCE] |

Nguồn: [Meta — fbp and fbc parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/fbp-and-fbc); [Meta — Customer information parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/customer-information-parameters); [Webcake Docs — Giới thiệu](https://docs.pancake.biz/webcake/intro); [Pancake Docs — Đồng bộ Google sheet](https://docs.pancake.biz/pancake/st-f6/st-p3?lang=vi).

## 5. Nội dung xác nhận hoặc bổ sung từ màn hình

- Form/template, đoạn code, các hộp cấu hình kết nối Google Sheets, kết quả trên sheet chỉ có trên màn hình.
- **Không chép:** link landing đã xuất bản, Spreadsheet ID, email tài khoản Google, giá trị fbc/fbp/user agent/IP và số điện thoại test trên sheet, tên/nội dung Facebook cá nhân.
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 6. Điểm đã xác minh / cần xem lại

- "webcache/WebCache" = Webcake; "FPC/FBG/mpc, bp" = fbc/fbp; "User Angle/user engine/yêu dành gần" = user agent; "sắp ít" = submit; "Limpid" = LadiPage; "truyền đổi" = chuyển đổi.
- ⚠ [04:43–04:58] lỗi "link dính cách" — giảng viên đổi sang link phụ.
- ⚠ [05:44–05:50] "cài mấy cái ít cho dừng nó chặn hết" — có lẽ tiện ích chặn quảng cáo/tracking trên trình duyệt.
- ⚠ Đoạn code chỉ thấy một phần (frame 005).
