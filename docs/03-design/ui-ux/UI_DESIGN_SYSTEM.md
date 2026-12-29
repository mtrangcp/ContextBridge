# Citrus Bridge — Quy chuẩn giao diện

Citrus Bridge là Design System chính thức do Project Owner phê duyệt. Tài liệu này đối chiếu quy chuẩn Markdown với HTML và PNG, đồng thời ghi cách sử dụng nền tảng đã triển khai ở CB-004A. [Design System gốc](stitch_contextbridge_ui_prototype/contextbridge_design_system.md) · [Danh mục màn hình](UI_SCREEN_INVENTORY.md)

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

## Nền tảng Tailwind CSS 4 đã triển khai

- `tokens.css` khai báo `@theme static` với namespace `cb` cho utilities như `bg-cb-primary`, `text-cb-body-md`, `rounded-cb-card`, `gap-cb-md`. Component dùng role và token dùng chung. Motion và focus có biến CSS riêng, với thời lượng hiệu ứng bằng 0 khi người dùng bật reduced motion.
- `index.css` nạp Tailwind Preflight và token, thiết lập font, nền, chữ, màu selection, focus-visible và style chung của trường nhập. Trường nhập và nút dùng chiều cao tối thiểu 44 px. Focus ring dùng pine kèm halo citron. Border điều khiển dùng outline có tương phản rõ hơn viền phân cách trong mẫu. Shadow hiện có là focus halo, còn shadow bề mặt nổi sẽ chốt khi thiết kế dialog/drawer.
- `Button` có primary, secondary, outline, danger và disabled. `Input`/`Textarea` dùng chung kiểu control và native attributes. `FormField` cấp ID, liên kết label, helper và lỗi bằng `aria-describedby` / `aria-invalid`. `Card` dùng surface trắng, radius 24 px. `Badge` hỗ trợ neutral, success, warning và error với nhãn chữ.
- `/design-system` là preview nội bộ. App Layout dùng sidebar 248 px từ 1024 px ở cỡ chữ mặc định, native drawer ở màn hình hẹp và nhãn Planned tĩnh. Dialog xác nhận xóa thuộc nhiệm vụ có thao tác xóa.

[Token CSS](../../../frontend/src/styles/tokens.css) · [Global styles](../../../frontend/src/styles/index.css) · [UI primitives](../../../frontend/src/components/ui/) · [Trang preview](../../../frontend/src/pages/DesignSystemPage.tsx) · [Tài liệu Tailwind theme](https://tailwindcss.com/docs/theme)

### Font và độ khớp thiết kế

CB-004B đóng gói sáu tệp variable WOFF2 bản đứng cho Latin và Vietnamese. `@font-face` khai báo `unicode-range`, các khoảng weight đang dùng và `font-display: swap`. Các tệp giữ nguyên dữ liệu nhị phân của nhà phân phối và được phục vụ cùng frontend. Trong thời gian tải font, trình duyệt dùng fallback `system-ui` hoặc `ui-monospace`. [Khai báo font](../../../frontend/src/styles/fonts.css) · [Font và thông báo giấy phép](../../../frontend/public/fonts/)

| Font | Phiên bản trong WOFF2 | Khoảng weight khai báo | Tệp từ nhà phân phối |
| --- | --- | --- | --- |
| Manrope | 4.505, Google Fonts v23 | 600–700 | [Latin](https://fonts.gstatic.com/s/manrope/v23/xn7gYHE41ni1AdIRggexSg.woff2) · [Vietnamese](https://fonts.gstatic.com/s/manrope/v23/xn7gYHE41ni1AdIRggixSuXd.woff2) |
| Inter | 4.001, git-66647c0bb, Google Fonts v21 | 400–600 | [Latin](https://fonts.gstatic.com/s/inter/v21/UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa1ZL7.woff2) · [Vietnamese](https://fonts.gstatic.com/s/inter/v21/UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa2pL7SUc.woff2) |
| JetBrains Mono | 2.211, Google Fonts v24 | 400–500 | [Latin](https://fonts.gstatic.com/s/jetbrainsmono/v24/tDbv2o-flEEny0FZhsfKu5WU4zr3E_BX0PnT8RD8yKwBNntkaToggR7BYRbKPxDcwg.woff2) · [Vietnamese](https://fonts.gstatic.com/s/jetbrainsmono/v24/tDbv2o-flEEny0FZhsfKu5WU4zr3E_BX0PnT8RD8yKwBNntkaToggR7BYRbKPx_cwhsk.woff2) |

Cả ba font có giấy phép SIL OFL 1.1. [Manrope OFL](../../../frontend/public/fonts/manrope-OFL.txt) · [Inter OFL](../../../frontend/public/fonts/inter-OFL.txt) · [JetBrains Mono OFL](../../../frontend/public/fonts/jetbrains-mono-OFL.txt)

Favicon SVG giữ nền deep pine, vòm citron và các nút nối của Stitch. `BrandLogo` dùng chung chính tệp SVG đó và wordmark ContextBridge cho Auth, App Shell, Not Found và Design System Preview. [BrandLogo](../../../frontend/src/components/BrandLogo.tsx) · [Favicon](../../../frontend/public/favicon.svg) · [Stitch Overview](stitch_contextbridge_ui_prototype/2._workspace_overview/screen.png)

Design System gốc dẫn đến năm sticker sheet chưa có trong export. CB-004A dùng HTML/PNG hiện có để đối chiếu các mẫu lặp lại, đúng nguồn tham chiếu Project Owner đã chọn.
