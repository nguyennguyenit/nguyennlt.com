# Bài 43 — STTTv4: Quảng cáo groups (làm theo yêu cầu của thành viên STTTv4)

> Nguồn: `videos/Bài 43 STTTv4 – Quảng cáo groups (làm theo yêu cầu của thành viên STTTv4).mp4` (03:11). Transcript: `transcripts/bai-43.md`. Ảnh màn hình: `frames/bai-43/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức (Meta Business Help Center — Boosted posts), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: dataset dùng cho quảng cáo [Bài 39](bai-39-meo-setup-1-dataset-dung-de-day-su-kien-trong-tin-nhan-va-chuyen-doi.md).

## 1. Tóm tắt

- Bài làm theo yêu cầu thành viên nhóm Zalo STTTv4: **quảng cáo bài viết trong nhóm (group) Facebook** [00:02–00:16].
- Điều kiện (theo giảng viên): **nhóm công khai**; **page là admin (cao nhất) của nhóm**; **đăng bài trong nhóm bằng quyền page** [00:16–00:40].
- Cách làm: đăng bài trong nhóm bằng page → vào trang cá nhân của page bấm **Quảng cáo** (boost) một bài bất kỳ → chọn **tài khoản quảng cáo còn chạy được** → lấy **ID bài viết trong nhóm** thay vào chỗ ID bài trên URL của màn boost → màn "Quảng cáo bài viết" hiện đúng bài trong nhóm [01:10–02:04].
- Chỉnh đối tượng, ngân sách, thời gian chạy, vị trí; dạng này chạy **theo khoảng thời gian** và ngân sách/ngày ước tính [02:04–02:37].
- Theo giảng viên: có thể kèm link landing/website trong bài để có chuyển đổi [02:37–02:52].
- ⚠ Meta chỉ mô tả boost bài **trên Page/Instagram**; boost bài trong nhóm bằng cách sửa ID trên URL là **mẹo không có trong tài liệu chính thức**.

## 2. Sơ đồ điều kiện (Lark, frame 001; chép nguyên văn)

```mermaid
flowchart LR
  Q["Quảng cáo trong nhóm Facebook"] --> A["Nhóm công khai"]
  Q --> B["Page phải là admin của nhóm"]
  Q --> C["Dùng quyền page đăng bài trong nhóm"]
```

## 3. Các bước [00:40–02:37] (frame 002–006)

1. Vào page → vào nhóm do page làm admin (ví dụ nhóm cộng đồng n8n, "Nhóm Công khai") [00:42–00:56] (frame 002–003).
2. **Đăng bài trong nhóm bằng quyền page** (bài hiện tên page, nhãn "Quản trị viên") [00:56–01:10].
3. Vào **trang cá nhân của page** → bấm nút **Quảng cáo** trên một bài → mở màn **"Quảng cáo bài viết"** [01:15–01:27].
4. Chọn **Tài khoản quảng cáo** (dropdown góc phải) — phải là tài khoản **còn chạy quảng cáo được**; đổi tài khoản thì trang yêu cầu tải lại [01:22–01:38] (frame 004).
5. Copy **ID bài viết trong nhóm** → trên URL của màn quảng cáo, tìm phần liên quan đến target (ID bài), **xoá và thay bằng ID bài trong nhóm** → tải lại, màn xem trước hiện đúng bài trong nhóm [01:38–02:04] (frame 005). ⚠ Không có frame hiển thị rõ URL/tham số được sửa.
6. Cấu hình (frame 004–006, chép nhãn): **Mục tiêu**: `Tự động`; **Nội dung Advantage+** bật; **Hạng mục quảng cáo đặc biệt** (tín dụng, việc làm, nhà ở, vấn đề xã hội…) tắt; **Đối tượng**: `Đối tượng Advantage` (Vị trí Việt Nam, Độ tuổi 18–65+); **Ngân sách** (ví dụ 3.000.000 ₫ cho 14 ngày); **Vị trí quảng cáo**: Facebook (Messenger không tick); **Meta Pixel**: bật, chọn dataset; **Phương thức thanh toán**; panel **"Tóm tắt thông tin thanh toán"** có Tổng ngân sách, VAT ước tính, Tổng tiền [02:04–02:37].
   - Theo giảng viên: dạng này chạy "kiểu POT… không nhớ tên" ⚠, **chạy theo khoảng thời gian** — chọn số ngày và số tiền, xem ước tính mỗi ngày [02:04–02:29].
7. Theo giảng viên: đăng bài trong nhóm kèm **link landing/website** để có tỷ lệ chuyển đổi; cộng đồng đã nhiều người làm [02:43–02:57].

## 4. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Quảng cáo bài viết trong nhóm bằng nút boost của page | Meta Help "About Boosted Posts" / "The difference between boosted posts and Meta ads": boosted post là quảng cáo tạo từ **nội dung đã đăng trên Facebook Page hoặc tài khoản Instagram** | ⚠ **Không có trong tài liệu**: tài liệu không nói boost được bài **trong nhóm**; mẹo sửa ID trên URL là cách làm ngoài giao diện chính thức — có thể không còn hoạt động hoặc bị từ chối khi xét duyệt |
| Phải có quyền trên page để quảng cáo | Meta Help "Troubleshoot posts that can't be boosted": vai trò trên Page phải là **admin, advertiser, moderator hoặc editor** | Khớp hướng (giảng viên yêu cầu page là admin nhóm và người làm quản lý page) |
| Các bước boost: chọn bài → Boost post → chọn mục tiêu, đối tượng, ngân sách, thời lượng | Meta Help "Boost a post from your Facebook Page": Ads center → Advertise → Boost Facebook content → Boost post | Khớp với giao diện màn "Quảng cáo bài viết" |
| "Chạy theo khoảng thời gian" | Boosted post đặt **ngân sách tổng và thời lượng**; ước tính kết quả hàng ngày | Khớp |

Nguồn: [Meta — About Boosted Posts](https://www.facebook.com/business/help/240208966080581); [Meta — Boosted posts vs Meta ads](https://www.facebook.com/business/help/317083072148603); [Meta — Boost a post from your Facebook Page](https://www.facebook.com/business/help/347839548598012); [Meta — Troubleshoot posts that can't be boosted](https://www.facebook.com/business/help/1575107409431290).

## 5. Nội dung xác nhận hoặc bổ sung từ màn hình

- Sơ đồ Lark và màn "Quảng cáo bài viết" (cấu hình, ước tính, thanh toán) chỉ có trên màn hình.
- **Không chép:** tên page/nhóm cụ thể, ID tài khoản quảng cáo trong dropdown, ID dataset/pixel, ID bài viết, 4 số cuối thẻ thanh toán, tên người dùng/BM.
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 6. Điểm đã xác minh / cần xem lại

- "VOTE" [00:03] ⚠ (có thể "Noti"); "dạo này" = dạng này; "tết" = page; "tập truyền quản trị viên" = quyền quản trị viên; "tra cá nhân" = trang cá nhân; "bài nặng" ⚠; "hàng cáo" = quảng cáo; "sao che" = sao chép; "nốt lại" = load lại.
- ⚠ [02:04–02:11] "chạy bằng cái kiểu POT POT…" — giảng viên không nhớ tên loại quảng cáo (có thể là "Boost post").
- ⚠ Vị trí chính xác tham số ID trên URL không thấy rõ trong frame.
