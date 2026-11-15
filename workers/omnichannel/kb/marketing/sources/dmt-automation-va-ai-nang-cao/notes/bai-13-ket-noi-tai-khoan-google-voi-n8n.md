# Bài 13 — DMT: Kết nối tài khoản Google với n8n

> Bài này không có video, chỉ có chữ và ảnh chụp màn hình (chép từ trang bài học ngày 26/10/2026). Ảnh đầu trang: `frames/bai-13/trang-bai-hoc.png`. Liên quan: [Bài 06](bai-06-lien-ket-ung-dung-voi-n8n.md) (liên kết ứng dụng với n8n).

## Nội dung trên trang

**Update 3/3/2025** — n8n đổi cách kết nối Google, cần điền thêm các trường (ngoài Client ID và Client Secret "như hướng dẫn"):

| Trường | Giá trị |
|---|---|
| Grant Type | Authorization Code |
| Access Token URL | `https://oauth2.googleapis.com/token` |
| Authorization URL | `https://accounts.google.com/o/oauth2/v2/auth` |
| Auth URI Query Parameters | `access_type=offline&prompt=consent` |
| Authentication | body |

- Áp dụng cho Sheet, Gmail, Drive… (các ứng dụng Google có trong n8n).
- Khi thêm kết nối mới sẽ hiện bảng credential; toàn bộ hướng dẫn nằm ở link **Open docs** trong bảng (ảnh: "Need help filling out these fields? Open docs"; Connect using **OAuth2 (recommended)**; ô OAuth Redirect URL, Client ID, Client Secret; ghi chú bật Google Drive API, Google Sheets API trong Google Cloud Console). Link docs: https://docs.n8n.io/integrations/builtin/credentials/google/oauth-single-service/
- **Lỗi 403** khi đăng nhập Google: do chưa xuất bản app. Xử lý: **User type** phải là **External**, **Publishing status** phải là **In production** — bấm **Publish App**, rồi đăng nhập lại.

## Đối chiếu tài liệu n8n / Google

- Bảng 5 trường ở trên là cấu hình của credential **Generic OAuth2** chứ không phải form "Google OAuth2 API" mặc định (form mặc định chỉ hỏi Client ID / Client Secret và tự điền các URL Google) [INFERENCE: dựa theo tên trường; chưa mở tài liệu n8n để xác nhận]. Làm theo "Open docs" của đúng loại credential đang dùng.
- Theo Google Cloud, app OAuth ở trạng thái **Testing** chỉ cho người dùng test đăng nhập và refresh token hết hạn sau 7 ngày; chuyển **In production** để dùng lâu dài ⚠ (kiến thức chung, chưa đối chiếu trang tài liệu cụ thể).
