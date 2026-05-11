import Link from "next/link";
import type { ComponentType, SVGProps } from "react";

import { Card } from "@/components/ui/card";
import { LogOutIcon, LotusIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

export type SidebarItem = {
  label: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  href?: string;
  active?: boolean;
};

type SidebarProps = {
  items: readonly SidebarItem[];
};

export function Sidebar({ items }: SidebarProps) {
  return (
    <aside className="premium-card hidden w-[252px] shrink-0 flex-col rounded-[32px] border border-white/75 bg-[linear-gradient(180deg,rgba(255,255,255,0.94),rgba(166,203,211,0.08))] px-5 py-6 shadow-[0_18px_40px_rgba(75,0,130,0.07)] lg:flex lg:self-start xl:sticky xl:top-4 xl:min-h-[calc(100vh-32px)]">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-[24px] bg-[var(--primary-soft)] text-[var(--primary)] shadow-[0_10px_20px_rgba(75,0,130,0.05)]">
          <LotusIcon className="h-7 w-7" />
        </div>
        <div>
          <p className="text-[2rem] font-bold tracking-tight text-slate-900">Coaching</p>
          <p className="text-[0.9rem] text-slate-500">Bien-etre & Equilibre</p>
        </div>
      </div>
      <nav className="space-y-1.5">
        {items.map(({ label, icon: Icon, active, href }) => (
          <Link
            key={label}
            href={href ?? "#"}
            className={cn(
              "group relative flex items-center gap-3 rounded-[24px] border border-transparent px-3.5 py-3 text-[1.02rem] text-slate-600 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-white/80 hover:bg-[linear-gradient(180deg,rgba(255,255,255,0.88),rgba(166,203,211,0.14))] hover:text-[var(--primary-dark)] hover:shadow-[0_14px_28px_rgba(75,0,130,0.06)]",
              active &&
                "border-white/80 bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(166,203,211,0.14))] font-semibold text-[var(--primary)] shadow-[0_16px_30px_rgba(75,0,130,0.08)]",
            )}
          >
            <span
              className={cn(
                "absolute left-0 top-1/2 h-8 w-1 -translate-y-1/2 rounded-full bg-transparent transition-colors",
                active && "bg-[linear-gradient(180deg,var(--brand-violet),var(--brand-turquoise))]",
              )}
            />
            <div
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-[24px] bg-white/55 text-slate-500 transition-all duration-300 group-hover:bg-white/85 group-hover:text-[var(--primary)]",
                active && "bg-[var(--primary-soft)] text-[var(--primary)] shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]",
              )}
            >
              <Icon className="h-5 w-5" />
            </div>
            <span>{label}</span>
          </Link>
        ))}
      </nav>

      <Card className="mt-auto overflow-hidden rounded-[32px] border-0 bg-[linear-gradient(135deg,#40E0D0,#A6CBD3,#8A2BE2)] p-5 text-white shadow-[0_18px_34px_rgba(75,0,130,0.16)]">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-[24px] bg-white/18 text-base font-semibold text-white ring-1 ring-white/30">
            S
          </div>
          <div>
            <p className="font-semibold text-white">Sarah D.</p>
            <p className="text-sm text-white/85">Niveau Argent</p>
          </div>
        </div>
        <p className="mt-5 text-sm text-white/90">Fidelite active</p>
        <div className="mt-2 flex items-end justify-between gap-3">
          <p className="text-[2.3rem] font-bold tracking-tight">250 pts</p>
          <span className="rounded-full bg-white/18 px-3 py-1 text-xs font-semibold text-white">
            Argent
          </span>
        </div>
        <p className="mt-3 text-sm leading-6 text-white/85">
          Encore 250 pts pour debloquer votre prochain bon wellness.
        </p>
        <div className="mt-5 h-2.5 rounded-full bg-white/25">
          <div className="h-full w-1/2 rounded-full bg-white" />
        </div>
      </Card>

      <Link
        href="/login"
        className="mt-4 flex items-center gap-3 rounded-[24px] border border-transparent bg-white/36 px-4 py-3 text-[0.98rem] font-medium text-[var(--primary-dark)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-white/85 hover:bg-white/72 hover:shadow-[0_12px_24px_rgba(75,0,130,0.05)]"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-[24px] bg-white/78 text-[var(--primary)]">
          <LogOutIcon className="h-5 w-5" />
        </div>
        <span>Deconnexion</span>
      </Link>

      <Card className="mt-4 rounded-[24px] p-4 shadow-[0_10px_24px_rgba(75,0,130,0.04)]">
        <p className="text-base font-semibold text-slate-900">Besoin d&apos;aide ?</p>
        <p className="mt-1 text-sm text-slate-500">Contactez-nous sur WhatsApp</p>
      </Card>
    </aside>
  );
}
