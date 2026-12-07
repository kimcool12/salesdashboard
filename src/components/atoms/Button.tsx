import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  active?: boolean;
};

export function Button({ active = false, className = "", ...rest }: ButtonProps) {
  const tone = active
    ? "bg-ink text-white"
    : "bg-white text-ink ring-1 ring-line hover:bg-ink/5";
  return (
    <button
      type="button"
      aria-pressed={active}
      className={`rounded-md px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${tone} ${className}`}
      {...rest}
    />
  );
}
