import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  BookIcon,
  DownloadIcon,
  GiftIcon,
  HeadphonesIcon,
  LotusIcon,
  PlayIcon,
  ShieldIcon,
  SparkleIcon,
} from "@/components/ui/icons";

const categories = [
  { label: "Videos", icon: PlayIcon },
  { label: "PDF", icon: BookIcon },
  { label: "Meditations", icon: LotusIcon },
  { label: "Bundles", icon: GiftIcon },
] as const;

const products = [
  {
    title: "Programme Detox 7 jours",
    category: "Videos",
    description: "Un parcours quotidien pour relancer l'energie et installer une routine plus legere.",
    price: "45 TND",
    image: "/images/products/img3.jpeg",
    tone: "from-[rgba(64,224,208,0.18)] to-[rgba(138,43,226,0.18)]",
  },
  {
    title: "Ebook : Esprit Positif",
    category: "PDF",
    description: "Un guide simple pour cultiver des pensees plus stables, apaisantes et constructives.",
    price: "20 TND",
    image: "/images/textures/img6.jpeg",
    tone: "from-[rgba(255,255,255,0.08)] to-[rgba(75,0,130,0.12)]",
  },
  {
    title: "Meditations guidees",
    category: "Meditations",
    description: "Des pistes audio immersives pour respirer, ralentir et retrouver votre axe interieur.",
    price: "25 TND",
    image: "/images/products/img3.jpeg",
    tone: "from-[rgba(166,203,211,0.18)] to-[rgba(255,255,255,0.06)]",
  },
  {
    title: "Guide Alignement interieur",
    category: "PDF",
    description: "Des exercices concrets pour clarifier vos intentions et retrouver plus de coherence.",
    price: "22 TND",
    image: "/images/textures/img6.jpeg",
    tone: "from-[rgba(138,43,226,0.12)] to-[rgba(64,224,208,0.12)]",
  },
  {
    title: "Pack Serenite",
    category: "Bundles",
    description: "Un ensemble premium de contenus pour installer une pratique bien-etre a votre rythme.",
    price: "65 TND",
    image: "/images/products/img3.jpeg",
    tone: "from-[rgba(64,224,208,0.16)] to-[rgba(75,0,130,0.16)]",
  },
  {
    title: "Rituel anti-stress",
    category: "Videos",
    description: "Une experience douce pour decomprimer apres la journee et relacher les tensions.",
    price: "30 TND",
    image: "/images/textures/img6.jpeg",
    tone: "from-[rgba(255,255,255,0.1)] to-[rgba(138,43,226,0.14)]",
  },
] as const;

const accessItems = [
  {
    title: "Streaming video securise",
    description: "Visionnez vos contenus dans un espace protege pense pour un acces simple et fluide.",
    icon: PlayIcon,
  },
  {
    title: "Telechargement PDF",
    description: "Recuperez vos guides et supports pour les consulter quand vous le souhaitez.",
    icon: DownloadIcon,
  },
  {
    title: "Validation admin pour paiement manuel",
    description: "Une etape de confirmation rassurante avant l'activation finale de vos acces.",
    icon: ShieldIcon,
  },
] as const;

const benefits = [
  "accessibles a tout moment",
  "concus pour accompagner votre pratique",
  "adaptes aux besoins du quotidien",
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
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(218,246,243,0.92),rgba(238,236,255,0.88))]" />
          <div className="soft-ray-overlay absolute inset-0 opacity-70" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.92),rgba(255,255,255,0.76)_42%,rgba(255,255,255,0.48)_100%)] lg:bg-[linear-gradient(90deg,rgba(255,255,255,0.96),rgba(255,255,255,0.84)_34%,rgba(255,255,255,0.4)_58%,rgba(75,0,130,0.14)_100%)]" />
          <div className="absolute inset-y-0 right-0 w-full lg:w-[50%]">
            <Image
              src="/images/products/img3.jpeg"
              alt="Ressources digitales bien-etre"
              fill
              priority
              className="object-cover object-center opacity-78"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.78)_0%,rgba(255,255,255,0.28)_32%,rgba(75,0,130,0.14)_100%)] lg:bg-[linear-gradient(270deg,rgba(75,0,130,0.22)_0%,rgba(255,255,255,0.04)_22%,rgba(255,255,255,0.02)_100%)]" />
          </div>

          <div className="relative grid min-h-[38rem] items-center gap-10 px-6 py-10 sm:px-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(20rem,25rem)] lg:px-12 lg:py-14">
            <div className="max-w-[35rem]">
              <span className="lumina-badge inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-[0.24em] text-[var(--primary)] uppercase">
                <SparkleIcon className="h-4 w-4" />
                Produits digitaux
              </span>
              <h1 className="mt-6 max-w-[11ch] font-display text-[2.9rem] leading-[0.94] tracking-[-0.04em] text-slate-950 sm:text-[4rem] lg:text-[4.5rem]">
                Accedez a vos ressources de bien-etre a tout moment
              </h1>
              <p className="mt-6 max-w-[34rem] text-[1.02rem] leading-8 text-slate-600 sm:text-[1.08rem]">
                Explorez une selection de videos, PDF, meditations guidees et bundles pour nourrir
                votre pratique a votre rythme, depuis chez vous et selon vos besoins du moment.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button
                  href="#catalogue"
                  size="lg"
                  className="bg-white text-slate-950 shadow-[0_12px_26px_rgba(75,0,130,0.12),0_4px_0_rgba(15,23,42,0.82)] hover:bg-white/95"
                >
                  Decouvrir les ressources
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
                    <GiftIcon className="h-7 w-7" />
                  </div>
                  <div>
                    <p className="text-[0.74rem] font-semibold tracking-[0.22em] text-slate-500 uppercase">
                      Marketplace premium
                    </p>
                    <p className="mt-1 text-[1.25rem] font-semibold text-slate-950">
                      Ressources pretes a explorer
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  {["videos immersives", "guides telechargeables", "packs de pratique bien-etre"].map((item) => (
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
                    Acces mock apres achat
                  </p>
                  <p className="mt-2 text-[1rem] font-semibold text-[var(--primary-dark)]">
                    Activation manuelle confirmee
                  </p>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Un exemple de parcours simple pour recevoir vos contenus en toute serenite.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </section>

        <section className="pt-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="lumina-badge inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold tracking-[0.24em] text-[var(--primary)] uppercase">
              Categories
            </span>
            <h2 className="mt-5 font-display text-[2.5rem] leading-[1.04] text-slate-950 sm:text-[3rem]">
              Explorez par format
            </h2>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <div
                  key={category.label}
                  className="rounded-[26px] border border-white/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.8),rgba(255,255,255,0.48))] px-5 py-5 shadow-[0_16px_34px_rgba(75,0,130,0.08)] backdrop-blur-xl transition-all hover:-translate-y-1"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-[18px] bg-[linear-gradient(135deg,rgba(64,224,208,0.16),rgba(138,43,226,0.14))] text-[var(--primary-dark)]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-[1.05rem] font-semibold text-slate-950">{category.label}</p>
                      <p className="mt-1 text-sm text-slate-600">Filtre visuel</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section id="catalogue" className="pt-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="lumina-badge inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold tracking-[0.24em] text-[var(--primary)] uppercase">
              Catalogue
            </span>
            <h2 className="mt-5 font-display text-[2.7rem] leading-[1.02] text-slate-950 sm:text-[3.1rem]">
              Une selection de contenus pour avancer a votre rythme
            </h2>
            <p className="mt-4 text-[1rem] leading-8 text-slate-600">
              Chaque produit est presente ici avec des donnees mock pour donner vie a une marketplace
              digitale douce, claire et premium.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => (
              <Card
                key={product.title}
                className="group relative overflow-hidden rounded-[30px] border-white/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.82),rgba(255,255,255,0.5))] p-4 shadow-[0_22px_44px_rgba(75,0,130,0.1)] backdrop-blur-xl"
              >
                <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br opacity-90 ${product.tone}`} />
                <div className="relative">
                  <div className="relative h-52 overflow-hidden rounded-[24px]">
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                      sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(75,0,130,0.18))]" />
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3">
                    <span className="rounded-full bg-white/76 px-3 py-1 text-[0.72rem] font-semibold tracking-[0.18em] text-[var(--primary)] uppercase">
                      {product.category}
                    </span>
                    <span className="text-[1.08rem] font-semibold text-[var(--primary-dark)]">
                      {product.price}
                    </span>
                  </div>

                  <h3 className="mt-4 text-[1.45rem] font-semibold tracking-tight text-slate-950">
                    {product.title}
                  </h3>
                  <p className="mt-3 text-[0.98rem] leading-7 text-slate-600">
                    {product.description}
                  </p>

                  <div className="mt-6 flex gap-3">
                    <Button href="/products" variant="outline" size="sm" className="flex-1">
                      Decouvrir
                    </Button>
                    <Button href="/booking" size="sm" className="flex-1 bg-white text-slate-950 shadow-[0_10px_20px_rgba(75,0,130,0.1),0_4px_0_rgba(15,23,42,0.82)] hover:bg-white/95">
                      Acheter
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section className="pt-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="lumina-badge inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold tracking-[0.24em] text-[var(--primary)] uppercase">
              Acces apres achat
            </span>
            <h2 className="mt-5 font-display text-[2.5rem] leading-[1.04] text-slate-950 sm:text-[3rem]">
              Des modalites simples pour recevoir vos contenus
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {accessItems.map((item) => {
              const Icon = item.icon;

              return (
                <Card
                  key={item.title}
                  className="relative overflow-hidden rounded-[30px] border-white/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.8),rgba(255,255,255,0.46))] p-6 shadow-[0_20px_42px_rgba(75,0,130,0.09)] backdrop-blur-xl"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-[18px] bg-[linear-gradient(135deg,rgba(64,224,208,0.16),rgba(138,43,226,0.14))] text-[var(--primary-dark)]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-[1.24rem] font-semibold text-slate-950">{item.title}</h3>
                  <p className="mt-3 text-[0.98rem] leading-7 text-slate-600">{item.description}</p>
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
                  Pourquoi choisir nos contenus ?
                </span>
                <h2 className="mt-5 font-display text-[2.4rem] leading-[1.04] text-slate-950 sm:text-[2.8rem]">
                  Des ressources pensees pour rester proches de votre quotidien
                </h2>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-3 lg:mt-0 lg:min-w-[34rem]">
                {benefits.map((item) => (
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

        <section className="pb-10 pt-20">
          <Card className="relative overflow-hidden rounded-[36px] border-white/70 bg-[linear-gradient(135deg,rgba(255,255,255,0.86),rgba(255,255,255,0.5))] p-8 shadow-[0_28px_62px_rgba(75,0,130,0.12)] backdrop-blur-xl sm:p-10">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.34),transparent_18%),radial-gradient(circle_at_16%_18%,rgba(64,224,208,0.18),transparent_24%),radial-gradient(circle_at_84%_20%,rgba(138,43,226,0.16),transparent_24%)]" />

            <div className="relative mx-auto max-w-3xl text-center">
              <span className="lumina-badge inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-[0.24em] text-[var(--primary)] uppercase">
                <HeadphonesIcon className="h-4 w-4" />
                Pratique autonome
              </span>
              <h2 className="mt-5 font-display text-[2.6rem] leading-[1.02] text-slate-950 sm:text-[3.2rem]">
                Commencez votre parcours a votre rythme
              </h2>
              <p className="mt-4 text-[1rem] leading-8 text-slate-600">
                Choisissez une ressource, explorez-la en douceur et construisez un rituel qui vous
                ressemble, quand vous en avez besoin.
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button
                  href="#catalogue"
                  size="lg"
                  className="bg-white text-slate-950 shadow-[0_12px_26px_rgba(75,0,130,0.12),0_4px_0_rgba(15,23,42,0.82)] hover:bg-white/95"
                >
                  Voir les produits
                </Button>
                <Button href="/booking" variant="outline" size="lg">
                  Reserver une session
                </Button>
              </div>
            </div>
          </Card>
        </section>
      </div>
    </main>
  );
}
