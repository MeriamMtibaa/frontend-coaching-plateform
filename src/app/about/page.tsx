import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  CalendarIcon,
  GiftIcon,
  LotusIcon,
  MessageCircleIcon,
  ShieldIcon,
  SparkleIcon,
  StarIcon,
  UsersIcon,
} from "@/components/ui/icons";

const pillars = [
  {
    title: "Clarte interieure",
    description: "Retrouver plus de calme mental pour poser des choix alignes et avancer avec discernement.",
    icon: SparkleIcon,
  },
  {
    title: "Alignement energetique",
    description: "Recreer une circulation plus douce entre le corps, les emotions et l'elan interieur.",
    icon: LotusIcon,
  },
  {
    title: "Transformation douce",
    description: "Soutenir un changement profond sans brusquer le rythme naturel de chaque personne.",
    icon: StarIcon,
  },
] as const;

const methodSteps = [
  "ecouter",
  "comprendre",
  "accompagner",
  "integrer",
] as const;

const platformReasons = [
  {
    title: "reservation simple",
    description: "Une entree claire pour choisir rapidement le bon service ou le bon format d'accompagnement.",
    icon: CalendarIcon,
  },
  {
    title: "acces aux sessions visio",
    description: "Des rendez-vous a distance pensEs pour garder la qualite de presence et de suivi.",
    icon: UsersIcon,
  },
  {
    title: "contenus digitaux accessibles",
    description: "Des ressources disponibles au bon moment pour prolonger la pratique en autonomie.",
    icon: GiftIcon,
  },
  {
    title: "suivi et historique client",
    description: "Une continuitE d'experience pour retrouver vos rendez-vous et vos parcours.",
    icon: MessageCircleIcon,
  },
  {
    title: "fidelite recompensee",
    description: "Une dimension relationnelle qui valorise la regularite et l'engagement dans le temps.",
    icon: ShieldIcon,
  },
] as const;

export default function Page() {
  return (
    <main className="landing-premium-bg relative overflow-hidden text-slate-900">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_10%,rgba(64,224,208,0.14),transparent_22%),radial-gradient(circle_at_88%_14%,rgba(138,43,226,0.12),transparent_22%),radial-gradient(circle_at_50%_22%,rgba(255,255,255,0.62),transparent_18%)]" />
      <div className="pointer-events-none absolute left-[-6rem] top-20 h-72 w-72 rounded-full bg-[rgba(64,224,208,0.12)] blur-3xl" />
      <div className="pointer-events-none absolute right-[-5rem] top-32 h-72 w-72 rounded-full bg-[rgba(138,43,226,0.1)] blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex h-11 items-center justify-center rounded-full border border-slate-900/12 bg-white/72 px-5 text-sm font-semibold text-slate-900 shadow-[0_10px_22px_rgba(75,0,130,0.06)] backdrop-blur-sm hover:bg-white"
          >
            Retour accueil
          </Link>

          <Link
            href="/booking"
            className="inline-flex h-11 items-center justify-center rounded-full border border-slate-900/12 bg-white/72 px-5 text-sm font-semibold text-slate-900 shadow-[0_10px_22px_rgba(75,0,130,0.06)] backdrop-blur-sm hover:bg-white"
          >
            Reserver une session
          </Link>
        </header>

        <section className="relative mt-6 overflow-hidden rounded-[36px] border border-white/70 shadow-[0_28px_70px_rgba(75,0,130,0.12)]">
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(220,247,244,0.94),rgba(239,236,255,0.9))]" />
          <div className="soft-ray-overlay absolute inset-0 opacity-70" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.94),rgba(255,255,255,0.8)_42%,rgba(255,255,255,0.52)_100%)] lg:bg-[linear-gradient(90deg,rgba(255,255,255,0.97),rgba(255,255,255,0.86)_34%,rgba(255,255,255,0.42)_58%,rgba(75,0,130,0.14)_100%)]" />
          <div className="absolute inset-y-0 right-0 w-full lg:w-[50%]">
            <Image
              src="/images/hero/img5.jpeg"
              alt="Approche bien-etre et accompagnement interieur"
              fill
              priority
              className="object-cover object-center opacity-82"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.78)_0%,rgba(255,255,255,0.26)_34%,rgba(75,0,130,0.16)_100%)] lg:bg-[linear-gradient(270deg,rgba(75,0,130,0.22)_0%,rgba(255,255,255,0.04)_22%,rgba(255,255,255,0.02)_100%)]" />
          </div>

          <div className="relative grid min-h-[39rem] items-center gap-10 px-6 py-10 sm:px-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(20rem,25rem)] lg:px-12 lg:py-14">
            <div className="max-w-[36rem]">
              <span className="lumina-badge inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-[0.24em] text-[var(--primary)] uppercase">
                <SparkleIcon className="h-4 w-4" />A propos
              </span>
              <h1 className="mt-6 max-w-[13ch] font-display text-[2.9rem] leading-[0.94] tracking-[-0.04em] text-slate-950 sm:text-[4rem] lg:text-[4.5rem]">
                Une approche douce pour retrouver clarte, energie et equilibre
              </h1>
              <p className="mt-6 max-w-[35rem] text-[1.02rem] leading-8 text-slate-600 sm:text-[1.08rem]">
                Notre approche relie coaching, bien-etre, energie interieure et transformation
                personnelle pour offrir un espace de recentrage profond, accessible et bienveillant,
                au service d&apos;une evolution durable.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button
                  href="/booking"
                  size="lg"
                  className="bg-white text-slate-950 shadow-[0_12px_26px_rgba(75,0,130,0.12),0_4px_0_rgba(15,23,42,0.82)] hover:bg-white/95"
                >
                  Reserver une session
                </Button>
                <Button
                  href="/#services"
                  variant="outline"
                  size="lg"
                  className="border-[rgba(138,43,226,0.18)] bg-white/66 text-[var(--primary-dark)] hover:bg-white/82"
                >
                  Decouvrir les services
                </Button>
              </div>
            </div>

            <Card className="relative overflow-hidden rounded-[30px] border-white/65 bg-[linear-gradient(180deg,rgba(255,255,255,0.76),rgba(255,255,255,0.42))] p-6 shadow-[0_18px_36px_rgba(75,0,130,0.1)] backdrop-blur-xl">
              <div className="pointer-events-none absolute inset-0 quantum-waves opacity-80" />
              <div className="relative">
                <div className="flex items-center gap-3">
                  <div className="lumina-icon-shell lotus-halo flex h-14 w-14 items-center justify-center rounded-[20px] text-[var(--primary)]">
                    <LotusIcon className="h-7 w-7" />
                  </div>
                  <div>
                    <p className="text-[0.74rem] font-semibold tracking-[0.22em] text-slate-500 uppercase">
                      Identite du centre
                    </p>
                    <p className="mt-1 text-[1.25rem] font-semibold text-slate-950">
                      Presence, douceur et ancrage
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  {["ecoute attentive", "cadre rassurant", "transformation progressive"].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 rounded-[20px] border border-white/70 bg-white/62 px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]"
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[linear-gradient(135deg,rgba(64,224,208,0.16),rgba(138,43,226,0.14))] text-[var(--primary-dark)]">
                        +
                      </span>
                      <span className="text-sm font-medium text-slate-700">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-[24px] border border-white/70 bg-white/68 p-4">
                  <p className="text-[0.72rem] font-semibold tracking-[0.18em] text-slate-500 uppercase">
                    Formats disponibles
                  </p>
                  <p className="mt-2 text-[1rem] font-semibold text-[var(--primary-dark)]">
                    presentiel, visio, contenus digitaux
                  </p>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Une meme intention de qualite, avec plusieurs chemins d&apos;accompagnement.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </section>

        <section className="pt-20">
          <Card className="relative overflow-hidden rounded-[34px] border-white/70 bg-[linear-gradient(135deg,rgba(255,255,255,0.8),rgba(255,255,255,0.48))] p-7 shadow-[0_26px_54px_rgba(75,0,130,0.1)] backdrop-blur-xl sm:p-9">
            <div className="pointer-events-none absolute inset-0 quantum-waves opacity-90" />
            <div className="relative lg:flex lg:items-center lg:justify-between lg:gap-10">
              <div className="max-w-2xl">
                <span className="lumina-badge inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold tracking-[0.24em] text-[var(--primary)] uppercase">
                  Notre mission
                </span>
                <h2 className="mt-5 font-display text-[2.4rem] leading-[1.04] text-slate-950 sm:text-[2.8rem]">
                  Accompagner chaque personne vers un espace plus calme, plus stable et plus vivant
                </h2>
              </div>

              <div className="mt-8 grid gap-3 lg:mt-0 lg:min-w-[30rem]">
                {[
                  "accompagner chaque personne vers plus de calme interieur",
                  "proposer un espace bienveillant et securise",
                  "rendre le bien-etre accessible a travers le presentiel, la visio et les contenus digitaux",
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-[22px] border border-white/70 bg-white/70 px-4 py-4 text-sm font-semibold text-slate-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </section>

        <section className="pt-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="lumina-badge inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold tracking-[0.24em] text-[var(--primary)] uppercase">
              Nos piliers
            </span>
            <h2 className="mt-5 font-display text-[2.7rem] leading-[1.02] text-slate-950 sm:text-[3.1rem]">
              Trois bases pour soutenir un chemin d&apos;equilibre durable
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;

              return (
                <Card
                  key={pillar.title}
                  className="landing-service-card service-card-aura relative overflow-hidden rounded-[30px] p-6"
                >
                  <div className="absolute inset-x-6 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.92),transparent)]" />
                  <div className="sacred-geometry absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-[0.14]" />

                  <div className="relative">
                    <div className="lumina-icon-shell flex h-[4.1rem] w-[4.1rem] items-center justify-center rounded-[22px] text-[var(--primary)]">
                      <Icon className="h-7 w-7" />
                    </div>
                    <h3 className="mt-6 text-[1.45rem] font-semibold tracking-tight text-slate-950">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-[0.98rem] leading-7 text-slate-600">
                      {pillar.description}
                    </p>
                  </div>
                </Card>
              );
            })}
          </div>
        </section>

        <section className="pt-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="lumina-badge inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold tracking-[0.24em] text-[var(--primary)] uppercase">
              Notre methode
            </span>
            <h2 className="mt-5 font-display text-[2.5rem] leading-[1.04] text-slate-950 sm:text-[3rem]">
              Un chemin simple pour transformer l&apos;experience en progression durable
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {methodSteps.map((step, index) => (
              <Card
                key={step}
                className="relative overflow-hidden rounded-[30px] border-white/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.8),rgba(255,255,255,0.46))] p-6 shadow-[0_20px_42px_rgba(75,0,130,0.09)] backdrop-blur-xl"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-[18px] bg-[linear-gradient(135deg,rgba(64,224,208,0.16),rgba(138,43,226,0.14))] text-base font-semibold text-[var(--primary-dark)]">
                  0{index + 1}
                </span>
                <h3 className="mt-5 text-[1.3rem] font-semibold capitalize text-slate-950">{step}</h3>
                <p className="mt-3 text-[0.98rem] leading-7 text-slate-600">
                  Une etape essentielle pour accueillir la personne, clarifier ses besoins et faire
                  emerger un mouvement juste.
                </p>
              </Card>
            ))}
          </div>
        </section>

        <section className="pt-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="lumina-badge inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold tracking-[0.24em] text-[var(--primary)] uppercase">
              Pourquoi cette plateforme ?
            </span>
            <h2 className="mt-5 font-display text-[2.5rem] leading-[1.04] text-slate-950 sm:text-[3rem]">
              Un espace digital pour prolonger l&apos;accompagnement avec simplicite
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {platformReasons.map((item) => {
              const Icon = item.icon;

              return (
                <Card
                  key={item.title}
                  className="relative overflow-hidden rounded-[30px] border-white/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.8),rgba(255,255,255,0.46))] p-6 shadow-[0_20px_42px_rgba(75,0,130,0.09)] backdrop-blur-xl"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-[18px] bg-[linear-gradient(135deg,rgba(64,224,208,0.16),rgba(138,43,226,0.14))] text-[var(--primary-dark)]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-[1.18rem] font-semibold capitalize text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[0.98rem] leading-7 text-slate-600">{item.description}</p>
                </Card>
              );
            })}
          </div>
        </section>

        <section className="pb-10 pt-20">
          <Card className="relative overflow-hidden rounded-[36px] border-white/70 bg-[linear-gradient(135deg,rgba(255,255,255,0.86),rgba(255,255,255,0.5))] p-8 shadow-[0_28px_62px_rgba(75,0,130,0.12)] backdrop-blur-xl sm:p-10">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.34),transparent_18%),radial-gradient(circle_at_16%_18%,rgba(64,224,208,0.18),transparent_24%),radial-gradient(circle_at_84%_20%,rgba(138,43,226,0.16),transparent_24%)]" />

            <div className="relative mx-auto max-w-3xl text-center">
              <span className="lumina-badge inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-[0.24em] text-[var(--primary)] uppercase">
                <LotusIcon className="h-4 w-4" />
                Invitation au recentrage
              </span>
              <h2 className="mt-5 font-display text-[2.6rem] leading-[1.02] text-slate-950 sm:text-[3.2rem]">
                Commencez votre chemin vers plus d&apos;equilibre
              </h2>
              <p className="mt-4 text-[1rem] leading-8 text-slate-600">
                Prenez un premier rendez-vous, choisissez votre format et avancez dans un cadre pense
                pour la clarte, l&apos;apaisement et l&apos;integration durable.
              </p>

              <Button
                href="/booking"
                size="lg"
                className="mt-8 bg-white text-slate-950 shadow-[0_12px_26px_rgba(75,0,130,0.12),0_4px_0_rgba(15,23,42,0.82)] hover:bg-white/95"
              >
                Reserver une session
              </Button>
            </div>
          </Card>
        </section>
      </div>
    </main>
  );
}
