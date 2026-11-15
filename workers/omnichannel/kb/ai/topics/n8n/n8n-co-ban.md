---
title: n8n cơ bản — công cụ, node, trigger và cách dữ liệu đi qua workflow
domain: ai
site_pillar: ai
aliases: [n8n, automation nocode, automation lowcode, node n8n, trigger, webhook, expression, credential, n8n cloud, n8n self-host]
applies_as_of: 2026-10
reviewed:
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-02-gioi-thieu-ve-cong-cu-su-dung-trong-khoa-hoc.md: fadacbf64719
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-03-nguyen-tac-lam-viec-voi-n8n.md: 2b0775eaa579
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-04-cai-dat-de-chuan-bi-hoc-ve-n8n.md: 29296ad8222f
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-05-node-la-gi.md: c689255601ea
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-06-lien-ket-ung-dung-voi-n8n.md: 2f0fa4d79f38
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-07-co-che-lay-du-lieu-cua-node.md: 13fd8a518f5c
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-08-cac-node-co-ban-hay-dung-voi-n8n-trigger-nodes.md: fff17e87e39d
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-09-cac-node-co-ban-hay-dung-voi-n8n-data-processing-nodes.md: 33cd96fcbe2c
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-10-cac-node-co-ban-hay-dung-voi-n8n-integration-nodes.md: 74315ab39eee
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-11-cac-node-co-ban-hay-dung-voi-n8n-logic-nodes.md: 49f133585b16
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-12-cac-node-co-ban-hay-dung-voi-n8n-utility-nodes.md: ef059fab21f2
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-13-ket-noi-tai-khoan-google-voi-n8n.md: f2129ab96803
  marketing/sources/stttv4-automation-va-ai/notes/bai-23-gioi-thieu-ve-cong-cu-automation.md: 865e8c71ee7d
  marketing/sources/stttv4-automation-va-ai/notes/bai-24-cac-node-hay-dung-trong-automation.md: 6e43afd17fd9
  marketing/sources/stttv4-automation-va-ai/notes/bai-25-nguyen-tac-khi-dung-cac-node-co-ban.md: 336764a15317
  marketing/sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-03-huong-dan-cai-dat-phan-mem-automation-nocode.md: 035d7c11b35c
---

# n8n cơ bản — công cụ, node, trigger và cách dữ liệu đi qua workflow

> n8n là nền tảng tự động hoá (kéo thả, có chỗ chèn code) dùng để nối ứng dụng, xử lý dữ liệu và chạy quy trình không cần người bấm. Topic này gom phần "nhập môn": chọn bản Cloud hay tự host, nối tài khoản, các nhóm node hay dùng, và quy tắc dữ liệu chạy từ node này sang node khác. Cần đọc trước khi viết bất kỳ bài nào về workflow, chatbot hay đồng bộ dữ liệu bằng n8n.

## Cốt lõi

### 1. n8n là gì, hợp với ai

- Hai khoá dùng cùng một cách xếp: nocode là kéo thả không cần lập trình; lowcode là kéo thả nhưng vẫn viết được code để mở rộng. Giảng viên xếp n8n vào lowcode, và nhấn mạnh rào cản code nay phần lớn do AI gánh ([DMT bài 2](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-02-gioi-thieu-ve-cong-cu-su-dung-trong-khoa-hoc.md), [STTTv4 bài 23](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-23-gioi-thieu-ve-cong-cu-automation.md)).
- Lý do giảng viên chọn n8n thay cho Make: tự host nên chi phí thấp, có node Code (JavaScript và Python), mở rộng lớn, ghép được với node AI, và API/node cho phần mềm bán hàng, chatbot khá đầy đủ. Đánh đổi được nêu thẳng: khó hơn Make, kết nối nền tảng thường phải tự dựng nhiều bước hơn, cần chút kiến thức kỹ thuật.
- Bảng so sánh nocode/lowcode trong DMT bài 2 do ChatGPT sinh ra, giảng viên cũng nói phần chi phí "chưa chắc đúng". Chỉ dùng nó như khung phân loại, đừng trích làm số liệu.
- Bài 2 và bài 3 của DMT còn đưa bộ nguyên tắc làm việc: nắm rõ đầu vào/đầu ra và vẽ sơ đồ trước khi dựng; dùng trigger đúng loại; tận dụng node Code; lấy lại dữ liệu từ node trước thay vì thêm node; kết hợp API/Webhook; có error workflow; giảm số node và tránh vòng lặp thừa ([DMT bài 3](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-03-nguyen-tac-lam-viec-voi-n8n.md)). Phần vận hành chi tiết nằm ở [thiết kế và vận hành workflow](thiet-ke-va-van-hanh-workflow.md).

### 2. Chọn cách dùng: Cloud hay tự host

| Tiêu chí | n8n Cloud | Tự host (VPS) |
|---|---|---|
| Khởi động | Đăng ký, xác minh email, workspace sẵn sau khoảng một phút; có bản dùng thử 14 ngày | Tự dựng máy chủ (Docker, cơ sở dữ liệu, tên miền), hoặc dùng gói VPS cài sẵn n8n |
| Kết nối Google | Có nút đăng nhập nhanh (Managed OAuth2) | Phải tự tạo app OAuth trong Google Cloud, lấy Client ID/Secret |
| Chi phí | Trả theo gói và số lần chạy (execution) | Tiền VPS cộng công vận hành |
| Việc bảo trì | n8n lo | Người dùng lo: nâng phiên bản, sao lưu, bảo mật |

- DMT bài 4 gợi ý cấu hình tối thiểu cho tự host khoảng 2 core, 4 GB RAM, 40 GB ổ đĩa; cấu hình thấp hơn thì chạy không ổn định. STTTv4.5 bài 3 minh hoạ một gói VPS cài sẵn n8n (kèm NocoDB), đăng ký tên miền, rồi truy cập qua trang cấu hình của nhà cung cấp ([DMT bài 4](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-04-cai-dat-de-chuan-bi-hoc-ve-n8n.md), [STTTv4.5 bài 3](../../../marketing/sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-03-huong-dan-cai-dat-phan-mem-automation-nocode.md)).
- Theo tài liệu n8n, người không có chuyên môn hạ tầng nên chọn Cloud; tự host đồng nghĩa tự chịu trách nhiệm bảo trì ([Choose how to use n8n](https://docs.n8n.io/choose-n8n/)). Gói VPS "cài sẵn" chỉ bớt bước cài, không bỏ việc cập nhật và sao lưu.
- Giá và gói thay đổi nhanh: giảng viên đọc bảng giá Cloud lúc quay (khoảng 20 € và 50 € mỗi tháng); khi đối chiếu, tài liệu hiện hành ghi giá 20 € là khi trả theo năm và không còn nêu giới hạn "5 active workflows". Luôn mở [trang Pricing](https://n8n.io/pricing/) trước khi nêu số trong bài viết.

### 3. Node, trigger và các nhóm node hay dùng

- Node là đơn vị nhỏ nhất của workflow: mỗi khối hiện trên canvas là một node; node quyết định khi nào chạy, lấy/gửi/xử lý dữ liệu, rẽ luồng hay gọi dịch vụ ngoài ([DMT bài 5](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-05-node-la-gi.md), [n8n docs — Nodes](https://docs.n8n.io/workflows/components/nodes/)).
- Hai khoá chia nhóm hơi khác nhau, nhưng đều bao đủ các loại:
  - DMT chia năm nhóm: Trigger, Data processing, Integration, Logic, Utility. Chính giảng viên nói "Utility" là cách phân loại riêng, không có trong tài liệu n8n ([DMT bài 12](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-12-cac-node-co-ban-hay-dung-voi-n8n-utility-nodes.md)).
  - STTTv4 bám theo bảng chọn node của giao diện: App, Data transformation, Flow, Core, Trigger ([STTTv4 bài 24](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-24-cac-node-hay-dung-trong-automation.md)).
- **Trigger** (khởi động workflow, chỉ có đầu ra). Ba nhóm được giảng kỹ ([DMT bài 8](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-08-cac-node-co-ban-hay-dung-voi-n8n-trigger-nodes.md)):
  - App trigger: nhận sự kiện từ ứng dụng (Gmail, Telegram, Google Sheets có ba loại sự kiện hàng thêm/sửa/thêm-hoặc-sửa, Facebook Lead Ads…). Theo tài liệu Gmail Trigger chạy theo chu kỳ hỏi (polling), nên có độ trễ.
  - Schedule Trigger: đặt chu kỳ theo giây đến tháng hoặc biểu thức cron; workflow phải được bật thì lịch mới chạy, và múi giờ ảnh hưởng giờ chạy.
  - Webhook: nhận dữ liệu từ hệ thống không có node riêng. Có hai URL: Test (chỉ hoạt động khi đang bấm "Listen for test event", thấy dữ liệu ngay trong editor) và Production (đăng ký khi bật workflow, xem kết quả ở tab Executions). Dữ liệu đến nằm trong `body`, ngoài ra có `headers`, `params`, `query`.
  - Trigger còn lại (thủ công, form, được workflow khác gọi, chat, error) chỉ thấy trong danh sách trên màn hình và được bổ sung theo tài liệu n8n.
- **Xử lý dữ liệu**: Edit Fields (Set) là node dùng nhiều nhất để đặt/đổi trường, ép kiểu (String, Number), tách chuỗi bằng hàm trong expression; node Code dành cho logic Set không làm được và dùng ít hơn ([DMT bài 9](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-09-cac-node-co-ban-hay-dung-voi-n8n-data-processing-nodes.md), STTTv4 bài 24).
- **Integration**: HTTP Request (gọi API với đủ phương thức GET/POST/PUT/PATCH/DELETE…, có "Import cURL" để dán lệnh từ tài liệu API và tự điền), node SQL, và hàng trăm node app. Quy ước dễ nhớ: node app có chữ Trigger là chiều nhận; node không có chữ Trigger là chiều gửi hoặc thao tác ([DMT bài 10](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-10-cac-node-co-ban-hay-dung-voi-n8n-integration-nodes.md)). Với dịch vụ đã có node, tài liệu khuyên dùng lại credential có sẵn cho HTTP Request tuỳ biến.
- **Logic/Flow** ([DMT bài 11](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-11-cac-node-co-ban-hay-dung-voi-n8n-logic-nodes.md)):

| Node | Việc làm | Điểm cần nhớ |
|---|---|---|
| If | Rẽ hai nhánh đúng/sai | Gộp được nhiều điều kiện bằng AND/OR; so sánh sai kiểu dữ liệu (chuỗi với số) sẽ báo lỗi |
| Switch | Nhiều nhánh theo luật | Mặc định chỉ đi vào nhánh khớp đầu tiên; item không khớp thì bị bỏ nếu không đặt đầu ra dự phòng |
| Filter | Giữ item đạt điều kiện, bỏ phần còn lại | Một đường ra (giảng viên ví như cái phễu) |
| Merge | Gộp nhiều luồng | Đầu vào là Input 1/Input 2 (STTTv4 nói "output 1, 2" là chưa chuẩn); có nhiều chế độ ngoài Append |
| Wait | Tạm dừng rồi chạy tiếp | Chờ theo khoảng thời gian, giờ cụ thể, webhook hoặc form; dùng để giãn nhịp gửi mail/gọi API |
| Loop Over Items | Chia lô rồi lặp | Thường không bắt buộc, xem mục lệch nguồn bên dưới |

### 4. Dữ liệu đi qua workflow như thế nào

- Quy tắc nền ([STTTv4 bài 25](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-25-nguyen-tac-khi-dung-cac-node-co-ban.md)): luồng đi từ trái sang phải (đầu ra node trước là đầu vào node sau); nhiều nhánh thì nhánh trên chạy trọn rồi mới xuống nhánh dưới (đúng với execution order v1); node lỗi thì dừng workflow tại đó theo mặc định. Dữ liệu trao đổi là các **item**, mỗi item là một cụm trường như tên và số điện thoại; node nhận N item sẽ xử lý từng item.
- Chạy thử có ba kiểu: test cả workflow, test từng bước (Test step), và Listen for test event với webhook. Khi workflow đã bật chạy thật thì dùng Production URL và đọc kết quả ở Executions; dữ liệu ghim (pin) chỉ phục vụ lúc dựng workflow.
- **Lấy dữ liệu từ node trước** là điểm người mới hay vấp nhất, cả hai khoá nhấn mạnh ([DMT bài 7](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-07-co-che-lay-du-lieu-cua-node.md)):
  - Cách 1, kéo trường từ bảng INPUT thả vào ô đang ở chế độ Expression: nhanh, sinh ra tham chiếu `$json`. Tham chiếu này luôn trỏ vào node đứng ngay trước nên chèn hay nối lại node ở giữa sẽ làm ô chuyển đỏ (không còn dữ liệu).
  - Cách 2, gõ tham chiếu theo tên node (dạng `$('Tên node').item.json.trường`): chèn node ở giữa vẫn xanh. Giảng viên cả hai khoá ưu tiên cách này cho workflow sẽ còn sửa nhiều.
  - Dữ liệu nhị phân (ảnh, file) không kéo-thả được; phải gõ đường dẫn tới `binary.data` (tên file, đuôi file…). Toàn bộ `binary.data` là chuỗi Base64, đổi lại thành file bằng node Convert to File.
  - Gõ dấu chấm sau một giá trị sẽ hiện danh sách hàm xử lý chuỗi, số, ngày (`split`, `toLowerCase`, `toDateTime`…); một dòng expression thường thay được cả node phụ.
- Ví dụ đã dạy về tách chuỗi: cắt một chuỗi mẫu tại các nhãn `name:` và `email:` bằng `split` rồi lấy phần tử chỉ số 0/1, và đổi một trường từ chuỗi sang số bằng kiểu Number trong Edit Fields (DMT bài 9). Mục đích chính là cho thấy một node Set đủ làm việc mà không cần Code.

### 5. Kết nối ứng dụng (credential)

- Trên Cloud, node Google (Sheets, Gmail, Drive, Calendar…) có nút đăng nhập bằng Google, chọn tài khoản là xong. Trên tự host phải tự làm năm bước: tạo project Google Cloud, bật API, cấu hình màn hình đồng ý OAuth, tạo OAuth client, dán Client ID/Secret vào credential cùng URL callback của instance ([DMT bài 6](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-06-lien-ket-ung-dung-voi-n8n.md), [Google OAuth2 single service](https://docs.n8n.io/integrations/builtin/credentials/google/oauth-single-service/)).
- Gặp lỗi 403 khi đăng nhập Google trên tự host: theo trang chữ của DMT bài 13, cần để app ở loại External và trạng thái In production (bấm Publish App). Nguồn này cũng nhắc app ở trạng thái Testing thì token làm mới hết hạn sau 7 ngày, ghi là kiến thức chung chưa đối chiếu docs; xem thêm mục lệch nguồn ([DMT bài 13](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-13-ket-noi-tai-khoan-google-voi-n8n.md)).
- Mỗi node có nút Open docs cạnh ô credential; khi gặp node lạ, đọc docs của chính node đó là cách học nhanh nhất mà giảng viên khuyên.

## Các nguồn nói khác nhau / đã lỗi thời

- **"n8n là open source"** — giảng viên nói (cả hai khoá, 2024–2026). Tài liệu n8n: n8n là fair-code, giấy phép Sustainable Use License, không tự nhận open source theo chuẩn OSI; mã nguồn công khai và tự host được nhưng bị giới hạn thương mại ([Community license](https://docs.n8n.io/n8n-community-license), [LICENSE](https://github.com/n8n-io/n8n/blob/master/LICENSE.md)). Khuyến nghị khi viết: dùng "fair-code" hoặc "mã nguồn mở một phần", không nói "open source".
- **Bán/mua tài khoản n8n self-host dùng chung** — cả hai khoá nhắc việc mua tài khoản trên host của giảng viên với giá vài triệu mỗi năm. Theo giấy phép, cung cấp n8n cho khách hàng tự nối tài khoản và dựng workflow cần thoả thuận thương mại với n8n; tự host cho doanh nghiệp mình là hợp lệ. Bài viết nên tránh quảng bá mô hình dùng chung này.
- **"Function Node"** trên mindmap DMT bài 3 là tên cũ; từ n8n 0.198.0 node Code thay thế. Dùng "node Code".
- **"Error Workflow là một node"** — trong DMT bài 3 nói như một node đặt trong workflow. Theo tài liệu, đó là một workflow riêng bắt đầu bằng Error Trigger, gán trong Settings của workflow chính (xem [thiết kế và vận hành workflow](thiet-ke-va-van-hanh-workflow.md)).
- **Loop "bắt buộc" để ghi 500–1000 dòng** (STTTv4 bài 24): tài liệu n8n nói node thường tự chạy cho mọi item, Loop Over Items chỉ cần cho trường hợp đặc biệt như phân trang API hay chia lô để tránh quá tải. Khuyến nghị hiện tại: chỉ thêm Loop khi có lý do rõ.
- **Python trong node Code**: phụ thuộc phiên bản. Bản Pyodide cũ bị gỡ từ n8n 2.0; Python native có từ khoảng 1.111 và hạn chế hơn JavaScript (chỉ `_items`/`_item`). Kiểm tra phiên bản đang chạy trước khi hứa tính năng.
- **Thuật ngữ giao diện đã đổi**: giảng viên dùng nút Active, tài liệu hiện hành nói Publish; thông báo "Workflow was started" nay là "got started"; nhãn tuỳ chọn trong Edit Fields đổi giữa các phiên bản. Chụp màn hình trong bài viết phải khớp phiên bản đang dùng.
- **Cấu hình Google "update 3/3/2025"** trong DMT bài 13 (thêm Grant Type, Access Token URL, Authorization URL…) tương ứng credential Generic OAuth2, không phải form Google OAuth2 mặc định; ghi chú đã gắn nhãn suy luận. Làm theo Open docs của đúng loại credential đang mở, đừng áp bảng trường này cho mọi trường hợp.
- **Phiên bản nền**: STTTv4.5 bài 3 chụp phiên bản 1.120 (11/2025) và gói "N8N V2" của nhà cung cấp VPS; n8n đã có dòng 2.x với breaking changes, nên đọc [v2.0 breaking changes](https://docs.n8n.io/changelog/v20-breaking-changes) và sao lưu trước khi nâng cấp.

## Gợi ý góc viết blog

- "n8n có thật sự miễn phí không? Cloud, tự host và giấy phép fair-code" — người đọc đang cân nhắc chi phí, ở giai đoạn TOFU/MOFU; nhấn trung thực về giấy phép và công vận hành.
- "Node, trigger, webhook là gì — giải thích cho người làm marketing" — TOFU, dùng ví dụ nhận đăng ký từ form rồi gửi mail; phân biệt webhook (hệ thống bắn vào) với lịch (tự đi lấy).
- "Vì sao workflow đang chạy bỗng mất dữ liệu sau khi chèn thêm một node" — MOFU, góc lỗi thật và cách sửa bằng tham chiếu theo tên node.
- "Chọn Schedule hay Webhook để lấy dữ liệu" — MOFU; so sánh độ trễ, tải hệ thống, và số lần chạy bị tính phí.
- "Kết nối Google với n8n tự host: vì sao Cloud dễ hơn" — BOFU nhẹ cho người sắp tự dựng; liệt kê năm bước và lỗi 403 hay gặp.

## Liên quan

- [Thiết kế và vận hành workflow](thiet-ke-va-van-hanh-workflow.md) — cách dựng, xử lý lỗi, tối ưu.
- [Data table trong automation](data-table-trong-automation.md) — nơi lưu dữ liệu trung gian cho workflow.
- [AI trong workflow](../ai-api/ai-trong-workflow.md) — node AI và dùng AI để dựng workflow.
- [Đồng bộ đơn hàng và webhook](../data-pipeline/dong-bo-don-hang-va-webhook.md) — ứng dụng webhook thực tế.
- [Chatbot Messenger](../chatbot/chatbot-messenger.md) — dùng n8n nối chatbot.

## Nguồn

| Note | Vai trò |
|---|---|
| [DMT — Bài 2: Giới thiệu về công cụ sử dụng trong khoá học](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-02-gioi-thieu-ve-cong-cu-su-dung-trong-khoa-hoc.md) | gốc |
| [DMT — Bài 3: Nguyên tắc làm việc với n8n](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-03-nguyen-tac-lam-viec-voi-n8n.md) | gốc |
| [DMT — Bài 4: Cài đặt để chuẩn bị học về n8n](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-04-cai-dat-de-chuan-bi-hoc-ve-n8n.md) | gốc |
| [DMT — Bài 5: Node là gì](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-05-node-la-gi.md) | gốc |
| [DMT — Bài 6: Liên kết ứng dụng với n8n](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-06-lien-ket-ung-dung-voi-n8n.md) | gốc |
| [DMT — Bài 7: Cơ chế lấy dữ liệu của node](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-07-co-che-lay-du-lieu-cua-node.md) | gốc |
| [DMT — Bài 8: Trigger Nodes](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-08-cac-node-co-ban-hay-dung-voi-n8n-trigger-nodes.md) | gốc |
| [DMT — Bài 9: Data Processing Nodes](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-09-cac-node-co-ban-hay-dung-voi-n8n-data-processing-nodes.md) | gốc |
| [DMT — Bài 10: Integration Nodes](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-10-cac-node-co-ban-hay-dung-voi-n8n-integration-nodes.md) | gốc |
| [DMT — Bài 11: Logic Nodes](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-11-cac-node-co-ban-hay-dung-voi-n8n-logic-nodes.md) | gốc |
| [DMT — Bài 12: Utility Nodes](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-12-cac-node-co-ban-hay-dung-voi-n8n-utility-nodes.md) | bổ sung |
| [DMT — Bài 13: Kết nối tài khoản Google với n8n](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-13-ket-noi-tai-khoan-google-voi-n8n.md) | cập nhật |
| [STTTv4 — Bài 23: Giới thiệu về công cụ automation](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-23-gioi-thieu-ve-cong-cu-automation.md) | bổ sung |
| [STTTv4 — Bài 24: Các node hay dùng trong automation](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-24-cac-node-hay-dung-trong-automation.md) | bổ sung |
| [STTTv4 — Bài 25: Nguyên tắc khi dùng các node cơ bản](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-25-nguyen-tac-khi-dung-cac-node-co-ban.md) | bổ sung |
| [STTTv4.5 — Bài 3: Hướng dẫn cài đặt phần mềm automation nocode](../../../marketing/sources/stttv4.5-muu-hen-ke-ban-facebook-ads/notes/bai-03-huong-dan-cai-dat-phan-mem-automation-nocode.md) | cập nhật |
