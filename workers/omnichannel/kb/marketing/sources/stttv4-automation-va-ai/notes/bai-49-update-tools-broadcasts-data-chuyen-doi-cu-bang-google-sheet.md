# Bài 19 — Super Ads: Tools Broadcasts data chuyển đổi cũ bằng Google Sheet

> STTTv4 bài 49 dùng **cùng video** với Super Ads v1 Bài 19 (mã video Bunny `2d18aea2-674d-470c-83cf-e0498c32972e`). Nội dung dưới đây chép từ [ghi chú Super Ads](../../super-ads-v1/notes/bai-19-tools-broadcasts-data-chuyen-doi-cu-bang-google-sheet.md); timestamp giữ nguyên.

> Nguồn: `Bài 19 Super Ads – Tools Broadcasts data chuyển đổi cũ bằng Google Sheet.mp4` (07:34). Transcript: `transcripts/bai-49.md`. Ảnh màn hình: `frames/bai-49/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Meta:** = đối chiếu tài liệu chính thức của Meta. Khi lời giảng/slide khác tài liệu Meta, **lấy Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Tool dùng chung cấu trúc sheet `LadiPage` + `Dataset` của [Bài 16](../../super-ads-v1/notes/bai-16-tools-day-dataset-chuyen-doi-landingpage-chuan-p1.md)/[Bài 17](../../super-ads-v1/notes/bai-17-cau-hinh-tools-template-landipage.md), thêm sheet **`Broadcasts`**. Mục tiêu giống [Bài 15](../../super-ads-v1/notes/bai-15-meo-training-dataset-danh-cho-v1.md) (đẩy data khách cũ lên dataset).

## 1. Tóm tắt

- **Tool Broadcast**: bắn **data khách hàng cũ** (của chiến dịch chuyển đổi) lên **dataset** từ Google Sheet, **mỗi dòng cách nhau ~1 phút** [00:03–00:13; 06:03–06:23].
- Lấy file qua link có **mật khẩu** (mật khẩu ở trang chi tiết tool trên site của giảng viên) → **Tạo bản sao** file **"Broadcasts v4 Dataset chuyển đổi by giapducthang.com"** [00:13–00:49].
- Trường **bắt buộc**: **name, phone, ip, money**; `fbc`, `fbp`, `user_agent` không có thì **để trống** [00:54–01:29]. Theo giảng viên, **không có IP thì đừng đẩy** [01:29–01:39].
- Sheet `Dataset`: ID + token dataset, bật `on`; token **ipinfo.io** [01:39–02:07].
- Sheet `Broadcasts`: `min`, `max` (giây random), `broadcasts` ON/OFF, `total`, `status` [02:07–02:37].
- Apps Script: chạy **`processNextRow`** trước để cấp quyền, rồi **`onEdit`**; thêm trigger **onEdit / Từ bảng tính / Đang chỉnh sửa** [02:37–04:54].
- Bật **ON** → "Bắt đầu sau 1 phút nữa!" → mỗi ~60–61 giây đẩy **1 dòng**, chạy ngầm, **không cần treo máy** [04:55–07:04].

## 2. Sơ đồ luồng chạy (tổng hợp từ lời giảng + code trên màn hình)

```mermaid
flowchart TD
  A["Sheet Broadcasts: C2 = ON"] -->|"onEdit"| B["D2 = tổng số dòng; E2 = Bắt đầu sau 1 phút nữa!"]
  B --> C["Trigger thời gian gọi processNextRow"]
  C --> D{"Dòng có status trống?"}
  D -->|"có"| E["Ghi status = mua hàng; gọi processFacebookAPI"]
  E --> F["Ghi fbtrace_id_N"]
  F -->|"chờ 1 phút + random(min, max)"| C
  A -.->|"C2 = OFF"| G["Xoá trigger; E2 = đã OFF thủ công"]
```

## 3. Lấy file và chuẩn bị data [00:13–02:07] (frame 001–005)

- Link mở trang **"Enter Password"** ("The access to this URL is restricted. Please enter your password to view it.") → nhập mật khẩu → **Unlock** (frame 002) [00:13–00:35]. ⚠ Nguồn mật khẩu: "phần tool chi tiết… đu chấm VN" — có thể là trang chi tiết tool trên **noti.edu.vn**.
- Google Sheets "Sao chép tài liệu" → **Tạo một bản sao** (có cảnh báo tệp Apps Script đính kèm, frame 003) [00:35–00:49].
- Sheet `LadiPage` (frame 004) có data mẫu, cột: thời gian, name, phone, fbp, fbc, user_agent, ip, money, city, zipcode, country, status, fbtrace_id_1…6… [00:49–01:01].
- **Bắt buộc** (cột vàng): **name, phone, ip, money** [01:01–01:07; 01:18–01:29].
- `fbc`, `fbp`, `user_agent` **không có thì để trống** (tốt nhất để trống, đừng xoá lung tung); có thì điền [01:07–01:18].
- Theo giảng viên: tool **chỉ dành cho data chạy chuyển đổi**, vì dữ liệu chuyển đổi đi kèm **IP của lượt đăng ký** → **không có IP thì đừng đẩy** [01:29–01:39].
- Sheet `Dataset` (frame 005): `stt`, `id_dataset`, `token_dataset`, `version` (v20.0), `status_dataset` (on/off); muốn đẩy nhiều dataset thì thêm dòng và đánh số thứ tự 1, 2, 3…, bật **on** [01:39–01:56].
- Ô cạnh link `https://ipinfo.io/` là **token ipinfo.io** — đăng ký tài khoản rồi điền vào [01:56–02:07].

## 4. Sheet `Broadcasts` [02:07–02:37] (frame 006, 017, 021, 024)

| Ô | Cột | Ý nghĩa (theo giảng viên) | Ví dụ màn hình |
|---|---|---|---|
| A2 | min | thời gian random tối thiểu (giây) | 0,1 |
| B2 | max | thời gian random tối đa (giây) | 1 |
| C2 | broadcasts | trạng thái **ON/OFF** | ON |
| D2 | total | tổng số dòng gửi lên | 6 |
| E2 | status | trạng thái gửi | "Bắt đầu sau 1 phút nữa!" |

Hướng dẫn ghi trên sheet (chép nguyên văn, frame 024):

> - Mỗi data cũ (dòng) sẽ mặc định được bắn lên dataset sau 1 phút + random (min hoặc max tính theo giây) để **đảm bảo API Graph Facebook không bị quá tải dẫn tới block ID dataset**. Cấu hình như file mẫu này là chạy ổn nhé.
> - **Thời gian mặc định hàng chờ sẽ là 1 phút và thời gian này không thể thay đổi do chính sách của Google Sheet**.
> - Đẩy data cũ  lên theo cách này thì bạn chỉ cần cho sheet chạy ngầm là được, không cần treo máy nhé.
> - Bắn lên nhiều dataset khác nhau sẽ mất nhiều thời gian hơn.
> - Các dữ liệu **bắt buộc phải có** bao gồm: **name, phone (định dạng số có 10 chữ số), money, ip**. Những dữ liệu khác như fbc,fbp, user_agent có thể có hoặc không, có thì sẽ làm tăng điểm trên dataset. Mình khuyên là càng đủ càng tốt nhé.
> - Giá trị ô **A2 và B2 phải  > 0**. **Không được đặt là số 0**
> - **Vui lòng xem kỹ hướng dẫn sử dụng trước khi dùng. Test trên Dataset phụ trước khi dồn lên dataset chính để tránh gặp vấn đề. Mình không hỗ trợ giải đáp gì về phần này, xem kỹ hướng dẫn nhé bạn. Không nên clone ra nhiều sheet + appscript để chạy, lỗi đừng hỏi mình. "Dục tốc bất đạt", muốn nhanh thì phải từ từ.**
>
> by: giapducthang.com | noti.edu.vn | noti.education

## 5. Apps Script, cấp quyền và trigger [02:37–04:54] (frame 007–016)

- **Tiện ích → Apps Script** → chọn hàm **`processNextRow`** → **Chạy** → cấp quyền: chọn tài khoản → "Google chưa xác minh ứng dụng này" → **Nâng cao** → vào dự án → **Cho phép** [02:37–03:16] (frame 007–008).
- Phụ đề trên màn hình: **"Bắt buộc phải chạy quyền processNextRow đầu tiên. Không chạy quyền đó thì tools sẽ không dùng được"**.
- Sau đó chọn **`onEdit`** → **Chạy** để cấp quyền tiếp; nhật ký: "Tất cả các trigger đã được dừng do trạng thái C2 là 'OFF'." [03:16–03:35] (frame 009).
- **Kích hoạt → Thêm trình kích hoạt** (frame 013):

| Tuỳ chọn | Giá trị |
|---|---|
| Chọn hàm sẽ chạy | `onEdit` |
| Chọn hoạt động triển khai sẽ chạy | Phần đầu |
| Chọn nguồn sự kiện | Từ bảng tính |
| Chọn loại sự kiện | Đang chỉnh sửa |
| Tuỳ chọn cài đặt thông báo lỗi | Thông báo cho tôi hằng tuần |

- Báo lỗi: chọn ngay lập tức hoặc hằng tuần; giảng viên chọn **hằng tuần** [04:04–04:13]. Lần đầu lưu báo lỗi "Ủy quyền tập lệnh không thành công…" → **lưu lần nữa** để hiện popup xin quyền → Nâng cao → "Go to Broadcasts v4…" → **Allow** [04:19–04:46] (frame 013–014).
- Danh sách trình kích hoạt sau đó có 2 dòng (frame 015): `processNextRow` — **Dựa theo thời gian** (trạng thái "Đã tắt") và `onEdit` — **Từ bảng tính - Đang chỉnh sửa**. Theo giảng viên, trigger thời gian cũ "đang tắt" thì **kệ nó**/xoá đi [04:46–04:54].

### 5.1. Code nhìn thấy (frame 007, dòng 1–45, chép nguyên văn phần đọc được)

```js
// Tools by: giapducthang.com | noti.edu.vn
function onEdit(e) {
  const broadcastSheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Broadcasts");
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("LadiPage");
  const datasetSheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Dataset");

  const broadcastStatus = broadcastSheet.getRange("C2").getValue();
  if (broadcastStatus === "ON") {
    const minMilliseconds = broadcastSheet.getRange("A2").getValue() * 1000; // Thời gian min (giây -> milliseconds)
    const dataRows = sheet.getDataRange().getValues();
    broadcastSheet.getRange("D2").setValue(dataRows.length - 1); // Trừ đi hàng tiêu đề
    broadcastSheet.getRange("E2").setValue("Bắt đầu sau 1 phút nữa!");

    // Sử dụng trigger thời gian dựa trên thời gian hiện tại
    const triggerTime = new Date(Date.now() + minMilliseconds);
    removeExistingTriggers("processNextRow");
    ScriptApp.newTrigger("processNextRow")
      .timeBased()
      .at(triggerTime)
      .create();
  } else if (broadcastStatus === "OFF") {
    // Xóa tất cả các trigger hiện tại
    removeExistingTriggers("processNextRow");
    broadcastSheet.getRange("E2").setValue("đã OFF thủ công");
    broadcastSheet.getRange("D2").setValue("");
    Logger.log("Tất cả các trigger đã được dừng do trạng thái C2 là 'OFF'.");
  }
}

function processNextRow() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("LadiPage");
  const broadcastSheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Broadcasts");
  const dataRows = sheet.getDataRange().getValues();

  for (let i = 1; i < dataRows.length; i++) {
    const row = i + 1;
    const status = dataRows[i][dataRows[0].indexOf("status")];

    if (!status) {
      sheet.getRange(row, dataRows[0].indexOf("status") + 1).setValue("mua hàng");
      processFacebookAPI(sheet, row);
      …
      const maxTime = broadcastSheet.getRange("B2").getValue() * 1000;
      const randomDelay = getRandomDelay(minTime, maxTime);
```

- Theo code: **mọi dòng có `status` trống** đều bị ghi **"mua hàng"** rồi gửi qua `processFacebookAPI`. Phần thân `processFacebookAPI` (cách đặt `event_time`, `event_name`) **không có trong khung hình** ⚠.

## 6. Chạy broadcast [04:55–07:04] (frame 017–025)

- Sheet `Broadcasts` → chọn **ON** → `total` tự tính số dòng (6), `status` = "Bắt đầu sau 1 phút nữa!" [04:55–05:06].
- **Apps Script → Thực thi**: `processNextRow` loại "Kích hoạt theo thời gian" lần lượt "Đang chạy" → "Đã hoàn thành"; một số lần `onEdit` "Không thành công" (frame 019, 022) [05:08–05:54].
- Mỗi lượt: dòng được đổi **"mua hàng"**, điền `city`/`zipcode`/`country` (`hanoi`, `10000`, `vn`) và **`fbtrace_id_1`** (frame 020, 023, 025) [05:53–06:00; 06:39–06:45].
- **Hàng chờ mặc định 1 phút** + random giữa `min`–`max` → khoảng **60–61 giây/lượt** [06:03–06:27].
- Chạy **ngầm trên sheet**, không cần treo máy [06:47–06:51].
- Theo giảng viên: ~1 dòng/phút → **10.000 dòng mất ~10.000 phút**, "để đó tầm **1–2 ngày** là hết" [06:53–07:03]. ⚠ **Tính lại: 10.000 phút ≈ 167 giờ ≈ 6,9 ngày** (chưa kể nhiều dataset — sheet ghi "bắn lên nhiều dataset khác nhau sẽ mất nhiều thời gian hơn").

## 7. Meta (chuẩn)

> Áp dụng tiếp các điểm ở Bài 15 mục Meta (data cũ), Bài 16 mục 6 và Bài 17 mục 8 (`action_source`, chuẩn hoá `ph`, `order_id`, token).

| Điểm trong bài | Tài liệu Meta | Kết luận |
|---|---|---|
| Bắn **data khách cũ** lên dataset thành **Purchase** | `event_time` = **thời điểm sự kiện thật xảy ra**; không được sớm hơn lúc gửi **quá 7 ngày**, nếu không **cả request bị từ chối** | Chỉ hợp lệ với đơn **≤ 7 ngày** và gửi đúng thời gian mua thật. Data cũ hơn **không được** gửi bằng thời gian hiện tại (thành sự kiện giả). Data cũ → **Customer File Custom Audience** (tệp khách hàng) |
| Mọi dòng **status trống** tự đổi thành **"mua hàng"** | `Purchase` = giao dịch mua đã hoàn tất | Chỉ đưa vào sheet những dòng **đã mua thật**; dòng đăng ký chưa mua phải là `Lead`/`CompleteRegistration` hoặc không gửi |
| Giãn 1 dòng/phút "để Graph API không quá tải dẫn tới **block ID dataset**" | Conversions API: "giới hạn duy nhất là gửi **tối đa 1.000 sự kiện mỗi lần**"; có thể gửi **thời gian thực hoặc theo batch** | Lý do "block dataset" **không thấy trong tài liệu Meta**. Gửi chậm 1 dòng/phút với 10.000 dòng mất ~7 ngày → các dòng cuối càng dễ vượt **giới hạn 7 ngày** |
| **IP bắt buộc**; "không có IP thì đừng đẩy" | `client_ip_address`: **không băm**, phải là IP thật; với sự kiện website, `client_user_agent` **bắt buộc** | Giữ IP thật là đúng. Nhưng sheet coi `user_agent` là tuỳ chọn — với `action_source: website` thì **thiếu `client_user_agent` là sai yêu cầu** |
| `phone` "định dạng số có 10 chữ số" (`0…`) | `ph`: chỉ chữ số, **có mã quốc gia**, bỏ số 0 đầu (`84…`), rồi SHA-256 | Phải chuẩn hoá sang `84…` trước khi băm (xem Bài 17 mục 8) ⚠ |
| `fbc`, `fbp`, `user_agent` "làm tăng điểm trên dataset" | Thêm thông tin khách hàng giúp **Event Match Quality** (chất lượng khớp sự kiện) | **Khớp** về hướng; nhưng chỉ gửi giá trị **thật** của chính lượt truy cập |
| "Test trên Dataset phụ trước" | Meta có công cụ **Test Events** trong Events Manager để kiểm tra sự kiện gửi lên | Kiểm tra bằng Test Events trước khi gửi hàng loạt; dataset phụ cũng được nhưng không bắt buộc |

Nguồn: [Meta — Server event parameters (`event_time`, `action_source`)](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event); [Meta — Customer information parameters (`ph`, `client_ip_address`, `client_user_agent`)](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/customer-information-parameters); [Meta — Conversions API (giới hạn 1.000 sự kiện mỗi lần gửi)](https://developers.facebook.com/documentation/ads-commerce/conversions-api); [Meta — Conversions API best practices (gửi thời gian thực hoặc batch; test events)](https://developers.facebook.com/documentation/ads-commerce/conversions-api/best-practices); [Meta — Customer File Custom Audiences](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/custom-audiences).

## 8. Nội dung xác nhận hoặc bổ sung từ màn hình

- Trang Facebook **giapducthang.com** (1K lượt thích, 1,1K người theo dõi) mở đầu video (frame 001).
- Trang "Enter Password", tên file "Broadcasts v4 Dataset chuyển đổi by giapducthang.com", 3 sheet `LadiPage` / `Dataset` / `Broadcasts`, toàn bộ hướng dẫn trên sheet (mục 4), code (mục 5.1), danh sách trigger và nhật ký thực thi — chỉ có trên màn hình.
- Thời điểm demo trên màn hình: các lần thực thi ngày **21/10/2024** khoảng 22:51–22:57; data mẫu ngày **2024-10-15** (frame 019, 022).
- Không chép: mật khẩu link, ID/token dataset, token ipinfo, email tài khoản Google, `fbtrace_id`, số điện thoại/IP mẫu.
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 9. Điểm đã xác minh / cần xem lại

- "tát" [00:22–00:26] = **pass** (mật khẩu); "ăn lóc" = Unlock; "tặng bản sao" = tạo bản sao.
- "đêm phone IP và money" [01:01] = **name, phone, ip, money**; "sbc sbp", "user anh em" = `fbc`, `fbp`, `user_agent`.
- "ra xét", "Starter con" [01:39–01:50] = dataset, `status_dataset` ⚠.
- "a script" = Apps Script; "Unedit" = `onEdit`; "BrassCAD V4" = Broadcasts v4.
- "ta tớt" [00:02:24] = `status`; "dây" = giây; "ship" [06:50] = sheet; "tour lại" = tua lại.
- "chính kỹ khoản" [05:16] ⚠; "55h50 với 49" [05:37] = 22:55:50 / 22:55:49 (giờ thực thi trên màn hình).
- "đu chấm VN" [00:26] ⚠ — có thể là noti.edu.vn.
- ⚠ "10.000 dòng… 1–2 ngày" [06:57–07:03] mâu thuẫn với tốc độ 1 dòng/phút (≈ 6,9 ngày).
- ⚠ Sheet ghi phone "10 chữ số" nhưng Meta yêu cầu mã quốc gia; không thấy bước chuẩn hoá trong code.
