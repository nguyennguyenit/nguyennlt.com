# Bài 33 — DMT: Nguyên tắc chung khi đẩy dữ liệu lên dataset

> Nguồn: `videos/Bài 33 DMT – Nguyên tắc chung khi đẩy dữ liệu lên dataset.mp4` (12:14). Transcript: `transcripts/bai-33.md`. Ảnh màn hình: `frames/bai-33/` (10 khung hình; toàn bộ là một sơ đồ tư duy "Digital Marketing Technical" được mở rộng dần).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **Meta** (Conversions API), **lấy tài liệu Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 30](bai-30-day-data-cua-don-hang-mua-hang-tai-landingpage-website-len-dataset-mess.md) (đẩy Purchase vào dataset Mess từ Smax), [Super Ads Bài 4](../../super-ads-v1/notes/bai-04-dataset-va-capi.md) (dataset & CAPI), [STTTv4.5 Bài 19](../../stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-19-meo-1.md) (mẹo biến nguồn Business Messaging thành Web để đồng bộ dataset).

## 1. Tóm tắt

- Bài mở đầu phần mới "Đẩy Dataset Meta áp dụng Automation Nocode": giới thiệu **công cụ** (n8n đẩy từ Pancake; Smax AI) và **nguyên tắc** khi đẩy **dữ liệu cũ** lên **dataset Messenger** (`business_messaging`) [00:02–00:31, 00:31–00:38]. Xem xong phải trả lời một số câu hỏi (dạng bài tập) [00:22].
- Theo giảng viên: n8n chỉ dùng được khi **chat bằng Pancake và lên đơn bằng Poscake** (đơn đẩy sang Poscake); mỗi học viên đăng ký **1 shop ID**, gắn bao nhiêu page cũng được; cơ chế đăng ký = **mã đơn hàng + shop ID + SĐT đăng ký khoá học trên Noti Education** [02:10–03:24].
- Smax AI: giảng viên hỗ trợ từ giữa 2024, Smax đã đóng thành công cụ nên hướng dẫn được ghim luôn dưới bài; dùng được cho mọi nền tảng (Poscake, Pancake, Haravan, Sapo…) [00:49–01:36].
- **Nguyên tắc cốt lõi:** theo giảng viên, **không thể đẩy chéo** — page nào chỉ đẩy lên dataset liên kết với page đó, **hình thức 1:1**; không có cách nào để 2 hay nhiều page cùng đẩy lên 1 dataset `business_messaging` [03:31–04:34, 09:48–10:08].
- **Hai nguồn khác nhau:** nguồn `business_messaging` **không hiện điểm so khớp**; nguồn **website** nhận nhiều nguồn và **có hiện điểm so khớp**; dataset đẩy cùng lúc web + `business_messaging` thì hiện điểm nhưng đó là điểm của nguồn web [05:46–05:58, 08:20–09:15].
- Điểm so khớp (theo giảng viên, cho nguồn web): chỉ name/phone/địa chỉ/số tiền → ~4–4,5/10 "dataset kiểu phế luôn"; thêm IP, user agent, fbc, fbp → ~8/10 mới hiệu quả [06:09–07:25].
- Điều kiện dataset Messenger: kết nối page qua đơn vị partner; data page nào đẩy cho page đó; page bắt buộc liên kết dataset; khách **phải đã nhắn tin với page** (để lại SĐT ở comment thì không đẩy được); hiện nhận **Purchase** và **Lead** (để lại thông tin liên hệ trong tin nhắn) [09:19–11:16].
- Mục tiêu: chỉ đẩy **dữ liệu cũ / khách cũ** để huấn luyện lại dataset, tối ưu lại; dữ liệu mới thì nền tảng nào cũng có sẵn nên không hướng dẫn [11:38–11:57].
- Đối chiếu Meta: phần lớn **Khớp/Bổ sung** (1 dataset/page, PSID bắt buộc, EMQ chỉ có cho web, đẩy `Purchase`/`LeadSubmitted`); **Lệch/chưa xác minh** ở các ngưỡng 4/10–8/10, "không thể đẩy chéo tuyệt đối", và mô tả mẹo STTT v4 bị Meta coi là không đúng nguyên tắc `action_source`.

```mermaid
flowchart LR
  PAGE["Page (Messenger)"] -- "1:1" --> DSM["Dataset nguồn business_messaging"]
  PAGE2["Page khác"] -.->|"⚠ theo giảng viên: không thể đẩy chéo"| DSM
  KH["Khách đã nhắn tin với page"] -->|"Purchase / Lead"| DSM
  DSM -->|"không hiện điểm so khớp"| EM["Events Manager"]
  WEB["Nguồn website"] -->|"name, phone, địa chỉ, ip, user agent, fbc, fbp"| DSW["Dataset nguồn web"]
  DSW -->|"hiện điểm so khớp 4/10 → 8/10"| EM
```

## 2. Công cụ hướng dẫn [00:02–03:24] (frame 001–002)

- Mindmap nguyên văn (frame 001–003, 00:40–04:16): nhánh **"Đẩy Dataset Meta áp dụng Automation Nocode"** → **"Nguyên tắc khi đẩy data cũ lên dataset"** và **"Hướng dẫn chi tiết cách làm"**; trong "Nguyên tắc…" có **"Công cụ hướng dẫn"** (con: "đấy bằng n8n khi dùng pancake", "Smax AI", "Nguyên tắc") và **"Dataset dùng trong hướng dẫn là business_messaging"** [00:31–04:16].
- Dòng đầu bài: "đẩy data cũ lên Dataset Messenger của Meta bằng Automation No Code" [00:02–00:12].
- **n8n + Pancake**: nguyên văn mindmap "Chú ý là phải dùng chat pancake và lên đơn bằng poscake mới dùng được nhé"; "Mỗi học viên được đăng ký 1 shop id" → "cho bao nhiêu page cũng được"; "Mã đơn hàng + shop id + SĐT đăng ký khoá học trên Noti Educaiton" [02:10–03:24] (frame 004–010; chính tả "Educaiton" theo màn hình).
- Giảng viên mô tả: nhắn tin mới bằng Pancake, chốt đơn lên đơn luôn trên Pancake, đơn đẩy sang Poscake [02:23–02:32]; chức năng dùng không giới hạn theo shop ID; tool **chỉ dành cho học viên, không mở ra ngoài** [02:36–03:06].
- **Smax AI**: nguyên văn "Smax AI đã có hướng dẫn sẵn nên mình để luôn vào bên dưới" (frame 004–010) [00:49–01:20]. Theo giảng viên: hỗ trợ Smax từ giữa năm 2024 để đẩy dữ liệu cũ lên dataset, "công cụ đầu tiên tại Việt Nam có thể làm được điều này" [00:55–01:41]; dùng được cả cho Poscake/Pancake/Haravan/Sapo hoặc các nền tảng chat page khác ngoài Smax [01:20–01:36]; đẩy dữ liệu cũ để "dataset khôn hơn" [01:43–01:56]; video hướng dẫn đặt ngay bên dưới (video 2, 3) [01:58–02:03].

## 3. Nguyên tắc 1 — Không đẩy chéo, mô hình 1:1 [03:27–04:34, 09:48–10:16]

Nguyên văn mindmap (frame 004–010, 04:16–12:13): **"Không đấy chéo dữ liệu của các page lên cùng 1 dataset dùng source business_messaging"** (từ `business_messaging` được tô vàng) → **"Không thể 2 hoặc nhiều page đẩy cùng lên 1 dataset mess được"**, **"Đẩy hình 1:1"**.

- Theo giảng viên: để thống nhất "hệ quy chiếu", đầu tiên không đẩy dữ liệu của các page lên cùng một dataset khi dùng nguồn này; nguồn này dành cho **sự kiện trong tin nhắn** [03:27–03:52].
- Theo giảng viên: không thể đẩy chéo; page nào đẩy lên dataset liên kết với page đó; hình thức **1–1** — page nào liên kết dataset của page đó mới đẩy được [03:52–04:34].
- Theo giảng viên: trên thị trường có người nói "lấy được thông tin này là đẩy lên dataset nào cũng được" — "không có đâu"; kể cả người ngoài cầm được dữ liệu cũng không đẩy lên dataset `business_messaging` của page khác được; ai bảo đẩy được là nói dối (giảng viên dùng lời lẽ gay gắt, không chép lại) [04:34–05:02, 10:08–10:16]. ⚠ Đây là nhận định của giảng viên về đối thủ, không phải tài liệu Meta.
- Nhắc lại phần điều kiện dataset (frame 008–010): nhánh **"Dataset source business_messaging phải"** gồm 5 ý — **"Kết nối với page qua các đơn vị partner"**; **"Data của page nào thì đẩy của page đó"**; **"Page bắt buộc phải liên kết với dataset"**; **"Không thể đẩy chéo dataset được"**; **"Data đó phải là data đã nhắn tin với page thì mới đẩy được"** [09:19–10:38].
- Giải thích bằng lời [09:22–10:08]: kết nối page với dataset qua đơn vị partner (ở đây là Poscake: phải liên kết page với dataset thông qua Poscake); dataset của page nào đẩy được lên dataset liên kết với page đó; bắt buộc phải liên kết; "hiện tại không có cách nào" đẩy chéo cùng nguồn `business_messaging` [09:36–10:08].

## 4. Nguyên tắc 2 — Nguồn web vs nguồn messaging; điểm so khớp [05:02–09:15]

Mindmap nguyên văn (frame 004–010, 07:54–12:13): nhánh **"website"** → **"đẩy nhiều nguồn về được"**; **"hiện điểm so khớp"** → (a) **"name, phone, địa chỉ, số tiền"** → **"4/10 | 4.5/10"** → **"dataset kiểu phết luôn"**; (b) **"name, phone, địa chỉ, số tiền, ip, user agenct, fc, fbp"** (phần "ip, user agenct, fc, fbp" tô vàng) → **"8/10"** → **"dataset mới có hiệu quả"**, kèm **"super ads v1 v2 sẽ có cách lấy cái này"**; nhánh **"Không hiện điểm so khớp"**; nhánh **"dataset mà đấy cùng source web và business_messaging"** → **"thì sẽ hiện điểm so khớp"**.

- Theo giảng viên: ngoài nguồn Messenger còn có nguồn **website** — nguồn web có thể **đẩy nhiều nguồn về** [05:02–05:16].
- Theo giảng viên: trong khoá **STTT v4** có "mưu hèn kế bẩn" biến dữ liệu nguồn Business Messaging thành nguồn Web để đồng bộ lên dataset; nhưng cơ chế đó **cần tác động của khách hàng** (khách phải đồng ý/bấm vào) chứ không phải tự đẩy được [05:16–05:43]. (Xem [STTTv4.5 Bài 19](../../stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-19-meo-1.md).)
- Theo giảng viên: khi đẩy vào nguồn `business_messaging` thì **không hiện điểm so khớp** (đẩy lên một phát là hiện luôn ở nguồn web) [05:43–06:06, 08:24–08:40].
- Theo giảng viên: nếu chỉ bắn về name, phone, địa chỉ, số tiền thì điểm so khớp chỉ khoảng **4/10 hoặc 4,5/10**, "rất thấp"; dù tìm đơn hàng ở đâu về đẩy lên dataset cũng "chả giải quyết vấn đề gì" [06:09–06:43].
- Theo giảng viên: cần thêm **IP, user agent, fbc, fbp** cùng số tiền… thì mới đạt **~8/10 trở lên**, dữ liệu 8/10 mới hiệu quả; còn lại "dataset kiểu phế luôn" [06:43–07:25].
- Theo giảng viên: thông tin cơ bản đẩy lên không giải quyết vấn đề; không ai cho không phần IP/fbc/fbp; cách lấy được hướng dẫn trong STTT v4 và **Super Ads v1, v2**, chỉ người học các bài trên Noti Edu mới biết [07:25–08:14].
- Theo giảng viên: nhiều "thầy" trên mạng nói đẩy lên là hiện điểm so khớp — nhưng thực ra chỉ nguồn **web** mới hiện điểm, nguồn Messenger không hiện [08:14–08:40].
- Theo giảng viên: có thể đẩy cùng lúc nguồn web và Messenger vào một dataset — sẽ **hiện điểm so khớp, nhưng đó là điểm của nguồn web**; đừng bị "rắt mũi" [08:40–09:15].
- ⚠ Cách hiểu cho người ghi chú [INFERENCE]: nghĩa là điểm 8/10 là điểm của luồng web (có ip/user agent/fbc/fbp), không phản ánh chất lượng khớp của sự kiện Messenger.

## 5. Nguyên tắc 3 — Dataset Messenger nhận sự kiện nào, khách phải thế nào [10:19–11:57]

Mindmap nguyên văn (frame 009–010, 11:16–12:13): **"Dataset source business_messaging nhận các sự kiện (2025)"** → **"mua hàng"** → **"khóa học sẽ hướng dẫn bạn đẩy sự kiện này"**; **"khách hàng tiềm năng (khi để lại thông tin liên hệ trong tin nhắn)"**.

- Theo giảng viên: khách có SĐT của người ta nhưng người đó **phải nhắn tin lên page** thì mới đẩy được; chốt trong **comment**, khách để SĐT trong comment thì **không đẩy được** [10:19–10:35].
- Theo giảng viên (ghi chú năm 2025; lúc nói lỡ miệng "2020" rồi sửa) [10:41–10:49]: dataset `business_messaging` hiện nhận **sự kiện mua hàng** và **khách hàng tiềm năng** (khi một người để lại thông tin liên hệ gồm email, SĐT trong Messenger) [10:49–11:07]; trước đó chỉ có mua hàng và đa số dùng mua hàng; khoá này dạy **sự kiện mua hàng** [11:08–11:17].

## 6. Phạm vi khoá & mục tiêu [11:17–11:57]

- Phần "cực kỳ quan trọng" trước khi vào cách làm; xem xong phải trả lời câu hỏi để hiểu hướng dẫn trong khoá làm về gì [11:17–11:36].
- Theo giảng viên: khoá chỉ hướng dẫn đẩy **dữ liệu cũ / khách cũ** (khách đã bỏ lỡ…), để **huấn luyện lại dataset**, tối ưu lại; dữ liệu mới thì "tất cả các nền tảng đều có tính năng đó rồi" nên không hướng dẫn [11:38–11:57].

## 7. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Dataset kết nối nhiều nguồn: web, app, cửa hàng, business chat; web đẩy nhiều nguồn [05:02–05:16] | Business Messaging CAPI: "Datasets allow you to connect and manage event data from different sources–such as your website, mobile app, physical store location or business chats–in one place." | **Khớp** |
| Page ↔ dataset 1:1; đẩy chéo cùng nguồn `business_messaging` là không thể [03:52–04:34, 10:00–10:08] | Cùng trang: "You can only link one dataset to a page." Tạo dataset bằng `POST /{PAGE_ID}/dataset`, "If there is already an existing `dataset_id` associated with the page, it will return that id." FAQ: "Attribution is based on the page/dataset id". Mẫu sự kiện bắt buộc `user_data.page_id` | **Khớp** về 1 dataset/page; **Bổ sung**: tài liệu không nói rõ "nhiều page không thể cùng vào 1 dataset" hay "tuyệt đối không có cách nào" — đó là suy ra từ cơ chế page_id (chưa có câu chữ chính thức) [INFERENCE] |
| Khách phải đã nhắn tin với page thì mới đẩy được; SĐT từ comment không đẩy được [10:19–10:35] | Hướng dẫn Messenger: "Page-scoped ID (`PSID`) is an identifier that represents the user in a user<>business conversation… exposed via the Messages webhook"; sự kiện gửi cần `access_token`, `page_id`, `dataset_id`, `PSID` ; tham số `page_scoped_user_id`: "Use the page-scoped user ID provided to your webhook." | **Khớp** (PSID chỉ có khi khách đã nhắn tin) |
| Kết nối page–dataset qua partner [09:22–09:48] | "Datasets are created either through a partner platform or directly on Events Manager. The business owns the dataset, and if the business is working with a partner, access to the dataset will also be granted to the partner." | **Khớp**; **Bổ sung**: dataset cũng có thể tạo trực tiếp trong Events Manager, không bắt buộc qua partner |
| Sự kiện nhận: mua hàng + lead [10:49–11:17] | FAQ: hỗ trợ `Purchase`, `LeadSubmitted`, `InitiateCheckout`, `AddToCart`, `ViewContent`, `OrderCreated`, `OrderShipped`, `OrderDelivered`, `OrderCanceled`, `OrderReturned`, `CartAbandoned`, `QualifiedLead`, `RatingProvided`, `ReviewProvided` | **Bổ sung**: Meta hỗ trợ nhiều hơn 2 sự kiện; "mua hàng + lead" chỉ là 2 sự kiện giảng viên dùng. Mẫu: `action_source: business_messaging`, `messaging_channel: messenger` |
| Nguồn `business_messaging` không hiện điểm so khớp; web mới hiện [05:43–06:06, 08:24–08:40] | Best practices: "Event Match Quality is currently available only for web events. For other event types such as offline and physical store events, app events, conversion leads…, contact your Meta representative…" EMQ là điểm "out of 10" cho server event | **Khớp** (EMQ chỉ có cho web) |
| Thang 4–4,5/10 (chỉ name/phone/địa chỉ/số tiền) và 8/10 (thêm IP, user agent, fbc, fbp) [06:09–07:25] | Meta không công bố mốc điểm tương ứng từng tổ hợp tham số. Customer information parameters: `client_user_agent` bắt buộc cho sự kiện web gửi qua CAPI; `client_ip_address`, `client_user_agent`, `fbc`, `fbp` **không hash**; `em`, `ph`, `fn`, `ln`, `ct`, `st`, `zp`, `country`… **bắt buộc hash**; best practices: "Sending additional customer information parameters may help increase Event Match Quality… Higher matching quality produces better results." | **Bổ sung / chưa xác minh con số**: hướng đúng (thêm tham số → EMQ cao hơn) nhưng 4/10 và 8/10 là kinh nghiệm của giảng viên; Meta không công bố |
| fbc, fbp lấy ở đâu [06:43–07:25, 07:54–08:14] | fbp-and-fbc: nên "always send `_fbc` and `_fbp` browser cookie values in the `fbc` and `fbp` event parameters… when available"; fbc có thể tạo từ `fbclid` theo dạng `version.subdomainIndex.creationTime.<fbclid>` | **Bổ sung** (cách lấy chính thức: cookie `_fbc`/`_fbp` hoặc `fbclid` trên URL; không phải "bí quyết" riêng) |
| Dataset đẩy cùng web + `business_messaging` thì hiện điểm nhưng là của nguồn web [08:40–09:15] | Như dòng EMQ (chỉ web); Meta không mô tả riêng trường hợp dataset hỗn hợp | **Khớp** với EMQ-chỉ-web; phần "điểm của nguồn web" là suy luận hợp lý [INFERENCE] |
| Mẹo STTT v4: biến nguồn messaging thành nguồn Web để đồng bộ dataset [05:16–05:43] | FAQ Business Messaging CAPI: "messaging events should only represent customer interactions that occur in the messaging thread, not conversions that occur on other channels like websites. You can easily distinguish your events by choosing the corresponding action source"; Using the API: "By using the Conversions API, you agree that the `action_source` parameter is accurate to the best of your knowledge." | ⚠ **Lệch** (nếu gắn `action_source: website` cho sự kiện thực chất xảy ra trong tin nhắn thì sai nguyên tắc `action_source`) — giữ kết luận như [STTTv4.5 Bài 19](../../stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-19-meo-1.md) |
| Chỉ đẩy dữ liệu **cũ** để huấn luyện lại dataset [11:38–11:57] | Using the API: `event_time` "can be up to 7 days before you send an event to Meta. If any `event_time` in `data` is greater than 7 days in the past, we return an error for the entire request and process no events." Offline/physical store (`action_source: physical_store`): "upload transactions within 62 days of the conversion." Business Messaging (WhatsApp, không-ctwa): "attributes an event to an ad interaction from the past seven days. A conversion you report after that is still accepted, but is not attributed." | ⚠ **Lệch/Bổ sung**: Meta giới hạn `event_time` tối đa 7 ngày cho kênh chuẩn (62 ngày cho cửa hàng/offline); đẩy dữ liệu cũ lâu hơn qua CAPI messaging có thể bị lỗi/không được tính attribution — bài chưa nói cách xử lý [INFERENCE: cách làm trong phần sau của khoá] |
| Không nói dedup / `event_id` | Dedup: `event_id`+`event_name` phải khớp giữa Pixel và CAPI; "Meta does not assist with deduplicating events for Conversions API for Business Messaging so we highly encourage advertisers to perform deduplication before sending" | **Bổ sung**: nếu cùng một đơn đi cả web (Pixel/CAPI) lẫn messaging cần tự chống trùng — bài không đề cập |
| Offline/CRM events | Offline events: "Offline events sent through the Conversions API must be associated with a dataset"; "uploading in real time or on a daily basis" được khuyến nghị | **Bổ sung** (bài không nói đến offline/CRM event set; đơn offline cũ qua Pancake/Poscake được đẩy bằng sự kiện messaging theo cách khoá hướng dẫn) |

Nguồn: [Meta — Conversions API for Business Messaging](https://developers.facebook.com/documentation/ads-commerce/conversions-api/business-messaging); [Meta — Customer information parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/customer-information-parameters); [Meta — fbp và fbc](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/fbp-and-fbc); [Meta — Best practices (EMQ, required params)](https://developers.facebook.com/documentation/ads-commerce/conversions-api/best-practices); [Meta — Using the API (event_time, action_source)](https://developers.facebook.com/documentation/ads-commerce/conversions-api/using-the-api); [Meta — Deduplicate Pixel and server events](https://developers.facebook.com/documentation/ads-commerce/conversions-api/deduplicate-pixel-and-server-events); [Meta — Offline events](https://developers.facebook.com/documentation/ads-commerce/conversions-api/offline-events); [Meta — Server event parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event). Tất cả trả HTTP 200 khi kiểm tra.

## 8. Nội dung xác nhận hoặc bổ sung từ màn hình

- Toàn bộ video là một sơ đồ tư duy "Digital Marketing Technical": các nhánh gốc "Automation nocode/lowcode cơ bản (116)", "Chatbot cơ bản (62)", "Chatbot và automation nâng cao (ứng dụng thực tế)", "Đẩy Dataset Meta áp dụng Automation Nocode", "AI và AI Automation (8)", "Tự động tìm insight trong đoạn hội thoại với khách hàng áp dụng Automation Nocode áp dụng AI", "Nội dung đã có sẵn (2)" (frame 001, 00:40).
- Các nhánh khác bị gạch ngang trên màn hình (frame 001) — đã hoàn thành/đã học; nhánh đang mở là "Đẩy Dataset Meta…".
- Mindmap xác nhận thứ tự trình bày và các ghi chú (Poscake, shop id, 1:1, 4/10–8/10, hai nguồn, sự kiện 2025) — nguyên văn ở các mục 2–5. Văn bản trên mindmap có lỗi chính tả gốc ("đấy", "agenct", "fc", "phết", "Educaiton") — giữ nguyên.
- Khung 08:42 có thông báo popup của ứng dụng khác ở góc dưới phải (tên bot + dòng thông báo vận hành) — không liên quan nội dung, không chép.
- Không có Events Manager, Smax hay n8n trên màn hình trong bài này; không có token/ID nào hiển thị.
- **Không chép / không có:** access token, ID dataset/pixel/page/BM, PSID, SĐT, email, tên khách, URL webhook — không xuất hiện.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 9. Điểm đã xác minh / cần xem lại

- ASR: "đa ta sét/đa xét/Autoset" = dataset; "suộc/xuộc/thuộc/suốt" = source (nguồn); "mét/mát/map" = Messenger; "đào tấm nờ/tấm nào" = n8n; "Podcast/Pancake" lẫn = Poscake/Pancake (mindmap ghi "poscake"); "pét/path/tết" = page; "STT V4" = STTT v4(.5); "Noity/Noti Educaiton" = Noti Education; "AdMark" ⚠ có thể là Smax; "mưu hèn kế bẩn" = lối nói của giảng viên cho mẹo biến nguồn; "Unit matching" ⚠ = Business Messaging; "FBC" nghe lặp, mindmap ghi "fc" (= fbc); "địa chỉ số tiền/ việc đem số tiền" = địa chỉ + số tiền; "chênh lên" = đẩy lên.
- ⚠ [10:45–10:49] giảng viên nói "hiện tại đây là năm 2020" rồi sửa "ghi là năm 2025" — mindmap ghi "(2025)".
- ⚠ [08:57–09:08] đoạn "mỹ mỹ nét nét xin" không rõ; nội dung hiểu theo mindmap: nguồn web + `business_messaging` cùng dataset → hiện điểm so khớp.
- ⚠ Các con số 4/10, 4,5/10, 8/10 và khẳng định "không có cách nào đẩy chéo" chỉ là lời giảng viên; chưa có tài liệu Meta xác nhận (xem mục 7).
- ⚠ Bài không nói tới `event_id`/dedup, hash, giới hạn 7 ngày của `event_time`, hay offline/CRM events — những điểm này được đưa vào mục 7 như bổ sung từ Meta.
- ⚠ Mô tả "tool chỉ dành cho học viên, mã đơn + shop ID + SĐT" là chính sách riêng của khoá, không đối chiếu được.
