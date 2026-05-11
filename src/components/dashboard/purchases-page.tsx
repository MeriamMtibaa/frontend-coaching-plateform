"use client";

import { useDeferredValue, useState } from "react";

import { DashboardTopbar } from "@/components/dashboard/dashboard-topbar";
import { Sidebar } from "@/components/layout/sidebar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  GiftIcon,
  MessageCircleIcon,
  ShieldIcon,
  SparkleIcon,
} from "@/components/ui/icons";
import { cn } from "@/lib/utils";
import {
  accessAndInvoicesItems,
  getDashboardSidebarItems,
  purchaseFilters,
  purchases,
  purchasesHero,
  purchasesSidebarSummary,
} from "@/features/booking/data";

const largeCardClass =
  "rounded-[32px] border border-white/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.95),rgba(166,203,211,0.08))] shadow-[0_18px_40px_rgba(75,0,130,0.07)]";
const smallCardClass =
  "rounded-[24px] border border-white/65 bg-white/60 shadow-[0_10px_24px_rgba(75,0,130,0.045)]";
const premiumHoverClass =
  "transition-all duration-300 ease-out hover:-translate-y-1 hover:border-white/90 hover:shadow-[0_18px_38px_rgba(75,0,130,0.08)]";

const statusStyles = {
  Paye: "bg-[rgba(64,224,208,0.16)] text-[#0f8d91]",
  "En validation": "bg-[rgba(255,199,94,0.2)] text-[#986400]",
} as const;

export function PurchasesPage() {
  const sidebarItems = getDashboardSidebarItems("Mes achats");
  const [activeFilter, setActiveFilter] =
    useState<(typeof purchaseFilters)[number]>("Tous");
  const deferredFilter = useDeferredValue(activeFilter);

  const filteredPurchases = purchases.filter((purchase) => {
    switch (deferredFilter) {
      case "Payes":
        return purchase.status === "Paye";
      case "En validation":
        return purchase.status === "En validation";
      case "Digitaux":
        return purchase.type === "Produit digital" || purchase.type === "PDF";
      case "Sessions":
        return purchase.type === "Visio";
      default:
        return true;
    }
  });

  return (
    <main className="bg-dashboard-shell relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.9),transparent_28%),radial-gradient(circle_at_85%_12%,rgba(64,224,208,0.12),transparent_22%),radial-gradient(circle_at_18%_78%,rgba(138,43,226,0.1),transparent_18%),linear-gradient(180deg,#f8fbfd_0%,#f3f8fb_42%,#edf4f8_100%)] p-3 text-slate-900 sm:p-4">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[8%] top-20 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.8),transparent_70%)] blur-2xl" />
        <div className="absolute right-[10%] top-28 h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(64,224,208,0.12),transparent_72%)] blur-3xl" />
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
                    {purchasesHero.badge}
                  </span>
                  <h1 className="mt-4 text-[2.2rem] font-bold tracking-tight text-slate-950 lg:text-[2.9rem]">
                    {purchasesHero.title}
                  </h1>
                  <p className="mt-3 max-w-[42rem] text-[1rem] leading-7 text-slate-600">
                    {purchasesHero.subtitle}
                  </p>

                  <div className="mt-5 grid gap-3 sm:grid-cols-3">
                    {purchasesHero.stats.map((stat) => (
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
                  {purchaseFilters.map((filter) => (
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

              <section className="space-y-3">
                {filteredPurchases.map((purchase) => (
                  <Card
                    key={purchase.id}
                    className={`${largeCardClass} ${premiumHoverClass} flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between`}
                  >
                    <div className="min-w-0 flex items-start gap-4">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[24px] bg-[rgba(138,43,226,0.1)] text-[var(--primary)]">
                        <GiftIcon className="h-6 w-6" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={cn("rounded-full px-3 py-1 text-xs font-semibold", statusStyles[purchase.status])}>
                            {purchase.status}
                          </span>
                          <span className="rounded-full bg-white/82 px-3 py-1 text-xs font-semibold text-slate-600">
                            {purchase.type}
                          </span>
                        </div>
                        <h3 className="mt-3 text-[1.25rem] font-semibold text-slate-950">{purchase.title}</h3>
                        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-500">
                          <span>{purchase.date}</span>
                          <span>{purchase.price}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex w-full flex-wrap gap-2 sm:w-auto sm:justify-end">
                      <Button href="/dashboard/purchases" variant="soft" size="sm">
                        {purchase.primaryAction}
                      </Button>
                    </div>
                  </Card>
                ))}
              </section>

              <section className="space-y-4">
                <h2 className="text-[1.7rem] font-semibold tracking-tight text-slate-950 sm:text-[2rem]">
                  Acces & factures
                </h2>

                <div className="grid gap-4 md:grid-cols-3">
                  {accessAndInvoicesItems.map((item) => (
                    <Card key={item.title} className={`${largeCardClass} ${premiumHoverClass} p-5`}>
                      <div className="flex h-12 w-12 items-center justify-center rounded-[24px] bg-[rgba(138,43,226,0.1)] text-[var(--primary)]">
                        <SparkleIcon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-4 text-[1.1rem] font-semibold text-slate-950">{item.title}</h3>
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
                    Resume paiement
                  </h3>
                </div>

                <div className={`${smallCardClass} mt-4 p-4`}>
                  <p className="text-sm text-slate-500">Total depense</p>
                  <p className="mt-2 text-[1.8rem] font-semibold text-slate-950">
                    {purchasesSidebarSummary.totalSpent}
                  </p>
                </div>

                <div className={`${smallCardClass} mt-4 p-4`}>
                  <p className="text-sm text-slate-500">Dernier achat</p>
                  <p className="mt-2 font-semibold text-slate-900">
                    {purchasesSidebarSummary.lastPurchase}
                  </p>
                </div>

                <div className={`${smallCardClass} mt-4 p-4`}>
                  <div className="flex items-center gap-2 text-slate-500">
                    <ShieldIcon className="h-4 w-4 text-[var(--primary)]" />
                    <span className="text-sm">Mode de paiement favori</span>
                  </div>
                  <p className="mt-2 font-semibold text-slate-900">
                    {purchasesSidebarSummary.favoritePaymentMethod}
                  </p>
                </div>
              </Card>

              <Card className={`${largeCardClass} p-4`}>
                <div className="flex items-center gap-3 rounded-[24px] bg-[linear-gradient(135deg,rgba(64,224,208,0.1),rgba(138,43,226,0.08),rgba(255,255,255,0.8))] p-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[24px] bg-white/85 text-[var(--primary)]">
                    <MessageCircleIcon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-slate-900">Support paiement WhatsApp</p>
                    <p className="text-sm text-slate-500">Une aide rapide pour les validations et acces.</p>
                  </div>
                  <Button href="/dashboard/purchases" size="sm">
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
