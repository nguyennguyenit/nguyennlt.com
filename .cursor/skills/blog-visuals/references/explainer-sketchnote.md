# Explainer sketchnote — style spec

Canonical **drawing language** cho ảnh giải thích trên `nguyennlt.com`. Trích từ các infographic explainer Nguyên chọn: whiteboard doodle, sketchnote kỹ thuật.

Lock phần look (nét, màu, icon). **Không lock** title treatment hay một cấu trúc trang. Mỗi tấm tự chọn cách đặt tiêu đề và xếp thông tin cho claim của nó.

## Look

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

## QA trước khi hiện Nguyên

- [ ] Đọc được nhãn chính khi thu nhỏ ~800px rộng (title không bắt buộc)
- [ ] Pattern khớp loại thông tin (catalog); hướng đọc rõ; không copy header/khuôn của tấm khác
- [ ] Không lọt family bị cấm
- [ ] Không bịa metric / version / logo
- [ ] Chủ thể nằm đúng tầng (ví dụ GoClaw = execution, không phải control plane)
- [ ] Cùng **ngôn ngữ vẽ** với các tấm khác trong bài; title/layout được khác
