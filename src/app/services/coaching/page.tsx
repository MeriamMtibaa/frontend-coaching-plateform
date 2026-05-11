import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  CalendarIcon,
  CheckShieldIcon,
  ClockIcon,
  HeadphonesIcon,
  LotusIcon,
  MessageCircleIcon,
  ShieldIcon,
  SparkleIcon,
  StarIcon,
  UsersIcon,
} from "@/components/ui/icons";

const coachingPrograms = [
  {
    title: "Gestion du stress",
    description: "Des sessions structurees pour apaiser la surcharge mentale et retrouver un rythme interieur plus stable.",
    duration: "45 a 60 min",
    price: "a partir de 50 TND",
    icon: SparkleIcon,
  },
  {
    title: "Equilibre emotionnel",
    description: "Un accompagnement bienveillant pour mieux accueillir vos emotions et renforcer votre ancrage.",
    duration: "60 min",
    price: "a partir de 50 TND",
    icon: LotusIcon,
  },
  {
    title: "Confiance & estime de soi",
    description: "Des echanges pour clarifier vos freins, renforcer votre valeur personnelle et avancer avec assurance.",
    duration: "60 min",
    price: "a partir de 50 TND",
    icon: StarIcon,
  },
  {
    title: "Developpement personnel",
    description: "Un espace d'exploration pour aligner vos objectifs, vos habitudes et votre energie au quotidien.",
    duration: "75 min",
    price: "a partir de 50 TND",
    icon: UsersIcon,
  },
] as const;

const visioSteps = [
  "Choisissez votre creneau",
  "Confirmez votre reservation",
  "Recevez votre lien securise",
  "Rejoignez la session a l'heure prevue",
] as const;

const securityItems = [
  {
    title: "lien prive",
    description: "Chaque reservation affiche un acces dedie a votre session visio.",
    icon: ShieldIcon,
  },
  {
    title: "acces limite a la session",
    description: "L'entree reste reservee aux personnes invitees sur le bon creneau.",
    icon: CheckShieldIcon,
  },
  {
    title: "rappel WhatsApp",
    description: "Un rappel simple et rassurant avant votre rendez-vous en ligne.",
    icon: MessageCircleIcon,
  },
  {
    title: "historique client",
    description: "Une continuite d'accompagnement pensee pour suivre votre progression.",
    icon: HeadphonesIcon,
  },
] as const;

const upcomingSessions = [
  {
    title: "Gestion du stress & equilibre mental",
    coach: "Coach Sarah M.",
    date: "Mardi 14 mai",
    time: "18:00",
    price: "50 TND",
    places: "6 places disponibles",
  },
  {
    title: "Alignement interieur",
    coach: "Coach Lina B.",
    date: "Jeudi 16 mai",
    time: "20:00",
    price: "60 TND",
    places: "4 places disponibles",
  },
  {
    title: "Meditation guidee collective",
    coach: "Coach Nour A.",
    date: "Samedi 18 mai",
    time: "10:00",
    price: "35 TND",
    places: "10 places disponibles",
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
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(217,247,244,0.92),rgba(239,239,255,0.88))]" />
          <div className="soft-ray-overlay absolute inset-0 opacity-70" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.92),rgba(255,255,255,0.78)_40%,rgba(255,255,255,0.46)_100%)] lg:bg-[linear-gradient(90deg,rgba(255,255,255,0.96),rgba(255,255,255,0.86)_34%,rgba(255,255,255,0.42)_56%,rgba(75,0,130,0.14)_100%)]" />
          <div className="absolute inset-y-0 right-0 w-full lg:w-[52%]">
            <Image
              src="/images/hero/bgfinal.png"
              alt="Coaching en ligne et accompagnement visio"
              fill
              priority
              className="object-cover object-center opacity-78"
              sizes="(min-width: 1024px) 52vw, 100vw"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.8)_0%,rgba(255,255,255,0.3)_34%,rgba(75,0,130,0.12)_100%)] lg:bg-[linear-gradient(270deg,rgba(75,0,130,0.24)_0%,rgba(255,255,255,0.05)_22%,rgba(255,255,255,0.02)_100%)]" />
          </div>

          <div className="relative grid min-h-[39rem] items-center gap-10 px-6 py-10 sm:px-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(20rem,26rem)] lg:px-12 lg:py-14">
            <div className="max-w-[35rem]">
              <span className="lumina-badge inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-[0.24em] text-[var(--primary)] uppercase">
                <SparkleIcon className="h-4 w-4" />
                Coaching Visio
              </span>
              <h1 className="mt-6 max-w-[10ch] font-display text-[2.9rem] leading-[0.94] tracking-[-0.04em] text-slate-950 sm:text-[4rem] lg:text-[4.5rem]">
                Avancez avec clarte, ou que vous soyez
              </h1>
              <p className="mt-6 max-w-[34rem] text-[1.02rem] leading-8 text-slate-600 sm:text-[1.08rem]">
                Vos seances se deroulent en ligne dans un cadre serein, avec accompagnement
                personnalise, lien securise et rappel WhatsApp pour vous aider a aborder chaque
                rendez-vous avec calme, presence et confiance.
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
                  href="#sessions"
                  variant="outline"
                  size="lg"
                  className="border-[rgba(138,43,226,0.18)] bg-white/66 text-[var(--primary-dark)] hover:bg-white/82"
                >
                  Voir les prochaines sessions
                </Button>
              </div>
            </div>

            <Card className="relative overflow-hidden rounded-[30px] border-white/65 bg-[linear-gradient(180deg,rgba(255,255,255,0.76),rgba(255,255,255,0.42))] p-6 shadow-[0_18px_36px_rgba(75,0,130,0.1)] backdrop-blur-xl">
              <div className="pointer-events-none absolute inset-0 quantum-waves opacity-80" />
              <div className="relative">
                <div className="flex items-center gap-3">
                  <div className="lumina-icon-shell lotus-halo flex h-14 w-14 items-center justify-center rounded-[20px] text-[var(--primary)]">
                    <UsersIcon className="h-7 w-7" />
                  </div>
                  <div>
                    <p className="text-[0.74rem] font-semibold tracking-[0.22em] text-slate-500 uppercase">
                      Experience visio
                    </p>
                    <p className="mt-1 text-[1.25rem] font-semibold text-slate-950">
                      Accompagnement sur mesure
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  {["echange confidentiel", "rappel avant la session", "suivi aligne a votre rythme"].map((item) => (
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
                    Prochaine ouverture mock
                  </p>
                  <p className="mt-2 text-[1rem] font-semibold text-[var(--primary-dark)]">
                    Demain - 18:00
                  </p>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Un exemple de disponibilite affichee pour lancer la reservation.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </section>

        <section className="pt-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="lumina-badge inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold tracking-[0.24em] text-[var(--primary)] uppercase">
              Types d&apos;accompagnement
            </span>
            <h2 className="mt-5 font-display text-[2.7rem] leading-[1.02] text-slate-950 sm:text-[3.1rem]">
              Des formats de coaching pour accompagner chaque besoin
            </h2>
            <p className="mt-4 text-[1rem] leading-8 text-slate-600">
              Des parcours visio doux, confidentiels et accessibles a distance pour avancer avec plus
              de clarte, d&apos;equilibre et d&apos;elan.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {coachingPrograms.map((program) => {
              const Icon = program.icon;

              return (
                <Card
                  key={program.title}
                  className="landing-service-card service-card-aura group relative overflow-hidden rounded-[30px] p-6"
                >
                  <div className="absolute inset-x-6 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.92),transparent)]" />
                  <div className="sacred-geometry absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-[0.14]" />

                  <div className="relative flex h-full flex-col">
                    <div className="flex items-start justify-between gap-4">
                      <div className="lumina-icon-shell flex h-[4.1rem] w-[4.1rem] items-center justify-center rounded-[22px] text-[var(--primary)]">
                        <Icon className="h-7 w-7" />
                      </div>
                      <span className="rounded-full bg-[rgba(166,203,211,0.22)] px-3 py-1 text-xs font-semibold text-[var(--primary-dark)]">
                        {program.duration}
                      </span>
                    </div>

                    <div className="mt-6 flex-1">
                      <h3 className="text-[1.45rem] font-semibold tracking-tight text-slate-950">
                        {program.title}
                      </h3>
                      <p className="mt-3 text-[0.98rem] leading-7 text-slate-600">
                        {program.description}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-white/60 pt-5">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="text-[0.72rem] font-semibold tracking-[0.18em] text-slate-500 uppercase">
                            Tarif
                          </p>
                          <p className="mt-1 text-[1.22rem] font-semibold text-[var(--primary-dark)]">
                            {program.price}
                          </p>
                        </div>
                        <Button href="/booking" variant="outline" size="sm">
                          Reserver
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </section>

        <section className="pt-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="lumina-badge inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold tracking-[0.24em] text-[var(--primary)] uppercase">
              Comment ca marche
            </span>
            <h2 className="mt-5 font-display text-[2.5rem] leading-[1.04] text-slate-950 sm:text-[3rem]">
              Comment se passe une session visio ?
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {visioSteps.map((step, index) => (
              <Card
                key={step}
                className="relative overflow-hidden rounded-[30px] border-white/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.8),rgba(255,255,255,0.46))] p-6 shadow-[0_20px_42px_rgba(75,0,130,0.09)] backdrop-blur-xl"
              >
                <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.96),transparent)]" />
                <span className="flex h-12 w-12 items-center justify-center rounded-[18px] bg-[linear-gradient(135deg,rgba(64,224,208,0.16),rgba(138,43,226,0.14))] text-base font-semibold text-[var(--primary-dark)]">
                  0{index + 1}
                </span>
                <h3 className="mt-5 text-[1.3rem] font-semibold text-slate-950">{step}</h3>
                <p className="mt-3 text-[0.98rem] leading-7 text-slate-600">
                  Une etape simple et rassurante pour garder un parcours de reservation fluide jusqu&apos;a
                  votre rendez-vous.
                </p>
              </Card>
            ))}
          </div>
        </section>

        <section className="pt-20">
          <Card className="relative overflow-hidden rounded-[34px] border-white/70 bg-[linear-gradient(135deg,rgba(255,255,255,0.8),rgba(255,255,255,0.48))] p-7 shadow-[0_26px_54px_rgba(75,0,130,0.1)] backdrop-blur-xl sm:p-9">
            <div className="pointer-events-none absolute inset-0 quantum-waves opacity-90" />
            <div className="relative">
              <div className="max-w-2xl">
                <span className="lumina-badge inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold tracking-[0.24em] text-[var(--primary)] uppercase">
                  Securite & acces
                </span>
                <h2 className="mt-5 font-display text-[2.4rem] leading-[1.04] text-slate-950 sm:text-[2.8rem]">
                  Une experience en ligne confidentielle, simple et bien encadree
                </h2>
                <p className="mt-4 text-[1rem] leading-8 text-slate-600">
                  Tout est pense pour vous faire gagner en serenite avant, pendant et apres la session
                  visio.
                </p>
              </div>

              <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {securityItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="rounded-[24px] border border-white/70 bg-white/70 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-[18px] bg-[linear-gradient(135deg,rgba(64,224,208,0.16),rgba(138,43,226,0.14))] text-[var(--primary-dark)]">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="mt-4 text-[1.05rem] font-semibold text-slate-950 capitalize">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-slate-600">{item.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </Card>
        </section>

        <section id="sessions" className="pt-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="lumina-badge inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold tracking-[0.24em] text-[var(--primary)] uppercase">
              Prochaines sessions
            </span>
            <h2 className="mt-5 font-display text-[2.5rem] leading-[1.04] text-slate-950 sm:text-[3rem]">
              Quelques rendez-vous visio deja visibles
            </h2>
          </div>

          <div className="mt-10 grid gap-5 xl:grid-cols-3">
            {upcomingSessions.map((session) => (
              <Card
                key={session.title}
                className="relative overflow-hidden rounded-[30px] border-white/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.8),rgba(255,255,255,0.46))] p-6 shadow-[0_22px_44px_rgba(75,0,130,0.1)] backdrop-blur-xl"
              >
                <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.96),transparent)]" />
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-[rgba(166,203,211,0.22)] px-3 py-1 text-xs font-semibold text-[var(--primary-dark)]">
                    {session.places}
                  </span>
                  <span className="rounded-full border border-white/80 bg-white/72 px-3 py-1 text-[0.72rem] font-semibold tracking-[0.18em] text-[var(--primary)] uppercase">
                    Mock
                  </span>
                </div>

                <h3 className="mt-5 text-[1.45rem] font-semibold tracking-tight text-slate-950">
                  {session.title}
                </h3>
                <p className="mt-2 text-[0.98rem] leading-7 text-slate-600">{session.coach}</p>

                <div className="mt-5 space-y-3 text-sm text-slate-700">
                  <div className="flex items-center gap-3">
                    <CalendarIcon className="h-4 w-4 text-[var(--primary)]" />
                    <span>{session.date}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <ClockIcon className="h-4 w-4 text-[var(--primary)]" />
                    <span>{session.time}</span>
                  </div>
                </div>

                <div className="mt-6 border-t border-white/60 pt-5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[0.72rem] font-semibold tracking-[0.18em] text-slate-500 uppercase">
                        Prix
                      </p>
                      <p className="mt-1 text-[1.22rem] font-semibold text-[var(--primary-dark)]">
                        {session.price}
                      </p>
                    </div>
                    <Button href="/booking" variant="outline" size="sm">
                      Reserver
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section className="pb-10 pt-20">
          <Card className="relative overflow-hidden rounded-[36px] border-white/70 bg-[linear-gradient(135deg,rgba(255,255,255,0.86),rgba(255,255,255,0.5))] p-8 shadow-[0_28px_62px_rgba(75,0,130,0.12)] backdrop-blur-xl sm:p-10">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.34),transparent_18%),radial-gradient(circle_at_16%_18%,rgba(64,224,208,0.18),transparent_24%),radial-gradient(circle_at_84%_20%,rgba(138,43,226,0.16),transparent_24%)]" />

            <div className="relative mx-auto max-w-3xl text-center">
              <span className="lumina-badge inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-[0.24em] text-[var(--primary)] uppercase">
                <CalendarIcon className="h-4 w-4" />
                Demarrage simple
              </span>
              <h2 className="mt-5 font-display text-[2.6rem] leading-[1.02] text-slate-950 sm:text-[3.2rem]">
                Pret(e) a commencer votre accompagnement ?
              </h2>
              <p className="mt-4 text-[1rem] leading-8 text-slate-600">
                Choisissez votre moment, recevez votre lien et prenez place dans un cadre d&apos;ecoute
                pense pour vous faire avancer avec plus de clarte.
              </p>

              <Button
                href="/booking"
                size="lg"
                className="mt-8 bg-white text-slate-950 shadow-[0_12px_26px_rgba(75,0,130,0.12),0_4px_0_rgba(15,23,42,0.82)] hover:bg-white/95"
              >
                Reserver ma session visio
              </Button>
            </div>
          </Card>
        </section>
      </div>
    </main>
  );
}
