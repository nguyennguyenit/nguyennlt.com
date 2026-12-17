# Cleaning Rules Reference

Tài liệu này giải thích chi tiết từng quy tắc trong `scripts/clean.mjs` để
bạn có thể giải thích cho user vì sao 1 keyword bị loại/gộp, hoặc chỉnh sửa
quy tắc khi cần.

## Thứ tự xử lý

Pipeline chạy theo thứ tự này và KHÔNG THAY ĐỔI được:

1. **Normalize** (`normalize_keyword`) – biến `original` thành `keyword` đã chuẩn.
2. **Junk filter** (`detect_junk_reason`) – mark rác, set `kept=False`, `reason=<lý_do>`.
3. **Off-topic filter** (`detect_off_topic`) – suy chủ đề chính của dataset, loại keyword không chứa core token nào.
4. **Exact dedup** (`dedup_exact`) – sau normalize, bản nào trùng với bản đã gặp → removed, canonical trỏ về bản giữ.
5. **Fuzzy dedup** (`dedup_fuzzy`) – so sánh trên version bỏ dấu, Levenshtein ratio >= threshold → merge.
6. **Group variants** (`group_variants`) – group các bản kept có cùng canonical-form, chọn bản "đẹp nhất" làm canonical.
7. **Resolve canonical chains** – nếu A → B → C, resolve A → C.

Thứ tự quan trọng: junk được lọc trước off-topic, off-topic trước dedup.
Nếu off-topic chạy sau dedup, keyword lạc chủ đề có thể bị gộp fuzzy vào
canonical in-topic và kéo chất lượng xuống.

## Chi tiết từng bước

### Normalize

```
"Nhà khoa   Ví  Dụ!!!"
    ↓ NFC Unicode
"Nhà khoa   Ví  Dụ!!!"
    ↓ lowercase
"nhà khoa   ví  dụ!!!"
    ↓ bỏ ký tự đặc biệt (giữ chữ có dấu, số, space, gạch)
"nhà khoa   ví  dụ   "
    ↓ collapse spaces + trim
"nhà khoa ví dụ"
```

Dấu tiếng Việt (á, ạ, ả, ấ…) được giữ nguyên. Lý do: user thường muốn xuất
ra dạng có dấu để dùng trong content. Nếu muốn bỏ dấu, dùng bước canonicalize
riêng (đã có `stripAccentsPy` trong script).

NFC Unicode xử lý trường hợp có dấu bị tách rời: `"a\u0300"` (a + combining grave)
được gộp thành `"à"` (single codepoint). Đây là vấn đề phổ biến khi copy từ PDF
hay từ một số trình soạn thảo.

### Junk filter – các reason

| reason | điều kiện | ví dụ |
|---|---|---|
| `empty` | sau normalize là chuỗi rỗng | `"@#$%^"` → `""` |
| `too_short` | `len(keyword) < min_length` (default 2) | `"a"`, `"x"` |
| `too_long` | `len(keyword) > max_length` (default 80) | chuỗi nối dài `>80` ký tự |
| `numeric_only` | chỉ chứa số + dấu phân tách | `"123"`, `"2024"`, `"1,234.5"` |
| `url` | match regex URL | `"https://abc.com"`, `"www.xyz.vn"`, `"abc.com"` |
| `email` | có dạng `x@y.z` | `"info@site.vn"` |
| `stopwords_only` | tất cả tokens là stopword | `"la"`, `"cua va"` |
| `junk_chars` | sau normalize vẫn có ký tự không hợp lệ | hiếm, thường là bug |
| `off_topic` | không chứa core token nào của dataset | `"pha lê"` trong dataset về niềng răng |
| `outdated_year` | gắn năm < `current_year - cutoff` (default cutoff 2) | `"bảng giá 2020"` chạy trong năm 2026 |

Email được check TRƯỚC URL vì regex URL cũng match email (do email có domain
`.com`/`.vn`).

### Outdated year – keyword gắn năm quá cũ

Keyword SEO thường gắn năm (`"bảng giá 2020"`, `"xu hướng 2022"`) để bắt intent "thông tin cập nhật theo năm". Sau 1–2 năm, các keyword này mất giá trị tìm kiếm vì user chuyển sang `2024`/`2025`.

Rule `outdated_year`:
- Tìm token dạng 4 chữ số (`19xx` hoặc `20xx`) trong keyword normalize.
- Nếu year lớn nhất `< current_year - cutoff` (default cutoff = 2) → loại với reason `outdated_year`.
- Ví dụ trong 2026 với cutoff 2: year < 2024 bị loại. `"bảng giá 2020"` → loại, `"bảng giá 2024"` → giữ.

Các flag điều chỉnh:
- `--no-outdated-year`: tắt rule hoàn toàn.
- `--outdated-year-cutoff N`: đổi ngưỡng. 0 = loại mọi năm không phải hiện tại. 5 = thoáng hơn, chỉ loại năm quá 5 năm.

Rule này KHÔNG xử lý trường hợp năm là một phần thực của keyword (vd tên sản phẩm `"iPhone 2020"` — nhưng rất hiếm gặp trong SEO Vietnamese). Nếu gặp false positive kiểu này, dùng `--no-outdated-year` và lọc thủ công.

### Off-topic – cách hoạt động chi tiết

Rule này phát hiện keyword lạc khỏi chủ đề chính của dataset. Phù hợp khi
user export keyword từ công cụ SEO và có vài keyword "lạc" lọt vào do
thuật toán suggestion. Thiết kế **conservative** – chỉ cắt khi tự tin, mặc
định không áp dụng cho dataset đa chủ đề.

**Auto-infer (mặc định, khi user không cho topic-seeds):**

1. Tokenize tất cả keyword còn kept sau junk filter: bỏ dấu, lowercase, split
   theo non-alnum, bỏ stopword, bỏ token ngắn ≤ 1 ký tự và token chỉ có số.
2. Đếm document frequency (DF) của mỗi token.
3. **Gate 1 – kiểm tra mức tập trung chủ đề**: lấy DF cao nhất (max_df). Nếu
   `max_df / total < topic_threshold_pct%` (default 30%), coi dataset không
   có chủ đề thống nhất → bỏ qua, không cắt. Đây là lý do dataset BĐS đa
   chủ đề (mua nhà, thuê căn hộ, đất nền…) không bị cắt bừa.
4. **Gate 2 – popularity threshold**: ngưỡng để 1 token được coi là "in-topic"
   là `max(2, max_df * 0.15)`. Nghĩa là nếu chủ đề chính xuất hiện 73 lần,
   ngưỡng là 11 – token phải xuất hiện trong ít nhất 11 keyword mới được
   coi là in-topic.
5. Với mỗi keyword: lấy DF cao nhất trong các token của nó. Nếu `< ngưỡng`
   → `off_topic`.

Ví dụ với dataset niềng răng (75 keyword, max_df = 73):
- Token `niềng`, `răng`, `mắc`, `cài`, `sứ` ~ 73 lần → in-topic.
- `"pha lê"` → tokens `{pha, le}`, max DF = 1 < 11 → `off_topic`.
- `"giá niềng răng mắc cài sứ"` → chứa `niềng` (DF 73) → giữ.

**Topic seeds (user override):**

Khi user truyền `--topic-seeds "niềng răng,nha khoa"`, bỏ qua auto-infer
và dùng seeds làm core. Token của seed cũng được tokenize giống như keyword
(bỏ dấu, split, bỏ stopword). Ví dụ seed `"niềng răng"` → core = `{nieng, rang}`.
Khi có seeds, một keyword bị coi là off-topic nếu không chứa bất kỳ core
token nào (match chặt hơn auto-infer vì user đã biết chủ đề).

**Khi nào rule này KHÔNG chạy:**

- `cfg.off_topic = False` (flag `--no-off-topic`).
- Dataset < 10 keyword kept và không có topic-seeds (quá nhỏ để suy chủ đề).
- Max DF ratio < `topic_threshold_pct` (dataset đa chủ đề). Với default 30%,
  dataset cần có ít nhất 1 token xuất hiện trong ≥30% keyword.

**Tinh chỉnh:**

- Dataset có 2–3 chủ đề con (vd: `niềng răng` và `chỉnh nha` cùng ngành) →
  `--topic-seeds "niềng răng,chỉnh nha,nha khoa"` để ghép tất cả vào core.
- User than "cắt nhầm keyword liên quan" → dùng `--topic-seeds` rõ ràng hoặc
  `--no-off-topic`.
- User than "còn sót off-topic" → hạ `--topic-threshold-pct` xuống 20 để
  kích hoạt rule trên dataset lỏng hơn.
- Dataset đa chủ đề quá rộng (content portal, SEO tool dump) → luôn dùng
  `--no-off-topic`, hoặc tách dataset theo chủ đề con rồi chạy từng batch.

### Exact dedup

Sau normalize, 2 keyword giống hệt nhau → gộp volume, giữ bản đầu tiên.

```
input:                  kept (volume):        removed:
Nha khoa VA (100)       nha khoa va (175)     nha khoa va
nha khoa va (50)                              NHA KHOA VA
NHA KHOA VA (25)
```

### Fuzzy dedup với 2 ngưỡng

Chỉ chạy khi có >= 10 kept records (tránh người dùng nhập 5 keyword bị cắt nhầm).

Thuật toán:
1. **Blocking**: nhóm theo từ đầu tiên sau khi bỏ dấu. Giảm từ O(n²) xuống O(n·k²) với k là kích thước trung bình của block.
2. **Levenshtein ratio** trên phiên bản bỏ dấu.
3. Loại bỏ cases khác nhau > 5 ký tự.

**Hai ngưỡng (quan trọng):**
- `fuzzy_threshold` (default **97 cho vi**, **95 cho en/mixed**): vượt ngưỡng → auto-merge, coi là duplicate thật. Tiếng Việt cần chặt hơn vì nhiều cặp khác nghĩa nhưng gần giống sau khi bỏ dấu (vd `hô` (vẩu) vs `hóp` (móm), `thỏ`, `chó` cùng strip thành `ho`/`hop`/`tho`/`cho` nên similarity rất cao dù khác nghĩa hoàn toàn).
- `fuzzy_review_threshold` (default **92**): trong khoảng `[92, fuzzy_threshold)` → flag-for-review, giữ cả hai nhưng đánh dấu để user kiểm tra (xuất ra sheet `Needs_review`). Cửa sổ thực tế: **92-96** với `vi` (gộp từ 97), **92-94** với `en`/`mixed` (gộp từ 95). Đặt bằng `fuzzy_threshold` thì cửa sổ rỗng, tức tắt review.
- `< 92`: bỏ qua, coi là khác nhau.

Ví dụ similarity trên phiên bản bỏ dấu:
- `"nha khoa vi du"` vs `"nha khoa vi du"` → 100 → auto-merge
- `"nieng rang invisalign"` vs `"niềng răng invisalign"` → ~100 → auto-merge
- `"nha khoa tp hcm"` vs `"nha khoa tphcm"` → ~93 → flag-for-review (không auto-merge)
- `"niềng răng mắc cài sứ là gì"` vs `"niềng răng mắc cài sứ giá"` → 92 → flag-for-review (đây là case intent khác nhau, expert giữ riêng)
- `"nieng rang mac cai"` vs `"nieng rang khay trong"` → ~50 → bỏ qua

**Lý do có 2 ngưỡng:** threshold đơn cũ (92) gây false positive cho dataset có cụm gốc dài chung. Ví dụ tất cả keyword đều bắt đầu bằng "niềng răng mắc cài sứ" thì suffix khác nhau ("giá" vs "là gì") vẫn cho similarity ~92% dù intent hoàn toàn khác. Dùng 2-tier: auto-merge chặt hơn (97 cho vi, 95 cho en/mixed), còn case mơ hồ thì để user quyết qua sheet Needs_review.

**Tinh chỉnh:**
- User than "gộp nhầm nhiều": giữ default (vi đã là 97) hoặc tăng `--fuzzy-threshold` (en/mixed: 97).
- User than "còn sót trùng": hạ `--fuzzy-threshold`, ví dụ 92 (quay về behavior cũ; ngưỡng review nên đặt thấp hơn hoặc bằng để còn cửa sổ).
- User than "Needs_review có quá nhiều": tăng `--fuzzy-review-threshold 94` (vi: chỉ còn cặp 94-96; en/mixed: chỉ 94).
- User muốn tắt review, chỉ auto-merge: đặt `--fuzzy-review-threshold` bằng ngưỡng gộp: 97 với `vi`, 95 với `en`/`mixed` (hoặc `--review-cap 0`).

### Group variants

Key group = `canonicalize_for_match(keyword)` = `strip_accents` + bỏ non-alnum + collapse space.

Trong mỗi group, canonical được chọn theo ưu tiên:
1. Volume cao nhất
2. Có nhiều dấu tiếng Việt nhất (để giữ dạng chính thống có dấu)
3. Dài nhất

Thuật toán có chú ý keep diacritic đẹp: giữa `"nieng rang"` (không dấu) và
`"niềng răng"` (có dấu) có cùng volume, sẽ chọn có dấu làm canonical.

### Resolve canonical chains

Sau tất cả dedup, có thể xảy ra chain A → B nhưng B lại bị merge → C. Bước này
đi theo chain để ensure mọi record đều trỏ đến canonical kept cuối cùng.

## Customization thường gặp

- **Ngành có nhiều ký tự đặc biệt** (ví dụ: code IT `"c++"`, `"c#"`): tăng `min_length`, hoặc tạm thời bypass rule `junk_chars` bằng cách thêm ký tự vào regex.
- **Ngành tài chính / thống kê**: user có thể muốn giữ keyword chỉ có số (`--keep-numeric`).
- **Ngành hợp đồng / pháp lý**: giữ stopword để cụm từ có nghĩa (`--keep-stopwords`).
- **Danh sách nhỏ (< 50 keyword)**: luôn dùng `--no-fuzzy` để tránh cắt nhầm.
- **Danh sách lớn (> 10k keyword)**: tăng `fuzzy-threshold` lên 97 để bớt load.

## Scaling – xử lý dataset lớn

Skill tự scale theo kích thước dataset (`auto_tune=True` mặc định). Tắt bằng `--no-auto-tune`.

**Bảng auto-tune** (áp dụng sau exact dedup để biết size thật):

| Dataset size (kept sau exact dedup) | Ngưỡng review | Review cap |
|---|---|---|
| < 500 | 92 (user đặt) | không cap |
| 500-1999 | 92 (user đặt) | 100 |
| 2000-4999 | nâng lên 94 nếu đang thấp hơn | 50 |
| >= 5000 | = ngưỡng gộp (cửa sổ rỗng, tắt review) | 0 |

Ngưỡng gộp (`fuzzy_threshold`) không đổi: 97 cho `vi`, 95 cho `en`/`mixed`. Cửa sổ review còn lại là `[ngưỡng review, ngưỡng gộp)`, ví dụ 94-96 với `vi` và chỉ 94 với `en`/`mixed` ở dải 2000-4999.

**Lý do**: dataset càng lớn, càng nhiều cặp "hơi giống" ngẫu nhiên (do chia sẻ cụm gốc chung). Ở 5000 unique keyword cùng chủ đề, mình từng thấy 600+ review flags ở threshold 92 — user không thể xem xuể. Nâng threshold lên 94 và cap ở 50 lọc được phần lớn noise, chỉ giữ các cặp đáng cân nhắc nhất.

**Ranking khi exceed cap** (`apply_review_flags`):
1. Similarity giảm dần (96 > 95 > 94 > ...) – giống hơn thì đáng review hơn.
2. Tổng volume của cặp giảm dần – merge cặp volume cao có tác động lớn hơn.
3. Độ dài keyword (bản lower-volume) tăng dần – ngắn dễ quyết định hơn.

**Performance thực tế** (Node 24, Apple M-series, đo cả thời gian khởi động Node):

| Input | Số dòng | Thời gian | Memory (RSS) |
|---|---|---|---|
| Bộ tổng hợp ~3.000 keyword cùng chủ đề | 2.988 | 0,5s | ~ 90 MB |
| Bộ thật ~6.000 keyword chung cụm gốc | 6.053 | 4,2s | ~ 110 MB |

Fuzzy dedup là bottleneck. Blocking theo từ đầu (sau bỏ dấu) giúp giảm O(n²) xuống O(n·k²) – với k là kích thước block trung bình. Nếu dataset có cụm gốc chung (vd tất cả bắt đầu `"niềng răng..."`), k lớn → chạy chậm hơn.

**Ghi Excel**: `clean.mjs` tự ghi `.xlsx` bằng thư viện nội bộ `lib/xlsx.mjs` (không phụ thuộc gói ngoài, không có engine để chọn).

**Progress log**: khi `n_kept > 2000`, skill in log ra stderr để user biết đang xử lý (tránh có cảm giác treo).
