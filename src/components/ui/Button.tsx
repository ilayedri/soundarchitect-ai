"use client";

import { motion } from "framer-motion";
import type { HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

type ButtonProps = Omit<HTMLMotionProps<"button">, "children"> & {
  children?: ReactNode;
  loading?: boolean;
  loadingLabel?: string;
};

export function Button({ children, loading = false, loadingLabel, className = "", ...props }: ButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      transition={{ type: "spring", stiffness: 280, damping: 20 }}
      className={`inline-flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-cyan-500/80 px-6 text-base font-semibold text-slate-950 transition-colors duration-300 hover:bg-cyan-400 disabled:cursor-not-allowed disabled:bg-slate-600 disabled:text-slate-300 ${className}`}
      disabled={loading || props.disabled}
      {...props}
    >
      <span>{loading ? (loadingLabel ?? "...") : children}</span>
      <span className={`text-lg transition-transform duration-300 ${loading ? "translate-x-0" : "group-hover:translate-x-0.5"}`}>
        →
      </span>
    </motion.button>
  );
}
