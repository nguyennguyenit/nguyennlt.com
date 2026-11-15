# Bài 47 — DMT: Cài đặt tự động kéo dữ liệu Fb Ads cho Google Sheet

> Nguồn: `videos/Bài 47 DMT – Cài đặt tự động kéo dữ liệu Fb Ads cho Google Sheet.mp4` (02:10). Transcript: `transcripts/bai-47.md`. Ảnh màn hình: `frames/bai-47/` (6 khung hình: canvas n8n workflow "Google Sheet", panel trigger, Schedule Trigger, base_info).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **n8n** (Schedule Trigger) và **Meta** (Ad Account Insights), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 46](bai-46-huong-dan-setup-workflow-keo-du-lieu-fb-ads-cho-google-sheet.md) (setup workflow), [Bài 45](bai-45-import-workflow-cho-google-sheet.md) (import, cấu trúc workflow, sticky Base_info), [Bài 42](bai-42-gioi-thieu-ve-keo-du-lieu-facebook-ads-ve-google-sheet.md) (giới hạn API, khuyến nghị 5 phút/lần), [Bài 08](bai-08-cac-node-co-ban-hay-dung-voi-n8n-trigger-nodes.md) (trigger nodes).

## 1. Tóm tắt

- Lên lịch tự động: thêm **Schedule Trigger** ("On a schedule", node xanh hình đồng hồ) và nối thẳng vào node **base_info** [00:04–01:15].
- Theo giảng viên: muốn dữ liệu liên tục thì nhanh nhất **5 phút/lần** (dữ liệu quảng cáo "tầm 5–10 phút" mới cập nhật); không cần thì **1 tiếng/lần** [00:35–01:07]. Demo đặt **mỗi 1 giờ** [01:16–01:20].
- Khoảng thời gian kéo chỉnh trong **base_info**: `date_preset` (today, yesterday, last_3d, last_7d…); nếu có `time_ranges_since/until` thì `date_preset` bị bỏ [01:22–01:55].

```mermaid
flowchart LR
  ST["Schedule Trigger: mỗi 1 giờ (hoặc 5 phút)"] --> BI["base_info: date_preset / time_increment"]
  WH["Webhook (chạy tay)"] --> BI
  BI --> GS["Google Sheets: đọc tab Cấu hình"]
  GS --> LP["Loop Over Items1"]
  LP --> API["API TKQC → các nhánh Campaign / Adset / Ad"]
```

## 2. Thêm Schedule Trigger [00:04–01:15] (frame 001–003, 006)

- Bấm **+** → panel **"What triggers this workflow?"**: Trigger manually, On app event, **On a schedule** ("Runs the flow every day, hour, or custom interval"), On webhook call, On form submission, When called by another workflow, On chat message, Other ways… (frame 002) [00:13–00:32].
- **Schedule Trigger → Parameters** (frame 003): hộp ghi chú "This workflow will run on the schedule you define here once you activate it. For testing, you can also trigger it manually: by going back to the canvas and clicking 'test workflow'"; **Trigger Rules → Trigger Interval: Hours**, **Hours Between Triggers: 1**, **Trigger at Minute: 0**; nút **Add Rule** [00:32–01:08].
- Theo phút: chọn Minutes, đặt **5** [00:38–00:43].
- Kéo đầu ra của Schedule Trigger **nối thẳng vào base_info** (song song với Webhook cũ), sắp xếp lại canvas (frame 005–006) [01:08–01:15].
- Workflow đang **Active** (công tắc trên thanh trên, frame 001) — "cứ tầm 1 tiếng nó sẽ chạy" [01:16–01:20].

## 3. Khoảng thời gian kéo dữ liệu trong base_info [01:22–01:55] (frame 004–005)

- Node **base_info** (Edit Fields, manual): trường `date_preset` = `today`, `time_increment` = `1` (String) (frame 004) [01:22–01:37].
- Sticky **Base_info** (frame 005, nguyên văn): "date_preset: today, yesterday, last_3d, last_7d,"; "time_increment: 1"; "time_ranges_since và time_ranges_until nếu tồn tại giá trị thì date_preset sẽ bị hủy bỏ. time_ranges_since và time_ranges_until là lấy giá trị trong khoảng thời gian".
- Theo giảng viên: chọn today / yesterday / last 3 days / last 7 days tuỳ nhu cầu; nếu khoảng thời gian (`time_ranges_*`) tồn tại thì `date_preset` bị loại bỏ [01:35–01:55].

## 4. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Schedule Trigger theo giờ: Hours Between Triggers 1, Trigger at Minute 0 | n8n Schedule Trigger: "**Hours Between Triggers**: Enter the number of hours between each workflow trigger"; "**Trigger at Minute**: … from `0` to `59`" | **Khớp** |
| Theo phút đặt 5 | "**Minutes Between Triggers**… if you enter `5` here, the trigger will run every 5 minutes" | **Khớp** |
| Workflow phải bật mới chạy theo lịch | "If a workflow uses the Schedule node as a trigger, make sure that you save and **publish** the workflow"; ghi chú trên node: "…once you activate it" | **Khớp**; bổ sung: bản n8n mới gọi là *publish* |
| Giờ chạy | "The node relies on the timezone setting… workflow timezone, if set… n8n instance timezone… default is `America/New York` for self-hosted"; n8n Cloud "tries to detect the instance owner's timezone… falling back to GMT" | **Bổ sung**: self-host nên đặt timezone (ví dụ Asia/Ho_Chi_Minh) để giờ chạy và `today` khớp [INFERENCE: phần `today` phụ thuộc timezone TKQC] |
| `date_preset` bị bỏ khi có khoảng thời gian | Meta Ad Account Insights: `date_preset` "Default value: last_30d… This field is ignored if time_range or time_ranges is specified" | **Khớp** |
| 5 phút/lần là đủ vì dữ liệu cập nhật 5–10 phút | — | Ước lượng của giảng viên; không có tài liệu Meta xác nhận ⚠. Với n8n Cloud Starter, 5 phút/lần ≈ 8.640 lượt/tháng > 2.5K executions [INFERENCE] |

Nguồn: [n8n — Schedule Trigger node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.scheduletrigger/); [Meta — Ad Account Insights](https://developers.facebook.com/docs/marketing-api/reference/ad-account/insights); [n8n — Pricing](https://n8n.io/pricing/).

## 5. Nội dung xác nhận hoặc bổ sung từ màn hình

- Tham số Schedule Trigger, danh sách trigger, nội dung base_info chỉ có trên màn hình.
- Thanh trên: "14 days left in your n8n trial", "16/1000 Executions" (frame 001) ⚠ (số đọc gần đúng).
- **Không chép:** subdomain n8n Cloud trong URL node API TKQC (`POST https://…app.n8n…`), thông báo popup góc phải (frame 001).
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 6. Điểm đã xác minh / cần xem lại

- ASR: "chiếc cờ/trigger" = trigger; "How" = Hours; "tiếng" = giờ; "PayInfo" = base_info; "Ping thẳng" = nối thẳng; "cuộc follow" = workflow; "thằng this" = date_preset.
- ⚠ Demo chỉ đặt lịch, không cho thấy kết quả một lượt chạy tự động trong Executions/Sheet.
- ⚠ Với Cloud Starter, lịch 5 phút/lần sẽ vượt hạn mức executions hàng tháng — nên dùng 1 giờ/lần hoặc self-host [INFERENCE].
