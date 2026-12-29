import { useEffect } from "react";
import { matchPath, Route, Routes, useLocation } from "react-router";
import { AppLayout } from "../components/layout/AppLayout";
import { AuthLayout } from "../components/layout/AuthLayout";
import { AuthPlaceholderPage } from "../pages/AuthPlaceholderPage";
import { DesignSystemPage } from "../pages/DesignSystemPage";
import { HomePage } from "../pages/HomePage";
import { NotFoundPage } from "../pages/NotFoundPage";
import {
  WorkspaceManagementPage,
  WorkspacePlaceholderPage,
} from "../pages/WorkspacePlaceholderPage";
import {
  findWorkspaceSection,
  workspaceList,
  workspaceSections,
} from "./workspaceRoutes";

const pageTitles = {
  "/": "Demo",
  "/sign-in": "Sign In",
  "/create-account": "Create Account",
  "/workspaces": "Workspace Management",
  "/design-system": "Citrus Bridge",
};

export function App() {
  const { pathname } = useLocation();
  const title =
    findWorkspaceSection(pathname)?.label ??
    Object.entries(pageTitles).find(([path]) =>
      matchPath(path, pathname),
    )?.[1] ??
    "Không tìm thấy trang";

  useEffect(() => {
    document.title = `${title} · ContextBridge`;
  }, [title]);

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/design-system" element={<DesignSystemPage />} />
      <Route element={<AuthLayout />}>
        <Route path="/sign-in" element={<AuthPlaceholderPage />} />
        <Route
          path="/create-account"
          element={<AuthPlaceholderPage createAccount />}
        />
      </Route>
      <Route path={workspaceList} element={<AppLayout />}>
        <Route index element={<WorkspaceManagementPage />} />
        <Route path=":workspaceId">
          {workspaceSections.map(({ segment, label, description }) => {
            const page = (
              <WorkspacePlaceholderPage
                title={label}
                description={description}
                overview={!segment}
              />
            );
            return segment ? (
              <Route key={segment} path={segment} element={page} />
            ) : (
              <Route key="overview" index element={page} />
            );
          })}
        </Route>
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
