# Bài 03 — Super Ads: Remarketing kết hợp Retargeting, sử dụng Ads Funnel trong thực tế

> STTTv4 bài 45 dùng **cùng video** với Super Ads v1 Bài 3 (mã video Bunny `e212d53f-90ab-4604-88c3-e63966140017`). Nội dung dưới đây chép từ [ghi chú Super Ads](../../super-ads-v1/notes/bai-03-remarketing-ket-hop-voi-retargeting-su-dung-ads-funnel-trong-thuc-te.md); timestamp giữ nguyên.

> Nguồn: `Bài 3 Super Ads – Remarketing kết hợp với Retargeting sử dụng Ads Funnel trong thực tế.mp4` (21:51). Transcript: `transcripts/bai-45.md`. Ảnh màn hình: `frames/bai-45/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Meta:** = đối chiếu tài liệu chính thức của Meta. Khi lời giảng/slide khác tài liệu Meta, **lấy Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.

## 1. Tóm tắt

- Bài tổng hợp toàn bộ cách kết hợp **remarketing + retargeting + Ads Funnel + dataset** thành một bảng/sơ đồ tổng quan để "nhìn vào là làm luôn"; học viên sẽ nhận file PDF của bảng này [00:03–01:19].
- Bài thuần về **mindset**, không hướng dẫn thao tác chạy quảng cáo (phần đó học viên STTTv4 đã biết) [00:40–01:12].
- Luồng chính: Ads (mess / chuyển đổi) → khách hàng tiềm năng xem content → **không để lại liên hệ → retargeting**; **để lại liên hệ nhưng không mua → remarketing**; **mua → đẩy lên dataset** [01:19–03:50].
- Retargeting: xác định khách đang **drop ở giai đoạn nào** của phễu, lấy nội dung phù hợp giai đoạn đó, làm nội dung trả lời vấn đề khiến khách drop, rồi chạy quảng cáo vào tệp đối tượng [07:16–09:58].
- 2 phương pháp: **PP1 đi thuận chiều** (đẩy khách lên trên 1 tầng rồi cho chạy xuống) và **PP2 đi cùng chiều** (chạy nội dung đúng tầng khách đang đứng). Giảng viên hay dùng PP1 vì tỷ lệ chuyển đổi cao hơn nhiều [11:13–13:41].
- Ví dụ thực tế: thư viện quảng cáo của 2 doanh nghiệp của giảng viên (**Epione**, **SiliconZ**), nhiều quảng cáo chạy liên tục từ 2023 đến nay [14:45–19:31].

## 2. Sơ đồ tổng quan: Remarketing – Retargeting – Ads Funnel – Dataset 2024 (frame 007, 014, 018, 020)

```mermaid
flowchart LR
  Ads["Ads"] --> Mess["Mess"]
  Ads --> CD["Chuyển đổi"]
  Mess -- KHTN --> Content["Content"]
  CD -- KHTN --> Content
  Content --> TTLH["Thông tin liên hệ"] --> MH["Mua hàng"]
  Content --> KLH["Không để lại liên hệ"] --> RT["Retargeting"]
  TTLH --> KMH["Không mua hàng"] --> RM["Remarketing"]
  RM --> TN["Tin nhắn trên page<br/>nhưng chưa mua hàng"]
  TN -- "ads mess" --> CS["Đưa vào luồng chăm sóc<br/>tự động 24h"]
  TN -- "ads mess" --> TOOL["Sau 24h thì dùng tools bắn"] --> DIE["Branding mà dùng cách này<br/>dễ die page"]
  CS -- "không mua" --> RT
  RM --> CO["Có thông tin liên hệ<br/>của khách hàng (chưa mua)"]
  CO --> ZNS["ZNS / Call / Zalo cá nhân"]
  CO --> EM["Email"]
  EM --> ZNS
  ZNS -- "sync cá nhân" --> MH2["Mua hàng"]
  EM -- "sync web" --> MH2
  MH -- "mua hàng" --> DS[("Dataset")]
  MH2 --> DS
  CS -- "mua hàng" --> DS
  RT --> XD{"Xác định vấn đề<br/>của khách hàng"}
  F["Phễu TOFU/MOFU/BOFU"] -- "Check xem khách hàng<br/>đang drop ở giai đoạn nào" --> XD
  T["Bảng nội dung<br/>theo giai đoạn"] -- "lấy nội dung phù hợp<br/>theo các giai đoạn" --> XD
  XD --> ND["Làm nội dung trả lời<br/>các vấn đề drop"] --> Ads2["Ads"]
```

Ghi chú: "KHTN" = khách hàng tiềm năng (chữ trên bảng). Sơ đồ chép lại từ whiteboard; vị trí mũi tên "mua hàng" vào Dataset lấy theo frame 014, 018 và lời giảng [03:44–03:50].

## 3. Luồng chi tiết

### 3.1. Đầu vào [01:19–02:14]

- Đa số học viên chạy một hoặc cả hai dạng: **chạy mess** (quảng cáo tin nhắn) và **chạy chuyển đổi** [01:25–01:34].
- Người xem nội dung gọi đúng là **khách hàng tiềm năng**. Họ xem nội dung và **có để lại thông tin hay không** quyết định luồng tiếp theo [01:37–02:00].
- Không để lại thông tin → đưa vào luồng **retargeting** (nhắc lại định nghĩa ở Bài 02) [02:00–02:14].

### 3.2. Remarketing — khách để lại liên hệ nhưng chưa mua [02:14–06:00]

Giảng viên nhắc lại: remarketing là **brand/shop chủ động liên hệ lại** khách qua liên hệ khách để lại; **khách nhắn tin đến page rồi mình dùng quyền của page gửi lại cho khách cũng tính là remarketing** [02:36–03:03].

**Nhánh 1 — Tin nhắn trên page nhưng chưa mua hàng** [03:14–04:19]:
- Đưa vào **luồng chăm sóc tự động 24h**. Không mua → đẩy sang luồng **retargeting**; mua → đẩy lên **dataset** [03:16–03:50].
- **Sau 24h dùng tool bắn tin**: giảng viên **cảnh báo** cách này hay vi phạm chính sách Facebook, dẫn đến die page; **giảng viên không đề xuất** dùng. Trên bảng ghi: "Branding mà dùng cách này dễ die page" [03:52–04:19].
  - **Meta:** đúng với chính sách hiện hành. Ngoài cửa sổ nhắn tin tiêu chuẩn (thường 24 giờ; tới 7 ngày nếu khách nhắn lần đầu sau quảng cáo Click-to-Messenger), tin gắn message tag **không được chứa khuyến mãi**; gửi tiếp thị ngoài cửa sổ phải qua cơ chế riêng như Marketing Messages (khách đồng ý nhận). Dùng tool bắn tin hàng loạt ngoài các cơ chế này là vi phạm. Nguồn: [Meta — Send a message](https://developers.facebook.com/documentation/business-messaging/messenger-platform/send-messages). Chi tiết: Bài 02, mục 2.1.

**Nhánh 2 — Có thông tin liên hệ của khách hàng (chưa mua)** [04:19–06:00]:
- Có **email** → gửi email; có **số điện thoại** → gửi **ZNS**, **gọi điện (Call)** hoặc **kết bạn Zalo cá nhân** để làm việc, chốt khách [04:26–04:47].
- Chốt qua Zalo cá nhân thì **đồng bộ mua hàng lên dataset** qua "cơ chế đồng bộ cá nhân" ("sync cá nhân"); email thường dẫn khách về website, mua trên web thì website tự đồng bộ ("sync web") [04:47–05:26].
- Hướng dẫn đồng bộ dữ liệu từ hội thoại cá nhân lên dataset nằm ở phần cuối video "bài 40 hoặc bài 41" của khoá STTTv4 ⚠ (giảng viên không chắc số bài) [05:34–05:54].
- "Khi có một **dataset chuẩn** để chạy quảng cáo thì rất ngon" [05:54–06:00].
  - **Meta:** dữ liệu mua hàng ngoài website (cửa hàng, offline, qua nhắn tin) gửi về Meta bằng **Conversions API**, gắn với dataset ID và được xử lý như sự kiện từ Pixel. Nguồn: [Meta — Conversions API](https://developers.facebook.com/documentation/ads-commerce/conversions-api); [Meta — Offline events qua Conversions API](https://developers.facebook.com/documentation/ads-commerce/conversions-api/offline-events).
  - ZNS, Call, Zalo, email không thuộc Meta; chính sách Messenger không áp sang các kênh này.

### 3.3. Retargeting [06:02–07:16]

- Vào retargeting từ 2 chỗ: khách **không để lại liên hệ**, và khách trong luồng chăm sóc **không mua** [06:02–06:13].
- Mục đích: làm cho thông điệp của mình "đập vào mặt khách hàng một lần nữa" bằng quảng cáo [06:15–06:31].
- Theo giảng viên, **chỉ có 2 cách** tiếp cận lại người đã tiếp xúc quảng cáo nhưng chưa mua [06:32–07:10]:
  1. Chạy chuyển đổi → tạo đối tượng trong **pixel/dataset**.
  2. Chạy mess trên page → tạo đối tượng **tương tác với quảng cáo**.
  - **Meta:** ngoài 2 nguồn trên, Meta còn cho tạo tệp tiếp cận lại từ tương tác Trang, Instagram, **video**, **lead form**, Instant Experience, và **danh sách khách hàng** (email/số điện thoại). "Chỉ 2 cách" là phạm vi giảng viên dùng, không phải giới hạn nền tảng. Nguồn: [Meta — Engagement Custom Audiences](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/engagement-custom-audiences); [Meta — Customer File Custom Audiences](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/custom-audiences); [Meta — Video ads remarketing](https://developers.facebook.com/documentation/ads-commerce/marketing-api/guides/videoads).
  - Lưu ý của Bài 01: TOFU dùng tệp xem video ≥ 70 % (trên Meta chọn mốc 75 %), không dùng tệp "tương tác với bài viết/quảng cáo bất kỳ".

### 3.4. Retargeting theo giai đoạn drop của phễu [07:16–09:58]

1. **Check xem khách đang drop ở giai đoạn nào** (giai đoạn 1, 2, 3 của phễu). Ví dụ: khách chỉ xem quảng cáo trên Facebook, chưa vào landing, chưa để lại thông tin → đang ở giai đoạn 1 [07:23–07:56].
2. **Lấy nội dung phù hợp theo giai đoạn** từ bảng (mục 4) [07:56–09:33].
3. Xem khách gặp vấn đề gì, **làm nội dung trả lời các vấn đề drop** [09:33–09:42].
4. **Chạy quảng cáo** dùng chính nội dung đó vào **tệp đối tượng đã tạo** ở phần trên [09:42–09:58].

**Gộp 7 giai đoạn của bảng thành 3 tầng** (giảng viên tô màu trên bảng) [08:01–08:38]:

| Tầng | Giai đoạn trong bảng |
|---|---|
| 1 (TOFU) | Nhận thức (Awareness) + Quan tâm (Interest) |
| 2 (MOFU) | Cân nhắc (Consideration) + Ý định (Intent) |
| 3 (BOFU) | Đánh giá (Evaluation) + Mua hàng (Purchase) |
| Sau mua | Hậu mua hàng (Post-Purchase) — thiên về nghiệp vụ **CS** (chăm sóc khách hàng) hơn |

- Ví dụ tầng 1: nội dung tập trung giới thiệu thương hiệu/sản phẩm cho khách biết đến bạn, gần như kiểu branding — trả lời câu "sản phẩm này có thể cần cho tôi" [08:44–09:02].
- Giảng viên tự nhận mình không phải dân chuyên marketing nên một số thuật ngữ có thể không chuẩn với người làm marketing [09:02–09:18].

## 4. Bảng nội dung theo giai đoạn phễu tiếp thị (chép nguyên văn từ màn hình)

Nguồn: frame 020–024, 027, 030; chụp gốc tại [09:30], [11:12], [13:10].

| Giai đoạn Phễu Tiếp Thị | Mục tiêu | Key | Nội dung Phù hợp | Ví dụ |
|---|---|---|---|---|
| Nhận thức (Awareness) | - Tạo sự nhận biết về thương hiệu, sản phẩm/dịch vụ.<br>- Thu hút sự chú ý của khách hàng tiềm năng. | Tập trung vào việc giới thiệu thương hiệu và sản phẩm đến khách hàng tiềm năng chưa biết đến bạn. | - Bài viết giới thiệu thương hiệu.<br>- Video quảng cáo ngắn.<br>- Infographic.<br>- Quảng cáo trên mạng xã hội. | Video quảng cáo giới thiệu dòng sản phẩm mới với hình ảnh và thông điệp thu hút. |
| Quan tâm (Interest) | - Kích thích sự quan tâm và tò mò của khách hàng.<br>- Cung cấp thông tin giá trị để giữ chân khách hàng. | Cung cấp nội dung giá trị để giữ chân khách hàng và xây dựng sự quan tâm đến sản phẩm/dịch vụ. | - Bài viết blog chuyên sâu.<br>- Ebook miễn phí.<br>- Webinar hoặc hội thảo trực tuyến.<br>- Email marketing. | Ebook "10 bí quyết chăm sóc da mùa hè" được cung cấp miễn phí khi khách hàng đăng ký nhận tin. |
| Cân nhắc (Consideration) | - Thuyết phục khách hàng xem xét sản phẩm/dịch vụ như một giải pháp cho nhu cầu của họ.<br>- Tạo sự tin tưởng và uy tín. | Thuyết phục khách hàng rằng sản phẩm/dịch vụ của bạn là lựa chọn tốt nhất cho nhu cầu của họ. | - Case study và testimonial.<br>- So sánh sản phẩm.<br>- Video demo sản phẩm.<br>- Đánh giá từ chuyên gia. | Video demo sản phẩm kèm đánh giá từ chuyên gia, cho thấy hiệu quả sau khi sử dụng. |
| Ý định (Intent) | - Khuyến khích khách hàng thể hiện ý định mua hàng.<br>- Cung cấp động lực để họ tiến gần hơn đến quyết định mua sắm. | Khuyến khích khách hàng tiến gần hơn đến quyết định mua hàng bằng cách cung cấp ưu đãi và động lực. | - Ưu đãi đặc biệt.<br>- Dùng thử miễn phí hoặc mẫu thử.<br>- Email nhắc nhở giỏ hàng bị bỏ quên.<br>- Chương trình khách hàng thân thiết. | Gửi email với mã giảm giá 15% cho lần mua hàng đầu tiên hoặc cung cấp mẫu thử sản phẩm miễn phí khi khách hàng đăng ký. |
| Đánh giá (Evaluation) | - Giúp khách hàng đánh giá và quyết định cuối cùng về việc mua hàng.<br>- Giải quyết mọi mối quan tâm hoặc thắc mắc còn lại. | Giải đáp thắc mắc và loại bỏ rào cản để khách hàng tự tin mua hàng. | - Câu hỏi thường gặp (FAQ).<br>- Chính sách bảo hành và hoàn trả.<br>- Tư vấn trực tiếp.<br>- Bảo đảm chất lượng.<br>- Chứng nhận, giải thưởng đạt được. | Cung cấp trang FAQ chi tiết và hỗ trợ chat trực tuyến để khách hàng có thể đặt câu hỏi ngay lập tức. |
| Mua hàng (Purchase) | - Thúc đẩy khách hàng hoàn tất giao dịch mua hàng.<br>- Đảm bảo quá trình mua sắm diễn ra suôn sẻ và thuận tiện. | Đảm bảo quá trình mua sắm diễn ra thuận lợi và tạo ấn tượng tốt với khách hàng. | - Quy trình thanh toán đơn giản.<br>- Xác nhận đơn hàng và cảm ơn.<br>- Hỗ trợ sau bán hàng.<br>- Chương trình giới thiệu khách hàng mới. | Gửi email xác nhận đơn hàng kèm hướng dẫn sử dụng sản phẩm và lời cảm ơn chân thành đến khách hàng. |
| Hậu Mua hàng (Post-Purchase) | - Duy trì mối quan hệ với khách hàng.<br>- Khuyến khích mua hàng lặp lại và giới thiệu thương hiệu. | Duy trì mối quan hệ và khuyến khích mua hàng lặp lại thông qua chăm sóc khách hàng và ưu đãi đặc biệt. | - Khảo sát hài lòng khách hàng.<br>- Email chăm sóc khách hàng.<br>- Chương trình khách hàng thân thiết.<br>- Nội dung giáo dục bổ sung (hướng dẫn nâng cao, mẹo sử dụng). | Gửi email sau 1 tuần sử dụng sản phẩm, hỏi về trải nghiệm của khách hàng và cung cấp mã giảm giá cho lần mua tiếp theo. |

- Ô "Ví dụ" của Quan tâm: chữ "da" lấy từ frame 024 (các frame khác bị cắt).
- Bên dưới bảng này là bảng 3 loại khách hàng (tiềm năng / mục tiêu / mua hàng) — giống Bài 02, mục 4.

## 5. Hai phương pháp chạy chiều nghịch [10:05–13:41]

Trên whiteboard ghi: **"PP1: đi thuận chiều — PP2: đi cùng chiều"** (frame 032–036).

- Giảng viên tô tím các đường từ tầng mua hàng chạy ngược lên tầng giữa và tầng trên — đó là **chiều nghịch** của phễu [10:05–10:42].
- Ví dụ khách **drop ở giai đoạn mua hàng**: vấn đề có thể là quá trình mua sắm chưa thuận lợi → xem các nội dung phù hợp của tầng đó (quy trình thanh toán đơn giản, xác nhận, chương trình giới thiệu, coupon/voucher) để xác định vấn đề của khách [10:42–11:13].

| | PP2 — đi cùng chiều | PP1 — đi thuận chiều |
|---|---|---|
| Cách làm | Tạo đối tượng, chạy thẳng nội dung **của chính tầng khách đang drop** vào đối tượng đó [11:13–11:29] | Chạy **vượt lên 1 tầng** (khách drop ở tầng cuối → dùng nội dung tầng giữa: ưu đãi đặc biệt, so sánh sản phẩm, demo sản phẩm, đánh giá từ chuyên gia) rồi để khách **rót xuống** lại tầng dưới [11:30–12:01] |
| Lý do | — | Nội dung mỗi tầng đều hướng đến tầng bên dưới nên đẩy lên 1 tầng thì khách sẽ đi xuống lại [12:16–12:35] |
| Đánh giá của giảng viên | Cứ bắt khách mua đi mua lại thì khách thấy phiền, có thể report, dù nội dung đa dạng đến đâu [13:12–13:23] | Thực tế tỷ lệ chuyển đổi **tăng hơn rất nhiều**, vì giải quyết được nhiều vấn đề hơn; khách trải nghiệm đủ một vòng trên hệ thống rồi tự chủ động mua. **Giảng viên hay dùng cách này** [12:41–13:41] |

- Đây là cách kết hợp remarketing và phễu quảng cáo [13:41–13:49].
- Bài 02 gọi hai cách này là "hai trường phái" (ở lại tầng hiện tại / đẩy lên tầng trên).

## 6. Chạy đồng thời nhiều campaign [13:49–14:43]

- Có thể chạy **đồng thời** nhiều campaign remarketing cho **tất cả các tầng của phễu** [13:52–14:06].
- Khi đó khách vào page/xem quảng cáo sẽ thấy rất nhiều thông điệp, nội dung đa dạng. Theo giảng viên, việc này vừa góp phần **branding**, vừa là **Ads Funnel**, và liên quan nhiều đến **performance**; branding thì rộng hơn [14:06–14:43].

## 7. Ví dụ thực tế: doanh nghiệp của giảng viên (Thư viện quảng cáo Meta) [14:45–21:15]

- Hai doanh nghiệp của giảng viên: **Epione** (ghế công thái học, bàn nâng hạ) và **SiliconZ** (transcript ghi "FP1" ⚠ = Epione theo màn hình) [14:51–15:03]. Frame 046–048: SiliconZ ~42 kết quả, Epione ~130 kết quả trong Thư viện quảng cáo.
- Nhiều quảng cáo chạy liên tục: lâu nhất từ **26/07/2023** đến nay; một trang khác lâu nhất từ **tháng 10/2023** đến nay [15:25–15:53]. Màn hình: Epione "Khởi chạy Tháng 7 năm 2023" (frame 050), SiliconZ "Khởi chạy Tháng 10 năm 2023" (frame 053).
- Quảng cáo dẫn về bài viết trên web dạng **educate khách hàng**: thành phần, đặc điểm, sản phẩm giúp được gì (ví dụ bài "Lưới trên ghế văn phòng và ghế công thái học có gì đặc biệt?", frame 049) [15:54–16:23].
- Nội dung rất đa dạng, kể cả **trả lời các vấn đề khách đặt ra về sản phẩm**; nội dung đưa khách xuống tầng dưới; trong bài gắn sản phẩm, hình ảnh sản phẩm, luôn có nút liên hệ nhanh [16:23–18:36].
- Giảng viên nói nội dung remarketing/retargeting/Ads Funnel này đã dạy từ 2022 (khoá **STTV3**); có quảng cáo ngành bàn phím chạy từ 2019 đến 2023, nay đã đóng ngành hàng nên tắt [18:36–19:31].

**Có sợ bão hoà nội dung không?** Theo giảng viên: **không**, vì nội dung chỉ hướng đến tệp đối tượng nhất định — người chưa mua, đang quan tâm, đã từng vào hệ thống (page, quảng cáo, website) [19:32–19:58].

**Cơ chế "15 ngày cộng"** (giảng viên) [19:58–20:27]: quảng cáo đeo bám khách 15 ngày; không tương tác thì sau 15 ngày hết thấy; trong 15 ngày mà click xem bài thì reset, lại thấy thêm 15 ngày.
- **Meta:** tệp đối tượng tính theo **sự kiện và thời gian giữ chân của từng quy tắc**: chỉ khi khách thực hiện lại đúng sự kiện của quy tắc (ví dụ tương tác Trang/quảng cáo nếu tệp dùng sự kiện tương tác) thì mới được giữ trong tệp lâu hơn. Hết hạn thì khách rời tệp, không còn được chiến dịch dùng tệp đó nhắm tới. Nguồn: [Meta — Website Custom Audiences, FAQ](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/website-custom-audiences); [Meta — Engagement Custom Audiences](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/engagement-custom-audiences). Chi tiết: Bài 01, mục 5.

**Trường phái retargeting của giảng viên** [20:28–21:15]: cho khách thấy **nhiều nội dung khác nhau nhất có thể** để trả lời nhiều vấn đề nhất và đỡ nhàm chán, thay vì cho xem đi xem lại một nội dung. Giảng viên dùng tiếng lóng trong nghề (ám chỉ phủ quảng cáo dày đặc đến mức khách lên Facebook là thấy); học viên từng mua sản phẩm bên giảng viên sẽ thấy mức độ đeo bám "rất kinh khủng".

## 8. Lưu ý

- Không dùng tool bắn tin sau 24h: dễ vi phạm chính sách, die page (giảng viên + Meta, mục 3.2).
- Theo giảng viên: dataset chuẩn (đồng bộ cả mua hàng qua Zalo/web) là nền để chạy quảng cáo hiệu quả [05:54].
- Theo giảng viên: không chuyên marketing nên thuật ngữ có thể chưa chuẩn; cần hiểu ý để triển khai [09:02–09:18].
- Hậu mua hàng thiên về CS (chăm sóc khách hàng) hơn là quảng cáo [08:33–08:38].

## 9. Nội dung xác nhận hoặc bổ sung từ màn hình

- Toàn bộ sơ đồ tổng quan (mục 2) — chỉ có trên whiteboard; giảng viên chỉ nói một phần.
- Bảng 7 giai đoạn × 5 cột (mục 4) — chỉ có trên màn hình; giảng viên đọc vài ô.
- Chữ "PP1: đi thuận chiều / PP2: đi cùng chiều" (frame 032).
- Footer bảng: "STTTv4 - Noti Education by: noti.education | giapducthang.com" (frame 020).
- Tên doanh nghiệp và mốc khởi chạy quảng cáo trong Thư viện quảng cáo (frame 046–059).
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 10. Điểm đã xác minh / cần xem lại

- "khoái tp4", "ETV4" [00:56; 21:07] = khoá **STTTv4**; "STTV3", "STTV2" [18:53; 19:22] = các phiên bản khoá trước của giảng viên.
- "vì ta cái tên", "người ta cái tính" = retargeting; "vì mát tinh", "phim marketing" = remarketing [02:00–03:03].
- "data xét", "con data set" = dataset; "mét" = mess; "Tết", "test" = page ⚠ [02:27–06:48].
- "FP1" [14:56] = Epione ⚠ (theo màn hình); "Silicon Z" = SiliconZ.
- "bài 40 hoặc bài 41" của STTTv4 về đồng bộ dữ liệu hội thoại cá nhân lên dataset ⚠ — giảng viên không chắc số bài [05:44].
- "f-funnel", "phần nồi" = Ads Funnel/phễu.
