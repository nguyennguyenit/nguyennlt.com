# Bài 01 — STTTv4.5: Nội dung bắt buộc phải xem trước khi học

> Nguồn: `videos/Bài 01 STTTv4.5 – Nội dung bắt buộc phải xem trước khi học.mp4` (07:03). Transcript: `transcripts/bai-01.md`. Ảnh màn hình: `frames/bai-01/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức (Meta, n8n), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: n8n cơ bản ở khoá STTTv4 — [Bài 23](../../stttv4-automation-va-ai/notes/bai-23-gioi-thieu-ve-cong-cu-automation.md), [Bài 24](../../stttv4-automation-va-ai/notes/bai-24-cac-node-hay-dung-trong-automation.md).

## 1. Tóm tắt

- Giảng viên Giáp Đức Thắng (founder Noti.vn / Noti Education) giới thiệu khoá **"2025 | 'Mưu hèn kế bẩn' Facebook Ads – STTTv4.5"** và các quy định bắt buộc [00:03–00:31].
- Mức độ **Trung cấp**: chỉ dạy phần nâng cao mà nền tảng livechat/quản lý bán hàng chưa làm sẵn [00:33–01:18].
- Khoá dùng **API nội bộ**: mỗi học viên một **key** riêng; leak khoá cũng không làm được [01:18–02:01].
- Đổi tên thành **STTTv4.5**: có thể năm sau không làm STTTv5; nội dung là "tut trick" áp dụng ngay, không khó bằng STTTv4 [02:01–02:57].
- Yêu cầu: biết dùng **n8n** và có **tài khoản n8n self-host** [02:57–04:07].
- Mở học sau **25/11/2025** để học viên tập trung chạy ads dịp 11/11 và Black Friday [04:07–04:57].
- Học tuần tự, bấm **hoàn thành** từng bài; bài tập xen kẽ phải đạt **≥ 80%**; spam 5 lần không đạt sẽ **bị khoá tài khoản vĩnh viễn** [04:57–06:31].

## 2. Sơ đồ quy định học

```mermaid
flowchart LR
  A["Đăng ký khoá"] --> K["Nhận key API nội bộ (mỗi người 1 key)"]
  K --> V["Xem video bài N, bấm Hoàn thành"]
  V --> Q{"Bài tập đạt ≥ 80%?"}
  Q -->|"có"| N["Mở bài tiếp theo"]
  Q -->|"không, cố tình spam 5 lần"| L["Khoá tài khoản, không mở lại"]
```

## 3. Thông tin khoá học (trang khoá trên noti.vn, frame 002–008; chép nguyên văn phần chính)

- Tiêu đề trang: **2025 | "Mưu hèn kế bẩn" Facebook Ads – STTTv4.5**; thẻ: Trung cấp, Certificate of completion; từ khoá: automation, digital marketing, facebook ads [02:08–02:58].
- Dòng đỏ đầu trang: "KHOÁ NÀY ĐƯỢC HƯỚNG DẪN TOÀN BỘ TRÊN API NỘI BỘ. LEAK RA CŨNG KHÔNG LÀM GÌ ĐƯỢC ĐÂU. XEM MÀ KHÔNG THỰC HÀNH CŨNG CHỈ TỐN THỜI GIAN THÔI."
- **I. Nội dung**: "Toàn bộ cách dùng Facebook Ads tối ưu nhất từ tìm kiếm khách hàng mới, retargeting, mưu hèn kế bẩn để training thực tiếp từng campaign đang chạy sao cho hiệu quả nhất từ khách hàng cũ. Training để từ campaign này qua campaign khác để quảng cáo nhanh và hiệu quả hơn. Đặc biệt phù hợp với các doanh nghiệp bán online, ecom, đào tạo, e-learning, gia dụng, FMCG, các đơn vị thường xuyên tổ chức sự kiện Offline." Kèm ảnh bảng kết quả quảng cáo và dòng "Ps: bóc túi mù nhé mọi người."
- **II. Thời gian và chi phí**: Pre-Order từ bây giờ cho đến hết 25/11/2025; "Hết thời gian Pre-Order mình sẽ đóng và không mở lại." (giá không chép).
- **III. Hình thức đăng ký**: "Trong giai đoạn Pre-Order, khoá học sẽ chưa cập nhật nên bạn chưa thể xem được ngay." Update: "hết 25/11 thì mới vào học được nhé mọi người."
- **IV. Thanh toán**: thanh toán 100%; "CHÚNG TÔI KHÔNG HOÀN TIỀN DƯỚI MỌI HÌNH THỨC HOẶC TRƯỜNG HỢP NẾU XUẤT PHÁT TỪ PHÍA KHÁCH HÀNG."
- **V. Thông tin khác**: "Với trường hợp leak khoá học, chúng tôi sẽ vô hiệu hoá toàn bộ tài khoản và hệ thống API, không hoàn tiền dưới mọi hình thức. Học viên cần biết sử dụng n8n, có tài khoản n8n self-host. Hình thức học tập: Video quay sẵn dạng e-learning."
- **VI. Update**: "21/11/2025 | Mình đổi tên cũ sang tên mới và update thêm nội dung cho khoá học này. Có khả năng STTTv5 sẽ không có trong năm sau nên mình dồn lực làm khoá này cho mọi người có thể áp dụng những 'tut trick' trong này có thể ứng dụng được ngay trong kinh doanh."
- Nội dung khoá: **I. Giới thiệu** (1. Nội dung bắt buộc phải xem trước khi học; 2. Xác nhận), **II. Hướng dẫn**.

## 4. Lời giảng

### 4.1. Mức độ trung cấp [00:33–01:18]
- Theo giảng viên: tối ưu/hệ thống mà các nền tảng **livechat** và **quản lý bán hàng** đã hỗ trợ tốt thì Noti **không dạy lại**; chỉ dạy phần nâng cao nền tảng khác chưa làm [00:41–01:18].

### 4.2. API nội bộ và key riêng [01:18–02:01]
- Đăng ký sẽ có đường dẫn lấy **key** sử dụng API; mỗi người một key, không dùng trùng [01:22–01:40].
- Theo giảng viên: leak khoá cũng không làm được vì mọi bước cần key [01:41–02:01].

### 4.3. Tên STTTv4.5 [02:01–02:57]
- STTT thường 2 năm làm một bản; năm sau có thể không làm STTTv5 nên dồn nguồn lực vào khoá này [02:08–02:31].
- Nội dung là **tut trick**/hướng dẫn làm theo được ngay; "không khó bằng STTTv4", mức ứng dụng ngang STTT [02:33–02:57].

### 4.4. Yêu cầu n8n self-host [02:57–04:07]
- Cần **automation**, đấu nối hệ thống, tự động đẩy dữ liệu; chọn **n8n** vì giảng viên dùng từ **2022**, so chi phí/hiệu quả "đang rất tốt" [03:13–03:46].
- Chưa biết n8n thì học khoá **n8n cơ bản** (free trên Noti; link phía trên video) [03:47–04:07].

### 4.5. Vì sao mở học sau 25/11 [04:07–04:57]
- Tháng 11 có **11/11** và **Black Friday** — thời điểm "đẩy traffic rất nhiều"; giảng viên muốn học viên tập trung xử lý quảng cáo đang chạy, không phân tán thời gian [04:16–04:57].

### 4.6. Quy định học và khoá tài khoản [04:57–06:48]
- Học **tuần tự** bài 1, 2, 3…; học xong bấm **hoàn thành** mới mở bài tiếp [05:00–05:16].
- Xen kẽ có **bài tập** (chọn đáp án/giải bài), phải đạt **≥ 80%** (10 câu đúng 8) mới xem tiếp; không tua video [05:16–05:51].
- **Cố tình spam** câu trả lời: "spam trong 5 câu… không vượt được 80%" thì **bị khoá tài khoản**, không mở lại dưới mọi hình thức, không chấp nhận lý do (kể cả do nhân viên làm) [05:51–06:31].

## 5. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Cần tài khoản **n8n self-host** | n8n Docs "Choose how to use n8n": 2 lựa chọn **n8n Cloud** (Starter/Pro/Enterprise) và **Self-hosted** (Community, Registered Community, Business, Enterprise); cả hai đều dùng được cho production | Khớp: bản self-host Community có thể tự cài; dùng nội bộ doanh nghiệp theo **Sustainable Use License** (xem [Bài 23 STTTv4](../../stttv4-automation-va-ai/notes/bai-23-gioi-thieu-ve-cong-cu-automation.md)) |
| Mùa 11/11 – Black Friday traffic cao, nên tập trung chạy ads | — | Nhận định kinh nghiệm của giảng viên; không có điểm mâu thuẫn với tài liệu Meta trong bài này |
| Quy định 80%, khoá tài khoản khi spam | Chính sách riêng của nền tảng Noti | Không thuộc phạm vi đối chiếu |

Nguồn: [n8n Docs — Choose how to use n8n](https://docs.n8n.io/choose-how-to-use-n8n); [n8n Docs — Hosting](https://docs.n8n.io/hosting/); [n8n — Community license](https://docs.n8n.io/n8n-community-license/).

## 6. Nội dung xác nhận hoặc bổ sung từ màn hình

- Bài đăng Facebook giới thiệu khoá (frame 001) và trang khoá học trên noti.vn (frame 002–008) — chỉ có trên màn hình.
- **Không chép:** giá khoá học, tên và bình luận người dùng dưới bài đăng Facebook, số liệu chi tiết trong ảnh bảng kết quả quảng cáo.
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 7. Điểm đã xác minh / cần xem lại

- "Noity"/"IT"/"OIT" = Noti (Noti.vn / Noti Education); "cấp chung" = trung cấp (trang ghi "Trung cấp"); "bản hài" = bán hàng; "key kế hoạch" ⚠ = key kích hoạt; "STTV 4.5/STTV 5" = STTTv4.5/STTTv5; "tooltip" = tut trick; "N8N 6H" = n8n self-host; "put traffic" = đẩy traffic; "flat sale" = flash sale.
- ⚠ [06:02–06:07] quy định "spam trong 5 câu" — chưa rõ là 5 lần làm bài hay 5 câu hỏi.
