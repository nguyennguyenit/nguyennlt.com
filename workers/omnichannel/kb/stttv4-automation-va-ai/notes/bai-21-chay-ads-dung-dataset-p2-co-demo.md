# Bài 21 — STTTv4: Chạy ads dùng dataset P2 (có demo)

> Nguồn: `videos/Bài 21 STTTv4 – Chạy ads dùng dataset P2 (có demo).mp4` (12:45). Transcript: `transcripts/bai-21.md`. Ảnh màn hình: `frames/bai-21/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của công cụ (n8n, Zalo OA/ZNS, Meta), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Phần 1: [Bài 20 — Sử dụng dataset cho chạy ads P1](bai-20-su-dung-dataset-cho-chay-ads-p1.md). Dataset/CAPI: [Bài 17](bai-17-dataset-va-capi.md), [Bài 18](bai-18-co-che-dac-diem-cua-dataset.md), [Bài 19](bai-19-worfklow-su-dung-dataset-sao-cho-hieu-qua.md).

## 1. Tóm tắt

- Hai kiểu chạy chính: **quảng cáo chuyển đổi** và **quảng cáo tin nhắn** (chạy iOS app thì liên hệ riêng giảng viên) [00:03–00:41].
- **Chuyển đổi**: nhóm quảng cáo chọn vị trí **Trang web**, mục tiêu **Tối đa hoá số lượt chuyển đổi**, **Pixel** = dataset (pixel đã nối thành dataset), sự kiện **Mua hàng**; thêm **thông số URL (UTM)** để tracking [00:43–02:53].
- **Tin nhắn**, 3 trường hợp: page **không nối dataset** (không dùng được), **thuần dataset** (chọn tối ưu **lượt mua hàng trong tin nhắn**), **sync chéo dataset** (thêm sự kiện với `action_source` website/chat) [02:53–06:16].
- **Demo sync chéo**: lên đơn trong Messenger → bot gửi "Chi tiết đơn hàng" → khách mở **landing xác nhận đơn** (gắn **nhiều pixel/dataset**) → bấm **Xác nhận** → vừa có **Purchase** từ tin nhắn, vừa có hành vi trên web (**hoàn tất đăng ký + purchase**) [06:16–09:05].
- Bật **Theo dõi → Sự kiện trên trang web** trong quảng cáo tin nhắn và chọn **dataset tổng** để đo [09:05–10:04]. Chi tiết dựng ở phần **Automation No Code** [10:04–10:13; 12:18–12:22].
- Theo giảng viên: dùng cách này 2021–2022, đến 2023 doanh nghiệp giảng viên chuyển sang **"cổng xác nhận ngầm"/ID thiết bị** [11:41–12:13].

## 2. Sơ đồ trên Lark (frame 001, 010, 015; chép nguyên văn các ô)

```mermaid
flowchart LR
  CD["Quảng cáo chuyển đổi"] --> DS["Dataset"]
  TN["Quảng cáo tin nhắn"] --> K["Không nối dataset"]
  TN --> T["Thuần dataset"]
  TN --> S["Sync chéo dataset"]
  T --> L["lượt mua hàng trong tin nhắn"]
  S --> T
  S --> A["actione_source là website/chat"]
```

Sơ đồ phễu (frame 008): **Ads → Hiển thị (1.000 người) → Nhu cầu (100 người nhắn tin) → Mua hàng (10 người mua hàng) → CS/sale → Lên đơn → QLBH → Dataset → Ads**; nhãn "tối ưu hóa lượt mua hàng". Sơ đồ dataset tổng (frame 009, 017): nguồn **Fanpage Fb, TikTok Shop, Shopee / Fb cá nhân, Zalo cá nhân, Email / SMS / Store Offline, Đại lý / CTV Offline, Đại lý / CTV Online** → **Dataset 1…n, Dataset 4** → **Dataset tổng (quy về một mối)** → Fanpage Fb mới (xem Bài 19).

## 3. Quảng cáo chuyển đổi dùng dataset [00:43–02:53] (frame 002–007)

1. Trình quản lý quảng cáo → **Tạo** → chiến dịch **Doanh số** → thiết lập **thủ công** [00:52–01:12].
2. Nhóm quảng cáo — **Lượt chuyển đổi**: Vị trí chuyển đổi **Trang web** ("Tăng doanh số và lượt chuyển đổi trên trang web của bạn"); Mục tiêu hiệu quả **Tối đa hóa số lượt chuyển đổi**; **Pixel**: dataset của page; **Sự kiện chuyển đổi**: **Mua hàng** (danh sách Active events có CikiButton, Hoàn tất đăng ký, Lượt bắt đầu thanh toán, Mua hàng — gắn nhãn "API Chuyển đổi", ScrollDepth_25/50/75/100_percent) [01:12–01:56].
3. Theo giảng viên: ô vẫn ghi "Pixel" nhưng pixel đã được **nối thành dataset**, nên gọi là dataset [01:20–01:49].
4. Quảng cáo — **Theo dõi**: Sự kiện trên trang web (dataset), Sự kiện offline; **Thông số URL** → **Tạo thông số URL** (frame 007):

| Trường | Giá trị |
|---|---|
| Nguồn chiến dịch | `{{campaign.id}}` |
| Phương tiện chiến dịch | `{{ad.id}}` |
| Tên chiến dịch | `{{adset.id}}` |
| Nội dung chiến dịch | `{{site_source_name}}` |

Xem trước: `utm_source={{campaign.id}}&utm_medium={{ad.id}}&utm_campaign={{adset.id}}&utm_content={{site_source_name}}`

- Theo giảng viên: chuyển đổi trên landing, mỗi lần chạy có thông số này thì truyền được ID về để **tracking** [02:01–02:53].

## 4. Quảng cáo tin nhắn dùng dataset [02:53–06:16]

### 4.1. Page chưa nối dataset [03:04–03:29]
- Page **chưa nối dataset** thì **không hoạt động**; liên hệ đơn vị phần mềm đang dùng (quản lý tin nhắn, quản lý bán hàng, chatbot) để họ nối [03:04–03:29].

### 4.2. Thuần dataset [03:29–04:31]
- Chọn mục tiêu **tối đa hoá lượt mua hàng trong tin nhắn**; page đã nối dataset thì dùng luôn, **không chọn được dataset** trong quảng cáo [03:31–04:41].

### 4.3. Sync chéo dataset [04:36–06:16] (frame 011–013)
- "Sync chéo" ở **`action_source`**: thường dùng **website** (hoặc chat) [05:00–05:26].
- Trong quảng cáo tin nhắn, **bật Theo dõi → Sự kiện trên trang web** và chọn dataset muốn sync [05:54–06:08].

## 5. Demo sync chéo [06:16–09:05] (frame 012–022)

```mermaid
flowchart LR
  A["Sale lên đơn trong Messenger"] --> B["Bot gửi xác nhận + nút Chi tiết đơn hàng"]
  B -->|"đẩy Purchase (business_messaging)"| D1["Dataset của page"]
  B --> C["Khách mở landing Thông tin đơn hàng"]
  C -->|"landing gắn nhiều pixel/dataset"| D2["Các dataset khác"]
  C --> E["Khách bấm Xác nhận"]
  E -->|"Hoàn tất đăng ký + Purchase trên web"| D2
  E --> F["Messenger: đơn đã được xác nhận"]
```

- Tin Messenger (frame 013–014): "Anh ơi, Shop đã lên đơn cho anh ạ. / Dưới đây là thông tin đơn hàng 42726*** của anh ạ. / Anh kiểm tra thông tin nhận hàng xem chính xác chưa và xác nhận lại giúp shop nhé." + nút **"👉 Chi tiết đơn hàng"** [06:29–07:08].
- Theo giảng viên: đến bước lên đơn, ở trường hợp **thuần dataset** đã đẩy **một lượt mua** lên rồi [07:02–07:19].
- Khách bấm nút → mở landing **"Thông tin đơn hàng"** (mã đơn, họ tên, SĐT, email, địa chỉ, sản phẩm, số tiền đã/cần thanh toán, trạng thái) → **Xác nhận** → trang **"Xác nhận thành công"** ("Bạn vui lòng kiểm tra tin nhắn trên page nhé") → Messenger nhận "Đơn hàng: 42726*** với số tiền: … đã được xác nhận. Thời gian dự kiến giao hàng từ 3-5 ngày…" kèm nút **Hotline hỗ trợ / Email hỗ trợ** [07:19–08:56].
- Landing gắn **nhiều pixel khác nhau**; "dataset chứa pixel nên gọi là dataset" → landing gắn **nhiều dataset** để vừa có **sự kiện mua trong mess** vừa có **sự kiện `action_source` web** [07:41–08:11].
- Bấm xác nhận "khác gì điền form" → giảng viên đẩy cùng lúc **hoàn tất đăng ký** và **purchase** [08:50–09:05].

## 6. Đo và nhận định [09:05–12:45] (frame 023–027)

- Quảng cáo tin nhắn → **Theo dõi → Sự kiện trên trang web** → chọn **dataset tổng** muốn dồn về [09:23–09:57].
- **UTM/source** cũng truyền lên được; phần bot/automation hướng dẫn ở **Automation No Code** [09:57–10:13].
- Theo giảng viên: chạy nhiều page (vài chục) thì dồn hết về **một dataset tổng**, nhiều đơn thì **1–2 tuần** thấy hiệu quả; cơ chế này **"clone" hành vi người dùng trên web** như chạy chuyển đổi, nên vừa chạy quảng cáo mess vừa có tín hiệu chuyển đổi [10:38–11:41].
- Dùng từ 2021–2022; 2023 doanh nghiệp giảng viên chuyển sang **cổng xác nhận ngầm** dùng **ID thiết bị** (giới hạn nhiều, không phải ai cũng làm được); cơ chế này "hiện vẫn rất ok" [11:41–12:15].

## 7. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Quảng cáo tin nhắn tối ưu **lượt mua trong tin nhắn**, page phải nối dataset | Meta — Conversions API for Business Messaging (FAQ): CAPI cho phép **tối ưu mua hàng** với quảng cáo **click to Messenger và click to WhatsApp**, **chưa có cho Instagram**; mỗi page chỉ link **một dataset** | **Khớp**; lưu ý không áp dụng cho click-to-Instagram |
| Bấm "Xác nhận" trên landing → đẩy **Hoàn tất đăng ký + Purchase** web, trong khi đơn đã có **Purchase** từ tin nhắn | Meta: `action_source` phải đúng nơi chuyển đổi xảy ra; `Purchase` = hoàn tất mua; loại trùng chỉ hoạt động khi cùng sự kiện gửi tới dataset với **`event_id`** giống nhau (Pixel + CAPI) | Một đơn bị khai thành **nhiều Purchase** (chat + web, nhiều dataset) → **đếm trùng** doanh số/chuyển đổi. [INFERENCE] Sự kiện ở dataset khác hoặc `action_source` khác không được Meta loại trùng với Purchase trong chat. Hợp chuẩn hơn: Purchase chỉ một lần ở nơi chốt đơn (`business_messaging`); bước xác nhận trên web dùng sự kiện khác (vd `CompleteRegistration`/sự kiện tùy chỉnh), không gửi `Purchase` lần 2 |
| Landing gắn **pixel/dataset của nhiều page/doanh nghiệp** để "sync chéo" | Meta: chỉ gửi dữ liệu doanh nghiệp **có quyền chia sẻ** (Business Tools Terms; xem Bài 17–19) | Chỉ hợp lệ khi các dataset thuộc/được doanh nghiệp cho phép |
| Thông số URL `{{campaign.id}}`, `{{ad.id}}`, `{{adset.id}}`, `{{site_source_name}}` | — | Tham số động có sẵn trong giao diện Meta (màn hình); chưa đối chiếu tài liệu |
| Landing hiển thị họ tên, SĐT, email, địa chỉ khách khi mở link | Luật BVDLCN 91/2025/QH15: phải bảo vệ dữ liệu cá nhân, cấm làm lộ | [INFERENCE] Link xác nhận đơn cần khó đoán/có hạn, tránh lộ thông tin khách cho người khác |

Nguồn: [Meta — Conversions API for Business Messaging](https://developers.facebook.com/documentation/ads-commerce/conversions-api/business-messaging); [Meta — Server event parameters (`action_source`)](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event); [Meta — Deduplicate Pixel and Server Events](https://developers.facebook.com/documentation/ads-commerce/conversions-api/deduplicate-pixel-and-server-events); [Bộ Công an — Luật Bảo vệ dữ liệu cá nhân](https://bocongan.gov.vn/chinh-sach-phap-luat/bai-viet/luat-bao-ve-du-lieu-ca-nhan-chinh-thuc-co-hieu-luc-thi-hanh-tu-ngay-01-01-2026-1767186124).

## 8. Nội dung xác nhận hoặc bổ sung từ màn hình

- Sơ đồ Lark (mục 2), form nhóm quảng cáo và Theo dõi, popup Tạo thông số URL, tin Messenger và landing "Thông tin đơn hàng" trên điện thoại — chỉ có trên màn hình.
- **Không chép:** ID tài khoản quảng cáo, ID dataset/pixel, tên/SĐT/email/địa chỉ khách trên landing, tên bạn bè trong danh bạ Messenger, domain landing.
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 9. Điểm đã xác minh / cần xem lại

- "ISO app" = iOS app; "nạp" [01:06] = (thiết lập) ⚠; "đánh số" = Doanh số.
- "data xét", "đa xét", "ra xem" = dataset; "tết" = page; "mét", "net" = mess.
- "chắc kinh" = tracking; "bộ đoàn hoạt động", "tên hoạt động" [02:07–02:33] = thông số URL (UTM) ⚠.
- "xinh chéo", "sinh cháu", "sinh vé", "sinh tổng" = sync chéo / sync về dataset tổng.
- "suốt quét action suốt", "sửa thuật" = `action_source` ⚠.
- "Ampere" [11:29] = landing page ⚠; "AdMess" = quảng cáo tin nhắn; "automation log code" = Automation No Code.
- Trên sơ đồ ghi "actione_source" (sai chính tả, giữ nguyên).
