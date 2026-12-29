# Danh mục màn hình Stitch

CB-003B / T23. Ánh xạ dưới đây là kết quả phân tích. Các quyết định triển khai cần Project Owner duyệt.

## Phạm vi và quy ước

- Đối chiếu 14 thư mục, 14 `code.html`, 14 `screen.png` và 1 tài liệu Citrus Bridge. PNG S01–S08 rộng 1440 px, S09–S14 rộng 1280 px. S05 cao 1025 px, các ảnh còn lại cao 1024 px.
- Có 12 màn hình hoặc biến thể thuộc luồng Core và 2 bản mẫu mở rộng. P1 là luồng demo chính và các trạng thái cần để kiểm chứng, P2 là thao tác quản lý bổ sung của Core, P3 là mở rộng có điều kiện. Mức ưu tiên này dành cho prototype.
- Developer và Workspace Owner có thể là cùng một người trong phạm vi workspace cá nhân. Actor và điều kiện truy cập mô tả ý định nghiệp vụ hoặc ngữ cảnh giả lập. Kiểm tra quyền và phiên thực tế sẽ do backend xác minh.
- Đối chiếu phạm vi chức năng với [PROJECT_SCOPE.md](../../00-project/PROJECT_SCOPE.md). Các route đề xuất nằm trong [UI_IMPLEMENTATION_PLAN.md](UI_IMPLEMENTATION_PLAN.md).

## S01 — Sign In

**F01 · P1 · Trang Auth**

Khách chưa có phiên chọn Sign In hoặc Create Account. Form có email, mật khẩu, nút hiện mật khẩu và Remember this device. Mẫu có trạng thái mặc định và lỗi sai thông tin. Trường Full name có trong biến thể chung của HTML, nhưng ảnh Sign In không hiển thị trường này.

Input là email và mật khẩu giả lập. Thành công mở Overview của workspace mẫu, lỗi giữ form và hiển thị thông báo. Backend thật cần xác thực, cấp và thu hồi phiên, kiểm tra quyền. Cần chốt Remember this device và nội dung lỗi.

[HTML tham chiếu](stitch_contextbridge_ui_prototype/1._authentication_sign_in/code.html) · [Ảnh thiết kế](stitch_contextbridge_ui_prototype/1._authentication_sign_in/screen.png)

## S02 — Workspace Overview

**F02 chính · lối vào F03/F05–F08 · P1 · Trang workspace**

Developer/Owner trong workspace đang chọn xem workspace cards, readiness, quyết định gần đây và hướng dẫn luồng. Có workspace active/standby và số liệu Illustrative.

Input là workspace đang chọn hoặc thao tác chuyển workspace. Output là Overview và số liệu của đúng workspace. Add knowledge mở form, Build Context mở Studio, Manage workspaces mở S10. Backend cần danh sách workspace được phép truy cập, tóm tắt tri thức và quyết định theo workspace.

[HTML tham chiếu](stitch_contextbridge_ui_prototype/2._workspace_overview/code.html) · [Ảnh thiết kế](stitch_contextbridge_ui_prototype/2._workspace_overview/screen.png)

## S03 — Knowledge Hub

**F03/F04 · P1 · Trang workspace**

Developer/Owner trong workspace xem bảng Name, Type, Source, Version, Updated, Status, Actions. Có tìm theo tên/path, lọc loại và trạng thái, số nguồn và các hàng Ready, Processing, Superseded.

Input là workspace và bộ lọc. Output là danh sách đã lọc, không tự đổi workspace. Add, Inspect, Edit mở S04/S11 tương ứng. Empty & ingestion dẫn tới ví dụ S12 trong export. Backend cần truy vấn metadata, trạng thái xử lý và kiểm tra quyền.

[HTML tham chiếu](stitch_contextbridge_ui_prototype/3._knowledge_hub/code.html) · [Ảnh thiết kế](stitch_contextbridge_ui_prototype/3._knowledge_hub/screen.png)

## S04 — Add & Edit Knowledge

**F03/F04 · P1 · Form tạo/sửa**

Developer/Owner vào từ Hub hoặc Detail, cần document ID khi sửa. Form có paste hoặc upload .md/.txt, title, type, source reference, version, status, nội dung và preview chunk. Có Ready, Processing, Error, Retry.

Input là nội dung và metadata. Save & index mô phỏng lưu/đưa vào hàng đợi. Full detail mở S11. Backend cần validation, CRUD, xử lý chunk/embedding, retry và metadata phiên bản. Cần chốt ai có thể gán Approved, tính bắt buộc của version và hành vi quay lại sau khi lưu.

[HTML tham chiếu](stitch_contextbridge_ui_prototype/4._add_edit_knowledge/code.html) · [Ảnh thiết kế](stitch_contextbridge_ui_prototype/4._add_edit_knowledge/screen.png)

## S05 — Context Studio — Build

**F05/F06/F07 · P1 · Trang workspace**

Developer/Owner trong workspace nhập nhiệm vụ, ngân sách và bộ lọc. Mẫu có preset 1.500, 2.000, 4.000, danh sách ứng viên, score minh họa, checkbox, lý do loại Superseded và thanh ước tính.

Input là task, budget, scope và lựa chọn đoạn. Build tạo tập ứng viên giả lập, Assemble & review mở S06 với gói đủ điều kiện. Backend cần retrieval/ranking, tính token, policy chọn đoạn và truy vết. Cần chốt token budget tối thiểu và mẫu Approved-only có bao gồm Ready chưa duyệt hay không.

[HTML tham chiếu](stitch_contextbridge_ui_prototype/5._context_studio_build/code.html) · [Ảnh thiết kế](stitch_contextbridge_ui_prototype/5._context_studio_build/screen.png)

## S06 — Context Package Review & Export

**F07/F08, kiểm tra F06 · P1 · Trang review**

Developer/Owner cần gói thuộc workspace, được tạo từ Studio. Layout có thanh ngân sách, trình sửa Markdown, danh sách nguồn có path/version và nút Recalculate, Copy Markdown, Export. S06 cho thấy gói trong ngân sách.

Input là gói và phần sửa của người dùng. Output là nội dung có nguồn và copy/tệp .md hoặc .txt đề xuất. Back to Build trả về Studio. Backend cần lưu trạng thái/nội dung, phép đếm và truy vết. Token, dữ liệu ADR-014 và version trong export là mẫu minh họa.

[HTML tham chiếu](stitch_contextbridge_ui_prototype/6._context_package_review_export/code.html) · [Ảnh thiết kế](stitch_contextbridge_ui_prototype/6._context_package_review_export/screen.png)

## S07 — Package History

**F09 · P3 · Trang mở rộng có điều kiện**

Developer/Owner xem danh sách mẫu với nhiệm vụ, workspace, token/budget và ngày tạo, gắn Planned / v0.2. Inspect và Reuse mô tả hành động tương lai.

Input dự kiến là ID package hoặc workspace. Output dự kiến là nội dung đã lưu hoặc dữ liệu tái sử dụng trong Studio. Backend cần lưu lịch sử, snapshot nguồn và kiểm tra quyền. Danh sách mẫu dùng nhiều workspace. Cần chốt phạm vi xem lịch sử nếu F09 được giao.

[HTML tham chiếu](stitch_contextbridge_ui_prototype/7._package_history_v0.2_planned/code.html) · [Ảnh thiết kế](stitch_contextbridge_ui_prototype/7._package_history_v0.2_planned/screen.png)

## S08 — AI Playground & Evaluation

**F16/F10 · P3 · Trang mở rộng có điều kiện**

Developer/Owner xem ba cột No Context, All Docs, ContextBridge Package với trích đoạn đầu ra mẫu, token, latency và nhãn adherence. Mỗi cột đều mang nghĩa minh họa.

Input tương lai là nhiệm vụ, package, model và điều kiện so sánh. Output tương lai là kết quả thử và số liệu có phương pháp đo. Backend cần adapter LLM và cơ chế đánh giá khi được giao. Mẫu hiện tại không có phép gọi model hoặc benchmark thật.

[HTML tham chiếu](stitch_contextbridge_ui_prototype/8._ai_playground_evaluation_v0.2_planned/code.html) · [Ảnh thiết kế](stitch_contextbridge_ui_prototype/8._ai_playground_evaluation_v0.2_planned/screen.png)

## S09 — Create Account & Validation

**F01 · P2 · Trang Auth và các biến thể của form**

Khách chưa có phiên nhập họ tên, email, mật khẩu và xác nhận mật khẩu. Mẫu có valid, email đã tồn tại, mật khẩu không khớp và phiên hết hạn/unauthorized. Có gợi ý độ mạnh và nút hiện mật khẩu.

Input chỉ là dữ liệu giả lập. Output là lỗi theo trường hoặc mở workspace mẫu. Link Sign In quay về S01. Backend cần đăng ký, chính sách mật khẩu và xử lý phiên. Độ dài 12 và quy tắc ký tự trong mẫu cần xác nhận trước khi dùng làm quy tắc nghiệp vụ.

[HTML tham chiếu](stitch_contextbridge_ui_prototype/9._create_account_validation_f01/code.html) · [Ảnh thiết kế](stitch_contextbridge_ui_prototype/9._create_account_validation_f01/screen.png)

## S10 — Workspace Management

**F02 · P2 · Trang quản lý với form và xác nhận**

Developer/Owner ở phạm vi tài khoản xem danh sách cá nhân, chọn/mở workspace, tạo workspace, sửa tên/mô tả và chọn xóa. Export thể hiện empty, active, standby, edit và khối xác nhận xóa trong trang.

Input là workspace ID, tên, mô tả và xác nhận. Output mock là trạng thái mới hoặc thông báo mô phỏng. Overview mở S02. Backend cần CRUD và phân quyền, cùng quy tắc xóa liên đới tri thức/chunk/index. Cần chốt hành vi khi xóa workspace active và cách mở form tạo.

[HTML tham chiếu](stitch_contextbridge_ui_prototype/10._workspace_management_f02/code.html) · [Ảnh thiết kế](stitch_contextbridge_ui_prototype/10._workspace_management_f02/screen.png)

## S11 — Knowledge Detail & Source Management

**F03/F04, lối vào F05 · P2 · Trang chi tiết với xác nhận**

Developer/Owner cần document ID trong workspace hiện tại. Có metadata, Approved/Active, cảnh báo đề xuất kỹ thuật, danh sách chunks, nút Edit, Re-index, Use in Context Studio và khối xác nhận xóa trong trang.

Input là document ID và thao tác quản lý. Output là chi tiết hoặc chuyển Studio với nguồn được chọn trước theo đề xuất. Edit dùng S04, quay lại Hub dùng S03. Backend cần chi tiết/chunks, re-index, kiểm tra quyền và xóa dữ liệu chỉ mục nhất quán. Cần chốt quy tắc re-index và preselect.

[HTML tham chiếu](stitch_contextbridge_ui_prototype/11._knowledge_detail_source_management_f03_f04/code.html) · [Ảnh thiết kế](stitch_contextbridge_ui_prototype/11._knowledge_detail_source_management_f03_f04/screen.png)

## S12 — Knowledge Hub — Empty & Ingestion

**F03/F04 · P1 · Biến thể của Hub/form**

Developer/Owner trong workspace thấy onboarding rỗng, tệp không hỗ trợ hoặc rỗng bị từ chối, Processing, Indexing failed, queued retry và Ready. Các card trong export minh họa nhiều tình huống độc lập.

Input là tình trạng workspace hoặc lần ingest. Output là trạng thái, hướng sửa hoặc vào form, xem chi tiết hoặc retry. Backend cần xác thực định dạng và nguồn, trạng thái job và retry. Processing/Failed chưa được đưa vào retrieval. Không cần route riêng cho bảng trạng thái.

[HTML tham chiếu](stitch_contextbridge_ui_prototype/12._knowledge_hub_empty_ingestion_states_f03_f04/code.html) · [Ảnh thiết kế](stitch_contextbridge_ui_prototype/12._knowledge_hub_empty_ingestion_states_f03_f04/screen.png)

## S13 — Context Studio — Start & No Results

**F05/F06/F07 · P1 · Biến thể của Studio**

Developer/Owner có thể nhập task, dùng task gợi ý và ngân sách số nguyên dương. Có empty start, validation, loading và no results. Mẫu vô hiệu Build khi thiếu task, rồi cho retry, chỉnh bộ lọc hoặc thêm tri thức.

Input là task, budget và bộ lọc. Khi không có kết quả, output là thông báo và hành động phục hồi, không sinh gói hay nguồn giả. Backend cần trả kết quả rỗng và lỗi rõ ràng, trong workspace hiện tại. Tái sử dụng route Studio.

[HTML tham chiếu](stitch_contextbridge_ui_prototype/13._context_studio_start_no_results_f05_f07/code.html) · [Ảnh thiết kế](stitch_contextbridge_ui_prototype/13._context_studio_start_no_results_f05_f07/screen.png)

## S14 — Context Package — Budget & Export States

**F06/F08, gói từ F07 · P1 · Biến thể của Review**

Developer/Owner đã có package. Mẫu đối chiếu 2.320/2.000 token với 1.420/2.000, khóa copy/export khi vượt, chỉ ra ràng buộc bắt buộc có nguy cơ bị loại, và tách trích dẫn với ghi chú tự sửa.

Input là bản sửa, đoạn chọn và budget. Output trong ngân sách là trạng thái sẵn sàng và phản hồi copy/export. Nếu vượt, bỏ đoạn tùy chọn hoặc quay Studio tăng budget và tính lại. Backend cần xác thực ngân sách và trace. Định dạng, tokenizer và hành vi khi budget đúng bằng tổng cần chốt.

[HTML tham chiếu](stitch_contextbridge_ui_prototype/14._context_package_budget_export_states_f06_f08/code.html) · [Ảnh thiết kế](stitch_contextbridge_ui_prototype/14._context_package_budget_export_states_f06_f08/screen.png)

## Độ phủ F01–F16

| Feature | Mức ưu tiên sản phẩm | Màn hình hoặc bằng chứng thiết kế |
| --- | --- | --- |
| F01 Authentication | Core | S01, S09. Đăng xuất xuất hiện qua điều khiển tài khoản ở App Shell, chưa có màn hình riêng. |
| F02 Project Workspace | Core | S02, S10. |
| F03 Knowledge Hub | Core | S03, S04, S11, S12. |
| F04 Chunking & Embedding | Core | S03, S04, S11, S12 thể hiện trạng thái xử lý, chunk và retry. |
| F05 Retrieval & Ranking | Core | S05, S13. S11 là lối vào theo nguồn. |
| F06 Token Budget | Core | S05, S06, S13, S14. |
| F07 Context Package | Core | S05, S06, S13, S14. |
| F08 Preview, Edit & Export | Core | S06, S14. |
| F09 Context History | Có điều kiện | S07, Planned / v0.2. |
| F10 Context Evaluation | Có điều kiện | S08, so sánh minh họa. |
| F11 Analytics | Tương lai | Chưa có màn hình. Readiness của S02 là số liệu tổng quan workspace minh họa. |
| F12 GitHub Integration | Tương lai | Chỉ có nhãn Integrations ở một số sidebar. |
| F13 AI Agent / IDE Integration | Tương lai | Chỉ có nhãn Integrations. Copy/export của F08 phục vụ dùng gói thủ công. |
| F14 Team Workspace | Tương lai | Chưa có màn hình. S10 mô tả workspace cá nhân. |
| F15 TokenPilot | Tương lai | Chỉ có nhãn Planned trong một số sidebar. |
| F16 AI Playground | Có điều kiện | S08, Planned / v0.2. |

S04 dùng form chung cho create/edit. S10 và S11 đặt xác nhận xóa ngay trong trang. Có thể dùng thông báo nội tuyến như mẫu hoặc dialog khi trải nghiệm được duyệt. Export chưa quy định một drawer dùng chung. S12, S13, S14 là biến thể của Hub, Studio và Review. Các nút bật ví dụ trạng thái trong Stitch phục vụ xem thiết kế.
