# Explainer sketchnote — style spec

Canonical **drawing language** cho ảnh giải thích trên `nguyennlt.com`. Trích từ các infographic explainer chủ site chọn: whiteboard doodle, sketchnote kỹ thuật.

Family này đi **route `imagegen`**. Workflow: constraint packet → Claude CLI Opus (bản hiện hành) viết prompt cuối → host imagegen (Cursor `GenerateImage`, Codex image tool, hoặc tương đương) → inspect. Không vẽ SVG hộp bo góc + chữ làm explainer. SVG deterministic chỉ dành cho topology cần chọn/copy được, không phải bản thay sketchnote khi thiếu Opus.

Lock phần look (nét, màu, icon) **theo một variant**. **Không lock** title treatment hay một cấu trúc trang. Mỗi tấm tự chọn cách đặt tiêu đề và xếp thông tin cho claim của nó.

## Hand-drawn variants

Cùng family `explainer-sketchnote`. Chọn **một** `styleVariant` cho cả bài. Đổi **layout** giữa các tấm; không trộn variant, và không hop paper-cut / clay / glass / isometric / cinematic để “đổi kiểu vẽ tay”.

| id | Tên gọi | Look | Khi nào |
|---|---|---|---|
| `whiteboard-doodle` | Bảng trắng / giấy kẻ | Nền trắng hoặc graph paper, pastel ít, icon kỹ thuật, ít mascot | Mặc định explainer nhúng 16:9 |
| `colorful-learning-poster` | Poster học nhanh | Marker đậm, tab highlighter, panel module, robot mascot | Khi chủ site muốn poster học nhanh (series GoClaw / visual learning poster). Alias cũ: `colorful-hand-drawn-educational-infographic` |
| `conceptual-metaphor-sketch` | Ẩn dụ cảnh | Giấy kem/parchment, đồ vật mang claim (thùng đồ, máy, cây, băng chuyền) | Khi claim là ẩn dụ hoặc mô hình giá trị, không phải sơ đồ thuật ngữ |

**Cách chọn**

Đưa ra **đủ ba lựa chọn**, **phân tích bài này**, rồi **khuyến nghị một id** và **đi tiếp**; chủ site xem ảnh thật ở cuối và đổi hướng nếu cần. Chỉ dừng hỏi khi chủ site đã yêu cầu confirm style từ trước, hoặc khi chủ site phản đối khuyến nghị.

Phân tích theo job của bài, audience đã confirm, funnel, loại thông tin trên ảnh (thuật ngữ / so sánh / ẩn dụ), và chỗ đặt (explainer 16:9 hay poster đứng). Nói vì sao hai id kia thua, không chỉ khen id thắng.

Handoff (tiếng Việt, gọn):

```text
## Style vẽ tay (một bài một kiểu)

1. `whiteboard-doodle` — bảng trắng / giấy kẻ; explainer nhúng 16:9
2. `colorful-learning-poster` — poster học nhanh; tab highlighter, mascot
3. `conceptual-metaphor-sketch` — ẩn dụ cảnh; parchment, đồ vật mang claim

Phân tích:
- whiteboard-doodle: hợp/không vì …
- colorful-learning-poster: hợp/không vì …
- conceptual-metaphor-sketch: hợp/không vì …

Khuyến nghị: `id` — một câu. Mình đi với id này; nói nếu muốn đổi.
```

Nếu chủ site đã nói tên hoặc gửi tấm mẫu: vẫn liệt kê ba lựa chọn, nói tấm/tên đó lock id nào, một câu conflict nếu mẫu lệch job bài, rồi đi tiếp với id đó — dừng hỏi confirm chỉ khi chủ site yêu cầu. Không bịa variant thứ tư. Alias `colorful-hand-drawn-educational-infographic` = `colorful-learning-poster`.

`styleFamily` vẫn là `explainer-sketchnote`. Ghi variant vào `preference.styleVariant` trên mỗi `VisualBrief`.

## Look — `whiteboard-doodle`

- Nền trắng hoặc giấy kẻ xanh nhạt (graph paper). Không texture gỗ, không studio dark.
- Nét mực đen, hơi lệch tay — marker / felt-tip, không vector CAD thẳng tuyệt đối.
- Chữ handwritten sans, đọc được. Header có thể all-caps, sentence case, hoặc không có title. Nhãn ngắn. Không paragraph dài trên ảnh.
- Màu pastel ít, **functional** chứ không trang trí:
  - Light blue: luồng, process trung tính, một số panel
  - Pale green: input, success, lợi ích
  - Soft yellow: highlight, ý, title bar
  - Peach / pale orange: tài nguyên ngoài, bước process
  - Red: lỗi, giới hạn, dấu X — dùng sparingly
  - Accent site `#2563EB` cho chủ thể chính (ví dụ khối GoClaw)
  - Ink `#111111`, giấy `#FAFAFA`, muted `#6B6B70`
- Nhân vật: stick figure, bean people, robot boxy đơn giản. Không mặt photoreal, không stock photo.
- Icon metaphor phẳng: não = LLM, đám mây = memory/RAG, hộp dụng cụ = tools, phễu = lọc rule, kính lúp = inspect, bánh răng = process, chốt vuông/lỗ tròn = sai API.
- Trang trí tối thiểu: sao nhỏ, sparkle, bánh răng góc — filler, không che chữ.

### `colorful-learning-poster`

Dùng khi chủ site muốn **poster học nhanh / visual learning poster** giống một trang ghi chú bằng marker: nhiều module nhưng vẫn có một đường đọc rõ. Đây là biến thể của `explainer-sketchnote`, không phải style family mới. Alias: `colorful-hand-drawn-educational-infographic`.

- Chữ marker đậm, vui, hơi không đều; dùng màu nhấn cho từ khóa, không biến mọi dòng thành headline.
- Section header là nét quệt highlighter, pill hoặc tab màu; panel bo góc có viền mực đen.
- Icon doodle phẳng và mascot robot/nhân vật dễ thương dùng để dẫn mắt hoặc biểu đạt trạng thái, không thay thế dữ kiện.
- Palette sáng, có kiểm soát: vàng cho headline/insight, xanh dương cho chủ thể hoặc process, xanh lá cho đúng/lợi ích, cam hoặc đỏ cho giới hạn/cảnh báo.
- Cho phép bố cục `modular-page` dọc ở tỉ lệ `2:3` hoặc `4:5` khi ảnh là infographic đứng độc lập/social poster. Với ảnh nhúng hoặc ảnh đại diện blog, ưu tiên `16:9` và giảm số module để chữ còn đọc được trên mobile.
- Giữ một câu chuyện xuyên suốt từ trên xuống: tiêu đề → mô hình/vấn đề → cơ chế hoặc ví dụ → kết luận. Không ghép các card rời chỉ để lấp trang.

Cụm prompt nhận diện: `colorful hand-drawn educational infographic, visual learning poster, sketchnote style, bold marker lettering, highlighter section bars, black ink outlines, flat cute doodle mascot, modular panels, clear top-to-bottom reading order`.

### `conceptual-metaphor-sketch`

Dùng khi claim là **ẩn dụ hoặc mô hình giá trị** (capability / workflow / deliverable, bán app vs bán workflow), không phải sơ đồ thuật ngữ hay architecture-at-a-glance.

- Nền giấy kem hoặc parchment nhạt, nét mực tay. Không gỗ sẫm, không studio dark, không photoreal.
- Đồ vật mang claim: thùng đồ = capability, máy = workflow, khối ra băng chuyền = app, cây = kiến thức giữ lại. Mỗi object một vai trò; không trang trí thêm máy móc không có trong bài.
- Ít tab highlighter và ít lưới module kiểu poster. Cảnh minh họa + nhãn ngắn + một phương trình hoặc hai hộp so sánh là đủ.
- Palette ấm, kiểm soát: kem, mực, xanh `#2563EB`, vàng/cam cho deliverable, xanh lá cho asset giữ lại. Không neon, không clay 3D.
- Nhân vật bean/stick đơn giản. Không mặt photoreal.

Cụm prompt nhận diện: `hand-drawn conceptual metaphor sketch, cream or parchment paper, ink outlines, illustrated objects that carry the claim, short labels, warm limited palette, no highlighter-tab poster grid, no photoreal, no 3D clay`.

## Title và cấu trúc — linh hoạt

Đừng copy một “style title” (ribbon banner giữa top, all-caps, bánh răng hai bên) cho mọi ảnh. Đó là một option, không phải identity.

**Title — chọn 1 theo tấm:**

- Không title (hero kiến trúc: nhãn trên khối đã đủ)
- Chữ trần, nhỏ, góc trên
- Pill / rounded box
- Ribbon banner
- Title nằm trong một panel, không phải header cả trang
- Subtitle / câu hook thay vì tên diagram

**Cấu trúc — chọn theo loại thông tin**, catalog đầy đủ ở [layout-catalog.md](layout-catalog.md). Tóm tắt: so sánh → hai cột hoặc linear-vs-branch; 3 phần hệ → three-blocks; nhiều facet không thứ tự → radial; bước 3–4 có caveat → cột đứng; bước 5–6 → lưới 2×3; bước 7–10 → đường uốn đánh số; loại/lỗi → taxonomy; rule pass/fail → phễu hai nhánh; root cause → đánh số phải→trái.

Bắt buộc chỉ có: nét sketchnote, chữ đọc được, một claim, hướng đọc rõ, không family 3D/glass/paper-cut.

## Text trên ảnh

- Claim đầy đủ nằm ở **caption bài**. Ảnh chỉ cần nhãn đủ để đọc diagram.
- Hero/OG: không bắt buộc title lớn. Ưu tiên focal = chủ thể, crop được homepage.
- Scorecard: tên năng lực; dòng giới hạn nếu bài có giới hạn. Cấm % / sao / pass. Bố cục không bắt buộc hub-spoke.
- Checklist: đúng số bước, đúng thứ tự bài. Cấm version (`v1.2.3`, `v3.14.0`, SHA) trừ khi bài yêu cầu pin version **và** tấm đó là diagram pinning. Đường đi không bắt buộc hình S.
- Tiếng Việt được nếu khớp bài; giữ ngắn, không chồng chữ lên icon.

## Prompt template

Ghép 4 khối: style lock + layout + content facts + negative.

```text
STYLE LOCK:
Professional educational sketchnote / digital whiteboard doodle. Hand-drawn black ink outlines, slightly wobbly. White background, faint light-blue graph-paper grid. Soft pastel fills (light blue, pale green, yellow, peach). Legible handwritten sans-serif. Simple stick figures and line-art icons. Accent #2563EB. 16:9, ~1200x675, 8% safe margin.

TITLE + LAYOUT (pick from layout-catalog.md to match the information type):
LAYOUT PATTERN: [id]
READING ORDER: [left-to-right / right-to-left numbered / center-out / top-then-bottom]
TITLE TREATMENT: [none / small / pill / ribbon / in-panel / column headers only]

CONTENT (facts only, no invented metrics):
[what must appear]

NEGATIVE:
no 3D, no isometric diorama, no layered paper-cut, no clay, no liquid glass, no glassmorphism, no bento glass UI, no cinematic lighting, no photoreal people, no fake dashboards, no vendor logos, no holograms, no neon cyberpunk, no pie charts, no progress rings as scores, no watermarks, no tiny unreadable paragraphs, no cloned ribbon-banner header if this diagram does not need one
```

### Ví dụ — poster giáo dục dọc nhiều module

```text
Colorful hand-drawn educational infographic / visual learning poster, still inside the explainer-sketchnote family. Portrait 2:3. Bold black marker lettering, yellow highlighter title area, blue/green/orange section tabs, rounded white panels with slightly wobbly black outlines, flat doodle icons, and one small friendly robot mascot used only as a reading guide. LAYOUT PATTERN: modular-page. READING ORDER: clear top-to-bottom story — core model, weakness, improved mechanism, concrete example, final takeaway. Keep every label short and factual; preserve generous gaps between modules. Accent #2563EB. No copied artist signature, no paragraphs, no fake UI, no invented metrics, no decorative card grid without narrative flow.
```

### Ví dụ — architecture (ít chữ, không page title)

```text
Two-band architecture sketchnote, no large page title. Upper pale-green band labeled PLATFORM CONTROL PLANE owned by the platform team, with small icons for IAM, secrets, CI/CD, policy, SLO, eval. Lower light-blue band labeled EXECUTION PLANE containing a royal-blue rounded square labeled GoClaw. Left: chat, API, webhook inputs. Right: model, tool, PostgreSQL. Dashed ownership boundary between bands. GoClaw is not inside the control-plane box. White grid paper, hand-drawn ink, 16:9.
```

### Ví dụ — five capabilities (card cluster, không hub bắt buộc)

```text
Sketchnote of five equal capability cards in a loose row or cluster, not a cloned ribbon header. Labels: Self-service, Runtime, Provider & state, Isolation & security, Telemetry. Each card has one simple icon and a short Limit note. Optional small GoClaw mark. No pies, no percentages, no medals, no progress rings. Whiteboard doodle, 16:9.
```

### Ví dụ — ten steps (đường đi tự chọn)

```text
Numbered-step sketchnote. Exactly ten stations for an isolated one-day evaluation, ending at ownership gap. Small title or no title. Path may be a row, two columns, or a winding line — pick what stays readable. No version numbers on tags. Pastel boxes, hand-drawn arrows, 16:9.
```

## QA trước khi hiện chủ site

- [ ] Đọc được nhãn chính khi thu nhỏ ~800px rộng (title không bắt buộc)
- [ ] Pattern khớp loại thông tin (catalog); hướng đọc rõ; không copy header/khuôn của tấm khác
- [ ] Không lọt family bị cấm
- [ ] Không bịa metric / version / logo
- [ ] Chủ thể nằm đúng tầng (ví dụ GoClaw = execution, không phải control plane)
- [ ] Cùng **styleVariant** với các tấm khác trong bài; title/layout được khác
