# Bài 44 — DMT: Hướng dẫn setup template Google Sheet

> Nguồn: `videos/Bài 44 DMT – Hướng dẫn setup template Google Sheet.mp4` (04:13). Transcript: `transcripts/bai-44.md`. Ảnh màn hình: `frames/bai-44/` (8 khung hình: sơ đồ tư duy, Google Sheet "Facebook Ads to Sheet Share", Meta for Developers → API Tiếp thị → Công cụ).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** đối chiếu với trợ giúp **Google Sheets** (tạo bản sao) và tài liệu **Meta Marketing API** (Ad Account); lời giảng ghi rõ là của giảng viên.
> Liên quan: [Bài 42](bai-42-gioi-thieu-ve-keo-du-lieu-facebook-ads-ve-google-sheet.md) (giới thiệu, danh sách trường), [Bài 43](bai-43-huong-dan-lay-token-facebook-voi-api-tiep-thi.md) (lấy token).

## 1. Tóm tắt

- Mở link phía trên video → file mẫu Google Sheet **"Facebook Ads to Sheet Share"** → **Tệp → Tạo bản sao** về tài khoản Google của mình [00:03–00:40].
- **Tài khoản Google sở hữu bản sao** phải là tài khoản sẽ kết nối với workflow n8n ở bài sau [00:40–01:02].
- File có 4 tab: **Cấu hình**, **Campaign**, **Adset**, **Ad** — phân cấp chiến dịch → nhóm quảng cáo → quảng cáo [01:02–02:29].
- Tab **Cấu hình**: điền **ID_TKQC** + **Token_TKQC** (token lấy ở Bài 43), bật **sync = on** cho từng dòng [02:29–03:57].

```mermaid
flowchart LR
  L["Link trên video"] --> F["File mẫu 'Facebook Ads to Sheet Share'"]
  F -->|"Tệp → Tạo bản sao"| C["Bản sao trên Google cá nhân"]
  C --> CH["Tab Cấu hình: ID_TKQC, Token_TKQC, sync = on"]
  T["Token từ API Tiếp thị → Công cụ (Bài 43)"] --> CH
  CH -.->|"bài sau"| N8N["Workflow n8n kéo dữ liệu"]
  N8N --> TABS["Tab Campaign / Adset / Ad"]
```

## 2. Tạo bản sao [00:03–01:02] (frame 001–003)

- Bấm đường link ở trên video → mở file mẫu [00:09–00:22].
- **Tệp → Tạo bản sao** → hộp thoại **"Sao chép tài liệu"**: Tên ("Facebook Ads to Sheet Share - …"), **Thư mục**: Drive của tôi; tuỳ chọn "Chia sẻ với cùng người", "Sao chép nhận xét" → **Tạo một bản sao** [00:25–00:40].
- Chú ý: chọn đúng tài khoản Google; tài khoản đó sẽ dùng để kết nối với workflow ở phần sau [00:40–01:02].

## 3. Cấu trúc file [01:02–02:29] (frame 002, 004)

- Tab **Cấu hình** (hàng tiêu đề nguyên văn): `ID_TKQC | Token_TKQC | sync | status_token | name | id_bm | name_bm | status | status_name | disable_reason | status_disable_reason | currency | balance | payment_card | timezone`. Cột `sync` và `status_token` là ô chọn (dropdown).
- Tab **Campaign**: campaign name, campaign ID + các chỉ số cơ bản; theo giảng viên có dồn về comment, số lần mua hàng, hoàn tất đăng ký, tin nhắn… ⚠ (ASR "meta này") [01:10–01:21]. Muốn thêm trường khác sẽ hướng dẫn ở phần sau [01:21–01:25].
- Tab **Adset**: thêm adset ID, adset name (tên/ID nhóm quảng cáo) [01:46–01:58].
- Tab **Ad**: campaign name/ID, adset ID/name, **ad ID, ad name** [01:59–02:22].

## 4. Điền cấu hình [02:29–03:57] (frame 004–008)

1. **Token_TKQC**: lấy ở Meta for Developers → **API Tiếp thị → Công cụ** → tích `ads_management`, `ads_read`, `read_insights` → **Lấy mã** → copy, dán vào cột Token_TKQC (xem Bài 43) [02:33–03:13].
2. **ID_TKQC**: ID tài khoản quảng cáo trên nick đã tạo app; mọi TKQC nằm trên nick tạo app dev đều lấy được dữ liệu [03:17–03:36].
3. Nhiều TKQC trên cùng nick → mỗi TKQC một dòng, **cùng token**, điền ID khác (frame 008 có dòng mẫu "điền id thực vào đây") [03:38–03:52].
4. **sync**: bật **on** để chạy; cột `status_token` hiện "live" khi token còn hiệu lực ⚠ (đọc từ ô xanh trên frame 006–008) [03:52–03:57].
- Bài sau: import workflow để lấy dữ liệu vào Sheet [03:57–04:10].

## 5. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Tạo bản sao file mẫu | Google Docs Editors Help: "Mở tệp bạn muốn tạo bản sao. Trong trình đơn, hãy nhấp vào phần **Tệp** → **Tạo bản sao**" | **Khớp** |
| Điền ID tài khoản quảng cáo dạng số | Marketing API dùng endpoint `…/act_<ad_account_ID>/…` | **Bổ sung**: API cần tiền tố `act_`; template/workflow có thể tự ghép — chưa thấy trong video ⚠ |
| Cột status, disable_reason, currency, balance, timezone | Ad Account reference: `account_status`, `disable_reason`, `currency`, `balance`, `timezone_name` | **Khớp** (đã đối chiếu chi tiết ở Bài 42) |
| Lưu token trong cột Sheet | — | ⚠ Token là User access token của nick (Bài 43); ai có quyền xem file đều thấy token → không chia sẻ file, tắt "Chia sẻ với cùng người" khi sao chép [INFERENCE] |

Nguồn: [Google — Tạo, đặt tên hoặc sao chép tệp](https://support.google.com/docs/answer/49114?hl=vi); [Meta — Ad Account reference](https://developers.facebook.com/docs/marketing-api/reference/ad-account).

## 6. Nội dung xác nhận hoặc bổ sung từ màn hình

- Tên file, tên tab, hàng tiêu đề tab Cấu hình, giá trị dropdown chỉ có trên màn hình.
- Banner Meta for Developers (frame 005, 007): "Updates to Platform Terms and Developer Policies are coming February 3, 2025."
- **Không chép:** access token (hiện đầy đủ ở frame 005/007, một phần ở cột Token_TKQC frame 006/008), ID tài khoản quảng cáo (frame 008), ID ứng dụng.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 7. Điểm đã xác minh / cần xem lại

- ASR: "gục Follow/cuộc follow" = workflow; "clon" = clone; "Asset" = Adset; "app đẹp/app đép" = app dev; "nick viên/nick peer" ⚠ = nick via; "ON và LINE" ⚠ (có thể là "online"); "giá ra đây" = dán vào đây; "hoàn toàn đăng ký" = hoàn tất đăng ký.
- ⚠ Danh sách cột của tab Campaign/Adset/Ad không hiển thị rõ trong video (chỉ thấy tab Cấu hình).
- ⚠ Ý nghĩa giá trị `status_token` (live/die) chưa được giải thích.
