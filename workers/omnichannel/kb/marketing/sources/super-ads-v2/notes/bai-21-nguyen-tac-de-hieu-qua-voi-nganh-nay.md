# Bài 21 — Super Ads v2: Nguyên tắc để hiệu quả với ngành này

> Nguồn: `videos/Bài 21 Super Ads v2 – Nguyên tắc để hiệu quả với ngành này.mp4` (12:28). Transcript: `transcripts/bai-21.md`. Ảnh màn hình: `frames/bai-21/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **Meta** (Conversions API, Business Messaging, Attribution, Conversion Leads), **lấy tài liệu Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan (Super Ads v1): [Bài 2 — Remarketing/Retargeting](../../super-ads-v1/notes/bai-02-remarketing-va-retargeting-trong-ads-funnel.md); [Bài 12 — Lưu ý upload data cũ qua business_messaging](../../super-ads-v1/notes/bai-12-luu-y-khi-upload-data-cu-len-dataset-qua-cong-business-messaging.md); [Bài 13 — Đẩy data cũ trong mess lên dataset](../../super-ads-v1/notes/bai-13-huong-dan-cach-day-data-cu-trong-mess-len-dataset-qua-cong-business-messaging.md); [Bài 14 — Phần mềm không đồng bộ](../../super-ads-v1/notes/bai-14-xu-ly-cac-truong-hop-dung-phan-mem-khong-dong-bo.md). Bài tiếp: Bài 22 (TUT cho ngành chốt khách lâu).

## 1. Tóm tắt

- Super Ads v2 hướng tới ngành **thời gian chốt khách kéo dài**: spa, thẩm mỹ, nha khoa/răng hàm mặt, dịch vụ cưới… [00:02–01:03], [12:03–12:14].
- Luồng thường gặp: Ads → **Mess** (xin SĐT, **nhập tay**) hoặc **chuyển đổi/form** (SĐT tự động về sheet) → **Sheet / Data table** → **sale làm việc** → **chốt** [01:03–02:27].
- Sai lầm phổ biến (theo giảng viên "100 người thì ~99 người"): đứt gãy đồng bộ ở bước nhập tay, nên **đẩy "lượt mua hàng" ngay khi khách để lại SĐT** → dataset sai (100 SĐT ≠ 100 đơn, thực tế ~10 đơn) → quảng cáo tìm sai đối tượng, "rớt tụt" [02:27–05:03], [10:30–10:57].
- Nguyên tắc 1: **upload dữ liệu mua hàng thật** (đơn đã chốt trong Data table) lên dataset, qua **cổng Mess** hoặc **cổng Web** [05:06–07:02].
- Nguyên tắc 2: **dữ liệu upload lên dataset phải đúng 100%** — chỉ khách mua mới đẩy Purchase; khách để lại SĐT để là **khách hàng tiềm năng** [09:19–10:30].
- Quy trình chuẩn: Ads → Mess/CĐ → Data table → **Chốt đơn → cập nhật ngược lên Dataset realtime** (sale/nhân viên cơ sở phải cập nhật ngay; chỉ số hiện trong Trình quản lý quảng cáo sau ~10–15 phút) [07:02–09:15].
- ⚠ Đối chiếu Meta: Purchase chốt **tại cơ sở** không phải sự kiện trong luồng tin nhắn; chốt sau **7 ngày** kể từ click sẽ không được quy cho quảng cáo theo cài đặt phân bổ mặc định.

## 2. Sơ đồ (Lark, frame 001–011; chép nguyên văn nhãn)

### 2.1 Luồng sai thường gặp — "Thời gian chốt khách hàng kéo dài."

```mermaid
flowchart LR
  Ads["Ads"] --> M["Mess"]
  Ads --> C["Cđ"]
  M -->|"pm chat page"| S1["Xin SĐT"]
  C --> S2["Xin SĐT"]
  S1 -->|"nhập tay"| T["Sheet / Data table"]
  S2 -->|"tự động về sheet"| T
  T -->|"Sale làm việc"| CH["Chốt"]
  S1 -.->|"đẩy ngay (gạch bỏ)"| L["Lượt mua hàng"]
  L -.-> Ads
```

Trên màn hình giảng viên **gạch chéo đỏ** ô "Lượt mua hàng" và mũi tên "nhập tay" → "Sheet / Data table" (frame 002–005).

### 2.2 Nguyên tắc và luồng chuẩn (frame 007–011)

```mermaid
flowchart LR
  H["Để hiệu quả được"] --> U["UPload dữ liệu mua hàng trong data table lên dataset"]
  U --> MM["Mess"]
  U --> W["Web"]
  H --> D["Dữ liệu upload lên dataset phải đúng 100%"]
  A["Ads"] --> M2["Mess"]
  A --> C2["Cđ"]
  M2 --> DT["Data table"]
  C2 --> DT
  DT --> CD["Chốt đơn"]
  CD -->|"Realtime"| DS["Dataset"]
  DS --> A
  P["Page"] --> DS2["Dataset"]
  DS2 --> E1["Hoàn tất đăng ký"]
  DS2 --> E2["Mua hàng"]
```

## 3. Ngành và luồng thường gặp [00:02–02:27] (frame 001)

- Ngành: spa, thẩm mỹ, nha khoa, dịch vụ ảnh cưới — đều "thời gian kéo dài" [00:23–01:03].
- Quảng cáo dẫn về **Mess** hoặc **chuyển đổi** [01:03–01:16]. Mess: dùng phần mềm chat (Pancake, Botcake… ⚠ "ban kết", "cái shop") để **xin số điện thoại**, rồi **nhập tay**; chuyển đổi/form: SĐT **tự động về sheet** [01:16–02:06].
- Sheet / Data table lưu thông tin khách → **sale làm việc** hoặc đẩy về cơ sở làm dịch vụ → **chốt** [02:06–02:27].

## 4. Vì sao đẩy "lượt mua" theo SĐT là sai [02:27–05:47] (frame 002–005)

- Theo giảng viên: dữ liệu **đứt gãy** ở bước nhập tay; ngành dịch vụ thẩm mỹ phần lớn chạy **ads mess**, chuyển đổi ít [02:27–02:49].
- Giải pháp tạm thời hay gặp: khách để lại SĐT trên page → **đẩy thành một lượt mua hàng** để quảng cáo hiển thị kết quả; chấp nhận sai số [02:54–03:16].
- Nhưng 100 SĐT ≠ 100 đơn; nếu tỉ lệ chốt 100% thì được, thực tế không như vậy [03:16–03:27]. Ví dụ: đẩy 100 lượt mua nhưng chỉ ~10 người mua thật → **dataset sai**, về lâu dài tìm sai đối tượng [04:14–04:52].
- Cách đúng: đẩy dữ liệu **từ phần mua hàng thật** lên dataset, không đẩy việc xin SĐT [05:06–05:22].
- Ngành **e-com** (trường hợp khác): xin được SĐT thì tạo đơn; khi đơn chuyển trạng thái **đã xác nhận** mới chuyển thành lượt mua — áp dụng cho phần mềm đồng bộ [05:27–05:50].

## 5. Nguyên tắc 1 — Upload dữ liệu mua hàng từ Data table [05:57–09:15] (frame 004–007)

- Data table = Google Sheet hoặc phần mềm lưu data; đẩy dữ liệu mua hàng qua **2 cổng: Mess** hoặc **Web (chuyển đổi)** — đã hướng dẫn ở Super Ads v1, nguyên tắc v1 và v2 tương tự; v2 thêm "mưu" để tối đa hiệu quả [06:05–07:02].
- Quy trình chuẩn: Ads → chuyển đổi/Mess → lưu data (Data table) → **chốt đơn** → đẩy **Mua hàng** lên **Dataset** → dataset phản hồi lại quảng cáo; không chốt được thì dùng **remarketing/retargeting** [07:02–07:55].
- Cách đẩy: xem lại **bài 12, 13** (đẩy bằng file sheet; khách chốt thì **chuyển trạng thái** để đẩy lên — giống cách xử lý khách hàng cũ) [07:55–08:34].
- Realtime: Ads → Mess realtime; xin SĐT cập nhật vào Data table realtime; **khâu chốt**: nhân viên cơ sở/sale **phải cập nhật ngược lên Dataset ngay**; sau ~**10–15 phút** chỉ số hiện trên Trình quản lý quảng cáo (theo giảng viên) [08:34–09:15].

## 6. Nguyên tắc 2 — Dữ liệu lên dataset phải đúng 100% [09:19–12:03] (frame 007–011)

- Ngành chốt lâu thường **ưu tiên quảng cáo Mess** [09:32–09:42].
- **Mỗi page liên kết với một dataset**; chạy quảng cáo lượt mua thì page đã liên kết dataset sẽ **dùng luôn dataset đó**, không phải chọn lại → đẩy sai thì **thay dataset rất khó**, dữ liệu sai "khó mất đi" [09:47–10:15].
- Chỉ khách **mua hàng** mới upload Purchase; khách để lại SĐT có thể để là **khách hàng tiềm năng** [10:15–10:30].
- Ví dụ thực tế (theo giảng viên): một học viên STTTv4 đẩy "để lại SĐT trong tin nhắn = lượt mua" → quảng cáo "rớt tụt"; sửa lại trong ~1 tháng thì kết quả ổn hơn nhiều [10:30–10:57].
- Hiệu quả quảng cáo phụ thuộc dataset **đúng đối tượng**; dataset có nhiều sự kiện (**Hoàn tất đăng ký**, **Mua hàng**…); sự kiện **mua hàng** phải chuẩn 100% [10:57–11:46].
- Dataset của Mess và chuyển đổi **có thể dùng chung một cái** (như phần trước); bài sau là TUT/mẹo cho ngành chốt lâu (spa, thẩm mỹ, răng hàm mặt, dịch vụ cưới…) [11:46–12:14].

## 7. Đối chiếu tài liệu chính thức Meta (chuẩn)

| Điểm trong bài | Tài liệu chính thức Meta | Kết luận |
|---|---|---|
| Không đẩy SĐT thành Purchase; SĐT là khách hàng tiềm năng | CAPI for Business Messaging hỗ trợ các sự kiện: **Purchase, LeadSubmitted, QualifiedLead**, InitiateCheckout, AddToCart, ViewContent, OrderCreated/Shipped/Delivered/Canceled/Returned… | **Khớp**: SĐT trong tin nhắn nên gửi **LeadSubmitted** (hoặc QualifiedLead khi sale đánh giá), Purchase chỉ khi mua thật |
| Mỗi page liên kết một dataset; quảng cáo dùng luôn dataset đó | Business Messaging: tạo dataset bằng `POST /{PAGE_ID}/dataset`, **nếu page đã có `dataset_id` thì trả về id đó** | **Khớp** |
| Khách chốt tại cơ sở → đẩy Purchase qua cổng Mess | Meta: "messaging events should only represent customer interactions that occur in the messaging thread, not conversions that occur on other channels"; chọn `action_source` tương ứng | ⚠ **Lệch một phần**: đơn chốt tại cơ sở/qua điện thoại nên gửi với `action_source` phù hợp (vd `physical_store`/`phone_call`/`system_generated`), không gắn là sự kiện trong thread tin nhắn [INFERENCE: cách gửi cụ thể tuỳ tool] |
| Cập nhật Purchase khi chốt, sau 10–15 phút hiện trên Trình quản lý | Attribution: mặc định **7-day click hoặc 1-day view**; click-through chỉ tính sự kiện xảy ra **trong 1 hoặc 7 ngày** sau click | ⚠ **Bổ sung quan trọng**: ngành chốt lâu, đơn chốt **sau 7 ngày** kể từ click sẽ **không được quy** cho quảng cáo (dù sự kiện vẫn vào dataset); thời gian 10–15 phút là nhận định của giảng viên |
| Ngành chốt lâu, tối ưu theo đơn thật | Meta **Conversion Leads / CRM integration**: tối ưu theo giai đoạn CRM; điều kiện: giai đoạn tối ưu xảy ra **trong 28 ngày** từ khi có lead, tỉ lệ chuyển ~**1%–40%**, upload dữ liệu **ít nhất 1 lần/ngày**, dùng lead ads (Instant Forms/Website Forms) | **Bổ sung**: giải pháp chính thức của Meta cho ngành chốt lâu (cho luồng form), giảng viên không nhắc |

Nguồn: [Meta — Conversions API for Business Messaging](https://developers.facebook.com/documentation/ads-commerce/conversions-api/business-messaging); [Meta Help — About attribution models and settings](https://www.facebook.com/business/help/460276478298895); [Meta Help — Differences between conversion optimizations](https://www.facebook.com/business/help/785425122495194); [Meta — Conversion Leads Integration FAQ](https://developers.facebook.com/documentation/ads-commerce/conversions-api/conversion-leads-integration/faq); [Meta — Server event parameters (action_source)](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event).

## 8. Nội dung xác nhận hoặc bổ sung từ màn hình

- Toàn bộ sơ đồ Lark (luồng sai bị gạch đỏ, 2 nguyên tắc, luồng chuẩn có "Realtime", Page → Dataset → Hoàn tất đăng ký / Mua hàng) chỉ có trên màn hình.
- Không có thông tin nhạy cảm trên màn hình (chỉ sơ đồ).
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 9. Điểm đã xác minh / cần xem lại

- "Super SV2"/"super app V1 và V2" = Super Ads v1/v2; "mét"/"tháng mét" = Mess; "Cd"/"tuyển đổi/truyền đổi" = chuyển đổi; "ship" = sheet; "data xét"/"đa xét" = dataset; "Adnet" = ads mess; "Tết"/"pet" = page; "học loạt" = upload; "áp từa"/"rớt tù" = rớt tụt; "cô phân mình" ⚠ = chuyển đổi/mua hàng; "nhà khoa" = nha khoa; "ra hàm mặt" = răng hàm mặt.
- ⚠ [01:32–01:45] tên phần mềm chat ("ban kết", "cái shop") nghe không rõ.
- Số liệu "99/100 người", "~10 đơn/100 SĐT", "10–15 phút" là ví dụ/kinh nghiệm của giảng viên, không kiểm chứng.
