# Bài 48 — DMT: Hướng dẫn đẩy thêm dữ liệu cần thiết về Google Sheet

> Nguồn: `videos/Bài 48 DMT – Hướng dẫn đẩy thêm dữ liệu cần thiết về Google Sheet.mp4` (04:44). Transcript: `transcripts/bai-48.md`. Ảnh màn hình: `frames/bai-48/` (15 khung hình: canvas n8n "Google Sheet", sticky "Thông tin chỉ số", tab Campaign của Google Sheet, node Google Sheets5).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **n8n** (Google Sheets node) và **Meta** (Ad Account Insights), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 45](bai-45-import-workflow-cho-google-sheet.md) (cấu trúc workflow, sticky "Thông tin chỉ số"), [Bài 46](bai-46-huong-dan-setup-workflow-keo-du-lieu-fb-ads-cho-google-sheet.md) (setup node Google Sheets), [Bài 47](bai-47-cai-dat-tu-dong-keo-du-lieu-fb-ads-cho-google-sheet.md) (lên lịch).

## 1. Tóm tắt

- Template mặc định chỉ lấy **số hành động** (`actions_*`), không lấy **giá trị hành động** (`action_values_*`) [00:19–00:42].
- Ví dụ thêm cột **"giá trị mua hàng trên web"** vào tab Campaign: thêm cột trong Sheet → mở node **Google Sheets5** (nhánh Webhook campaign) → làm mới danh sách cột → copy biểu thức của cột "mua hàng trên web" và đổi `actions_onsite_web_purchase` thành `action_values_onsite_web_purchase` [00:42–03:41].
- Tương tự cho tab Adset (Google Sheets7) và Ad (Google Sheets6); đọc sticky **"Thông tin chỉ số"** để biết trường nào lấy được [03:47–04:22].
- Phân biệt: **action_values = giá trị của hành động**; **actions = số hành động** [04:12–04:22].

```mermaid
flowchart LR
  A["Google Sheet tab Campaign: thêm cột 'giá trị mua hàng trên web'"] --> B["n8n: mở node Google Sheets5 (Append or Update Row)"]
  B --> C["Đổi Mapping Column Mode rồi chọn lại để tải lại cột"]
  C --> D["Cột mới xuất hiện trong Values to Send"]
  D --> E["Copy biểu thức cột 'mua hàng trên web'"]
  E --> F["Đổi actions_onsite_web_purchase → action_values_onsite_web_purchase"]
  F --> G["Lưu, nối lại, sắp xếp canvas"]
```

## 2. Dữ liệu mẫu hiện có [00:13–00:56] (frame 001–002)

- Tab **Campaign** (frame 002, tiêu đề cột nguyên văn): `campaign_name | campaign_id | status_camp | reach | impressions | frequency | spend | clicks | ctr | cpc | cpm | cpp | comment | mua hàng trên web | giá trị mua hàng trên web | hoàn tất đăng ký | mua hàng trên meta | mua hàng | xem tin nhắn chào mừng | tin nhắn phản hồi đầu tiên | tin nhắn mới` (cột "giá trị mua hàng trên web" là cột vừa thêm) [00:45–00:56].
- Theo giảng viên: mặc định chỉ lấy **tổng số lượt** mua hàng trên web, hoàn tất đăng ký, mua hàng trên Meta, mua hàng, tin nhắn… chứ **không lấy giá trị** [00:25–00:42].

## 3. Tìm tên trường trong sticky "Thông tin chỉ số" [00:57–01:38] (frame 003–004, 009)

- Phần `action_value…` = giá trị của hành động; ví dụ `action_values_onsite_web_purchase: giá trị hành động mua hàng trên trang web` — "giá trị của một đơn hàng là bao nhiêu" (theo giảng viên) [01:07–01:36].
- Các trường giá trị khác trong sticky: `action_values_onsite_web_app_purchase`, `action_values_onsite_conversion_purchase`, `action_values_omni_purchase`, `action_values_purchase`, `action_values_onsite_app_purchase`, `action_values_offsite_conversion_fb_pixel_purchase`.

## 4. Sửa node Google Sheets5 [01:42–03:41] (frame 005–012)

- Mở nhánh **Webhook campaign** → node **Google Sheets5** (frame 007): Credential "Google Sheets account", Resource **Sheet Within Document**, Operation **Append or Update Row**, Document "Facebook Ads to Sheet Share - …", Sheet **Campaign**, Mapping Column Mode **Map Each Column Manually** [01:42–01:51].
- Cột mới chưa hiện vì node chưa tải lại cấu trúc Sheet → theo giảng viên: đổi chế độ mapping sang **Map Automatically** rồi chọn lại **Map Each Column Manually** để tải lại cột [01:55–02:23] ⚠ (ASR "xoá vòng mặt đi… chọn Map Auto và chọn lại").
- Cột **"giá trị mua hàng trên web"** xuất hiện → copy biểu thức của cột **"mua hàng trên web"**: `{{ $('code_data_campaign').item.json.actions_onsite_web_purchase }}` → dán vào cột mới → sửa thành `{{ $('code_data_campaign').item.json.action_values_onsite_web_purchase }}` (frame 008, 010–011) [02:27–03:33].
- Các ô biểu thức hiện `[ERROR: No path back to node]` vì chưa có dữ liệu đầu vào khi mở node đơn lẻ (frame 005) [INFERENCE].
- Nối lại đường nối/sắp xếp node → **Save** [03:35–03:47].

## 5. Áp dụng cho Adset/Ad [03:47–04:30] (frame 013–015)

- Thêm cột tương ứng ở tab Adset/Ad rồi làm lại tương tự ở **Google Sheets7** (Adset) và **Google Sheets6** (Ad) [03:47–03:58].
- Đọc kỹ sticky "Thông tin chỉ số" — danh sách chỉ số có thể lấy; `action_values_*` là giá trị, `actions_*` là số hành động [03:58–04:22].

## 6. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| `action_values` = giá trị hành động; `actions` = số hành động | Meta Ad Account Insights: `action_values` "The total value of all conversions attributed to your ads"; `actions` "The total number of actions Accounts Center accounts took that are attributed to your ads" | **Khớp** |
| Map Each Column Manually, nhập biểu thức cho từng cột | n8n Google Sheets: "**Map Each Column Manually**: Enter **Values to Send** for each column" | **Khớp** |
| Đổi sang Map Automatically rồi đổi lại để tải cột mới | n8n: "**Map Automatically**: n8n looks for incoming data that matches the columns in Google Sheets automatically… make sure the incoming data fields are the same as the columns" | **Bổ sung**: tài liệu không mô tả mẹo "đổi qua lại" — đây là cách giảng viên dùng để buộc node tải lại tiêu đề cột [INFERENCE] |
| Thêm cột chỉ cần sửa node Sheets | — | ⚠ Chỉ đúng khi node code/HTTP phía trước (`code_data_campaign`, `data_campaign`) **đã trả về** trường `action_values_onsite_web_purchase`; theo sticky, template đã khai báo sẵn danh sách này [INFERENCE] |

Nguồn: [Meta — Ad Account Insights](https://developers.facebook.com/docs/marketing-api/reference/ad-account/insights); [n8n — Google Sheets: Sheet Within Document operations](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.googlesheets/sheet-operations/).

## 7. Nội dung xác nhận hoặc bổ sung từ màn hình

- Tiêu đề cột tab Campaign, cấu hình node Google Sheets5, biểu thức trước/sau chỉ có trên màn hình.
- **Không chép:** tên chiến dịch và campaign ID thật, số liệu reach/spend… trong tab Campaign (frame 002), thanh bookmark trình duyệt, subdomain n8n trong URL các node API.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 8. Điểm đã xác minh / cần xem lại

- ASR: "kép pin/Camping" = campaign; "beta/meta" = Meta; "tiên nhãn" = tin nhắn; "webhub campaign" = Webhook campaign; "Map Auto" = Map Automatically; "chiến khép" = trên web; "lối lại" = nối lại; "đèn lên" ⚠.
- ⚠ Bước làm mới cột (00:02:00–00:02:23) nghe không rõ — tua lại để xác nhận thao tác chính xác.
- ⚠ Chưa chạy thử để thấy cột mới có dữ liệu trên Sheet.
- ⚠ `action_values` trả về theo đơn vị tiền của TKQC [INFERENCE] — cần chú ý khi gộp nhiều TKQC khác tiền tệ.
