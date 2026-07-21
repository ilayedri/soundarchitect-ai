import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
};

export function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`glass-panel rounded-[2.1rem] p-6 sm:p-9 ${className}`}
    >
      {children}
    </div>
  );
}
