# Bài 33 — STTTv4: Đăng ký webhook để lấy dữ liệu trên nhanh.vn

> Nguồn: `videos/Bài 33 STTTv4 – Đăng ký webhook để lấy dữ liệu trên nhanh.vn.mp4` (09:23). Transcript: `transcripts/bai-33.md`. Ảnh màn hình: `frames/bai-33/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức (Nhanh.vn Open API, n8n), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Bối cảnh: [Bài 31](bai-31-keo-don-hang-tu-qlbh-ve-database-trung-gian.md) (database trung gian); logic ghi/cập nhật đơn: [Bài 32](bai-32-lay-du-lieu-tu-poscake-luu-ve-database-trung-gian.md).

## 1. Tóm tắt

- Nhanh.vn "lằng nhằng" hơn Poscake vì phải **đăng ký app dev** trên Open API; bài này không có template, chỉ hướng dẫn **kết nối để nhận dữ liệu** [00:03–00:46], [08:02–08:18].
- **B1 — Tạo app** (open.nhanh.vn → Danh sách app → Thêm mới): Tên app, Redirect URL, **Bật webhooks**, Webhooks callback URL = **Test URL** của Webhook n8n, Webhooks verify token = đuôi path webhook, chọn sự kiện **Thêm/Sửa/Xóa đơn hàng** [00:46–02:37].
- Lưu chỉ thành công khi n8n đang **Listen for test event**; Nhanh bắn sự kiện `webhooksEnabled` kèm `registeredEvents` 201 `orderAdd`, 202 `orderUpdate`, 203 `orderDelete` [02:09–02:37].
- **B2 — Lấy accessCode**: mở link `nhanh.vn/oauth?version=2.0&appId=…&returnLink=…`, chọn doanh nghiệp, tick quyền **Order**, Đồng ý → lưu accessCode [02:39–04:14].
- **B3 — Đổi accessToken**: HTTP Request **POST** `https://open.nhanh.vn/api/oauth/access_token` với `version`, `appId`, `accessCode`, `secretKey` → nhận `accessToken`, `expiredDateTime`, `businessId`; pin/lưu lại [04:14–06:27].
- **B4 — Chạy thật**: bật Active workflow, sửa app thay callback URL bằng **Production URL** (và verify token) → Lưu [06:27–07:01]. Phần ghi DB làm như bài Poscake [07:01–08:18].

## 2. Luồng kết nối

```mermaid
flowchart TD
  A["open.nhanh.vn: Thêm mới app"] -->|"Webhooks callback URL = Test URL n8n"| B["n8n Webhook (Listen for test event)"]
  A -->|"Lưu"| E["Nhanh bắn event webhooksEnabled (registeredEvents)"]
  E --> B
  C["nhanh.vn/oauth?version=2.0&appId&returnLink"] -->|"chọn doanh nghiệp + quyền Order, Đồng ý"| D["returnLink?accessCode=..."]
  D --> F["n8n HTTP Request POST /api/oauth/access_token"]
  F -->|"accessToken, expiredDateTime, businessId"| G["Pin / lưu token"]
  B -.->|"chạy thật: đổi sang Production URL, Active"| H["Đơn mới/sửa/xóa → workflow ghi database trung gian (như Bài 32)"]
```

## 3. B1 — Tạo app và bật webhooks [00:03–02:37] (frame 003–008)

- Vào trang **API documentation / Danh sách app** của Nhanh.vn (open.nhanh.vn), đăng nhập, chọn doanh nghiệp; nút **+ Thêm mới** [00:03–00:52] (frame 003).
- Form **Thêm mới app** (frame 004, 007), chép nguyên văn nhãn:
  - `Tên App *` — ví dụ `STTTv4`
  - `Trạng thái *` — `Đang hoạt động`
  - `Redirect URL *` — "Mỗi redirect url 1 dòng"; giảng viên dán link website của mình [01:32–01:47]
  - `Bật webhooks`
  - `Webhooks callback URL` — dán **Test URL** của node Webhook n8n (POST) [01:10–01:25]. Theo giảng viên: "làm gì thì làm trước khi chạy thật thì lấy link test để setup" [01:14–01:20].
  - `Webhooks verify token` — giảng viên copy **phần đuôi (path)** của link webhook dán vào [01:28–01:32]
  - `Chọn các sự kiện muốn nhận webhooks`: Thêm sản phẩm, Sửa sản phẩm, Xóa sản phẩm, Cập nhật tồn kho, **Thêm đơn hàng**, **Sửa đơn hàng**, **Xóa đơn hàng** — bài tick 3 sự kiện đơn hàng [01:47–02:09].
- Bấm **Lưu** khi n8n chưa nghe → lỗi đỏ: `Webhooks callback URL is not working (http response code: 404)` (frame 007). Bật **Listen for test event** rồi Lưu lại → thành công [02:09–02:18].
- Dữ liệu n8n nhận (frame 008): header `user-agent: Nhanh.vn Open API v2.0`; body:

```
event: webhooksEnabled
webhooksVerifyToken: <token>
data
  registeredEvents
    201: orderAdd
    202: orderUpdate
    203: orderDelete
```

  Theo giảng viên: app được đăng ký nhận khi có **đơn mới**, **đơn được update**, **đơn bị xóa** [02:18–02:37].

## 4. B2 — Lấy access code [02:39–04:14] (frame 009–013)

- Đọc doc mục **Lấy access token → Lấy access code** (frame 009–010). Link mẫu trên doc lúc quay:

```
https://nhanh.vn/oauth?version=API_VERSION&appId=YOUR_APPID&returnLink=YOUR_RETURN_LINK
```

  Ghi chú trên doc: "returnLink phải là 1 tên miền chạy https và nằm trong danh sách Redirect URL của ứng dụng."
- Thay `version=2.0`, `appId` = App ID vừa tạo, `returnLink` = Redirect URL đã khai [03:08–03:39].
- Mở link → chọn doanh nghiệp → màn **"STTTv4 được phép thao tác với các quyền"** (frame 013): nhóm Product, **Order** (Danh sách đơn hàng, Thêm đơn hàng, Cập nhật đơn hàng, Gửi khiếu nại đơn hàng, Danh sách lịch sử đơn hàng), Bill, Customer, Store. Chỉ tick nhóm Order → **Đồng ý** [03:39–04:05].
- Trình duyệt về returnLink kèm **accessCode** — "lưu cái access code này vào, đừng tắt nó đi" [04:05–04:14].

## 5. B3 — Đổi access token bằng HTTP Request [04:14–06:27] (frame 014–019)

- Theo giảng viên: có **access token** thì API/webhook mới hoạt động [04:16–04:26].
- Node **HTTP Request** (frame 015, 017):
  - Method **POST**; URL `https://open.nhanh.vn/api/oauth/access_token`; Authentication None
  - **Send Query Parameters** bật, Using Fields Below: `version` = `2.0`, `appId` = App ID, `accessCode` = mã vừa lấy, `secretKey` = **Secret key** trong trang chi tiết app (frame 016) [04:33–05:36]
- Test step → output (frame 017): `code: 1` (thành công), `accessToken`, `expiredDateTime`, `businessId`, `depotIds` [05:43–05:54]. Theo giảng viên hạn token "được 15" ⚠ — màn hình cho `expiredDateTime` khoảng **1 năm** sau ngày quay.
- **Pin** output, đổi tên node thành `accessToken` để về sau copy lại token [06:01–06:21] (frame 018–019).

## 6. B4 — Chạy thật [06:27–07:01], [08:18–09:03] (frame 020–024)

- Bật **Active** workflow; vào trang app → **Sửa** → dán **Production URL** vào Webhooks callback URL, copy lại đuôi vào verify token → **Lưu** [06:27–07:01] (frame 020, 022).
- Tạo đơn trên Nhanh → dữ liệu bắn về ngay; xử lý giống bài Poscake: đơn **mới** → ghi mới; **khác mới** → kiểm tra đơn đã có trong database trung gian chưa, chưa có thì thêm, có thì cập nhật [07:07–07:58].
- Muốn test lại: đổi callback về **Test URL**, bật "Listen for test event" mỗi lần tạo đơn test; "**webhooks verify token** phải lưu đúng" [08:23–09:03].

## 7. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Dùng Open API **v2.0** (`version=2.0`, header `Nhanh.vn Open API v2.0`) | Nhanh API docs: **v3.0 ra mắt 31-08-2025**; "**Phiên bản 2.0 sẽ ngừng hỗ trợ sau ngày 30-11-2026**"; docs chuyển sang `developers.nhanh.group` từ 23/09/2026 | **Lệch thời điểm** — làm mới nên dùng **v3.0**; app v2 cần nâng cấp trước 30-11-2026 |
| Đổi token: POST `https://open.nhanh.vn/api/oauth/access_token` (version, appId, accessCode, secretKey) | v2: POST `https://pos.open.nhanh.vn/api/oauth/access_token` với cùng 4 param; v3: POST `https://pos.open.nhanh.vn/v3.0/app/getaccesstoken?appId=…` body JSON `accessCode`, `secretKey` | Tham số **khớp**; tên miền hiện tại là `pos.open.nhanh.vn`, v3 khác endpoint |
| Lưu access code, "đừng tắt" | `accessCode` **chỉ có hạn 10 phút**, hết hạn ngay sau khi lấy accessToken thành công | Bổ sung: phải đổi token trong 10 phút |
| Hạn token "được 15" ⚠ | `accessToken` **có hạn 1 năm**; **chưa hỗ trợ refresh token** — cần cơ chế nhắc cấp quyền lại khi gần hết hạn. v3: mỗi appId+businessId chỉ 1 token, tạo token mới thì token cũ còn hiệu lực **15 phút** | Màn hình (≈1 năm) **khớp** doc; "15" có thể là 15 phút của v3 hoặc ASR ⚠ |
| Link oauth có `version=` | Bản docs hiện tại: `https://nhanh.vn/oauth?appId=…&returnLink=…`; returnLink **https** và nằm trong Redirect URL | Khớp phần returnLink |
| Doanh nghiệp chọn quyền khi cấp | Quyền token tương ứng quyền của tài khoản cấp; doanh nghiệp phải bật **Cài đặt Open API → "Cho phép kết nối Open API"** (tài khoản Giám đốc) | Bổ sung bước bật Open API (không có trong video) |
| Webhooks verify token = đuôi path webhook | Verify token do bạn tự đặt, **16–128 ký tự**, gồm số và chữ; v2 gửi trong **body** (`webhooksVerifyToken`), v3 gửi qua header **Authorization** | Khớp (path UUID đủ dài); nên **kiểm tra token** trong workflow để chặn request giả |
| Lưu lỗi 404 khi n8n chưa nghe; bật listen thì được | Callback URL bắt buộc **https, hỗ trợ POST, trả HTTP 200**; Nhanh gửi `webhooksEnabled` để kiểm tra URL | **Khớp** |
| Sự kiện 201/202/203 orderAdd/Update/Delete | Webhook đơn hàng: `orderAdd`, `orderUpdate`, `orderDelete` (delete chứa mảng orderId); app phải có **quyền lấy danh sách đơn hàng** | **Khớp** |
| — | Phản hồi chậm hoặc HTTP ≠ 200 → Nhanh **bắn lại tối đa 3 lần** | Bổ sung: Webhook n8n để Respond **Immediately** là phù hợp |
| Test URL rồi đổi Production URL + Active | n8n Webhook: Test URL chỉ nhận khi đang nghe; production webhook đăng ký khi **publish** workflow, dữ liệu xem ở tab Executions | **Khớp** (bản n8n mới gọi Publish) |

Nguồn: [Nhanh API — Giới thiệu](https://apidocs.nhanh.vn/); [Nhanh API — Khởi tạo app](https://apidocs.nhanh.vn/app); [Nhanh API v3 — Webhooks](https://apidocs.nhanh.vn/v3/webhooks/webhooks); [Nhanh API v3 — Webhook đơn hàng](https://apidocs.nhanh.vn/v3/webhooks/order); [n8n Docs — Webhook node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook).

## 8. Nội dung xác nhận hoặc bổ sung từ màn hình

- Form app, thông báo lỗi 404, payload `webhooksEnabled`, màn chọn quyền, cấu hình HTTP Request và output token — chỉ có trên màn hình (mục 3–5).
- Trang chi tiết app (frame 016): Thông tin (App name, Status, App ID, Secret key, Redirect URL) và Webhooks (status "Đang bật", verify token, callback URL, Webhooks event).
- **Không chép:** App ID, Secret key, accessToken (hiện rõ trên frame 017–018), businessId, URL webhook n8n/verify token, email, domain redirect cá nhân, tên doanh nghiệp.
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 9. Điểm đã xác minh / cần xem lại

- "webhub", "webhack" = webhook; "vai túc cần"/"readytoken" = verify token; "redirect Google" = Redirect URL; "hát ai đi" = appId; "l"/"return" = returnLink; "hát sách tôi cần"/"asset tôi cần" = access token; "các sách cốt" = accessCode; "scripty"/"click kia" = secretKey; "vơ" = version; "bit" = business (doanh nghiệp); "pod" = node; "product" = Production URL.
- ⚠ [00:42] "nó sẽ không có tem nếp" = không có template (khớp [08:02–08:18]).
- ⚠ [05:54] "hạn… được 15" — xem mục 7.
- ⚠ [07:27] "liên quan đến phân tích" — có lẽ "Poscake".
