# Bài 16 — STTTv4.5: Push data cũ từ quảng cáo chuyển đổi này lên Ads tin nhắn khác

> Nguồn: `videos/Bài 16 STTTv4.5 – Push data cũ từ quảng cáo chuyển đổi này lên Ads tin nhắn khác.mp4` (04:28). Transcript: `transcripts/bai-16.md`. Ảnh màn hình: `frames/bai-16/` (9 khung hình: sơ đồ Lark, node n8n, Trình quản lý quảng cáo).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **Meta** (Conversions API, Ads Manager), **lấy tài liệu Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 14](bai-14-push-data-cu-tu-quang-cao-tin-nhan-nay-len-ads-tin-nhan-khac.md) (tin nhắn → tin nhắn), [Bài 15](bai-15-push-data-cu-tu-quang-cao-chuyen-doi-nay-len-ads-chuyen-doi-khac.md) (chuyển đổi → chuyển đổi; workflow và node dùng lại ở bài này), [Bài 11](bai-11-cac-thong-tin-quan-trong-can-chu-y-voi-dataset-messenger-tin-nhan.md)/[Bài 13](bai-13-luu-y-khi-day-du-lieu-cu-len-dataset.md) (nguyên tắc và lưu ý).

## 1. Tóm tắt

- Hai bài trước đẩy "thuận chiều": data chuyển đổi → quảng cáo chuyển đổi, data tin nhắn → quảng cáo tin nhắn [00:03–00:22]. Bài này là kiểu "quái hơn": **data chuyển đổi → Ads mess** (và chiều ngược **Data mess → Ads chuyển đổi** sẽ hướng dẫn ở video sau) [00:22–00:55, 04:08–04:14].
- Lý do: quảng cáo tin nhắn vẫn có chuyển đổi trên web khi nội dung có link website; quảng cáo chuyển đổi cũng có nút gửi tin nhắn [00:27–00:50].
- Cách làm: dùng lại node đẩy chuyển đổi của Bài 15, chỉ thay **Campaign ID / Ad Set ID / Ad ID** bằng ID của **quảng cáo tin nhắn** [02:03–03:06].
- Chỉ phù hợp khi **content ad có liên kết** đến website/landing hoặc **trong tin nhắn có chứa liên kết** đặt hàng [03:06–03:40]; ở quảng cáo tin nhắn phải bật **Theo dõi → Sự kiện trên trang web** (chọn dataset) để đo được [03:40–04:05].

## 2. Sơ đồ (Lark, frame 007/009; chép nguyên văn)

```mermaid
flowchart LR
  QTN["Quảng cáo tin nhắn"] -->|"tạo ads"| DUYET["Ads duyệt và cắn tiền"]
  QCD["Quảng cáo chuyển đổi"] -->|"tạo ads"| DUYET
  DUYET --> PUSH["Push data cũ"]
  DCD["Data chuyển đổi"] --> AM["Ads mess"]
  AM --> L1["Content Ads có liên kết"]
  AM --> L2["Trong tin nhắn cho chứa liên kết"]
  DM["Data mess"] --> AC["Ads chuyển đổi"]
```

## 3. Ý tưởng [00:22–01:56] (frame 001)

- Quảng cáo tin nhắn có link website → khách vào web đặt hàng → vẫn có chuyển đổi web; quảng cáo chuyển đổi có nút gửi tin nhắn (setup "hơi lòng vòng", hướng dẫn sau) [00:27–00:50].
- Vì vậy có thể put data cũ vào campaign "khác loại": data chuyển đổi put vào **Ads mess** → Trình quản lý quảng cáo hiện cả **lượt mua** (của chuyển đổi) trên quảng cáo tin nhắn; data mess put vào quảng cáo chuyển đổi cũng hiện, nhưng cần "kiểu set đặc biệt hơn" [00:55–01:48].
- Theo giảng viên: bên ông có một campaign chạy "dài dài" theo kiểu này [01:48–01:56].

## 4. Cách làm [02:03–03:06] (frame 002–006)

- Lấy node đẩy chuyển đổi ở Bài 15 (`Dataset - Push campaign...`, frame 002/004/006): các trường **External ID**, **Client IP Address**, **Client User Agent**, **FBP: Facebook Browser ID** (khung User Data); **Value**, **Currency** `VND`, **Content Type** `Product` (Custom Data); **Attribution Data**: **Campaign ID**, **Ad Set ID**, **Ad ID**; Advanced Options: "No properties" [02:10–02:24].
- Campaign ID hiện đang là của chiến dịch **chuyển đổi** (đối chiếu trên Trình quản lý quảng cáo, frame 003) [02:21–02:34].
- Vào Trình quản lý quảng cáo, mở **quảng cáo tin nhắn** (frame 005, cột "Phân phối: Đang chuẩn bị"), lấy **Campaign ID**, **Ad Set ID**, **Ad ID** rồi "dán hết 3 cái vào" node → dữ liệu được đẩy lên quảng cáo tin nhắn [02:39–03:06]. Frame 004: trường Ad ID được tô chọn khi dán.

## 5. Điều kiện áp dụng và cấu hình theo dõi [03:06–04:14] (frame 007–008)

- Chỉ phù hợp khi: (1) **content ad có liên kết** đến website/landing page; (2) **trong tin nhắn có chứa liên kết** đổ về website/landing để đặt hàng [03:06–03:40].
- Ở quảng cáo tin nhắn thuần, mục **Theo dõi** (frame 008, nguyên văn): "Chọn sự kiện chuyển đổi để theo dõi. Theo mặc định, hệ thống sẽ theo dõi tập dữ liệu chuyển đổi đã chọn cho tài khoản quảng cáo này." — tích **"Sự kiện trên trang web"** (chọn dataset của page), "Sự kiện trong ứng dụng" (không tích), "Sự kiện offline" (tích sẵn, mờ: "Facebook sẽ dùng nhóm sự kiện offline sau đây để theo dõi và tải dữ liệu lên"), "Thông số URL" (`key1=value1&key2=value2`) [03:43–03:55].
- Tích như vậy thì đo được: người dùng có thể vào tin nhắn nhưng vẫn mua hàng/chuyển đổi trên web — "đấy là cách đo của nó" [03:55–04:07].
- Phần "Ads mess" kết hợp chuyển đổi (Data mess → Ads chuyển đổi) hướng dẫn kỹ ở video sau [04:08–04:14].

## 6. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Quảng cáo tin nhắn có link web vẫn ghi nhận lượt mua web khi bật theo dõi "Sự kiện trên trang web" | Meta Pixel/Conversion tracking: chuyển đổi website báo cáo dạng `offsite_conversion.fb_pixel_purchase` cho quảng cáo có theo dõi dataset; phân bổ theo cửa sổ 7-day click / 1-day view | **Khớp** về cơ chế đo [INFERENCE]: quảng cáo nào bật theo dõi dataset web thì sự kiện web khớp người đã tương tác sẽ được tính |
| Đổi Campaign/Ad Set/Ad ID trong Attribution Data sang quảng cáo tin nhắn | Best practices: cam kết dữ liệu (`action_source`) chính xác; Business Tools Terms | ⚠ **Lệch** (như Bài 11/14/15): gán sự kiện cho quảng cáo khách không tương tác |
| Đẩy data cũ với `event_time` hiện tại (node Bài 15) | `event_time` = thời điểm sự kiện thật, tối đa 7 ngày | ⚠ **Lệch** (như Bài 14/15) |
| Data chuyển đổi đẩy lên với nguồn **website** nhưng gán quảng cáo tin nhắn | Sự kiện tin nhắn thật phải dùng `action_source` `business_messaging` + PSID/page_id; sự kiện web dùng `website` | Bổ sung: bài vẫn giữ nguồn website (đúng với dữ liệu web), chỉ đổi ID quảng cáo [INFERENCE] |

Nguồn: [Meta — Conversion Tracking (Pixel)](https://developers.facebook.com/documentation/meta-pixel/implementation/conversion-tracking); [Meta — Server event parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event); [Meta — Conversions API Best Practices](https://developers.facebook.com/documentation/ads-commerce/conversions-api/best-practices); [Meta — Conversions API for Business Messaging](https://developers.facebook.com/documentation/ads-commerce/conversions-api/business-messaging); [Meta Help — About attribution](https://www.facebook.com/business/help/460276478298895); [Meta Business Tools Terms](https://www.facebook.com/legal/businesstech).

## 7. Nội dung xác nhận hoặc bổ sung từ màn hình

- Sơ đồ Lark, cấu hình node (tên trường), mục "Theo dõi" của quảng cáo tin nhắn chỉ có trên màn hình.
- **Không chép:** Campaign/Ad Set/Ad ID, Dataset/Pixel ID, ID tài khoản quảng cáo, tên miền/tên dataset của page, giá trị IP/user agent/fbp/external ID trong panel INPUT, tên chiến dịch và nội dung bài quảng cáo, tên người trên thông báo góc màn hình.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 8. Điểm đã xác minh / cần xem lại

- ASR: "truyền đổi" = chuyển đổi; "trò thuận" = chiều thuận; "quái hôm" = quái hơn; "add met/Matt" = Ads mess; "kem ID/asset" = Campaign ID/Ad Set ID; "chênh in" ⚠ = tính/ghi nhận; "lòng hoàng" = lòng vòng.
- ⚠ Video không chạy node hay kiểm tra kết quả trên Trình quản lý quảng cáo sau khi dán ID tin nhắn.
- ⚠ "Data mess → Ads chuyển đổi cần kiểu set đặc biệt" — chưa giải thích trong bài này (hẹn video sau).
