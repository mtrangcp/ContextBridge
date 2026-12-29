# Định hướng công nghệ

ContextBridge theo định hướng đề xuất **Web-first, API-first, Integration-ready**. Các quyết định đã được phê duyệt cho frontend và build backend được ghi bên dưới. Các đề xuất trong bảng cần được Project Owner phê duyệt khi có yêu cầu triển khai tương ứng.

| Lớp | Định hướng đề xuất |
| --- | --- |
| Frontend trong tương lai | shadcn/ui và TanStack Query |
| Thiết kế backend | REST API và Clean Architecture ở mức phù hợp với quy mô dự án |
| Thành phần backend theo nhu cầu | Spring Security, Spring Data JPA, Flyway, OpenAPI |
| Database | PostgreSQL và pgvector |
| AI Integration trong tương lai | Spring AI, Embedding Provider, Semantic Search, Context Ranking, Token Counting, Context Assembly |
| Infrastructure | Docker, Docker Compose, GitHub Actions. Linux VPS và Caddy là hướng deployment trong tương lai. |

## Frontend Foundation đã phê duyệt trong CB-002B

| Thành phần | Phiên bản sử dụng |
| --- | --- |
| Môi trường và package manager | Node.js 22.18.0, npm 11.7.0 |
| React và React DOM | 19.3.1 |
| TypeScript | 6.0.3 |
| Vite và plugin React | Vite 8.4.4, `@vitejs/plugin-react` 6.3.1 |
| Tailwind CSS và plugin Vite | `tailwindcss` và `@tailwindcss/vite` 4.3.5 |
| React Router, Declarative Mode | 7.18.8 |
| ESLint | `eslint` 10.17.0, `@eslint/js` 10.0.1, `typescript-eslint` 8.76.0, `eslint-plugin-react-hooks` 7.1.1 |
| Prettier | 3.10.3 |
| Khai báo kiểu | `@types/node` 22.20.8, `@types/react` 19.3.4, `@types/react-dom` 19.3.0 |

Vite phục vụ SPA tại `localhost:5174` với `strictPort: true`. [package-lock.json](../../frontend/package-lock.json) lưu cây dependency để tái lập bằng `npm ci`.

CB-003B xác nhận giữ frontend stack hiện tại cho React prototype. Stitch Citrus Bridge là nguồn tham chiếu thiết kế. Triển khai UI với mock data trước, rồi tích hợp backend theo nhiệm vụ được giao. Route, component, token CSS và mock architecture trong kế hoạch đang ở mức đề xuất. [UI_DESIGN_SYSTEM.md](../03-design/ui-ux/UI_DESIGN_SYSTEM.md) · [UI_IMPLEMENTATION_PLAN.md](../03-design/ui-ux/UI_IMPLEMENTATION_PLAN.md)

## Quyết định đã phê duyệt về build backend

- Dùng Gradle thay Maven, với Kotlin DSL (`build.gradle.kts`) và Gradle Wrapper.
- Backend tiếp tục dùng Java 21 và Spring Boot theo định hướng Modular Monolith. Khởi tạo dưới dạng Gradle single-project build. Chỉ xem xét Gradle multi-project build khi có nhu cầu thực tế.
- Phiên bản Gradle cụ thể chưa được chốt. Trước khi thực hiện CB-002C, cần xác minh phiên bản Gradle dự kiến tương thích với Java 21, phiên bản Spring Boot dự kiến và định hướng tích hợp Spring AI.
- CB-002B không bao gồm khởi tạo backend. Các yêu cầu frontend và phạm vi đã giao của CB-002B tiếp tục áp dụng.

Lý do và phê duyệt được ghi trong [DECISION_LOG.md](../adr/DECISION_LOG.md).
