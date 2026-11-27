# Bài 30 — DMT: Đẩy data của đơn hàng mua hàng tại landingpage/website lên dataset mess

> Nguồn: `videos/Bài 30 DMT – Đẩy data của đơn hàng mua hàng tại landingpage-website lên dataset mess.mp4` (04:14). Transcript: `transcripts/bai-30.md`. Ảnh màn hình: `frames/bai-30/` (11 khung hình: Smax Bot-Auto, Meta Dataset trong Smax, n8n).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **Meta** (Conversions API), **lấy tài liệu Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 28](bai-28-ban-thong-tin-mua-hang-qua-messenger-khi-khach-hang-mua-hang-tren-website-landingpage-hoac-cua-hang-offline-phan-1.md)/[Bài 29](bai-29-ban-thong-tin-mua-hang-qua-messenger-khi-khach-hang-mua-hang-tren-website-landingpage-hoac-cua-hang-offline-phan-2.md) (gửi tin đơn hàng qua page), [Bài 27](bai-27-huong-dan-tinh-nang-bot-api-tinh-nang-nang-cao-ket-noi-cac-nen-tang-voi-chatbot-rat-quan-trong.md) (Bot API); khoá [STTTv4.5 Bài 19](../../stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-19-meo-1.md) (mẹo tương tự: mua web → đẩy Purchase lên dataset Mess).

## 1. Tóm tắt

- Nối tiếp Bài 28–29 (Bài 29 chỉ dựng bước lưu SĐT vào datatable): trên màn hình đã có sẵn kịch bản Bot API để page gửi tin xác nhận đơn (đặt trên website) cho khách — phần dựng kịch bản gửi tin không có trong video nào đã quay [INFERENCE]; bài này thêm thẻ **Messenger Dataset CAPI** vào block đó để **đẩy sự kiện Purchase** lên **dataset Messenger** [00:03–01:54].
- Cách làm trong Smax: bật module **Meta Dataset** (Extend Modules) → **connect page với dataset** → trong block thêm thẻ **Messenger Dataset CAPI**: **Event Name: Purchase**, **Purchase price** = thuộc tính `money`, **Currency: VND** [00:30–01:54].
- Theo giảng viên: vừa có sự kiện mua trên **web** (dataset web), vừa có sự kiện mua trong **Messenger** (dataset mess) → lợi cho cả quảng cáo chuyển đổi và quảng cáo tin nhắn; "đúng theo rule của Meta", "không phải trick lách" [01:54–04:05].
- ⚠ Đối chiếu Meta: **sai nguyên tắc** — Meta ghi rõ sự kiện messaging **chỉ được đại diện tương tác trong hội thoại**, **không phải chuyển đổi xảy ra trên website**; đơn mua trên web phải gửi qua **Conversions API cho web**.

```mermaid
flowchart LR
  WEB["Khách mua trên website/landing"] --> N8N["n8n: tra phone trong datatable"]
  N8N -->|"Bot API"| BLK["Smax block 'Gửi tin nhắn từ page đến khách hàng'"]
  BLK --> TXT["Messenger Text: thông tin đơn"]
  BLK --> CAPI["Messenger Dataset CAPI: Purchase, money, VND"]
  CAPI -.->|"⚠ Meta: sự kiện web phải gửi qua CAPI web"| DS["Dataset (nguồn Messenger)"]
```

## 2. Cấu hình trong Smax [00:30–03:12] (frame 001–011)

- Kịch bản **Bot API** "Gửi tin nhắn từ page đến khách hàng" (đã dựng sẵn, cùng cơ chế Bài 27): trigger → block cùng tên chứa **Messenger Text** ("Chào bạn. Bạn vừa đặt hàng thành công trên hệ thống, dưới đây là thông tin đặt hàng của bạn. SĐT: {{phone_test}} Email: {{email_test}}", sau thêm "Money: `money`") (frame 001–002, 006–007) [00:30–01:54].
- Thêm thẻ: tìm "CAPI" → **Messenger Dataset CAPI** (frame 002) [00:33–00:38]. Nếu chưa có: menu **Extend Modules → Meta Dataset** → kích hoạt (frame 003) [00:38–01:04].
- Màn **Meta Dataset** (frame 004): tab **Dataset / Event logs**; "Total Dataset", "Dataset(Mess)"; danh sách dataset – trang – BM → **connect** page với dataset [01:04–01:24].
- Sau khi connect, thẻ trong block **tự chọn dataset theo page** đã kết nối [01:25–01:35].
- Thẻ **Messenger Dataset CAPI** (frame 007–008, nguyên văn): **Event Name: Purchase**; **Purchase price**: `money` (thuộc tính); **Currency: VND** [01:35–01:54].
- Thanh trên của block: "Content cards: 1 · Sent: 3 · 24h Messenger Tags: NONE" (frame 002/007).
- Hướng dẫn kết nối page–dataset: xem tài liệu của Smax [02:34–03:12].

## 3. Lý giải của giảng viên [01:54–04:05] (frame 010)

- Website/landing có sự kiện mua trên web; Messenger cũng có sự kiện mua → "đồng bộ được cả hai dữ liệu lên dataset" [01:54–02:07].
- Theo giảng viên: dataset của **mess** và của **website** là **hai luồng độc lập**, chỉ gộp chung một tên để dễ quản lý → làm cách này lợi cho **chạy chuyển đổi** và **chạy quảng cáo tin nhắn** — "mẹo rất hay" [02:07–02:27].
- Điều kiện: page phải **kết nối với dataset** [02:29–02:34].
- Vì sao "gửi được": khách đã **để lại SĐT trên page**, thông tin đã lưu vào datatable (workflow n8n frame 010: "Lưu thông tin khách hàng về datatable" và "Check phone trong datatable và gửi tin nhắn từ page cho khách hàng") → Meta hiểu đây là khách **quay lại mua lần 2** — "đúng theo rule của Meta", "không phải trick để lách"; "một công đôi việc" [03:12–03:52].

## 4. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức Meta | Kết luận |
|---|---|---|
| Đẩy Purchase của đơn **mua trên website** lên dataset qua kênh Messenger | Conversions API for Business Messaging: "messaging events should **only represent customer interactions that occur in the messaging thread, not conversions that occur on other channels like websites**… choosing the corresponding action source" | ⚠ **Lệch**: đơn web phải gửi bằng **Conversions API cho web** (`action_source: website`), không gửi thành sự kiện messaging |
| "Dataset mess và web độc lập, đẩy cả hai lợi cho cả hai loại quảng cáo" | FAQ cùng trang: "If a conversion happens outside of the messaging thread, you should still send that event back to Meta using the **relevant Conversions API product**… on your website, use the Conversions API for web… The event will still be attributed to the click ID" | ⚠ **Lệch**: gửi cùng một đơn từ 2 nguồn là **đếm trùng** chuyển đổi [INFERENCE]; Meta vẫn phân bổ đúng khi chỉ gửi qua CAPI web |
| "Đúng rule của Meta, không phải trick" | Như trên | ⚠ **Lệch** với tài liệu chính thức |
| Thẻ Messenger Dataset CAPI: Event Purchase, giá trị + VND | Purchase cần `value` + `currency` | **Khớp** về trường dữ liệu (dùng cho mua hàng **chốt trong chat**) |
| Khách để lại SĐT trên page → "khách quay lại mua lần 2" | — | Diễn giải của giảng viên; Meta không có quy tắc như vậy |

Nguồn: [Meta — Conversions API for Business Messaging](https://developers.facebook.com/documentation/ads-commerce/conversions-api/business-messaging); [Meta — Deduplicate Pixel and server events](https://developers.facebook.com/documentation/ads-commerce/conversions-api/deduplicate-pixel-and-server-events).

## 5. Nội dung xác nhận hoặc bổ sung từ màn hình

- Kịch bản Bot API, thẻ Messenger Dataset CAPI, màn Meta Dataset và workflow n8n chỉ có trên màn hình.
- **Không chép:** ID dataset, ID page/BM, tên các page/BM khác trong danh sách, URL Post API (slug, trigger-id), tên miền instance n8n, ID execution.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 6. Điểm đã xác minh / cần xem lại

- ASR: "thẻ copy" = thẻ CAPI; "mét/map" = Messenger; "s mắc/AdMark Law" ⚠ = Smax; "tết" = page; "số ấn thoại" = số điện thoại; "tốt trích" = trick; "bảy là cái lượt mua" = đẩy lượt mua.
- ⚠ Bài không mở Events Manager để xác nhận sự kiện đến dataset.
- ⚠ Mẹo tương tự đã được ghi Lệch ở [STTTv4.5 Bài 19](../../stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-19-meo-1.md).
