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
