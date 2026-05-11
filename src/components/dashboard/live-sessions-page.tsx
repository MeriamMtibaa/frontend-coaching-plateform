"use client";

import { useDeferredValue, useState } from "react";

import { DashboardTopbar } from "@/components/dashboard/dashboard-topbar";
import { Sidebar } from "@/components/layout/sidebar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  CalendarIcon,
  CheckShieldIcon,
  ClockIcon,
  MessageCircleIcon,
  PlayIcon,
  ShieldIcon,
  SparkleIcon,
} from "@/components/ui/icons";
import { cn } from "@/lib/utils";
import {
  getDashboardSidebarItems,
  liveAccessSecurity,
  liveSessionFilters,
  liveSessionsCatalog,
  liveSessionsHero,
  liveSessionsSidebarSummary,
  myLiveAccess,
} from "@/features/booking/data";

const largeCardClass =
  "rounded-[32px] border border-white/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.95),rgba(166,203,211,0.08))] shadow-[0_18px_40px_rgba(75,0,130,0.07)]";
const smallCardClass =
  "rounded-[24px] border border-white/65 bg-white/60 shadow-[0_10px_24px_rgba(75,0,130,0.045)]";
const premiumHoverClass =
  "transition-all duration-300 ease-out hover:-translate-y-1 hover:border-white/90 hover:shadow-[0_18px_38px_rgba(75,0,130,0.08)]";

const statusStyles = {
  Disponible: "bg-[rgba(64,224,208,0.16)] text-[#0f8d91]",
  Reservee: "bg-[rgba(138,43,226,0.12)] text-[var(--primary)]",
  "Live maintenant": "bg-[linear-gradient(135deg,var(--brand-violet),var(--brand-turquoise))] text-white",
  Terminee: "bg-[rgba(107,114,128,0.14)] text-slate-600",
} as const;

function SessionAvatar({ tone }: { tone: "female" | "male" }) {
  const background =
    tone === "female"
      ? "bg-[linear-gradient(135deg,#A6CBD3,#ffffff)]"
      : "bg-[linear-gradient(135deg,#8A2BE2,#A6CBD3)]";

  return (
    <div className={`relative h-20 w-20 overflow-hidden rounded-[24px] ${background}`}>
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

export function LiveSessionsPage() {
  const sidebarItems = getDashboardSidebarItems("Sessions en direct");
  const [activeFilter, setActiveFilter] =
    useState<(typeof liveSessionFilters)[number]>("Toutes");
  const deferredFilter = useDeferredValue(activeFilter);

  const filteredSessions = liveSessionsCatalog.filter((session) => {
    switch (deferredFilter) {
      case "Aujourd'hui":
        return session.period === "Aujourd'hui";
      case "Cette semaine":
        return session.period === "Cette semaine" || session.period === "Aujourd'hui";
      case "Reservees":
        return session.status === "Reservee";
      case "Disponibles":
        return session.status === "Disponible" || session.status === "Live maintenant";
      case "Terminees":
        return session.status === "Terminee";
      default:
        return true;
    }
  });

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

          <div className="grid gap-4 xl:grid-cols-[1.5fr_0.62fr]">
            <div className="space-y-4">
              <Card className={`dashboard-banner relative overflow-hidden p-5 lg:p-6 ${largeCardClass}`}>
                <div className="absolute -left-10 top-1/2 h-32 w-32 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(138,43,226,0.08),transparent_72%)] blur-2xl" />
                <div className="absolute right-16 top-10 h-28 w-28 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.72),rgba(64,224,208,0.08),transparent_70%)] blur-2xl" />
                <div className="absolute left-8 top-20 h-px w-32 bg-[linear-gradient(90deg,rgba(138,43,226,0.12),rgba(255,255,255,0.7),transparent)]" />
                <div className="relative z-10">
                  <span className="inline-flex rounded-full bg-white/72 px-4 py-2 text-xs font-semibold tracking-[0.18em] text-[var(--primary-dark)] uppercase shadow-[0_10px_20px_rgba(75,0,130,0.04)]">
                    {liveSessionsHero.badge}
                  </span>
                  <h1 className="mt-4 text-[2.2rem] font-bold tracking-tight text-slate-950 lg:text-[2.9rem]">
                    {liveSessionsHero.title}
                  </h1>
                  <p className="mt-3 max-w-[42rem] text-[1rem] leading-7 text-slate-600">
                    {liveSessionsHero.subtitle}
                  </p>

                  <div className="mt-5 grid gap-3 sm:grid-cols-3">
                    {liveSessionsHero.stats.map((stat) => (
                      <div key={stat.label} className={`${smallCardClass} px-4 py-3 backdrop-blur-sm`}>
                        <p className="text-[1.2rem] font-semibold text-slate-950">{stat.value}</p>
                        <p className="mt-1 text-sm text-slate-500">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>

              <Card className={`${largeCardClass} p-5`}>
                <div className="flex flex-wrap gap-2">
                  {liveSessionFilters.map((filter) => (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => setActiveFilter(filter)}
                      className={cn(
                        "rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-300",
                        activeFilter === filter
                          ? "border-white/90 bg-[linear-gradient(135deg,var(--brand-violet),var(--brand-turquoise))] text-white shadow-[0_14px_28px_rgba(75,0,130,0.12)]"
                          : "border-white/70 bg-white/68 text-slate-600 hover:-translate-y-0.5 hover:border-white/90 hover:text-[var(--primary)]",
                      )}
                    >
                      {filter}
                    </button>
                  ))}
                </div>
              </Card>

              <section className="space-y-4">
                {filteredSessions.map((session) => {
                  const fillPercentage = (session.filled / session.capacity) * 100;
                  const statusClass = statusStyles[session.status];

                  return (
                    <Card
                      key={session.id}
                      className={`${largeCardClass} ${premiumHoverClass} relative overflow-hidden p-5`}
                    >
                      <div className="absolute right-4 top-4 h-20 w-20 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.45),transparent_70%)] blur-xl" />
                      <div className="grid gap-5 xl:grid-cols-[1.12fr_0.88fr]">
                        <div className="flex flex-col gap-4 sm:flex-row">
                          <SessionAvatar tone={session.imageTone} />
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className={cn("rounded-full px-3 py-1 text-xs font-semibold", statusClass)}>
                                {session.status}
                              </span>
                              <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-slate-600">
                                Live coaching
                              </span>
                            </div>

                            <h3 className="mt-3 text-[1.45rem] font-semibold tracking-tight text-slate-950">
                              {session.title}
                            </h3>
                            <p className="mt-1 text-sm font-medium text-slate-600">Avec {session.coach}</p>

                            <div className="mt-4 grid gap-2 text-sm leading-6 text-slate-500 sm:grid-cols-2">
                              <p className="flex items-center gap-2">
                                <CalendarIcon className="h-4 w-4" />
                                {session.date}
                              </p>
                              <p className="flex items-center gap-2">
                                <ClockIcon className="h-4 w-4" />
                                {session.time}
                              </p>
                              <p className="flex items-center gap-2">
                                <PlayIcon className="h-4 w-4" />
                                {session.duration}
                              </p>
                              <p className="text-sm">{session.seatsLeft} places restantes</p>
                            </div>

                            <div className={`${smallCardClass} mt-4 p-4`}>
                              <div className="mb-2 flex items-center justify-between text-sm text-slate-500">
                                <span>{session.filled}/{session.capacity} places reservees</span>
                                <span>{session.seatsLeft} restantes</span>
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

                        <div className="flex flex-col justify-between gap-4">
                          <div className={`${smallCardClass} p-4`}>
                            <p className="text-sm text-slate-500">Tarif</p>
                            <p className="mt-2 text-[1.8rem] font-semibold text-[var(--primary)]">
                              {session.price}
                            </p>
                            <p className="mt-2 text-sm leading-6 text-slate-500">
                              Acces prive envoye via WhatsApp avant l&apos;ouverture du live.
                            </p>
                          </div>

                          <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-1">
                            <Button
                              href={session.status === "Terminee" ? "/dashboard/reservations" : "/dashboard/live-sessions"}
                              size="sm"
                              className="w-full"
                            >
                              {session.primaryAction}
                            </Button>
                            <Button href="/dashboard/live-sessions" variant="ghost" size="sm" className="w-full text-[var(--primary)]">
                              Ajouter au calendrier
                            </Button>
                          </div>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </section>

              <section className="space-y-4">
                <h2 className="text-[1.7rem] font-semibold tracking-tight text-slate-950 sm:text-[2rem]">
                  Mes acces live
                </h2>

                <Card className={`${largeCardClass} p-5`}>
                  <div className="space-y-3">
                    {myLiveAccess.map((item) => (
                      <div
                        key={item.title}
                        className={`${smallCardClass} ${premiumHoverClass} flex flex-col gap-4 p-4`}
                      >
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                          <div>
                            <p className="font-semibold text-slate-900">{item.title}</p>
                            <p className="mt-1 text-sm text-slate-500">Lien securise : {item.accessUrl}</p>
                          </div>
                          <span className="rounded-full bg-[rgba(64,224,208,0.14)] px-3 py-1 text-xs font-semibold text-[#0f8d91]">
                            {item.accessStatus}
                          </span>
                        </div>
                        <div className="grid gap-2 text-sm text-slate-500 sm:grid-cols-2">
                          <p>{item.whatsappReminder}</p>
                          <p>{item.opensAt}</p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <Button href="/dashboard/live-sessions" variant="soft" size="sm">
                            Ouvrir mon acces
                          </Button>
                          <Button href="/dashboard/live-sessions" variant="outline" size="sm">
                            Contacter le support
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </section>

              <section className="space-y-4">
                <h2 className="text-[1.7rem] font-semibold tracking-tight text-slate-950 sm:text-[2rem]">
                  Securite d&apos;acces
                </h2>

                <div className="grid gap-4 md:grid-cols-2">
                  {liveAccessSecurity.map((item) => (
                    <Card key={item.title} className={`${largeCardClass} ${premiumHoverClass} p-5`}>
                      <div className="flex h-12 w-12 items-center justify-center rounded-[24px] bg-[rgba(138,43,226,0.1)] text-[var(--primary)]">
                        <CheckShieldIcon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-4 text-[1.25rem] font-semibold text-slate-950">{item.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-slate-500">{item.description}</p>
                    </Card>
                  ))}
                </div>
              </section>
            </div>

            <div className="space-y-4 xl:sticky xl:top-4 xl:self-start">
              <Card className={`${largeCardClass} p-5`}>
                <div className="flex items-center gap-3">
                  <SparkleIcon className="h-5 w-5 text-[var(--primary)]" />
                  <h3 className="text-[1.45rem] font-semibold tracking-tight text-slate-950">
                    Prochaine session
                  </h3>
                </div>

                <div className={`${smallCardClass} mt-4 p-4`}>
                  <p className="font-semibold text-slate-900">{liveSessionsSidebarSummary.nextSession.title}</p>
                  <p className="mt-2 text-sm text-slate-500">{liveSessionsSidebarSummary.nextSession.date}</p>
                  <p className="mt-1 text-sm text-slate-500">Avec {liveSessionsSidebarSummary.nextSession.coach}</p>
                </div>

                <div className={`${smallCardClass} mt-4 p-4`}>
                  <p className="text-sm text-slate-500">Checklist avant live</p>
                  <div className="mt-3 space-y-3">
                    {liveSessionsSidebarSummary.checklist.map((item) => (
                      <div key={item} className="flex items-start gap-3">
                        <div className="mt-1 h-2.5 w-2.5 rounded-full bg-[var(--primary)]" />
                        <p className="text-sm leading-6 text-slate-600">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={`${smallCardClass} mt-4 p-4`}>
                  <div className="flex items-center gap-2 text-slate-500">
                    <ShieldIcon className="h-4 w-4 text-[var(--primary)]" />
                    <span className="text-sm">Rappel</span>
                  </div>
                  <p className="mt-2 font-semibold text-slate-900">{liveSessionsSidebarSummary.reminder}</p>
                </div>
              </Card>

              <Card className={`${largeCardClass} p-4`}>
                <div className="flex items-center gap-3 rounded-[24px] bg-[linear-gradient(135deg,rgba(64,224,208,0.1),rgba(138,43,226,0.08),rgba(255,255,255,0.8))] p-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[24px] bg-white/85 text-[var(--primary)]">
                    <MessageCircleIcon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-slate-900">Support WhatsApp</p>
                    <p className="text-sm text-slate-500">Une aide rapide avant et pendant vos lives.</p>
                  </div>
                  <Button href="/dashboard/live-sessions" size="sm">
                    Contacter
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
