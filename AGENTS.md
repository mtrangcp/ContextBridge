# Hướng dẫn làm việc với AI Agent

## Trước khi thực hiện nhiệm vụ

- Đọc [PROJECT_STATUS.md](docs/00-project/PROJECT_STATUS.md) để hiểu giai đoạn hiện tại. Đọc tài liệu ngữ cảnh liên quan trong [docs/00-project](docs/00-project/) và [DECISION_LOG.md](docs/adr/DECISION_LOG.md).
- Khi yêu cầu mâu thuẫn hoặc thiếu thông tin quan trọng, nêu rõ vấn đề và yêu cầu Project Owner xác nhận trước khi thực hiện phần phụ thuộc vào quyết định đó.

## Trong khi thực hiện

- Bám sát nhiệm vụ được giao. Không tự ý thay đổi nghiệp vụ, kiến trúc hoặc phạm vi dự án, triển khai chức năng ngoài nhiệm vụ, thêm dependency không cần thiết hoặc thay đổi database schema.
- Không hardcode credentials, API keys hoặc secrets. Không sửa hoặc xóa file không liên quan.
- Ưu tiên giải pháp đơn giản, dễ bảo trì và có thể kiểm thử. Giải thích các quyết định kỹ thuật quan trọng để Project Owner hiểu cách hệ thống hoạt động và lý do lựa chọn.
- Không tự ý commit, push hoặc deploy nếu chưa được yêu cầu.

## Khi hoàn tất

- Kiểm tra kết quả thực tế trước khi báo cáo thành công. Phân biệt rõ giả thuyết, đề xuất, quyết định đã phê duyệt và kết quả đã xác minh.
- Cập nhật tài liệu liên quan khi có thay đổi được phê duyệt. Ghi nhận việc sử dụng AI và kết quả kiểm chứng trong [AI_USAGE_LOG.md](docs/ai-usage/AI_USAGE_LOG.md).
