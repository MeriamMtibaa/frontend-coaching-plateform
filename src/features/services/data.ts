import {
  BookIcon,
  CalendarIcon,
  CheckShieldIcon,
  DownloadIcon,
  GiftIcon,
  MessageCircleIcon,
  PlayIcon,
  ShieldIcon,
  SparkleIcon,
  StarIcon,
  UsersIcon,
} from "@/components/ui/icons";

export const landingStats = [
  {
    icon: UsersIcon,
    title: "+1 000",
    description: "Clients accompagnes",
  },
  {
    icon: StarIcon,
    title: "4,9/5",
    description: "Satisfaction moyenne",
  },
  {
    icon: ShieldIcon,
    title: "Paiement securise",
    description: "100% securise",
  },
] as const;

export const services = [
  {
    icon: SparkleIcon,
    title: "Soins & Spa",
    href: "/services/spa",
    dashboardTitle: "Seances SPA",
    description: "Massages, soins du corps, relaxation et bien-etre.",
    highlights: [
      "Massages",
      "Soins du corps",
      "Relaxation",
      "Bien-etre energetique",
    ],
    price: "A partir de 80 TND",
    dashboardPrice: "A partir de 80 DT",
    duration: "60 min",
    tone: "purple",
    cta: "Reserver",
    dashboardBadge: "Le plus reserve",
  },
  {
    icon: PlayIcon,
    title: "Coaching en ligne",
    href: "/services/coaching",
    dashboardTitle: "Coaching Visio",
    description: "Sessions en direct avec nos coachs experts.",
    highlights: [
      "Accompagnement personnalise",
      "Seances visio",
      "Gestion du stress",
      "Equilibre emotionnel",
    ],
    price: "A partir de 50 TND",
    dashboardPrice: "A partir de 50 DT",
    duration: "45 min",
    tone: "blue",
    cta: "Voir les sessions",
    dashboardBadge: "Live",
  },
  {
    icon: BookIcon,
    title: "Produits digitaux",
    href: "/products",
    dashboardTitle: "Produits digitaux",
    description: "Formations, ebooks et programmes exclusifs.",
    highlights: [
      "Ebooks",
      "Formations",
      "Programmes audio",
      "Meditations guidees",
    ],
    price: "A partir de 20 TND",
    dashboardPrice: "A partir de 20 DT",
    duration: "Instantane",
    tone: "green",
    cta: "Decouvrir",
    dashboardBadge: "Acces immediat",
  },
] as const;

export const landingFeatures = [
  {
    icon: CalendarIcon,
    title: "Reservation facile",
    description: "Reservez en quelques clics votre session ideale.",
  },
  {
    icon: ShieldIcon,
    title: "Paiement securise",
    description: "Vos transactions sont 100% securisees.",
  },
  {
    icon: SparkleIcon,
    title: "Support dedie",
    description: "Nous sommes la pour vous accompagner.",
  },
  {
    icon: GiftIcon,
    title: "Fidelite recompensee",
    description: "Cumulez des points et profitez d'avantages exclusifs.",
  },
] as const;

export const testimonials = [
  {
    author: "Amel B.",
    quote:
      "Une experience apaisante qui m’a aidee a retrouver de la clarte et de la confiance.",
  },
  {
    author: "Nadia K.",
    quote:
      "Les seances m’ont permis de mieux gerer mon stress et de me reconnecter a moi-meme.",
  },
  {
    author: "Sarah M.",
    quote:
      "Un accompagnement doux, professionnel et profondement transformateur.",
  },
] as const;

export const blogArticles = [
  {
    title: "Retrouver son equilibre emotionnel",
    category: "Bien-etre",
    summary: "Des pratiques simples pour calmer le mental et revenir a soi.",
    image: "/images/products/img3.jpeg",
  },
  {
    title: "Comprendre l’alignement energetique",
    category: "Energie",
    summary:
      "Comment reconnaitre les signes de desalignement et retrouver une harmonie interieure.",
    image: "/images/textures/img6.jpeg",
  },
  {
    title: "Meditation guidee : commencer en douceur",
    category: "Meditation",
    summary:
      "Une introduction simple pour integrer la meditation dans le quotidien.",
    image: "/images/products/img3.jpeg",
  },
] as const;

export const howItWorksSteps = [
  {
    icon: SparkleIcon,
    title: "Connectez-vous avec Google",
    description: "Accedez rapidement a votre espace personnel en quelques secondes.",
  },
  {
    icon: CalendarIcon,
    title: "Choisissez votre service",
    description: "Selectionnez SPA, Visio ou Produits digitaux selon votre besoin du moment.",
  },
  {
    icon: ShieldIcon,
    title: "Payez comme vous preferez",
    description: "Reglez en ligne ou utilisez une option de paiement manuel simple et rassurante.",
  },
  {
    icon: MessageCircleIcon,
    title: "Recevez vos acces sur WhatsApp",
    description: "Confirmation, rappel et acces vous sont envoyes directement apres validation.",
  },
] as const;

export const secureVisioFeatures = [
  {
    icon: PlayIcon,
    title: "Live YouTube prive",
    description: "Une diffusion reservee aux participantes de la session.",
  },
  {
    icon: CheckShieldIcon,
    title: "Lien unique par client",
    description: "Chaque participante recoit un acces dedie pour rejoindre sa visio.",
  },
  {
    icon: ShieldIcon,
    title: "Acces limite a la session",
    description: "Le lien reste associe a la seance concernee pour plus de tranquillite.",
  },
  {
    icon: MessageCircleIcon,
    title: "Rappel WhatsApp",
    description: "Un rappel simple est envoye avant le debut pour eviter les oublis.",
  },
] as const;

export const digitalProductFeatures = [
  {
    icon: PlayIcon,
    title: "Videos",
    description: "Des contenus visuels pensés pour pratiquer a votre rythme.",
  },
  {
    icon: BookIcon,
    title: "PDF",
    description: "Des supports clairs pour approfondir chaque theme en douceur.",
  },
  {
    icon: GiftIcon,
    title: "Bundles",
    description: "Des packs complets qui regroupent plusieurs ressources complementaires.",
  },
  {
    icon: DownloadIcon,
    title: "Acces immediat",
    description: "Disponible juste apres paiement, avec validation admin si paiement manuel.",
  },
] as const;

export const loyaltyHighlights = [
  {
    icon: GiftIcon,
    title: "Points fidelite",
    description: "Cumulez des points a chaque achat ou reservation effectuee.",
  },
  {
    icon: CalendarIcon,
    title: "Historique complet",
    description: "Retrouvez vos seances SPA, vos visios et vos achats digitaux au meme endroit.",
  },
  {
    icon: UsersIcon,
    title: "Suivi client",
    description: "Gardez une vue simple de votre parcours et de vos habitudes bien-etre.",
  },
  {
    icon: SparkleIcon,
    title: "Avantages exclusifs",
    description: "Profitez d'offres reservees aux clientes les plus engagees.",
  },
] as const;
