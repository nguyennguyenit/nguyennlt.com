---
title: 'Claude Code là gì? Cách chạy, vòng lặp agentic, CLAUDE.md và lệnh /compact'
seoTitle: 'Claude Code là gì? Cách chạy, bộ nhớ và lệnh /compact'
description: 'Tổng quan về Claude Code: giao diện làm việc, cách vận hành, tệp CLAUDE.md, chế độ quyền, lệnh /compact và /usage theo tài liệu Anthropic.'
pubDatetime: 2026-12-18
category: AI
tags: ['AI coding', 'AI Agent', 'vibe coding', 'agentic engineering']
draft: false
featured: false
author: nguyennlt
ogImage: /images/blog/claude-code-la-gi/cc-vong-lap-agent.webp
lang: vi
---

> **Trả lời nhanh:** Claude Code là công cụ giúp xây dựng tính năng, sửa lỗi, tạo commit và pull request, chạy trên Terminal.
> - **Claude Code CLI là gì?** Đây là giao diện dòng lệnh cho phép dùng pipe, script và tự động hóa qua CLI.
> - **Mã nguồn có bắt buộc chạy trên đám mây không?** Không, bạn có thể dùng giao diện web trong khi việc thực thi và tệp vẫn ở máy cục bộ.
> - **Agent tự sửa mã có kiểm soát được không?** Có, bạn có thể kiểm soát thao tác qua các chế độ quyền như Auto, Manual, Accept edits và Plan.
> - **Compact Claude Code là gì?** Đó là lệnh `/compact` chạy ở cuối phiên để thay hội thoại bằng một bản tóm tắt có cấu trúc.

Nhiều bạn mới nghe tới Claude Code thường hình dung nó giống khung chat quen thuộc trên trình duyệt, chỉ khác ở chỗ viết mã nhiều hơn. Nhưng vừa đọc hướng dẫn sử dụng, gặp một loạt tên như CLI, `CLAUDE.md`, chế độ quyền hay `/compact` là bắt đầu thấy ngợp.

Bài này giúp bạn hiểu thực tế Claude Code là gì và chạy ở đâu. Bạn cũng sẽ nắm rõ vòng lặp làm việc, cách giữ ngữ cảnh bằng bộ nhớ và các chế độ quyền. Phần cuối bài trình bày thêm về lệnh `/compact`, lệnh `/usage` và phần hỏi đáp thường gặp.

## Claude Code là gì và chạy ở đâu?

Claude Code có thể đọc tệp, sửa mã, chạy lệnh shell, xây dựng tính năng, sửa lỗi và tạo commit cùng pull request.

### Giao diện làm việc và hệ điều hành hỗ trợ

Theo [tài liệu tổng quan chính thức của Anthropic](https://code.claude.com/docs/en/overview), Claude Code hỗ trợ chạy trên Terminal. Với trình soạn thảo mã, tài liệu nêu tùy chọn cài đặt cho Cursor.

### Claude Code CLI và môi trường thực thi

Khi tìm hiểu **claude code cli là gì**, tài liệu của Anthropic đề cập đến việc dùng Claude Code trên Terminal và làm việc qua CLI. Qua CLI, người dùng có thể tự động hóa công việc bằng pipe và script.

Bên cạnh đó, Claude Code có Cloud scheduled tasks (trước đây gọi là routines) chạy trên đám mây nên vẫn tiếp tục chạy ngay cả khi máy tính đã tắt. Nhóm Cloud scheduled tasks có thể kích hoạt qua API hoặc sự kiện GitHub.

Về môi trường thực thi, Claude Code cho phép dùng giao diện web trong khi việc thực thi và tệp vẫn nằm ở máy cục bộ:

| Môi trường thực thi | Nơi xử lý và lưu tệp | Điểm khác biệt chính |
|---|---|---|
| Remote Control | Việc thực thi và tệp vẫn ở máy cục bộ | Điều khiển phiên từ điện thoại hoặc trình duyệt |

### Những nhóm tác vụ chính Claude Code thực hiện được

Các tác vụ Claude Code thực hiện gồm xây dựng tính năng và sửa lỗi. Nếu quan tâm đến MCP, xem thêm bài [MCP là gì](/ai/mcp-la-gi).

Bên cạnh đó, Claude Code có thể tạo commit và pull request. Công cụ cũng cho phép chạy các agent song song và xây dựng agent tùy biến.

## Cách Claude Code làm việc và các nhóm công cụ

Trong vòng lặp công cụ của mình, Claude Code có thể chạy bộ test để xem phần nào đang lỗi. Nếu muốn xem cấu trúc tổng quát của cơ chế này, bạn có thể đọc thêm bài [Agent Loop là gì](/ai/agent-loop-la-gi).

![Sơ đồ vẽ tay bốn khối nối thành vòng lặp bằng mũi tên xanh: khối vàng 1. Tìm & đọc có kính lúp ghi Đọc tệp, tìm regex, đọc lỗi; khối xanh dương 2. Lập kế hoạch có checklist ghi Đọc CLAUDE.md và ngữ cảnh; khối xanh lá 3. Sửa mã có bút chì ghi Chỉnh sửa và tạo tệp; khối đào 4. Chạy test có bánh răng và dấu tích ghi Chạy lệnh shell và kiểm chứng; mũi tên đỏ nét đứt quay lại bước 1 ghi Còn lỗi thì lặp lại.](/images/blog/claude-code-la-gi/cc-vong-lap-agent.webp)

_Vòng lặp agentic của Claude Code: tìm và đọc mã, lập kế hoạch theo ngữ cảnh, sửa tệp rồi chạy test để kiểm chứng._

Theo [tài liệu cách Claude Code hoạt động](https://code.claude.com/docs/en/how-claude-code-works), công cụ trong vòng lặp có bước chạy bộ test để xem phần nào đang lỗi:
1. Chạy bộ test để xem phần nào đang lỗi.

Về phạm vi thao tác, những việc bạn có thể làm từ dòng lệnh thì Claude cũng có thể làm được.

### Các nhóm công cụ trong bộ đồ nghề của Claude Code

Các nhóm công cụ của Claude Code bao gồm thao tác tệp, tìm kiếm mã, thực thi lệnh và tra cứu web.

| Nhóm công cụ | Việc thực hiện |
|---|---|
| Thao tác tệp | Đọc tệp, sửa mã, tạo tệp mới, đổi tên và sắp xếp lại |
| Tìm kiếm mã | Tìm tệp theo mẫu, tìm nội dung bằng regex, khám phá codebase |
| Thực thi lệnh | Chạy lệnh shell, khởi động server, chạy bộ test, dùng git |
| Tra cứu web | Tìm kiếm web, tải tài liệu và tra thông báo lỗi |

## CLAUDE.md và auto memory là gì?

Mỗi lần mở phiên làm việc mới, bạn sẽ không muốn gõ lại từng quy ước đặt tên hay cách chạy dự án từ đầu. Trong Claude Code, bạn có thể dùng tệp `CLAUDE.md` viết sẵn để tạo ngữ cảnh lâu dài, bên cạnh phần `MEMORY.md` được nạp đầu phiên khi bật auto memory.

### Tệp CLAUDE.md và AGENTS.md

Theo [tài liệu quản lý bộ nhớ](https://code.claude.com/docs/en/memory), `CLAUDE.md` là tệp chứa các hướng dẫn do bạn viết để cung cấp ngữ cảnh lâu dài cho Claude. Nếu kho mã nguồn đang dùng sẵn tệp `AGENTS.md`, Claude cũng có thể đọc tệp đó thay cho `CLAUDE.md`.

Khi mới bắt đầu chưa biết viết gì vào tệp, bạn có thể gõ lệnh `/init` để tạo tệp `CLAUDE.md` khởi đầu cho dự án. Trong quá trình sử dụng, một trường hợp bổ sung vào `CLAUDE.md` là khi Claude mắc lại cùng một lỗi lần thứ hai:
- Claude lặp lại cùng lỗi đó lần thứ 2.

### Auto memory

Cùng với `CLAUDE.md`, auto memory nằm trong nhóm thành phần được nạp vào ngữ cảnh trước khi bạn gõ gì. Khi bật auto memory, 200 dòng đầu hoặc 25KB đầu của tệp `MEMORY.md` (tùy ngưỡng nào tới trước) được nạp ngay ở đầu phiên.

| Điểm đối chiếu | CLAUDE.md | Auto memory |
|---|---|---|
| Ai tạo nội dung | Do người dùng viết, hoặc khởi tạo bằng `/init` | — |
| Vai trò chính | Hướng dẫn do bạn viết để tạo ngữ cảnh lâu dài cho Claude | — |
| Ngưỡng nạp đầu phiên | Nạp vào ngữ cảnh trước khi người dùng gõ gì | 200 dòng đầu hoặc 25KB đầu khi bật auto memory |

## Các chế độ quyền và cách kiểm soát khi agent sửa mã

Để kiểm soát những gì Claude có thể làm, Claude Code có các chế độ quyền như Auto, Manual, Accept edits và Plan.

![Sơ đồ vẽ tay bốn cột pastel: cột xanh dương Auto có khiên dấu tích ghi Bộ phân loại nền chặn rủi ro; cột vàng Manual có người que giơ tay ghi Hỏi trước mọi sửa tệp và lệnh; cột xanh lá Accept edits có bút chì ghi Tự sửa tệp, vẫn hỏi lệnh ngoài; cột đào Plan có checklist ghi Khảo sát và đề xuất trước khi làm; băng nét đứt bên dưới ghi Nhấn Esc để dừng ngay bất cứ lúc nào.](/images/blog/claude-code-la-gi/cc-che-do-quyen.webp)

_Bốn chế độ quyền của Claude Code từ Auto, Manual, Accept edits đến Plan giúp kiểm soát mức tự chủ khi agent thao tác mã nguồn._

| Chế độ quyền | Cách kiểm soát thao tác | Phạm vi áp dụng và điều kiện |
|---|---|---|
| Auto | Bộ phân loại chạy nền rà soát hầu hết thao tác và chặn thao tác rủi ro thay vì hỏi từng bước | Mặc định từ bản v2.1.283 trở lên cho terminal tương tác và VS Code |
| Manual | Hỏi xác nhận người dùng trước khi sửa tệp và chạy lệnh shell | — |
| Accept edits | Tự sửa tệp và chạy lệnh hệ thống tệp phổ biến như `mkdir` mà không hỏi | Ngoài phiên cloud vẫn hỏi lại với lệnh khác không phải chỉ đọc |
| Plan | Trong chế độ Plan, Claude khảo sát và đề xuất kế hoạch trước khi bắt đầu công việc | — |

### Can thiệp khi Claude đang chạy bằng cách nào?

Khi Claude đang chạy, bạn có thể dừng ngay lập tức để Claude hủy thao tác và chờ chỉ dẫn tiếp theo. Nếu thấy công cụ đi lệch hướng, nhấn `Esc` để dừng Claude ngay lập tức và hủy tool call đang chạy.

Để dễ hình dung cách phối hợp này, xét một tình huống giả định khi bạn nhờ agent sửa lỗi hiển thị trên web. Khi thao tác đang chạy, bạn nhấn `Esc` để dừng Claude ngay lập tức; tool call đang chạy bị hủy và Claude chờ chỉ dẫn tiếp theo của bạn. Còn với chế độ Plan, Claude khảo sát và đề xuất kế hoạch trước khi bắt đầu công việc.

## Cửa sổ ngữ cảnh, lệnh /compact và lệnh /usage

Khi nghiên cứu bằng subagent, việc đọc tệp lớn được tách sang cửa sổ ngữ cảnh riêng để không đi vào cửa sổ ngữ cảnh chính của bạn. Trước khi bạn gõ bất cứ điều gì, `CLAUDE.md`, auto memory, tên công cụ MCP và mô tả skill đều đã được nạp vào ngữ cảnh.

![Sơ đồ vẽ tay ba khối nối từ trái sang phải: khối vàng Đầu phiên có checklist System prompt, CLAUDE.md, Auto memory, MCP và skills; khối đào Khi phiên dài có ô đỏ Đọc nhiều tệp làm đầy ngữ cảnh và mũi tên tách xuống ô nét đứt Subagent dùng context riêng; khối xanh lá Chạy /compact có chổi quét và dấu tích ghi Tóm tắt hội thoại và Nạp lại CLAUDE.md từ đĩa; băng nét đứt bên dưới ghi Dùng /usage để xem mức tiêu thụ.](/images/blog/claude-code-la-gi/cc-context-va-compact.webp)

_Quản lý context window trong Claude Code bằng subagent cho tác vụ đọc nhiều tệp, /compact để nén hội thoại và /usage để theo dõi mức dùng._

### Context window nạp gì từ đầu và vai trò của subagent

Trước khi người dùng gõ bất kỳ nội dung nào, `CLAUDE.md`, auto memory, tên công cụ MCP và mô tả skill đều được nạp vào ngữ cảnh.

Subagent xử lý phần nghiên cứu trong cửa sổ ngữ cảnh riêng, nên việc đọc các tệp lớn không đi vào cửa sổ ngữ cảnh của bạn. Kết thúc phần việc đó, chỉ bản tóm tắt và một phần metadata nhỏ được trả về.

### Compact Claude Code là gì và lệnh /compact giữ lại gì?

Nếu bạn đang tìm hiểu **compact claude code là gì**, đó là thao tác chạy `/compact` ở cuối phiên để thay thế hội thoại bằng một bản tóm tắt có cấu trúc. Theo [tài liệu về cửa sổ ngữ cảnh](https://code.claude.com/docs/en/context-window), lệnh `/compact` thay thế hội thoại hiện tại bằng bản tóm tắt có cấu trúc.

Phần lớn nội dung khởi đầu được nạp lại tự động, còn tệp `CLAUDE.md` ở gốc dự án và các quy tắc không giới hạn đường dẫn tồn tại sau compaction.

### Lệnh /usage

Để xem phân bổ mức sử dụng gần đây của gói, bạn có thể dùng lệnh `/usage`. Theo [tài liệu theo dõi chi phí](https://code.claude.com/docs/en/costs), lệnh `/usage` hiển thị tỷ lệ phần trăm mức sử dụng gần đây phân bổ theo skills, subagents, plugins và từng MCP server riêng lẻ.

Mỗi dòng trong phần phân bổ mức dùng bắt đầu bằng tỷ lệ mức dùng gần đây, ít nhất 10%, ví dụ `25% Trim ~/code/api/CLAUDE.md · 49k tokens per request`.

Với các gói Pro, Max và Ultra, `/usage` hiển thị mức chi tiêu tháng hiện tại, đối chiếu với hạn mức chi tiêu tháng khi bạn đã đặt hạn mức.

## Giới hạn cần biết và cách kiểm tra khi gặp sự cố

Tính năng định tuyến tác vụ từ nhóm chat được nêu cho gói Team và Enterprise, còn lệnh `/doctor` chạy kiểm tra thiết lập để chẩn đoán các sự cố cài đặt, cấu hình và có thể sửa chúng.

Trước hết, tài liệu nêu tính năng định tuyến tác vụ từ nhóm chat trên gói Team và Enterprise:
- Trên gói Team và Enterprise, bạn có thể định tuyến tác vụ từ nhóm chat bằng cách gắn thẻ `@Claude` trong Slack kèm báo cáo lỗi để nhận lại pull request.

Khi gặp lỗi cài đặt hoặc cấu hình không chạy như ý, bạn có thể gõ lệnh `/doctor`. Lệnh này kiểm tra, chẩn đoán sự cố cài đặt, cấu hình và có thể tự sửa lỗi.

Trước khi đưa agent vào dự án thật, bạn có thể tự đặt ra vài câu hỏi sau:
- Dự án này đã có bộ test tự động hoặc git để đối chiếu khi AI sửa nhầm chưa?
- Công việc sắp giao có nằm ở mức chỉ muốn xem đề xuất trước thay vì sửa thẳng tệp không?

## Câu hỏi thường gặp

### Claude Code CLI là gì?

Claude Code hỗ trợ chạy trên Terminal và dùng pipe, script để tự động hóa qua CLI.

### Compact Claude Code là gì và có làm mất CLAUDE.md không?

Lệnh `/compact` được chạy ở cuối phiên để thay thế hội thoại bằng một bản tóm tắt có cấu trúc. Phần lớn nội dung khởi đầu tự động nạp lại, còn `CLAUDE.md` ở gốc dự án và các quy tắc không giới hạn đường dẫn tồn tại sau compaction.

### Claude Code có cài được trên Cursor và JetBrains không?

Tài liệu nêu tùy chọn cài đặt cho Cursor.

### CLAUDE.md khác gì AGENTS.md?

`CLAUDE.md` là tệp chứa các hướng dẫn bạn viết để cung cấp ngữ cảnh lâu dài cho Claude, còn `AGENTS.md` là tệp trong kho mã nguồn mà Claude cũng có thể đọc thay cho `CLAUDE.md`.

### Khi cài đặt hoặc cấu hình gặp lỗi thì kiểm tra bằng lệnh nào?

Bạn dùng lệnh `/doctor` để kiểm tra, chẩn đoán sự cố cài đặt hoặc cấu hình và để công cụ tự sửa nếu hỗ trợ.

## Kết luận

- **Điểm chạy và môi trường:** Claude Code chạy trên Terminal, có tùy chọn cài đặt cho Cursor và hỗ trợ dùng giao diện web trong khi việc thực thi cùng tệp vẫn ở máy cục bộ.
- **Thao tác mã và kiểm thử:** Công cụ có thể đọc tệp, sửa mã, tạo tệp mới, đổi tên, sắp xếp lại và chạy bộ test để xem phần nào đang lỗi.
- **Ngữ cảnh và kiểm soát thao tác:** `CLAUDE.md` cung cấp ngữ cảnh lâu dài, 200 dòng đầu hoặc 25KB đầu của `MEMORY.md` (tùy ngưỡng nào tới trước) được nạp đầu phiên khi bật auto memory, còn các chế độ như Auto, Manual, Accept edits và Plan kiểm soát hành động của Claude.
- **Tóm tắt phiên và theo dõi mức dùng:** Lệnh `/compact` thay hội thoại bằng bản tóm tắt có cấu trúc và tự động nạp lại phần lớn nội dung khởi đầu, còn `/usage` hiển thị tỷ lệ mức sử dụng gần đây phân bổ theo skills, subagents, plugins và từng MCP server.

Trước khi đưa Claude Code vào dự án thật, bạn đã có sẵn quy ước trong `CLAUDE.md` chưa? Bạn sẽ bắt đầu bằng chế độ Plan hay dùng chế độ mặc định?

Nếu quan tâm đến Harness Engineering, xem thêm bài [Harness Engineering là gì](/ai/harness-engineering-la-gi). Nếu muốn nhìn kỹ mặt rủi ro khi giao AI viết mã, xem thêm bài [Vibe coding là gì](/ai/vibe-coding-la-gi).
