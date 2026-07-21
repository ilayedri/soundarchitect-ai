import type { SelectHTMLAttributes } from "react";

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  options: string[];
};

export function Select({ label, options, id, ...props }: SelectProps) {
  return (
    <label className="flex w-full flex-col gap-2.5 text-sm font-medium text-slate-300" htmlFor={id}>
      <span className="tracking-[0.01em]">{label}</span>
      <select
        id={id}
        className="h-12 cursor-pointer appearance-none rounded-2xl border border-white/15 bg-slate-900/70 px-4 text-base text-slate-100 outline-none transition duration-200 focus:border-cyan-300/45 focus:ring-2 focus:ring-cyan-300/25"
        {...props}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
