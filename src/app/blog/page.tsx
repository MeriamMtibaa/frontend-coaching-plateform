import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  BookIcon,
  LotusIcon,
  MessageCircleIcon,
  SparkleIcon,
  StarIcon,
} from "@/components/ui/icons";

const categories = [
  "Bien-etre",
  "Meditation",
  "Energie",
  "Equilibre emotionnel",
  "Rituels",
] as const;

const articles = [
  {
    title: "Retrouver son equilibre emotionnel",
    category: "Equilibre emotionnel",
    summary: "Des pistes simples pour apaiser les vagues emotionnelles et revenir a un centre plus stable.",
    readTime: "4 min",
    image: "/images/hero/img5.jpeg",
  },
  {
    title: "Comprendre l'alignement energetique",
    category: "Energie",
    summary: "Mieux percevoir les signaux du corps et de l'energie pour retrouver coherence et fluidite.",
    readTime: "5 min",
    image: "/images/textures/img6.jpeg",
  },
  {
    title: "Meditation guidee : commencer en douceur",
    category: "Meditation",
    summary: "Une entree accessible dans la meditation pour respirer, ralentir et installer une pratique simple.",
    readTime: "3 min",
    image: "/images/products/img3.jpeg",
  },
  {
    title: "Creer un rituel du matin",
    category: "Rituels",
    summary: "Quelques gestes cles pour ouvrir la journee avec plus de presence, de clarte et d'intention.",
    readTime: "4 min",
    image: "/images/hero/img5.jpeg",
  },
  {
    title: "Apaiser le stress au quotidien",
    category: "Bien-etre",
    summary: "Des pratiques courtes et realistes pour relacher la pression et retrouver plus d'espace interieur.",
    readTime: "6 min",
    image: "/images/products/img3.jpeg",
  },
  {
    title: "Se reconnecter a soi",
    category: "Bien-etre",
    summary: "Revenir a l'essentiel grace a une ecoute plus fine de vos besoins, de votre rythme et de votre energie.",
    readTime: "5 min",
    image: "/images/textures/img6.jpeg",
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
              src="/images/hero/img5.jpeg"
              alt="Univers editorial bien-etre"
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
                Blog
              </span>
              <h1 className="mt-6 max-w-[11ch] font-display text-[2.9rem] leading-[0.94] tracking-[-0.04em] text-slate-950 sm:text-[4rem] lg:text-[4.5rem]">
                Inspirations et pratiques du quotidien
              </h1>
              <p className="mt-6 max-w-[34rem] text-[1.02rem] leading-8 text-slate-600 sm:text-[1.08rem]">
                Articles, conseils et pratiques pour nourrir votre bien-etre, votre energie et votre
                equilibre interieur dans un univers simple, sensible et inspirant.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button
                  href="#articles"
                  size="lg"
                  className="bg-white text-slate-950 shadow-[0_12px_26px_rgba(75,0,130,0.12),0_4px_0_rgba(15,23,42,0.82)] hover:bg-white/95"
                >
                  Decouvrir les articles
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
                    <BookIcon className="h-7 w-7" />
                  </div>
                  <div>
                    <p className="text-[0.74rem] font-semibold tracking-[0.22em] text-slate-500 uppercase">
                      Espace editorial
                    </p>
                    <p className="mt-1 text-[1.25rem] font-semibold text-slate-950">
                      Lectures pour nourrir la pratique
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  {["articles inspirants", "pratiques concretes", "formats courts et accessibles"].map((item) => (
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
                    Rythme de lecture mock
                  </p>
                  <p className="mt-2 text-[1rem] font-semibold text-[var(--primary-dark)]">
                    entre 3 et 6 minutes
                  </p>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Des formats doux pour integrer facilement une inspiration dans votre quotidien.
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
              Explorez les inspirations par theme
            </h2>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {categories.map((category, index) => {
              const icons = [LotusIcon, SparkleIcon, StarIcon, MessageCircleIcon, BookIcon];
              const Icon = icons[index];

              return (
                <div
                  key={category}
                  className="inline-flex items-center gap-3 rounded-full border border-white/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.8),rgba(255,255,255,0.48))] px-5 py-3 text-sm font-semibold text-slate-800 shadow-[0_14px_28px_rgba(75,0,130,0.08)] backdrop-blur-xl transition-all hover:-translate-y-1"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[linear-gradient(135deg,rgba(64,224,208,0.16),rgba(138,43,226,0.14))] text-[var(--primary-dark)]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span>{category}</span>
                </div>
              );
            })}
          </div>
        </section>

        <section id="articles" className="pt-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="lumina-badge inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold tracking-[0.24em] text-[var(--primary)] uppercase">
              Articles
            </span>
            <h2 className="mt-5 font-display text-[2.7rem] leading-[1.02] text-slate-950 sm:text-[3.1rem]">
              Des lectures courtes pour nourrir l&apos;esprit et la pratique
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {articles.map((article) => (
              <Card
                key={article.title}
                className="group relative overflow-hidden rounded-[30px] border-white/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.82),rgba(255,255,255,0.5))] p-4 shadow-[0_22px_44px_rgba(75,0,130,0.1)] backdrop-blur-xl"
              >
                <div className="relative h-52 overflow-hidden rounded-[24px]">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                    sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(75,0,130,0.18))]" />
                </div>

                <div className="mt-5 flex items-center justify-between gap-3">
                  <span className="rounded-full bg-white/76 px-3 py-1 text-[0.72rem] font-semibold tracking-[0.18em] text-[var(--primary)] uppercase">
                    {article.category}
                  </span>
                  <span className="text-sm font-semibold text-slate-600">{article.readTime}</span>
                </div>

                <h3 className="mt-4 text-[1.45rem] font-semibold tracking-tight text-slate-950">
                  {article.title}
                </h3>
                <p className="mt-3 text-[0.98rem] leading-7 text-slate-600">{article.summary}</p>

                <Button href="/blog" variant="outline" className="mt-6 w-full">
                  Lire l&apos;article
                </Button>
              </Card>
            ))}
          </div>
        </section>

        <section className="pb-10 pt-20">
          <Card className="relative overflow-hidden rounded-[36px] border-white/70 bg-[linear-gradient(135deg,rgba(255,255,255,0.86),rgba(255,255,255,0.5))] p-8 shadow-[0_28px_62px_rgba(75,0,130,0.12)] backdrop-blur-xl sm:p-10">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.34),transparent_18%),radial-gradient(circle_at_16%_18%,rgba(64,224,208,0.18),transparent_24%),radial-gradient(circle_at_84%_20%,rgba(138,43,226,0.16),transparent_24%)]" />

            <div className="relative mx-auto max-w-3xl text-center">
              <span className="lumina-badge inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-[0.24em] text-[var(--primary)] uppercase">
                <MessageCircleIcon className="h-4 w-4" />
                Newsletter mock
              </span>
              <h2 className="mt-5 font-display text-[2.6rem] leading-[1.02] text-slate-950 sm:text-[3.2rem]">
                Recevez nos inspirations bien-etre
              </h2>
              <p className="mt-4 text-[1rem] leading-8 text-slate-600">
                Un espace simple pour imaginer l&apos;inscription a une newsletter douce, editoriale et
                inspirante.
              </p>

              <form className="mx-auto mt-8 flex max-w-2xl flex-col gap-3 sm:flex-row" action="#">
                <input
                  type="email"
                  placeholder="votre.email@exemple.com"
                  className="h-14 flex-1 rounded-full border border-white/70 bg-white/78 px-5 text-[0.98rem] text-slate-800 outline-none placeholder:text-slate-500 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]"
                />
                <Button
                  type="submit"
                  size="lg"
                  className="bg-white text-slate-950 shadow-[0_12px_26px_rgba(75,0,130,0.12),0_4px_0_rgba(15,23,42,0.82)] hover:bg-white/95"
                >
                  S&apos;inscrire
                </Button>
              </form>
            </div>
          </Card>
        </section>
      </div>
    </main>
  );
}
