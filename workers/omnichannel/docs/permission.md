# Permission record

- Grantor: Giáp Đức Thắng, Founder Noti.vn (role source: https://noti.vn/about)
- Date: 2026-10-17 16:50–16:51
- Channel: Zalo
- Subject: framework marketing đa kênh (6 pha × 19 kênh) at https://go.noti.vn/cong-cu/framework-marketing-da-kenh
- Evidence: [`permission.png`](./permission.png)

## Conversation

16:50 — Request: "em ơi anh muốn dùng https://go.noti.vn/cong-cu/framework-marketing-da-kenh công cụ này để build lại em cho phép nhé"

16:50 — Reply: "Dạ oke a dùng thoải mái a ơi"

16:51 — Confirmation request, three points:

1. Được sao chép toàn bộ dữ liệu framework.
2. Chỉ dùng nội bộ, sau lớp đăng nhập.
3. Không cần ghi nguồn.

16:51 — Reply: "Ok a thoải mái đi a"

## Brand rule

The source brand may appear only in `docs/`, `scripts/import-noti.ts`, `src/import/**`, and test fixtures/tests that prove the scanners work; it must never appear in `data/`, `generated/framework.json`, `dist/`, or any `omni_*`/HTTP response. The rule covers the framework only: `kb/` and the owner-only `kb_*` tools hold the owner's notes from courses he bought, outside this permission. These outputs are scanned by `src/schema/patterns.ts` (Phase 2) and `scripts/scan-dist.ts` (Phase 7).
