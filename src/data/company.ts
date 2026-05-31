import {
  BadgeCheck,
  BarChart3,
  BriefcaseBusiness,
  Factory,
  Handshake,
  Leaf,
  Milk,
  ShieldCheck,
  Sprout,
  Tractor,
  Warehouse,
  Wheat,
  type LucideIcon,
} from "lucide-react";

export const companyFacts = {
  registeredYear: "2013",
  ogrn: "1133668006240",
  grn: "1133668006240 от 07.02.2013",
  address: "397468, Воронежская область, Таловский район, п. Казанка, ул. Центральная, д. 36",
  director: "Дьячков Сергей Иванович",
  inn: "3629100742",
  kpp: "362901001",
  charterCapital: "278 463 рублей",
  revenue2024: "222 500 тыс. руб.",
  netProfit2024: "25 308 тыс. руб.",
  equityShare: "88,7%",
  fixedAssets: "220 646 тыс. руб.",
  stocks: "152 233 тыс. руб.",
};

export const activityCodes = [
  "01.11.2 — выращивание зернобобовых культур",
  "01.11.3 — выращивание семян масличных культур",
  "01.13.51 — выращивание сахарной свёклы",
  "01.41 — разведение молочного КРС, производство сырого молока",
  "01.42 — разведение прочих пород КРС и буйволов",
  "01.43.1 — разведение лошадей, ослов, мулов",
  "46.2 — торговля оптовая сельхозсырьём и животными",
  "46.21.13 — торговля оптовая масличными семенами",
  "46.21.19 — торговля оптовая прочим сельхозсырьём",
  "47.9 — торговля розничная вне магазинов",
];

export const activityCodesEn = [
  "01.11.2 — cultivation of leguminous crops",
  "01.11.3 — cultivation of oilseed crops",
  "01.13.51 — cultivation of sugar beet",
  "01.41 — dairy cattle breeding and raw milk production",
  "01.42 — breeding of other cattle and buffaloes",
  "01.43.1 — breeding of horses, donkeys and mules",
  "46.2 — wholesale trade in agricultural raw materials and live animals",
  "46.21.13 — wholesale trade in oilseeds",
  "46.21.19 — wholesale trade in other agricultural raw materials",
  "47.9 — retail trade outside stores",
];

export type Direction = {
  id: "grain" | "legumes" | "oilseeds" | "sugarBeet" | "milk" | "trade";
  icon: LucideIcon;
  visualClass: string;
  image: string;
};

export const directions: Direction[] = [
  {
    id: "grain",
    icon: Wheat,
    visualClass: "visual-grain",
    image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=1100&q=82",
  },
  {
    id: "legumes",
    icon: Sprout,
    visualClass: "visual-legumes",
    image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Soja_fg01.jpg",
  },
  {
    id: "oilseeds",
    icon: Leaf,
    visualClass: "visual-oilseeds",
    image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Sunflower_sky_backdrop.jpg",
  },
  {
    id: "sugarBeet",
    icon: Tractor,
    visualClass: "visual-sugar-beet",
    image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Sugar_beet_field_%2851718184156%29.jpg",
  },
  {
    id: "milk",
    icon: Milk,
    visualClass: "visual-milk",
    image: "https://images.unsplash.com/photo-1527153857715-3908f2bae5e8?auto=format&fit=crop&w=1100&q=82",
  },
  {
    id: "trade",
    icon: Warehouse,
    visualClass: "visual-trade",
    image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Grain_elevator_Claremont,_Minnesota_5.jpg",
  },
];

export const pagePhotos = {
  aboutScale: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=82",
  aboutMachinery: "https://images.unsplash.com/photo-1560493676-04071c5f467b?auto=format&fit=crop&w=1200&q=82",
  aboutDairy: "https://images.unsplash.com/photo-1527153857715-3908f2bae5e8?auto=format&fit=crop&w=1200&q=82",
  suppliers: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1400&q=82",
  careers: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1400&q=82",
};

export const advantageKeys = [
  { key: "stableProduction", icon: Factory },
  { key: "broadProfile", icon: BarChart3 },
  { key: "responsiblePartnership", icon: Handshake },
  { key: "ruralDevelopment", icon: Sprout },
  { key: "qualityControl", icon: BadgeCheck },
] as const;

export const supplierPrincipleKeys = ["transparent", "documents", "longTerm", "customTerms"] as const;

export const supplierStepKeys = [
  { key: "request", icon: ShieldCheck },
  { key: "agreement", icon: Handshake },
  { key: "delivery", icon: Tractor },
] as const;

export type Vacancy = {
  id: "agronomist" | "machineOperator" | "accountingSpecialist" | "livestockSpecialist";
  category: "crop" | "livestock" | "administrative";
};

export const vacancies: Vacancy[] = [
  { id: "agronomist", category: "crop" },
  { id: "machineOperator", category: "crop" },
  { id: "accountingSpecialist", category: "administrative" },
  { id: "livestockSpecialist", category: "livestock" },
];

export const careerBenefitKeys = [
  { key: "mentoring", icon: BriefcaseBusiness },
  { key: "production", icon: Tractor },
  { key: "responsibility", icon: BadgeCheck },
] as const;
