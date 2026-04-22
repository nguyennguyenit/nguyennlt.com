# Kế hoạch migrate nguyennlt.com từ WordPress sang Astro

> Tổng hợp tư vấn về backend, CMS, SEO và admin cho website cá nhân nguyennlt.com.
> Ngày: 22/04/2026

---

## 1. Bối cảnh

- **Website:** nguyennlt.com — blog cá nhân của anh Nguyên
- **Hiện tại:** WordPress
- **Mục tiêu:** Đẹp, phù hợp blog cá nhân, SEO tốt
- **Nền tảng đề xuất:** Astro (static site generator)

---

## 2. Các option Backend/CMS cho Astro

### Nhóm SaaS all-in-one (có SEO tốt sẵn)
- **Storyblok** — official CMS partner của Astro, visual editor real-time, SDK chính chủ. Mạnh nhất cho team có editor không rành code.
- **Contentful** — API-first, fast delivery, SEO chi tiết. Đắt và learning curve cao.
- **Sanity** — flexible nhất về content modeling, có Studio đẹp, free tier hào phóng.

### Nhóm self-hosted
- **Strapi** — open-source, customizable, Node.js, deploy Docker dễ. SEO built-in còn hạn chế.
- **Payload CMS** — TypeScript, admin UI hiện đại, có SEO plugin chính thức. Hợp gu code.
- **Directus** — API tự động từ Postgres, nhẹ, dễ tích hợp n8n.

### Nhóm Git-based (recommend cho personal blog)
- **Decap CMS** (cũ là Netlify CMS) — content lưu Markdown trong Git, không cần database.
- **TinaCMS** — visual editor đẹp, có cloud free tier.
- **Pages CMS** — mới, gọn, chuyên cho Cloudflare Pages.

---

## 3. Stack đề xuất cho nguyennlt.com

| Thành phần | Lựa chọn |
|------------|----------|
| Frontend | Astro 5 + Tailwind v4 |
| Theme | **AstroPaper** (4,200+ stars, minimal, SEO-tối ưu) hoặc **Dante** |
| CMS | Markdown thuần trong Git (phase 1) → Pages CMS (phase 2 nếu cần) |
| Deploy | Cloudflare Pages (free, auto-build khi push GitHub) |
| Analytics | Cloudflare Web Analytics (free, no cookie banner) |
| Comments | Giscus (free, dùng GitHub Discussions) |

### Vì sao AstroPaper phù hợp
- Minimal, responsive, accessible, SEO-friendly out of the box
- Type-safe markdown, fuzzy search, draft post support
- Light/dark mode, pagination, sitemap auto
- Code base sạch, dễ customize
- Demo: astro-paper.pages.dev

---

## 4. So sánh chi tiết 3 option CMS Admin UI

### Decap CMS
- **Cách hoạt động:** `nguyennlt.com/admin` → login GitHub OAuth → edit qua web UI → commit vào repo → Cloudflare Pages auto-build
- **Ưu:** 100% free, không vendor lock-in, content vẫn là Markdown trong Git, hỗ trợ workflow editorial
- **Nhược:** UI cũ kỹ (như 2018), cần OAuth proxy, development chậm sau rebrand
- **Setup:** ⭐⭐⭐ phức tạp (cần OAuth proxy worker)

### TinaCMS
- **Cách hoạt động:** Visual editor real-time — click vào text trên trang là edit luôn. Lưu vào Git qua TinaCloud hoặc self-host.
- **Ưu:** UX hiện đại nhất, visual editing real-time, free tier 2 users + 1000 docs, có MCP server
- **Nhược:** Free tier dùng TinaCloud (vendor dependency), self-host phức tạp, bundle JS lớn
- **Setup:** ⭐⭐ dễ với TinaCloud

### Pages CMS (recommend nhất nếu cần)
- **Cách hoạt động:** SaaS UI ở pagescms.org, kết nối repo GitHub → edit content → commit về repo
- **Ưu:** UI đẹp/hiện đại, setup 5 phút, hoàn toàn free, open-source, tối ưu cho static site
- **Nhược:** Còn mới (2024), community nhỏ, phụ thuộc pagescms.org cho UI
- **Setup:** ⭐ dễ nhất

### Khuyến nghị
- **Phase 1 (3-6 tháng đầu):** KHÔNG dùng CMS UI nào. Anh là dev → viết Markdown trong Cursor + commit nhanh hơn nhiều.
- **Phase 2 (khi cần):** Thêm Pages CMS — viết bài từ mobile, cho Trà contribute không cần Git.
- **KHÔNG dùng TinaCloud:** vendor dependency mới, không hợp triết lý self-host của anh.
- **KHÔNG dùng Decap CMS:** UI cũ, OAuth proxy phức tạp, Pages CMS là phiên bản hiện đại hơn.

---

## 5. SEO Coverage: Astro vs WordPress + Rank Math

### ✅ Astro đáp ứng tốt (mặc định hoặc dễ setup)

**Technical SEO:**
- Core Web Vitals: gần perfect score (static HTML + zero JS default)
- Mobile-friendly, HTTPS, sitemap.xml auto, robots.txt, canonical URL
- 301 redirect qua `_redirects` của Cloudflare Pages
- Pretty URL `/blog/post-name`

**On-page SEO:**
- Meta title/description qua frontmatter
- Open Graph + Twitter Card có sẵn
- Heading hierarchy đúng chuẩn từ Markdown
- Schema.org JSON-LD (Article, BreadcrumbList, Person) — component custom
- RSS feed qua `@astrojs/rss`

**Content SEO:**
- Tags/Categories, related posts (AstroPaper có sẵn)
- Reading time, author bio, pagination

### ⚠️ Cần setup thêm hoặc tự build

| Yếu tố | WP + Rank Math | Astro |
|--------|----------------|-------|
| Schema markup nâng cao | Tick checkbox | Tự code (hoặc dùng `astro-seo-schema`) |
| Internal linking suggestions | Có | Tự build script Python (semantic similarity) |
| Content analysis realtime | Có (Yoast/Rank Math) | Không — thay bằng AI review qua GoClaw |
| Image SEO | Plugin | `astro:assets` built-in (tốt hơn) |
| Search Console submit | Plugin | Submit thủ công 1 lần |
| Comments | Built-in | Giscus integration |
| AMP | Plugin | Không cần (Google đã giảm ưu tiên từ 2021) |
| Multilingual | WPML/Polylang | `@astrojs/i18n` built-in |

### AI Search Optimization 2026 (mới quan trọng)

**llms.txt** — file mới quan trọng cho AI search visibility:
- Chỉ 5-15% website đã implement → **competitive advantage**
- Gartner dự đoán 25% organic search traffic chuyển sang AI chatbot cuối 2026
- File Markdown cung cấp shortlist content cho LLM (ChatGPT, Claude, Perplexity)
- Astro support cực dễ: script Node trong build process auto-generate

### Bảng tổng kết SEO

| Yếu tố | WordPress + Rank Math | Astro |
|--------|----------------------|-------|
| Core Web Vitals | Khó đạt 90+ | Mặc định 95-100 |
| Technical SEO cơ bản | Plugin lo | Built-in / setup 1 lần |
| Schema markup | Tick checkbox | Tự code component |
| Content analysis realtime | ✅ Có | ❌ Thay bằng AI |
| Internal link suggestions | ✅ Có | ❌ Tự build |
| AI SEO (llms.txt) | Plugin | Tự generate (dễ) |
| Image optimization | Plugin | Built-in tốt hơn |
| Multilingual | Plugin | Built-in |
| Sitemap/RSS/Robots | Plugin | Built-in |
| Comments | Built-in | Giscus |
| AMP | Plugin | Không cần |
| Bảo mật | Update liên tục | Static = miễn nhiễm |
| Tốc độ | Cần caching + CDN | Mặc định nhanh |

**Kết luận:** Astro đáp ứng ~95% yếu tố SEO. Phần còn lại (content analysis, link suggestions) thay bằng AI tool tốt hơn cả Rank Math.

---

## 6. Migration Plan từ WordPress

1. **Export WP posts** → dùng plugin "WordPress to Markdown" hoặc tool `wordpress-export-to-markdown` (npm)
2. **Map cấu trúc** → mỗi post thành file `.md` trong `src/content/blog/` với frontmatter:
   - `title`, `description`, `pubDatetime`, `tags`, `ogImage`
3. **Setup redirect 301** từ URL cũ WP sang URL mới Astro (`_redirects` của Cloudflare Pages)
   - **Cực kỳ quan trọng để giữ SEO**
4. **Submit sitemap mới** vào Google Search Console, theo dõi indexing
5. **Tải ảnh về `public/images/`**, optimize bằng Astro `<Image>` component (auto WebP/AVIF)

---

## 7. Có cần build Admin riêng không?

**Trả lời: KHÔNG cần.**

### Lý do
"Admin" của anh đã có sẵn ở dạng phân tán (tốt hơn wp-admin tập trung):
- **VSCode/Cursor** = editor viết bài (mạnh hơn Gutenberg nhiều)
- **GitHub** = database + version control + backup
- **Cloudflare Pages dashboard** = deploy log + analytics
- **Google Search Console** = SEO monitoring
- **Pages CMS** (nếu cần sau) = web UI free, 5 phút setup

### Khi nào MỚI nên build admin riêng
1. Multi-author với workflow phức tạp (review/approve, role-based) — anh không có
2. Content có business logic riêng (catalog sản phẩm, price, stock) — blog không cần
3. Tích hợp dữ liệu nhiều nguồn (CRM, analytics, ad spend) — blog không cần
4. Editor cần feature đặc biệt (table, formula, custom block) — Markdown đủ

→ Anh không rơi vào case nào cả. Build admin = **over-engineering**.

### Ý tưởng tốt hơn: Automation Pipeline

Thay vì build admin, build pipeline tận dụng stack hiện tại:

```
[Anh nói ý tưởng bài viết với GoClaw qua chat]
         ↓
[GoClaw research + draft Markdown]
         ↓
[n8n tạo PR vào GitHub repo nguyennlt.com]
         ↓
[Anh review trên GitHub mobile app khi rảnh]
         ↓
[Approve → merge → Cloudflare auto-deploy]
         ↓
[n8n auto-share lên Facebook/LinkedIn sau 1 giờ]
```

**Đáng build vì:**
- Tận dụng GoClaw, n8n, MCP servers anh đã có
- Không phải code admin UI từ đầu (tốn 2-4 tuần)
- Workflow scale sang website nha khoa, langtuyen.vn
- AI làm 80% việc, anh chỉ review

---

## 8. Roadmap đề xuất

### Bước 1 — Ngay bây giờ
- Setup Astro + AstroPaper + SEO tooling (schema, llms.txt, sitemap, RSS, OG image generator)
- Viết bài bằng Markdown trong Cursor
- **KHÔNG build admin gì cả**
- Migrate posts từ WordPress
- Setup 301 redirect, submit sitemap mới

### Bước 2 — Sau 1-2 tháng (nếu cần)
Giải quyết bất tiện cụ thể khi gặp:
- Bất tiện viết bài trên mobile? → Add Pages CMS (5 phút)
- Bất tiện upload ảnh nhiều? → Add Cloudinary integration
- Bất tiện publish lịch? → GitHub Actions schedule merge

### Bước 3 — Khi pipeline ổn định
Mở rộng workflow GoClaw → blog cho các site khác (guvadental.com, kienthucnhakhoa.com, langtuyen.vn).

---

## 9. Lợi thế chiến lược

🚀 Site Astro có Lighthouse 100 → Google ưu tiên ranking
🚀 Cấu trúc clean → AI crawler dễ parse → thắng cả AI search 2026
🚀 Static = miễn nhiễm hack/malware (anh đã từng bị tấn công langtuyen.vn)
🚀 Cost gần $0 (Cloudflare Pages free tier rộng rãi)
🚀 Workflow Git-based khớp với habit dev của anh

---

## 10. Câu hỏi mở cho bước tiếp theo

- [ ] Anh muốn bé build sẵn Astro starter với full SEO tooling cho nguyennlt.com?
- [ ] Anh muốn bé phác thảo automation pipeline GoClaw → GitHub PR cho blog?
- [ ] Anh muốn bé viết script migrate WP → Markdown chi tiết?

---

*File tổng hợp bởi bé, lưu lại để anh tham khảo khi triển khai.*
