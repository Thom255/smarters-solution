import type { ReactNode, InputHTMLAttributes } from "react";
import { forwardRef } from "react";

type FieldOptions = {
  label: string;
  name: string;
  hint?: ReactNode;
  error?: string;
  required?: boolean;
  id?: string;
  className?: string;
};

type TextFieldProps = FieldOptions &
  Omit<InputHTMLAttributes<HTMLInputElement>, "id" | "name" | "defaultValue">;

const fieldId = (name: string, suffix?: string) =>
  `field-${name}${suffix ? `-${suffix}` : ""}`;

export const InputField = forwardRef<HTMLInputElement, TextFieldProps>(
  (
    {
      label,
      name,
      hint,
      error,
      required,
      id,
      className,
      ...props
    },
    ref,
  ) => {
    const fieldIdValue = id ?? fieldId(name);
    const describedBy = [hint ? `${fieldIdValue}-hint` : null, error ? `${fieldIdValue}-error` : null]
      .filter(Boolean)
      .join(" ") || undefined;

    return (
      <div className={className}>
        <label
          htmlFor={fieldIdValue}
          className="block text-sm font-medium text-ink-800"
        >
          {label}
          {required ? <span className="ml-1 text-brand-600" aria-hidden="true">*</span> : null}
        </label>
        {hint ? (
          <p id={`${fieldIdValue}-hint`} className="mt-1.5 text-sm text-ink-500">
            {hint}
          </p>
        ) : null}
        <input
          ref={ref}
          id={fieldIdValue}
          name={name}
          className={`mt-1 block w-full rounded-xl border border-ink-200 bg-white px-3 py-2.5 text-sm text-ink-900 placeholder:text-ink-400 transition-colors focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-500/30 ${error ? "border-rose-300 focus:border-rose-400 focus:ring-rose-400/30" : ""}`}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          {...props}
        />
        {error ? (
          <p id={`${fieldIdValue}-error`} className="mt-1.5 text-sm text-rose-600" role="alert">
            {error}
          </p>
        ) : null}
      </div>
    );
  },
);

InputField.displayName = "InputField";
