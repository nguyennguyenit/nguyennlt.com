# Bài 04 — STTTv4: Mindset sử dụng API xem bói (đảm bảo có đầu tiên tại Việt Nam)

> Nguồn: `videos/Bài 04 STTTv4 – Mindset sử dụng API xem bói (đảm bảo có đầu tiên tại Việt Nam).mp4` (05:21). Transcript: `transcripts/bai-04.md`. Ảnh màn hình: `frames/bai-04/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của công cụ (n8n, Zalo OA/ZNS, Meta) hoặc quy định pháp luật, **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> API xem bói được demo ở [Bài 03 mục 4.5](bai-03-cac-api-ai-danh-cho-stttv4.md).

## 1. Tóm tắt

- Giải thích vì sao khoá automation lại có **API xem bói**: dùng làm **minigame chỉ dành cho khách đã mua hàng trên sàn** [00:03–01:27].
- Khách nhập **mã đơn hàng trên sàn** → hệ thống **kiểm tra trên phần mềm quản lý bán hàng (QLBH)** → có đơn thì cho xem bói, không có thì không cho vào [01:27–02:46].
- Lợi ích theo giảng viên: tạo **giá trị vô hình** ("chỉ dành cho tao") và hợp với khách **trẻ, phụ nữ, nội trợ** [02:46–03:22].
- Chuỗi xem: **Thần số học → Tuổi hợp mệnh → Tuổi vợ chồng → Sim số đẹp** → **thu được số điện thoại** của khách (và có thể của vợ/chồng) [03:22–04:46].
- Sau đó cập nhật số điện thoại vào **mã đơn hàng** trên QLBH và **đẩy lên quản lý quảng cáo** [04:46–05:02].
- Giảng viên nói đây là quy trình **khép kín**, khách "gần như không biết đã được đưa vào luồng"; giảng viên đã làm thực tế [05:05–05:18].

## 2. Sơ đồ trên bảng Lark (frame 002–005, tên ô chép nguyên văn)

```mermaid
flowchart LR
  A["KH mua hàng trên sàn"] --> B["Nhận hàng"]
  B --> C{"Tham gia xem bói"}
  C -.-> N["Chương trình này chỉ dành cho kh đã mua hàng của shop"]
  C --> D["Khách hàng nhập mã đơn hàng trên sàn"]
  Q["QLBH"] --> E{"Kiểm tra"}
  D --> E
  E -->|"no"| F["Không cho vào"]
  F -.-> N
  E -->|"yes"| G["Cho khách hàng xem bói"]
  G --> H["Thần số học"]
  H --> I["Tuổi hợp mệnh"]
  I --> J["tuổi vợ chồng"]
  J --> K["sim số đẹp"]
  K --> L["Thu được SĐT của khách hàng"]
  L -->|"cập nhật ngược"| D
  D -->|"cập nhật SĐT theo mã đơn"| Q
```

- Trên bảng (frame 005): mũi tên từ "Thu được SĐT của khách hàng" quay về "Khách hàng nhập mã đơn hàng trên sàn", và từ ô đó lên **QLBH** — giảng viên vẽ thêm lúc giải thích bước cập nhật ngược [04:46–05:02].

## 3. Diễn giải lời giảng [00:03–05:18]

### 3.1. Vì sao có API xem bói [00:03–00:29]
- Câu hỏi giảng viên đặt ra: khoá về digital, quảng cáo, automation, workflow — sao lại có "ông" xem bói; bài này đưa **mindset** ứng dụng, "ứng dụng được thì cực kỳ hay" [00:03–00:29].
- Màn hình đầu: collection **"API xem bói STTTv4"** trong Postman — "Đây là hệ thống API dành riêng cho học viên tham gia khóa học STTTv4." (Created on **28 Jun 2024**) (frame 001).

### 3.2. Chương trình chỉ dành cho khách đã mua [00:29–02:46]
- Khách **mua trên sàn** → **nhận hàng** → trong **hộp giao hàng** để thông tin chương trình xem bói, ghi rõ **"chương trình này chỉ dành cho khách hàng đã mua hàng của shop"** [00:29–01:27].
- Tham gia thì yêu cầu **nhập mã đơn hàng trên sàn** để xác minh [01:27–01:50].
- Hệ thống **kiểm tra** với dữ liệu trên **quản lý bán hàng**: đơn tồn tại (**yes**) → cho xem bói; không tồn tại (**no**) → không cho vào, vì chương trình chỉ dành cho khách đã mua; "không phải khách hàng đã mua thì xin vui lòng lượn" [01:50–02:46].

### 3.3. Vì sao hiệu quả (theo giảng viên) [02:46–03:22]
- Tạo **giá trị vô hình**: khách có cảm giác "cái này chỉ dành cho tao thôi, chứ không phải dành cho đại trà" [02:46–03:00].
- Đối tượng hay quan tâm xem bói: **độ tuổi trẻ, trẻ em, phụ nữ, nội trợ**; nam giới có nhưng tỷ lệ thấp hơn nhiều [03:00–03:22].

### 3.4. Chuỗi xem và thu số điện thoại [03:22–04:35]
- Flow: **Thần số học** → **Tuổi hợp mệnh** → (giảng viên cố gắng thêm) **xem tuổi vợ chồng** → **Sim số đẹp** (dạng sim hợp với tuổi của khách) [03:22–04:00].
- Khách đi dần từng bước, không biết đã vào **phễu lấy số điện thoại**; xem xong thì mình **thu được số điện thoại** [04:00–04:13].
- Thu số để làm gì: thuộc **mindset về sau** [04:18–04:23].
- Khách "gần như không biết là đã được đưa vào một luồng" [04:25–04:35].

### 3.5. Sau khi có số điện thoại [04:35–05:18]
- Ở bước sim, khách thường xem **sim của mình hoặc của vợ/chồng** [04:35–04:46].
- Có danh sách thì **check qua Zalo** hoặc thông tin khác, rồi **cập nhật ngược** số điện thoại vào **mã đơn hàng**, và **đẩy mã đơn hàng đó lên quản lý quảng cáo** [04:46–05:02].
- "Quy trình build khép kín, khách hàng gần như không biết là mình đã được đưa vào" — mindset "cực kỳ đơn giản", giảng viên **đã làm** [05:05–05:18].

## 4. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Thu số điện thoại khi khách "gần như không biết đã được đưa vào luồng"; dùng tiếp cho quảng cáo | **Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15** (hiệu lực **01/01/2026**): chủ thể dữ liệu có quyền **được biết về hoạt động xử lý** và **đồng ý/không đồng ý**; nghiêm cấm **xử lý dữ liệu cá nhân trái quy định**; phạt hành chính tối đa **3 tỷ đồng** với tổ chức (hành vi vi phạm khác) | Cách làm "khách không biết" **trái nguyên tắc được biết và đồng ý**. Muốn dùng số điện thoại cho chăm sóc/quảng cáo phải **thông báo mục đích và lấy đồng ý** ngay tại form xem bói |
| Thu **số điện thoại của vợ/chồng** khi họ xem sim cho người thân | Cùng luật: người được xem sim là **chủ thể dữ liệu khác**, chưa đồng ý | Không dùng số của người thân cho marketing khi chưa có đồng ý của chính họ |
| Đẩy số điện thoại + mã đơn lên **quản lý quảng cáo** (Meta) | Meta: tệp **Customer File Custom Audience** yêu cầu chấp nhận **Custom Audiences Terms of Service**; sự kiện qua Conversions API phải có `event_time` ≤ 7 ngày | Hợp chuẩn chỉ khi có quyền dùng dữ liệu (đồng ý ở trên). Đơn cũ hơn 7 ngày dùng làm **tệp khách hàng**, không gửi thành sự kiện (xem [Bài 40](bai-40-day-data-cu-len-dataset-co-template-cho-moi-nguoi-hoc-cho-de-hieu.md), [Bài 49](bai-49-update-tools-broadcasts-data-chuyen-doi-cu-bang-google-sheet.md)) |
| "Đảm bảo có đầu tiên tại Việt Nam" (tên bài) | — | Nhận định của giảng viên, không có nguồn để kiểm chứng |

Nguồn: [Bộ Công an — Luật Bảo vệ dữ liệu cá nhân chính thức có hiệu lực từ 01/01/2026](https://bocongan.gov.vn/chinh-sach-phap-luat/bai-viet/luat-bao-ve-du-lieu-ca-nhan-chinh-thuc-co-hieu-luc-thi-hanh-tu-ngay-01-01-2026-1767186124); [Meta — Customer File Custom Audiences (Terms of Service)](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/custom-audiences); [Meta — Server event parameters (`event_time`)](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event).

> ⚠ Chưa đối chiếu chính sách của các sàn TMĐT về việc dùng mã đơn/thông tin người mua ngoài sàn — cần kiểm tra điều khoản của sàn cụ thể đang bán.

## 5. Nội dung xác nhận hoặc bổ sung từ màn hình

- Postman collection "API xem bói STTTv4" (frame 001).
- Toàn bộ sơ đồ là bảng **Lark Docs** "STTTv4 - Lark Docs" giảng viên vẽ dần trong lúc nói; các ô và nhãn yes/no (mục 2) chỉ có trên màn hình.
- Webcam giảng viên góc trên phải.
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 6. Điểm đã xác minh / cần xem lại

- "máy mát" [00:29] ⚠ — có thể là "mindmap"/"mô hình"; màn hình là bảng flow Lark.
- "xe bói", "đặt tật cho xe bói" = xem bói, đặt tên/ô "xem bói" ⚠.
- "bốc mà giao hàng" [01:04] = hộp giao hàng; "thách hàng" = khách hàng.
- "nâu" = no; "tuổi học mạnh" = tuổi hợp mệnh; "em của follow" = cái flow.
- "đưa vào chồng" [05:09] = đưa vào luồng.
- ⚠ [00:51–01:00] "mục đích là người ta sẽ tham bỏ cho mình" — câu bị cắt, không rõ.
