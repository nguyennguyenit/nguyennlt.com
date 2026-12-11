# Bài 01 — FB Funnel: Giới thiệu

> Nguồn: `videos/Bài 01 FB Funnel – Giới thiệu.mp4` (03:57). Transcript: `transcripts/bai-01.md`. Ảnh màn hình: `frames/bai-01/` (8 khung hình: trang Facebook cá nhân giảng viên, bài đăng gặp học viên STTTv4, tin nhắn học viên, báo cáo Ads Manager).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **Meta** (Conversions API, dataset), **lấy tài liệu Meta làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: khoá [Super Ads v1 — Bài 01 Ads Funnel là gì](../../super-ads-v1/notes/bai-01-ads-funnel-la-gi.md), [Super Ads v1 — Bài 04 Dataset và CAPI](../../super-ads-v1/notes/bai-04-dataset-va-capi.md).

## 1. Tóm tắt

- Khoá này là **bản update 2025** của **Facebook Ads Funnel 2023**; theo giảng viên bản 2023 "vẫn dùng được nhưng rắc rối hơn", bản 2025 "dễ hơn rất nhiều" vì Meta đã thay đổi [00:03–00:31, 01:50–02:02].
- Phương pháp đã dạy trước cho học viên **STTTv4** (từ buổi gặp ngày 16/3), test "hơn 5 tháng rưỡi" ⚠, nhiều học viên đã làm được [00:31–00:52, 02:15–02:31].
- Trọng tâm: **dataset** — "phải setup chuẩn dataset thì mới làm được" [02:02–02:12].
- Dựa trên **kinh nghiệm cá nhân** của giảng viên — nhắc lại nhiều lần [00:31–00:37, 02:35–02:39].
- Cấu trúc khoá: **Phần 2 = Funnel 2023**, **Phần 3 = Funnel update 2025**; các phần 2023 đánh dấu **"Audit"** là phần đã có công cụ mới thay thế, công cụ cũ sắp bị đóng [02:42–03:41].

```mermaid
flowchart LR
  A["Facebook Ads Funnel 2023 (Phần 2)"] -->|"vẫn dùng được, rắc rối hơn"| B["Funnel update 2025 (Phần 3)"]
  C["Dataset setup chuẩn"] --> B
  D["Phần đánh dấu 'Audit'"] -->|"chuyển sang công cụ mới"| B
```

## 2. Kết quả minh hoạ [00:58–01:44] (frame 003–004)

- Tin nhắn học viên (ngày 7/5): "mấy camp chạy retargeting của a sao rồi" → học viên trả lời "vẫn duy trì đều Thầy ơi" và gửi ảnh báo cáo [01:02–01:24].
- Báo cáo Ads Manager (frame 004): tab **Nhóm quảng cáo**, khoảng "7 ngày qua"; cột Số tiền đã chi tiêu, Lượt bắt đầu cuộc trò chuyện…, CTR, Lượt mua, Lượt mua trên Meta, Giá trị chuyển đổi… — theo giảng viên "khá ổn" trong ~7 ngày [01:24–01:44].
- Giảng viên cho xem thêm kết quả tài khoản của mình (không hiện rõ số) [01:27–01:38] ⚠.

## 3. Cách dùng khoá [02:42–03:49]

- Khoá 2023 để bên dưới để xem lại vì bản 2025 là **phần update** [02:42–02:56].
- Phần đánh dấu **Audit**: nguyên tắc vẫn đúng nhưng phải dùng **công cụ mới** để "control"; công cụ cũ "sắp tới sẽ bị closed" [02:57–03:25].
- **Phần 2**: Funnel 2023; **Phần 3**: Funnel update 2025 [03:31–03:41].

## 4. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức Meta | Kết luận |
|---|---|---|
| Trọng tâm 2025 là dataset | Conversions API: "designed to create a connection between an advertiser's marketing data (such as website events, app events, business messaging events and offline conversions)… to Meta systems that optimize ad targeting, decrease cost per result and measure outcomes"; "Server events are linked to a dataset ID" | **Khớp** về vai trò dataset (gom sự kiện đa nguồn) |
| Kết quả retargeting "khá ổn" | — | Chỉ là minh hoạ của giảng viên/học viên; không đối chiếu được ⚠ |
| Công cụ cũ "sắp bị closed" | — | Bài chưa nêu tên công cụ cụ thể — đối chiếu ở các bài sau ⚠ |

Nguồn: [Meta — Conversions API](https://developers.facebook.com/docs/marketing-api/conversions-api); [Meta — Conversions API: Using the API](https://developers.facebook.com/docs/marketing-api/conversions-api/using-the-api).

## 5. Nội dung xác nhận hoặc bổ sung từ màn hình

- Trang cá nhân, bài đăng gặp học viên STTTv4 (16/3), tin nhắn và báo cáo học viên chỉ có trên màn hình.
- **Không chép:** tên/ảnh người trong bài đăng và tin nhắn, tên doanh nghiệp học viên, tên nhóm quảng cáo, số tiền/kết quả chi tiết trong báo cáo, thanh bookmark.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 6. Điểm đã xác minh / cần xem lại

- ASR: "Upload/applet" = update; "xe cho" = share cho; "đi nhậu" = gặp mặt (buổi offline); "STTV4" = STTTv4; "diện dọng" ⚠; "cam" = campaign.
- ⚠ "test khoảng hơn 5 rưỡi" — không rõ đơn vị (tháng?).
- ⚠ Chưa rõ danh sách phần bị đánh dấu "Audit" và công cụ thay thế.
