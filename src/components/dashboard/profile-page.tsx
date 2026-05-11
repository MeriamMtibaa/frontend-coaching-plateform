"use client";

import { DashboardTopbar } from "@/components/dashboard/dashboard-topbar";
import { Sidebar } from "@/components/layout/sidebar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  MessageCircleIcon,
  ShieldIcon,
  SparkleIcon,
  UserIcon,
} from "@/components/ui/icons";
import {
  accountHistory,
  appearanceSettings,
  getDashboardSidebarItems,
  notificationSettings,
  profileCard,
  profileHero,
  profileSidebarSummary,
  securityItems,
  wellnessPreferences,
} from "@/features/booking/data";

const largeCardClass =
  "rounded-[32px] border border-white/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.95),rgba(166,203,211,0.08))] shadow-[0_18px_40px_rgba(75,0,130,0.07)]";
const smallCardClass =
  "rounded-[24px] border border-white/65 bg-white/60 shadow-[0_10px_24px_rgba(75,0,130,0.045)]";
const premiumHoverClass =
  "transition-all duration-300 ease-out hover:-translate-y-1 hover:border-white/90 hover:shadow-[0_18px_38px_rgba(75,0,130,0.08)]";

function Toggle({ enabled }: { enabled: boolean }) {
  return (
    <div
      className={`relative h-7 w-12 rounded-full transition-colors ${
        enabled ? "bg-[linear-gradient(135deg,var(--brand-violet),var(--brand-turquoise))]" : "bg-slate-200"
      }`}
    >
      <div
        className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
          enabled ? "translate-x-6" : "translate-x-1"
        }`}
      />
    </div>
  );
}

export function ProfilePage() {
  const sidebarItems = getDashboardSidebarItems(["Profil", "Parametres"]);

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
                    {profileHero.badge}
                  </span>
                  <h1 className="mt-4 text-[2.2rem] font-bold tracking-tight text-slate-950 lg:text-[2.9rem]">
                    {profileHero.title}
                  </h1>
                  <p className="mt-3 max-w-[42rem] text-[1rem] leading-7 text-slate-600">
                    {profileHero.subtitle}
                  </p>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                    {profileHero.stats.map((stat) => (
                      <div key={stat.label} className={`${smallCardClass} px-4 py-3 backdrop-blur-sm`}>
                        <p className="text-[1.2rem] font-semibold text-slate-950">{stat.value}</p>
                        <p className="mt-1 text-sm text-slate-500">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>

              <Card className={`${largeCardClass} p-5`}>
                <div className="grid gap-5 lg:grid-cols-[0.72fr_1.28fr] lg:items-center">
                  <div className="flex flex-col items-start">
                    <div className="flex h-24 w-24 items-center justify-center rounded-[32px] bg-[linear-gradient(135deg,rgba(138,43,226,0.14),rgba(64,224,208,0.14))] text-[var(--primary)]">
                      <UserIcon className="h-10 w-10" />
                    </div>
                    <h2 className="mt-4 text-[1.5rem] font-semibold text-slate-950">{profileCard.name}</h2>
                    <p className="mt-1 text-sm text-slate-500">{profileCard.email}</p>
                    <p className="mt-1 text-sm text-slate-500">{profileCard.whatsapp}</p>
                    <p className="mt-1 text-sm text-slate-500">{profileCard.city}</p>
                  </div>

                  <div>
                    <p className="text-sm leading-7 text-slate-600">{profileCard.bio}</p>
                    <Button href="/dashboard/profile" variant="soft" size="sm" className="mt-4">
                      Modifier le profil
                    </Button>
                  </div>
                </div>
              </Card>

              <Card className={`${largeCardClass} p-5`}>
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-[1.7rem] font-semibold tracking-tight text-slate-950 sm:text-[2rem]">
                    Informations personnelles
                  </h2>
                </div>

                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  {[
                    { label: "Prenom", value: profileCard.firstName },
                    { label: "Nom", value: profileCard.lastName },
                    { label: "Email", value: profileCard.email },
                    { label: "Telephone WhatsApp", value: profileCard.whatsapp },
                    { label: "Date de naissance", value: profileCard.birthDate },
                    { label: "Ville", value: profileCard.city },
                    { label: "Langue", value: profileCard.language },
                  ].map((field) => (
                    <label key={field.label} className="block">
                      <span className="mb-2 block text-sm font-medium text-slate-600">{field.label}</span>
                      <input
                        defaultValue={field.value}
                        className={`${smallCardClass} w-full px-4 py-3 text-sm text-slate-700 outline-none`}
                      />
                    </label>
                  ))}
                </div>

                <Button href="/dashboard/profile" size="sm" className="mt-5">
                  Enregistrer les modifications
                </Button>
              </Card>

              <section className="space-y-4">
                <h2 className="text-[1.7rem] font-semibold tracking-tight text-slate-950 sm:text-[2rem]">
                  Securite
                </h2>

                <div className="grid gap-4 md:grid-cols-2">
                  {securityItems.map((item) => (
                    <Card key={item.title} className={`${largeCardClass} ${premiumHoverClass} p-5`}>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-[24px] bg-[rgba(138,43,226,0.1)] text-[var(--primary)]">
                          <ShieldIcon className="h-5 w-5" />
                        </div>
                        <span className="rounded-full bg-[rgba(64,224,208,0.16)] px-3 py-1 text-xs font-semibold text-[#0f8d91]">
                          Compte securise
                        </span>
                      </div>
                      <h3 className="mt-4 text-[1.15rem] font-semibold text-slate-950">{item.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-slate-500">{item.description}</p>
                      <Button href="/dashboard/profile" variant="outline" size="sm" className="mt-4">
                        {item.action}
                      </Button>
                    </Card>
                  ))}
                </div>
              </section>

              <section className="grid gap-4 xl:grid-cols-[0.95fr_1.05fr]">
                <Card className={`${largeCardClass} p-5`}>
                  <h2 className="text-[1.7rem] font-semibold tracking-tight text-slate-950 sm:text-[2rem]">
                    Notifications
                  </h2>
                  <div className="mt-5 space-y-3">
                    {notificationSettings.map((item) => (
                      <div key={item.label} className={`${smallCardClass} flex items-center justify-between gap-4 p-4`}>
                        <p className="font-medium text-slate-800">{item.label}</p>
                        <Toggle enabled={item.enabled} />
                      </div>
                    ))}
                  </div>
                </Card>

                <Card className={`${largeCardClass} p-5`}>
                  <h2 className="text-[1.7rem] font-semibold tracking-tight text-slate-950 sm:text-[2rem]">
                    Preferences bien-etre
                  </h2>
                  <div className="mt-5 flex flex-wrap gap-3">
                    {wellnessPreferences.map((item, index) => (
                      <div
                        key={item}
                        className={`rounded-full px-4 py-2 text-sm font-semibold ${
                          index < 3
                            ? "bg-[linear-gradient(135deg,rgba(138,43,226,0.12),rgba(64,224,208,0.12))] text-[var(--primary)]"
                            : "bg-white/80 text-slate-600"
                        }`}
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </Card>
              </section>

              <section className="grid gap-4 xl:grid-cols-[1.05fr_0.95fr]">
                <Card className={`${largeCardClass} p-5`}>
                  <h2 className="text-[1.7rem] font-semibold tracking-tight text-slate-950 sm:text-[2rem]">
                    Historique compte
                  </h2>
                  <div className="mt-5 space-y-4">
                    {accountHistory.map((item, index) => (
                      <div key={item.title} className="flex gap-4">
                        <div className="flex w-6 flex-col items-center">
                          <div className="h-3 w-3 rounded-full bg-[var(--primary)] shadow-[0_0_0_6px_rgba(138,43,226,0.08)]" />
                          {index !== accountHistory.length - 1 ? (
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

                <Card className={`${largeCardClass} p-5`}>
                  <h2 className="text-[1.7rem] font-semibold tracking-tight text-slate-950 sm:text-[2rem]">
                    Apparence
                  </h2>
                  <div className="mt-5 space-y-3">
                    {appearanceSettings.map((item) => (
                      <div key={item.label} className={`${smallCardClass} flex items-center justify-between gap-4 p-4`}>
                        <p className="font-medium text-slate-800">{item.label}</p>
                        <Toggle enabled={item.enabled} />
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
                    Resume personnel
                  </h3>
                </div>

                <div className={`${smallCardClass} mt-4 p-4`}>
                  <p className="text-sm text-slate-500">Niveau fidelite</p>
                  <p className="mt-2 text-[1.6rem] font-semibold text-slate-950">
                    {profileSidebarSummary.loyaltyLevel}
                  </p>
                </div>

                <div className={`${smallCardClass} mt-4 p-4`}>
                  <p className="text-sm text-slate-500">Prochaine recompense</p>
                  <p className="mt-2 font-semibold text-slate-900">
                    {profileSidebarSummary.nextReward}
                  </p>
                </div>

                <div className={`${smallCardClass} mt-4 p-4`}>
                  <p className="text-sm text-slate-500">Prochaine reservation</p>
                  <p className="mt-2 font-semibold text-slate-900">
                    {profileSidebarSummary.nextReservation}
                  </p>
                </div>
              </Card>

              <Card className={`${largeCardClass} p-4`}>
                <div className="flex items-center gap-3 rounded-[24px] bg-[linear-gradient(135deg,rgba(64,224,208,0.1),rgba(138,43,226,0.08),rgba(255,255,255,0.8))] p-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[24px] bg-white/85 text-[var(--primary)]">
                    <MessageCircleIcon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-slate-900">Support WhatsApp</p>
                    <p className="text-sm text-slate-500">Notre equipe vous accompagne sur votre compte.</p>
                  </div>
                  <Button href="/dashboard/profile" size="sm">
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
