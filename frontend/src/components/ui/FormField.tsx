import { useId, type ReactNode } from "react";

type FieldAttributes = {
  id: string;
  "aria-describedby"?: string;
  "aria-invalid"?: true;
};

type FormFieldProps = {
  id?: string;
  label: string;
  helperText?: string;
  error?: string;
  children: (attributes: FieldAttributes) => ReactNode;
};

export function FormField({
  id,
  label,
  helperText,
  error,
  children,
}: FormFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const helperId = helperText ? `${fieldId}-help` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;
  const description = [helperId, errorId].filter(Boolean).join(" ");

  return (
    <div className="grid min-w-0 gap-cb-sm">
      <label htmlFor={fieldId} className="text-cb-label-lg">
        {label}
      </label>
      {children({
        id: fieldId,
        "aria-describedby": description || undefined,
        "aria-invalid": error ? true : undefined,
      })}
      {helperText && (
        <p id={helperId} className="text-cb-body-sm text-cb-on-surface-variant">
          {helperText}
        </p>
      )}
      {error && (
        <p id={errorId} className="text-cb-body-sm text-cb-error">
          {error}
        </p>
      )}
    </div>
  );
}
