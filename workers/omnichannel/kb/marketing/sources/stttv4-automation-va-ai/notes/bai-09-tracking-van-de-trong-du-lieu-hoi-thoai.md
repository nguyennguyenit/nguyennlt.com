# Bài 09 — STTTv4: Tracking vấn đề trong dữ liệu hội thoại

> Nguồn: `videos/Bài 09 STTTv4 – Tracking vấn đề trong dữ liệu hội thoại.mp4` (07:19). Transcript: `transcripts/bai-09.md`. Ảnh màn hình: `frames/bai-09/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của công cụ (n8n, Zalo OA/ZNS, Meta, Google Gemini) hoặc quy định pháp luật, **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Dùng lại API "Vấn đề quan tâm trong đoạn hội thoại" ([Bài 03 mục 4.2](bai-03-cac-api-ai-danh-cho-stttv4.md)) và cách dựng block JsonAPI trên Smax ([Bài 07](bai-07-huong-dan-setup-workflow-tu-dong-tra-loi-tin-nhan-hoac-cmt-bang-ai.md)).

## 1. Tóm tắt

- Mục tiêu: **tracking vấn đề khách quan tâm trong tin nhắn Messenger** bằng AI, làm đầu vào cho **content AI** [00:03–00:19].
- Cách làm content AI và template đã giảng ở **buổi Zoom content AI (~3 tiếng)**, link để dưới video; bài này chỉ hướng dẫn phần AI cho nhanh và chính xác hơn [00:19–01:11].
- Setup trên Smax: nhóm **Content AI** → block **"Tracking vấn đề trong tin nhắn"** → trigger **Messenger Default** (Default Reply) áp dụng cho page → mỗi tin nhắn khách gửi đến đều chạy block [01:11–02:30].
- Block dùng thẻ **JsonAPI** gọi API vấn đề quan tâm: `content` = **`last_content_by_user`**, `vande` = danh sách vấn đề, kết quả lưu vào thuộc tính **`vandequantam`** [02:30–05:09].
- Sau đó đẩy vấn đề sang **template** content AI (theo video Zoom) [05:09–05:22].
- Theo giảng viên: cách dùng AI chính xác **~99%**, còn cách bắt bằng **keyword** (trong video hướng dẫn template) chỉ khoảng **70–80%** [00:23–00:32; 05:28–05:51].

## 2. Sơ đồ (dựng lại từ màn hình)

```mermaid
flowchart LR
  M["Khách nhắn tin bất kỳ tới page"] --> T["Trigger Messenger Default: Content AI"]
  T --> B["Block: Tracking vấn đề trong tin nhắn"]
  B --> J["JsonAPI: API vấn đề quan tâm"]
  J -->|"content = last_content_by_user"| AI["AI phân loại vấn đề"]
  AI -->|"vandequantam"| A["Lưu thuộc tính vandequantam"]
  A --> CT["Đẩy sang template content AI (xem Zoom)"]
```

## 3. Các bước setup

### 3.1. Tạo nhóm và block [01:11–01:42] (frame 001–003)
1. **Bot-Auto → Thư viện block → + → Tạo nhóm mới** → Group Name: **Content AI** → Lưu [01:15–01:23].
2. **Tạo mới block**: Tên Block **"Tracking vấn đề trong tin nhắn"**, Nền tảng **Facebook**, Trong Nhóm **Content AI** → Lưu [01:23–01:42].

### 3.2. Trigger Messenger Default [01:42–02:30] (frame 004–007)
- **Kịch bản → + Tạo mới trigger** → chọn **Messenger Default** trong nhóm Basic của "Facebook Trigger" [01:42–02:00].
- Form **Default Reply**: Tên Trigger **Content AI**; Áp dụng trên các kênh: **Áp dụng trên kênh facebook được chọn** (HH Store) — có thể chọn "Áp dụng trên toàn bộ kênh facebook"; Dẫn tới block: **Tracking vấn đề trong tin nhắn** → Lưu ("Đã cập nhật trigger!") [02:00–02:28].
- Theo giảng viên: áp dụng được cho **tất cả page** như flow trả lời comment; với Default Reply, **khách nhắn bất kỳ tin nào** thì block chạy ngay [01:42–02:23].

### 3.3. Thẻ JsonAPI [02:30–05:09] (frame 008–009; ảnh native 03:20, 05:40, 06:40)
- Block trống ("Drag card then drop here..."; Content cards: 0; 24h Messenger Tags: NONE) → tìm **json** → kéo thẻ **JsonAPI** [02:30–02:46].
- Body **PARAMS** (tên tham số chép nguyên văn):

| Tên | Giá trị (demo) |
|---|---|
| order_id | (mã đơn khoá học — không chép) |
| tracking_id | 123456789 (có thể điền hoặc không) |
| content | `last_content_by_user` (lúc đầu giả lập tin "còn không và giá bao nhiêu") |
| vande | giá sản phẩm, chất lượng sản phẩm, bảo hành, màu sắc, kích thước, loại sản phẩm, tồn kho |
| key_gemini | (Gemini key — bị xoá sau khi test) |

- `tracking_id` điền hoặc không đều được [03:16–03:23].
- Giả lập `content` bằng tin mẫu để **Chạy thử API** trước; dán Gemini key chạy thử rồi **xoá key** vì lộ key "hơi phiền" [03:29–04:06].
- Kết quả (Response Status **200**):

```json
{
  "error": 0,
  "message": "Success",
  "vandequantam": "tồn kho, giá sản phẩm",
  "tracking_id": "123456789",
  "copyright": "giapducthang.com - noti.education - course stttv4"
}
```

- Chạy thử thành công thì đổi `content` thành thuộc tính Facebook **`last_content_by_user`** — **tin nhắn cuối cùng từ khách hàng** (giảng viên lưu ý chọn đúng, không phải comment hay user input) [04:13–04:55].
- **Ánh xạ phản hồi**: Đường dẫn JSON `vandequantam` → Lưu vào thuộc tính **`vandequantam`** [04:55–05:09].

### 3.4. Đẩy vấn đề sang template [05:09–05:22]
- Đẩy giá trị vấn đề ra **template** (⚠ "ở cái ngô xích") — xem lại **video Zoom gần 3,5 tiếng** và video hướng dẫn dùng template để dưới bài [05:09–05:22].

## 4. Nhận định của giảng viên [05:22–07:01]
- Khoá STTTv4 nặng phần kỹ thuật, cần xem kỹ [05:22–05:28].
- Cách bắt vấn đề bằng **keyword** ở video template chỉ đạt **70–80%**; cách AI này "tỷ lệ rất cao" [05:35–05:51].
- Buổi content AI: nhiều **doanh nghiệp lớn** (đặc biệt ở TP.HCM, mạnh về kỹ thuật và dữ liệu) liên hệ mời chia sẻ nội bộ [05:53–06:30].
- Tracking vấn đề trong tin nhắn mang lại "giá trị cực kỳ lớn" [06:52–07:01].

## 5. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Mỗi tin nhắn khách gửi page đều chuyển sang API của giảng viên và Gemini để phân loại | **Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15** (hiệu lực 01/01/2026): chủ thể dữ liệu có quyền **được biết** về hoạt động xử lý; cấm xử lý trái quy định | Nội dung tin nhắn có thể chứa dữ liệu cá nhân và đi qua bên thứ ba (máy chủ giảng viên, Google). Nên nêu trong chính sách quyền riêng tư của page và không gửi thông tin nhạy cảm không cần thiết |
| Dán **Gemini key** vào `key_gemini`, xoá sau khi test | Google: **Keep keys confidential** | **Khớp hướng**: xoá key khỏi màn hình đúng; khi chạy thật key vẫn phải nằm trong thẻ JsonAPI và gửi tới API giảng viên — xem [Bài 03 mục 6](bai-03-cac-api-ai-danh-cho-stttv4.md) |
| "Chính xác ~99%" (AI) và "70–80%" (keyword) | — | Số liệu của giảng viên, **không có phép đo** trong video |

Nguồn: [Bộ Công an — Luật Bảo vệ dữ liệu cá nhân có hiệu lực từ 01/01/2026](https://bocongan.gov.vn/chinh-sach-phap-luat/bai-viet/luat-bao-ve-du-lieu-ca-nhan-chinh-thuc-co-hieu-luc-thi-hanh-tu-ngay-01-01-2026-1767186124); [Google — Using Gemini API keys](https://ai.google.dev/gemini-api/docs/api-key).

## 6. Nội dung xác nhận hoặc bổ sung từ màn hình

- Tên nhóm/block/trigger, các trigger Basic trong "Facebook Trigger" (Messenger Welcome, Messenger Default, Messenger Ref Link, Keywords, Comment, Messenger Persistent Menu; Gen AI; Facebook Ads), bảng PARAMS, ánh xạ phản hồi, Response Body — chỉ có trên màn hình.
- Danh sách block có sẵn trong "Dẫn tới block" (frame 006): bot rỗng, xử lý vấn đề quan tâm, auto rep tồn kho, sản phẩm ngừng bán, auto rep giá sản phẩm, Tracking vấn đề trong tin nhắn.
- "Cập nhật lần cuối bởi Giáp Đức Thắng - 12/09/2024" (ảnh 06:40).
- **Không chép:** URL Smax (chứa ID page/trigger), URL webhook API, `order_id`, Gemini key.
- Frame 009 (02:44–07:18) là đoạn dài cuộn trong thẻ JsonAPI; đã chụp thêm ảnh native 03:20, 05:40, 06:40 để đọc tham số và kết quả (đã xoá sau khi đọc).
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 7. Điểm đã xác minh / cần xem lại

- "checking", "cắt kinh" = tracking; "con tên ai", "con gái ai", "con đây ai" = **content AI** (nhóm "Content AI" trên màn hình).
- "tết" = page; "blog" = block; "thẻ đi xin", "xin post" = thẻ JSON (JsonAPI) ⚠; "pha Ram" = params.
- "con ten", "con kèm" = `content`; "user by content last content by user" = `last_content_by_user`.
- "xoáy khi đi" [04:05] = xoá key đi; "tùn kho" = tồn kho.
- "ngô xích" [05:09] ⚠ — có thể là "Google Sheet" hoặc "Lark".
- "stv4" = STTTv4; "tablet" [05:35] = template; "70 80 trăm năm" = 70–80%.
- ⚠ [06:30–06:50] "hơn 200 người học… tầm 1–2 nghìn" — câu rối, không rõ số liệu.
