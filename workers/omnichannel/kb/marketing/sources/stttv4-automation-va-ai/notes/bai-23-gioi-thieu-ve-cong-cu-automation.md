# Bài 23 — STTTv4: Giới thiệu về công cụ automation

> Nguồn: `videos/Bài 23 STTTv4 – Giới thiệu về công cụ automation.mp4` (04:14). Transcript: `transcripts/bai-23.md`. Ảnh màn hình: `frames/bai-23/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của công cụ (n8n, Zalo OA/ZNS, Meta), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.

## 1. Tóm tắt

- Mở đầu **khoá n8n cơ bản** trong STTTv4; gần đây giảng viên dùng n8n rất nhiều [00:03–00:28].
- Theo giảng viên: n8n là công cụ **automation "low code"** (có code nhưng ở mức cơ bản); trước dùng **Make** và **Integromat** ⚠, nay chuyển sang n8n vì **tự host rẻ hơn nhiều** và **"open source"**, cộng đồng phát triển nhanh, nhiều node [00:28–01:38].
- Ưu điểm: **rẻ**; nhược điểm: **khó hơn** Make; làm chủ được thì "cực kỳ mạnh", làm được nhiều hơn Make [01:38–02:30].
- Giảng viên có hệ thống **10 host** n8n (2 host backup); học viên có thể **mua tài khoản** host của giảng viên **2 triệu/năm**, "không giới hạn" — so với n8n Cloud **Starter $20 / Pro $50 mỗi tháng** (~500 nghìn–1 triệu/tháng) [02:38–03:47].
- **Đối chiếu n8n**: n8n **không tự gọi là open source** mà là **fair-code** (Sustainable Use License); bản tự host chỉ cho **mục đích nội bộ / phi thương mại**; cung cấp n8n cho khách hàng dựng workflow cần **thỏa thuận thương mại** với n8n (mục 5).

## 2. Mind map "Khóa học n8n cơ bản" (frame 001, 003–010, chép nguyên văn)

```mermaid
flowchart LR
  K["Khóa học n8n cơ bản"] --> G["Giới thiệu"]
  K --> N["Nguyên tắc khi dùng (12)"]
  K --> M["Mẹo khi dùng n8n (8)"]
  K --> W["Một số workflow hay dùng (3)"]
  G --> A["n8n là gì"]
  A --> A1["automation lowcode"]
  A --> A2["opensource là ntn"]
  A --> A3["ưu, nhược điểm"]
  G --> C["Các thành phần trong n8n"]
  C --> C1["Node là gì"]
  C --> C2["Danh mục các node trong n8n"]
  C2 --> C3["Các node hay dùng trong n8n (31)"]
```

(Số trong ngoặc là số nhánh con đang thu gọn trên màn hình.)

## 3. n8n là gì (theo giảng viên) [00:28–02:30] (frame 002–007)

- Trang chủ **n8n.io**: "Secure, AI-native workflow automation — The world's most popular workflow automation platform for technical teams" (frame 002).
- n8n là **automation low code**: có code nhưng ở mức cơ bản [00:38–00:57].
- Các công cụ tương tự: **Make (make.com)** — automation no code; công cụ trước đó giảng viên dùng ⚠ "Inter" (có thể là **Integromat**, tên cũ của Make) [00:57–01:22].
- Lý do chuyển sang n8n: **tự host rẻ hơn rất nhiều**; "open source" nên cộng đồng phát triển nhanh, nhiều node/ứng dụng [01:22–01:38].
- **Ưu**: rẻ. **Nhược**: khó hơn Make một chút; học hết khoá sẽ làm chủ được [01:43–02:06].
- Làm chủ thì "cực kỳ mạnh", làm được nhiều thứ hơn Make; ai quan tâm tối ưu, digital, automation nên chú ý n8n [02:06–02:38].

## 4. Hosting và chi phí [02:38–03:47] (frame 008)

- n8n tự cài trên **host riêng** được; hệ thống của giảng viên **10 host**, trong đó **2 host backup**, "anh em chạy khá nhiều" [02:38–03:04].
- Ai muốn thực hành có thể **liên hệ giảng viên mua tài khoản** [03:04–03:17].
- Bảng giá n8n Cloud trên màn hình (frame 008, trả theo năm, "20% OFF"):

| Gói | Giá | Giới hạn | Ghi chú |
|---|---|---|---|
| Starter | $20/month | 2.5k workflow executions (unlimited steps); 5 active workflows (unlimited test ones) | Hosted by n8n; Forum support, Unlimited users, Collaborate on workflows |
| Pro (Recommended) | $50/month | 10k workflow executions; 15 active workflows | Hosted by n8n; thêm Execution search, Global variables, Debug in editor, Workflow history, Admin roles |
| Enterprise | Contact us | unlimited workflow executions; up to unlimited active workflows | Self-hosted (or hosted by n8n); SSO SAML and LDAP, Log streaming, Environments, Version control using Git, External secret store integration, Audit Logging, External storage in S3, Dedicated support with SLA, Invoice billing |

- Theo giảng viên: Starter/Pro ~**500 nghìn–1 triệu/tháng** là "khá đắt"; host của giảng viên **2 triệu/năm**, chạy "không giới hạn" [03:17–03:47].
- Phần sau hướng dẫn chi tiết n8n [03:47–03:50].

## 5. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức (n8n Docs — Community license) | Kết luận |
|---|---|---|
| "n8n là OpenSource" | "according to the Open Source Initiative (OSI), open source licenses can't include limitations on use, so **we do not call ourselves open source**"; n8n dùng **Sustainable Use License** và **n8n Enterprise License**, theo mô hình **fair-code** (mã nguồn công khai nhưng **giới hạn thương mại**) | **Sai thuật ngữ**: n8n là **source-available / fair-code**, không phải open source theo OSI |
| Tự host n8n trên host riêng | Sustainable Use License cho phép dùng/sửa **chỉ cho mục đích kinh doanh nội bộ** hoặc phi thương mại/cá nhân; phân phối chỉ khi **miễn phí, phi thương mại** | Tự host để chạy workflow **cho chính doanh nghiệp mình** là được phép |
| Học viên **mua tài khoản** trên host n8n của giảng viên (2 triệu/năm, "không giới hạn") | "Provided you are using n8n for internal business purposes, and **not making n8n available to your customers for them to connect their accounts and build workflows**…"; dùng ngoài phạm vi license phải **ký thỏa thuận thương mại** với n8n | Bán quyền truy cập n8n cho người khác tự dựng workflow **nằm ngoài phạm vi Sustainable Use License** nếu không có thỏa thuận với n8n — người mua nên hỏi rõ bên cung cấp đã có giấy phép thương mại chưa, hoặc dùng n8n Cloud / tự host cho doanh nghiệp mình |
| Bảng giá Starter $20, Pro $50 | Trang Pricing n8n.io trên màn hình (09/2024) | Giá có thể đã đổi; kiểm tra lại trang Pricing hiện hành |
| "Khó hơn Make", "mạnh hơn Make" | — | Nhận định của giảng viên |

Nguồn: [n8n Docs — Community license (Sustainable Use License, fair-code, "Is n8n open source?")](https://docs.n8n.io/n8n-community-license); [n8n — LICENSE.md](https://github.com/n8n-io/n8n/blob/master/LICENSE.md).

## 6. Nội dung xác nhận hoặc bổ sung từ màn hình

- Mind map "Khóa học n8n cơ bản" trên Lark (workspace "SiliconZ Company"), trang chủ n8n.io và bảng Pricing — chỉ có trên màn hình.
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 7. Điểm đã xác minh / cần xem lại

- "N88N", "nở tấm n", "Do tấm n", "hot tấm n" = **n8n**; "hot", "Hot" = host.
- "Automation Now Code" = no code/low code (màn hình ghi "automation lowcode").
- "con Mac", "Mac.com", "con Mech" = **Make** (make.com).
- "con Inter" [01:09–01:17] ⚠ — có thể là **Integromat** (tên cũ của Make) hoặc một công cụ khác.
- "nốt" = node; "đám lời" [02:06] ⚠.
