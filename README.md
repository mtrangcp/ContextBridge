# ContextBridge

**Tên đề tài tiếng Việt**  
Nền tảng quản lý, truy xuất và tối ưu ngữ cảnh cho quy trình phát triển phần mềm với AI.

**Tên đề tài tiếng Anh**  
ContextBridge — An Intelligent Context Management and Optimization Platform for AI-Driven Software Development.

ContextBridge là dự án Web Application trong lĩnh vực AI Engineering và Developer Tools, phát triển theo AI-Driven SDLC. Sản phẩm hướng tới việc quản lý tri thức dự án và xây dựng Context Package phù hợp với nhiệm vụ và token budget để dùng với các công cụ AI.

Dự án đang ở **Phase 00 — Project Foundation**. Repository chứa tài liệu nền tảng và React SPA của CB-002B. Việc phát triển chức năng nghiệp vụ sẽ diễn ra ở các giai đoạn sau.

## Chạy frontend

Sử dụng Node.js 22.18.0 và npm 11.7.0. Chạy các lệnh dưới đây từ thư mục gốc của repository.

```powershell
cd frontend
npm ci
npm run dev
```

Mở [http://localhost:5174](http://localhost:5174). Vite báo lỗi nếu cổng 5174 đang được sử dụng.

Để kiểm tra điều hướng, mở trang chủ, truy cập [một đường dẫn không tồn tại](http://localhost:5174/kiem-tra-404), rồi tải lại trang. Trang báo không tìm thấy phải xuất hiện ở cả hai lần truy cập đường dẫn đó. Chọn **Về trang chủ** để quay lại trang chủ.

Chạy các lệnh sau trong `frontend/` để kiểm tra và build.

```powershell
npm run lint
npm run format:check
npm run typecheck
npm run build
```

`npm run format` định dạng mã nguồn. Kết quả build nằm trong `frontend/dist/`.

## Tài liệu dự án

- [Tầm nhìn và giả thuyết sản phẩm](docs/00-project/PROJECT_VISION.md)
- [Phạm vi dự án](docs/00-project/PROJECT_SCOPE.md)
- [Định hướng công nghệ](docs/00-project/TECH_STACK.md)
- [Trạng thái dự án](docs/00-project/PROJECT_STATUS.md)
- [Nhật ký quyết định](docs/adr/DECISION_LOG.md)
- [Nhật ký sử dụng AI](docs/ai-usage/AI_USAGE_LOG.md)
- [Quy tắc làm việc với AI Agent](AGENTS.md)

## Tham chiếu UI/UX

Project Owner chọn Google Stitch Citrus Bridge làm nguồn tham chiếu cho React prototype. Bộ export nằm trong [thư mục Stitch](docs/03-design/ui-ux/stitch_contextbridge_ui_prototype/). Prototype ưu tiên mock data trước khi tích hợp backend.

- [Danh mục 14 màn hình và ánh xạ tính năng](docs/03-design/ui-ux/UI_SCREEN_INVENTORY.md)
- [Phân tích Citrus Bridge](docs/03-design/ui-ux/UI_DESIGN_SYSTEM.md)
- [Kế hoạch triển khai React UI](docs/03-design/ui-ux/UI_IMPLEMENTATION_PLAN.md)

## Tổ chức repository

- `docs/` lưu tài liệu theo giai đoạn SDLC, nhật ký quyết định và nhật ký sử dụng AI.
- `frontend/`, `backend/` và `infrastructure/` dành cho mã nguồn và cấu hình hạ tầng ở các giai đoạn triển khai tương ứng.
- `benchmarks/` dành cho kịch bản và kết quả đánh giá khi có phép đo thực tế.
