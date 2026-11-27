import type { ConsentDescription } from "@cloudflare/workers-oauth-provider";

const ESCAPES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
export const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => ESCAPES[c]!);

/** Consent page from `describeConsent()`. Every interpolated value is escaped. */
export function renderConsent(desc: ConsentDescription, handle: string): string {
  const e = escapeHtml;
  const origin = desc.clientDomain ? `Tên miền đã xác minh: <strong>${e(desc.clientDomain)}</strong>` : "Ứng dụng tự đăng ký, chưa xác minh";
  const loopback = desc.redirectIsLoopback
    ? `<p class="warn">Ứng dụng chạy trên máy cục bộ. Mọi chương trình trên máy đó đều có thể nhận quyền truy cập; chỉ đồng ý nếu chính bạn vừa khởi động nó.</p>`
    : "";
  const scopes = desc.scope.length > 0 ? desc.scope.map((s) => `<li><code>${e(s)}</code></li>`).join("") : "<li><code>mcp:read</code></li>";
  return `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Cấp quyền truy cập</title>
<style>
body{font-family:system-ui,sans-serif;max-width:520px;margin:48px auto;padding:0 16px;color:#1d1f21;line-height:1.5}
.card{border:1px solid #d9dade;border-radius:8px;padding:20px}
.warn{background:#fff4d6;border-radius:6px;padding:8px 10px}
.actions{display:flex;gap:8px;margin-top:16px}
button{font:inherit;padding:8px 16px;border-radius:6px;border:1px solid #d9dade;background:#fff;cursor:pointer}
button[value=approve]{background:#2f5d8a;border-color:#2f5d8a;color:#fff}
</style>
</head>
<body>
<div class="card">
<h1>Cấp quyền đọc sơ đồ đa kênh</h1>
<p><strong>${e(desc.clientName)}</strong> muốn đọc dữ liệu sơ đồ qua MCP (chỉ đọc).</p>
<p>${origin}.</p>
<p>Mã truy cập sẽ được gửi tới: <strong>${e(desc.redirectHost)}</strong></p>
${loopback}
<p>Quyền yêu cầu:</p>
<ul>${scopes}</ul>
<form method="post" action="/authorize">
<input type="hidden" name="handle" value="${e(handle)}">
<div class="actions">
<button type="submit" name="decision" value="approve">Đồng ý</button>
<button type="submit" name="decision" value="deny">Từ chối</button>
</div>
</form>
</div>
</body>
</html>`;
}
