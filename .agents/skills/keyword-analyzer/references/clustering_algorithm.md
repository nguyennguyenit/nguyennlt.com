# Clustering Algorithm v3+ — Chi tiết kỹ thuật

Tài liệu này giải thích chi tiết thuật toán trong `scripts/analyze.mjs`, edge cases, và cách customize cho ngành cụ thể.

## Pipeline đầy đủ

```
Input keywords (CSV/Excel)
    ↓
[1] Load & dedup → list of {keyword, volume}
    ↓
[2] Bucket by intent (regex) → Child Pillar buckets
    ↓
[3] Build containment tree per bucket
    ├─ Strip diacritics for tokens
    ├─ Filter typos (duplicate tokens)
    ├─ Sort by token count → volume → alpha
    └─ For each node, find best parent (deepest match)
    ↓
[4] Walk tree DFS, emit Excel rows
    ├─ Parent Pillar (1 row, head term)
    ├─ Child Pillar header per bucket
    ├─ Cluster I = roots in bucket tree
    ├─ Cluster II = depth 1, ..., up to Cluster VII
    └─ Leaf children (no grandchild) → Secondary/LSI of parent cluster
    ↓
Output Excel
```

## [1] Load & dedup

- Đọc CSV/Excel (`lib/table-input.mjs`), auto-detect cột keyword + volume
- Lowercase comparison để dedup, giữ nguyên case của keyword đầu tiên gặp
- Volume=0 hoặc null đều normalize thành `None`

## [2] Bucket by intent

Rule ngành KHÔNG nằm trong code. Chúng ở `.editorial/keyword-rules.json` của site; khi setup site, tạo file này từ danh sách keyword của khách (đọc top keyword theo volume, gom các từ tín hiệu lặp lại thành bucket).

```json
{
  "schemaVersion": 1,
  "core": true,
  "disable": [],
  "buckets": [
    { "name": "loai_xe", "label": "Các loại xe", "pattern": "sedan|suv|hatchback|coupe|pickup|crossover" },
    { "name": "gia_site", "label": "Giá xe", "pattern": "giá|lăn bánh", "wordBoundary": true }
  ]
}
```

Thứ tự gán: bucket của site (theo thứ tự trong file) → bucket lõi đang bật → `khac` ("Tổng quan", fallback, không khai báo). Keyword vào bucket ĐẦU TIÊN khớp.

Bucket lõi (`data/core-buckets.json`, chung cho mọi ngành, không có từ ngành):

| Bucket | Child Pillar |
|---|---|
| `gia` | Giá / Chi phí |
| `so_sanh` | So sánh |
| `review` | Review & kinh nghiệm |
| `dia_diem` | Địa chỉ & địa điểm |
| `cach_lam` | Cách làm & hướng dẫn |
| `la_gi` | Là gì & khái niệm |
| `co_nen` | Có nên & lợi ích |

- `"core": false` tắt toàn bộ bucket lõi; `"disable": ["gia"]` tắt từng bucket.
- Tên bucket của site trùng bucket lõi đang bật là lỗi (nêu rõ để đổi tên hoặc thêm vào `disable`).
- `pattern` mặc định là regex khớp chuỗi con, không phân biệt hoa thường, trên chữ NFC. Chuỗi con có thể khớp nhầm giữa từ (ví dụ `huế` khớp trong `thuế`); thêm `"wordBoundary": true` để chỉ khớp nguyên từ (ranh giới theo chữ cái Unicode).
- `--rules-file` thay cho file mặc định: nhận object v1 như trên hoặc danh sách cũ `[["bucket_name", "regex", "Child Pillar Label"], ...]`. Danh sách cũ thay toàn bộ rule và tắt bucket lõi.

## [3] Containment tree

### Token normalization

```python
def normalize_tokens(kw):
    text = NFC(kw).lower().strip()
    text = strip_accents(text)  # bỏ dấu để match
    return tuple(text.split())
```

**Tại sao strip_accents**: Keyword `nieng rang` (không dấu) phải match `niềng răng` (có dấu) khi tìm cha. Nếu không strip, fallback bucket sẽ có 2 root riêng biệt cho cùng 1 ngữ nghĩa.

### Containment rule

A là cha của B ⟺ `tokens(A) ⊂ tokens(B)` (proper subset, không bằng nhau).

Ví dụ:
- `niềng răng` (tokens: `{nieng, rang}`) là cha của `niềng răng mắc cài` (tokens: `{nieng, rang, mac, cai}`) ✓
- `niềng răng` không là cha của `niềng răng` (bằng nhau) ✗
- `chỉnh nha` (tokens: `{chinh, nha}`) không là cha của `niềng răng` (token sets disjoint) ✗ → là root riêng

### Best parent rule

Khi 1 keyword có nhiều cha tiềm năng, chọn cha có **nhiều token nhất** (deepest match):

```
Keyword: "giá niềng răng mắc cài kim loại tự buộc"
Tokens: {gia, nieng, rang, mac, cai, kim, loai, tu, buoc}

Cha tiềm năng (đã placed):
- "niềng răng" (2 tokens) ⊂ ✓ → depth 2
- "niềng răng mắc cài" (4 tokens) ⊂ ✓ → depth 4
- "niềng răng mắc cài kim loại" (5 tokens) ⊂ ✓ → depth 5
- "niềng răng mắc cài kim loại tự buộc" (7 tokens) ⊂ ✓ → depth 7 ← chọn cha này

Best parent = "niềng răng mắc cài kim loại tự buộc" (deepest)
```

### Filter typo

Keyword có **duplicate tokens** (như `niềng răng răng`) bị skip khỏi tree-building để tránh trở thành "parent ảo":

```
"niềng răng răng" tokens tuple = (nieng, rang, rang)
                tokens set     = {nieng, rang}  ← size 2, same as "niềng răng"
```

Nếu giữ trong tree, nó sẽ thành parent của mọi keyword 3+ tokens chứa `{nieng, rang}` → cluster bị méo.

Giải pháp: detect bằng `len(token_tuple) != len(token_set)`, đẩy ra leaf orphan (vẫn xuất hiện trong Excel nhưng không làm cha).

### Sort order trong tree (rule-based primary selection)

```python
nodes.sort(key=lambda n: (
    len(token_set),    # token count asc — cha trước con
    -(volume or 0),    # volume desc — high volume preferred làm primary
    keyword            # alphabetical
))
```

Đây cũng là **rule-based primary selection** theo doc v2.0:
- Max volume ≥ 10 → keyword có volume cao hơn được chọn làm cha tiềm năng
- Shortest title → cha có ít token hơn (đã đảm bảo qua sort key đầu)
- Vietnamese alphabetical → tie-breaker cuối

## [4] Excel emission

### Cluster level assignment

Trong mỗi bucket tree:
- Root nodes (parent_id = None) → **Cluster I**
- Depth 1 (con của root) → **Cluster II**
- Depth 2 → **Cluster III**
- ... đến **Cluster VII** (max)
- Bất cứ depth nào sâu hơn 7 sẽ stay ở Cluster VII (không tạo Cluster VIII+)

### Leaf collapse

Để tránh Excel có 1 row riêng cho mỗi keyword leaf (làm bảng quá dài), áp dụng rule:
- Node có **children** → có row riêng (Primary)
- Node **không có children** (leaf) → attach vào parent's cluster:
  - `volume > 0` → **Secondary Keyword** của parent
  - `volume == None` → **LSI Keyword** của parent

Hệ quả: keyword "lá" trong cây không tạo cluster mới mà gộp vào cluster của parent.

### Color palette

| Level | Hex |
|---|---|
| Parent Pillar | `#FFC000` (vàng đậm) |
| Child Pillar | `#FFE699` (vàng nhạt) |
| Cluster I | `#DAEEF3` (xanh dương nhạt) |
| Cluster II | `#EBF1DE` (xanh lá nhạt) |
| Cluster III | `#F2F2F2` (xám nhạt) |
| Cluster IV | `#FCE4D6` (cam nhạt) |
| Cluster V | `#E2EFDA` (xanh mint) |
| Cluster VI | `#DDEBF7` (xanh nước biển) |
| Cluster VII | `#EDEDED` (xám) |

## Edge cases & gợi ý xử lý

### Bucket "khac" quá lớn

Nếu fallback "khac" có >30% tổng keyword → thêm bucket cho ngành đó vào `.editorial/keyword-rules.json`. Ví dụ với dataset phụ kiện, nhiều keyword không bắt được bởi bucket lõi → thêm bucket `phu_kien` với pattern bắt các từ phụ kiện lặp lại trong danh sách của khách.

### Có nhiều Cluster I roots

Cluster I roots = số node không có cha trong bucket. Nếu bucket có > 100 roots, có thể:
- Bucket đó nên chia thành 2-3 sub-buckets (custom rules)
- Hoặc ngành đó tự nhiên có nhiều subtopic độc lập (vd phòng khám có 30+ brand khác nhau)

### Volume None khắp nơi

Nếu nhiều keyword không có volume, tree vẫn build OK (volume chỉ ảnh hưởng sort order trong cluster). Excel hiển thị `#N/A`. Performance không đổi.

### Dataset đa ngôn ngữ / tiếng Anh

Bucket lõi viết cho tiếng Việt. Cho tiếng Anh, đặt `"core": false` và khai báo bucket với regex tiếng Anh (vd `(price|cost|how much|cheap|expensive)` cho bucket "price"). `strip_accents` cũng OK cho Latin chars.

### Dataset không có chủ đề chính rõ

Nếu user đưa keyword đa ngách (vd cả niềng răng + bảo hiểm + bất động sản), Parent Pillar không hợp lý. Hỏi user split dataset theo ngành rồi chạy từng batch riêng.

## Performance

| n keyword | Thời gian | Memory |
|---|---|---|
| 100 | <0.1s | <5 MB |
| 1,000 | ~0.3s | ~10 MB |
| 5,000 | ~1.2s | ~20 MB |
| 10,000 | ~3-5s | ~40 MB |
| 50,000 | ~30-60s | ~150 MB |

Bottleneck là containment tree build (O(n²) trong worst case, nhưng bucketing chia thành nhiều cây nhỏ → thực tế O(n²/k) với k = số bucket).

Với dataset > 20k keyword, cân nhắc:
- Tăng số bucket (chia chi tiết hơn)
- Pre-filter bằng `keyword-cleaner` để bỏ junk + dedup → giảm n trước khi analyze

## Định dạng Excel output

### Sheet "Keyword Clustering"

| STT | Keyword | Volume | Keyword Type | Keyword Classification |
|---|---|---|---|---|

- **STT** chỉ có ở dòng Primary Keyword.
- **Keyword** thụt lề theo cấp để nhìn ra cây.
- **Volume** = `#N/A` khi thiếu (không dùng 0 hay ô trống).
- **Keyword Type** chỉ có ở dòng Primary (Parent Pillar / Child Pillar / Cluster I-VII).
- **Keyword Classification** = Primary Keyword / Secondary Keyword / LSI Keyword.

Tô màu theo cấp (bảng Color palette ở trên), in đậm dòng Primary, cố định dòng tiêu đề.

### Sheet "Summary"

Tổng keyword input và số dòng sheet chính, Parent Pillar, phân bố theo cấp cluster, phân bố theo Child Pillar (số keyword và số Cluster I roots).

## Ví dụ đầu cuối

Output dưới đây là kết quả thật của `analyze.mjs --head-term "niềng răng" --rules-file rules.json`, với `rules.json` có một bucket site `{"name": "loai", "label": "Các loại", "pattern": "mắc cài|trong suốt|các loại"}` và bucket lõi đang bật.

Input:

```
keyword,volume
niềng răng,22000
niềng răng mắc cài kim loại,1700
niềng răng mắc cài kim loại tự buộc,100
giá niềng răng mắc cài kim loại tự buộc,30
các loại niềng răng,900
niềng răng mắc cài sứ,2600
niềng răng trong suốt,7500
chỉnh nha,
```

Output (sheet "Keyword Clustering"; cột Keyword thụt 4 dấu cách mỗi cấp, ở đây ghi bằng `→`):

| STT | Keyword | Volume | Keyword Type | Keyword Classification |
|---|---|---|---|---|
| 1 | niềng răng | 22000 | Parent Pillar | Primary Keyword |
| 2 | → Tổng quan | #N/A | Child Pillar | Primary Keyword |
| | →→ chỉnh nha | #N/A | | LSI Keyword |
| 3 | → Các loại | #N/A | Child Pillar | Primary Keyword |
| | →→ niềng răng trong suốt | 7500 | | Secondary Keyword |
| | →→ niềng răng mắc cài sứ | 2600 | | Secondary Keyword |
| 4 | →→ niềng răng mắc cài kim loại | 1700 | Cluster I | Primary Keyword |
| 5 | →→→ niềng răng mắc cài kim loại tự buộc | 100 | Cluster II | Primary Keyword |
| | →→→→ giá niềng răng mắc cài kim loại tự buộc | 30 | | Secondary Keyword |
| | →→ các loại niềng răng | 900 | | Secondary Keyword |

Đáng chú ý:

- `giá niềng răng mắc cài kim loại tự buộc` khớp bucket site `loai` trước bucket lõi `gia`, vì bucket site được xét trước.
- `niềng răng trong suốt`, `niềng răng mắc cài sứ`, `các loại niềng răng` là gốc không có con, nên bị leaf collapse thành Secondary của Child Pillar thay vì có dòng Cluster I riêng.
- `chỉnh nha` không khớp bucket nào, rơi vào `khac` ("Tổng quan"); không có volume nên là LSI.
