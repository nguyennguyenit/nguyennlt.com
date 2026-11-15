---
title: Thiết kế và vận hành workflow n8n — dựng, báo lỗi, tối ưu
domain: ai
site_pillar: ai
aliases: [workflow n8n, error workflow, error trigger, tối ưu workflow, mindset workflow, timeout workflow, sticky note, debug execution]
applies_as_of: 2026-10
reviewed:
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-14-workflow-la-gi.md: a519ce1e90f4
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-15-quan-tri-workflow-bi-loi.md: 33bde881a610
  marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-16-mindset-toi-uu-workflow.md: acb1658282ce
  marketing/sources/stttv4-automation-va-ai/notes/bai-26-setup-workflow-truoc-khi-chay.md: c7384d4617d6
  marketing/sources/stttv4-automation-va-ai/notes/bai-27-midset-toi-uu-workflow.md: 322491803197
---

# Thiết kế và vận hành workflow n8n — dựng, báo lỗi, tối ưu

> Workflow là chuỗi node nối nhau chạy một quy trình. Topic này nói về phần "sống chung với workflow": dựng một workflow hoàn chỉnh từ trigger đến phản hồi, cài đặt trước khi chạy thật, nhận báo lỗi khi workflow hỏng và giữ workflow gọn để bảo trì được. Dùng khi viết về vận hành tự động hoá cho doanh nghiệp, không phải về cách một node đơn lẻ hoạt động (xem [n8n cơ bản](n8n-co-ban.md)).

## Cốt lõi

### 1. Một workflow hoàn chỉnh gồm những gì

- Workflow là tập node nối bằng đường dữ liệu và luôn khởi đầu từ một trigger; tài liệu n8n ghi rõ mọi workflow chạy thật cần ít nhất một trigger ([DMT bài 14](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-14-workflow-la-gi.md), [n8n docs — Workflows](https://docs.n8n.io/workflows/)).
- Ví dụ xuyên suốt của DMT: một webhook nhận thông tin đăng ký → node If kiểm tra điều kiện → node Gmail gửi thư → trả kết quả về cho bên gọi. Từ ví dụ này giảng viên rút ra năm thành phần: trigger; node kiểm tra dữ liệu; node tích hợp để gửi; node Set để chuẩn bị thông điệp; phản hồi ở node cuối.
- Để webhook trả dữ liệu của node cuối cho bên gọi, đổi tuỳ chọn Respond sang "When Last Node Finishes" và chọn kiểu dữ liệu trả về (mục nhập đầu tiên dạng JSON, mọi mục, nhị phân hoặc không có thân). Mặc định "Immediately" chỉ trả thông báo workflow đã bắt đầu. Mã 500 xuất hiện ở bên gọi khi workflow lỗi giữa chừng.
- Bài học thiết kế rút ra từ lúc ví dụ trục trặc:
  - Điều kiện "trường email tồn tại" vẫn đúng với chuỗi rỗng, nên thư vẫn bị gửi đi và node Gmail lỗi. Giảng viên đổi sang so sánh giá trị rõ ràng (`status` bằng 0, `money` lớn hơn một ngưỡng); nên chọn điều kiện thật sự phản ánh nghiệp vụ.
  - Muốn kết hợp hai điều kiện, DMT chồng hai node If; tài liệu cho biết một node If gộp được nhiều điều kiện bằng AND/OR nên có thể gọn hơn.
  - Chèn node If vào giữa không làm đứt tham chiếu `$json` phía sau, còn chèn node Set thì có; khi nhánh false không nối node nào thì workflow dừng im lặng, cần chủ động đặt thông báo ở nhánh đó nếu bên gọi cần biết.
- Tab Executions là nơi đọc từng lần chạy (thành công/lỗi, thời gian chạy). Với lần chạy production, dữ liệu không hiện trong editor mà xem ở đây.

### 2. Cài đặt workflow trước khi chạy thật

- Trước khi dựng node, STTTv4 khuyên vào menu ba chấm → Settings để đặt các thông số workflow ([STTTv4 bài 26](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-26-setup-workflow-truoc-khi-chay.md)):

| Cài đặt | Giảng viên làm | Ghi chú đối chiếu |
|---|---|---|
| Timeout Workflow | Bật, khoảng 1 phút; workflow nặng thì 2–5 phút; không đẩy cao hơn | Mặc định n8n không có timeout; đây là cách làm của giảng viên. Là "soft timeout" (có hiệu lực sau khi node đang chạy xong) |
| Error Workflow | Bài này cho là không cần quan tâm; DMT bài 15 thì dựng hẳn một workflow báo lỗi | Với workflow chạy thật (gửi tin, đẩy dữ liệu) nên có, xem mục 3 |
| Timezone | Mặc định giờ Bangkok (UTC+7) | Là mặc định của instance giảng viên; n8n tự host nếu chưa cấu hình sẽ dùng giờ New York, làm Schedule Trigger lệch giờ |
| Save failed/successful/manual executions, Save execution progress | Để mặc định | Quyết định có lưu lịch sử chạy hay không, ảnh hưởng việc tra lỗi và dung lượng |
| Execution Order | v1 (khuyến nghị) | Quy định thứ tự chạy khi có nhiều nhánh |

### 3. Quản trị workflow bị lỗi

- Lý do cần quản trị: workflow nào cũng có lúc lỗi, lỗi thì dừng và dữ liệu có thể mất, nên phải biết lỗi xảy ra khi nào để vào sửa ([DMT bài 15](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-15-quan-tri-workflow-bi-loi.md)).
- Mô hình: dựng một workflow riêng bắt đầu bằng **Error Trigger**, rồi trong Settings của workflow chính chọn workflow đó ở mục Error Workflow. Một error workflow dùng chung được cho nhiều workflow, không cần bật như workflow thường, nhưng chỉ chạy khi một workflow chạy tự động (production) lỗi; bấm test thủ công thì không kích hoạt ([n8n docs — Error handling](https://docs.n8n.io/flow-logic/error-handling/), [Error Trigger](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.errortrigger/)).
- Dữ liệu Error Trigger đưa ra: mã và đường dẫn execution, tên workflow, dấu thời gian lỗi, thông tin node lỗi. DMT ghép thành ba trường (đường dẫn, thời gian, tên workflow) bằng node Set rồi:
  - gửi thư báo cho admin kèm đường dẫn mở thẳng execution lỗi;
  - và/hoặc ghi một dòng vào Google Sheets làm nhật ký lỗi.
- Hai chỗ DMT làm theo cách của instance riêng, đừng coi là quy tắc chung: đường dẫn execution có dạng `localhost:5678` nên giảng viên cắt chuỗi rồi ghép tên miền thật (nên cấu hình URL công khai của instance thay vì cắt chuỗi); đổi dấu thời gian mili-giây sang ngày giờ bằng hàm chuyển kiểu ngày giờ, đối số chuẩn không có trong tài liệu và chỉ được xác nhận qua màn hình.
- Khi nhật ký dùng thao tác "Append or Update Row" với cột khớp là thời gian, hai lỗi trùng đúng mili-giây sẽ ghi đè nhau; chỉ cần nhật ký thì thao tác thêm hàng đơn thuần phù hợp hơn (suy luận của ghi chú nguồn).
- Điều tra lỗi: vào Executions, chọn lần chạy lỗi, bấm Debug in editor để n8n nạp dữ liệu lần chạy đó vào editor (tự ghim dữ liệu, nhớ bỏ ghim sau khi sửa); lần chạy thành công thì dùng Copy to editor. Tính năng này có điều kiện theo gói/đăng ký của n8n.
- Lỗi mẫu trong bài: trường `status` đến từ webhook là chuỗi nhưng node If so sánh số, n8n báo sai kiểu dữ liệu và gợi ý hai cách: bật chuyển kiểu tự động hoặc chuyển thủ công bằng hàm đổi sang số. Nguyên nhân gốc là dữ liệu form luôn về dạng chuỗi.
- Ngoài error workflow, mỗi node có tab Settings với các lựa chọn Always Output Data, Execute Once, Retry On Fail và On Error (Stop Workflow / Continue / Continue bằng đầu ra lỗi riêng) ([DMT bài 16](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-16-mindset-toi-uu-workflow.md)). Cách hiểu chuẩn: Continue đi tiếp với dữ liệu hợp lệ gần nhất; Continue bằng đầu ra lỗi tạo nhánh riêng để xử lý lỗi (không phải "báo lỗi sang workflow khác"). Cảnh báo từ tài liệu: bật Always Output Data trên node If có thể gây vòng lặp vô hạn.

### 4. Mindset tối ưu: gọn, dễ bảo trì, ít chạy thừa

DMT bài 16 và STTTv4 bài 27 cùng quan điểm: "chạy được" và "bảo trì được" là hai việc khác nhau; cả hai là kinh nghiệm cá nhân của giảng viên, không phải quy chuẩn của n8n.

1. **Xác định mục tiêu trước**: workflow gồm node gì, nhận dữ liệu gì, gửi đâu, lưu đâu — nghĩ xong rồi mới dựng, vẽ sơ đồ nếu cần.
2. **Giữ đơn giản và chú thích**: dùng Sticky Note (phím Shift+S) ghi chú từng cụm node (nhận dữ liệu, so sánh, gửi thư) và một ghi chú "mô tả workflow" (làm gì, dữ liệu vào ra thế nào, ai phụ trách). Rất cần khi làm trong nhóm.
3. **Ít node nhất có thể** mà vẫn đúng logic; nhiều node hơn là nhiều chỗ lỗi hơn.
4. **Tránh vòng lặp thừa**; dữ liệu nhiều mới dùng Loop Over Items để chia lô. Tài liệu nhắc phần lớn node đã tự chạy cho mọi item.
5. **Tận dụng tham chiếu động** để lấy dữ liệu node trước, thay vì thêm node trung gian. Giảng viên nhắc `$json`, `$node`, `$items()`; hai cú pháp sau là cũ, tài liệu hiện hành dùng `$('Tên node')`.
6. **Ưu tiên Webhook thay vì đặt lịch cào dữ liệu**: lịch hỏi mỗi vài phút về lâu dài gây tải; Schedule chỉ hợp cho việc cố định như gửi danh sách việc vào 8 giờ sáng. Đây là lời khuyên vận hành hợp lý nhưng chưa có tài liệu n8n xác nhận.
7. **Thêm xử lý lỗi** (mục 3).
8. **Kiểm tra trước khi chạy chính thức** — ghi một lần chạy thử thành công trong Executions.

STTTv4 bài 27 minh hoạ ba mẹo bằng một workflow lấy khoảng 500 dòng từ một bảng Lark Base rồi gửi từng dòng sang webhook ([STTTv4 bài 27](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-27-midset-toi-uu-workflow.md)):

- **Gom tham số vào một node Set** (mã ứng dụng, mã bảng, thông tin xác thực): các node sau tham chiếu về đây, đổi bảng chỉ sửa một chỗ, nhân bản workflow sang khách hàng khác không phải sửa từng node.
- **Dùng node Code để bóc dữ liệu nặng** thành những trường cần dùng (tên, số điện thoại, email, sản phẩm, số tiền, trạng thái, mã bản ghi) trước khi lặp, vì kết quả gốc rất nặng.
- **Đặt node chỉ để lấy dữ liệu dùng lại nhiều lần (ví dụ lấy token) ở đầu workflow** để chạy một lần cho cả luồng; nhìn sơ đồ là thấy ai làm gì, lỗi dễ truy ra hơn.

## Các nguồn nói khác nhau / đã lỗi thời

- **Error Workflow là node hay là workflow riêng?** DMT bài 3 gọi chung là "node Error Workflow"; bài 15 dựng đúng: workflow riêng bắt đầu bằng Error Trigger, gán trong Settings. Theo tài liệu n8n, cách của bài 15 mới đúng.
- **"Cứ kệ" cảnh báo biểu thức** (DMT bài 19, thuộc topic [data table](data-table-trong-automation.md)): thông báo yêu cầu dùng `.first()`/`.last()`/`.all()[index]` thay `.item` nên được xử lý, không nên bỏ qua.
- **Loop bắt buộc để ghi hàng trăm dòng** (STTTv4 bài 24, 27): tài liệu cho biết thường không cần; demo ở bài 27 dùng Loop để gửi từng item sang webhook là dùng được nhưng không bắt buộc.
- **Lưu bí mật trong node Set**: bài 27 đặt App Secret dạng text trong node Set cho tiện; tài liệu n8n khuyên để bí mật ở Credentials, vì xuất hoặc chia sẻ workflow sẽ lộ chuỗi trong node. Khi viết hướng dẫn cho người đọc, nên nói rõ: node Set gom tham số không nhạy cảm (mã bảng, mã ứng dụng); khoá bí mật nên ở Credentials.
- **Dữ liệu lấy từ Lark trong ví dụ bài 27**: phản hồi có cờ báo còn dữ liệu, tức một yêu cầu chỉ lấy tối đa 500 dòng đầu; bảng lớn hơn phải phân trang. Giao diện liệt kê bản ghi đó đã được Lark đánh dấu là cũ, không khuyến nghị dùng.
- **Giờ mặc định UTC+7** (STTTv4 bài 26) là cấu hình instance giảng viên, không phải mặc định của n8n.
- **Thuật ngữ**: màn hình giảng viên dùng Active; tài liệu hiện hành là Publish. If được giảng viên xếp là "Data Processing" ở DMT bài 14 nhưng ở bài 11 lại xếp Logic; lấy Logic/Flow làm chuẩn.

## Gợi ý góc viết blog

- "Workflow n8n bị lỗi lúc nửa đêm — cách dựng workflow báo lỗi qua email và Google Sheets" — MOFU; kể được chuỗi Error Trigger → Set → Gmail/Sheets, kèm lưu ý chỉ chạy với production.
- "Chạy được khác với bảo trì được: 8 nguyên tắc tối ưu workflow" — TOFU/MOFU; dùng sticky note, giảm node, tránh lịch cào dữ liệu.
- "Webhook hay Schedule: chọn cách nhận dữ liệu cho workflow" — MOFU; so sánh tải và độ trễ (nối với [n8n cơ bản](n8n-co-ban.md)).
- "Vì sao node If báo 'sai kiểu dữ liệu' khi dữ liệu từ form" — TOFU, góc lỗi thật; giải thích chuỗi/số và cách ép kiểu.
- "Cài đặt workflow n8n trước khi chạy thật: timeout, múi giờ, lưu lịch sử" — BOFU nhẹ cho người sắp đưa workflow vào sản xuất.

## Liên quan

- [n8n cơ bản](n8n-co-ban.md) — node, trigger, cách lấy dữ liệu từ node trước.
- [Data table trong automation](data-table-trong-automation.md) — lưu token, cookie, đơn hàng trung gian để workflow chạy nhanh.
- [Đồng bộ đơn hàng và webhook](../data-pipeline/dong-bo-don-hang-va-webhook.md) — workflow thật dùng webhook nhận đơn.
- [AI trong workflow](../ai-api/ai-trong-workflow.md) — dùng AI để dựng và sửa workflow.

## Nguồn

| Note | Vai trò |
|---|---|
| [DMT — Bài 14: Workflow là gì](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-14-workflow-la-gi.md) | gốc |
| [DMT — Bài 15: Quản trị workflow bị lỗi](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-15-quan-tri-workflow-bi-loi.md) | gốc |
| [DMT — Bài 16: Mindset tối ưu workflow](../../../marketing/sources/dmt-automation-va-ai-nang-cao/notes/bai-16-mindset-toi-uu-workflow.md) | gốc |
| [STTTv4 — Bài 26: Setup workflow trước khi chạy](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-26-setup-workflow-truoc-khi-chay.md) | bổ sung |
| [STTTv4 — Bài 27: Midset tối ưu workflow](../../../marketing/sources/stttv4-automation-va-ai/notes/bai-27-midset-toi-uu-workflow.md) | bổ sung |
