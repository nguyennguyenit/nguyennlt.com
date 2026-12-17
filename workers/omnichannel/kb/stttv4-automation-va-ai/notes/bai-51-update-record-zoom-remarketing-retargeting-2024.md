# Bài 20 — Super Ads: Record Zoom Remarketing – Retargeting 2024

> STTTv4 bài 51 dùng **cùng video** với Super Ads v1 Bài 20 (mã video Bunny `c0b64234-be70-48e7-8f41-764c3401fee2`). Nội dung dưới đây chép từ [ghi chú Super Ads](../../super-ads-v1/notes/bai-20-record-zoom-remarketing-retargeting-2024.md); timestamp giữ nguyên.

> Nguồn: `Bài 20 Super Ads – Record Zoom Remarketing Retargeting 2024.mp4` (1:46:58). Transcript: `transcripts/bai-51.md`. Ảnh màn hình: `frames/bai-51/`.
> Timestamp dạng `[mm:ss]` / `[h:mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Meta:** = đối chiếu tài liệu chính thức của Meta. Khi lời giảng/slide khác tài liệu Meta, **lấy Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.

Buổi Zoom 26/10/2024 (ngày hiển thị trên bảng Lark và Ads Manager) của giảng viên Giáp Đức Thắng, dành cho học viên STTTv4 và người đăng ký bên ngoài (~59–60 người vào phòng) [00:00–00:32; 03:10–03:17]. Transcript kết thúc 1:46:36.

## 1. Tóm tắt

- **Hệ quy chiếu của giảng viên** (không phải thuật ngữ do Meta định nghĩa): **Remarketing (RMKT)** = gửi thẳng thông điệp khi **đã có contact** (email, SĐT, tin nhắn page, Zalo…); **Retargeting (RTGT)** = dùng **quảng cáo hiển thị lại** khi **chưa có contact** [04:46–09:37].
- Có thể RMKT bằng hình thức RTGT (đã có contact vẫn chạy quảng cáo hiển thị lại), **không làm ngược lại**; thực tế chạy song song nhưng **ưu tiên RTGT**, vì RMKT dễ gây cảm giác spam [09:50–17:00; 32:37–32:48].
- Theo giảng viên: RMKT ngày càng kém hiệu quả (Zalo ZNS, fanpage; kênh cá nhân sẽ đi cùng đường); doanh nghiệp của giảng viên **không chủ động gửi tin**, chỉ giữ contact + chạy quảng cáo để khách chủ động [17:04–29:13].
- Gửi lại tin cho khách cũ vừa tốn tiền vừa có rủi ro page (lời giảng viên); RMKT chỉ hiệu quả hơn khi đưa vào **luồng hậu mãi tự động** hoặc ít nhất **giữ contact** [29:19–35:40].
- **Cách giảng viên dùng thực tế: chỉ 2 thứ — quảng cáo (hiển thị mới / hiển thị lại) và chatbot (gửi thông tin khi cần)**; sơ đồ **Ads → Content → Thông tin liên hệ → Mua hàng/Không mua → RTGT/RMKT → Dataset** [37:46–44:20].
- **Dataset** tự phân loại đã mua / chưa mua nếu chỉ đẩy lên **đơn thật** (Mess: page nối dataset; chuyển đổi: pixel + Conversions API) [46:27–52:25]; retargeting hiệu quả = **xác định khách rớt ở tầng nào → làm nội dung đúng vấn đề đó → chạy lại** [52:38–53:02; 1:15:03–1:19:09].
- **"Bí mật của dataset hiện nay" (theo giảng viên, kinh nghiệm cá nhân, chính ông nói chưa verify):** từ đầu 2024 **chạy thả thẳng vào dataset, không tạo tệp, không loại trừ**; test ~4–5 tháng thấy tạo tệp không hơn chạy thả [53:10–56:45; 1:01:57–1:08:36]. **Meta không có tài liệu xác nhận** — không dùng làm chuẩn (mục 14).
- Q&A: upload khách cũ cần "~10 chỉ số" (**Meta: chỉ yêu cầu ít nhất 1 tham số**), CPM đắt khi tệp nhỏ, không chạy Advantage+, 1 page = 1 dataset, giai đoạn máy học (~50 kết quả/7 ngày), đặt cọc rồi mới đẩy "mua hàng", đồng bộ POS [1:08:41–1:43:50].
- **Meta (chuẩn):** cửa sổ nhắn tin **24 giờ** (tới **7 ngày** với quảng cáo Click-to-Messenger) — "sau 24h dùng tool bắn" nội dung quảng bá **không hợp chuẩn**; ngưỡng video chỉ có **3s/10s/15s/25/50/75/95%** (không có 60/70/80%) (mục 14).

## 2. Agenda / mind map

Mind map Zoom Whiteboard "Zoom 26/10/2024" (frame 001–028), giảng viên **gõ dần trong lúc nói**, không đọc thành slide [02:01–35:04]:

- Nhánh **"Phân loại remarketing và retargeting"** → "RMKT là gì?", "RTGT là gì?", "Ứng dụng cả 2 trong thực tế" [05:21–11:41].
- Nhánh **"Nguyên tắc của"** (RMKT / RTGT) [32:38].
- Board thứ hai **"Cách mình dùng trong thực tế"** → "mình có gì" / "mình dùng gì", cùng nút **"Bí mật của dataset hiện nay → Kinh nghiệm cá nhân"** [35:04; 40:26].

```mermaid
flowchart LR
  Z["Zoom 26/10/2024"] --> P["Phân loại RMKT và RTGT"]
  Z --> U["Ứng dụng cả 2 trong thực tế"]
  Z --> N["Nguyên tắc của"]
  Z --> C["Cách mình dùng trong thực tế"]
  P --> P1["RMKT là gì?"]
  P --> P2["RTGT là gì?"]
  U --> U1["RMKT bằng hình thức RTGT, không làm ngược lại"]
  U --> U2["Làm song song cả RMKT và RTGT"]
  U --> U3["Ưu tiên RTGT vì RMKT dễ spam"]
  U --> U4["Nếu làm RMKT: để khách chủ động trước"]
  C --> C1["mình có gì"]
  C --> C2["mình dùng gì"]
  C --> C3["Bí mật của dataset hiện nay"]
```

Chủ đề các phần của buổi: định nghĩa [04:46–09:37] → ứng dụng song song [09:50–17:00] → thực tế RMKT [17:04–23:37] → cách giảng viên làm [23:40–35:40] → cách dùng thực tế + flow + dataset [36:00–53:02] → "bí mật dataset" + demo [53:10–1:08:36] → Q&A [1:08:41–1:43:50] → kết [1:43:50–1:46:36].

## 3. Mở đầu và khảo sát [00:02–04:36]

- Giảng viên xin record; lý do chọn chủ đề (theo giảng viên): quảng cáo trên page của giảng viên xuất hiện nhiều và bán được nhiều; học viên STTTv4 nhắn nhóm support thấy quảng cáo nhiều nhưng không nỡ chặn vì "học phải spy cách làm"; hôm nay giảng viên "xẻ" cách làm đó [00:42–01:07].
- Phương pháp giảng: nói chủ đề nào thì làm thật và đưa dẫn chứng thực tế (campaign chạy thật) [01:19–01:45].
- Khảo sát: comment **1** = phân biệt được RMKT/RTGT, **2** = chưa; không comment coi như chưa hiểu. Mục đích: "thống nhất một hệ quy chiếu" để khỏi "nói gà thành vịt" [03:30–04:39]. Giảng viên ước ~1/3 người không phải học viên STTTv4 chưa nắm khái niệm [02:36–02:46]; ~20 người ngoài / 59 người [03:10; 04:10].

## 4. Remarketing vs Retargeting — định nghĩa của giảng viên [04:46–09:37]

Theo giảng viên: hai khái niệm "hoàn toàn khác nhau"; từ khi xây doanh nghiệp (cuối 2019) thấy nhiều doanh nghiệp và nhân sự (cả nhân sự của mình) hiểu sai, làm việc bị "vênh" [04:46–05:19; 08:52–09:19].

### 4.1. Remarketing (RMKT) [05:33–07:08]

- Liên quan tới việc **có thông tin khách hàng** và cách gửi trực tiếp tới khách [05:33–05:43].
- Dùng khi có email, SĐT, tin nhắn fanpage, Zalo… hoặc kênh gửi trực tiếp dựa trên thông tin cá nhân [05:54–06:12].
- Ví dụ giảng viên: nhắn khách cũ trên fanpage; email/SMS; gọi điện; Telegram channel; broadcast Zalo OA cho người follow → "gửi thẳng, khách nhìn thấy luôn" [06:15–07:05].

### 4.2. Retargeting (RTGT) [07:10–08:25]

- Ví dụ: xem sản phẩm trên Shopee/Lazada không mua, ra Facebook thì thấy quảng cáo sản phẩm đó; hoặc xem bài/tương tác một quảng cáo rồi thấy quảng cáo khác của cùng đơn vị [07:19–08:03].
- Dùng khi **không có phương thức liên hệ trực tiếp** — chỉ còn **quảng cáo hiển thị lại** [08:06–08:23].
- ⚠ Ở [07:44] giảng viên lỡ gọi ví dụ Shopee/Lazada là "remarketing"; theo ngữ cảnh và định nghĩa của chính ông thì là **retargeting**.

### 4.3. Chốt hệ quy chiếu [09:19–09:37]

> Remarketing: gửi trực tiếp thông điệp cho khách khi **có contact trực tiếp**. Retargeting: dùng khi **chạy quảng cáo** để hiển thị lại thông tin (tóm tắt lời giảng viên).

### 4.4. Text trên mind map "RMKT là gì?" / "RTGT là gì?" (nguyên văn, frame 001–004 [05:21–08:55]; hiện lại ở bảng flow [41:09–44:11])

> Đây là chữ trên slide, giảng viên không đọc từng chữ. Slide có lẫn "cookie, pixel, dataset" — xem đối chiếu Meta ở mục 14.

**RMKT là gì?**
- **Định nghĩa:** Remarketing thường liên quan đến việc thu thập thông tin khách hàng (như địa chỉ email) và sử dụng thông tin đó để gửi các thông điệp tiếp thị trực tiếp, thường qua email hoặc SMS.
- **Cách thức hoạt động:** Khi khách hàng tương tác với doanh nghiệp (mua hàng, đăng ký nhận tin, tham gia sự kiện), doanh nghiệp thu thập thông tin liên lạc của họ. Sau đó, sử dụng dữ liệu này để gửi các thông điệp cá nhân hóa, như: 1. Thông báo về sản phẩm mới. 2. Chương trình khuyến mãi đặc biệt. 3. Bản tin định kỳ với nội dung hữu ích.
- **Mục tiêu:** Xây dựng mối quan hệ lâu dài với khách hàng, tăng cường lòng trung thành và thúc đẩy họ thực hiện các hành động mua hàng tiếp theo.
- **Ví dụ thực tế về Remarketing:** Một khách hàng mua một chiếc áo tại cửa hàng trực tuyến và đăng ký nhận bản tin. Sau đó, cửa hàng gửi email cảm ơn kèm theo mã giảm giá cho lần mua tiếp theo, hoặc giới thiệu các sản phẩm phù hợp với phong cách của khách hàng.

**RTGT là gì?**
- **Định nghĩa:** Retargeting chủ yếu sử dụng cookie, pixel, dataset theo dõi để hiển thị quảng cáo đến những người đã ghé thăm trang web hoặc tương tác với nội dung trực tuyến của bạn nhưng chưa hoàn thành một hành động cụ thể (như mua hàng).
- **Cách thức hoạt động:** Khi người dùng truy cập trang web, một cookie được đặt vào trình duyệt của họ. Khi họ duyệt web hoặc sử dụng mạng xã hội, hệ thống quảng cáo sẽ nhận diện và hiển thị quảng cáo nhắc nhở về sản phẩm hoặc dịch vụ mà họ đã quan tâm.
- **Mục tiêu:** Nhắc nhở và khuyến khích người dùng quay lại trang web để hoàn tất hành động mong muốn, tăng tỷ lệ chuyển đổi.
- **Ví dụ thực tế về Retargeting:** Một người dùng xem một đôi giày trên trang web của bạn nhưng không mua. Sau đó, khi họ truy cập Facebook hoặc các trang web khác, họ thấy quảng cáo về đôi giày đó hoặc sản phẩm tương tự, thúc đẩy họ quay lại và hoàn tất việc mua hàng.

(Bản trên bảng flow ở [41:09–44:11] khác nhẹ: "cookie và pixel theo dõi" — không có chữ "dataset", và "Nhắc nhớ" thay vì "Nhắc nhở".)

**Node "Nguyên tắc của"** (nguyên văn, frame 025–028 [32:38–37:00]):

| Nhánh | Nội dung |
|---|---|
| **RMKT** | phải có thông tin của khách hàng hoặc cách có thể gửi trực tiếp thông tin đến khách hàng |
| **RTGT** | dựa hoạt động của các nền tảng → cookie, pixel, dataset |

## 5. Ứng dụng cả hai trong thực tế [09:50–17:00]

Nhánh "Ứng dụng cả 2 trong thực tế" mở ở [09:43] (frame 005), gõ dần ý [10:15–17:38].

### 5.1. RMKT bằng hình thức RTGT, không làm ngược lại [09:56–15:23]

- Node: **"Có thể RMKT bằng hình thức của RTGT nhưng không thể làm ngược lại"** [10:15; 11:57], sub-node **"Khi có thông tin khách hàng -> retargeting -> ads hiển thị lại"** [12:09–13:17]; hai node tô nổi: **"RMKT là phải có thông tin liên hệ của khách hàng"**, **"RTGT là chưa có thông tin liên hệ"** (chữ "chưa có" tô đỏ [14:40]) [13:14–14:40].
- Theo giảng viên: khi đã có thông tin (vd khách **nhắn tin vào page**, kể cả không mua) thì vừa có thể gửi tin trực tiếp (RMKT) vừa hiển thị lại quảng cáo (RTGT) cho chính nhóm đó [14:09–15:05]. "Chỉ làm chiều xuôi, không làm chiều ngược lại": RTGT = chưa có thông tin liên hệ nên không có cách bắn trực tiếp [15:08–15:23].

```mermaid
flowchart LR
  A["Có thông tin khách hàng (contact)"] -->|"RMKT: gửi trực tiếp"| B["Khách nhận tin"]
  A -->|"cũng có thể: retargeting"| C["Ads hiển thị lại"]
  D["Chưa có thông tin liên hệ"] -->|"chỉ RTGT"| C
  D -.->|"không làm được"| B
```

### 5.2. Làm song song, ưu tiên RTGT [15:26–17:00; 17:38]

- Node **"Làm song song cả RMKT và RTGT"** → **"thực tế"** [17:38]. Theo giảng viên, thực tế thường dùng song song: nhắn trên page/Zalo/kênh cá nhân và đồng thời hiển thị quảng cáo lên mặt khách khi lướt Facebook [15:41–16:12]; hay áp dụng cho chiến dịch ngày đôi, ngày sale, ngày lễ (vd 8/3, 10/10, 14/2) [16:20–16:52]. ⚠ Ở [15:59] giảng viên nói tin nhắn trực tiếp "đều tính là hình thức retargeting" — theo định nghĩa của chính ông phải là *remarketing*.
- Node (nguyên văn, kể cả lỗi chính tả trên slide): **"Ưu tiên hơn về RTGT vì RMKT dễ gây cảm giá spam"** [09:43–11:57].
- Node: **"Nếu có làm RMKT thì để kh chủ động thao tác với mình trước"** → **"Xây dựng về trải nghiệm khách hàng"** [11:57; 29:11].

## 6. Thực tế: RMKT kém hiệu quả dần [17:04–23:37]

Toàn bộ mục này là **quan sát/dự đoán của giảng viên**, không phải số liệu.

- "Càng về sau remarketing không còn hiệu quả cao như ngày xưa"; theo comment khán giả: khách bị spam, cảnh giác hơn [17:15–18:30]. Ví dụ: nhận tin từ shop sau ~1 tháng không liên hệ thì "cực kỳ khó chịu", khác với được hỏi thăm 1–2 ngày sau khi mua; giảng viên có hơn 700 tin nhắn chưa đọc trên điện thoại (minh hoạ) [18:35–19:45].
- Nguyên nhân: nhiều doanh nghiệp không biết cách làm RMKT hiệu quả, chỉ nhìn "phần nổi" của nhau → khách nhận "vài chục thông điệp" từ nhiều nơi nên bỏ qua [20:13–21:03].
- **Zalo ZNS** (lời giảng viên): khoảng 2021 chạy "cực kỳ hiệu quả", nay "gần như chỉ là kênh notification" vì bị dùng tràn lan [21:10–21:59].
- Fanpage và Zalo mất dần hiệu quả; khách có "ác cảm với kênh official" nên **kênh cá nhân lên ngôi**, đã có tool cho kênh cá nhân [22:03–22:47] (⚠ ASR "giao lộ cá nhân" — không rõ).
- **Dự đoán của giảng viên:** cuối năm nay hoặc năm sau, khi tool chăm sóc vào nhiều, kênh cá nhân cũng bị spam và mất hiệu quả [22:48–23:37].

## 7. Cách giảng viên tự làm: không chủ động gửi tin, chỉ retargeting [23:40–35:40]

### 7.1. Không gửi gì cho khách [23:44–29:13]

- Trên page/hệ thống của giảng viên có đủ contact (nhắn page, để email, học viên vào lấy tài liệu) nhưng **không bao giờ chủ động gửi gì** [23:44–24:44]. Hai công ty của giảng viên (số nhân sự theo lời giảng viên: ~40 người một công ty nội thất, ~250 người tổng) cũng không chủ động gửi tin cho khách [24:47–25:06]. Lý do: từng là "nạn nhân" nhận quá nhiều tin/cuộc gọi đến mức bỏ 2 số điện thoại [25:13–25:21].
- Thay vào đó mỗi khi có nội dung/chương trình mới thì **chạy quảng cáo** tới những người từng nhắn page, vào website/hệ thống e-learning, đăng ký bất kỳ thứ gì [25:32–26:07].
- "Retargeting nhẹ nhàng hơn": quảng cáo lẫn trong nhiều luồng nội dung, khách có thể lướt qua; đây là cách tiếp cận **chủ động từ phía khách** (ví dụ "tự quét nhà vui hơn bị mẹ ép") [26:07–27:36].
- **Trải nghiệm khách hàng:** trong bot có thông tin/link để khách **tự chọn** nội dung muốn xem; không gửi lại gì ngoài luồng đó [27:39–28:18]. Hẹn Q&A cuối buổi [28:19–29:13].

### 7.2. Rào cản: doanh số giảm, doanh nghiệp chỉ nghĩ tới "gửi lại cho khách cũ" [29:19–32:32]

- Bối cảnh (lời giảng viên): nhu cầu tiêu dùng đi xuống, phản xạ đầu tiên là gửi lại tin cho khách cũ (10.000–200.000 khách) [29:19–30:49]; từ khoảng **tháng 11 năm ngoái** giảng viên nhận đều đặn mỗi tháng vài câu hỏi "tôi có bằng này khách cũ, làm sao gửi tin", cả từ doanh nghiệp lớn [30:53–31:14].
- Vấn đề (lời giảng viên): (1) **tốn tiền** — Zalo gửi tin khuyến mãi **khoảng 300 đồng/tin**, để mở **"cấp 3"** cần chi **~3–4 triệu** rồi nâng dần [31:22–31:43]; ⚠ số liệu giá Zalo là lời giảng viên, **không phải Meta, chưa đối chiếu** bảng giá chính thức, và "cấp 3" không rõ nghĩa; (2) **rủi ro page** — gửi tin bằng page/token nếu "xui" bị quét thì **chết page**, giảng viên nói gặp "rất nhiều" [31:47–32:16] (diễn giải từ ASR, xem mục 16).

### 7.3. Nguyên tắc [32:32–35:40]

- **Hạn chế tối đa RMKT, đa số dùng RTGT** [32:37–32:48]. RMKT chỉ hiệu quả hơn khi đưa khách vào **luồng hậu chăm sóc sau mua tự động**, hoặc ít nhất **giữ contact** [32:50–33:22]; vd đoán được thời điểm sản phẩm dùng hết thì gửi lại đúng lúc [33:24–33:45].
- Với khách nhắn page hôm nay chưa mua / để thông tin trên landing chưa mua, cách phổ biến là **"đeo bám"** trên Messenger: không trả lời thì nhắn sau **5 phút, 10 phút, 1 giờ, 5 giờ, 10 giờ…**, cuối cùng "em còn vài đơn để đạt doanh số hôm nay, em có quà tặng anh chị" [33:50–34:48]. Giảng viên gọi vui là "mưu hèn kế bẩn"; ít tốn chi phí, thường dùng bot, thấy "cũng ok" [34:52–35:22]. Nhưng "để áp dụng hiệu quả hơn" ông thường dùng retargeting [35:25–35:40]. **Meta:** cửa sổ nhắn tin và giới hạn nội dung quảng bá — mục 14 hàng 2–3.

## 8. Cách giảng viên dùng thực tế: ads + chatbot [36:00–40:25]

(Đoạn [36:00–36:26] ASR rất rối: ⚠ chỉ rút được ý giảng viên dặn học viên chủ động tiếp xúc thông tin hơn.)

- Theo giảng viên: có **data** và **tool** nhiều hơn những gì public/share (kể cả thứ mà partner Facebook ở VN, các bên chatpage, quản lý bán hàng không có) [37:13–37:43], nhưng **thực tế chỉ dùng 2 thứ: quảng cáo và bot** [37:46–37:54].
  1. **Quảng cáo:** (1) hiển thị mới với người mới; (2) hiển thị lại với người đã vào hệ thống [38:01–38:15]. "Đã vào hệ thống" gồm: xem quảng cáo; nhắn tin (cả chưa mua lẫn đã mua — hiển thị lại hết); lên web; để lại thông tin (họ tên, SĐT); thực hiện payment [38:15–38:42]. Người đã mua vẫn thấy quảng cáo khác vì càng gần buổi Zoom độ phủ càng nhiều [38:44–39:09].
  2. **Chatbot:** chỉ để **tự động gửi thông tin khi cần** (khách bấm bot lấy thông tin, vẫn trong Messenger); việc khách có bị thuyết phục hay không thuộc phần nội dung/copywriting, giảng viên nói mình không mạnh phần này, chỉ cung cấp đủ thông tin và tạo nhu cầu [39:12–40:07]. Áp dụng "từ 2020 đến bây giờ" [40:18–40:25].

Mind map "Cách mình dùng trong thực tế" (frame 029, [40:26]; nguyên văn trên bảng, "toosl" là lỗi gõ):

```mermaid
flowchart LR
  R["Cách mình dùng trong thực tế"] --> A["mình có gì"]
  R --> B["mình dùng gì"]
  A --> A1["data"]
  A --> A2["tools"]
  A2 --> A21["chatbot"]
  A2 --> A22["toosl gửi lại tin nhắn cũ"]
  A2 --> A23["zns, email"]
  B --> B1["ads"]
  B --> B2["chatbot"]
  B1 --> B11["hiển thị mới"]
  B1 --> B12["hiển thị lại"]
  B2 --> B21["Tự động gửi thông tin khi cần"]
```

## 9. Sơ đồ flow Ads → Content → Thông tin liên hệ → RTGT/RMKT → Dataset [40:30–44:23]

Giảng viên cắt một phần bảng Lark đã quen từ khoá STTTv4 [40:33–40:43] (bản tổng quan đầy đủ xem **Bài 03 mục 2–3**); đọc trái → phải, trên → dưới [41:20–41:29]; chỉ nói **performance** (doanh thu) [41:43–42:03].

### 9.1. Các nút trên bảng (frame 031, 034, 043; nguyên văn)

- Hàng trên: `Ads` → (`Mess` / `Chuyển đổi`) → nhãn cạnh `KHTN` → `Content` → `Thông tin liên hệ` → `Mua hàng`. Dưới `Content`: `Không để lại liên hệ`. Dưới `Thông tin liên hệ`: `Không mua hàng`. Hộp `Retargeting` và `Remarketing` (nội dung mục 4.4).
- Nhánh phải: `Tin nhắn trên page nhưng chưa mua hàng` —(`ads mess`)→ `Đưa vào luồng chăm sóc tự động 24h` / `Sau 24h thì dùng tools bắn` → `Branding mà dùng cách này dễ die page`; `Có thông tin liên hệ của khách hàng (chưa mua)` → `ZNS/Call/Zalo cá nhân` (nhãn `sync cá nhân`) → `Mua hàng`; `Email` (nhãn `sync web`) → `Mua hàng`; nhãn `không mua` quay vòng; nhãn `mua hàng` → **`Dataset`**.
- Hàng dưới: `Xác định vấn đề của khách hàng` (hình thoi) → `Làm nội dung trả lời các vấn đề drop` → `Ads` (vòng lặp).

```mermaid
flowchart LR
  Ads["Ads"] --> Mess["Mess"]
  Ads --> CD["Chuyển đổi"]
  Mess -->|"KHTN"| Content["Content"]
  CD -->|"KHTN"| Content
  Content --> TT["Thông tin liên hệ"]
  Content --> KDL["Không để lại liên hệ"]
  TT --> MH["Mua hàng"]
  TT --> KM["Không mua hàng"]
  MH -->|"mua hàng"| DS[("Dataset")]
  KDL --> RTGT["Retargeting"]
  KM --> RMKT["Remarketing"]
  RMKT --> T1["Tin nhắn trên page nhưng chưa mua hàng"]
  RMKT --> T2["Có thông tin liên hệ của khách hàng (chưa mua)"]
  T1 -->|"ads mess"| F24["Đưa vào luồng chăm sóc tự động 24h"]
  T1 -->|"ads mess"| S24["Sau 24h thì dùng tools bắn"]
  S24 --> BR["Branding mà dùng cách này dễ die page"]
  T2 --> ZNS["ZNS/Call/Zalo cá nhân"]
  T2 --> EM["Email"]
  ZNS -->|"sync cá nhân"| MH2["Mua hàng"]
  EM -->|"sync web"| MH2
  MH2 -->|"mua hàng"| DS
  RTGT --> XD{"Xác định vấn đề của khách hàng"}
  XD --> ND["Làm nội dung trả lời các vấn đề drop"]
  ND --> Ads
```

*(Dựng lại tóm tắt từ ảnh; mũi tên chi tiết, đặc biệt các đường vòng, có thể khác chút. Frame sau 1:16:42 cho thấy cùng bảng, một phần bị cắt khỏi khung.)*

### 9.2. Lời giảng quanh sơ đồ (theo giảng viên)

- Khách tiếp xúc nội dung: nếu thu hút thì để lại thông tin hoặc "làm một việc gì đó" để mình tiếp cận lại [42:06–42:56]. **Thực tế** nhiều khách chỉ xem, **không để lại liên hệ** → không liên hệ lại được → dùng **Retargeting** [42:59–43:34].
- Khách đã để lại thông tin (nhắn page, SĐT trên landing…) → **mua / không mua**: không mua → **Remarketing**; mua → **đẩy lên Dataset** [43:36–44:20].
- Nhánh "tin nhắn trên page nhưng chưa mua": đưa vào luồng nhắn tự động **trong 24h**, **sau 24h dùng tool bắn** [44:28–44:41]; giảng viên gạch chéo ô "Sau 24h thì dùng tools bắn" và ghi "Branding mà dùng cách này dễ die page" — "cách này mọi người hay làm từ trước giờ và hiện tại vẫn tồn tại" [44:41–45:41]. Dù trong luồng bot 24h, khách vẫn được đẩy ra luồng retargeting [44:54–45:25].
- Nhánh có contact (chưa mua): ZNS, Zalo, Call, Email — "ai trước giờ cũng làm như thế", đội sale mạnh vẫn làm; **khác biệt của giảng viên: chỉ ai mua hàng mới được đồng bộ lên dataset** [45:35–46:08]. Khoanh tròn **Dataset** và hỏi "hiểu comment 1, không hiểu comment 2" [46:31–49:09; 47:19–47:28].

## 10. Dataset tự phân loại đã mua / chưa mua [46:27–53:02]

> Cơ chế dataset chi tiết: **Bài 07 mục 5–6** (chuyển đổi, mess), **Bài 05 mục 4–5** (dataset ưu tiên sự kiện realtime). Nguyên tắc chỉ đẩy đơn thật: **Bài 14 mục 1–2**.

Theo giảng viên:
- Nhờ dataset, hệ thống **tự xét** được ai đã mua / chưa mua [46:45–47:16; 48:21–48:24]. (Chưa xác minh trong tài liệu Meta — mục 14.)
- **Mess:** page đã nối dataset; khi lên đơn, đơn **lập tức đẩy lên dataset**. Ví dụ 100 tin nhắn/ngày, chốt 10 đơn → dataset nhận 10 đơn mua, 90 còn lại coi là chưa mua [47:51–48:19]. Dataset có các event: để lại thông tin, **purchase**, nhiều event khác [48:24–48:33].
- **Chạy chuyển đổi (landing/web):** gắn dataset qua **pixel** hoặc **Conversions API** [48:36–49:05]. Sự kiện giảng viên kể: view page, view content [49:16–49:22]; time on site [49:24–49:35]; điền form → hoàn tất đăng ký [49:42–50:02]; add to cart, hoàn tất đăng ký, purchase trên website [50:05–50:13]; thanh toán "hoàn tất thanh toán" (⚠ ASR "comeback payment") [50:32–50:39]. Sau khi có contact, sale chốt được thì là **purchase**, không chốt thì vẫn là **hoàn tất đăng ký** [50:19–50:30] → dataset phân loại được từng khách [50:49–50:58].
- **Chạy quảng cáo tin nhắn cũng đẩy dữ liệu lên dataset**, không chỉ chạy chuyển đổi: page mặc định liên kết một dataset; khi chạy mục tiêu lượt mua trong tin nhắn thì dataset liên kết page được dùng, mọi người vào quảng cáo (chưa mua / đã mua) đều có dữ liệu gửi lên [51:18–52:25].
- Retargeting hiệu quả cao, cách "dễ nhất": **xác định vấn đề của khách** (vì sao rời đi) → làm **nội dung trả lời vấn đề đó** → chạy retargeting vào đúng họ [52:38–53:02] — xem mục 12.

## 11. "Bí mật của dataset hiện nay" — kinh nghiệm cá nhân [53:10–56:45; 1:01:57–1:08:36]

**Cảnh báo của chính giảng viên:** đây là **kinh nghiệm cá nhân, chưa tìm thấy tài liệu Meta nói về điều này, chưa verify** [53:24–53:30; 54:51–55:05; 56:36–56:44; 1:07:26–1:07:30].

- Từ đầu năm (2024), giảng viên test thấy: **không cần tạo các tệp đối tượng** (liên quan page hay pixel web); chỉ cần **chạy thẳng vào dataset** — nội dung phân phối tới cả người đã tương tác, gồm khách mới lẫn khách cũ [55:25–56:31]. "Mình testing chưa trượt phát nào" [53:29]; hai công ty và page cá nhân vẫn chạy theo kiểu này [55:07–55:15].
- **Cách cũ (2023):** retargeting phải tạo đối tượng càng chính xác càng tốt [56:46–1:01:57]:
  - Video: nguồn **Video** → lấy người xem nhiều nhất (ví dụ giảng viên nêu ≥ 50/60/70/80% hoặc xem hết); giả định "xem nhiều = quan tâm hơn", chấp nhận sai số [58:36–1:00:24]. (**Meta/UI chỉ có 25/50/75/95%** — mục 14.)
  - Page/Messenger: "đã nhắn tin cho page" **trừ** "đã mua trong page" → tệp chưa mua; đặt tỷ lệ giữ chân theo số ngày; dữ liệu tự làm mới [1:00:54–1:01:33]; giảng viên gọi là phép "A trừ B ra C" [1:01:22–1:01:27].
  - Chuyển đổi: tệp **loại trừ Purchase** [1:01:36–1:01:56].
- Từ đầu năm giảng viên thấy các thao tác tạo tệp/loại trừ "gần như không đem lại ý nghĩa"; thay vào đó **làm nội dung trả lời vấn đề khách rồi chạy thả** theo dataset [1:01:57–1:02:30].
- Test **~4–5 tháng liên tục** với đủ chiến dịch **chạy tệp** và **chạy thả**; kết luận: áp tệp thì chạy vẫn được nhưng kết quả "chả khác gì chạy thả" nên không cần mệt mỏi tạo tệp [1:05:45–1:05:51; 1:06:43–1:06:50; 1:07:31–1:07:47]. **Phỏng đoán** của giảng viên: do dataset cập nhật thuật toán (không biết cụ thể) [1:07:55–1:08:11]; vì vậy tháng này ông làm 2–3 tool đẩy dữ liệu khách cũ lên dataset [1:08:17–1:08:29] (khớp hướng **Bài 15 mục 5**, **Bài 19**).

| | Cách cũ (2023) | Cách "chạy thả" theo dataset |
|---|---|---|
| Đối tượng | Tạo tệp chính xác (video, page, web) [56:46–57:20] | Không tạo tệp; dùng dataset [56:08–56:31] |
| Loại trừ | Có: trừ "đã mua" [1:01:02–1:01:48] | Không loại trừ gì [1:03:24–1:03:45] |
| Tệp lấy | Video: xem nhiều nhất; Page: nhắn tin − mua [58:56–1:01:26] | Tới cả người mới + người cũ [56:23–56:31] |
| Bằng chứng | — | Demo chiến dịch (mục 11.2); giảng viên: "không chắc", chưa verify [1:07:26–1:07:30] |

### 11.1. Hộp thoại tạo tệp trên Ads Manager (cách cũ) [59:55–1:02:13]

(ID tài khoản, tên Trang/BM, tên dataset trên màn hình không chép.)

- **"Chọn nguồn đối tượng tùy chỉnh"** (frame 060 [59:55]): "Kết nối với những người đã thể hiện sự quan tâm đến doanh nghiệp hoặc sản phẩm của bạn." Nguồn của bạn: Trang web; Hoạt động trong ứng dụng; Danh mục; Danh sách khách hàng; Hoạt động offline. Nguồn trên Meta: Video (đang chọn); Mẫu tìm kiếm khách hàng tiềm năng; Trải nghiệm tức thì; Mua sắm; Tài khoản Instagram; Sự kiện; Trang Facebook; Bài niêm yết trên Facebook.
- **"Tạo đối tượng tùy chỉnh dựa trên tương tác với video"** (frame 061 [1:00:23]), trường "Tương tác": xem tối thiểu 3 giây; tối thiểu 10 giây; xem hết hoặc ít nhất 15 giây (ThruPlay); tối thiểu 25% / 50% / 75% / 95% thời lượng.
- **Theo Trang Facebook — sự kiện nhắn tin** (frame 062–065 [1:00:39–1:01:35]): banner nguyên văn: "Tiếp cận những người đã mua hàng sau khi nhắn tin cho Trang của bạn trong Messenger. Từ giờ, bạn có thể nhắm mục tiêu quảng cáo đến những người đã xác nhận đơn đặt hàng, thêm vào lịch sử đặt hàng hoặc trò chuyện tại vị trí giao dịch mua được báo cáo." Trường `Trang`, `Sự kiện` (có "… đã gửi tin nhắn cho Trang của bạn" và, khi loại trừ, "… đã mua hàng sau khi nhắn tin cho T…"), `Tỷ lệ giữ chân đối tượng` (mặc định **365** ngày), `Thêm nhiều người hơn`, `Đối tượng loại trừ` ("Loại trừ những người đáp ứng **bất kỳ** tiêu chí nào sau đây", cũng 365 ngày).
- **Từ trang web** (frame 066 [1:01:55]): nguồn `Dataset page …`; sự kiện "Tất cả khách truy cập trang web"; danh sách: `InitiateCheckout`, `AddToCart`, `ViewContent`, `Purchase`, `ScrollDepth_50_percent`, `TimeOnPage_10_seconds`, `ScrollDepth_100_percent`, `ScrollDepth_75_percent`, `TimeOnPage_30_seconds`, `TimeOnPage_60_seconds`, `ClickButton`, … Giảng viên nhắc "làm loại trừ purchase" để ra người chưa mua [1:01:48–1:02:13].

### 11.2. Demo chiến dịch chạy "thả" [1:02:37–1:07:15]

- Giảng viên mở Ads Manager ngày **26/10/2024**, ~8 chiến dịch đang chạy: "Cái nội dung này mình chạy dataset này … **không có một cái loại trừ**" [1:02:37–1:03:27]; nhóm quảng cáo không loại trừ, "kể cả Re hay không" [1:03:45–1:03:49]. Quảng cáo chia sẻ kinh nghiệm học viên thấy liên tục; giảng viên bảo đã test lâu vì "chưa chắc" [1:03:55–1:04:53].
- **Bảng chiến dịch** (frame 070 [1:03:07]): lọc "Hôm nay: 26 Tháng 10, 2024"; 8/51 chiến dịch đang chạy được chọn; tên (nguyên văn): `Chia sẻ kinh nghiệm - Bản sao`, `Leak - Bản sao`, `Lộ trình để trở thành Digital Marketer`, `quảng cáo chạy liên tục cả năm trời mà không …`, `Đây là nội dung được tách ra từ khóa Member…`, `Đừng làm nhân viên chạy ads nữa`, `Chia sẻ kinh nghiệm`, `Mua hàng Dataset`; tắt: `Tools Dataset Facebook Ads`, `Temu` (+ bản sao). CPM khoảng 36.400–100.454 ₫; tổng chi tiêu hôm nay ≈ 1.187.294 ₫ (số trên màn hình).
- **Cấp nhóm quảng cáo** (frame 071, 073 [1:03:29–1:03:51]): mục Đối tượng có "Cải thiện hiệu quả bằng đối tượng Advantage+" (nguyên văn: "Cho phép công nghệ quảng cáo tân tiến của chúng tôi tự động tìm đối tượng cho chiến dịch nhằm để góp phần cải thiện hiệu quả. Bạn vẫn có thể đặt giới hạn để kiểm soát xem ai nhìn thấy và không nhìn thấy quảng cáo của bạn."); ô "Đối tượng tùy chỉnh — Tìm kiếm đối tượng có sẵn" không có tệp nào được chọn. Nhóm "Lộ trình để trở thành Digital Marketer": Pixel = Dataset của page, sự kiện chuyển đổi = Mua hàng, ngân sách ngày 100.000 ₫ [1:03:51].
- **Bài Facebook của giảng viên** "Lí do gì quảng cáo chạy liên tục cả năm trời mà không tắt" (frame 077 [1:04:59]; đăng 28/8): một quảng cáo chạy liên tục từ 26/7/2023, khoảng **411 ngày**; lý do là **Funnel** (Sales / Content Marketing / Email / Video Marketing / Ads Funnel); các ý: "Thu thông tin (traffic) khi đã vào phễu → Sync Dataset → RMKT bằng Ads"; "Chuyển hóa từ trang thông tin sang trang sản phẩm → Sync Dataset → RMKT"; "Sử dụng Content Marketing Funnel kết hợp với Ads Funnel tạo ra kênh RMKT hướng đối tượng chính xác"; "Tự động phân chia traffic theo mức độ (mới vào phễu, xem thông tin, quan tâm sản phẩm, hỏi về sản phẩm, thêm vào giỏ hàng, click ads, mua hàng …)"; "Đo lường, báo cáo". (Link khoá học cuối bài không chép.) Xem ví dụ quảng cáo chạy dài ở **Bài 03 mục 7**.
- **Duyệt lịch sử** (frame 078–088 [1:05:07–1:07:15]): đổi khoảng thời gian **1/3/2023 – 26/10/2024**; chọn nhóm **"Mua hàng - Tệp"** và **"Mua hàng - Thả"** [1:05:37–1:05:49]; nhóm "Mua hàng - Tệp" có cảnh báo "Nhóm quảng cáo này có 1 lỗi" liên quan "Đối tượng tương tự (VN, 1%) - mua hàng" (⚠ không đọc đủ chữ) [1:05:37]; chiến dịch đã tắt như "Zoom Content AI - chuyển đổi", "Zoom remarketing retargeting", "Tools đồng bộ dataset" — "Tất cả mọi người mình chạy kiểu đấy hết" [1:05:53–1:06:12]; nhóm "Zoom Content AI - chuyển đổi - video": ngân sách ngày 500.000 ₫ [1:07:15].

## 12. Xem dataset `Mua hàng` và xác định "khách rớt ở tầng nào" [1:12:00–1:20:20]

### 12.1. CPM đắt khi tệp nhỏ (tiếp câu hỏi upload khách cũ) [1:12:00–1:13:30]

Theo giảng viên: tệp nhỏ (~1.000 người) "to" so với đối tượng thật; 10.000 người thì CPM thường ~10 lần so với chạy rộng (⚠ câu đầu mạch rời rạc, từ [1:12:02]) [1:12:02–1:12:25]. Khi đã xác định đúng một nhóm chỉ muốn hiển thị cho nhóm đó thì **CPM "tất nhiên phải đắt"** vì nền tảng tính tiền theo hiển thị [1:12:30–1:12:48]; trong ~1 triệu khách chỉ nhắm một nhóm nhỏ thì giá bị đẩy cao, "không có cách nào đào xuống" [1:12:55–1:13:05]; chạy 200.000–300.000/ngày là hết đối tượng, "có tiền mà không chạy được nữa" → đó là **retargeting khách hàng** [1:13:07–1:13:27]. (Đoạn [1:13:31–1:14:06] ASR đứt, bỏ.)

### 12.2. Xem dataset `Mua hàng` trên Trình quản lý sự kiện [1:14:17–1:15:00] (frame 092–094)

Giảng viên chỉ cách xem số lượt mua: chọn khoảng thời gian, bấm sự kiện **Mua hàng** → thấy số lượng đã up; "bạn up lên đâu thì vào phần data set xem bạn áp sự kiện gì" [1:14:28–1:14:56]. Màn hình (chép phần đọc được; dataset của tên miền giảng viên, ID không chép):

- Tab `Tổng quan`, `Thử nghiệm sự kiện`, `Chẩn đoán`, `Lịch sử`, `Cài đặt`; khoảng ngày `28 Tháng 9, 2024 – 25 Tháng 10, 2024`.
- Dòng **Mua hàng** (`Hoạt động`): `2 nhóm quảng cáo`; chất lượng `7.0/10` + `Nên cập nhật`; `1K`; "Lần nhận gần đây nhất: 1 giờ trước". Khối "Lượt chuyển đổi được báo cáo thêm" `từ API Chuyển đổi (máy chủ)`; khối "Hoạt động so khớp nâng cao" `từ pixel (trình duyệt)`, `Chế độ thiết lập: Tự động & thủ công`: "16% số sự kiện Mua hàng của bạn đang nhận được thông tin khách hàng đã băm sau đây thông qua quy trình thiết lập tính năng So khớp nâng cao: Email, Họ, Mã ZIP, Số điện thoại, Tên." `Thông số`: "value, currency và 6 thông số khác".
- Sự kiện bên dưới: `Hoàn tất đăng ký` (8.7/10, `220`), `Thêm vào giỏ hàng` (`180`), `ScrollDepth_50_percent` (`1.9K`), `TimeOnPage_10_seconds` (`1.7K`).
- Frame 093 [1:14:48]: "Tổng quan về sự kiện" — tổng sự kiện nhận **trên trình duyệt 969, trên máy chủ 47**; thẻ "Tỷ lệ sự kiện phù hợp: Máy chủ đang gửi ít hơn 922 sự kiện so với trình duyệt"; "Chất lượng so khớp sự kiện" **7.0/10**; "Bỏ trùng lặp sự kiện — Chưa đạt mức tốt nhất"; "Độ mới của dữ liệu — Không có". Giảng viên **không bình luận** các con số này, chỉ dùng để chỉ chỗ xem số lượt mua.

### 12.3. Khách rớt ở tầng nào → làm nội dung đúng tầng [1:15:03–1:19:09] (frame 095–100)

- Giảng viên bảo ai học STTTv4 đã học phần nâng cao hơn có thể bỏ qua; ai chưa tiếp cận thì xem giải thích "đơn giản nhất" [1:15:16–1:15:38].
- Mở blog "**Content Marketing Funnel – Phễu marketing trên social**" (blog của giảng viên, đăng 05/07/2022; ảnh bìa phễu Visitor / TOFU / MOFU / BOFU / Customer) [1:15:54]. Đoạn dừng lại (frame 099 [1:18:20], nguyên văn):
  - Tiêu đề **"Trong giai đoạn chuyển đổi"**: "Hành vi mua sẽ quyết định một phần nhờ vào content đúng thời điểm, đúng nơi, đúng lúc." "Mỗi giai đoạn của chu kỳ mua hàng có một bộ câu hỏi cụ thể mà khách hàng tiềm năng của bạn thường sẽ hỏi khi họ tiến lên một giai đoạn khác cao hơn trên phễu." "Mục tiêu chính của phễu marketing là đưa khách hàng tiềm năng của bạn từ chỗ hoàn toàn không biết về vấn đề hoặc giải pháp cho vấn đề của họ, đến mức họ có thể đưa ra quyết định mua hàng sáng suốt nhất." "Tóm lại bạn cần phải tạo ra:" Content hỗ trợ nhận thức · Content hỗ trợ đánh giá · Content tạo điều kiện chuyển đổi: **Giảm giá**, **voucher** …
  - Bảng **MOFU – Middle of Funnel** / **BOFU – Bottom of Funnel** (chữ nhỏ, đọc một phần): MOFU "Khách hàng tìm hiểu sản phẩm có phù hợp như cầu, sở thích hay không / Phân biệt tính năng sản phẩm / So sánh sản phẩm cùng loại, cùng phân khúc giá / …"; BOFU "Kích thích hành động của khách hàng / Giảm giá (theo ngày, theo giờ) / Giành riêng cho từng nhóm khách hàng / Cam kết từ brand / Chứng thực từ cơ quan chức năng / CTA mạnh, mục đích rõ ràng (mua ngay, nhận ngay …)". (Bảng nội dung theo giai đoạn phễu đầy đủ: **Bài 03 mục 4**.)
- Lập luận theo giảng viên [1:16:00–1:18:50]: xác định khách rớt ở **tầng nào** (đầu, giữa hoặc cuối), **mỗi tầng một loại nội dung** [1:16:00–1:16:26]. Trên bảng Lark (nét bút đỏ, frame 098 & 100): **1 = Content, 2 = Thông tin liên hệ, 3 = Mua hàng** là các tầng phễu [1:16:57–1:17:02]; chỉ xem content không xuống → rớt tầng 1; để lại thông tin mà không mua → rớt tầng 2; quan tâm **hai phần đầu** [1:17:02–1:17:33]. Xem quảng cáo mà không vào → rớt tầng đầu → kiểm tra lại content [1:18:28–1:18:35]; để lại thông tin rồi gọi/nhắn lại mà rớt → **thông tin mình gửi lại chính là vấn đề** [1:18:36–1:18:50]. Xác định xong → **làm nội dung của phần đó rồi chạy lại** [1:18:17–1:18:22]. Sơ đồ này trùng mục 9.1 (đã thêm số 1/2/3 bằng bút đỏ), không lặp lại.
- Hai hộp Retargeting/Remarketing hiện lại (frame 096–098 [1:16:42; 1:17:36]) trùng mục 4.4.

### 12.4. Khách phải tư vấn lâu — đẩy event sớm + đặt cọc [1:19:09–1:20:20]

- Câu hỏi (đọc từ chat): khách để lại thông tin và phải tư vấn một thời gian, có cách nào update sự kiện không [1:19:09–1:19:14]. Giảng viên: thuộc dòng **dịch vụ / đắt tiền / cần thời gian tư vấn** (spa, thẩm mỹ, xe…) [1:19:21–1:19:33].
- Mẹo (theo giảng viên): **up dữ liệu ngay khi khách để thông tin** — "up lên là **hoàn tất đăng ký**"; khi chốt, cố cho khách **đặt cọc số tiền nhỏ (10.000 / 20.000 / 50.000)** để kích thích hành vi mua; **khi đặt cọc mới đẩy sự kiện "mua hàng"** [1:19:44–1:20:15]. Giảng viên nói sẽ nói kỹ trong khoá khác (⚠ ASR "Super SV2") [1:20:16–1:20:20]. **Meta** không hướng dẫn riêng về tiền cọc — xem mục 14; nguyên tắc không đẩy "mua hàng" khi chưa là đơn thật: **Bài 14 mục 1**.

## 13. Q&A [1:08:41–1:46:36]

Quy ước (theo giảng viên): chỉ trả lời khi **(1) đã làm** hoặc **(2) biết là làm được**; ngoài đó nói "không biết" [1:08:57–1:09:28].

### 13.1. Upload khách cũ lên không tiếp cận hết? [1:09:51–1:12:00]

- Câu hỏi: remarketing khách cũ bằng ads thì không tiếp cận được hết — sao? [1:09:51–1:10:07].
- Theo giảng viên: bình thường, phụ thuộc cách upload; **upload đủ thông tin** thì hệ thống mới **khớp** được dữ liệu với đúng khách; chỉ SĐT thì không đủ; "phải tầm **10 chỉ số** cho khách hàng cũ" [1:10:09–1:10:38]. Danh sách giảng viên đọc [1:11:05–1:11:25]: 1 họ tên; 2 số điện thoại; 3 (ASR "số tiền" = **email**); 5 IP; 6 FBC; 7 FBP; 8 thành phố; 9 mã zip; 10 quốc gia — **không có số 4 trong lời đọc** (⚠, giảng viên nhảy từ 3 sang 5 nên thực tế đọc 9 mục). Độ khớp cao thì mới nhận ra khách; upload không bao giờ khớp 100% (có tỷ lệ rớt) nên số trong tệp luôn nhỏ hơn số upload [1:11:25–1:12:00].
- **Meta (chuẩn):** không có yêu cầu "tối thiểu 10"; xem mục 14 hàng 4–5. Tiếp: CPM đắt khi tệp nhỏ — mục 12.1; data cũ → dataset: **Bài 05 mục 5**, **Bài 15 mục 5**, **Bài 19 mục 7**.

### 13.2. Ngân sách, Advantage+, nội dung [1:20:20–1:23:30]

- Ngân sách cao hay thấp "không quan trọng"; số người đăng ký nhiều thì tăng tiền, ít thì "lấy tiền đâu mà chạy" [1:20:30–1:21:06] (⚠ tóm tắt, transcript rời rạc).
- **Không chạy Advantage+** [1:21:08–1:22:08]: phân phối kiểu đó **không control được**; "trường phái của mình": cái gì control được thì control, cái không thì hạn chế hoặc tìm cách control rồi mới dùng ("làm chủ con dao gọt hoa quả"); cách hiệu quả với mô hình của giảng viên **chưa chắc hiệu quả cho người khác** [1:21:27–1:21:56]. ⚠ ASR "advanced" — có thể là Advantage+; xem mục 16.
- Chạy thả thì phải **làm nhiều nội dung**: một sản phẩm có ~chục vấn đề khác nhau, mỗi khách một vấn đề; làm nội dung trả lời hết là có tuyến nội dung rất nhiều [1:22:21–1:23:10]; trong 100 khách mới sẽ có vài người cùng quan tâm → vô hình chung giải quyết luôn [1:23:14–1:23:29].

### 13.3. Retargeting bằng dataset có áp dụng cho Mess không? [1:23:38–1:25:00]

Câu hỏi: retargeting bằng dataset với chuyển đổi thì được, còn Mess thì không? Giảng viên: chạy Mess khá nhiều; có link để khách vào web chat là một đoạn hội thoại chứa thông tin → khách ra ngoài vẫn thấy quảng cáo, vẫn tới đúng đối tượng [1:24:00–1:24:57] (⚠ transcript rất rời, chỉ là tóm tắt ý). Nội dung đẩy dataset từ Mess: mục 13.6.

### 13.4. Remarketing khó hơn retargeting; lưu dataset ở đâu; spam [1:25:15–1:29:34]

- Theo giảng viên: hiểu bản chất thì cả hai "không quá khó"; **remarketing khó hơn** vì làm nội dung hay, gọi sale, chạy dài mà khách không đặt thì không làm sao được; hiện giảng viên **ít dùng remarketing** [1:25:22–1:26:22].
- "Lưu dataset trên AWS ổn không?" → dataset là **hệ thống dataset của Facebook** (máy chủ Facebook), chỉ có một chỗ lưu [1:26:26–1:26:47].
- Spam/bắn lại khách cũ: giảng viên kể đợt viral 2017–2018 (bot trong Mess, tặng quà…), ai cũng bắn lại tệp cũ → thị trường nhắn tin "đi xuống dã man" [1:26:49–1:27:34].
- Kết luận theo giảng viên: quan trọng là **tuyến nội dung trả lời vấn đề khách hàng**; nội dung chạy đi chạy lại hoặc **cắt ghép "xào" từ một video gốc** thì "đừng làm" — khách xem 1–2 lần đã nhớ [1:28:11–1:28:45]; người học yếu ở **creative/nội dung**; **nội dung chiếm phần nhiều, quảng cáo ~30%**; phân phối quảng cáo không control được, chỉ control được chất lượng nội dung [1:28:52–1:29:34].

### 13.5. Tăng ngân sách [1:29:35–1:30:36]

Theo giảng viên (kinh nghiệm cá nhân): **không tăng "bục phát"**; tạo nhiều campaign vài trăm nghìn rồi **nâng dần**, chấp nhận ~1 tuần để lên mức mong muốn [1:29:53–1:30:26]; hoặc tách nhiều tài khoản (giảng viên chạy 2 tài khoản) [1:30:09–1:30:19]. Chạy bục phát thì "bao giờ cũng dễ" gặp vấn đề (⚠ ASR mơ hồ) [1:30:29–1:30:36].

### 13.6. Nhiều page – một dataset? [1:30:42–1:31:20]

Theo giảng viên: dataset đẩy từ **Mess** thì **mỗi page chỉ gắn 1 dataset** — page nào đi page đấy, không dùng dataset này cho page khác. Nếu dùng "thủ đoạn khác để up chéo" thì dùng được và nếu up được thì ông khuyên nên dùng nhưng "hơi ma giáo một tí" [1:30:50–1:31:19]. Ông cũng nói có đẩy sự kiện tin nhắn lên dataset nhưng chỉ lên **dataset của đúng page**, "có test nào đẩy test đấy, không đẩy chéo" [1:37:57–1:38:18]. **Meta:** mục 14 hàng 11; đính chính "up chéo" ở **Bài 12 mục 4**.

### 13.7. Giai đoạn máy học (learning) [1:31:20–1:43:50]

- Sản phẩm khó chốt, 7 ngày không đủ để máy học: theo giảng viên sản phẩm **quá đặc thù / khó chốt** thì máy học không kịp là đúng, sản phẩm **dễ** thì học kịp; chạy 100.000–500.000/ngày thoải mái; số event cần để học "10 hay 50… chắc là 50" (**giảng viên không chắc**) [1:31:26–1:32:04]. **Meta:** khoảng **50 kết quả trong tuần sau chỉnh sửa lớn gần nhất** — mục 14 hàng 10.
- Tắt quảng cáo rồi chạy lại: theo giảng viên "bên Facebook nói" nếu **đã học xong** thì trong **1 tuần kể từ khi tắt** không học lại, **sau 1 tuần thì học lại**; "còn thực tế mình không biết" [1:32:16–1:32:35] — **chưa xác minh**.
- 50 đơn/tuần không được? → "nghe sao sao", xem lại giảm giọt/mọi người drop ở đâu [1:32:46–1:33:12].
- Người hỏi bán **dịch vụ thiết kế (web/logo…)**: mẹo giảng viên — nếu chạy chuyển đổi, **chạy "hoàn tất đăng ký" trước**; khi dataset có **nhiều lượt mua** (đã up lượt mua) thì **chuyển sang chạy lượt mua** [1:34:10–1:34:54]. Máy học xong "vẫn tù" (chạy vẫn không tốt): máy học xong chỉ đỡ hơn, có nhiều biến số [1:34:59–1:35:14].
- Giảng viên mở bảng **Nhóm quảng cáo** (mục 15 và 15.1) so sánh nhóm chưa hoàn tất máy học mà hiệu quả hơn nhóm đã hoàn tất: máy học "mình cũng không thể control"; nhóm nào ngon thì **để nguyên**; "máy học phiên phiến" [1:35:20–1:37:56].
- Giảng viên **không thấy chạy theo Advanced/máy học hiệu quả**, coi như chỉ số so sánh [1:39:37–1:39:57]. Lý do: trong 7 ngày máy học nhóm khách này ít mua hoặc cần thời gian xem xét → sau 7 ngày mới có mua; **7 ngày chỉ là "đo"**; chỉ số giúp **nhìn ra vấn đề chứ không giải quyết toàn bộ** [1:39:57–1:40:34]. Máy học "chỉ là một bộ đếm"; kéo dài thời gian/chạy thêm campaign thì khách vẫn phát sinh mua — **vẫn là khách của mình**; "mọi thứ chỉ là tiền đè" [1:41:25–1:42:30].

### 13.8. Đẩy dataset từ POS; chỉ có tên + SĐT [1:42:32–1:43:50]

- Câu hỏi: đẩy dataset từ POS lên có giá trị không, vì chỉ có tên (…) [1:42:32–1:42:43]. Giảng viên: chạy quảng cáo tin nhắn và chốt đơn trên **Pancake** (⚠ ASR "ban cách"/"podcast") → nối thẳng POS với dataset thì **mỗi lần chốt đơn, dữ liệu đẩy thẳng lên dataset** [1:42:44–1:43:05]. Nếu **chỉ có tên + SĐT** thì **tốt nhất đừng áp (upload)** — "mệt, chạy phí tiền, không quyết định được gì" [1:43:05–1:43:14]; cốt yếu dataset là để chạy đúng đối tượng hơn [1:43:26–1:43:29]. Khớp **Bài 14 mục 1–2** (chỉ đẩy đơn thật).

### 13.9. Kết buổi [1:43:50–1:46:36]

- Buổi kéo dài gần 2 tiếng (8h30 → ~10h30), có record [1:43:53–1:44:31]. Người đã đăng ký STTTv4 được giảng viên cập nhật trực tiếp; người ngoài nhận **link** lấy **mã kích hoạt** xem lại qua tin nhắn page; giảng viên hứa gửi hướng dẫn khoảng thứ Hai [1:44:35–1:45:13]. Ông khuyên xem video cùng cách làm thực tế [1:45:16–1:45:26]; nhắn page thì "không ai check" nên liên hệ qua Zalo của giảng viên [1:45:54–1:46:24] (số điện thoại không chép). "Bye bye mọi người" [1:46:35].

## 14. Meta (chuẩn)

Đã đối chiếu bằng cách đọc nội dung trang tài liệu Meta trong lần viết ghi chú này (link theo cùng đường dẫn `developers.facebook.com/documentation/…` như các bài trước).

| Điểm trong bài | Tài liệu Meta | Kết luận |
|---|---|---|
| RTGT trên slide là "cookie, pixel, dataset theo dõi" hiển thị quảng cáo lại [05:21–08:55; 32:38]; RMKT/RTGT là hai khái niệm khác nhau (định nghĩa **theo giảng viên**) | [Website custom audiences](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/website-custom-audiences) · [Engagement custom audiences](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/engagement-custom-audiences) | Meta dựng nhóm "retarget" bằng **custom audience**: từ hành vi web (pixel; có thể tạo từ sự kiện **Conversions API**), từ tương tác (video, Page, Instagram…), có **quy tắc loại trừ**. Các trang này **không định nghĩa** "remarketing vs retargeting" và **không nhắc "cookie"** — hai định nghĩa trong bài là **cách phân loại của giảng viên**, **chưa có thuật ngữ Meta tương ứng được xác minh** |
| Nhắn lại sau 24h; "đeo bám" 5 phút…10 giờ [33:50–34:48]; "sau 24h dùng tools bắn" [44:28–44:41; 1:17:36] | [Messenger send messages](https://developers.facebook.com/documentation/business-messaging/messenger-platform/send-messages) | **Khoảng thời gian nhắn tin chuẩn thường 24 giờ**; nếu người dùng nhắn tin đầu tiên sau khi bấm quảng cáo **Click đến Messenger / Click đến Direct** thì **tới 7 ngày**; tin trong cửa sổ có thể chứa nội dung quảng cáo. Nhãn "24h" trên bảng đúng cho trường hợp thường, **không phải luôn đúng** |
| "Sau 24h thì dùng tools bắn" (gạch chéo, "dễ die page") | Như trên | Ngoài cửa sổ chuẩn, tin phải dùng **Message Tag** đúng trường hợp được phép và **không chứa nội dung quảng bá** (giao dịch, ưu đãi, phiếu giảm giá, chiết khấu); Human Agent cho trả lời thủ công trong 7 ngày; dùng sai tag thì Page có thể bị **hạn chế gửi tin**. Meta nêu tin quảng bá ngoài cửa sổ nên dùng **Tin nhắn được tài trợ** hoặc **Thông báo một lần**. → Việc giảng viên **tự gạch bỏ** cách này là **đúng hướng Meta**; "bắn" nội dung khuyến mãi ngoài cửa sổ bằng tool **không hợp chuẩn**. Giá Zalo và "cấp 3": **không phải Meta, chưa xác minh** (nằm ngoài tài liệu) |
| Upload khách cũ cần "~10 chỉ số/trường" để khớp; liệt kê họ tên, SĐT, email, IP, FBC, FBP, thành phố, zip, quốc gia [1:10:36–1:11:25] | [Customer information parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/customer-information-parameters) · [Customer file custom audiences](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/custom-audiences) | Với **Conversions API**: "phải cung cấp **ít nhất một** tham số `user_data`" đúng định dạng — **không có ngưỡng 10**. Với **tệp danh sách khách hàng** (Custom Audience): Meta khuyến nghị **multi-key matching** (gửi nhiều khoá, vd `EXTERN_ID`, `LN`, `FN`, `EMAIL`) để **tăng tỷ lệ khớp**; khoá gồm `EMAIL`, `PHONE`, `GEN`, `DOBY/M/D`, `LN`/`FN`… — **không thấy** `IP`/`FBC`/`FBP` trong schema này (đó là tham số sự kiện CAPI). Kết luận: "10" là **kinh nghiệm/diễn đạt của giảng viên, không phải yêu cầu Meta**; hướng "nhiều khoá → khớp tốt hơn" **đúng** |
| Chuẩn hoá khi gửi PII [1:11:05–1:11:25] | Customer information parameters (như trên) | `em`/`ph`/`fn`/`ln`/`ct`/`st`/`zp`/`country`: **băm SHA-256** sau chuẩn hoá; `ph` **phải có mã quốc gia** (bỏ số 0 đầu); `client_ip_address`, `client_user_agent`, `fbc`, `fbp`: **không băm**. Chi tiết: Bài 14 mục 9, Bài 19 mục 7 |
| Tạo tệp video theo mốc xem ≥ 50/60/70/80% hoặc xem hết [58:36–1:00:24] | [Video & carousel ads / engagement audiences](https://developers.facebook.com/documentation/ads-commerce/marketing-api/guides/videoads) | Meta liệt kê sự kiện video: `video_watched` (≥3 giây), `video_view_10s`, `video_view_15s`, `video_view_25_percent`, `video_view_50_percent`, `video_view_75_percent`, `video_completed` (**95%**). **Không có 60%/70%/80%** — UI trong video khớp 3s/10s/15s(ThruPlay)/25/50/75/95%. Các mốc 60/70/80 giảng viên nêu chỉ là **ví dụ miệng**, không chọn được trong công cụ |
| Giữ chân đối tượng tệp Page 365 ngày (mặc định trên UI) [1:01:09–1:01:35]; "đã mua sau khi nhắn tin" | Engagement custom audiences | Tương tác **Page** tối đa **730 ngày** (Instagram business profile 730; Lead Gen Ads 90; Shopping 365); UI mặc định 365 là **trong giới hạn**. Engagement audience hỗ trợ **nhiều quy tắc bao gồm + loại trừ**, có `page_messaged`. Tuỳ chọn "đã mua hàng sau khi nhắn tin" chỉ thấy trên **UI**, **không thấy** trong tài liệu đã đọc |
| Giữ chân tệp trang web (nhắc "tỷ lệ giữ chân theo số ngày") [1:00:54–1:01:33] | [Website custom audiences](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/website-custom-audiences) | Tham số `retention_days` ghi **1–180 ngày**, prefill tối đa **180 ngày**; **FAQ cùng trang ghi tối đa 365 ngày** (tài liệu tự **không nhất quán** — chưa chốt được; coi 180 là giới hạn tham số API và xác nhận lại trên UI trước khi dựa vào) |
| **Chạy thẳng vào dataset, không cần tạo tệp / loại trừ**; "tạo tệp chả khác gì chạy thả" [55:25–56:31; 1:01:57–1:08:36] | Các trang trên chỉ mô tả cách **tạo và loại trừ** audience; không có mô tả "chạy thẳng dataset" | **Chưa xác minh**; giảng viên tự ghi "kinh nghiệm cá nhân, chưa verify". Bài đo trong video là so sánh nội bộ của giảng viên (không kiểm soát biến). **Không dùng làm chuẩn**; Meta vẫn có và hỗ trợ audience tuỳ chỉnh/loại trừ |
| Dataset tự xét ai đã mua/chưa; pixel & CAPI cùng đẩy sự kiện [46:27–52:25]; sự kiện `Purchase`, `Lead`/hoàn tất đăng ký, `ViewContent`, `AddToCart` | [Meta Pixel reference](https://developers.facebook.com/documentation/meta-pixel/reference) · [Server event parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event) | Event chuẩn **tồn tại**: `Purchase` = "khi mua hàng được thực hiện hoặc hoàn tất thanh toán", `CompleteRegistration` = "khi hoàn tất form đăng ký", `Lead`, `ViewContent`, `AddToCart`; `event_time` tối đa **7 ngày** trước lúc gửi (quá hạn → lỗi cả request). Phát biểu "dataset **tự phân loại** đã mua/chưa mua" **không có trong tài liệu đã đọc** → **chưa xác minh** (chỉ đúng ở mức: bạn gửi event đúng thì có dữ liệu để lập/ loại trừ audience) |
| Đặt cọc 10/20/50 nghìn rồi mới đẩy "mua hàng" [1:19:59–1:20:15] | Meta Pixel reference (`Purchase`) | Meta định nghĩa `Purchase` là mua hàng/hoàn tất thanh toán, **không nêu riêng tiền cọc**; coi cọc là "mua" hay không là quyết định của nhà quảng cáo — **chưa xác minh**, nên thận trọng theo nguyên tắc chỉ đẩy giao dịch thật (Bài 14) |
| Số event để học "10 hay 50… chắc là 50"; "7 ngày học"; tắt <1 tuần không học lại [1:31:26–1:32:35; 1:39:57–1:40:34] | [About the learning phase](https://www.facebook.com/business/help/112167992830700) · [About Learning Limited](https://www.facebook.com/business/help/269269737396981) (nội dung lấy qua đoạn trích tìm kiếm của Help Center; trang không render qua công cụ đọc) | Help Center: học thường xong sau khoảng **50 kết quả trong tuần sau chỉnh sửa lớn gần nhất**; "Learning limited" khi khó đạt ~50 sự kiện/tuần. → "**50**" và cửa sổ "**1 tuần/7 ngày**" **khớp**; "10" **không** thấy. **"Tắt dưới 1 tuần thì không học lại, sau 1 tuần thì học lại" chưa xác minh** (trang "Significant edits and learning phase" không đọc được nội dung) |
| **1 page = 1 dataset** cho sự kiện Mess; "up chéo" được [1:30:50–1:31:19; 1:37:57–1:38:18] | Đã đối chiếu ở **Bài 12 mục 4** (Conversions API for Business Messaging) | **Khớp**: page đã có dataset thì API trả về đúng dataset đó; "up chéo" bằng cổng website với đơn chốt trong chat là **khai sai `action_source`** — xem Bài 12 mục 4. Chưa re-fetch trang này trong bài hiện tại |
| Không chạy Advantage+ vì không control được [1:21:08–1:22:08] | Màn hình Ads Manager (frame 071) | Tài liệu Meta developers đã đọc không bàn về lựa chọn này; UI nêu "Advantage+ audience" cho **phép đặt giới hạn để kiểm soát**. Đây là **quan điểm vận hành của giảng viên**, **chưa xác minh** là đúng/sai về hiệu quả |
| POS nối thẳng dataset, chỉ có tên + SĐT đừng up [1:42:44–1:43:14] | Customer information parameters + Bài 14 | Nhất quán: sự kiện cần **đủ tham số khớp** (ít nhất 1 hợp lệ, càng nhiều càng tốt); chỉ tên+SĐT là **ít khoá**, hiệu quả khớp thấp — là suy luận, không phải số liệu Meta |

Nguồn: [Meta — Messenger send messages](https://developers.facebook.com/documentation/business-messaging/messenger-platform/send-messages); [Meta — Customer information parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/customer-information-parameters); [Meta — Server event parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event); [Meta — Meta Pixel reference](https://developers.facebook.com/documentation/meta-pixel/reference); [Meta — Customer file custom audiences](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/custom-audiences); [Meta — Website custom audiences](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/website-custom-audiences); [Meta — Engagement custom audiences](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/engagement-custom-audiences); [Meta — Video & carousel ads](https://developers.facebook.com/documentation/ads-commerce/marketing-api/guides/videoads); [Meta Business Help — Learning phase](https://www.facebook.com/business/help/112167992830700).

**Chưa xác minh (không Meta nào xác nhận trong lần đọc này):** "chạy thả thẳng dataset"; "dataset tự phân loại"; tắt <1 tuần không học lại; cọc = Purchase; giá Zalo ~300 đồng/tin, "cấp 3" ~3–4 triệu; đánh giá Advantage+ "không control"; mọi con số hiệu quả/ngân sách/doanh nghiệp của giảng viên.

## 15. Nội dung xác nhận hoặc bổ sung từ màn hình

- **[02:01–35:04]** Mind map Zoom Whiteboard "Zoom 26/10/2024" (tab "RMKT 26/10/2024 – Lar…" và "Zoom: Remarketing Re…"), zoom 105% → 204% → 164% → 131% → 84% (frame 001–028). Sidebar trái là app Lark; webcam giảng viên góc trên phải. Nhánh "Ứng dụng cả 2 trong thực tế" và "Nguyên tắc của" ban đầu thu gọn (đánh dấu **5** và **5**) [08:55, frame 004]; mở ở [09:43] (4 node, mục 5) và [32:28–32:38]; node "thực tế" thêm lúc [17:38] rồi màn hình đứng yên tới [23:27]. Board thứ hai "Cách mình dùng trong thực tế" (mình có gì **5** / mình dùng gì **2**) từ [35:04] (frame 027). Số **5**/**2** có thể là số node con ẩn (⚠).
- **[40:26–53:54]** Bảng Lark flow (mục 9) + nét bút đỏ khoanh "Thông tin liên hệ", "Mua hàng", **Dataset** [44:53–52:25]; gạch chéo "Sau 24h thì dùng tools bắn" [45:07]. Frame 055 [53:54] zoom-out: mind map "Zoom 26/10/2024" với nhánh "Nguyên tắc của" và "Ứng dụng cả 2 trong thực tế" (⚠ chữ nhỏ).
- **[59:55–1:07:15]** Ads Manager: hộp thoại tạo tệp (mục 11.1), bảng chiến dịch, nhóm quảng cáo, bài Facebook (mục 11.2).
- **[1:14:30–1:15:00]** Trình quản lý sự kiện (mục 12.2); danh sách dataset của giảng viên (ID không chép).
- **[1:15:50–1:19:08]** Blog (menu BÀI VIẾT, LARKSUITE, N8N, REVIEW SÁCH, GROUPS FB, KHÓA HỌC, ADMIN) + bài Content Marketing Funnel (mục 12.3) + whiteboard Lark zoom 131%/105%.
- **[1:22:25–1:29:13; 1:32:08–1:33:38; 1:38:41–1:46:36]** chỉ có webcam giảng viên, không có nội dung học mới (frame 101–104; sau frame 110 không còn ảnh mới).

### 15.1. Bảng "Nhóm quảng cáo" minh hoạ máy học [1:35:20–1:37:57] (frame 107–109, khoảng ngày 1/3/2023 – 26/10/2024)

Giảng viên chọn 3 nhóm (đã tích) và so sánh [1:36:56]; một số cột bị cuộn khỏi khung nên **không đầy đủ**. Chép nguyên văn các hàng đọc được:

| Nhóm quảng cáo | Tần suất | Click liên kết | Chi tiêu | Ngân sách | CPM | CTR (tất cả) | Lượt mua | Chi phí/lượt mua |
|---|---|---|---|---|---|---|---|---|
| Chia sẻ kinh nghiệm | 1,30 | 11 | 88.256 ₫ | 300.000 ₫/ngày | 67.320 ₫ | 5,95% | — | — |
| Leak | 1,72 | 1.103 | 4.241.262 ₫ | 300.000 ₫ | 55.098 ₫ | 4,91% | 197 | 21.529 ₫ |
| Lộ trình để trở thành Digital Marketer ✓ | 3,43 | 57 | 1.594.108 ₫ | 100.000 ₫ | 52.630 ₫ | 7,85% | 40 | 39.853 ₫ |
| quảng cáo chạy liên tục cả năm trời mà không … | 4,15 | 183 | 5.505.644 ₫ | 300.000 ₫ | 83.648 ₫ | 9,01% | 75 | 73.409 ₫ |
| Đây là nội dung được tách ra từ khóa Member… ✓ | 5,02 | 212 | 2.127.818 ₫ | 100.000 ₫ | 89.476 ₫ | 2,75% | 24 | 88.659 ₫ |
| Đừng làm nhân viên chạy ads nữa ✓ | 2,59 | — | 2.525.477 ₫ | 100.000 ₫ | 67.816 ₫ | 9,79% | 21 | 120.261 ₫ |
| Chia sẻ kinh nghiệm | 6,40 | 2.559 | 13.508.053 ₫ | 100.000 ₫ | 81.683 ₫ | 8,66% | 198 | 68.222 ₫ |
| Mua hàng Dataset - Advantage | 2,78 | 1.669 | 8.538.972 ₫ | 100.000 ₫ | 77.978 ₫ | 9,51% | 418 (Meta: 224) | 20.428 ₫ |
| Tools Dataset Facebook Ads | 3,56 | 217 | 1.047.339 ₫ | 400.000 ₫ | 110.677 ₫ | 7,35% | 1 | 1.047.339 ₫ |
| Temu | 1,20 | 10 | 140.430 ₫ | 400.000 ₫ | 179.578 ₫ | 14,19% | — | — |
| Temu | 1,20 | 13 | 139.603 ₫ | 300.000 ₫ | 127.259 ₫ | 9,85% | — | — |
| Temu | 1,14 | 17 | 97.633 ₫ | 200.000 ₫ | 104.420 ₫ | 9,20% | — | — |

Hàng tổng "Kết quả từ 66 nhóm quảng cáo": tần suất 5,45; click 11.235; chi tiêu 86.975.753 ₫; CPM 73.924 ₫; CTR 6,82%; lượt mua 2.309 (Meta: 741); chi phí/lượt mua 37.668 ₫ [1:37:02]. Giảng viên chỉ vào các nhóm ("chưa hoàn thành giai đoạn máy học") nhưng **không nêu rõ nhóm nào/giá trị nào** [1:36:35–1:37:14]; việc ghép "3 hàng đã tích = nhóm chưa xong máy học" là **suy luận từ ảnh** (⚠). Cột "Lượt mua" (418) khác cột "Lượt mua trên Meta" (224) ở hàng "Mua hàng Dataset - Advantage" và hàng tổng — giảng viên không giải thích.

**Đã lược bỏ (secrets/PII):** ID tài khoản quảng cáo, ID dataset, tên Trang/BM trong danh sách chọn, URL/link khoá học trong bài FB, số điện thoại Zalo giảng viên đọc ra [1:46:17], danh sách tin nhắn/thông báo trên thanh bên, tên người tham gia Zoom khác.

## 16. Điểm đã xác minh / cần xem lại

**Đã đối chiếu và sửa so với bản nháp các phần**
- Mốc thời gian ≥ 1 giờ trong nháp phần 3 ghi dạng `mm:ss` (vd 74:56, 96:56) đã **đổi sang `h:mm:ss`** theo transcript (1:14:56, 1:36:56).
- Nháp phần 1/2/3 lặp các hộp định nghĩa Retargeting/Remarketing, mind map flow và bảng Meta 24h → đã **gộp một lần** (mục 4.4, 9.1, 14).
- Danh sách "10 tham số" (transcript [1:11:05–1:11:25]): đối chiếu lại — giảng viên đọc **9 mục** (nhảy từ 3 sang 5), nên "10" là con số ông nói chứ không đếm khớp.
- "Số tiền" = **email** (ASR), "mét" = Messenger, "tẹp/tệp" = tệp, "đa phép/data xét" = dataset, "ZNF" = ZNS, "STV4/STDV4/KTV4" = **STTTv4**, "ban cách/podcast" = Pancake.
- Ngưỡng video 70% là mốc TOFU giảng viên dùng ở **Bài 01 mục 5** (trên Meta chọn mốc 75%); xem mục 14 hàng video.

**⚠ Cần xem lại / không chắc**
- [00:16–00:56] "STTTv4/STDV4"; [01:16] "tết gióc thắng.com" (có thể là website giảng viên, **không xác định**); [01:09] "Ngày trên 5 lần"; [06:24–06:26] "dùng tôn / dùng thủ thật" (không kết luận về token); [14:20] "page răng răng râm con"; [14:55] "đầu mối của quảng cáo"; [24:55] "về công đại học"; [35:47–35:54] "trái đâm dép … noti edu".
- [07:44] / [15:59] giảng viên **đổi lẫn** remarketing ↔ retargeting (mục 4.2, 5.2).
- [22:22] "giao lộ cá nhân"; [31:36] "cấp 3" (ZNS/OA?); [31:50–32:03] "Nhân Pét / vác một cái tôn / … chết bếp" — hiểu là dùng page + token, bị quét thì chết page (**[INFERENCE]** từ ASR).
- [36:00–36:26] mở đầu phần "cách mình dùng" ASR rối; [1:13:31–1:14:06] đứt.
- [50:32–50:38] "comeback payment" = "hoàn tất thanh toán"? không chắc tên event.
- [1:01:09–1:01:35] "đã nhấn tin cho **phép**" = page; "đại dân tin" không rõ.
- [1:05:37–1:05:47] cảnh báo lỗi nhóm "Mua hàng - Tệp" chưa đọc đủ.
- [1:20:16] "Super SV2"; [1:19:49–1:20:48] giảng viên đọc câu hỏi chat, một số chữ ASR sai (" 45", "Thắng vừa nói"); [1:20:30–1:21:06] ý ngân sách chỉ là tóm tắt.
- [1:21:08] "advanced" có thể là **Advantage+** (khả năng cao) hoặc "advanced matching"; [1:39:37–1:39:57] cũng mơ hồ như vậy. Hàng "Mua hàng Dataset - **Advantage**" trong bảng (mục 15.1) cho thấy tên nhóm có chữ Advantage; không rõ nhóm đó có dùng đối tượng Advantage+ không — giảng viên không giải thích, **cần xem lại nếu cần đối chiếu với lời "không chạy Advantage+"**.
- [1:24:00–1:24:57] đoạn Mess/web chat rất rời; [1:38:46–1:39:29] "STTV14"/"mã 98%"/"pay tầm 30 hay 50" không rõ nghĩa.
- [1:36:30–1:37:14] thao tác trên Ads Manager kể rời; không xác nhận được nhóm nào "chưa xong máy học".
- [1:44:56] "mã kích hoạt" xem lại video: cổng nhận chỉ nói "nhắn tin trong page".
- Đã bỏ [1:44:00–1:46:36] khỏi nội dung màn hình (chỉ webcam).
