# Bài 14 — FB Funnel: Upsale bằng Ads (tham khảo)

> Nguồn: `videos/Bài 14 FB Funnel – Upsale bằng Ads (tham khảo).mp4` (06:36). Transcript: `transcripts/bai-14.md`. Ảnh màn hình: `frames/bai-14/` (18 khung hình: sơ đồ tư duy "Ads Funnel", Ads Manager — tạo chiến dịch Doanh số, nhóm quảng cáo, quảng cáo danh mục; bảng content Lark; trang khoá học của giảng viên).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **Meta** (Custom Audiences, Catalog / Advantage+ catalog ads), **lấy tài liệu Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 08](bai-08-gui-tin-nhan-hang-ngay-cho-khach-hang-da-dat-hang-noi-dung-da-outdate.md) (Recurring — đã ngừng ở VN), [Bài 10](bai-10-huong-dan-dung-funnel-ads-cho-khach-hang-vao-he-thong-ma-chua-mua-hang-tham-khao.md) (tạo tệp từ pixel, loại trừ người mua), [Bài 03](bai-03-content-cuc-ki-quan-trong.md) (content BOFU), [Bài 04](bai-04-luu-tru-content-va-content-khi-chay-landingpage.md) (bảng lưu content).

## 1. Tóm tắt

- Phần cuối của "Cách làm": **Upsale bằng Ads** — thay vì gọi điện chăm sóc lại, để khách **chủ động quay lại** [00:03–00:38].
- Hai cách: (1) **Recurring** — gửi voucher/coupon cho người đã mua (Bài 08); (2) **chạy quảng cáo** nhắm **tệp người đã mua hàng** [00:39–02:07].
- Content: **BOFU** (giảm giá, coupon, voucher, review) + thông tin sản phẩm; sản phẩm **liên quan nhau** — mua áo → chạy bán quần; mua bàn phím → chạy bán bàn ghế; hình ảnh thể hiện **cả hai sản phẩm** dùng cùng nhau [02:14–04:17].
- Theo giảng viên: tệp ≥ ~5.000 người, chi phí ~5 lần CPM (ví dụ CPM 50.000 ₫ → ~250.000 ₫); "lên quảng cáo 1 lần rồi để đó" như một **hệ thống khép kín**, kiểu Dynamic Ads nhưng "cấp cao hơn" [04:17–05:05].
- Chạy được cả chuyển đổi và Messenger; giảng viên thường chạy **chuyển đổi** vì "lười tư vấn" [05:05–05:17].

```mermaid
flowchart LR
  B["Khách đã mua (Purchase)"] -->|"tệp tuỳ chỉnh từ pixel"| A["Ads Doanh số / Chuyển đổi"]
  A -->|"content BOFU: voucher, coupon, review"| X["Sản phẩm liên quan: áo → quần, bàn phím → bàn ghế"]
  X --> R["Mua lại (upsell)"]
  B -.->|"Recurring (Bài 08) — ⚠ đã ngừng ở VN"| V["Gửi voucher qua Messenger"]
```

## 2. Sơ đồ tư duy (frame 001–004, 011–015, 018; nguyên văn)

- Cách làm → Thuần Ads → Mess → … Đặt hàng → Purchase → **Recurring**; **MIX**; **Setup Ads chạy liên tục** → Tạo đối tượng / Cho đối tượng chạy.
- Ads + Community + Notification → Community / Notification (SMS, ZNS, Email).
- **Upsale bằng Ads** → **How** → "Sản phẩm liên quan đến nhau" (Đã mua áo chạy quần; Mua bàn phím chạy bàn ghế) / "Content theo concept (có liên quan đến sp trước)" → Content.

## 3. Thiết lập quảng cáo upsell [01:13–02:14] (frame 005–009)

- **Tạo chiến dịch mới → Chọn mục tiêu chiến dịch: Doanh số** ("Tìm kiếm những người có khả năng mua sản phẩm hoặc dịch vụ của bạn"; phù hợp với: Lượt chuyển đổi, Doanh số theo danh mục, Messenger/Instagram và WhatsApp, Cuộc gọi) [01:16–01:28].
- Nhóm quảng cáo: **Vị trí chuyển đổi: Trang web** (chạy tin nhắn thì chọn "Ứng dụng nhắn tin"); **Pixel** (chọn pixel); **Sự kiện chuyển đổi: Hoàn tất đăng ký** (ví dụ trên màn hình) [01:28–01:45].
- Ngân sách hằng ngày 400.000 ₫ (frame 007); **Đối tượng → tạo mới → chọn trực tiếp những người đã mua hàng** [01:47–02:07].
- Quảng cáo (frame 009): định dạng **Danh mục** (catalog), "Nội dung Advantage+ cho Danh mục"; bản xem trước Bảng feed / Tin và reels.

## 4. Content upsell [02:14–04:17] (frame 010)

- Chạy thẳng content **BOFU**: giảm giá, action, coupon/voucher, review sản phẩm, kết hợp thông tin sản phẩm — "đưa thẳng vào mặt khách hàng" [02:14–02:37].
- Lý do (theo giảng viên): khách đã mua còn nhớ thương hiệu, đang dùng sản phẩm → thông tin mới "được chú ý hơn"; chất lượng đủ tốt thì được ưu tiên [02:37–02:58].
- **Sản phẩm liên quan nhau**: mua áo → chạy bán quần (không chạy lại áo); mua bàn phím → chạy bàn ghế [02:58–03:28].
- **Concept**: hình/video thể hiện người mặc **cả áo và quần**; góc setup có **cả bàn phím và bàn ghế** — "content hướng ấn tượng" [03:32–04:17].
- Bảng content Lark (frame 010): cột Sản phẩm, Funnel (TOFU 1–5, MOFU 6–10, BOFU 11–13), Tiêu đề, Content (text), Đính kèm (img/video).

## 5. Chi phí và vận hành [04:17–05:17]

- Theo giảng viên: tệp khách từ ~**5.000 người** trở lên; chi phí ~**5 lần CPM** — CPM 50.000 ₫ → ~250.000 ₫ [04:17–04:44].
- Build hệ thống to dần, "lên quảng cáo 1 lần rồi vứt đấy cho nó chạy" — giống Dynamic Ads nhưng "cấp cao hơn", tự động, kết hợp chuyển đổi và Messenger [04:44–05:08].
- Giảng viên thường chạy chuyển đổi hơn Messenger vì "lười tư vấn, lười chốt" [05:08–05:17].
- Ngoài lề: khoá Funnel trên nhóm Zalo trước đây (~20 người đăng ký) sẽ được hoàn tiền; nội dung đưa lên đây (trang khoá học "Hướng dẫn làm phễu bán hàng", frame 016–017) [05:24–06:20].

## 6. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức Meta | Kết luận |
|---|---|---|
| Nhắm tệp người đã mua từ pixel | Website Custom Audiences: tạo tệp theo sự kiện trên website; `retention_days` "Between `1` and `180` days"; `prefill` mặc định gồm cả hoạt động trước khi tạo tệp | **Khớp**; **bổ sung**: chọn retention phù hợp chu kỳ mua lại |
| "Giống Dynamic Ads nhưng cấp cao hơn"; quảng cáo định dạng Danh mục | Catalog: "Advantage+ Catalog Ads — Feature products in different formats that Meta serves dynamically as personalized ads" | **Bổ sung**: Meta có sẵn Advantage+ catalog ads cho bán chéo theo danh mục — chính là định dạng "Danh mục" trên màn hình |
| Sự kiện chuyển đổi "Hoàn tất đăng ký" cho chiến dịch upsell | Pixel reference (đã đối chiếu ở Bài 02/05): Purchase là sự kiện mua hàng | ⚠ **Lệch nhẹ** [INFERENCE]: mục tiêu upsell là mua lại → thường tối ưu **Purchase**; màn hình chọn CompleteRegistration có thể chỉ là ví dụ |
| ~5.000 người, chi phí ~5× CPM (50.000 → 250.000) | — | Không đối chiếu được; [INFERENCE] 250.000 ₫ ≈ 5.000 lượt hiển thị = mỗi người thấy ~1 lần — muốn tần suất cao hơn thì chi phí tăng tương ứng |
| Recurring để gửi voucher | Marketing Messages FAQ (đối chiếu ở [Bài 08](bai-08-gui-tin-nhan-hang-ngay-cho-khach-hang-da-dat-hang-noi-dung-da-outdate.md)) | ⚠ **Outdate** ở Việt Nam từ 10/02/2026 |

Nguồn: [Meta — Website Custom Audiences](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/website-custom-audiences); [Meta — Catalog](https://developers.facebook.com/docs/marketing-api/catalog).

## 7. Nội dung xác nhận hoặc bổ sung từ màn hình

- Cài đặt chiến dịch/nhóm/quảng cáo, sơ đồ nhánh Upsale, bảng content chỉ có trên màn hình.
- **Không chép:** ID và tên tài khoản quảng cáo, tên/ID pixel trong danh sách chọn (frame 006), tên các chiến dịch có sẵn, tên học viên/doanh nghiệp được nhắc ("anh Trinh … BKEF" ⚠), thông báo popup góc phải (frame 014).
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 8. Điểm đã xác minh / cần xem lại

- ASR: "Hau" = How; "Recruiting" = Recurring; "tài khoản bảng cáo" = tài khoản quảng cáo; "kinh ngắn" = tin nhắn; "thân thiểu" ⚠ = BOFU/thúc đẩy; "cốt túc Action" ⚠; "Coupon Voyager" = coupon, voucher; "góc con xét" = góc setup; "Dynamics App" = Dynamic Ads; "chuyển đuổi" = chuyển đổi.
- ⚠ Màn hình chọn sự kiện "Hoàn tất đăng ký" dù mục tiêu là mua lại.
- ⚠ Không có kết quả chạy upsell thực tế — bài "(tham khảo)".
