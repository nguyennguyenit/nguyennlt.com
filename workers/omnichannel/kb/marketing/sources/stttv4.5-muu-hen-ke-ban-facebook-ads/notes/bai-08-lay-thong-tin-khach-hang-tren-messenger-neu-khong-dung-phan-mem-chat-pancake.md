# Bài 08 — STTTv4.5: Lấy thông tin khách hàng trên Messenger nếu KHÔNG dùng phần mềm chat Pancake

> Nguồn: `videos/Bài 08 STTTv4.5 – Lấy thông tin khách hàng trên Messenger nếu KHÔNG dùng phần mềm chat Pancake.mp4` (05:00). Transcript: `transcripts/bai-08.md`. Ảnh màn hình: `frames/bai-08/`.
> **Trùng nội dung:** video này là **cùng bản ghi** với [Super Ads v1 — Bài 11 "Cách tải data khách hàng cũ mà bạn không dùng pancake"](../../super-ads-v1/notes/bai-11-cach-tai-data-khach-hang-cu-ma-ban-khong-dung-pancake.md) (cùng độ dài 05:00, lời giảng trùng ~95% từ, mốc thời gian trùng khớp; chỉ khác bản encode). Ghi chú dưới đây lấy từ bản v1 (đã đối chiếu Meta), giữ nguyên mốc thời gian; số frame tham chiếu theo `super-ads-v1/frames/bai-11/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Meta:** = đối chiếu tài liệu chính thức của Meta. Khi lời giảng/slide khác tài liệu Meta, **lấy Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan trong STTTv4.5: [Bài 07](bai-07-lay-thong-tin-khach-hang-tren-messenger-neu-dung-phan-mem-chat-pancake.md) (trường hợp dùng Pancake), [Bài 02](bai-02-noi-dung-khoa-hoc.md), [Bài 06](bai-06-gioi-thieu-so-qua-cac-chuc-nang-cua-meta-dataset-tren-noti.md).

## 1. Tóm tắt

- Việt Nam có nhiều phần mềm quản lý bán hàng / chatbot / chat page; giảng viên chủ yếu dùng Pancake nên **không hướng dẫn cách xuất** của từng nền tảng khác, chỉ nêu **nguyên tắc xuất dữ liệu** [00:03–00:47].
- Cần xuất được: **PSID (mess ID)**, **page ID**, **số tiền của đơn hàng**; khi hệ thống gửi lên dataset Messenger còn cần **ID và token của dataset** [00:47–02:13].
- Nền tảng thường chỉ xuất được PSID, page ID và có thể **số điện thoại** → dùng **số điện thoại mapping** với phần mềm quản lý bán hàng để lấy **số tiền** [02:13–03:39].

## 2. Sơ đồ "Tải data khách hàng cũ trên mess nếu bạn không dùng pancake" (frame 001)

```mermaid
flowchart LR
  NT["Nguyên tắc xuất<br/>dữ liệu"] --> PID["pid (mess id)"]
  NT --> PG["page_pid<br/>(page_id)"]
  NT --> ST["số tiền của đơn<br/>hàng"]
  PID & PG & ST --> DSM["Dataset<br/>messenger"]
  TK["Id và token của<br/>dataset"] --> DSM
  PHONE["phone"]
```

Ghi chú: trên bảng, ô **"phone"** đặt riêng phía trên, không nối mũi tên — dùng để **mapping** lấy số tiền (mục 4). Bảng được vẽ dần trong video; frame 001 là trạng thái hoàn chỉnh.

## 3. Nguyên tắc xuất dữ liệu [00:47–02:13]

| Thông số | Tên gọi khác | Dùng để |
|---|---|---|
| **PSID** | một số bên gọi **mess ID** | gửi lên dataset Messenger |
| **Page ID** | ID page | gửi lên dataset Messenger |
| **Số tiền của đơn hàng** | giá trị đơn | gửi lên dataset Messenger |
| **ID và token của dataset** | — | hệ thống dùng khi gửi lên |

- Ba thông số đầu là dữ liệu dùng để gửi lên **dataset Messenger** [01:24–01:47].
- Khi hệ thống gửi lên còn cần **ID và token của dataset** [01:47–02:13].

## 4. Khi nền tảng chỉ xuất được PSID, page ID, số điện thoại [02:13–03:39]

- Liên hệ nền tảng đang dùng để hỏi cách **xuất** các thông tin trên [02:13–02:25].
- Thông thường nền tảng chỉ xuất được PSID, page ID và có thể thêm **số điện thoại** [02:25–02:59].
- Kết hợp **phần mềm quản lý bán hàng**: tải xuống, **đối chiếu số điện thoại** — số nào khớp thì lấy được **số tiền** từ phần mềm bán hàng, còn PSID/page ID lấy từ phần mềm chat → **mapping** ra đủ ba thông số [03:00–03:39].

## 5. Lời khuyên của giảng viên khi làm việc với nền tảng [03:39–04:41]

- Khi hỏi nền tảng, giảng viên khuyên nói là cần xuất để **làm việc A/B/C hoặc phân tích dữ liệu**; nếu nói **"để đẩy data"** thì họ thường hướng sang **tính năng đẩy dữ liệu có sẵn** của nền tảng [03:44–04:06].
- Theo giảng viên: tính năng có sẵn của nền tảng **phải theo rule của Facebook**; còn **tool của giảng viên đẩy được dữ liệu cũ** — việc mà các nền tảng "rất khó làm"; đẩy dữ liệu qua cổng **mess** khó hơn qua web [04:06–04:41].

## 6. Meta (chuẩn)

- **PSID + page ID** là cách Meta nhận diện người dùng cho sự kiện nhắn tin: `page_id` và `page_scoped_user_id` (không băm). Khớp nguyên tắc xuất của giảng viên. Nguồn: [Meta — Customer information parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/customer-information-parameters).
- **ID + token dataset**: gửi sự kiện qua Conversions API cần **dataset ID** và **access token** có quyền; sự kiện nhắn tin qua partner cần quyền `page_events`. Nguồn: [Meta — Conversions API for Business Messaging](https://developers.facebook.com/documentation/ads-commerce/conversions-api/business-messaging).
- **"Rule của Facebook" mà giảng viên nói tool vượt qua được:** theo tài liệu Meta, mọi sự kiện gửi qua Conversions API (kể cả cổng nhắn tin) phải có `event_time` là **thời điểm sự kiện thực sự xảy ra** và **không cũ quá 7 ngày**; request có sự kiện cũ hơn bị **lỗi toàn bộ**. Đơn hàng cũ hơn 7 ngày chỉ "đẩy lên được" nếu khai `event_time` sai thời điểm mua — trái với định nghĩa của Meta. Nguồn: [Meta — Server event parameters (`event_time`)](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event). Xem thêm Bài 05, Bài 08 mục 8.
- **Mục đích sử dụng dữ liệu:** dữ liệu khách hàng gửi lên Meta phải là dữ liệu doanh nghiệp **có quyền chia sẻ** theo **Meta Business Tools Terms**; nói với nhà cung cấp phần mềm một mục đích khác với mục đích thật khi xuất dữ liệu khách hàng là rủi ro về điều khoản với chính nhà cung cấp đó. Nguồn: [Meta — Conversions API for Business Messaging](https://developers.facebook.com/documentation/ads-commerce/conversions-api/business-messaging); [Meta — Datasets (Business Tools Terms)](https://developers.facebook.com/documentation/ads-commerce/ads-ai-connectors/ads-cli/datasets-and-catalogs).
- Data cũ hơn 7 ngày dùng hợp chuẩn: tạo **Custom Audience từ danh sách khách hàng**. Nguồn: [Meta — Customer File Custom Audiences](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/custom-audiences).

## 7. Nội dung xác nhận hoặc bổ sung từ màn hình

- Tiêu đề Lark: **"Tải data khách hàng cũ trên mess nếu bạn không dùng pancake"** và sơ đồ (mục 2): "Nguyên tắc xuất dữ liệu", "phone", "pid (mess id)", "page_pid (page_id)", "số tiền của đơn hàng", "Id và token của dataset", "Dataset messenger".
- Cả video chỉ có một whiteboard được vẽ dần (tool lấy keyframe chỉ ra 1 khung; đã kiểm tra thêm mẫu mỗi 30 giây, không có màn hình khác).
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 8. Điểm đã xác minh / cần xem lại

- "ban cách" [00:03] = Pancake; "mắc đài pancake" [00:32] ⚠ — có thể là "Botcake, Pancake".
- "PID", "mét ID" = PSID / mess ID; "phép ID", "ID gọi phép" = page ID.
- "túc cần" = token; "kẹt" [01:29] ⚠ — có thể là "Meta"/"dataset".
- "phần mềm chấp" [03:14] = phần mềm chat.
- "làm lag" [04:27] ⚠ — không rõ.
