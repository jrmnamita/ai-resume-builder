import type { ChangeEvent } from "react";

interface BaseProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  error?: string;
  hint?: string;
}

interface TextFieldProps extends BaseProps {
  type?: "text" | "email" | "tel" | "url" | "month";
}

/** Accessible single-line text input with label, hint and error message. */
export function TextField({
  id,
  label,
  value,
  onChange,
  placeholder,
  required,
  error,
  hint,
  type = "text",
}: TextFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="label-base">
        {label}
        {required && (
          <span className="text-red-500" aria-hidden="true">
            {" "}
            *
          </span>
        )}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        required={required}
        placeholder={placeholder}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        onChange={(e: ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
        className={`input-base ${error ? "border-red-400 focus:border-red-500 focus:ring-red-500/15" : ""}`}
      />
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

interface TextAreaProps extends BaseProps {
  rows?: number;
}

/** Accessible multi-line textarea with label, hint and error message. */
export function TextAreaField({
  id,
  label,
  value,
  onChange,
  placeholder,
  required,
  error,
  hint,
  rows = 4,
}: TextAreaProps) {
  return (
    <div>
      <label htmlFor={id} className="label-base">
        {label}
        {required && (
          <span className="text-red-500" aria-hidden="true">
            {" "}
            *
          </span>
        )}
      </label>
      <textarea
        id={id}
        rows={rows}
        value={value}
        required={required}
        placeholder={placeholder}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        onChange={(e: ChangeEvent<HTMLTextAreaElement>) => onChange(e.target.value)}
        className={`input-base resize-y ${error ? "border-red-400 focus:border-red-500 focus:ring-red-500/15" : ""}`}
      />
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
