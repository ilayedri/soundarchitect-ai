import type { ReactNode } from "react";

type PremiumCardProps = {
  children: ReactNode;
};

export function PremiumCard({ children }: PremiumCardProps) {
  return (
    <div className="w-full rounded-[2rem] border border-black/10 bg-white p-6 shadow-premium sm:p-8">
      {children}
    </div>
  );
}
