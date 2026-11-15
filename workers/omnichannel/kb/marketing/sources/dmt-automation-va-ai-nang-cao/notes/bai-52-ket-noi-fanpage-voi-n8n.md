# Bài 52 — DMT: Kết nối Fanpage với n8n

> Nguồn: `videos/Bài 52 DMT – Kết nối Fanpage với n8n.mp4` (06:47). Transcript: `transcripts/bai-52.md`. Ảnh màn hình: `frames/bai-52/` (17 khung hình: Meta for Developers — tạo ứng dụng, Thông tin cơ bản, Graph API Explorer, Trình gỡ lỗi mã truy cập; n8n — Facebook Graph API credential, Facebook Trigger).
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ / chưa xác minh, cần tua lại video kiểm tra. `[INFERENCE]` = suy luận của người ghi chú.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của **Meta** (Access Tokens, Permissions) và **n8n** (Facebook Graph API / Facebook Trigger / Lead Ads credentials), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: [Bài 43](bai-43-huong-dan-lay-token-facebook-voi-api-tiep-thi.md) (token API Tiếp thị — khác token trang), [Bài 06](bai-06-lien-ket-ung-dung-voi-n8n.md) (liên kết ứng dụng với n8n).

## 1. Tóm tắt

- Mục đích: tạo **access token của Trang (Page)** để n8n **tự động đăng bài lên Facebook** — khác token kéo dữ liệu TKQC ở Bài 43 [00:02–00:16].
- Tạo app trên Meta for Developers (Khác → Doanh nghiệp), điền miền ứng dụng, URL chính sách quyền riêng tư & điều khoản, hạng mục "Doanh nghiệp và Trang", bật **Chính thức** [00:17–02:29].
- **Graph API Explorer** → chọn app → **Lấy mã truy cập trang** → đăng nhập, **chọn tất cả quyền** (theo giảng viên) → chọn Trang → **Generate Access Token** [02:29–04:33].
- **Trình gỡ lỗi**: token ban đầu hết hạn trong **1 giờ** → **Mở rộng mã truy cập** → token dài hạn [04:35–05:17].
- n8n: node **Facebook Graph API** → tạo credential, dán **Access Token** → "Connection tested successfully" [05:17–06:00].
- Token này chỉ dùng cho **Facebook Graph API**; **Facebook Trigger** và **Facebook Lead Ads Trigger** cần **xác minh BM/doanh nghiệp** [06:14–06:40].

```mermaid
flowchart LR
  A["Tạo app: Khác → Doanh nghiệp"] --> B["Thông tin cơ bản: miền, URL chính sách, hạng mục; bật Chính thức"]
  B --> C["Graph API Explorer: Lấy mã truy cập trang"]
  C --> D["Cấp quyền, chọn Trang → Generate Access Token"]
  D --> E["Trình gỡ lỗi: hết hạn 1 giờ → Mở rộng mã truy cập"]
  E --> F["n8n: credential Facebook Graph API (Access Token)"]
  F --> G["Đăng bài lên Fanpage"]
  F -.->|"không dùng được nếu chưa xác minh doanh nghiệp"| H["Facebook Trigger / Lead Ads Trigger"]
```

## 2. Tạo ứng dụng [00:17–01:08] (frame 001–004)

- Bấm link trên video → **Tạo ứng dụng** (đã có app thì bỏ qua) [00:17–00:25].
- **Chi tiết ứng dụng**: Tên ứng dụng (ví dụ "Noti Education v2"), Email liên hệ → **Tiếp** [00:25–00:33].
- **Trường hợp sử dụng**: chọn **Khác** ("Khám phá các quyền truy cập dữ liệu và sản phẩm khác như quảng cáo, WhatsApp, v.v. Bạn sẽ cần chọn loại ứng dụng trước, rồi có thể thêm các quyền và sản phẩm mình cần.") → **Tiếp** [00:33–00:38].
- Loại ứng dụng: **Doanh nghiệp** (business) → **Tiếp**; Hồ sơ doanh nghiệp — Không bắt buộc ("Hiện không có hồ sơ doanh nghiệp nào để kết nối với ứng dụng này") → **Tạo ứng dụng**, nhập mật khẩu Facebook [00:39–01:05].
- Trang **Thêm sản phẩm vào ứng dụng**: Messenger, Instagram, WhatsApp, API Tiếp thị, App Events, Audience Network, Commerce, Fundraisers, Jobs… (frame 004).

## 3. Thông tin cơ bản & Chính thức [01:08–02:29] (frame 005–007)

- **Cài đặt ứng dụng → Thông tin cơ bản**: **Miền ứng dụng** (domain website của mình), **URL chính sách quyền riêng tư**, **URL Điều khoản dịch vụ**, **Xóa dữ liệu người dùng** ("URL hướng dẫn xóa dữ liệu"), **Hạng mục: Doanh nghiệp và Trang** → **Lưu thay đổi** [01:08–02:11].
- Chưa có chính sách: Google "tạo chính sách quyền riêng tư và điều khoản dịch vụ"; hoặc lấy link của một website lớn — theo giảng viên "vẫn được" [01:25–02:03].
- Bật **Chế độ của ứng dụng: Phát triển → Chính thức**; tooltip (frame 006): "Ở chế độ Phát triển, ứng dụng của bạn chỉ có thể yêu cầu dữ liệu từ người dùng có vai trò trong ứng dụng. Để yêu cầu dữ liệu của người dùng cuối, ứng dụng của bạn phải có Quyền truy cập nâng cao và chuyển sang chế độ Chính thức." [02:11–02:29]

## 4. Graph API Explorer → token Trang [02:29–04:33] (frame 008–009)

- **Công cụ → Trình khám phá API Đồ thị** (Graph API Explorer) → **Ứng dụng trên Meta**: chọn app vừa tạo [02:37–02:55].
- **Người dùng hoặc Trang** → **Lấy mã truy cập trang** → cửa sổ đăng nhập "Đã kết nối … với Noti Education v2" → chọn **tất cả** Trang/quyền → **Đã hiểu** [02:59–03:20].
- Tab **Permissions**: theo giảng viên **tích hết quyền** ("không sợ đâu"); quyền nào cần **xác minh app/BM** thì không dùng được, quyền nào dùng được thì vẫn dùng (frame 008–009 liệt kê: read_page_mailboxes, email, commerce_account_*, pages_manage_posts, pages_manage_engagement, instagram_shopping_tag_products, instagram_manage_events, manage_app_solution…; "Đã chọn 26 tùy chọn") [03:20–03:49].
- Chọn **Trang** cần dùng → **Generate Access Token** (làm lại lần nữa "cho chắc ăn") → copy token [03:49–04:33].

## 5. Kiểm tra & mở rộng token [04:35–05:17] (frame 010–011)

- **Công cụ → Trình gỡ lỗi mã truy cập** → dán token → **Gỡ lỗi** [04:35–04:45].
- Token ban đầu: **hết hạn trong 1 giờ** — "token để test" (theo giảng viên) [04:45–04:56].
- Kéo xuống → **Mở rộng mã truy cập** → copy token mới → gỡ lỗi lại [04:56–05:12].
- Bảng **Thông tin mã truy cập** (frame 011): **Loại: Page**; ID trang; ID người dùng trong ứng dụng; **Hết hạn** "(trong khoảng 2 tháng)"; **Hết hạn truy cập dữ liệu** "(trong khoảng 3 tháng)"; Hợp lệ: Đúng; **Phạm vi**: email, pages_manage_cta, pages_manage_instant_articles, pages_show_list, read_page_mailboxes, ads_management, ads_read, business_management, pages_messaging, pages_messaging_subscriptions, …, pages_read_engagement, pages_manage_metadata, pages_read_user_content, pages_manage_ads, pages_manage_posts, pages_manage_engagement, …, public_profile. ⚠ Lời giảng nói "khoảng 10 tháng" [05:08–05:17] — màn hình hiện ~2 tháng.

## 6. Kết nối n8n [05:17–06:47] (frame 012–017)

- Workflow mới → thêm node, tìm "faceb": **Facebook Trigger**, **Facebook Graph API**, **Facebook Lead Ads Trigger** (frame 012) [05:25–05:34].
- **Facebook Graph API** → **Create new credential** → đặt tên (ví dụ "Page …") → **Access Token**: dán token đã mở rộng → **Save** → "Connection tested successfully", "Credential successfully created" (frame 013–014) [05:34–06:00].
- Theo giảng viên: token này chỉ dùng với **Graph API** (đăng bài, kéo dữ liệu Graph); **Facebook Trigger** (form: Credential, **APP ID**, Object: User, Field Names or IDs — frame 016) và **Facebook Lead Ads Trigger** cần **xác minh BM kèm app** (xác minh doanh nghiệp trên Facebook) [06:14–06:40].

## 7. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Tạo app: Khác → Doanh nghiệp | n8n Facebook Graph API credential: "For products in Meta's **Business** suite… select **Other**… For **App type**, select **Business**" | **Khớp** |
| Token ban đầu hết hạn 1 giờ → mở rộng | Meta Long-lived tokens: "Default User and Page access tokens are short-lived, expiring in hours, however, you can exchange a short-lived token for a long-lived token" | **Khớp** |
| Token trang sau mở rộng hết hạn ~2 tháng | Meta: "If you need a long-lived Page access token, you can generate one from a **long-lived User access token**. Long-lived Page access token **do not have an expiration date**" | ⚠ **Bổ sung**: mở rộng một *Page token ngắn hạn* trong debugger cho ~2 tháng (như màn hình); muốn token Trang **không hết hạn** thì lấy Page token từ **User token dài hạn** (`/me/accounts`) [INFERENCE: quy trình chi tiết theo tài liệu] |
| "Tích hết quyền, không sợ" | Meta Permissions: "Business Verification – is required for all apps making requests for Advanced Access"; `pages_manage_posts` "allows your app to create, edit and delete your Page posts" | ⚠ **Lệch nguyên tắc**: chỉ nên cấp quyền cần thiết (đăng bài: `pages_manage_posts`, `pages_read_engagement`, `pages_show_list`); token nhiều quyền (ads_management, business_management, read_page_mailboxes…) lộ ra là rủi ro lớn [INFERENCE: nguyên tắc least privilege] |
| Chế độ Chính thức cần quyền nâng cao để lấy dữ liệu người dùng cuối | Tooltip trên màn hình + Meta Access levels: Standard Access chỉ áp dụng cho người có vai trò trên app | **Khớp** — dùng cho Trang mình quản trị là đủ |
| Facebook Trigger / Lead Ads Trigger cần xác minh doanh nghiệp | n8n Facebook Lead Ads credential: app **Live**, "Facebook Login for Business requires Advanced Access for `public_profile`… Complete the steps for **business verification**"; Facebook App credential (Trigger): cần App Access Token + App Secret, Advanced Access cho webhook subscriptions | **Khớp** |
| Mượn link chính sách của website lớn | — | ⚠ Không nên — URL chính sách phải mô tả app của chính bạn (như đã ghi ở [Bài 43](bai-43-huong-dan-lay-token-facebook-voi-api-tiep-thi.md)) [INFERENCE] |

Nguồn: [Meta — Long-lived access tokens](https://developers.facebook.com/docs/facebook-login/guides/access-tokens/get-long-lived); [Meta — Permissions Reference](https://developers.facebook.com/docs/permissions); [Meta — Access levels](https://developers.facebook.com/docs/graph-api/overview/access-levels); [n8n — Facebook Graph API credentials](https://docs.n8n.io/integrations/builtin/credentials/facebookgraph/); [n8n — Facebook App credentials](https://docs.n8n.io/integrations/builtin/credentials/facebookapp/); [n8n — Facebook Lead Ads credentials](https://docs.n8n.io/integrations/builtin/credentials/facebookleadads/).

## 8. Nội dung xác nhận hoặc bổ sung từ màn hình

- Các bước giao diện, tooltip chế độ ứng dụng, danh sách quyền, bảng debugger chỉ có trên màn hình.
- **Không chép:** **access token** (hiện đầy đủ ở frame 008–011, 014), ID ứng dụng, ID trang, ID người dùng, email liên hệ/email trong trình quản lý mật khẩu (frame 013), miền & URL chính sách của giảng viên, timestamp hết hạn.
- Đầu/cuối video có ~1 giây cửa sổ Bandicam — bỏ qua.

## 9. Điểm đã xác minh / cần xem lại

- ASR: "tài khoản đoàn cáo" = tài khoản quảng cáo; "khách" = Khác; "chính sách quyền dương tư" = quyền riêng tư; "Mighty NUVM" ⚠ = website của giảng viên; "API đồ thị" = Graph API; "nói tiêu v2" = Noti Education v2; "Generate Asset Token" = Generate Access Token; "kéo xác tốt/xét tốt cưng/áp xếp túc cưng" = access token; "Facebook grass API/rap API" = Facebook Graph API; "Facebook chị cờ" = Facebook Trigger; "hát hát lên chị gói" = Lead Ads Trigger; "bia mò" = BM.
- ⚠ Hạn token: lời nói "10 tháng" vs màn hình "khoảng 2 tháng".
- ⚠ Video chưa demo đăng bài thực tế bằng node Facebook Graph API.
- Bài 51 không có video (bài dạng văn bản): xem [Bài 51](bai-51-larksuite-va-automation-nocode-n8n.md).
