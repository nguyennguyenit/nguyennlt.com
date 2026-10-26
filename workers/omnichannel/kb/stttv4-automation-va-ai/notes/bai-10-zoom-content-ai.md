# Bài 10 — STTTv4: Zoom Content AI

> Nguồn: `videos/Bài 10 STTTv4 – Zoom Content AI.mp4` (3:07:28). Transcript: `transcripts/bai-10.md`. Ảnh màn hình: `frames/bai-10/`.
> Giảng viên: Giáp Đức Thắng. Slide bìa: "Content AI — Tăng hiệu quả của quảng cáo", "Zoom online: 20h ngày 10/08/2024" [01:17].
> Timestamp dạng `[mm:ss]` / `[h:mm:ss]`. ⚠ = transcript/ảnh nghe/đọc không rõ hoặc cần xem lại. "theo giảng viên" = lời giảng viên, chưa kiểm chứng độc lập.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của công cụ (Meta, n8n, Zalo OA/ZNS, Google Gemini/OpenAI, Google Sheets, Smax, Pancake) hoặc quy định pháp luật Việt Nam, **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên. Không ghi lại token, ID dataset/pixel/page/post/ad, ID sheet, email, SĐT, tên khách, tên người tham gia Zoom.
> Liên quan: [Bài 09](bai-09-tracking-van-de-trong-du-lieu-hoi-thoai.md) (AI tracking vào `vandequantam`), [Bài 11](bai-11-huong-dan-su-dung-template-content-ai.md) (template keyword → Google Sheet), [Bài 17](bai-17-dataset-va-capi.md), [Bài 18](bai-18-co-che-dac-diem-cua-dataset.md), [Bài 40](bai-40-day-data-cu-len-dataset-co-template-cho-moi-nguoi-hoc-cho-de-hieu.md), [Bài 49](bai-49-update-tools-broadcasts-data-chuyen-doi-cu-bang-google-sheet.md).

## 1. Tóm tắt

- Đây **không phải khóa học** mà là buổi Zoom chia sẻ về content AI; kết quả CTR quảng cáo làm bằng content AI "khá cao" (theo giảng viên) [01:17; 02:50–03:55].
- Triết lý **"NO DATA NO TALK"** (sau đổi thành "no data, no AI" [1:26:41]): viết content bằng AI = đưa **dữ liệu hội thoại của khách đã xử lý, phân loại** vào AI trước, rồi mới dùng prompt; "người ta viết" = chỉ prompt, "tôi viết" = data → AI [06:48–11:18].
- Mục đích content = **đem lại khách hàng và doanh thu**; data chất lượng = data thể hiện vấn đề khách quan tâm; buổi này chỉ làm với **Messenger của fanpage**, không lấy dữ liệu đối thủ [12:08–21:05].
- **3 bảng dữ liệu** cần có: bảng bài viết (Post Id), bảng chi tiết vấn đề khách quan tâm, bảng vấn đề theo khách (ma trận A–F) [21:47–27:22].
- Cách xuất **tự động, tiết kiệm nhất**: chatbot + **keyword** (Smax) ghi vào Google Sheet "Content AI". Đổi lại sai số cao: theo giảng viên ~**70–75%** đúng với keyword, ~**95%** nếu đưa toàn bộ tin nhắn cho AI; chi phí ~25 USD/tháng so với 2.000–8.000 USD/tháng [27:35–35:00; 1:09:58–1:13:27].
- Bộ vấn đề ví dụ (ecom): Sản phẩm / Chương trình / Vận chuyển / Chính sách / Hoàn cảnh; mỗi ngành tự đặt bộ vấn đề và bộ keyword [35:01–39:54].
- Đưa Google Sheet vào **ChatGPT-4o** (kết nối Google Drive), hỏi **từng phần**, rồi mới viết content giải đáp từng vấn đề; "chi tiết nội dung đính kèm" (mô tả ảnh/video) **làm tay** [52:52–1:12:30].
- Ghi nhận "đã mua" **không cần API**: bắt tin nhắn xác nhận đơn **gửi từ page** (chứa "đã lên đơn"/"lên đơn") [49:14–52:20; 1:40:56–1:41:30].
- Hạn chế keyword: không lấy được dữ liệu cũ (chỉ real-time), một câu nhiều keyword chỉ bắt một, không lấy được voice [1:44:26–1:44:56; 1:57:21–1:57:57].
- Phần quảng cáo: key là **Dataset** — đẩy sự kiện mua hàng lên dataset, retarget/loại trừ, lookalike, dùng chung dataset cho quảng cáo tin nhắn + chuyển đổi; "dataset là cái kho, Conversions API là cách làm đầy kho" (theo giảng viên) [2:00:35–2:20:41; 2:30:01–2:37:45].
- Đối chiếu Meta: giảng viên nói nguồn `business_messaging` "cần ID của app" — **tài liệu Meta không yêu cầu** (xem mục 14); các ý còn lại về dataset/CAPI khớp tài liệu.

## 2. Dàn bài Zoom (từ slide)

Số La Mã đúng như trên slide (slide "Mô hình dữ liệu hội thoại" và slide "Dữ liệu hội thoại trên Messenger cần những gì?" **đều mang số IV** trên màn hình).

| Slide (nguyên văn) | Hiện lúc | Mục trong ghi chú |
|---|---|---|
| Content AI / Tăng hiệu quả của quảng cáo (bìa) | [01:17] | 3 |
| I. Một vài thông tin trước buổi Zoom | [05:45] | 3 |
| II. Kinh nghiệm bản thân về AI | [06:01] | 3 |
| III. Zoom này chia sẻ gì ? | [06:28] | 3 |
| IV. Mô hình dữ liệu hội thoại "chuẩn" | [09:06] | 4 |
| Viết content bằng AI | [11:18] | 4 |
| Content được tạo ra để làm gì ? | [12:08] | 5 |
| (6 biểu tượng) / Dữ liệu hội thoại nói lên điều gì ? | [12:54] / [16:53] | 5 |
| Buổi Zoom này sẽ nói chung về một hệ quy chiếu | [21:05] | 5 |
| Bảng dữ liệu hội thoại trên Messenger cần có những thông tin gì ? | [21:19] | 6 |
| IV. Dữ liệu hội thoại trên Messenger cần những gì ? (3 bảng mẫu) | [21:51–27:22] | 6 |
| Làm sao để TỰ ĐỘNG xuất được những thông tin trên ? | [27:42] | 7 |
| Sử dụng Chatbot để xuất các dữ liệu này | [29:26] | 7 |
| Nhưng NHƯỢC ĐIỂM là ... | [30:48] | 7 |
| V. Vấn đề khách hàng quan tâm | nói từ [35:01]; khung chụp [39:45] | 8 |

Phần sau (Google Sheet, ChatGPT, Smax, Meta Ads Manager, Lark Board) là demo màn hình, không có slide đánh số.

## 3. Mở đầu và thông tin trước buổi Zoom [00:09–06:28]

- [00:09–01:07] Giảng viên vào muộn ~10 phút; quảng cáo của buổi Zoom được chạy "để làm case study trực tiếp" (theo giảng viên). Hỏi nhanh: ai từng dự Zoom trước comment "1", chưa dự comment "2".
- [01:17; 02:50–03:10] Bìa (verbatim): "**Content AI**" / "Tăng hiệu quả của quảng cáo" / "Đây KHÔNG phải KHÓA HỌC hay CHƯƠNG TRÌNH ĐÀO TẠO đây là buổi Zoom chia sẻ về AI" / "Host: Giáp Đức Thắng" / "Zoom online: 20h ngày 10/08/2024".
- [03:12–03:32] Theo giảng viên: CTR "khá cao, tầm 42% hay mười mấy, hai mấy 30%" nhờ content AI.
- [03:41; 03:55] Ảnh chụp app Meta Ads và bảng Ads Manager (07/2024) do giảng viên đưa, cột CTR khoanh đỏ. Các giá trị đọc được (tôi không kiểm chứng độc lập; nhãn cột chi phí lệch giữa các màn hình nên chỉ chép CTR):

| Chiến dịch (ảnh chụp) | CTR (Tất cả) |
|---|---|
| Chuyển đổi A05 | 42,08% |
| Chuyển đổi A04 | 32,15% |
| Chuyển đổi A03 | 19,66% |
| Chuyển đổi A06 | 27,23% |
| Chuyển đổi A01 | 18,08% / 22,19% (hai màn hình) |
| Chuyển đổi A02 | 27,02% |
| Chuyển đổi A01 - Bản sao (3 dòng) | 12,86% / 11,96% / 15,81% |

**Slide I [05:45]** (verbatim): "Buổi Zoom này KHÔNG CHO PHÉP record (Zoom đăng ký bản quyền số)." / "KHÔNG share lại record sau buổi Zoom." / "Nội dung Zoom chưa từng xuất hiện cũng như nội dung khá mới, mọi người cố gắng LẮNG NGHE và HỎI ĐÁP để hiểu về mindset nhé." / "Nội dung Zoom xoay quanh vấn đề về Content để chạy quảng cáo (nhưng mindset có thể áp dụng được toàn ngành)" / "Nội dung Zoom được CỐ GẮNG TỐI GIẢN để mọi người có thể thực hiện."
- Theo giảng viên [03:59–05:16]: không ai tự record, không share lại; có câu hỏi cứ hỏi hoặc cuối buổi bật mic; nội dung đã tối giản vì cách của giảng viên "đốt rất nhiều tiền một tháng", không phải ai cũng đủ điều kiện công nghệ + tài chính.

**Slide II [06:01]** (verbatim): "Mình KHÔNG phải chuyên gia về AI, KHÔNG PHẢI CHUYÊN GIA ĐÀO TẠO về AI." / "Mình chỉ là người làm thực tế, training AI phục vụ cho doanh nghiệp." / "Tự tay setup, "đốt" 2.000$ - 8.000$ / tháng để training AI từ tháng 10/2023 đến nay." / "Kinh nghiệm trong mảng e commerce, FMCG ..."
- Phương châm (theo giảng viên) [02:34–02:43; 1:51:20–1:51:30]: cái gì đã làm thì chia sẻ, chưa làm thì nói thẳng.

**Slide III [06:28]** (verbatim): "Sử dụng DỮ LIỆU HỘI THOẠI của doanh nghiệp để làm Content." / "Cách thu dữ liệu hội tự động." (sic) / "Cách phân loại đầu vào dữ liệu." / "Cách sử dụng dữ liệu đó với Chat GPT hoặc Gemini để cho ra kết quả hiệu quả nhất."

## 4. NO DATA NO TALK và "Viết content bằng AI" [06:48–11:18]

**Slide IV — Mô hình dữ liệu hội thoại "chuẩn" [09:06]** (verbatim): "Dữ liệu này chỉ tương đối, thực tế còn rất nhiều. Hiểu đơn giản là ở đâu có trao đổi của khách hàng với doanh nghiệp thì ở đó có dữ liệu hội thoại." Tiêu đề sơ đồ: `NO DATA NO "TALK"`. Trên slide, ô "Fanpage" được tô đỏ (kênh dùng làm ví dụ).

```mermaid
flowchart LR
  A["Chat"] -->|"nguồn"| B["Website / Zalo OA / Fanpage / Telegram / TMĐT..."]
  C["Voice/call"] -->|"nguồn"| D["File ghi âm / Telesale / Trao đổi tại điểm bán"]
  B -->|"đổ về"| E{"Tổng hợp, phân loại dữ liệu"}
  D -->|"đổ về"| E
  E -->|"cấp dữ liệu"| F["AI (robot)"]
```

(Sơ đồ là dựng lại từ slide.)

Lời giảng (theo giảng viên):
- [07:11–07:37] Không có dữ liệu mà bàn luận giống "thầy bói xem voi", "đếm cua trong lỗ", không sát thực tế.
- [07:56–08:45] Nguồn chat: website, Zalo OA, fanpage, Telegram, sàn TMĐT, group; nguồn voice/call: cuộc gọi với khách; tất cả tổng hợp, phân loại rồi đưa AI xử lý.
- [13:00–13:35] Buổi này chỉ làm dữ liệu hội thoại ở **fanpage** vì dễ nhất; mở rộng sang nguồn khác "rất khó", hiện có nhiều bên hỗ trợ đẩy dữ liệu ra ngoài.
- [16:59–17:44] "Dữ liệu hội thoại" = trao đổi qua lại với khách; khác "dữ liệu chuyển đổi" (SĐT gọi lại khách). Ghi âm cuộc gọi xử lý khó hơn nhiều.
- [17:49–18:25] ⚠ ASR rời rạc: giảng viên nói Zalo cá nhân "lấy được rồi", Zalo OA lấy được, nhưng không hướng dẫn trong buổi này (xem mục 14, "Chưa xác minh").

**Slide "Viết content bằng AI" [11:18]** (verbatim): cột "Người ta viết" (mặt buồn): `prompt → AI`; cột "Tôi viết" (mặt cười): `Data → AI`, `Data ↓ prompt ⇄ AI`. Chú thích: "*Data: là dữ liệu hội thoại của khách hàng trên Messenger đã qua xử lý, phân loại".

- [08:48–09:52] Hỏi ~350 người trong phòng: tạo content bằng AI theo cách chỉ nhập prompt (ví dụ "viết cho tao một cái content theo cấu trúc FAB…") hay có data? Theo giảng viên: ChatGPT viết được nhưng không sát thực tế doanh nghiệp; cách của giảng viên là **đưa data vào AI trước**, rồi dùng chat để tạo nội dung dựa trên data.
- [10:24–10:38] Data có sẵn trên internet là có; vấn đề là lấy thế nào và có phải data của doanh nghiệp mình không.
- [10:55–11:08] Tối thiểu cần **ChatGPT Plus hoặc Gemini Advanced** ("phải trả cho nó ít tiền"); bản miễn phí không dùng [52:52–53:14] (theo giảng viên; giá/tên gói chưa xác minh).

## 5. Data chất lượng và hệ quy chiếu [11:23–21:45]

- [11:23–12:03] Data chất lượng = data thể hiện **vấn đề khách đang quan tâm** (khách online không mua ngay mà hỏi nhiều thứ về sản phẩm).
- [12:54] Slide 6 biểu tượng (verbatim): 1. "Nhu cầu thực tế của khách hàng"; 2. "Vấn đề thắc mắc của khách hàng"; 3. "Insight ẩn"; 4. "Vấn đề của sản phẩm"; 5. "Mức độ hiệu quả của các chương trình đang chạy"; 6. "Vấn đề về CSKH". Chú thích: "Khi doanh nghiệp còn hoạt động thì những vấn đề này vẫn còn xảy ra". Theo giảng viên [12:15–12:53]: vấn đề của khách là quan trọng nhất, áp dụng toàn ngành.
- [13:46–14:54] Cách làm (theo giảng viên): phân tích hết vấn đề khách → xuất ra → phân loại → đưa AI; cần dữ liệu **real time** vì thể hiện đúng nhất; AI dùng để (a) tìm nội dung nào đem lại khách thực tế, (b) tạo nội dung trả lời các vấn đề tồn đọng của khách.
- [15:03–15:50] Chi phí tiết kiệm nhất: dùng nền tảng đang có để xuất data + mua ChatGPT Plus hoặc Gemini Advanced. ⚠ Con số "560/tháng" ở [15:41–15:44] là ASR không rõ; số chắc duy nhất là ~25 USD ở [34:39].
- [16:07–16:24] Trả lời học viên: **không lấy dữ liệu đối thủ**, "kể cả mình biết mình không hướng dẫn"; chỉ lấy dữ liệu hội thoại từ chính doanh nghiệp mình.
- [18:51–20:31] Slide "Content được tạo ra để làm gì ?": khán giả trả lời trên chat (thu hút khách, truyền tải thông điệp, bán hàng, CTR rẻ, giá trị cho khách) [19:25–19:36]; giảng viên chốt hệ quy chiếu "làm sao để ra tiền".
- **Slide [21:05]** (verbatim): "**Buổi Zoom này sẽ nói chung về một hệ quy chiếu**" — "Content để đem lại **khách hàng**, đem lại **doanh thu**." / "Trả lời các vấn đề chưa được giải quyết bằng cách nội dung." / "Chia sẻ về dữ liệu hội thoại trong Messenger (dữ liệu này tiếp vận và thu thập dễ nhất phù hợp với mọi người tham gia zoom)" / "Chia sẻ cách làm **TIẾT KIỆM** nhất để có thể bước đầu sử dụng AI."
- [21:21–21:45] Trọng tâm là Messenger (vùng đỏ = Fanpage), có thể mở rộng Zalo OA, Zalo cá nhân, Shopee, TikTok, Telegram — "lấy một cái để làm mở rộng cho tất cả" (theo giảng viên).

## 6. Dữ liệu hội thoại trên Messenger cần những gì? [21:47–27:22]

Slide (verbatim) "**IV. Dữ liệu hội thoại trên Messenger cần những gì ?**" / "Dữ liệu được phân loại càng chi tiết càng tốt" / 6 nhóm: "mua hàng", "thông tin cá nhân", "các tin nhắn liên quan", "quảng cáo", "bài viết đem tới khách hàng", "định dạng bài viết" [21:51; 23:59].

- [21:53–23:56] Theo giảng viên: cần giới tính, đã mua chưa, tin nhắn từ đầu đến khi ra đơn, dữ liệu quảng cáo (Ads ID, Post ID — ASR "SID và POD ID" [22:22]), bài viết đem khách tới và định dạng bài viết. Lý do cần định dạng: biết tập khách bị thu hút bởi kiểu content nào. Ví dụ quy trình: gom nhiều bài đã mang khách, nhờ AI tìm bài mang nhiều khách nhất rồi viết nội dung dựa trên đó để giải quyết vấn đề của khách.
- [24:17–24:37] Cho phép chụp màn hình các bảng; không share slide.

### 6.1. Bảng 1 — Bài viết (Post Id) [24:07–25:40]

Slide: "Bảng dữ liệu mẫu đơn giản nhất có thể sử dụng với AI" / footer "Mẫu Post Id và nội dung bài viết".

| Post Id | Page | Định dạng | Nội dung chi tiết bài viết | Data | Order | CR |
|---|---|---|---|---|---|---|
| 1111111111111 | (trống) | hình ảnh và văn bản | https://giapducthang.com/ | xxx | xxx | % |
| 222222222 | (trống) | video ngang và văn bản | https://giapducthang.com/ | xxx | xxx | % |
| 333333333 | (trống) | video dọc và văn bản | https://giapducthang.com/ | xxx | xxx | % |

Theo giảng viên [24:39–25:40]: Post ID = ID bài viết; định dạng gồm hình ảnh, văn bản, video ngang/dọc, reel; nội dung chi tiết bài còn thêm **nội dung phần đính kèm**; "Data" = số lượng data (tin nhắn/khách) bài mang lại, "Order" = số đơn → CR (tỷ lệ chuyển đổi); "bắt buộc phải có".

### 6.2. Bảng 2 — Chi tiết vấn đề khách quan tâm [25:42–26:41]

Tiêu đề cột (verbatim, 3 hàng trống): `Thời gian | Họ tên | Giới tính | Mess Id | Câu hỏi của KH | Vấn đề quan tâm | Ads Id | Post Id | Nội dung bài viết | Định dạng bài viết | Page`. Footer: "Mẫu: Chi tiết vấn đề khách hàng quan tâm trong Messenger, cần xuất realtime mỗi khi có tin nhắn của khách hàng."

### 6.3. Bảng 3 — Vấn đề theo khách (ma trận A–F) [26:20–27:22]

Footer: "Mẫu: Vấn đề khi mua hàng trên Messenger, cần xuất realtime mỗi khi có tin nhắn của khách hàng." Tên trong bảng là **dữ liệu mẫu giả** của slide; cột A–F là các vấn đề.

| Thời gian | Họ tên | Giới tính | Mess Id | Ads Id | Post Id | Page | Trạng thái đơn hàng | A | B | C | D | E | F |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 8/1/2024 | Nguyễn Văn A | nam | xxx | xxx | xxx | A | Chưa mua | ✓ | | | ✓ | | |
| 8/1/2024 | Phạm Thị B | nữ | xxx | xxx | xxx | A | Chưa mua | | ✓ | ✓ | | ✓ | |
| 8/1/2024 | Hoàng Văn C | nam | xxx | xxx | xxx | B | Đã mua | ✓ | | | ✓ | ✓ | ✓ |

Theo giảng viên: bảng cho thấy mỗi khách, từ lúc chưa mua tới khi mua, quan tâm vấn đề nào.

## 7. Xuất tự động bằng chatbot + keyword, ưu và nhược điểm [27:35–35:00]

- [27:42] Slide "**Làm sao để TỰ ĐỘNG xuất được những thông tin trên ?**". [27:56–28:26] Theo giảng viên: n8n lấy được nhưng "hơi căng" vì phải dùng phần mềm thứ ba; cách dễ nhất là chatbot. ⚠ ASR "N8N mắc được" [28:12–28:26].
- [29:26; 30:04] Slide (verbatim): "**Sử dụng Chatbot để xuất các dữ liệu này**" / "Keywork" (sic) / "Các bạn chỉ cần xây dựng được template như 3 mẫu trên và tự động xuất dữ liệu vào các mẫu đó là có thể sử dụng được. 3 mẫu này được xây dựng để sử dụng cho tất cả các chatbot trên thị trường Việt Nam hiện đang sử dụng." / "Đây là cách dễ nhất cũng như tiết kiệm nhất. Đổi lại chúng ta sẽ mất công setup và cập nhật keyword để tỷ lệ phân loại vấn đề của khách hàng được cao nhất."
- [29:51–30:05] Ví dụ (theo giảng viên): vấn đề "hỏi giá" → bắt các cụm "giá", "giá sản phẩm", "sản phẩm này giá bao nhiêu" rồi gán vào nhóm vấn đề.
- [30:14–30:36] Slide ảnh bài đăng Facebook của giảng viên ngày 21/08/2022: "2 năm trước mình cũng có share cách lấy các vấn đề quan tâm của khách hàng trong messegner" (sic). Ảnh có bảng "Câu hỏi / Số lần nhắn tin / Tỷ lệ quan tâm" (ví dụ nhóm đầu 24,99%, 22,25%, 20,89%…; số liệu theo nhân viên không chép).
- **Nhược điểm** — slide [30:48] (verbatim): "Nhưng NHƯỢC ĐIỂM là ..." / "Với doanh nghiệp có nhiều page thì setup rất khó khăn và nhiều bước." Theo giảng viên:
  1. [31:26–33:00; 1:37:51–1:38:49] Nhiều page (khảo sát: nhiều người 1 page, nhiều người ≥2, vài người hàng chục) thì nối/sao chép bot từng page rất cực → tìm công cụ cho phép **tạo một bot rồi nhân bản/tích hợp nhiều page, cài một lần chạy hết**.
  2. [33:00–34:55] Tiết kiệm nhất thì sai số cao nhất, phân tích vấn đề **bỏ sót khá nhiều**: đưa toàn bộ dữ liệu thẳng vào AI đúng ~**95%**, qua bot keyword chỉ còn ~**70%** (ASR [33:45; 33:59], độ chắc trung bình); chấp nhận rủi ro vì chi phí thấp hơn nhiều. Nhắc lại ở [1:09:58–1:10:21] với ~95% và ~75%/70%; sai số giảm được nếu phân loại và liệt kê keyword sát nhất [1:10:24–1:10:32].
- [34:10–34:40] Chi phí (theo giảng viên): cách của giảng viên "đốt 2.000 đô/tháng"; cách tiết kiệm chỉ cần ChatGPT Plus (GPT-4o) hoặc Gemini Advanced ~25 USD/tháng (ASR [34:39]; [34:14] có nhắc "50 đô"). [1:12:48–1:13:27]: ~90% đúng → ~2.000 USD/tháng (nói [1:13:15–1:13:18] là 2.000–8.000); với người học "làm tay một chút", ~25 USD/tháng, đạt ~70% là rất tốt.
- Liên hệ: [Bài 09 mục 4](bai-09-tracking-van-de-trong-du-lieu-hoi-thoai.md) nói bắt keyword chỉ ~70–80% và dùng AI ("~99%" theo giảng viên) để thay bước keyword này; đây đều là số liệu giảng viên tự công bố.

## 8. Bộ vấn đề khách hàng quan tâm và keyword [35:01–39:54]

Slide "**V. Vấn đề khách hàng quan tâm**" (verbatim, đối chiếu khung chụp [39:45]): "Ở đây mình lấy ví dụ với ngành ecom. Các ngành khác tự đưa ra bộ vấn đề quan tâm của khách hàng." Chân slide: "Tìm những keyword mà khách hàng nhắn đại diện cho các vấn đề đã xác định".

| Nhóm | Mục con (đúng chữ trên slide) |
|---|---|
| Sản phẩm | Cần tư vấn thêm; Giá bán; Mà sắc (sic = màu sắc); Size; Kích thước; So sánh |
| Chương trình | Giảm giá; CTKM |
| Vận chuyển | Phí vận chuyển; Thời gian nhận hàng |
| Chính sách | Bảo hành; Đổi trả; Hỗ trợ sau mua |
| Hoàn cảnh | Phù hợp với bản thân |

Theo giảng viên [35:13–37:53]: đã xác minh bộ vấn đề trong mảng ecom của mình; "hoàn cảnh" = sản phẩm có phù hợp bối cảnh khách (ví dụ bàn ghế hợp phòng, áo chật/rộng), quan trọng với ngành dịch vụ/setup; sau đó xác định keyword cho từng nhóm nhỏ.
- [38:01–39:54] Ví dụ "so sánh sản phẩm": khách nhắn câu chứa "giá" [38:50–38:59]; so sánh nghĩa là có ≥2 sản phẩm → câu kiểu "bằng/hơn/kém/tốt/đắt/rẻ hơn" ⚠ [38:59–39:19] ASR rối, ý khả dĩ [INFERENCE]. Mỗi ngành tự đưa bộ keyword riêng [39:31–39:42].

## 9. Demo Google Sheet "Content AI" [40:18–53:00]

- [40:18–41:56] Theo giảng viên: template và dữ liệu lấy trực tiếp từ doanh nghiệp của giảng viên, "mới đấu vào hôm nay" cho buổi Zoom; [41:56–42:10] bảng trong buổi lấy theo cách **bot keyword**, còn cách thường ngày của giảng viên là AI hoàn toàn nên chuẩn hơn.
- 5 tab (khung chụp [43:02]): `Post ID và Ads ID` | `Bài viết` | `Vấn đề và mua hàng` | `Chi tiết vấn đề của KH` | `Tổng hợp vấn đề`. Về sau ChatGPT liệt kê thêm `BOT_LOOKUP_SHEET` [56:31–57:09] (có thể sheet ẩn, [INFERENCE]); tab `Kịch bản sale` được mở ở [2:45:38].

**Tab `Chi tiết vấn đề của KH`** [42:11–48:20]. Hàng tiêu đề: `Thời gian | Họ tên | Giới tính | Mess ID | Ads Id | Post Id | Page | Câu hỏi của khách hàng | Vấn đề quan tâm | Định dạng | Nội dung chi tiết bài viết | Chi tiết nội dung đính kèm`.
- `Vấn đề quan tâm` là dropdown có màu: Màu sắc, Giá bán, Kích thước, Cần tư vấn, So sánh sản phẩm, Giảm giá, Bảo hành đổi trả, Thời gian vận chuyển (và Phí vận chuyển ở tab khác). `Định dạng`: Hình ảnh và văn bản, Video dọc và văn bản, Reels (và Video ngang và văn bản).
- [42:13–42:35] Giảng viên chỉ nhóm câu hỏi đã phân loại ("giá tốt quá", "màu trắng", đổi trả…) và nói phải chấp nhận sai số.
- [42:48–43:10] Nhược điểm của bot (theo giảng viên): một đoạn hội thoại nhiều vấn đề nhưng bot "chỉ lấy một lần đầu tiên" (keyword khớp đầu tiên); nhắc lại [1:57:21–1:57:46]: một câu nhiều keyword chỉ bắt một.
- [44:12; 45:10] Công thức VLOOKUP trên màn hình (dấu `;` theo cấu hình vùng tiếng Việt): L = `=IF(F:F="";"";VLOOKUP(F:F;'Bài viết'!A:F;6;0))`, K = `=IF(F:F="";"";VLOOKUP(F:F;'Bài viết'!A:F;5;0))` → cột `Nội dung chi tiết bài viết` lấy cột 5 và `Chi tiết nội dung đính kèm` lấy cột 6 của tab `Bài viết` theo `Post Id` (F).
- [44:38–45:05] Mục tiêu (theo giảng viên): AI đọc được khách quan tâm gì, đến từ bài/nội dung nào, có chạy quảng cáo không (có thì kèm Ads ID). Nhiều dòng trống `Ads Id`/`Post Id` vì hội thoại không đến từ quảng cáo (xem mục 14).

**Tab `Bài viết`** [44:12–48:20]. Hàng tiêu đề: `Post Id | Link post | Page | Định dạng | Nội dung chi tiết bài viết | Chi tiết nội dung đính kèm | Tổng data | Tổng đơn hàng | Tỷ lệ chuyển đổi`.
- `Tổng đơn hàng` đều 0, `Tỷ lệ chuyển đổi` `0,00%` hoặc `#DIV/0!` vì "mới gắn vào", chưa kéo đơn về [1:05:28–1:05:31; 1:07:49–1:07:53] → **không coi tỷ lệ trong demo là kết quả thật**. Về sau một dòng có Tổng data 1, Tổng đơn 1, 100,00% [2:01:41; 2:02:16] ("có một cái lượt mua đây nè").
- [43:12–44:30; 47:04–47:28] Định dạng và nội dung đính kèm phải xác minh/**điền tay** ("tiết kiệm tiền nhất"); ai biết công cụ có thể xuất từ link + nội dung nhưng làm tay cũng được.
- Theo giảng viên [1:19:47–1:20:41]: tab này để biết mỗi bài mang bao nhiêu khách, bao nhiêu ra đơn → tỷ lệ chuyển đổi, rồi bảo AI "lọc bài tỷ lệ chuyển đổi cao" hoặc "viết bài trả lời vấn đề giá/kích thước".

**Cột `Chi tiết nội dung đính kèm`** [45:15–46:55; 1:07:33–1:09:33]:
- Học viên đề xuất tên "mô tả về content", giảng viên đồng ý. Lý do (theo giảng viên): nội dung văn bản của bài chỉ có chữ, phần ảnh/video chưa thể hiện → cột này mô tả ảnh/video (ảnh 1/2/3 là gì, mặt sau, tông màu, mục đích; với Reel: video nói gì, nhân vật làm gì, bối cảnh). Khi demo cột này để trống [47:57–48:12].
- Làm tay vì: đầu vào đã có sai số (bot keyword), dùng AI/công cụ khác trích tiếp thì **sai số chồng sai số** → nội dung không sát thực tế [1:08:46–1:09:33].

**Tab `Vấn đề và mua hàng`** [48:14–50:44]. Hàng tiêu đề: `Thời gian | Họ tên | Giới tính | Mess ID | Ads Id | Post Id | Page | Trạng thái đơn hàng | Màu sắc | Giá bán | Size | Kích thước | Cần tư vấn | So sánh sản phẩm | Giảm giá | Phí vận chuyển | Bảo hành đổi trả | Thời gian vận chuyển`. Mỗi hàng là một khách; ô vấn đề tick ✔; `Trạng thái đơn hàng` là dropdown "Đã mua" (xanh) / "Chưa mua" (cam) [2:01:44]. Theo giảng viên [48:41–48:59]: dữ liệu chuẩn nhất phải lấy từ lúc chưa mua đến lúc đã mua, dựa vào bài viết mới tính được tổng đơn của bài đó.

**Tab `Tổng hợp vấn đề`** [52:21–52:50; 1:41:34]: bảng đếm bằng hàm (ví dụ `COUNTIF('Vấn đề và mua hàng'!R:R;"✔")` ở ô C11).

| STT | Vấn đề quan tâm | Số lượng |
|---|---|---|
| 1 | Màu sắc | 42 |
| 2 | Giá bán | 209 |
| 3 | Size | 7 |
| 4 | Kích thước | 166 |
| 5 | Cần tư vấn | 112 |
| 6 | So sánh sản phẩm khác | 5 |
| 7 | Giảm giá | 43 |
| 8 | Phí vận chuyển | 22 |
| 9 | Bảo hành đổi trả | 28 |
| 10 | Thời gian vận chuyển | 30 |

Giảng viên đọc: màu sắc 42 lượt, giá bán "đang cao nhất" [52:30–52:39]. Thanh trạng thái ghi "Tổng: 719"; cột Số lượng cộng lại bằng 664, còn 719 = 664 + 55 (tổng cột STT 1–10 nếu vùng chọn gồm cả STT) — suy ra bằng tính toán, [INFERENCE]. Số liệu này là dữ liệu demo tại thời điểm quay.

## 10. Ghi nhận "đã mua" không cần API [49:14–52:20]

- [49:14–50:00] Theo giảng viên: thông thường phải xuất đơn từ hệ thống quản lý bán hàng (CRM); có mẹo "không cần liên quan đến API" vì rào cản kỹ thuật.
- [50:11–50:46; 51:55–52:04] Khi lên đơn cho khách, page luôn gửi tin xác nhận (ví dụ "em đã lên đơn cho anh rồi") → đặt keyword bắt tin **gửi từ fanpage** chứa câu đó → coi khách "đã mua" và đẩy vào bảng.
- [50:57–52:20] Lý do: đấu API hệ thống bán hàng có thể lỗi/tốn công; mẫu tin xác nhận từ phần mềm bán hàng có khuôn chung nên bắt keyword dễ (giảng viên kể nhiều phần mềm bán hàng, ⚠ tên ASR [51:32–51:35] không chắc, chỉ "Pancake" khá chắc); người học cài tin xác nhận đơn tự động rồi bắt keyword; ưu điểm: chỉ chạy qua một phần mềm (chatbot).
- Hạn chế: nếu nhân viên gõ tay khác khuôn thì không bắt được — [INFERENCE], giảng viên không nêu.
- Cài đặt thực tế trên Smax: xem mục 13 (trigger `Mua hàng`).

## 11. Đưa dữ liệu vào ChatGPT-4o [52:52–1:07:00]

- [53:22–54:55] Theo giảng viên: phần khó nhất là **trích xuất** dữ liệu, đã tối giản; đưa vào AI thì dễ. Làm trên Google Sheets để khỏi xuất file; trong ChatGPT-4o bấm đính kèm → `Thêm từ Google Drive` → chọn file `Content AI` (tài khoản đã liên kết từ trước, người học liên kết vài click và cấp quyền).
- [55:10–55:55] Cách này không tự động hoàn toàn mà là cách cơ bản nhất; dùng công cụ AI khác cũng được, buổi này nói ChatGPT và Gemini vì thông dụng.

Prompt (chép từ màn hình; lỗi gõ giữ nguyên):

1. [55:59–57:09] `Hãy cho đọc bảng sau và cho tôi 1 phân tích tổng quan, sau đó đặt lại câu hỏi cho tôi để bạn có thể phân tích chi tiết hơn` — ChatGPT liệt kê các sheet của file và hỏi muốn tập trung sheet nào.
2. [58:56–1:00:27] `Tôi có file google sheet dưới đây. Bạn hãy phân tích chi tiết:` / `- Bài viết nào đem lại nhiều khách hàng tiềm năng nhất.` / `- Các vấn đề mà khách hàng đang quan tâm là gì?` — kết quả: top 10 bài; "Giá bán" 311 lượt, "Cần tư vấn" 192 lượt [1:00:35–1:01:22]. ⚠ Khác số trong sheet (mục 9: 209 và 112), xem mục 20.
3. [1:01:22–1:02:10] `Bài viết nào đem lại nhiều khách hàng tiềm năng có vấn đề quan tâm về giá bán nhiều nhất` — ChatGPT báo lỗi phân tích, tự chạy lại và ra bảng "Top Posts With Most Leads And Price Concerns".
4. [1:02:54–1:03:52] `Định dạng bài viết nào đem lại nhiều khách hàng tiềm năng có vấn đề quan tâm về giá bán nhiều nhất` — kết luận định dạng "Hình ảnh và văn bản" trên page thứ nhất; Reels ở page thứ hai nhiều vấn đề giá bán hơn nhưng tổng khách thấp hơn. (Đoạn "cảm ơn các bạn đã theo dõi… lalaschool" [1:03:23] là ảo giác ASR.)
5. [1:03:52–1:07:02] `Dựa vào danh sách bài viết, dữ liệu vấn đề khách hàng quan tâm và định dạng bài viết. hãy viết cho tôi 1 bài viết đăng trên facebook để giải đáp vấn đề giá bán của sản phẩm` — kết quả là mẫu bài chung chung có placeholder (`[Tên Sản Phẩm]`, `Giảm giá ngay [X]%`, `[Link mua hàng]`…), chỉ là ví dụ cơ bản.
6. [1:04:48–1:07:02; 1:24:10–1:29:04; 2:00:08] `Đề xuất định dạng nội dung phù hợp` → bản đầy đủ trên màn hình: `Đề xuất định dạng nội dung phù hợp với cotent. Mô tả chi tiết nội dung đó` (chữ "cotent" đúng như trên màn hình).

Mindset (theo giảng viên):
- [59:21–1:00:08] Đưa file vào thì bảo AI phân tích trước, nhưng phân tích những thứ về sau dùng để tạo nội dung; giảng viên không phải dân prompt engineering, cứ upload và hỏi đúng vấn đề; [1:23:39–1:23:59; 2:47:36–2:48:35] "không áp dụng một cái prompt gì", "dùng data để nói chuyện".
- [1:01:58–1:02:34] Phải hỏi AI **từng phần**; xử lý từng vấn đề (ví dụ giá bán trước) sẽ ra nhiều nội dung khác nhau; Gemini và ChatGPT tương tự nhau.
- [1:04:46–1:06:28] Có dữ liệu từng vấn đề → giải từng vấn đề, hoặc viết 1 nội dung dựa trên (1) nội dung bài gốc, (2) các bài mang nhiều khách nhất, (3) tổng đơn/tỷ lệ chuyển đổi nếu kéo về được (lúc đó chưa kéo được); muốn dùng cấu trúc AIDA/FAB thì đưa prompt đó vào bước viết ([1:06:02–1:06:28] ASR "ADA", hiểu là AIDA, [INFERENCE]).
- [1:24:02–1:24:19] Khi nạp dữ liệu chưa cần prompt; đến bước cuối viết nội dung mới dùng prompt. [1:18:11–1:18:52] Lúc đầu chỉ dùng dữ liệu vấn đề đã phân loại bằng tay/keyword rồi mới tiến lên.
- Đầu ra không chỉ text: thêm câu "đề xuất định dạng nội dung phù hợp" kèm chi tiết nội dung để AI gợi ý ảnh/video; **muốn gì thì phải có dữ liệu đầu vào của nó** [1:24:42–1:25:30].
- [1:10:55–1:13:58] "Dữ liệu đã có" gồm: khách đến từ bài nào, bài đó bao nhiêu đơn, khách quan tâm gì, quảng cáo nào đem về, định dạng + mô tả. Content gồm **2 phần**: (1) văn bản; (2) hình ảnh/âm thanh/video — phải tạo cả hai. ⚠ Câu về "bài toàn tích… khoảng 1%" [1:13:54–1:13:58] không rõ, không dùng làm số liệu.

## 12. Mindset mở rộng, giới hạn dữ liệu và dữ liệu giọng nói [1:15:00–1:37:00]

- [1:15:02–1:16:08] Theo giảng viên: có thể thêm cột thông tin sản phẩm cạnh cột vấn đề quan tâm; đây là "bảng mẫu dữ liệu đơn giản nhất"; có **giới hạn đọc**, phương pháp dành cho doanh nghiệp vừa và nhỏ; hiện giảng viên dùng khoảng **5.000–6.000 dòng** vẫn chạy (kinh nghiệm cá nhân, không phải giới hạn công cụ). Dữ liệu quá lớn thì lưu định dạng khác và đẩy sang **vector** [1:20:50–1:21:17].
- [1:16:13–1:16:20] Một học viên nói (giảng viên trích lại): muốn tốn ít tiền thì bỏ nhiều thời gian/công sức, muốn nhàn thì trả nhiều tiền (ASR "trị" hiểu là "chi/trả").
- [1:17:28; 1:19:04–1:19:42] Bảng phải **làm sạch dữ liệu**; khách nhắn lên là luồng chạy **ngay lập tức**, gắn xong thì "ngồi chơi", dữ liệu tự ra.
- [1:21:21–1:22:24] Công cụ làm rất nhanh, giảng viên làm sẵn để học viên clone, nhưng phải hiểu mindset trước; có thể thêm "khu vực mua hàng" nếu xuất được từ hệ thống bán hàng; import nguyên **link quảng cáo** thì không được ("không đọc được link").
- [1:23:08–1:23:32] Một học viên nêu tỷ lệ chuyển đổi theo bài còn ảnh hưởng giá trị thương hiệu; giảng viên: đúng, nhưng với đa số người online trong lớp thì không áp dụng.
- [1:25:32–1:25:55] Theo giảng viên: mọi Post ID trong bảng là từ quảng cáo; khách đến từ quảng cáo thì có ID bài viết và nội dung bài đó. [1:26:55–1:27:38] "ID người chat" (Mess ID) là ID khách do hệ thống xuất; cần xem hội thoại thì tra ngược ID trong hệ thống. [1:27:52–1:28:01] Xuất trên Messenger ra Messenger, xuất cả Messenger + comment thì ra cả comment.
- **Chạy chuyển đổi / TikTok Ads** [1:28:01–1:31:15]: theo giảng viên, TikTok Ads ở đây thường chạy lấy SĐT; luồng: quảng cáo → landing → điền thông tin → sale gọi lại → hỏi đáp → chốt; dữ liệu hội thoại chính là **cuộc gọi sale–khách**; chỉ lấy được nếu dùng **call center** có ghi âm, đưa nhân viên điện thoại thường thì không lấy được; thao tác thủ công đều có sai số.
- **Bán lẻ và voice-to-text** [1:31:21–1:36:50]: camera trước quầy ghi trao đổi mua hàng → file giọng nói → **voice to text** bằng AI → phân loại như dữ liệu text → đưa AI. Màn hình [1:34:03] có kết quả Google "AI voice to text" (Speech-to-Text AI của Google Cloud, SpeechText.AI, Descript, Vbee, Alrite) — giảng viên không chọn/khuyến nghị công cụ nào. Nhược điểm (theo giảng viên [1:33:17–1:33:55]): AI "rất nặng" về giọng tiếng Việt (giọng địa phương, sai chính tả); nên ưu tiên công cụ của Việt Nam. Giảng viên kể công ty có giải pháp riêng cho một siêu thị mini (camera thu giọng, tách người nói, lọc vấn đề khách quan tâm), "không bán ở đây" [1:33:59–1:34:45]; "làm cái này tốn tiền" [1:35:04].
- [1:36:04–1:36:50] Theo giảng viên: Zoom dự kiến 2,5–3 giờ; nội dung mới, ở Việt Nam nhiều nơi chỉ dạy prompt không dạy data; giảng viên tự mày mò.
- Thông báo [1:57:56–1:58:04]: tin nhắn **voice** trên Messenger không lấy được bằng cách keyword; muốn lấy phải tách voice ra text, "làm thì cũng được nhưng cực". Sàn TMĐT [1:58:17–1:58:48]: dữ liệu hội thoại chỉ là phần khách nhắn với shop; có phần mềm đồng bộ tin nhắn shop Shopee về rồi xuất tương tự; giảng viên chỉ nói mindset.
- Lưu ý pháp lý: phần ghi âm cuộc gọi/camera **không nhắc đến thông báo hay đồng ý của khách** — xem mục 14.

## 13. Xuất dữ liệu tự động bằng Smax: trigger → block → sheet [1:37:10–1:50:12]

Công cụ trên màn hình có thanh `Nhắn tin · Bot-Auto · Khách hàng · Thống kê · Cài đặt`, menu `Kịch bản · Thư viện block · Kịch bản chăm sóc · Gửi broadcast` và nhóm trigger `General · Ref Link · Keyword · Messenger plugin · Bot API · Posts Comment · Facebook Ads · LiveChat · Meta Catalog · Gen AI`. Giảng viên chưa gọi tên trong đoạn này; công cụ là **Smax** (xác nhận qua ô "Meta CAPI by Smax" [2:09:28] và [Bài 11](bai-11-huong-dan-su-dung-template-content-ai.md)). Tên page demo không ghi lại.

- [1:37:22–1:39:36] Theo giảng viên: có một **file gốc** (Google Sheet "Content AI"); học viên chỉ cần ghi dữ liệu vào file này. Với doanh nghiệp nhiều page cần công cụ tích hợp nhiều page, cài một lần; nguyên tắc: bot nào cũng được miễn đổ được dữ liệu vào file mẫu.

```mermaid
flowchart TD
  QC["Quảng cáo Click-to-Messenger"] -->|"khách nhắn tin"| T1["Trigger Facebook Ads: Click-to-Messenger Ads"]
  T1 -->|"ghi"| B1["Block Dữ liệu Ads-v2: sheet Post ID và Ads ID"]
  KH["Tin nhắn của khách"] -->|"chứa keyword"| T2["Trigger Keyword: Màu sắc, Giá bán, Size..."]
  T2 -->|"ghi"| B2["Block màu sắc-v2-ads rồi V2-add-sheet: sheet Chi tiết vấn đề của KH"]
  PG["Tin của Page: đã lên đơn / lên đơn"] -->|"khớp"| T3["Trigger Mua hàng"]
  T3 -->|"ghi"| B3["Block Mua hàng-v2: sheet Vấn đề và mua hàng"]
```

**13.1. Trigger Facebook Ads → "Dữ liệu Ads-v2"** [1:39:15–1:40:08]: kịch bản "Click-to-Messenger Ads" ("Khi người dùng nhấn vào quảng cáo bất kì") nối block `Dữ liệu Ads-v2` (Input/Output, Set Attributes, 2 thẻ Google Sheet). Thẻ Google Sheet: "Lưu dữ liệu vào sheet", sheet `Post ID và Ads ID`, Matching Column tick "Cập nhật khi có giá trị khớp" + "Tạo hàng mới khi không khớp giá trị"; cột tìm kiếm `Ads Id` ↔ `facebook.ad_id`; `Page` ↔ `facebook.page_name` (ID file sheet bị che, không chép).

**13.2. Trigger `Mua hàng` → `Mua hàng-v2`** [1:40:56–1:41:30]:

| Cài đặt (khung [1:41:16]) | Giá trị |
|---|---|
| Tên Trigger | `Mua hàng` |
| Áp dụng trên các kênh | `Áp dụng trên toàn bộ kênh facebook` |
| Chọn loại tin nhắn | `Tin của Page` |
| Điều kiện 1 | `Chứa nội dung` → `đã lên đơn` |
| (nối) | `OR` |
| Điều kiện 2 | `Chứa nội dung` → `lên đơn` |
| Dẫn tới block | `Mua hàng-v2` |

Block `Mua hàng-v2` [1:41:26]: sheet `Vấn đề và mua hàng`, cột tìm kiếm `Mess ID` ↔ `id`; ánh xạ: `Thời gian`↔`time`, `Họ tên`↔`name`, `Giới tính`↔`gioitinh`, `Mess ID`↔`id`, `Ads Id`↔`ad_id`, `Trạng thái đơn hàng`↔`status_order`, `Post Id`↔`facebook.post_id`.

**13.3. Trigger Keyword → `Chi tiết vấn đề của KH`** [1:40:20–1:47:44]:
- Danh sách trigger Keyword: `Màu sắc · Giá bán · Size · Kích thước · Tư vấn · So sánh · Giảm giá · Phí vận chuyển · Bảo hành đổi trả · Thời gian vận chuyển · Mua hàng`.
- Trigger `Màu sắc` [1:44:36]: điều kiện "Messages from customer – Have content" với keyword `màu`, `màu này`, `đen`, `đỏ`, `xanh`, `trắng`, `vàng`, `nâu`, `hồng`, `tím`, `lam`, `cam`, `màu sắc`, `màu gì`, `mầu` (có thể còn chip bị cắt). Luồng: `Màu sắc` → block `màu sắc-v2-ads` → `V2-add-sheet` → block `loại`.
- Ánh xạ block `V2-add-sheet` [1:50:04]: `Câu hỏi của khách hàng`↔`last_content_by_user`, `Vấn đề quan tâm`↔`vande`, `Ads Id`↔`facebook.ad_id`, `Post Id`↔`facebook.post_id`, `Page`↔`facebook.page_name`, `Nội dung chi tiết bài viết`↔`facebook.post_content`. Thẻ "Go To Block" lọc `Attribute · facebook.post_id · Null`. (`facebook.post_content` do công cụ cung cấp, chưa kiểm chứng.)
- Theo giảng viên [1:41:34–1:43:37]: học viên chỉ cần quan tâm **3 "thằng" quan trọng nhất** (có thể là 3 tab nhập dữ liệu, giảng viên không liệt kê, [INFERENCE]); các tab còn lại dùng hàm; cuối buổi làm **template** gửi học viên; quan trọng nhất là **keyword**, **sai số phụ thuộc cách setup** (độ phủ keyword); ai biết code có thể tự xuất từ Facebook. Chi tiết dùng template: [Bài 11 mục 3](bai-11-huong-dan-su-dung-template-content-ai.md); nếu thay bước keyword bằng AI: [Bài 09 mục 3](bai-09-tracking-van-de-trong-du-lieu-hoi-thoai.md) (kết quả vào thuộc tính `vandequantam`).
- [1:44:57–1:45:07] Trigger chạy ngầm, **không gửi gì cho khách**, chỉ ghi dữ liệu.

**Dùng hai nền tảng song song** [1:54:09–1:54:52]: theo giảng viên, nếu nền tảng chat đang dùng không xuất được dữ liệu thì chat ở nền tảng này và dùng bot nền tảng khác chạy ngầm chỉ để xuất dữ liệu. ⚠ Không có thao tác minh họa; chưa đối chiếu giới hạn quyền/webhook của từng nền tảng.

## 14. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Khách từ quảng cáo có `Ads Id`, `Post Id` kèm trong dữ liệu Messenger [42:38–42:48; 1:25:32–1:25:55; 1:39:39–1:40:04] | [Meta — webhook `messaging_referrals`](https://developers.facebook.com/documentation/business-messaging/messenger-platform/webhooks/webhook-events/messaging_referrals); [Meta — webhook `messages`](https://developers.facebook.com/documentation/business-messaging/messenger-platform/webhooks/webhook-events/messages) (mục "Message with Ads referral information") | ✔ Đúng với hội thoại bắt đầu từ quảng cáo Click-to-Messenger: `referral.ad_id` ("Advertisement ID from Ads Manager") và `ads_context_data.post_id` ("ID of the ad post in Ads manager"). `messaging_referrals` áp dụng khi người dùng **đã có thread**; thread mới thì referral nằm trong `messages`. Hội thoại không đến từ quảng cáo thì không có (khớp ô trống trong sheet). Tài liệu không có trường "nội dung bài viết": `facebook.post_content` là thuộc tính của công cụ chatbot. |
| `VLOOKUP` lấy nội dung bài theo Post Id [44:12; 45:10] | [Google — VLOOKUP](https://support.google.com/docs/answer/3093318) | ✔ `VLOOKUP(search_key, range, index, [is_sorted])`; khóa tìm ở cột đầu của `range`; `0`/FALSE = khớp chính xác. Công thức trên màn hình đúng cú pháp (dấu `;` theo cấu hình vùng); `Post Id` phải nằm cột A của `'Bài viết'!A:F` — đúng bảng quay. |
| Dataset gom sự kiện từ nhiều nguồn (website, app, cửa hàng, chat) [2:11:57–2:12:31; 2:32:21–2:33:56] | [Meta — Conversions API for Business Messaging](https://developers.facebook.com/documentation/ads-commerce/conversions-api/business-messaging): "Datasets allow you to connect and manage event data from different sources – such as your website, mobile app, physical store location or business chats – in one place." | ✔ Khớp. |
| Mỗi page gắn một dataset; dùng lại dataset có sẵn [2:12:32–2:13:20; 2:21:02; 2:22:32–2:22:49] | Cùng tài liệu, FAQ: "You can only link one dataset to a page."; "Can I reuse the existing dataset…? Yes, we support linking with existing dataset"; thêm business messaging vào CAPI hiện có "no risk… Attribution is based on the page/dataset id and is not related to the app id." | ✔ Khớp ý "dùng chung dataset cho tin nhắn + chuyển đổi". |
| Sự kiện mua hàng trong tin nhắn gửi bằng CAPI với nguồn `business_messaging` [2:14:41–2:14:49] | Cùng tài liệu (mẫu `Purchase`: `action_source: business_messaging`, `messaging_channel: messenger`, `user_data.page_id` + PSID); [Meta — server event parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event) | ✔ Khớp phần `business_messaging`. |
| Sự kiện khác vẫn đẩy bằng CAPI nhưng đổi `action_source` (website, physical_store…) [2:15:23] | Cùng trang server-event: giá trị gồm `email`, `website`, `app`, `phone_call`, `chat`, `physical_store`, `system_generated`, `business_messaging`, `other`; FAQ Business Messaging: conversion xảy ra ngoài thread tin nhắn (web/app) gửi bằng CAPI web/app, không gộp vào messaging | ✔ Khớp danh sách giá trị trên ảnh blog; hướng đẩy chéo bằng `chat`/`website` hợp tinh thần tài liệu (độ phù hợp dữ liệu thực tế giảng viên không kiểm). |
| Nguồn `business_messaging` "cần ID của app, không có thì không đẩy được" [2:14:52–2:15:15] | Cùng tài liệu Business Messaging: gọi `POST /{DATASET_ID}/events` cần `access_token`, `page_id`, dataset ID, PSID; attribution theo page/dataset ID, "not related to the app id" | ✘ **Không khớp**: tài liệu không yêu cầu app ID. Giảng viên có thể nói về điều kiện khác (token/quyền/đối tác); **lấy tài liệu Meta làm chuẩn**. |
| Tối ưu **lượt mua** trong tin nhắn bằng dữ liệu CAPI [2:17:06–2:17:43; 2:18:02–2:19:34] | Cùng tài liệu, FAQ: hỗ trợ "purchase optimization for ads that click to Messenger and ads that click to WhatsApp only", chưa hỗ trợ tối ưu cho Instagram | ✔ Khớp với Messenger; Instagram chưa hỗ trợ tối ưu lượt mua theo tài liệu. |
| CAPI gửi `Purchase` cho web/app/cửa hàng; "bắn lại đơn cũ" [2:29:55–2:29:59; 2:33:35–2:34:37] | [Meta — Using the API](https://developers.facebook.com/documentation/ads-commerce/conversions-api/using-the-api): `POST …/{PIXEL_ID}/events`, `action_source` bắt buộc; `event_time` tối đa **7 ngày** trước khi gửi, quá 7 ngày thì lỗi cả request; sự kiện `physical_store` nên tải trong **62 ngày** | ✔ phần gửi sự kiện. ⚠ "Bắn lại đơn/dữ liệu cũ" cần đối chiếu giới hạn 7 ngày (62 ngày cho `physical_store`) trước khi áp dụng; cách khóa học xử lý: [Bài 40](bai-40-day-data-cu-len-dataset-co-template-cho-moi-nguoi-hoc-cho-de-hieu.md), [Bài 49](bai-49-update-tools-broadcasts-data-chuyen-doi-cu-bang-google-sheet.md). |
| Gộp Pixel + CAPI không đếm trùng (bài không nêu rõ; liên quan "Pixel nằm trong Dataset" [2:33:09]) | Cùng trang Using the API (mục Batch Requests) và [Meta — Deduplicate Pixel and server events](https://developers.facebook.com/documentation/ads-commerce/conversions-api/deduplicate-pixel-and-server-events) | Bổ sung: gửi `event_id` cùng `event_name` để Meta loại trùng. Giảng viên không đề cập. |
| Ghi âm cuộc gọi, camera thu giọng khách, đưa họ tên/Mess ID/nội dung chat vào AI và đẩy dữ liệu khách lên Meta [26:20–27:22; 1:31:21–1:34:45; 2:00:59–2:02:10] | [Bộ Công an — Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15, hiệu lực 01/01/2026](https://bocongan.gov.vn/chinh-sach-phap-luat/bai-viet/luat-bao-ve-du-lieu-ca-nhan-chinh-thuc-co-hieu-luc-thi-hanh-tu-ngay-01-01-2026-1767186124) | ⚠ Họ tên, giới tính, ID tin nhắn, nội dung hội thoại và giọng nói ghi âm là dữ liệu cá nhân; luật yêu cầu thông báo/đồng ý khi xử lý. Bài giảng (2024) **không nhắc căn cứ pháp lý/đồng ý**; nên ẩn danh (bỏ họ tên, Mess ID) trước khi đưa vào AI ngoài. Điều khoản cụ thể chưa đọc nguyên văn, chỉ dựa trang tóm tắt đã xác minh. |

**Chưa xác minh** (không coi là chuẩn):
- Giá và tên gói "ChatGPT Plus / GPT-4o / Gemini Advanced ≈ 25 USD/tháng" [34:39] — có thể đã đổi; tra trang giá chính thức của OpenAI/Google.
- Khả năng/hạn mức đọc Google Sheets từ Drive của ChatGPT; giới hạn ~5.000–6.000 dòng [1:15:55–1:16:08] (kinh nghiệm cá nhân; chưa đối chiếu giới hạn Google Sheets/ChatGPT/Gemini).
- "Zalo cá nhân lấy được", Zalo OA lấy được [17:49–18:25] — chưa có tài liệu Zalo chính thức xác nhận; rủi ro tuân thủ chưa kiểm tra.
- "Không xuất được từ Facebook thẳng" [1:47:20–1:47:30] — chưa đối chiếu tài liệu Meta về đọc lịch sử hội thoại Page; webhook `messages`/`messaging_referrals` ở trên là sự kiện thời gian thực, phù hợp lập luận "real-time, không quét data cũ".
- "Dataset mới ưu tiên dữ liệu real-time hơn dữ liệu cũ" [2:29:36–2:29:39] — chưa thấy tài liệu Meta; xem [Bài 18](bai-18-co-che-dac-diem-cua-dataset.md) (cũng là lời giảng viên).
- "Pixel là một phần con của Dataset" [2:33:09]; ẩn dụ "Dataset là kho, CAPI là cách làm đầy kho" [2:34:58–2:35:02] — hình dung của giảng viên, không phải câu chữ tài liệu (xem thêm [Bài 17](bai-17-dataset-va-capi.md)).
- Smax: "Meta CAPI", "Meta Page Event", block Google Sheet, `facebook.post_content`; Pancake/Shopee "xuất được dữ liệu" [1:45:16–1:46:10; 1:58:17–1:58:48]; cơ chế bot dừng khi sale đang chat [1:46:30–1:47:00]; hai nền tảng chat cùng một fanpage [1:54:24–1:54:52] — chưa đối chiếu tài liệu Smax/Pancake/Meta.
- Extension "Check content" dựa trên Llama: không có tài liệu chính thức; kết quả không phải quyết định của Meta; tiêu chuẩn thật là Meta Advertising Standards (chưa đối chiếu từng điều).
- "Zoom đăng ký bản quyền số" [04:09]; số CTR/chi tiêu/CPM, 95% vs 70–75%, 2.000–8.000 USD/tháng — số liệu giảng viên tự công bố.

## 15. Quảng cáo bằng Dataset [2:00:35–2:20:41]

- [2:00:40–2:01:04] Theo giảng viên: "chạy quảng cáo rất đơn giản", có **2 điểm mấu chốt**: (1) **upload dữ liệu lên dataset** nếu chạy Meta; (2) **nội dung trả lời đúng vấn đề khách quan tâm** (ví dụ giá bán). ⚠ Thuật ngữ nghe như "COC" [2:02:38–2:02:42] không xác định được.
- [2:01:21–2:02:10] Có dataset thì sự kiện "mua hàng" được gửi lên Meta, giảng viên ví như "pixel cũ trước thời iOS 14", nhắm đối tượng chính xác hơn.
- [2:02:52–2:05:37] **Retarget**: trích xuất đối tượng **chưa mua** và chạy lại đúng nội dung xử lý vấn đề họ quan tâm ("bám liên tục"); loại trừ người mua được ("có thể như thế"); chạy được cả chuyển đổi lẫn quảng cáo tin nhắn nếu có dataset — phần mềm chat/quản lý bán hàng đều cho đồng bộ data lên dataset [2:04:29–2:04:51]; "chỉ cần làm content tốt là thắng rất nhiều" [2:03:52–2:04:10].
- **Case thực tế: quảng cáo của chính buổi Zoom** [2:05:39–2:08:56]: giảng viên chạy ở page cá nhân, chỉ target tuổi và vị trí; **không loại trừ** người đã đăng ký để mọi người thấy ví dụ; khảo sát (đăng ký qua form gõ 1, qua landing gõ 2) [2:06:09–2:06:16]; người đăng ký qua link form (lúc chưa chạy quảng cáo) vẫn bị bắt vào quảng cáo về sau — quan trọng là **trích xuất đối tượng để đưa lên dataset** [2:08:17–2:08:55]. Landing "ZOOM ĐÃ ĐÓNG ĐĂNG KÝ" (verbatim): "Hẹn bạn vào các Zoom khác. / Có thể bạn thấy lạ là Zoom đã đóng đăng ký nhưng vẫn chạy ads. Nhưng mình chạy ads chỉ để làm ví dụ cho buổi Zoom thôi. / Nên các bạn cũng đừng lạ nhé." [2:28:37]; khảo sát trong nhóm Zalo của giảng viên: Có 88, Không 26, 114 người bình chọn.

**Kết nối Smax → dataset Meta** [2:09:00–2:11:40]:
- Theo giảng viên: Smax có **Marketplace → "Meta CAPI"** nối page với Business Manager, dữ liệu mua hàng tự đẩy lên dataset [2:09:12–2:09:52]. Màn hình [2:09:28]: ô "Meta CAPI by Smax" — "Activated"; mô tả (verbatim): "Gửi tín hiệu mua hàng và đồng bộ dữ liệu mua hàng lên nền tảng quảng cáo của facebook. Giúp tối ưu quảng cáo theo lượt mua hàng." [2:09:59]: tab `Dataset | Event logs | Up Events`; cột `STT | TRẠNG THÁI | TRANG | DATASET ID | SỬA LẦN CUỐI BỞI | ĐÃ GỬI | THỜI GIAN TẠO`; dòng 1 "Đã kết nối", "Đã gửi: 0", tạo 01:27 ngày 10/08/2024.
- Công cụ khác: nhắn **hỏi support** xem có hỗ trợ đẩy dataset không [2:09:54–2:10:09]. Cài đặt Smax [2:27:37; 2:28:57]: khối "META CONVERSION API – Kết nối đến Meta Dataset" (nút "Reconnect"), "META PAGE EVENT" (checkbox "Kích hoạt" đang tắt; "Giá trị đơn hàng trung bình (AOV)" = 300,000 VND, đối chiếu trên khung [2:28:57]).
- **Đẩy chéo** từ page phụ lên dataset tổng: dùng API dataset (cần ID dataset + token), "phải liên quan code một tí" [2:10:43–2:11:36]; Events Manager hiển thị khung mã truy cập — token **không ghi lại**.

**Dataset là gì (theo giảng viên)** [2:11:37–2:13:46]: mở bài blog của mình "Có thể đồng bộ chéo giữa các dataset trên Meta với nhau không?" (19/06/2024): dataset là "một nơi để chứa data" gồm sự kiện từ tin nhắn, pixel, conversion API, cửa hàng…; dataset **không** phải dữ liệu của riêng sự kiện tin nhắn; **mẹo dùng chung dataset**: tạo dataset cho page (qua tin nhắn) trước → lấy dataset đó gắn vào quảng cáo chuyển đổi → hai nguồn chạy chung [2:12:32–2:13:20]; chốt: sau đó vấn đề chỉ còn là **upload dữ liệu khách và sự kiện mua hàng** [2:13:31–2:13:46]. Bài đăng fanpage (verbatim, [2:14:19]): "Mẹo dùng chung Dataset của Meta cho sự kiện mua hàng trong quảng cáo tin nhắn và quảng cáo chuyển đổi giúp tăng hiệu quả quảng cáo. Để nhận mẹo này, vui lòng: - B1: Share post này ở chế độ công khai - B2: Tag 2 người bạn của bạn tại post này. - B3: Đợi con sen gửi tin nhắn cho bạn và làm theo hướng dẫn #giapducthang #dataset".

```mermaid
flowchart LR
  S["Smax: chat, đơn hàng"] -->|"Meta CAPI: sự kiện mua hàng"| D[("Dataset của page")]
  W["Landing / website: Pixel"] -->|"sự kiện website"| D
  O["Cửa hàng / nguồn khác"] -->|"Conversions API"| D
  D -->|"Pixel = Dataset, sự kiện Mua hàng"| A["Quảng cáo chuyển đổi"]
  D -->|"tối ưu lượt mua trong tin nhắn"| B["Quảng cáo tin nhắn"]
  D -->|"tệp mua hàng"| C["Đối tượng tùy chỉnh / tương tự"]
```

(Sơ đồ tóm tắt bài giảng, không phải hình gốc.)

**Đẩy chéo bằng API** [2:14:06–2:15:19]: chỉ làm được nếu biết code. Trích blog [2:15:23] (verbatim): "Đẩy những sự kiện khác vẫn dùng conversion api để đẩy thôi nhưng thay **action_source** là cái khác. Ví dụ: chuyển đổi website thì action_source là website; cửa hàng vật lý thì action_source là physical_store". Ảnh blog: dropdown `app`, `chat`, `email`, `other`, `phone_call`, `physical_store`, `system_generated`, `website`, `business_messaging`. Theo giảng viên: sự kiện mua hàng trong tin nhắn đi qua `business_messaging`; khi đẩy từ page khác lên dataset page tổng thì dùng `chat` hoặc `website`, "không dùng được" `business_messaging` vì "cần ID của app" (✘ xem mục 14); giảng viên dùng cách này "2–3 năm trước", không khuyến khích, gọi là "tool ma giáo/nghịch" [2:22:57–2:23:03].

**Demo Ads Manager** [2:15:26–2:20:12]:
- [2:15:57–2:16:14] Nhóm "Mua hàng Dataset", mục tiêu **Doanh số**, ô **Pixel** chọn dataset của page, sự kiện chuyển đổi "Mua hàng", mục tiêu hiệu quả "Tối đa hóa số lượt chuyển đổi".
- [2:16:14–2:17:04] Nhóm theo **tệp mua hàng** dùng "Đối tượng tương tự (VN, 1%) - mua hàng" (quy mô ước tính 807.500–950.000); bảng kết quả (ngày 10/08/2024, giảng viên không bình luận từng chỉ số):

| Nhóm quảng cáo | Tần suất | CTR (tất cả) | Click vào liên kết | Lượt mua | Chi phí / lượt mua | Giá trị chuyển đổi |
|---|---|---|---|---|---|---|
| Mua hàng - Thả | 1,41 | 15,49% | 41 | 48 | 3.559 ₫ | 11.159.556 ₫ |
| Mua hàng - Tệp | 1,15 | 6,67% | — | 13 | 315 ₫ | 3.192.918 ₫ |
| Tổng 2 nhóm | 1,40 | 15,15% | 41 | 61 | 2.868 ₫ | 14.352.474 ₫ |

  ("Thả" đọc từ màn hình; hiểu là chạy không dùng tệp, [INFERENCE]).
- [2:17:06–2:17:43] Khi đã có dataset: chạy **tối ưu "lượt mua hàng"** (trong tin nhắn), đừng đi "đường tắt" — ⚠ ASR đứt đoạn, nghĩa của "đường tắt" chỉ là suy luận.
- [2:18:02–2:20:12] Tạo thử chiến dịch Messenger: phải **up dữ liệu lên dataset trước** thì mục "Mua hàng" mới hiện trong tùy chọn tối ưu; page mới chưa có dữ liệu nên chưa hiện.

**Tổng kết buổi (theo giảng viên)** [2:20:12–2:20:44]: (1) lấy dữ liệu hội thoại; (2) dùng dữ liệu hội thoại tạo nội dung; (3) lấy dữ liệu tự động rồi chạy quảng cáo — "key ở đây là sử dụng Dataset".

## 16. Dataset vs Pixel vs Conversions API (bảng vẽ Lark Board) [2:30:01–2:37:45]

- [2:30:12–2:30:16] Người hỏi: "Pixel thì mình đang hiểu là gắn lên web rồi, Dataset nó khác Pixel chứ nào không nhờ". Giảng viên vẽ sơ đồ [2:32:47–2:36:31] (chữ trên màn hình, giữ chính tả): nguồn Website → Pixel; Mua hàng từ page → Messenger; Cửa hàng vật lý → Bán lẻ; Sale/Call; cả 4 kênh đi qua nhãn "conversion API" vào ô **Dataset**; mũi tên từ Sale/Call quay lên Messenger nhãn "đi đường vòng".

```mermaid
flowchart LR
  W["Website"] -->|"gắn Pixel"| P["Pixel"]
  M["Mua hàng từ page"] --> Ms["Messenger"]
  S["Cửa hàng vật lý"] --> B["Bán lẻ"]
  C["Sale/Call"]
  P -->|"conversion API"| D["Dataset"]
  Ms -->|"conversion API"| D
  B -->|"conversion API"| D
  C -->|"conversion API"| D
  C -.->|"đi đường vòng"| Ms
```

Diễn giải (theo giảng viên, không phải chữ trên màn hình):
- Dataset gồm nhiều nguồn: app, chat/tin nhắn, web (Pixel), cửa hàng vật lý, email, call center [2:31:49–2:33:56]; Pixel "cũng nằm trong dataset… là một phần con, bé hơn rất nhiều" [2:33:09–2:33:13]; web hiện vẫn dùng Pixel được [2:34:32–2:34:37].
- **"Dataset là một cái kho, còn Conversion API là kích làm đầy cái kho đấy"** [2:34:58–2:35:02]; bán lẻ và sale/call đều đẩy lên được; ví dụ upsell 7 ngày sau đơn: gọi follow rồi đẩy bằng thẻ sale/call [2:34:13–2:34:21] (minh họa, không phải quy định).
- Sale/call không có đường vào qua tool nên phải đẩy bằng tool/API [2:35:21–2:35:25]; "đi đường vòng": hệ thống bán hàng chuẩn, lên đơn mà mapping được Messenger ID của khách thì gửi tin "vừa lên đơn mới" qua Messenger, tin đó lại đẩy ngược vào Dataset [2:35:30–2:35:54].
- Dữ liệu không xuất được thì điền tay, lười tay thì dùng tool tự động ("có 2 cách") [2:36:23–2:36:59]. Khi đơn từ Messenger trong hệ thống bán hàng đã gắn đẩy lên Dataset thì đơn tự đẩy, "không phải như thời trước là chạy và chọn đo lường bằng Pixel" [2:37:14–2:37:43].
- Chi tiết khái niệm: [Bài 17](bai-17-dataset-va-capi.md).

## 17. Hỏi đáp

**A. Xuất dữ liệu và công cụ**
- [1:44:26–1:44:56] "Quét được dữ liệu cũ không?" — **không**; cách này lấy **real-time** khi có trigger.
- [1:45:07–1:46:28] Hỏi về phần mềm khác (ASR "podcast", rất có thể Pancake): có xuất được dữ liệu nhưng giảng viên không dùng nhiều nên không hướng dẫn.
- [1:46:30–1:47:00] "Gián đoạn": nếu khách và sale đang trong cuộc chat thì bot có thể bị dừng; thường một nhân viên chăm nhiều khách nên không đáng kể.
- [1:47:20–1:47:30] "Xuất thẳng từ Facebook?" — theo giảng viên **không xuất thẳng được**, anh làm cách đơn giản hóa; ai biết code cứ làm riêng (chưa xác minh, mục 14).
- [1:47:43–1:48:04] Không dùng data cũ; sau khi lấy file về phải **điền tay** cột định dạng và chi tiết đính kèm, kéo công thức.
- [1:48:11–1:49:08] Nhiều nền tảng chăm sóc khách: chọn một phần mềm (1) gom chat về một màn hình, (2) xuất được dữ liệu; tránh đấu **quá nhiều phần mềm** vào nhau, "sau sẽ bị loạn".
- [1:49:29–1:51:06] Lấy nội dung bài viết: nguyên tắc vẫn là keyword; bot nào lấy được `post_content` thì tốt, không thì lấy tay; công cụ nào lấy được chat website, Zalo OA, Zalo cá nhân, Fanpage, Telegram, sàn TMĐT thì lấy hết về; có dữ liệu đổ về là làm được.
- [2:23:03–2:24:41] Công cụ khác Smax: cứ dùng cái thuận tiện, "đừng ra ngoài bảo thầy Thắng bảo phải dùng con này mới xuất được"; lấy dữ liệu sàn TMĐT "tương tự nhưng dài hơn". [2:26:04–2:26:14] Công cụ "AdMark"?: giảng viên "không biết".

**B. Dataset (đã nói ở mục 15–16, bổ sung)**
- [2:21:54–2:22:57] Dataset **không cần "up" thủ công** nếu phần mềm bán hàng hỗ trợ — bảo bên đó cài dataset, có đơn thì tự đẩy; chỉ khi đẩy chéo page này sang dataset page khác mới cần tool/API; "dataset đi theo page".
- [2:24:41–2:24:57] Đẩy sản phẩm/post không cần mua hàng được nhưng "dữ liệu phải đúng nhất".
- [2:25:22–2:25:56] Muốn đẩy sự kiện đã mua sang pixel mới: **đẩy được, bắn API lên**; giảng viên không đi sâu vì lệch chủ đề.
- [2:26:17–2:26:30] Dataset có cả API, cài chung đo được cả web lẫn tin nhắn fanpage? — đúng, cài được.
- [2:26:36–2:28:54] Demo: Business Settings → "Tập dữ liệu"; trang cài đặt Smax (mục 15); **Meta Pixel Helper** trên landing đăng ký Zoom: 2 pixel, sự kiện PageView, ScrollDepth_100_percent, TimeOnPage_10_seconds, ViewContent đều xanh; một trong hai pixel trùng ID dataset đang gắn trong Smax (ID không ghi lại) [2:28:37]. Trên trang demo extension, Pixel Helper báo "Conversion Pixel did not load. 1 error" [2:27:59].
- [2:29:03–2:29:59] Page chạy chuyển đổi cũ có giá lượt mua rất rẻ rồi page "die", page mới kết quả kém; làm sao tận dụng sự kiện cũ? Giảng viên: **giờ khó**, dataset mới ưu tiên real-time hơn dữ liệu cũ; tư duy là **bắn lại dữ liệu/đơn cũ lên dataset** (xem mục 14, [Bài 18](bai-18-co-che-dac-diem-cua-dataset.md), [Bài 40](bai-40-day-data-cu-len-dataset-co-template-cho-moi-nguoi-hoc-cho-de-hieu.md)).
- [2:36:19–2:41:00] Chốt: "Mình sẽ không trả lời câu hỏi liên quan đến Dataset nữa… Buổi này liên quan đến content AI" [2:40:22–2:40:32].

**C. Content AI**

| Giờ | Câu hỏi (tóm tắt) | Trả lời (theo giảng viên) |
|---|---|---|
| [2:37:45–2:38:16] | Xem bài quảng cáo CTR "3 mấy phần trăm" | Không show: liên quan dữ liệu doanh nghiệp đang xét bằng hệ thống AI chạy nhiều tiền (con số 3x% là lời người hỏi, giảng viên không xác nhận [2:37:57–2:37:59]) |
| [2:38:16–2:38:53] | Làm nội dung video | Không chuyên video; làm xong thì thêm vào bảng ("Đề xuất"), bảng phải mô tả kỹ video/ảnh |
| [2:39:14–2:40:20] | App học ngôn ngữ, không trao đổi với bên bán thì lấy data thế nào | Không có dữ liệu trao đổi thì không làm được; nếu app có phần hỏi/hỗ trợ thì lấy từ đó |
| [2:42:23–2:43:14] | Mỗi lần up file lại ra kết quả mới dựa trên data hiện có? | Đúng cách hiểu đó |
| [2:43:26–2:45:10] | CTR cao liên quan gì chuyển đổi? | Nội dung giải đáp đúng vấn đề ⇒ CTR tăng, cộng tối ưu phân phối của Facebook dựa trên dataset [2:44:23–2:44:35]; CTR cao chưa chắc mua nhiều (kịch bản sale, giá…) |
| [2:45:10–2:45:49] | Kịch bản sale | Dùng kịch bản sale mapping với vấn đề khách quan tâm; dùng AI tối ưu kịch bản (tab "Kịch bản sale" trong sheet [2:45:38]) |
| [2:45:58–2:46:52] | Lấy thông tin khách từ Shopee? | Thuộc Zoom hôm sau; buổi này tập trung content AI |
| [2:46:54–2:47:25] | Target/retarget? | Tạo đối tượng loại trừ người mua rồi chạy vào đối tượng đó; khách mới chạy bình thường |
| [2:48:54–2:50:50] | Dựa dữ liệu cũ thì nội dung có lặp lại? | Tối thiểu có thông tin sản phẩm và giá, yêu cầu "viết một nội dung hoàn toàn mới"; dữ liệu hội thoại có "khuôn" nên kết quả giống nhau; cần sáng tạo thì đừng up dữ liệu, dùng AI bình thường |
| [2:51:13–2:53:54] | Khách mới | Dựa cột "Tổng data" để tìm khách mới; muốn nhiều đơn thì dựa cột "Tổng đơn hàng" (cần dữ liệu tương ứng) |
| [2:54:19–2:56:09] | Post ID dùng làm gì | Có Post ID thì có link bài; export từ bot ra nội dung bài nhưng **ảnh/video đính kèm không tự xuất** nên phải mở link và mô tả; Post ID để tính tổng data/đơn theo bài; có khi ô trống phải check tay |
| [2:57:56–2:59:24] | Cột "Chi tiết nội dung đính kèm" | Bot nào tự xuất được thì xuất, không thì nhập tay; AI giải bài toán lỗ/lãi khi có đủ dữ liệu |
| [2:59:45–3:01:36] | Làm ảnh/video từ dữ liệu? | "Không được nhá" nếu thiếu chi tiết nội dung — AI "làm mù", tự sáng tạo; phải mô tả cực chi tiết; video có lời thoại nên up **kịch bản chữ T** ("kịch bản trên một trang giấy, có lời thoại và các chi tiết", ⚠ [3:00:32–3:00:55] suy luận), ảnh mô tả nội dung/màu/vật thể/vị trí chữ trong cột đính kèm |

- Link nhóm Zalo: vào email chứa link tham gia [2:57:38]; **file record không share** [2:57:30–2:57:31]; cuối buổi sẽ share file, template tùy có share được không, nếu không thì làm hướng dẫn [2:56:51–2:57:28].

## 18. Công cụ kiểm tra vi phạm chính sách và phần kết [1:51:42–1:57:00; 3:01:52–3:07:28]

**Extension "Check content"** [1:51:42–1:57:00]
- Theo giảng viên: sau khi tạo content bằng GPT thì kiểm tra bằng extension tự làm, "thấy nó không vi phạm thì chạy"; dựa vào **Llama của Meta** [1:53:15–1:53:45]; nền tảng xét vi phạm hay không "giờ nó khó lắm"; thống kê thì nhiều content vẫn vi phạm nhưng hiện nền tảng "đang dễ nên vẫn chạy được", siết chặt thì không chạy được là bình thường [1:53:48–1:54:01]; "bản chất cái check này chỉ làm mọi người yên tâm hơn thôi" [1:56:30].
- Chrome Web Store [1:52:25–1:53:53]: "Check content by: giapducthang.com", 5,0 ★ (7 lượt), "436 người dùng"; mô tả "Extension kiểm tra nội dung vi phạm chính sách quảng cáo Facebook"; popup "CHECK CONTENT" (ô "Enter the content to check:", nút "Check", dòng "Number of turns that can be checked: …" — số lượt còn lại của tài khoản giảng viên); trang yêu cầu tài khoản/khóa (Register / Login, "Get key").
- Demo kiểm tra một bài quảng cáo spa công khai (không ghi tên) [1:55:25–1:56:35]. Kết quả (verbatim, chữ "VI PHAM" không dấu đúng như màn hình):

> NỘI DUNG TRÊN VI PHAM CHÍNH SÁCH CỦA FACEBOOK
>
> - Sử dụng ngôn ngữ cường điệu và gây sốc: "Lấy nhân mụn không đau, sạch từng lỗ chân lông chỉ 250.000 VNĐ"
> - Đưa ra lời cam kết hoặc đảm bảo không thực tế: "Lấy sạch toàn bộ nhân mụn giả một cách nhẹ nhàng, không đau, không tổn thương da"
> - Sử dụng hình ảnh hoặc video trước và sau không chân thực: Không có hình ảnh hoặc video trước và sau được cung cấp trong đoạn văn
> - Quảng cáo dịch vụ y tế mà không có giấy phép hành nghề: Không có thông tin về giấy phép hành nghề của spa được cung cấp
> - Quảng cáo sản phẩm hoặc dịch vụ có chứa thành phần nguy hiểm: Không có thông tin về thành phần của các sản phẩm hoặc dịch vụ được cung cấp
>
> GỢI Ý CHỈNH SỬA NỘI DUNG:
> - Thay đổi ngôn ngữ cường điệu thành ngôn ngữ thực tế hơn, chẳng hạn như "Dịch vụ lấy nhân mụn chuyên sâu giúp làm sạch sâu lỗ chân lông"
> - Loại bỏ các lời cam kết hoặc đảm bảo không thực tế
> - Cung cấp hình ảnh hoặc video trước và sau chân thực
> - Cung cấp thông tin về giấy phép hành nghề của spa
> - Cung cấp thông tin về thành phần của các sản phẩm hoặc dịch vụ được cung cấp

- Nếu xuất lỗi thì thử lại [1:56:54]. Kết quả extension không phải quyết định của Meta (mục 14).

**Bot đánh giá page, template và Zoom khác** [3:01:52–3:07:28]
- Theo giảng viên: làm bot để người tham gia vào nhận tài liệu, "một công đôi việc": test lại bot check đánh giá và thu đánh giá chất lượng buổi Zoom [3:02:57–3:04:13]. Quy trình: vào page → mục "Đánh giá" → để lại cảm nhận **kèm chọn "đề xuất"** ("không đề xuất là nó không gửi đâu") → gửi link đánh giá cho bot → giảng viên lưu danh sách và gửi hướng dẫn/template sau; bot mở đến "sáng ngày mới" rồi tắt [3:03:19–3:04:55]. Bot mới là bản mẫu để test [3:05:10].
- Luồng Smax trên màn hình [3:03:52–3:04:06]: block "Đề xuất page" — Text ("Đây là cổng nhận template của Zoom Content AI - Tăng hiệu quả của quảng cáo.") → User Input ("Bạn vui lòng gửi link đề xuất page ở chế độ công khai để nhận template tại đây nhé.", lưu `url_dexuat`) → Json API kiểm tra link → rẽ ba nhánh: "Không phải là liên kết" / "Link đề xuất không hợp lệ" (cả hai có nút "Thử lại") / "Link đề xuất hợp lệ" (Set Attribute `template_content_AI…`, rồi Text thông báo). Điều kiện rẽ nhánh chỉ thấy rút gọn (`status_url`) ⚠.
- **Zoom khác** [2:41:03–2:41:49; 3:06:03–3:06:46]: trang đăng ký "Lấy SĐT khách hàng mua hàng trên sàn TMĐT về Messenger và Zalo" (verbatim phần đọc rõ): "Đây KHÔNG phải KHÓA HỌC hay CHƯƠNG TRÌNH ĐÀO TẠO … buổi chia sẻ về 'Làm sao để kéo khách hàng đã mua hàng trên sàn TMĐT về Messenger để chăm sóc và upsale'"; "Thời gian — Zoom Online vào lúc **20h ngày 11/08/2024**. Dự kiến kéo dài 3 tiếng." (đây là ngày của buổi hôm sau, khác 10/08 của Zoom Content AI); chi phí: 30/07–09/08: 168.686 đ (chỉ Zoom) / 388.888 đ (Zoom + Template); 10/08–11/08: 368.686 đ / 888.888 đ; "KHÔNG HOÀN TIỀN DƯỚI MỌI HÌNH THỨC HOẶC TRƯỜNG HỢP NẾU XUẤT PHÁT TỪ PHÍA KHÁCH HÀNG". Theo giảng viên: buổi này "hoàn toàn khác" Zoom hôm nay, dùng AI đọc mã đơn từ sàn để mapping với hệ thống bán hàng, cấp API và cách làm; "cả 2 buổi nó đều nặng". Lời "chỉnh code lại xuống giá" [3:06:25–3:06:35]: không có bằng chứng trên màn hình về mức giảm thật.
- Lời kết [3:06:59–3:07:28]: "Hy vọng là nội dung mình chia sẻ giúp ích cho mọi người… ứng dụng tốt".

## 19. Nội dung xác nhận hoặc bổ sung từ màn hình

- Slide Lark Docs "Content AI" (cập nhật 10/8/2024): tất cả slide ở mục 2–8 chép nguyên văn; Lark Board vẽ sơ đồ Dataset (mục 16).
- Google Sheet "Content AI": tên tab, tiêu đề cột, dropdown màu, công thức VLOOKUP/COUNTIF — chỉ có trên màn hình (mục 9). Mục `Kịch bản sale` chỉ thấy tab ở [2:49:07].
- Smax: nhóm trigger/menu, kịch bản "Click-to-Messenger Ads", trigger Keyword/Mua hàng, bảng ánh xạ cột ↔ thuộc tính (mục 13), Marketplace "Meta CAPI by Smax" và trang Meta CAPI, trang cài đặt (mục 15), luồng "CONTENT AI" gồm các block Zoom, thanh toán, thiệp mời, nhóm Zalo, "Đề xuất page"… (mục 18).
- Meta Events Manager / Business Settings, Ads Manager, Meta Pixel Helper, Chrome Web Store (extension), blog và fanpage của giảng viên.
- Ảnh trang đăng ký Zoom khác (mục 18).
- **Không ghi lại** (có trên màn hình): API token Smax/mã truy cập Events Manager, ID dataset/pixel/page/ad account/post/ad, ID file Google Sheet, họ tên + Mess ID + nội dung chat của khách trong sheet, tên nhân viên trong ảnh bài đăng 2022, tên người đánh giá page, tên người tham gia Zoom và học viên được nhắc tên, tên khách/doanh nghiệp trong danh sách Smax, link bài Facebook và liên hệ hiển thị trong nội dung bài, thư mục Drive của người dùng.

## 20. Điểm đã xác minh / cần xem lại

**Đã xác minh với tài liệu chính thức:** `ad_id`/`post_id` từ quảng cáo Click-to-Messenger; `VLOOKUP`; dataset gom nhiều nguồn, mỗi page một dataset, dùng lại dataset; `business_messaging` và danh sách `action_source`; tối ưu lượt mua cho Messenger/WhatsApp (không Instagram); `event_time` ≤ 7 ngày (62 ngày `physical_store`); dedupe bằng `event_id`. Chi tiết và link: mục 14.

**Sai khác với tài liệu:** nguồn `business_messaging` "cần ID của app" [2:14:52–2:15:15] — tài liệu Meta không yêu cầu (mục 14).

**⚠ Cần xem lại / lưu ý:**
- **Ngày Zoom:** slide bìa ghi 20h ngày 10/08/2024; ngày 11/08 là của Zoom hôm sau (trang đăng ký khác, [3:06:26]); ASR [2:06:49] nói "ngày 11 tháng 8" — hiểu là buổi sau, [INFERENCE]; dataset trong Smax tạo 01:27 ngày 10/08/2024 [2:09:59].
- **Số liệu AI khác sheet:** `Tổng hợp vấn đề` ghi Giá bán 209, Cần tư vấn 112, Giảm giá 43, Bảo hành đổi trả 28, Phí vận chuyển 22, Thời gian vận chuyển 30, Size 7, So sánh 5 [52:45]; câu trả lời ChatGPT nêu Giá bán 311, Cần tư vấn 192 [1:00:35–1:01:22], bảng cuộn thấy Giảm giá ~56, Thời gian vận chuyển 38, Bảo hành đổi trả 38, Phí vận chuyển 31, Size 8, So sánh 6. Nguyên nhân chưa rõ (ChatGPT đếm khác sheet hoặc dữ liệu khác phiên bản, [INFERENCE]) → luôn kiểm tra chéo số liệu AI với hàm trong sheet.
- **Giá trị AOV trong Smax:** 300,000 VND (đối chiếu hai khung [2:27:37] và [2:28:57]); đây là cài đặt Meta Page Event đang tắt, chỉ để minh họa.
- **Tên công cụ:** Smax được xác nhận [2:09:28]; "Pancake" chỉ là suy luận từ ASR "podcast" [1:45:16; 51:32]; tên công cụ ASR "Kết mắt.ai" [2:23:43–2:23:47], "CoreJet" [55:45–55:47], "Minitest Fan" [1:24:35] không xác định được; "Dito" [01:42] không xác định.
- **ASR:** "Chrome/Charity" = ChatGPT; "tết/phép/pet/test" = page; "mét" = Mess/Meta; "con tên/con ghen" = content/Gemini; "SID/POD ID" = Ads ID/Post ID; "tem" = template; "Voight-Tex" = voice to text; "rebatting" = retargeting; "tựa app" = app; "data xét" = dataset; "quyên đây" [2:21:43], "Mét thôi nhé" [1:26:15] không rõ.
- **Số liệu giảng viên tự công bố, chưa có nguồn độc lập:** CTR 42%/30%, 95% vs 70–75% (bài 09 nói "~99%" cho AI và 70–80% cho keyword), 2.000–8.000 USD/tháng, ~25 USD/tháng, 5.000–6.000 dòng, "~90% đúng".
- **Hạn chế đã nêu trong bài:** keyword chỉ bắt một vấn đề mỗi câu, không có dữ liệu cũ, không có voice, phải điền tay định dạng + mô tả đính kèm; `Tổng đơn hàng = 0`/`#DIV/0!` trong demo là do chưa kéo đơn về.
- **Slide I:** "KHÔNG record, KHÔNG share record" — ghi chú này chỉ dùng nội bộ; không phát tán lại nội dung buổi Zoom.
- **Pháp lý:** dữ liệu cá nhân (họ tên, Mess ID, nội dung chat, giọng nói) khi đưa vào AI ngoài, ghi âm hoặc đẩy lên Meta cần cơ sở pháp lý/đồng ý theo Luật 91/2025/QH15 (hiệu lực 01/01/2026); bài giảng 2024 không đề cập.
