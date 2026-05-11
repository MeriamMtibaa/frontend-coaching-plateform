import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  CalendarIcon,
  ClockIcon,
  MapPinIcon,
  MessageCircleIcon,
  SparkleIcon,
} from "@/components/ui/icons";

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
      <path d="m5 7 7 5 7-5" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20a7 7 0 0 1 14 0" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.1 2 2 0 0 1 4 2h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.8l-1.3 1.3a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 1.8-.6l3 .5A2 2 0 0 1 22 16.9Z" />
    </svg>
  );
}

function EditIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4 11.5-11.5Z" />
    </svg>
  );
}

const contactCards = [
  {
    title: "WhatsApp",
    value: "+216 99 000 000",
    description: "Pour une question rapide ou un rappel avant reservation.",
    icon: MessageCircleIcon,
  },
  {
    title: "Email",
    value: "contact@equilibrez.tn",
    description: "Pour les demandes detaillees et les informations complementaires.",
    icon: MailIcon,
  },
  {
    title: "Localisation",
    value: "Tunisie",
    description: "Accompagnements en presentiel selon disponibilites et en ligne.",
    icon: MapPinIcon,
  },
] as const;

const schedule = [
  "Lundi - Vendredi : 09:00 - 18:00",
  "Samedi : 09:00 - 14:00",
  "Dimanche : ferme",
] as const;

const faqItems = [
  {
    question: "Comment reserver une seance ?",
    answer: "Vous pouvez passer par la page de reservation et choisir le format qui vous convient.",
  },
  {
    question: "Quels moyens de paiement sont acceptes ?",
    answer: "Cette interface presente un parcours mock, avec validation manuelle du paiement si besoin.",
  },
  {
    question: "Comment recevoir mon lien visio ?",
    answer: "Le lien securise est partage apres confirmation, avec un rappel WhatsApp avant la session.",
  },
  {
    question: "Puis-je acheter un produit digital sans rendez-vous ?",
    answer: "Oui, les contenus digitaux peuvent etre proposes de facon autonome selon le parcours choisi.",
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
              src="/images/hero/bgfinal.png"
              alt="Prise de contact et accompagnement"
              fill
              priority
              className="object-cover object-center opacity-82"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.78)_0%,rgba(255,255,255,0.26)_34%,rgba(75,0,130,0.16)_100%)] lg:bg-[linear-gradient(270deg,rgba(75,0,130,0.22)_0%,rgba(255,255,255,0.04)_22%,rgba(255,255,255,0.02)_100%)]" />
          </div>

          <div className="relative grid min-h-[38rem] items-center gap-10 px-6 py-10 sm:px-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(20rem,25rem)] lg:px-12 lg:py-14">
            <div className="max-w-[35rem]">
              <span className="lumina-badge inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-[0.24em] text-[var(--primary)] uppercase">
                <SparkleIcon className="h-4 w-4" />
                Contact
              </span>
              <h1 className="mt-6 max-w-[11ch] font-display text-[2.9rem] leading-[0.94] tracking-[-0.04em] text-slate-950 sm:text-[4rem] lg:text-[4.5rem]">
                Parlons de votre prochain pas
              </h1>
              <p className="mt-6 max-w-[34rem] text-[1.02rem] leading-8 text-slate-600 sm:text-[1.08rem]">
                Posez une question, reservez une seance ou demandez plus d&apos;informations sur nos
                accompagnements, nos formats et les ressources disponibles.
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
                  href="/"
                  variant="outline"
                  size="lg"
                  className="border-[rgba(138,43,226,0.18)] bg-white/66 text-[var(--primary-dark)] hover:bg-white/82"
                >
                  Retour accueil
                </Button>
              </div>
            </div>

            <Card className="relative overflow-hidden rounded-[30px] border-white/65 bg-[linear-gradient(180deg,rgba(255,255,255,0.76),rgba(255,255,255,0.42))] p-6 shadow-[0_18px_36px_rgba(75,0,130,0.1)] backdrop-blur-xl">
              <div className="pointer-events-none absolute inset-0 quantum-waves opacity-80" />
              <div className="relative">
                <div className="flex items-center gap-3">
                  <div className="lumina-icon-shell lotus-halo flex h-14 w-14 items-center justify-center rounded-[20px] text-[var(--primary)]">
                    <MessageCircleIcon className="h-7 w-7" />
                  </div>
                  <div>
                    <p className="text-[0.74rem] font-semibold tracking-[0.22em] text-slate-500 uppercase">
                      Echange initial
                    </p>
                    <p className="mt-1 text-[1.25rem] font-semibold text-slate-950">
                      Reponse douce et claire
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  {["question rapide", "orientation vers le bon service", "prise de contact rassurante"].map((item) => (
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
                    Disponibilite de contact
                  </p>
                  <p className="mt-2 text-[1rem] font-semibold text-[var(--primary-dark)]">
                    reponse sous 24h ouvrables
                  </p>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Une indication mock pour incarner un parcours de contact simple et humain.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </section>

        <section className="pt-20">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
            <Card className="rounded-[32px] border-white/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.8),rgba(255,255,255,0.46))] p-6 shadow-[0_22px_44px_rgba(75,0,130,0.1)] backdrop-blur-xl sm:p-7">
              <span className="lumina-badge inline-flex rounded-full px-4 py-2 text-xs font-semibold tracking-[0.24em] text-[var(--primary)] uppercase">
                Formulaire
              </span>
              <h2 className="mt-4 font-display text-[2.2rem] leading-tight text-slate-950">
                Envoyez votre message
              </h2>
              <p className="mt-2 text-[0.98rem] leading-7 text-slate-600">
                Interface de contact uniquement, sans envoi reel vers une API ou un backend.
              </p>

              <form className="mt-6 space-y-4" action="#">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="full-name" className="mb-1.5 block text-[1rem] font-medium text-[rgba(38,28,77,0.92)]">
                      Nom complet
                    </label>
                    <div className="relative">
                      <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[rgba(105,88,138,0.74)]">
                        <UserIcon />
                      </span>
                      <input
                        id="full-name"
                        type="text"
                        placeholder="Votre nom complet"
                        className="h-[3.15rem] w-full rounded-[1rem] border border-[rgba(102,82,148,0.34)] bg-white/46 pl-11 pr-4 text-[1rem] text-[rgba(35,24,72,0.9)] outline-none placeholder:text-[rgba(85,73,112,0.68)] focus:border-[rgba(80,60,138,0.46)]"
                      />
                    </div>
                  </div>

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
                      />
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="whatsapp" className="mb-1.5 block text-[1rem] font-medium text-[rgba(38,28,77,0.92)]">
                      Numero WhatsApp
                    </label>
                    <div className="relative">
                      <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[rgba(105,88,138,0.74)]">
                        <PhoneIcon />
                      </span>
                      <input
                        id="whatsapp"
                        type="tel"
                        placeholder="+216"
                        className="h-[3.15rem] w-full rounded-[1rem] border border-[rgba(102,82,148,0.34)] bg-white/46 pl-11 pr-4 text-[1rem] text-[rgba(35,24,72,0.9)] outline-none placeholder:text-[rgba(85,73,112,0.68)] focus:border-[rgba(80,60,138,0.46)]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="mb-1.5 block text-[1rem] font-medium text-[rgba(38,28,77,0.92)]">
                      Sujet
                    </label>
                    <div className="relative">
                      <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[rgba(105,88,138,0.74)]">
                        <EditIcon />
                      </span>
                      <input
                        id="subject"
                        type="text"
                        placeholder="Votre sujet"
                        className="h-[3.15rem] w-full rounded-[1rem] border border-[rgba(102,82,148,0.34)] bg-white/46 pl-11 pr-4 text-[1rem] text-[rgba(35,24,72,0.9)] outline-none placeholder:text-[rgba(85,73,112,0.68)] focus:border-[rgba(80,60,138,0.46)]"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="mb-1.5 block text-[1rem] font-medium text-[rgba(38,28,77,0.92)]">
                    Message
                  </label>
                  <textarea
                    id="message"
                    placeholder="Ecrivez votre message ici..."
                    rows={6}
                    className="w-full rounded-[1rem] border border-[rgba(102,82,148,0.34)] bg-white/46 px-4 py-3 text-[1rem] text-[rgba(35,24,72,0.9)] outline-none placeholder:text-[rgba(85,73,112,0.68)] focus:border-[rgba(80,60,138,0.46)]"
                  />
                </div>

                <button
                  type="submit"
                  className="h-[3.35rem] w-full rounded-full border border-[rgba(101,74,153,0.22)] bg-[linear-gradient(90deg,#7b42b9_0%,#8b56c0_42%,#36bfd7_100%)] text-[1.06rem] font-semibold text-white shadow-[0_14px_26px_rgba(91,56,150,0.28)] transition-transform hover:translate-y-[1px]"
                >
                  Envoyer le message
                </button>
              </form>
            </Card>

            <div className="space-y-6">
              <Card className="rounded-[32px] border-white/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.8),rgba(255,255,255,0.46))] p-6 shadow-[0_22px_44px_rgba(75,0,130,0.1)] backdrop-blur-xl sm:p-7">
                <span className="lumina-badge inline-flex rounded-full px-4 py-2 text-xs font-semibold tracking-[0.24em] text-[var(--primary)] uppercase">
                  Informations contact
                </span>
                <div className="mt-5 grid gap-4">
                  {contactCards.map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.title}
                        className="rounded-[24px] border border-white/70 bg-white/70 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]"
                      >
                        <div className="flex items-start gap-3">
                          <div className="flex h-11 w-11 items-center justify-center rounded-[18px] bg-[linear-gradient(135deg,rgba(64,224,208,0.16),rgba(138,43,226,0.14))] text-[var(--primary-dark)]">
                            <Icon className="h-5 w-5" />
                          </div>
                          <div>
                            <p className="text-[1rem] font-semibold text-slate-950">{item.title}</p>
                            <p className="mt-1 text-sm font-medium text-[var(--primary-dark)]">{item.value}</p>
                            <p className="mt-1 text-sm leading-6 text-slate-600">{item.description}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Card>

              <Card className="rounded-[32px] border-white/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.8),rgba(255,255,255,0.46))] p-6 shadow-[0_22px_44px_rgba(75,0,130,0.1)] backdrop-blur-xl sm:p-7">
                <span className="lumina-badge inline-flex rounded-full px-4 py-2 text-xs font-semibold tracking-[0.24em] text-[var(--primary)] uppercase">
                  Horaires & disponibilite
                </span>
                <div className="mt-5 space-y-3">
                  {schedule.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 rounded-[20px] border border-white/70 bg-white/70 px-4 py-3 text-sm font-medium text-slate-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]"
                    >
                      <ClockIcon className="h-4 w-4 text-[var(--primary)]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </section>

        <section className="pt-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="lumina-badge inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold tracking-[0.24em] text-[var(--primary)] uppercase">
              FAQ rapide
            </span>
            <h2 className="mt-5 font-display text-[2.5rem] leading-[1.04] text-slate-950 sm:text-[3rem]">
              Les questions les plus frequentes avant de nous ecrire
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
                <CalendarIcon className="h-4 w-4" />
                Passage a l&apos;action
              </span>
              <h2 className="mt-5 font-display text-[2.6rem] leading-[1.02] text-slate-950 sm:text-[3.2rem]">
                Pret(e) a commencer votre transformation ?
              </h2>
              <p className="mt-4 text-[1rem] leading-8 text-slate-600">
                Si vous sentez que le moment est venu, vous pouvez reserver directement votre
                accompagnement et choisir le format qui vous convient.
              </p>

              <Button
                href="/booking"
                size="lg"
                className="mt-8 bg-white text-slate-950 shadow-[0_12px_26px_rgba(75,0,130,0.12),0_4px_0_rgba(15,23,42,0.82)] hover:bg-white/95"
              >
                Reserver maintenant
              </Button>
            </div>
          </Card>
        </section>
      </div>
    </main>
  );
}
