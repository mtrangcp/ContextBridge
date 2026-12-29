import type { ComponentPropsWithRef } from "react";

const variants = {
  primary: "bg-cb-primary text-cb-on-primary hover:bg-cb-primary-container",
  secondary:
    "bg-cb-secondary text-cb-on-secondary hover:bg-cb-secondary-container hover:text-cb-on-secondary-container",
  outline:
    "border border-cb-outline bg-cb-surface-lowest text-cb-on-surface hover:bg-cb-surface-low",
  danger:
    "bg-cb-error text-cb-on-error hover:bg-cb-error-container hover:text-cb-on-error-container",
};

type ButtonProps = ComponentPropsWithRef<"button"> & {
  variant?: keyof typeof variants;
};

export function Button({
  variant = "primary",
  type = "button",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={`inline-flex min-h-cb-control items-center justify-center gap-cb-sm rounded-cb-pill px-cb-md py-cb-sm text-center text-cb-label-lg transition-colors duration-(--cb-state-duration) ease-cb-state enabled:cursor-pointer disabled:cursor-not-allowed disabled:border-transparent disabled:bg-cb-surface-high disabled:text-cb-on-surface-variant ${variants[variant]} ${className}`}
    />
  );
}
