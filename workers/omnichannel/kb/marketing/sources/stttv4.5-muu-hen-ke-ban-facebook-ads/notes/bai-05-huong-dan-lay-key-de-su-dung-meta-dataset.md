# Bài 05 — STTTv4.5: Hướng dẫn lấy KEY để sử dụng Meta Dataset

> Nguồn: `videos/Bài 05 STTTv4.5 – Hướng dẫn lấy KEY để sử dụng Meta Dataset.mp4` (02:09). Transcript: `transcripts/bai-05.md`. Ảnh màn hình: `frames/bai-05/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức (Meta Conversions API, n8n Credentials), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 04](bai-04-huong-dan-cai-dat-meta-dataset-noti-nang-cao-de-day-du-lieu.md) (cài node), [Bài 01](bai-01-noi-dung-bat-buoc-phai-xem-truoc-khi-hoc.md) (mỗi học viên một key).

## 1. Tóm tắt

- Lấy **key** cho node **Meta Dataset - noti.vn** qua **bot Messenger của page noti.vn** (link phía trên video) [00:03–00:19].
- Bấm **Bắt đầu** (nếu chưa từng nhắn page) → bot hỏi **ID đơn hàng** (mã đơn mua khoá) → hỏi **email** → kiểm tra → trả về **key** [00:22–01:18].
- Trong n8n: node → **Credential to connect with** → tạo credential mới, dán key, đặt tên (ví dụ "Meta Dataset") → **Save** [01:18–01:51].
- **Lưu lại key**: mỗi tài khoản chỉ được cấp **một lần** [01:51–01:58].
- Màn hình node: các trường Dataset ID, Access Token, Operation **Send Event**, Event Name **Purchase**, Action Source **Website**, Event Time `{{Math.floor(Date.now() / 1000)}}`, User Data, Custom Data, Attribution Data, Advanced Options (frame 001).

## 2. Sơ đồ

```mermaid
flowchart LR
  A["Link bot page noti.vn"] -->|"Bắt đầu"| B["Bot hỏi ID đơn hàng"]
  B --> C["Bot hỏi email"]
  C -->|"kiểm tra"| D["Bot trả KEY"]
  D -->|"copy"| E["n8n: Credential to connect with → tạo mới"]
  E -->|"đặt tên Meta Dataset, Save"| F["Node Meta Dataset - noti.vn dùng được"]
```

## 3. Các bước

### 3.1. Lấy key qua bot [00:03–01:18] (frame 002, 004)
- Bấm link → mở Messenger với page; ai chưa nhắn page thì bấm **Bắt đầu** [00:09–00:41].
- Bot (khung chat "noti.vn") nhắn: "… cung cấp KEY cho node Meta Dataset dành riêng cho học viên Noti Education." rồi hỏi **"ID đơn hàng của bạn là gì? (ID đơn hàng là dãy số)"** [00:43–00:58].
- Nhập ID đơn hàng → bot hỏi **email** → nhập email → hệ thống kiểm tra → trả về **key** [00:58–01:18].

### 3.2. Gắn key vào n8n [01:18–01:51] (frame 001, 003)
- Node **Meta Dataset - noti.vn** → **Credential to connect with** → **Create new credential** → dán key → đặt tên dễ quản lý, ví dụ `Meta Dataset` → **Save**; hiện trạng thái OK là dùng được [01:21–01:51].
- Cấu hình node trên màn hình (frame 001, giá trị mặc định/ví dụ):

| Trường | Giá trị trên màn hình |
|---|---|
| Credential to connect with | Select Credential (chưa chọn → cảnh báo đỏ) |
| Dataset ID | (đang nhập) |
| Access Token | (đang nhập) |
| Operation | Send Event |
| Event Name | Purchase |
| Action Source | Website |
| Event Time | `{{Math.floor(Date.now() / 1000)}}` (Result: Unix timestamp) |
| User Data / Custom Data / Attribution Data / Advanced Options | No properties (Add …) |

### 3.3. Lưu ý [01:51–01:58]
- Lưu lại key/link: **mỗi tài khoản chỉ được cấp một lần** [01:51–01:58].

## 4. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Event Time mặc định `Math.floor(Date.now()/1000)` | Meta server event: `event_time` **bắt buộc**, Unix timestamp **tính bằng giây**, là thời điểm **sự kiện thực sự xảy ra**, GMT; được sớm hơn lúc gửi tối đa **7 ngày**, quá 7 ngày cả request bị lỗi | **Khớp định dạng**; lưu ý: "now" chỉ đúng khi đẩy realtime — đơn cũ phải dùng thời gian đơn thật (≤ 7 ngày) |
| Node có Dataset ID + Access Token + Action Source | Meta CAPI: gửi tới dataset bằng access token; `action_source` là trường bắt buộc mô tả nơi xảy ra chuyển đổi (website, business_messaging, physical_store, phone_call, system_generated…) | Khớp; chọn Action Source đúng kênh (Website chỉ cho chuyển đổi trên web) |
| Lưu key vào **Credential** của n8n | n8n: thông tin xác thực lưu trong **Credentials** (mã hoá trong DB), node chọn credential thay vì dán thẳng | **Khớp** (đúng khuyến nghị đã ghi ở các bài STTTv4) |
| Key cấp một lần, xác thực bằng ID đơn + email | Cơ chế riêng của Noti | Không đối chiếu |

Nguồn: [Meta — Server event parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event); [n8n — Create and edit credentials](https://docs.n8n.io/build/understand-workflows/create-and-edit-credentials).

## 5. Nội dung xác nhận hoặc bổ sung từ màn hình

- Cấu hình node Meta Dataset - noti.vn (frame 001), trang Facebook và khung chat bot (frame 002, 004) chỉ có trên màn hình.
- **Không chép:** key được cấp, ID đơn hàng, email nhập vào bot, giá trị Dataset ID/Access Token đang gõ, tên miền instance n8n.
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 6. Điểm đã xác minh / cần xem lại

- "note/nốt" = node; "noity.vn" = noti.vn; "đem bộ để mua thông tin" ⚠ = demo bằng thông tin mua của mình; "lẫn xét kiến hành kiểm tra" ⚠ = hệ thống tiến hành kiểm tra; "tắm nở" = n8n; "Crianso" = credential; "tôi connect with" = to connect with.
- ⚠ [01:51–01:56] "lưu lại cái link này" — có lẽ ý là lưu lại key.
