# Layout catalog — chọn bố cục theo loại thông tin

Trích từ các infographic explainer chủ site gửi (debugging agents, workflow vs agent, 3 components, 6 steps, chatbot vs agentic, 4-step integration, v.v.).

**Cách dùng:** nhìn claim của tấm → chọn 1 pattern (được kết hợp tối đa 2 nếu ảnh đủ rộng). Mục tiêu: người đọc biết đọc từ đâu, và hiểu thuật ngữ mà không đoán metaphor.

Ngôn ngữ vẽ vẫn sketchnote. Catalog này chỉ nói **xếp thông tin**.

## Router — thông tin gì thì layout nào

| Thông tin cần nói | Pattern | Vì sao dễ đọc |
|---|---|---|
| Hai khái niệm khác nhau (cũ/mới, workflow/agent, chatbot/agentic) | `two-column-compare` hoặc `linear-vs-branch` | Mắt so hai cột, không phải giải mã 3D |
| “Khi nào dùng A / khi nào dùng B” kèm so sánh | `compare-plus-when` | Flow trên, đặc tính giữa, callout dưới |
| 3 phần hợp thành một hệ (LLM, memory, tools) | `three-blocks` | Trái→phải, mỗi khối một vai trò |
| Một hệ với nhiều mặt, **không** có thứ tự | `radial-hub` | Tâm = hệ, nan = facet |
| Năng lực ngang nhau quanh một sản phẩm | `equal-cards` hoặc `hub-spoke` | Không pie, không điểm; panel đều |
| Hai tầng sở hữu / control vs execution | `two-band` | Ranh giới ngang, chủ thể đúng dải |
| Pipeline input → xử lý → output | `ltr-flow` | 3 cột, mũi tên đặc đi tới |
| 3–4 bước, mỗi bước có action + cảnh báo | `vertical-step-columns` | Mỗi cột tự chứa đủ ý |
| 5–6 bước đều nhau | `grid-2x3` | Đánh số + mũi tên, không cần đường uốn |
| 7–10 bước | `s-path` hoặc hai hàng đánh số | Thứ tự rõ, không nhồi 10 cột |
| Catalog loại (lỗi, use case, năng lực) **không** phụ thuộc thứ tự | `taxonomy-grid` | 1 panel = 1 loại = 1 icon + 1 câu |
| Vì sao khó / nhiều nguyên nhân + 1 kết luận | `challenge-grid` | So sánh hoặc 4 panel + banner đáy |
| Đau → cách làm → kết quả | `problem-method-outcome` | Trái pain, giữa method, phải insight |
| Rule phải pass hoặc fail (không silent) | `funnel-branch` | Xanh = hợp lệ, đỏ = vi phạm |
| Tìm bước sai đầu tiên | `backward-trace` | Đánh số từ kết quả sai, đi ngược |
| Cùng dữ liệu, nhiều cách nhìn (log → tree/timeline) | `same-data-many-views` | Tường gạch → vài sơ đồ nhỏ |
| Một tấm phải mang cả bài (hiếm trên 16:9) | `modular-page` | Nhiều module; chỉ khi chủ site xin infographic đầy trang |

Nếu không khớp hàng nào: lấy pattern gần nhất sao cho **hướng đọc rõ**. Đừng mặc định ribbon + hộp giống nhau.

## Patterns

Mỗi pattern: khi nào, mắt đọc thế nào, cue bỏ vào prompt.

### `two-column-compare`

Hai khái niệm đối lập. Cột trái / cột phải, header màu khác (ví dụ blue vs green). Có thể có VS ở giữa.

Cue: `side-by-side comparison, two vertical columns, different pastel header colors, VS in the middle, same row structure so differences scan quickly`

### `linear-vs-branch`

Một bên quy trình thẳng (Prompt → LLM → Response), bên kia não/analysis rồi **nhiều nhánh action**.

Cue: `left column linear three-step chain; right column branches from an analysis node to several actions; same sketchnote language, not a 3D scene`

Dùng khi bài nói “cái này tuần tự / cái kia tự quyết”. Không dùng nếu hai bên đều tuyến tính — lúc đó `two-column-compare` đủ.

### `compare-plus-when`

So sánh + bảng đặc tính + hộp “khi nào dùng”. Flow trên, table giữa, callout dưới.

Cue: `top: two mini flowcharts; middle: compact characteristic rows; bottom: two hatched 'when to use' boxes`

### `three-blocks`

Ba khối dọc, mũi tên dày. Được mũi tên hai chiều nếu hai phần nói chuyện với nhau (LLM ↔ memory).

Cue: `three vertical sections left to right, thick hand-drawn arrows, optional double-ended arrow between collaborating parts, one icon metaphor per block`

### `radial-hub`

Tâm = hệ / agent. Mũi tên tỏa ra module. Không giả sequential.

Cue: `radial layout, central system character, arrows out to themed modules, not a numbered sequence`

### `hub-spoke` / `equal-cards`

Năng lực **bằng nhau**. Hub-spoke: lõi giữa, panel quanh. Equal-cards: hàng hoặc cụm, không cần tâm.

Cue: `five equal pastel panels, no pie charts or scores; either a loose cluster or a small hub with spokes`

### `two-band`

Hai dải ngang, dashed boundary. Chủ thể chỉ nằm đúng dải (execution ≠ control plane).

Cue: `two horizontal bands, dashed ownership boundary, subject only in the correct band, small icons per capability, little or no page title`

### `ltr-flow`

Trái input, giữa runtime, phải output/tài nguyên. Mũi tên đặc đi tới, nét đứt feedback.

Cue: `left-to-right three columns: inputs, processing core, external resources; solid arrows forward, dashed arrows back`

### `vertical-step-columns`

3–4 cột đứng, mỗi cột: số + metaphor + action + hộp cảnh báo (đỏ X nếu “đừng làm”).

Cue: `three or four vertical step panels left to right, each with a metaphor, a short action list, and a small warning box; blocky arrows between panels`

### `grid-2x3`

Sáu bước (hoặc 4–6) đều nhau, hai hàng, mũi tên nối.

Cue: `six numbered rounded boxes in two rows of three, thick arrows showing sequence`

### `s-path`

Nhiều bước hơn một hàng. Đường uốn trái→phải rồi phải→trái, **đánh số** để không lạc hướng.

Cue: `serpentine numbered path, numbered circles so reading order is unambiguous`

### `taxonomy-grid`

4–7 loại ngang hàng về mặt logic. Mỗi panel: số, title, 1 icon, 1 câu. Không mũi tên thứ tự trừ khi bài có thứ tự.

Cue: `numbered taxonomy panels in a row or 2-row grid, one icon and one short sentence each, no implied sequence arrows`

### `challenge-grid`

Nhiều lý do + một câu chốt. So sánh nhỏ + 3–4 panel vấn đề + banner kết luận đáy.

Cue: `grid of problem panels plus a bottom conclusion banner; optional small traditional-vs-new comparison`

### `problem-method-outcome`

Trái = pain (log, giờ, stress). Giữa = method. Phải = insight (phút, dashboard đơn giản — không bịa metric). Có thể có hàng phụ “logs → tree / timeline / sequence”.

Cue: `left nightmare/pain, center systematic method, right calmer outcome; hours-to-minutes only if the article states that; no fake dashboard data`

### `funnel-branch`

Input vào phễu/rule. Nhánh xanh CHECK, nhánh đỏ X + log vi phạm.

Cue: `funnel of executable constraints, then a green valid path and a red rule-violation path, no silent failures`

### `backward-trace`

Bắt đầu từ kết quả sai (phải), đi ngược về bước lệch đầu tiên (trái). Ghi rõ “flow right to left” và số 1–n.

Cue: `root-cause tracing numbered right to left: final wrong result, previous logs, previous input, first deviation labeled root cause`

### `same-data-many-views`

Một nguồn (tường log) → vài hình nhỏ: tree, timeline, sequence.

Cue: `raw logs as a brick wall transforming into a tree view, a timeline, and a sequence diagram, same data not new facts`

### `modular-page`

Nhiều module trên một trang (so sánh + list + 4 bước + FAQ). Chỉ khi infographic đứng độc lập. Trên hero 16:9 blog thường **quá chật** — tách thành nhiều tấm.

Cue: `modular magazine layout on grid paper, distinct rounded sections, only if density stays readable at 1200px`

## Kết hợp cho phép

- Mindset: `two-column-compare` trên + `taxonomy-grid` dưới (ảnh “old vs new mindset + 5 error types”).
- Diagnosis: `funnel-branch` trên + `backward-trace` dưới (ảnh “automated diagnosis + root cause”).
- Không kết hợp 3 pattern trên một tấm 16:9.

## Title đi kèm layout

Chọn title sao cho **không cướp** cấu trúc:

| Layout | Title thường hợp |
|---|---|
| `two-band`, `ltr-flow`, hero kiến trúc | Không title, hoặc chữ nhỏ góc |
| `two-column-compare`, `linear-vs-branch` | Hai header cột, có thể không có title trang |
| `grid-2x3`, `s-path`, `vertical-step-columns` | Title ngắn hoặc số bước làm header |
| `taxonomy-grid`, `challenge-grid` | Title trang hoặc banner kết luận |
| `radial-hub` | Nhãn ở tâm, không cần ribbon |

## Prompt: nhét pattern vào khối LAYOUT

```text
LAYOUT PATTERN: [pattern id from this catalog]
READING ORDER: [left-to-right / right-to-left numbered / center-out / top-then-bottom]
WHY THIS FITS: [one clause — the information type]
```
