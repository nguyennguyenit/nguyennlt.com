# Bài 02 — STTTv4.5: Nội dung khóa học

> Nguồn: `videos/Bài 02 STTTv4.5 – Nội dung khóa học.mp4` (12:15). Transcript: `transcripts/bai-02.md`. Ảnh màn hình: `frames/bai-02/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **Meta** (Conversions API, Events Manager, Learning phase), **lấy tài liệu Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 01](bai-01-noi-dung-bat-buoc-phai-xem-truoc-khi-hoc.md); dataset/CAPI ở Super Ads v1 — [Bài 4](../../super-ads-v1/notes/bai-04-dataset-va-capi.md), [Bài 8](../../super-ads-v1/notes/bai-08-day-data-cu-len-dataset-dung-cong-website-co-template.md), [Bài 13](../../super-ads-v1/notes/bai-13-huong-dan-cach-day-data-cu-trong-mess-len-dataset-qua-cong-business-messaging.md); ngành chốt lâu [Super Ads v2 Bài 21](../../super-ads-v2/notes/bai-21-nguyen-tac-de-hieu-qua-voi-nganh-nay.md).

## 1. Tóm tắt

- Khoá gồm 3 phần: **Training Dataset** (trọng tâm), **Retargeting**, **Mẹo** [00:03–00:26], [11:08–12:01].
- Hiện nay livechat/phần mềm bán hàng đã đẩy sự kiện đơn hàng **realtime** lên dataset; khoá dạy thêm cách dùng **data cũ** [00:26–01:11].
- Nguyên tắc: chỉ dùng **khách hàng thật** của doanh nghiệp (cào dữ liệu **không dùng được**); thay vì khách mua 1 lần, **đẩy lên như khách cũ mua lại lần 2, 3** để "training" dataset [01:14–05:43].
- Dữ liệu cần: tin nhắn (`mess_id`, `page_id`, money), chuyển đổi (name, phone, email, money, city, zipcode, country, IP, user_agent, fbc, fbp), quảng cáo (Camp ID, Ads ID, Ad ID) [02:12–06:18].
- Ngành ít lượt mua/tư vấn lâu: upload **Hoàn tất đăng ký** thay cho **Lượt mua** [06:20–07:28].
- Phần mềm: **chatbot** (lấy mess_id, page_id), **LadiPage** (form + IP, user_agent, fbc, fbp), **n8n** + node `n8n-nodes-meta-dataset-noti-vn` [07:29–09:40].
- Ứng dụng: dùng đơn (realtime/cũ) từ tin nhắn để training campaign **chuyển đổi khác** hoặc **tin nhắn**; đơn từ chuyển đổi training campaign chuyển đổi khác/chỉ định [09:40–11:05].
- ⚠ Đối chiếu Meta: đẩy đơn cũ thành **"mua lại" không có thật** là sự kiện giả — lệch với định nghĩa sự kiện Purchase và giới hạn `event_time` ≤ 7 ngày.

## 2. Sơ đồ "Nội dung khóa học" (mindmap Lark, frame 001–007; chép nguyên văn)

```mermaid
flowchart LR
  ND["Nội dung khóa học"] --> TD["Training Dataset"]
  ND --> RT["Retageting"]
  ND --> MO["Mẹo"]
  TD --> NT["Nguyên tắc của phương pháp"]
  TD --> PM["Phần mềm cần sử dụng"]
  TD --> UD["Ứng dụng"]
  NT --> N1["Nguyên tắc"]
  NT --> N2["Ngành có thể ứng dụng"]
  NT --> N3["Dữ liệu"]
  NT --> N4["Đặc biệt: Ít lượt mua hoặc tư vấn quá lâu"]
  PM --> P1["Chạy tin nhắn: Chatbot (mess_id, page_id)"]
  PM --> P2["Chuyển đổi: ladipage (thông tin nhập tại form; IP, user_agent, fbc, fbp)"]
  PM --> P3["Phần mềm khác: n8n"]
  UD --> U1["Tin nhắn"]
  UD --> U2["Chuyển đổi"]
```

Nhánh chi tiết (nguyên văn):

- **Nguyên tắc**:
  - Khách hàng cũ thì vẫn là khách hàng → "Khách hàng về từ tin nhắn hay chuyển đổi thì đều có thông tin đi kèm"; "Cào dữ liệu KHÔNG THỂ SỬ DỤNG"
  - "Thay vì mua 1 lần thì giờ khách hàng sẽ mua lại nhiều lần tiếp theo"
  - "Miễn sao đó là khách hàng thật của mình thì nó vẫn có ý nghĩa với quảng cáo"
  - "Đẩy dữ liệu cũ lên Dataset" → "Đừng tham đẩy nhiều và đẩy dữ liệu quá cũ"
- **Ngành có thể ứng dụng**: "Đại đa số các ngành"; "Nhưng phải có dữ liệu đầy đủ"
- **Dữ liệu**: Đơn hàng → Tin nhắn: `mess_id, page_id, money ...` — "Mess ID là ID của khách hàng trên page. Mess ID khác UID"; chuyển đổi: `name, phone, email, money, city, zipcode, country, IP, user_agent, fbc, fbp ...`; Quảng cáo: `Camp ID, Ads ID, Ad ID`
- **Đặc biệt**: Ít lượt mua hoặc tư vấn quá lâu → Upload → ~~Lượt mua~~ (gạch) / **Hoàn tất đăng ký**
- **Phần mềm khác**: n8n — `https://www.npmjs.com/package/n8n-nodes-meta-dataset-noti-vn`
- **Ứng dụng**:
  - Tin nhắn → Đơn hàng realtime: "Training cho campaign chuyển đổi khác", "Training cho campaign tin nhắn"; Đơn hàng cũ: "Training cho campaign chuyển đổi khác", "Training cho campaign tin nhắn"
  - Chuyển đổi → Đơn hàng realtime: "Training cho campaign đang chạy chuyển đổi khác"; Đơn hàng cũ: "Training cho campaign đang chạy chuyển đổi chỉ định"

## 3. Lời giảng

### 3.1. Bối cảnh: đẩy realtime đã phổ biến [00:26–01:11]
- Các nền tảng livechat/quản lý bán hàng tích hợp thẳng dataset: lên đơn là đẩy sự kiện đơn hàng **realtime** [00:30–01:00]. Khoá bổ sung các cách dùng **data cũ** [01:02–01:11].

### 3.2. Nguyên tắc dùng dữ liệu thật [01:14–05:43]
- Khách cũ vẫn là khách của bạn; thông tin phải là **khách thật** đã mua của doanh nghiệp; **cào dữ liệu hoàn toàn không dùng được** [01:18–01:57].
- Lý do: mua qua tin nhắn/chuyển đổi đều kèm thông tin định danh — tin nhắn có **Mess ID** (ID của khách trên page, **khác UID Facebook**), page ID, số tiền; chuyển đổi có tên, SĐT, email, tiền, địa chỉ, zipcode, quốc gia, **IP, user agent, fbc, fbp** — dữ liệu cào không có những thông tin này [02:01–03:57].
- Phương pháp: thay vì chăm sóc để khách mua lần 2 (gọi, Zalo, upsell), **"up thẳng lên"** ở trạng thái **giả định khách cũ mua lại lần 2, lần 3** [03:57–04:47].
- Theo giảng viên: miễn là khách thật (đến từ quảng cáo/page) thì vẫn có ý nghĩa với quảng cáo; dataset nhận định được khách đến từ page nào (Mess ID) hoặc từ chuyển đổi [04:47–05:43].

### 3.3. Ngành và dữ liệu [05:43–07:28]
- Đại đa số ngành dùng được nếu có **dữ liệu đầy đủ** [05:43–05:58].
- Dữ liệu đơn hàng + dữ liệu quảng cáo (campaign ID, adset ID, ad ID) [06:01–06:18].
- Ngành **ít lượt mua / tư vấn quá lâu**: không đợi được → **không upload lượt mua** mà upload **Hoàn tất đăng ký**; nếu ecom có đơn đều thì vẫn khuyên dùng **lượt mua** [06:20–07:28].

### 3.4. Phần mềm [07:29–09:40]
- Chạy tin nhắn: **chatbot** để lấy **Mess ID** và **Page ID** [07:36–07:52].
- Chạy chuyển đổi: khuyên dùng **LadiPage** — lấy thông tin nhập tại form, và mới cập nhật trả về **IP, user agent, fbc, fbp** [07:52–08:13].
- Pancake ⚠ ("podcast"): giảng viên không dùng thực tế, sẽ để template cũ ở phần landing page, không đảm bảo code còn chạy; có thể tự sửa hoặc dùng AI [08:13–08:56].
- **n8n**: học khoá n8n free nếu chưa biết; sẽ hướng dẫn cài n8n (hoặc mua VPS và cài), cài **node dataset** làm sẵn và cấp **key** [09:07–09:40].

### 3.5. Ứng dụng [09:40–11:05]
- Tin nhắn — đơn **realtime**: training cho campaign **chuyển đổi khác** ("khá hay") hoặc campaign **tin nhắn khác** (ví dụ dùng kết quả campaign A để training campaign B) [09:45–10:26]; đơn **cũ** tương tự [10:26–10:38].
- Chuyển đổi: chỉ training cho campaign **chạy chuyển đổi** (A → B) [10:38–11:05].

### 3.6. Retargeting và Mẹo [11:08–12:01]
- Retargeting: đã có hướng dẫn trước, học viên phản hồi quảng cáo "rất bám"; để lại cho người mới vì các khoá đó đã đóng đăng ký [11:08–11:41].
- Mẹo: giúp quảng cáo **chiếm nhiều slot hơn trên Newsfeed** [11:41–11:54].

## 4. Đối chiếu tài liệu chính thức Meta (chuẩn)

| Điểm trong bài | Tài liệu chính thức Meta | Kết luận |
|---|---|---|
| Mess ID là ID khách trên page, khác UID | Customer information parameters: `page_scoped_user_id` — "page-scoped user ID… provided to your webhook" (PSID theo từng page) | **Khớp** |
| Dữ liệu chuyển đổi gồm IP, user agent, fbc, fbp | Customer information parameters: `client_ip_address`, `client_user_agent` (**không hash**; user agent **bắt buộc** với sự kiện website qua CAPI), `fbc`, `fbp` (không hash; lấy từ cookie `_fbc`/`_fbp`) | **Khớp**; bổ sung: name/phone/email… phải **hash SHA-256** |
| Đẩy khách cũ lên như **mua lại lần 2, 3** (giả định) | Server event: `event_time` sớm hơn thời điểm gửi **tối đa 7 ngày**; Purchase là sự kiện mua hàng thực tế; dữ liệu gửi phải tuân thủ **Meta Business Tools Terms** | ⚠ **Lệch**: sự kiện mua không xảy ra là dữ liệu sai sự thật; đơn cũ > 7 ngày không gửi được dạng sự kiện — kênh chính thức cho khách cũ là **Custom Audience từ danh sách khách hàng** |
| "Đừng tham đẩy nhiều và đẩy dữ liệu quá cũ" | Như trên (giới hạn 7 ngày) | Khớp hướng |
| Ngành ít đơn dùng **Hoàn tất đăng ký** thay Lượt mua | Learning phase: ad set ra khỏi giai đoạn học sau **khoảng 50 sự kiện tối ưu** trong 1 tuần; không đạt sẽ "Learning limited" | **Khớp hướng** — chọn sự kiện xảy ra đủ nhiều; nhưng sự kiện phải phản ánh hành động thật (đăng ký thật) |
| Dùng kết quả campaign A training campaign B | Sự kiện lưu ở **dataset**, mọi ad set tối ưu theo dataset/sự kiện đó đều dùng chung tín hiệu | Khớp hướng [INFERENCE] |

Nguồn: [Meta — Customer information parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/customer-information-parameters); [Meta — Server event parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event); [Meta Help — About the learning phase](https://www.facebook.com/business/help/112167992830700); [Meta Help — About Learning Limited](https://www.facebook.com/business/help/269269737396981); [Meta Business Tools Terms](https://www.facebook.com/legal/businesstech); [Meta — Custom Audiences](https://developers.facebook.com/docs/marketing-api/audiences/guides/custom-audiences); [npm — n8n-nodes-meta-dataset-noti-vn](https://www.npmjs.com/package/n8n-nodes-meta-dataset-noti-vn) (community node của Noti, license MIT).

## 5. Nội dung xác nhận hoặc bổ sung từ màn hình

- Toàn bộ mindmap "Nội dung khóa học" chỉ có trên màn hình (mục 2).
- Không có thông tin nhạy cảm trên màn hình (chỉ mindmap và webcam).
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 6. Điểm đã xác minh / cần xem lại

- "MEDID/Met ID/mét ID" = Mess ID; "PETID" = Page ID; "truyền đổi" = chuyển đổi; "user engine/user angin" = user agent; "FPC/MPC và FPP" = fbc và fbp; "Add ID, Assets ID" = Ad ID, Adset ID; "LARIPED" = LadiPage; "podcast" ⚠ = Pancake (Webcake/Pancake POS?); "nàu tấm n" = n8n; "quay cước" ⚠ = VPS; "trading/chên link" = training; "dối" = rồi; "Newfit" = Newsfeed; "HM" ⚠ = anh em.
- ⚠ [08:13–08:40] chưa rõ "podcast" là Pancake hay Webcake (landing page của Pancake).
- npm package: phiên bản mới nhất trên registry `0.0.3` (kiểm tra ngày 25/10/2026).
