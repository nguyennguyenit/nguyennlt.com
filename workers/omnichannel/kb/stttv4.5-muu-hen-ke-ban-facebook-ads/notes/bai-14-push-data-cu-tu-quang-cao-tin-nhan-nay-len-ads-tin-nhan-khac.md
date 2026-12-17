# Bài 14 — STTTv4.5: Push data cũ từ quảng cáo tin nhắn này lên Ads tin nhắn khác

> Nguồn: `videos/Bài 14 STTTv4.5 – Push data cũ từ quảng cáo tin nhắn này lên Ads tin nhắn khác.mp4` (23:39). Transcript: `transcripts/bai-14.md`. Ảnh màn hình: `frames/bai-14/` (65 khung hình: sơ đồ Lark, Trình quản lý quảng cáo, Events Manager, Google Sheets, n8n).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú. "Theo giảng viên" = lời giảng, không phải tài liệu chính thức.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **Meta** (Conversions API, Ads Manager), **lấy tài liệu Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 06](bai-06-gioi-thieu-so-qua-cac-chuc-nang-cua-meta-dataset-tren-noti.md) (các trường node Meta Dataset Noti), [Bài 11](bai-11-cac-thong-tin-quan-trong-can-chu-y-voi-dataset-messenger-tin-nhan.md) (dữ liệu Messenger, đổi AD ID), [Bài 13](bai-13-luu-y-khi-day-du-lieu-cu-len-dataset.md) (lưu ý khung giờ / số lượng / giãn cách khi đẩy data cũ).

## 1. Tóm tắt

- Bài demo kỹ thuật: **đẩy data khách hàng Messenger cũ** (psid + page_id + money) lên **một chiến dịch quảng cáo tin nhắn mới** bằng n8n + node **Meta Dataset - noti.vn** [00:03–00:21], [05:12–05:28].
- **Thứ tự bắt buộc** (theo giảng viên): tạo quảng cáo tin nhắn → **chờ quảng cáo được duyệt và bắt đầu tiêu tiền** → rồi mới đẩy data; tuyệt đối không đẩy khi quảng cáo chưa chạy hoặc đang xét duyệt [00:14–00:44], [07:05–07:13].
- Ba quy tắc nhắc lại từ đầu khoá: (1) đẩy sau khi đã "cắn tiền"; (2) đẩy từ từ, mỗi ngày không quá **100%** lượng data trung bình 1 ngày, tính **khoảng thời gian trung bình** giữa các lần đẩy; (3) đẩy trong khung giờ khách thật phát sinh đơn [07:10–07:30].
- Nguồn data cũ: export từ Pancake / chatbot / phần mềm live chat, cần **PSID (Mess ID), Page ID, số tiền**; dán vào Google Sheets (~1.300 dòng), thêm cột **`status_sync_dataset`** (mặc định 0, đẩy xong ghi 1) để không đẩy trùng [05:30–06:47], [08:03–10:15].
- Workflow n8n: **Get row(s) in sheet** (lọc `status_sync_dataset` = 0) → **Limit** (1 item) → **Meta Dataset** (Send Event, Purchase, Business Messaging, Facebook Messenger) → **Update row in sheet** (ghi `status_sync_dataset` = 1) [10:00–10:15], [10:36–11:00], [18:24–19:10].
- **"Mưu hèn kế bẩn" của bài**: node thứ hai nhân bản từ node gốc, thêm **Attribution Data: Campaign ID / Ad Set ID / Ad ID** của quảng cáo đang chạy để data cũ được ghi vào **campaign/ads khác** thay vì campaign gốc khách đã bấm [14:00–17:08]. Không điền → data về **campaign gốc** [14:06–14:40].
- Test trực tiếp: đẩy PSID quá cũ → lỗi `400 … Invalid parameter … Thông số Page Scoped User ID không hợp lệ`; đổi sang một PSID còn hợp lệ → `success: true`, `eventsSent: 1`. Theo giảng viên nên dùng data **1–2 tháng gần nhất** [17:49–18:21], [19:10–20:08].
- Tự động hoá: **Schedule Trigger** mỗi 10 phút + node **Wait** ngẫu nhiên 10–60 giây để tránh nhịp đều giống bot [20:12–22:35]. Cuối bài **chưa đẩy thật vào campaign mới** vì quảng cáo chưa duyệt/chưa tiêu tiền [23:08–23:27].

## 2. Sơ đồ

### 2.1. Dòng chảy (Lark, frame 001 — chép nguyên văn nhãn) [00:37–00:44]

```mermaid
flowchart LR
  A["Quảng cáo tin nhắn"] -->|"tạo ads"| B["Ads duyệt và cắn tiền"]
  B --> C["Push data cũ"]
```

### 2.2. Workflow n8n cuối bài (frame 060, 057, 052) [22:28–23:02]

```mermaid
flowchart LR
  ST["Schedule Trigger: Minutes, 10"] --> W["Wait: random 10-60 giây"]
  W --> G["Get row(s) in sheet: status_sync_dataset = 0"]
  G --> L["Limit: Max Items 1"]
  L --> D["Dataset - Push campaign gốc: Send Event"]
  D --> U["Update row in sheet: status_sync_dataset = 1"]
  L -.->|"nhánh thay thế, đang gỡ ra"| M["Dataset - Push campaign mới: có Attribution Data"]
```

## 3. Chuẩn bị chiến dịch quảng cáo tin nhắn [00:47–05:12]

- Do phải chờ duyệt nên video bị cắt thành nhiều phần [00:47–00:58].
- Tạo chiến dịch mới, đặt ngân sách thấp [01:03–01:26]; đích đến là tin nhắn trên Page (Messenger); mục tiêu tối ưu theo lời giảng là **"tối ưu hoá lượt mua qua tin nhắn"** (ASR "Tôi đã hóa lượt mua qua tên nhắn") [01:28–01:55]. Frame 002–012 (Trình quản lý quảng cáo).
- Nội dung quảng cáo: có thể **tạo quảng cáo mới hoặc dùng bài viết có sẵn**; giảng viên tìm bài trên Page đã có nút "Gửi tin nhắn", nhiều bài không thêm được nút, thử đến khi một bài **thêm được nút** rồi cập nhật [02:07–04:02] (frame 003–009). Ghi chú: thiết lập phần này "các bạn tự làm, mình không hướng dẫn nữa" [04:22–04:28].
- **Theo dõi** (frame 010): tích **"sự kiện trên trang"** và chọn **dataset** [04:29–04:36]. Nếu bài viết không gắn dataset, có thể để link trong cuộc chat dẫn tới landing page/website chứa dataset thì vẫn đo lường được [04:37–04:55].
- Đăng quảng cáo, rồi **đợi duyệt mới đẩy được** [04:57–05:12].

## 4. Nguồn data cũ [05:28–06:59]

- Lấy dữ liệu khách trong tin nhắn Messenger: nếu dùng **Pancake** thì kết nối **Botcake** để tải dữ liệu khách xuống; phần mềm chat/chatbot khác thì export, miễn có **Mess ID/PSID**, **Page ID** và **số tiền** sẽ đẩy; nếu không tự export được thì liên hệ đội hỗ trợ nền tảng đó [05:30–06:25].
- Giảng viên có sẵn file gồm 3 cột (ASR: "MEDID, PSID và MONEY"); "Mess ID" còn có tên khác là **PSID**, nên đổi tên cột thành `psid` cho đúng chuẩn [06:25–06:47]. Giảng viên nói PSID này tương ứng người nhắn Page của mình [06:47–07:02].
- Frame 013–016: Google Sheet với cột **`psid`**, **`page_id`**, **`money`** (cột `money` toàn một giá trị mẫu `500000`). File Excel tải xuống được dán lên Google Sheets; có thể dùng nguồn khác như database (ASR "DocuDB") [08:03–08:23].

## 5. Dựng workflow n8n [07:30–11:58]

- Yêu cầu: biết n8n cơ bản; ai chưa biết học khoá n8n miễn phí (link đặt phía trên video) [07:43–08:01].
- **Trigger**: node thủ công `When clicking 'Execute workflow'` (ASR "Metamask Trigger") [08:33–08:41].
- **Get row(s) in sheet** (Google Sheets, frame 018, 021, 062) [08:41–10:15]:
  - Resource: `Sheet Within Document`; Operation: `Get Row(s)`; Document: From list (sheet chứa Mess ID/Page ID); Sheet: `Trang tính1`.
  - Lấy hết thì ra gần **1.300 dòng** — "quá nhiều để gửi" [09:03–09:16] → thêm cột trạng thái **`status_sync_dataset`**, mặc định `0` (giảng viên điền thử cho khoảng **10 dòng**; có thể tự động điền) [09:16–09:50] (frame 020).
  - **Filters**: Column = `status_sync_dataset`, Value = `0`; Combine Filters = `AND` → chỉ lấy dòng chưa đẩy. Đẩy thành công sẽ chuyển sang `1` để **không đẩy trùng** [09:54–10:15].
  - Kết quả lọc: **9 items** (frame 025/031: `9 items`) [10:44–10:52].
- **Limit** (frame 022–024): `Max Items` = 1, `Keep` = `First Items` — "mỗi lần đẩy chỉ một dữ liệu"; đầu ra là dòng 2 của sheet (`row_number` = 2) [10:15–11:00].
- Output của Limit (frame 024): trường `row_number`, `psid`, `page_id`, `money`, `status_sync_dataset`.

## 6. Node Meta Dataset - noti.vn (cấu hình) [11:02–14:40]

Credential kết nối bằng key hệ thống cấp (đã hướng dẫn ở Bài 05) [11:05–11:12]. **Dataset ID** và **Access Token**: lấy trong **Trình quản lý sự kiện (Events Manager)** → chọn dataset (ID hiển thị ở đó) → **Cài đặt** → kéo xuống **Tích hợp trực tiếp / API Chuyển đổi** → **Tạo mã truy cập** → chọn dataset → copy token dán vào node [11:13–11:55] (frame 026–028). Giá trị cụ thể bị lược bỏ (xem mục 9).

Cấu hình node chép từ frame 030, 048 (Operation chọn **Send Event**) [12:06–14:00]:

| Trường | Giá trị trên màn hình | Ghi chú |
|---|---|---|
| Operation | `Send Event` | |
| Event Name | `Purchase` | [12:13–12:15] |
| Action Source | `Business Messaging` | giảng viên: "tin nhắn trong doanh nghiệp" [12:16–12:23] |
| Messaging Channel | `Facebook Messenger` | [12:24–12:29] |
| Event Time | `{{Math.floor(Date.now() / 1000)}}` | để mặc định — event "tại thời điểm hiện tại" bạn bắn lên [12:31–12:41] |
| User Data → Page ID | `{{ $json.page_id }}` | kéo từ node trước [12:45–13:02] |
| User Data → Page Scoped User ID | `{{ $json.psid }}` | [12:48–13:11] |
| Custom Data → Value | `{{ $json.money }}` | tốt nhất lấy **giá trị thật** hoặc giá trị muốn thêm; mặc định của giảng viên `500` (màn hình mẫu `500000`) [13:17–13:30] ⚠ |
| Custom Data → Currency | `VND` | Việt Nam dùng VND; giảng viên cho rằng dataset này chỉ dùng được ở **một số nước Đông Nam Á** [13:31–13:51] |
| Custom Data → Content Type | `Product` | [13:55–13:58] |
| Attribution Data | `No properties` (node gốc) | xem mục 7 |
| Advanced Options | `No properties` | |

- Đầu ra khi thành công (frame 048) [18:12–18:21]: `success: true`, `eventsSent: 1`, trong `eventData`: `event_name` = `Purchase`, `event_time`, `action_source` = `business_messaging`, `user_data` (`page_id`, `page_scoped_user_id`), `custom_data` (`value`, `currency` = `VND`, `content_type` = `product`), `messaging_channel` = `messenger`; `response`: `events_received` = 1, `messages`, `fbtrace_id`.

## 7. "Mưu hèn kế bẩn": gắn Ad ID khác để đẩy lên campaign mới [14:00–17:50]

**Luận điểm theo giảng viên** [14:01–14:40]: khi khách về bằng tin nhắn, data trên Meta chứa Ad ID của quảng cáo khách đã bấm. Nếu push **không có** các ID này thì dữ liệu được **đẩy về campaign gốc** (campaign mà người dùng thấy và bấm quảng cáo) và cộng vào chỉ số campaign đó. Giảng viên ghi nhãn trên màn hình: **node "Dataset - Push campaign gốc"** (frame 035).

**Cách làm node thứ hai** [14:59–17:20]:

1. **Nhân bản** node Meta Dataset (cho nhanh), đổi tên thành **`Dataset - Push campaign mới`** (node gốc tên `Dataset - Push campaign gốc`), cả hai nối sau Limit [15:05–15:16] (frame 034–035).
2. Vào **chỉnh sửa** quảng cáo/campaign đích trong Trình quản lý quảng cáo; lấy ID: bấm **dấu ba chấm ở góc trên bên phải** → thấy dòng "ID" → bấm để **sao chép** [15:31–15:57] (frame 038–040).
3. Mở phần **Attribution Data** của node, bật **3 trường**: `Campaign ID`, `Ad Set ID`, `Ad ID` (ASR "Asset ID", "add ID") [16:02–16:12] (frame 039, 041, 044).
4. Phân biệt cấp: **Campaign ID** = ID chiến dịch, **Ad Set ID** = ID nhóm quảng cáo, **Ad ID** = ID quảng cáo; ba cấp là ba màn hình trong Trình quản lý quảng cáo (chiến dịch → nhóm → quảng cáo), lần lượt copy từng ID và dán vào trường tương ứng [16:12–17:08] (frame 041–043).
5. Giảng viên **gỡ node gốc ra** khỏi nhánh vì "cái gốc ít khi sử dụng hơn", **lưu workflow**, vì campaign mới chưa chạy nên chưa bật; "bao giờ chạy thì mở lên rồi đẩy" [17:09–17:34] (frame 045–047).
- Dán giá trị: các ô `Campaign ID` / `Ad Set ID` / `Ad ID` hiển thị chuỗi số (frame 044) — **không chép** (xem mục 9).
- Trên bảng tính, giảng viên cũng thêm cột **`Ad Id`** (cột E, frame 032/063) nhưng **không giải thích** trong lời giảng [14:24] ⚠.

## 8. Test, cập nhật trạng thái, lịch tự động [17:46–23:27]

### 8.1. Test đẩy lên campaign gốc [17:46–18:24]

- Đẩy một dòng lên **campaign gốc**; lần đầu báo lỗi **"Tham số không hợp lệ"** ("không xuất phát từ cái gốc này") [17:53–18:08]. Lấy một dòng khác thì thành công `success: true` [18:09–18:21] (frame 048).
- Nguyên nhân theo giảng viên: **data quá cũ, không còn khớp** → nên dùng data **khoảng 1–2 tháng trở lại** để link đạt hiệu quả cao [19:12–19:35]. Data của Page thường là data cũ vì ai nhắn Page cũng bị lấy ra; người **lâu lắm chưa nhắn lại** Page thì "không đẩy lên được" [19:40–20:08].
- Thông báo lỗi thật trên màn hình (frame 053) [19:51–20:03]: `400 - {"error":{"message":"Invalid parameter","type":"OAuthException","code":100,"error_subcode":2804068,"is_transient":false,"error_user_title":"Thông số Page Scoped User ID không hợp lệ","error_user_msg":"Bạn đã cung cấp thông số page_scoped_user_id không hợp lệ cho sự kiện Purchase kèm theo nguồn hành động business_messaging từ kênh messenger. Hãy cung cấp giá trị hợp lệ cho thông số page_scoped_user_id trong dữ liệu người dùng.","fbtrace_id":"<FBTRACE_ID>"}}`. Node type hiển thị: `n8n-nodes-meta-dataset-noti-vn.metaDatasetNotiVn`, n8n version `1.118.2 (Self Hosted)`.

### 8.2. Update row in sheet (frame 050–052) [18:24–19:10]

- Resource `Sheet Within Document`; Operation `Update Row`; Document/Sheet như node lấy dữ liệu (`Trang tính1`); Mapping Column Mode: `Map Each Column Manually`; Column to match on: `row_number`.
- Values to Update: `row_number (using to match)` = `{{ $('Limit').item.json.row_number }}`; `status_sync_dataset` = `1` [18:49–19:06].
- Đặt sau node đẩy: thành công mới cập nhật `1` để dòng không bị lấy lại [18:24–18:44], [22:50–22:58].

### 8.3. Schedule Trigger + Wait [20:12–22:35]

- **Schedule Trigger** (frame 055–056): Trigger Interval = `Minutes`, Minutes Between Triggers = `10` — "cứ 10 phút gửi một lần" [20:15–20:41].
- Nếu chỉ lặp đều 10 phút thì "hệ thống gần như coi là bot, hành vi tự động" → thêm node **Wait** (frame 058–061): Resume = `After Time Interval`; Wait Amount (Expression) = `{{ Math.floor(Math.random() * (60 - 10 + 1)) + 10 }}`; Wait Unit = `Seconds` [20:46–21:50]. Mỗi lần chạy thời gian đổi khác (ví dụ ra 27 giây, chạy lại ra 11 giây) "để tránh Facebook nhận dạng là tự động lặp đi lặp lại" [21:23–21:50].
- Nối `Schedule Trigger → Wait → Get row(s) in sheet` (frame 060) [21:50–22:16].
- Kết quả theo giảng viên [22:12–22:50]: cứ **10 phút cộng random 10–60 giây** (~10–11 phút) chạy một lần, lấy **một** dòng có `status_sync_dataset` = 0, gửi lên Dataset qua node Meta Dataset, rồi cập nhật trạng thái.
- [INFERENCE] Tốc độ này ≈ 130–140 sự kiện/ngày nếu chạy 24 giờ; ~1.300 dòng cần khoảng 9–10 ngày. Workflow trên màn hình **không có điều kiện khung giờ** (8h–22h như Bài 13) — giảng viên chỉ nhắc quy tắc "đẩy trong khoảng thời gian khách phát sinh đơn thực tế" [07:26–07:30] ⚠.
- Workflow **chưa bật** (Inactive) vì campaign mới chưa chạy [22:01–22:04].

### 8.4. Kết bài [23:02–23:27]

- Node đang được đưa vào chạy là **node gốc** (không có thông tin quảng cáo) — vừa đẩy thử một dòng ("dữ liệu gốc") [23:04–23:17]. Giảng viên sẽ **đợi quảng cáo duyệt và cắn tiền rồi mới đẩy** [23:18–23:27]. Frame 065 (23:37): Trình quản lý quảng cáo, chiến dịch mới đang ở trạng thái chuẩn bị/chưa phân phối. **Chưa có bước đối chiếu kết quả trong Events Manager / Ads Manager** sau khi đẩy vào campaign mới trong video này ⚠.

## 9. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Event `Purchase`, `action_source` = `business_messaging`, `messaging_channel` = `messenger`, `user_data.page_id` + `page_scoped_user_id` [12:13–13:11] | Hướng dẫn CAPI cho Business Messaging (Messenger): mẫu `event_name: "Purchase"`, `action_source: "business_messaging"`, `messaging_channel: "messenger"`, `user_data.page_id`, `page_scoped_user_id`; cần `page_id`, `dataset_id`, `access_token`, PSID; dataset gắn với Page | **Khớp** |
| Value + Currency (VND), Content Type Product [13:17–13:58] | Custom data: `value` + `currency` bắt buộc với Purchase; `content_type` là `product`/`product_group` (mẫu Meta dùng USD, `value`/`currency` trong `custom_data`) | **Khớp** |
| Lấy Dataset ID và access token ở Events Manager → Tạo mã truy cập [11:13–11:55] | Hướng dẫn Business Messaging: dùng `dataset_id` + access token để `POST …/{DATASET_ID}/events`; sự kiện gửi xong có thể **kiểm tra trong Events Manager** của dataset | **Khớp** (đường đi UI trong Events Manager là phần màn hình, không có trong tài liệu; xem mục 10) |
| Event Time = thời điểm hiện tại (`Date.now()/1000`) cho **data cũ** [12:31–12:41] | `event_time` là Unix giây của **sự kiện thực tế xảy ra**, chỉ chấp nhận cũ tối đa **7 ngày**; Meta hướng dẫn gửi sự kiện "khi xảy ra" trong thời gian thực (best practices: lý tưởng trong ~1 giờ). Business Messaging: "as events happen in real time" | ⚠ **Lệch**: đơn đã phát sinh từ nhiều tuần trước nhưng gửi với thời gian hiện tại → thời gian sự kiện **không đúng thực tế** (khác với Bài 13 cũng đã Lệch). Cách này tránh được lỗi 7 ngày nhưng là dữ liệu sai sự thật |
| Chỉ đẩy sau khi quảng cáo duyệt và đã tiêu tiền [00:14–00:44] | Không có điều kiện này trong tài liệu CAPI | **Bổ sung**: quy tắc kinh nghiệm của giảng viên, không phải yêu cầu chính thức |
| Không có Attribution Data → data về campaign gốc; có Campaign/Ad Set/Ad ID → ghi vào campaign khác [14:01–17:08] | Payload Helper có nhóm **Attribution Data Parameters** ("for ads attribution or ads delivery optimization"); mẫu hướng dẫn Business Messaging **không** dùng các trường này, định danh bằng `page_id` + PSID; điều khoản Business Tools yêu cầu dữ liệu gửi **chính xác** | ⚠ **Lệch** (như Bài 11): gán ID quảng cáo/campaign không phải nơi khách thực sự đến là **sai thực tế**; cơ chế "về campaign gốc" của giảng viên **chưa xác minh** được từ tài liệu |
| Data cũ quá thì lỗi `Page Scoped User ID không hợp lệ`; dùng data 1–2 tháng [19:12–20:08] | Tài liệu fetch được chỉ nói cần PSID hợp lệ của người dùng trong thread; **không** nêu thời hạn "1–2 tháng" hay nguyên nhân mã lỗi 2804068 | ⚠ **Chưa xác minh**: lý giải "quá cũ/lâu chưa nhắn lại" là suy đoán của giảng viên; thông báo lỗi chép nguyên văn từ màn hình (mục 8.1). Meta nêu messaging events chỉ nên phản ánh tương tác trong thread |
| Đẩy từ từ, không quá 100% lượng/ngày, khoảng cách theo trung bình [07:14–07:26] | Meta cho phép batch tới 1.000 sự kiện/request; không nêu ngưỡng tốc độ kiểu này | **Bổ sung** (quy tắc giảng viên, lặp lại Bài 13) |
| Wait random 10–60 giây để tránh Facebook nhận dạng là bot [21:23–21:50] | Meta không mô tả cơ chế "nhận dạng bot" cho CAPI; n8n Wait: Resume `After Time Interval`, đơn vị Seconds/Minutes/Hours/Days | **Khớp** về cấu hình n8n; ⚠ **Chưa xác minh** việc Facebook "nhận dạng bot" (chỉ là lý do theo giảng viên). Cố ý làm nhịp đẩy trông tự nhiên để Meta không nhận ra có thể xem là che giấu [INFERENCE] |
| Schedule Trigger mỗi 10 phút [20:15–20:41] | n8n Schedule Trigger: chạy theo khoảng cố định (Minutes…); **phải lưu và publish/bật workflow** | **Khớp** (giảng viên chưa bật vì campaign chưa chạy [22:01–22:04]) |
| Limit = 1 item, Keep First Items [10:36–11:00] | n8n Limit: `Max Items` + `Keep` (First/Last Items) | **Khớp** |
| Get row(s) / Update row trong Google Sheets (lọc cột, cập nhật theo `row_number`) [08:41–10:15], [18:24–19:06] | Trang n8n Google Sheets tồn tại (HTTP 200); chỉ dùng để xác nhận node, chi tiết trường lấy từ màn hình | **Bổ sung** (xác nhận qua màn hình) |
| Dataset chỉ dùng ở một số nước Đông Nam Á [13:39–13:51] | Không tìm thấy trong các tài liệu đã mở | ⚠ **Chưa xác minh** |
| Thông báo kết quả thành công `success: true`, `eventsSent: 1`; Events Manager hiển thị | Tài liệu: sau khi gửi thành công, sự kiện xuất hiện trong Events Manager của dataset | **Khớp** về hướng; trong video **chưa mở Events Manager** để xem sự kiện đã vào |

Nguồn: [Meta — Server event parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event); [Meta — Conversions API for Business Messaging](https://developers.facebook.com/documentation/ads-commerce/conversions-api/business-messaging); [Meta — Customer information parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/customer-information-parameters); [Meta — Custom data parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/custom-data); [Meta — Conversions API Best Practices](https://developers.facebook.com/documentation/ads-commerce/conversions-api/best-practices); [Meta — Payload Helper](https://developers.facebook.com/documentation/ads-commerce/conversions-api/payload-helper); [Meta Help — About attribution](https://www.facebook.com/business/help/460276478298895); [Meta Business Tools Terms](https://www.facebook.com/legal/businesstech); [n8n — Wait](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.wait/); [n8n — Schedule Trigger](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.scheduletrigger/); [n8n — Limit](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.limit/); [n8n — Google Sheets](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.googlesheets/).

## 10. Nội dung xác nhận hoặc bổ sung từ màn hình

- Chỉ có trên màn hình: sơ đồ Lark 3 hộp (mục 2.1); cột `psid` / `page_id` / `money` / `status_sync_dataset` / `Ad Id` trên Google Sheets; toàn bộ cấu hình node ở mục 5–8 (Filters, Limit, Update Row, Wait expression, Schedule Trigger); tên node `Dataset - Push campaign gốc` / `Dataset - Push campaign mới`; bảng đầu ra thành công; nội dung lỗi 400 / `error_subcode` 2804068; phiên bản n8n `1.118.2 (Self Hosted)`; đường đi Events Manager (Cài đặt → Tích hợp trực tiếp → Tạo mã truy cập) và đường lấy ID bằng menu ba chấm ở góc trên bên phải.
- **Đã lược bỏ** (không chép): Dataset ID, Access Token (bị che bằng dấu chấm), Campaign ID / Ad Set ID / Ad ID, Page ID, các PSID trong cột `psid` và trong node (kể cả PSID dán cứng khi test thành công), `fbtrace_id`, email tài khoản Google/credential n8n, tên Page, tên dataset, tên chiến dịch/quảng cáo, tên bài viết và link bài viết, tên Sheet, ID bài viết trong hộp "Chọn bài viết", ID tài khoản quảng cáo. Đã thay bằng mô tả/`<…>`.
- Một số frame (008) là cửa sổ terminal/công cụ của người ghi hình, không thuộc bài — bỏ qua. Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 11. Điểm đã xác minh / cần xem lại

- ASR: "put/áp/up" = đẩy; "PES / PET / Noity" = Page / Noti; "tên nhắn" = tin nhắn; "cắn tiền" = bắt đầu tiêu tiền; "MEDID/MetID" = Mess ID (PSID); "Metamask Trigger" = manual trigger `When clicking 'Execute workflow'` ⚠; "ghét một cái dòng" = Get row(s); "Asset ID" = Ad Set ID; "add ID / SID" = Ad ID; "Botcache" = Botcake; "Crianso" = credential; "trờ quýt/lệnh trờ" = Wait; "đặt lịch" = Schedule Trigger; "Raw Number" = `row_number`; "DocuDB" ⚠ = database.
- ⚠ [13:28] giảng viên nói giá trị mặc định "500" trong khi màn hình mẫu là `500000` — dữ liệu mẫu, chọn theo giá trị đơn thật.
- ⚠ Giá trị Event Time `Date.now()` làm **mọi** data cũ trông như vừa xảy ra ("tại thời điểm hiện tại") — Lệch với chuẩn Meta (mục 9).
- ⚠ Giảng viên chưa test đẩy lên **campaign mới** (node `Dataset - Push campaign mới` chưa chạy; node đang chạy thử là node gốc). Hiệu quả thật của việc gắn Campaign/Ad Set/Ad ID khác chưa được chứng minh trong video; cũng chưa có bước xem sự kiện trong Events Manager hoặc cột Kết quả trong Ads Manager.
- ⚠ Lý do lỗi `Page Scoped User ID không hợp lệ` (data cũ/lâu chưa nhắn) và khuyến nghị "1–2 tháng" là suy đoán của giảng viên.
- ⚠ Khung giờ 8h–22h (Bài 13) không có trong workflow tự động; lịch chạy 10 phút + 10–60 giây chạy 24/7 nếu bật nguyên trạng.
- ⚠ Cột `Ad Id` trên sheet (frame 032/063) không được dùng trong node (các trường Attribution dán tay).
- ⚠ Việc dùng Ad ID khác với quảng cáo thật khách đã bấm → dữ liệu quy kết sai; trái nguyên tắc "gửi sự kiện thật" của Meta và nguy cơ vi phạm Business Tools Terms (như Bài 11/13).
