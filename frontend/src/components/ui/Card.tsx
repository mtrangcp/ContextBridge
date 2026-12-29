import type { ComponentPropsWithRef } from "react";

export function Card({
  className = "",
  ...props
}: ComponentPropsWithRef<"div">) {
  return (
    <div
      {...props}
      className={`min-w-0 rounded-cb-card border border-cb-outline-variant bg-cb-surface-lowest p-cb-lg text-cb-on-surface ${className}`}
    />
  );
}
