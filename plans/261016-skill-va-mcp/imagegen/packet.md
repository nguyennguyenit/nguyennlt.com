# Constraint packet: ảnh "Skill và MCP qua từng round đo"

Bài: "Skill và MCP cho AI Agent: khi nào dùng, khi nào không" (nguyennlt.com, tiếng Việt, MOFU). Ảnh nằm ở H2 "Đo thế nào để biết skill + MCP đang chạy đúng?". Người đọc: đã dùng AI Agent, hiểu kỹ thuật vừa phải.

## Mục đích
So sánh thực tế: mỗi round đo đã đổi gì ở phía MCP và phía Skill, và kết quả thay đổi ra sao. Thông điệp chính: cú nhảy lớn nhất đến từ việc sửa MCP (R0 → R1); thêm skill đơn thuần chưa cải thiện (R2); kết quả tốt chỉ đến khi sửa cả hai phía dựa trên lỗi thật (R3 → R5c).

## Dữ kiện (CHÉP NGUYÊN VĂN, không thêm, không làm tròn)
Agent `tra`, model deepseek-v4.1-flash, Dewee tự host.

Bộ 24 câu (09/10/2026):
- R0 | MCP: 8 tool cũ | Skill: chưa có | 5 PASS · 2 gần đạt · 17 FAIL
- R1 | MCP: 7 tool mới | Skill: chưa có | 19 PASS · 4 gần đạt · 1 FAIL
- R2 | MCP: giữ nguyên | Skill: thêm 3 skill | 18 PASS · 2 gần đạt · 4 FAIL
- R3 | MCP: normalize tự tra tên | Skill: sửa theo lỗi R2 | 22 PASS · 2 gần đạt · 0 FAIL

Bộ 33 câu hồi quy (15/10/2026):
- R5 | MCP + Skill sau R4 | 27 PASS · 4 gần đạt · 2 FAIL (bịa tên)
- R5b | MCP: trả tên hiển thị (refNames) | Skill: chỉ lấy thuộc tính từ tool | 30 PASS · 1 gần đạt · 2 FAIL (sai dữ kiện)
- R5c | MCP: get_team trả build của đội | Skill: lấy build từ đúng đội | 30 PASS · 3 gần đạt · 0 FAIL

Ghi chú bắt buộc hiển thị nhỏ: "Hai bộ câu khác nhau (24 và 33 câu), không cộng dồn."

## Bố cục đề xuất
Timeline ngang 7 cột (R0, R1, R2, R3 | khoảng ngăn | R5, R5b, R5c), chia 2 nhóm có nhãn "Bộ 24 câu · 09/10" và "Bộ 33 câu · 15/10".
Mỗi cột: nhãn round; hai dòng nhỏ "MCP: …" (màu xanh dương) và "Skill: …" (màu tím/cam); một thanh xếp chồng PASS (xanh lá) / gần đạt (vàng) / FAIL (đỏ) đúng tỉ lệ; số ghi rõ dưới thanh.
Nhấn mạnh bằng chú thích tay: mũi tên R0→R1 "sửa MCP: +14 PASS"; R1→R2 "thêm skill: chưa cải thiện"; R5c "0 FAIL".
Tiêu đề trên cùng: "Skill và MCP qua từng round đo".

## Style (khớp 7 ảnh còn lại của bài)
Clean technical vector, nền trắng có lưới ô vuông rất nhạt, viền đen 3px bo góc, chữ sans-serif đậm (giống Inter), xanh dương #1d4ed8 làm màu nhấn, xanh lá / vàng / đỏ nhạt cho trạng thái. Phẳng, không gradient, không bóng 3D, không người, không logo, không watermark. Tỉ lệ 16:9 (1672×941 hoặc 1536×864).

## Ràng buộc chữ
- Toàn bộ chữ tiếng Việt có dấu, viết đúng chính tả như trên.
- Chỉ dùng chữ có trong packet. Không bịa nhãn, số, tên tool khác.
- Chữ đủ to để đọc trên mobile (tối thiểu tương đương 24px ở 1672 rộng).
