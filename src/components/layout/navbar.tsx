import Link from "next/link";

import { Button } from "@/components/ui/button";
import { ChevronDownIcon, LotusIcon } from "@/components/ui/icons";

const navLinks = [
  { label: "Accueil", href: "/", active: true },
  { label: "Services", href: "#services", dropdown: true },
  { label: "A propos", href: "/about" },
  { label: "Temoignages", href: "#testimonials" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  return (
    <header className="mx-auto w-[calc(100%-12px)] max-w-[1840px] px-0 pt-2 sm:w-[calc(100%-16px)] lg:w-[calc(100%-24px)] lg:pt-3">
      <div className="flex items-center justify-between gap-5 rounded-[22px] border border-white/80 bg-white/92 px-5 py-2.5 shadow-[0_8px_24px_rgba(125,95,197,0.05)] backdrop-blur xl:px-7">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--primary-soft)] text-[var(--primary)]">
            <LotusIcon className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[1.8rem] font-bold leading-none tracking-tight text-slate-900">Coaching</p>
            <p className="mt-0.5 text-[0.92rem] leading-tight text-slate-500">Bien-etre & Equilibre</p>
          </div>
        </div>

        <nav className="hidden items-center gap-7 xl:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`flex items-center gap-1 whitespace-nowrap border-b-2 pb-2 text-[0.98rem] font-medium ${
                link.active
                  ? "border-[var(--primary)] text-[var(--primary)]"
                  : "border-transparent text-slate-700 hover:border-[rgba(138,43,226,0.25)] hover:text-[var(--primary)]"
              }`}
            >
              {link.label}
              {link.dropdown ? <ChevronDownIcon className="h-4 w-4" /> : null}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button variant="outline" href="/login" className="h-10 px-5 text-[0.95rem]">
            Se connecter
          </Button>
          <Button href="/booking" className="h-10 px-5 text-[0.95rem]">
            Commencer
          </Button>
        </div>
      </div>
    </header>
  );
}
