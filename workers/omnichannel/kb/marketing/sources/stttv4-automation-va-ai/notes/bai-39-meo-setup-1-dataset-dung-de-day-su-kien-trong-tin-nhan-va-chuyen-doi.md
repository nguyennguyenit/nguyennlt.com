# Bài 39 — STTTv4: Mẹo setup 1 dataset dùng để đẩy sự kiện trong tin nhắn và chuyển đổi

> Nguồn: `videos/Bài 39 STTTv4 – Mẹo setup 1 dataset dùng để đẩy sự kiện trong tin nhắn và chuyển đổi.mp4` (08:05). Transcript: `transcripts/bai-39.md`. Ảnh màn hình: `frames/bai-39/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức (Meta Conversions API / Events Manager, Smax, LadiPage), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: CAPI cho tin nhắn & dataset [Bài 21](bai-21-chay-ads-dung-dataset-p2-co-demo.md), [Bài 10](bai-10-zoom-content-ai.md); đẩy data cũ lên dataset [Bài 40](bai-40-day-data-cu-len-dataset-co-template-cho-moi-nguoi-hoc-cho-de-hieu.md).

## 1. Tóm tắt

- Mẹo: dùng **một dataset "tổng"** chứa dữ liệu mọi kênh, vừa chạy **chuyển đổi** (website/landing page) vừa chạy **tin nhắn**; về lâu dài lượng dữ liệu lớn nên "khá ngon" (theo giảng viên) [00:03–00:33], [07:43–08:01].
- Điều kiện dùng (theo giảng viên): sản phẩm chạy chuyển đổi và chạy tin nhắn **cùng phân khúc khách hàng** và **cùng đối tượng khách hàng**; sản phẩm khác hẳn thì **không** gộp [00:33–01:07].
- Thứ tự: **setup dataset trên Mess trước** → **lấy dataset đã setup trên Mess** → **setup cho website / landingpage** [01:07–01:51].
- Mess: Smax → **Marketplace → Meta CAPI → Connect**, chọn tài khoản, business, page; page phải nằm trong **BM** và BM có **quyền cao nhất (admin)** với page [01:51–04:16].
- Web: Events Manager → **Tập dữ liệu → Cài đặt** lấy **ID tập dữ liệu** + **tạo mã truy cập** → dán vào **LadiPage → Tích hợp → Facebook Conversion API**; WordPress dùng plugin **Facebook for WooCommerce**; Shopify dùng ứng dụng liên kết [04:16–07:43].
- Lưu ý: trình duyệt setup phải là trình duyệt **login tài khoản cầm BM với quyền admin** [06:50–07:21].

## 2. Sơ đồ (Lark, frame 001, 016–017; chép nguyên văn)

Tiêu đề: **"Cách setup dataset dùng cho cả chuyển đổi và tin nhắn (dataset tổng chứa mọi thông tin)"**

```mermaid
flowchart LR
  SP["Sản phẩm"] --> A["Cùng phân khúc khách hàng"]
  SP --> B["Cùng đối tượng khách hàng"]
  S1["Setup dataset trên mess trước"] --> S2["Lấy dataset đã setup trên mess"]
  S2 --> S3["Setup cho website / landingpage"]
  N["Trình duyệt setup là trình duyệt login tài khoản cầm BM với quyền admin"]
```

## 3. Điều kiện gộp một dataset [00:03–01:07]

- Dataset tổng "chứa tất cả dữ liệu của các kênh" [00:03–00:33].
- Chỉ dùng khi sản phẩm **cùng phân khúc** và **cùng đối tượng** — vì dữ liệu đẩy lên dataset về lâu dài sẽ "đúng nhất"; sản phẩm khác hoàn toàn thì không nên [00:33–01:07].

## 4. Bước 1 — Dataset cho tin nhắn qua Smax [01:51–04:16] (frame 002–007)

- Smax (Bots-Auto) → biểu tượng ứng dụng → **Marketplace** (Payment Hub, **Meta CAPI**, Meta Catalogs, GenAI…). Người mới: bấm nút cam **Connect** để kích hoạt; đã kích hoạt thì hiện **Activated** [01:59–02:28] (frame 003).
- Meta CAPI = "Meta Conversion API", cơ chế đẩy dữ liệu lên dataset [02:28–02:35]. Trang Meta CAPI có tab **Dataset / Event logs / Up Events**, bảng `STT | STATUS | PAGE | DATASET ID | CREATED BY | QUANTITY SENT | CREATED AT` (frame 004).
- **Connect** → hộp thoại Facebook "Đã kết nối … với Smax" → chọn **tài khoản**, **business**, **page** → lưu [02:40–03:54] (frame 005).
- **Điều kiện bắt buộc** (theo giảng viên): page phải **nằm trong BM**, và BM phải có **quyền cao nhất (admin)** với page [03:08–03:33]. Demo của giảng viên không làm trên BM nên dataset không hiện ở bước này [03:41–04:15].
- Có thể chọn workspace Smax khác ở menu góc trái (frame 006).

## 5. Bước 2 — Dùng lại dataset cho landing page/website [04:16–07:43] (frame 008–013)

- Meta Business → **Cài đặt cho doanh nghiệp → Nguồn dữ liệu → Tập dữ liệu** → chọn dataset vừa tạo (ví dụ "Page Demo Dataset") [04:16–04:44] (frame 008–009).
- Tab **Cài đặt** (frame 010, 012): **ID tập dữ liệu**, "Đã liên kết: Trang …"; mục **"Thiết lập tiện ích tích hợp trực tiếp"** → tạo mã truy cập, thông báo "Sao chép và lưu mã truy cập ở nơi an toàn vì Facebook sẽ không lưu trữ mã này." [04:44–05:45]. Các mục khác: "Thiết lập bằng Cổng API Chuyển đổi", "Thiết lập qua tiện ích tích hợp của đối tác" (Wordpress, Tealium, Segment…), "Gia hạn tải lên dữ liệu phân bổ".
- **LadiPage** → **Tích hợp → Tài khoản liên kết → Tạo tài khoản liên kết** → **Facebook Conversion API** (frame 011, 013): `Tên tài khoản liên kết`, `Pixel ID` (= ID tập dữ liệu), `Token` (= mã truy cập) → **Thêm tài khoản**; sau này chọn tài khoản này trên các landing page [05:06–06:02].
- **WordPress**: dùng plugin của Meta — **Facebook for WooCommerce**; theo giảng viên trước đây "hơi tù" nhưng hiện ổn; khi cài sẽ yêu cầu login vào BM [06:09–06:50].
- Code tay: liên hệ đội dev [07:21–07:30]. **Shopify**: tìm ứng dụng liên kết, hỗ trợ nhanh vì nền tảng lớn [07:30–07:43].
- Lưu ý: tài khoản/trình duyệt setup phải **login tài khoản cầm BM với quyền admin** thì mới nhận [06:50–07:21] (frame 016).

## 6. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Một dataset tổng cho cả web và tin nhắn | Meta Help "About datasets": sự kiện **website, app, offline và messaging** được gộp chung trong **một dataset** | **Khớp** — Meta hỗ trợ gộp; điều kiện "cùng phân khúc/đối tượng" là **khuyến nghị của giảng viên**, không phải quy định Meta |
| Setup trên Mess trước rồi dùng dataset đó cho web | Meta CAPI for Business Messaging: tạo dataset bằng `POST /{PAGE_ID}/dataset`; **nếu page đã có `dataset_id` thì trả về id đó** | Khớp hướng: mỗi page gắn một dataset; setup Mess trước rồi dùng lại ID cho web giúp tránh tạo dataset rời [INFERENCE] |
| Page phải nằm trong BM, BM có quyền admin | Meta: nếu Page gắn với business account và quyền `business_management` được cấp trên business, dataset hiện trong business account; nếu không thì **ẩn với nhà quảng cáo**. Token cần quyền `page_events` | **Khớp** — đúng lý do demo không thấy dataset khi không làm trên BM |
| Sự kiện tin nhắn gửi qua CAPI | Meta: payload `action_source: "business_messaging"`, `messaging_channel: "messenger"`, `user_data.page_id`, `page_scoped_user_id` | Bổ sung kỹ thuật (Smax đảm nhận phần gửi) |
| Tạo mã truy cập ở Cài đặt dataset, dán vào LadiPage | Màn hình Events Manager: "Sao chép và lưu mã truy cập ở nơi an toàn vì Facebook sẽ không lưu trữ mã này" | Khớp; mã truy cập là bí mật — không chia sẻ |
| WordPress dùng Facebook for WooCommerce | Events Manager có mục "Thiết lập qua tiện ích tích hợp của đối tác" (Wordpress…) | Khớp hướng (plugin chính thức của Meta cho WooCommerce) |

Nguồn: [Meta Help — About datasets in Meta Events Manager](https://www.facebook.com/business/help/750785952855662); [Meta — Conversions API for Business Messaging](https://developers.facebook.com/documentation/ads-commerce/conversions-api/business-messaging); [Meta — Conversions API](https://developers.facebook.com/documentation/ads-commerce/conversions-api).

## 7. Nội dung xác nhận hoặc bổ sung từ màn hình

- Sơ đồ Lark, Marketplace/Meta CAPI trên Smax, trang Tập dữ liệu (Cài đặt), form Facebook Conversion API của LadiPage — chỉ có trên màn hình.
- **Không chép:** Dataset ID/Pixel ID, ID doanh nghiệp, tên các dataset/page/workspace khách hàng, mã truy cập (Token), tên tài khoản liên kết và email trong LadiPage.
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 8. Điểm đã xác minh / cần xem lại

- "truyền thủy"/"truyền đổi" = chuyển đổi; "tuyên ngắn" = tin nhắn; "mét" = Mess(enger); "đắp"/"sẽ đắp" = setup; "văn đi" ⚠ = landing; "con boss"/"con em mắc ai đi" ⚠ = bot Smax; "tết"/"phép" = page; "x tiếp" = kết nối (Connect/activate); "Metacopy"/"con version API" = Meta CAPI / Conversion API; "bim/bm/bê mò" = BM; "là đi"/"view like" = LadiPage; "túc cần" = token; "cài vào trên Google" ⚠ = cài plugin vào WordPress; "blockchain liên kết" ⚠ = ứng dụng/plugin liên kết.
- ⚠ [03:22–03:29] "nhét nhét dòng 1 tổng 2" — không rõ (có thể nói về cấp quyền page).
- ⚠ [07:21] "đã chạy Google mất và mới" — không rõ.
