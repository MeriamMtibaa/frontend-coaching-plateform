"use client";

import Link from "next/link";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const serviceOptions = [
  {
    id: "spa-physique",
    title: "SPA physique",
    description: "soins, relaxation, bien-etre energetique",
    price: "a partir de 80 TND",
    accent:
      "from-[rgba(64,224,208,0.22)] via-white/70 to-[rgba(138,43,226,0.14)]",
  },
  {
    id: "coaching-visio",
    title: "Coaching Visio",
    description: "sessions en ligne avec acces securise",
    price: "a partir de 50 TND",
    accent:
      "from-[rgba(138,43,226,0.2)] via-white/72 to-[rgba(64,224,208,0.16)]",
  },
  {
    id: "produits-digitaux",
    title: "Produits digitaux",
    description: "videos, PDF, meditations guidees",
    price: "a partir de 20 TND",
    accent:
      "from-[rgba(166,203,211,0.28)] via-white/76 to-[rgba(75,0,130,0.1)]",
  },
] as const;

const availabilityGroups = [
  { label: "Aujourd'hui", slots: ["10:00", "12:00", "15:00", "18:00"] },
  { label: "Demain", slots: ["10:00", "12:00", "15:00", "18:00"] },
  { label: "Cette semaine", slots: ["10:00", "12:00", "15:00", "18:00"] },
] as const;

export default function Page() {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(serviceOptions[0].id);
  const [selectedSlot, setSelectedSlot] = useState<string>(
    `${availabilityGroups[0].label} - ${availabilityGroups[0].slots[0]}`,
  );

  const selectedService =
    serviceOptions.find((service) => service.id === selectedServiceId) ?? serviceOptions[0];

  return (
    <main className="landing-premium-bg relative min-h-screen overflow-hidden text-slate-900">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10%_10%,rgba(64,224,208,0.16),transparent_20%),radial-gradient(circle_at_86%_12%,rgba(138,43,226,0.12),transparent_20%),radial-gradient(circle_at_48%_18%,rgba(255,255,255,0.66),transparent_18%)]" />
      <div className="pointer-events-none absolute -left-16 top-20 h-64 w-64 rounded-full bg-[rgba(64,224,208,0.12)] blur-3xl" />
      <div className="pointer-events-none absolute -right-16 top-14 h-64 w-64 rounded-full bg-[rgba(138,43,226,0.1)] blur-3xl" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-6 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex h-11 items-center justify-center rounded-full border border-slate-900/12 bg-white/72 px-5 text-sm font-semibold text-slate-900 shadow-[0_10px_22px_rgba(75,0,130,0.06)] backdrop-blur-sm hover:bg-white"
          >
            Retour accueil
          </Link>
          <div className="lumina-badge inline-flex items-center rounded-full px-4 py-2 text-[0.72rem] font-semibold tracking-[0.24em] text-[var(--primary)] uppercase">
            Booking premium
          </div>
        </header>

        <section className="mx-auto mt-8 w-full max-w-3xl text-center">
          <h1 className="font-display text-[2.9rem] leading-[0.98] text-slate-950 sm:text-[4rem]">
            Reservez votre experience
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-[1rem] leading-8 text-slate-600 sm:text-[1.06rem]">
            Choisissez le type d&apos;accompagnement qui correspond a votre besoin.
          </p>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1.45fr)_24rem]">
          <div className="space-y-6">
            <Card className="relative overflow-hidden rounded-[32px] border-white/65 bg-[linear-gradient(180deg,rgba(255,255,255,0.76),rgba(255,255,255,0.42))] p-6 shadow-[0_22px_44px_rgba(75,0,130,0.1)] backdrop-blur-xl sm:p-7">
              <div className="absolute inset-x-6 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.95),transparent)]" />
              <div className="pointer-events-none absolute right-6 top-6 h-20 w-20 rounded-full bg-[rgba(64,224,208,0.14)] blur-2xl" />

              <div className="relative">
                <span className="lumina-badge inline-flex rounded-full px-4 py-2 text-xs font-semibold tracking-[0.24em] text-[var(--primary)] uppercase">
                  Etape 1
                </span>
                <h2 className="mt-4 font-display text-[2rem] leading-tight text-slate-950">
                  Choix du type de service
                </h2>
                <p className="mt-2 text-[0.98rem] leading-7 text-slate-600">
                  Selectionnez votre format prefere pour commencer une reservation fluide et rassurante.
                </p>

                <div className="mt-6 grid gap-4">
                  {serviceOptions.map((service) => {
                    const isSelected = service.id === selectedServiceId;

                    return (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => setSelectedServiceId(service.id)}
                        className={cn(
                          "group relative overflow-hidden rounded-[28px] border p-5 text-left shadow-[0_16px_34px_rgba(75,0,130,0.08)] backdrop-blur-md transition-all",
                          isSelected
                            ? "border-[rgba(86,56,145,0.4)] bg-[linear-gradient(135deg,rgba(255,255,255,0.94),rgba(255,255,255,0.72))] ring-1 ring-[rgba(64,224,208,0.3)]"
                            : "border-white/65 bg-[linear-gradient(180deg,rgba(255,255,255,0.74),rgba(255,255,255,0.48))] hover:border-[rgba(86,56,145,0.22)] hover:bg-white/80",
                        )}
                      >
                        <div
                          className={cn(
                            "pointer-events-none absolute inset-0 bg-gradient-to-br opacity-80",
                            service.accent,
                          )}
                        />
                        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                          <div>
                            <div className="flex items-center gap-3">
                              <span
                                className={cn(
                                  "flex h-11 w-11 items-center justify-center rounded-2xl border text-sm font-semibold",
                                  isSelected
                                    ? "border-[rgba(64,224,208,0.34)] bg-white text-[var(--primary-dark)]"
                                    : "border-white/80 bg-white/70 text-slate-700",
                                )}
                              >
                                0{serviceOptions.findIndex((item) => item.id === service.id) + 1}
                              </span>
                              <div>
                                <h3 className="text-[1.32rem] font-semibold tracking-tight text-slate-950">
                                  {service.title}
                                </h3>
                                <p className="mt-1 text-sm leading-6 text-slate-600">
                                  {service.description}
                                </p>
                              </div>
                            </div>
                          </div>

                          <div className="sm:text-right">
                            <span className="inline-flex rounded-full border border-white/80 bg-white/72 px-3 py-1 text-[0.72rem] font-semibold tracking-[0.18em] text-[var(--primary)] uppercase">
                              {isSelected ? "Selectionne" : "Disponible"}
                            </span>
                            <p className="mt-3 text-[1rem] font-semibold text-[var(--primary-dark)]">
                              {service.price}
                            </p>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </Card>

            <Card className="relative overflow-hidden rounded-[32px] border-white/65 bg-[linear-gradient(180deg,rgba(255,255,255,0.74),rgba(255,255,255,0.44))] p-6 shadow-[0_22px_44px_rgba(75,0,130,0.1)] backdrop-blur-xl sm:p-7">
              <div className="pointer-events-none absolute left-8 top-0 h-px w-40 bg-[linear-gradient(90deg,rgba(64,224,208,0.5),rgba(138,43,226,0.2),transparent)]" />

              <span className="lumina-badge inline-flex rounded-full px-4 py-2 text-xs font-semibold tracking-[0.24em] text-[var(--primary)] uppercase">
                Etape 2
              </span>
              <h2 className="mt-4 font-display text-[2rem] leading-tight text-slate-950">
                Disponibilites mock
              </h2>
              <p className="mt-2 text-[0.98rem] leading-7 text-slate-600">
                Choisissez un moment qui vous convient. Les creneaux sont affiches ici a titre de demonstration.
              </p>

              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {availabilityGroups.map((group) => (
                  <div
                    key={group.label}
                    className="rounded-[26px] border border-white/65 bg-[linear-gradient(180deg,rgba(255,255,255,0.78),rgba(166,203,211,0.1))] p-4 shadow-[0_12px_26px_rgba(75,0,130,0.06)]"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-[1.05rem] font-semibold text-slate-900">
                        {group.label}
                      </h3>
                      <span className="rounded-full bg-[rgba(64,224,208,0.12)] px-2.5 py-1 text-[0.72rem] font-semibold text-[#129aa2]">
                        4 slots
                      </span>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-3">
                      {group.slots.map((slot) => {
                        const value = `${group.label} - ${slot}`;
                        const isSelected = selectedSlot === value;

                        return (
                          <button
                            key={value}
                            type="button"
                            onClick={() => setSelectedSlot(value)}
                            className={cn(
                              "h-11 rounded-full border text-sm font-semibold backdrop-blur-sm transition-all",
                              isSelected
                                ? "border-[rgba(86,56,145,0.36)] bg-[linear-gradient(90deg,rgba(138,43,226,0.14),rgba(64,224,208,0.18))] text-[var(--primary-dark)] shadow-[0_10px_22px_rgba(75,0,130,0.1)]"
                                : "border-white/80 bg-white/72 text-slate-700 hover:bg-white",
                            )}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <aside className="lg:sticky lg:top-6 lg:self-start">
            <Card className="relative overflow-hidden rounded-[32px] border-white/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.84),rgba(255,255,255,0.5))] p-6 shadow-[0_24px_48px_rgba(75,0,130,0.12)] backdrop-blur-xl sm:p-7">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-[radial-gradient(circle_at_top,rgba(138,43,226,0.12),transparent_70%)]" />

              <div className="relative">
                <span className="lumina-badge inline-flex rounded-full px-4 py-2 text-xs font-semibold tracking-[0.24em] text-[var(--primary)] uppercase">
                  Etape 3
                </span>
                <h2 className="mt-4 font-display text-[2rem] leading-tight text-slate-950">
                  Resume reservation
                </h2>
                <p className="mt-2 text-[0.98rem] leading-7 text-slate-600">
                  Un recapitulatif simple avant de passer a la prochaine etape.
                </p>

                <div className="mt-6 space-y-4">
                  <div className="rounded-[24px] border border-white/70 bg-white/72 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]">
                    <p className="text-[0.72rem] font-semibold tracking-[0.18em] text-slate-500 uppercase">
                      Type choisi
                    </p>
                    <p className="mt-2 text-[1.15rem] font-semibold text-slate-950">
                      {selectedService.title}
                    </p>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {selectedService.price}
                    </p>
                  </div>

                  <div className="rounded-[24px] border border-white/70 bg-white/72 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]">
                    <p className="text-[0.72rem] font-semibold tracking-[0.18em] text-slate-500 uppercase">
                      Creneau choisi
                    </p>
                    <p className="mt-2 text-[1.15rem] font-semibold text-slate-950">
                      {selectedSlot}
                    </p>
                  </div>

                  <div className="rounded-[24px] border border-[rgba(64,224,208,0.22)] bg-[linear-gradient(180deg,rgba(64,224,208,0.1),rgba(255,255,255,0.74))] p-4">
                    <p className="text-[0.72rem] font-semibold tracking-[0.18em] text-[#129aa2] uppercase">
                      Statut
                    </p>
                    <p className="mt-2 text-[1.05rem] font-semibold text-[var(--primary-dark)]">
                      paiement a confirmer
                    </p>
                  </div>
                </div>

                <Button
                  type="button"
                  size="lg"
                  className="mt-6 w-full border border-white/70 bg-white text-slate-950 shadow-[0_12px_26px_rgba(75,0,130,0.12),0_4px_0_rgba(15,23,42,0.82)] hover:bg-white/95"
                >
                  Continuer vers paiement
                </Button>

                <p className="mt-3 text-center text-xs leading-6 text-slate-500">
                  Interface de demonstration uniquement, sans paiement reel.
                </p>
              </div>
            </Card>
          </aside>
        </section>
      </div>
    </main>
  );
}
