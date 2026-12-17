# Content Mapping Reference

Các bảng mapping nằm trong `../scripts/patterns.mjs`, là nguồn duy nhất. Khoá của bảng theo cặp (Primary, Sub) có dạng `"Primary|Sub"`, ví dụ `"Transactional|Pricing"`.

| Hằng | Nội dung |
|------|----------|
| `CONTENT_TYPE_MAP` | (Primary, Sub) → Content Type; không có thì "Blog post" |
| `SERP_MAP` | (Primary, Sub) → SERP features dự đoán; không có thì Featured Snippet; People Also Ask |
| `H1_MAP` | (Primary, Sub) → mẫu H1, placeholder `{kw_title}`, `{kw_clean}`, `{year}` |
| `DEFAULT_JOURNEY` | Primary → TOFU/MOFU/BOFU |
| `INDUSTRY_KEYWORDS` | Ngành → từ tín hiệu; ngành có nhiều tín hiệu khớp nhất thắng, hoà thì ngành khai báo trước; không khớp → `Generic` |
| `PAIN_POINTS_BY_INDUSTRY` | Ngành → 5 nỗi đau (lấy 5 đầu) |
| `CONTENT_GAP_GENERIC` | Kho gợi ý content gap chung (3 đầu dùng làm mặc định) |

## Content gap theo intent

Logic chọn nằm ở hàm `contentGap` trong `../scripts/analyze-intent.mjs`: Comparison (bảng so sánh, video, calculator), Transactional/Pricing (bảng giá minh bạch, calculator, FAQ chi phí), Local (nội dung theo địa phương, bảng giá, review tổng hợp), Commercial (case study, review tổng hợp, xử lý tình huống xấu), Informational (How-to: video, infographic, FAQ; còn lại: expert interview, nghiên cứu gốc, nội dung cập nhật). Các intent khác lấy 3 mục đầu của `CONTENT_GAP_GENERIC`.

## H1

`generateH1` bỏ từ tín hiệu ở đầu/cuối keyword (`mua`, `giá`, `cách`, `review`, `top N`, `… là gì`, `… ở đâu`, năm cuối…) trước khi điền mẫu, để H1 không bị lặp ("Giá giá niềng răng"). Năm trong H1 là năm của `--date`.
