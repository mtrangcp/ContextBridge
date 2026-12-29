# Nhật ký quyết định

Dùng nhật ký này để lưu các quyết định về phạm vi, kiến trúc và công nghệ. Với mỗi mục, ghi ngày, trạng thái, người quyết định, bối cảnh và lý do. Một đề xuất chỉ chuyển sang trạng thái **Đã phê duyệt** sau khi Project Owner xác nhận.

| Ngày | Trạng thái | Người quyết định | Nội dung và lý do |
| --- | --- | --- | --- |
| 2026-12-17 | Đã phê duyệt trong yêu cầu CB-001 | Project Owner | Phase 00 ưu tiên repository, tài liệu ngữ cảnh và quy trình AI-Driven SDLC để thiết lập nền tảng trước khi phát triển chức năng nghiệp vụ. |
| 2026-12-17 | Đã phê duyệt trong yêu cầu CB-001 | Project Owner | Đưa TokenPilot Engine vào phạm vi tương lai, ngoài MVP ban đầu, để MVP tập trung vào tri thức dự án, truy xuất và Context Package. |
| 2026-12-17 | Đề xuất | Chờ Project Owner | Ghi nhận Web-first, API-first, Integration-ready và stack trong [TECH_STACK.md](../00-project/TECH_STACK.md) làm hướng xem xét khi thiết kế và lập kế hoạch triển khai. |
| 2026-12-18 | Đã phê duyệt | Project Owner | Thay Maven bằng Gradle cho backend, dùng Kotlin DSL (`build.gradle.kts`) và Gradle Wrapper. Tiếp tục dùng Java 21 và Spring Boot theo định hướng Modular Monolith. Khởi tạo dưới dạng Gradle single-project build và chỉ xem xét Gradle multi-project build khi có nhu cầu thực tế. Lý do gồm tính linh hoạt trong quản lý build, khả năng tùy chỉnh automation và benchmark, hỗ trợ mở rộng cấu trúc module trong tương lai và mục tiêu học hỏi công nghệ của Project Owner. Phiên bản Gradle còn chờ xác minh tương thích với Java 21, phiên bản Spring Boot dự kiến và định hướng tích hợp Spring AI trước CB-002C. CB-002B không bao gồm khởi tạo backend. Các yêu cầu frontend và phạm vi đã giao của CB-002B tiếp tục áp dụng. |
| 2026-12-18 | Đã phê duyệt trong yêu cầu CB-002B | Project Owner | Khởi tạo frontend SPA với Node.js 22.18.0, npm 11.7.0, React 19, TypeScript 6 nếu tương thích, Vite 8, Tailwind CSS 4, React Router 7 ở Declarative Mode, ESLint và Prettier. Dùng cổng local 5174 với `strictPort`. Phiên bản cụ thể ghi trong [TECH_STACK.md](../00-project/TECH_STACK.md). Chuẩn hóa Git và EditorConfig dùng LF cho text và shell script, CRLF cho `.cmd` và `.bat`, bảo toàn file nhị phân. |
| 2026-12-29 | Đã phê duyệt trong yêu cầu CB-003B | Project Owner | Chọn Google Stitch với Citrus Bridge làm nguồn tham chiếu UI/UX. Giữ frontend stack và quyết định backend đã duyệt. Ưu tiên React prototype bằng mock data trước tích hợp backend. Nghiệm thu UI và mô phỏng không xác nhận nghiệp vụ hoạt động. |
| 2026-12-29 | Đã phê duyệt trong yêu cầu CB-003B | Project Owner | Giữ mã F01–F16. F01–F08 là Core MVP, F09/F10/F16 chỉ xem xét khi Core ổn định và còn nguồn lực, F11–F15 thuộc phạm vi tương lai. [PROJECT_SCOPE.md](../00-project/PROJECT_SCOPE.md) |

Các lựa chọn triển khai chi tiết sẽ được ghi nhận khi có quyết định tương ứng.
