# Bài 12 — STTTv4: Giới thiệu Zalo OA ZNS

> Nguồn: `videos/Bài 12 STTTv4 – Giới thiệu Zalo OA ZNS.mp4` (08:26). Transcript: `transcripts/bai-12.md`. Ảnh màn hình: `frames/bai-12/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của công cụ (n8n, Zalo OA/ZNS, Meta), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.

## 1. Tóm tắt

- Giải thích vì sao khoá hướng dẫn **tự kết nối ZNS trực tiếp với Zalo**, không qua **partner/platform** trung gian [00:03–00:39].
- Theo giảng viên, qua partner thì: **template phải qua partner duyệt trước**, duyệt chặt và hay hiểu sai ý nên khó xin template theo ý mình [01:03–03:56].
- Template **có tham số đặc thù** qua partner khó duyệt hơn (chi tiết ở bài ZNS sau) [03:59–04:23].
- **Chi phí**: partner thường bắt **đóng gói cước** (10–20 triệu một lần) và **cộng thêm 10–20%/tin** (vd 200đ → 220–250đ); làm trực tiếp thì **chạy bao nhiêu nạp bấy nhiêu, giá gốc** [04:23–06:10].
- API bắn dữ liệu của một số partner "dườm dà, khó hiểu" dễ sai lệch [07:24–08:06].
- Module xử lý khách cũ qua ZNS + dataset, nếu bên giảng viên nhận làm khoảng **2.000 đô**; khoá dạy cách làm ca nhỏ trước [06:32–07:15].

## 2. Mind map "Tại sao lại tự làm ZNS" (frame 002–003, chép nguyên văn)

```mermaid
flowchart LR
  Z["Tại sao lại tự làm ZNS"] --> P["Thị trường partner ZNS"]
  P --> P1["Phải kết nối qua nền tảng của đơn vị partner"]
  P1 --> P2["Template phải qua parnter duyệt trước"]
  Z --> D["Làm trực tiếp"]
  D --> D1["Template thì Zalo duyệt trực tiếp"]
  D --> D2["Chi phí của mình là chạy bao nhiêu thì nạp bấy nhiêu"]
  D2 --> D3["Gửi template gối giá gốc"]
  Z --> C["Chi phí"]
  C --> C1["Đóng theo gói cước"]
  C --> C2["200đ -> partner: 220đ 250đ"]
  Z --> PT["Partner:"]
```

(Chính tả giữ nguyên như màn hình: "parnter", "gối giá gốc".)

## 3. Lý do tự làm ZNS (theo giảng viên)

### 3.1. Duyệt template [01:03–03:56]
- Thị trường có rất nhiều partner ZNS; giảng viên không làm với họ nên không nêu tên [01:03–01:19].
- Qua partner: phải **kết nối qua nền tảng partner**, template **partner duyệt trước** rồi mới tới Zalo; làm trực tiếp thì **Zalo duyệt trực tiếp** [01:19–02:14].
- Điểm yếu: partner duyệt rất chặt; mô tả mục đích template cho đội duyệt partner hay bị **hiểu sai** và bị bảo "vi phạm chính sách Zalo" [02:21–02:56].
- Theo giảng viên: xin trực tiếp Zalo thì "**hoàn toàn có thể lách được** điều này"; giảng viên đã thử cùng một template, cùng nội dung: qua partner bị từ chối, xin trực tiếp thì được duyệt [02:56–03:35].
- Gửi ZNS **bắt buộc phải có template được duyệt** trước, nên khâu duyệt là "rào cản đầu tiên" [03:46–03:56].

### 3.2. Template đặc thù có truyền tham số [03:59–04:23]
- Một số template đặc thù **truyền tham số** thì qua partner duyệt khá khó; hướng dẫn kỹ ở bài ZNS sau [04:03–04:21].

### 3.3. Chi phí [04:23–06:10]
- Partner thường bắt **đóng theo gói cước** một cục (vd 10, 15, 20 triệu) — rủi ro với đơn vị mới thử ZNS [04:25–05:01].
- Làm trực tiếp: **chạy bao nhiêu thì nạp bấy nhiêu**, gửi template **giá gốc** [05:01–05:25].
- Partner thường lấy thêm **10–20%**: vd tin gốc ~**200đ**, qua partner ~**220đ** (màn hình ghi 220đ/250đ) [05:25–05:47].
- Đơn vị lớn có thể deal trực tiếp với partner; chênh lệch không lớn nhưng "làm thương mại thì tiết kiệm được gì thì tiết kiệm" [05:47–06:10].

### 3.4. Khác [06:10–08:06]
- Tự làm chỉ hợp người **hiểu công cụ, tư duy, cách triển khai**; khoá sẽ hướng dẫn đủ [06:10–06:32].
- Khoá dùng ZNS nhiều cho **khách hàng cũ**; module xử lý khách cũ trên ZNS + dataset bên giảng viên nhận làm khoảng **2.000 đô**; trong khoá làm được ca nhỏ trước, ca lớn phức tạp hơn nhiều [06:32–07:15].
- API bắn dữ liệu của một số partner "dườm dà, khó hiểu" → dễ sai lệch; giảng viên từng liên hệ một đơn vị (~2021, tên bắt đầu bằng chữ **V**) và quyết định không làm [07:24–08:06].

## 4. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Giá tin ZNS ~200đ (giá gốc) | Zalo Business Solutions — **Bảng giá ZBS Template Message** (tên mới của ZNS Template): "Các loại còn lại" **200đ**; Template xác thực / yêu cầu chuyển khoản / voucher / vé xe khách **300đ**; từ nút thao tác thứ 2 cùng hạng mục **+100đ/nút**; giá **chưa gồm VAT**; gửi qua **UID** có mức trợ giá thấp hơn gửi qua SĐT | **Khớp** mức 200đ cho template tuỳ chỉnh cơ bản; chi phí thực tế phụ thuộc loại template, nút, thành phần và VAT |
| "Chạy bao nhiêu nạp bấy nhiêu" | ZBS: tài khoản ZBS **nạp tiền** trước; tin gửi qua SĐT chỉ tính phí nếu tới máy trong **timeout** (Tin xác thực 15 giây, tin khác 7.200 giây); gửi qua UID tính phí khi server Zalo xử lý thành công | **Khớp** hướng trả theo lượng dùng (nạp trước vào ví ZBS) |
| Template phải được duyệt trước khi gửi | Zalo: doanh nghiệp chuẩn bị mẫu template và **gửi bộ phận kiểm duyệt** trước khi dùng ZNS; mẫu phải đúng **mục đích** (Giao dịch / Chăm sóc khách hàng / Hậu mãi) | **Khớp** |
| Xin trực tiếp thì "**lách được**" chính sách | Quy định kiểm duyệt mẫu ZNS áp dụng cho mọi doanh nghiệp; mẫu Hậu mãi **bắt buộc khách đã từng giao dịch** (xem [Bài 01 mục 5](bai-01-noi-dung-khoa-hoc-stttv4.md)) | "Lách" chính sách không phải cách làm chuẩn; trường hợp partner từ chối vì hiểu sai thì nên **mô tả đúng mục đích** khi tự gửi duyệt, không lách quy định |
| Giá partner, gói cước 10–20 triệu | — | Thông tin thị trường của giảng viên, không có nguồn chính thức |

Nguồn: [Zalo Business Solutions — Bảng giá ZBS Template Message](https://zalo.solutions/business-message/pricing); [Zalo — Cơ chế tính giá của mẫu tin (timeout)](https://zalo.cloud/zns/guidelines/co-che-tinh-gia-cua-mau-tin-zns); [Zalo — Quy định chung khi kiểm duyệt mẫu ZNS](https://zalo.cloud/zns/guidelines/quy-dinh-chung-khi-kiem-duyet-mau-zns); [Zalo — Đơn giản hóa phân loại mục đích mẫu ZNS](https://zalo.cloud/news/don-gian-hoa-phan-loai-muc-dich-cua-mau-thong-bao-zns/cjsr4720ykauexxakd15sdgi).

## 5. Nội dung xác nhận hoặc bổ sung từ màn hình

- Đầu video là bài đăng "Update nội dung của STTTv4" (frame 001; toàn văn ở [Bài 01 mục 3](bai-01-noi-dung-khoa-hoc-stttv4.md)).
- Mind map "Tại sao lại tự làm ZNS" trên Lark Docs, giảng viên gõ dần (mục 2); nhánh "Partner:" để trống.
- Thông báo Facebook góc trái có tên người dùng khác — không chép.
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 6. Điểm đã xác minh / cần xem lại

- "ZS", "GNF", "Yellow Eye ZDF" = ZNS / Zalo OA ZNS; "giao lô" = Zalo; "Vanner" [03:29] = partner.
- "Zalo rời trực tiếp" = Zalo duyệt trực tiếp; "tablet" = template; "bạc nương" [04:29] ⚠ = partner.
- "LAT TV4" = STTTv4; "down set" = dataset; "tôi khách hàng cũ" ⚠.
- "dườm dà", "làng nhảy" = rườm rà, lằng nhằng.
- "bình nhật" [00:52] ⚠.
- Tên **ZNS** hiện được Zalo gọi là **ZBS Template Message** trên trang Zalo Business Solutions.
