---
type: research
date: 2026-08-12
status: complete
topic: Phong cách tạo ảnh AI cho bài viết editorial
scope: NguyenNLT SEO blog skill
---

# Research: Phong cách tạo ảnh AI đa dạng cho bài viết

## Tóm tắt

Ảnh trong một bài viết không nên đa dạng bằng cách đổi style ngẫu nhiên. Cách bền vững hơn là giữ một hệ nhận diện cố định, sau đó thay đổi **vai trò truyền đạt**, **chất liệu**, **góc nhìn**, **bố cục** và **mức độ hiện thực** theo nội dung từng đoạn.

Một bài dài nên dùng 2–3 họ phong cách có quan hệ với nhau, kết hợp nhiều định dạng: ảnh hero giàu cảm xúc, sơ đồ giải thích, hình minh họa khái niệm, bằng chứng thực tế và hình tổng kết. Các hình cần làm một trong năm việc: định hướng, giải thích, so sánh, chứng minh hoặc tóm tắt.

Khuyến nghị chính cho skill NguyenNLT:

1. Thêm thư viện phong cách có điều kiện sử dụng rõ ràng, thay vì chỉ yêu cầu “conceptual visual”.
2. Tạo visual manifest ngay từ outline, ghi vai trò, kiểu ảnh, công cụ, dữ kiện và vị trí của từng hình.
3. Phân tuyến công cụ: image generation cho hình diễn giải/cảm xúc; SVG, Mermaid, Excalidraw hoặc HTML cho thông tin cần chính xác; screenshot cho bằng chứng sản phẩm; chart cho dữ liệu định lượng.
4. Giữ brand constants xuyên suốt, nhưng thay đổi medium, perspective, composition, texture và lighting.
5. Không giao chữ dài, số liệu hay topology quan trọng cho model tạo ảnh raster.

## Phương pháp và nguồn

Research tập trung vào tài liệu chính thức, còn hiệu lực đến tháng 8/2026:

- [OpenAI Image generation](https://developers.openai.com/api/docs/guides/image-generation): khả năng tạo/chỉnh ảnh nhiều lượt, định dạng đầu ra và các giới hạn về chữ, tính nhất quán, bố cục chính xác.
- [Google Imagen prompt guide](https://cloud.google.com/vertex-ai/generative-ai/docs/image/img-gen-prompt-guide): cấu trúc prompt, style modifiers, camera, ánh sáng, vật liệu, tỷ lệ ảnh và giới hạn chữ trong ảnh.
- [Adobe Firefly prompt guidance](https://helpx.adobe.com/firefly/web/work-with-images/generate-images/writing-effective-text-prompts.html): cách mô tả trực tiếp chủ thể, cảm xúc, phong cách, ánh sáng và quy trình lặp.
- [Adobe Style Kits](https://helpx.adobe.com/firefly/web/work-with-enterprise-features/collaborate-using-style-kits/style-kits-overview.html): khóa và tái sử dụng prompt, style, structure và thiết lập thương hiệu.
- [Midjourney Style Reference](https://docs.midjourney.com/hc/en-us/articles/32180011136653-Style-Reference) và [Moodboards](https://docs.midjourney.com/hc/en-us/articles/39193335040013-Moodboards): tách nội dung khỏi “visual vibe”, điều chỉnh cường độ và xây phạm vi thẩm mỹ rộng hơn.
- [W3C: Complex images](https://www.w3.org/WAI/tutorials/images/complex/): yêu cầu cung cấp nội dung tương đương cho sơ đồ và biểu đồ phức tạp.
- [Google Images SEO best practices](https://developers.google.com/search/docs/appearance/google-images): ngữ cảnh ảnh, alt text, ảnh responsive và hiệu năng.

## Những kết luận có thể áp dụng ngay

### 1. Prompt tốt cần mô tả cả nội dung lẫn ngôn ngữ hình ảnh

Công thức nền từ Google Imagen là **subject + context/background + style**. Với bài editorial, cần mở rộng thành:

> Mục đích truyền đạt + chủ thể + quan hệ/hành động + medium/style + bố cục/góc nhìn + ánh sáng/màu/chất liệu + brand constants + chính sách chữ + ràng buộc sự thật + tỷ lệ/safe area + exclusions.

Một prompt chỉ ghi tên style thường tạo ra ảnh đẹp nhưng không làm rõ luận điểm. Một prompt chỉ mô tả nội dung thường đúng ý nhưng nhạt, thiếu hệ thẩm mỹ.

### 2. Đa dạng nên nằm trong một hệ thống

Giữ cố định:

- Bảng màu chủ đạo và màu nhấn.
- Độ tương phản, sắc độ và mức bão hòa.
- Hình học, bo góc, độ dày nét, icon family.
- Cách dùng grain, shadow và khoảng trống.
- Tinh thần thương hiệu: rõ ràng, kỹ thuật nhưng thân thiện.

Cho phép thay đổi:

- Medium: vector, giấy cắt, clay 3D, ảnh chụp, mực, collage.
- Perspective: front-on, top-down, isometric, macro, wide shot.
- Composition: centered, split screen, grid, journey, exploded view.
- Lighting: daylight, studio softbox, cinematic rim light, flat print.
- Mức hiện thực: diagrammatic → illustrative → photorealistic → surreal.

Đây là cách Style Kits, style references và moodboards giải quyết đồng thời hai nhu cầu: nhất quán thương hiệu và đủ phạm vi biểu đạt.

### 3. Model tạo ảnh không phải công cụ đúng cho mọi visual

OpenAI ghi nhận các giới hạn còn tồn tại ở việc đặt chữ chính xác, duy trì nhân vật/brand element qua nhiều ảnh và tuân thủ bố cục có cấu trúc chặt. Vì vậy:

| Nhu cầu | Công cụ nên dùng | Không nên giao cho image model |
|---|---|---|
| Hero, ẩn dụ, cảm xúc | Image generation | Chữ headline dài trong ảnh |
| Kiến trúc, data flow, sequence | SVG, Mermaid, Excalidraw, technical diagram | Topology hoặc nhãn quan trọng |
| So sánh, checklist, bảng | HTML/CSS hoặc SVG | Bảng nhiều ô và nhiều chữ |
| UI/product thực tế | Screenshot có kiểm chứng | UI giả trông như sản phẩm thật |
| Số liệu định lượng | Chart từ dữ liệu nguồn | Số liệu do model tự dựng |
| Khái niệm trừu tượng | Image generation hoặc editorial illustration | Chi tiết kỹ thuật không được xác minh |

## Thư viện phong cách đề xuất

### Nhóm A — Chính xác và giải thích

#### 1. Clean technical vector

- Dùng cho: thành phần hệ thống, mô hình khái niệm, so sánh có cấu trúc.
- Đặc trưng: hình học sạch, ít màu, nét đồng nhất, nhiều khoảng trắng.
- Điểm mạnh: đọc nhanh, responsive tốt nếu xuất SVG.
- Rủi ro: dễ giống slide doanh nghiệp; cần motif riêng của thương hiệu.
- Công cụ: SVG/HTML/technical diagram ưu tiên hơn raster generation.

#### 2. Blueprint / technical pencil

- Dùng cho: giải thích “bên trong hệ thống”, thiết kế, trade-off kỹ thuật.
- Đặc trưng: nền giấy hoặc xanh blueprint, đường dựng, annotation ngắn.
- Điểm mạnh: tạo cảm giác đang khám phá cơ chế.
- Rủi ro: model có thể tạo ký hiệu hoặc chữ vô nghĩa; thêm nhãn sau bằng SVG.

#### 3. Isometric system map

- Dùng cho: platform, infrastructure, nhiều lớp tác nhân và công cụ.
- Đặc trưng: góc isometric, module dạng khối, tuyến kết nối rõ.
- Điểm mạnh: trực quan hơn sơ đồ hộp phẳng.
- Rủi ro: quan hệ có hướng dễ sai; chỉ dùng imagegen cho nền/minh họa, vẽ connector chính xác riêng.

#### 4. Whiteboard sketch

- Dùng cho: tư duy ban đầu, mental model, bài giải thích thân thiện.
- Đặc trưng: nét bút tay, mũi tên, khoanh vùng, một màu nhấn.
- Điểm mạnh: giảm cảm giác “marketing polished”, gần với quá trình suy nghĩ.
- Rủi ro: chữ viết tay từ model không đáng tin; không để thông tin cốt lõi trong chữ raster.

#### 5. Data visualization

- Dùng cho: benchmark, xu hướng, phân bố, trước/sau.
- Đặc trưng: chart đơn giản, annotation có chọn lọc, màu có ý nghĩa.
- Điểm mạnh: chứng minh luận điểm bằng dữ liệu.
- Rủi ro: chart trang trí hoặc dữ liệu không truy nguyên.
- Công cụ: sinh từ dữ liệu đã kiểm chứng; không tạo bằng text-to-image.

### Nhóm B — Minh họa editorial có kiểm soát

#### 6. Minimal geometric editorial vector

- Dùng cho: một luận điểm, một đối lập, một hành động chính.
- Đặc trưng: hình phẳng, nhân vật tối giản, bóng đổ nhẹ, negative space.
- Điểm mạnh: linh hoạt, rõ ở màn hình nhỏ, dễ giữ brand.
- Rủi ro: dễ thành stock illustration nếu prompt thiếu ẩn dụ riêng.

#### 7. Soft 3D / clay render

- Dùng cho: object metaphor, quy trình, hệ sinh thái công cụ.
- Đặc trưng: vật liệu mềm/mờ, hình khối bo tròn, studio lighting.
- Điểm mạnh: thân thiện, tạo chiều sâu, dễ thu hút ở hero/section opener.
- Rủi ro: dùng quá nhiều sẽ “đồ chơi hóa” chủ đề nghiêm túc.

#### 8. Layered paper-cut

- Dùng cho: nhiều lớp hệ thống, hành trình, chuyển đổi trạng thái.
- Đặc trưng: các lớp giấy, bóng đổ vật lý, chiều sâu nông, màu giới hạn.
- Điểm mạnh: diễn tả layer và hierarchy tự nhiên.
- Rủi ro: nhiều chi tiết nhỏ mất khi xem mobile.

#### 9. Editorial mixed-media collage

- Dùng cho: chủ đề xã hội–công nghệ, tension giữa người và máy, nhiều nguồn lực.
- Đặc trưng: ảnh cắt, giấy xé, hình học, nét vẽ hoặc texture in.
- Điểm mạnh: giàu ý niệm, bớt cảm giác “AI glossy”.
- Rủi ro: dễ hỗn loạn; cần một focal point và palette cố định.

#### 10. Risograph / halftone print

- Dùng cho: opinion piece, take-away mạnh, poster giữa bài.
- Đặc trưng: 2–4 màu, lệch bản in nhẹ, halftone, texture giấy.
- Điểm mạnh: nhận diện cao, tương phản tốt, có chất editorial.
- Rủi ro: không phù hợp với diagram chi tiết; kiểm tra moiré và khả năng nén.

#### 11. Ink line + watercolor wash

- Dùng cho: trải nghiệm con người, câu chuyện, ẩn dụ mềm.
- Đặc trưng: nét mực có nhịp, mảng màu loang, nền thoáng.
- Điểm mạnh: tạo cảm giác thủ công và giàu cảm xúc.
- Rủi ro: khó giữ nhất quán tuyệt đối; nên dùng theo cụm 2–3 ảnh.

### Nhóm C — Giàu cảm xúc và thu hút

#### 12. Cinematic photorealism

- Dùng cho: hero, bối cảnh tương lai gần, một khoảnh khắc có kịch tính.
- Đặc trưng: ánh sáng có hướng, chiều sâu trường ảnh, color grade có kiểm soát.
- Điểm mạnh: độ thu hút cao.
- Rủi ro: dễ sáo rỗng kiểu “người nhìn màn hình hologram”; cần cảnh cụ thể và tránh giả làm bằng chứng.

#### 13. Documentary editorial photography

- Dùng cho: môi trường làm việc, thao tác thực tế, yếu tố con người.
- Đặc trưng: ánh sáng tự nhiên, khoảnh khắc quan sát, bố cục không quá hoàn hảo.
- Điểm mạnh: đáng tin và gần gũi hơn ảnh cinematic.
- Rủi ro: ảnh tạo sinh không được trình bày như ảnh chụp sự kiện/người thật nếu chưa có disclosure phù hợp.

#### 14. Surreal visual metaphor

- Dùng cho: khái niệm khó nhìn thấy như memory, orchestration, trust, failure recovery.
- Đặc trưng: một điều phi thực nhưng logic thị giác rõ, ít chủ thể.
- Điểm mạnh: làm luận điểm đáng nhớ.
- Rủi ro: đẹp nhưng mơ hồ; caption phải nối trực tiếp hình với luận điểm.

#### 15. Comic / storyboard sequence

- Dùng cho: user journey, failure scenario, before/after, multi-agent handoff.
- Đặc trưng: 3–6 frame, nhân vật và góc máy nhất quán, ít thoại.
- Điểm mạnh: mô tả thời gian và nguyên nhân–kết quả tốt.
- Rủi ro: tính nhất quán nhân vật và chữ vẫn là điểm yếu; nên tạo từng frame rồi dựng layout thủ công.

#### 16. Retro-futurist poster / Art Deco geometry

- Dùng cho: section break, quan điểm mạnh, bài có chủ đề tương lai công nghệ.
- Đặc trưng: hình học táo bạo, symmetry, palette giới hạn, typography thêm sau.
- Điểm mạnh: tạo nhịp thị giác khác biệt.
- Rủi ro: style dễ lấn át nội dung; chỉ dùng 1–2 điểm nhấn trong bài.

## Ma trận chọn phong cách theo mục đích

| Mục đích của hình | Phong cách ưu tiên | Lựa chọn phụ |
|---|---|---|
| Giới thiệu vấn đề | Cinematic, documentary, surreal metaphor | Mixed-media collage |
| Giải thích hệ thống | Technical vector, isometric | Blueprint, paper-cut |
| Giải thích quy trình | Diagram, storyboard | Whiteboard, paper-cut |
| So sánh hai cách làm | Split geometric vector, HTML/SVG | Risograph poster |
| Mô tả nhiều lớp | Paper-cut, isometric | Soft 3D |
| Thể hiện trải nghiệm con người | Documentary, ink/watercolor | Minimal editorial vector |
| Tạo điểm nghỉ giữa bài | Risograph, retro-futurist | Surreal metaphor |
| Chứng minh một claim | Screenshot, chart, sourced diagram | Không dùng ảnh tạo sinh làm bằng chứng |
| Tóm tắt hành động | Checklist HTML/SVG, clean vector | Whiteboard sketch |

## Visual rhythm cho một bài dài

Một cấu trúc 5 hình cân bằng:

1. **Hero:** hình giàu cảm xúc hoặc ẩn dụ, tạo câu hỏi.
2. **Overview:** sơ đồ hoặc system map để người đọc hình dung toàn cục.
3. **Mechanism:** diagram/process visual giải thích phần khó nhất.
4. **Evidence:** screenshot, chart hoặc hình từ nguồn chính thức.
5. **Summary:** checklist, decision map hoặc visual recap.

Không cần ép quota ảnh. Mỗi hình phải trả lời được: nếu bỏ nó, người đọc mất đi điều gì? Nếu câu trả lời chỉ là “bài đỡ trống”, hình đó chưa đủ lý do tồn tại.

Guardrail gợi ý:

- Bài có từ 4 visual nên dùng ít nhất 3 định dạng khác nhau, nếu nội dung cho phép.
- Không đặt hai hình liên tiếp có cùng bố cục và cùng mức độ hiện thực.
- Chỉ dùng 2–3 họ style trong một bài; đa dạng định dạng không đồng nghĩa với hỗn tạp thẩm mỹ.
- Tối đa một hình tạo sinh có chữ ngắn; mặc định nên là không chữ.
- Thông tin quan trọng phải tồn tại trong HTML/caption/long description, không chỉ nằm trong pixel.
- Với diagram phức tạp, alt ngắn cần đi kèm mô tả dài tương đương theo hướng dẫn W3C.

## Prompt recipes

Các recipe dưới đây là khung, không phải prompt cố định. Thay phần trong ngoặc bằng nội dung của bài.

### Minimal editorial vector

> Explain [single claim] through one clear visual metaphor: [subject and relationship]. Minimal geometric editorial vector illustration, flat shapes with subtle depth, generous negative space, restrained NguyenNLT brand palette, one accent color, crisp silhouette, no decorative UI, no text, factual relationships preserved, centered mobile-safe composition, 16:9.

### Layered paper-cut

> Show [system/process] as [number] distinct physical layers, with [relationship between layers]. Layered paper-cut editorial art, tactile paper fibers, shallow studio shadows, limited brand palette, clear hierarchy, wide composition, no labels or invented symbols, leave clean space for an HTML caption, 16:9.

### Soft 3D / clay

> A visual metaphor for [concept]: [objects and action]. Soft 3D clay render, matte materials, rounded geometry, softbox lighting, clean background, restrained brand colors, one obvious focal point, readable at 390px, no text, no logos, no fake interface, 16:9.

### Mixed-media collage

> Editorial collage expressing the tension between [force A] and [force B], centered on [specific metaphor]. Cut-paper photography, torn edges, geometric overlays and subtle ink marks, controlled two-color-plus-accent palette, strong focal point, sophisticated magazine composition, no text, no recognizable brands, 16:9.

### Isometric system illustration

> An isometric overview of [system] with visually distinct zones for [components]. Clean modular blocks, consistent scale, paths that imply interaction without encoding unverified direction, restrained technical palette, soft ambient shadows, uncluttered background, no labels, no tiny details, 16:9. Exact connectors and labels will be overlaid as SVG.

### Blueprint concept

> Reveal the internal logic of [concept] as an exploded technical study. Precise blueprint and graphite construction drawing, visible guide lines, numbered callout placeholders without generated text, one accent color, high contrast, generous margins, no decorative machinery, 16:9. Labels will be added separately.

### Cinematic editorial scene

> [Specific person/object] performing [specific action] in [credible environment], conveying [emotion or tension]. Cinematic editorial photography, naturalistic production design, directional practical lighting, subtle depth of field, restrained color grade, authentic details, no holographic screens, no logos, no text, not presented as documentary evidence, 16:9.

### Risograph poster

> A bold visual statement about [single takeaway], using [one metaphor]. Contemporary risograph editorial poster, three spot colors from the brand palette, coarse halftone texture, slight print misregistration, strong geometric silhouette, large quiet area for a separate HTML heading, no generated typography, 16:9.

## Quy trình tạo visual manifest

Trước khi viết prompt, outline nên có bảng sau:

| Field | Ý nghĩa |
|---|---|
| Section | Hình phục vụ đoạn nào |
| Reader need | Người đọc cần hiểu/cảm/so sánh điều gì |
| Visual role | Orient, explain, compare, demonstrate, summarize |
| Format | Generated image, SVG, chart, screenshot, HTML block |
| Style family | Một style trong thư viện |
| Ground truth | Dữ liệu hoặc quan hệ bắt buộc đúng |
| Brand constants | Palette, shape, texture, contrast |
| Composition | Focal point, perspective, aspect ratio, safe area |
| Text policy | Không chữ, placeholder, hay text thêm hậu kỳ |
| Accessibility | Alt, caption, long description nếu cần |
| Provenance | Generated, owned, licensed hoặc sourced |

Quy trình:

1. Chọn vai trò của hình trước khi chọn style.
2. Chọn công cụ theo độ chính xác cần thiết.
3. Chọn một style family chưa làm nhịp bài bị lặp.
4. Viết ground-truth constraints trước phần mô tả thẩm mỹ.
5. Tạo 2–4 phương án bố cục, không chỉ thay màu cùng một ảnh.
6. Chọn ảnh ở kích thước hiển thị thực tế, bao gồm viewport khoảng 390px.
7. Thêm chữ, connector và annotation chính xác ở hậu kỳ.
8. Xuất WebP/AVIF phù hợp, responsive sizes và lazy-load cho ảnh dưới fold.
9. Viết alt theo mục đích hình; thêm caption và mô tả dài cho diagram phức tạp.

## Rủi ro và guardrails

### Hallucination và tính xác thực

- Không dùng ảnh tạo sinh để “chứng minh” một sản phẩm, sự kiện, con người hoặc số liệu có thật.
- Không để model tự tạo logo, giao diện, code, chart hoặc số liệu mà bài xem là bằng chứng.
- Mọi quan hệ kỹ thuật quan trọng phải được kiểm tra và dựng bằng công cụ deterministic.

### Chữ trong ảnh

Google khuyến nghị giữ nội dung chữ rất ngắn và lặp lại để tinh chỉnh; OpenAI cũng liệt kê text placement/clarity là giới hạn còn tồn tại. Với blog, phương án an toàn hơn là:

- Mặc định không tạo chữ trong raster image.
- Chừa vùng trống và thêm typography bằng HTML/SVG hoặc công cụ thiết kế.
- Không đặt heading SEO, định nghĩa hay số liệu chỉ trong ảnh.

### Copyright và style imitation

- Mô tả medium, movement, thời kỳ, vật liệu và thuộc tính thị giác thay vì yêu cầu bắt chước trực tiếp một nghệ sĩ còn sống.
- Chỉ dùng style reference/moodboard mà mình sở hữu hoặc được phép sử dụng.
- Lưu provenance, prompt và asset nguồn khi hình được xuất bản.

### Accessibility, mobile và SEO

- Alt text mô tả chức năng của hình trong ngữ cảnh, không liệt kê mọi chi tiết trang trí.
- Diagram/chart phức tạp cần mô tả dài hoặc nội dung tương đương trong bài.
- Kiểm tra focal point và chi tiết ở mobile; tránh chữ hoặc object quan trọng sát mép crop.
- Dùng `<img>` có semantic markup, kích thước phù hợp, responsive sources và ngữ cảnh văn bản liên quan.
- Decorative image có thể dùng alt rỗng; informative image không được thiếu equivalent text.

## Đề xuất tích hợp vào skill NguyenNLT

Không nên nhồi toàn bộ taxonomy vào `SKILL.md`. Cấu trúc gọn hơn:

1. Tạo `references/editorial-visual-system.md` chứa taxonomy, matrix và prompt recipes.
2. Sửa bước outline để bắt buộc tạo visual manifest theo vai trò và ground truth.
3. Thêm decision tree chọn công cụ trước khi chọn phong cách.
4. Thêm diversity guardrails và mobile/accessibility check vào quality gate.
5. Cho phép style reference hoặc moodboard khi công cụ hỗ trợ, nhưng brand constants vẫn phải được mô tả bằng chữ.
6. Có thể bổ sung validator kiểm tra số ảnh, alt, caption, kích thước, format và provenance; không tự động chấm “đẹp”.
7. Forward-test trên ba dạng bài: technical explainer, opinion/strategy và tutorial có screenshot.

## Câu hỏi còn mở

- NguyenNLT sẽ dùng một visual identity bao trùm mọi chuyên mục, hay mỗi nhóm AI/engineering/business có một biến thể riêng?
- Brand constants chính thức gồm palette, type, texture và mức độ “nghiêm túc vs. playful” nào?
- Có bộ ảnh tham chiếu do NguyenNLT sở hữu để làm moodboard/style reference hay chưa?
- Workflow hậu kỳ sẽ ưu tiên SVG/HTML trong repo hay một công cụ thiết kế bên ngoài?

## Kết luận

Mục tiêu không phải tạo ra nhiều style nhất, mà là tạo ra nhiều **cách giải thích** trong cùng một ngôn ngữ thương hiệu. Skill nên quản lý visual như một hệ nội dung: mỗi hình có vai trò, ground truth, công cụ, phong cách, accessibility và provenance. Khi đó bài viết có thể phong phú từ technical diagram đến collage, clay 3D hay cinematic scene mà vẫn nhất quán và đáng tin.
