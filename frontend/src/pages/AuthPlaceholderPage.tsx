import { Link } from "react-router";
import { workspaceList } from "../app/workspaceRoutes";
import { Badge } from "../components/ui/Badge";
import { Card } from "../components/ui/Card";

export function AuthPlaceholderPage({
  createAccount = false,
}: {
  createAccount?: boolean;
}) {
  return (
    <Card className="w-full sm:p-cb-xl">
      <nav
        aria-label="Màn hình tài khoản"
        className="mb-cb-lg flex flex-wrap gap-cb-xs rounded-cb-form bg-cb-surface-container p-cb-xs"
      >
        <Link
          to="/sign-in"
          aria-current={createAccount ? undefined : "page"}
          className="min-w-28 grow rounded-cb-pill px-cb-sm py-cb-sm text-center text-cb-label-lg text-cb-secondary aria-[current=page]:bg-cb-secondary aria-[current=page]:text-cb-on-secondary"
        >
          Sign In
        </Link>
        <Link
          to="/create-account"
          aria-current={createAccount ? "page" : undefined}
          className="min-w-28 grow rounded-cb-pill px-cb-sm py-cb-sm text-center text-cb-label-lg text-cb-secondary aria-[current=page]:bg-cb-secondary aria-[current=page]:text-cb-on-secondary"
        >
          Create Account
        </Link>
      </nav>
      <Badge>Đang phát triển</Badge>
      <h1 className="mt-cb-sm text-cb-display">
        {createAccount ? "Create Account" : "Sign In"}
      </h1>
      <p className="mt-cb-sm text-cb-on-surface-variant">
        {createAccount
          ? "Form tạo tài khoản sẽ được triển khai khi xây dựng các màn hình Core."
          : "Form đăng nhập sẽ được triển khai khi xây dựng các màn hình Core."}{" "}
        Bạn có thể mở workspace mẫu ngay.
      </p>
      <Link
        to={workspaceList}
        className="mt-cb-lg inline-flex min-h-cb-control items-center justify-center rounded-cb-pill bg-cb-primary px-cb-md py-cb-sm text-cb-label-lg text-cb-on-primary hover:bg-cb-primary-container"
      >
        Mở workspace mẫu{" "}
        <span aria-hidden="true" className="ml-cb-sm">
          →
        </span>
      </Link>
    </Card>
  );
}
