# Bài 13 — STTTv4.5: Lưu ý khi đẩy dữ liệu cũ lên Dataset

> Nguồn: `videos/Bài 13 STTTv4.5 – Lưu ý khi đẩy dữ liệu cũ lên Dataset.mp4` (13:33). Transcript: `transcripts/bai-13.md`. Ảnh màn hình: `frames/bai-13/` (12 khung hình sơ đồ Lark).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **Meta** (Conversions API, Ads Manager), **lấy tài liệu Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 11](bai-11-cac-thong-tin-quan-trong-can-chu-y-voi-dataset-messenger-tin-nhan.md) (Messenger, đổi AD ID), [Bài 12](bai-12-cac-thong-tin-quan-trong-can-chu-y-voi-dataset-website-chuyen-doi.md) (Website, bỏ fbc khi đẩy data cũ); nội dung gần với [Super Ads v1 Bài 12](../../super-ads-v1/notes/bai-12-luu-y-khi-upload-data-cu-len-dataset-qua-cong-business-messaging.md) nhưng **không trùng video** (12:45 vs 13:33).

## 1. Tóm tắt

Bài lý thuyết trước khi vào phần kỹ thuật đẩy data cũ [00:03]. Ba nhóm lưu ý trên sơ đồ "Lưu ý khi đẩy dữ liệu cũ lên Dataset":

- **Thời gian upload event**: chỉ đẩy trong khung giờ đơn hàng thật thường đến (ví dụ **8h → 22h**); tin nhắn cần chú ý nhiều hơn chuyển đổi [00:03–02:55].
- **Số lượng** (lời khuyên): đẩy thêm **50–70%–100%** lượng đơn thường ngày (100 đơn → thêm 50–70 đơn); **tuyệt đối tránh đẩy quá nhiều cùng lúc** — giãn cách theo thời gian trung bình giữa 2 đơn; mục tiêu: không để dataset bất thường ("trắng dataset"), mô phỏng đúng dữ liệu thực tế [02:55–08:25].
- **Chú ý khác**: chuyển đổi thì **không đẩy fbc**; **chỉ số trên Trình quản lý quảng cáo sẽ bị sai** (đẩy vào quảng cáo chỉ định → campaign đó sai; đẩy chay → toàn bộ campaign bị ảnh hưởng); đề xuất **dashboard quản lý số liệu trực quan** [08:28–13:25].

## 2. Sơ đồ (Lark, frame 012 + 011; chép nguyên văn nhãn)

```mermaid
flowchart LR
  R["Lưu ý khi đẩy dữ liệu cũ lên Dataset"] --> T["thời gian upload event"]
  T --> T1["đơn hàng của mọi người đến trong khoảng thời gian nào"]
  T1 --> T2["8h -> 22h"]
  T2 --> T3["tin nhắn thì cần chú ý nhiều hơn"]
  T2 --> T4["chuyển đổi"]
  R --> S["số lượng → khuyên"]
  S --> S1["dữ liệu đẩy lên dataset / ngày"]
  S1 --> S11["thông thường: 100 đơn hàng"]
  S1 --> S12["khi up data cũ lên: 50% - 70% -100% (50 - 70 đơn)"]
  S --> S2["thời gian mỗi lượt đẩy"]
  S2 --> S21["tuyệt đối: tránh đẩy quá nhiều cùng 1 lúc"]
  S2 --> S22["đề xuất: kiểm tra xem khoảng thời gian bao nhiêu / 1 đơn"]
  S --> S3["làm sao để Dataset không bị bất thường"]
  S3 --> S31["trắng dataset"]
  S3 --> S32["mô phỏng lại đúng như dữ liệu thực tế"]
  R --> K["chú ý khác"]
  K --> K1["dữ liệu không được đẩy lên: chuyển đổi → fbc"]
  K --> K2["chỉ số trên trình quản lý quảng cáo"]
  K2 --> K21["trường hợp 1: Nếu đẩy vào quảng cáo chỉ định sẵn → chỉ số campaign đó sẽ bị sai"]
  K2 --> K22["trường hợp 2: Nếu đẩy chay (thuần đẩy) → toàn bộ các campaign sẽ bị ảnh hưởng"]
  K --> K3["đề xuất → quản lý số liệu trực quan"]
  CA["Campaign A"] -->|"1 tuần"| O["50 đơn hàng"]
  O -->|"push lại"| DS["Dataset"]
  DS -->|"update lại chỉ số hiện tại"| CA
```

## 3. Thời gian upload event [00:03–02:55] (frame 001)

- Kiểm tra đơn hàng thường đến trong khung giờ nào; data cũ phải **giả lập đúng hành vi người dùng bình thường** [00:34–00:49].
- Ví dụ đơn đến 8h–22h (giờ nhân viên làm việc) → đẩy data cũ cũng trong khung này; không thể "bắt khách thức đêm" đặt hàng 23h đến sáng — "điều vô lý" [00:49–01:34].
- Chạy chuyển đổi thì linh hoạt hơn; chạy tin nhắn thì "hơi conflict" vì page/sale vẫn làm theo giờ cũ → **tin nhắn cần chú ý nhiều hơn** [01:35–02:16].
- Chuyển đổi: kiểm tra phổ giờ data về; nếu rộng tới 1–2h sáng thì vẫn đẩy trong khung đó; giờ nào data không về thì **đừng đẩy** — "đừng đi ngược lại cái hệ thống/website/dataset đã học" [02:21–02:55].

## 4. Số lượng [02:55–08:25] (frame 002–005)

- **Dữ liệu đẩy lên dataset/ngày**: kiểm tra số đơn dataset nhận mỗi ngày, ví dụ thông thường **100 đơn** [03:08–03:35].
- Khi up data cũ: thêm khoảng **50–70%** (50–70 đơn → tổng 150–170 đơn/ngày), tối đa **thêm 100%**; "đừng tham quá" vì đột biến số liệu [03:39–04:51].
- **Thời gian mỗi lượt đẩy** — "tuyệt đối" không đẩy "tù tì": có người đẩy 1.000–2.000 sự kiện/ngày, vài sự kiện mua/phút, trong khi doanh nghiệp bình thường không "flash sale" như thế [05:00–05:41].
- Theo giảng viên: đẩy nhanh và nhiều → **"trắng dataset"**: dataset không nhận dữ liệu, không trả kết quả, "hôm đấy là phế luôn, không thấy đơn nào"; ông thử từ giữa năm 2024 và cho rằng tình trạng vẫn còn [05:41–06:28].
- **Đề xuất**: tính thời gian trung bình giữa 2 đơn (bao nhiêu phút/đơn) rồi đẩy mỗi lượt mua cách nhau khoảng đó (có thể dao động tăng/giảm) [06:40–07:21].
- Ai không tin có thể thử với **dataset chuyển đổi** (dễ nhất): bắn liên tục trong thời gian dài sẽ thấy "trắng tinh", không phản hồi gì [07:38–08:02]. Giảng viên nhớ có đọc tài liệu về giới hạn lượt gửi nhưng "quên mất" chỗ nào [08:02–08:13].
- Nguyên tắc chung: **mô phỏng lại đúng dữ liệu thực tế** [08:13–08:25].

## 5. Chú ý khác [08:28–13:25] (frame 006–012)

- **Dữ liệu không được đẩy lên**: với chuyển đổi, đẩy data cũ thì **không đẩy fbc** (đã nói ở Bài 12) [08:34–08:47].
- **Chỉ số trên Trình quản lý quảng cáo bị sai** trong khoảng thời gian đẩy — "quan trọng hơn" [08:47–09:00]:
  - **Trường hợp 1** — đẩy vào **quảng cáo chỉ định sẵn**: chỉ số campaign đó **cao hơn**, = dữ liệu thực tế + dữ liệu push vào [09:04–09:44].
  - **Trường hợp 2** — **đẩy chay** (thuần, không chỉ định quảng cáo): **toàn bộ** campaign từng mang khách về và vẫn đang chạy bị ảnh hưởng [09:46–10:29].
  - Ví dụ (frame 009–010): **Campaign A** chạy **1 tuần** ra **50 đơn** → push lại lên **Dataset** → dataset "**update lại chỉ số hiện tại**" cho Campaign A, tính theo thời điểm push [10:33–11:27]. Không đẩy campaign ID thì sự kiện cập nhật vào campaign cũ mà mình không biết cụ thể khách đến từ campaign nào → nhiều campaign đang chạy đều sai số [11:28–11:59]. Theo giảng viên: đây là chuyện "hoàn toàn bình thường, không có gì đột biến" [11:59–12:06].
- **Đề xuất**: có **dashboard quản lý số liệu trực quan**, lấy trực tiếp từ các nguồn dữ liệu; vì chỉ số Trình quản lý quảng cáo vẫn cập nhật chậm **24–72 giờ** và có thể sai → kéo dữ liệu về tự kiểm tra [12:09–13:14].

## 6. Đối chiếu tài liệu chính thức Meta (chuẩn)

| Điểm trong bài | Tài liệu chính thức Meta | Kết luận |
|---|---|---|
| Đẩy "data cũ" lên dataset | `event_time` sớm hơn lúc gửi **tối đa 7 ngày**; có sự kiện cũ hơn thì **lỗi cả request, không xử lý sự kiện nào** | ⚠ **Lệch**: data thật cũ hơn 7 ngày không gửi được; muốn gửi thì phải gán thời gian không đúng thực tế |
| Giả lập giờ đơn 8h–22h, giãn cách mỗi lượt đẩy | `event_time` = **thời điểm sự kiện thật xảy ra** ("when the actual event occurred"); Meta khuyên gửi **ngay khi xảy ra, lý tưởng trong vòng 1 giờ** | ⚠ **Lệch**: giả lập giờ/khoảng cách là tạo thời gian sự kiện không thật; chuẩn Meta là gửi đúng thời gian thật, gần thời gian thực |
| Không đẩy "tù tì"/quá nhiều cùng lúc | Meta cho phép **batch tối đa 1.000 sự kiện/request** và hỗ trợ gửi theo lô gần thời gian thực | **Bổ sung**: gửi nhiều sự kiện cùng lúc là hợp lệ về kỹ thuật; "trắng dataset" là **kinh nghiệm giảng viên**, không có trong tài liệu ⚠ |
| Không đẩy fbc với data cũ | fbc chứa `creationTime` + fbclid do Meta sinh; không được sửa | **Khớp** (xem Bài 12) |
| Đẩy data cũ làm chỉ số campaign sai/cao hơn | Sự kiện CAPI được dùng cho **phân bổ quảng cáo**; phân bổ mặc định 7-day click / 1-day view | **Khớp** về hệ quả [INFERENCE]: sự kiện khớp được người từng tương tác quảng cáo trong cửa sổ phân bổ sẽ cộng vào kết quả campaign — tức là **làm sai báo cáo của chính mình** |
| Gán quảng cáo chỉ định cho sự kiện | Best practices: cam kết `action_source` chính xác; dữ liệu theo **Meta Business Tools Terms** | ⚠ **Lệch** (như Bài 11/12) |
| Chỉ số Ads Manager cập nhật chậm 24–72 giờ | Chưa mở được tài liệu Meta về độ trễ báo cáo trong phiên này | ⚠ **Chưa xác minh** — con số 24–72h là kinh nghiệm giảng viên |
| Dashboard tự quản lý số liệu | — | Lời khuyên vận hành của giảng viên; hợp lý vì báo cáo Ads Manager đã lẫn sự kiện đẩy thêm |

Nguồn: [Meta — Server event parameters](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event); [Meta — Using the Conversions API (Batch Requests)](https://developers.facebook.com/documentation/ads-commerce/conversions-api/using-the-api); [Meta — Conversions API Best Practices](https://developers.facebook.com/documentation/ads-commerce/conversions-api/best-practices); [Meta — fbp and fbc](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/fbp-and-fbc); [Meta Help — About attribution](https://www.facebook.com/business/help/460276478298895); [Meta Business Tools Terms](https://www.facebook.com/legal/businesstech).

## 7. Nội dung xác nhận hoặc bổ sung từ màn hình

- Toàn bộ sơ đồ (mục 2) được giảng viên gõ dần trên Lark; các con số 100 đơn, 50%–70%–100%, 50–70 đơn, 8h → 22h, ví dụ Campaign A / 1 tuần / 50 đơn chỉ có trên màn hình + lời giảng.
- Không có thông tin nhạy cảm. Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 8. Điểm đã xác minh / cần xem lại

- ASR: "trình bản lên quảng cáo" = Trình quản lý quảng cáo; "áp/up/put" = đẩy; "điên nhắn" = tin nhắn; "truyền đổi" = chuyển đổi; "Đông Lào" = cách nói đùa chỉ người Việt; "Flat sale" = flash sale; "Asset" ⚠ = Meta/dataset; "MPC" = fbc; "các pin/cảnh cáo/thường cáo" = campaign/quảng cáo.
- ⚠ [02:00] "từ 8h sáng đến 2h" — có lẽ là 22h (sơ đồ ghi 8h -> 22h).
- ⚠ "trắng dataset" — hiện tượng theo kinh nghiệm giảng viên (giữa 2024), không có nguồn chính thức.
