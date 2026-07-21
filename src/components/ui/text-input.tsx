import type { InputHTMLAttributes } from "react";

type TextInputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
};

export function TextInput({ label, id, ...props }: TextInputProps) {
  return (
    <label className="flex w-full flex-col gap-2.5 text-sm font-medium text-black/75" htmlFor={id}>
      <span className="tracking-[0.01em]">{label}</span>
      <input
        id={id}
        className="h-12 rounded-2xl border border-black/10 bg-white/90 px-4 text-base text-black outline-none transition duration-200 placeholder:text-black/30 focus:border-black/25 focus:ring-2 focus:ring-black/5"
        {...props}
      />
    </label>
  );
}
