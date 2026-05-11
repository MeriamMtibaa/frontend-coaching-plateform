import {
  BellIcon,
  BookIcon,
  CalendarIcon,
  CheckShieldIcon,
  ClipboardIcon,
  DownloadIcon,
  GiftIcon,
  HeadphonesIcon,
  HomeIcon,
  LotusIcon,
  PlayIcon,
  SearchIcon,
  SettingsIcon,
  ShieldIcon,
  UserIcon,
} from "@/components/ui/icons";

export const dashboardSidebarItems = [
  { label: "Accueil", icon: HomeIcon, href: "/dashboard" },
  { label: "Reserver une session", icon: CalendarIcon, href: "/booking" },
  { label: "Mes reservations", icon: ClipboardIcon, href: "/dashboard/reservations" },
  { label: "Sessions en direct", icon: PlayIcon, href: "/dashboard/live-sessions" },
  { label: "Produits digitaux", icon: BookIcon, href: "/dashboard/digital-products" },
  { label: "Mes achats", icon: GiftIcon, href: "/dashboard/purchases" },
  { label: "Fidelite", icon: ShieldIcon, href: "/dashboard/loyalty" },
  { label: "Profil", icon: UserIcon, href: "/dashboard/profile" },
  { label: "Parametres", icon: SettingsIcon, href: "/dashboard/profile" },
] as const;

export function getDashboardSidebarItems(activeLabel: string | string[]) {
  const activeLabels = Array.isArray(activeLabel) ? activeLabel : [activeLabel];

  return dashboardSidebarItems.map((item) => ({
    ...item,
    active: activeLabels.includes(item.label),
  }));
}

export const dashboardTopbar = {
  searchPlaceholder: "Rechercher un service, une session...",
  userName: "Sarah D.",
  notificationCount: 3,
  icons: {
    search: SearchIcon,
    bell: BellIcon,
    lotus: LotusIcon,
  },
} as const;

export const liveSessions = [
  {
    title: "Gestion du stress & Equilibre mental",
    coach: "Avec Sophie Martin",
    date: "Mer. 22 Mai 2024",
    time: "18:00 - 19:00",
    price: "50 DT",
    imageTone: "female",
    status: "Commence bientot",
    seatsLeft: 8,
    filled: 12,
    capacity: 20,
    primaryAction: "Reserver",
  },
  {
    title: "Developpement personnel avance",
    coach: "Avec Karim Benali",
    date: "Jeu. 23 Mai 2024",
    time: "20:00 - 21:00",
    price: "50 DT",
    imageTone: "male",
    status: "LIVE",
    seatsLeft: 3,
    filled: 17,
    capacity: 20,
    primaryAction: "Rejoindre",
  },
] as const;

export const nextReservation = {
  title: "Massage Relaxant",
  date: "Sam. 25 Mai 2024",
  time: "10:00 - 11:00",
  location: "Centre de bien-etre Tunis",
  countdown: "Demain a 10:00",
  status: "Confirmee",
  type: "SPA physique",
  preparation: "Arrivez 10 min avant",
} as const;

export const recentPurchases = [
  {
    title: "Programme Detox 7 jours",
    price: "20 DT",
    category: "Programme",
    status: "Acces ouvert",
    progress: 100,
    icon: "sparkle",
  },
  {
    title: "Ebook : Esprit Positif",
    price: "15 DT",
    category: "Ebook",
    status: "45% lu",
    progress: 45,
    icon: "book",
  },
  {
    title: "Meditations guidees",
    price: "25 DT",
    category: "Audio PDF",
    status: "PDF telecharge",
    progress: 100,
    icon: "download",
  },
] as const;

export const recommendedContent = {
  title: "Yoga pour debutants",
  subtitle: "Programme complet",
  price: "30 DT",
  category: "Mobilite douce",
  reason: "Recommande apres vos dernieres seances anti-stress",
} as const;

export const dashboardHero = {
  greeting: "Bonjour Sarah 🌿",
  message: "Votre prochaine seance commence demain.",
  stats: [
    { label: "Seances completees", value: "3" },
    { label: "Meditations suivies", value: "2" },
    { label: "Niveau fidelite", value: "Argent" },
  ],
  actions: [
    { label: "Reserver", variant: "primary" },
    { label: "Rejoindre un live", variant: "secondary" },
    { label: "Voir mes programmes", variant: "ghost" },
  ],
} as const;

export const dashboardProgressStats = [
  { label: "Streak bien-etre", value: "7 jours", accent: "violet" },
  { label: "Temps meditation", value: "320 min", accent: "turquoise" },
  { label: "Seances terminees", value: "12", accent: "indigo" },
  { label: "Points fidelite", value: "250 pts", accent: "violet" },
] as const;

export const dashboardActivity = [
  { title: "Reservation confirmee", detail: "Massage Relaxant valide pour demain a 10:00" },
  { title: "Ebook debloque", detail: "Esprit Positif est disponible dans vos achats" },
  { title: "Seance terminee", detail: "Session respiration guidee completee hier" },
  { title: "Message WhatsApp envoye", detail: "Rappel de preparation partage avec vous" },
] as const;

export const dashboardGoals = [
  { label: "Reduire le stress", progress: 65 },
  { label: "Mediter 3x/semaine", progress: 80 },
  { label: "Ameliorer le sommeil", progress: 45 },
] as const;

export const reassuranceItems = [
  {
    icon: ShieldIcon,
    title: "Paiement securise",
    description: "100% securise",
  },
  {
    icon: DownloadIcon,
    title: "Acces immediat",
    description: "Apres confirmation",
  },
  {
    icon: HeadphonesIcon,
    title: "Support 7j/7",
    description: "Sur WhatsApp",
  },
  {
    icon: CheckShieldIcon,
    title: "Satisfaction garantie",
    description: "Remboursement possible",
  },
] as const;

export const reservationsHero = {
  title: "Mes reservations",
  subtitle:
    "Retrouvez vos prochaines seances, votre historique et le suivi de vos accompagnements.",
  badge: "Suivi premium",
  stats: [
    { label: "Reservations actives", value: "3" },
    { label: "Session aujourd'hui", value: "1" },
    { label: "Coachs suivis", value: "2" },
  ],
} as const;

export const reservationStatusFilters = [
  "Toutes",
  "Confirmees",
  "En attente",
  "Terminees",
  "Annulees",
] as const;

export const reservationTypeFilters = [
  "Tous les types",
  "SPA",
  "Coaching visio",
  "Live",
  "Produit digital",
] as const;

export const reservations = [
  {
    id: "res-1",
    title: "Massage Relaxant Signature",
    coach: "Sophie Martin",
    date: "Mardi 14 mai 2026",
    time: "10:00 - 11:00",
    location: "Centre de bien-etre Tunis",
    status: "Confirmee",
    price: "80 DT",
    type: "SPA",
    channel: "Presentiel",
    imageTone: "female",
    nextStep: "Rappel WhatsApp prevu ce soir",
    timeline: ["Reservation creee", "Paiement confirme", "Rappel WhatsApp envoye"],
  },
  {
    id: "res-2",
    title: "Coaching Stress & Equilibre",
    coach: "Karim Benali",
    date: "Aujourd'hui",
    time: "18:30 - 19:15",
    location: "Visio privee",
    status: "En attente",
    price: "50 DT",
    type: "Coaching visio",
    channel: "Visio",
    imageTone: "male",
    nextStep: "Validation manuelle du paiement",
    timeline: ["Reservation creee"],
  },
  {
    id: "res-3",
    title: "Live Meditation du soir",
    coach: "Sophie Martin",
    date: "Jeudi 16 mai 2026",
    time: "20:00 - 21:00",
    location: "Live prive",
    status: "Confirmee",
    price: "35 DT",
    type: "Live",
    channel: "YouTube prive",
    nextStep: "Lien d'acces envoye 30 min avant",
    imageTone: "female",
    timeline: ["Reservation creee", "Paiement confirme"],
  },
  {
    id: "res-4",
    title: "Rituel Sommeil Profond",
    coach: "Karim Benali",
    date: "Lundi 6 mai 2026",
    time: "09:00 - 09:45",
    location: "Visio privee",
    status: "Terminee",
    price: "50 DT",
    type: "Coaching visio",
    channel: "Visio",
    imageTone: "male",
    nextStep: "Replay disponible pendant 7 jours",
    timeline: ["Reservation creee", "Paiement confirme", "Rappel WhatsApp envoye", "Seance terminee"],
  },
  {
    id: "res-5",
    title: "Spa Detox Corps & Esprit",
    coach: "Nadia Rahal",
    date: "Vendredi 3 mai 2026",
    time: "14:00 - 15:00",
    location: "Centre de bien-etre Lac 2",
    status: "Annulee",
    price: "95 DT",
    type: "SPA",
    channel: "Presentiel",
    imageTone: "female",
    nextStep: "Reprogrammation recommandee",
    timeline: ["Reservation creee", "Paiement confirme"],
  },
] as const;

export const reservationsSummary = {
  upcoming: [
    { title: "Massage Relaxant Signature", date: "Demain, 10:00" },
    { title: "Coaching Stress & Equilibre", date: "Aujourd'hui, 18:30" },
    { title: "Live Meditation du soir", date: "Jeudi, 20:00" },
  ],
  totalSpent: "410 DT",
  wellnessTime: "18h 20",
  favoriteCoach: "Sophie Martin",
  loyaltyPoints: "250 pts",
} as const;

export const reservationsHistory = [
  {
    title: "Replay live respiration",
    meta: "Replay live",
    date: "Avril 2026",
    status: "Visionne",
  },
  {
    title: "Guide preparation massage",
    meta: "Telechargement",
    date: "Avril 2026",
    status: "PDF telecharge",
  },
  {
    title: "Seance harmonisation douce",
    meta: "Reservation terminee",
    date: "Mars 2026",
    status: "Completee",
  },
] as const;

export const liveSessionsHero = {
  title: "Sessions en direct",
  subtitle:
    "Rejoignez vos accompagnements en ligne, lives guides et seances collectives securisees.",
  badge: "Acces live premium",
  stats: [
    { label: "Sessions reservees", value: "2" },
    { label: "Lives disponibles", value: "3" },
    { label: "Session aujourd'hui", value: "1" },
  ],
} as const;

export const liveSessionFilters = [
  "Toutes",
  "Aujourd'hui",
  "Cette semaine",
  "Reservees",
  "Disponibles",
  "Terminees",
] as const;

export const liveSessionsCatalog = [
  {
    id: "live-1",
    title: "Gestion du stress & equilibre mental",
    coach: "Sophie Martin",
    date: "Aujourd'hui",
    time: "18:00 - 19:00",
    duration: "60 min",
    price: "50 DT",
    seatsLeft: 8,
    filled: 12,
    capacity: 20,
    status: "Reservee",
    primaryAction: "Rejoindre",
    period: "Aujourd'hui",
    imageTone: "female",
  },
  {
    id: "live-2",
    title: "Meditation guidee collective",
    coach: "Nadia Rahal",
    date: "Mercredi 15 mai 2026",
    time: "20:00 - 20:45",
    duration: "45 min",
    price: "35 DT",
    seatsLeft: 5,
    filled: 15,
    capacity: 20,
    status: "Disponible",
    primaryAction: "Reserver",
    period: "Cette semaine",
    imageTone: "female",
  },
  {
    id: "live-3",
    title: "Developpement personnel avance",
    coach: "Karim Benali",
    date: "Jeudi 16 mai 2026",
    time: "19:30 - 20:30",
    duration: "60 min",
    price: "50 DT",
    seatsLeft: 3,
    filled: 17,
    capacity: 20,
    status: "Live maintenant",
    primaryAction: "Rejoindre",
    period: "Cette semaine",
    imageTone: "male",
  },
  {
    id: "live-4",
    title: "Alignement interieur",
    coach: "Sophie Martin",
    date: "Vendredi 17 mai 2026",
    time: "17:00 - 17:45",
    duration: "45 min",
    price: "40 DT",
    seatsLeft: 9,
    filled: 11,
    capacity: 20,
    status: "Disponible",
    primaryAction: "Reserver",
    period: "Cette semaine",
    imageTone: "female",
  },
  {
    id: "live-5",
    title: "Respiration & ancrage",
    coach: "Karim Benali",
    date: "Lundi 6 mai 2026",
    time: "08:30 - 09:00",
    duration: "30 min",
    price: "30 DT",
    seatsLeft: 0,
    filled: 20,
    capacity: 20,
    status: "Terminee",
    primaryAction: "Voir replay",
    period: "Terminee",
    imageTone: "male",
  },
] as const;

export const myLiveAccess = [
  {
    title: "Gestion du stress & equilibre mental",
    accessUrl: "live.lumina.app/session/sophie-stress",
    whatsappReminder: "Rappel envoye aujourd'hui a 16:00",
    opensAt: "Lien ouvre a 17:45",
    accessStatus: "Pret a rejoindre",
  },
  {
    title: "Meditation guidee collective",
    accessUrl: "live.lumina.app/session/meditation-collective",
    whatsappReminder: "Rappel programme demain a 18:00",
    opensAt: "Lien ouvre a 19:45",
    accessStatus: "Acces planifie",
  },
] as const;

export const liveSessionsSidebarSummary = {
  nextSession: {
    title: "Gestion du stress & equilibre mental",
    date: "Aujourd'hui, 18:00",
    coach: "Sophie Martin",
  },
  checklist: [
    "Verifier votre connexion 10 min avant",
    "Prevoir un endroit calme et de l'eau",
    "Ouvrir le lien prive depuis votre espace client",
  ],
  reminder: "Lien disponible 15 min avant",
} as const;

export const liveAccessSecurity = [
  {
    title: "Lien prive",
    description: "Chaque cliente recoit un acces dedie a sa session reservee.",
  },
  {
    title: "Acces limite au creneau",
    description: "L'entree s'ouvre juste avant le direct puis se ferme apres la session.",
  },
  {
    title: "Rappel WhatsApp",
    description: "Un rappel de preparation et le lien sont envoyes automatiquement.",
  },
  {
    title: "Historique de participation",
    description: "Retrouvez vos lives passes et les replays disponibles en toute simplicite.",
  },
] as const;

export const digitalProductsHero = {
  title: "Produits digitaux",
  subtitle:
    "Retrouvez vos programmes, videos, PDF et meditations guidees dans un espace securise.",
  badge: "Bibliotheque premium",
  stats: [
    { label: "Contenus achetes", value: "3" },
    { label: "Ressources disponibles", value: "6" },
    { label: "Programme en cours", value: "1" },
  ],
} as const;

export const digitalProductFilters = [
  "Tous",
  "Mes contenus",
  "Videos",
  "PDF",
  "Meditations",
  "Bundles",
] as const;

export const myDigitalContents = [
  {
    id: "content-1",
    title: "Programme Detox 7 jours",
    category: "Programme",
    progress: 68,
    accessStatus: "Acces ouvert",
    image: "/images/products/img3.jpeg",
    format: "Video",
    cta: "Acceder",
  },
  {
    id: "content-2",
    title: "Ebook : Esprit Positif",
    category: "PDF",
    progress: 45,
    accessStatus: "PDF telecharge",
    image: "/images/textures/img6.jpeg",
    format: "PDF",
    cta: "Acceder",
    secondaryCta: "Telecharger",
  },
  {
    id: "content-3",
    title: "Meditations guidees",
    category: "Meditations",
    progress: 82,
    accessStatus: "Derniere ecoute hier",
    image: "/images/products/img3.jpeg",
    format: "Audio",
    cta: "Acceder",
  },
] as const;

export const digitalMarketplaceProducts = [
  {
    id: "market-1",
    title: "Guide Alignement interieur",
    category: "PDF",
    description: "Un support clair pour realigner vos priorites et retrouver de la douceur au quotidien.",
    price: "18 DT",
    image: "/images/textures/img6.jpeg",
  },
  {
    id: "market-2",
    title: "Pack Serenite",
    category: "Bundle",
    description: "Une selection de ressources anti-stress pour relacher le mental et apaiser le corps.",
    price: "42 DT",
    image: "/images/products/img3.jpeg",
  },
  {
    id: "market-3",
    title: "Rituel anti-stress",
    category: "Videos",
    description: "Des pratiques simples pour reguler vos tensions en quelques minutes par jour.",
    price: "25 DT",
    image: "/images/products/img3.jpeg",
  },
  {
    id: "market-4",
    title: "Respiration consciente",
    category: "Meditations",
    description: "Un module guide pour retrouver l'ancrage et relancer votre energie.",
    price: "16 DT",
    image: "/images/textures/img6.jpeg",
  },
  {
    id: "market-5",
    title: "Programme sommeil doux",
    category: "Videos",
    description: "Une routine du soir premium pour preparer un sommeil plus stable et plus reparateur.",
    price: "34 DT",
    image: "/images/products/img3.jpeg",
  },
  {
    id: "market-6",
    title: "Bundle energie positive",
    category: "Bundles",
    description: "Un assortiment wellness complet avec video, meditation et PDF d'accompagnement.",
    price: "49 DT",
    image: "/images/textures/img6.jpeg",
  },
] as const;

export const digitalProductsSidebarSummary = {
  recommended: {
    title: "Pack Serenite",
    category: "Bundle premium",
    reason: "Ideal pour prolonger vos dernieres seances anti-stress.",
  },
  lastAccess: {
    title: "Programme Detox 7 jours",
    detail: "Module 5 consulte aujourd'hui a 08:45",
  },
  paymentNote: "Paiement manuel possible avec validation admin rapide.",
} as const;

export const afterPurchaseItems = [
  {
    title: "Acces immediat apres paiement online",
    description: "Vos contenus s'ouvrent directement apres confirmation du paiement securise.",
  },
  {
    title: "Validation admin si paiement manuel",
    description: "Une fois verifie, votre acces est active depuis votre espace client.",
  },
  {
    title: "Streaming video",
    description: "Regardez vos programmes et vos videos a votre rythme sur tous vos appareils.",
  },
  {
    title: "Telechargement PDF",
    description: "Conservez vos guides et supports pour y revenir quand vous le souhaitez.",
  },
] as const;

export const purchasesHero = {
  title: "Mes achats",
  subtitle: "Consultez vos derniers achats, vos acces digitaux et vos paiements.",
  badge: "Historique premium",
  stats: [
    { label: "Achats au total", value: "3" },
    { label: "Contenus accessibles", value: "2" },
    { label: "Paiement en validation", value: "1" },
  ],
} as const;

export const purchaseFilters = [
  "Tous",
  "Payes",
  "En validation",
  "Digitaux",
  "Sessions",
] as const;

export const purchases = [
  {
    id: "purchase-1",
    title: "Meditations guidees",
    type: "Produit digital",
    date: "12 mai 2026",
    price: "35 TND",
    status: "Paye",
    primaryAction: "Acceder",
  },
  {
    id: "purchase-2",
    title: "Session coaching visio",
    type: "Visio",
    date: "10 mai 2026",
    price: "50 TND",
    status: "Paye",
    primaryAction: "Voir reservation",
  },
  {
    id: "purchase-3",
    title: "Rituel anti-stress",
    type: "PDF",
    date: "08 mai 2026",
    price: "25 TND",
    status: "En validation",
    primaryAction: "Details",
  },
] as const;

export const purchasesSidebarSummary = {
  totalSpent: "110 TND",
  lastPurchase: "Meditations guidees",
  favoritePaymentMethod: "Flouci",
} as const;

export const accessAndInvoicesItems = [
  {
    title: "Acces immediat apres paiement confirme",
    description: "Vos contenus et vos seances s'activent des validation du paiement.",
  },
  {
    title: "Factures bientot disponibles",
    description: "Vos justificatifs seront centralises dans cet espace client.",
  },
  {
    title: "Paiement manuel valide par admin",
    description: "Notre equipe verifie rapidement vos paiements manuels avant activation.",
  },
] as const;

export const loyaltyHero = {
  title: "Programme fidelite",
  subtitle:
    "Suivez votre progression, debloquez des avantages et continuez votre parcours bien-etre.",
  badge: "Wellness rewards",
  stats: [
    { label: "Points fidelite", value: "250" },
    { label: "Niveau actuel", value: "Argent" },
    { label: "Recompenses disponibles", value: "3" },
    { label: "Seances realisees", value: "12" },
  ],
  tiers: [
    { label: "Argent", threshold: "250 pts" },
    { label: "Or", threshold: "300 pts" },
    { label: "Platinum", threshold: "500 pts" },
  ],
  progress: 62,
} as const;

export const loyaltyBenefits = [
  "Reduction sessions",
  "Acces prioritaire lives",
  "Contenus exclusifs",
] as const;

export const earnPointsItems = [
  {
    title: "Reserver une seance",
    description: "Cumulez des points a chaque reservation wellness validee.",
    points: "+50 pts",
  },
  {
    title: "Participer a un live",
    description: "Chaque session collective suivie renforce votre progression.",
    points: "+20 pts",
  },
  {
    title: "Acheter un produit digital",
    description: "Vos achats premium activent aussi des avantages fidelite.",
    points: "+30 pts",
  },
  {
    title: "Inviter un ami",
    description: "Partagez l'experience wellness et soyez recompensee.",
    points: "+40 pts",
  },
  {
    title: "Completer une serie bien-etre",
    description: "La regularite dans vos rituels unlocke des points bonus.",
    points: "+25 pts",
  },
] as const;

export const loyaltyRewards = [
  {
    title: "10% reduction SPA",
    pointsRequired: "200 pts",
    status: "Disponible",
    visual: "sparkle",
  },
  {
    title: "Seance meditation offerte",
    pointsRequired: "250 pts",
    status: "Disponible",
    visual: "lotus",
  },
  {
    title: "Acces replay premium",
    pointsRequired: "220 pts",
    status: "Disponible",
    visual: "play",
  },
  {
    title: "Ebook exclusif",
    pointsRequired: "320 pts",
    status: "Verrouille",
    visual: "book",
  },
] as const;

export const loyaltyHistory = [
  { title: "+50 points reservation", detail: "Massage Relaxant Signature confirme" },
  { title: "+20 points live collectif", detail: "Participation au live meditation du soir" },
  { title: "+30 points achat digital", detail: "Pack Serenite achete et active" },
  { title: "Recompense utilisee", detail: "Reduction SPA appliquee sur votre derniere seance" },
] as const;

export const loyaltySidebarSummary = {
  currentLevel: "Argent",
  nextReward: "Seance meditation offerte",
  advice: "Encore 50 points pour debloquer Or",
} as const;

export const loyaltyMotivation = {
  quote: "Chaque rituel compte. Votre constance devient votre plus belle energie.",
  streak: "7 jours",
  progress: "82% de votre objectif mensuel",
} as const;

export const profileHero = {
  title: "Mon profil",
  subtitle:
    "Personnalisez votre experience bien-etre et gerez vos informations personnelles.",
  badge: "Espace personnel",
  stats: [
    { label: "Membre depuis", value: "Janvier 2026" },
    { label: "Niveau fidelite", value: "Argent" },
    { label: "Seances realisees", value: "12" },
    { label: "Programmes suivis", value: "3" },
  ],
} as const;

export const profileCard = {
  name: "Sarah Dali",
  firstName: "Sarah",
  lastName: "Dali",
  email: "sarah.dali@email.com",
  whatsapp: "+216 99 123 456",
  city: "Tunis, Tunisie",
  birthDate: "14/09/1993",
  language: "Francais",
  bio: "Je cultive des rituels simples pour retrouver de la clarte, de l'energie et un meilleur equilibre interieur.",
} as const;

export const securityItems = [
  {
    title: "Mot de passe",
    description: "Derniere mise a jour il y a 2 mois.",
    action: "Changer mot de passe",
  },
  {
    title: "Connexion Google",
    description: "Compte Google connecte pour un acces rapide et securise.",
    action: "Gerer la connexion",
  },
  {
    title: "Securite du compte",
    description: "Aucune activite inhabituelle detectee sur votre espace.",
    action: "Verifier",
  },
  {
    title: "Sessions actives",
    description: "2 appareils connectes recemment a votre compte.",
    action: "Voir les sessions",
  },
] as const;

export const notificationSettings = [
  { label: "Rappels WhatsApp", enabled: true },
  { label: "Emails de reservation", enabled: true },
  { label: "Notifications live", enabled: true },
  { label: "Nouveautes produits digitaux", enabled: false },
  { label: "Programme fidelite", enabled: true },
] as const;

export const wellnessPreferences = [
  "Gestion du stress",
  "Sommeil",
  "Meditation",
  "Energie",
  "Developpement personnel",
] as const;

export const accountHistory = [
  { title: "Compte cree", detail: "Bienvenue dans votre espace wellness premium." },
  { title: "Premiere reservation", detail: "Massage Relaxant Signature reserve avec succes." },
  { title: "Premier live rejoint", detail: "Participation au live respiration guidee." },
  { title: "Premier achat digital", detail: "Ebook Esprit Positif active dans votre bibliotheque." },
] as const;

export const profileSidebarSummary = {
  loyaltyLevel: "Argent",
  nextReward: "Seance meditation offerte",
  nextReservation: "Massage Relaxant Signature - Demain a 10:00",
} as const;

export const appearanceSettings = [
  { label: "Mode clair", enabled: true },
  { label: "Ambiance douce", enabled: true },
  { label: "Notifications sonores", enabled: false },
] as const;
