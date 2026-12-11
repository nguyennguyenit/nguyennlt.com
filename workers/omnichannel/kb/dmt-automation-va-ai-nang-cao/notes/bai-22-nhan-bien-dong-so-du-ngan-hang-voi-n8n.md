# Bài 22 — DMT: Nhận biến động số dư ngân hàng với n8n

> Bài này không có video riêng của khoá; trang gồm chữ, ảnh cấu hình và **một video YouTube công khai** của giảng viên (16:15) — chưa quay/trích xuất. Trang lưu ở `frames/bai-22/trang-bai-hoc.png` và `frames/bai-22/trang-bai-hoc.txt` (ngày 26/10/2026).

## Nội dung trên trang (chép nguyên ý)

Ba cách nhận biến động số dư:

1. **Gmail** — nếu đăng ký nhận biến động số dư qua email: cấu hình **Gmail Trigger** (theo ảnh trên trang) để bắt mail thông báo của ngân hàng, rồi **bóc tách nội dung email** để lấy giao dịch.
2. **SMS trên điện thoại Android** — nếu nhận biến động qua SMS: dùng **MacroDroid**. Giảng viên: "hướng dẫn này làm lâu rồi và vẫn dùng tốt". Video: [Tự động lấy thông tin giao dịch ngân hàng bằng n8n — YouTube (Giáp Đức Thắng)](https://www.youtube.com/watch?v=JYgzYRLXDKQ) (16:15).
3. **Nền tảng trung gian** như [SePay](https://sepay.vn/): kết nối ngân hàng và trả biến động số dư qua API. Tạo node **Webhook** trong n8n, lấy URL webhook gắn vào SePay để nhận dữ liệu — hướng dẫn: [SePay — Tích hợp Webhooks](https://docs.sepay.vn/tich-hop-webhooks.html).

## Còn thiếu

- ⚠ Chưa có transcript/khung hình của video YouTube ở cách 2 và ảnh cấu hình Gmail Trigger chỉ có trong ảnh chụp trang (chưa chép chi tiết).
