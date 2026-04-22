---
title: Brainstorm — Rebuild nguyennlt.com (WordPress → Astro)
date: 2026-04-22
status: approved
next: /ck:plan
---

# Brainstorm Report — nguyennlt.com

## 1. Problem statement

Website cá nhân `nguyennlt.com` đã build bằng WordPress nhưng chưa có bài viết. Cần quyết định stack, design, content strategy, SEO setup để ship. Mục tiêu kép: **personal branding + lead generation** cho dịch vụ SEO/Digital Marketing. Niche: AI, SEO, Digital Marketing. Audience: người Việt.

Reference prior report: `nguyennlt-astro-migration-plan.md` (22/04/2026) — phần lớn quyết định đồng nhất, bổ sung/điều chỉnh trong report này.

## 2. Key decisions

| Hạng mục | Quyết định | Lý do |
|---|---|---|
| Platform | Astro 5 (static) | Performance, SEO, static = miễn nhiễm hack (langtuyen.vn precedent) |
| Theme | **Custom build** (không AstroPaper) | Differentiation, brand riêng, bạn là dev |
| Styling | Tailwind v4 | Astro-native, design token friendly |
| Design direction | **Editorial Minimal** + dark default + toggle | Authority feel, Lighthouse 100 dễ, content-first |
| UI/UX detailing | Invoke `ui-ux-pro-max` trong phase plan | Color palette, type pairing, component system chi tiết |
| Hosting | Cloudflare Pages | Free unlimited, PoP SG/HK gần VN, CF Analytics |
| Repo | GitHub single repo, push → CF auto-deploy | Git-based |
| Editor | **Obsidian + Claude Code CLI** | Obsidian write (graph view, mobile), Claude CLI AI/SEO tasks |
| Migration | **Clean slate** (WP chưa có bài, tắt WP, trỏ domain sang Astro) | Không cần 301 redirect |
| CMS | Không dùng trong Phase 1. Phase 2 cân nhắc Pages CMS | Bạn là dev, Markdown đủ |
| Email service | MailerLite | Free 1000 subs, popular VN |
| Comments | Giscus (GitHub Discussions) | Free, backlink side-effect |
| Analytics | CF Web Analytics + Google Search Console + Bing WMT | Privacy-first, no cookie banner |
| Content pillars | AI 50% / SEO 30% / DM 20%, giao thoa "AI for SEO" | Niche hot, ít competitor VN |
| Cadence | 1-2 bài/tuần, long-term | Realistic, đủ build authority |
| Monetization | Email list từ day 1, `/services` + affiliate sau 6 tháng | Content trước, monetize sau |
| Automation (GoClaw + n8n) | **Scope riêng**, brainstorm sau | Không blocking site launch |

## 3. Evaluated approaches (ghi lại để tham khảo)

### Platform
- ❌ Giữ WordPress: initial recommend nhưng user chọn static vì chưa có bài (cost migrate = 0)
- ❌ Next.js: overkill cho blog tĩnh
- ❌ Headless WP: over-engineering
- ✅ **Astro**: zero JS default, content collections, MDX, ecosystem trưởng thành

### Editor
- Cursor only: đơn giản nhưng không có mobile + không graph view
- Obsidian only: thiếu AI deep integration
- ✅ **Obsidian + Claude Code CLI**: best of both, graph view hỗ trợ internal linking SEO

### Design
- ❌ Modern Tech Magazine: risk AI-slop aesthetic 2026
- ❌ Brutalist: khó đọc blog dài, AI crawler khó parse
- ❌ Vietnamese Local Twist: đẹp nhưng niche hẹp hơn audience quốc tế
- ✅ **Editorial Minimal**: content-first, authority, Lighthouse 100

## 4. Architecture

### 4.1 Tech stack
```
Frontend: Astro 5 + MDX + Tailwind v4
Content:  Markdown trong src/content/blog/ (Zod schema validate)
Writing:  Obsidian vault = src/content/blog/
AI:       Claude Code CLI (skills: seo-review, internal-link, llms-update)
Hosting:  Cloudflare Pages (auto-build on git push)
CDN:      Cloudflare edge
Email:    MailerLite embed form
Comments: Giscus
Analytics: CF Web Analytics + GSC + Bing WMT
Images:   astro:assets (auto WebP/AVIF)
Search:   Pagefind (build-time, zero JS search)
```

### 4.2 Information architecture
```
/                           Hero + latest 5 posts + email capture
/blog                       All posts, filter by tag/pillar
/blog/ai/                   Pillar page AI
/blog/seo/                  Pillar page SEO
/blog/digital-marketing/    Pillar page DM
/blog/[slug]                Individual post
/about                      Bio + Person schema + social verify
/projects                   Portfolio: guvadental, kienthucnhakhoa, langtuyen...
/services                   SEO/DM consulting (Phase 2)
/newsletter                 Dedicated signup
/privacy /terms /disclosure /contact
/rss.xml /sitemap-index.xml /robots.txt /llms.txt /llms-full.txt
```

### 4.3 Repo structure
```
src/
├── content/
│   └── blog/
│       ├── ai/ (_pillar.md + cluster posts)
│       ├── seo/
│       └── digital-marketing/
├── components/
│   ├── seo/ (SEO.astro, Schema.astro, FAQSchema.astro, BlogPostSchema.astro)
│   ├── layout/ (Header, Footer, BaseLayout, BlogLayout)
│   ├── blog/ (PostCard, AuthorCard, TableOfContents, ReadingProgress)
│   └── ui/ (Button, Tag, ThemeToggle)
├── pages/
│   ├── index.astro
│   ├── blog/ [slug].astro + index.astro
│   ├── rss.xml.js
│   └── og/[slug].png.ts (OG image auto-gen)
├── lib/
│   └── seo/ (generate-llms-txt.ts, internal-link-suggest.ts, og-image.ts)
├── styles/ (tokens.css, typography.css)
└── content.config.ts (Zod schema)
public/
├── llms.txt, llms-full.txt (build-generated)
├── robots.txt, _redirects
└── images/
```

### 4.4 Design tokens (Editorial Minimal, dark default)
```
Typography:
- Body: Charter / Source Serif (serif, 18px, line-height 1.7)
- Heading: Inter / Söhne (sans, clamp scale)
- Mono: JetBrains Mono (metadata, code)
- Vietnamese: Be Vietnam Pro / IBM Plex Sans VN

Colors (dark default):
- bg: #0F0F10
- surface: #1A1A1C
- ink: #EDEDEE
- muted: #9A9A9E
- accent: TBD (ui-ux-pro-max phase)

Colors (light toggle):
- bg: #FAFAF8
- surface: #FFFFFF
- ink: #111111
- muted: #6B6B70

Layout:
- Max-width content: 680px
- Spacing scale: 4/8/12/16/24/32/48/64/96
- Radius: 4px (subtle)
```

## 5. SEO + AI Search Strategy

### 5.1 Technical SEO (setup 1 lần)
- Meta/OG/Twitter tags component
- Schema JSON-LD: Person, BlogPosting, BreadcrumbList, FAQPage, WebSite
- `@astrojs/sitemap` auto-generate
- `@astrojs/rss` feed
- `robots.txt` reference sitemap + llms.txt
- `_redirects` (Cloudflare Pages, git-tracked)
- Pagefind search (build-time, zero JS)
- IndexNow API auto-ping on publish

### 5.2 AI Search optimization (2026 critical)
- **`llms.txt`**: build-generated shortlist content
- **`llms-full.txt`**: concat all posts cho LLM retrieval
- Clean semantic HTML (`<article>`, `<nav>`, `<aside>`)
- TL;DR block + FAQ schema mỗi post → AI snippet optimization
- Author attribution: `Person` schema + `sameAs` social verify

### 5.3 Replace Rank Math features
| Feature | Replacement |
|---|---|
| Content analysis | Claude CLI skill `/seo-review` pre-publish |
| Internal link suggest | Script Node + embedding (Claude API hoặc local) |
| Keyword density | Claude CLI `/keyword-check` |
| Readability | `reading-time` + Flesch-Kincaid script |
| Schema wizard | MDX component (`<FAQSchema>`, `<HowToSchema>`) |
| Redirection manager | `_redirects` file |

## 6. E-E-A-T Strategy

### 6.1 Experience
- Case study posts mỗi pillar (screenshot + data)
- First-person narrative, dated timeline
- Unique photos (dashboard cá nhân, không stock)
- Failure stories

### 6.2 Expertise
- `/about` chi tiết + `Person` schema + `sameAs` LinkedIn/GitHub/Twitter
- Author card cuối post
- Years of experience, certifications
- `/projects` liệt kê site thật (guvadental, kienthucnhakhoa, langtuyen)

### 6.3 Authoritativeness
- Guest post: marketingtrips, advertisingvietnam, brandsvietnam, gtv-seo (3-5 bài/6 tháng)
- LinkedIn repurpose mỗi blog post
- Podcast/YouTube interview apply
- Community: Reddit r/SEO, Facebook groups VN

### 6.4 Trustworthiness
- HTTPS + SSL (CF)
- `/privacy /terms /contact /disclosure`
- Disclosure affiliate link
- Updated date rõ + published date
- Source citation external links
- No typo, no broken link (CI check)

### 6.5 Page structure template
```
Breadcrumb → H1 Title → Meta (author, date, reading time) →
TL;DR → ToC → Content (first-person, data, dates) →
Sources → FAQ (schema) → Author card → Related posts → Giscus
```

## 7. Content Strategy

### 7.1 Pillar + cluster model
- 3 pillar pages: `/blog/ai/`, `/blog/seo/`, `/blog/digital-marketing/`
- 20-30 cluster posts mỗi pillar (6-12 tháng)
- Internal link: cluster → pillar (primary), cluster → cluster (contextual)
- Giao thoa niche: "AI for SEO", "AI for Marketing" — ít competitor VN

### 7.2 Format mix
- Tutorial: 70%
- Case study first-person: 20%
- Opinion/news: 10%

### 7.3 Publish schedule
- Thứ 3 + Thứ 6 (peak SEO content consumption)
- Editorial calendar 3 tháng trước, viết batch

## 8. Roadmap (3 phases)

### Phase 1 — Setup (Tuần 1-2)
- Astro skeleton + Tailwind v4 + custom design
- Content collections schema (Zod)
- SEO components (meta, schema, OG generator)
- `llms.txt` + `llms-full.txt` build script
- Sitemap, RSS, robots, Pagefind search
- `/about`, `/projects`, `/privacy`, `/terms`, `/contact`
- 3 pillar pages seed
- MailerLite embed
- Giscus integration
- CF Pages deploy + GSC verify + Bing WMT
- Kill WP, trỏ DNS về CF Pages

### Phase 2 — Content build-up (Tháng 1-6)
- 1-2 bài/tuần → ~40-50 bài
- Giao thoa niche "AI for SEO" mạnh
- Case study first-person mỗi pillar
- GSC monitor query/CTR/position
- Tuần: Claude CLI analyze GSC → suggest
- Month 4-6: guest post + podcast apply
- Grow email list (chưa monetize)

### Phase 3 — Monetize (Tháng 6+)
- `/services` page SEO/DM consulting
- Affiliate AI tools trong review posts
- Lead magnet: ebook "AI SEO Playbook 2026"
- Paid newsletter tier (optional)
- Pages CMS nếu có cộng tác viên (Trà)

## 9. Implementation considerations

### 9.1 Risks & mitigation
| Risk | Mitigation |
|---|---|
| Không kỷ luật viết 1-2 bài/tuần | Editorial calendar 3 tháng, viết batch, reminder |
| Mất Rank Math automation | Claude CLI skill + MDX template có slot sẵn |
| Custom design tốn thời gian | Invoke ui-ux-pro-max, time-box 1 tuần, launch MVP |
| Obsidian ↔ git conflict | Chỉ 1 device viết, hoặc Obsidian Sync |
| Author unknown (E-E-A-T initial) | Layer 6-month roadmap, kiên trì build signals |
| AI-slop perception | Disclosure "AI-assisted, human-authored", first-person |

### 9.2 Security
- Static site = miễn nhiễm SQL inject, plugin exploit
- DNS: CF DNSSEC enable
- Repo: secret scanning, no API key in code
- MailerLite form: no PII leak
- Giscus: rate limit spam

## 10. Success metrics

### Phase 1 (Tuần 2)
- Lighthouse 95+ all pages
- GSC verified, sitemap indexed
- 3 pillar pages live
- Email capture funnel works end-to-end

### Phase 2 (Tháng 6)
- 40+ bài publish
- 500+ organic visits/ngày
- 200+ email subs
- 5+ bài rank top 10 VN query
- 10+ referring domains

### Phase 3 (Tháng 12)
- 3,000+ organic visits/ngày
- 1,000+ email subs
- 3+ bài rank top 3 competitive query
- 1+ lead/tuần từ `/services`
- Revenue từ affiliate/consulting: $500+/tháng

## 11. Next steps

1. **Invoke `/ck:plan`** với report này làm context → tạo implementation plan chi tiết các phase
2. Trong plan phase 1 step đầu: invoke `ui-ux-pro-max` để design color palette, type pairing, component mockup
3. Sau plan duyệt → invoke `/ck:cook` để implement

## 12. Unresolved questions

- [ ] Font chính xác cho Editorial Minimal (Charter vs Source Serif vs Iowan)? → ui-ux-pro-max quyết
- [ ] Accent color? → ui-ux-pro-max (dựa personality bạn)
- [ ] Logo/wordmark cho header? → có cần design logo riêng hay chỉ wordmark "nguyennlt"?
- [ ] Email newsletter lead magnet đầu tiên (để kick-start signup)? → brainstorm khi launch Phase 2
- [ ] Domain strategy subdomain cho projects (guva.nguyennlt.com, …) hay link out? → scope riêng
- [ ] Multilingual EN sau này? → giữ option mở, `@astrojs/i18n` built-in nên low-cost add
