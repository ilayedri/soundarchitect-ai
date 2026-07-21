"use client";

import { motion } from "framer-motion";

type PageHeaderProps = {
  title: string;
  description: string;
};

export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="mb-8 rounded-3xl border border-white/15 bg-slate-950/60 px-6 py-6 shadow-[0_24px_60px_-40px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:px-8"
    >
      <h2 className="text-3xl font-semibold tracking-tight text-slate-100 sm:text-4xl">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">{description}</p>
    </motion.div>
  );
}
