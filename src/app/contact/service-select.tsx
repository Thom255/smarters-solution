import type { SelectHTMLAttributes } from "react";
import { forwardRef } from "react";

type ServiceOption = { value: string; label: string };

import { services } from "@/config/services";
import { cn } from "@/lib/utils";

interface ServiceSelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "onChange"> {
  label: string;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  options?: Array<ServiceOption>;
}

export const ServiceSelect = forwardRef<HTMLSelectElement, ServiceSelectProps>(
  function ServiceSelect(
    {
      label,
      error,
      disabled,
      required,
      options,
      className,
      id,
      name,
      ...rest
    },
    ref,
  ) {
    const selectId = id ?? `select-${name ?? "service"}`;
    const serviceOptions: Array<ServiceOption> = [
      ...services.map((service) => ({
        value: service.slug,
        label: service.title,
      })),
      { value: "", label: "General enquiry" },
    ];

    const effectiveOptions: Array<ServiceOption> =
      options ?? serviceOptions;

    return (
      <div className="space-y-1.5">
        <label
          htmlFor={selectId}
          className="block text-sm font-medium text-ink-800"
        >
          {label}
          {required && <span className="ml-0.5 text-rose-500">*</span>}
        </label>
        <select
          ref={ref}
          id={selectId}
          name={name}
          required={required}
          disabled={disabled}
          className={cn(
            "w-full rounded-xl border border-ink-200 bg-white px-3 py-2.5 text-sm text-ink-900 shadow-soft placeholder:text-ink-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/40 disabled:cursor-not-allowed disabled:border-ink-200 disabled:bg-ink-50",
            className,
          )}
          aria-describedby={
            error ? `${selectId}-error` : undefined
          }
          aria-invalid={error ? true : undefined}
          {...rest}
        >
          <option value="" disabled>
            Choose a service
          </option>
          {effectiveOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {error ? (
          <p
            id={`${selectId}-error`}
            className="mt-1.5 text-sm text-rose-600"
            role="alert"
          >
            {error}
          </p>
        ) : null}
      </div>
    );
  },
);

ServiceSelect.displayName = "ServiceSelect";
