# Bài 35 — DMT: Đẩy các đơn hàng cũ lên dataset (dùng Smax AI, đẩy được data cũ trên nhiều nền tảng)

> Bài này không có video riêng, chỉ có chữ và link (chép từ trang bài học ngày 26/10/2026; trang lưu ở `frames/bai-35/`). Liên quan: [Bài 33](bai-33-nguyen-tac-chung-khi-day-du-lieu-len-dataset.md), [Bài 34](bai-34-day-cac-don-hang-cu-len-dataset-dung-cho-poscake.md).

## Nội dung trên trang

- Dùng **Smax AI** để đẩy data cũ lên dataset thì xem hướng dẫn của nền tảng: [video hướng dẫn trên YouTube (playlist Smax, mục 20)](https://www.youtube.com/watch?v=zluMNx7IAFo&list=PLFDTFXMFTBjXmZIDa4VHniXPZzDfRG4Ka&index=20).
- Tài liệu đầy đủ về dataset của Smax AI: [Larksuite — Smax AI dataset](https://smax-app.sg.larksuite.com/docx/HLfxdqjThoXQiPxi1HhlumiUgWc).
- Theo giảng viên: đã hỗ trợ Smax AI về dataset và đẩy dữ liệu cũ từ giữa năm 2024; "cơ chế giả lập thời gian đẩy dữ liệu để training dataset" cũng được chia sẻ cho Smax AI; Smax AI là "đơn vị partner đầu tiên tại Việt Nam triển khai hỗ trợ về dataset". Vì Smax đã có hướng dẫn nên khoá không làm lại.

## Đối chiếu Meta

- ⚠ "Giả lập thời gian đẩy dữ liệu" trái với yêu cầu của Conversions API: `event_time` phải là thời điểm sự kiện thật (tối đa 7 ngày trước lúc gửi). Xem đối chiếu chi tiết ở [STTTv4.5 Bài 11](../../stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-11-cac-thong-tin-quan-trong-can-chu-y-voi-dataset-messenger-tin-nhan.md).
- ⚠ Chưa xem video Smax và tài liệu Larksuite ở trên.
