import type { ComponentPropsWithRef } from "react";

export function Textarea({
  className = "",
  rows = 3,
  ...props
}: ComponentPropsWithRef<"textarea">) {
  return (
    <textarea
      {...props}
      rows={rows}
      className={`cb-control block resize-y ${className}`}
    />
  );
}
