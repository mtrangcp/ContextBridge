# Kế hoạch triển khai React UI prototype

CB-003B / T23. Route, cấu trúc thư mục, kiểu dữ liệu và thứ tự phối hợp dưới đây là **đề xuất kỹ thuật**. Project Owner đã phê duyệt Stitch Citrus Bridge, giữ stack hiện tại và ưu tiên mock data trước tích hợp backend. [Danh mục Stitch](UI_SCREEN_INVENTORY.md) · [Citrus Bridge](UI_DESIGN_SYSTEM.md) · [Stack hiện tại](../../00-project/TECH_STACK.md)

## Baseline

React SPA hiện dùng `BrowserRouter` và `Routes`, với Home kỹ thuật ở `/` và wildcard NotFound. Giữ điểm khởi động, Vite/Tailwind, toolchain và mẫu xử lý route không tồn tại. Từng màn hình được hiện thực bằng React từ layout, token và hành vi đã xác nhận. [main.tsx](../../../frontend/src/main.tsx) · [App.tsx](../../../frontend/src/app/App.tsx)

## Route map đề xuất

| Route | Layout và điều kiện demo | Màn hình / điều hướng |
| --- | --- | --- |
| `/` | Public entry | Mở `/sign-in` nếu chưa chọn phiên demo. Nếu có phiên demo và workspace active, mở Overview. Nếu chưa có workspace, mở `/workspaces`. |
| `/sign-in` | AuthLayout, public | S01 → Overview hoặc Workspace Management. Link Create account → S09. |
| `/create-account` | AuthLayout, public | S09 và biến thể valid/error/session expired. Có đường quay về Sign In. |
| `/workspaces` | AppShell ở phạm vi tài khoản demo | S10. Tạo/sửa/xóa là form hoặc confirm tại trang. Chọn workspace mở Overview. |
| `/workspaces/:workspaceId` | WorkspaceLayout trong AppShell | Index S02. Có lối vào Knowledge Hub hoặc Studio. |
| `/workspaces/:workspaceId/knowledge` | WorkspaceLayout | S03, với empty/ingestion S12. Tìm/lọc tại trang. |
| `/workspaces/:workspaceId/knowledge/new` | WorkspaceLayout | Form S04 ở chế độ tạo, gồm các trạng thái lưu và xử lý. |
| `/workspaces/:workspaceId/knowledge/:documentId` | WorkspaceLayout | S11, gồm re-index/confirm xóa. Link vào S04 hoặc Studio với nguồn được chọn trước nếu duyệt. |
| `/workspaces/:workspaceId/knowledge/:documentId/edit` | WorkspaceLayout | Tái sử dụng S04 ở chế độ sửa. |
| `/workspaces/:workspaceId/studio` | WorkspaceLayout | S05 và S13. Mở Review sau khi fixture sinh gói có dữ liệu hợp lệ. |
| `/workspaces/:workspaceId/packages/:packageId/review` | WorkspaceLayout | S06 và S14. Back to Build giữ task và ngân sách trong phiên demo. |
| `/design-system` | Preview nội bộ đã triển khai ở CB-004A | Bảng màu, kiểu chữ, primitives và trạng thái UI mẫu. |
| `*` | NotFound | Link về entry phù hợp. ID workspace/document/package thiếu hoặc sai scope hiển thị thông báo không tìm thấy cùng lối quay lại. |

Dùng nhóm `Route` lồng và `Outlet` theo Declarative Mode. Ngữ cảnh phiên demo chỉ chọn luồng điều hướng và fixture. Kiểm tra quyền thật sẽ thuộc backend. Các trạng thái loading, empty, lỗi, vượt budget và copy thành công hiển thị tại route chính. Nếu cần chọn fixture để demo, dùng một điều khiển demo rõ nhãn. History S07 và Playground/Evaluation S08 chỉ mở khi phạm vi có điều kiện được duyệt. TokenPilot, Integrations và Settings chưa có route nghiệp vụ trong đề xuất này. Cách dùng nhãn Packages, Explore và Settings trong sidebar cần PO chốt.

## Component architecture và cấu trúc

| Nhóm | Component dự kiến | Dùng ở đâu |
| --- | --- | --- |
| Design primitives | Button, IconButton, TextField, TextArea, Select, Card, Badge | Auth, form tri thức, Studio, review. Thêm primitive theo nhu cầu thật. |
| Shared UI | PageHeader, StatusMessage, EmptyState, BudgetMeter, ConfirmAction | Header workspace, trạng thái tri thức/Studio, budget ở Studio và Review, xác nhận xóa. Dùng bảng theo feature cho tới khi có nhu cầu dùng chung. |
| Layout | AuthLayout, AppShell, Sidebar, WorkspaceLayout | Tách Auth khỏi workspace. Sidebar chứa workspace switcher, nav và account. Mobile/small-screen dựa theo quy tắc được duyệt. |
| Feature | AuthForm, WorkspaceCard/Form, KnowledgeTable/Form/SourceDetail, StudioComposer, CandidateList, PackageEditor, SourceAttribution, ExportActions | Quản lý hành vi và trạng thái riêng, dùng các primitive chung. |
| Page | SignInPage, CreateAccountPage, WorkspaceOverviewPage, WorkspaceManagementPage, KnowledgeHubPage, KnowledgeEditorPage, KnowledgeDetailPage, ContextStudioPage, PackageReviewPage, NotFoundPage | Ghép theo route, truyền params và dữ liệu được chọn. |

```text
frontend/src/
├── main.tsx
├── app/                   App và route composition
├── pages/                 Sắp xếp màn hình theo route hiện có
├── styles/                index.css và tokens.css
├── components/
│   ├── ui/                 Primitive và shared UI đã dùng lặp lại
│   └── layout/             AuthLayout, AppShell, WorkspaceLayout
├── features/               auth, workspaces, knowledge, context
└── mocks/                  Fixtures và thao tác giả lập dùng chung
```

Chỉ tạo thư mục khi xuất hiện component/file đầu tiên. Giữ component chỉ dùng một lần cạnh feature. Auth form dùng state cục bộ. Chỉ dùng React Context cho phiên demo hoặc workspace selection nếu nhiều màn hình cần chia sẻ. Giữ dependency hiện tại.

## Mock data và ranh giới tích hợp

| Model TypeScript đề xuất | Trường chính và quan hệ |
| --- | --- |
| `DemoSession` | `userId`, `displayName`, trạng thái signed in/expired. Không chứa mật khẩu, token xác thực hoặc dữ liệu thực. |
| `Workspace` | `id`, `name`, `description`, `ownerId`. Tài liệu, request và package thuộc workspace. |
| `KnowledgeDocument` | `id`, `workspaceId`, `title`, `type`, `sourceRef`, `version`, `processingStatus`, `approvalStatus`, `lifecycleStatus`, `updatedAt`. Ba trục độc lập. |
| `DocumentChunk` | `id`, `documentId`, `ordinal`, `excerpt`, `estimatedTokens`. Dùng dữ liệu tham chiếu thay vì vector thật. |
| `ContextRequest` | `id`, `workspaceId`, `task`, `tokenBudget`, `filters`. |
| `RetrievedCandidate` | `chunkId`, `rank`, `estimatedTokens`, `included`, lý do loại. Score minh họa nếu hiển thị. |
| `ContextPackage` | `id`, `workspaceId`, `requestId`, danh sách item theo thứ tự, `userNotes`, `tokenTotal`, `budgetStatus`. |
| `ContextPackageItem` | `chunkId`, snapshot `documentId`, `sourceRef`, `version`, trích đoạn, số token và nhãn bắt buộc/tùy chọn cho fixture. |

- Tạo một bộ fixture có quan hệ xuyên màn hình. Có workspace chính và workspace thứ hai để kiểm tra không lẫn dữ liệu. Workspace chính có nguồn Ready đã duyệt, nguồn Ready chưa duyệt, Superseded, Processing và Failed. Dùng dữ liệu tự tạo, đặt nhãn Demo hoặc Illustrative. Các ADR ID và version trong Stitch chỉ là dữ liệu ví dụ.
- Luồng demo ưu tiên Sign In → workspace → Hub → thêm hoặc chọn nguồn Ready → Studio → chọn đoạn → Review → sửa và xuất. Có fixture riêng để thử workspace rỗng, tệp bị từ chối, ingest lỗi/retry, Studio đang tải/không có kết quả, và package vượt ngân sách hoặc copy lỗi. Khi không có ứng viên, giữ request và hiển thị cách sửa. Không tạo package rỗng để báo thành công.
- Tính tổng bằng dữ liệu mock hoặc phép ước lượng được ghi nhãn. Sửa ghi chú hoặc thay chunk làm mất hiệu lực giá trị cũ cho đến khi tính lại. Giữ trace nguồn riêng với nội dung người dùng. Chặn copy/export khi vượt hoặc chưa tính lại. Có thể cho tải tệp do frontend tạo để demo kết quả, với nội dung và định dạng được PO xác nhận.
- Gom thao tác theo feature, ví dụ `listDocuments(workspaceId)`, `retrieveCandidates(request)` và `assemblePackage(request, selection)`. Component nhận dữ liệu đã chuẩn hóa và trạng thái loading/empty/error/success. Dùng hàm giả lập trả Promise khi cần mô phỏng latency và lỗi. Khi có API thật, thay phần dữ liệu theo feature và đối chiếu mapping, payload, lỗi và quyền với contract được duyệt. Kiểm tra quyền, lưu dữ liệu, indexing, ranking và token accounting thực thuộc backend. Các model trên phục vụ prototype.

## Ưu tiên, mã nhiệm vụ và kiểm chứng

| Thứ tự | Mã | Đầu ra và điều kiện kiểm tra |
| --- | --- | --- |
| 1 | CB-004A ↔ T24 | Citrus Bridge tokens, global CSS và primitive thiết yếu. Đối chiếu palette, font, spacing, focus, sizing với nguồn. |
| 2 | CB-004B ↔ T25 | AuthLayout, AppShell, workspace navigation, router. Kiểm tra root, deep link, refresh và NotFound. |
| 3 | CB-004C ↔ T26 | Dựng theo thứ tự Sign In → Overview → Knowledge Hub → Context Studio → Review & Export. Ưu tiên luồng xuyên suốt. |
| 4 | CB-004D ↔ T27 | Chuẩn bị fixture tối thiểu cho luồng T26 ngay sau T25, rồi bổ sung loading/empty/error/success và các trạng thái ngoại lệ. Mở rộng Create Account, quản lý workspace và chi tiết tri thức theo nguồn lực. |
| 5 | CB-004E ↔ T28 | Kiểm tra UI, điều hướng, responsive, keyboard và luồng demo. Đối chiếu Stitch, ghi bằng chứng, chờ PO nghiệm thu. |

Kế hoạch quản lý ghi T26 phụ thuộc T25 và T27. Vì vậy, hợp nhất một bộ fixture nhỏ trong T27 trước khi nối luồng T26, rồi hoàn thiện các tình huống ngoại lệ khi màn hình sẵn sàng. T22 là CB-003A. T23 là CB-003B. T07 là CB-002C và cần xác minh tương thích Java/Gradle/Spring trước khi thực hiện. Giữ F09/F10/F16 ngoài đường găng của demo Core.

Mã nhiệm vụ trong báo cáo quản lý khớp yêu cầu CB-003B. Bản báo cáo đã đọc vẫn ghi T22/T23 là Chưa bắt đầu. Repository ghi CB-003A Accepted theo xác nhận mới và CB-003B chờ review sau khi bàn giao. Trạng thái trong báo cáo quản lý nằm ngoài cập nhật repository này.

Dự án bắt đầu 14/12/2026, bảo vệ 18/01/2027, giảng viên Nguyễn Quảng An. Quỹ lập kế hoạch khoảng 24 giờ/tuần, điều chỉnh theo thực tế. Đặt ưu tiên cho DocMind AI trước 09/01/2027 và xem lại nguồn lực trước khi thêm màn hình quản lý hoặc mở rộng. [Báo cáo quản lý dự án](https://docs.google.com/spreadsheets/d/1kZdGlWCcDmsLfeUVAw2KZ-Yx_ej2zrwM/edit)

### Tiêu chí nghiệm thu đề xuất cho prototype

- Một luồng demo xuyên suốt bằng fixture có dấu nguồn và workspace nhất quán. Không dùng dữ liệu nhạy cảm, và UI ghi rõ chức năng được mô phỏng.
- Empty/processing/failure có đường phục hồi. Không truy xuất nguồn sai workspace, Superseded hoặc chưa Ready theo quy tắc được duyệt.
- Review phân biệt ghi chú với trích dẫn, tính lại số token ước lượng khi nội dung đổi và phản ánh trạng thái vượt/ngang/dưới ngân sách. Kiểm chứng cả copy/export thành công và thất bại.
- Kiểm tra trực quan trên desktop, laptop và viewport hẹp theo tiêu chí đã thống nhất. Kiểm tra Tab, focus, lỗi form, trạng thái thao tác và route trực tiếp, reload, NotFound.
- Lint, format check, typecheck và build chạy thành công trên stack hiện tại. Báo kết quả kiểm chứng tách khỏi nghiệm thu nghiệp vụ F01–F08.

## Quyết định CB-004A đã đối chiếu

- **Tri thức.** Processing gồm Pending, Processing, Ready, Failed. Approval gồm Draft, Approved. Lifecycle gồm Active, Superseded, Archived. Approved & current chỉ nhận tài liệu đồng thời Ready, Approved, Active. BR02 yêu cầu Ready cho truy xuất mặc định. BR03 ưu tiên bản duyệt còn hiệu lực. Bộ lọc cụ thể tương thích với hai quy tắc đó. Mẫu S05 còn hiển thị AGENTS.md với nhãn Ready trong danh sách được chọn. Fixture triển khai cần ghi đủ ba trạng thái và áp dụng quy tắc mới.
- **Ngân sách.** Dùng số nguyên, mặc định 2.000. Mốc tối thiểu **đề xuất** cho prototype là 100 token. Chưa đặt tối đa và chưa chọn tokenizer. S05 và S13 minh họa ngưỡng khác nhau. BR04 chỉ yêu cầu số dương và cách đếm có nhãn rõ, nên đề xuất 100 là một ràng buộc prototype bổ sung. BR06 yêu cầu tính lại khi sửa hoặc đổi nguồn. Giữ ràng buộc bắt buộc, báo thiếu ngân sách và cho phép điều chỉnh. Khóa copy/export khi vượt ngân sách hoặc cần tính lại.
- **Đầu ra.** Markdown và Copy to Clipboard là ưu tiên MVP. Use case export và F08 trong đặc tả cho phép sao chép hoặc xuất theo định dạng hỗ trợ, chưa cố định định dạng. `.txt` xuất hiện trong Stitch và chưa được chốt là bộ bàn giao MVP. BR07 yêu cầu tách nội dung tự sửa khỏi trích dẫn có nguồn.
- **Kiến trúc và UI.** Workspace-scoped routing và tổ chức feature-oriented theo nhu cầu đã được xác nhận. Chi tiết từng URL vẫn là đề xuất. Sidebar desktop rộng 248 px, viewport hẹp dùng drawer, thao tác xóa dùng confirmation dialog chung. Mục Planned phải thể hiện đúng trạng thái. Dùng HTML/PNG khi thiếu sticker sheet. Triển khai App Shell và routing nghiệp vụ thuộc CB-004B trở đi.

Preview CB-004A minh họa các nhãn của ba trục tri thức. Logic truy xuất, đếm token và export sẽ được thực hiện theo nhiệm vụ nghiệp vụ tương ứng.

## Điểm chờ quyết định

1. **Kỹ thuật token.** Chốt tokenizer, giới hạn tối đa và định dạng cụ thể sau khi có kịch bản tích hợp. Giá trị tối thiểu 100 hiện là đề xuất prototype.
2. **Auth và quyền.** Xác nhận chính sách mật khẩu và Remember this device, session expired, lối vào mặc định và điều kiện workspace trống. Mẫu Stitch chỉ mô tả trình diễn.
3. **Điều hướng và quản trị.** Chốt cách hiển thị Packages/History, Explore/Settings, preselect nguồn, phạm vi xóa, reference/version và re-index.
4. **Thiết kế.** Chốt tệp font/icon phân phối cùng frontend và ngôn ngữ UI chính thức.

Nguồn nghiệp vụ đối chiếu. [Tài liệu đặc tả](https://docs.google.com/document/d/1FEIWSJ73qibD5mHfayHFY03sQ5g5utNDapk6fkY2Pto/edit) · [Báo cáo quản lý dự án](https://docs.google.com/spreadsheets/d/1kZdGlWCcDmsLfeUVAw2KZ-Yx_ej2zrwM/edit) · [Dự án Stitch](https://stitch.google.com/projects/10047721118878081103) · [Bản export trong repository](stitch_contextbridge_ui_prototype/)
