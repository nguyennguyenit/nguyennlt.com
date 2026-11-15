# Bài 15 — STTTv4.5: Push data cũ từ quảng cáo chuyển đổi này lên Ads chuyển đổi khác

> Nguồn: `videos/Bài 15 STTTv4.5 – Push data cũ từ quảng cáo chuyển đổi này lên Ads chuyển đổi khác.mp4` (24:58). Transcript: `transcripts/bai-15.md`. Ảnh màn hình: `frames/bai-15/` (52 khung hình: sơ đồ Lark, Trình quản lý quảng cáo, Google Sheets, n8n).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh / lệch chuẩn, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú. "Theo giảng viên" = lời giảng, không phải tài liệu chính thức.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **Meta** (Conversions API, Ads Manager), **lấy tài liệu Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 12](bai-12-cac-thong-tin-quan-trong-can-chu-y-voi-dataset-website-chuyen-doi.md) (dữ liệu website: fbc/fbp/user agent/IP, bỏ fbc khi đẩy data cũ), [Bài 13](bai-13-luu-y-khi-day-du-lieu-cu-len-dataset.md) (lưu ý khi đẩy data cũ), [Bài 14](bai-14-push-data-cu-tu-quang-cao-tin-nhan-nay-len-ads-tin-nhan-khac.md) (bản Messenger của bài này: khung Sheet → Limit → Dataset → Update row, Schedule + Wait; **không lặp lại ở đây**).

## 1. Tóm tắt

- Bài là **bản website/chuyển đổi** của Bài 14: đẩy data cũ (đăng ký Zoom lấy từ landing) lên **quảng cáo chuyển đổi (doanh số, website, sự kiện Mua hàng)** đang chạy. Giảng viên nói nguyên tắc "giống quảng cáo tin nhắn" [00:10–00:18], [02:15–02:22], [03:15–03:17].
- Vẫn giữ quy tắc cũ: **phải để quảng cáo "cắn tiền" rồi mới đẩy**, đẩy trước là "ngu ngốc, phải trả giá bằng rất nhiều tiền" [00:21–00:32]. Trong video, giảng viên chờ đến khi quảng cáo bắt đầu tiêu tiền (khung giờ 12–13h, ngày 24/11) mới đẩy [19:46–20:17].
- **Khác Bài 14 ở node Meta Dataset**: `Action Source` = **`Website`** (thay vì Business Messaging); `User Data` đầy đủ **email, phone, first/last name, city, country, postal code, external ID, client IP, client user agent**, (ban đầu cả **fbc, fbp**) thay vì chỉ `page_id` + `psid` [05:52–06:58], [12:40–14:22].
- **Chuẩn hoá dữ liệu trong n8n**: email `toLowerCase()`; phone = `+84` + 9 số cuối (`toString().slice(-9)`); tên tách bằng `split(" ")` (tên = từ cuối, họ = từ đầu) rồi chữ thường; country `vn`; city/zip lấy qua **HTTP Request tới dịch vụ tra cứu IP** [07:03–09:34], [10:53–12:35].
- **Điểm mới so với Bài 12–13**: giảng viên bỏ **fbc** [17:41], [21:27]; sau đó test thấy với **một số tài khoản quảng cáo lượt mua không lên** nếu còn gửi **fbp** → bỏ luôn **fbp** [23:10–23:57]. Chữ phủ trên màn hình suốt bài: *"Bạn lên test vài lượt mua trước khi đẩy số lượng lớn nhé. Một vài TKQC bị tình trạng không nhận lượt mua đẩy lên thì khi này bạn loại bỏ fbc và fbp khi đẩy lên nhé."*
- Gán sang quảng cáo khác: node thứ hai nhân bản, thêm **Attribution Data: Campaign ID / Ad Set ID / Ad ID** [17:05–18:24]; giảng viên **kiểm tra ID khớp** đúng campaign/nhóm/quảng cáo đang chạy trước khi đẩy [20:17–20:57].
- Kết quả demo: đẩy **4 dòng** [22:31–22:41]; ban đầu chưa có lượt mua [22:46–22:55], sau đó Ads Manager hiện **1 lượt mua trên web** [23:57–24:26]. Phần Messenger hẹn đẩy lại sau [24:39–24:52].

## 2. Sơ đồ

### 2.1. Dòng chảy (Lark, frame 001) [00:54]

Trên sơ đồ có hai hộp đầu vào "Quảng cáo tin nhắn" và "Quảng cáo chuyển đổi" cùng đi qua mũi tên "tạo ads" → "Ads duyệt và cắn tiền" → "Push data cũ" (chép nguyên văn nhãn).

```mermaid
flowchart LR
  A1["Quảng cáo tin nhắn"] -->|"tạo ads"| B["Ads duyệt và cắn tiền"]
  A2["Quảng cáo chuyển đổi"] -->|"tạo ads"| B
  B --> C["Push data cũ"]
```

### 2.2. Workflow "Push Dataset Chuyển đổi" (frame 035, 043) [19:48], [22:02]

```mermaid
flowchart LR
  ST["Schedule Trigger1"] --> W["Wait1"]
  W --> G["Get row(s) in sheet1: status_sync_dataset = 0, Trang tính2"]
  G --> L["Limit1"]
  L --> H["HTTP Request2: tra cứu IP"]
  H --> D["Dataset - Push campaign cd1: Action Source Website"]
  D --> U["Update row in sheet1: status_sync_dataset = 1"]
```

Workflow này nằm **dưới** khung "Push Dataset Messenger" (Bài 14) trên cùng canvas; có 2 node `Dataset - Push campaign gốc` / `Dataset - Push campaign cd` rời ở bên phải [19:48]. Giá trị Schedule/Wait của khung mới **không mở ra** trong bài ⚠.

## 3. Tạo quảng cáo chuyển đổi [00:51–02:22]

- Vào tạo chiến dịch **Doanh số**, "chuyển đổi thuần", ngân sách nhỏ [00:51–01:15] (frame 002).
- Nhóm quảng cáo: chuyển đổi tại **website**, tối đa hoá số lượt chuyển đổi; chọn **Dataset** và sự kiện **Mua hàng** (ASR "Sự kiện, Mua hàng") [01:14–01:31] (frame 007: mục **Theo dõi** — "Sự kiện trên trang web" gắn dataset, "Sự kiện offline").
- Nội dung: dùng **bài viết có sẵn**, chọn bài quảng cáo của chính khoá này [01:39–02:00] (frame 004–006, hộp "Chọn bài viết").
- Đăng và chờ duyệt; cuối bài hiển thị chiến dịch trong Ads Manager với tên "Chuyển đổi thuần" (cấp chiến dịch/nhóm/quảng cáo) [04:08], [22:58] (frame 014, 046).

## 4. Nguồn data cũ: sheet đăng ký Zoom [02:28–04:08]

- Danh sách là **data đăng ký Zoom "AI Insight" ngày 21/11**; giảng viên cho biết lý do tổ chức Zoom đó trước là để **lấy data** đẩy lên Dataset [02:38–03:02] ⚠ (ASR "21 tháng 11", "AI Insight").
- Dữ liệu do phần mềm landing (ASR "live page" = LadiPage) trả về, gồm theo lời giảng: name, time, name, email, phone, order id, money, ip, user agent, fbc, fbp, event id [03:23–03:41].
- Cột thực tế trên Google Sheets (frame 011–016, 022, 040) gồm: `time`, `name`, `email`, `phone`, `pm_chat`, `chucvu`, `col_7`, `mess_id`, `order_id`, `money`, `col_11` (URL landing kèm tham số UTM/fbclid), các cột `col_12…col_16`, `ip`, `FORM3`, `col_19`, `user_agent`, `fbc`, `fbp`, `id_event`, **`status_sync_dataset`** (cột mới thêm, mặc định 0).
- Giảng viên chỉ lấy **một phần** dòng (khoảng vài chục dòng; sheet lọc ra **7 items** ở [04:48–04:54]) để demo [03:45–03:55]. Ô `money` trong dòng demo có giá trị mẫu **131313** (frame 022) — không phải số tiền đơn thật [INFERENCE]. Giảng viên điền `status_sync_dataset` cho một số dòng như Bài 14 [03:05–03:13] (frame 010–012).

## 5. Dựng workflow n8n [04:19–05:45]

- Copy các node từ workflow Messenger xuống khung mới: **Get row(s) in sheet** (đổi sang **trang tính thứ hai**, lọc `status_sync_dataset` = 0 ra 7 item) → **Limit** (1 item) → node Meta Dataset nhân bản đổi tên (ASR "post chuyển đổi"; trên màn hình `Dataset - Push campaign cd1`) [04:32–05:23] (frame 015–018, 043).
- Dataset ID và Access Token **dùng chung** node gốc vì giảng viên **nối cả dataset của Messenger và của Web vào một**: "chọn đúng ID Dataset và Token là được" [05:23–05:45] (frame 021: trang Cài đặt dataset trong Events Manager). Giá trị bị lược bỏ (mục 8).
- Update row: chọn **trang tính thứ hai**, `row_number` lấy từ `Limit1`, `status_sync_dataset` = `1` [18:29–18:58] (frame 040: Operation `Update Row`, Mapping Column Mode `Map Each Column Manually`, Column to match on `row_number`, `row_number (using to match)` = `{{ $('Limit1').item.json.row_number }}`, `status_sync_dataset` = `1`).

## 6. Cấu hình node Meta Dataset — Action Source `Website` [05:52–16:22]

Chép từ frame 048 (23:54), 051 (24:36), 027 (16:30), 023 (11:00), 032 (18:00):

| Trường | Giá trị trên màn hình | Ghi chú |
|---|---|---|
| Operation | `Send Event` | |
| Event Name | `Purchase` | dù data gốc là đăng ký Zoom ⚠ (mục 9) |
| Action Source | `Website` | [05:52–05:54] "action source, chọn website" |
| Event Time | `{{Math.floor(Date.now() / 1000)}}` | thời điểm hiện tại, giống Bài 14 ⚠ |
| User Data → Email | `{{ $('Limit1').item.json.email.toLowerCase() }}` | [07:03–07:16] đổi sang chữ thường |
| User Data → Phone Number | `+84{{ $('Limit1').item.json.phone.toString().slice(-9) }}` | [07:16–08:15] thêm +84, lấy 9 số cuối; lý do: số lưu dạng số có thể mất/ thừa số 0 đầu, nếu có dấu cách phải xoá |
| User Data → First Name | `{{ $('Limit1').item.json.name.trim().split(" ").pop().toLowerCase() }}` | [08:26–09:30] tên = từ cuối |
| User Data → Last Name | `{{ $('Limit1').item.json.name.trim().split(" ")[0].toLowerCase() }}` | họ = từ đầu |
| User Data → City | `{{ $json.city.toLowerCase().replace(/\s+/g, "") }}` | [14:25–15:10] chữ thường, **không dấu**, bỏ khoảng trắng; lấy từ node tra cứu IP |
| User Data → Country | `{{ $json.country.toLowerCase() }}` | [09:45–09:48] `vn` |
| User Data → Postal Code | `{{ $json.postal }}` | từ node tra cứu IP [12:18–12:35] |
| User Data → External ID | `0{{ $('Limit1').item.json.phone.toString().slice(-9) }}{{ $('Limit1').item.json.email }}` | [09:55–10:30] ghép SĐT + email để thành "duy nhất cho người dùng"; **đầu ra hiện chuỗi không băm** ⚠ |
| User Data → Client IP Address | `{{ $json.ip }}` | [10:34–10:45] |
| User Data → Client User Agent | `{{ $('Limit1').item.json.user_agent }}` | [10:42–10:52] |
| User Data → FBC (Facebook Click ID) | `{{ $json.fbc }}` hoặc `{{ $('Limit1').item.json.fbc }}` | **đã gỡ** ở bản cuối [17:41], [21:27] |
| User Data → FBP (Facebook Browser ID) | `{{ $('Limit1').item.json.fbp }}` | có trong frame 032 (18:00) và đầu ra 21:42; **gỡ** ở bản cuối [23:10–23:57] |
| Custom Data → Value | `{{ $('Limit1').item.json.money }}` | [16:08–16:22] |
| Custom Data → Currency | `VND` | |
| Custom Data → Content Type | `Product` | |
| Attribution Data | `No properties` (bản gốc) → Campaign ID / Ad Set ID / Ad ID điền tay (bản đẩy sang quảng cáo khác) | mục 7 |
| Advanced Options | `No properties` | **không có trường Event Source URL / Event ID** thấy trên màn hình ⚠ |

**Node tra cứu IP** (frame 026, 12:34): node `HTTP Request2`, Method `POST`, URL của dịch vụ tra cứu IP kèm token (**không chép**), Send Body bật, Body Content Type `JSON`, Specify Body `Using Fields Below`, tham số `ip` = `{{ $json.ip }}` [11:03–12:35]. Đầu ra gồm các trường `ip`, `city`, `region`, `country`, `loc`, `org`, `postal`, `timezone`. Giảng viên đăng ký tài khoản dịch vụ, lấy token API và "đoạn code" để lấy thông tin từ IP [11:03–12:05]. Khi **không có** city/zip trong data thì phải chèn bước trung gian này; **có** thì truyền thẳng [10:53–11:03].

**Giải thích của giảng viên về các bước xử lý** [15:10–16:06]: các bước lower-case/slice là để người xem **thấy rõ dữ liệu gửi lên**; thực tế bản thân node đã tự xử lý (chuẩn hoá) nên có thể kéo dữ liệu gốc vào luôn. Đầu ra thật (frame 040, 21:42) cho thấy node **băm** `em`, `ph`, `fn`, `ln`, `ct`, `country`, `zp` (dãy hex dài), còn `external_id`, `client_ip_address`, `client_user_agent`, `fbp` hiện ở dạng chữ thường/không băm.

## 7. "Mưu hèn kế bẩn": đẩy sang quảng cáo khác [16:24–20:57]

**Luận điểm theo giảng viên** [16:24–17:02]:

- Nếu đẩy **như trên** (không gắn Attribution): data đến **từ quảng cáo nào / ad set nào** thì dữ liệu **cập nhật lên đúng quảng cáo đó**, "tương tự Messenger bên trên" vì đi kèm **fbc = cái click**, Facebook nhận biết click vào quảng cáo và bắt được [16:44–17:02]. ⚠ ASR "SID/SBC" = Ad ID / fbc.
- Muốn **"bút" lên một quảng cáo khác** (quảng cáo đang chạy): làm như bài tin nhắn — **nhân bản node**, **xoá fbc** ("nếu đẩy data cũ lên cái khác thì phải delete cái này đi" [17:41]) rồi bật phần **Attribution** [17:09–18:24].

**Cách làm** [17:49–18:24] (frame 032, 037, 051):

1. Nhân bản node, bật 3 trường **Campaign ID**, **Ad Set ID**, **Ad ID**, lấy giá trị từ Ads Manager — bấm **dấu ba chấm** ở màn chỉnh sửa để copy ID (frame 033, 038) [17:56–18:20].
2. Giảng viên dán lần lượt **Ad ID**, **Ad Set ID** ("Assets ID"), **Campaign ID** [18:02–18:17]. ⚠ ASR thứ tự; trên màn hình ba ô giữ đúng nhãn.
3. Trước khi đẩy, **đối chiếu lại** ID đã copy với campaign / nhóm / quảng cáo đang chạy trong Ads Manager — khớp [20:17–20:57] (frame 038).
4. Bản cuối (frame 051, 24:36): User Data kết thúc ở **Client User Agent** (không còn fbc/fbp), Custom Data `{{ $('Limit1').item.json.money }}` / `VND` / `Product`, Attribution Data có 3 ô số (**không chép**).

Ngoài ra giảng viên lưu ý: nếu **vẫn để fbp** mà dữ liệu lại hiện vào **tài khoản/quảng cáo cũ** (test trên tài khoản trước, tài khoản thứ hai lại lên "cái cũ") thì **xoá fbp** — khi đó lượt mua mới lên đúng Ads Manager [23:10–23:57].

## 8. Test, cập nhật sheet, kết quả [18:24–24:56]

- Cập nhật hàng sau khi đẩy: `status_sync_dataset` = `1` (mục 5). Giảng viên nói thêm một Schedule Trigger tương tự để đẩy tự động theo khoảng thời gian [19:00–19:09]; cấu hình Schedule/Wait **không mở** trong bài ⚠.
- Đẩy thật [20:58–22:41]: chạy "đẩy chay", lấy 7 dòng lọc → Limit → push, sheet cập nhật `1` từng hàng; chạy nhiều vòng, ghi nhận **4 dòng** đã đẩy [21:27–22:41].
- Đầu ra thành công (frame 040, 21:42): `success: true`, `eventsSent: 1`, `eventData` gồm `event_name` = `Purchase`, `event_time`, `action_source` = `website`, `user_data` (`em`, `ph`, `fn`, `ln`, `ct`, `country`, `zp`, `external_id`, `client_ip_address`, `client_user_agent`, `fbp`), `custom_data` (`value`, `currency` = `VND`, `content_type` = `product`), `attribution_data`.
- Ads Manager ngay sau khi đẩy [22:46–22:55] (frame 046): chưa có lượt mua; cột có số liệu tiếp cận/hiển thị/số tiền đã chi đang tăng. Giảng viên: "Chưa một lượt mua nào đẩy lên".
- Sau khi quảng cáo cập nhật [23:03–23:10], [24:08–24:26] (frame 049): cột **Kết quả = 1** ("Lượt mua trên web"), Người tiếp cận 178, Lượt hiển thị 253, Chi phí trên mỗi kết quả **17.100 ₫** [INFERENCE: giá trị này phản ánh tiền chi / 1 kết quả]. Giảng viên: "một lượt mua đây".
- Còn lại: phần **tin nhắn** sẽ cố đẩy lại để cập nhật vào campaign tin nhắn [24:39–24:52].

## 9. Bảng so sánh với Bài 14 (Messenger)

| Hạng mục | Bài 14 (Messenger) | Bài 15 (Website / chuyển đổi) |
|---|---|---|
| Action Source | `Business Messaging` + Messaging Channel `Facebook Messenger` [Bài 14] | `Website`, không có Messaging Channel [05:52] |
| Khoá nhận diện người dùng | `page_id` + `psid` | email, phone, tên, city/country/zip, external ID, IP, user agent (+ fbc/fbp) [05:57–06:58] |
| Nguồn data | Export Pancake/chatbot (psid, page_id, money) | Sheet từ landing: email/phone/ip/user_agent/fbc/fbp [02:38–03:41] |
| Xử lý trước khi gửi | Không (id thuần) | Lowercase, `+84`, tách họ tên, bỏ dấu/khoảng trắng city, tra IP lấy city/zip [07:03–15:10] |
| fbc | Không có | Gỡ khi đẩy data cũ [17:41], [21:27] |
| fbp | Không có | Gỡ nếu TKQC không nhận lượt mua [23:10–23:57] |
| Attribution (Campaign/Ad Set/Ad ID) | Nhân bản node, điền 3 ID [Bài 14] | Tương tự [17:05–18:24] |
| Kiểm tra sau đẩy | Chưa xem Events Manager/Ads Manager | Xem Ads Manager: 1 lượt mua [24:08] |
| Lỗi gặp | `Page Scoped User ID không hợp lệ` do PSID quá cũ | Không gặp lỗi trong video [18:24–22:41] |
| Thời điểm | Chờ ads tiêu tiền (chưa đẩy được trong video) | Chờ ads tiêu tiền rồi đẩy [19:46–20:17] |

## 10. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| `Action Source` = `Website` kèm `Event Name` = `Purchase` [05:52–05:54] | Server event: `action_source` mô tả nơi sự kiện xảy ra; với `website` **bắt buộc** có `event_source_url` và `client_user_agent`. Best practices: `action_source` phải phản ánh chính xác | **Bổ sung/⚠**: `client_user_agent` có gửi [10:42–10:52]; **không thấy** `event_source_url` ở node (Advanced Options trống [24:36]) — chưa rõ node tự bổ sung hay không |
| Event Time = `Date.now()` cho data cũ [Bảng mục 6] | Server event: `event_time` = thời điểm sự kiện **thực tế** xảy ra; cũ quá **7 ngày** thì **cả request lỗi**. Best practices: gửi sớm (tối ưu trong khoảng 1 giờ) | ⚠ **Lệch**: data đăng ký ngày 9/11 gửi ngày 24/11 với thời gian "bây giờ" — tránh được lỗi 7 ngày nhưng ghi sai thời điểm sự kiện (như Bài 13/14) |
| Gửi email, phone, tên, city, country, zip, external ID ở dạng đã chuẩn hoá [06:03–10:30] | Customer information parameters: `em`, `ph`, `fn`, `ln`, `ct`, `country`, `zp` phải chuẩn hoá (chữ thường, phone có mã quốc gia…) rồi **băm SHA-256**; `external_id` nên băm; `client_ip_address`, `client_user_agent`, `fbc`, `fbp` **không băm** | **Khớp**: đầu ra node cho thấy băm đúng nhóm này, IP/UA/fbp để nguyên (frame 040); ⚠ `external_id` hiện không băm — Meta khuyến nghị băm |
| Phone = `+84` + 9 số cuối [07:16–08:15] | Customer info: phone chuẩn hoá có mã quốc gia, chỉ số, rồi băm | **Khớp**: cách giảng viên làm phù hợp hướng chuẩn hoá |
| Lấy `city`/`country`/`zip` từ **tra cứu IP** thay vì địa chỉ khách [11:03–12:35] | Customer info: `ct`/`country`/`zp` là thông tin **của người dùng** (địa chỉ khách) | ⚠ **Lệch nhẹ** [INFERENCE]: vị trí theo IP chỉ ước lượng, có thể không trùng địa chỉ thật của khách |
| Client IP + user agent lấy từ lúc khách điền form [10:34–10:52] | Customer info: `client_user_agent` bắt buộc với website; IP/UA không băm | **Khớp** |
| Bỏ **fbc** khi đẩy data cũ, fbc "không fake được" [17:41], [21:27] (và Bài 12) | fbp/fbc: fbc = `fb.1.creationTime.fbclid`; nếu không có cookie vẫn **có thể tự dựng từ `fbclid`**; **không được sửa ClickID** | **Khớp một phần**: bỏ fbc là lựa chọn an toàn hơn so với dựng/sửa; nhưng ý "không fake được" chỉ đúng với giá trị `fbclid` do Meta sinh |
| Bỏ **fbp** nếu TKQC không nhận lượt mua [23:10–23:57] | `_fbp` là cookie của Pixel, thời hạn **90 ngày**; fbp không băm. Tài liệu **không** nêu hiện tượng "TKQC không nhận lượt mua vì fbp" | ⚠ **Chưa xác minh**: đây là kết quả test của giảng viên (chữ phủ trên màn hình); data đăng ký ngày 9/11 có thể đã quá hạn cookie [INFERENCE] |
| Không gắn Attribution → data về đúng quảng cáo qua click (fbc) [16:24–17:02] | Payload Helper: có nhóm **Attribution Data Parameters** dùng cho ads attribution/delivery optimization; không mô tả cơ chế "về đúng ad theo fbc" như cách giảng viên nói | ⚠ **Chưa xác minh** cơ chế; chỉ là mô tả của giảng viên |
| Gán Campaign/Ad Set/Ad ID khác với nơi khách thật sự click [17:05–18:24] | Business Tools Terms: dữ liệu gửi lên phải **chính xác**; best practices: `action_source` chính xác | ⚠ **Lệch**: gán lượt mua cho quảng cáo khách không tương tác là phân bổ **sai thực tế** (như Bài 11/14) |
| Dùng `Purchase` + `value` cho data **đăng ký Zoom** [02:38–03:02], [16:08–16:22] | Custom data: `value` + `currency` **bắt buộc với Purchase** — để mô tả giao dịch mua thật | ⚠ **Lệch** [INFERENCE]: data là lượt đăng ký, không phải đơn mua; `money` trong demo là giá trị mẫu (131313) → dữ liệu Purchase không đúng thực tế |
| Cột `id_event` trong sheet nhưng không map vào node [03:29], mục 6 | Deduplicate: `event_id` (cùng tên sự kiện) dùng loại trùng Pixel và server trong **48 giờ** | **Bổ sung/⚠**: không dùng `event_id` → nếu Pixel đã gửi sự kiện cho cùng khách có thể bị tính hai lần [INFERENCE]; trong video không kiểm tra |
| Chỉ đẩy sau khi quảng cáo duyệt và tiêu tiền [00:21–00:32] | Không có yêu cầu này trong tài liệu CAPI | **Bổ sung**: quy tắc kinh nghiệm của giảng viên |
| HTTP Request tra IP, Wait, Limit, Google Sheets (cấu hình n8n) [11:03–12:35], [18:29–19:09] | n8n docs: HTTP Request (Method/URL/Body), Limit (`Max Items`, `Keep`), Wait (Resume `After Time Interval`), Google Sheets (Get/Update Row) | **Khớp** về loại node/trường cấu hình |
| Thấy 1 lượt mua trên Ads Manager sau khi đẩy 4 dòng [22:31–24:26] | Meta: sự kiện CAPI gửi thành công được ghi vào dataset; không cam kết 1:1 với cột Kết quả trong Ads Manager (attribution) | **Bổ sung**: 4 dòng đẩy nhưng hiện 1 kết quả — chưa giải thích; bài **không mở Events Manager** để xem sự kiện/EMQ ⚠ |

Nguồn (HTTP 200 trong phiên này): [Meta — Server event parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event); [Meta — Customer information parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/customer-information-parameters); [Meta — fbp and fbc](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/fbp-and-fbc); [Meta — Custom data parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/custom-data); [Meta — Conversions API Best Practices](https://developers.facebook.com/documentation/ads-commerce/conversions-api/best-practices); [Meta — Payload Helper](https://developers.facebook.com/documentation/ads-commerce/conversions-api/payload-helper); [Meta — Deduplicate Pixel and server events](https://developers.facebook.com/documentation/ads-commerce/conversions-api/deduplicate-pixel-and-server-events); [Meta — Business Tools Terms](https://www.facebook.com/legal/businesstech); [n8n — HTTP Request](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/); [n8n — Limit](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.limit/); [n8n — Wait](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.wait/); [n8n — Google Sheets](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.googlesheets/); [LadiPage — lưu data về Google Sheet](https://help.ladipage.vn/luu-data-ve-google-sheet)

## 11. Nội dung xác nhận hoặc bổ sung từ màn hình

- Chỉ có trên màn hình: dòng chữ phủ suốt bài về **test vài lượt mua trước, bỏ fbc và fbp nếu TKQC không nhận lượt mua**; sơ đồ Lark hai nguồn (tin nhắn + chuyển đổi); toàn bộ bảng cột sheet và `status_sync_dataset`; cấu hình node Meta Dataset mục 6 (biểu thức `toLowerCase()`, `slice(-9)`, `split(" ")`, `replace(/\s+/g, "")`); node `HTTP Request2` (POST, JSON); tên node `Dataset - Push campaign cd1`, `Update row in sheet1`, `Schedule Trigger1`, `Wait1`; đầu ra băm của node (frame 040); số liệu Ads Manager (Kết quả 1, Tiếp cận 178, Hiển thị 253, Chi phí/kết quả 17.100 ₫).
- **Đã lược bỏ** (không chép): Dataset ID, Access Token, token dịch vụ tra cứu IP và URL của nó, Campaign ID / Ad Set ID / Ad ID, ID tài khoản quảng cáo, ID bài viết trong hộp "Chọn bài viết", tên Page/bài viết/chiến dịch, tên/email/số điện thoại/IP/user agent của khách trong các dòng sheet và đầu vào/ra node (kể cả khi demo 4 dòng), giá trị fbc/fbp, hash `em/ph/fn/ln/ct/zp`, `fbtrace_id`, `id_event`, URL landing kèm UTM, email tài khoản Google/credential n8n, vị trí địa lý trả về từ tra cứu IP, tên người xuất hiện khi chạy từng dòng [21:43–22:10].
- Cửa sổ khác (tìm kiếm trên trình duyệt ở frame 024, 11:08) và ~1 giây Bandicam ở đầu/cuối video — bỏ qua.

## 12. Điểm đã xác minh / cần xem lại

- ASR: "put/áp/up" = đẩy; "tiêm nhắn" = tin nhắn; "cắn tiền" = bắt đầu tiêu tiền; "Noity/IT" = Noti; "FPC/FPP/MPC/SBC" = fbc/fbp; "user angle/engine" = user agent; "live page" = LadiPage; "nốt" = node; "SID/Add ID" = Ad ID; "Assets ID/Access ID" = Ad Set ID; "kem ID" = Campaign ID; "post chuyển đổi" = tên node `Push campaign cd`; "truyền đổi" = chuyển đổi; "chat VT/GPT/city" = ChatGPT; "Dataset của Map" = dataset Messenger [05:31]; "đẩy chay" = chạy thử.
- ⚠ [17:41] "phải delete cái này đi" — ASR không nêu tên trường; đối chiếu frame 029 (17:10, giá trị fbc được bôi chọn) và frame 032 (18:00, User Data không còn fbc, còn fbp) → hiểu là **fbc** [INFERENCE].
- ⚠ [21:27] giảng viên nói "bỏ FBC đi rồi" nhưng đầu ra 21:42 vẫn có `fbp`; chỉ đến [23:10–23:57] mới gỡ fbp.
- ⚠ [04:48] "7 items" nhưng chỉ đẩy 4 dòng [22:35–22:41]; Ads Manager hiện 1 kết quả — chưa giải thích sự chênh lệch.
- ⚠ `Event Name` = `Purchase` + `value` cho data đăng ký Zoom; `money` demo là số mẫu — dữ liệu Purchase không phản ánh đơn mua thật.
- ⚠ Không thấy `event_source_url`, `event_id` được gửi dù sheet có URL landing và `id_event`.
- ⚠ City/zip lấy theo IP chứ không từ địa chỉ khách.
- ⚠ External ID hiện chưa băm trong đầu ra node; Meta khuyến nghị băm.
- ⚠ Lập lịch tự động (Schedule/Wait) của workflow chuyển đổi chỉ nhắc tên node, không mở cấu hình; khung giờ/tốc độ đẩy không được nói (xem Bài 13/14).
- ⚠ Không mở Events Manager để xem sự kiện, EMQ hay phân bổ campaign; hiệu quả "đẩy sang quảng cáo khác" chỉ dựa vào 1 lượt mua hiện ở Ads Manager.
- ⚠ Lời giảng "ngày 24 tháng 11" [20:05] và "12 giờ đến 13 giờ" [20:05–20:11] ASR không chắc; ảnh Ads Manager hiển thị bộ lọc "Hôm nay: 24 tháng 11, 2025" (frame 036) và "11:32 24 tháng 11, 2025" ở cột chỉnh sửa gần nhất (frame 046, 049).
