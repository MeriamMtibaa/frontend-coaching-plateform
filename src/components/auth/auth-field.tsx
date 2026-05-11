import type { InputHTMLAttributes } from "react";

type AuthFieldProps = {
  label: string;
  wrapperClassName?: string;
} & InputHTMLAttributes<HTMLInputElement>;

export function AuthField({
  id,
  label,
  className,
  wrapperClassName,
  ...props
}: AuthFieldProps) {
  return (
    <div className={wrapperClassName}>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-white/78">
        {label}
      </label>
      <input id={id} className={`auth-input ${className ?? ""}`.trim()} {...props} />
    </div>
  );
}
