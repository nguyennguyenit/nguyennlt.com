# Bài 36 — STTTv4: Lấy dữ liệu trên database trung gian và tác dụng của nó trong automation

> Nguồn: `videos/Bài 36 STTTv4 – Lấy dữ liệu trên database trung gian và tác dụng của nó trong automation.mp4` (10:40). Transcript: `transcripts/bai-36.md`. Ảnh màn hình: `frames/bai-36/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức (n8n, NocoDB), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Bối cảnh: đồng bộ đơn về database trung gian [Bài 31](bai-31-keo-don-hang-tu-qlbh-ve-database-trung-gian.md)–[Bài 35](bai-35-template-dang-ky-webhook-tren-kiotviet.md); node NocoDB: [Bài 29](bai-29-dung-automation-nocode-ket-hop-voi-data-table.md), [Bài 30](bai-30-workflow-thuc-te-co-su-dung-data-table.md); API xem bói: [Bài 3](bai-03-cac-api-ai-danh-cho-stttv4.md), [Bài 4](bai-04-mindset-su-dung-api-xem-boi-dam-bao-co-dau-tien-tai-viet-nam.md).

## 1. Tóm tắt

- Bài toán: **"Check thông tin mã đơn hàng trên sàn TMĐT (shopee, tiktokshop)"** — khách điền **ID đơn hàng** trên page → automation **check** trong database trung gian → trả kết quả [00:02–01:10].
- Vì sao check ở database trung gian chứ không gọi thẳng Shopee/TikTok Shop: phần mềm QLBH **omnichannel** gom đơn mọi kênh (Fb page, TikTok Shop, Shopee, Zalo OA) và đã đồng bộ về database trung gian [01:10–02:43].
- **Mục tiêu** (chép từ màn hình): "Thu thông tin khách hàng (SĐT) của khách hàng mua hàng trên sàn TMĐT -> chăm sóc lại" — sàn che thông tin khách, chỉ còn **ID đơn hàng** [02:43–03:17], [04:21–04:29].
- Phễu: khách đã mua → nhập mã đơn hợp lệ → được dùng tính năng **huyền học** (thần số học, hợp mệnh, tuổi vợ chồng, sim số đẹp) → khách **chủ động để lại SĐT** [03:22–05:13].
- Demo n8n: **Webhook** nhận `madonhangtrensan` → **NocoDB Get Many** lọc `(ecomCode,eq,…)` → **If** kiểm tra `Id` tồn tại → true = hợp lệ, false = không hợp lệ [06:02–10:27].

## 2. Sơ đồ (frame 001–008, chép nguyên văn nhãn)

```mermaid
flowchart LR
  FB["Fb page"] --> Q["QLBH"]
  TT["Tiktok Shop"] --> Q
  SP["Shopee"] --> Q
  ZO["Zalo OA"] --> Q
  Q --> DB["database trung gian"]
  U["User (kh)"] -->|"điền id đơn hàng"| P["Page"]
  P -->|"automation"| C{"Check"}
  DB --> C
  C -->|"trả kết quả"| U
  K["KH đã mua hàng"] --> T["Xem thần số học"]
  T --> U
```

## 3. Lời giảng

### 3.1. Luồng check đơn [00:02–02:43]
- Khách để lại **ID đơn hàng** trên page → hệ thống tự động **check** trên database trung gian → trả kết quả cho user [00:13–01:10].
- QLBH là phần mềm **Omnichannel** quản lý đơn đa kênh: Facebook page, TikTok Shop, Shopee… đổ về một chỗ; đơn đã được kéo về database trung gian theo cách các bài trước [01:25–02:43].

### 3.2. Mục tiêu và phễu huyền học [02:43–05:13]
- Mục tiêu: thu **SĐT** khách mua trên sàn để **chăm sóc lại**; có nhiều cách/tool, đây là một cách [02:51–03:22].
- Dùng các **API AI** của khoá (thần số học, xem bói, hợp mệnh, hợp tuổi…) dựng chương trình "**KH đã mua hàng → Xem thần số học**" [03:22–04:00].
- Khách mua trên sàn chỉ có **ID đơn hàng** (sàn che thông tin) → điền ID → nếu tồn tại trong database trung gian thì báo **hợp lệ** và chuyển sang flow tiếp cho nhập thông tin (thần số học, tuổi hợp mệnh, tuổi vợ chồng, số đẹp) [04:10–04:48].
- Theo giảng viên: huyền học có **tính tò mò rất cao**; dần dần đến phần **sim số đẹp** khách sẽ **chủ động để lại SĐT** → hoàn thành flow lưu thông tin [04:48–05:13].
- Postman (frame 007): collection "API xem bói STTTv4" gồm request POST `Thần số học`, `Tuổi hợp mệnh`, `Xem tuổi vợ chồng`, `Sim số đẹp`, `Tarot`; body form-data mẫu: `order_id`, `tracking_id`, `event` (`thansohoc`), `name`, `day`, `month`, `year`.

### 3.3. Dữ liệu trong database trung gian [05:14–06:02] (frame 009–011, 014)
- Ví dụ database của một bên khách hàng dùng **Smax.app** ([Bài 34](bai-34-get-du-lieu-don-hang-tren-smax-app.md)); bảng `Get_Order_API_SmaxApp` (~62,9 nghìn record) với cột: `Id`, `time_create`, `OrderCode`, `OrderId`, `phone`, `ecomCode`, `statusName`, `amount`, `discount`, `deliveryCost`, `awaitPaid`, `source`, `SourceChannel`, `status_minigame`.
- **`ecomCode`** = ID của đơn trên các sàn (Shopee, TikTok Shop) [05:42–05:55]. Cột `status_minigame` (0) [INFERENCE] dùng đánh dấu đơn đã tham gia minigame.

### 3.4. Demo n8n [06:02–10:27] (frame 012–027)
1. Node **NocoDB** → action **Get many rows**; credential, Base, Table `Get_Order_API_SmaxApp`; **Return All** bật [06:19–06:45] (frame 012–013).
2. Options → **Filter By Formula**, thay placeholder `(name,like,example)~or(id,eq,test)` bằng điều kiện so sánh [06:45–07:16]:

```
(ecomCode,eq,<mã đơn trên sàn>)
```

   Test với một mã có thật → trả về record (Id, OrderId, ecomCode, statusName, amount…) = **khách hợp lệ**; không có = không hợp lệ [07:19–07:51].
3. Thay trigger bằng **Webhook** (POST, Test URL); dùng **Postman** bắn form-data key `madonhangtrensan` ("mã đơn hàng trên sàn") [07:53–08:43] (frame 019–021).
4. Filter dùng dữ liệu webhook (frame 023):

```
(ecomCode,eq,{{ $('Webhook').item.json["body"]["madonhangtrensan"] }})
```

   Mã không tồn tại → node NocoDB báo **"No output data returned"** ("n8n stops executing the workflow when a node has no output data. You can change this default behaviour via Settings > 'Always Output Data'") [08:48–09:09].
5. Mã có thật → Postman nhận `{"message": "Workflow was started"}` (200 OK) [09:10–09:32] (frame 025).
6. Thêm node **If**: `{{ $('NocoDB').item.json["Id"] }}` **exists** → nhánh **true** (xanh) = đơn tồn tại, **false** = không tồn tại; rẽ nhánh để xử lý tiếp, có thì cho khách đi tiếp [09:37–10:27] (frame 026–027).
- Bài sau sẽ làm **case thực tế** [10:28–10:37].

## 4. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Filter By Formula `(ecomCode,eq,…)` | NocoDB Filtering: cú pháp `(colName,eq,colValue)`, nối `~or`/`~and`; toán tử `eq`, `neq`, `like`… | **Khớp** (cú pháp where v1/v2; API v3 dùng where có trích dẫn khác) |
| Không có đơn → NocoDB "No output data returned", workflow dừng | n8n node settings: **Always Output Data** — node trả item rỗng khi không có dữ liệu; "Be careful setting this on IF nodes, as it could cause an infinite loop" | **Bổ sung quan trọng**: phải bật **Always Output Data** ở node NocoDB thì nhánh **false** của If mới chạy (để báo "mã không hợp lệ"); demo chỉ test nhánh true |
| If kiểm tra `Id` exists | n8n If node: điều kiện exists / is not empty | Khớp; khi bật Always Output Data, item rỗng không có `Id` → đi nhánh false |
| Return All khi check 1 mã | NocoDB node Get Many: Return All hoặc Limit | [INFERENCE] chỉ cần 1 kết quả → tắt Return All, Limit 1 cho nhẹ |
| Webhook nhận mã từ page/Postman | n8n Webhook: Test URL / Production URL; dữ liệu form-data nằm trong `body` | Khớp |
| Thu SĐT khách mua trên sàn để chăm sóc lại | Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15 (hiệu lực 01/01/2026): chủ thể dữ liệu có quyền **được biết** về hoạt động xử lý và **đồng ý/không đồng ý**; cấm xử lý trái quy định | Bổ sung pháp lý: thông báo rõ mục đích khi khách để lại SĐT (cùng phễu huyền học ở [Bài 4 mục 6](bai-04-mindset-su-dung-api-xem-boi-dam-bao-co-dau-tien-tai-viet-nam.md)) |

Nguồn: [NocoDB — Filtering](https://nocodb.com/docs/apis/filtering); [n8n — Work with nodes (Always Output Data)](https://docs.n8n.io/build/understand-workflows/workflow-components/work-with-nodes); [n8n — NocoDB node](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.nocodb); [n8n — Webhook node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook); [Bộ Công an — Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15](https://bocongan.gov.vn/chinh-sach-phap-luat/bai-viet/luat-bao-ve-du-lieu-ca-nhan-chinh-thuc-co-hieu-luc-thi-hanh-tu-ngay-01-01-2026-1767186124).

## 5. Nội dung xác nhận hoặc bổ sung từ màn hình

- Sơ đồ, dòng "Mục tiêu", cấu trúc bảng, công thức filter, thông báo "No output data returned", điều kiện If — chỉ có trên màn hình.
- **Không chép:** tên doanh nghiệp khách hàng/base, email trong tên credential, mã đơn/ID đơn thực, URL webhook, postman-token, dữ liệu mẫu trong body Postman.
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 6. Điểm đã xác minh / cần xem lại

- "thương mại nhân tử"/"sàn thương mạng tưởng" = sàn TMĐT; "on me channel" = Omnichannel; "cuộc follow"/"gục Follow"/"Google Follow" = workflow; "trách"/"chết" = check; "đa lô bê"/"đa tên trung gian" = database trung gian; "3 thức food" = tên doanh nghiệp khách (không chép); "Ecom ID"/"em có đòi đi" = `ecomCode`; "ghét mang nhìn" = Get Many; "lạnh nặng khi tập vai formula" = Filter By Formula; "webhub/webhap" = webhook; "dòng ít" = node If; "truy/phô" = true/false.
- ⚠ [05:33] "hôm nay là ngày 16 tháng 9" — thời điểm quay (bảng có đơn đến 15/09/2024).
- ⚠ [06:37–06:45] "chọn cái bản thân phút này chẳng kẻ có đòi" — chọn Base/Table.
