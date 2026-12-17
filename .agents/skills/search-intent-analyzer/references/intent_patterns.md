# Intent Patterns Reference

Bảng pattern (tiếng Việt + tiếng Anh) nằm trong `../scripts/patterns.mjs`, là nguồn duy nhất; file này chỉ giải thích cách đọc chúng.

## Bảng trong `patterns.mjs`

| Hằng | Dùng cho |
|------|----------|
| `LOCAL_PATTERNS` | Local (danh sách regex; sub-intent suy từ `giá/bao nhiêu/chi phí` → Local-pricing, `đặt lịch/book/tư vấn` → Local-booking, còn lại Local-search) |
| `TRANSACTIONAL_PATTERNS` | Transactional: `[regex, sub-intent]` (Pricing, Purchase, Booking, Download, Signup) |
| `COMPARISON_PATTERNS` | Comparison: List-Top, Best-of, Comparison |
| `COMMERCIAL_PATTERNS` | Commercial: Review, Pros-Cons, Experience |
| `NAVIGATIONAL_BRANDS`, `NAVIGATIONAL_PATTERNS` | Navigational: Brand-search, Login, Official-site |
| `INFORMATIONAL_PATTERNS` | Informational: Definition, How-to, Why/Causes, Symptoms, General-info |

Muốn thêm/sửa từ tín hiệu thì sửa mảng tương ứng trong `patterns.mjs`, không sửa logic.

## Thứ tự ưu tiên

```
1. LOCAL         → có yếu tố địa lý thì Local thắng dù có "mua"
2. TRANSACTIONAL → "mua/giá/đặt" mạnh hơn "review"
3. COMPARISON    → "top/vs/tốt nhất" thắng Commercial
4. COMMERCIAL    → "review/đánh giá"
5. NAVIGATIONAL  → login/trang chủ, hoặc brand đứng riêng
6. INFORMATIONAL → "là gì/cách/tại sao"
```

Trong mỗi nhóm, pattern khớp đầu tiên thắng. Không nhóm nào khớp: keyword ≤ 2 từ → Commercial/Review (Low); dài hơn → Informational/General-info (Low). Brand kèm thông số (ví dụ "samsung galaxy s24") → Commercial/Pros-Cons (Medium).

## Ranh giới từ

Pattern viết theo cú pháp `re` của Python và được dịch bởi `compilePattern`: `\b` là ranh giới giữa ký tự chữ/số Unicode (kể cả có dấu) và ký tự khác, nên `\bgiá\b` không khớp trong "giáo trình". Keyword được chuẩn hoá (NFC, chữ thường, gọn khoảng trắng) trước khi khớp.

## Journey Stage mặc định

| Primary Intent | Stage | Ngoại lệ cần cân nhắc khi giải thích |
|----------------|-------|----------|
| Informational | TOFU | "cách điều trị/chữa" + tên bệnh cụ thể → có thể MOFU |
| Navigational | BOFU | Tìm hiểu brand lần đầu → có thể MOFU |
| Commercial | MOFU | — |
| Comparison | MOFU | "top X" + brand cụ thể → có thể BOFU |
| Local | BOFU | Chỉ "X ở đâu" (chưa rõ ý định mua) → có thể MOFU |
| Transactional | BOFU | — |

Script luôn gán stage mặc định; ngoại lệ chỉ ghi chú khi báo cáo.

## Confidence

- **High**: khớp pattern rõ ràng.
- **Medium**: brand + thông số (có thể nằm giữa Navigational và Commercial).
- **Low**: không khớp pattern nào, đoán theo độ dài; hoặc keyword đa nghĩa ("java", "apple"). Khi Low, nêu trong báo cáo hai cách hiểu khả dĩ.
