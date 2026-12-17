# Vietnamese-specific handling

Ghi chú các đặc thù khi clean keyword tiếng Việt.

## Unicode composition

Tiếng Việt có 2 cách lưu dấu trong Unicode:

- **NFC (composed)**: mỗi ký tự có dấu là 1 codepoint. Ví dụ: `"à"` = `\u00E0`.
- **NFD (decomposed)**: ký tự cơ bản + combining mark. Ví dụ: `"à"` = `a` (`\u0061`) + `\u0300`.

Cả 2 đều hiển thị giống nhau nhưng **KHÁC NHAU khi so sánh string**. Đây là nguyên
nhân duplicate ẩn: user có 2 keyword nhìn giống nhau nhưng máy báo là khác.

Script luôn NFC hoá đầu tiên để loại bỏ khác biệt này. Không cần lo khi làm
việc bình thường, nhưng quan trọng khi debug "tại sao cái này không dedup".

## Chuẩn hoá bỏ dấu

Hàm `strip_accents` dùng trong:
- Key để group variants
- Chuỗi để so sánh fuzzy

Quy định: chỉ strip trong **logic nội bộ**, KHÔNG GHI RA OUTPUT. Output (sheet
Cleaned) luôn giữ dấu ban đầu của user.

## Các biến thể phổ biến cần nhớ

User upload keyword thường có nhiều cách viết giống nhau về mặt ý nghĩa:

| Nhóm | Biến thể |
|---|---|
| Dấu/không dấu | `niềng răng` = `nieng rang` |
| Cách nối dấu chấm | `tp hcm` = `tp.hcm` = `tphcm` |
| Viết hoa/thường | `Nha Khoa` = `nha khoa` = `NHA KHOA` |
| Gạch nối | `nha-khoa-vi-du` = `nha khoa vi du` |
| Khoảng trắng thừa | `nha  khoa` (2 space) = `nha khoa` |
| Viết tắt | `bv` = `bệnh viện`, `tp` = `thành phố` |

Script xử lý tốt 1–5. Riêng **viết tắt** (case 6) KHÔNG được xử lý tự động vì
rất rủi ro – `"bv"` có thể là "bệnh viện" nhưng cũng có thể là tên riêng.
Nếu user muốn xử lý, nên làm thủ công qua find-replace sau khi clean.

## Stopwords tiếng Việt

Danh sách stopword trong script bao gồm:
- Đại từ xưng hô: tôi, bạn, nó, họ, chúng, ta…
- Từ nối: và, hoặc, nếu, thì, nhưng…
- Giới từ: của, cho, với, từ, đến, trên…
- Số đếm: một, hai, ba (thường không phải keyword chính)
- Từ chỉ định: này, đó, kia…

**Danh sách này KHÔNG làm stopword trong keyword SEO** – chỉ dùng để phát hiện
keyword "chỉ gồm stopword". Ví dụ `"của và"` là `stopwords_only` sẽ bị loại.

Nhưng `"cửa hàng thời trang"` vẫn được giữ vì "hàng" và "thời trang" không phải
stopword.

## Quy tắc đặc biệt

### Tên riêng có dấu

Tên người, tên thương hiệu như `"Hồng Ngọc"`, `"Ví Dụ"` cần được giữ nguyên
dấu khi xuất ra. Script đã xử lý đúng bằng cách chọn canonical có dấu nếu
volume ngang nhau.

### Tên địa danh viết tắt

`tp hcm`, `tp.hcm`, `tphcm`, `tp. hcm` thường bị user nhập khác nhau. Với ngưỡng gộp
mặc định (97 cho `vi`), các biến thể này thường chỉ được flag ở sheet Needs_review
(ví dụ `tp hcm` vs `tphcm` ≈ 93), không tự gộp. Nếu user yêu cầu "merge mạnh hơn" thì
hạ `--fuzzy-threshold` (kèm `--fuzzy-review-threshold` thấp hơn hoặc bằng).

### Keyword có số (năm, giá)

- `"nha khoa 2024"` – giữ
- `"2024"` – loại (`numeric_only`)
- `"nha khoa tphcm gia 100k"` – giữ

Rule `numeric_only` chỉ match khi TOÀN BỘ là số, nên không bị false positive.

## Gặp từ ghép bị tách

Một số IME (input method) có thể tách từ ghép tiếng Việt thành âm rời:
`"ô"` = `"o" + "^"`. Sau khi qua NFC, các ký tự này được gộp lại. Nếu vẫn còn
ký tự lạ sau normalize (ví dụ vì input có ký tự hỏng), rule `junk_chars`
sẽ bắt được.
