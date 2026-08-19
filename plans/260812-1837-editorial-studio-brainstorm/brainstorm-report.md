---
title: 'Brainstorm — Editorial Studio cho nguyennlt.com'
date: 2026-08-12
status: approved
revision: 2
next: implementation-plan
---

# Brainstorm Report — Editorial Studio cho nguyennlt.com

## Tóm tắt quyết định

Xây một Editorial Studio online, chỉ Nguyễn NLT truy cập, để tạo bài mới và sửa bài đã publish mà không phải tự tạo pull request. Nội dung tiếp tục là Markdown/MDX trong GitHub; Astro, typed schema, GitHub Actions và Cloudflare Pages vẫn là pipeline xuất bản.

Studio không bỏ Git. **Cập nhật bài viết** tạo commit có chủ đích vào `main`; GitHub Actions kiểm tra và Cloudflare chỉ phát hành khi bước dựng site đạt. **Lưu bản nháp** ghi vào branch làm việc riêng nên không ảnh hưởng website. PR vẫn là lựa chọn cho bài cần review sâu, không còn là bước bắt buộc.

Đây là thay đổi có chủ đích so với quyết định ngày 11/07/2026 “chưa cần CMS, chỉ publish qua Draft PR”. Bài GoClaw cung cấp bằng chứng mới: sau khi nội dung gần hoàn chỉnh, nhu cầu đọc lại, chỉnh nhanh và cập nhật bài đã publish tạo ra ma sát đủ lớn để cần một giao diện biên tập.

## Brainstorm contract

### Outcome

Nguyễn NLT có thể mở Studio trên trình duyệt, đăng nhập, chọn bài, viết hoặc chỉnh sửa, xem preview, lưu nháp và cập nhật production mà không thao tác Git hay tạo PR thủ công.

### Constraints

- Giữ Astro 6, Markdown/MDX, typed frontmatter, GitHub và Cloudflare Pages.
- GitHub vẫn là source of truth; không chuyển nội dung sang database.
- Chỉ một chủ sở hữu trong MVP; không xây role hoặc multi-author workflow.
- Không đưa GitHub token hay Cloudflare secret xuống browser.
- Mọi lần cập nhật production phải có xác nhận, commit để truy vết và khả năng rollback.
- Bài lỗi schema hoặc không dựng được site không được deploy.
- Giữ nguyên URL, SEO metadata, image path và content collection hiện tại.
- Tương thích với các bài đang có, kể cả bài `draft: true`.

### Non-goals

- Không xây CMS đa tenant hoặc sản phẩm CMS tổng quát.
- Không thay GitHub bằng database, object CMS hoặc headless CMS bên ngoài.
- Không làm cộng tác thời gian thực, approval nhiều cấp hoặc lịch biên tập nhóm trong MVP.
- Không xây page builder kéo-thả hay WYSIWYG kiểu WordPress.
- Không tích hợp AI viết/audit/tạo ảnh trong MVP; có thể bổ sung sau.
- Không thay đổi quy trình review cho bài mà tác giả chủ động chọn **Gửi duyệt**.

### Acceptance criteria

- Người không được cấp quyền không thể mở Studio hoặc gọi write API.
- Studio liệt kê được bài draft và bài đã publish từ repository.
- Frontmatter tuân theo `blogSchema`; category, tag, ngày, ảnh và trạng thái draft dùng structured form.
- Editor có chế độ soạn Markdown và preview gần với giao diện bài thật.
- Upload được ảnh WebP, chèn đường dẫn, alt text và caption.
- **Lưu bản nháp** không thay đổi nội dung production.
- **Xuất bản/Cập nhật bài viết** không yêu cầu PR, nhưng bắt buộc hiển thị diff và xác nhận trước khi ghi.
- Mỗi lần publish tạo một commit rõ ràng, cập nhật `modDatetime`, chạy kiểm tra và hiển thị trạng thái deploy.
- Nếu kiểm tra hoặc deploy thất bại, website đang chạy giữ phiên bản cũ; Studio cung cấp hành động sửa lại hoặc rollback.
- Hoàn tác lần cập nhật gần nhất bằng một commit mới; không rewrite lịch sử Git.
- Thay đổi trong `src/content/blog/**` thực sự kích hoạt deployment.

## Evidence từ repository hiện tại

| Evidence                                                       | Ý nghĩa đối với Studio                                                            |
| -------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| Bài nằm tại `src/content/blog/<category>/YYYY-MM-DD-<slug>.md` | Không cần migration nội dung                                                      |
| `src/lib/content-schema.ts` là module Zod thuần                | Có thể tái sử dụng schema cho Studio API và test                                  |
| `scripts/new-post.ts` scaffold bài với `draft: true`           | Studio giữ đúng convention hiện tại                                               |
| Route bài và RSS lọc `draft: true`                             | Draft trong repo không lộ ra website                                              |
| GitHub Actions đã có schema check, lint, test và dựng site     | Không cần tạo validator thứ hai làm nguồn sự thật                                 |
| Production được deploy từ `main`                               | Commit vào `main` là ranh giới publish tự nhiên                                   |
| `Deploy Pages` đang ignore toàn bộ `**.md`                     | Phải sửa; nếu không, cập nhật Markdown có thể không kích hoạt deploy              |
| API không cho đọc ruleset/protection với gói repo hiện tại     | Không giả định branch protection bảo vệ direct write; Studio phải tự có guardrail |

## Vấn đề cần giải quyết

Workflow Git + PR hiện tại an toàn nhưng có ma sát cho một tác giả:

1. Muốn sửa một câu trong bài đã publish vẫn phải tạo branch, commit và PR.
2. Nội dung, frontmatter, ảnh, preview, CI và deploy nằm ở nhiều công cụ.
3. Ma sát khiến tác giả ngại merge hoặc trì hoãn chỉnh sửa nhỏ sau publish.

Nhu cầu thật không phải “bỏ Git”. Nhu cầu là ẩn Git phía sau một trải nghiệm biên tập an toàn.

## Các phương án

### A. Studio Git-backed tùy biến trong repo

Một UI Astro gọi Cloudflare Worker. Worker xác thực người dùng, đọc/ghi GitHub Contents API và theo dõi GitHub Actions.

**Ưu điểm:** khớp schema, image convention và deploy pipeline; không migrate nội dung; UX kiểm soát được Lưu nháp, Gửi duyệt và Cập nhật production.

**Nhược điểm:** phải tự xây auth, editor, media upload, diff, trạng thái workflow và rollback.

**Giả định lớn nhất:** nhu cầu đủ riêng để lợi ích kiểm soát UX lớn hơn chi phí bảo trì một app nhỏ.

**Điểm thất bại đầu tiên:** quyền GitHub hoặc write API quá rộng, tạo đường ghi production thiếu kiểm soát.

### B. Tích hợp Git-based CMS có sẵn

**Ưu điểm:** nhanh có form editor và media workflow; ít UI phải tự xây.

**Nhược điểm:** có thể không khớp schema, ảnh, audit và workflow riêng; phụ thuộc format/sản phẩm bên ngoài; auth và direct publish vẫn phải cấu hình.

**Giả định lớn nhất:** CMS hỗ trợ Astro 6, Markdown hiện tại và direct Git publish mà không tạo format riêng.

**Điểm thất bại đầu tiên:** editor sửa Markdown/frontmatter ngoài ý muốn hoặc preview không đúng pipeline thật.

### C. Chuyển bài sang database/headless CMS

**Ưu điểm:** autosave/revision phong phú; cập nhật có thể không cần dựng lại site.

**Nhược điểm:** thay đổi lớn ở rendering, search, RSS, sitemap, OG, cache và backup; mất lợi thế Git-native; chi phí vượt nhu cầu một tác giả.

**Giả định lớn nhất:** tốc độ cập nhật không rebuild quan trọng hơn tính đơn giản của static site.

**Điểm thất bại đầu tiên:** migration tạo nhiều surface vận hành nhưng không cải thiện cadence tương xứng.

## Hướng đề xuất

Chọn **A — Studio Git-backed tùy biến**, làm MVP nhỏ và có thể bỏ được nếu không hiệu quả.

```mermaid
flowchart LR
  A[Nguyễn NLT] -->|Cloudflare Access| B[Editorial Studio]
  B --> C[Studio Worker API]
  C -->|content paths only| D[GitHub repository]
  D --> E[GitHub Actions checks]
  E -->|pass| F[Cloudflare Pages deploy]
  E -->|fail| G[Giữ production hiện tại]
  F --> H[nguyennlt.com]
```

### Thành phần và trách nhiệm

| Thành phần        | Trách nhiệm                                                             |
| ----------------- | ----------------------------------------------------------------------- |
| Astro Studio UI   | Danh sách bài, metadata form, Markdown editor, preview, diff và confirm |
| Cloudflare Access | Chỉ cho tài khoản được duyệt truy cập Studio và API                     |
| Studio Worker     | Xác minh identity, giới hạn path, gọi GitHub API, theo dõi workflow     |
| GitHub            | Source of truth, draft branches, commits và revision history            |
| GitHub Actions    | Kiểm tra authoritative và production deployment                         |
| Cloudflare Pages  | Giữ bản production cũ nếu lần phát hành mới thất bại                    |

### Quyền GitHub

Ưu tiên GitHub App chỉ cài trên repository này, quyền tối thiểu `Contents: read/write`, `Actions: read` và quyền dispatch nếu cần. Không dùng token cá nhân trong frontend. Nếu MVP dùng fine-grained token để giảm thời gian setup, token chỉ tồn tại dưới dạng Worker secret, giới hạn đúng một repo và có đường chuyển sang GitHub App.

## Luồng trải nghiệm

### Tạo bài mới

1. Chọn category, nhập slug; Studio sinh frontmatter từ `blogSchema`, mặc định `draft: true`.
2. Soạn nội dung, upload ảnh, điền alt/caption và preview.
3. **Lưu bản nháp** ghi vào branch `studio/<slug>`; production không đổi.
4. **Xuất bản** hiển thị diff, checklist và xác nhận.
5. Studio ghi phiên bản đã xác nhận vào `main` với `draft: false`.
6. GitHub Actions kiểm tra; Cloudflare chỉ phát hành nếu đạt.

### Sửa bài đã publish

1. Studio đọc bài từ `main` và tạo/reuse branch `studio/<slug>`.
2. **Lưu bản nháp** chỉ cập nhật branch Studio.
3. **Cập nhật bài viết** hiển thị diff so với `main`.
4. Sau xác nhận, Studio cập nhật `modDatetime` và tạo một commit production.
5. UI hiển thị `pending`, `deployed` hoặc `failed`.

### Gửi duyệt tùy chọn

**Gửi duyệt** tạo PR từ branch làm việc thay vì ghi `main`. Dùng cho bài mới, thay đổi lớn hoặc nội dung cần người khác review; không phải mặc định.

### Rollback

Studio giữ SHA của commit production gần nhất do nó tạo. **Hoàn tác cập nhật** tạo commit mới phục hồi nội dung và asset trước đó, rồi chạy lại pipeline. Không force push hoặc xóa lịch sử.

## Guardrails bắt buộc

- API chỉ đọc/ghi dưới `src/content/blog/**` và `public/images/blog/**` trong MVP.
- Chặn path traversal, symlink, file thực thi và MIME ngoài allowlist.
- Giới hạn upload; chuẩn hóa ảnh sang WebP trước khi commit.
- Validate frontmatter bằng `blogSchema`; GitHub Actions là cổng kiểm tra cuối.
- Publish phải kèm SHA của phiên bản `main` đã preview; nếu nguồn đổi, dừng và yêu cầu reload/merge.
- Diff và confirm bắt buộc cho publish, update và rollback.
- Sanitize commit message; không nhận chuỗi tùy ý làm lệnh hoặc path.
- Log actor, article path, old SHA, new SHA và workflow run; không log token.
- Rate limit write API và chống replay cho publish request.
- Không để frontend bundle hoặc source map làm lộ write credential.

## Phạm vi MVP

### Có trong MVP

- Auth một người dùng.
- Danh sách/tìm/lọc bài draft và published.
- Tạo/sửa Markdown và structured frontmatter.
- Preview dùng typography bài viết.
- Upload/chèn WebP, alt text, caption.
- Lưu nháp trên branch Studio.
- Diff trước publish.
- Publish/update không qua PR.
- Tùy chọn tạo PR.
- Trạng thái CI/deploy và rollback lần cập nhật gần nhất.

### Để sau MVP

- AI viết, audit hoặc tạo ảnh trực tiếp trong Studio.
- Autosave server-side theo từng phím; MVP dùng local recovery và explicit Save.
- Scheduling, calendar, analytics, collaborative editing.
- Revision browser đầy đủ; MVP dùng commit link và rollback gần nhất.
- Rich-text/block editor.
- Mobile-first full editor; MVP responsive đủ để sửa nhỏ.

## Thay đổi repository dự kiến

Đây là ranh giới cho bước lập plan, chưa chốt tên file:

- Thêm Studio UI và component editor/preview/diff.
- Thêm Cloudflare Worker hoặc API namespace riêng.
- Tái sử dụng `blogSchema` cho validation dùng chung.
- Thêm GitHub client với path allowlist và optimistic concurrency.
- Bổ sung workflow cho publish/status nếu direct API chưa đủ.
- Sửa `Deploy Pages` để `src/content/blog/**` kích hoạt deploy; không ignore toàn bộ Markdown.
- Thêm test cho auth boundary, path allowlist, schema, draft/publish, conflict và rollback.
- Chỉ cập nhật deployment/security docs sau khi implementation chốt.

## Validation và đo thành công

- Sửa một typo trong bài đã publish từ Studio tới production mà không tạo PR.
- Production cũ phục vụ trong lúc phiên bản mới được dựng.
- Studio hiển thị commit và deployment URL.
- Frontmatter sai bị chặn trước khi production thay đổi.
- Publish với base SHA cũ bị chặn thay vì ghi đè.
- Người không qua Access nhận 401/403 ở UI và API.
- Rollback khôi phục đúng nội dung và tạo deployment mới.
- Không secret nào xuất hiện trong frontend, Git history hoặc CI log.
- Sau năm lần chỉnh bài thật, thao tác Git/PR thủ công cho chỉnh sửa thường bằng 0.

## Rủi ro

| Rủi ro                              |     Mức độ | Cách giảm                                                                  |
| ----------------------------------- | ---------: | -------------------------------------------------------------------------- |
| Credential ghi repository bị lộ     |        Cao | Access, Worker secret, GitHub App least privilege, không token phía client |
| Ghi đè thay đổi mới                 |        Cao | Base SHA, optimistic concurrency, conflict UI                              |
| Commit `main` nhưng checks thất bại | Trung bình | Preflight schema, fail-closed deploy, trạng thái lỗi và rollback           |
| Preview khác production             | Trung bình | Reuse typography/components; bổ sung branch preview nếu cần fidelity cao   |
| Draft làm nhiễu lịch sử             |       Thấp | Draft branch riêng; production chỉ nhận commit đã xác nhận                 |
| Scope phình thành CMS tổng quát     | Trung bình | Một user, hai content paths, không roles/database/page builder             |
| Markdown update không deploy        |        Cao | Sửa `paths-ignore`; test trigger cho content path                          |

## Quyết định đã chốt

- Studio online, không phải local-only.
- Studio chạy tại `studio.nguyennlt.com` để cô lập auth, CSP và deployment khỏi website public.
- MVP hỗ trợ đầy đủ cả desktop lẫn mobile, không giới hạn mobile ở chỉnh sửa nhỏ.
- GitHub tiếp tục là source of truth.
- Bài published được cập nhật không cần PR.
- Lưu nháp không thay đổi production.
- Direct publish vẫn cần diff, confirm, kiểm tra, commit và deploy status.
- PR là tùy chọn.
- Không migrate database CMS trong MVP.
- Chọn custom Git-backed Studio vì phù hợp schema và workflow riêng.

## Câu hỏi chưa chốt

Không còn. Nguyễn NLT đã chọn `studio.nguyennlt.com` và yêu cầu full editing trên cả desktop lẫn mobile cho MVP.
