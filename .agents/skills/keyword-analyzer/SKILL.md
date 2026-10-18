---
name: keyword-analyzer
description: Phân tích và phân nhóm từ khoá SEO theo mô hình Pillar-Cluster (thuật toán v3+ containment tree). Input - CSV/Excel với search volume tuỳ chọn. Output - Excel phân cấp Parent Pillar → Child Pillar → Cluster I-VII với phân loại Primary/Secondary/LSI. Scale tốt nhờ rule-based bucket + containment tree thay vì AI clustering. Xử lý 10-10000 keyword trong vài giây. MANDATORY TRIGGERS - keyword clustering, phân nhóm từ khoá, phân tích từ khoá, keyword grouping, pillar cluster, gom nhóm keyword, phân cấp từ khoá, keyword analysis, SEO keyword, keyword hierarchy, topic cluster, content pillar, keyword mapping, nhóm từ khoá, sắp xếp từ khoá, phân loại từ khoá, cluster keyword. Kích hoạt khi user upload file keyword và yêu cầu phân tích, sắp xếp, phân nhóm — kể cả không nhắc trực tiếp pillar/cluster. Sau keyword-cleaner làm sạch, khuyên user chạy skill này tiếp.
---

# Keyword Analyzer — Pillar-Cluster Classification

Skill này giúp phân tích danh sách từ khoá SEO và tổ chức chúng thành cấu trúc phân cấp **Pillar-Cluster** đến 7 cấp (Parent Pillar → Child Pillar → Cluster I → II → III → IV → V → VI → VII), phục vụ lập kế hoạch nội dung và tối ưu SEO.

## Cấu trúc Pillar-Cluster

Mô hình **topic authority**: từ chủ đề lớn (pillar) phân nhánh dần thành các chủ đề nhỏ hơn, cụ thể hơn (cluster). Giúp Google hiểu chuyên môn của site và user dễ tìm nội dung liên quan.

```
Parent Pillar (1 từ ngành, vd "niềng răng" 23,600 vol)
└── Child Pillar (chủ đề lớn, vd "Các loại niềng răng")
    └── Cluster I (vd "niềng răng mắc cài kim loại")
        └── Cluster II (vd "niềng răng mắc cài kim loại tự buộc")
            └── Cluster III (vd "giá niềng răng mắc cài kim loại tự buộc")
                └── Cluster IV/V/VI/VII... (nếu cần)
```

Mỗi node trong cây có:
- **1 Primary Keyword** — từ khoá đại diện
- **Secondary Keywords** — từ khoá phụ (cùng intent, có volume, không có sub-cluster)
- **LSI Keywords** — từ khoá ngữ nghĩa liên quan (đồng nghĩa, biến thể, không có volume)

Chi tiết logic gán Cluster level + ví dụ cụ thể ở `references/clustering_algorithm.md`.

## Khi nào dùng

Dùng khi user có danh sách keyword đã sạch và muốn:
- "Phân nhóm từ khoá theo Pillar-Cluster"
- "Phân tích keyword cho content plan"
- "Tổ chức / sắp xếp / gom nhóm keyword theo chủ đề"

Hoặc user vừa chạy `keyword-cleaner` xong → skill này là bước kế tiếp.

**Không dùng khi** dataset chưa sạch (URL, duplicate, junk còn nhiều) — chạy `keyword-cleaner` trước.

## Workflow

### 1. Xác định input

- File CSV/Excel với cột keyword (+ volume optional)
- Cột tự detect: `keyword`, `Keyword`, `Từ khoá`, `query`, `term`...
- Volume column: `Volume`, `Search Volume`, `vol`, `lượng tìm kiếm`...

### 2. Xác định Parent Pillar (head term) — BẮT BUỘC

Parent Pillar là từ khoá ngành chính:
- Ngắn (~1-3 từ)
- Volume cao nhất hoặc gần như cao nhất
- Intent chung chung, là head term toàn dataset

Cách xác định:
1. Đọc top 5-10 keyword theo volume → keyword nào ngắn nhất + tổng quát nhất = Parent Pillar
2. Hỏi user nếu không rõ: "Parent Pillar là gì? Ví dụ với dataset niềng răng → 'niềng răng'"

### 3. Chuẩn bị quy tắc bucket của site

Quy tắc phân nhóm theo ngành nằm ở `.editorial/keyword-rules.json` của site, KHÔNG nằm trong skill. Khi setup site, tạo file này từ danh sách keyword của khách: đọc top keyword theo volume, gom các từ tín hiệu lặp lại thành bucket (loại sản phẩm, đối tượng, vấn đề, thương hiệu...). Ví dụ:

```json
{
  "schemaVersion": 1,
  "core": true,
  "disable": [],
  "buckets": [
    { "name": "loai", "label": "Các loại", "pattern": "sedan|suv|hatchback" }
  ]
}
```

- Thứ tự ưu tiên: bucket của site, rồi bucket lõi đang bật, rồi `khac` ("Tổng quan"). Keyword vào bucket đầu tiên khớp.
- Bucket lõi (kèm skill, không có từ ngành): `gia`, `so_sanh`, `review`, `dia_diem`, `cach_lam`, `la_gi`, `co_nen`. Tắt hết bằng `"core": false`, tắt từng bucket bằng `"disable": ["gia"]`.
- Tên bucket site trùng bucket lõi đang bật là lỗi; đổi tên hoặc thêm vào `disable`.
- `pattern` là regex khớp chuỗi con, không phân biệt hoa thường; thêm `"wordBoundary": true` để chỉ khớp nguyên từ.

### 4. Chạy script `analyze.mjs`

```bash
node skills/keyword-analyzer/scripts/analyze.mjs \
  --input "<path-to-cleaned-keywords.xlsx>" \
  --output "<path-to-output.xlsx>" \
  --keyword-col keyword \
  --volume-col volume \
  --head-term "<parent-pillar>"
```

Script tự đọc `.editorial/keyword-rules.json` (đi ngược từ thư mục hiện tại), chạy pipeline v3+ và in JSON summary (số keyword input, level counts, bucket distribution, output path).

**Tham số tuỳ chọn:**
- `--rules-file path/to/rules.json` — dùng file khác thay cho `.editorial/keyword-rules.json`. Nhận object v1 hoặc danh sách cũ `[[tên, regex, nhãn], ...]` (danh sách cũ thay toàn bộ rule, tắt bucket lõi)
- `--map` — ghi kết quả cụm vào `.editorial/keyword-map.json` (cần có sẵn, chạy `keyword-cleaner --map` trước): `headTerm` và mỗi keyword `{childPillar, level, role, eligible}`. Dòng nhãn Parent/Child Pillar không vào map. `eligible` = dòng Primary Keyword, hoặc gốc Cluster không có con; Secondary/LSI gắn dưới một primary thì `false`
- `--quiet` — không in progress log

### 5. Đọc kết quả và báo cáo

Format mẫu cho user:

```
Đã phân tích xong file của bạn:
- Tổng input: 6,544 keyword
- Parent Pillar: niềng răng (23,600 vol)
- 13 Child Pillar (Các loại / Giá / Theo độ tuổi / Vấn đề răng...)
- 406 Cluster I, 679 Cluster II, 394 Cluster III, ... đến Cluster VI
- File output: [View](computer://...)

Sheet "Keyword Clustering" có hierarchy đầy đủ với indent + color-coded.
Sheet "Summary" có thống kê chi tiết.
```

Nếu có Child Pillar có rất nhiều "Cluster I roots" (vd > 50), nhắc user audit cluster đó để có thể gộp thủ công.

### 6. Khuyến nghị tiếp theo

- Audit cluster lớn — có thể merge thủ công
- Dùng output làm content plan: 1 bài cho mỗi Primary Keyword (Cluster I/II/III)

## Thứ tự chạy với `--map`

Ba skill từ khoá nối nhau qua `.editorial/keyword-map.json` (chạy từ thư mục repo của site): `keyword-cleaner --map` (tạo entry, chạy trước) → `keyword-analyzer --map` (cụm, `eligible`) → `search-intent-analyzer --map` (intent) → `node <BW>/scripts/keyword-map.mjs next` chọn từ khoá kế tiếp cho blog-write, bài ghi `keyword: <id>` vào frontmatter. Trạng thái bài (none/draft/live) suy ra từ frontmatter các bài ở mọi nhánh, không ghi vào map; `keyword-map.mjs plan --id <id> planned|skipped|clear` là lệnh ghi duy nhất của chủ site. Chạy lại cleaner không làm mất liên kết bài: `id` giữ nguyên. Cleaner dùng `site.json` (`contentRoot`) để biết bài nào đã gắn id, nên cần có sẵn.

## Thuật toán cốt lõi (v3+)

Khác với approach AI-clustering thuần (chậm, không nhất quán cho dataset >1000), skill này dùng **rule-based + containment tree**:

1. **Bucket by intent (regex)** — phân vào các nhóm Child Pillar theo rule của site (`.editorial/keyword-rules.json`) và bucket lõi (giá, so sánh, review, địa điểm, cách làm, là gì, có nên)
2. **Strip diacritics** khi so sánh tokens — fix lỗi `nieng rang` không match `niềng răng`
3. **Containment tree** trong mỗi bucket: A là cha của B nếu `tokens(A) ⊂ tokens(B)`
4. **Best parent = deepest match** (cha có nhiều token nhất)
5. **Filter typo** (keyword có duplicate token như `niềng răng răng`) khỏi tree-building để tránh parent ảo
6. **Rule-based primary**: max volume → shortest title → alphabetical
7. **Auto cluster level** theo depth trong bucket
8. **Leaf collapse**: node không có grandchild → Secondary/LSI của parent (không tạo row riêng)

Performance: 6,544 keyword xử lý trong **<2 giây**, scale lên 10k+ tốt.

Chi tiết thuật toán + edge cases ở `references/clustering_algorithm.md`.

## Định dạng Excel output

File `.xlsx` gồm 2 sheet:

### Sheet "Keyword Clustering"

| STT | Keyword | Volume | Keyword Type | Keyword Classification |
|---|---|---|---|---|

- **STT** chỉ hiển thị ở row Primary Keyword
- **Keyword** có indent (thụt lề) theo cluster level → dễ nhìn cây
- **Volume** = `#N/A` nếu null (KHÔNG dùng số 0 hoặc ô trống)
- **Keyword Type** chỉ hiển thị ở row Primary (Parent Pillar / Child Pillar / Cluster I-VII)
- **Keyword Classification** = Primary / Secondary / LSI

Color-coded theo level (8 màu khác nhau cho 8 levels). Bold cho Primary rows. Freeze header.

### Sheet "Summary"

- Tổng keyword input / row trong sheet chính
- Parent Pillar
- Phân bố theo từng cluster level
- Phân bố theo Child Pillar (số keyword + số Cluster I roots)

## Nguyên tắc

- **Volume KHÔNG phải yếu tố duy nhất** — Cluster I có thể có volume cao hơn Child Pillar (vì popularity, không phải hierarchy ngữ nghĩa)
- **Mỗi keyword là Primary ở đúng 1 cluster** (global uniqueness)
- **Không ép phân cấp sâu** — nếu dataset chỉ có depth tự nhiên đến Cluster III, đừng bịa Cluster IV/V
- **Luôn dùng `#N/A`** cho null volume — không trống, không 0
- **Parent Pillar = 1 keyword duy nhất** — không nhiều Parent Pillar trong cùng dataset

## Ví dụ đầu cuối

**Input:**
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

**Output:**

| STT | Keyword | Volume | Type | Classification |
|---|---|---|---|---|
| 1 | **niềng răng** | 22,000 | **Parent Pillar** | Primary |
| 2 | &nbsp;&nbsp;**Các loại** | #N/A | **Child Pillar** | Primary |
| 3 | &nbsp;&nbsp;&nbsp;&nbsp;**niềng răng mắc cài kim loại** | 1,700 | **Cluster I** | Primary |
| 4 | &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;**niềng răng mắc cài kim loại tự buộc** | 100 | **Cluster II** | Primary |
| | &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;giá niềng răng mắc cài kim loại tự buộc | 30 | | Secondary |
| 5 | &nbsp;&nbsp;&nbsp;&nbsp;**niềng răng mắc cài sứ** | 2,600 | **Cluster I** | Primary |
| 6 | &nbsp;&nbsp;&nbsp;&nbsp;**niềng răng trong suốt** | 7,500 | **Cluster I** | Primary |
| | &nbsp;&nbsp;chỉnh nha | #N/A | | LSI |
