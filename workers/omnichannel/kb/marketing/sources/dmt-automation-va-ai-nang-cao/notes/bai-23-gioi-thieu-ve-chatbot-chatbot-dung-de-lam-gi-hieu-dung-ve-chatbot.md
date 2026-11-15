# Bài 23 — DMT: Giới thiệu về Chatbot – Chatbot dùng để làm gì, hiểu đúng về chatbot

> Nguồn: `videos/Bài 23 DMT – Giới thiệu về Chatbot – Chatbot dùng để làm gì, hiểu đúng về chatbot.mp4` (11:58). Transcript: `transcripts/bai-23.md`. Ảnh màn hình: `frames/bai-23/` (34 khung hình, toàn bộ là **sơ đồ tư duy khoá học** đang được giảng viên gõ thêm nhánh theo lời giảng; không có demo nền tảng chatbot nào).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức (**Meta — Messenger Platform: Send Messages & Messenger Platform Policy**), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên. Phần **Zalo OA / Zalo cá nhân**, **tool gửi tin ngoài API chính thống** và **funnel ở Việt Nam** không đối chiếu được trong bài này (mục 7).
> Liên quan: [Bài 21](bai-21-cac-node-ve-ai-trong-n8n.md) (node AI trong n8n; Bài 22 không có ghi chú — video bị lược), [Bài 16](bai-16-mindset-toi-uu-workflow.md) (mindset workflow), [STTTv4 Bài 06 — Giới thiệu chatbot automation](../../stttv4-automation-va-ai/notes/bai-06-gioi-thieu-ve-chatbot-automation-trong-stttv4.md) (chatbot theo khoá cũ).

## 1. Tóm tắt

- Mở phần **Chatbot cơ bản** gồm **3 mục chính** (theo giảng viên): (1) giới thiệu chatbot, (2) tiêu chí lựa chọn chatbot "phù hợp và tối ưu nhất", (3) hướng dẫn dùng những thao tác cơ bản trong chatbot [00:03–00:28]. Bài này chỉ làm mục (1), gồm **2 câu hỏi**: *Chatbot dùng để làm gì* và *Hiểu đúng về chatbot* [00:28–00:46] (frame 001).
- Lý do phải "hiểu đúng": giảng viên nói làm chatbot đã lâu, thị trường Việt Nam "hiểu sai về chatbot rất nhiều, cực kỳ nhiều" [00:46–01:14].
- **Chatbot dùng để làm gì** — 5 nhóm trên sơ đồ: *Hỗ trợ khách hàng 24/24*; *Tự động hóa về marketing và bán hàng*; *Chăm sóc sau bán hàng*; *Giữ chân/mối quan hệ với kh*; *Kết hợp với các hệ thống bên ngoài* [01:14–05:52] (frame 017).
- Theo giảng viên, nhu cầu cơ bản của người dùng Việt Nam thường chỉ ở nhóm trên cùng (trả lời khách, cung cấp thông tin); phần bên dưới (CRM, thanh toán, API…) chỉ khoảng "10–20 người" ứng dụng được [05:52–06:14] ⚠ (ASR nói "100 người, 10 người, 20 người").
- **Không chỉ Facebook**: dùng được trên Zalo OA, Zalo cá nhân, IG [06:23–07:11] (frame 020–021).
- **Hiểu sai lớn nhất (theo giảng viên):** "chatbot không dùng để gửi tin nhắn cho khách hàng cũ" [07:21–08:09] (frame 022–023). Chatbot chỉ gửi được: tin nhắn trong vòng 24h; người đăng ký nhận tin Marketing Messenger; và **sau 24h** chỉ cập nhật đơn hàng, cập nhật thanh toán [08:12–09:18] (frame 024–028).
- Muốn nhắn khách cũ lâu ngày → phải dùng **tool (không phải chatbot)**: không dùng API chính thống của Meta, **rủi ro về page: die page** [09:23–10:30] (frame 029–030). Ai quảng cáo "chatbot gửi được khách cũ" thì theo giảng viên là nói sai ("vào mồm nó luôn") [09:44–09:57].
- Lời khuyên quản lý: dùng đúng thuật ngữ khi giao việc cho nhân sự ("tìm bot gửi khách cũ" sai mục đích, "tìm tool" mới đúng); dùng tool luôn có rủi ro, không ai cam đoan 100% [10:35–11:29].
- Đối chiếu tài liệu Meta (mục 7): khung 24h, "tối đa 7 ngày" với Click-to-Messenger, và việc **Message Tags không dùng cho khuyến mãi** khớp ý chính; nhưng nhóm "cập nhật đơn hàng / thanh toán sau 24h" theo docs hiện tại đã **không còn dùng được qua tag** (từ 27/04/2026), và danh sách "chỉ gửi được" của giảng viên **thiếu** vài kênh chính thức khác.

```mermaid
flowchart LR
  R["Digital Marketing Technical"] -->|"nhánh"| CB["Chatbot cơ bản"]
  CB -->|"mục 1"| GT["Giới thiệu về chatbot"]
  CB -->|"mục 2"| TC["Tiêu chí lựa chọn nên tảng phù hợp và tối ưu nhất"]
  CB -->|"mục 3"| ND["Các nội dung sẽ hướng dẫn về chatbot trong khóa học này"]
  GT -->|"câu hỏi 1"| LG["Chatbot dùng để làm gì"]
  GT -->|"câu hỏi 2"| HD["Hiểu đúng về chatbot"]
  LG --> A1["Hỗ trợ khách hàng 24/24"]
  LG --> A2["Tự động hóa về marketing và bán hàng"]
  LG --> A3["Chăm sóc sau bán hàng"]
  LG --> A4["Giữ chân/mối quan hệ với kh"]
  LG --> A5["Kết hợp với các hệ thống bên ngoài"]
  HD --> B1["Không chỉ sử dụng trên mỗi Facebook"]
  HD --> B2["Chatbot không dùng để gửi tin nhắn cho khách hàng cũ"]
  B1 -->|"Có thể sử dụng"| Z["Zalo OA / Zalo cá nhân / IG"]
  B2 -->|"Chỉ gửi được"| C1["Tin nhắn trong vòng 24h / Đăng ký nhận tin nhắn Marketing Messenger / Gửi sau 24 (Cập nhật đơn hàng, Cập nhật thanh toán)"]
  B2 -->|"Nếu muốn gửi tin nhắn đến khách hàng cũ từ lâu thì dùng"| T["Tools (Không dùng API chính thống của meta; Rủi ro về page: die page)"]
```

## 2. Vị trí trong khoá học [00:03–00:46] (frame 001)

- Sơ đồ tư duy gốc **Digital Marketing Technical**; nhánh đang học **Chatbot cơ bản** (tô vàng) gồm: **Giới thiệu về chatbot**, **Tiêu chí lựa chọn nên tảng phù hợp và tối ưu nhất**, **Các nội dung sẽ hướng dẫn về chatbot trong khóa học này (chỉ bàn về chatbot không bàn về chatpage)** [00:03–00:34].
- Các nhánh cùng cấp còn lại (nguyên văn): *Automation nocode/lowcode cơ bản*; *Chatbot và automation nâng cao (ứng dụng thực tế)*; *Dataset Meta áp dụng Automation Nocode*; *AI và AI Automation*; *Tự động tìm insight trong đoạn hội thoại với khách hàng áp dụng Automation Nocode áp dụng AI*; *Nội dung đã có sẵn* (frame 001).
- Theo giảng viên, mục "Chatbot cơ bản" có 3 mục chính: giới thiệu; tiêu chí lựa chọn để "phù hợp và tối ưu nhất với nhu cầu"; hướng dẫn thao tác cơ bản [00:08–00:28].

## 3. Chatbot dùng để làm gì [01:14–05:52]

Giảng viên vừa nói vừa gõ từng nhánh trên sơ đồ (frame 002–016). Nguyên văn các nhánh con ở frame 017 [06:10]:

**3.1. Hỗ trợ khách hàng 24/24** [01:25–01:58] (frame 002–004)
- Theo giảng viên: chatbot hỗ trợ khách 24/24 vì thường trả lời các câu hỏi về sản phẩm đã thiết lập sẵn [01:25–01:43].
- Nhánh con: *Trả lời các câu hỏi về sản phẩm được thiết lập sẵn*; *Khiếu nại, thu thập thông tin* [01:43–01:56].

**3.2. Tự động hóa về marketing và bán hàng** [02:00–03:08] (frame 005–008)
- Nhánh con (nguyên văn): *gửi tin nhắn cho khách hàng quan tâm về sản phẩm*; *CTKM, Giảm giá*; *Thu thập thông tin khách hàng cần chăm sóc*; *Funnel -> mua hàng* [02:11–03:08].
- Giảng viên diễn giải: CTKM = chạy chương trình khuyến mãi, giảm giá, ưu đãi đặc biệt [02:19–02:30]; thu thập thông tin khách cần chăm sóc [02:31–02:38].
- **Funnel**: nếu "trình cao một tí" có thể setup **sales funnel** dẫn dắt khách đến hành vi mua; theo giảng viên "cơ bản ở Việt Nam ít khi dùng cái này", vì hiểu sai về chatbot rất nhiều [02:42–03:08].

**3.3. Chăm sóc sau bán hàng** [03:10–04:08] (frame 009–011)
- Nhánh con: *Gửi tin nhắn hdsd* (hướng dẫn sử dụng); *Nhắc bảo trì, bảo dưỡng*; *Upsale/cross sell* → *Kh mua áo -> mua quần* [03:10–04:05].
- Ví dụ của giảng viên: khách mua áo → gợi ý mua thêm quần là upsell/cross-sell; ông nhận xét đây là ứng dụng "khá hay" [03:38–04:05]. Câu sau đó ("trước khi làm phải xác mừng khách hàng cơ") ⚠ ASR hỏng, nghĩa không rõ — có thể là lưu ý phải xác nhận/được phép trước khi gửi `[INFERENCE]` [04:05–04:13].
- Giảng viên nói đoạn này "khá là cao… khá là nhiều" ⚠ (ý: nhóm ứng dụng này phổ biến/giá trị) [03:38].

**3.4. Giữ chân / mối quan hệ với khách hàng** [04:10–04:46] (frame 012–013)
- Nhánh con: *minigame*; *cung cấp thông tin sản phẩm* → *kh đăng ký nhận thông tin* [04:13–04:46].
- Theo giảng viên: làm minigame hoặc cung cấp thông tin sản phẩm, đưa vào luồng khách **đăng ký nhận thông tin** [04:13–04:40].

**3.5. Kết hợp với các hệ thống bên ngoài** ("pro hơn") [04:40–05:52] (frame 014–016)
- Nhánh con (nguyên văn): *CRM/QLBH -> truy xuất thông tin sản phẩm, đơn hàng -> phản hồi khách hàng*; *Tích hợp thanh toán online* → *QR code*; *Kết hợp với API để mở rộng các vấn đề cần xử lý* [04:53–05:52].
- Frame 016 [05:58] hiển thị OCR là "Kết hợp vdivowsPI…"; frame 033 [11:40] rõ chữ: `Kết hợp với API để mở rộng các vấn đề cần xử lý`.
- Theo giảng viên: có thể kết hợp CRM hoặc phần mềm quản lý bán hàng để chatbot truy xuất sản phẩm/đơn hàng rồi phản hồi khách; tích hợp thanh toán online (ví dụ QR code); kết hợp API để mở rộng [04:53–05:52].

**3.6. Nhận định về mức phổ biến** [05:52–06:14]
- Theo giảng viên: nhu cầu cơ bản tại Việt Nam thường chỉ là **trả lời khách hàng / cung cấp thông tin** (phần trên của sơ đồ); các phần bên dưới "khoảng 10–20 người" mới ứng dụng được ⚠ [05:52–06:14].

## 4. Hiểu đúng về chatbot (1): không chỉ trên Facebook [06:14–07:14] (frame 017–021)

- Giảng viên chiếu "một số chatbot trên Facebook" rồi nhấn mạnh: chatbot **không chỉ dùng trên Facebook** [06:14–06:58].
- Nhánh trên sơ đồ (nguyên văn): **Không chỉ sử dụng trên mỗi Facebook** → **Có thể sử dụng** → *Zalo OA*; *Zalo cá nhân*; *IG* [06:44–07:14] (frame 019–021). Thứ tự gõ: Zalo → Zalo OA, Zalo cá nhân → IG ở [07:14].
- Theo giảng viên "Zaloa, Zaloa cá nhân, Insta, rất nhiều bên khác" (ASR "Zaloa" = Zalo OA) [06:38]; khi nói chatbot sẽ **mở rộng** sang việc chatbot làm được trên nền tảng nào và **nền tảng nào kết nối được với nhau**, "khá quan trọng" [07:02–07:14].

## 5. Hiểu đúng về chatbot (2): chatbot không dùng để gửi tin cho khách hàng cũ [07:14–09:18] (frame 022–028)

- Nhánh (nguyên văn, tô đỏ): **Chatbot không dùng để gửi tin nhắn cho khách hàng cũ** [07:21–07:40] (frame 022).
- Lý do (theo giảng viên): thị trường Việt Nam từng có nhiều bên "đảo chatbot" (ASR ⚠ — ý "đảo/ bán chatbot") giáo dục khách sai lầm rằng "dùng chatbot của tôi, nó gửi được tin nhắn tới **tất cả khách hàng cũ**"; đó là "educate sai lầm" mang tính "chuột giật" — chỉ cần khách mua gói cước là thu tiền; thực tế không như vậy [07:35–08:05].
- Chatbot dùng để làm các việc trên sơ đồ (nhóm ở mục 3), tự động gửi bán hàng; "may ra" nếu **broadcast** thì chỉ gửi được các trường hợp sau [08:03–08:22]:
  - **Chỉ gửi được** → *Tin nhắn trong vòng 24h* [08:22–08:28] (frame 024);
  - → *Đăng ký nhận tin nhắn Marketing Messenger* [08:28–08:52] (frame 025). Giảng viên nói "marketing message… khách hàng đăng ký nhận tin nhắn marketing message" [08:39–08:51];
  - → *Gửi sau 24* với: *Cập nhật đơn hàng*; *Cập nhật thanh toán* [08:55–09:18] (frame 026–027). Giảng viên: gửi sau 24h với các trường hợp cập nhật đơn hàng, cập nhật thanh toán; "có những nền tảng cao hơn nên nó gửi những cái khác"; "thông thường là từ 24h cho vào 24h thôi" ⚠ [09:01–09:18].

## 6. Hiểu đúng về chatbot (3): muốn nhắn khách cũ lâu ngày thì dùng tool [09:18–11:58] (frame 028–034)

- Nhánh (nguyên văn, tô đỏ): **Nếu muốn gửi tin nhắn đến khách hàng cũ từ lâu thì dùng** → **Tools** → *Không dùng API chính thống của meta*; *Rủi ro về page: die page* [09:21–10:30] (frame 028–032).
- Theo giảng viên: đây là **tool, không phải chatbot**; ai nói "đây là con chatbot gửi được tin cho khách cũ" thì "trên đời chả có kiểu nào như thế"; nó chỉ là công cụ, **không chạy dựa trên API chính thống của Meta**, còn các chức năng trên sơ đồ phía trên **dùng API chính thống của Meta nên an toàn hơn**; tool thì "rõ ràng là có rủi ro về page, ví dụ die page" [09:38–10:29].
- Hệ quả quản lý (theo giảng viên): nếu sếp giao nhân sự "tìm con bot gửi tin khách cũ" thì nhân sự truyền đạt sai ý, chatbot không làm được; nếu nói "tìm cho anh cái **tool** để gửi" thì nhân sự hiểu đúng mục đích. "Khi bạn dùng từ sai, lập tức nó sẽ tìm ra sai mục đích" [10:32–11:13].
- Cảnh báo: khi gửi qua tool "luôn có rủi ro về die page"; không bên nào đảm bảo 100%; "trên đời chẳng có gì 100% cả, nhất là dùng với cái không chính thống" [11:13–11:25].
- Kết: hy vọng người học hiểu **chatbot thực tế dùng để làm gì** [11:29–11:40]. Video kết thúc ở sơ đồ toàn cảnh (frame 034 [11:56], có nút phát giữa màn hình) — nội dung mục 2 "Tiêu chí lựa chọn" và mục 3 chưa được học trong bài này.

## 7. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| "Tin nhắn trong vòng 24h" là trường hợp chatbot gửi được [08:22–08:28] | Meta — *Send Messages*: cuộc hội thoại phải do **người dùng khởi tạo**; **standard messaging window** "đối với đa số hành động của người dùng kéo dài **24 giờ**"; tin trong cửa sổ này **có thể chứa nội dung quảng cáo** | **Khớp.** Bổ sung: khi người dùng nhắn tin đầu tiên sau khi bấm quảng cáo **Click-to-Messenger / Click-to-Direct**, cửa sổ có thể kéo dài **tới 7 ngày** (giảng viên không nêu). Cửa sổ mở bởi nhiều hành động khác (nhắn Page, bấm CTA Get Started, bình luận…, theo trang docs) |
| "Đăng ký nhận tin nhắn Marketing Messenger" [08:28–08:52] | Meta — *Send Messages → Marketing messages*: cho phép **xin phép** người dùng nhận nhiều tin marketing **sau khi hết standard messaging window**; nếu họ đồng ý thì gửi được tin quảng bá tự động, định kỳ về sale/sản phẩm mới | **Khớp ý chính** (opt-in). Tên chính thức là **Marketing Messages** (giảng viên/ màn hình ghi "Marketing Messenger" — ASR/viết tắt, ⚠). Không đối chiếu được điều kiện chi tiết/phí vì trang riêng không đọc được trong phiên này |
| "Gửi sau 24h: cập nhật đơn hàng, cập nhật thanh toán" [08:55–09:18] | Meta — *Send Messages → Message tags*: tag dùng gửi **ngoài** cửa sổ 24h cho cập nhật cá nhân (giao hàng, đặt chỗ, tài khoản); **cảnh báo: từ 27/04/2026 mọi API request có tag `CONFIRMED_EVENT_UPDATE`, `ACCOUNT_UPDATE`, `POST_PURCHASE_UPDATE` trả lỗi code 100**; còn tag **Human Agent** (nhân viên trả lời thủ công trong 7 ngày). Thay thế cho thông báo giao dịch: **Utility Messages** (template duyệt trước: đơn hàng, cập nhật tài khoản, lịch hẹn) | **Một phần khớp, phần còn lại lỗi thời** `[INFERENCE]`: hạng mục "cập nhật đơn hàng/thanh toán" tương ứng nhóm tag cũ (đã bị chặn theo docs hiện tại) và nay chuyển sang **Utility Messages**. Giảng viên cũng nói "có những nền tảng cao hơn nên gửi những cái khác" [09:12] — tương ứng các loại tin khác (xem dòng dưới) |
| "Chatbot **chỉ** gửi được 3 nhóm trên" [08:22–09:18] | Meta — *Send Messages*: ngoài trên còn **One-Time Notifications** (xin phép 1 tin follow-up sau cửa sổ), **Sponsored Messages** (tin quảng cáo/phi quảng cáo sau khi hết cửa sổ, tới người từng nhắn Page), **Private Replies** (trả lời bình luận), **Utility Messages**, **News Messaging** (nhà xuất bản đã đăng ký) | **Giảng viên nói thiếu** (danh sách "chỉ gửi được" không đầy đủ). Tuy nhiên kết luận gốc — **không có đường "chatbot" chính thống để nhắn hàng loạt khách đã lâu không tương tác nếu họ chưa opt-in / chưa nằm trong cửa sổ** — **khớp** với nguyên tắc "conversation must be initiated by the person" |
| "Message tag không dùng để khuyến mãi" — ngầm hiểu từ việc chỉ gửi cập nhật đơn/thanh toán sau 24h [09:01–09:08] | Meta — Message tags: **"may not be used to send promotional content, including deals, offers, coupons, discounts"**; dùng sai use case có thể bị **hạn chế khả năng gửi tin** của Page/IG; muốn gửi khuyến mãi ngoài cửa sổ → **Sponsored Messages** hoặc **One-Time Notifications** | **Khớp** về nguyên tắc; giảng viên không nêu trực tiếp câu này trong bài |
| "Không chỉ Facebook: Zalo OA, Zalo cá nhân, IG" [06:23–07:14] | Meta — *Send Messages → Sending messages on Instagram*: Send API dùng được cho **Instagram** (qua Instagram Messaging API khi liên kết Page, hoặc Instagram API with Instagram Login) | **IG khớp.** **Zalo OA / Zalo cá nhân: không đối chiếu được** — trang docs Zalo đã thử trả mã 200 nhưng nội dung nạp bằng JavaScript, không đọc được nội dung chính sách; ⚠ riêng "Zalo cá nhân" khó có API chính thức để chatbot `[INFERENCE]`, cần kiểm tra |
| "Tools không dùng API chính thống của Meta → rủi ro die page" [10:00–10:29] | Meta — *Messenger Platform Policy*: Page vi phạm chính sách có thể **bị hạn chế gửi tin**, thông báo qua email Page Support Inbox; tag dùng sai → hạn chế | **Khớp ở mức nguyên tắc** (vi phạm → hạn chế gửi tin). Việc "tool nào không dùng API chính thống thì bị khoá" và cụm "die page" **không có trong tài liệu** — là kinh nghiệm/nhận định của giảng viên, ⚠ chưa xác minh |
| "Chatbot hỗ trợ khách 24/24" [01:25] | Meta — *Messenger Platform Policy → Responsiveness*: bot "automated" phải **trả lời mọi input trong 30 giây**; nên **thông báo** người dùng đang trò chuyện với bot khi luật yêu cầu (và khuyến nghị nói chung) | **Khớp về khả năng**; bổ sung 2 yêu cầu của policy mà giảng viên chưa nêu |
| "Funnel ở Việt Nam ít khi dùng"; "chỉ 10–20 người ứng dụng được CRM/API" [02:55–03:05, 05:52–06:14] | — | ⚠ **Chưa xác minh**: nhận định thị trường chủ quan của giảng viên, không có số liệu |

Nguồn: [Meta — Messenger Platform: Send Messages](https://developers.facebook.com/documentation/business-messaging/messenger-platform/send-messages) (200, đã đọc bản `.md`); [Meta — Messenger Platform Policy](https://developers.facebook.com/documentation/business-messaging/messenger-platform/policy) (200 bản `.md`); [Meta — Utility Messages](https://developers.facebook.com/documentation/business-messaging/messenger-platform/send-messages/utility-messages) (200 bản `.md`; chỉ dùng để xác nhận trang tồn tại, nội dung tóm tắt lấy từ trang Send Messages).

## 8. Nội dung xác nhận hoặc bổ sung từ màn hình

- **Toàn bộ 34 frame là sơ đồ tư duy** (công cụ vẽ sơ đồ trong trình duyệt), giảng viên gõ thêm nhánh theo lời giảng; nhánh đã vào nội dung tô đỏ cho các cảnh báo "không dùng để gửi cho khách hàng cũ" và "Nếu muốn gửi… thì dùng" [07:40–10:30]. Không có màn hình Facebook/Zalo/Botcake/Pancake hay demo chatbot, dù lời giảng nói "đây là một số chatbot trên Facebook" [06:14] ⚠ (có thể là hình/trang đã chiếu nhanh giữa các frame, không có trong keyframe).
- **Nguyên văn sơ đồ** (frame 033, 017–021, 028–030): xem mục 3–6; riêng nhãn **"Marketing Messenger"** ở frame 025 [08:52] là chữ trên màn hình, khác tên chính thức *Marketing Messages*.
- **Frame 004–005**: ô nhập `Khiếu nại, thu thập thông tin` được gõ ngay sau `Trả lời các câu hỏi về sản phẩm được thiết lập sẵn` (khớp lời giảng "khiếu nại, thu thập thông tin" [01:43]).
- **Frame 034 [11:56]**: sơ đồ thu nhỏ toàn cảnh, nút phát video ở giữa; trên màn hình **không** có nhánh con cho "Tiêu chí lựa chọn…" hay "Các nội dung sẽ hướng dẫn…" ngoài biểu tượng số (3, 4) ở các nhánh này.
- **Không chép:** thông báo ứng dụng/tin nhắn nhóm ở góc dưới phải màn hình (frame 001, 003, 007) — có tên người dùng và nội dung chat riêng. Không có secret/token/email/số điện thoại/ID nào hiển thị trên các frame đã xem.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 9. Điểm đã xác minh / cần xem lại

- ASR: "chát bót" = chatbot; "tết/pết" = page ("die pet" = die page); "mét" = Messenger; "Zaloa" = Zalo OA; "đảo chatbot" [07:41] ⚠ (có thể "bán/đảo chatbot" — không chắc); "e đu kết" = educate; "chuột giật" [07:55] = tính chất lừa/chạy theo lợi nhuận nhanh `[INFERENCE]`; "kế hoạch gói cước" [07:59] ⚠ (khách "mua gói/ kế hoạch, gói cước"); "API trình thống" = API chính thống; "vào mồm nó luôn" [09:53] = nói thẳng người đó nói sai (lời nói mạnh của giảng viên); "tôn" = tool; "truyền tạt không gãy góc" [10:49] ⚠ (ý: truyền đạt sai ý); "tin nhắn broadcast" = gửi hàng loạt.
- ⚠ [01:58–02:42] transcript rời rạc ("Tự động hóa… Động hóa…") — nội dung lấy theo sơ đồ (frame 005–008).
- ⚠ [04:05–04:13] câu "gọi trước khi làm phải xác mừng khách hàng cơ" không rõ nghĩa.
- ⚠ [09:12–09:18] "những nền tảng cao hơn nên nó gửi những cái khác. Thông thường là từ 24h cho vào 24h thôi" — mơ hồ, không rõ giảng viên ám chỉ nền tảng/loại tin nào.
- ⚠ [09:23–09:38] giảng viên "ghi đây": câu trên màn hình `Nếu muốn gửi tin nhắn đến khách hàng cũ từ lâu thì dùng` — transcript bị cắt giữa chừng; nội dung lấy theo frame 028–029.
- ⚠ **Docs thay đổi:** tag `ACCOUNT_UPDATE`, `POST_PURCHASE_UPDATE`, `CONFIRMED_EVENT_UPDATE` bị trả lỗi từ 27/04/2026 theo trang docs đọc trong phiên này; **lời giảng/nhánh "Gửi sau 24 → cập nhật đơn hàng, cập nhật thanh toán" cần kiểm tra lại theo cách gửi hiện hành** (Utility Messages) trước khi áp dụng.
- ⚠ **Cửa sổ 7 ngày** với Click-to-Messenger không được nhắc trong bài; hiểu sai thành "luôn 24h" là lỗi phổ biến `[INFERENCE]`.
- ⚠ **Chưa kiểm tra** quy tắc riêng của Zalo (OA/cá nhân) và cách Instagram áp dụng cửa sổ 24h; kiểm tra trực tiếp trang docs tương ứng khi học phần nền tảng.
- ⚠ Không có ví dụ/số liệu về rủi ro tool ngoài API (tỷ lệ die page, case); chỉ là cảnh báo định tính của giảng viên [10:21–11:25].
- ⚠ Bài chỉ trình bày **khái niệm**; không có thao tác cấu hình chatbot, chưa so sánh nền tảng cụ thể — theo giảng viên, "tiêu chí lựa chọn" và hướng dẫn thao tác cơ bản là mục 2–3 của phần Chatbot cơ bản [00:14–00:28].
