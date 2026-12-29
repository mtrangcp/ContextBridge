import type { ReactNode } from "react";
import { NavLink } from "react-router";
import {
  demoWorkspace,
  workspaceList,
  workspaceSections,
} from "../../app/workspaceRoutes";
import { BrandLogo } from "../BrandLogo";
import { Badge } from "../ui/Badge";
import { NavigationIcon } from "./NavigationIcon";

const planned = [
  "Package History",
  "AI Playground",
  "Evaluation",
  "TokenPilot",
  "Integrations",
];

export function WorkspaceNavigation({
  scoped,
  closeButton,
}: {
  scoped: boolean;
  closeButton?: ReactNode;
}) {
  return (
    <div className="flex h-full flex-col gap-cb-lg">
      <div className="flex flex-col gap-cb-md">
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-cb-xs">
          <BrandLogo />
          {closeButton}
        </div>
        <NavLink
          end
          to={workspaceList}
          aria-label="Quản lý workspace"
          className="flex min-h-cb-control items-center justify-between gap-cb-sm rounded-cb-pill border border-cb-outline-variant bg-cb-surface-lowest px-cb-md text-cb-label-lg hover:border-cb-secondary aria-[current=page]:border-cb-secondary"
        >
          <span className="flex min-w-0 items-center gap-cb-sm">
            <span
              aria-hidden="true"
              className="size-2.5 shrink-0 rounded-full border border-cb-secondary bg-cb-primary"
            />
            <span>{scoped ? demoWorkspace.name : "Workspaces"}</span>
          </span>
          <NavigationIcon name="switcher" />
        </NavLink>
      </div>

      <nav aria-label="Điều hướng workspace" className="grid gap-cb-xs">
        {workspaceSections.map(({ href, label, icon }) => (
          <NavLink
            key={href}
            to={href}
            end
            className="flex min-h-cb-control items-center gap-cb-sm rounded-cb-pill px-cb-md py-cb-sm text-cb-label-lg text-cb-on-surface-variant hover:bg-cb-surface-high aria-[current=page]:bg-cb-secondary aria-[current=page]:text-cb-on-secondary"
          >
            <NavigationIcon name={icon} />
            {label}
          </NavLink>
        ))}
      </nav>

      <section aria-label="Tính năng dự kiến">
        <p className="px-cb-md text-cb-label-xs text-cb-on-surface-variant">
          Explore
        </p>
        <ul className="mt-cb-sm grid gap-cb-xs">
          {planned.map((label) => (
            <li
              key={label}
              className="flex min-w-0 items-center justify-between gap-cb-xs px-cb-md py-cb-xs text-cb-label-sm text-cb-on-surface-variant"
            >
              <span className="min-w-0">{label}</span>
              <Badge className="shrink-0 bg-cb-surface-high!">Planned</Badge>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-auto flex items-center gap-cb-sm border-t border-cb-outline-variant pt-cb-md">
        <span
          aria-hidden="true"
          className="grid size-9 shrink-0 place-items-center rounded-full bg-cb-secondary text-cb-label-sm text-cb-on-secondary"
        >
          CB
        </span>
        <div>
          <p className="text-cb-label-lg">Người dùng demo</p>
          <p className="text-cb-label-sm text-cb-on-surface-variant">
            Hồ sơ minh họa
          </p>
        </div>
      </div>
    </div>
  );
}
