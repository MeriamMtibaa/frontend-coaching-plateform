"use client";

import Image from "next/image";
import Link from "next/link";

function BrandSigil() {
  return (
    <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(34,22,75,0.18)] bg-white/52 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-sm">
      <svg viewBox="0 0 48 48" className="h-8 w-8 text-[rgba(71,48,120,0.78)]" fill="none" stroke="currentColor" strokeWidth="1.2">
        <circle cx="24" cy="24" r="14" />
        <circle cx="24" cy="24" r="10" />
        <circle cx="24" cy="24" r="6" />
        <path d="M24 10v28M10 24h28M14 14l20 20M34 14 14 34" />
      </svg>
    </div>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
      <path d="m5 7 7 5 7-5" />
    </svg>
  );
}

function KeyIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="8" cy="15" r="3.5" />
      <path d="M11 15h9" />
      <path d="M17 15v-2.5" />
      <path d="M20 15v-2.5" />
    </svg>
  );
}

function EyeOffIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 3 21 21" />
      <path d="M10.6 10.7A3 3 0 0 0 12 15a3 3 0 0 0 2.2-.9" />
      <path d="M9.4 5.3A10.8 10.8 0 0 1 12 5c5.4 0 9.3 3.6 10.5 7-.4.9-.9 1.9-1.7 2.9" />
      <path d="M6.2 6.3C4.2 7.6 2.8 9.5 2.3 12c1.2 3.4 5.1 7 9.7 7 1.7 0 3.2-.4 4.6-1.1" />
    </svg>
  );
}

function GoogleGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <path fill="#EA4335" d="M12 10.2v3.9h5.4c-.2 1.2-.9 2.3-1.9 3l3.1 2.4c1.8-1.7 2.9-4.2 2.9-7.1 0-.7-.1-1.4-.2-2H12Z" />
      <path fill="#34A853" d="M12 21c2.6 0 4.8-.9 6.4-2.4l-3.1-2.4c-.9.6-2 .9-3.3.9-2.5 0-4.6-1.7-5.4-4H3.4v2.5A9.7 9.7 0 0 0 12 21Z" />
      <path fill="#FBBC05" d="M6.6 13.1A5.8 5.8 0 0 1 6.3 12c0-.4.1-.8.2-1.1V8.4H3.4A9.7 9.7 0 0 0 2.3 12c0 1.5.4 2.9 1.1 4.1l3.2-3Z" />
      <path fill="#4285F4" d="M12 6.8c1.4 0 2.7.5 3.7 1.5l2.8-2.8A9.3 9.3 0 0 0 12 3 9.7 9.7 0 0 0 3.4 8.4l3.2 2.5c.8-2.4 2.9-4.1 5.4-4.1Z" />
    </svg>
  );
}

function FacebookGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <circle cx="12" cy="12" r="10" fill="#1877F2" />
      <path fill="#fff" d="M13.1 19v-6h2l.3-2.3H13V9.2c0-.7.2-1.2 1.2-1.2h1.3V6c-.2 0-.9-.1-1.8-.1-1.8 0-3 1.1-3 3.2v1.8H8.8V13h1.9v6h2.4Z" />
    </svg>
  );
}

function TndBadge() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-[rgba(64,32,110,0.14)] bg-white/74 px-2.5 py-1 text-[0.76rem] font-semibold text-[rgba(49,33,93,0.9)] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]">
      <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[rgba(88,59,145,0.92)] text-[0.55rem] text-white">
        T
      </span>
      TND
    </span>
  );
}

export function LoginPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[linear-gradient(135deg,#d3f8f2_0%,#d8edf7_30%,#d8d6fb_66%,#d8b9f3_100%)] text-[rgba(37,25,74,0.96)]">
      <Image
        src="/images/hero/bgfinal.png"
        alt="Montagnes pastel apaisantes"
        fill
        priority
        className="object-cover object-center opacity-60"
      />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(226,255,249,0.44),rgba(229,217,255,0.28))]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(255,255,255,0.58),transparent_26%),radial-gradient(circle_at_82%_22%,rgba(255,255,255,0.24),transparent_18%),radial-gradient(circle_at_74%_68%,rgba(255,255,255,0.3),transparent_20%)]" />
      <div className="pointer-events-none absolute left-[-6rem] top-6 h-72 w-[30rem] rounded-full border border-white/22 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.42),transparent_58%)] blur-sm" />
      <div className="pointer-events-none absolute left-0 top-[4.5rem] h-[22rem] w-[30rem] bg-[linear-gradient(135deg,transparent,rgba(255,255,255,0.44),transparent)] opacity-70 blur-xl" />
      <div className="pointer-events-none absolute bottom-[-2rem] right-12 h-48 w-72 rounded-[50%] bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.76),rgba(162,220,232,0.24)_28%,transparent_56%)] opacity-65" />
      <div className="pointer-events-none absolute bottom-10 right-[5.5rem] h-8 w-8 rounded-full bg-[radial-gradient(circle,rgba(136,209,222,0.94),rgba(255,255,255,0.42))] shadow-[0_0_18px_rgba(168,231,236,0.8)]" />
      <div className="pointer-events-none absolute bottom-7 right-[4.25rem] h-16 w-16 rounded-full border border-white/30" />
      <div className="pointer-events-none absolute bottom-5 right-12 h-[6.5rem] w-[6.5rem] rounded-full border border-white/25" />

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {[
          "left-[9%] top-[16%]",
          "left-[16%] top-[48%]",
          "left-[24%] top-[30%]",
          "left-[62%] top-[17%]",
          "left-[72%] top-[56%]",
          "left-[84%] top-[22%]",
          "left-[88%] top-[72%]",
        ].map((position) => (
          <span
            key={position}
            className={`absolute ${position} h-1.5 w-1.5 rounded-full bg-white/90 shadow-[0_0_14px_rgba(255,255,255,0.85)]`}
          />
        ))}
      </div>

      <div className="relative z-10 flex min-h-screen flex-col px-6 py-7 sm:px-10">
        <header className="flex items-start justify-between">
          <div className="flex items-start gap-3">
            <BrandSigil />
            <div className="pt-0.5">
              <p className="font-display text-[2rem] leading-none text-[rgba(20,14,55,0.96)]">
                Equilibrez
              </p>
              <p className="mt-1 text-[1.05rem] leading-none text-[rgba(33,23,64,0.86)]">
                by Monserrat
              </p>
            </div>
          </div>
        </header>

        <div className="mx-auto flex w-full max-w-5xl flex-1 items-center justify-center py-6">
          <div className="w-full max-w-[25rem]">
            <div className="text-center">
              <h1 className="font-display text-[3.15rem] leading-none text-[rgba(67,39,120,0.98)]">
                Se Connecter
              </h1>
              <p className="mt-2 text-[1.02rem] text-[rgba(34,25,64,0.86)]">
                Continuez votre voyage d&apos;harmonisation
              </p>
            </div>

            <section className="mt-4 rounded-[1.7rem] border border-[rgba(87,58,137,0.22)] bg-[linear-gradient(180deg,rgba(255,255,255,0.48),rgba(255,255,255,0.28))] p-4 shadow-[0_12px_24px_rgba(74,48,116,0.18),inset_0_1px_0_rgba(255,255,255,0.72)] backdrop-blur-md sm:p-5">
              <form className="space-y-3" action="/dashboard">
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-[1rem] font-medium text-[rgba(38,28,77,0.92)]">
                    Email
                  </label>
                  <div className="relative">
                    <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[rgba(105,88,138,0.74)]">
                      <MailIcon />
                    </span>
                    <input
                      id="email"
                      type="email"
                      placeholder="votre.email@exemple.com"
                      className="h-[3.15rem] w-full rounded-[1rem] border border-[rgba(102,82,148,0.34)] bg-white/46 pl-11 pr-4 text-[1rem] text-[rgba(35,24,72,0.9)] outline-none placeholder:text-[rgba(85,73,112,0.68)] focus:border-[rgba(80,60,138,0.46)]"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="password" className="mb-1.5 block text-[1rem] font-medium text-[rgba(38,28,77,0.92)]">
                    Mot de passe
                  </label>
                  <div className="relative">
                    <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[rgba(105,88,138,0.74)]">
                      <KeyIcon />
                    </span>
                    <input
                      id="password"
                      type="password"
                      placeholder="Mot de passe"
                      className="h-[3.15rem] w-full rounded-[1rem] border border-[rgba(102,82,148,0.34)] bg-white/46 pl-11 pr-11 text-[1rem] text-[rgba(35,24,72,0.9)] outline-none placeholder:text-[rgba(85,73,112,0.68)] focus:border-[rgba(80,60,138,0.46)]"
                      required
                    />
                    <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[rgba(105,88,138,0.74)]">
                      <EyeOffIcon />
                    </span>
                  </div>
                </div>

                <div className="flex justify-end pt-1">
                  <span className="text-[0.98rem] text-[rgba(71,45,112,0.82)]">Mot de passe oublie ?</span>
                </div>

                <button
                  type="submit"
                  className="h-[3.35rem] w-full rounded-full border border-[rgba(101,74,153,0.22)] bg-[linear-gradient(90deg,#7b42b9_0%,#8b56c0_42%,#36bfd7_100%)] text-[1.06rem] font-semibold text-white shadow-[0_14px_26px_rgba(91,56,150,0.28)] transition-transform hover:translate-y-[1px]"
                >
                  Acceder a votre espace
                </button>
              </form>
            </section>

            <div className="mt-5 flex items-center gap-4">
              <div className="h-px flex-1 bg-[rgba(51,30,88,0.72)]" />
              <span className="text-[1.05rem] font-medium tracking-[0.08em] text-[rgba(38,28,77,0.88)]">
                OU
              </span>
              <div className="h-px flex-1 bg-[rgba(51,30,88,0.72)]" />
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4">
              <button
                type="button"
                className="flex h-[3.5rem] items-center justify-center rounded-[1rem] border border-[rgba(101,74,153,0.24)] bg-[linear-gradient(180deg,rgba(255,255,255,0.72),rgba(255,255,255,0.46))] shadow-[0_10px_20px_rgba(91,56,150,0.1),inset_0_1px_0_rgba(255,255,255,0.68)] backdrop-blur-sm"
              >
                <GoogleGlyph />
              </button>
              <button
                type="button"
                className="flex h-[3.5rem] items-center justify-center rounded-[1rem] border border-[rgba(101,74,153,0.24)] bg-[linear-gradient(180deg,rgba(255,255,255,0.72),rgba(255,255,255,0.46))] shadow-[0_10px_20px_rgba(91,56,150,0.1),inset_0_1px_0_rgba(255,255,255,0.68)] backdrop-blur-sm"
              >
                <FacebookGlyph />
              </button>
            </div>

            <p className="mt-5 text-center text-sm text-[rgba(38,28,77,0.82)]">
              Pas encore membre ?{" "}
              <Link href="/register" className="font-semibold text-[rgba(86,56,145,0.94)]">
                Creer votre espace
              </Link>
            </p>
          </div>
        </div>

        <footer className="flex items-center justify-center pb-2 pt-6">
          <div className="flex items-center gap-3 rounded-full bg-white/40 px-4 py-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.72)] backdrop-blur-sm">
            <BrandSigil />
            <div className="leading-none">
              <p className="font-display text-[1.8rem] text-[rgba(20,14,55,0.96)]">Equilibrez</p>
              <p className="mt-1 text-[0.98rem] text-[rgba(33,23,64,0.86)]">by Monserrat</p>
            </div>
            <TndBadge />
          </div>
        </footer>
      </div>
    </main>
  );
}
