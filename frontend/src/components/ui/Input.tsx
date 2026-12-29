import type { ComponentPropsWithRef } from "react";

export function Input({
  className = "",
  type = "text",
  ...props
}: ComponentPropsWithRef<"input">) {
  return <input {...props} type={type} className={`cb-control ${className}`} />;
}
