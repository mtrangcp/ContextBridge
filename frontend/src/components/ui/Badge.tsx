import type { ComponentPropsWithRef } from "react";

const variants = {
  neutral: "bg-cb-surface-container text-cb-on-surface-variant",
  success: "bg-cb-success-container text-cb-on-success-container",
  warning: "bg-cb-warning-container text-cb-on-warning-container",
  error: "bg-cb-error-container text-cb-on-error-container",
};

type BadgeProps = ComponentPropsWithRef<"span"> & {
  variant?: keyof typeof variants;
};

export function Badge({
  variant = "neutral",
  className = "",
  ...props
}: BadgeProps) {
  return (
    <span
      {...props}
      className={`inline-flex items-center rounded-cb-pill px-cb-sm py-cb-xs text-cb-label-sm ${variants[variant]} ${className}`}
    />
  );
}
