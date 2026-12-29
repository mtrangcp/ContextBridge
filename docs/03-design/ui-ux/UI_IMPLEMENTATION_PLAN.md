# Kế hoạch triển khai React UI prototype

Bản kế hoạch từ CB-003B / T23, cập nhật App Shell và routes thực tế sau CB-004B / T25. Kiểu dữ liệu và các chức năng tiếp theo vẫn là đề xuất kỹ thuật. Project Owner đã phê duyệt Stitch Citrus Bridge, giữ stack hiện tại và ưu tiên mock data trước tích hợp backend. [Danh mục Stitch](UI_SCREEN_INVENTORY.md) · [Citrus Bridge](UI_DESIGN_SYSTEM.md) · [Stack hiện tại](../../00-project/TECH_STACK.md)

## Baseline

React SPA dùng `BrowserRouter`, `Routes` và `Outlet`. `AuthLayout` tách khỏi `AppLayout`, vốn dùng sidebar desktop và native drawer chia sẻ cùng navigation. Header cập nhật breadcrumb theo route. `BrandLogo` dùng chung biểu tượng SVG với favicon. [App](../../../frontend/src/app/App.tsx) · [AuthLayout](../../../frontend/src/components/layout/AuthLayout.tsx) · [AppLayout](../../../frontend/src/components/layout/AppLayout.tsx)

## Route map thực tế sau CB-004B

| Route | Layout và điều kiện demo | Màn hình / điều hướng |
| --- | --- | --- |
| `/` | Điểm vào public | Chuyển đến `/sign-in`. |
| `/sign-in` | AuthLayout | Placeholder S01. Có link Create Account và link mở danh sách workspace mẫu. |
| `/create-account` | AuthLayout | Placeholder S09, có link quay lại Sign In. |
| `/workspaces` | AppLayout | Workspace Management. Một mục `contextbridge` mở Overview. |
| `/workspaces/:workspaceId` | AppLayout | Placeholder Overview với workspace mẫu `contextbridge`. |
| `/workspaces/:workspaceId/knowledge` | AppLayout | Placeholder Knowledge Hub. |
| `/workspaces/:workspaceId/studio` | AppLayout | Placeholder Context Studio. |
| `/workspaces/:workspaceId/packages/:packageId` | AppLayout | Placeholder Review cho `demo-package`. Dùng đường dẫn gọn theo CB-004B, bỏ hậu tố `/review` từng đề xuất. |
| `/design-system` | Preview nội bộ đã triển khai ở CB-004A | Bảng màu, kiểu chữ, primitives và trạng thái UI mẫu. |
| `*` | NotFound | Đường dẫn lạ và workspace/package ID ngoài hai ID đã chốt hiển thị NotFound với lối về entry. |

Danh sách route workspace và metadata dùng chung cho router, NavLink và breadcrumb. Workspace switcher mở trang quản lý. Hồ sơ sidebar gắn nhãn Người dùng demo. Dưới 1024 px ở cỡ chữ mặc định, nút menu mở native `dialog` bằng `showModal()`. Drawer khóa tương tác và cuộn nền, nhận Escape, trả focus về nút mở và tự đóng khi điều hướng hoặc chuyển sang desktop. [Khai báo route](../../../frontend/src/app/workspaceRoutes.ts) · [Điều hướng workspace](../../../frontend/src/components/layout/WorkspaceNavigation.tsx)

History S07, Playground/Evaluation S08, TokenPilot và Integrations hiện là nhãn Planned trong sidebar. Các route Knowledge create/detail/edit từng đề xuất và các UI state nghiệp vụ sẽ bổ sung khi triển khai màn hình. Kiểm tra ID mẫu chỉ phục vụ điều hướng. Kiểm tra quyền thật thuộc backend.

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
│   └── layout/             AuthLayout, AppLayout, WorkspaceNavigation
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
| 2 | CB-004B ↔ T25 | AuthLayout, AppLayout, workspace navigation, router, font và favicon. |
| 3 | CB-004D Part 1 ↔ T27 | Nhiệm vụ tiếp theo dự kiến. Chuẩn bị shared mock fixtures tối thiểu cho T26. Part 1 chưa hoàn tất toàn bộ T27. |
| 4 | CB-004C ↔ T26 | Dựng theo thứ tự Sign In → Overview → Knowledge Hub → Context Studio → Review & Export. Ưu tiên luồng xuyên suốt. |
| 5 | CB-004D phần còn lại ↔ T27 | Bổ sung loading/empty/error/success và các trạng thái ngoại lệ. |
| 6 | CB-004E ↔ T28 | Kiểm tra UI, điều hướng, responsive, keyboard và luồng demo. Đối chiếu Stitch, ghi bằng chứng, chờ PO nghiệm thu. |

Kế hoạch quản lý ghi T26 phụ thuộc T25 và T27. Vì vậy, hợp nhất một bộ fixture nhỏ trong T27 trước khi nối luồng T26, rồi hoàn thiện các tình huống ngoại lệ khi màn hình sẵn sàng. T22 là CB-003A. T23 là CB-003B. T07 là CB-002C và cần xác minh tương thích Java/Gradle/Spring trước khi thực hiện. Giữ F09/F10/F16 ngoài đường găng của demo Core.

Mã nhiệm vụ trong báo cáo quản lý khớp yêu cầu CB-003B. Bản báo cáo đã đối chiếu khi thực hiện CB-003B còn ghi T22/T23 là Chưa bắt đầu. Repository hiện ghi CB-003A, CB-003B và CB-004A là Accepted. Trạng thái trong báo cáo quản lý nằm ngoài cập nhật repository này.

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
- **Kiến trúc và UI.** Workspace-scoped routing và tổ chức feature-oriented theo nhu cầu đã được xác nhận. CB-004B triển khai các URL nền tảng trong route map ở trên. Sidebar desktop rộng 248 px, viewport hẹp dùng drawer, thao tác xóa dùng confirmation dialog chung khi có nghiệp vụ tương ứng. Mục Planned phải thể hiện đúng trạng thái. Dùng HTML/PNG khi thiếu sticker sheet.

Preview CB-004A minh họa các nhãn của ba trục tri thức. Logic truy xuất, đếm token và export sẽ được thực hiện theo nhiệm vụ nghiệp vụ tương ứng.

## Điểm chờ quyết định

1. **Kỹ thuật token.** Chốt tokenizer, giới hạn tối đa và định dạng cụ thể sau khi có kịch bản tích hợp. Giá trị tối thiểu 100 hiện là đề xuất prototype.
2. **Auth và quyền.** Xác nhận chính sách mật khẩu và Remember this device, session expired, lối vào mặc định và điều kiện workspace trống. Mẫu Stitch chỉ mô tả trình diễn.
3. **Điều hướng và quản trị.** Chốt cách hiển thị Packages/History, Explore/Settings, preselect nguồn, phạm vi xóa, reference/version và re-index.
4. **Thiết kế.** Xác nhận ngôn ngữ UI chính thức và nội dung của các màn hình Core trước khi hoàn thiện prototype.

Nguồn nghiệp vụ đối chiếu. [Tài liệu đặc tả](https://docs.google.com/document/d/1FEIWSJ73qibD5mHfayHFY03sQ5g5utNDapk6fkY2Pto/edit) · [Báo cáo quản lý dự án](https://docs.google.com/spreadsheets/d/1kZdGlWCcDmsLfeUVAw2KZ-Yx_ej2zrwM/edit) · [Dự án Stitch](https://stitch.google.com/projects/10047721118878081103) · [Bản export trong repository](stitch_contextbridge_ui_prototype/)
