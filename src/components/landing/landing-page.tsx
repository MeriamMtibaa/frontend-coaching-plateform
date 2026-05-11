import Image from "next/image";
import Link from "next/link";

import { Navbar } from "@/components/layout/navbar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  ArrowRightIcon,
  SparkleIcon,
} from "@/components/ui/icons";
import {
  blogArticles,
  digitalProductFeatures,
  howItWorksSteps,
  landingStats,
  loyaltyHighlights,
  secureVisioFeatures,
  services,
  testimonials,
} from "@/features/services/data";

const colorThemes = {
  purple: {
    badge: "text-[var(--primary)]",
    price: "text-[var(--primary)]",
    button: "border-[rgba(138,43,226,0.18)] bg-white/68 text-[var(--primary)] hover:bg-white/82",
    particle: "bg-[rgba(138,43,226,0.75)] shadow-[0_0_16px_rgba(138,43,226,0.35)]",
    glow: "bg-[radial-gradient(circle_at_top,rgba(138,43,226,0.16),transparent_58%)]",
    bullet: "bg-[rgba(138,43,226,0.14)] text-[var(--primary)]",
  },
  blue: {
    badge: "text-[#19bfc9]",
    price: "text-[#40E0D0]",
    button: "border-[rgba(64,224,208,0.2)] bg-white/68 text-[#1aaeb7] hover:bg-white/82",
    particle: "bg-[rgba(64,224,208,0.78)] shadow-[0_0_16px_rgba(64,224,208,0.35)]",
    glow: "bg-[radial-gradient(circle_at_top,rgba(64,224,208,0.16),transparent_58%)]",
    bullet: "bg-[rgba(64,224,208,0.15)] text-[#129aa2]",
  },
  green: {
    badge: "text-[#4B0082]",
    price: "text-[#4B0082]",
    button: "border-[rgba(166,203,211,0.3)] bg-white/68 text-[#4B0082] hover:bg-white/82",
    particle: "bg-[rgba(166,203,211,0.9)] shadow-[0_0_16px_rgba(166,203,211,0.4)]",
    glow: "bg-[radial-gradient(circle_at_top,rgba(75,0,130,0.14),transparent_58%)]",
    bullet: "bg-[rgba(166,203,211,0.24)] text-[#4B0082]",
  },
} as const;

const aboutPillars = [
  {
    title: "Clarte interieure",
    description:
      "Retrouver un espace mental plus calme pour prendre des decisions en accord avec soi.",
  },
  {
    title: "Alignement energetique",
    description:
      "Revenir a une sensation d'harmonie entre le corps, les emotions et l'elan interieur.",
  },
  {
    title: "Transformation douce",
    description:
      "Avancer avec bienveillance vers un changement durable, progressif et profond.",
  },
] as const;

function HeroIllustration() {
  return (
    <Image
      src="/images/hero/bgfinal.png"
      alt="Hero bien-etre spirituel"
      fill
      priority
      quality={75}
      sizes="(min-width: 1024px) calc(100vw - 24px), calc(100vw - 12px)"
      className="object-cover object-[center_52%] opacity-100"
    />
  );
}

function LandingSectionHeader({
  badge,
  title,
  description,
}: {
  badge: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <span className="lumina-badge inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold tracking-[0.24em] text-[var(--primary)] uppercase shadow-sm">
        {badge}
      </span>
      <h2 className="mt-5 font-display text-[2.6rem] font-semibold leading-[1.02] text-slate-950 sm:text-[3rem]">
        {title}
      </h2>
      <p className="mt-4 text-[1rem] leading-8 text-slate-600 sm:text-[1.04rem]">
        {description}
      </p>
    </div>
  );
}

export function LandingPage() {
  return (
    <main id="home" className="bg-app-gradient landing-premium-bg relative overflow-hidden pb-8 text-slate-900">
      <div className="landing-spirit-texture pointer-events-none absolute inset-0" />
      <div className="landing-hero-light pointer-events-none absolute inset-x-0 top-0 h-[34rem]" />
      <div className="landing-section-fade pointer-events-none absolute inset-x-0 top-[26rem] h-[18rem]" />
      <div className="pointer-events-none absolute left-[-8rem] top-24 h-72 w-72 rounded-full bg-[rgba(64,224,208,0.08)] blur-3xl" />
      <div className="pointer-events-none absolute right-[-7rem] top-16 h-72 w-72 rounded-full bg-[rgba(138,43,226,0.07)] blur-3xl" />
      <div className="relative z-10">
        <Navbar />

        <section className="relative mx-auto w-[calc(100%-12px)] max-w-[1840px] px-0 pt-1 pb-3 sm:w-[calc(100%-16px)] lg:-mt-1 lg:w-[calc(100%-24px)] lg:pt-1">
          <div className="relative overflow-hidden rounded-[34px] sm:rounded-[40px] lg:min-h-[585px] lg:max-h-[610px] xl:min-h-[610px] xl:max-h-[630px]">
            <div className="absolute inset-0">
              <HeroIllustration />
            </div>

            <div className="absolute inset-x-0 top-0 h-20 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),transparent)]" />
            <div className="absolute left-[44%] top-[18%] h-2.5 w-2.5 rounded-full bg-white/80 shadow-[0_0_18px_rgba(255,255,255,0.55)]" />
            <div className="absolute right-[18%] top-[30%] h-2 w-2 rounded-full bg-[rgba(64,224,208,0.7)] shadow-[0_0_14px_rgba(64,224,208,0.34)]" />

            <div className="relative z-10 h-[585px] px-8 py-8 sm:px-10 sm:py-9 xl:h-[610px] xl:px-12">
              <div className="absolute left-10 top-8 z-30">
                <div className="lumina-badge inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-[var(--primary)] shadow-sm">
                  <SparkleIcon className="h-4 w-4" />
                  Transformez votre vie des aujourd&apos;hui
                </div>
              </div>

              <div className="absolute inset-0 z-20 hidden lg:block">
                <h1 className="absolute left-[20rem] top-[5.5em] flex flex-col font-display text-slate-950 tracking-[-0.055em]">
                  <span className="flex items-start gap-[1cm] leading-[0.7]">

                  <span className="ml-[8.5rem] text-[clamp(2rem,5vw,6rem)]">
                      Equilibrez
                    </span>                    
                    <span className="-mt-[rem] whitespace-nowrap text-[clamp(3.1rem,4.5vw,4.9rem)] leading-[0.88]">
                      votre esprit
                    </span> 

                  </span>
                  <span className="mt-20 flex items-start gap-[4.3cm] leading-[0.8]">
                    <span className="text-[clamp(3.6rem,5vw,6rem)]">Harmonisez</span>
                    <span className=" whitespace-nowrap text-[clamp(3.1rem,4.5vw,4.9rem)] leading-[0.88]">
                      votre vie ici ...!
                    </span>
                  </span>
                </h1>
              </div>



              <div className="absolute bottom-8 left-[4rem] z-30 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                <Button
                  href="/booking"
                  variant="outline"
                  size="sm"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-900/70 bg-white px-5 py-3 text-[0.76rem] font-semibold tracking-[0.035em] text-slate-950 shadow-[0_4px_0_rgba(0,0,0,0.75),0_10px_18px_rgba(0,0,0,0.08)] hover:bg-white/95"
                >
                  Reserver une session
                </Button>

                <Button
                  href="#services"
                  variant="outline"
                  size="sm"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-900/70 bg-white px-5 py-3 text-[0.76rem] font-semibold tracking-[0.035em] text-slate-950 shadow-[0_4px_0_rgba(0,0,0,0.75),0_10px_18px_rgba(0,0,0,0.08)] hover:bg-white/95"
                >
                  Decouvrir nos services
                </Button>
              </div>

              <div className="absolute bottom-14 right-[5rem] z-30 max-w-[19rem] text-left">
                

                <ul className="mt-3 space-y-0 text-[0.9rem] leading-5 tracking-[0.12em] text-white uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.3)]">

                  <li>Meditation guidee</li>
                  <li>Alignement interieur</li>
                  <li>Energie douce & ancrage</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="mx-auto -mt-2 w-full max-w-[1480px] px-4 pb-7 pt-0 sm:px-6 lg:-mt-5 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="lumina-badge inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold tracking-[0.24em] text-[var(--primary)] uppercase shadow-sm">
              Services premium
            </span>
            <h2 className="mt-5 font-display text-[2.7rem] font-semibold text-slate-950">Nos services</h2>
            <p className="mt-2 text-base leading-7 text-slate-500">
              Des solutions completes pour votre bien-etre et votre developpement personnel
            </p>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {services.map((service) => {
              const theme = colorThemes[service.tone];
              const Icon = service.icon;

              return (
                <Card
                  key={service.title}
                  className="landing-service-card group relative overflow-hidden rounded-[32px] p-6 sm:p-7"
                >
                  <div className={`pointer-events-none absolute inset-0 opacity-90 ${theme.glow}`} />
                  <div className="absolute inset-x-6 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.92),transparent)]" />
                  <div className="sacred-geometry absolute -right-10 -top-10 h-24 w-24 rounded-full opacity-[0.14]" />
                  <div className="absolute right-8 top-8 h-2 w-2 rounded-full bg-white/80 shadow-[0_0_14px_rgba(255,255,255,0.55)]" />
                  <div className={`absolute right-12 top-14 h-1.5 w-1.5 rounded-full ${theme.particle}`} />
                  <div className="absolute left-6 top-6 h-16 w-16 rounded-full bg-white/24 blur-2xl" />

                  <div className="relative flex h-full flex-col">
                    <div className="flex items-start justify-between gap-4">
                      <div className={`landing-service-icon lumina-icon-shell flex h-[4.2rem] w-[4.2rem] items-center justify-center rounded-[22px] ${theme.badge}`}>
                        <Icon className="h-8 w-8" />
                      </div>
                      <Link
                        href={service.href}
                        className={`landing-service-arrow mt-1 flex h-10 w-10 items-center justify-center rounded-full border shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] transition-colors ${theme.button}`}
                      >
                        <ArrowRightIcon className="h-4 w-4" />
                      </Link>
                    </div>

                    <div className="mt-6 flex-1">
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex rounded-full border border-white/70 bg-white/58 px-3 py-1 text-[0.68rem] font-semibold tracking-[0.2em] text-slate-500 uppercase shadow-[inset_0_1px_0_rgba(255,255,255,0.5)]">
                          {service.duration}
                        </span>
                        <span className={`rounded-full px-3 py-1 text-[0.72rem] font-semibold ${theme.bullet}`}>
                          Premium
                        </span>
                      </div>
                      <h3 className="mt-4 text-[1.62rem] font-semibold tracking-tight text-slate-950">
                        <Link href={service.href}>{service.title}</Link>
                      </h3>
                      <p className="mt-2.5 max-w-[32ch] text-[1rem] leading-7 text-slate-500">{service.description}</p>

                      <ul className="mt-5 grid gap-2.5">
                        {service.highlights.map((item) => (
                          <li key={item} className="flex items-center gap-3 text-[0.96rem] text-slate-700">
                            <span className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold ${theme.bullet}`}>
                              +
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex items-end justify-between gap-4 border-t border-white/55 pt-5">
                      <div>
                        <p className="text-[0.74rem] font-semibold tracking-[0.22em] text-slate-400 uppercase">
                          Tarif
                        </p>
                        <p className={`mt-1 text-[1.24rem] font-semibold tracking-tight ${theme.price}`}>{service.price}</p>
                      </div>
                      <Button
                        href={service.href}
                        size="sm"
                        variant="ghost"
                        className={`h-10 rounded-full border px-4 text-[0.78rem] font-semibold tracking-[0.04em] shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] ${theme.button}`}
                      >
                        {service.cta}
                      </Button>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </section>

        <section className="section-shell py-7">
          <Card className="section-card section-card-turquoise relative overflow-hidden rounded-[34px] px-6 py-7 sm:px-8 sm:py-8 lg:px-10 lg:py-10">
            <div className="pointer-events-none absolute left-[-4rem] top-10 h-44 w-44 rounded-full bg-[rgba(64,224,208,0.1)] blur-3xl" />
            <div className="pointer-events-none absolute right-[-4rem] bottom-8 h-44 w-44 rounded-full bg-[rgba(138,43,226,0.08)] blur-3xl" />
            <div className="relative">
              <LandingSectionHeader
                badge="Comment ca marche"
                title="Un parcours simple, clair et rassurant"
                description="Tout est pense pour vous faire avancer rapidement, sans friction, depuis la connexion jusqu'a la reception de vos acces."
              />

              <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {howItWorksSteps.map((step, index) => {
                  const Icon = step.icon;

                  return (
                    <div
                      key={step.title}
                      className="glass-panel glass-panel-turquoise rounded-[28px] p-5"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgba(64,224,208,0.18),rgba(138,43,226,0.14))] text-[var(--primary-dark)]">
                          <Icon className="h-6 w-6" />
                        </div>
                        <span className="text-[0.78rem] font-semibold tracking-[0.24em] text-slate-400 uppercase">
                          Etape {index + 1}
                        </span>
                      </div>
                      <h3 className="mt-5 text-[1.18rem] font-semibold text-slate-950">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-[0.97rem] leading-7 text-slate-500">
                        {step.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </Card>
        </section>

        <section className="section-shell py-7">
          <Card className="section-card section-card-indigo relative overflow-hidden rounded-[34px] px-6 py-7 sm:px-8 sm:py-8 lg:px-10 lg:py-10">
            <div className="pointer-events-none absolute left-[-4rem] top-8 h-40 w-40 rounded-full bg-[rgba(64,224,208,0.1)] blur-3xl" />
            <div className="pointer-events-none absolute right-[-3rem] top-16 h-48 w-48 rounded-full bg-[rgba(138,43,226,0.1)] blur-3xl" />
            <div className="relative grid gap-8 lg:grid-cols-[0.95fr_0.85fr] lg:items-center">
              <div className="max-w-[34rem]">
                <LandingSectionHeader
                  badge="Visio securisee"
                  title="Une experience Visio securisee et encadree"
                  description="Vos sessions sont pensees pour rester simples a rejoindre, privees dans l'acces et accompagnees jusqu'au demarrage."
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {secureVisioFeatures.map((feature) => {
                  const Icon = feature.icon;

                  return (
                    <div
                      key={feature.title}
                      className="glass-panel glass-panel-indigo rounded-[26px] p-5"
                    >
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgba(138,43,226,0.14),rgba(64,224,208,0.18))] text-[var(--primary-dark)]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-4 text-[1.08rem] font-semibold text-slate-950">
                        {feature.title}
                      </h3>
                      <p className="mt-2 text-[0.95rem] leading-7 text-slate-500">
                        {feature.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </Card>
        </section>

        <section className="section-shell py-7">
          <Card className="section-card section-card-rose relative overflow-hidden rounded-[34px] px-6 py-7 sm:px-8 sm:py-8 lg:px-10 lg:py-10">
            <div className="pointer-events-none absolute left-[-4rem] bottom-10 h-44 w-44 rounded-full bg-[rgba(64,224,208,0.11)] blur-3xl" />
            <div className="pointer-events-none absolute right-[-4rem] top-10 h-44 w-44 rounded-full bg-[rgba(138,43,226,0.08)] blur-3xl" />
            <div className="relative">
              <LandingSectionHeader
                badge="Produits digitaux"
                title="Des ressources digitales accessibles au bon moment"
                description="Recevez vos videos, PDF et bundles rapidement apres paiement, avec une validation admin possible si vous choisissez un paiement manuel."
              />

              <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {digitalProductFeatures.map((feature) => {
                  const Icon = feature.icon;

                  return (
                    <div
                      key={feature.title}
                      className="glass-panel glass-panel-rose rounded-[26px] p-5"
                    >
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgba(64,224,208,0.18),rgba(166,203,211,0.26))] text-[var(--primary-dark)]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-4 text-[1.08rem] font-semibold text-slate-950">
                        {feature.title}
                      </h3>
                      <p className="mt-2 text-[0.95rem] leading-7 text-slate-500">
                        {feature.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </Card>
        </section>

        <section className="section-shell py-7">
          <Card className="section-card section-card-blend relative overflow-hidden rounded-[34px] px-6 py-7 sm:px-8 sm:py-8 lg:px-10 lg:py-10">
            <div className="pointer-events-none absolute left-[-4rem] top-10 h-44 w-44 rounded-full bg-[rgba(64,224,208,0.1)] blur-3xl" />
            <div className="pointer-events-none absolute right-[-4rem] bottom-10 h-48 w-48 rounded-full bg-[rgba(138,43,226,0.1)] blur-3xl" />
            <div className="relative">
              <LandingSectionHeader
                badge="Fidelite & historique"
                title="Une relation qui continue apres la premiere reservation"
                description="Suivez vos achats, vos reservations et vos avantages dans un parcours fidelite simple a comprendre."
              />

              <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {loyaltyHighlights.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="glass-panel glass-panel-blend rounded-[26px] p-5"
                    >
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgba(138,43,226,0.14),rgba(64,224,208,0.16))] text-[var(--primary-dark)]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-4 text-[1.08rem] font-semibold text-slate-950">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-[0.95rem] leading-7 text-slate-500">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </Card>
        </section>

        <section id="about" className="section-shell py-7">
          <Card className="section-card section-card-mist relative overflow-hidden rounded-[34px] px-6 py-7 sm:px-8 sm:py-8 lg:px-10 lg:py-10">
            <div className="pointer-events-none absolute left-[-5rem] top-10 h-48 w-48 rounded-full bg-[rgba(64,224,208,0.12)] blur-3xl" />
            <div className="pointer-events-none absolute right-[-4rem] top-6 h-52 w-52 rounded-full bg-[rgba(138,43,226,0.08)] blur-3xl" />
            <div className="sacred-geometry absolute right-10 top-6 h-28 w-28 rounded-full opacity-12" />

            <div className="relative grid gap-8 lg:grid-cols-[0.94fr_0.88fr] lg:items-center">
              <div className="max-w-[35rem]">
                <span className="lumina-badge inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold tracking-[0.24em] text-[var(--primary)] uppercase shadow-sm">
                  A propos
                </span>
                <h2 className="mt-5 font-display text-[2.6rem] leading-[1.02] font-semibold text-slate-950 sm:text-[3rem]">
                  A propos de notre approche
                </h2>
                <p className="mt-5 text-[1rem] leading-8 text-slate-600 sm:text-[1.04rem]">
                  Nous proposons une approche bienveillante qui relie coaching, equilibre emotionnel,
                  energie et transformation personnelle. Chaque accompagnement est pense comme un
                  espace de recentrage, d&apos;ecoute et d&apos;evolution, pour avancer avec douceur vers
                  une version plus alignee et plus sereine de soi.
                </p>

                <div className="mt-7 grid gap-4 sm:grid-cols-3">
                  {aboutPillars.map((pillar) => (
                    <div
                      key={pillar.title}
                      className="glass-panel glass-panel-mist rounded-[24px] p-4"
                    >
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[linear-gradient(135deg,rgba(64,224,208,0.18),rgba(138,43,226,0.14))] text-sm font-semibold text-[var(--primary-dark)]">
                        +
                      </span>
                      <h3 className="mt-4 text-[1.06rem] font-semibold text-slate-950">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-slate-500">
                        {pillar.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative mx-auto w-full max-w-[34rem]">
                <div className="absolute -left-4 top-8 h-24 w-24 rounded-full bg-[rgba(64,224,208,0.16)] blur-3xl" />
                <div className="absolute -right-4 bottom-10 h-28 w-28 rounded-full bg-[rgba(138,43,226,0.14)] blur-3xl" />
                <div className="relative overflow-hidden rounded-[30px] border border-white/70 shadow-[0_26px_54px_rgba(75,0,130,0.12)]">
                  <div className="relative aspect-[4/5]">
                    <Image
                      src="/images/hero/img5.jpeg"
                      alt="Approche bien-etre et transformation personnelle"
                      fill
                      sizes="(min-width: 1024px) 34rem, 100vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(75,0,130,0.12))]" />
                    <div className="absolute inset-x-0 bottom-0 h-32 bg-[linear-gradient(180deg,transparent,rgba(18,35,48,0.24))]" />
                    <div className="absolute left-5 top-5 rounded-full border border-white/35 bg-white/18 px-3 py-1.5 text-[0.72rem] font-semibold tracking-[0.22em] text-white uppercase backdrop-blur-md">
                      Wellness editorial
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </section>

        <section id="testimonials" className="section-shell py-7">
          <Card className="section-card section-card-lavender relative overflow-hidden rounded-[34px] px-6 py-7 sm:px-8 sm:py-8 lg:px-10 lg:py-10">
            <div className="pointer-events-none absolute left-[-4rem] top-12 h-44 w-44 rounded-full bg-[rgba(64,224,208,0.12)] blur-3xl" />
            <div className="pointer-events-none absolute right-[-3rem] bottom-10 h-44 w-44 rounded-full bg-[rgba(138,43,226,0.1)] blur-3xl" />
            <div className="sacred-geometry absolute right-8 top-6 h-24 w-24 rounded-full opacity-12" />

            <div className="relative">
              <div className="mx-auto max-w-3xl text-center">
                <span className="lumina-badge inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold tracking-[0.24em] text-[var(--primary)] uppercase shadow-sm">
                  Temoignages
                </span>
                <h2 className="mt-5 font-display text-[2.6rem] font-semibold leading-[1.02] text-slate-950 sm:text-[3rem]">
                  Ce que nos clientes ressentent
                </h2>
                <p className="mt-4 text-[1rem] leading-8 text-slate-600 sm:text-[1.04rem]">
                  Des experiences marquees par plus de clarte, de calme interieur et une
                  transformation douce au fil des seances.
                </p>
              </div>

              <div className="mt-8 grid gap-4 md:grid-cols-3">
                {testimonials.map((testimonial, index) => (
                  <div
                    key={testimonial.author}
                    className="glass-panel glass-panel-lavender rounded-[28px] p-5"
                  >
                    <div className="flex items-center gap-1 text-[var(--primary)]">
                      {Array.from({ length: 5 }).map((_, starIndex) => (
                        <SparkleIcon
                          key={`${testimonial.author}-${starIndex}`}
                          className={`h-4 w-4 ${starIndex === 4 && index === 1 ? "opacity-70" : ""}`}
                        />
                      ))}
                    </div>
                    <p className="mt-5 font-display text-[1.2rem] leading-8 text-slate-800">
                      “{testimonial.quote}”
                    </p>
                    <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/60 pt-4">
                      <div>
                        <p className="text-sm font-semibold tracking-[0.08em] text-slate-900 uppercase">
                          {testimonial.author}
                        </p>
                        <p className="mt-1 text-sm text-slate-500">Cliente accompagnee</p>
                      </div>
                      <span className="rounded-full bg-[rgba(166,203,211,0.22)] px-3 py-1 text-xs font-semibold text-[var(--primary-dark)]">
                        4.9/5
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {landingStats.slice(0, 2).map((stat) => {
                  const Icon = stat.icon;

                  return (
                    <div
                      key={stat.title}
                      className="glass-panel glass-panel-mist rounded-[24px] px-5 py-4"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgba(64,224,208,0.18),rgba(138,43,226,0.14))] text-[var(--primary-dark)]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-[1.3rem] font-semibold text-slate-950">{stat.title}</p>
                          <p className="text-sm text-slate-500">{stat.description}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Card>
        </section>

        <section id="blog" className="section-shell py-7">
          <Card className="section-card section-card-turquoise relative overflow-hidden rounded-[34px] px-6 py-7 sm:px-8 sm:py-8 lg:px-10 lg:py-10">
            <div className="pointer-events-none absolute left-[-4rem] top-8 h-44 w-44 rounded-full bg-[rgba(64,224,208,0.11)] blur-3xl" />
            <div className="pointer-events-none absolute right-[-4rem] bottom-8 h-44 w-44 rounded-full bg-[rgba(138,43,226,0.09)] blur-3xl" />
            <div className="sacred-geometry absolute left-8 top-8 h-24 w-24 rounded-full opacity-10" />

            <div className="relative">
              <div className="mx-auto max-w-3xl text-center">
                <span className="lumina-badge inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold tracking-[0.24em] text-[var(--primary)] uppercase shadow-sm">
                  Blog
                </span>
                <h2 className="mt-5 font-display text-[2.6rem] font-semibold leading-[1.02] text-slate-950 sm:text-[3rem]">
                  Inspirations et pratiques du quotidien
                </h2>
                <p className="mt-4 text-[1rem] leading-8 text-slate-600 sm:text-[1.04rem]">
                  Une selection d&apos;articles pour nourrir votre bien-etre, comprendre l&apos;energie
                  interieure et avancer avec plus de douceur dans votre pratique.
                </p>
              </div>

              <div className="mt-8 grid gap-5 lg:grid-cols-3">
                {blogArticles.map((article, index) => (
                  <article
                    key={article.title}
                    className="glass-panel glass-panel-mist group overflow-hidden rounded-[30px]"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        sizes="(min-width: 1024px) 30rem, 100vw"
                        className={`object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
                          index === 1 ? "opacity-88" : ""
                        }`}
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(18,35,48,0.18))]" />
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.24),transparent_40%)]" />
                      <div className="absolute left-4 top-4 rounded-full border border-white/35 bg-white/20 px-3 py-1.5 text-[0.72rem] font-semibold tracking-[0.2em] text-white uppercase backdrop-blur-md">
                        {article.category}
                      </div>
                    </div>

                    <div className="p-5 sm:p-6">
                      <div className="flex items-center gap-2 text-[var(--primary)]">
                        <SparkleIcon className="h-4 w-4" />
                        <span className="text-[0.74rem] font-semibold tracking-[0.22em] uppercase text-slate-500">
                          Lecture inspiree
                        </span>
                      </div>
                      <h3 className="mt-4 font-display text-[1.52rem] leading-[1.18] text-slate-950">
                        {article.title}
                      </h3>
                      <p className="mt-3 text-[0.98rem] leading-7 text-slate-500">
                        {article.summary}
                      </p>

                      <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/60 pt-4">
                        <span className="rounded-full bg-[rgba(166,203,211,0.2)] px-3 py-1 text-xs font-semibold text-[var(--primary-dark)]">
                          {article.category}
                        </span>
                        <Button
                          href="/blog"
                          size="sm"
                          variant="ghost"
                          className="h-10 rounded-full border border-[rgba(138,43,226,0.16)] bg-white/70 px-4 text-[0.78rem] font-semibold tracking-[0.04em] text-[var(--primary)] shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] hover:bg-white/82"
                        >
                          Lire l&apos;article
                        </Button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </Card>
        </section>

        <section id="contact" className="section-shell py-7">
          <Card className="section-card section-card-mist relative overflow-hidden rounded-[34px] px-6 py-7 sm:px-8 sm:py-8 lg:px-10 lg:py-10">
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.08]"
              style={{ backgroundImage: "url('/images/textures/img8.jpeg')", backgroundSize: "cover", backgroundPosition: "center" }}
            />
            <div className="pointer-events-none absolute left-[-4rem] top-10 h-44 w-44 rounded-full bg-[rgba(64,224,208,0.11)] blur-3xl" />
            <div className="pointer-events-none absolute right-[-4rem] bottom-10 h-48 w-48 rounded-full bg-[rgba(138,43,226,0.1)] blur-3xl" />
            <div className="sacred-geometry absolute right-8 top-6 h-24 w-24 rounded-full opacity-10" />

            <div className="relative grid gap-8 lg:grid-cols-[0.92fr_0.88fr] lg:items-start">
              <div className="max-w-[34rem]">
                <span className="lumina-badge inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold tracking-[0.24em] text-[var(--primary)] uppercase shadow-sm">
                  Contact
                </span>
                <h2 className="mt-5 font-display text-[2.6rem] font-semibold leading-[1.02] text-slate-950 sm:text-[3rem]">
                  Pret(e) a commencer votre transformation ?
                </h2>
                <p className="mt-4 text-[1rem] leading-8 text-slate-600 sm:text-[1.04rem]">
                  Contactez-nous pour reserver une seance ou poser vos questions.
                </p>

                <div className="mt-7 space-y-4">
                  <div className="glass-panel glass-panel-mist rounded-[24px] px-5 py-4">
                    <p className="text-[0.76rem] font-semibold tracking-[0.24em] text-slate-400 uppercase">
                      WhatsApp
                    </p>
                    <p className="mt-2 text-[1.06rem] font-semibold text-slate-900">
                      +216 00 000 000
                    </p>
                  </div>
                  <div className="glass-panel glass-panel-mist rounded-[24px] px-5 py-4">
                    <p className="text-[0.76rem] font-semibold tracking-[0.24em] text-slate-400 uppercase">
                      Email
                    </p>
                    <p className="mt-2 text-[1.06rem] font-semibold text-slate-900">
                      contact@lumina-coaching.com
                    </p>
                  </div>
                  <div className="glass-panel glass-panel-mist rounded-[24px] px-5 py-4">
                    <p className="text-[0.76rem] font-semibold tracking-[0.24em] text-slate-400 uppercase">
                      Localisation
                    </p>
                    <p className="mt-2 text-[1.06rem] font-semibold text-slate-900">
                      Tunisie
                    </p>
                  </div>
                </div>
              </div>

              <div className="glass-panel glass-panel-mist rounded-[30px] p-5 sm:p-6">
                <form className="space-y-4" action="#">
                  <div>
                    <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-slate-700">
                      Nom
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Votre nom"
                      className="w-full rounded-2xl border border-white/70 bg-white/72 px-4 py-3 text-slate-900 outline-none ring-0 placeholder:text-slate-400 focus:border-[rgba(138,43,226,0.22)]"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-slate-700">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="vous@exemple.com"
                      className="w-full rounded-2xl border border-white/70 bg-white/72 px-4 py-3 text-slate-900 outline-none ring-0 placeholder:text-slate-400 focus:border-[rgba(64,224,208,0.24)]"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-slate-700">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      placeholder="Parlez-nous de votre besoin..."
                      rows={5}
                      className="w-full resize-none rounded-2xl border border-white/70 bg-white/72 px-4 py-3 text-slate-900 outline-none ring-0 placeholder:text-slate-400 focus:border-[rgba(138,43,226,0.22)]"
                    />
                  </div>

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                    <Button
                      type="submit"
                      className="h-11 rounded-full px-5 text-[0.86rem] font-semibold tracking-[0.04em]"
                    >
                      Envoyer le message
                    </Button>
                    <Button
                      href="/booking"
                      variant="outline"
                      className="h-11 rounded-full border-[rgba(138,43,226,0.16)] bg-white/72 px-5 text-[0.86rem] font-semibold tracking-[0.04em] text-[var(--primary)] hover:bg-white/84"
                    >
                      Reserver une session
                    </Button>
                  </div>
                </form>
              </div>
            </div>
          </Card>
        </section>
      </div>
    </main>
  );
}
