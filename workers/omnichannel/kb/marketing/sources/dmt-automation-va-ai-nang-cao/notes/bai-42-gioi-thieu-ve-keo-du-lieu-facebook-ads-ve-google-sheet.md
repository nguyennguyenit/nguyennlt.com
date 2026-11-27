# Bài 42 — DMT: Giới thiệu về kéo dữ liệu Facebook Ads về Google Sheet

> Nguồn: `videos/Bài 42 DMT – Giới thiệu về kéo dữ liệu Facebook Ads về Google Sheet.mp4` (07:51). Transcript: `transcripts/bai-42.md`. Ảnh màn hình: `frames/bai-42/` (2 khung hình: sơ đồ tư duy "Kéo dữ liệu Facebook Ads").
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **Meta** (Graph API rate limiting, Marketing API Ad Account reference), **lấy tài liệu Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 06](bai-06-lien-ket-ung-dung-voi-n8n.md) (liên kết ứng dụng với n8n), [Bài 10](bai-10-cac-node-co-ban-hay-dung-voi-n8n-integration-nodes.md) (integration nodes), [Bài 16](bai-16-mindset-toi-uu-workflow.md) (mindset tối ưu workflow).

## 1. Tóm tắt

- Video mở đầu phần **kéo dữ liệu quảng cáo Facebook về Google Sheet hoặc Larksuite** — theo giảng viên tách thành 2 "khoá" cùng cơ chế, khác nơi lưu [00:03–00:42].
- **Quyền**: dùng **token của app dev** chỉ có quyền đọc/ghi ads; mỗi nick cầm TKQC tạo 1 app dev, hoặc share tất cả TKQC về 1 nick rồi tạo 1 app dev [00:42–02:05].
- **Giới hạn API bản dev**: công thức `600 + 400 × số … đang hoạt động − 0.001 × lỗi người dùng` lời gọi/giờ cho mỗi TKQC; giảng viên khuyên kéo **5 phút/lần** [02:09–04:13].
- **Dữ liệu lấy**: thông tin TKQC (name, id_bm, name_bm, status, disable_reason, currency, balance, payment_card, timezone) + Campaign/Adset/Ad tuỳ chọn; **không lấy ngưỡng và số dư** vì cần token full quyền của nick [04:18–06:47].
- **Template**: Google Sheet / Base Larksuite + workflow clone [06:47–07:34].

```mermaid
flowchart LR
  NICK["Nick cầm TKQC"] -->|"tạo app dev, token quyền đọc ghi ads"| N8N["Workflow n8n (clone)"]
  N8N -->|"5 phút/lần"| API["Meta Marketing API"]
  API --> D["TKQC + Campaign + Adset + Ad"]
  D --> GS["Google Sheet"]
  D --> LS["Base Larksuite"]
```

## 2. Sơ đồ tư duy "Kéo dữ liệu Facebook Ads" (frame 001–002, nguyên văn)

- **Lưu trữ**: Google Sheet; Larksuite
- **Quyền**: Token App dev → Quyền đọc ghi ads → yêu cầu → nick cầm TKQC thì tạo app dev trên nick đó → "Share tất cả TKQC về 1 nick via → tạo 1 app dev"; "Nhiều TKQC trên nhiều nick via → mỗi via tạo 1 app dev"
- **Giới hạn API bản dev**:
  - Công thức tính: "600 + (400 * số campaign đang hoạt động) - (0.001 * lỗi người dùng) API calls/giờ" → "min là 6s/1 lần call API"
  - "Ví dụ: 5 quảng cáo đang chạy và 100 lỗi người dùng" → "600 + (400 * 5) - (0.001 * 100) = 600 + 2,000 - 0.1 = 2,599.9 API calls/giờ"
  - "Với bản dev thì setup kéo dữ liệu 5 phút / 1 lần là thoải mái"
  - "Không giới hạn số lượng TKQC, nick via cầm TKQC"
- **Dữ liệu lấy**:
  - "Thông tin TKQC: name, id_bm, name_bm, status, disable_reason, currency, balance, payment_card, timezone" → "Không có ngưỡng và số dư do lấy thông tin này cần Token Full quyền của via (rủi ro có thể bị checkpoint tài khoản nên mình không cho vào)"
  - Campaign — tùy chọn; Adset — tùy chọn; Ad — tùy chọn
- **Template**: Google Sheet / Base Larksuite; Workflow clone

## 3. Quyền truy cập [00:42–02:08]

- Token của **app dev** chỉ có quyền **đọc ghi ads** [00:46–00:58].
- Yêu cầu: nick cầm tài khoản quảng cáo phải tạo app dev trên chính nick đó. Ví dụ 5–7 TKQC nằm trên nhiều nick → mỗi nick tạo 1 app dev, cấp quyền, lấy thông tin điền vào file [00:58–01:19].
- Cách gọn: **share tất cả TKQC về 1 nick** → chỉ cần tạo 1 app dev [01:21–01:44]; nhiều TKQC trên nhiều nick → mỗi nick 1 app dev [01:44–02:03].

## 4. Giới hạn API bản dev [02:09–04:16]

- Theo giảng viên, công thức do Meta cung cấp; 600 là mặc định của bản dev [02:20–02:31].
- ⚠ Lời giảng về bản thương mại lẫn lộn: "hình như là 100 hay là 12… 12.000… bản dev là 60.000" [02:32–02:40] — xem đối chiếu mục 7.
- Cộng `400 × số campaign đang hoạt động`, trừ `0.001 × số lỗi người dùng` → số lời gọi API/giờ; tài khoản mới chưa có dữ liệu thì "min 6 giây / 1 lần call" [02:41–03:01].
- Ví dụ 5 quảng cáo đang chạy, 100 lỗi → gần 2.600 lời gọi/giờ [03:07–03:37].
- Bản dev setup kéo **5 phút/lần** là thoải mái; không cần 1–2 phút vì theo giảng viên dữ liệu trình quản lý quảng cáo "hình như 5–10 phút" mới cập nhật một lần [03:37–04:01] ⚠.
- Công thức tính cho **mỗi TKQC**, nên không giới hạn số TKQC kéo [04:03–04:16].

## 5. Dữ liệu lấy [04:18–06:47]

- Thông tin TKQC: tên, ID BM, tên BM, trạng thái, lý do vô hiệu hoá, đơn vị tiền tệ, **số tiền đã chi trong kỳ thanh toán** (giảng viên giải thích trường này: ví dụ ngưỡng 20 triệu, đã tiêu 10 triệu → 10 triệu), payment card (phương thức thanh toán), timezone [04:25–05:05].
- **Không** đưa **ngưỡng** và **số dư** vào, vì [05:08–06:31]:
  - phải dùng **token full quyền** của nick; dùng không cẩn thận dễ bị **checkpoint** hoặc request quá nhiều;
  - theo giảng viên, ngưỡng/số dư **không có API chính thống**, phải lấy cách khác qua hệ thống của giảng viên → phải share token full quyền → nếu tài khoản gặp vấn đề thì "gõ đầu mình", nên đóng luôn.
- Campaign / nhóm quảng cáo / quảng cáo: tuỳ chỉnh xuất trường nào cũng được [06:35–06:47].

## 6. Template [06:47–07:34]

- Template Google Sheets hoặc Base Larksuite có sẵn các trường hay dùng nhất: thông số cơ bản, tin nhắn, chuyển đổi; muốn thêm trường thì thêm vào [06:47–07:11].
- Kèm **workflow clone** để setup tự động kéo dữ liệu; chi tiết ở các video sau [07:11–07:34].

## 7. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức Meta | Kết luận |
|---|---|---|
| "600 + 400 × số **campaign** đang hoạt động − 0.001 × lỗi người dùng" lời gọi/giờ | Graph API Rate Limiting — mục **Ads Insights**, quyền truy cập tiêu chuẩn: "Calls within one hour = 600 + 400 * Number of Active ads - 0.001 * User Errors"; "Số quảng cáo đang hoạt động là số quảng cáo hiện đang chạy trên mỗi tài khoản quảng cáo" | **Khớp** công thức, ⚠ **lệch biến**: là số **quảng cáo (ads)** đang hoạt động, không phải campaign (ví dụ trên màn hình lại dùng "5 quảng cáo" — đúng) |
| Bản "thương mại" 12.000 / bản dev 60.000 [02:32–02:40] | Cùng trang: quyền truy cập **nâng cao** (Ads Insights): "190000 + 400 * Number of Active ads - 0.001 * User Errors"; mục **Ads Management**: tiêu chuẩn "300 + 40 * Number of Active ads", nâng cao "100000 + 40 * Number of Active ads" | ⚠ **Lệch**: các con số 12.000/60.000 không có trong tài liệu; app mới mặc định ở tier development, muốn quota cao hơn xin **Ads Management Standard Access** qua App Review |
| Công thức tính theo từng TKQC | "Số quảng cáo đang hoạt động là số quảng cáo hiện đang chạy trên mỗi tài khoản quảng cáo" | **Khớp** |
| "min 6s/1 lần call API" | Tài liệu nói giới hạn còn phụ thuộc tổng CPU time và wall time trong 1 giờ; xem header `X-Business-Use-Case` (`estimated_time_to_regain_access`) | **Không có** trong tài liệu — con số của giảng viên |
| Trường TKQC: name, status, disable_reason, currency, balance, timezone | Ad Account reference: `account_status` (1 = ACTIVE, 2 = DISABLED…), `disable_reason`, `currency`, `balance` "Bill amount due for this Ad Account", `amount_spent` "Current amount spent by the account with respect to spend_cap", `funding_source_details`, `timezone_name` | **Khớp**; ⚠ `balance` theo Meta là **số tiền hoá đơn đang nợ**, gần với giải thích "đã tiêu trong kỳ thanh toán" của giảng viên |
| Ngưỡng thanh toán không có API chính thống | Ad Account reference không có trường ngưỡng thanh toán | **Khớp** (không tìm thấy trường ngưỡng trong tài liệu) |
| Dùng "nick via" và share TKQC về 1 nick | — | ⚠ "Via" là nick Facebook mua/phụ — rủi ro vi phạm điều khoản tài khoản Meta [INFERENCE]; an toàn hơn là share TKQC qua **Business Manager** cho tài khoản thật/System User [INFERENCE] |

Nguồn: [Meta — Graph API Rate Limiting](https://developers.facebook.com/docs/graph-api/overview/rate-limiting); [Meta — Marketing API Rate Limiting](https://developers.facebook.com/docs/marketing-api/overview/rate-limiting); [Meta — Ad Account reference](https://developers.facebook.com/docs/marketing-api/reference/ad-account); [Meta — Marketing API Authorization](https://developers.facebook.com/docs/marketing-api/overview/authorization).

## 8. Nội dung xác nhận hoặc bổ sung từ màn hình

- Toàn bộ sơ đồ tư duy (mục 2) chỉ có trên màn hình; ví dụ tính 2,599.9 calls/giờ đọc từ frame 002.
- Không có token, ID hay thông tin nhạy cảm trên màn hình.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 9. Điểm đã xác minh / cần xem lại

- ASR: "LockSuite/Luxus/LogBase/BlackBase" = Larksuite / Lark Base; "BNAC" ⚠ (có thể là agency); "Digital Meter" = Digital Marketer; "VIA/Dixvier" = nick via; "đọc ký S" = đọc ghi ads; "lỗ vợi dùng" = lỗi người dùng; "côn" = call; "Asset" = Adset; "Camping" = Campaign; "trung kỳ thanh toán" = trong kỳ thanh toán; "cầm nhầm" ⚠ = cập nhật; "gục flow" = workflow.
- Bài 41 trùng video với STTTv4 Bài 10 nên không trích xuất lại: xem [Bài 41](bai-41-lam-noi-dung-tu-insight-da-phan-tich-voi-ai.md).
- ⚠ "5–10 phút dữ liệu mới cập nhật" là ước lượng của giảng viên ("hình như"), chưa có tài liệu đối chiếu.
- ⚠ Video giới thiệu chưa hướng dẫn tạo app dev / cấp quyền (`ads_read`/`ads_management`) — chờ video sau.
