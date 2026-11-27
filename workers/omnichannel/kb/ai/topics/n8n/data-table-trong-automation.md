---
title: Data table trong automation — NocoDB và kho dữ liệu trung gian cho n8n
domain: ai
site_pillar: ai
aliases: [datatable, data table, NocoDB, Supabase, database trung gian, lưu token, lookup table, n8n data tables]
applies_as_of: 2026-10
reviewed:
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-17-datatable-la-gi-tai-sao-lai-dung-datatable-voi-n8n.md: ca562931f624
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-18-datatable-ket-hop-voi-n8n.md: f10c5bea5630
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-19-workflow-thuc-te-co-su-dung-datatable.md: bc6562fbe4e8
  marketing/sources/stttv4-automation-va-ai/notes/bai-29-dung-automation-nocode-ket-hop-voi-data-table.md: 476c13f9e1fe
  marketing/sources/stttv4-automation-va-ai/notes/bai-30-workflow-thuc-te-co-su-dung-data-table.md: a29517a5b58f
---

# Data table trong automation — NocoDB và kho dữ liệu trung gian cho n8n

> "Data table" trong hai khoá là một bảng dữ liệu kiểu bảng tính nhưng đọc/ghi nhanh qua API (chủ yếu NocoDB), đặt giữa các workflow để lưu token, cookie, danh mục tra cứu, đơn hàng trung gian. Dùng khi Google Sheets hay Lark Base quá chậm hoặc chạm giới hạn tần suất. Lưu ý: n8n hiện có tính năng nội bộ cũng tên "Data tables", khác với cách gọi chung của giảng viên.

## Cốt lõi

### 1. Vì sao cần một data table

- Giảng viên DMT định nghĩa data table là chỗ lưu dữ liệu để thao tác nhanh với n8n; cố tình không dạy SQL vì câu lệnh là rào cản với người mới, còn ai biết SQL thì dùng n8n với SQL được ngay ([DMT bài 17](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-17-datatable-la-gi-tai-sao-lai-dung-datatable-voi-n8n.md)).
- Lý do tránh Google Sheets cho việc đọc/ghi dồn dập: kết nối qua Google Cloud Console có hạn mức; ghi quá nhanh thì Google chặn và workflow hỏng. STTTv4 bài 29 thêm Lark Base vào nhóm "không hợp" khi cần tốc độ (ví dụ gửi tin Zalo ZNS, bắn mail hàng loạt) ([STTTv4 bài 29](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-29-dung-automation-nocode-ket-hop-voi-data-table.md)).
- Vai trò thực tế cả hai khoá nhắc: kho trung gian cho đơn hàng, sản phẩm, khách hàng (đọc/ghi nhanh rồi lấy ra gửi đi); kho token có hạn; kho cookie hoặc thông tin tài khoản để xoay vòng. Các case cụ thể về đồng bộ đơn hàng nằm ở [đồng bộ đơn hàng và webhook](../data-pipeline/dong-bo-don-hang-va-webhook.md).
- n8n có sẵn node cho NocoDB và Supabase; hai khoá đều chọn NocoDB vì giao diện giống Airtable, dùng được bản Cloud hoặc tự host (bản tự host nhanh và ít trễ hơn theo giảng viên).

### 2. Kết nối NocoDB với n8n

Quy trình ([DMT bài 18](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-18-datatable-ket-hop-voi-n8n.md), STTTv4 bài 29):

1. Tạo tài khoản NocoDB, tạo base và bảng (tạo cột trước, ví dụ số điện thoại, tên).
2. Trong NocoDB: Account Settings → Tokens → thêm API token (đặt tên, sao chép).
3. Trong n8n: node NocoDB → credential "NocoDB Token account" → dán API Token và Host (địa chỉ NocoDB đang dùng) → lưu.
4. Chọn Workspace, Base, Table. Với Resource là Row có năm thao tác: Create, Delete, Get, Get Many, Update. NocoDB không có trigger riêng trong n8n; muốn phản ứng khi có thay đổi phải dùng Schedule hoặc Webhook (điểm này ghi theo màn hình trong video).

Tra cứu theo một giá trị (ví dụ webhook nhận số điện thoại, trả về tên): thao tác Get Many cộng tuỳ chọn lọc bằng công thức dạng `(cột,eq,giá trị)`, trong đó `eq` là phép bằng. Kết quả trả về các cột Id, dữ liệu, thời điểm tạo/sửa. Cho webhook trả kết quả của node cuối để bên gọi nhận ngay thông tin tra được; số không tồn tại thì không có dòng, nên cần xử lý nhánh "không tìm thấy". DMT còn nói Get Many mặc định trả 50, tối đa 100 dòng và có tuỳ chọn Return All; phần mặc định này chưa được tài liệu xác minh.

### 3. Ba mẫu workflow dùng data table

**Mẫu A — bảng tra cứu/xoay vòng tài nguyên** ([DMT bài 19](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-19-workflow-thuc-te-co-su-dung-datatable.md)). Workflow kiểm tra một liên kết bài đăng trên Facebook xem người dùng đã đề xuất trang hay chưa:

- Webhook nhận liên kết và tên người dùng → node Code sinh số ngẫu nhiên → NocoDB lấy một dòng bảng "cookie" theo số đó → HTTP Request tải trang với cookie của tài khoản vừa chọn → If kiểm tra nội dung trang có dấu hiệu bài đã đề xuất, có tên trang, có tên người dùng (các điều kiện nối AND) → trả về mã lỗi 0 hay không hợp lệ qua phản hồi webhook.
- Điểm đáng học: bảng chứa nhiều tài khoản và workflow bốc ngẫu nhiên để phân tải, tránh một cookie bị dùng liên tục rồi chết; thêm cookie mới chỉ là thêm một dòng vào bảng. Điều kiện kiểm tra mở rộng được (ví dụ cả nội dung bình luận).
- Cảnh báo, vì nguồn nói thẳng đây là phần không có tài liệu chính thức: cách này dựa vào cookie tài khoản cá nhân và cấu trúc HTML Facebook nên dễ hỏng khi giao diện đổi, và có rủi ro bị khoá tài khoản hoặc vi phạm điều khoản Meta. Nếu nhắc đến trong bài viết, chỉ mô tả như một kiến trúc "bảng xoay vòng thông tin xác thực", không hướng dẫn thu thập cookie.
- Chi tiết kỹ thuật cần lưu ý: Row ID ngẫu nhiên 1 đến 10 giả định id liên tục, xoá dòng hoặc ít hơn 10 dòng thì không ra kết quả; cũng chưa lọc theo cột trạng thái "live" trong bảng. Mẫu này nên lọc theo trạng thái thay vì id ngẫu nhiên.

**Mẫu B — kho token có hạn** ([STTTv4 bài 30](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-30-workflow-thuc-te-co-su-dung-data-table.md), STTTv4 bài 29). Bài toán: ghi dữ liệu từ webhook vào một Base của Larksuite, mà token truy cập của Lark hết hạn sau khoảng hai giờ.

- Workflow 1, chạy theo lịch (khoảng 6000 giây một lần): Schedule Trigger → Set (mã ứng dụng, khoá) → HTTP Request lấy token → NocoDB ghi token vào bảng riêng (một dòng cho mỗi ứng dụng).
- Workflow 2, chạy khi có dữ liệu: Webhook → Set (mã Base, mã bảng) → NocoDB Get Many lọc theo mã ứng dụng để lấy token → HTTP Request POST vào API bản ghi của Base kèm Bearer token.
- Lý do giảng viên nêu: nếu dữ liệu về hàng nghìn đơn mỗi phút mà cứ xin token mỗi lần thì chạm giới hạn của nhà cung cấp, và nếu token đổi giữa chừng cả luồng sau bị ảnh hưởng. Tách thành "workflow lấy token" và "workflow ghi dữ liệu" cho kết quả ổn định hơn. Cùng mô hình áp dụng cho token Zalo ZNS (xem [Zalo OA ZNS](../../../marketing/topics/zalo/zalo-oa-zns.md)).
- Lưu ý vận hành: node Create mỗi lần chạy thêm một dòng mới; muốn mỗi ứng dụng một dòng duy nhất phải dùng Update kèm khoá chính (giảng viên nói "ghi đè" chỉ đúng khi dùng Update). Đơn vị `expire` của token Lark là giây (giảng viên nói nhầm là mili-giây dù phép tính ra hai giờ vẫn đúng). Lark khuyến nghị dùng token loại tenant cho API bản ghi.

**Mẫu C — lookup trong chăm sóc khách hàng**. Từ bài 17 và 18 suy ra hướng ứng dụng: bảng đơn hàng/khách hàng làm nguồn tra cứu cho workflow chatbot hoặc gửi tin; xem chi tiết ở [đồng bộ đơn hàng và webhook](../data-pipeline/dong-bo-don-hang-va-webhook.md).

### 4. Chi phí, giấy phép và giới hạn

- Giảng viên (cả hai khoá) nói NocoDB đang cho dùng miễn phí gói cao nhất và gói đó có hạn mức vài trăm nghìn dòng; DMT nhắc thêm giới hạn khoảng 5 yêu cầu API mỗi giây. Đây là giai đoạn ưu đãi lúc quay.
- Hiện hành theo STTTv4 bài 29 đối chiếu trang giá: gói Free chỉ 1.000 bản ghi và 1.000 lượt API mỗi tháng — không đủ cho workflow đọc token liên tục; các gói trả phí tính theo số chỗ. DMT bài 17 cũng ghi trang giá đã đổi sang giới hạn lượt API theo tháng. Luôn mở lại trang giá [NocoDB](https://www.nocodb.com/pricing) trước khi khuyến nghị.
- Giấy phép: NocoDB chuyển sang Sustainable Use License (cập nhật 29/01/2026) nên không còn là mã nguồn mở theo chuẩn OSI; tự cài trên VPS cho doanh nghiệp mình vẫn được dùng ([NocoDB LICENSE](https://github.com/nocodb/nocodb/blob/develop/LICENSE.md)).
- Bảo mật: bảng chứa token, cookie hay khoá ứng dụng là dữ liệu nhạy cảm; giới hạn quyền truy cập base, không chia sẻ chế độ xem công khai, giữ kín API token của NocoDB. App Secret dài hạn rủi ro hơn token hai giờ nên không nên để trong bảng (nên để ở Credentials của n8n).

## Các nguồn nói khác nhau / đã lỗi thời

- **"Data table" nghĩa khác nhau**: trong hai khoá, đó là CSDL ngoài như NocoDB/Supabase. Tài liệu n8n hiện có tính năng **Data tables** tích hợp ngay trong n8n (lưu dữ liệu giữa workflow, lookup table, đánh dấu tránh chạy trùng, thao tác qua node Data Table) mà không cần hệ thống ngoài ([n8n docs — Data tables](https://docs.n8n.io/data/data-tables/)). Với bản n8n mới, các case nhỏ (lưu token, bảng tra cứu) có thể dùng tính năng này thay NocoDB; cả hai khoá chưa dạy tính năng này.
- **Giới hạn Google Sheets**: DMT nói "khoảng 4 lần mỗi giây". Theo [giới hạn của Google Sheets API](https://developers.google.com/workspace/sheets/api/limits), hạn mức tính theo phút: đọc và ghi mỗi loại tối đa 300 yêu cầu/phút/project và 60 yêu cầu/phút/người dùng/project; vượt thì lỗi 429. Ý "dồn dập dễ bị chặn" đúng, con số của giảng viên thì không khớp.
- **NocoDB "open source" và "đang miễn phí"** (cả hai khoá): đã đổi giấy phép và bảng giá như mục 4.
- **Cú pháp `where`** của NocoDB khác nhau giữa API v2 và v3 theo tài liệu; công thức trong video là dạng cũ (đã dùng được lúc quay), nên kiểm tra phiên bản khi viết hướng dẫn.
- **Cảnh báo biểu thức "Expression info invalid"** trong mẫu A: giảng viên bảo bỏ qua, tài liệu cho thấy cần dùng `.first()`/`.all()[index]`; workflow chạy được nhưng nên sửa.
- **Mẫu B**: dùng token ứng dụng làm Bearer vẫn chạy trong demo vì hai giá trị giống nhau, nhưng chuẩn là token tenant; ghi Base đồng thời vào cùng bảng còn có giới hạn riêng của Lark (lỗi ghi đồng thời, tối đa 50 yêu cầu/giây) nên thắt cổ chai thực tế nằm ở đó chứ không chỉ ở việc lấy token.

## Gợi ý góc viết blog

- "Khi nào Google Sheets không còn đủ cho automation? Giới hạn tần suất và cách thoát" — TOFU/MOFU; nêu số liệu đúng theo phút, rồi gợi ý bảng trung gian.
- "Data table n8n hay NocoDB: chọn kho dữ liệu trung gian nào" — MOFU; so sánh tính năng nội bộ của n8n với CSDL ngoài về chi phí, giấy phép, giới hạn API.
- "Lưu token API đúng cách trong workflow: tách workflow lấy token và workflow dùng token" — MOFU/BOFU; kiến trúc hai workflow, tránh bị giới hạn tần suất.
- "Bảng tra cứu khách hàng bằng số điện thoại với n8n" — TOFU; ví dụ webhook nhận số, trả tên, kèm xử lý khi không tìm thấy.
- "Bảo vệ dữ liệu nhạy cảm trong database trung gian" — MOFU; phân quyền, không để khoá dài hạn trong bảng.

## Liên quan

- [n8n cơ bản](n8n-co-ban.md) — node NocoDB, webhook, HTTP Request.
- [Thiết kế và vận hành workflow](thiet-ke-va-van-hanh-workflow.md) — gom tham số, tối ưu, báo lỗi.
- [Đồng bộ đơn hàng và webhook](../data-pipeline/dong-bo-don-hang-va-webhook.md) — kéo đơn hàng về database trung gian.
- [Zalo OA ZNS](../../../marketing/topics/zalo/zalo-oa-zns.md) — token ZNS hết hạn cần lưu và làm mới.

## Nguồn

| Note | Vai trò |
|---|---|
| [DMT — Bài 17: Datatable là gì? Tại sao lại dùng datatable với n8n](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-17-datatable-la-gi-tai-sao-lai-dung-datatable-voi-n8n.md) | gốc |
| [DMT — Bài 18: Datatable kết hợp với n8n](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-18-datatable-ket-hop-voi-n8n.md) | gốc |
| [DMT — Bài 19: Workflow thực tế có sử dụng datatable](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-19-workflow-thuc-te-co-su-dung-datatable.md) | gốc |
| [STTTv4 — Bài 29: Dùng automation nocode kết hợp với data table](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-29-dung-automation-nocode-ket-hop-voi-data-table.md) | bổ sung |
| [STTTv4 — Bài 30: Workflow thực tế có sử dụng data table](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-30-workflow-thuc-te-co-su-dung-data-table.md) | bổ sung |
