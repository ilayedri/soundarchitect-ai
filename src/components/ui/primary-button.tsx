import type { ButtonHTMLAttributes } from "react";

type PrimaryButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

export function PrimaryButton({ className = "", ...props }: PrimaryButtonProps) {
  return (
    <button
      className={`mt-3 h-14 w-full rounded-2xl bg-black px-6 text-base font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-black/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/20 ${className}`}
      {...props}
    />
  );
}
