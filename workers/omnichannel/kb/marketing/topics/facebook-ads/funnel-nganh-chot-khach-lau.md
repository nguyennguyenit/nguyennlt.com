---
title: Funnel và dataset cho ngành chốt khách lâu (spa, thẩm mỹ, nha khoa…)
domain: marketing
site_pillar: digital-marketing
aliases: [ngành chốt khách lâu, spa thẩm mỹ nha khoa ads, đặt cọc đẩy purchase, super ads v2, dataset đúng 100%, khách đến cơ sở]
applies_as_of: 2024-11
reviewed:
  marketing/sources/super-ads-v1/notes/bai-20-record-zoom-remarketing-retargeting-2024.md: d73ce9803135
  marketing/sources/super-ads-v2/notes/00-bai-trung-voi-super-ads-v1.md: 410838e2fee4
  marketing/sources/super-ads-v2/notes/bai-21-nguyen-tac-de-hieu-qua-voi-nganh-nay.md: 0a96a35527b2
  marketing/sources/super-ads-v2/notes/bai-22-tut-ap-dung-rieng-cho-nganh-co-thoi-gian-chot-khach-lau.md: 6cdbd137bb38
---

# Funnel và dataset cho ngành chốt khách lâu (spa, thẩm mỹ, nha khoa…)

> Với ngành mà khách phải đến cơ sở mới tính là một đơn, vấn đề không nằm ở cách set quảng cáo mà ở dữ liệu mua hàng gửi lên dataset: đẩy sai thì quảng cáo tối ưu sai, đẩy chậm thì số liệu đến muộn. Bài tổng hợp hai nguyên tắc và hai mẹo (đặt cọc nhỏ, ghi nhận từng lần khách đến) của khoá Super Ads v2, kèm đối chiếu với tài liệu Meta.

## Cốt lõi

### 1. Bối cảnh ngành và luồng thường gặp

- Nhóm ngành: spa, thẩm mỹ, nha khoa/răng hàm mặt, ảnh/dịch vụ cưới – từ lúc khách để lại thông tin đến lúc chốt, rồi đến cơ sở làm, có thể mất vài ngày ([bài 21](../../sources/super-ads-v2/notes/bai-21-nguyen-tac-de-hieu-qua-voi-nganh-nay.md), [bài 22](../../sources/super-ads-v2/notes/bai-22-tut-ap-dung-rieng-cho-nganh-co-thoi-gian-chot-khach-lau.md)).
- Luồng phổ biến: quảng cáo → tin nhắn (xin số điện thoại, thường nhập tay vào sheet/data table) hoặc chuyển đổi/form (số điện thoại về sheet tự động) → sale làm việc → chốt. Ngành này chủ yếu chạy quảng cáo tin nhắn.
- Theo giảng viên, bước nhập tay là chỗ dữ liệu đứt gãy.

### 2. Sai lầm điển hình: đẩy "mua hàng" ngay khi khách để lại SĐT

- Cách làm tạm bợ hay gặp: khách vừa để lại số điện thoại thì đẩy thành một lượt mua để quảng cáo có "kết quả". Hệ quả: 100 số điện thoại không phải 100 đơn; nếu chỉ khoảng 10 người mua thật mà dataset ghi 100 lượt mua thì dataset sai, hệ thống đi tìm sai đối tượng và quảng cáo "rớt tụt" (con số 99/100 người mắc lỗi này và ~10 đơn/100 SĐT là ví dụ của giảng viên, không kiểm chứng).
- Ví dụ kể lại: một học viên đẩy "để lại SĐT = mua", kết quả tụt; sửa lại và đợi khoảng một tháng thì ổn hơn nhiều ([bài 21](../../sources/super-ads-v2/notes/bai-21-nguyen-tac-de-hieu-qua-voi-nganh-nay.md)).
- Mỗi page gắn với một dataset; chạy quảng cáo lượt mua thì dùng luôn dataset đó, nên dữ liệu sai rất khó "gột" (đổi dataset khó). Vì vậy phải đúng ngay từ đầu.
- Với e-commerce là trường hợp khác: tạo đơn khi xin được SĐT, đến khi đơn ở trạng thái đã xác nhận mới chuyển thành lượt mua.

### 3. Hai nguyên tắc để hiệu quả

1. **Upload dữ liệu mua hàng thật** từ data table lên dataset, qua cổng Messenger hoặc cổng website. Quy trình: quảng cáo → Mess/chuyển đổi → lưu data → **chốt đơn** → cập nhật ngược lên dataset theo thời gian thực. Khách chưa chốt thì dùng remarketing/retargeting (xem [ads-funnel-remarketing-retargeting](./ads-funnel-remarketing-retargeting.md)). Cách đẩy dữ liệu (file sheet, chuyển trạng thái để đẩy) tương tự việc xử lý khách cũ: xem [day-du-lieu-cu-len-dataset](../dataset-capi/day-du-lieu-cu-len-dataset.md). Nhân viên bán hàng/cơ sở phải cập nhật ngay khi chốt; giảng viên cho rằng chỉ số lên Trình quản lý quảng cáo sau khoảng 10–15 phút.
2. **Dữ liệu lên dataset phải đúng 100%.** Chỉ khách thực sự mua mới là Purchase; khách để lại SĐT là khách hàng tiềm năng (dùng sự kiện đăng ký/hoàn tất đăng ký chứ không dùng Purchase). Hiệu quả quảng cáo phụ thuộc dataset nhận đúng đối tượng.

### 4. Mẹo 1: đặt cọc nhỏ rồi gửi bill vào tin nhắn ([bài 22](../../sources/super-ads-v2/notes/bai-22-tut-ap-dung-rieng-cho-nganh-co-thoi-gian-chot-khach-lau.md))

- Khi chốt đơn, tạo thêm một ưu đãi mà khách chỉ cần thanh toán tối thiểu khoảng 10.000 ₫ để giữ (ví dụ ưu đãi trị giá khoảng 500.000 ₫). Số tiền nhỏ nên khách dễ đồng ý.
- Khách chuyển khoản xong gửi ảnh bill vào tin nhắn page. Giảng viên mô tả Messenger hiện hộp xác nhận giao dịch và đó là hành vi giúp Facebook hình dung một lượt mua; hành vi này xảy ra trong khoảng nửa giờ thay vì vài ngày chờ khách đến cơ sở, nên đẩy lượt mua có giá trị (đúng số đã thanh toán) lên dataset ngay.
- Lợi ích theo giảng viên: dataset học nhanh hơn, chỉ số hiện nhanh hơn; chạy ads theo **số lượt mua** chứ không theo ROAS/doanh thu. Điều kiện bắt buộc là phải educate khách về việc đặt cọc và gửi bill. Giảng viên đánh giá đây là cách hay nhất vì ảnh hưởng trực tiếp giai đoạn đầu chạy quảng cáo.
- Buổi Zoom 2024 trong khoá trước cũng nhắc cùng ý: đẩy sự kiện hoàn tất đăng ký khi khách để thông tin, khi chốt cố cho cọc 10.000–50.000 ₫ rồi mới đẩy mua hàng ([Super Ads v1 bài 20](../../sources/super-ads-v1/notes/bai-20-record-zoom-remarketing-retargeting-2024.md)); đây là phần kể lại, nội dung chi tiết nằm ở bài 22.

### 5. Mẹo 2: khách đến cơ sở – ghi nhận từng lần

- Với khách đến trực tiếp nhiều buổi (buổi 1, 2, 3…), mỗi lần đến phải kích hoạt lại hành vi mua trên Messenger và đẩy lên dataset theo từng lần; dataset gửi lại cho quảng cáo, cập nhật cả chiến dịch cũ.
- **Hệ thống hoàn chỉnh:** khi CRM có thay đổi (đơn/lịch khách đến), lấy số điện thoại khách, định danh Messenger của khách (PSID) và page tương ứng rồi đẩy lên dataset gắn với page. Lâu dài dataset học từ dữ liệu thực nên "rất khôn".
- **Không có hệ thống:** làm thủ công, độ chính xác khoảng 80% theo giảng viên. Nhân viên cơ sở yêu cầu khách quét mã QR (không để khách tự nhập vì ngại) → mở Messenger của page → bot hỏi số điện thoại và số tiền → nhân viên điền trên thiết bị của khách → dữ liệu tự đẩy lên dataset. Trong demo bằng công cụ chatbot Smax: một block hỏi SĐT + số tiền, thông báo xong, rồi gửi sự kiện `Purchase`, đơn vị VND, giá trị lấy từ số tiền vừa nhập; thêm một trigger từ khoá dự phòng khi quét QR không ra luồng.
- **Rủi ro:** lỗi chủ yếu do người nhập; sale nhập lại có thể gửi đúp sự kiện. Giảng viên cho rằng sai số này ít quan trọng vì vẫn từ khách đã nhắn page – xem lưu ý ở phần dưới vì Meta không tự bỏ trùng sự kiện chỉ-server.

### 6. So sánh và lời chốt

- Cách 1 (cọc) cho số liệu sớm và tác động tốt nhất giai đoạn đầu; cách 2 để tối ưu lại theo từng lần khách đến.
- Kinh nghiệm giảng viên kể: đã làm việc với 4–5 đơn vị ngành này, cách set quảng cáo giống nhau, cái quyết định là **dataset đúng**; sau khoảng một tháng dữ liệu chuẩn thì quảng cáo "đúng tệp" hơn nhiều. Lời kể này không có số liệu.
- Nên đẩy thêm cả dữ liệu mua hàng thực trong tin nhắn hoặc dữ liệu chốt từ chuyển đổi lên cùng dataset (một dataset dùng chung được cho Mess và chuyển đổi).

### 7. Đối chiếu tài liệu Meta (chuẩn)

- Tài liệu **Conversions API for Business Messaging**: tạo dataset qua page (page đã có dataset thì trả đúng dataset đó), gửi sự kiện với nguồn hành động nhắn tin, định danh người dùng bằng page và PSID. Hỗ trợ các sự kiện gồm Purchase, LeadSubmitted, QualifiedLead, InitiateCheckout… ([Meta — CAPI for Business Messaging](https://developers.facebook.com/documentation/ads-commerce/conversions-api/business-messaging)). Do đó số điện thoại để lại trong chat nên là sự kiện lead (hoặc lead đủ điều kiện khi sale xác nhận), Purchase chỉ khi mua thật – khớp nguyên tắc của giảng viên.
- Meta nói sự kiện nhắn tin chỉ nên đại diện hành động **trong luồng tin nhắn**; chuyển đổi xảy ra nơi khác phải gắn nguồn đúng. Giao dịch tại cơ sở là sự kiện offline với `physical_store`; thời gian sự kiện phải là lúc thực sự xảy ra và không quá 7 ngày trước lúc gửi ([Server event parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event), [Offline events](https://developers.facebook.com/documentation/ads-commerce/conversions-api/offline-events)).
- Dedup tự động chỉ giữa trình duyệt và máy chủ; hai sự kiện chỉ-server giống nhau đều được giữ ([Handling duplicate events](https://developers.facebook.com/documentation/ads-commerce/conversions-api/deduplicate-pixel-and-server-events)).
- Phân bổ mặc định 7 ngày sau click, 1 ngày sau xem ([Meta Help — attribution](https://www.facebook.com/business/help/460276478298895)).

## Các nguồn nói khác nhau / đã lỗi thời

- **"Facebook tự nhận diện lượt mua khi gửi bill"** (giảng viên, 2024): tài liệu Meta chỉ nhận sự kiện bạn gửi qua CAPI; không có mô tả việc Messenger tự suy ra Purchase từ ảnh bill hay hộp xác nhận. Hộp xác nhận hiển thị là có thật nhưng Purchase vào dataset là do bước gửi CAPI từ tool/bot ([INFERENCE] của người ghi chú). Không nên viết như thể Meta tự nhận.
- **Gửi lượt mua của khách đến cơ sở qua cổng nhắn tin:** cơ chế page–dataset–PSID khớp tài liệu, nhưng nguồn hành động nhắn tin không phản ánh đúng nơi xảy ra; Meta khuyến nghị nguồn phù hợp (`physical_store`) và khớp bằng thông tin khách đã băm. Đây là điểm lệch một phần, chưa rõ mức Meta xử lý hậu quả.
- **"Gửi đúp không quan trọng"** (giảng viên) vs Meta: gửi đúp chỉ-server **không** bị loại, Purchase bị đếm hai lần và giá trị sai; nên bỏ trùng ở phía tool (khoá theo PSID + ngày + lần).
- **Tra PSID từ số điện thoại:** PSID đến từ webhook khi khách nhắn page; không "tra ra từ số điện thoại", mà phải lưu ánh xạ SĐT ↔ PSID khi khách nhắn ([INFERENCE]).
- **Đặt cọc coi là Purchase:** Meta định nghĩa Purchase là mua hoặc hoàn tất thanh toán, không nói riêng về tiền cọc. Coi cọc là mua là quyết định của nhà quảng cáo; giá trị nên phản ánh số thực thu để tránh lệch ROAS ([INFERENCE]).
- **Đơn chốt muộn:** phân bổ mặc định 7 ngày; đơn chốt hoặc làm sau 7 ngày kể từ click sẽ không được quy cho quảng cáo (sự kiện vẫn vào dataset). Đẩy sớm giúp sự kiện nằm trong cửa sổ.
- **Giải pháp chính thức cho ngành chốt lâu:** Meta có Conversion Leads/tích hợp CRM tối ưu theo giai đoạn CRM (giai đoạn xảy ra trong 28 ngày, tỷ lệ chuyển khoảng 1–40%, upload ít nhất một lần/ngày) – dành cho luồng lead ads/form, không phải tin nhắn, giảng viên không nhắc.
- Các con số "30 phút", "~80% chính xác", "1 tháng", "4–5 bên", "10–15 phút" là kinh nghiệm/ví dụ của giảng viên, không kiểm chứng.
- Các bài 1–20 của Super Ads v2 phát cùng video với Super Ads v1 nên không phải nguồn độc lập; chỉ bài 21–22 là nội dung mới ([bảng bài trùng](../../sources/super-ads-v2/notes/00-bai-trung-voi-super-ads-v1.md)).

## Gợi ý góc viết blog

- "Vì sao quảng cáo spa/thẩm mỹ chạy mãi không ra khách thật: lỗi nằm ở dữ liệu" – người làm chủ ngành này, MOFU; cảnh báo về chuyện coi SĐT là đơn.
- "Đặt cọc nhỏ: mẹo rút ngắn vòng phản hồi cho quảng cáo ngành dịch vụ" – BOFU; trình bày ưu/nhược, nêu rõ phần chưa được Meta xác nhận và lưu ý trung thực về doanh thu.
- "Khách đến cơ sở nhiều lần: nên ghi nhận từng buổi thế nào" – BOFU, kỹ thuật; so sánh hệ thống CRM và quy trình QR thủ công, kèm cảnh báo trùng sự kiện.
- "Quảng cáo ngành chốt lâu: đặt đúng sự kiện lead, qualified lead và purchase" – MOFU; có thể liên hệ giải pháp chính thức của Meta cho luồng form.

## Liên quan

- [Ads Funnel, Remarketing và Retargeting](./ads-funnel-remarketing-retargeting.md)
- [Funnel Ads theo giai đoạn](./funnel-ads-theo-giai-doan.md)
- [Dataset và CAPI cơ bản](../dataset-capi/dataset-va-capi-co-ban.md)
- [Đẩy dữ liệu cũ lên dataset](../dataset-capi/day-du-lieu-cu-len-dataset.md)
- [Sự kiện Messenger](../dataset-capi/su-kien-messenger.md)

## Nguồn

| Note | Vai trò |
|---|---|
| [Super Ads v2 — Bài 21: Nguyên tắc để hiệu quả với ngành này](../../sources/super-ads-v2/notes/bai-21-nguyen-tac-de-hieu-qua-voi-nganh-nay.md) | gốc |
| [Super Ads v2 — Bài 22: TUT cho ngành chốt khách lâu](../../sources/super-ads-v2/notes/bai-22-tut-ap-dung-rieng-cho-nganh-co-thoi-gian-chot-khach-lau.md) | gốc |
| [Super Ads v2 — Bài trùng với Super Ads v1](../../sources/super-ads-v2/notes/00-bai-trung-voi-super-ads-v1.md) | bản trùng của Super Ads v1 (bài 1–20) |
