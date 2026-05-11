import Link from "next/link";

import { DashboardTopbar } from "@/components/dashboard/dashboard-topbar";
import { Sidebar } from "@/components/layout/sidebar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  BookIcon,
  CalendarIcon,
  ClockIcon,
  DownloadIcon,
  GiftIcon,
  MapPinIcon,
  MessageCircleIcon,
  SparkleIcon,
} from "@/components/ui/icons";
import {
  dashboardActivity,
  dashboardGoals,
  dashboardHero,
  dashboardProgressStats,
  getDashboardSidebarItems,
  liveSessions,
  nextReservation,
  recentPurchases,
  recommendedContent,
} from "@/features/booking/data";
import { services } from "@/features/services/data";

const largeCardClass =
  "rounded-[32px] border border-white/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.95),rgba(166,203,211,0.08))] shadow-[0_18px_40px_rgba(75,0,130,0.07)]";
const smallCardClass =
  "rounded-[24px] border border-white/65 bg-white/58 shadow-[0_10px_24px_rgba(75,0,130,0.045)]";
const premiumHoverClass =
  "transition-all duration-300 ease-out hover:-translate-y-1 hover:border-white/90 hover:shadow-[0_18px_38px_rgba(75,0,130,0.08)]";
const softGlowClass =
  "before:pointer-events-none before:absolute before:inset-auto before:right-[-18px] before:top-[-18px] before:h-24 before:w-24 before:rounded-full before:bg-[radial-gradient(circle,rgba(64,224,208,0.12),transparent_68%)] before:opacity-70 before:content-[''] after:pointer-events-none after:absolute after:bottom-[-24px] after:left-[-10px] after:h-20 after:w-20 after:rounded-full after:bg-[radial-gradient(circle,rgba(138,43,226,0.1),transparent_70%)] after:opacity-75 after:content-['']";

const serviceToneStyles = {
  purple: {
    icon: "bg-[rgba(138,43,226,0.12)] text-[var(--primary)]",
    price: "text-[var(--primary)]",
    badge: "bg-[rgba(138,43,226,0.14)] text-[var(--primary)]",
    buttonVariant: "outline" as const,
    glow: "hover:shadow-[0_20px_40px_rgba(75,0,130,0.09)] hover:border-[rgba(138,43,226,0.26)]",
  },
  blue: {
    icon: "bg-[rgba(64,224,208,0.16)] text-[#0f8d91]",
    price: "text-[#0f8d91]",
    badge: "bg-[rgba(64,224,208,0.18)] text-[#0f8d91]",
    buttonVariant: "soft" as const,
    glow: "hover:shadow-[0_20px_40px_rgba(64,224,208,0.1)] hover:border-[rgba(64,224,208,0.28)]",
  },
  green: {
    icon: "bg-[rgba(166,203,211,0.24)] text-[#4B0082]",
    price: "text-[#4B0082]",
    badge: "bg-[rgba(166,203,211,0.28)] text-[#4B0082]",
    buttonVariant: "success" as const,
    glow: "hover:shadow-[0_20px_40px_rgba(166,203,211,0.1)] hover:border-[rgba(166,203,211,0.3)]",
  },
} as const;

const statAccentStyles = {
  violet: "from-[rgba(138,43,226,0.22)] to-white/80 text-[var(--primary)]",
  turquoise: "from-[rgba(64,224,208,0.2)] to-white/80 text-[#0f8d91]",
  indigo: "from-[rgba(75,0,130,0.2)] to-white/80 text-[var(--primary-dark)]",
} as const;

const purchaseIcons = {
  sparkle: SparkleIcon,
  book: BookIcon,
  download: DownloadIcon,
} as const;

function SessionAvatar({ tone }: { tone: "female" | "male" }) {
  const background =
    tone === "female"
      ? "bg-[linear-gradient(135deg,#A6CBD3,#ffffff)]"
      : "bg-[linear-gradient(135deg,#8A2BE2,#A6CBD3)]";

  return (
    <div className={`relative h-20 w-20 overflow-hidden rounded-[22px] ${background}`}>
      <div className="absolute left-1/2 top-4 h-8 w-8 -translate-x-1/2 rounded-full bg-[#f1ceb7]" />
      <div
        className={`absolute left-1/2 top-2 h-5 w-9 -translate-x-1/2 rounded-full ${
          tone === "female" ? "bg-[#50373b]" : "bg-[#5a4032]"
        }`}
      />
      <div className="absolute bottom-0 left-1/2 h-11 w-14 -translate-x-1/2 rounded-t-[26px] bg-white/80" />
    </div>
  );
}

function ReservationPreview() {
  return (
    <div className="relative h-28 w-24 overflow-hidden rounded-[20px] bg-[linear-gradient(135deg,#A6CBD3,#ffffff)]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_35%,rgba(255,255,255,0.35),transparent_25%)]" />
      <div className="absolute left-6 top-5 h-8 w-16 rounded-full bg-[#7f4b32]" />
      <div className="absolute left-10 top-3 h-8 w-8 rounded-full bg-[#e0b697]" />
      <div className="absolute bottom-4 left-4 h-8 w-20 rounded-full bg-white/55" />
    </div>
  );
}

function ContentPreview() {
  return (
    <div className="relative h-28 w-24 overflow-hidden rounded-[20px] bg-[linear-gradient(135deg,rgba(138,43,226,0.24),rgba(64,224,208,0.16),#ffffff)]">
      <div className="absolute inset-x-4 top-4 h-14 rounded-[16px] border border-white/40 bg-white/55" />
      <div className="absolute inset-x-6 top-7 h-1.5 rounded-full bg-[rgba(75,0,130,0.24)]" />
      <div className="absolute inset-x-6 top-12 h-1.5 rounded-full bg-[rgba(64,224,208,0.34)]" />
      <div className="absolute bottom-4 right-4 h-10 w-10 rounded-2xl bg-[rgba(138,43,226,0.16)]" />
    </div>
  );
}

function SectionHeader({ title }: { title: string }) {
  return <h2 className="text-[1.7rem] font-semibold tracking-tight text-slate-950 sm:text-[2rem]">{title}</h2>;
}

export function DashboardPage() {
  const sidebarItems = getDashboardSidebarItems("Accueil");

  return (
    <main className="bg-dashboard-shell relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.9),transparent_28%),radial-gradient(circle_at_85%_12%,rgba(64,224,208,0.12),transparent_22%),radial-gradient(circle_at_18%_78%,rgba(138,43,226,0.1),transparent_18%),linear-gradient(180deg,#f8fbfd_0%,#f3f8fb_42%,#edf4f8_100%)] p-3 text-slate-900 sm:p-4">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[8%] top-20 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.8),transparent_70%)] blur-2xl" />
        <div className="absolute right-[10%] top-28 h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(64,224,208,0.12),transparent_72%)] blur-3xl" />
        <div className="absolute bottom-12 left-1/3 h-36 w-36 rounded-full bg-[radial-gradient(circle,rgba(138,43,226,0.08),transparent_70%)] blur-3xl" />
      </div>
      <div className="relative z-10 mx-auto flex max-w-[1520px] gap-4">
        <Sidebar items={sidebarItems} />
        <div className="min-w-0 flex-1 space-y-4">
          <DashboardTopbar />

          <div className="grid gap-4 xl:grid-cols-[1.52fr_0.62fr]">
            <div className="space-y-4">
              <Card className={`dashboard-banner relative overflow-hidden p-5 lg:p-6 ${largeCardClass}`}>
                <div className="sacred-geometry absolute -left-10 top-1/2 h-32 w-32 -translate-y-1/2 rounded-full opacity-12" />
                <div className="quantum-waves absolute inset-0 opacity-40" />
                <div className="absolute right-16 top-10 h-28 w-28 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.72),rgba(64,224,208,0.08),transparent_70%)] blur-2xl" />
                <div className="absolute left-8 top-20 h-px w-28 bg-[linear-gradient(90deg,rgba(138,43,226,0.12),rgba(255,255,255,0.7),transparent)]" />
                <div className="relative z-10 grid gap-6 lg:grid-cols-[1.1fr_0.78fr] lg:items-center">
                  <div className="max-w-[42rem]">
                    <span className="lumina-badge inline-flex rounded-full px-4 py-2 text-xs font-semibold tracking-[0.18em] text-[var(--primary-dark)] uppercase">
                      Espace client premium
                    </span>
                    <h1 className="mt-4 text-balance text-[2.1rem] font-bold leading-[1.02] tracking-tight text-slate-950 lg:text-[2.85rem]">
                      {dashboardHero.greeting}
                    </h1>
                    <p className="mt-3 max-w-[34rem] text-[1rem] leading-7 text-slate-600">
                      {dashboardHero.message}
                    </p>

                    <div className="mt-5 grid gap-3 sm:grid-cols-3">
                      {dashboardHero.stats.map((stat) => (
                        <div
                          key={stat.label}
                          className={`${smallCardClass} px-4 py-3 backdrop-blur-sm`}
                        >
                          <p className="text-[1.2rem] font-semibold text-slate-950">{stat.value}</p>
                          <p className="mt-1 text-sm text-slate-500">{stat.label}</p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap gap-3">
                      {dashboardHero.actions.map((action) => (
                        <Button
                          key={action.label}
                          href={
                            action.label === "Reserver"
                              ? "/booking"
                              : action.label === "Rejoindre un live"
                                ? "/dashboard/live-sessions"
                                : "/dashboard/digital-products"
                          }
                          variant={action.variant}
                          size="sm"
                        >
                          {action.label}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <Card className="relative overflow-hidden rounded-[32px] border border-white/45 bg-[linear-gradient(180deg,rgba(255,255,255,0.35),rgba(255,255,255,0.18))] p-4 shadow-[0_18px_36px_rgba(33,111,140,0.09)] backdrop-blur-md">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.62),transparent_35%),linear-gradient(135deg,rgba(138,43,226,0.1),rgba(64,224,208,0.08),rgba(255,255,255,0.42))]" />
                    <div className="absolute right-8 top-6 h-20 w-20 rounded-full bg-[radial-gradient(circle,rgba(64,224,208,0.18),transparent_70%)] blur-2xl" />
                    <div className="relative z-10 space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="rounded-full bg-[rgba(255,255,255,0.75)] px-3 py-1 text-xs font-semibold text-[var(--primary)]">
                          Bien-etre en progression
                        </span>
                        <SparkleIcon className="h-5 w-5 text-[var(--primary)]" />
                      </div>
                      <div className={`${smallCardClass} p-4`}>
                        <p className="text-sm text-slate-500">Prochaine etape</p>
                        <p className="mt-2 text-[1.45rem] font-semibold text-slate-950">Rituel anti-stress de demain</p>
                        <p className="mt-2 text-sm leading-6 text-slate-500">
                          Votre routine est bien lancee. Encore une seance pour renforcer votre semaine bien-etre.
                        </p>
                      </div>
                      <div className="grid gap-3 sm:grid-cols-2">
                        <div className={`${smallCardClass} p-4`}>
                          <p className="text-sm text-slate-500">Fidelite</p>
                          <p className="mt-1 text-[1.5rem] font-semibold text-slate-950">Argent</p>
                        </div>
                        <div className={`${smallCardClass} p-4`}>
                          <p className="text-sm text-slate-500">Points actifs</p>
                          <p className="mt-1 text-[1.5rem] font-semibold text-slate-950">250 pts</p>
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>
              </Card>

              <section className="space-y-4">
                <div className="flex items-center justify-between">
                  <SectionHeader title="Nos services" />
                  <Link href="/booking" className="text-sm font-semibold text-[var(--primary)]">
                    Voir tout
                  </Link>
                </div>
                <div className="grid gap-4 xl:grid-cols-3">
                  {services.map((service) => {
                    const theme = serviceToneStyles[service.tone];
                    const Icon = service.icon;

                    return (
                      <Card
                        key={service.title}
                        className={`service-card-aura group relative overflow-hidden p-5 ${largeCardClass} ${premiumHoverClass} ${theme.glow} ${softGlowClass}`}
                      >
                        <div className="sacred-geometry absolute -right-8 -top-8 h-20 w-20 rounded-full opacity-10" />
                        <div className="relative z-10">
                          <div className="flex items-start justify-between gap-3">
                            <div className={`lumina-icon-shell flex h-14 w-14 items-center justify-center rounded-[18px] ${theme.icon}`}>
                              <Icon className="h-7 w-7" />
                            </div>
                            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${theme.badge}`}>
                              {service.dashboardBadge}
                            </span>
                          </div>
                          <h3 className="mt-4 text-[1.45rem] font-semibold tracking-tight text-slate-950">
                            {service.dashboardTitle}
                          </h3>
                          <p className="mt-1.5 text-[0.98rem] leading-7 text-slate-500">{service.description}</p>
                          <p className={`mt-4 text-[1.4rem] font-semibold ${theme.price}`}>{service.dashboardPrice}</p>
                          <div className="mt-4 flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2 text-slate-500">
                              <ClockIcon className="h-4 w-4" />
                              <span className="text-sm">{service.duration}</span>
                            </div>
                            <Button variant={theme.buttonVariant} size="sm">
                              {service.cta}
                            </Button>
                          </div>
                        </div>
                      </Card>
                    );
                  })}
                </div>
              </section>

              <section className="space-y-4">
                <SectionHeader title="Progression personnelle" />
                <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
                  {dashboardProgressStats.map((item) => (
                    <Card key={item.label} className={`${largeCardClass} p-4`}>
                      <div
                        className={`rounded-[24px] bg-gradient-to-br px-4 py-5 ${statAccentStyles[item.accent]}`}
                      >
                        <p className="text-sm text-slate-500">{item.label}</p>
                        <p className="mt-2 text-[1.8rem] font-semibold tracking-tight text-slate-950">{item.value}</p>
                      </div>
                    </Card>
                  ))}
                </div>
              </section>

              <section className="space-y-4">
                <div className="flex items-center justify-between">
                  <SectionHeader title="Prochaines sessions en direct" />
                  <Link href="/dashboard/live-sessions" className="text-sm font-semibold text-[var(--primary)]">
                    Voir tout
                  </Link>
                </div>

                <Card className={`${largeCardClass} p-2`}>
                  <div className="space-y-2">
                    {liveSessions.map((session) => {
                      const isLive = session.status === "LIVE";
                      const fillPercentage = (session.filled / session.capacity) * 100;

                      return (
                        <div
                          key={session.title}
                          className={`relative flex flex-col gap-4 p-4 lg:flex-row lg:items-center ${smallCardClass} ${premiumHoverClass} bg-white/46`}
                        >
                          <div className="absolute right-5 top-4 h-14 w-14 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.45),transparent_70%)] blur-xl" />
                          <div className="flex items-start gap-3">
                            <SessionAvatar tone={session.imageTone} />
                            <div>
                              <div
                                className={`mb-2 inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${
                                  isLive
                                    ? "bg-[var(--primary)] text-white"
                                    : "bg-[rgba(64,224,208,0.18)] text-[#0f8d91]"
                                }`}
                              >
                                {session.status}
                              </div>
                              <h3 className="text-[1.35rem] font-semibold tracking-tight text-slate-950">
                                {session.title}
                              </h3>
                              <p className="text-base text-slate-500">{session.coach}</p>
                              <div className="mt-2 flex flex-wrap gap-4 text-sm text-slate-500">
                                <span className="flex items-center gap-2">
                                  <CalendarIcon className="h-4 w-4" />
                                  {session.date}
                                </span>
                                <span className="flex items-center gap-2">
                                  <ClockIcon className="h-4 w-4" />
                                  {session.time}
                                </span>
                              </div>
                              <div className="mt-3 max-w-sm">
                                <div className="mb-2 flex items-center justify-between text-sm text-slate-500">
                                  <span>{session.filled}/{session.capacity} places reservees</span>
                                  <span>{session.seatsLeft} places restantes</span>
                                </div>
                                <div className="h-2.5 rounded-full bg-[rgba(138,43,226,0.08)]">
                                  <div
                                    className="h-full rounded-full bg-[linear-gradient(90deg,var(--brand-violet),var(--brand-turquoise))]"
                                    style={{ width: `${fillPercentage}%` }}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="ml-auto flex w-full flex-col gap-3 lg:w-auto lg:min-w-[210px] lg:items-end">
                            <span className="text-[1.65rem] font-semibold text-[var(--primary)]">{session.price}</span>
                            <div className="flex w-full flex-col gap-2 sm:flex-row lg:w-auto lg:flex-col">
                              <Button href="/dashboard/live-sessions" variant="ghost" size="sm" className="w-full text-[var(--primary)] lg:w-auto">
                                Ajouter au calendrier
                              </Button>
                              <Button href="/dashboard/live-sessions" size="sm" className="w-full lg:w-auto">
                                {session.primaryAction}
                              </Button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </Card>
              </section>

              <div className="grid gap-4 2xl:grid-cols-[0.95fr_1.05fr]">
                <section className="space-y-4">
                  <SectionHeader title="Activite recente" />
                  <Card className={`${largeCardClass} p-5`}>
                    <div className="space-y-4">
                      {dashboardActivity.map((item, index) => (
                        <div key={item.title} className="flex gap-4">
                          <div className="flex w-6 flex-col items-center">
                            <div className="h-3 w-3 rounded-full bg-[var(--primary)] shadow-[0_0_0_6px_rgba(138,43,226,0.08)]" />
                            {index !== dashboardActivity.length - 1 ? (
                              <div className="mt-2 min-h-[48px] w-px bg-[linear-gradient(180deg,rgba(138,43,226,0.24),rgba(64,224,208,0.18))]" />
                            ) : null}
                          </div>
                          <div className="pb-2">
                            <p className="text-[1rem] font-semibold text-slate-900">{item.title}</p>
                            <p className="mt-1 text-sm leading-6 text-slate-500">{item.detail}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>
                </section>

                <section className="space-y-4">
                  <SectionHeader title="Objectifs bien-etre" />
                  <Card className={`${largeCardClass} p-5`}>
                    <div className="space-y-4">
                      {dashboardGoals.map((goal) => (
                        <div key={goal.label} className={`${smallCardClass} p-4`}>
                          <div className="flex items-center justify-between gap-3">
                            <p className="font-semibold text-slate-900">{goal.label}</p>
                            <span className="text-sm font-semibold text-[var(--primary)]">{goal.progress}%</span>
                          </div>
                          <div className="mt-3 h-2.5 rounded-full bg-[rgba(138,43,226,0.08)]">
                            <div
                              className="h-full rounded-full bg-[linear-gradient(90deg,var(--brand-violet),var(--brand-turquoise))]"
                              style={{ width: `${goal.progress}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>
                </section>
              </div>
            </div>

            <div className="space-y-4">
              <Card className={`service-card-aura relative overflow-hidden p-5 ${largeCardClass} ${softGlowClass}`}>
                <div className="sacred-geometry absolute -right-8 -top-8 h-20 w-20 rounded-full opacity-10" />
                <div className="relative z-10">
                  <div className="mb-4 flex items-center gap-3">
                    <CalendarIcon className="h-5 w-5 text-[var(--primary)]" />
                    <h3 className="text-[1.45rem] font-semibold tracking-tight text-slate-950">Prochaine reservation</h3>
                  </div>
                  <div className="flex flex-col gap-4 sm:flex-row">
                    <ReservationPreview />
                    <div className="min-w-0 flex-1">
                      <p className="text-[1.3rem] font-semibold text-slate-950">{nextReservation.title}</p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        <span className="rounded-full bg-[rgba(64,224,208,0.16)] px-3 py-1 text-xs font-semibold text-[#0f8d91]">
                          {nextReservation.status}
                        </span>
                        <span className="rounded-full bg-[rgba(138,43,226,0.12)] px-3 py-1 text-xs font-semibold text-[var(--primary)]">
                          {nextReservation.type}
                        </span>
                      </div>
                      <div className="mt-4 space-y-3 text-sm leading-6 text-slate-500">
                        <p className="flex items-center gap-2">
                          <ClockIcon className="h-4 w-4" />
                          {nextReservation.countdown}
                        </p>
                        <p className="flex items-center gap-2">
                          <CalendarIcon className="h-4 w-4" />
                          {nextReservation.date}
                        </p>
                        <p className="flex items-center gap-2">
                          <MapPinIcon className="h-4 w-4" />
                          {nextReservation.location}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className={`${smallCardClass} mt-5 p-4`}>
                    <p className="text-sm text-slate-500">Preparation</p>
                    <p className="mt-1 font-medium text-slate-900">{nextReservation.preparation}</p>
                  </div>
                  <Button href="/dashboard/reservations" variant="soft" className="mt-4 w-full" size="sm">
                    Voir details
                  </Button>
                </div>
              </Card>

              <Card className={`service-card-aura relative overflow-hidden p-5 ${largeCardClass} ${softGlowClass}`}>
                <div className="sacred-geometry absolute -right-8 -top-8 h-20 w-20 rounded-full opacity-10" />
                <div className="relative z-10">
                  <div className="mb-4 flex items-center gap-3">
                    <GiftIcon className="h-5 w-5 text-[var(--primary)]" />
                    <h3 className="text-[1.45rem] font-semibold tracking-tight text-slate-950">Mes achats recents</h3>
                  </div>
                  <div className="space-y-3.5">
                    {recentPurchases.map((item) => {
                      const Icon = purchaseIcons[item.icon];

                      return (
                        <div
                          key={item.title}
                          className={`${smallCardClass} ${premiumHoverClass} p-4`}
                        >
                          <div className="flex items-start gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[rgba(138,43,226,0.1)] text-[var(--primary)]">
                              <Icon className="h-5 w-5" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-start justify-between gap-3">
                                <div>
                                  <p className="font-semibold text-slate-900">{item.title}</p>
                                  <p className="mt-1 text-sm text-slate-500">{item.category}</p>
                                </div>
                                <span className="text-sm font-semibold text-slate-700">{item.price}</span>
                              </div>
                              <div className="mt-4 flex items-center justify-between gap-3">
                                <span className="rounded-full bg-[var(--success-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--success)]">
                                  {item.status}
                                </span>
                                <span className="text-xs text-slate-500">{item.progress}%</span>
                              </div>
                              <div className="mt-2 h-2 rounded-full bg-[rgba(138,43,226,0.08)]">
                                <div
                                  className="h-full rounded-full bg-[linear-gradient(90deg,var(--brand-violet),var(--brand-turquoise))]"
                                  style={{ width: `${item.progress}%` }}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <Button href="/dashboard/purchases" variant="ghost" className="mt-4 w-full text-[var(--primary)]" size="sm">
                    Voir tous mes achats
                  </Button>
                </div>
              </Card>

              <Card className={`service-card-aura relative overflow-hidden p-5 ${largeCardClass} ${premiumHoverClass} ${softGlowClass}`}>
                <div className="absolute inset-0 bg-[linear-gradient(145deg,rgba(138,43,226,0.08),rgba(64,224,208,0.07),transparent_65%)]" />
                <div className="relative z-10">
                  <div className="mb-4 flex items-center gap-3">
                    <SparkleIcon className="h-5 w-5 text-[var(--primary)]" />
                    <h3 className="text-[1.45rem] font-semibold tracking-tight text-slate-950">Recommande pour vous</h3>
                  </div>
                  <div className={`${smallCardClass} p-4`}>
                    <div className="flex flex-col gap-4 sm:flex-row">
                      <ContentPreview />
                      <div className="flex-1">
                        <span className="rounded-full bg-[rgba(64,224,208,0.14)] px-3 py-1 text-xs font-semibold text-[#0f8d91]">
                          {recommendedContent.category}
                        </span>
                        <p className="mt-3 text-[1.3rem] font-semibold text-slate-950">{recommendedContent.title}</p>
                        <p className="mt-1 text-sm text-slate-500">{recommendedContent.subtitle}</p>
                        <p className="mt-3 text-sm leading-6 text-slate-500">{recommendedContent.reason}</p>
                        <p className="mt-4 text-[1.7rem] font-semibold text-[var(--primary-dark)]">
                          {recommendedContent.price}
                        </p>
                        <Button href="/dashboard/digital-products" variant="outline" className="mt-4" size="sm">
                          Decouvrir
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className={`${largeCardClass} p-4`}>
                <div className="flex items-center gap-3 rounded-[24px] bg-[linear-gradient(135deg,rgba(64,224,208,0.1),rgba(138,43,226,0.08),rgba(255,255,255,0.8))] p-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/85 text-[var(--primary)]">
                    <MessageCircleIcon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-slate-900">Besoin d&apos;un conseil rapide ?</p>
                    <p className="text-sm text-slate-500">Notre equipe vous repond sur WhatsApp.</p>
                  </div>
                  <Button href="/dashboard/profile" size="sm">Contacter</Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
