# Citrus Bridge — Quy chuẩn giao diện

Citrus Bridge là nguồn tham chiếu UI/UX Project Owner đã phê duyệt. Tài liệu này đối chiếu quy chuẩn Markdown với HTML và PNG, rồi đề xuất cách đưa quy chuẩn vào Tailwind CSS 4. [Design System gốc](stitch_contextbridge_ui_prototype/contextbridge_design_system.md) · [Danh mục màn hình](UI_SCREEN_INVENTORY.md)

## Màu chính thức

Các giá trị màu bên dưới khớp cấu hình tĩnh của cả 14 HTML. Trạng thái phải kèm nhãn chữ. Dùng citron cho hành động chính, thanh ngân sách, focus halo và chi tiết nhận diện. Chữ trên citron dùng deep pine.

| Vai trò | Nền hoặc màu chính | Chữ hoặc màu tương ứng |
| --- | --- | --- |
| Primary và on-primary | `#C7F464` | `#163E34` |
| Primary container | `#ECF9C7` | `#163E34` |
| Secondary và on-secondary | `#163E34` | `#FFFFFF` |
| Secondary container | `#E5ECE8` | `#163E34` |
| Tertiary và on-tertiary | `#FF795E` | `#172924` |
| Tertiary container | `#FFE8E3` | `#9D332B` |
| Success và success container | `#0F766E`, `#DDF3E8` | `#FFFFFF`, `#163E34` |
| Warning và warning container | `#B45309`, `#FEF3C7` | `#FFFFFF`, `#78350F` |
| Error và error container | `#9D332B`, `#FFE8E3` | `#FFFFFF`, `#9D332B` |
| Background và surface | `#F8F7F2` | `#172924` |
| Surface container lowest / low / default / high | `#FFFFFF` / `#F4F5EF` / `#F1F3EC` / `#E6EAE0` | On-surface `#172924`, on-surface-variant `#55655B` |
| Outline và outline variant | `#69786F`, `#E1E5DC` | Viền điều khiển hoặc viền phân cách theo ngữ cảnh |

## Kiểu chữ chính thức

| Token | Font | Size / line height | Weight | Letter spacing |
| --- | --- | --- | --- | --- |
| display-md | Manrope | 32 / 40 px | 700 | −0,6 px |
| headline-lg | Manrope | 28 / 36 px | 600 | −0,4 px |
| headline-md | Manrope | 22 / 30 px | 600 | −0,3 px |
| title-lg | Manrope | 18 / 26 px | 600 | −0,2 px |
| title-md | Manrope | 16 / 22 px | 600 | −0,1 px |
| body-lg / md / sm | Inter | 16 / 24, 15 / 22, 14 / 20 px | 400 | 0 |
| label-lg / sm / xs | Inter | 14 / 20, 13 / 18, 12 / 16 px | 500 / 500 / 600 | 0 / 0,1 / 0,4 px |
| mono-md / sm | JetBrains Mono | 14 / 22, 13 / 18 px | 400 / 500 | 0 |

Dùng JetBrains Mono và `tabular-nums` cho token, file path, ID, phiên bản và Markdown/code. Dành label 12 px cho metadata ngắn. Label thao tác ưu tiên 13–14 px. HTML tham chiếu Google Fonts và Material Symbols, nên cách đóng gói font/icon, độ phủ dấu tiếng Việt và fallback cần chốt trước khi triển khai. [Ví dụ Studio](stitch_contextbridge_ui_prototype/5._context_studio_build/code.html)

## Hình học, bố cục và chuyển động

| Hạng mục | Quy chuẩn chính thức | Quan sát trong export |
| --- | --- | --- |
| Spacing | 4 / 8 / 16 / 24 / 32 px. Section và token page margin 32 px. Mô tả cho phép page margin 24–32 px, gap 16–24 px. | Các scale trong cấu hình HTML đồng nhất. Một số form dùng hàng/cột khác nhau theo viewport. |
| Radius | Chip 10 px, input 14 px, form hoặc container vừa 18 px, card lớn 24 px, pill 9999 px. | Nút và trạng thái thường là pill, ô nhập và preview có radius 14–18 px. |
| Border và shadow | Viền warm `#E1E5DC` 1 px, phân tầng bằng màu surface. Shadow nhẹ cho bề mặt nổi hoặc focus; chưa có thông số shadow định lượng. | Thẻ chính dựa vào nền trắng và viền. Các khối xác nhận S10/S11 nằm trong trang. |
| Shell | Sidebar trái 248 px, nền `#F1F3EC`, thiết kế cho desktop 1440×900 và laptop. | Nội dung workspace thường dùng `max-w-[1160px]`. PNG là ảnh 1440 hoặc 1280 px, cao khoảng 1024 px. Khung Auth tách khỏi shell. |
| Motion | Hover/focus 120 ms ease-out. Surface enter 200 ms cubic-bezier(0.2, 0, 0, 1). Exit 150 ms cubic-bezier(0.3, 0, 1, 1). | Có class responsive `sm:`, `md:`, `lg:` cho grid, form và layout. Export chưa chốt cách thu gọn sidebar ở màn hẹp. |

## Mẫu giao diện và yêu cầu tiếp cận

| Thành phần | Dấu hiệu trong export | Đề xuất kiểm chứng khi triển khai |
| --- | --- | --- |
| Button | Primary citron, secondary pine hoặc outline; hành động nguy hiểm dùng error. Quy chuẩn đặt chiều cao điều khiển tương tác tối thiểu 44 px. | Phân biệt disabled, loading và focus. Nút icon có tên truy cập. Rà soát nút compact vì `min-h-[44px]` chưa được áp dụng đồng đều trong mẫu. |
| Input, textarea, select | Viền mảnh, label ngoài trường, focus pine/citron. Form Auth có nút hiện mật khẩu, Hub có search/filter, Studio có budget và preset. | Liên kết label, hint và error theo trường. Dùng `aria-invalid` khi lỗi, kiểm tra Tab/Shift+Tab. |
| Card | Nền trắng, viền warm, có card tóm tắt, hành động, chọn nguồn và chunk. | Dùng link/button đúng ngữ nghĩa cho card có thao tác. Đánh dấu chọn bằng nhãn hoặc biểu tượng kèm màu. |
| Badge | Loại nguồn, Ready/Approved, Processing, Superseded, Error, Planned, Illustrative. | Dùng chữ mô tả trạng thái, phân biệt tình trạng xử lý với hiệu lực tài liệu. |
| Navigation | Workspace switcher, Overview, Knowledge Hub, Context Studio, Packages, Explore, Settings và tài khoản. | Dùng landmark và `aria-current` cho mục hiện tại. Kiểm tra mục thu gọn và thao tác bàn phím ở viewport hẹp. |
| Table | S03 có cột metadata và thao tác; S07 là lịch sử dự kiến. | Giữ header, tên thao tác theo hàng và cuộn ngang nội vùng khi thiếu chỗ. |
| Xác nhận / dialog | S10 và S11 có khối xác nhận xóa nội tuyến. Chưa có mẫu dialog/drawer độc lập trong export này. | Nếu dùng dialog, hỗ trợ focus ban đầu, giữ focus, Escape và trả focus về nút gọi. |
| Feedback và budget | Banner Ready/Error, onboarding, loading, empty/no-results, progress, cảnh báo vượt ngân sách, phản hồi copy. | Có thông báo chữ, giá trị ngân sách đọc được, `role="status"` hoặc `role="alert"` khi phù hợp. Kiểm tra reduced motion và contrast ở từng tổ hợp kể cả focus/disabled. |

Mốc kiểm tra đề xuất là desktop 1440×900, laptop 1280 px và một viewport hẹp. Ở viewport hẹp, ưu tiên nội dung một cột, sidebar thu gọn và cuộn ngang riêng cho bảng. Kiểm tra bàn phím, focus và thông báo trạng thái sau khi có React UI. PNG desktop chỉ xác minh bố cục tĩnh. [Mẫu Hub](stitch_contextbridge_ui_prototype/3._knowledge_hub/screen.png) · [Mẫu quản lý workspace](stitch_contextbridge_ui_prototype/10._workspace_management_f02/screen.png) · [Mẫu ngân sách](stitch_contextbridge_ui_prototype/14._context_package_budget_export_states_f06_f08/screen.png)

## Ánh xạ Tailwind CSS 4 đề xuất cho CB-004A

- Giữ một stylesheet token, ví dụ `src/styles/theme.css`, được nạp từ global CSS. Dùng biến CSS theo vai trò cho màu và các kích thước thực tế, ví dụ `--cb-primary`, `--cb-surface`, `--cb-sidebar-width`.
- Dùng `@theme inline` để ánh xạ vai trò dùng trong utilities, ví dụ `--color-brand-action: var(--cb-primary)`. Dùng namespace `--font-*`, `--text-*` cùng line-height và font-weight tương ứng, `--radius-*` và `--spacing-*` cho giá trị thiết kế. Chọn tên như `--radius-cb-card` để các primitive có thể dùng chung mà không đổi ý nghĩa bất ngờ của utilities có sẵn.
- Tách base body/font/focus và biến thể của component. Chỉ gom những mẫu xuất hiện lặp lại trong Core. HTML export dùng cấu hình CDN và có khai báo dark mode, trong khi quy chuẩn và PNG mô tả warm light theme. Dark mode chưa nằm trong kế hoạch hiện tại.
- Design System Markdown dẫn đến năm sticker sheet Badge, Button, Card, Input Field và Table trong `components/`. Export được cung cấp chưa có thư mục này. Đối chiếu theo component xuất hiện lặp lại trong các màn hình, rồi xin Project Owner xác nhận các mẫu có khác biệt.

Các điểm cần quyết định gồm cấu trúc sidebar hẹp, mục Planned hiện hoặc ẩn, gói font/icon, mẫu confirm và contrast của các biến thể nhỏ. [Kế hoạch triển khai](UI_IMPLEMENTATION_PLAN.md)
