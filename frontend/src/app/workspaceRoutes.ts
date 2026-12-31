import { matchPath } from "react-router";
import { demoPackageId, demoWorkspace } from "../mocks/demoIds";

export { demoPackageId, demoWorkspace } from "../mocks/demoIds";

export const workspaceList = "/workspaces";
export const demoOverview = `${workspaceList}/${demoWorkspace.id}`;

export const workspaceSections = [
  {
    segment: "",
    href: demoOverview,
    label: "Overview",
    icon: "overview",
    description: "Điểm vào workspace mẫu và các màn hình ContextBridge.",
  },
  {
    segment: "knowledge",
    href: `${demoOverview}/knowledge`,
    label: "Knowledge Hub",
    icon: "knowledge",
    description: "Khu vực quản lý tri thức và nguồn tham chiếu của workspace.",
  },
  {
    segment: "studio",
    href: `${demoOverview}/studio`,
    label: "Context Studio",
    icon: "studio",
    description: "Khu vực chuẩn bị nhiệm vụ và ngân sách cho Context Package.",
  },
  {
    segment: "packages/:packageId",
    href: `${demoOverview}/packages/${demoPackageId}`,
    label: "Context Package Review",
    icon: "package",
    description: "Khu vực xem lại Context Package và các nguồn đi kèm.",
  },
] as const;

export function findWorkspaceSection(pathname: string) {
  return workspaceSections.find(({ segment }) => {
    const pattern = `${workspaceList}/:workspaceId${segment ? `/${segment}` : ""}`;
    const match = matchPath(pattern, pathname);
    return (
      match?.params.workspaceId === demoWorkspace.id &&
      (match.params.packageId === undefined ||
        match.params.packageId === demoPackageId)
    );
  });
}
