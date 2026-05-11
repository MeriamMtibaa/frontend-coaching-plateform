"use client";

import Image from "next/image";
import Link from "next/link";
import { useDeferredValue, useState } from "react";

import { DashboardTopbar } from "@/components/dashboard/dashboard-topbar";
import { Sidebar } from "@/components/layout/sidebar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  DownloadIcon,
  GiftIcon,
  MessageCircleIcon,
  PlayIcon,
  ShieldIcon,
  SparkleIcon,
} from "@/components/ui/icons";
import { cn } from "@/lib/utils";
import {
  afterPurchaseItems,
  digitalMarketplaceProducts,
  digitalProductFilters,
  digitalProductsHero,
  digitalProductsSidebarSummary,
  getDashboardSidebarItems,
  myDigitalContents,
} from "@/features/booking/data";

const largeCardClass =
  "rounded-[32px] border border-white/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.95),rgba(166,203,211,0.08))] shadow-[0_18px_40px_rgba(75,0,130,0.07)]";
const smallCardClass =
  "rounded-[24px] border border-white/65 bg-white/60 shadow-[0_10px_24px_rgba(75,0,130,0.045)]";
const premiumHoverClass =
  "transition-all duration-300 ease-out hover:-translate-y-1 hover:border-white/90 hover:shadow-[0_18px_38px_rgba(75,0,130,0.08)]";

export function DigitalProductsPage() {
  const sidebarItems = getDashboardSidebarItems("Produits digitaux");
  const [activeFilter, setActiveFilter] =
    useState<(typeof digitalProductFilters)[number]>("Tous");
  const deferredFilter = useDeferredValue(activeFilter);

  const filteredMarketplace = digitalMarketplaceProducts.filter((product) => {
    switch (deferredFilter) {
      case "Mes contenus":
        return false;
      case "Videos":
        return product.category === "Videos";
      case "PDF":
        return product.category === "PDF";
      case "Meditations":
        return product.category === "Meditations";
      case "Bundles":
        return product.category === "Bundles" || product.category === "Bundle";
      default:
        return true;
    }
  });

  const showMyContents =
    deferredFilter === "Tous" || deferredFilter === "Mes contenus" || deferredFilter === "Videos" || deferredFilter === "PDF" || deferredFilter === "Meditations";

  const filteredMyContents = myDigitalContents.filter((content) => {
    switch (deferredFilter) {
      case "Videos":
        return content.category === "Programme";
      case "PDF":
        return content.category === "PDF";
      case "Meditations":
        return content.category === "Meditations";
      case "Bundles":
        return false;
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
                    {digitalProductsHero.badge}
                  </span>
                  <h1 className="mt-4 text-[2.2rem] font-bold tracking-tight text-slate-950 lg:text-[2.9rem]">
                    {digitalProductsHero.title}
                  </h1>
                  <p className="mt-3 max-w-[42rem] text-[1rem] leading-7 text-slate-600">
                    {digitalProductsHero.subtitle}
                  </p>

                  <div className="mt-5 grid gap-3 sm:grid-cols-3">
                    {digitalProductsHero.stats.map((stat) => (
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
                  {digitalProductFilters.map((filter) => (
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

              {showMyContents ? (
                <section className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-[1.7rem] font-semibold tracking-tight text-slate-950 sm:text-[2rem]">
                      Mes contenus
                    </h2>
                    <Link href="/dashboard/digital-products" className="text-sm font-semibold text-[var(--primary)]">
                      Voir toute la bibliotheque
                    </Link>
                  </div>

                  <div className="grid gap-4 xl:grid-cols-3">
                    {filteredMyContents.map((content) => (
                      <Card key={content.id} className={`${largeCardClass} ${premiumHoverClass} overflow-hidden p-4`}>
                        <div className="relative h-44 overflow-hidden rounded-[24px]">
                          <Image src={content.image} alt={content.title} fill className="object-cover" />
                          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(20,68,82,0.22))]" />
                          <span className="absolute left-3 top-3 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-[var(--primary)]">
                            {content.category}
                          </span>
                        </div>
                        <div className="mt-4">
                          <h3 className="text-[1.3rem] font-semibold tracking-tight text-slate-950">
                            {content.title}
                          </h3>
                          <div className="mt-3 flex items-center justify-between gap-3 text-sm text-slate-500">
                            <span>{content.accessStatus}</span>
                            <span>{content.progress}%</span>
                          </div>
                          <div className="mt-2 h-2.5 rounded-full bg-[rgba(138,43,226,0.08)]">
                            <div
                              className="h-full rounded-full bg-[linear-gradient(90deg,var(--brand-violet),var(--brand-turquoise))]"
                              style={{ width: `${content.progress}%` }}
                            />
                          </div>
                          <div className="mt-4 flex flex-wrap gap-2">
                            <Button href="/dashboard/digital-products" size="sm">
                              {content.cta}
                            </Button>
                            {"secondaryCta" in content && content.secondaryCta ? (
                              <Button href="/dashboard/digital-products" variant="outline" size="sm">
                                {content.secondaryCta}
                              </Button>
                            ) : null}
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </section>
              ) : null}

              <section className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-[1.7rem] font-semibold tracking-tight text-slate-950 sm:text-[2rem]">
                    Marketplace
                  </h2>
                  <Link href="/dashboard/digital-products" className="text-sm font-semibold text-[var(--primary)]">
                    Explorer
                  </Link>
                </div>

                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {filteredMarketplace.map((product) => (
                    <Card key={product.id} className={`${largeCardClass} ${premiumHoverClass} overflow-hidden p-4`}>
                      <div className="relative h-40 overflow-hidden rounded-[24px]">
                        <Image src={product.image} alt={product.title} fill className="object-cover" />
                        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(20,68,82,0.24))]" />
                        <span className="absolute left-3 top-3 rounded-full bg-white/82 px-3 py-1 text-xs font-semibold text-[var(--primary)]">
                          {product.category}
                        </span>
                      </div>
                      <div className="mt-4">
                        <h3 className="text-[1.25rem] font-semibold text-slate-950">{product.title}</h3>
                        <p className="mt-2 text-sm leading-7 text-slate-500">{product.description}</p>
                        <div className="mt-4 flex items-center justify-between gap-3">
                          <p className="text-[1.5rem] font-semibold text-[var(--primary)]">{product.price}</p>
                          <div className="flex flex-wrap gap-2">
                            <Button href="/dashboard/digital-products" variant="outline" size="sm">
                              Decouvrir
                            </Button>
                            <Button href="/dashboard/digital-products" size="sm">
                              Acheter
                            </Button>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="text-[1.7rem] font-semibold tracking-tight text-slate-950 sm:text-[2rem]">
                  Apres achat
                </h2>

                <div className="grid gap-4 md:grid-cols-2">
                  {afterPurchaseItems.map((item) => (
                    <Card key={item.title} className={`${largeCardClass} ${premiumHoverClass} p-5`}>
                      <div className="flex h-12 w-12 items-center justify-center rounded-[24px] bg-[rgba(138,43,226,0.1)] text-[var(--primary)]">
                        <SparkleIcon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-4 text-[1.2rem] font-semibold text-slate-950">{item.title}</h3>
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
                    Resume digital
                  </h3>
                </div>

                <div className={`${smallCardClass} mt-4 p-4`}>
                  <p className="text-sm text-slate-500">Contenu recommande</p>
                  <p className="mt-2 font-semibold text-slate-900">
                    {digitalProductsSidebarSummary.recommended.title}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    {digitalProductsSidebarSummary.recommended.category}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-slate-500">
                    {digitalProductsSidebarSummary.recommended.reason}
                  </p>
                </div>

                <div className={`${smallCardClass} mt-4 p-4`}>
                  <p className="text-sm text-slate-500">Dernier acces</p>
                  <p className="mt-2 font-semibold text-slate-900">
                    {digitalProductsSidebarSummary.lastAccess.title}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {digitalProductsSidebarSummary.lastAccess.detail}
                  </p>
                </div>

                <div className={`${smallCardClass} mt-4 p-4`}>
                  <div className="flex items-center gap-2 text-slate-500">
                    <ShieldIcon className="h-4 w-4 text-[var(--primary)]" />
                    <span className="text-sm">Paiement manuel</span>
                  </div>
                  <p className="mt-2 font-semibold text-slate-900">
                    {digitalProductsSidebarSummary.paymentNote}
                  </p>
                </div>
              </Card>

              <Card className={`${largeCardClass} p-4`}>
                <div className="space-y-3 rounded-[24px] bg-[linear-gradient(135deg,rgba(64,224,208,0.1),rgba(138,43,226,0.08),rgba(255,255,255,0.8))] p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-[24px] bg-white/85 text-[var(--primary)]">
                      <MessageCircleIcon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-slate-900">Support WhatsApp</p>
                      <p className="text-sm text-slate-500">Aide rapide pour l&apos;acces et les achats.</p>
                    </div>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
                    <div className={`${smallCardClass} p-4`}>
                      <div className="flex items-center gap-2 text-slate-500">
                        <PlayIcon className="h-4 w-4 text-[var(--primary)]" />
                        <span className="text-sm">Streaming video</span>
                      </div>
                      <p className="mt-2 text-sm leading-6 text-slate-500">
                        Visionnage fluide de vos modules depuis votre espace.
                      </p>
                    </div>
                    <div className={`${smallCardClass} p-4`}>
                      <div className="flex items-center gap-2 text-slate-500">
                        <DownloadIcon className="h-4 w-4 text-[var(--primary)]" />
                        <span className="text-sm">PDF securises</span>
                      </div>
                      <p className="mt-2 text-sm leading-6 text-slate-500">
                        Telechargement simple de vos supports et guides.
                      </p>
                    </div>
                    <div className={`${smallCardClass} p-4`}>
                      <div className="flex items-center gap-2 text-slate-500">
                        <GiftIcon className="h-4 w-4 text-[var(--primary)]" />
                        <span className="text-sm">Acces premium</span>
                      </div>
                      <p className="mt-2 text-sm leading-6 text-slate-500">
                        Vos achats restent centralises dans un seul espace wellness.
                      </p>
                    </div>
                  </div>
                  <Button href="/dashboard/digital-products" size="sm">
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
