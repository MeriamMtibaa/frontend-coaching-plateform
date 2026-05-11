"use client";

import { DashboardTopbar } from "@/components/dashboard/dashboard-topbar";
import { Sidebar } from "@/components/layout/sidebar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  BookIcon,
  CalendarIcon,
  GiftIcon,
  LotusIcon,
  PlayIcon,
  ShieldIcon,
  SparkleIcon,
} from "@/components/ui/icons";
import { cn } from "@/lib/utils";
import {
  earnPointsItems,
  getDashboardSidebarItems,
  loyaltyBenefits,
  loyaltyHero,
  loyaltyHistory,
  loyaltyMotivation,
  loyaltyRewards,
  loyaltySidebarSummary,
} from "@/features/booking/data";

const largeCardClass =
  "rounded-[32px] border border-white/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.95),rgba(166,203,211,0.08))] shadow-[0_18px_40px_rgba(75,0,130,0.07)]";
const smallCardClass =
  "rounded-[24px] border border-white/65 bg-white/60 shadow-[0_10px_24px_rgba(75,0,130,0.045)]";
const premiumHoverClass =
  "transition-all duration-300 ease-out hover:-translate-y-1 hover:border-white/90 hover:shadow-[0_18px_38px_rgba(75,0,130,0.08)]";

const rewardStyles = {
  Disponible: "bg-[rgba(64,224,208,0.16)] text-[#0f8d91]",
  Verrouille: "bg-[rgba(107,114,128,0.14)] text-slate-600",
} as const;

const rewardIcons = {
  sparkle: SparkleIcon,
  lotus: LotusIcon,
  play: PlayIcon,
  book: BookIcon,
} as const;

export function LoyaltyPage() {
  const sidebarItems = getDashboardSidebarItems("Fidelite");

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
                <div className="relative z-10">
                  <span className="inline-flex rounded-full bg-white/72 px-4 py-2 text-xs font-semibold tracking-[0.18em] text-[var(--primary-dark)] uppercase shadow-[0_10px_20px_rgba(75,0,130,0.04)]">
                    {loyaltyHero.badge}
                  </span>
                  <h1 className="mt-4 text-[2.2rem] font-bold tracking-tight text-slate-950 lg:text-[2.9rem]">
                    {loyaltyHero.title}
                  </h1>
                  <p className="mt-3 max-w-[42rem] text-[1rem] leading-7 text-slate-600">
                    {loyaltyHero.subtitle}
                  </p>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                    {loyaltyHero.stats.map((stat) => (
                      <div key={stat.label} className={`${smallCardClass} px-4 py-3 backdrop-blur-sm`}>
                        <p className="text-[1.2rem] font-semibold text-slate-950">{stat.value}</p>
                        <p className="mt-1 text-sm text-slate-500">{stat.label}</p>
                      </div>
                    ))}
                  </div>

                  <div className={`${smallCardClass} mt-5 p-4`}>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      {loyaltyHero.tiers.map((tier, index) => (
                        <div key={tier.label} className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/85 text-sm font-semibold text-[var(--primary)]">
                            {index + 1}
                          </div>
                          <div>
                            <p className="font-semibold text-slate-900">{tier.label}</p>
                            <p className="text-sm text-slate-500">{tier.threshold}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 h-3 rounded-full bg-[rgba(138,43,226,0.08)]">
                      <div
                        className="h-full rounded-full bg-[linear-gradient(90deg,var(--brand-violet),var(--brand-turquoise))]"
                        style={{ width: `${loyaltyHero.progress}%` }}
                      />
                    </div>
                  </div>
                </div>
              </Card>

              <Card className={`${largeCardClass} overflow-hidden p-5`}>
                <div className="grid gap-5 xl:grid-cols-[0.92fr_1.08fr]">
                  <div className="space-y-4">
                    <div className="inline-flex rounded-full bg-[linear-gradient(135deg,rgba(138,43,226,0.16),rgba(64,224,208,0.14))] px-4 py-2 text-sm font-semibold text-[var(--primary)]">
                      Badge Argent
                    </div>
                    <div>
                      <p className="text-sm text-slate-500">Points actuels</p>
                      <p className="mt-2 text-[2.3rem] font-semibold tracking-tight text-slate-950">250 pts</p>
                    </div>
                    <div className={`${smallCardClass} p-4`}>
                      <p className="text-sm text-slate-500">Prochain niveau</p>
                      <p className="mt-2 font-semibold text-slate-900">50 points necessaires pour passer Or</p>
                    </div>
                  </div>

                  <div className={`${smallCardClass} p-4`}>
                    <p className="text-sm text-slate-500">Avantages debloques</p>
                    <div className="mt-4 space-y-3">
                      {loyaltyBenefits.map((benefit) => (
                        <div key={benefit} className="flex items-center gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[rgba(64,224,208,0.14)] text-[#0f8d91]">
                            <SparkleIcon className="h-4 w-4" />
                          </div>
                          <p className="font-medium text-slate-800">{benefit}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>

              <section className="space-y-4">
                <h2 className="text-[1.7rem] font-semibold tracking-tight text-slate-950 sm:text-[2rem]">
                  Comment gagner des points
                </h2>

                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {earnPointsItems.map((item) => (
                    <Card key={item.title} className={`${largeCardClass} ${premiumHoverClass} p-5`}>
                      <div className="flex h-12 w-12 items-center justify-center rounded-[24px] bg-[rgba(138,43,226,0.1)] text-[var(--primary)]">
                        <CalendarIcon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-4 text-[1.15rem] font-semibold text-slate-950">{item.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-slate-500">{item.description}</p>
                      <span className="mt-4 inline-flex rounded-full bg-[rgba(64,224,208,0.14)] px-3 py-1 text-xs font-semibold text-[#0f8d91]">
                        {item.points}
                      </span>
                    </Card>
                  ))}
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="text-[1.7rem] font-semibold tracking-tight text-slate-950 sm:text-[2rem]">
                  Recompenses disponibles
                </h2>

                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                  {loyaltyRewards.map((reward) => {
                    const Icon = rewardIcons[reward.visual];

                    return (
                      <Card key={reward.title} className={`${largeCardClass} ${premiumHoverClass} p-5`}>
                        <div className="flex h-12 w-12 items-center justify-center rounded-[24px] bg-[rgba(138,43,226,0.1)] text-[var(--primary)]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className={cn("mt-4 inline-flex rounded-full px-3 py-1 text-xs font-semibold", rewardStyles[reward.status])}>
                          {reward.status}
                        </span>
                        <h3 className="mt-4 text-[1.15rem] font-semibold text-slate-950">{reward.title}</h3>
                        <p className="mt-2 text-sm text-slate-500">{reward.pointsRequired}</p>
                        <Button href="/dashboard/loyalty" variant={reward.status === "Disponible" ? "soft" : "outline"} size="sm" className="mt-4 w-full">
                          Utiliser
                        </Button>
                      </Card>
                    );
                  })}
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="text-[1.7rem] font-semibold tracking-tight text-slate-950 sm:text-[2rem]">
                  Historique fidelite
                </h2>

                <Card className={`${largeCardClass} p-5`}>
                  <div className="space-y-4">
                    {loyaltyHistory.map((item, index) => (
                      <div key={item.title} className="flex gap-4">
                        <div className="flex w-6 flex-col items-center">
                          <div className="h-3 w-3 rounded-full bg-[var(--primary)] shadow-[0_0_0_6px_rgba(138,43,226,0.08)]" />
                          {index !== loyaltyHistory.length - 1 ? (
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
            </div>

            <div className="space-y-4 xl:sticky xl:top-4 xl:self-start">
              <Card className={`${largeCardClass} p-5`}>
                <div className="flex items-center gap-3">
                  <ShieldIcon className="h-5 w-5 text-[var(--primary)]" />
                  <h3 className="text-[1.45rem] font-semibold tracking-tight text-slate-950">
                    Resume fidelite
                  </h3>
                </div>

                <div className={`${smallCardClass} mt-4 p-4`}>
                  <p className="text-sm text-slate-500">Niveau actuel</p>
                  <p className="mt-2 text-[1.6rem] font-semibold text-slate-950">
                    {loyaltySidebarSummary.currentLevel}
                  </p>
                </div>

                <div className={`${smallCardClass} mt-4 p-4`}>
                  <p className="text-sm text-slate-500">Prochaine recompense</p>
                  <p className="mt-2 font-semibold text-slate-900">
                    {loyaltySidebarSummary.nextReward}
                  </p>
                </div>

                <div className={`${smallCardClass} mt-4 p-4`}>
                  <p className="text-sm text-slate-500">Conseil</p>
                  <p className="mt-2 font-semibold text-slate-900">
                    {loyaltySidebarSummary.advice}
                  </p>
                </div>

                <Button href="/booking" size="sm" className="mt-4 w-full">
                  Reserver une seance
                </Button>
              </Card>

              <Card className={`${largeCardClass} p-5`}>
                <div className="flex items-center gap-3">
                  <GiftIcon className="h-5 w-5 text-[var(--primary)]" />
                  <h3 className="text-[1.45rem] font-semibold tracking-tight text-slate-950">
                    Motivation
                  </h3>
                </div>

                <div className={`${smallCardClass} mt-4 p-4`}>
                  <p className="text-sm leading-7 text-slate-600">&ldquo;{loyaltyMotivation.quote}&rdquo;</p>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
                  <div className={`${smallCardClass} p-4`}>
                    <p className="text-sm text-slate-500">Streak bien-etre</p>
                    <p className="mt-2 text-[1.5rem] font-semibold text-slate-950">{loyaltyMotivation.streak}</p>
                  </div>
                  <div className={`${smallCardClass} p-4`}>
                    <p className="text-sm text-slate-500">Progression personnelle</p>
                    <p className="mt-2 font-semibold text-slate-900">{loyaltyMotivation.progress}</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
