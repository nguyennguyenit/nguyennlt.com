# Bài 16 — STTTv4: Mẹo lên tag 3 nhanh nhất để gửi các CTKM với ZNS

> Nguồn: `videos/Bài 16 STTTv4 – Mẹo lên tag 3 nhanh nhất để gửi các CTKM với ZNS.mp4` (10:41). Transcript: `transcripts/bai-16.md`. Ảnh màn hình: `frames/bai-16/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của công cụ (n8n, Zalo OA/ZNS, Meta), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Tiếp nối [Bài 15](bai-15-xin-template-zns.md) (xin template, quy hoạch ZNS đơn hàng / chăm sóc sau mua / upsale).

## 1. Tóm tắt

- Muốn xin template **chương trình khuyến mãi (Hậu mãi, cấp độ/tag 3)** thì OA phải được phép gửi **cấp độ 3**; xem ở **Báo cáo → Chất lượng gửi ZNS** [00:03–01:49].
- Trên màn hình (09/2024): OA ở **hạn mức 5.000** chỉ gửi được **Cấp độ 1-2**; OA ở **20.000** gửi được **Cấp độ 1-2-3** [01:05–01:49].
- Cơ chế tăng hạn mức (trên màn hình): trong **7 ngày gần nhất**, **tổng số ZNS đã gửi gấp đôi hạn mức hiện tại** và **chất lượng gửi ở mức Tốt** [01:57–02:18].
- "Mẹo" của giảng viên (tự gọi là "mưu hèn kế bẩn"): gửi **mỗi đơn 4 tin** đơn hàng, **cố tình gửi đôi** tin xác nhận đơn, và gửi **"thông báo cập nhật/nâng cấp hệ thống"** cho tệp khách cũ, chia đều trong 7 ngày để đủ số lượng lên hạn mức [04:07–09:05].
- **Đối chiếu Zalo hiện hành:** OA mới **mặc định ở mốc 20.000 và đã được gửi cả tag Hậu mãi**; gửi tin trùng/thông báo giả làm tăng **báo xấu** → bị **hạ hạn mức, khoá mẫu** — mẹo này **không cần thiết và rủi ro** (mục 6).

## 2. Sơ đồ (dựng lại từ lời giảng và màn hình)

```mermaid
flowchart LR
  A["Hạn mức 5.000: Cấp độ 1-2"] -->|"7 ngày gửi ≥ 2 x 5.000 và chất lượng Tốt"| B["Hạn mức 10.000"]
  B -->|"7 ngày gửi ≥ 2 x 10.000"| C["Hạn mức 20.000: Cấp độ 1-2-3"]
  C --> D["Xin được template Hậu mãi (CTKM, flash sale)"]
```

Thang hạn mức trên màn hình: **500 · 2.000 · 5.000 · 10.000 · 20.000 · 50.000 · 100.000 · 500.000 · Không giới hạn** (frame 003).

## 3. Báo cáo chất lượng gửi ZNS [00:16–03:50] (frame 002–012)

- Vào **ZNS → Báo cáo → Chất lượng gửi ZNS** → chọn OA → **Báo cáo chất lượng gửi ZNS** [00:16–00:37].
- Màn hình (chép nguyên văn):
  - **Hạn mức gửi ZNS** — mốc hiện tại "Hạn mức hiện tại".
  - "▲ Tăng hạn mức gửi ZNS lên mức tiếp theo nếu đạt được các yêu cầu sau trong 7 ngày gần nhất:" — *Chưa đạt* "Tổng số ZNS đã gửi gấp đôi hạn mức gửi hiện tại"; *Chưa đạt* "Chất lượng gửi ZNS ở mức Tốt".
  - "Sau khi thay đổi hạn mức, hạn mức mới sẽ được giữ nguyên trong tối thiểu 7 ngày. Tuy nhiên, hạn mức có thể giảm ngay nếu lượng báo xấu cao từ phía người dùng."
  - **Nội dung ZNS có thể gửi**: Cấp độ 1 Giao dịch · Cấp độ 2 Chăm sóc khách hàng · Cấp độ 3 Hậu mãi.
  - **Chất lượng tổng quát**: Tổng số ZNS đã gửi 7 ngày gần nhất; Chất lượng gửi ZNS 7 ngày gần nhất (Tốt / Trung bình / Kém).
- OA demo ở **20.000** → "Cấp độ 1-2-3"; OA khác ở **5.000** → "Cấp độ 1-2", tooltip: "Doanh nghiệp được gửi 5.000 ZNS/ngày. Tại mức này, doanh nghiệp **chưa được phép gửi ZNS cấp độ 3**" (frame 008) [01:21–01:59].
- Theo giảng viên: mặc định khi bắt đầu là **5.000**; phải lên **20.000** mới gửi được hậu mãi [01:05–01:49].
- Tính nhẩm: lên 10.000 cần ~10.000 tin/7 ngày ≈ **1.430 tin/ngày**; lên tiếp trong 14 ngày cần ~30.000 tin ≈ **2.000+ tin/ngày** [02:18–03:05]. ⚠ Lời giảng [02:18–02:24] nói "lên 10.000 thì gửi ít nhất 10.000 tin" — theo điều kiện trên màn hình, từ mốc 5.000 cần **2 × 5.000 = 10.000** tin.
- Ví dụ template Hậu mãi đã duyệt: **"FLASHSALE THÁNG 6"** — ZNS tuỳ chỉnh, 200 đ/ZNS, mục đích **Hậu mãi**, Ztime 7200, nội dung "FLASHSALE GIẢM ĐẾN 20% DÀNH RIÊNG CHO BẠN!!!" kèm biến `<name>`, `<product_name>`, `<orderid>`, `<timeorder>` (frame 012) [03:23–03:50].

## 4. "Mẹo" lên cấp 3 nhanh (theo giảng viên) [03:50–09:05] (frame 013–022)

### 4.1. Tận dụng ZNS đơn hàng [04:07–05:05]
- Vì thế mới bảo xin **nhiều template đơn hàng** (Bài 15): mỗi đơn gửi **4 tin** — xác nhận lên đơn, xác nhận gửi hàng, thông báo đã nhận hàng, đánh giá dịch vụ [04:07–04:34].
- Ví dụ: 40 đơn/ngày × 7 ngày = 280 đơn × 4 = **1.120 tin** (giảng viên đọc "1.200") (frame 014) [04:35–05:05].

### 4.2. Ít đơn: cố tình gửi đôi [05:09–06:04]
- Trên bảng ghi: "**Ít đơn nhưng vẫn muốn lên cấp 3**" (frame 016).
- Giảng viên: "mưu hèn kế bẩn" — khi khách lên đơn, **chủ động làm lỗi gửi 2 tin xác nhận** ("đắp bồ"/double) → số tin ×2 (1.120 × 2 = **2.240**, frame 017) [05:29–06:04].

### 4.3. Khách cũ: "thông báo cập nhật hệ thống" [06:04–08:16] (frame 018–020)
- Thêm nhánh **"Thông báo cập nhật dịch vụ cập nhật hệ thống"** vào nhóm ZNS chăm sóc sau mua [06:04–06:29].
- Với 2.000–10.000 khách cũ: gửi thông báo "từ ngày … đến ngày … bên mình nâng cấp hệ thống, nếu phát sinh lỗi vui lòng bỏ qua" [06:29–06:55].
- **Chia đều** trong 7 ngày (không gửi một lượt): vd cần 10.000 tin/7 ngày → ~**1.000+ tin/ngày**; khi đủ điều kiện thì **dừng**, chờ hạn mức nâng rồi làm vòng tiếp [06:55–08:16].
- Trong lúc chạy thông báo, tin đơn hàng **không cần gửi đôi** nữa [07:47–07:55].

### 4.4. Khách cũ vẫn không đủ [08:16–09:05]
- Gửi thêm vài tin "cập nhật hệ thống **kết thúc** ngày hôm nay", sang ngày mới lại "cập nhật ngày …" — chấp nhận **gửi lặp** cho cùng khách và một số khách "khó chịu"; "làm gì cũng có rủi ro" [08:16–09:05].

### 4.5. Nhận định của giảng viên [09:05–10:25]
- Mẹo "không phải đơn vị nào cũng nói"; người dùng ZNS thường chỉ chăm chăm gửi upsale nhưng Zalo **bảo vệ khách hàng** nên thử thách qua từng cấp [09:29–10:08].
- Giảng viên dùng mẹo này **mấy năm**, setup cho nhiều bên kể cả bên lớn [10:16–10:25].

## 5. Lưu ý

- Gửi **cấp 1, cấp 2 trước**; lên cấp 3 (xanh) mới xin được template hậu mãi [03:05–03:27].
- Template upsale: **mỗi campaign xin lại một lần** ([Bài 15 mục 2](bai-15-xin-template-zns.md)).

## 6. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức (ZBS — Cơ chế đánh giá chất lượng gửi tin) | Kết luận |
|---|---|---|
| Mặc định bắt đầu ở 5.000, phải lên 20.000 mới gửi được Hậu mãi | Bảng mốc **Daily quota**: **20.000 = "Điểm bắt đầu mặc định (OA mới được khởi tạo mặc định nằm ở mốc này)"**, quyền lợi **Tag 1 Giao dịch, Tag 2 Chăm sóc khách hàng, Tag 3 Hậu mãi**; mốc 1.000 là "Vùng phạt với những OA bị hạ mốc dưới mốc mặc định" | **Đã thay đổi so với video (2024):** hiện nay OA mới **được gửi Hậu mãi ngay** từ mốc mặc định. Mẹo "lên tag 3" chỉ còn ý nghĩa với OA **đã bị hạ mốc** |
| Tăng hạn mức: 7 ngày gửi gấp đôi hạn mức + chất lượng Tốt | **Tăng 1 hạn mức**: chất lượng 7 ngày gần nhất **Tốt** **VÀ** số tin gửi thành công 7 ngày **= 2 × Daily quota hiện tại**; sau thay đổi có **thời gian chờ 7 ngày** | **Khớp** |
| Cố tình **gửi đôi** tin xác nhận; gửi **"thông báo nâng cấp hệ thống"** để đẩy số lượng; chấp nhận gửi lặp làm khách khó chịu | Chất lượng OA xác định bởi **tỉ lệ báo xấu**; đề xuất **< 0,1%/ngày**. Chất lượng **Kém** → **giảm 1 hạn mức**, **mẫu ở mức kém bị vô hiệu hoá**; thường xuyên Kém → Zalo **có thể tạm ngừng cung cấp dịch vụ**. **Penalty tự động**: báo xấu trong ngày **> 2% × Daily quota** → **hạ 1 mức** ngay | **Không nên làm**: tin trùng/thông báo không có thật làm tăng báo xấu, ngược mục tiêu tăng hạn mức và có thể bị khoá mẫu/ngừng dịch vụ |
| Gửi upsale cho tệp khách cũ | Tag Hậu mãi: **mỗi user nhận tối đa 1 tin/ngày (30 tin/tháng)** từ một OA; user không follow OA nhận ở **Business Box**; mẫu Hậu mãi **bắt buộc khách đã từng giao dịch** + tên khách | Bổ sung giới hạn tần suất; chỉ gửi cho khách đã mua (xem [Bài 01 mục 5](bai-01-noi-dung-khoa-hoc-stttv4.md)) |
| Mẫu "thông báo cập nhật hệ thống" dùng để tăng số lượng | Mục đích **Chăm sóc khách hàng** là "cập nhật thông tin doanh nghiệp, tương tác giữa doanh nghiệp với người dùng", bắt buộc biến định danh/giao dịch + tên khách | Mẫu phải đúng mục đích thật; thông báo bảo trì giả là sai mục đích kiểm duyệt |

Nguồn: [ZBS — Cơ chế đánh giá chất lượng gửi tin](https://zalo.solutions/business-message/guidelines/co-che-danh-gia-chat-luong-va-quyen-loi-gui-zbs-template-message); [Zalo — Đơn giản hóa phân loại mục đích mẫu ZNS](https://zalo.cloud/news/don-gian-hoa-phan-loai-muc-dich-cua-mau-thong-bao-zns/cjsr4720ykauexxakd15sdgi).

## 7. Nội dung xác nhận hoặc bổ sung từ màn hình

- Trang "Báo cáo chất lượng gửi ZNS", thang hạn mức, tooltip mốc 5.000, ví dụ template FLASHSALE THÁNG 6, mind map Lark có thêm nhánh "Thông báo cập nhật dịch vụ cập nhật hệ thống" và dòng "Ít đơn nhưng vẫn muốn lên cấp 3", máy tính 40×7=280, 280×4=1.120, 1.120×2=2.240 — chỉ có trên màn hình.
- Danh sách tài khoản/OA khác của giảng viên (menu "Chuyển tài khoản") — không chép tên.
- **Không chép:** ID OA, ID mẫu ZNS, giá trị tham số mẫu.
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 8. Điểm đã xác minh / cần xem lại

- "tag 3", "cấp 3", "mức độ 3" = **Cấp độ 3 — Hậu mãi**; "hỏa mãi", "hóa mãi" = hậu mãi.
- "ZMNH", "ZNX", "ZS", "ZIS", "ZN" = ZNS; "đơn hạt", "đơn hạ" = đơn hàng.
- "đắp bồ" [05:44] = double (gửi đôi); "tặng bức" [07:51–09:10] ⚠ — có thể là "tăng mức"/"tăng bậc".
- "cầm nhật" = cập nhật; "app sale" = upsale.
- ⚠ [04:59–05:02] giảng viên đọc "1.200", máy tính trên màn hình là **1.120**.
- ⚠ [01:49] "từ mức 5.000 này lên mức 2.000" — ý là lên **20.000**.
