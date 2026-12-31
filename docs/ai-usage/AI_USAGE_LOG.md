# Nhật ký sử dụng AI

## 2026-12-17 — CB-001

- **ChatGPT:** Hỗ trợ phân tích định hướng sản phẩm, xây dựng ngữ cảnh dự án, thiết kế cấu trúc repository và soạn prompt giao nhiệm vụ cho Codex. ChatGPT review tài liệu và kết quả dựa trên báo cáo, ảnh chụp và nội dung `AGENTS.md` do Project Owner cung cấp.
- **Codex:** Đọc yêu cầu từ Project Owner, kiểm tra trực tiếp workspace và Git, soạn tài liệu Phase 00 và tạo cấu trúc thư mục.
- **Project Owner:** Giao nhiệm vụ, cung cấp tài liệu và bằng chứng cho ChatGPT review, đồng thời quyết định nghiệm thu.
- **Đầu ra:** Tài liệu nền tảng, quy tắc làm việc với AI Agent, cấu hình repository và các thư mục dự kiến.
- **Kết quả kiểm chứng:** Đối chiếu 23 file với danh sách dự kiến, gồm 13 file `.gitkeep` rỗng. Xác minh 13 liên kết nội bộ, nội dung UTF-8, Git root tại ContextBridge, nhánh `main` và toàn bộ file ở trạng thái untracked. Đối chiếu Phase 00, phạm vi tương lai của TokenPilot và trạng thái đề xuất của stack giữa các tài liệu.
- **Giới hạn kiểm chứng:** CB-001 chỉ có tài liệu và cấu trúc repository. Nghiên cứu người dùng và kiểm thử ứng dụng chưa được thực hiện.
- **Review:** Project Owner đã chấp nhận nội dung CB-001 và yêu cầu các điều chỉnh cuối trong CB-001-R1 trước khi đóng nhiệm vụ.

## 2026-12-18 — CB-001-R1

- **Project Owner:** Xác nhận cấu trúc repository, tài liệu, định hướng sản phẩm và cách quản lý ngữ cảnh. Yêu cầu cập nhật quy tắc làm việc với AI, nhật ký sử dụng AI và trạng thái dự án.
- **Codex:** Cập nhật ba tài liệu theo yêu cầu và trực tiếp kiểm chứng repository.
- **Kết quả kiểm chứng:** Đã đối chiếu nội dung ba file với yêu cầu CB-001-R1 và xác minh 14 liên kết nội bộ trong 8 tài liệu Markdown. `git diff --check HEAD` không phát hiện lỗi whitespace. Git status và diff xác nhận chỉ ba tài liệu được yêu cầu có thay đổi, chưa stage.
- **Kết quả nghiệm thu:** Đã hoàn thành các kiểm tra để ghi nhận CB-001 là Accepted trong [PROJECT_STATUS.md](../00-project/PROJECT_STATUS.md). CB-002 đang chờ Project Owner giao.

## 2026-12-18 — CB-002A

- **Codex:** Đọc tài liệu Phase 00, kiểm tra trực tiếp workspace Windows và đối chiếu tài liệu chính thức để lập kế hoạch Technical Foundation. Các đề xuất phiên bản và kế hoạch đang chờ Project Owner review.
- **Repository trước cập nhật:** Git root tại ContextBridge, nhánh `main` theo dõi `origin/main`, HEAD `f25a573`, working tree sạch. CB-001 là Accepted. `frontend/`, `backend/` và `infrastructure/` chỉ có `.gitkeep`. Các file văn bản có LF trong index và working tree. `core.autocrlf=true` ở system và global, chưa có `.gitattributes`.
- **Công cụ:** Windows 11 x64 build 26300, Windows PowerShell 5.1.26100.10248, Git 2.55.0.windows.5. `java` và `javac` chạy bản 17.0.16, khớp với `JAVA_HOME`. Không tìm thấy `mvn` trên PATH. Node.js 22.18.0 và npm 11.7.0 chạy được. Docker CLI 29.7.2 và Compose v5.4.0 chạy được. Docker Engine chưa xác minh được vì context `desktop-linux` không kết nối được qua named pipe.
- **Cổng TCP:** `[::1]:5173` do `node` (PID 11556) lắng nghe, `127.0.0.1:8080` do `java` (PID 8944) lắng nghe. Chưa thấy socket Listen hoặc Bound ở `5432`, `5174` và `8081` tại lúc kiểm tra.
- **Giới hạn kiểm chứng:** Đối chiếu yêu cầu runtime và metadata phiên bản từ nguồn chính thức. Chưa chạy build, resolve dependency, Docker image hoặc kết nối database của ContextBridge. Chỉ cập nhật nhật ký này.

## 2026-12-18 — Cập nhật quyết định về công cụ build backend

- **Project Owner:** Phê duyệt Gradle thay Maven, Kotlin DSL (`build.gradle.kts`) và Gradle Wrapper. Tiếp tục dùng Java 21, Spring Boot và định hướng Modular Monolith. Backend bắt đầu dưới dạng Gradle single-project build. Chỉ xem xét Gradle multi-project build khi có nhu cầu thực tế.
- **Codex:** Ghi quyết định và lý do vào [TECH_STACK.md](../00-project/TECH_STACK.md) và [DECISION_LOG.md](../adr/DECISION_LOG.md). CB-002B không bao gồm khởi tạo backend. Các yêu cầu frontend và phạm vi đã giao của CB-002B tiếp tục áp dụng.
- **Kết quả kiểm chứng:** Đối chiếu nội dung ba tài liệu với quyết định của Project Owner. `git diff --check` không phát hiện lỗi whitespace. Git status chỉ ghi nhận ba tài liệu được yêu cầu. `frontend/` và `backend/` đều chỉ có `.gitkeep`.
- **Việc cần xác minh trước CB-002C:** Kiểm tra phiên bản Gradle dự kiến với Java 21, phiên bản Spring Boot dự kiến và định hướng tích hợp Spring AI. Chưa chốt phiên bản Gradle trong lần cập nhật tài liệu này.

## 2026-12-18 — CB-002B Frontend Foundation

- **Project Owner:** Nghiệm thu CB-002A và xác nhận Cross-session Context Test đạt yêu cầu định tính trên cả 8 tiêu chí. Kết quả cho thấy AI Agent có thể tái tạo ngữ cảnh từ repository. Khả năng ghi nhớ toàn bộ hội thoại giữa các phiên nằm ngoài kết luận của thử nghiệm.
- **Codex:** Kiểm tra metadata phiên bản ổn định và các ràng buộc Node.js, peer dependency trước khi cài đặt. Khởi tạo React SPA với hai trang nền tảng, tích hợp Tailwind CSS, cấu hình kiểm tra mã nguồn và chuẩn hóa line ending. Ghi phiên bản thực tế trong [TECH_STACK.md](../00-project/TECH_STACK.md).
- **Kiểm chứng cài đặt và build:** `npm ci --engine-strict --strict-peer-deps`, `npm run lint`, `npm run format:check`, `npm run typecheck` và `npm run build` đều thành công. `npm ls --depth=0` xác nhận các dependency trực tiếp.
- **Kiểm chứng trình duyệt:** Vite khởi chạy tại `localhost:5174`. Chrome headless hiển thị Home và NotFound, giữ NotFound khi tải lại đường dẫn lồng nhau, điều hướng về Home trong SPA và áp dụng CSS Tailwind. Phiên Vite thứ hai báo lỗi khi cổng 5174 đã được dùng.
- **Kiểm chứng repository:** `git diff --check` và kiểm tra whitespace bổ sung cho file mới đều đạt. `git check-attr` và `git hash-object` xác nhận quy tắc line ending và bảo toàn mẫu nhị phân. Thư mục backend vẫn chỉ có `.gitkeep`. CB-002B đang chờ Project Owner review.

## 2026-12-29 — CB-003B / T23

- **Project Owner:** Xác nhận CB-002B và CB-003A là Accepted, CB-002C chưa bắt đầu. Chọn Stitch Citrus Bridge và thứ tự mock trước tích hợp backend. Xác nhận phạm vi Core, mở rộng có điều kiện và tương lai cho F01–F16.
- **Codex:** Đọc tĩnh 14 HTML và Design System Markdown, đối chiếu trực quan 14 PNG. Đọc đặc tả trên Google Docs và nội dung báo cáo quản lý trên Google Drive. Dự án Stitch trực tuyến chưa đọc được qua công cụ truy cập. Bản export local là nguồn thiết kế đã kiểm chứng.
- **Đầu ra:** [Danh mục màn hình](../03-design/ui-ux/UI_SCREEN_INVENTORY.md), [phân tích Design System](../03-design/ui-ux/UI_DESIGN_SYSTEM.md) và [kế hoạch triển khai](../03-design/ui-ux/UI_IMPLEMENTATION_PLAN.md). Đồng bộ trạng thái nghiệm thu, tầm nhìn, backlog và các quyết định đã xác nhận. Kiến trúc UI, route và mock data là đề xuất.
- **Kiểm chứng:** Đối chiếu mã T07 và T22–T28 với báo cáo quản lý. Kiểm tra liên kết nội bộ, Git diff, whitespace và so sánh SHA-256 của 29 tệp Stitch trước và sau cập nhật. CB-003B hoàn thành và chờ Project Owner review.

## 2026-12-29 — CB-004A / T24

- **Project Owner:** Nghiệm thu CB-003B, xác nhận Citrus Bridge, hướng feature-oriented với workspace-scoped routing, sidebar/drawer và dialog xác nhận xóa. Làm rõ ba trục trạng thái tri thức, ngân sách và ưu tiên Markdown/Copy to Clipboard.
- **Codex:** Đối chiếu đặc tả, đọc quy chuẩn và export Stitch, triển khai token Tailwind CSS 4, global styles, Button, Input, Textarea, Card, Badge, FormField và preview `/design-system`. CB-004A dành cho Design System và preview nội bộ. Nghiệp vụ và App Shell thuộc các nhiệm vụ sau.
- **Kiểm chứng:** `npm run lint`, `npm run typecheck`, `npm run format:check` và `npm run build` đạt. Chrome headless kiểm tra preview, Home và NotFound ở localhost:5174. Đã đối chiếu computed styles, validation, disabled, Tab/Shift+Tab/Space, reduced motion và overflow tại 1440, 390 và 320 px. Trình duyệt không ghi lỗi JavaScript. Có một phản hồi 404 cho favicon.
- **Giới hạn:** Máy kiểm tra dùng fallback hệ thống, vì dự án chưa đóng gói font Manrope, Inter và JetBrains Mono. Đã đối chiếu giấy phép SIL OFL 1.1. CB-004A hoàn thành và chờ Project Owner review.

## 2026-12-29 — CB-004B / T25

- **Project Owner:** Nghiệm thu CB-004A. Giữ stack và cổng 5174, phê duyệt WOFF2 self-hosted, favicon/wordmark Stitch, App Layout, Auth Layout tách riêng và workspace-scoped routing với drawer ở màn hẹp.
- **Codex:** Đối chiếu Stitch S01, S02, S03, S05 và S09. Triển khai logo, favicon, sáu tệp WOFF2 và ba thông báo OFL, layout dùng chung, breadcrumb, sidebar/drawer và bảy màn hình placeholder. Chỉ chấp nhận workspace ID và package ID demo đã khai báo. Tính năng Planned hiển thị dưới dạng nhãn tĩnh. [Route map thực tế](../03-design/ui-ux/UI_IMPLEMENTATION_PLAN.md) · [Font và nhận diện](../03-design/ui-ux/UI_DESIGN_SYSTEM.md)
- **Kiểm chứng:** `npm run lint`, `npm run typecheck`, `npm run format:check`, `npm run build` đạt. Chrome headless xác nhận các route, tải lại, NotFound với ID lạ, active state, breadcrumb, sidebar 248 px và drawer ở 1440×900, 1024×768, 390×844, 320×800. Kiểm tra Escape, focus, chuyển route, khóa nền, font thực tế và favicon thành công. Không thấy tràn ngang, lỗi JavaScript hoặc tài nguyên lỗi khi kiểm tra.
- **Bàn giao:** CB-004B Completed — Pending Project Owner Review. Nhiệm vụ dự kiến sau review là CB-004D Part 1 / T27 để chuẩn bị fixture dùng chung. T27 và F01–F16 chưa được nghiệm thu từ công việc layout.

## 2026-12-31 — CB-004D Part 1 / T27

- **Project Owner:** Nghiệm thu CB-004B / T25 và giao bộ shared mock fixtures phục vụ CB-004C. Các tinh chỉnh navigation, ngôn ngữ và Auth Layout được xem xét ở Core UI Screens.
- **Codex:** Đối chiếu Stitch với quyết định hiện hành. Tạo TypeScript types và fixture xuyên suốt, dùng chung workspace/package ID với router. Dữ liệu có 9 tài liệu, 7 chunk, 4 ứng viên và 7 scenario. Overview, Studio và Review dùng nguồn tham chiếu chung và số liệu minh họa suy ra từ fixture. [Kế hoạch triển khai](../03-design/ui-ux/UI_IMPLEMENTATION_PLAN.md)
- **Kiểm chứng:** `npm run lint`, `npm run typecheck`, `npm run format:check`, `npm run build` đều đạt. Node/Vite kiểm tra ID, quan hệ, ba trục trạng thái, Approved & current, ràng buộc bắt buộc, số tổng hợp và ngân sách. Chrome headless kiểm tra 12 đường dẫn, reload Package Review, App Shell, drawer và Design System Preview. Cổng 5174 đang được dùng nên lượt kiểm tra trình duyệt dùng một cổng tạm.
- **Bàn giao:** Part 1 hoàn thành và chờ Project Owner review. T27 còn phần hành vi và trạng thái UI. CB-004C là nhiệm vụ dự kiến khi được giao, CB-002C chưa bắt đầu.
