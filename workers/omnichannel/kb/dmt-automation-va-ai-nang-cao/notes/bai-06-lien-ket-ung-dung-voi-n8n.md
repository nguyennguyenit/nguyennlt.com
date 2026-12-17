# Bài 06 — DMT: Liên kết ứng dụng với n8n

> Nguồn: `videos/Bài 06 DMT – Liên kết ứng dụng với n8n.mp4` (06:01). Transcript: `transcripts/bai-06.md`. Ảnh màn hình: `frames/bai-06/` (20 khung hình: mindmap, n8n Cloud, n8n self-host, n8n Docs).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **n8n**, **lấy tài liệu n8n làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 04](bai-04-cai-dat-de-chuan-bi-hoc-ve-n8n.md) (Cloud vs self-host), [Bài 05](bai-05-node-la-gi.md) (node).

## 1. Tóm tắt

- Liên kết ứng dụng (credential) khác nhau giữa **n8n Cloud** (trang chủ) và **self-host** [00:03–00:42].
- **Cloud**: node Google (Sheets, Gmail, Drive…) có nút **Sign in with Google** — chọn tài khoản Google là xong, rồi đặt tên credential [01:03–02:37].
- **Self-host**: không có nút đăng nhập nhanh; phải tự tạo kết nối (**OAuth Redirect URL, Client ID, Client Secret**) theo **Open docs** của n8n hoặc video hướng dẫn trong docs [02:41–05:22].
- Từ bài sau giảng viên dùng **tài khoản self-host**, vì học xong học viên cũng dùng self-host [05:28–05:52].

```mermaid
flowchart LR
  N["Node Google (Sheets/Gmail/Drive…)"] --> CR["Tạo credential"]
  CR -->|"n8n Cloud"| SG["Sign in with Google → chọn tài khoản → đặt tên"]
  CR -->|"Self-host"| OD["Open docs: tạo Google Cloud project, Enable APIs, OAuth consent, Client ID/Secret"]
  OD --> CS["Dán Client ID + Client Secret, dùng OAuth Redirect URL"]
```

## 2. Mindmap (frame 001–002, nguyên văn)

Nhánh **Node**: Node là gì; **Liên kết ứng dụng với n8n → trang chủ (cloud) / selfhost**; Cơ chế lấy dữ liệu của node; Các node cơ bản hay dùng với n8n - Trigger Nodes / Data Processing Nodes / Logic Nodes / Integration Nodes / Utility Nodes.

## 3. Bản Cloud [00:42–02:37] (frame 003–009)

- Workflow thường "quanh quẩn" các node Google Sheets, Gmail, Google Drive, YouTube… [00:45–01:00].
- Thêm node **Google Sheets Trigger** (frame 005: Credential to connect with; Poll Times — Mode **Every Minute**; Document / Sheet **From list**; **Trigger On: Row Updated**; Include in Output: New Version) → tạo credential mới [01:03–01:30].
- Hộp **Google Sheets Trigger account** (frame 006): "Connect using: **OAuth2 (recommended)**" + nút **Sign in with Google**; ghi chú "Enterprise plan users can pull in credentials from external vaults." [01:30–01:48].
- Chọn tài khoản Google → cửa sổ cấp quyền "n8n.cloud muốn có quyền truy cập vào Tài khoản Google của bạn" (xem/quản lý tệp Google Drive, bảng tính Google Trang tính) → **Tiếp tục** → "**Account connected**" → đặt tên credential theo tài khoản [01:48–02:37].

## 4. Bản self-host [02:41–05:22] (frame 010–020)

- Tạo workflow mới trên self-host → node Google Sheets: **Triggers (3)** — On row added / On row updated / On row added or updated; **Actions (10)** [02:46–02:56].
- Tạo credential mới: chỉ có form tự điền (frame 011, nguyên văn): "Need help filling out these fields? **Open docs**"; "Connect using: OAuth2 (recommended)"; **OAuth Redirect URL** (URL callback của instance — "In Google Sheets Trigger, use the URL above when prompted to enter an OAuth callback or redirect URL."); **Client ID** *; **Client Secret** *; "Make sure you have enabled the following APIs & Services in the Google Cloud Console: Google Drive API, Google Sheets API." [02:56–03:24].
- Theo giảng viên: Cloud có 2 phương thức kết nối Google, self-host thì không — "phải tự làm kết nối" [03:00–03:19].
- **Open docs** (frame 014, n8n Docs "Google OAuth2 single service"): hộp "Note for n8n Cloud users — For the following nodes, you can authenticate by selecting **Sign in with Google** in the OAuth section: Google Calendar, Google Contacts, Google Drive, Google Mail, Google Sheets, Google Sheets Trigger, Google Tasks"; **Set up OAuth — There are five steps**: Create a Google Cloud Console project → Enable APIs → Configure your OAuth consent screen → Create your Google OAuth client credentials → Finish your n8n credential [03:21–03:43].
- Cuối trang có **video** "Getting Google OAuth Credentials for n8n" và mục Troubleshooting ("Google hasn't verified this app", "Google Cloud app becoming unauthorized") — làm theo thao tác trong video là kết nối được; không hiểu thì dịch sang tiếng Việt [03:43–03:56, 04:56–05:22].
- Áp dụng tương tự cho node khác trên self-host: ví dụ tìm **facebook** (Facebook Trigger, Facebook Graph API, Facebook Lead Ads Trigger), **Gmail** (Actions (26); credential Gmail account: OAuth2 (recommended) / Service Account) [04:00–04:50].
- Theo giảng viên: "cách kết nối rất dễ, không quá khó khăn" [05:18–05:22].

## 5. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức n8n | Kết luận |
|---|---|---|
| Cloud có nút Sign in with Google, kết nối nhanh | **Managed OAuth2**: "n8n Cloud users can use Managed OAuth2" cho Google Calendar/Contacts/Drive/Mail/Sheets/Sheets Trigger/Tasks — bấm **Sign in with Google**, "You don't need any more setup in the Google Cloud Console" | **Khớp** |
| Self-host phải tự làm kết nối | "Managed OAuth2 **isn't available for self-hosted** n8n users, nor for Google nodes not listed above. You must create a custom OAuth2 single service credential… creating an app in the Google Cloud Console and connecting it to n8n with a Client ID and Client Secret." | **Khớp** |
| Các bước theo Open docs | "Follow five steps": Google Cloud project → Enable APIs → OAuth consent screen → OAuth client credentials → Finish n8n credential | **Khớp** |
| Cloud "có 2 phương thức kết nối" | Màn hình Cloud: OAuth2 (recommended) + (với Gmail) Service Account | **Bổ sung**: trên Cloud vẫn có thể chuyển sang Custom OAuth2 thay vì Managed OAuth2 [INFERENCE từ docs: dropdown "switch to Custom OAuth2"] |

Nguồn: [n8n docs — Google OAuth2 single service](https://docs.n8n.io/integrations/builtin/credentials/google/oauth-single-service/).

## 6. Nội dung xác nhận hoặc bổ sung từ màn hình

- Form credential Cloud/self-host, trang docs và danh sách trigger/action chỉ có trên màn hình.
- **Không chép:** tài khoản Google/email dùng để liên kết, tên miền instance self-host, OAuth Redirect URL của instance, Client Secret (bị che).
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 7. Điểm đã xác minh / cần xem lại

- ASR: "sell hot/Shell Hot/SEO Hot/xeo hốt/Salesforce" = self-host; "l8n/N88/tấm nào" = n8n; "sinh quyết Google" = Sign in with Google; "OneRawPlate" = On row updated; "Open Đốc" = Open docs; "street/sticker/start/world start" ⚠ = Sheets/Sheets Trigger/Tasks…; "Google Flow/Ufollow" = workflow.
- ⚠ [04:13–04:28] giảng viên thử node Facebook rồi chuyển sang Gmail; không demo kết nối Facebook.
