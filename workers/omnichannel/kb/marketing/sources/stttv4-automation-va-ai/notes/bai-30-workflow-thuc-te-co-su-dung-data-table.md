# Bài 30 — STTTv4: Workflow thực tế có sử dụng data table

> Nguồn: `videos/Bài 30 STTTv4 – Workflow thực tế có sử dụng data table.mp4` (14:02). Transcript: `transcripts/bai-30.md`. Ảnh màn hình: `frames/bai-30/`.
> Timestamp dạng `[mm:ss]`. ⚠ = transcript nghe không rõ, cần tua lại video kiểm tra.
> **Chuẩn đối chiếu:** khi lời giảng khác tài liệu chính thức của công cụ (n8n, NocoDB, Lark, Google, Zalo OA/ZNS, Meta), **lấy tài liệu chính thức làm chuẩn**; lời giảng vẫn được giữ lại và ghi rõ là của giảng viên.
> Liên quan: NocoDB làm bảng lưu token ([Bài 29](bai-29-dung-automation-nocode-ket-hop-voi-data-table.md)), lấy token + giới hạn request Lark ([Bài 27](bai-27-midset-toi-uu-workflow.md)), token ZNS hết hạn ([Bài 13](bai-13-api-zalo-oa-zns.md)).

## 1. Tóm tắt

- Đề bài (theo giảng viên): **ghi dữ liệu vào Base của Larksuite** từ dữ liệu đẩy về qua webhook [00:02–00:33]. Cách làm "bài bản": **không xin access token mỗi lần ghi**, mà một workflow riêng **lấy token định kỳ và lưu vào NocoDB**; workflow ghi dữ liệu chỉ **đọc token từ NocoDB** [01:06–01:12, 13:21–13:27].
- **Bước 1 — lấy & lưu token:** n8n `Schedule Trigger` → `Edit Fields` (appId, appSecret) → `HTTP Request` POST lấy token → `NocoDB` ghi vào bảng. Token Lark hết hạn sau **2 giờ** (`expire` 7200) nên lặp lại mỗi **6000 giây** [01:27, 03:41–04:09, 06:14–06:51].
- **Bước 2 — ghi dữ liệu vào Base:** `Webhook` → `Edit Fields` (baseId, tableId) → `NocoDB` **Get Many** lọc theo `appId` → `HTTP Request` POST vào API bản ghi của Base với `Authorization: Bearer <token từ NocoDB>` [09:00–12:22].
- Lý do (theo giảng viên): dữ liệu đẩy về nhiều (vài nghìn đơn/phút) mà cứ gọi lấy token liên tục thì chạm **giới hạn** của Lark; nếu token được lấy lại giữa chừng thì cả luồng sau bị chạy lại [12:28–13:11].
- **Đối chiếu:** `expire` tính bằng **giây** (không phải mili giây); API ghi bản ghi chính thức dùng **`tenant_access_token`** (hoặc user token), bài dùng trường `app_access_token`; node Create mỗi lần chạy sẽ **thêm dòng mới** chứ không "ghi đè" nếu không chuyển sang Update (mục 7–8).

## 2. Sơ đồ (tổng hợp từ lời giảng và màn hình)

```mermaid
flowchart LR
  subgraph B1["Bước 1: lấy và lưu token (mỗi 6000 giây)"]
    ST["Schedule Trigger: 6000 giây"] --> AD["Edit Fields: app dev lark (appId, appSecret)"]
    AD --> GT["HTTP Request: Get token lark (POST)"]
    GT -->|"app_access_token"| NC["NocoDB: Create/Update row (cột access token)"]
  end
  subgraph B2["Bước 2: ghi dữ liệu vào Base"]
    WH["Webhook: dữ liệu đẩy về"] --> IB["Edit Fields: info base (baseId, tableId)"]
    IB --> NG["NocoDB1: Get Many, lọc (appId,eq,...)"]
    NG -->|"access token"| HR["HTTP Request: POST tạo bản ghi Lark Base"]
  end
  NC -.->|"bảng token lark"| NG
```

## 3. Bối cảnh và bước 1: lấy access token [00:02–04:13] (frame 001–013)

- Màn hình (frame 001): workflow trống, sticky note "Ghi dữ liệu vào Base Larksuite" [00:02–00:33].
- Giảng viên mở **tài liệu hướng dẫn Larksuite** của công ty mình (trang tài liệu Lark, mục **18. Chuẩn bị việc đồng bộ dữ liệu (ghi, đọc, cập nhật)**), lấy thông tin từ đó [00:33–01:06] (frame 004):
  - **18.1 Lấy app access token** — `POST https://open.larksuite.com/open-apis/auth/v3/app_access_token/internal`, body `app_id`, `app_secret`; kết quả có `app_access_token`, `code`, `expire: 7200`, `msg`, `tenant_access_token`.
  - **18.2 Ghi data vào base** — `POST .../open-apis/bitable/v1/apps/{baseId}/tables/{tableId}/records`, header `Authorization: Bearer <app_access_token>`, body `{"fields": {"name":..., "phone":..., "email":...}}`; cách lấy `baseId`/`tableId` từ URL của Base (frame 039).
  - 18.3 Đọc dữ liệu bản ghi (GET có `filter`), 18.4 Cập nhật bản ghi (PUT `.../records/{id_record}`) — chỉ liếc qua trên tài liệu, bài không làm.
  - Ghi chú trên tài liệu (frame 004): nếu user access token khó lấy thì có thể dùng app access token cho dễ; app access token có quyền hạn thấp hơn user access token.
- Theo giảng viên: access token của Lark **hết hạn trong 2 giờ** nên phải lấy đi lấy lại [01:12–01:36].
- Lưu ý khi copy link: **copy chứ đừng bấm vào link** (bấm sẽ báo lỗi 404, vì đây là API POST) [01:45–01:56] (frame 006).

### 3.1 Node `HTTP Request` — "Get token lark" [01:36–02:13, 03:13–03:37] (frame 007, 010–012)

- Method **POST**; URL `https://open.larksuite.com/open-apis/auth/v3/app_access_token/internal`; Authentication **None**; **Send Body** bật, Body Content Type **JSON**, Specify Body **Using JSON** [01:56–02:10].
- Giảng viên đổi tên node thành `Get token lark` [03:05–03:13].
- JSON (Expression, đọc từ node `app dev lark`) — dạng hiển thị trên frame 012:

```
{
  "app_id" : "{{ $('app dev lark').item.json["appId"] }}",
  "app_secret" : "{{ $('app dev lark').item.json["appSecret"] }}"
}
```

### 3.2 Node `Edit Fields` — "app dev lark" [02:13–03:35] (frame 009, 011)

- Theo giảng viên: để tiện **review / bắt lỗi**, nên tạo node Set riêng chứa thông tin app thay vì dán thẳng vào JSON [02:13–02:22].
- Mode **Manual Mapping**; Fields to Set: `appId` (String), `appSecret` (String); giá trị lấy từ app Lark dev của giảng viên [02:37–03:33].
- **Không chép:** App ID và App Secret thật hiện trên màn hình (frame 009–012, 028…).

### 3.3 Kết quả [03:35–04:13] (frame 012)

- Test ra: `app_access_token`, `code: 0`, `expire: 7200`, `msg: ok`, `tenant_access_token` (hai token giống nhau trên màn hình) — token dùng để **ghi dữ liệu vào Base** [03:35–03:49].
- `expire` 7200: giảng viên chia 60 ra 120, chia 60 nữa ra **2** → **2 tiếng** hết hạn một lần; ông nói đơn vị là "mili giây" [03:49–04:13] ⚠ — **sai đơn vị**, xem mục 7 (chính thức: giây).

## 4. Ghi token vào NocoDB [04:13–06:14] (frame 014–024)

1. Thêm node **NocoDB** (Actions: Create / Delete / Get / Get many / Update a row) và chọn **Create a row** [04:13–04:23] (frame 014).
2. Credential: "Nocodb demo" (đã tạo ở [Bài 29](bai-29-dung-automation-nocode-ket-hop-voi-data-table.md)); Resource **Row**; Operation **Create**; Workspace; Base **Token ZNS**; Table **`token lark`** — giảng viên tạo bảng mới tên "token lark" ngay trong NocoDB, cùng base với bảng `Token` của bài 29 [04:23–04:56] (frame 015–016). ⚠ tên bảng ASR "TokenLuck".
3. Bảng mới chưa có cột → thêm cột **access token** kiểu **Long Text** [05:02–05:21] (frame 018).
4. Trong node NocoDB: Data to Send = **Define Below for Each Column**; Field Name `access token`; Field Value (Expression) lấy từ node `Get token lark` [05:21–05:46] (frame 017, 019–021):

```
{{ $('Get token lark').item.json["app_access_token"] }}
```

5. Test → báo thành công → refresh NocoDB thấy 1 dòng có token [05:46–05:57] (frame 021–022). Kết quả node: `{ "access token": <token>, "id": 1 }`.

## 5. Vòng lặp lấy lại token [06:01–08:50] (frame 023–030)

- Chạy lại `Get token lark`: `expire` còn **7052** thay vì 7200 → token **không đổi mới ngay**, thời gian còn lại giảm dần [06:01–06:14] (frame 023, 027).
- Theo giảng viên: tầm 2 tiếng hết một lần nên đặt lịch quét: lúc đầu nói **1,5 giờ**, rồi chốt **6000 giây** (nếu thích "OCD" thì có thể đặt sát 7200) [06:14–06:51].
- Node **Schedule Trigger**: Trigger Interval **Seconds**, Seconds Between Triggers **6000** [06:42–06:51] (frame 024–025). Workflow bật **Active** (frame 026).
- Theo giảng viên: workflow này "cứ 6000 giây lấy dữ liệu một lần và **ghi đè**" vào NocoDB [06:51–06:59].
- Bảng `token lark` (frame 028, 045): có thêm cột **appId** và **appSecret** cạnh `access token` — giảng viên truyền cả app ID và app secret lên bảng để mỗi app (mỗi `appId`) có một dòng token riêng, vì token đổi mỗi ~2 giờ [06:59–07:43]. ⚠ lúc nào thêm hai cột/giá trị này không thấy rõ (khoảng 07:51–08:05).
- **Hai trường hợp** [07:43–08:50]:
  1. Chưa có dòng: dùng **Create** để tạo dòng đầu tiên (bước vừa làm).
  2. Đã có dòng (biết `appId` hoặc số thứ tự dòng): dùng **Get**/**Update** của NocoDB để **cập nhật thẳng vào dòng đó** mỗi khi có access token mới [07:49–08:30]. Màn hình (frame 030): node NocoDB1, Operation **Update**, Define Below for Each Column, cảnh báo **"This operation requires the primary key to be included for each row"**, chưa thêm field.
- Giảng viên chốt: xong **bước 1 — lấy được access token** [08:50].

## 6. Bước 2: ghi dữ liệu vào Base [09:00–12:28] (frame 031–044)

1. Node `Edit Fields` **"info base"** — hai field `baseId`, `tableId` (String); giá trị là ID của Base/bảng đích (hiển thị che dấu `****`) [09:09–09:26] (frame 032, 034). Theo giảng viên: một Base có thể có nhiều bảng nên lưu 2 giá trị này riêng.
2. Phía trên là **Webhook** (dữ liệu "đẩy từ webhook về"), đi qua node `info base` để biết ghi vào Base nào [09:32–10:05] (frame 033–034).
3. Lấy token từ NocoDB thay vì gọi Lark: node NocoDB1 — Resource **Row**, Operation **Get Many**, Base **Token ZNS**, Table `token lark`, Return All tắt, Limit **50**, Options → **Filter By Formula** (frame 036–037) [10:09–10:53]:

```
(appId,eq,<app id của Lark app>)
```

   Giảng viên chọn cột `appId`, toán tử **`eq`** ("FQ" ASR) với giá trị app ID để chỉ lấy dòng token của app đó [10:44–10:59]. Giá trị app ID trên màn hình **không chép**.
4. Test (tắt/bỏ Webhook để chạy thử [11:03]) → ra 1 dòng: `Id`, `access token`, `appId`, `appSecret`, `CreatedAt`, `UpdatedAt` — chính là access token để ghi dữ liệu [11:08–11:20] (frame 038).
5. Node `HTTP Request` ghi vào Base (theo mục 18.2 của tài liệu) [11:24–12:28] (frame 039–044):
   - Method **POST**; URL (Expression, lấy từ node `info base`):

```
https://open.larksuite.com/open-apis/bitable/v1/apps/{{ $('info base').item.json["baseId"] }}/tables/{{ $('info base').item.json["tableId"] }}/records
```

   - **Send Headers** bật, Using Fields Below: Name `Authorization`, Value (Expression, lấy từ node `NocoDB1`):

```
Bearer {{ $('NocoDB1').item.json["access token"] }}
```

   - **Send Body** bật, Body Content Type **JSON**, Using JSON; giảng viên chép body mẫu từ tài liệu (frame 044):

```
{
  "fields":
  {
    "name":"name",
    "phone":"phone",
    "email":"email"
  }
}
```

   - Theo giảng viên, bật phần Body và chuyển sang **Expression** (ASR "Vision") để điền dữ liệu thật từ webhook [12:17–12:28]; trên frame 044 ô JSON vẫn đang ở Fixed với giá trị mẫu ⚠.
- Canvas cuối (frame 046): hai nhánh — `Schedule Trigger → app dev lark → Get token lark → NocoDB` và `Webhook → info base → NocoDB1 → HTTP Request`.

## 7. Vì sao làm theo cách này [12:28–13:46]

- Theo giảng viên: nếu dữ liệu đẩy về ít thì có thể gọi lấy token thẳng mỗi lần; nhưng nếu **vài nghìn đơn/phút** thì liên tục request lên Lark sẽ bị **giới hạn** (để tránh sập server); khi chạy được một nửa mà bước lấy token chạy lại thì cả luồng sau bị chạy lại [12:35–13:11].
- Cách làm: một workflow tạo token và ghi vào NocoDB; các workflow khác request NocoDB lấy token để chạy [13:19–13:27].
- Giảng viên đánh giá cách này **ổn định cao** vì đã làm "rất rất nhiều" [13:35–13:45].

## 8. Đối chiếu tài liệu chính thức (chuẩn)

| Điểm trong bài | Tài liệu chính thức | Kết luận |
|---|---|---|
| Token Lark hết hạn 2 giờ, phải lấy lại | Lark Open Platform — Custom app `app_access_token`/`tenant_access_token`: hiệu lực tối đa **2 giờ**; gọi khi còn **< 30 phút** thì trả **token mới** và hai token cùng hợp lệ; gọi sớm hơn thì trả **cùng token**, chỉ khác thời gian còn lại | **Khớp**. `expire` 7200 → 7052 sau vài phút khớp với việc "cùng token, thời gian còn lại giảm". Lịch 6000 s (còn ~20 phút) nằm trong vùng sẽ nhận token mới |
| "`expire` tính ra mili giây" [04:02] | Trường `expire`: "expiration time ... **in seconds**" (7200 = 2 giờ) | **Sai đơn vị** (lời giảng): là **giây**. Phép chia 7200/60/60 = 2 giờ vẫn đúng |
| Dùng `app_access_token` làm Bearer để ghi bản ghi | Tạo bản ghi Base: header `Authorization` nhận **`tenant_access_token`** hoặc **`user_access_token`** (dạng `Bearer <token>`); hướng dẫn chung: `app_access_token` ít dùng, Lark đang thống nhất với `tenant_access_token` | **Nên dùng `tenant_access_token`** (cùng response ở frame 012 đã có field này). Trong video hai giá trị giống nhau nên chạy được, nhưng chuẩn là tenant token |
| URL ghi bản ghi `.../apps/{baseId}/tables/{tableId}/records` | Create a record: `POST /open-apis/bitable/v1/apps/:app_token/tables/:table_id/records`; body `{"fields": {...}}` | **Khớp** về đường dẫn; tham số chính thức tên **`app_token`** (bài gọi là Base ID) |
| Giới hạn request nên không lấy token mỗi lần | Create a record: giới hạn **50 request/giây**; lỗi `1254290` Request too fast; lỗi `1254291` **không hỗ trợ ghi đồng thời** vào cùng một bảng; mỗi lần thêm tối đa 500 bản ghi (lỗi `1254104`) | Lý do giới hạn tần suất là đúng hướng. Bổ sung: với "vài nghìn đơn/phút" nút thắt thực tế còn là **ghi đồng thời cùng bảng** (`1254291`) |
| Cách lưu token vào NocoDB, ghi "ghi đè" | n8n Docs — NocoDB node: Row → Create, Delete, Get, Get Many, Update. Màn hình: Update **yêu cầu primary key** | Create **thêm dòng mới** mỗi lần chạy; muốn một dòng token duy nhất cho mỗi app phải dùng **Update** (kèm primary key) như phần 07:49–08:30. Lời "ghi đè" của giảng viên chỉ đúng khi dùng Update |
| Lọc `(appId,eq,...)` | NocoDB docs — Filtering: tham số `where` dạng `(colName,operator,value)`; ví dụ `(colName,eq,colValue)` | **Khớp**; `eq` = bằng |
| Schedule Trigger "Seconds Between Triggers" = 6000 | n8n Docs — Schedule Trigger: Seconds interval; workflow phải được **publish/activate**; từ n8n 2.45.0 khoảng Seconds/Minutes tính từ lúc publish | **Khớp**. Bật workflow (frame 026 Active) là bắt buộc để lịch chạy |
| Webhook đẩy dữ liệu về; HTTP Request POST JSON | n8n Docs — Webhook (test URL vs production URL); HTTP Request (Send Headers/Body, Using JSON) | **Khớp**. Webhook thật nên bật xác thực (Header/Basic/JWT) hoặc IP allowlist — bổ sung, bài không đề cập |
| NocoDB làm "data table" | [Bài 29](bai-29-dung-automation-nocode-ket-hop-voi-data-table.md): NocoDB nay dùng Sustainable Use License, gói Free 1.000 record/1.000 API/tháng; n8n có sẵn **Data tables** | Bổ sung: bảng token này chỉ cần vài dòng nhưng mỗi lần ghi bản ghi đều đọc NocoDB → gói Free **1.000 API/tháng** có thể không đủ; cân nhắc n8n **Data tables** hoặc tự host |
| Lưu `appSecret` + token trong bảng | (thực hành bảo mật) | [INFERENCE] App Secret là bí mật dài hạn; để trong bảng NocoDB là rủi ro hơn token 2 giờ. Nên giữ trong **Credentials** n8n (như [Bài 27](bai-27-midset-toi-uu-workflow.md)) và hạn chế quyền truy cập bảng |

Nguồn: [Lark — tenant_access_token (custom app)](https://open.larksuite.com/document/ukTMukTMukTM/ukDNz4SO0MjL5QzM/auth-v3/auth/tenant_access_token_internal); [Lark — app_access_token (custom app)](https://open.larksuite.com/document/ukTMukTMukTM/ukDNz4SO0MjL5QzM/auth-v3/auth/app_access_token_internal); [Lark — Obtain access tokens](https://open.larksuite.com/document/server-docs/getting-started/api-access-token/app-access-token-development-guide); [Lark — Create a record (Base)](https://open.larksuite.com/document/server-docs/docs/bitable-v1/app-table-record/create); [n8n Docs — NocoDB node](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.nocodb); [n8n Docs — Schedule Trigger](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.scheduletrigger); [n8n Docs — HTTP Request](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest); [n8n Docs — Webhook](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook); [NocoDB — Filtering](https://nocodb.com/docs/apis/filtering).

Chưa đối chiếu: cách lấy `baseId`/`tableId` từ URL Base (chỉ thấy trên tài liệu nội bộ của giảng viên), mục 18.3/18.4 (đọc/cập nhật bản ghi) — **chưa xác minh**.

## 9. Nội dung xác nhận hoặc bổ sung từ màn hình

- Tài liệu Lark của giảng viên (frame 004, 006, 039), cấu hình HTTP Request (URL/JSON/Header), node Edit Fields, NocoDB Create/Update/Get Many, bảng `token lark` trong NocoDB, Schedule Trigger 6000 giây, canvas cuối — chỉ có trên màn hình, đã chép ở mục 3–6.
- Số liệu `expire` 7200 và 7052 đọc từ frame 012, 023, 027, 030 (transcript chỉ nghe "720"/"7.052").
- **Không chép:** App ID, App Secret, access token (`t-...`), Base ID/Table ID (đã che `****` trên màn hình), tên workspace/email NocoDB, giá trị filter `appId` thật; trang tài liệu Lark nội bộ có thêm tên/ảnh đại diện người bình luận — bỏ qua.
- Đầu và cuối video có ~1 giây cửa sổ Bandicam đè lên — bỏ qua.

## 10. Điểm đã xác minh / cần xem lại

- "Locksuit", "Luck", "LUCK", "Larksuite" = **Lark/Larksuite**; "Base/bay/bây/page" = **Base** (Lark Base); "No Code DB", "NoCoDV", "CondoCoreDB", "local DB" = **NocoDB**; "Webhub" = **Webhook**; "nốt" = node; "Google Follow/bộ follow" = workflow; "asset token" = access token; "App Script" = **App Secret**.
- "InfoAppDevLuck" [02:22] = node `app dev lark` (frame 009); "ghét túc cần lắc" [03:13] = `Get token lark` ("ghét" = get, "túc cần" = token).
- "720" [03:51] = **7200**; "7.052" [06:09] = **7052** (frame 023); "GED" [07:54] = Get; "Upload Round" [08:06] = Update a row; "GetManyRaw" [10:22] = Get Many (Row); "FQ" [10:53] = **`eq`**; "18.2" [11:24] = mục 18.2 của tài liệu; "http://bot.html" [11:35] = HTTP Request; "NoCodeDP 1" [11:54] = node NocoDB1; "Vision" [12:22] = Expression ⚠; "REST" [11:54] ⚠ không rõ.
- "TokenLuck" [04:34] ⚠ — frame 016 cho thấy bảng tên `token lark`.
- ⚠ [04:02] đơn vị `expire` ("mili giây") sai — chính thức là giây (mục 8).
- ⚠ [06:23] lúc đầu nói "1,5 giờ" rồi chuyển sang 6000 giây — frame 025 xác nhận **6000 giây**.
- ⚠ Frame 028: bảng có cột `appId`, `appSecret` nhưng không thấy bước thêm; frame 026–027 node Create mới chỉ có field `access token`.
- ⚠ Giá trị JSON body (frame 044) vẫn là mẫu `name/phone/email`; video không quay cảnh ghi một bản ghi thật thành công (HTTP Request chưa được test — canvas frame 046 chỉ node NocoDB1 có dấu tick).
- ⚠ Node Create chạy mỗi 6000 giây sẽ thêm dòng mới; video không quay cảnh chuyển sang Update hoàn chỉnh (chỉ mở form Update, frame 030).
- "Tiếng 2 giờ", "ghi đè nó sẽ ghi vào cái con local DB" [06:51–07:06] = lời giảng không mạch lạc; ý hiểu: mỗi ~2 giờ ghi token mới vào NocoDB.
