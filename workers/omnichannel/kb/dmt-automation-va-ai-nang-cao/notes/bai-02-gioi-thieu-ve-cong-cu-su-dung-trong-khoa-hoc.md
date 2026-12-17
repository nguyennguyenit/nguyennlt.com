# Bài 02 — DMT: Giới thiệu về công cụ sử dụng trong khóa học

> Nguồn: `videos/Bài 02 DMT – Giới thiệu về công cụ sử dụng trong khóa học.mp4` (10:56). Transcript: `transcripts/bai-02.md`. Ảnh màn hình: `frames/bai-02/` (23 khung hình mindmap Lark).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức (**n8n**, Make…), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 01](bai-01-gioi-thieu-ve-khoa-hoc.md); khoá cũ [STTTv4](../../stttv4-automation-va-ai/notes/) (phần n8n cơ bản được giảng viên làm mới lại trong khoá này).

## 1. Tóm tắt

- Mở đầu phần **Automation nocode/lowcode cơ bản**: giới thiệu công cụ, nguyên tắc làm việc với **n8n**, cài đặt chuẩn bị; nội dung chính gồm Node, Workflow, Datatable, dùng AI để làm n8n, các node AI, ví dụ workflow [00:02–01:32].
- **No-code** = tự động hoá quy trình không cần kiến thức lập trình (kéo thả); **Low-code** = dùng công cụ lập trình tối thiểu, vẫn tùy chỉnh bằng code; bảng so sánh lấy từ ChatGPT [01:38–05:20].
- Theo giảng viên: rào cản code của low-code nay **AI gánh được** — "chỉ cần biết ra lệnh cho AI" [03:20–03:39].
- Lý do chọn **n8n**: "open source" tự host → tối ưu chi phí, hiệu năng theo máy chủ; có **node Code (JavaScript, Python)**; khả năng mở rộng lớn; kết hợp **node AI**; hệ thống API khá hoàn chỉnh (phần mềm quản lý bán hàng, chatbot, kết nối AI). Khó khăn: cần chút kiến thức lập trình (AI lo), kết nối nền tảng phải tự tạo nhiều bước hơn [05:20–10:49].
- ⚠ Đối chiếu: n8n tự mô tả là **fair-code** (Sustainable Use License), không phải open source theo nghĩa giấy phép OSI.

## 2. Mindmap "Digital Marketing Technical" (frame 001–004, nguyên văn)

```mermaid
flowchart LR
  R["Digital Marketing Technical"] --> A["Automation nocode/lowcode cơ bản"]
  R --> B["Chatbot cơ bản"]
  R --> C["Chatbot và automation nâng cao (ứng dụng thực tế)"]
  R --> D["Dataset Meta áp dụng Automation Nocode"]
  R --> E["AI và AI Automation"]
  R --> F["Tự động tìm insight trong đoạn hội thoại với khách hàng áp dụng Automation Nocode áp dụng AI"]
  R --> G["Nội dung đã có sẵn"]
  A --> A1["Giới thiệu về công cụ sử dụng trong khóa học"]
  A --> A2["Nguyên tắc làm việc với n8n"]
  A --> A3["Cài đặt để chuẩn bị học về n8n"]
  A --> A4["Nội dung chính"]
  A4 --> N1["Node"]
  A4 --> N2["Workflow"]
  A4 --> N3["Datatable"]
  A4 --> N4["Sử dụng AI để làm n8n"]
  A4 --> N5["Các node về AI trong n8n"]
  A4 --> N6["Ví dụ workflow"]
```

Nhánh **Node** (frame 002): Node là gì; Cơ chế lấy dữ liệu của node; Các node cơ bản hay dùng với n8n - Trigger Nodes / Data Processing Nodes / Logic Nodes / Integration Nodes / Utility Nodes; Liên kết ứng dụng với n8n.

## 3. No-code và Low-code [01:38–05:20] (frame 005–010)

Định nghĩa trên mindmap (nguyên văn):
- **Automation nocode là gì**: "Là phương pháp tự động hóa quy trình công việc (workflow automation) mà **không cần đến kiến thức lập trình**. Các công cụ này giúp người dùng kết nối nhiều ứng dụng, xử lý dữ liệu và tối ưu hóa quy trình làm việc bằng cách sử dụng các trình tạo quy trình trực quan."
- **Automation lowcode là gì**: "Là phương pháp tự động hóa quy trình làm việc (workflow automation) **bằng cách sử dụng các công cụ hỗ trợ lập trình tối thiểu.** Người dùng có thể tạo quy trình thông qua giao diện kéo-thả nhưng vẫn có thể tùy chỉnh bằng mã nguồn để mở rộng tính năng."

Bảng **So sánh** (frame 007, nguyên văn; giảng viên nói lấy từ ChatGPT [02:44–02:50]):

| Tiêu chí | Automation No-Code | Automation Low-Code |
|---|---|---|
| Định nghĩa | Tự động hóa không cần lập trình, sử dụng giao diện kéo-thả | Tự động hóa với giao diện kéo-thả + khả năng tùy chỉnh bằng code |
| Mức độ lập trình yêu cầu | Không cần lập trình | Cần lập trình cơ bản (JavaScript, Python, SQL, API...) |
| Tính dễ sử dụng | Rất dễ, phù hợp với người không có kỹ thuật | Cần có kiến thức lập trình để mở rộng khả năng |
| Khả năng tùy chỉnh | Giới hạn theo tính năng của nền tảng | Cao hơn, có thể thêm code để tùy chỉnh quy trình |
| Tích hợp API | Hạn chế, chỉ hỗ trợ các tích hợp sẵn | Hỗ trợ API tùy chỉnh, mở rộng khả năng kết nối |
| Xử lý dữ liệu nâng cao | Hạn chế, phụ thuộc vào công cụ | Có thể viết code để xử lý dữ liệu phức tạp |
| Tốc độ triển khai | Nhanh nhất, không cần lập trình | Nhanh nhưng cần thêm thời gian viết code nếu cần tùy chỉnh |
| Ứng dụng phù hợp | Quy trình đơn giản, doanh nghiệp nhỏ, cá nhân | Quy trình phức tạp, doanh nghiệp lớn, cần tích hợp API nâng cao |
| Công cụ phổ biến | Zapier, Make (Integromat), Pabbly, Airtable, Power Automate | n8n, Make (Integromat), Retool, OutSystems, Mendix |
| Chi phí | Thấp hơn, vì không cần dev | Có thể cao hơn vì cần kỹ thuật viên tùy chỉnh |
| Độ mở rộng | Hạn chế, phụ thuộc vào nền tảng | Cao hơn, có thể tùy chỉnh mạnh mẽ hơn |

Bảng **Khi nào nên chọn No-Code và khi nào nên chọn Low-Code?** (frame 008, nguyên văn):

| Trường hợp | Chọn No-Code | Chọn Low-Code |
|---|---|---|
| Tự động hóa quy trình đơn giản | ✅ | ❌ |
| Không có kiến thức lập trình | ✅ | ❌ |
| Cần xử lý dữ liệu phức tạp | ❌ | ✅ |
| Tích hợp API tùy chỉnh | ❌ | ✅ |
| Doanh nghiệp lớn, cần mở rộng quy trình | ❌ | ✅ |
| Muốn triển khai nhanh mà không cần kỹ thuật | ✅ | ❌ |

Lời giảng:
- No-code kéo thả, low-code dùng code tối thiểu; hai loại "xêm xêm" nhau [02:00–02:41].
- Rào cản của low-code là cần biết JavaScript/Python/SQL/API — nhưng thời đại AI thì AI gánh phần lập trình [03:05–03:39].
- Low-code "thiên biến vạn hoá", mạnh hơn no-code nhiều [03:39–03:51].
- **Make** đổi tên từ Integromat, giảng viên nhớ "hình như tháng 2/2022" [04:01–04:11].
- Chi phí trong bảng "chưa chắc" đúng; giảng viên chọn công cụ có chi phí thấp nhất so với hiệu quả [04:17–04:46].

## 4. Tại sao chọn n8n [05:20–10:49] (frame 010–023, nguyên văn mindmap)

Nhánh **"Tại sao lại chọn n8n để làm công cụ hướng dẫn"**:
- **opensource** → lợi ích: **Tối ưu chi phí rất nhiều**, **Hiệu năng**; khó khăn: **biết chút kiến thức về lập trình → AI lo**, **Cách kết nối các nền tảng** [05:34–07:10].
  - Theo giảng viên: triển khai n8n trên hệ thống riêng → tối ưu chi phí; hiệu năng chỉ cần nâng cấp máy chủ; kết nối nền tảng phải tự tạo, nhiều bước hơn công cụ "chỉ vài bước là kết nối" — chấp nhận đánh đổi vì chi phí thấp, hiệu năng đạt [05:34–07:09].
- **có node code** → **javascript**, **python** — "cái này rất mạnh", là lý do chọn n8n [07:11–07:40].
- **khả năng mở rộng** → **khá lớn**: giảng viên dùng vài năm, đáp ứng hầu hết tác vụ của công ty hiện tại (kết nối nền tảng, xử lý dữ liệu) [07:40–08:04].
- **kết hợp với node AI** → **tạo ra AI Automation rất mạnh**: nền tảng automation là trung gian kết nối các AI thành quy trình khép kín; ví dụ nhóm **"Cộng đồng n8n AI Automation Việt Nam"** (giảng viên làm admin) có nhiều workflow chia sẻ [08:04–09:28].
- **API khá hoàn chỉnh** → **PMQLBH** (phần mềm quản lý bán hàng), **Chat bot**, **Kết nối AI** [09:32–10:09].
- Theo giảng viên: tương lai n8n "khá sáng sủa", nhưng không biết vài năm nữa công cụ nào lên ngôi [10:09–10:49].

## 5. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| "n8n là open source" | n8n README: "n8n is **fair-code** distributed under the **Sustainable Use License** and n8n Enterprise License"; file `.ee.` cần Enterprise License | ⚠ **Lệch thuật ngữ**: mã nguồn công khai và tự host được, nhưng giấy phép **fair-code** có giới hạn sử dụng thương mại (không phải OSI open source) |
| Tự host n8n để tối ưu chi phí | n8n có bản Cloud và self-hosted (Community Edition); tự host cần tự quản lý máy chủ | **Khớp** về khả năng; chi phí còn gồm VPS + vận hành [INFERENCE] |
| Node Code chạy JavaScript và Python | n8n docs: "Use the Code node to write custom JavaScript or Python and run it as a step in your workflow." | **Khớp** |
| Make đổi tên từ Integromat "hình như tháng 2/2022" | Thông cáo của Make: Integromat ra mắt thương hiệu Make ngày **22/02/2022** (kết quả tìm kiếm; trang blog Make chặn tải trực tiếp) | **Khớp** ⚠ (chưa mở được trang gốc) |
| Bảng so sánh No-code/Low-code (từ ChatGPT) | — | Nội dung tổng quát, không có tài liệu chuẩn; xếp **n8n** vào nhóm low-code phù hợp với việc n8n cho chèn code |

Nguồn: [n8n — LICENSE.md (GitHub; câu "fair-code" trích từ README cùng repo)](https://github.com/n8n-io/n8n/blob/master/LICENSE.md); [fair-code](https://faircode.io/); [n8n docs — Code node](https://docs.n8n.io/code/code-node/); [n8n docs — Choose how to use n8n](https://docs.n8n.io/choose-n8n/); [n8n docs — Community edition features](https://docs.n8n.io/hosting/community-edition-features/).

## 6. Nội dung xác nhận hoặc bổ sung từ màn hình

- Mindmap, định nghĩa và hai bảng (mục 2–4) chép từ màn hình.
- Không có thông tin nhạy cảm. Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 7. Điểm đã xác minh / cần xem lại

- ASR: "nỏ tấm nòi/nò tấm N/Đào Tâm Nời/Đào tấm rò/l8n/8N/NNN" = n8n; "Now Code" = low-code (ở [04:55]/[05:09] transcript nói "Now Code" cho trường hợp đơn giản — theo bảng là **No-Code**); "Note" = node; "Goal flow/cuộc follow" = workflow; "Mac" = Make; "ChartGPT/GBT" = ChatGPT; "PMQLBH" = phần mềm quản lý bán hàng.
- ⚠ [04:52–05:12] lời đọc bảng bị ASR đảo No-Code/Low-Code; dùng bảng trên màn hình làm chuẩn.
