# Bài 49 — DMT: Trong trường hợp cần kéo số lượng lớn TKQC

> Nguồn: `videos/Bài 49 DMT – Trong trường hợp cần kéo số lượng lớn TKQC.mp4` (04:29). Transcript: `transcripts/bai-49.md`. Ảnh màn hình: `frames/bai-49/` (13 khung hình: n8n Overview, trang chủ & Pricing n8n, 123host NVMe VPS / Cloud VPS giá rẻ, n8n Docs Self-hosting, Supermetrics Pricing).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **n8n** (Pricing, Self-hosting, License) và trang giá chính thức của **123host**, **Supermetrics**, **lấy trang chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 45](bai-45-import-workflow-cho-google-sheet.md) (bảng giá n8n, đăng ký Cloud trial), [Bài 47](bai-47-cai-dat-tu-dong-keo-du-lieu-fb-ads-cho-google-sheet.md) (lịch chạy), [Bài 42](bai-42-gioi-thieu-ve-keo-du-lieu-facebook-ads-ve-google-sheet.md) (giới hạn API).

## 1. Tóm tắt

- Hết **14 ngày dùng thử** n8n Cloud → theo giảng viên nên **tự self-host n8n** trên VPS vì chỉ tốn tiền VPS, rẻ hơn nhiều so với gói Cloud [00:03–00:57].
- Mua VPS (giảng viên hay dùng **123host**: NVMe VPS / Cloud VPS giá rẻ / Cloud VPS Pro) → mở **ticket** nhờ kỹ thuật cài n8n [00:57–02:00].
- Ví dụ Cloud VPS giá rẻ **2 GB(+1 GB), 1 CPU ~210k/tháng**, ~2,3–2,4 triệu/năm; nhiều workflow thì chọn cấu hình cao hơn vì **tốn RAM** [02:00–02:56].
- Phương án khác: mua **tài khoản chạy trên host của giảng viên** — "không giới hạn workflow" [03:00–03:19].
- So với **Supermetrics** (giá "rất căng"), cách tự host rẻ hơn nhiều, nhất là agency nhiều TKQC [03:27–04:11].

```mermaid
flowchart LR
  T["Hết 14 ngày trial n8n Cloud"] --> Q{"Chọn cách chạy tiếp"}
  Q -->|"rẻ nhất"| V["Mua VPS (123host) + ticket nhờ cài n8n self-host"]
  Q -->|"không tự quản trị"| H["Mua tài khoản trên host của giảng viên"]
  Q -->|"trả phí theo nguồn dữ liệu"| S["Supermetrics / n8n Cloud trả phí"]
  V --> R["Nhiều workflow → tăng RAM/CPU"]
```

## 2. Lý do self-host [00:03–00:57] (frame 001–003, 008)

- n8n Overview (frame 001): 2 workflow "Google Sheet" và "Larksuite" đang Active; thanh trên "14 days left in your n8n trial".
- Theo giảng viên: dùng n8n lâu, cuối cùng chọn **tự self-host** vì "chi phí khá rẻ so với việc tự mua ở trên đây" (trang Pricing n8n, frame 003: Starter €20, Pro €50, Enterprise Contact us) [00:17–00:44].
- Tự host chỉ cần chi phí VPS [00:44–00:57]. Docs **Self-hosting n8n** (frame 008): "The Community edition is free, the Enterprise edition isn't."

## 3. Mua VPS & nhờ cài [00:57–02:56] (frame 004–012)

- 123host → menu **VPS**: **NVMe VPS**, **Cloud VPS giá rẻ**, **Cloud VPS Pro** (frame 005) — chọn theo túi tiền [01:04–01:21].
- **Bảng giá NVMe VPS** (frame 006–007): P1 1 Core/2 GB 239.000 ₫/tháng (1 năm 191.200 ₫/tháng); P2 2 Core/4 GB 529.000 ₫ (1 năm 423.200 ₫); P3 4 Core/8 GB 886.000 ₫ (1 năm 708.800 ₫); P4 6 Core/12 GB 1.199.000 ₫ (1 năm 959.200 ₫) [01:21–01:39].
- Mua xong → **mở ticket** báo đội kỹ thuật 123host cài n8n — "nhanh nhất" [01:39–02:00].
- **Bảng giá Cloud VPS giá rẻ** (frame 009–011): 1 GB/1 CPU/12 GB SSD 120.000 ₫/tháng; **2 GB + 1 GB/1 CPU/25 GB SSD 210.000 ₫/tháng** (1 năm 199.500 ₫/tháng, x12 = 2.394.000 ₫); 4 GB + 2 GB/2 CPU/40 GB 420.000 ₫ (1 năm 399.000 ₫); 6 GB/2 CPU 520.000 ₫ (1 năm 494.000 ₫)… [02:06–02:24].
- Theo giảng viên: gói ~210k/tháng (~2,3–2,4 triệu/năm) dùng được 1 năm cho workflow kéo dữ liệu TKQC; chạy **nhiều workflow** thì nên chọn cấu hình cao hơn vì **tốn RAM** [02:24–02:56].

## 4. Tài khoản trên host của giảng viên [03:00–03:19]

- Nếu dùng nhiều và muốn tối ưu: mua **một tài khoản chạy trên host của giảng viên** — "không giới hạn workflow, không giới hạn cái gì cả" (theo giảng viên).

## 5. So sánh Supermetrics [03:27–04:11] (frame 013)

- Trang **Supermetrics Pricing** trên video: **Starter** from 29 USD/month (billed annually) — **3 data sources**; **Growth** 159 USD — 7 data sources; **Pro** 399 USD — 10 data sources; **Business** Custom — up to 134 data sources; Charts "+ 99 US$ per month".
- Theo giảng viên: giá "rất căng", "rất chua"; với agency/nhiều TKQC, cách tự host "cực kỳ rẻ" [03:43–04:11].

## 6. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Self-host n8n chỉ tốn chi phí VPS | n8n Docs: "The Community edition is free, the Enterprise edition isn't." | **Khớp** |
| Giá Cloud VPS giá rẻ 2 GB(+1 GB) ~210k/tháng | 123host Cloud VPS giá rẻ: "2GB + 1GB … 1 CPU 25GB SSD Không giới hạn 210.000 ₫ / tháng" | **Khớp** (tại thời điểm kiểm tra) |
| Bán "tài khoản chạy trên host của mình" cho người khác | n8n LICENSE (Sustainable Use License): "You may use or modify the software only for your own **internal business purposes** or for non-commercial or personal use. You may distribute the software or provide it to others **only if you do so free of charge for non-commercial purposes**." | ⚠ **Rủi ro giấy phép**: cung cấp n8n Community có thu phí cho người khác có thể trái điều khoản này [INFERENCE: tuỳ mô hình cung cấp — nên hỏi n8n về license thương mại] |
| Supermetrics Starter $29 / 3 data sources; Growth $159 | Supermetrics Pricing hiện tại: Starter "From $49 $39 USD per month, billed monthly / billed yearly", "2 data sources of your choice", "2 accounts per data source"; Growth "From $199 $159 USD per month" | ⚠ **Đã thay đổi**: Starter tăng lên $39/tháng (năm) và giảm còn 2 nguồn dữ liệu; Growth giữ $159 (năm) |
| n8n Cloud "không đáng" | n8n Pricing hiện tại: Starter 20€/mo (năm), 2.5K executions, active workflows không giới hạn (xem Bài 45) | Đánh giá chủ quan; với lịch 1 giờ/lần × 1 workflow ≈ 720 lượt/tháng vẫn nằm trong 2.5K [INFERENCE] |

Nguồn: [n8n Docs — Hosting / Self-hosting](https://docs.n8n.io/hosting/); [n8n — LICENSE.md](https://github.com/n8n-io/n8n/blob/master/LICENSE.md); [n8n — Pricing](https://n8n.io/pricing/); [123host — Cloud VPS giá rẻ](https://123host.vn/cloud-vps-gia-re.html); [Supermetrics — Pricing](https://supermetrics.com/pricing).

## 7. Nội dung xác nhận hoặc bổ sung từ màn hình

- Bảng giá 123host, Supermetrics và Docs n8n chỉ có trên màn hình; giá có thể thay đổi theo thời điểm.
- **Không chép:** thanh bookmark trình duyệt, thông tin tài khoản n8n Cloud.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 8. Điểm đã xác minh / cần xem lại

- ASR: "sell hot/tự hot" = self-host; "N88N/tấm nào" = n8n; "nhà ông cấp" = nhà cung cấp; "1,2,3 hot/123 hot" = 123host; "tích kịp" = ticket; "đội thép" = đội kỹ thuật; "của Follow/cuộc follow" = workflow; "SuperMetric" = Supermetrics; "Bullseed/Grow" ⚠ = Business/Growth; "data suộc" = data source; "ANC" ⚠ = agency.
- ⚠ Giảng viên không nêu giá/điều kiện "tài khoản trên host của mình".
- ⚠ Self-host cần tự lo bảo mật, sao lưu, cập nhật n8n và timezone (Bài 47) — video không nhắc [INFERENCE].
