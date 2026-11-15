# Bài 19 — STTTv4.5: Mẹo 1

> Nguồn: `videos/Bài 19 STTTv4.5 – Mẹo 1.mp4` (09:22). Transcript: `transcripts/bai-19.md`. Ảnh màn hình: `frames/bai-19/` (3 khung hình sơ đồ Lark) + frame lấy thêm tại 01:00, 02:30, 04:00, 05:00.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **Meta** (Conversions API, Business Messaging), **lấy tài liệu Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 05](bai-05-huong-dan-lay-key-de-su-dung-meta-dataset.md) (chính luồng lấy key qua Messenger được dùng làm ví dụ), [Bài 11](bai-11-cac-thong-tin-quan-trong-can-chu-y-voi-dataset-messenger-tin-nhan.md), [Bài 16](bai-16-push-data-cu-tu-quang-cao-chuyen-doi-nay-len-ads-tin-nhan-khac.md)/[Bài 17](bai-17-push-data-cu-trong-tin-nhan-len-ads-chuyen-doi-khac.md) (chéo chuyển đổi ↔ tin nhắn), [Bài 18](bai-18-cach-retargeting-sieu-bam-khach-hang.md) (retargeting ngân sách thấp).

## 1. Tóm tắt

- Mẹo giảng viên "áp dụng rất lâu", hiện dùng nhiều ở doanh nghiệp của ông: **dẫn khách từ chuyển đổi (website) sang Messenger** (hoặc ngược lại) để khách nằm trong **cả Dataset web lẫn Dataset Messenger** → quảng cáo "bám" khách hơn [00:02–00:17, 02:26–03:11].
- Ví dụ chính là luồng của khoá học: đăng ký + thanh toán trên **website** (dataset web) → dữ liệu lưu vào **Data Sheet** (Google Sheets/NocoDB/SQL) → học viên vào **Messenger** nhập email + mã đơn hàng để **lấy tài liệu/key** (chatbot, dataset Messenger) [00:22–02:26].
- Rule chatbot: **url → Messenger → Yêu cầu nhập thông tin → Phone, email → (API) thông tin đơn hàng → Dataset → Lead / Mua hàng** [03:46–06:29].
- Theo giảng viên: muốn đẩy sự kiện lên dataset Messenger thì khách **phải để lại email hoặc SĐT**; dùng n8n gọi dữ liệu kiểm tra khách thật rồi đẩy **Lead** và **Mua hàng** [05:02–06:29].
- Chiều ngược (Mess → Chuyển đổi): gửi khách đã mua trong chat một **link web** (nhập mã đơn để bảo hành, xem hướng dẫn sử dụng…) — landing phải **gắn dataset** [07:22–08:12].
- Kết hợp với retargeting đa nội dung, ngân sách thấp (Bài 18) → retarget cả Mess lẫn chuyển đổi [08:13–08:43].
- ⚠ Đối chiếu Meta: sự kiện tin nhắn chỉ cần **page_id + PSID** (email/SĐT không bắt buộc); đẩy **Purchase** qua Messenger cho đơn **đã mua trên web** là sự kiện không xảy ra trong hội thoại và dễ **đếm trùng** với sự kiện web.

## 2. Sơ đồ (Lark, frame 001–003; chép nguyên văn)

```mermaid
flowchart LR
  U["User"] -->|"đăng ký"| W["Website/ Landingpage"]
  W --> DW["Dataset web"]
  W --> DS["Data Sheet"]
  DS --> M["Messenger"]
  U --> M
  M --> T["Lấy tài liệu"]
  M -->|"chatbot"| DM["Dataset Messenger"]
```

```mermaid
flowchart LR
  URL["url"] --> MS["Messenger"]
  MS --> YC["Yêu cầu nhập thông tin"]
  YC --> PE["Phone, email"]
  PE -->|"API"| TT["thông tin đơn hàng"]
  PE --> L["Lead"]
  TT --> D["Dataset"]
  D --> L
  D --> MH["Mua hàng"]
  CD1["Chuyển đổi"] --> ME1["Mess"]
  ME1b["Mess"] --> CD2["Chuyển đổi"]
```

## 3. Ví dụ: luồng lấy key của khoá học [00:22–02:26] (frame 001)

- Khi đăng ký khoá, học viên được hướng dẫn vào page để lấy key — giảng viên cố ý làm vậy để chính hướng dẫn đó là ví dụ cho mẹo này [00:22–00:34].
- Hành trình: người dùng đăng ký và thanh toán trên **website** → dữ liệu lưu vào data (Google Sheets, NocoDB hoặc nền tảng SQL khác) [00:37–01:02].
- Sau đó học viên được yêu cầu vào link Messenger để lấy key kích hoạt → website gắn **Dataset web**, Messenger gắn **Dataset Mess** [01:04–01:26].
- Trong Messenger, học viên nhập **email** và **ID đơn hàng** (trước đây giảng viên bắt nhập cả SĐT và email); email hoặc SĐT đều được — đó là thông tin liên hệ; **order ID** để biết thông tin ứng với đơn nào → gửi lại tài liệu [01:26–02:08].
- Nhờ vậy trên Mess có toàn bộ thông tin, **khớp được với dữ liệu web**, dataset bắt được giá trị đơn hàng đẩy lên [02:08–02:26].

## 4. Vì sao "bám" hơn [02:26–03:44]

- Khách mua trên web thì đồng thời có mặt trong **dataset Messenger** → về sau chạy quảng cáo được nhiều nội dung hơn [02:26–02:44].
- Doanh nghiệp đào tạo của giảng viên thường chạy **chuyển đổi**, gần như không chạy Mess (Mess toàn gắn bot, không tư vấn); còn các doanh nghiệp khác bên ông cho khách lấy thông tin trong Mess thì chạy **cả quảng cáo tin nhắn và chuyển đổi** đồng thời → dataset "bám rất kỹ" khách [02:44–03:11].
- Phần Mess liên quan chatbot; dùng **nền tảng chatbot** nào cũng được, làm đơn giản, không cần phức tạp [03:14–03:46].

## 5. Rule chatbot và đẩy sự kiện [03:46–06:29] (frame 002–003)

- Cấp một **URL** liên kết vào Messenger → người dùng bấm vào Messenger → bot **yêu cầu nhập thông tin** (phone, email) [03:49–04:15].
- Nhắc lại: dataset Mess chỉ cần **PSID** và **số tiền**; từ phone/email gọi **API** lấy **thông tin đơn hàng** rồi gửi về Dataset [04:22–04:52].
- Theo giảng viên: đẩy sự kiện người dùng lên dataset Mess thì người dùng **phải để lại email hoặc SĐT hoặc cả hai**; địa chỉ nhận hàng không cần vì "hệ thống Meta match được" — quan trọng nhất là có thông tin liên hệ [04:55–05:24].
- Trong luồng lấy key: chỉ yêu cầu nhập **ID đơn hàng + email** [05:31–05:41].
- Dùng **n8n** gọi dữ liệu, kiểm tra khách có thật không; thật thì đẩy lên dataset sự kiện **Lead** (để lại thông tin liên hệ), rồi thêm sự kiện **Mua hàng** vì khách đã mua trên website [05:43–06:29].

## 6. Áp dụng và chiều ngược [06:29–09:05]

- Phù hợp với: (1) **khoá học Zoom/online**, (2) **E-learning**, (3) **sự kiện**, hoặc ngành nào làm được phễu đưa khách vào Mess [06:38–07:03].
- Chiều **Chuyển đổi → Mess** như trên; thêm chiều **Mess → Chuyển đổi**: khi khách mua trong tin nhắn, gửi một **đường link** để khách nhập **ID đơn hàng** → website hiện thông tin khách → khách bấm submit (ví dụ form **bảo hành**, link **hướng dẫn sử dụng**) [07:05–08:02].
- Lưu ý: landing chuyển đổi **phải gắn dataset** — "mọi thứ phải gắn dataset hết" [08:02–08:12].
- Tóm lại khách "quanh đi quẩn lại" vẫn trong vòng dataset; kết hợp **retargeting** đa dạng nội dung, **co ngân sách xuống** → bám hơn nhiều so với retargeting bình thường, vì retarget cả Mess và chuyển đổi [08:13–08:43].
- Hy vọng học viên tạo được phễu "mưu hèn kế bẩn" lùa khách từ chuyển đổi vào Mess hoặc từ tin nhắn lên web [08:43–09:05].

## 7. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Khách nằm trong cả dataset web và dataset Messenger → retarget được từ nhiều nguồn | Một dataset nhận sự kiện từ web, app, offline, business messaging; Custom Audience tạo được từ sự kiện website và tương tác Messenger | **Khớp** về khả năng [INFERENCE]; hiệu quả "bám hơn" là kinh nghiệm giảng viên |
| Đẩy sự kiện Mess phải có email/SĐT | Business Messaging CAPI: bắt buộc `page_id` + `page_scoped_user_id`; email/phone là thông tin khách hàng **bổ sung** (băm) | ⚠ **Lệch**: không bắt buộc email/SĐT (chính Bài 11/14 chỉ dùng PSID + page ID); thêm email/SĐT giúp khớp tốt hơn [INFERENCE] |
| Sự kiện "Lead" khi để lại thông tin | Sự kiện business messaging hỗ trợ **`LeadSubmitted`**, `QualifiedLead`… | ⚠ **Lệch tên** (như Bài 11) |
| Đẩy thêm **Mua hàng** lên dataset Mess cho đơn **đã mua trên website** | Sự kiện tin nhắn "should only represent customer interactions that occur in the messaging thread"; cùng một đơn gửi 2 lần từ 2 nguồn khác `event_id`/`action_source` thì không được khử trùng | ⚠ **Lệch**: mua hàng không xảy ra trong hội thoại; rủi ro **đếm trùng** Purchase [INFERENCE] |
| Yêu cầu khách nhập email/SĐT/mã đơn trong Messenger | Thu thập dữ liệu người dùng trong Messenger phải tuân thủ chính sách nền tảng/Business Tools Terms (minh bạch, đúng mục đích) | **Bổ sung** |
| Landing phải gắn dataset | Sự kiện web gửi qua Pixel/CAPI gắn dataset | **Khớp** |

Nguồn: [Meta — Conversions API for Business Messaging](https://developers.facebook.com/documentation/ads-commerce/conversions-api/business-messaging); [Meta — Customer information parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/customer-information-parameters); [Meta — Deduplicate Pixel and server events](https://developers.facebook.com/documentation/ads-commerce/conversions-api/deduplicate-pixel-and-server-events); [Meta — Server event parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event); [Meta Business Tools Terms](https://www.facebook.com/legal/businesstech).

## 8. Nội dung xác nhận hoặc bổ sung từ màn hình

- Hai sơ đồ Lark (mục 2) chỉ có trên màn hình; được vẽ dần trong 6 phút đầu.
- Không có thông tin nhạy cảm trên màn hình. Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 9. Điểm đã xác minh / cần xem lại

- ASR: "Noity/IT/net" = Noti (doanh nghiệp đào tạo của giảng viên); "MET/mét/map" = Messenger; "kỹ hoạt/ký" = key kích hoạt; "n tấm n" = n8n; "list" = Lead; "AdWords" ⚠ = dataset; "Zomaline" ⚠ = Zoom/online; "co ngâm sách" = co ngân sách; "mail hèn kế bẩn" = mưu hèn kế bẩn; "truyền đổi" = chuyển đổi.
- ⚠ Video không demo chatbot, n8n hay Events Manager — chỉ sơ đồ.
- ⚠ Mâu thuẫn nội bộ: [04:28–04:36] nói dataset Mess chỉ cần PSID + số tiền, nhưng [04:55–05:13] nói bắt buộc email/SĐT.
