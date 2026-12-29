import { Link } from "react-router";
import { demoOverview, demoWorkspace } from "../app/workspaceRoutes";
import { Badge } from "../components/ui/Badge";
import { Card } from "../components/ui/Card";

export function WorkspacePlaceholderPage({
  title,
  description,
  overview = false,
}: {
  title: string;
  description: string;
  overview?: boolean;
}) {
  return (
    <Card
      className={`sm:p-cb-xl ${overview ? "bg-cb-success-container!" : ""}`}
    >
      <Badge>Đang phát triển</Badge>
      <h1 className="mt-cb-sm text-cb-display text-cb-secondary">{title}</h1>
      <p className="mt-cb-sm max-w-prose text-cb-on-surface-variant">
        {description}
      </p>
    </Card>
  );
}

export function WorkspaceManagementPage() {
  return (
    <div className="grid gap-cb-lg">
      <WorkspacePlaceholderPage
        title="Workspace Management"
        description="Danh sách workspace mẫu để kiểm tra điều hướng."
      />
      <Card className="max-w-md">
        <div className="flex flex-wrap items-center gap-cb-sm">
          <h2 className="text-cb-title-lg">{demoWorkspace.name}</h2>
          <Badge variant="success">Workspace mẫu</Badge>
        </div>
        <p className="mt-cb-sm text-cb-on-surface-variant">
          Mở Overview để xem bộ khung các màn hình thuộc workspace.
        </p>
        <Link
          to={demoOverview}
          className="mt-cb-md inline-flex min-h-cb-control items-center rounded-cb-pill bg-cb-primary px-cb-md py-cb-sm text-cb-label-lg text-cb-on-primary hover:bg-cb-primary-container"
        >
          Mở Overview{" "}
          <span aria-hidden="true" className="ml-cb-sm">
            →
          </span>
        </Link>
      </Card>
    </div>
  );
}
