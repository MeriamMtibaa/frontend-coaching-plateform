import Link from "next/link";
import type { ReactNode } from "react";

type PublicPageShellProps = {
  title: string;
  description: string;
  eyebrow?: string;
  children?: ReactNode;
};

export function PublicPageShell({
  title,
  description,
  eyebrow = "Bientot disponible",
  children,
}: PublicPageShellProps) {
  return (
    <main className="landing-premium-bg relative min-h-screen overflow-hidden px-4 py-10 text-slate-900 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_14%,rgba(64,224,208,0.12),transparent_22%),radial-gradient(circle_at_86%_12%,rgba(138,43,226,0.1),transparent_20%),radial-gradient(circle_at_50%_28%,rgba(255,255,255,0.6),transparent_18%)]" />

      <div className="relative mx-auto flex min-h-[calc(100vh-5rem)] max-w-4xl items-center justify-center">
        <section className="section-card section-card-mist relative w-full overflow-hidden rounded-[34px] px-6 py-10 text-center sm:px-10 sm:py-12">
          <div className="pointer-events-none absolute left-[-4rem] top-10 h-40 w-40 rounded-full bg-[rgba(64,224,208,0.12)] blur-3xl" />
          <div className="pointer-events-none absolute right-[-4rem] bottom-8 h-44 w-44 rounded-full bg-[rgba(138,43,226,0.1)] blur-3xl" />

          <div className="relative mx-auto max-w-2xl">
            <span className="lumina-badge inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold tracking-[0.24em] text-[var(--primary)] uppercase shadow-sm">
              {eyebrow}
            </span>
            <h1 className="mt-6 font-display text-[2.7rem] leading-[1.02] text-slate-950 sm:text-[3.3rem]">
              {title}
            </h1>
            <p className="mt-4 text-[1rem] leading-8 text-slate-600 sm:text-[1.05rem]">
              {description}
            </p>

            {children ? <div className="mt-8">{children}</div> : null}

            <div className="mt-8 flex justify-center">
              <Link
                href="/"
                className="inline-flex h-11 items-center justify-center rounded-full border border-slate-900/18 bg-white/72 px-5 text-[0.88rem] font-semibold text-slate-900 shadow-[0_10px_22px_rgba(75,0,130,0.06)] hover:bg-white"
              >
                Retour accueil
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
