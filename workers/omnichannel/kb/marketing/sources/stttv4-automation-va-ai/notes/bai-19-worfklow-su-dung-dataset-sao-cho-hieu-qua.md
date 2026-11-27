# Bài 06 — Super Ads: Workflow sử dụng dataset sao cho hiệu quả

> STTTv4 bài 19 dùng **cùng video** với Super Ads v1 Bài 6 (mã video Bunny `3a374869-6a8b-49d6-ae7e-fec3c5388b92`). Nội dung dưới đây chép từ [ghi chú Super Ads](../../super-ads-v1/notes/bai-06-worfklow-su-dung-dataset-sao-cho-hieu-qua.md); timestamp giữ nguyên.

> Nguồn: `Bài 6 Super Ads – Worfklow Sử dụng dataset sao cho hiệu quả.mp4` (13:15). Transcript: `transcripts/bai-19.md`. Ảnh màn hình: `frames/bai-19/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Meta:** = đối chiếu tài liệu chính thức của Meta. Khi lời giảng/slide khác tài liệu Meta, **lấy Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.

## 1. Tóm tắt

- Workflow "từ A đến Z" để dùng dataset hiệu quả: sự kiện mua hàng từ mọi kênh bán đẩy lên các **dataset con**, các dataset con **cập nhật chéo** cho nhau và cùng **quy về một dataset tổng**; dataset tổng dùng để chạy quảng cáo cho **fanpage mới** [00:03–03:37].
- Vì sao không gộp thẳng vào một dataset: doanh nghiệp **chia team chạy độc lập**, mỗi team một dataset riêng, không chịu dùng chung [06:06–07:31].
- Doanh nghiệp tự làm chủ hết thì **dồn về một dataset chính** và tạo thêm **dataset backup ở các BM tách biệt** — BM chết thì dataset chết theo [07:31–08:51].
- **Nhiều sản phẩm có dùng chung một dataset không?** Có — khi và chỉ khi các sản phẩm **cùng đối tượng, cùng phân khúc khách hàng (giá)**; chỉ tách dataset khi sản phẩm và phân khúc hoàn toàn không liên quan [08:52–12:45].

## 2. Sơ đồ "Sử dụng dataset sao cho hiệu quả" (frame 001–005, 010, 013)

```mermaid
flowchart LR
  ADS["Ads"] --> G1["Fanpage Fb<br/>TikTok Shop<br/>Shopee"]
  ADS --> G2["Fb cá nhân<br/>Zalo cá nhân<br/>Email / SMS"]
  ADS --> G3["Store Offline<br/>Đại lý / CTV Offline<br/>Đại lý / CTV Online"]
  G1 --> D1[("Dataset 1")]
  G1 --> D2[("Dataset 2")]
  G1 --> DN[("Dataset n")]
  G2 --> D3[("Dataset 3")]
  G3 --> D4[("Dataset 4")]
  D1 & D2 & DN & D3 & D4 --> TONG[("Dataset tổng<br/>(quy về một mối)")]
  TONG -.->|"cập nhật chéo (nét đứt đỏ)"| D1 & D2 & DN & D3 & D4
  OLD1[("Data cũ<br/>(google sheet)")] --> TONG
  OLD2[("Data cũ<br/>(QLBH)")] --> TONG
  TONG --> FP["Fanpage Fb mới"]
  TONG -- "Ads chuyển đổi hoặc tin nhắn" --> ADS
```

Ghi chú: trên bảng, cột các dataset con được tô vàng; các mũi tên nét đứt đỏ biểu diễn việc dataset con cập nhật chéo cho nhau; đường nét đứt xám chạy từ Ads lên "Fanpage Fb mới". "QLBH" = phần mềm quản lý bán hàng.

## 3. Nguồn sự kiện: các kênh kinh doanh [00:29–01:41]

| Nhóm kênh | Kênh | Lời giảng |
|---|---|---|
| Online | Fanpage Fb, TikTok Shop, Shopee | Kênh hay dùng để kinh doanh; quy chung là kênh online, tiếp cận bằng chạy quảng cáo [00:33–00:52] |
| Cá nhân | Fb cá nhân, Zalo cá nhân, Email / SMS | Kênh cá nhân; email, SMS cũng quy vào nhóm này [00:52–01:00] |
| Offline / đại lý | Store Offline, Đại lý / CTV Offline, Đại lý / CTV Online | Cửa hàng, đại lý, cộng tác viên offline và online [01:12–01:24] |

- Từ các nguồn này đều đẩy được **sự kiện (event) mua hàng** của khách lên các dataset: dataset 1, 2, … n [01:24–01:46].

## 4. Dataset con, cập nhật chéo và dataset tổng [01:46–05:16]

- Mọi dataset con đều có thể **cập nhật về một dataset tổng** [01:46–01:55].
- Các dataset con **cập nhật chéo cho nhau**: dataset 1 cập nhật cho 2, n, 3, 4; dataset 2 cập nhật cho 1, n, 3, 4… đều làm được. Dữ liệu mua hàng của cụm kênh cá nhân hay cụm cộng tác viên đều cập nhật được sang các cụm khác [01:55–02:41].
- Mọi sự kiện trong các dataset con đều nằm trên dataset tổng — **"quy về một mối"** [02:41–03:05].
- **Data cũ** lưu trên Google Sheet hoặc phần mềm quản lý bán hàng: upload được như đã nói ở bài trước (Bài 05) [03:05–03:25].
- **Dataset tổng dùng cho fanpage mới** bằng cách chạy quảng cáo; cơ chế dataset tổng và các cụm dataset con bổ trợ cho quảng cáo sẽ hướng dẫn ở video sau [03:25–04:22].
- Đồng bộ như vậy **làm được nhưng khó**; cách làm sẽ hướng dẫn ở phần **Automation no code**. Giảng viên làm từ **2021–2022** khi còn cơ chế pixel (học viên STV3 biết); nay chuyển sang dataset, đẩy bằng automation [04:22–05:12].

**Meta (chuẩn):**
- Dữ liệu từ kênh offline (cửa hàng, đại lý) và kênh nhắn tin vào dataset bằng **Conversions API**; sự kiện gắn với **dataset ID** và được xử lý như sự kiện từ Pixel. Nguồn: [Meta — Conversions API](https://developers.facebook.com/documentation/ads-commerce/conversions-api).
- Dữ liệu "Data cũ" chỉ gửi được thành sự kiện nếu **`event_time` không quá 7 ngày** (xem Bài 05, mục 5). Nguồn: [Meta — Server event parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event).
- Tài liệu Meta đã đọc **không mô tả tính năng "dataset tổng" hay "cập nhật chéo" giữa các dataset**. Cập nhật chéo/quy về một mối như giảng viên nói thực chất là **gửi cùng một sự kiện tới nhiều dataset** bằng automation của mình, không phải cơ chế có sẵn của Meta.
- Mỗi dataset do **doanh nghiệp sở hữu**; tạo dataset cần quản trị viên doanh nghiệp chấp nhận **Meta Business Tools Terms**. Nguồn: [Meta — Datasets](https://developers.facebook.com/documentation/ads-commerce/ads-ai-connectors/ads-cli/datasets-and-catalogs); [Meta — Conversions API for Business Messaging (Set up Dataset)](https://developers.facebook.com/documentation/ads-commerce/conversions-api/business-messaging).

## 5. Vì sao phải dựng nhiều dataset con [05:16–07:31]

- Về bản chất, **mọi nguồn đều upload được lên một dataset duy nhất** (giảng viên vẽ lại: các nhóm kênh → một Dataset, frame 007, 009) [05:20–06:03].
- Mô hình nhiều dataset con là cho **từng trường hợp**: nếu bạn tự quản lý hết thì đồng bộ về một chỗ được [06:06–06:27].
- Nhưng khi doanh nghiệp **phân mảnh**, các **team chạy độc lập**, mỗi team dùng **một dataset riêng**, thì chưa chắc họ đồng ý cho cập nhật dataset chéo; gắn chung một dataset gần như không thể vì họ ngại chia sẻ. Khi đó giảng viên **"setup ngầm"** để dồn về một dataset tổng — dành cho doanh nghiệp có cách vận hành đặc thù [06:27–07:27].
- **Meta:** chỉ được gửi lên Meta dữ liệu mà doanh nghiệp **có quyền chia sẻ**; tài liệu Conversions API cho nhắn tin nêu rõ partner gửi dữ liệu của khách hàng doanh nghiệp "for which they have permissions". Việc dồn ngầm dữ liệu của các team/đơn vị khác vào dataset của mình cần được các bên đồng ý theo **Meta Business Tools Terms**. Nguồn: [Meta — Conversions API for Business Messaging](https://developers.facebook.com/documentation/ads-commerce/conversions-api/business-messaging); [Meta — Datasets (Business Tools Terms)](https://developers.facebook.com/documentation/ads-commerce/ads-ai-connectors/ads-cli/datasets-and-catalogs).

## 6. Dataset backup ở các BM tách biệt [07:31–08:51] (frame 011)

```mermaid
flowchart LR
  ADS["Ads"] --> G["Các nhóm kênh<br/>(online / cá nhân / offline)"]
  G --> DB1[("Dataset backup")] --> BM3["BM 3"]
  G --> DM[("Dataset")] --> BM1["BM 1"]
  G --> DB2[("Dataset backup")] --> BM2["BM 2"]
```

- Doanh nghiệp làm chủ hết: dồn hết về **một dataset chính** [07:27–07:31].
- Đồng thời **backup** thêm các dataset phụ nằm ở **các BM khác nhau**; nếu dataset chính gặp vấn đề thì còn bản backup có đủ dữ liệu [07:31–08:10].
- **Các BM phải tách biệt nhau**, vì **BM chết thì dataset cũng mất theo** (theo giảng viên) [08:10–08:51].
- **Meta:** dataset là tài sản thuộc doanh nghiệp (Business Manager) sở hữu. Tài liệu đã đọc không mô tả điều gì xảy ra với dataset khi BM bị vô hiệu hoá; nhận định "BM chết thì dataset mất" là kinh nghiệm của giảng viên.

## 7. Nhiều sản phẩm có dùng chung một dataset? [08:52–12:45] (frame 012)

```mermaid
flowchart LR
  DT["Đối tượng khách hàng,<br/>phân khúc khách hàng (giá)"] --> P1["Sản phẩm 1"] & P2["Sản phẩm 2"] & PN["Sản phẩm n"]
  P1 & P2 & PN --> WM["Website/Messs"] --> DS[("Dataset")]
  DS --> DT
```

- Doanh nghiệp nào cũng chạy nhiều sản phẩm [09:03–09:21].
- **Có dùng chung một dataset — khi và chỉ khi** các sản phẩm **cùng đối tượng khách hàng, cùng phân khúc khách hàng**; phân khúc ở đây là **giá**, đối tượng là nam/nữ, tuổi, giới tính… Khi đó cứ đẩy chung lên một dataset, **không cần tách nhỏ** [09:23–10:26].
- Mô hình chuẩn: các sản phẩm → website hoặc mess → đẩy lên dataset [10:27–10:54].
- Lý do: khi đẩy dữ liệu lên dataset, mỗi sự kiện gồm **(1) thông tin khách hàng** và **(2) giá trị đơn hàng**; cùng đối tượng, cùng tầng giá thì đẩy chung, không phải tạo mới [11:09–11:34].
- Ví dụ: đơn vị lớn chạy web có rất nhiều sản phẩm, phổ sản phẩm khác nhau nhưng nhắm một đối tượng xác định thì dùng **một dataset**: gắn **pixel** trên web và kết nối **Conversions API** để đẩy dữ liệu lên dataset là xong [11:38–11:59].
- **Chỉ tạo dataset mới** khi đối tượng khách hàng của các sản phẩm **khác nhau hoàn toàn**, sản phẩm và **phân khúc giá chẳng liên quan nhau** — tách riêng để đối tượng của dataset đỡ sai [12:11–12:33].
- Giảng viên phản bác lời khuyên trên mạng "mỗi sản phẩm một dataset" / "sản phẩm mới phải tạo dataset mới": phải hiểu cách đẩy dữ liệu và cách vận hành mới trả lời đúng được [10:18–10:27; 12:00–12:45].
- **Meta (chuẩn):**
  - Mỗi sự kiện gửi lên gồm **thông tin khách hàng** (email, số điện thoại… đã băm) để đối khớp với tài khoản Meta, và các tham số như **giá trị đơn hàng** — khớp với lời giảng. Meta chấm **Event Match Quality (EMQ)** theo mức hiệu quả đối khớp của thông tin khách hàng. Nguồn: [Meta — Conversions API Best Practices](https://developers.facebook.com/documentation/ads-commerce/conversions-api/best-practices).
  - Meta khuyến nghị dùng **Pixel cùng Conversions API** và gửi **cùng các sự kiện** qua cả hai (redundant setup), kèm khử trùng lặp — khớp ví dụ "gắn pixel + kết nối Conversions API" (xem Bài 04, mục 3.3). Nguồn: như trên.
  - Tài liệu Meta đã đọc **không có quy tắc "mỗi sản phẩm một dataset"**; tiêu chí "cùng đối tượng, cùng phân khúc giá thì dùng chung" là kinh nghiệm của giảng viên.

## 8. Lưu ý

- Bài chỉ để hiểu "trên đời có cách làm được như thế này"; thao tác đồng bộ hướng dẫn ở phần Automation no code [04:38–04:50].
- Video sau: dùng dataset chạy trên các tuyến đang chạy và dùng cho **test mới** (fanpage mới) [12:52–12:59].
- Theo giảng viên: phải có "hệ quy chiếu" rõ về dataset thì các bài sau mới dễ [04:10–04:22].

## 9. Nội dung xác nhận hoặc bổ sung từ màn hình

- Tiêu đề **"Sử dụng dataset sao cho hiệu quả"**, toàn bộ nhãn các kênh, dataset, "Fanpage Fb mới", "Data cũ (google sheet)", "Data cũ (QLBH)", "Ads chuyển đổi hoặc tin nhắn" (frame 005).
- Sơ đồ backup với BM 1, BM 2, BM 3 (frame 011) và sơ đồ "Đối tượng khách hàng, phân khúc khách hàng (giá)" (frame 012) — chữ trên bảng.
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 10. Điểm đã xác minh / cần xem lại

- "gục flow" [00:03] = workflow; "quy mối" = quy về một mối.
- "ZS" [00:56] ⚠ — theo màn hình là SMS (ô "Email / SMS").
- "Play Store Play" [01:12] = Store Offline (theo màn hình); "cộng thác viên" = cộng tác viên.
- "STV3" [04:56] = khoá STTV3 của giảng viên (xem Bài 03).
- "đâu cốt" [04:38] = no code.
- "Match" [10:46] = Mess (màn hình: "Website/Messs").
- "con dụng API" [11:57] = Conversions API.
- "con trẻ chính" [08:01] ⚠ — có thể là "con chính" (dataset chính).
- [01:00–01:12] transcript nhiễu (nói về việc sắp xếp bảng cho đẹp), không có nội dung kiến thức.
