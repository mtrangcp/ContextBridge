import { useEffect, useRef, useState } from "react";
import { Link, Outlet, useLocation } from "react-router";
import {
  demoOverview,
  demoWorkspace,
  findWorkspaceSection,
  workspaceList,
} from "../../app/workspaceRoutes";
import { NotFoundPage } from "../../pages/NotFoundPage";
import { Button } from "../ui/Button";
import { NavigationIcon } from "./NavigationIcon";
import { WorkspaceNavigation } from "./WorkspaceNavigation";

export function AppLayout() {
  const { pathname, key } = useLocation();
  const drawer = useRef<HTMLDialogElement>(null);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const section = findWorkspaceSection(pathname);
  const isWorkspaceList = /^\/workspaces\/?$/i.test(pathname);

  useEffect(() => {
    drawer.current?.close();
  }, [key]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    function closeOnDesktop(event: MediaQueryListEvent) {
      if (event.matches) drawer.current?.close();
    }
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  function showDrawer() {
    if (!drawer.current || drawer.current.open) return;
    drawer.current.showModal();
    setDrawerOpen(true);
    closeButton.current?.focus();
  }

  function restoreFocus() {
    setDrawerOpen(false);
    if (openButton.current?.getClientRects().length) openButton.current.focus();
  }

  if (!section && !isWorkspaceList) return <NotFoundPage />;

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[var(--spacing-cb-sidebar)_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-dvh self-start overflow-y-auto border-r border-cb-outline-variant bg-cb-surface-container px-cb-md py-cb-lg lg:block">
        <WorkspaceNavigation scoped={Boolean(section)} />
      </aside>

      <dialog
        ref={drawer}
        id="workspace-drawer"
        aria-label="Menu workspace"
        onClose={restoreFocus}
        className="cb-workspace-drawer fixed inset-y-0 left-0 m-0 h-dvh max-h-none w-72 max-w-full overflow-y-auto bg-cb-surface-container px-cb-md py-cb-lg text-cb-on-surface lg:hidden"
      >
        <WorkspaceNavigation
          scoped={Boolean(section)}
          closeButton={
            <Button
              ref={closeButton}
              variant="outline"
              aria-label="Đóng menu"
              className="w-cb-control px-0!"
              onClick={() => drawer.current?.close()}
            >
              <NavigationIcon name="close" />
            </Button>
          }
        />
      </dialog>

      <div className="min-w-0">
        <header className="flex min-h-16 items-center gap-cb-md border-b border-cb-outline-variant bg-cb-background px-cb-md py-cb-sm sm:px-cb-xl">
          <Button
            ref={openButton}
            variant="outline"
            aria-label="Mở menu"
            aria-haspopup="dialog"
            aria-controls="workspace-drawer"
            aria-expanded={drawerOpen}
            className="w-cb-control shrink-0 px-0! lg:hidden"
            onClick={showDrawer}
          >
            <NavigationIcon name="menu" />
          </Button>
          <nav aria-label="Đường dẫn">
            <ol className="flex flex-wrap items-center gap-x-cb-sm gap-y-cb-xs text-cb-label-sm text-cb-on-surface-variant">
              {section ? (
                <>
                  <li>
                    <Link
                      to={workspaceList}
                      className="rounded-sm hover:underline"
                    >
                      Workspaces
                    </Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li>
                    {section.segment ? (
                      <Link
                        to={demoOverview}
                        className="rounded-sm hover:underline"
                      >
                        {demoWorkspace.name}
                      </Link>
                    ) : (
                      demoWorkspace.name
                    )}
                  </li>
                  <li aria-hidden="true">/</li>
                  <li
                    aria-current="page"
                    className="font-semibold text-cb-on-surface"
                  >
                    {section.label}
                  </li>
                </>
              ) : (
                <li
                  aria-current="page"
                  className="font-semibold text-cb-on-surface"
                >
                  Workspace Management
                </li>
              )}
            </ol>
          </nav>
        </header>

        <main className="mx-auto max-w-cb-content px-cb-md py-cb-lg sm:px-cb-xl sm:py-cb-xl">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
