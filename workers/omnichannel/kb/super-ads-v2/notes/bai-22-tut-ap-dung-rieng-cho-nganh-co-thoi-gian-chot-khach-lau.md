# Bài 22 — Super Ads v2: TUT áp dụng riêng cho ngành có thời gian chốt khách lâu

> Nguồn: `videos/Bài 22 Super Ads v2 – TUT áp dụng riêng cho ngành có thời gian chốt khách lâu.mp4` (21:34). Transcript: `transcripts/bai-22.md`. Ảnh màn hình: `frames/bai-22/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript/màn hình nghe-nhìn không rõ, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **Meta** (Conversions API, Business Messaging, Attribution, Conversion Leads), **lấy tài liệu Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 21 — Nguyên tắc để hiệu quả với ngành này](bai-21-nguyen-tac-de-hieu-qua-voi-nganh-nay.md) (bài trước, nêu nguyên tắc; bài này là 2 "tool" thực hành); [Super Ads v1 Bài 9 — ĐK free tools đẩy dataset qua cổng business_messaging](../../super-ads-v1/notes/bai-09-huong-dan-dk-free-tools-day-dataset-qua-cong-business-messaging.md); [Bài 12](../../super-ads-v1/notes/bai-12-luu-y-khi-upload-data-cu-len-dataset-qua-cong-business-messaging.md); [Bài 13](../../super-ads-v1/notes/bai-13-huong-dan-cach-day-data-cu-trong-mess-len-dataset-qua-cong-business-messaging.md); [Bài 14 — phần mềm không đồng bộ](../../super-ads-v1/notes/bai-14-xu-ly-cac-truong-hop-dung-phan-mem-khong-dong-bo.md); [Bài 4 — Dataset và CAPI](../../super-ads-v1/notes/bai-04-dataset-va-capi.md). Đây là bài cuối của khoá Super Ads v2.

## 1. Tóm tắt

- Bài trình bày **2 "tool/mẹo"** để ngành chốt khách lâu (spa, thẩm mỹ, nha khoa…) đẩy dữ liệu **mua hàng thật** lên dataset nhanh và đúng, vì chờ khách đến cơ sở có thể mất **vài ngày** nên số liệu lên Trình quản lý quảng cáo chậm, đo hiệu quả kém (theo giảng viên) [00:03–01:03].
- **TUT 1 — Đặt cọc tối thiểu 10.000đ rồi gửi bill vào tin nhắn page**: sau khi chốt đơn, khách thanh toán ≥ 10.000 để giữ ưu đãi (ví dụ ưu đãi ~500.000), gửi bill vào Messenger của page → xác nhận → sinh hành vi mua hàng trong ~30 phút → đẩy lên Dataset [01:07–03:22]. Cần **educate khách**; chạy theo **lượt mua hàng**, không theo ROAS/doanh thu [03:33–04:06].
- **TUT 2 — Khách đến cơ sở**: **mỗi lần khách đến** (lần 1, 2, 3…) phải kích hoạt lại hành vi mua hàng trên Mess và đẩy lên dataset theo từng lần [04:35–05:51]. Hệ thống hoàn chỉnh: nhận sự kiện từ CRM + `phone` → tra ra `psid`/`page_psid` → đẩy lên dataset [06:15–07:35]. Không có hệ thống: **thủ công qua QR + bot nhập lần điều trị**, ~80% chính xác (theo giảng viên) [07:46–09:15].
- Demo thực tế bằng **Smax.ai** (Bot-Auto): tạo block "QR code" gồm *Messenger User Input* (hỏi SĐT, hỏi Số tiền) + *Messenger Text* ("Cập nhật xong trên hệ thống") + *Messenger CAPI* (Event Name `Purchase`, Currency `VND`, Value `{money}`); tạo QR/Reflink; tạo trigger "Demo v2" chứa từ khoá `demo_v2` làm phương án dự phòng khi quét QR không ra luồng [09:49–18:51].
- Rủi ro của thủ công: sale nhập sai/nhập lại → **gửi đúp** sự kiện; nhưng theo giảng viên sai số này ít quan trọng vì vẫn xuất phát từ khách đã nhắn tin với page [09:13–09:44].
- So sánh: TUT 1 là cách **hay nhất**, ảnh hưởng trực tiếp giai đoạn đầu chạy quảng cáo và số liệu lên nhanh nhất; TUT 2 giúp **tối ưu lại** theo từng lần khách đến [19:56–20:23]. Giảng viên: cách set quảng cáo giữa các bên "giống nhau hết", **dữ liệu dataset đúng** mới quan trọng; sau ~1 tháng dữ liệu chuẩn thì quảng cáo "đúng tẹp" và hiệu quả hơn nhiều [20:26–20:57].
- ⚠ Đối chiếu Meta: sự kiện thanh toán xảy ra **ngoài** thread tin nhắn (tại cơ sở) nên dùng `action_source` tương ứng (vd `physical_store`), `event_time` không quá **7 ngày** trước; gửi server-only trùng sự kiện **không được Meta tự dedup** → rủi ro gửi đúp là có thật (xem mục 8).

## 2. Sơ đồ (Lark, frame 001–007, 028–033; chép nguyên văn nhãn)

### 2.1 TUT 1 và TUT 2 (frame 002, 033)

```mermaid
flowchart LR
  T1["TUT 1"] --> M["Mess"]
  M --> D1["Có SĐT trên datatable"]
  D1 --> CD["Chốt đơn"]
  CD --> CS["Cơ sở để làm"]
  CD --> UD["ưu đãi"]
  UD --> N["Nhận được ưu đãi 500K"]
  N --> TT["Thanh toán ít nhất 10K"]
  TT --> DS1["Dataset"]
  TT -.->|"gửi bill vào tin nhắn"| M

  T2["TUT 2"] --> CB["Đến tại cơ sở để làm"]
  CB --> L1["Lần 1"]
  L1 --> L2["Lần 2"]
  L2 --> L3["Lần 3"]
  L1 --> DS2["Dataset"]
  L2 --> DS2
  L3 --> DS2
```

Ghi chú: trên màn hình mũi tên "gửi bill vào tin nhắn" đi từ "Thanh toán ít nhất 10K" vòng về "Mess"; "Lần 1/2/3" đều có mũi tên lên Dataset (frame 001–003, 033).

### 2.2 Tra ID từ SĐT (frame 004–006)

```mermaid
flowchart LR
  P["phone"] --> PS["psid"]
  P --> PP["page_psid"]
  PP --> DS["Dataset"]
```

### 2.3 Luồng thủ công TUT 2 (frame 007, 029, 032–033)

```mermaid
flowchart LR
  QR["QR"] --> MP["Mess page"]
  MP --> B["Bot nhập lần điều trị"]
  B --> F["Điền thông tin"]
  F --> DS["Dataset"]
```

## 3. Bối cảnh và vì sao cần đẩy sớm [00:03–01:07] (chưa có frame; nền Lark từ 06:02)

- Điểm xuất phát: khách đã **có SĐT trên Data Table** [00:09–00:23].
- Muốn dữ liệu lên Trình quản lý quảng cáo nhanh để tối ưu thì chỉ nên đẩy khách **đã chốt đơn** [00:23–00:39].
- Theo giảng viên: ngành này workflow thường bắt khách **phải đến cơ sở để làm** mới tính là một đơn; từ chốt đến làm có thể **vài ngày** → dữ kiện up lên chậm → đo hiệu quả thực tế kém [00:41–01:05].

## 4. TUT 1 — Đặt cọc ≥ 10.000đ + gửi bill vào tin nhắn [01:07–04:31] (frame 001–003, 028–031)

- Thay vì đợi khách đến cơ sở: khi **chốt đơn**, tạo thêm một **ưu đãi**; để nhận ưu đãi khách phải **thanh toán ít nhất 10.000** [01:07–01:30]. Vì số tiền nhỏ nên khách dễ đồng ý giữ ưu đãi; ví dụ ưu đãi ~**500.000** nhưng chỉ cần thanh toán 10.000 để giữ [01:33–01:50]. Sơ đồ Lark: *Chốt đơn → ưu đãi → Nhận được ưu đãi 500K → Thanh toán ít nhất 10K → Dataset*, mũi tên "gửi bill vào tin nhắn" quay về Mess (frame 002).
- Khách thanh toán xong → bảo khách **gửi bill (ảnh chuyển khoản) vào tin nhắn trên page** [02:06–02:21]. Khi gửi ảnh bill chuyển khoản vào tin nhắn, Messenger hiện ra màn hình **"Xác nhận đơn hàng/thanh toán"**; theo giảng viên (khoảng giữa năm nay) đó là hành vi quan trọng để Facebook nhận diện **một lượt mua hàng** (không phải "update" mà là "hình dung ra" lượt mua) [02:22–02:46].
- Demo màn hình điện thoại (frame 030–031, [19:44–20:04]): Messenger hiện hộp **"Xác nhận giao dịch — facebook.com"**, nội dung "Xác nhận để <page> xác minh giao dịch của bạn", nút **"Xác nhận"**; sau đó trong thread hiện thẻ bill với **"Đã xác nhận khoản thanh toán"** và nút "Xem chi tiết"; dòng chú thích "Nhấn 'Xác nhận thanh toán' để xác minh tại ... biết là bạn đã thanh toán" ⚠ (chữ nhỏ, đọc không hết).
- Hành vi này phát sinh **rất nhanh (~30 phút)** thay vì vài ngày đến cơ sở → lúc đó mình **upload lên Dataset** ngay; sự kiện gửi lên là **lượt mua có giá trị** (đúng số tiền thanh toán) [02:54–03:22].
- Điều kiện quan trọng: phải **educate khách hàng** [03:33–03:42].
- Lợi ích (theo giảng viên): dataset **học nhanh hơn**, chỉ số trên Trình quản lý quảng cáo **hiện nhanh hơn** [03:42–03:49]; chạy ads theo **lượt mua hàng** chứ không theo **ROAS** [03:49–04:06]. Giảng viên khuyên dùng nhiều vì **dễ**, "chốt ở phần nóng" [04:12–04:22].
- Lý do khuyên cách này hơn (nhắc lại ở cuối bài) [19:21–20:23]: ảnh hưởng trực tiếp giai đoạn đầu của quảng cáo và đưa số liệu lên nhanh nhất; mới thấy hộp xác nhận khi gửi bill (giảng viên demo bằng một bill thử) [19:30–19:56].

## 5. TUT 2 — Khách đến cơ sở nhiều lần [04:35–09:44] (frame 001–007)

- Dành cho khách **đến trực tiếp tại cơ sở** [04:40–04:48]. Ngành thường chia nhiều ngày/buổi (ngày 1 điều trị…, ngày 2…, ngày 3…) [04:53–05:09].
- Nguyên tắc: **mỗi lần khách đến cơ sở đều phát sinh lại hành vi mua hàng trên Mess**, rồi đẩy dữ liệu từ Mess lên dataset **theo từng lần** (Lần 1 → Lần 2 → Lần 3 đều có mũi tên lên Dataset) [05:09–05:51]. Dataset đẩy lại cho quảng cáo, **cập nhật cả các campaign cũ** [05:51–06:09].
- Nếu hệ thống hoàn chỉnh (CRM tự động): khi có thay đổi trong quản lý khách hàng (cập nhật đơn/đặt lịch khách đến) thì lấy được: **(1) SĐT khách**, **(2) `psid`** (theo giảng viên gọi là "ID của khách hàng", giống Meta ID), **(3) `page_psid`** — suy ra khách thuộc **page** nào; page đi liền với dataset → đẩy lên dataset [06:15–07:35] (frame 004–006: `phone → psid`, `phone → page_psid → Dataset`). Lâu dài dataset "cực kỳ khôn" vì đẩy **dữ liệu thực** khi phát sinh sử dụng dịch vụ/mua [07:27–07:42].
- Nếu không có hệ thống tự động: cách thủ công **~80% chính xác** (theo giảng viên) — chấp nhận được thì làm [07:46–07:59]. Quy trình (frame 007, `QR → Mess page → Bot nhập lần điều trị → Điền thông tin → Dataset`):
  1. Khi khách đến cơ sở, **nhân viên bắt khách quét một mã QR** (không phải khách tự nhập, vì khách ngại) [07:59–08:49].
  2. Quét xong mở Messenger của page; **bot nhập lần điều trị** hỏi ngày, số tiền [08:09–08:33].
  3. **Nhân viên tại cơ sở** điền thông tin trên thiết bị khách; điền xong dữ liệu **tự đẩy lên dataset** [08:43–09:01].
- Rủi ro: lỗi chủ yếu do con người; sale nhập sai rồi nhập lại → **gửi đúp** lên dataset → sự kiện bị sai, nhưng theo giảng viên "không quan trọng lắm" vì vẫn xuất phát từ khách đã nhắn tin với page [09:09–09:44].

## 6. Hướng dẫn dựng bot bằng Smax.ai [09:49–18:51] (frame 008–027)

Công cụ: **SMAX AI / smax.ai**, module **Bot-Auto** → **Thư viện block** [10:09–10:16] (frame 008). Page/Pixel/dataset/ID, tên fanpage và SĐT trên màn hình **không chép** (xem mục 9).

### 6.1 Tạo nhóm và block "QR code"
1. Nhấn **Tạo nhóm mới** → hộp **Add Group**, trường **Group Name**: `Demo Super ads v2` → **Lưu** [10:16–10:24] (frame 009).
2. Hộp **Tạo mới block**: Tên Block `QR code`; Nền tảng `Facebook`; Trong Nhóm `Demo Super ads v2`; checkbox "Ghim block lên đầu" (không chọn) [10:27–10:37] (frame 010).

### 6.2 Messenger User Input — hỏi SĐT [10:42–12:30] (frame 011, 017)
- Thẻ **Messenger User Input**:
  - Tin nhắn tới người dùng: `SĐT của bạn là gì?`
  - **Xác thực**: `Phone-suggestion` (theo giảng viên: nếu SĐT đã tồn tại trên page của khách thì hiện gợi ý luôn) [11:50–12:03]
  - **Lặp lại**: `0`
  - **Lưu câu trả lời tới thuộc tính**: `phone_dk` (dropdown còn `phone-shopee`, `phone_check`; có nút **+ Thêm mới**) [12:03–12:30]
  - Trả lời nếu không giống **Phone Number**: `What you've entered does not look like a phone number. Please…` (cắt cụt) ⚠
  - **Thoát tập lệnh "User input" nếu người dùng không trả lời**: `1` / `Hour`.
- Thêm thẻ hỏi thứ hai: Tin nhắn `Số tiền`; Xác thực `None`; Lặp lại `0`; thuộc tính `money` [12:30–12:45] (frame 017).
- Giảng viên nói thêm: có thể hỏi cả họ tên/SĐT, nhưng ở đây khách đã liên hệ với page nên thường đã có thông tin; chỉ cần để nhân viên nhập lại SĐT và số tiền [10:50–11:44].

### 6.3 Messenger Text + Messenger CAPI [12:45–14:25] (frame 012–013, 016)
- **Messenger Text**: `Cập xong trên hệ thống` (ASR: "ok cập nhật xong trên hệ thống") [12:45–12:54] (frame 012).
- Thẻ **Messenger CAPI** (tìm "Ca" trong khung thẻ bên phải) [12:54–13:20] (frame 012):
  - **Event Name**: `Purchase`
  - **Currency**: `VND`
  - **Content ID**: (trống — placeholder "Enter Content ID")
  - **Content Type**: `product`
  - **Value in money**: `{money}` (biến thuộc tính `money` ở 6.2)
  - Công tắc thẻ đang **bật**.
- Hiệu ứng: nhân viên nhập SĐT + số tiền xong → dữ liệu **gửi lên dataset nối với page** ngay [13:05–13:23].

### 6.4 Kích hoạt tích hợp Meta CAPI – Dataset [13:23–14:11] (frame 014–015)
- Vào **marketplace plugin** của Smax: mục **Meta CAPI – Dataset** ("Meta CAPI by Smax", trạng thái **Activated**, gửi tín hiệu hành vi mua hàng lên Facebook) [13:23–13:41] (frame 014).
- Tab **Dataset | Event logs | Up Events**; bảng danh sách gồm cột STT, trạng thái ("Đã kết nối"), trang, Dataset ID, người/BM gắn, số view, ngày giờ; nút **+ New** mở hộp **Add new dataset**: trường **Dataset ID\*** (placeholder "Enter the dataset id") + nút **Check**, trường **Dataset Name**, nút **Thoát/Save** [13:41–14:11] (frame 015). Theo giảng viên: nếu chưa có thì thêm; kết nối yêu cầu BM của page; nếu trước đã kết nối thì **mặc định có sẵn** [13:41–14:06].

### 6.5 Tạo QR và Reflink [14:25–14:46] (frame 017)
- Biểu tượng link ở góc block → popup **Select page** (chọn page) + **Reflink** (dạng `https://m.me/<page_id>?r…`) + mã **Scan QR Code** [14:31–14:46]. In ra để khách/nhân viên quét; có thể test bằng mã này.

### 6.6 Trigger dự phòng khi quét QR không ra luồng [14:46–15:46] (frame 018–020, 024–027)
- Nếu khách quét mã nhưng Messenger **không bắt đầu luồng hỏi SĐT**: vào **Bot-Auto → Kịch bản → Tạo mới Trigger** [14:52–15:02] (frame 018).
- Cấu hình trigger **"Demo v2"** (frame 019–020):
  - **Tên Trigger**: `Demo v2`
  - **Áp dụng trên các kênh**: chọn *Áp dụng trên kênh facebook được chọn* (1 page)
  - **Chọn loại tin nhắn**: `Tin của khách hàng`
  - Điều kiện: `Chứa nội dung` → `demo_v2` (giảng viên nói cấu hình "trùng khớp hoặc chứa nội dung")
  - **Dẫn tới block**: `QR code`
  - → **Lưu** [15:02–15:46].
- Giảng viên: khi đó **sale dưới cơ sở nhắn `demo_v2` trên thiết bị khách**, rồi nhập lại thông tin tương tự để cho qua bước follow [18:15–18:44] (ASR: "để mua V2" = `demo_v2`).

### 6.7 Demo thực tế trên điện thoại [15:53–18:51] (frame 021–027)
- Màn hình điện thoại chia sẻ trực tiếp [15:55–16:06]. Quét QR → Messenger mở, bấm **Bắt đầu** → bot hỏi **"SĐT của bạn là gì?"** → khách nhập SĐT (demo dùng số test, không chép) → bot hỏi **"Số tiền"** → nhập `5000000` (giảng viên nói "5 triệu"; ⚠ frame 021 đang gõ `500000`, frame 022–023 hiện `5000000`) → bot trả **"Cập xong trên hệ thống"** [16:19–16:56] (frame 021–023).
- Giảng viên: chỉ cần nhập thông tin rất đơn giản; nhập xong hệ thống **lưu lại**; quét lại thì vẫn lưu được [16:44–17:19].
- Trường hợp quét QR không chạy: gõ `demo_v2` vào page → trigger "Demo v2" khớp → bot chạy lại luồng hỏi SĐT/Số tiền (frame 024–027) [17:34–18:51].

## 7. So sánh 2 cách và lời chốt [18:44–21:20] (frame 028–033)

- Tóm lại 2 cách [18:51–19:21]: (1) cho khách thanh toán ≥ 10.000 để kích hoạt hành vi mua → gửi bill vào tin nhắn; (2) khi khách đến cơ sở thì **nhân viên cơ sở** kích hoạt hành vi trên dataset và page, cần dùng thiết bị của khách.
- Giảng viên đánh giá cách (1) **hay hơn** vì ảnh hưởng giai đoạn đầu chạy ads và số liệu lên nhanh; cách (2) dùng để **tối ưu hoá lại** việc chạy ở từng lần [19:56–20:25].
- Kinh nghiệm (theo giảng viên): đã làm việc với 4–5 đơn vị, cách chạy "bên nào cũng giống nhau"; **dữ liệu dataset đúng quan trọng hơn cách set ads**; trước đó các bên đều gặp tình trạng dữ liệu đẩy lên sai; trong ~**1 tháng** khi dữ liệu chuẩn thì quảng cáo "đúng tẹp", hiệu quả hơn khá nhiều [20:26–20:57].
- Lời chốt: 2 tool này khắc phục tình trạng hiện tại; áp dụng thêm việc đẩy **dữ liệu mua hàng thực tế trong tin nhắn** hoặc **chốt từ data trong chuyển đổi lên thẳng dataset** [20:57–21:15]. Kết: "Chúc mọi người áp dụng thành công" [21:20].

## 8. Đối chiếu tài liệu chính thức Meta (chuẩn)

| Điểm trong bài | Tài liệu chính thức Meta | Kết luận |
|---|---|---|
| Đẩy Purchase lên dataset qua Mess bằng `psid`/`page_psid`, dataset gắn với page | CAPI for Business Messaging: lấy `page_id` + token, `POST /{PAGE_ID}/dataset` (nếu page đã có `dataset_id` thì trả về id đó), lấy **PSID**, rồi `POST /{DATASET_ID}/events` với `event_name`, `event_time`, `action_source: business_messaging`, `messaging_channel: messenger`, `user_data.page_id` + `page_scoped_user_id`, `custom_data.currency/value` | **Khớp** về cơ chế (page ↔ dataset, PSID, Purchase kèm value + currency VND như thẻ Messenger CAPI trên Smax) |
| TUT 1: gửi bill vào Messenger → gọi là "hành vi mua hàng", Facebook "nhận diện" lượt mua | Meta chỉ nhận **sự kiện bạn gửi qua CAPI** (`Purchase` v.v.); tài liệu Business Messaging không mô tả việc Messenger tự suy ra Purchase từ ảnh bill hay hộp "Xác nhận giao dịch" | ⚠ **Không xác minh được** phần "Facebook tự nhận diện". Hộp xác nhận hiện trên màn hình là có thật; còn Purchase vào dataset là do **bước gửi CAPI** (từ tool/bot) [INFERENCE] |
| Ngành chốt lâu: đẩy Purchase sớm (~30 phút) sau đặt cọc 10.000 | `event_time` là **thời điểm sự kiện thực sự xảy ra** (không phải lúc gửi), chỉ được **tối đa 7 ngày trước** khi gửi; `action_source` phải đúng nơi chuyển đổi (`chat` = qua ứng dụng nhắn tin/SMS/online messaging; `physical_store` = trực tiếp; `phone_call`…) | **Khớp + lưu ý**: đặt cọc qua chat → gửi đúng thời điểm đặt cọc. [INFERENCE] Purchase "đã đặt cọc 10.000" chưa phải doanh thu toàn bộ; value nên phản ánh số tiền thực thu để tránh lệch số liệu |
| TUT 2: mỗi lần khách đến cơ sở gửi lại Purchase | Offline events: đơn/giao dịch tại cửa hàng gửi với `action_source = physical_store`, khớp bằng thông tin khách (hash email/SĐT…), hợp với Omni/tối ưu theo offline; Business Messaging: sự kiện chỉ nên đại diện tương tác **trong thread** | ⚠ **Lệch một phần**: đến cơ sở là sự kiện offline → Meta khuyến nghị `physical_store` + khớp customer info; gửi qua `business_messaging` (PSID) vẫn khớp được người dùng nhưng `action_source` không phản ánh đúng nơi xảy ra [INFERENCE: Meta không cấm cụ thể trong tài liệu đã đọc nhưng yêu cầu `action_source` đúng] |
| `phone` → `psid`/`page_psid` để tra ngược khách | PSID là mã định danh user ↔ page, lấy từ **Messages webhook**; khớp bằng SĐT là customer info **phải hash SHA-256** (`ph`) | **Khớp một phần**: `psid` đến từ webhook, không "tra ra từ SĐT" trực tiếp mà phải **lưu mapping** SĐT ↔ PSID khi khách nhắn (đúng tinh thần bot Smax lưu thuộc tính `phone_dk` theo hội thoại) [INFERENCE] |
| Sale nhập lại → gửi đúp nhưng "không quan trọng lắm" | Dedup: chỉ dedup tự động giữa **browser↔server** (`event_id` + tên sự kiện, hoặc `external_id`/`fbp`); **không dedup** khi chỉ dùng server (2 sự kiện server liên tiếp giống nhau đều giữ lại) | ⚠ **Lệch**: gửi đúp chỉ-server **không được loại** → Purchase bị đếm 2 lần, giá trị/ROAS sai (số liệu "Mua hàng" mà giảng viên yêu cầu "đúng 100%" ở Bài 21). Nên dedup phía tool (khoá theo PSID + ngày + lần) [INFERENCE] |
| Chạy theo lượt mua hàng, không theo ROAS | Meta Help — performance goals: tối ưu theo sự kiện chuyển đổi (số lượng Purchase) và theo **giá trị** (value optimization) là hai mục tiêu khác nhau | **Khớp**: chọn mục tiêu **số lượt mua** là lựa chọn hợp lệ; Meta cho tối ưu theo giá trị riêng |
| Kết quả hiện nhanh trên Trình quản lý quảng cáo | Attribution mặc định **7-day click, 1-day view**; click-through chỉ tính sự kiện trong 1/7 ngày sau click | ⚠ **Bổ sung**: đẩy sớm (TUT 1) giúp sự kiện nằm **trong** cửa sổ 7 ngày; đơn chốt/làm sau 7 ngày kể từ click dễ không được quy cho quảng cáo |
| Ngành chốt lâu (giảng viên không nhắc) | Conversion Leads / CRM integration: tối ưu theo giai đoạn CRM, giai đoạn xảy ra trong **28 ngày**, tỉ lệ ~1%–40%, upload ít nhất 1 lần/ngày (luồng lead ads/form) | **Bổ sung**: giải pháp chính thức của Meta cho luồng form; không áp dụng cho Mess |

Nguồn (đã truy cập, HTTP 200): [Meta — Conversions API for Business Messaging](https://developers.facebook.com/documentation/ads-commerce/conversions-api/business-messaging); [Meta — Server event parameters (`event_time`, `action_source`)](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event); [Meta — Offline events (`physical_store`)](https://developers.facebook.com/documentation/ads-commerce/conversions-api/offline-events); [Meta — Handling duplicate Pixel and CAPI events](https://developers.facebook.com/documentation/ads-commerce/conversions-api/deduplicate-pixel-and-server-events); [Meta — Customer information parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/customer-information-parameters); [Meta — Conversion Leads Integration FAQ](https://developers.facebook.com/documentation/ads-commerce/conversions-api/conversion-leads-integration/faq); [Meta Help — About attribution models and settings](https://www.facebook.com/business/help/460276478298895).
Chưa mở lại trong lượt này: trang Meta Help về performance goals (`/business/help/785425122495194`) — dòng đối chiếu tương ứng dựa trên Bài 21 [INFERENCE].

## 9. Nội dung xác nhận hoặc bổ sung từ màn hình

- Chỉ có trên màn hình: toàn bộ sơ đồ Lark (TUT 1/TUT 2, `phone → psid / page_psid`, QR → Mess page → Bot nhập lần điều trị → Điền thông tin), mọi cấu hình Smax.ai (Group Name, block, User Input, thuộc tính `phone_dk` / `money`, Messenger CAPI: Purchase / VND / product / `{money}`, trigger `Demo v2` chứa `demo_v2`, dẫn tới block `QR code`), hộp Messenger "Xác nhận giao dịch" và thẻ "Đã xác nhận khoản thanh toán".
- Đã **lược bỏ** (placeholder): tên page `<page>` trên Smax và Messenger, ID page/dataset/BM trong URL, Reflink `m.me/<page_id>…` và nội dung QR, tên tài khoản (`<tài khoản>`), SĐT test, thông tin người trong ảnh bill/giao dịch `<tên khách>`, số tài khoản, tên/avatar học viên trong bảng dataset.
- Không có token/access token trên màn hình.
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua; ảnh cuối (frame 033) chỉ còn sơ đồ Lark phóng 80%.

## 10. Điểm đã xác minh / cần xem lại

- ASR: "Yêu đái"/"ưu đãi" = ưu đãi; "pin/bim/bill" = bill; "tết/pet/phép" = page; "mét" = Mess/Messenger; "Cd" = chuyển đổi; "data xét/data set" = dataset; "test ID" = `psid`/`page_psid` ⚠ (theo ngữ cảnh frame 004–006); "MET ID" = Meta ID (cách gọi của giảng viên); "RAT" = ROAS; "Google Follow/work follow" = workflow; "SMAX AI" = Smax.ai; "để mua V2" = `demo_v2`; "cà phê/CAPI" = Messenger CAPI; "bm" = BM; "ghét" = get; "cập xong trên hệ thống" = "Cập nhật xong trên hệ thống" (ASR) nhưng chữ trên màn hình ghi `Cập xong trên hệ thống`.
- ⚠ [03:42–04:06] ASR rối ở câu "nhìn xem là lượt mua hàng… không chạy theo RAT"; hiểu là chạy tối ưu theo số lượt mua, không theo ROAS/doanh thu.
- ⚠ [08:09–08:21] giảng viên nói "quét một cái máy…", hiểu là quét mã **QR** (frame 007).
- ⚠ [16:33] số tiền demo: lời nói "5 triệu", frame 021 gõ `500000`, frame 022–023 hiển thị `5000000`.
- ⚠ [13:41–14:06] đoạn "kết nối với BM / mặc định có sẵn" nghe không rõ.
- Số liệu "~30 phút", "~80% chính xác", "1 tháng", "4–5 bên" là kinh nghiệm/ví dụ của giảng viên, chưa kiểm chứng.
- Cần xem lại: cơ chế "Facebook nhận diện lượt mua khi gửi bill" (mục 8) — không có trong tài liệu Meta.
