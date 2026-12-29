import { Outlet } from "react-router";
import { BrandLogo } from "../BrandLogo";

export function AuthLayout() {
  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-2">
      <div className="flex min-h-dvh min-w-0 flex-col px-cb-lg py-cb-lg sm:px-12 lg:px-cb-xl xl:px-16">
        <header>
          <BrandLogo />
        </header>

        <main className="mx-auto flex w-full max-w-md grow items-center py-cb-xl">
          <Outlet />
        </main>

        <p className="text-cb-label-sm text-cb-on-surface-variant">
          ContextBridge · Prototype nội bộ
        </p>
      </div>

      <aside className="hidden flex-col justify-center bg-cb-secondary px-12 py-cb-xl text-cb-on-secondary lg:flex xl:px-20">
        <div className="mx-auto w-full max-w-md">
          <p className="font-cb-heading text-cb-display text-cb-primary">
            Right context.
            <br />
            Right budget.
          </p>
          <p className="mt-cb-md text-cb-body-lg">
            Kết nối tri thức dự án với nhiệm vụ của bạn để chuẩn bị một gói ngữ
            cảnh có thể truy vết nguồn.
          </p>
          <div className="mt-cb-xl grid grid-cols-2 gap-cb-md">
            <p className="rounded-cb-form bg-cb-surface-lowest p-cb-md text-cb-label-lg text-cb-on-surface">
              Tri thức dự án
            </p>
            <p className="rounded-cb-form bg-cb-primary p-cb-md text-cb-label-lg text-cb-on-primary">
              Nhiệm vụ và ngân sách
            </p>
          </div>
          <p
            aria-hidden="true"
            className="my-cb-sm text-center text-cb-title-lg text-cb-primary"
          >
            ↓
          </p>
          <div className="rounded-cb-form bg-cb-surface-container p-cb-md text-cb-on-surface">
            <p className="font-cb-heading text-cb-title-md">Context Package</p>
            <p className="mt-cb-xs text-cb-body-sm text-cb-on-surface-variant">
              Nội dung theo nhiệm vụ cùng nguồn tham chiếu.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}
