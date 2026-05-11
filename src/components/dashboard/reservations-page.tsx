"use client";

import Link from "next/link";
import { useDeferredValue, useState } from "react";

import { DashboardTopbar } from "@/components/dashboard/dashboard-topbar";
import { Sidebar } from "@/components/layout/sidebar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  CalendarIcon,
  ClockIcon,
  GiftIcon,
  MapPinIcon,
  MessageCircleIcon,
  SearchIcon,
  ShieldIcon,
  SparkleIcon,
  UsersIcon,
} from "@/components/ui/icons";
import { cn } from "@/lib/utils";
import {
  getDashboardSidebarItems,
  reservationStatusFilters,
  reservationTypeFilters,
  reservations,
  reservationsHero,
  reservationsHistory,
  reservationsSummary,
} from "@/features/booking/data";

const largeCardClass =
  "rounded-[32px] border border-white/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.95),rgba(166,203,211,0.08))] shadow-[0_18px_40px_rgba(75,0,130,0.07)]";
const smallCardClass =
  "rounded-[24px] border border-white/65 bg-white/60 shadow-[0_10px_24px_rgba(75,0,130,0.045)]";
const premiumHoverClass =
  "transition-all duration-300 ease-out hover:-translate-y-1 hover:border-white/90 hover:shadow-[0_18px_38px_rgba(75,0,130,0.08)]";
const reservationTimelineSteps = [
  "Reservation creee",
  "Paiement confirme",
  "Rappel WhatsApp envoye",
  "Seance terminee",
] as const;

const statusStyles = {
  Confirmee: "bg-[rgba(64,224,208,0.16)] text-[#0f8d91]",
  "En attente": "bg-[rgba(255,199,94,0.2)] text-[#986400]",
  Terminee: "bg-[rgba(138,43,226,0.12)] text-[var(--primary)]",
  Annulee: "bg-[rgba(255,111,145,0.16)] text-[#b44463]",
} as const;

function ReservationAvatar({ tone }: { tone: "female" | "male" }) {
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

function EmptyReservationsState() {
  return (
    <Card className={`${largeCardClass} p-8 text-center`}>
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[rgba(138,43,226,0.1)] text-[var(--primary)]">
        <CalendarIcon className="h-6 w-6" />
      </div>
      <h3 className="mt-4 text-[1.4rem] font-semibold text-slate-950">Aucune reservation pour ce filtre</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-slate-500">
        Ajustez votre recherche ou explorez les prochaines experiences wellness pour planifier une nouvelle seance.
      </p>
      <div className="mt-5 flex justify-center">
        <Button href="/booking" size="sm">Reserver une nouvelle seance</Button>
      </div>
    </Card>
  );
}

export function ReservationsPage() {
  const sidebarItems = getDashboardSidebarItems("Mes reservations");
  const [statusFilter, setStatusFilter] =
    useState<(typeof reservationStatusFilters)[number]>("Toutes");
  const [typeFilter, setTypeFilter] =
    useState<(typeof reservationTypeFilters)[number]>("Tous les types");
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);

  const normalizedQuery = deferredQuery.trim().toLowerCase();
  const filteredReservations = reservations.filter((reservation) => {
    const matchesStatus =
      statusFilter === "Toutes" || reservation.status === statusFilter;
    const matchesType =
      typeFilter === "Tous les types" || reservation.type === typeFilter;
    const matchesQuery =
      normalizedQuery.length === 0 ||
      [
        reservation.title,
        reservation.coach,
        reservation.location,
        reservation.type,
        reservation.status,
      ]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery);

    return matchesStatus && matchesType && matchesQuery;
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
                    {reservationsHero.badge}
                  </span>
                  <h1 className="mt-4 text-[2.2rem] font-bold tracking-tight text-slate-950 lg:text-[2.9rem]">
                    {reservationsHero.title}
                  </h1>
                  <p className="mt-3 max-w-[42rem] text-[1rem] leading-7 text-slate-600">
                    {reservationsHero.subtitle}
                  </p>

                  <div className="mt-5 grid gap-3 sm:grid-cols-3">
                    {reservationsHero.stats.map((stat) => (
                      <div key={stat.label} className={`${smallCardClass} px-4 py-3 backdrop-blur-sm`}>
                        <p className="text-[1.2rem] font-semibold text-slate-950">{stat.value}</p>
                        <p className="mt-1 text-sm text-slate-500">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>

              <Card className={`${largeCardClass} p-5`}>
                <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap gap-2">
                    {reservationStatusFilters.map((filter) => (
                      <button
                        key={filter}
                        type="button"
                        onClick={() => setStatusFilter(filter)}
                        className={cn(
                          "rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-300",
                          statusFilter === filter
                            ? "border-white/90 bg-[linear-gradient(135deg,var(--brand-violet),var(--brand-turquoise))] text-white shadow-[0_14px_28px_rgba(75,0,130,0.12)]"
                            : "border-white/70 bg-white/68 text-slate-600 hover:-translate-y-0.5 hover:border-white/90 hover:text-[var(--primary)]",
                        )}
                      >
                        {filter}
                      </button>
                    ))}
                  </div>

                  <div className="grid gap-3 lg:grid-cols-[1fr_240px]">
                    <label className={`${smallCardClass} flex items-center gap-3 px-4 py-3`}>
                      <SearchIcon className="h-4 w-4 text-slate-500" />
                      <input
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder="Rechercher une seance, un coach, un lieu..."
                        className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
                      />
                    </label>

                    <label className={`${smallCardClass} flex items-center px-4 py-3`}>
                      <select
                        value={typeFilter}
                        onChange={(event) =>
                          setTypeFilter(event.target.value as (typeof reservationTypeFilters)[number])
                        }
                        className="w-full bg-transparent text-sm font-medium text-slate-700 outline-none"
                      >
                        {reservationTypeFilters.map((filter) => (
                          <option key={filter} value={filter}>
                            {filter}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                </div>
              </Card>

              <section className="space-y-4">
                {filteredReservations.length === 0 ? (
                  <EmptyReservationsState />
                ) : (
                  filteredReservations.map((reservation) => {
                    const statusClass = statusStyles[reservation.status];

                    return (
                      <Card
                        key={reservation.id}
                        className={`${largeCardClass} ${premiumHoverClass} relative overflow-hidden p-5`}
                      >
                        <div className="absolute right-4 top-4 h-20 w-20 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.45),transparent_70%)] blur-xl" />
                        <div className="grid gap-5 xl:grid-cols-[1.15fr_0.85fr]">
                          <div className="min-w-0">
                            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                              <ReservationAvatar tone={reservation.imageTone} />
                              <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className={cn("rounded-full px-3 py-1 text-xs font-semibold", statusClass)}>
                                    {reservation.status}
                                  </span>
                                  <span className="rounded-full bg-[rgba(138,43,226,0.1)] px-3 py-1 text-xs font-semibold text-[var(--primary)]">
                                    {reservation.type}
                                  </span>
                                  <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-slate-600">
                                    {reservation.channel}
                                  </span>
                                </div>

                                <h3 className="mt-3 text-[1.45rem] font-semibold tracking-tight text-slate-950">
                                  {reservation.title}
                                </h3>
                                <p className="mt-1 text-sm font-medium text-slate-600">
                                  Avec {reservation.coach}
                                </p>

                                <div className="mt-4 grid gap-2 text-sm leading-6 text-slate-500 sm:grid-cols-2">
                                  <p className="flex items-center gap-2">
                                    <CalendarIcon className="h-4 w-4" />
                                    {reservation.date}
                                  </p>
                                  <p className="flex items-center gap-2">
                                    <ClockIcon className="h-4 w-4" />
                                    {reservation.time}
                                  </p>
                                  <p className="flex items-center gap-2 sm:col-span-2">
                                    <MapPinIcon className="h-4 w-4" />
                                    {reservation.location}
                                  </p>
                                </div>

                                <div className={`${smallCardClass} mt-4 p-4`}>
                                  <p className="text-sm text-slate-500">Suivi de reservation</p>
                                  <div className="mt-3 flex flex-wrap gap-0">
                                    {reservationTimelineSteps.map(
                                      (step, index, allSteps) => {
                                        const completedSteps = reservation.timeline as readonly string[];
                                        const isDone = completedSteps.includes(step);
                                        const isLast = index === allSteps.length - 1;

                                        return (
                                          <div key={step} className="flex min-w-[160px] flex-1 items-center">
                                            <div className="flex items-center gap-3">
                                              <div
                                                className={cn(
                                                  "h-3 w-3 rounded-full",
                                                  isDone
                                                    ? "bg-[var(--primary)] shadow-[0_0_0_6px_rgba(138,43,226,0.08)]"
                                                    : "bg-white ring-1 ring-[rgba(138,43,226,0.2)]",
                                                )}
                                              />
                                              <span
                                                className={cn(
                                                  "text-xs font-medium",
                                                  isDone ? "text-slate-800" : "text-slate-400",
                                                )}
                                              >
                                                {step}
                                              </span>
                                            </div>
                                            {!isLast ? (
                                              <div className="mx-3 hidden h-px flex-1 bg-[linear-gradient(90deg,rgba(138,43,226,0.18),rgba(64,224,208,0.12))] md:block" />
                                            ) : null}
                                          </div>
                                        );
                                      },
                                    )}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-col justify-between gap-4">
                            <div className={`${smallCardClass} p-4`}>
                              <p className="text-sm text-slate-500">Montant</p>
                              <p className="mt-2 text-[1.8rem] font-semibold text-[var(--primary)]">
                                {reservation.price}
                              </p>
                              <p className="mt-2 text-sm leading-6 text-slate-500">
                                {reservation.nextStep}
                              </p>
                            </div>

                            <div className="grid gap-2 sm:grid-cols-3 xl:grid-cols-1">
                              <Button href="/dashboard/reservations" variant="soft" size="sm" className="w-full">
                                Voir details
                              </Button>
                              <Button href="/booking" variant="outline" size="sm" className="w-full">
                                Reprogrammer
                              </Button>
                              <Button href="/dashboard/profile" variant="ghost" size="sm" className="w-full text-[var(--primary)]">
                                Contacter
                              </Button>
                            </div>
                          </div>
                        </div>
                      </Card>
                    );
                  })
                )}
              </section>

              <section className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-[1.7rem] font-semibold tracking-tight text-slate-950 sm:text-[2rem]">
                    Historique
                  </h2>
                  <Link href="/dashboard/reservations" className="text-sm font-semibold text-[var(--primary)]">
                    Voir tout
                  </Link>
                </div>

                <Card className={`${largeCardClass} p-5`}>
                  <div className="space-y-3">
                    {reservationsHistory.map((item) => (
                      <div
                        key={item.title}
                        className={`${smallCardClass} ${premiumHoverClass} flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between`}
                      >
                        <div>
                          <p className="font-semibold text-slate-900">{item.title}</p>
                          <p className="mt-1 text-sm text-slate-500">
                            {item.meta} • {item.date}
                          </p>
                        </div>
                        <span className="rounded-full bg-[rgba(64,224,208,0.14)] px-3 py-1 text-xs font-semibold text-[#0f8d91]">
                          {item.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </Card>
              </section>
            </div>

            <div className="space-y-4 xl:sticky xl:top-4 xl:self-start">
              <Card className={`${largeCardClass} p-5`}>
                <div className="flex items-center gap-3">
                  <SparkleIcon className="h-5 w-5 text-[var(--primary)]" />
                  <h3 className="text-[1.45rem] font-semibold tracking-tight text-slate-950">
                    Resume wellness
                  </h3>
                </div>

                <div className="mt-4 space-y-3">
                  <div className={`${smallCardClass} p-4`}>
                    <p className="text-sm text-slate-500">Prochaines seances</p>
                    <div className="mt-3 space-y-3">
                      {reservationsSummary.upcoming.map((item) => (
                        <div key={item.title} className="flex items-start justify-between gap-3">
                          <div>
                            <p className="font-medium text-slate-900">{item.title}</p>
                            <p className="mt-1 text-sm text-slate-500">{item.date}</p>
                          </div>
                          <CalendarIcon className="mt-1 h-4 w-4 text-[var(--primary)]" />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
                    <div className={`${smallCardClass} p-4`}>
                      <div className="flex items-center gap-2 text-slate-500">
                        <GiftIcon className="h-4 w-4 text-[var(--primary)]" />
                        <span className="text-sm">Total depense</span>
                      </div>
                      <p className="mt-2 text-[1.7rem] font-semibold text-slate-950">
                        {reservationsSummary.totalSpent}
                      </p>
                    </div>
                    <div className={`${smallCardClass} p-4`}>
                      <div className="flex items-center gap-2 text-slate-500">
                        <ClockIcon className="h-4 w-4 text-[var(--primary)]" />
                        <span className="text-sm">Temps bien-etre</span>
                      </div>
                      <p className="mt-2 text-[1.7rem] font-semibold text-slate-950">
                        {reservationsSummary.wellnessTime}
                      </p>
                    </div>
                    <div className={`${smallCardClass} p-4`}>
                      <div className="flex items-center gap-2 text-slate-500">
                        <UsersIcon className="h-4 w-4 text-[var(--primary)]" />
                        <span className="text-sm">Coach favori</span>
                      </div>
                      <p className="mt-2 text-[1.25rem] font-semibold text-slate-950">
                        {reservationsSummary.favoriteCoach}
                      </p>
                    </div>
                    <div className={`${smallCardClass} p-4`}>
                      <div className="flex items-center gap-2 text-slate-500">
                        <ShieldIcon className="h-4 w-4 text-[var(--primary)]" />
                        <span className="text-sm">Points fidelite</span>
                      </div>
                      <p className="mt-2 text-[1.7rem] font-semibold text-slate-950">
                        {reservationsSummary.loyaltyPoints}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className={`${largeCardClass} p-4`}>
                <div className="flex items-center gap-3 rounded-[24px] bg-[linear-gradient(135deg,rgba(64,224,208,0.1),rgba(138,43,226,0.08),rgba(255,255,255,0.8))] p-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[24px] bg-white/85 text-[var(--primary)]">
                    <MessageCircleIcon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-slate-900">Besoin d&apos;aide pour reprogrammer ?</p>
                    <p className="text-sm text-slate-500">Notre equipe vous accompagne sur WhatsApp.</p>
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
