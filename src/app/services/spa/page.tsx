import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  CalendarIcon,
  ClockIcon,
  GiftIcon,
  HeadphonesIcon,
  LotusIcon,
  MessageCircleIcon,
  ShieldIcon,
  SparkleIcon,
  StarIcon,
} from "@/components/ui/icons";

const spaTreatments = [
  {
    title: "Massage relaxant",
    description: "Un soin enveloppant pour relacher les tensions et retrouver une sensation de legerete.",
    duration: "60 min",
    price: "80 TND",
    icon: LotusIcon,
  },
  {
    title: "Soin energetique",
    description: "Un accompagnement subtil pour refaire circuler l'energie et soutenir l'alignement interieur.",
    duration: "75 min",
    price: "95 TND",
    icon: SparkleIcon,
  },
  {
    title: "Aromatherapie",
    description: "Des huiles choisies avec soin pour apaiser le systeme nerveux et recreer une respiration profonde.",
    duration: "45 min",
    price: "70 TND",
    icon: StarIcon,
  },
  {
    title: "Rituel anti-stress",
    description: "Un rituel complet corps-esprit pour ralentir, respirer et vous recentrer durablement.",
    duration: "90 min",
    price: "120 TND",
    icon: ShieldIcon,
  },
] as const;

const experienceHighlights = [
  "ambiance zen",
  "huiles essentielles",
  "musique relaxante",
  "espace prive",
  "accompagnement personnalise",
] as const;

const pricingOptions = [
  { duration: "30 min", price: "50 TND", note: "Pause express pour relacher la pression." },
  { duration: "60 min", price: "80 TND", note: "Format signature pour un recentrage profond." },
  { duration: "90 min", price: "120 TND", note: "Experience immersive et restorative." },
] as const;

const faqItems = [
  {
    question: "Dois-je reserver a l'avance ?",
    answer:
      "Oui, il est recommande de reserver en amont afin de choisir le moment le plus serein pour votre soin.",
  },
  {
    question: "Les soins sont-ils personnalises ?",
    answer:
      "Chaque experience peut etre ajustee selon votre niveau d'energie, vos tensions du moment et votre intention.",
  },
  {
    question: "Puis-je offrir une session ?",
    answer:
      "Oui, vous pouvez tout a fait reserver une experience bien-etre pour l'offrir a une personne proche.",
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
          <div className="hero-spa-scene absolute inset-0" />
          <div className="soft-ray-overlay absolute inset-0 opacity-75" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.9),rgba(255,255,255,0.72)_38%,rgba(255,255,255,0.4)_100%)] lg:bg-[linear-gradient(90deg,rgba(255,255,255,0.96),rgba(255,255,255,0.86)_34%,rgba(255,255,255,0.4)_56%,rgba(75,0,130,0.16)_100%)]" />
          <div className="absolute inset-y-0 right-0 w-full lg:w-[52%]">
            <Image
              src="/images/hero/bg.jpeg"
              alt="Univers spa et bien-etre"
              fill
              priority
              className="object-cover object-center opacity-80"
              sizes="(min-width: 1024px) 52vw, 100vw"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.82)_0%,rgba(255,255,255,0.36)_34%,rgba(75,0,130,0.12)_100%)] lg:bg-[linear-gradient(270deg,rgba(75,0,130,0.26)_0%,rgba(255,255,255,0.04)_24%,rgba(255,255,255,0.02)_100%)]" />
          </div>

          <div className="relative grid min-h-[39rem] items-center gap-10 px-6 py-10 sm:px-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(20rem,26rem)] lg:px-12 lg:py-14">
            <div className="max-w-[34rem]">
              <span className="lumina-badge inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-[0.24em] text-[var(--primary)] uppercase">
                <LotusIcon className="h-4 w-4" />
                Spa & Relaxation
              </span>
              <h1 className="mt-6 max-w-[9ch] font-display text-[2.9rem] leading-[0.94] tracking-[-0.04em] text-slate-950 sm:text-[4rem] lg:text-[4.5rem]">
                Reconnectez votre corps et votre energie
              </h1>
              <p className="mt-6 max-w-[33rem] text-[1.02rem] leading-8 text-slate-600 sm:text-[1.08rem]">
                Offrez-vous une parenthese de calme dans un espace pense pour le relachement, la
                respiration profonde et le recentrage interieur. Chaque soin vous aide a ralentir,
                relacher les tensions et retrouver une sensation d&apos;harmonie.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href="/booking" size="lg" className="bg-white text-slate-950 shadow-[0_12px_26px_rgba(75,0,130,0.12),0_4px_0_rgba(15,23,42,0.82)] hover:bg-white/95">
                  Reserver une session
                </Button>
                <Button href="#nos-soins" variant="outline" size="lg" className="border-[rgba(138,43,226,0.18)] bg-white/66 text-[var(--primary-dark)] hover:bg-white/82">
                  Voir les soins
                </Button>
              </div>
            </div>

            <Card className="relative overflow-hidden rounded-[30px] border-white/65 bg-[linear-gradient(180deg,rgba(255,255,255,0.76),rgba(255,255,255,0.42))] p-6 shadow-[0_18px_36px_rgba(75,0,130,0.1)] backdrop-blur-xl">
              <div className="pointer-events-none absolute inset-0 quantum-waves opacity-80" />
              <div className="relative">
                <div className="flex items-center gap-3">
                  <div className="lumina-icon-shell lotus-halo flex h-14 w-14 items-center justify-center rounded-[20px] text-[var(--primary)]">
                    <SparkleIcon className="h-7 w-7" />
                  </div>
                  <div>
                    <p className="text-[0.74rem] font-semibold tracking-[0.22em] text-slate-500 uppercase">
                      Experience signature
                    </p>
                    <p className="mt-1 text-[1.25rem] font-semibold text-slate-950">
                      Rituel de serenite
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  {["gestes enveloppants", "cadre intime et calme", "accompagnement adapte a vous"].map((item) => (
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
                    Premiere disponibilite
                  </p>
                  <p className="mt-2 text-[1rem] font-semibold text-[var(--primary-dark)]">
                    Aujourd&apos;hui - 15:00
                  </p>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Un exemple de creneau visible pour commencer votre reservation en douceur.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </section>

        <section id="nos-soins" className="pt-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="lumina-badge inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold tracking-[0.24em] text-[var(--primary)] uppercase">
              Nos soins
            </span>
            <h2 className="mt-5 font-display text-[2.7rem] leading-[1.02] text-slate-950 sm:text-[3.1rem]">
              Des rituels concus pour apaiser, relancer et recentrer
            </h2>
            <p className="mt-4 text-[1rem] leading-8 text-slate-600">
              Chaque soin marie confort, douceur et intention pour vous offrir une experience wellness
              premium, dans la continuite de l&apos;univers Equilibrez.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {spaTreatments.map((treatment) => {
              const Icon = treatment.icon;

              return (
                <Card
                  key={treatment.title}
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
                        {treatment.duration}
                      </span>
                    </div>

                    <div className="mt-6 flex-1">
                      <h3 className="text-[1.45rem] font-semibold tracking-tight text-slate-950">
                        {treatment.title}
                      </h3>
                      <p className="mt-3 text-[0.98rem] leading-7 text-slate-600">
                        {treatment.description}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-white/60 pt-5">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="text-[0.72rem] font-semibold tracking-[0.18em] text-slate-500 uppercase">
                            A partir de
                          </p>
                          <p className="mt-1 text-[1.22rem] font-semibold text-[var(--primary-dark)]">
                            {treatment.price}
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
          <Card className="relative overflow-hidden rounded-[34px] border-white/70 bg-[linear-gradient(135deg,rgba(255,255,255,0.8),rgba(255,255,255,0.48))] p-7 shadow-[0_26px_54px_rgba(75,0,130,0.1)] backdrop-blur-xl sm:p-9">
            <div className="pointer-events-none absolute inset-0 quantum-waves opacity-90" />
            <div className="relative lg:flex lg:items-center lg:justify-between lg:gap-10">
              <div className="max-w-2xl">
                <span className="lumina-badge inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold tracking-[0.24em] text-[var(--primary)] uppercase">
                  Experience
                </span>
                <h2 className="mt-5 font-display text-[2.4rem] leading-[1.04] text-slate-950 sm:text-[2.8rem]">
                  Une atmosphere pensee pour la detente profonde
                </h2>
                <p className="mt-4 text-[1rem] leading-8 text-slate-600">
                  Ici, chaque detail compte: lumiere douce, rythme lent, textures apaisantes et accueil
                  attentif pour transformer une reservation en veritable moment de recentrage.
                </p>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:mt-0 lg:min-w-[27rem]">
                {experienceHighlights.map((item) => (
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
              Tarifs
            </span>
            <h2 className="mt-5 font-display text-[2.5rem] leading-[1.04] text-slate-950 sm:text-[3rem]">
              Choisissez le rythme qui vous convient
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {pricingOptions.map((option) => (
              <Card
                key={option.duration}
                className="relative overflow-hidden rounded-[30px] border-white/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.8),rgba(255,255,255,0.46))] p-6 text-center shadow-[0_22px_44px_rgba(75,0,130,0.1)] backdrop-blur-xl"
              >
                <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.96),transparent)]" />
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-[20px] bg-[linear-gradient(135deg,rgba(64,224,208,0.16),rgba(138,43,226,0.14))] text-[var(--primary-dark)]">
                  <ClockIcon className="h-7 w-7" />
                </div>
                <h3 className="mt-5 text-[1.45rem] font-semibold text-slate-950">{option.duration}</h3>
                <p className="mt-2 text-[2rem] font-semibold text-[var(--primary-dark)]">{option.price}</p>
                <p className="mt-3 text-[0.98rem] leading-7 text-slate-600">{option.note}</p>
                <Button href="/booking" variant="outline" className="mt-6 w-full">
                  Reserver
                </Button>
              </Card>
            ))}
          </div>
        </section>

        <section className="pt-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="lumina-badge inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold tracking-[0.24em] text-[var(--primary)] uppercase">
              FAQ mock
            </span>
            <h2 className="mt-5 font-display text-[2.5rem] leading-[1.04] text-slate-950 sm:text-[3rem]">
              Quelques reponses pour reserver en toute serenite
            </h2>
          </div>

          <div className="mx-auto mt-10 grid max-w-4xl gap-4">
            {faqItems.map((item, index) => (
              <Card
                key={item.question}
                className="rounded-[28px] border-white/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.8),rgba(255,255,255,0.46))] p-6 shadow-[0_18px_38px_rgba(75,0,130,0.08)]"
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgba(64,224,208,0.16),rgba(138,43,226,0.14))] text-sm font-semibold text-[var(--primary-dark)]">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="text-[1.15rem] font-semibold text-slate-950">{item.question}</h3>
                    <p className="mt-2 text-[0.98rem] leading-7 text-slate-600">{item.answer}</p>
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
                <GiftIcon className="h-4 w-4" />
                Invitation au recentrage
              </span>
              <h2 className="mt-5 font-display text-[2.6rem] leading-[1.02] text-slate-950 sm:text-[3.2rem]">
                Offrez-vous un moment de recentrage
              </h2>
              <p className="mt-4 text-[1rem] leading-8 text-slate-600">
                Prenez le temps de souffler, de relacher et d&apos;ouvrir un espace rien que pour vous.
                Votre prochaine reservation peut commencer en quelques instants.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-sm text-slate-600">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2">
                  <CalendarIcon className="h-4 w-4 text-[var(--primary)]" />
                  Reservation simple
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2">
                  <HeadphonesIcon className="h-4 w-4 text-[var(--primary)]" />
                  Accueil attentionne
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2">
                  <MessageCircleIcon className="h-4 w-4 text-[var(--primary)]" />
                  Experience accompagnee
                </span>
              </div>

              <Button
                href="/booking"
                size="lg"
                className="mt-8 bg-white text-slate-950 shadow-[0_12px_26px_rgba(75,0,130,0.12),0_4px_0_rgba(15,23,42,0.82)] hover:bg-white/95"
              >
                Commencer ma reservation
              </Button>
            </div>
          </Card>
        </section>
      </div>
    </main>
  );
}
