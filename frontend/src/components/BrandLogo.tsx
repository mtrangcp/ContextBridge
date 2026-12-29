import { Link, type To } from "react-router";

export function BrandLogo({ to = "/" }: { to?: To }) {
  return (
    <Link
      to={to}
      className="inline-flex min-h-cb-control w-fit items-center gap-cb-sm rounded-cb-input font-cb-heading text-cb-title-lg text-cb-secondary"
    >
      <img
        src={`${import.meta.env.BASE_URL}favicon.svg`}
        alt=""
        width={36}
        height={36}
        className="shrink-0"
      />
      ContextBridge
    </Link>
  );
}
