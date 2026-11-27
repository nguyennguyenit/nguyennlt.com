# DMT — Đáp án các bài kiểm tra (quiz) trong khoá

> Khoá "2025 | Digital Marketing Technical (Automation và AI) nâng cao" có 7 bài kiểm tra chặn bài học kế tiếp (đạt ≥ 80%, tối đa 5 lần làm). Đáp án dưới đây là đáp án **được hệ thống chấm đúng** (lấy từ trang xem lại bài làm hoặc từ lần làm đạt điểm tối đa), ghi ngày 26/10/2026. Thứ tự câu hỏi bị xáo trộn mỗi lần làm.

## 1. Chú ý về nội dung bài tập (sau Bài 01)

- Đồng ý quy định (đạt 80% mới xem tiếp; tối đa 5 lần) → **OK tôi đồng ý**.

## 2. Kiểm tra kiến thức cơ bản (sau Bài 04) — 4/4

| Câu hỏi | Đáp án đúng |
|---|---|
| n8n có thể dùng bằng những cách nào | Dùng trên trang chủ; Self host (tự dựng) |
| Sử dụng n8n trên trang chủ cần lưu ý gì? | Tài khoản thử nghiệm giới hạn 5 workflow được kích hoạt |
| Tài khoản n8n trên trang chủ khác self host là gì | Trang chủ kết nối app dễ hơn (kết nối trực tiếp); self host phải tạo kết nối riêng cho từng app theo hướng dẫn của n8n; self host rẻ hơn nhưng cần kỹ thuật vận hành |
| Trang chủ của n8n là gì? | n8n.io |

## 3. Kiểm tra kiến thức về kết nối ứng dụng với n8n (sau Bài 13) — 1/1

- Xem hướng dẫn kết nối ở đâu → phần **Open docs** khi tạo kết nối mới.

## 4. Kiểm tra kiến thức về node và workflow (sau Bài 19) — 9/10 (đạt)

| Câu hỏi | Đã chọn |
|---|---|
| Khởi chạy workflow khi có dữ liệu gửi đến từ API ngoài | Webhook Node |
| Gửi dữ liệu từ workflow đến một API REST | HTTP Request Node |
| Gửi email tự động | SMTP Node; Gmail Node |
| Xử lý dữ liệu JSON | Tất cả các phương án trên |
| Gửi dữ liệu từ Google Sheets đến API | Google Sheets Node + HTTP Request Node |
| Gửi yêu cầu HTTP đến API bên ngoài | HTTP Request Node |
| Điều kiện logic trong workflow | IF Node; Switch Node |
| Chạy workflow theo lịch cố định | Schedule Node |
| Chờ một khoảng thời gian | Wait Node |
| Lấy dữ liệu từ cơ sở dữ liệu SQL | Tất cả các phương án trên |

⚠ Lần làm này sai 1 câu nhưng không mở trang xem lại nên không biết câu nào.

## 5. Câu hỏi kiến thức Chatbot (sau Bài 27) — 10/10 ở lần 2

| Câu hỏi | Đáp án đúng |
|---|---|
| Set Attributes dùng để làm gì | Tạo thuộc tính mới; Đặt giá trị cho thuộc tính |
| Sequence dùng để làm gì | Đưa khách vào luồng chăm sóc; Xoá khách khỏi luồng chăm sóc tự động |
| `[=TIMENOW({{timezone}},"YYYY-MM-DD HH-mm-ss")]` | Lấy thời gian hiện tại và gửi tin nhắn nếu ở trong Messenger Text |
| Go To Block dùng để làm gì | Chuyển khách sang block khác; Chuyển sang các block khác nhau theo điều kiện |
| Messenger Dataset CAPI dùng để làm gì | Gửi dữ liệu mua hàng lên Dataset qua Conversion API; Gửi khách hàng tiềm năng lên Dataset |
| BOT API dùng để làm gì | Nhận dữ liệu từ nền tảng/phần mềm khác gửi về; Kích hoạt workflow automation mới khi có dữ liệu gửi về qua API |
| Tư duy sai lầm khi dùng chatbot | Chatbot có thể tự động chốt đơn và lên đơn trên phần mềm quản lý bán hàng; Nhắn tin cho tất cả khách hàng cũ |
| Chatbot dùng để làm gì | Tự động trả lời tin nhắn; Tự động trả lời bình luận; Kết nối dữ liệu từ phần mềm khác |
| JSON API dùng để làm gì | Gửi dữ liệu từ chatbot đến phần mềm khác; Có thể tra cứu thông tin với API |
| Gửi broadcast khả thi cho trường hợp nào | Tất cả khách hàng cũ và mới; Khách nhắn tin trong 24h; Khách đăng ký Marketing Message |

⚠ Đáp án "broadcast gửi được cho tất cả khách cũ và mới" mâu thuẫn với chính lời giảng Bài 23 ("chatbot không dùng để gửi tin cho khách hàng cũ") và với chính sách Meta (cửa sổ 24 giờ). Đây là đáp án hệ thống chấm, không phải kiến thức nên áp dụng.

## 6. Cơ chế gửi tin nhắn từ page cho nick cá nhân khi đặt hàng trên web (sau Bài 28) — 2/2

| Câu hỏi | Đáp án đúng |
|---|---|
| Khi nào gửi được tin từ page đến nick cá nhân khi đặt hàng trên web/landing | Phải có datatable chứa thông tin khách, đối chiếu đơn trên web trước, tồn tại mới gửi; Khách đã để lại SĐT trong tin nhắn trên page |
| Dùng cơ chế gì của bot | BOT API |

## 7. Câu hỏi về đẩy data cũ dataset (sau Bài 33) — 4/5 (đạt)

| Câu hỏi | Đã chọn |
|---|---|
| Cách hướng dẫn dùng được cho nền tảng nào | Smax.AI; Pancake – Poscake; Nhanh.vn; Haravan; Sapo; Kiotviet |
| Lưu ý khi đẩy bằng `business_messaging` | Phải đúng data đã nhắn tin với page; Không đẩy chéo giữa dataset; Hiện chỉ nhận sự kiện mua hàng và khách hàng tiềm năng trong tin nhắn |
| Yêu cầu của dataset khi đẩy data cũ | Dataset kết nối với page qua đơn vị partner; Data đẩy lên dataset nào phải khớp page (page liên kết dataset) |
| Đẩy dataset trong khoá bằng source nào | `business_messaging` |
| Đặc điểm khi đẩy data cũ cho Pancake | Bắt buộc dùng chat của Pancake và lên đơn trên Poscake thông qua Pancake |

⚠ Sai 1 câu, không mở trang xem lại nên không biết câu nào.
