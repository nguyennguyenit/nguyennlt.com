# Bài 31 — STTTv4: Kéo đơn hàng từ QLBH về database trung gian

> Nguồn: `videos/Bài 31 STTTv4 – Kéo đơn hàng từ QLBH về database trung gian.mp4` (05:15). Transcript: `transcripts/bai-31.md`. Ảnh màn hình: `frames/bai-31/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của công cụ (n8n, NocoDB, Google Sheets, Nhanh.vn, POS Pancake, Smax, KiotViet), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Database trung gian NocoDB: [Bài 29](bai-29-dung-automation-nocode-ket-hop-voi-data-table.md), [Bài 30](bai-30-workflow-thuc-te-co-su-dung-data-table.md).

## 1. Tóm tắt

- Khi **trạng thái đơn hàng** trên phần mềm quản lý bán hàng (QLBH) thay đổi (mới, đã xác nhận, đang giao, thành công, thất bại…), dữ liệu được **đẩy ngay về database trung gian** [00:03–00:59].
- Database trung gian: **Google Sheet** hoặc bảng dạng NocoDB; khoá học dùng **NocoDB** (xem bài 29–30) [00:59–01:28].
- Theo giảng viên: không dùng Google Sheets vì **giới hạn đọc/ghi** khi đơn nhiều; n8n có sẵn **node NocoDB** [01:28–02:07].
- Các workflow sau (minigame, check thông tin đơn…) **lấy dữ liệu từ database trung gian**, không gọi thẳng QLBH — vì gọi liên tục một số hệ thống sẽ **khoá request 1–2 tiếng**, gây drop khi chạy campaign [02:07–03:21].
- Sẽ hướng dẫn cho **Nhanh.vn, POS Pancake (Poscake), Smax.app**; **KiotViet** để template riêng vì mỗi event chỉ cho **1 webhook** đăng ký [03:21–05:11].

## 2. Sơ đồ "Kéo dữ liệu từ quản lý bán hàng sang database trung gian" (frame 001–002, chép nguyên văn)

```mermaid
flowchart LR
  Q["QLBH"] -->|"auto sync"| D["Database trung gian"]
  D --> G["Google sheet"]
  D --> N["Nocodb"]
  W["Workflow"] -->|"lấy thông tin"| D
  D -->|"trả kết quả"| W
  W --> Q
  Q --> N1["Nhanh.vn"]
  Q --> N2["Poscake"]
  Q --> N3["Smax.app"]
  Q --> N4["Kiotviet"]
  N4 --> K["mỗi 1 event chỉ cho 1 webhook đăng ký nhận dữ liệu"]
```

## 3. Lời giảng

### 3.1. Vì sao cần database trung gian [00:03–01:00]
- Trạng thái đơn ví dụ: **mới, đã xác nhận, đang giao, thành công, thất bại** [00:14–00:43].
- Khi QLBH phát sinh đơn mới (vd đã xác nhận) hoặc **trạng thái thay đổi** → dữ liệu lập tức đẩy về database trung gian [00:45–00:59].

### 3.2. Chọn database [00:59–02:07]
- Có thể dùng **Google Sheet** hoặc bảng open-source như **NocoDB**; khoá học dùng NocoDB (bài 29, 30) [00:59–01:28].
- Lý do theo giảng viên: NocoDB tự host được hoặc dùng bản free trên trang chủ; **Google Sheets giới hạn đọc/ghi**, đơn nhiều gần như không đáp ứng; n8n có node NocoDB tiện kết nối [01:28–02:07].

### 3.3. Workflow lấy từ database trung gian, không lấy trực tiếp QLBH [02:07–03:21]
- Về sau build **minigame**, **check thông tin đơn hàng**… đều lấy dữ liệu trong database trung gian [02:07–02:44].
- Không lấy trực tiếp vì dữ liệu lớn mà **request liên tục**, một số hệ thống sẽ **pending/khoá request** khoảng **1–2 tiếng** mới mở → khi vận hành/chạy campaign dễ dừng giữa chừng, **drop** nhiều [02:44–03:21].

### 3.4. Các QLBH sẽ hướng dẫn [03:21–05:11]
- **Nhanh.vn**: trước giảng viên dùng, có kinh nghiệm lấy dữ liệu [03:27–03:41].
- **POS Pancake** ("podkick của ban kích") và **Smax.app**: giảng viên đã làm, biết cách lấy [03:41–03:54].
- Các phần mềm khác: đọc **document** của từng bên; theo giảng viên một số bên (⚠ "caravan", "xa cô") **không mở webhook** hoặc mở mất tiền, phải liên hệ họ mở quyền [03:54–04:21].
- **KiotViet**: giảng viên từng làm, nhưng "hơi củ chuối": **mỗi event chỉ cho 1 webhook** đăng ký nhận dữ liệu → để **template** riêng, cần đọc kỹ tài liệu [04:21–05:04].

## 4. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Google Sheets "giới hạn đọc/ghi", không đáp ứng khi đơn nhiều | Google Sheets API — Usage limits: **Read requests 300/phút/project, 60/phút/user/project; Write requests 300/phút/project, 60/phút/user/project** | **Khớp**: hạn mức theo phút thấp, dễ chạm khi đồng bộ nhiều đơn liên tục |
| Dùng NocoDB làm database trung gian, "free trên trang chủ" | NocoDB Pricing hiện hành: Free **1,000 records, 1,000 APIs/month** (xem [Bài 29 mục 6](bai-29-dung-automation-nocode-ket-hop-voi-data-table.md)) | Gói Free hiện không đủ cho đồng bộ đơn hàng; cần tự host hoặc gói trả phí, hoặc dùng **n8n Data tables** |
| KiotViet: mỗi event chỉ 1 webhook | KiotViet Public API có endpoint **Đăng ký Webhook** (`POST …/webhooks`, theo `Type` sự kiện) | ⚠ Chưa tìm được câu chính thức xác nhận giới hạn "1 webhook/event"; nhận định của giảng viên |
| Một số hệ thống khoá request 1–2 tiếng khi gọi liên tục | — | Nhận định chung của giảng viên; giới hạn cụ thể phụ thuộc từng QLBH (chưa đối chiếu) |

Nguồn: [Google Sheets API — Usage limits](https://developers.google.com/workspace/sheets/api/limits); [NocoDB — Pricing](https://nocodb.com/pricing); [KiotViet — Public API (Webhook)](https://www.kiotviet.vn/huong-dan-su-dung-kiotviet/fnb-ket-noi-api/public-api/).

## 5. Nội dung xác nhận hoặc bổ sung từ màn hình

- Sơ đồ Lark "Kéo dữ liệu từ quản lý bán hàng sang database trung gian" (mục 2) — chỉ có trên màn hình; nhánh Kiotviet và ghi chú "mỗi 1 event chỉ cho 1 webhook đăng ký nhận dữ liệu" được vẽ thêm ở cuối bài (frame 002).
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 6. Điểm đã xác minh / cần xem lại

- "GoSeed" [01:02] = Google Sheet; "NoCodeDB", "localdb" = **NocoDB**; "hot" = host.
- "podkick của ban kích" = **POS Pancake (Poscake)**; "em mắc hát" = **Smax.app**; "kiếp Việt", "kiếp về" = **KiotViet**.
- "webhub", "học đăng ký" = webhook; "tablet", "xe tem" = template.
- "lừa làm bên nhanh" [03:35] ⚠; "caravan", "xa cô" [04:10] ⚠ — tên phần mềm QLBH chưa rõ (có thể Haravan, Sapo).
