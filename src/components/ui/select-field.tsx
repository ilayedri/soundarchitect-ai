import type { SelectHTMLAttributes } from "react";

type SelectFieldProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  options: string[];
};

export function SelectField({ label, options, id, ...props }: SelectFieldProps) {
  return (
    <label className="flex w-full flex-col gap-2.5 text-sm font-medium text-black/75" htmlFor={id}>
      <span className="tracking-[0.01em]">{label}</span>
      <select
        id={id}
        className="h-12 cursor-pointer appearance-none rounded-2xl border border-black/10 bg-white/90 px-4 text-base text-black outline-none transition duration-200 focus:border-black/25 focus:ring-2 focus:ring-black/5"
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
