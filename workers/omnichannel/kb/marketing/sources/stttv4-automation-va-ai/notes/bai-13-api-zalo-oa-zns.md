# Bài 13 — STTTv4: API Zalo OA ZNS

> Nguồn: `videos/Bài 13 STTTv4 – API Zalo OA ZNS.mp4` (02:42). Transcript: `transcripts/bai-13.md`. Ảnh màn hình: `frames/bai-13/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của công cụ (n8n, Zalo OA/ZNS, Meta), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Lý do tự làm ZNS: [Bài 12](bai-12-gioi-thieu-zalo-oa-zns.md). Các API khác của khoá: [Bài 03](bai-03-cac-api-ai-danh-cho-stttv4.md).

## 1. Tóm tắt

- Mọi học viên STTTv4 có **API ZNS** riêng do giảng viên dựng [00:03–00:34].
- Gửi ZNS cần **access token của OA**; theo giảng viên token **hết hạn sau 24h** nên phải làm mới [00:34–00:49].
- Hệ thống API của giảng viên **tự refresh token** định kỳ, **lưu vào DB**; khi gửi ZNS chỉ cần gọi API **lấy token từ DB** rồi gửi → workflow gọn và ổn định hơn [00:49–01:27].
- Collection Postman **"API ZNS"** có 2 request: **Add + Update Token** và **Get Token**; tham số chính là **`order_id`** và **`appid`** [01:27–02:11].
- Chi tiết cách gửi ở các video sau; import file collection vào Postman để lưu [02:05–02:24].

## 2. Sơ đồ cơ chế token (frame 002, chép nguyên văn các ô)

```mermaid
flowchart LR
  A["Token OA để gửi ZNS"] --> B["Hết hạn sau 24h"]
  B --> C["DB"]
  C --> D["Token"]
  G["Gửi ZNS"] --> D
  D --> Z["ZNS"]
```

- Theo lời giảng: API tự **refresh** token khi hết hạn → lưu **DB**; bước **Gửi ZNS** gọi API lấy **Token** từ DB rồi gửi **ZNS** [00:49–01:19].

## 3. Collection "API ZNS" trong Postman [01:27–02:24] (frame 001, 003)

Sidebar Postman: API Messenger Dataset, API - AI STTTv4, API xem bói STTTv4, **API ZNS** (Add + Update Token, Get Token), SmaxApp-CRM Public, Zoom Dataset 7/9. Cả hai request đều `POST`, body `form-data`, tới webhook n8n của giảng viên.

| Key | Add + Update Token | Get Token | Ghi chú (màn hình / lời giảng) |
|---|---|---|---|
| order_id | ✔ | ✔ | mã đơn hàng khoá học (giá trị demo, không chép) |
| tracking_id | ✔ | ✔ | — |
| event | `add_token` hoặc `update_token` | `get_token` | Description: "add_token hoặc update_token" |
| appid | ✔ | ✔ | App ID của ứng dụng Zalo |
| secret_key | ✔ | (bỏ tích) | — |
| access_token | ✔ | (bỏ tích) | — |
| refresh_token | ✔ | (bỏ tích) | — |

- **Add + Update Token**: thêm mới; **update token** khi token bị lỗi hoặc có vấn đề — điền thông số phù hợp rồi gửi được tiếp [01:34–01:52].
- **Get Token**: chỉ cần **`order_id`** và **`appid`** để lấy access token ra gửi [01:52–02:05].
- Giảng viên sẽ tạo file collection để học viên **import vào Postman** lưu lại [02:14–02:24].

## 4. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| "Token OA hết hạn sau 24h" | Zalo Business Solutions — Gửi tin qua API: **"Access Token có hiệu lực 25 giờ. Khi hết hạn, Quý khách dùng Refresh Token (hiệu lực 3 tháng) để tạo lại Access Token mới."** | Thực tế **25 giờ**; làm mới mỗi 24h như giảng viên là an toàn (làm trước khi hết hạn). Refresh token hết hạn sau **3 tháng** — hệ thống phải làm mới liên tục, để quá 3 tháng thì phải lấy token lại từ đầu |
| Gửi `secret_key`, `access_token`, `refresh_token` của OA vào API (webhook n8n) của giảng viên để lưu DB | Zalo: Access Token là mã để ứng dụng gọi Zalo OA OpenAPI (OA, ZNS…) thay cho OA | [INFERENCE] Bên giữ refresh token + secret key có thể tự lấy token và gửi tin thay OA của bạn. Chỉ dùng khi tin bên vận hành API; muốn tự chủ thì tự lưu token (Bài 12 nói tự kết nối trực tiếp) |

Nguồn: [Zalo Business Solutions — Gửi tin qua API](https://zalo.solutions/business-message/guidelines/gui-api); [Zalo For Developers — Xác thực và ủy quyền cho Ứng dụng (Official Account)](https://developers.zalo.me/docs/official-account/bat-dau/xac-thuc-va-uy-quyen-cho-ung-dung-new).

## 5. Nội dung xác nhận hoặc bổ sung từ màn hình

- Collection "API ZNS" và bảng tham số (mục 3), sơ đồ Lark "Token OA để gửi ZNS → Hết hạn sau 24h → DB → Token → ZNS" (mục 2) — chỉ có trên màn hình.
- **Không chép:** URL webhook n8n, `order_id`, `appid`, `secret_key`, `access_token`, `refresh_token` hiện trên Postman.
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 6. Điểm đã xác minh / cần xem lại

- "ZS" = ZNS; "túc cần", "gần kỳ ven" [01:34–01:46] = token (update token) ⚠.
- "work follow" = workflow; "password" [02:21] = Postman.
- "s hoặc là các lấy túc cần đó ép cái túc này" [01:34] ⚠ — câu rối; màn hình là "Add + Update Token", "Get Token".
