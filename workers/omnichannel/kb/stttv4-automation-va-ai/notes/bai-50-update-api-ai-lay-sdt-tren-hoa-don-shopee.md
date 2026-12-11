# Bài 50 — STTTv4: Update – API AI lấy SĐT trên hóa đơn Shopee

> Nguồn: `videos/Bài 50 STTTv4 – Update – API AI lấy SĐT trên hóa đơn Shopee.mp4` (07:50). Transcript: `transcripts/bai-50.md`. Ảnh màn hình: `frames/bai-50/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức (Smax Bot-Auto: Messenger User Input, JsonAPI; Luật Bảo vệ dữ liệu cá nhân), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: bộ API AI của khoá [Bài 3](bai-03-cac-api-ai-danh-cho-stttv4.md); phễu thu SĐT khách mua trên sàn [Bài 36](bai-36-lay-du-lieu-tren-database-trung-gian-va-tac-dung-cua-no-trong-automation.md), [Bài 37](bai-37-huong-dan-tu-a-z-lay-case-thu-thong-tin-khach-hang-tren-san-tmdt.md).

## 1. Tóm tắt

- API AI **"Mã đơn hàng trong hóa đơn"** của khoá được update: đọc ảnh chụp đơn Shopee và trả cả **số điện thoại** (cùng mã đơn, tiền, thời gian, địa chỉ) [00:03–00:43], [01:42–02:02].
- Ý tưởng: trang "Thông tin đơn hàng" trên Shopee của người mua có **địa chỉ nhận hàng + SĐT**; làm chương trình để khách **chụp màn hình đơn đã mua** gửi shop, AI tự đọc ra SĐT [00:34–01:26].
- Demo Smax: block **"Check shopee"** → **Messenger User Input** (Xác thực `Picture`, lưu `{{image}}`) → **JsonAPI** POST ảnh sang API → **Ánh xạ phản hồi** `phone` → `{{phone-shopee}}` → Text hiện SĐT [02:24–07:24].
- Theo giảng viên: "dùng mưu hèn kế bẩn gì đấy" để khách gửi ảnh — tuỳ idea mỗi người [00:45–01:11], [07:24–07:35].
- ⚠ Pháp lý: thu SĐT từ ảnh đơn hàng cần khách **được biết mục đích và đồng ý** (Luật 91/2025/QH15); không nên "lừa" khách gửi.

## 2. Sơ đồ

```mermaid
flowchart LR
  K["Khách chụp màn Thông tin đơn hàng Shopee"] -->|"gửi ảnh qua Messenger"| UI["Smax: Messenger User Input (Picture, lưu image)"]
  UI --> J["JsonAPI POST: order_id, tracking_id, image"]
  J --> API["API AI đọc hóa đơn (khoá STTTv4)"]
  API -->|"JSON: orderCode, money, timeOrder, phone, address..."| M["Ánh xạ phản hồi: phone → phone-shopee"]
  M --> T["Text: số điện thoại của bạn {{phone-shopee}}"]
```

## 3. Test API bằng Postman [00:03–02:24] (frame 001–006)

- Shopee → **Lịch sử mua hàng** → mở một đơn → màn **"Thông tin đơn hàng"**: Thông tin vận chuyển, **Địa chỉ nhận hàng** (tên, SĐT, địa chỉ), sản phẩm, Thành tiền [00:03–00:43] (frame 002–003, 006).
- Postman collection **API - AI STTTv4** gồm: `Đọc chữ trong ảnh`, `Vấn đề quan tâm trong đoạn h…`, **`Mã đơn hàng trong hóa đơn`**, `Mã sản phẩm trong ảnh` (frame 004).
- Request **Mã đơn hàng trong hóa đơn**: `POST` tới webhook API của khoá (URL ẩn), Body `form-data`:

| Key | Description (trên màn hình) |
|---|---|
| `order_id` | mã đơn hàng khi đăng ký khóa học STTTv4 trên Noti Education |
| `tracking_id` | tracking_id |
| `image` | url (link ảnh) |

- Kết quả (frame 004; giá trị cá nhân thay placeholder), `200 OK`, ~4,67 s:

```json
{
  "status": 0,
  "message": "Success",
  "orderCode": "<mã>",
  "money": "117000",
  "timeOrder": "13-10-2024 12:02",
  "phone": "+84<số>",
  "shipping_code": "<mã vận đơn>",
  "address": "<địa chỉ>",
  "tracking_id": "123456",
  "copyright": "giapducthang.com - noti.education - course stttv4"
}
```

  [INFERENCE] Trên màn hình `orderCode` và `shipping_code` cùng một giá trị dạng mã vận đơn SPX — nên kiểm tra lại trường mã đơn trước khi dùng để đối soát.

## 4. Dựng block Smax "Check shopee" [02:24–06:24] (frame 007–014)

1. Smax **Bot-Auto → Thư viện block → Tạo block mới**: Tên `Check shopee`, Nền tảng `Facebook`, Trong nhóm `Shopee` [02:32–02:48] (frame 007–008).
2. Thẻ **Messenger User Input** (frame 009–010):
   - Tin nhắn tới người dùng: `Bạn gửi lòng gửi ảnh hóa đơn ở phần đơn hàng trên shopee giúp mình` (nguyên văn trên màn hình)
   - Xác thực: `Picture`; Lặp lại: `2`; Lưu câu trả lời tới thuộc tính: `image` (tạo mới) [03:24–03:47]
   - Trả lời nếu Không giống Picture: `Bạn vui lòng gửi ảnh cho chúng tôi` [03:53–03:58]
   - Thoát tập lệnh "User input" nếu người dùng không trả lời: `1 Hour` [03:47–03:53]
   - Cảnh báo trên màn hình: "Những thẻ nằm phía dưới thẻ Messenger User Input sẽ không chạy đến khi khách hàng trả lời toàn bộ câu hỏi hoặc hết thời gian thoát tập lệnh User Input"
3. Thẻ **JsonAPI**: `POST` tới webhook API (URL ẩn); Body PARAMS: `order_id` (mã đơn đăng ký khoá), `tracking_id` (tuỳ chọn), `image` = `{{image}}` [04:10–04:56] (frame 011).
4. Tạo block test (nhân đôi), thay `{{image}}` bằng link ảnh test → **Chạy thử API**: ~45 giây ra kết quả (Response Status `200`, body như mục 3) [04:56–05:29] (frame 012).
5. **Ánh xạ phản hồi**: Đường dẫn JSON `phone` → Lưu vào thuộc tính `phone-shopee` (tạo mới) [05:29–05:50] (frame 012–013). Trên màn hình có cảnh báo "Thẻ JsonAPI đã được thay đổi! Vui lòng lưu lại phiên bản chỉnh sửa mới này!".
6. Áp dụng ánh xạ cho JsonAPI chính, tắt/xoá block test; thêm thẻ **Text** xuất "số điện thoại của bạn" + `{{phone-shopee}}` [05:50–06:24].

## 5. Test thực tế [06:24–07:24] (frame 014–015)

- Mở block bằng **Reflink** m.me/QR của page (Select page → Reflink, Scan QR Code) → bot nhắn "vui lòng gửi hóa đơn" → gửi ảnh chụp đơn Shopee → đợi một chút → bot trả số điện thoại [06:34–07:24].
- Theo giảng viên: "công cụ có sẵn rất là mạnh", việc còn lại là idea để khách để lại thông tin [07:24–07:35].

## 6. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| User Input xác thực `Picture`, lặp lại 2, trả lời nếu không giống, thời gian thoát | Smax "Messenger User Input": Validation gồm None/Text/Number/Phone/Email/**Picture**…; sai thì hỏi lại theo "Lặp lại", quá số lần thì bỏ qua câu hỏi; thẻ phía dưới không chạy đến khi khách trả lời hết hoặc hết thời gian | **Khớp** |
| JsonAPI POST PARAMS, ánh xạ JSON path → thuộc tính | Smax "JsonAPI": GET/POST/PUT/DELETE; Body PARAMS = multipart/form-data; lưu response vào thuộc tính theo JSON path | **Khớp** |
| "Mưu hèn kế bẩn" để khách gửi ảnh có SĐT | Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15 (hiệu lực 01/01/2026): chủ thể dữ liệu có quyền **được biết** về xử lý và **đồng ý/không đồng ý**; cấm xử lý dữ liệu cá nhân trái quy định | **Lệch về pháp lý**: phải nói rõ mục đích dùng SĐT khi xin ảnh; ảnh còn chứa địa chỉ — chỉ lưu trường cần thiết |
| Dùng link ảnh `scontent…fbcdn.net` làm input test | — | [INFERENCE] Link CDN của Facebook có tham số hết hạn; khi chạy thật nên truyền link ảnh khách vừa gửi (`{{image}}`) ngay lúc nhận |

Nguồn: [Smax — Messenger User Input](https://tailieu.smax.ai/bot-auto/the-chuc-nang/facebook-messenger/messenger-user-input); [Smax — JsonAPI](https://tailieu.smax.ai/bot-auto/the-chuc-nang/the-nang-cao/jsonapi); [Bộ Công an — Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15](https://bocongan.gov.vn/chinh-sach-phap-luat/bai-viet/luat-bao-ve-du-lieu-ca-nhan-chinh-thuc-co-hieu-luc-thi-hanh-tu-ngay-01-01-2026-1767186124).

## 7. Nội dung xác nhận hoặc bổ sung từ màn hình

- Postman collection, response JSON, cấu hình block Smax (User Input, JsonAPI, Ánh xạ phản hồi), Reflink/QR — chỉ có trên màn hình.
- **Không chép:** URL webhook API của khoá, link ảnh fbcdn, số điện thoại, họ tên, địa chỉ, mã đơn/mã vận đơn thật, link m.me/QR của page, tên workspace.
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 8. Điểm đã xác minh / cần xem lại

- "mưu hèn kỹ bản/kế bẩn" = mưu hèn kế bẩn; "work follow"/"mô follow"/"mục Follow" = workflow; "con bót/con boss" = bot; "blog" = block; "mát xanh hai input" = Messenger User Input; "di sần" = JsonAPI; "ống/đồng API" = JsonAPI; "hay đi lên hàng" = ID đơn hàng; "email/imed" = image; "ánh sạc phản hồi" = ánh xạ phản hồi; "thẻ tích" = thẻ Text; "applet" ⚠ = API.
- ⚠ Thời gian chạy: Postman ~4,67 s nhưng giảng viên nói thử trong Smax "tầm 45 giây" [05:19–05:29].
- ⚠ Câu hỏi User Input trên màn hình có lỗi chính tả "Bạn gửi lòng gửi…" (giữ nguyên văn).
