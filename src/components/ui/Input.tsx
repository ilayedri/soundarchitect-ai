import type { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
};

export function Input({ label, id, ...props }: InputProps) {
  return (
    <label className="flex w-full flex-col gap-2.5 text-sm font-medium text-slate-300" htmlFor={id}>
      <span className="tracking-[0.01em]">{label}</span>
      <input
        id={id}
        className="h-12 rounded-2xl border border-white/15 bg-slate-900/70 px-4 text-base text-slate-100 outline-none transition duration-200 placeholder:text-slate-500 focus:border-cyan-300/45 focus:ring-2 focus:ring-cyan-300/25"
        {...props}
      />
    </label>
  );
}
