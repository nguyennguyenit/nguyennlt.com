# Bài 10 — FB Funnel: Hướng dẫn dùng Funnel Ads cho khách hàng vào hệ thống mà chưa mua hàng (tham khảo)

> Nguồn: `videos/Bài 10 FB Funnel – Hướng dẫn dùng Funnel Ads cho khách hàng vào hệ thống mà chưa mua hàng (tham khảo).mp4` (10:24). Transcript: `transcripts/bai-10.md`. Ảnh màn hình: `frames/bai-10/` (31 khung hình: sơ đồ tư duy "Ads Funnel", hộp thoại "Tạo đối tượng tùy chỉnh từ trang web", danh sách Đối tượng, bảng content TOFU/MOFU/BOFU, Trình quản lý quảng cáo tạo chiến dịch/nhóm quảng cáo/quảng cáo, Thư viện quảng cáo Meta).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **Meta** (Custom Audiences từ trang web, Meta Pixel), **lấy tài liệu Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 02](bai-02-nguyen-tac-muc-tieu.md) (nguyên tắc mục tiêu), [Bài 03](bai-03-content-cuc-ki-quan-trong.md)/[Bài 04](bai-04-luu-tru-content-va-content-khi-chay-landingpage.md) (content TOFU/MOFU/BOFU), [Bài 05](bai-05-su-kien-tren-landingpage.md) (sự kiện landing), [Bài 06](bai-06-tao-va-gui-su-kien-trong-messenger-noi-dung-da-outdate.md)/[Bài 07](bai-07-tao-va-gui-su-kien-trong-messenger-nang-cao-qua-crm-noi-dung-da-outdate.md) (sự kiện Messenger), [Bài 09](bai-09-nguyen-tac-mix-ads-chuyen-doi-ads-mess-tham-khao.md) (1 pixel cho cả hai luồng), [Super Ads Bài 02](../../super-ads-v1/notes/bai-02-remarketing-va-retargeting-trong-ads-funnel.md), [Super Ads Bài 03](../../super-ads-v1/notes/bai-03-remarketing-ket-hop-voi-retargeting-su-dung-ads-funnel-trong-thuc-te.md).

## 1. Tóm tắt

- Đây là phần "dễ nhất": cách setup để quảng cáo **chạy liên tục** [00:03–00:10]. Quy ước chung của khóa: sự kiện ở Content và Chuyển đổi chỉ có 3 loại — **View Content, Hoàn Tất Đăng Ký, Purchase** [00:25–00:38].
- Tạo **3 đối tượng tùy chỉnh từ Pixel** (nguồn Website): View Content, Hoàn tất đăng ký, Purchase; lưu 1 lần, dùng lâu vì đối tượng tự cập nhật theo cửa sổ ngày lùi [00:38–02:13, 03:28–03:38].
- Mỗi đối tượng là **cửa sổ trượt**: hôm nay lấy dữ liệu N ngày trước; tối đa lưu 180 ngày (theo giảng viên); giảng viên thường giữ ~15–30 ngày [01:20–02:24].
- Mapping phễu (theo giảng viên): View Content = đầu phễu; Hoàn tất đăng ký = giữa phễu; Purchase = cuối phễu [04:02–04:12]. Dùng **View Content + Hoàn tất đăng ký làm tệp bao gồm** để chạy thẳng content **tầng cuối (BOFU)** [04:20, 05:49–06:02].
- Để quảng cáo chỉ tới người **chưa mua**: ở nhóm quảng cáo, **bao gồm** View Content + Hoàn tất đăng ký, **loại trừ** Purchase [05:49–06:02]. Còn lại là người vào landing hoặc nhắn tin fanpage nhưng chưa đặt hàng [06:02–06:18].
- Content cho nhóm này = nội dung BOFU: hỗ trợ nhận thức (Action mua hàng…) [07:02–07:11]; chạy lặp lại vì tệp nhỏ (~10.000 người) nên rẻ (ước tính ~500 nghìn) [07:39–08:25].
- Chạy **tin nhắn** cũng làm được cách tương tự, chọn sự kiện View Content/Hoàn tất đăng ký [08:42–09:08]. Kết quả: hệ thống chạy liên tục nhiều content, ví dụ chạy từ tháng 11/2021 [09:29–10:04].

```mermaid
flowchart TD
  P["Pixel (sự kiện web + Messenger)"] --> A1["Tệp: View Content"]
  P --> A2["Tệp: Hoàn tất đăng ký"]
  P --> A3["Tệp: Purchase"]
  A1 -->|"bao gồm"| S["Nhóm quảng cáo BOFU"]
  A2 -->|"bao gồm"| S
  A3 -.->|"loại trừ"| S
  C["Bảng content: TOFU / MOFU / BOFU"] -->|"content BOFU"| S
  S --> R["Chỉ còn người vào hệ thống nhưng chưa mua"]
  R -->|"chạy lặp lại, CPM thấp"| R
```

## 2. Sơ đồ tư duy "Ads Funnel" (frame 001–002, 019; nguyên văn)

Nhánh gốc (frame 001, 00:20): **Ads Funnel** → *Nguyên tắc*; *Cách làm* → Content; Thuần Ads → Chuyển đổi / Mess / MIX; "Setup Ads chạy liên tục" → *Tạo đối tượng*, *Cho đối tượng chạy*; "Ads + Community + Notification"; "Upsale bằng Ads".

Nhánh Chuyển đổi/Mess (frame 002, 019): Chuyển đổi → "Setup theo pixel vì pixel cung cấp sẵn sự kiện tracking" → Landingpage (Viewcontent, Complete Registration, Purchase); Website (Viewcontent, Complete Registration, Add to Cart, Purchase). Mess → "Quy định sự kiện trong Mess" → "Nếu bắt được đầy đủ sự kiện và có CRM trả thông tin" (Vào Mess, nhắn tin → Viewcontent; Để lại SĐT → Complete Registration; Đặt hàng → Add to Cart → Recurring; Nhận hàng thành công → Purchase) / "Hoặc đơn giản như này" (Vào Mess, nhắn tin → Viewcontent; Để lại SĐT → Complete Registration; Đặt hàng → Purchase → Recurring).

Nhánh Content (frame 019, 07:18 — giảng viên mở lại ở [07:02–07:11]):

- **MOFU**: "Cung cấp thông tin" (ghi chú: "Tạo ra ma trận thông tin càng nhiều càng tốt") → Ví dụ: Thông tin sản phẩm; Chức năng sản phẩm; Thành phần cấu tạo; Xác thực thương hiệu, nguồn gốc; Sử dụng sản phẩm cùng sản phẩm TOP ngành (nổi bật) → "Gắn với sản phẩm trong phần cung cấp thông tin". "Gây tranh luận" (2). "Trang cung cấp thông tin" → Chuyển đổi.
- **BOFU**: "Hỗ trợ nhận thức" → "Action mua hàng: Voucher, coupon, review, timline mua hàng ( pre order )"; FOMO → Sợ bỏ lỡ cơ hội → Ví dụ → ddos web. "Trang bán hàng"; "FOMO" (ghi chú: "Nếu dùng FOMO tại đây thì đây là đảo ngược Funnel", 3).
- **Landingpage**: "Content để chạy" → TOFU; "Landingpage" → MOFU->BOFU; "Khuyên mn nên chạy trên website".

## 3. Tạo 3 đối tượng từ Pixel [00:25–03:38] (frame 004–008, 011–012)

- Đã đẩy toàn bộ dữ liệu lên pixel; giờ "lấy dữ liệu từ pixel ra" [00:55–01:06]. Đường đi: **Đối tượng** trên tài khoản quảng cáo → Tạo → **Trang web** → chọn **Nguồn** (pixel) → chọn **Sự kiện** [00:48–01:16].
- Hộp thoại "Tạo đối tượng tùy chỉnh từ trang web" (frame 004, 02:32; nguyên văn): "Bao gồm các tài khoản trong Trung tâm tài khoản đáp ứng **BẤT KỲ** những tiêu chí sau"; **Nguồn** (pixel của tài khoản demo); **Sự kiện: ViewContent**; **Giữ chân: 30 ngày**; "Tinh chỉnh theo"; nút "Thêm nhiều người hơn" và "Đối tượng loại trừ"; **Tên đối tượng: Viewcontent - Pixel**; Mô tả (không bắt buộc); nút "Tạo đối tượng" [01:12–01:20, 02:24–02:31].
- Giữ chân: "30 ngày cũng được hay 90 ngày cũng được" [01:20]; tối đa lưu **180 ngày**; giảng viên thường giữ **15–30 ngày** [02:14–02:24].
- Giải thích cửa sổ trượt [01:25–02:06]: ví dụ hôm nay là 1/4/2023 thì lấy dữ liệu 30 ngày trước; sang ngày hôm sau cửa sổ lùi thêm 1 ngày. Đối tượng tự cập nhật, **chỉ cần tạo 1 lần** và dùng lâu [02:01–02:13].
- Tạo tiếp **Hoàn tất đăng ký** (Pixel, nguồn Website) [02:41–03:08] và **Purchase** (Website → Purchase, đặt tên "Mua hàng - pixel") [03:08–03:16]. Pixel gắn trên landing và dữ liệu từ Messenger đẩy lên [03:01–03:06].
- Kết quả (frame 008, 03:44; 012, 05:10): danh sách Đối tượng có 3 dòng — **Mua hàng - pixel**, **Hoàn tất đăng ký - Pixel**, **Viewcontent - Pixel**; Loại: "Đối tượng tùy chỉnh / Trang web"; Tình trạng "Sẵn sàng"; Quy mô ước tính "Đang chờ" (đối tượng vừa tạo) [03:23–03:38].
- Retention của đối tượng Hoàn tất đăng ký và Mua hàng **không đọc được** trên màn hình (hộp thoại mờ, frame 005, 007) — chỉ View Content (30 ngày) hiển thị rõ. ⚠

## 4. Content cho từng tầng [03:38–04:35] (frame 009–010)

- Cần 1 bảng content "như đã hướng dẫn": gồm tầng TOP (đầu) đến "tầng cuối của phễu", connect về quy ước sự kiện [03:38–03:58].
- Quy ước (theo giảng viên): View Content = đầu phễu; Hoàn tất đăng ký = giữa phễu; Purchase = cuối phễu [04:02–04:12].
- Bảng (frame 009, 03:54; 010, 04:14; nguyên văn cột): Sản phẩm | Funnel | Tiêu đề | Content (text) | Đính kèm (img/video). 13 dòng: dòng 1–5 **TOFU**, 6–10 **MOFU**, 11–13 **BOFU**; ô nội dung còn là mẫu trống ("Add a paragraph text here…", "URL đính kèm").
- Dùng sự kiện View Content + Hoàn tất đăng ký để "chạy thẳng vào tầng cuối" [04:14–04:35].

## 5. Setup chiến dịch: chỉ hiển thị cho người chưa mua [04:35–06:26] (frame 013–016, 022)

- Bài này dùng **tệp đã có sẵn**; cách tìm tệp mới vào hệ thống chưa hướng dẫn ở đây [04:49–04:58].
- Quản lý quảng cáo → tạo chiến dịch → mục tiêu **Doanh số** (giảng viên: "chạy chuyển đổi thì chọn Doanh số") [05:05–05:21]. Màn hình (frame 013, 05:18): các mục tiêu Mức độ nhận biết, Lưu lượng truy cập, Lượt tương tác, Khách hàng tiềm năng, Quảng cáo ứng dụng, **Doanh số** (chọn); "Phù hợp với: Lượt chuyển đổi, Doanh số theo danh mục, Messenger, Instagram và WhatsApp, Cuộc gọi". Tên chiến dịch/nhóm/quảng cáo demo đều là "A" (frame 014, 05:26).
- Nhóm quảng cáo → **Chuyển đổi** (frame 015, 05:42): Vị trí chuyển đổi = **Trang web** (các lựa chọn: Trang web, Ứng dụng, Trang web và ứng dụng, Ứng dụng nhắn tin, Cuộc gọi) → ô **Pixel** → chọn **sự kiện** — chạy Hoàn tất đăng ký thì chọn Hoàn tất đăng ký [05:26–05:49].
- Đối tượng (frame 016/022, 06:30/07:54; nguyên văn): tab "Tạo đối tượng mới"; "Đối tượng tùy chỉnh" — **Bao gồm** người có ít nhất **một** tiêu chí sau → Trang web: **Hoàn tất đăng ký - Pixel**, **Viewcontent - Pixel**; **Loại trừ** người có ít nhất **một** tiêu chí sau → Trang web: **Mua hàng - pixel** [05:49–06:02].
- Kết quả theo giảng viên: chỉ còn người **đã vào landing hoặc đã nhắn tin fanpage nhưng chưa đặt hàng** trên landing/Messenger [06:02–06:18]; "có thể target lại hoặc không… nên target lại cho đúng" [06:22–06:26].
- Các thiết lập còn lại hiện trên màn hình (frame 016, 022, 06:30/07:54): Vị trí Việt Nam; Tuổi 18–65+; Giới tính tất cả; Nhắm mục tiêu chi tiết trống; Ngôn ngữ tất cả; hộp **"Đối tượng tùy chỉnh Advantage"** (☑ "Tiếp cận cả những người không thuộc đối tượng tùy chỉnh khi có khả năng nâng cao hiệu quả") **đang được tích**; giảng viên không nhắc tới. ⚠ Xem mục 8.

## 6. Quảng cáo, chi phí và vòng chạy lặp [06:26–08:41] (frame 017–024)

- Phần Quảng cáo: chọn content và "chạy thẳng" vào nhóm này [06:26–06:46]. Đối tượng là người đã vào landing/nghe tin fanpage mà chưa mua → "đẩy thẳng vào phía cuối cùng" [06:46–06:58].
- Nội dung của tầng cuối = check lại bảng content: **hỗ trợ nhận thức**, gồm **Action** (voucher, coupon, review, timeline mua hàng, pre-order — xem mục 2) [06:58–07:11].
- Lý do (theo giảng viên): khách vẫn nhớ sản phẩm; "vô hình chung là tạo ra 1 dynamic app/ad" [07:13–07:26] ⚠ (ASR "dynamic app"; trên màn hình quảng cáo demo ở frame 020, 07:32 có nguồn nội dung "Danh mục" / "Nội dung Advantage+ cho Danh mục").
- Làm hết 1 lượt rồi "cho chạy, chạy đi chạy lại" [07:29–07:39].
- **Ước tính chi phí (theo giảng viên)** [07:43–08:29]: tệp ~5.000–10.000 người; "10.000 người… 10 lần xếp em" (1 lần = 1.000 lượt hiển thị); CPM "50" (đơn vị nghìn đồng — ⚠ ASR/chưa nêu rõ); kết luận chi phí tối ưu **~500 nghìn**. Frame 023 (08:10) minh họa phép tính máy tính 10.000/1.000 = 10. ⚠ Xem mục 8: phép tính chỉ đúng nếu tần suất ≈ 1.
- Giảng viên gọi cách này là "S-Funnel" ⚠ và nói có thể đưa vào các phễu về sau [08:27–08:38]; đây là cách "lọc ra đối tượng chưa mua hàng, chạy thẳng" [08:34–08:41].

## 7. Chạy tin nhắn và kết quả thực tế [08:42–10:08] (frame 025–031)

- Anh em chạy **tin nhắn** vẫn chọn sự kiện **View Content / Hoàn tất đăng ký** vì "đã link hết với nhau", sự kiện cũng bắt được trên đó [08:42–09:12].
- Màn hình (frame 025, 08:56): vị trí chuyển đổi **Ứng dụng nhắn tin**; ô Pixel ghi **"Không bắt buộc"** (đã chọn pixel); **Sự kiện chuyển đổi: Hoàn tất đăng ký**; Ứng dụng nhắn tin: ☑ Messenger, ☑ Instagram. Đối tượng bao gồm/loại trừ giữ nguyên như mục 5 (frame 026–027, 031).
- Kết luận (theo giảng viên): dùng cách lọc đối tượng này + content đã lên danh sách ⇒ làm ra hệ thống như hệ thống FP1 ⚠ đang chạy, "chạy liên tục" nhiều content [09:12–09:48].
- Minh họa trên **Thư viện quảng cáo Meta** (frame 028–030, 09:44–09:58): nhóm quảng cáo "Khởi chạy Tháng 11 năm 2021" của một thương hiệu khách hàng (tên ẩn), mỗi mục "3 quảng cáo sử dụng nội dung và văn bản này", trạng thái Hoạt động. Giảng viên: chạy từ tháng 11/2021 tới nay với rất nhiều nội dung khác nhau; "đây chính là phần phễu… chạy liên tục" [09:48–10:08]. Cuối bài hẹn "hướng dẫn vào phần sau" [10:08].

## 8. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Tạo đối tượng từ pixel, nguồn Website, theo sự kiện [00:48–01:16] | Meta: Đối tượng tùy chỉnh từ trang web dùng "Meta Pixel, quy tắc đối tượng và sự kiện"; sau khi tạo, "hãy tham chiếu đối tượng này trong tùy chọn nhắm mục tiêu quảng cáo như bạn làm với đối tượng tùy chỉnh tiêu chuẩn" | **Khớp** |
| Đối tượng tự cập nhật, chỉ tạo 1 lần [01:49–02:13] | "Meta sẽ tự động cập nhật đối tượng này dựa trên chính sách giữ chân mà bạn thiết lập." Thêm/xóa người "có thể mất vài giờ để cập nhật. Tuy nhiên, quảng cáo của bạn sẽ tiếp tục chạy" | **Khớp** (lưu ý độ trễ vài giờ) |
| Giữ chân tối đa 180 ngày [02:14] | Tham số `retention_days`: "Từ 1 đến 180 ngày"; nhưng mục Câu hỏi thường gặp ghi "khoảng thời gian dài nhất cho 365 days. Sau 365 ngày, các thành viên… sẽ bị xóa, trừ khi họ truy cập lại…" | **Khớp** với tham số API (180); ⚠ chính tài liệu Meta ghi 2 con số (180 vs 365) — cần kiểm tra giới hạn thực tế trong giao diện |
| Loại trừ đối tượng Purchase để ads chỉ tới người chưa mua [05:49–06:02] | "Tùy chọn nhắm mục tiêu loại trừ sẽ ngăn một đối tượng cụ thể xem quảng cáo của bạn"; trong Trình quản lý quảng cáo, mục đối tượng, bấm **Loại trừ** và thêm đối tượng tùy chỉnh | **Khớp** |
| Loại trừ người đã mua qua Messenger [06:02–06:18, 03:01–03:06] | Trang Meta nêu lợi ích: "loại trừ đối tượng gồm những người đã chuyển đổi qua tin nhắn của bạn" | **Khớp về ý** — **Bổ sung**: chỉ loại trừ được nếu sự kiện Purchase từ Messenger thật sự đã vào nguồn dữ liệu của đối tượng (xem Bài 06–07, outdate; cách gửi chuẩn theo Bài 09) |
| View Content = "đầu phễu", vào landing [04:02–04:07] | Meta Pixel reference: ViewContent là "Một lượt truy cập vào trang web mà bạn quan tâm (ví dụ: trang sản phẩm hoặc trang đích)… sẽ cho bạn biết nếu có người truy cập vào URL của trang web, chứ không cho biết người này xem hay làm gì trên trang đó" | **Khớp**; **Bổ sung**: ViewContent chỉ nghĩa là đã mở URL, chưa chắc đã đọc nội dung |
| Hoàn tất đăng ký = giữa phễu; Purchase = cuối phễu [04:10–04:12] | Pixel reference: CompleteRegistration "Khi một mẫu đăng ký được hoàn tất"; Purchase "Khi giao dịch mua được thực hiện hoặc quy trình thanh toán hoàn tất" (bắt buộc `currency` và `value`) | **Khớp** về định nghĩa sự kiện; "đầu/giữa/cuối phễu" là quy ước của giảng viên, Meta không quy định |
| Đối tượng bao gồm = "ít nhất một tiêu chí" (View Content + Hoàn tất đăng ký) [05:49] | Màn hình dùng đúng nhãn "Bao gồm người có ít nhất **một** tiêu chí sau"; Meta tài liệu không bàn riêng cấu hình này | **Không đối chiếu được** (chỉ có nhãn UI) |
| Hộp "Đối tượng tùy chỉnh Advantage" đang tích (frame 016/022) | Không tìm được trang Meta đọc được về tính năng này trong phiên (URL thử trả 404/không có nội dung) | **Không đối chiếu được**; ⚠ xem mục 10 |
| Chạy tin nhắn chọn sự kiện View Content/Hoàn tất đăng ký vì "đã link hết" [08:42–09:08] | Không có trang chính thức đối chiếu (pixel hay dataset gắn với chiến dịch tin nhắn) | **Không đối chiếu được**; xem Bài 09 (dataset/page) |
| Số lượng đối tượng | "tối đa 10000 Đối tượng tùy chỉnh từ trang web… trong một tài khoản" | **Bổ sung** (giảng viên không nhắc) |

Nguồn: [Meta — Đối tượng tùy chỉnh từ trang web](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/website-custom-audiences) (bản tiếng Việt, truy cập HTTP 200 trong phiên); [Meta — Tài liệu tham khảo API Meta Pixel](https://developers.facebook.com/docs/meta-pixel/reference) (HTTP 200, đọc được danh sách sự kiện chuẩn).

## 9. Nội dung xác nhận hoặc bổ sung từ màn hình

- Tên đối tượng, retention 30 ngày, nhãn "Bao gồm… ít nhất một / Loại trừ… ít nhất một", nhánh Content BOFU/MOFU, bảng content 13 dòng (TOFU 1–5, MOFU 6–10, BOFU 11–13) và hộp Advantage đã tích chỉ có trên màn hình, không có trong lời giảng.
- Bài không có số liệu kết quả; frame 016–027 báo "Số người tiếp cận < 10" vì tài khoản demo mới; ngày demo hiện 11/04/2023.
- **Không chép:** ID tài khoản quảng cáo và ID đối tượng (frame 004–012), tên/ID pixel trong hộp chọn Pixel (frame 015, 025), ID Page, URL Business Manager (frame 011), tên thương hiệu khách hàng trong Thư viện quảng cáo (frame 028–030).
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 10. Điểm đã xác minh / cần xem lại

- ASR: "tệp/đối tượng" = audience; "như con ten / View mời" = ViewContent; "hoàn tất đăng ký" = CompleteRegistration; "PAYCHAY" = Purchase; "xếp em" = impression (hiển thị) hoặc CPM ⚠; "dynamic app" = dynamic ad? ⚠; "S-Funnel" ⚠; "hệ thống của FP1" ⚠ (tên hệ thống/khách hàng không rõ); "giữa chân" = giữ chân (retention).
- ⚠ Giảng viên nói View Content lấy "từ ngày 1 tháng 3" cho hôm nay 1/4 [01:35–01:49]: 30 ngày trước 1/4 là 2/3 — chỉ là ví dụ nói nhanh, không ảnh hưởng nguyên tắc.
- ⚠ **Phép tính chi phí [07:43–08:25]:** 10.000 người × tần suất 10 = 100.000 lượt hiển thị = 100 đơn vị 1.000; × CPM 50 nghìn ≈ 5 triệu, không phải 500 nghìn. Con số 500 nghìn khớp khi **10 đơn vị 1.000 lượt (≈10.000 hiển thị, tần suất ≈1)** × 50 nghìn [INFERENCE]; frame 023 xác nhận phép 10.000/1.000 = 10. Không dùng số này làm ngân sách chuẩn.
- ⚠ Không nêu retention cho tệp Hoàn tất đăng ký và Purchase. Nếu tệp loại trừ Purchase ngắn hơn chu kỳ mua lại, người đã mua có thể quay lại nhóm mục tiêu [INFERENCE].
- ⚠ Hộp "Đối tượng tùy chỉnh Advantage" đang tích: màn hình ghi sẽ "Tiếp cận cả những người không thuộc đối tượng tùy chỉnh khi có khả năng nâng cao hiệu quả". Nếu mục tiêu là chỉ phục vụ người chưa mua thì nên kiểm tra lại mức mở rộng này và mức tôn trọng loại trừ trên tài liệu Meta [INFERENCE]; chưa đối chiếu được.
- ⚠ Meta ghi hai giới hạn giữ chân (180 và 365 ngày) trong cùng tài liệu — xem mục 8.
- ⚠ Bài ghi "(tham khảo)": không có demo kết quả chạy thật; số liệu duy nhất là ước tính miệng và ảnh Thư viện quảng cáo.
- ⚠ Chưa giải thích cách tối ưu chiến dịch tin nhắn khi pixel là "Không bắt buộc"; dữ liệu Messenger→pixel phụ thuộc Bài 06–07 (outdate) và Bài 09.
