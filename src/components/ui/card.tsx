import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "premium-card rounded-[28px] border border-white/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(166,203,211,0.1))] shadow-[0_14px_34px_rgba(75,0,130,0.08)]",
        className,
      )}
      {...props}
    />
  );
}
