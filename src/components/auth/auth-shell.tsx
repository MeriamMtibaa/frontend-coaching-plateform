import Image from "next/image";
import type { ReactNode } from "react";

type AuthShellProps = {
  backgroundAlt: string;
  children: ReactNode;
  sideContent?: ReactNode;
  contentWidth?: string;
};

export function AuthShell({
  backgroundAlt,
  children,
  sideContent,
  contentWidth = "max-w-[30rem]",
}: AuthShellProps) {
  return (
    <main className="auth-cosmic-bg relative min-h-screen overflow-hidden text-white">
      <Image
        src="/images/backgrounds/bg_edited.png"
        alt={backgroundAlt}
        fill
        priority
        className="scale-[1.22] object-cover object-center opacity-42 blur-[8px] saturate-125"
      />
      <div className="sacred-geometry absolute inset-0 opacity-[0.08]" />
      <div className="soft-ray-overlay absolute inset-0 opacity-35" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(255,255,255,0.34),transparent_12%),radial-gradient(circle_at_50%_28%,rgba(255,255,255,0.18),transparent_18%),linear-gradient(180deg,rgba(75,0,130,0.2),rgba(75,0,130,0.62))]" />
      <div className="absolute -left-16 top-24 h-64 w-64 rounded-full bg-[rgba(64,224,208,0.18)] blur-3xl" />
      <div className="absolute -right-14 top-10 h-72 w-72 rounded-full bg-[rgba(138,43,226,0.24)] blur-3xl" />
      <div className="absolute bottom-0 left-1/2 h-56 w-[40rem] -translate-x-1/2 rounded-full bg-[rgba(166,203,211,0.18)] blur-3xl" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center justify-center px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid w-full max-w-6xl items-center gap-8 lg:grid-cols-[1.04fr_0.9fr]">
          {sideContent ? <section className="hidden pr-6 text-white lg:block">{sideContent}</section> : null}

          <section className={`auth-glass-card relative mx-auto w-full ${contentWidth} overflow-hidden rounded-[34px] p-5 sm:p-7 lg:p-8`}>
            <div className="auth-energy-overlay absolute inset-0 opacity-70" />
            <div className="sacred-geometry absolute -right-10 -top-10 h-28 w-28 rounded-full opacity-15" />
            {children}
          </section>
        </div>
      </div>
    </main>
  );
}
