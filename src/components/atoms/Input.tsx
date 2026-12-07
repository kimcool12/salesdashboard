import type { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: string;
};

export function Input({ id, label, className = "", ...rest }: InputProps) {
  return (
    <label htmlFor={id} className="flex flex-col gap-1.5 text-sm font-medium">
      <span>{label}</span>
      <input
        id={id}
        className={`w-full rounded-md bg-white px-3 py-2 text-sm ring-1 ring-line placeholder:text-muted/70 focus-visible:outline-2 focus-visible:outline-accent ${className}`}
        {...rest}
      />
    </label>
  );
}
