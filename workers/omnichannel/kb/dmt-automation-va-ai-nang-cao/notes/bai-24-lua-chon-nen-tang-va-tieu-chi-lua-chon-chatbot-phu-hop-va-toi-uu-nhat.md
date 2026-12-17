# Bài 24 — DMT: Lựa chọn nền tảng và tiêu chí lựa chọn chatbot phù hợp và tối ưu nhất

> Nguồn: `videos/Bài 24 DMT – Lựa chọn nền tảng và tiêu chí lựa chọn chatbot phù hợp và tối ưu nhất.mp4` (10:57). Transcript: `transcripts/bai-24.md`. Ảnh màn hình: `frames/bai-24/` (14 khung hình, toàn bộ là **sơ đồ tư duy khoá học** — nhánh "Tiêu chí lựa chọn nên tảng phù hợp và tối ưu nhất" được giảng viên gõ thêm theo lời giảng; không có demo giao diện nền tảng chatbot nào).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức (**Meta — Messenger Platform: Send Messages & Messenger Platform Policy**; **tài liệu/trang giá của từng nền tảng**: Smax (tailieu.smax.ai), Chatfuel), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ và ghi rõ là của giảng viên. Các nhận định "mạnh nhất Việt Nam", "ổn định hơn/kém hơn", "80–90% doanh nghiệp", "1–2% người Việt Nam" là **kinh nghiệm cá nhân của giảng viên**, không có chuẩn đối chiếu (mục 6). ManyChat: trang chính thức trả 403 trong phiên này nên **không đối chiếu được**.
> Liên quan: [Bài 23](bai-23-gioi-thieu-ve-chatbot-chatbot-dung-de-lam-gi-hieu-dung-ve-chatbot.md) (mục 1 của phần Chatbot cơ bản; khung 24h/Marketing Messages), [Bài 21](bai-21-cac-node-ve-ai-trong-n8n.md) (node AI trong n8n — "video trước" [10:30]), [STTTv4 Bài 05 — Chú ý quan trọng trước khi học](../../stttv4-automation-va-ai/notes/bai-05-chu-y-quan-trong-truoc-khi-hoc.md) (tiêu chí chọn công cụ chung), [STTTv4 Bài 06 — Giới thiệu chatbot automation](../../stttv4-automation-va-ai/notes/bai-06-gioi-thieu-ve-chatbot-automation-trong-stttv4.md) (demo Smax.Ai: tạo Business, thêm kênh), [STTTv4 Bài 34 — Get đơn hàng trên smax.app](../../stttv4-automation-va-ai/notes/bai-34-get-du-lieu-don-hang-tren-smax-app.md).

## 1. Tóm tắt

- Đây là mục (2) của phần **Chatbot cơ bản**: **tiêu chí lựa chọn nền tảng "phù hợp và tối ưu nhất"**. Giảng viên nói rõ đây là **tiêu chí và kinh nghiệm cá nhân** của người "làm bot khá lâu rồi", đã "dùng chán chê" nhiều công cụ chatbot trong nước và trên thế giới [00:03–01:24].
- Hai tiêu chí gốc (nhánh con trực tiếp của "Tiêu chí lựa chọn…"): **tính năng** và **chi phí** — nguyên tắc: *chi phí trên tính năng*, "tối thiểu chi phí, tối đa tính năng" [00:19–01:09] (frame 002).
- Nhánh **"Với mình"** (nhu cầu của giảng viên — người "hay vọc", cần nối nhiều hệ thống) gồm 5 ý: **Kết nối mở** (API gửi và nhận dữ liệu; bắn được dữ liệu vào bot), **Giá phải tốt**, **Tính năng cơ bản phải có**, **Tính năng mở rộng của bot**, **Đánh giá: nhu cầu khá cao và khó trong việc lựa chọn nền tảng chatbot** [01:30–04:14] (frame 003–008, 013).
- Lập luận: nhu cầu của giảng viên "cao và khó", ít người Việt Nam như vậy → nền tảng đáp ứng được ông thì sẽ phù hợp "khoảng 80–90% doanh nghiệp tại Việt Nam" [03:56–04:50].
- **Lựa chọn: `smax.ai`** (tiền thân **smaxbot**; "phát triển khá nhanh") làm nền tảng hướng dẫn trong khoá học; theo giảng viên đây là "con mạnh nhất ở Việt Nam" với nhu cầu "vọc vạch hardcore" của ông [04:59–05:29; 07:41–07:54] (frame 008–013).
- Giảng viên đưa link đăng ký (để dưới video), dùng được **tài khoản miễn phí**; nâng Pro/mua gói cước nhập mã **GDT** giảm **10%**; khẳng định không nhận tiền để quảng cáo công cụ [05:35–06:41] ⚠.
- **Đánh đổi** của Smax: phát triển nhanh → nhiều tính năng nhưng **tính ổn định không bằng** các nền tảng "mạnh trên thế giới" như **Chatfuel hay ManyChat** (ASR "Chatfield") [06:46–07:26] ⚠.
- Cuối bài phân biệt **chatbot thuần** (khoá học này dạy) với **chatbot AI** (khách nhắn → bot tự trả lời, tư vấn, lên đơn). Theo giảng viên chưa thấy bot nào làm được ổn với 100% khách Việt Nam; chatbot thuần vẫn **kết hợp được AI** (bằng workflow n8n học ở bài trước) và sẽ hướng dẫn ở các phần sau [07:58–10:37].

```mermaid
flowchart LR
  CB["Chatbot cơ bản"] -->|"mục 2"| TC["Tiêu chí lựa chọn nên tảng phù hợp và tối ưu nhất"]
  TC --> F1["tính năng"]
  TC --> F2["chi phí"]
  TC --> VM["Với mình"]
  TC --> HD["chatbot sẽ hướng dẫn trong khóa học"]
  VM --> K["Kết nối mở"]
  K --> K1["API (bot gửi và nhận dữ liệu)"]
  K --> K2["Bắn được dữ liệu vào bot"]
  VM --> G["Giá phải tốt"]
  VM --> CBn["Tính năng cơ bản phải có"]
  VM --> MR["Tính năng mở rộng của bot"]
  MR --> MR1["Mỗi 1 con bot sẽ có các tính năng mở rộng khác nhau"]
  VM --> DG["Đánh giá: nhu cầu của mình khá cao và khó trong việc lựa chọn nền tảng chatbot."]
  HD --> SM["smax.ai"]
  SM --> SM1["tiền thân: smaxbot"]
  SM --> SM2["phát triển khá nhanh"]
  HD --> CT["Chatbot thuần"]
```

## 2. Vị trí trong khoá học [00:03–00:19] (frame 001)

- Video mở thẳng vào nhánh **Tiêu chí lựa chọn nên tảng phù hợp và tối ưu nhất** (tên nhánh viết sai chính tả "nên tảng" trên sơ đồ, giữ nguyên) [00:03]. Frame 001 [00:24] vẫn là sơ đồ cũ của Bài 23: các nhánh *Giới thiệu về chatbot*, *Hiểu đúng về chatbot*, *Không chỉ sử dụng trên mỗi Facebook*, *Chatbot không dùng để gửi tin nhắn cho khách hàng cũ*, *Rủi ro về page: die page* (tô đỏ) vẫn hiện; nhánh "Các nội dung sẽ hướng dẫn về chatbot trong khóa học này (chỉ bàn về chatbot không bàn về chatpage)" nằm dưới.
- Theo giảng viên: đây là **tiêu chí của mình / kinh nghiệm cá nhân** — không phải chuẩn chung [00:10–00:22].

## 3. Các tiêu chí lựa chọn [00:19–04:50] (frame 002–008, 013)

**3.1. Tính năng** [00:19–00:40] (frame 002)
- Theo giảng viên: nền tảng nào có **tính năng nhiều, đa dạng và cần thiết** với nhu cầu của mình thì ưu tiên [00:27–00:40]. Nhánh trên sơ đồ: *tính năng*.

**3.2. Chi phí (trên tính năng)** [00:40–01:12] (frame 002)
- Theo giảng viên: chi phí là tiêu chí "khá Việt Nam", vì ông là người làm **thương mại** (toàn làm thương mại, không làm dịch vụ); nên khi chọn nền tảng đều ưu tiên **chi phí trên tính năng** — "làm sao để tối thiểu chi phí và đem lại tối đa tính năng" [00:42–01:09]. Nhánh: *chi phí*.

**3.3. Với mình (nhu cầu cụ thể của giảng viên)** [01:14–04:14] (frame 003–008)
- Bối cảnh: ông "hay vọc" và cần **kết nối rất nhiều thứ với nhau** [01:30–01:40]. Nhánh: **Với mình**.
- **(a) Kết nối mở** [01:42–02:54] (frame 003–004): nhánh *Kết nối mở* → *API (bot gửi và nhận dữ liệu)* và *Bắn được dữ liệu vào bot*.
  - API **gửi đi và nhận về** — "gửi và nhận dữ liệu"; bot gửi đi [01:50–02:10]; tiếp theo là **bắn được dữ liệu vào bot** [02:18–02:23].
  - Lý do: cần nối nhiều nền tảng để thành một **flow chạy**; ví dụ: khách đặt hàng trên web → khách thấy một tin nhắn gửi về **Messenger của page** → cần dữ liệu đi và đến → cần "kết nối mở" [02:33–02:54].
  - Theo giảng viên: "đầu tiên cứ có API là mình sướng rồi" [02:56–03:02].
- **(b) Giá phải tốt** [02:54–03:05] (frame 005): nhánh *Giá phải tốt*.
- **(c) Tính năng cơ bản phải có** [03:05–03:25] (frame 006): nhánh *Tính năng cơ bản phải có*. Giảng viên nêu ví dụ: **gửi ảnh, gửi "tích" (⚠ ASR; có thể "file"), gửi video, tạo workflow đơn giản** — "bắt buộc phải có" [03:07–03:25]. Các ví dụ này chỉ nói miệng, **không có trên sơ đồ**.
- **(d) Tính năng mở rộng của bot** [03:25–03:51] (frame 007): nhánh *Tính năng mở rộng của bot* → *Mỗi 1 con bot sẽ có các tính năng mở rộng khác nhau*. Theo giảng viên mỗi bot có tính năng mở rộng riêng; mình chọn cái nào phù hợp với mình [03:36–03:51].
- **(e) Đánh giá** [03:56–04:14] (frame 007–008): nhánh *Đánh giá: nhu cầu của mình khá cao và khó trong việc lựa chọn nền tảng chatbot.* — giảng viên tự đánh giá nhu cầu của mình "khá cao và khó".

**3.4. Suy ra mức phù hợp chung** [04:14–04:50]
- Theo giảng viên: nếu chọn được một nền tảng đáp ứng mức nhu cầu này, nó sẽ phù hợp **khoảng 80–90% nhu cầu** các bạn / các doanh nghiệp tại Việt Nam, vì ở Việt Nam "rất ít người" làm giống ông (cần nhiều thứ, kết nối nhiều, tính đặc thù cao) [04:14–04:50] ⚠ (nhận định chủ quan, không số liệu).

## 4. Nền tảng được chọn: smax.ai [04:53–07:58] (frame 008–013)

**4.1. Lựa chọn và lịch sử** [04:53–05:35]
- Theo giảng viên: với nhu cầu trên "mình sẽ chọn con bot là **Smax.ai**" (ASR "MxAI"); tiền thân là **smaxbot** (ASR "MxBot") [04:59–05:07].
- Nhánh trên sơ đồ (nguyên văn, frame 013 [10:40]): `chatbot sẽ hướng dẫn trong khóa học` → `smax.ai` (tô hồng) → `tiền thân: smaxbot`; `phát triển khá nhanh`; và nhánh thứ hai `Chatbot thuần`. Frame 008 [06:48] còn ghi `smaxbot` (đang gõ) — frame 009 [08:02] đã thành `smax.ai`.
- Giảng viên nhắc ông đã có **khoá chatbot cơ bản về Smaxbot** trước đây (năm 2023–2024 — ⚠ ASR "2024-2023"), khi đó "rất mạnh"; bản mới "vẫn mạnh hơn và nhiều tính năng hơn" nên sẽ hướng dẫn trên bản này [05:11–05:32].

**4.2. Đăng ký, miễn phí, mã giảm giá** [05:35–06:03]
- Link đăng ký để **trên video** (không hiện trong frame; không chép). Theo giảng viên: cứ đăng ký **tài khoản miễn phí** vì "nó cho phép dùng free" [05:46–05:50].
- Nếu cần nâng lên **bản Pro** hoặc **mua gói cước** → nhập mã **`GDT`** để **giảm 10%** [05:52–06:00]. Theo giảng viên ông "lấy của BNF Max" ⚠ (ASR; có thể "lấy của bên Smax" — không rõ) [06:01].

**4.3. "Lời cam đoan" về tính khách quan** [06:03–06:41]
- Theo giảng viên: giới thiệu công cụ vì **đáp ứng được nhu cầu** và ông **đang sử dụng thực tế rất nhiều**; các phần sau sẽ cho xem những flow ông đã build và dùng [06:05–06:18].
- Ông khẳng định "không bao giờ nhận tiền để PR cho một công cụ nào", chỉ giới thiệu cái hiệu quả, tự tin [06:20–06:41]. (Phát biểu của giảng viên, không kiểm chứng được; đồng thời ông có chia sẻ link đăng ký + mã giảm giá ở 4.2 — `[INFERENCE]` người học nên tự đánh giá.)

**4.4. Đánh đổi: phát triển nhanh vs ổn định** [06:43–07:31]
- Theo giảng viên: Smax "đang phát triển khá nhanh"; phát triển nhanh thì **đánh đổi** giữa tính ổn định của nền tảng và chức năng — tính năng mở ra rất nhiều nhưng **ổn định không thể bằng những con mạnh trên thế giới như Chatfuel hay ManyChat** (ASR "Chatfield") [06:46–07:25] (frame 009 "phát triển khá nhanh"). Dù vậy "mọi người cứ dùng" [07:26].

**4.5. Kết luận chọn** [07:28–07:58]
- Theo giảng viên: đánh giá con này ở Việt Nam là "khá hợp lý"; ông dùng khá nhiều, thấy **hiện tại là con mạnh nhất ở Việt Nam**, "với nhu cầu vọc vạch hardcore" thì "chưa thấy con nào ở Việt Nam hơn được con này" [07:35–07:58] ⚠ (nhận định cá nhân; ASR "S-Mark A2" = Smax.ai).
- **Không** so sánh cụ thể (trên màn hình/lời giảng) với các nền tảng Việt Nam khác như Botcake, Fchat, Pancake… — các nền tảng đó **không được nhắc** trong bài. Chỉ nhắc **Chatfuel và ManyChat** (như ví dụ nền tảng quốc tế ổn định hơn) [07:19–07:25].

## 5. Chatbot thuần vs chatbot AI [07:58–10:37] (frame 010–012)

- Giảng viên nhấn mạnh: "đây là **chatbot thuần**" — liên quan tới các công việc như đã nêu ở Bài 23 (nhánh *Chatbot thuần* trên sơ đồ, frame 010–013 [08:08–10:40]) [07:58–08:12].
- **Chatbot AI** (theo giảng viên): khách tự nhắn tin → bot **tự trả lời, tư vấn, tự lên đơn** [08:12–08:26]. Ông "hiện tại không tin là có con bot làm như thế với **100%** khách hàng"; AI có thể **hỗ trợ tư vấn tuỳ trường hợp** [08:28–08:41].
- Việc **lên đơn** hoặc việc khác bot AI cũng làm được, nhưng các bên chatbot AI đang **quay test bản MVP** — tức dữ liệu đầu vào nhập rất đơn giản, bot/AI đọc được và chủ động làm; còn **thực tế**: khách không điền đủ thông tin như mẫu yêu cầu (ví dụ yêu cầu họ tên thì chỉ nhập họ tên) [08:41–09:16].
- Tiếng Việt khó: ông nói "phong ba bão táp không bằng ngữ pháp Việt Nam" (câu đùa); ví dụ **size** — "biết size chính là lên size nào xuống…" [09:16–09:30] ⚠ (ASR rời rạc). Theo giảng viên: nếu dùng **tiếng Anh ở nước ngoài** thì bot làm được "tầm 80%", nhưng ở Việt Nam "cứ size một tí là đứt hết" [09:23–09:31].
- Nhiều bên quảng cáo chatbot tự chốt đơn, lên đơn cho quản lý bán hàng, nhưng ông **chưa thấy ai showcase thực tế**; bản thân ông cũng làm AI tư vấn khá lâu (có link dữ liệu) nhưng "chưa được như ý"; ước tính chỉ "khoảng 1–2% người Việt Nam" làm được việc đó ⚠ (ASR + nhận định chủ quan) [09:31–10:15].
- Kết: khoá này hướng dẫn **chatbot thuần**, **không phải chatbot AI**; tuy vậy chatbot thuần **kết hợp được** với phần AI (workflow ở "video trước", ASR "thằng bên trên này" `[INFERENCE]` = n8n node AI, xem [Bài 21](bai-21-cac-node-ve-ai-trong-n8n.md)) để có tính năng AI; ông sẽ hướng dẫn ở các phần bên dưới [10:15–10:37].

## 6. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Tiêu chí "kết nối mở: API bot **gửi đi** và **nhận về**; bắn dữ liệu vào bot" [01:42–02:54] | **Smax** (tailieu.smax.ai): trigger **Bot API** — hệ thống ngoài (website, form, CRM, phần mềm bán hàng) gọi API để **chatbot chủ động nhắn tin** cho khách (cần API URL + token + body có `pid`, `page_pid`); thẻ **JsonAPI** — gọi ra API ngoài (GET/POST/PUT/DELETE, content-type `multipart/form-data` hoặc `json`) và lưu response vào thuộc tính. Trang **API** chung (`module-cai-dat/tich-hop/api`) ghi **"Tài liệu đang được cập nhật"**. **Meta**: Send API gửi tin; webhook nhận sự kiện (trang Send Messages) | **Khớp**: Smax có cả 2 chiều (nhận qua Bot API trigger, gửi/gọi ra qua JsonAPI). Lưu ý: tài liệu API chung của Smax chưa có nội dung — dựa vào trang trigger/thẻ. Chatfuel cũng có **Chatfuel API** + Zapier + Google Sheets (trang giá) |
| Bot API "chủ động nhắn tin, **không cần khách nhắn trước**" (Smax docs) liên hệ ví dụ "đặt hàng trên web → tin về Messenger" [02:37–02:49] | **Meta — Send Messages**: cuộc hội thoại phải do người dùng khởi tạo; standard messaging window thường **24 giờ** (tới **7 ngày** sau Click-to-Messenger/Click-to-Direct); ngoài cửa sổ cần Message Tags/One-Time Notification/Marketing/Utility Messages… (xem [Bài 23](bai-23-gioi-thieu-ve-chatbot-chatbot-dung-de-lam-gi-hieu-dung-ve-chatbot.md) mục 7) | **Cần lưu ý** `[INFERENCE]`: bot có API "bắn dữ liệu → gửi tin" không miễn trừ quy tắc cửa sổ 24h của Meta; giảng viên không nói rõ điều kiện trong bài này |
| "Giá phải tốt", "chi phí trên tính năng" [00:40–01:09; 02:54–03:05] | **Smax** (`goi-cuoc`): gói cước tính theo **Channels/Pages, Members, Customers, Sendcards** (+ thời gian dùng); vượt giới hạn **Customers/Sendcards thì chatbot dừng**, module khác vẫn chạy; Sendcards reset hàng tháng, Customers không reset, không xoá được; mỗi **thẻ** gửi đi tính 1 sendcard. **Chatfuel** (trang giá): **Business US$18/tháng** (trả theo năm, US$216/năm; kèm **US$20 AI credits/tháng**), **Agency S US$90/tháng** (3 công ty); phí WhatsApp của Meta tính riêng. Trang giá Smax (`smax.ai/pricing`) trả 200 nhưng là SPA, **không đọc được số liệu**; ManyChat trả 403 | **Bổ sung**: "chi phí" thực tế phụ thuộc cách mỗi nền tảng tính phí (Smax: Customers + Sendcards; Chatfuel: gói + credits) — khi so sánh cần quy đổi theo số khách/số tin thực tế `[INFERENCE]`. Con số cụ thể của Smax không đối chiếu được |
| "Cho phép dùng free"; mã `GDT` giảm 10% [05:46–06:01] | Tài liệu Smax không mô tả gói miễn phí hay mã giảm giá (trang `goi-cuoc` chỉ nêu thông số và cách nâng cấp). Trang giá Smax không đọc được. Chatfuel: "mọi gói đều có free trial" | **Chưa xác minh được** chính sách free/giảm 10%; kiểm tra trực tiếp khi đăng ký |
| "Tính năng cơ bản: gửi ảnh, video, workflow đơn giản" [03:07–03:25] | **Smax** (`goi-cuoc`, ví dụ sendcard): có thẻ **Messenger Text** và **Messenger Image**; (trigger/thẻ khác nêu ở các trang trên) | **Khớp một phần**: có Text/Image; **video/file** không được tài liệu đã đọc nêu cụ thể (⚠) |
| Smax kết nối nhiều nền tảng (ngầm hiểu từ "kết nối rất nhiều nền tảng" [02:33–02:49]) | **Smax** (`goi-cuoc`): ví dụ kênh gồm **fanpage Facebook, Zalo OA, Zalo cá nhân, TikTok Shop**; Bot API chọn kênh gửi (Messenger, Website, Zalo…) | **Khớp/bổ sung** (giảng viên không liệt kê kênh trong bài này; xem [STTTv4 Bài 06](../../stttv4-automation-va-ai/notes/bai-06-gioi-thieu-ve-chatbot-automation-trong-stttv4.md)). Zalo cá nhân: chính sách Zalo không đối chiếu được ở đây |
| "Smax phát triển nhanh → ổn định không bằng Chatfuel/ManyChat" [06:46–07:25] | **Chatfuel** (trang giá): "Official Meta Partner", "WhatsApp Business Solution Provider", "150,000+ businesses", tập trung WhatsApp/Instagram/Facebook. **ManyChat**: không đọc được | **Chưa xác minh được**: không có số liệu uptime/SLA nào trong tài liệu. Chatfuel là Meta Partner chính thức nhưng điều đó **không** chứng minh "ổn định hơn". Nhận định thuộc kinh nghiệm giảng viên ⚠ |
| "Smax là con mạnh nhất Việt Nam"; "phù hợp 80–90% doanh nghiệp Việt Nam"; "1–2% người Việt Nam làm được" [04:14–04:50; 07:41–07:58; 09:49–10:15] | — | ⚠ **Chưa xác minh**: nhận định chủ quan, không tiêu chí/số liệu độc lập. Botcake, Fchat, Pancake… không được so sánh trong bài |
| Chatbot AI (tự tư vấn, lên đơn) "chưa làm được với 100% khách" [08:28–10:15] | **Meta — Messenger Platform Policy**: khi luật yêu cầu, trải nghiệm chat tự động phải **thông báo đang tương tác với dịch vụ tự động** (khuyến nghị làm cả khi không bắt buộc); không đánh giá năng lực AI | **Không đối chiếu được phần năng lực** (kinh nghiệm giảng viên). **Bổ sung**: nếu triển khai chatbot/AI, nên có câu thông báo bot theo policy |

Nguồn: [Smax — Bot API (trigger Facebook)](https://tailieu.smax.ai/bot-auto/trigger/facebook/bot-api) (200, đọc bản `.md`); [Smax — JsonAPI](https://tailieu.smax.ai/bot-auto/the-chuc-nang/the-nang-cao/jsonapi) (200, `.md`); [Smax — API (đang cập nhật)](https://tailieu.smax.ai/module-cai-dat/tich-hop/api) (200); [Smax — Hướng dẫn đăng kí gói cước](https://tailieu.smax.ai/goi-cuoc/goi-cuoc) (200, `.md`); [Smax — Gói cước](https://tailieu.smax.ai/module-cai-dat/goi-cuoc) (200, `.md`); [Smax — trang giá](https://smax.ai/pricing) (200, SPA không nạp nội dung); [Chatfuel — Pricing](https://chatfuel.com/pricing) (200, `.md`); [Meta — Messenger Platform: Send Messages](https://developers.facebook.com/documentation/business-messaging/messenger-platform/send-messages) (200, `.md`); [Meta — Messenger Platform Policy](https://developers.facebook.com/documentation/business-messaging/messenger-platform/policy) (200, `.md`).

## 7. Nội dung xác nhận hoặc bổ sung từ màn hình

- **Cả 14 frame là sơ đồ tư duy** (công cụ vẽ sơ đồ trong trình duyệt); giảng viên gõ nhánh theo lời giảng. Không có trang đăng ký Smax, giao diện Smax, trang giá hay danh sách so sánh nền tảng trên màn hình dù lời giảng nói "link đăng ký để trên video" [05:35].
- **Nguyên văn nhánh** (frame 013 [10:40], đọc rõ): `Tiêu chí lựa chọn nên tảng phù hợp và tối ưu nhất` → `tính năng`; `chi phí`; `Với mình` (→ `Kết nối mở` → `API (bot gửi và nhận dữ liệu)`, `Bắn được dữ liệu vào bot`; `Giá phải tốt`; `Tính năng cơ bản phải có`; `Tính năng mở rộng của bot` → `Mỗi 1 con bot sẽ có các tính năng mở rộng khác nhau`; `Đánh giá: nhu cầu của mình khá cao và khó trong việc lựa chọn nền tảng chatbot.`); `chatbot sẽ hướng dẫn trong khóa học` → `smax.ai` (→ `tiền thân: smaxbot`, `phát triển khá nhanh`), `Chatbot thuần`.
- Nhánh `chatbot sẽ hướng dẫn trong khóa học` thực chất là nhánh "Các nội dung sẽ hướng dẫn…" cũ, **đã được đổi tên và đưa lên làm nhánh con của "Tiêu chí…"** (so frame 001 và frame 002 [01:38]: nhánh con thứ ba của "Tiêu chí…" mang tên `chatbot sẽ hướng dẫn trong khóa học`).
- **Thứ tự gõ** (đối chiếu frame): `tính năng`/`chi phí` xuất hiện từ [01:38]; `API (gửi và nhận dữ liệu)` đang gõ ở [02:06]; `Bắn được dữ liệu vào bot` ở [02:56]; `Giá phải tốt` ở [03:04]; `Tính năng cơ bản phải có` đang gõ ở [03:28]; `Tính năng mở rộng của bot` + `Mỗi 1 con bot…` ở [03:58]; `Đánh giá…` và `smaxbot` ở [06:48]; `smax.ai` + `tiền thân` + `phát triển khá nhanh` ở [08:02]; `Chatbot thuần` đang gõ ở [08:08–10:26].
- **Chỉ có trên sơ đồ, không nói miệng:** nhãn `API (bot gửi và nhận dữ liệu)` (lời giảng nói "API gửi đi và nhận về"); `Tính năng cơ bản phải có` không liệt kê ảnh/video/workflow trên sơ đồ.
- **Frame 014 [10:56]**: sơ đồ thu nhỏ toàn cảnh, nút phát video ở giữa.
- **Không chép:** thông báo ứng dụng/tin nhắn nhóm ở góc dưới phải (frame 011 [10:18], có tên kênh/nội dung tin riêng) và link đăng ký Smax (chỉ nói miệng, không hiện). Không có token/email/số điện thoại/ID nào trên các frame đã xem. Mã giảm giá `GDT` là mã công khai giảng viên đọc trong video nên được ghi lại.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 8. Điểm đã xác minh / cần xem lại

- ASR: "MxAI/MxE/S-Mark A2" = **Smax.ai**; "MxBot" = **smaxbot**; "Chatfield" = **Chatfuel**; "ManyChat được" = ManyChat; "JetBot/bot" = chatbot; "gục follow/con lâu" = flow; "tết" = page; "mét" = Messenger; "tài/tảng" = nền tảng; "quay cước" = gói cước; "BNF Max" ⚠ không rõ [06:01]; "chạm cáo" [09:34] ⚠ (có thể "quảng cáo").
- ⚠ [03:07] "gửi tích" — có thể "gửi file"; chỉ nói miệng.
- ⚠ [05:20–05:24] "năm 2023… à 2024-2023" — không rõ khoá Smaxbot cũ thuộc năm nào.
- ⚠ [06:01] nguồn của mã giảm giá 10% ("lấy của BNF Max") không rõ; chính sách free và mã `GDT` **chưa xác minh** (mục 6).
- ⚠ [06:20–06:41] giảng viên nói không nhận tiền quảng cáo nhưng cung cấp link đăng ký + mã giảm giá; không có tài liệu để kiểm chứng quan hệ thương mại (nếu có).
- ⚠ [09:16–09:31] đoạn ví dụ "size" bị ASR cắt rời; ý chính: tiếng Việt/dữ liệu khách nhập không chuẩn làm bot AI tự chốt đơn kém.
- ⚠ [10:21–10:30] "kết hợp với cái thằng bên trên này… hướng dẫn ở video trước" — chỉ giả định là n8n node AI (Bài 21) `[INFERENCE]`.
- ⚠ **Không đối chiếu được**: ManyChat (403), số liệu giá Smax (SPA), độ ổn định nền tảng, "mạnh nhất Việt Nam", 80–90%, 1–2% — đều là nhận định giảng viên.
- ⚠ Bài **không so sánh** Botcake, Fchat, Pancake hay nền tảng nội địa khác; muốn chọn theo tiêu chí của bài, người học phải tự chấm các nền tảng đó theo 5 ý "Với mình" (kết nối mở/API hai chiều, giá, tính năng cơ bản, mở rộng, nhu cầu) `[INFERENCE]`.
- ⚠ Smax docs (Bot API trigger) mô tả bot "chủ động nhắn tin, không cần khách nhắn trước": áp dụng phải tuân quy tắc cửa sổ 24h/Message Tags của Meta (Bài 23) — **cần kiểm tra khi thực hành**.
- Bài chỉ nêu **tiêu chí và lựa chọn**; thao tác cấu hình chatbot là mục (3) của phần Chatbot cơ bản (các bài sau).
