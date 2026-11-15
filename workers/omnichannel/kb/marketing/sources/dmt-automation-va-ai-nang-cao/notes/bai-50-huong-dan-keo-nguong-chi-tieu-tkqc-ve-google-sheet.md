# Bài 50 — DMT: Hướng dẫn kéo ngưỡng chi tiêu TKQC về Google Sheet

> Nguồn: `videos/Bài 50 DMT – Hướng dẫn kéo ngưỡng chi tiêu TKQC về Google Sheet.mp4` (04:59). Transcript: `transcripts/bai-50.md`. Ảnh màn hình: `frames/bai-50/` (16 khung hình: canvas n8n "Google Sheet", Gmail Trigger, credential Gmail, tab Cấu hình Google Sheet, node Google Sheets3, bản self-host).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **n8n** (Gmail Trigger, Google OAuth credentials, Google Sheets) và **Meta** (Ad Account), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 42](bai-42-gioi-thieu-ve-keo-du-lieu-facebook-ads-ve-google-sheet.md) (lý do không lấy ngưỡng/số dư qua API), [Bài 44](bai-44-huong-dan-setup-template-google-sheet.md) (tab Cấu hình), [Bài 46](bai-46-huong-dan-setup-workflow-keo-du-lieu-fb-ads-cho-google-sheet.md) (credential Google, self-host OAuth), [Bài 48](bai-48-huong-dan-day-them-du-lieu-can-thiet-ve-google-sheet.md) (thêm cột vào Sheet).

## 1. Tóm tắt

- Lấy **ngưỡng chi tiêu (ngưỡng thanh toán)** của TKQC từ **email hoá đơn thanh toán Facebook** gửi về Gmail — không qua Marketing API [00:03–01:24].
- Import 3 node mới (copy link trên video → dán vào canvas → Yes): **Gmail Trigger → Edit Fields → Google Sheets3** [00:15–00:36].
- **Gmail Trigger**: kết nối đúng Gmail **nhận hoá đơn thanh toán của Facebook**; mỗi Gmail một bộ node (copy bộ node rồi đổi credential) [00:36–03:22].
- Template cũ chưa có cột → tự thêm cột **"ngưỡng chi tiêu"** vào tab **Cấu hình** (hoặc clone template mới) [01:27–02:22].
- **Google Sheets3**: Append or Update Row, tab Cấu hình, khớp theo **ID_TKQC**, chỉ giữ cột **ngưỡng chi tiêu** [02:22–02:56].
- Bản **self-host**: credential Gmail phải điền **OAuth Client ID/Secret** theo hướng dẫn "Open docs" (khác Cloud có nút Sign in with Google) [03:22–04:40].

```mermaid
flowchart LR
  FB["Email hoá đơn thanh toán Facebook"] --> GT["Gmail Trigger: Message Received, mỗi phút, lọc from: Facebook"]
  GT --> EF["Edit Fields: ID_TKQC, ngưỡng chi tiêu"]
  EF --> GS["Google Sheets3: Append or Update Row, tab Cấu hình, khớp ID_TKQC"]
  GS --> COL["Cột 'ngưỡng chi tiêu' được cập nhật"]
  G2["Gmail thứ 2, 3…"] -.->|"copy bộ node, đổi credential"| GT
```

## 2. Import bộ node [00:03–00:36] (frame 001–002, 005)

- Bấm link phía trên video → copy liên kết → dán vào canvas workflow "Google Sheet" → **Yes** (import) [00:15–00:29].
- Xuất hiện 3 node: **Gmail Trigger** → **Edit Fields** (manual) → **Google Sheets3** (appendOrUpdate: sheet) (frame 005, 009) [00:29–00:36].

## 3. Gmail Trigger [00:36–01:24] (frame 003–004, 011, 014)

- Cấu hình (frame 011, 014): **Credential to connect with** (Gmail account); **Poll Times → Mode: Every Minute**; **Event: Message Received**; **Simplify**: tắt; **Filters → Search**: lọc email từ địa chỉ gửi thông báo của Facebook (`from:advertise-noreply@support.facebook.com`) — "Use the same format as in the Gmail search box".
- Bản Cloud: tạo credential **Gmail account** → **Sign in with Google** → chọn tài khoản (frame 004) [00:43–01:00].
- Theo giảng viên: Gmail cần kết nối là **email nhận hoá đơn thanh toán** Facebook gửi tới; có bao nhiêu email nhận hoá đơn thì connect hết [01:00–01:19].
- Khi có email mới, node lập tức **update** (frame 011: output JSON thô của email — headers `from`, `subject`, `x-facebook-notify: …billing_transaction_tip…`) [01:19–01:24].

## 4. Thêm cột "ngưỡng chi tiêu" & Google Sheets3 [01:27–02:56] (frame 006–008)

- Mở **Google Sheets3**, chọn lại file **"Facebook Ads to Sheet Share"** (file đã share trước đó), tab **Cấu hình** [01:27–01:42].
- Bản template cũ **chưa có cột này** → thêm cột mới tên **"ngưỡng chi tiêu"** (frame 007: cột nằm giữa `balance` và `payment_card`); hoặc clone lại template mới đã có sẵn cột [01:43–02:22].
- Node **Google Sheets3** (frame 008): Resource Sheet Within Document; Operation **Append or Update Row**; Document "Facebook Ads to Sheet Share"; Sheet **Cấu hình**; Mapping Column Mode **Map Each Column Manually**; **Column to Match On: ID_TKQC**; Values to Send: **ID_TKQC (using to match)** và **ngưỡng chi tiêu** (biểu thức lấy từ Edit Fields) ⚠ (đọc mờ) [02:27–02:52].
- Xoá các cột còn lại trong Values to Send, **chỉ để lại ngưỡng chi tiêu**; kéo trường `ID_TKQC` và `ngưỡng chi tiêu` từ input (Edit Fields) vào [02:30–02:52].
- Input mẫu từ **Edit Fields** (frame 008): hai trường `ID_TKQC` và `ngưỡng chi tiêu` (số) — cách tách từ email không được mở ra trong video ⚠.

## 5. Nhiều Gmail nhận hoá đơn [02:56–03:22] (frame 009–010)

- Mỗi Gmail một bộ: copy cụm node (Gmail Trigger → Edit Fields → Google Sheets3) → dán thành **Gmail Trigger1 → Edit Fields1 → Google Sheets4** → connect credential Gmail mới [03:02–03:22].

## 6. Bản self-host [03:22–04:40] (frame 012–016)

- Workflow trên host riêng (frame 012: "Template-Fb-Ads-Google-Sheet-Share-nguong-chi-…tkqc", Inactive) [03:43–03:52].
- Credential Gmail (frame 013): **Connect using: OAuth2 (recommended)** / Service Account; **OAuth Redirect URL** (…`/rest/oauth2-credential/callback`); **Client ID***, **Client Secret***; "Need help filling out these fields? Open docs" [03:52–04:19].
- Theo giảng viên: bấm **Open docs**, làm theo hướng dẫn/video — tạo app trên Google Cloud, điền Client ID/Secret; xong chọn credential đúng email, giữ cấu hình như bản Cloud [04:02–04:40].
- Hộp thoại "Close without connecting? You need to connect your credential for it to work" khi đóng chưa kết nối (frame 015).

## 7. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Ngưỡng chi tiêu không lấy qua API → lấy từ email hoá đơn | Meta Ad Account reference: không có trường ngưỡng thanh toán (đã kiểm ở [Bài 42](bai-42-gioi-thieu-ve-keo-du-lieu-facebook-ads-ve-google-sheet.md)); có `balance` "Bill amount due", `spend_cap`, `amount_spent` | **Khớp** lý do dùng email; ⚠ đây là cách gián tiếp — phụ thuộc định dạng email Facebook [INFERENCE] |
| Gmail Trigger: Message Received, Poll Times, Simplify, Search `from:` | n8n Gmail Trigger: "**Message Received**: The node triggers for new messages at the selected Poll Time"; "**Simplify**… simplified version… (turned on, default) or the raw data (turned off)"; "**Search**: Enter Gmail search refine filters, like `from:`" | **Khớp** |
| Self-host phải điền Client ID/Secret | n8n Google OAuth2 single service (đã kiểm ở Bài 46): Cloud có Managed OAuth2 "Sign in with Google"; self-host tạo OAuth app trên Google Cloud | **Khớp** |
| Append or Update Row khớp ID_TKQC | n8n Google Sheets: Append or Update Row cần **Column to match on** | **Khớp** |
| Poll mỗi phút | — | ⚠ Mỗi lần poll có thể tính một execution nếu có email mới; trên Cloud Starter cần để ý hạn mức [INFERENCE] |
| Kết nối Gmail cá nhân để đọc email | Google OAuth với quyền Gmail đọc toàn bộ hộp thư | ⚠ Nên dùng **Gmail riêng chỉ nhận hoá đơn** (giảm phạm vi dữ liệu bị đọc) [INFERENCE] |

Nguồn: [n8n — Gmail Trigger node](https://docs.n8n.io/integrations/builtin/trigger-nodes/n8n-nodes-base.gmailtrigger/); [n8n — Google OAuth2 single service](https://docs.n8n.io/integrations/builtin/credentials/google/oauth-single-service/); [n8n — Google Sheets: Sheet Within Document operations](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.googlesheets/sheet-operations/); [Meta — Ad Account reference](https://developers.facebook.com/docs/marketing-api/reference/ad-account).

## 8. Nội dung xác nhận hoặc bổ sung từ màn hình

- Cấu hình Gmail Trigger, Google Sheets3, credential self-host chỉ có trên màn hình.
- **Không chép:** các email Google trong hộp chọn tài khoản (frame 004), email credential (frame 014), nội dung/headers email hoá đơn (frame 011: địa chỉ nhận, message-id, mã giao dịch), **ID TKQC và giá trị ngưỡng** (frame 008), Client Secret, OAuth Redirect URL/domain self-host, subdomain n8n Cloud, link template.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 9. Điểm đã xác minh / cần xem lại

- ASR: "tài khoản đoàn cáo" = tài khoản quảng cáo; "của follow" = workflow; "ngữ chi tiêu" = ngưỡng chi tiêu; "có nét/con đấy" = connect; "copy kịch nốt" = copy cụm node; "bản xe hót" = self-host; "tặng game mới" ⚠; "con nít" = connect; "đẹp của bọn này của Google" ⚠ = app trên Google Cloud.
- ⚠ Video không mở node **Edit Fields** để cho thấy biểu thức tách ID_TKQC và ngưỡng từ email.
- ⚠ Chưa rõ email Facebook nào chứa ngưỡng (biên lai thanh toán khi chạm ngưỡng?) — giảng viên chỉ nói "email nhận hoá đơn thanh toán".
- ⚠ Đoạn hướng dẫn self-host (03:22–04:40) ASR rất nhiễu.
