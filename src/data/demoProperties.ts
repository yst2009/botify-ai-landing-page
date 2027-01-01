import { PROPERTY_A_IMAGES, type DemoImageAsset } from "./demoAssets";
import type { Lang } from "../lib/i18n";

export type DemoProperty = {
  id: string;
  title: string;
  location: string;
  price: number;
  area: number;
  bedrooms: number;
  bathrooms: number;
  finishing: string;
  paymentMethod: string;
  downPayment: number;
  monthlyInstallment: number;
  images: DemoImageAsset[];
};

type PropertyBase = Omit<DemoProperty, "title" | "location" | "finishing" | "paymentMethod">;

type PropertyCopy = Pick<
  DemoProperty,
  "title" | "location" | "finishing" | "paymentMethod"
>;

const PROPERTY_BASE: PropertyBase[] = [
  {
    id: "tagamoa-160",
    price: 4_500_000,
    area: 160,
    bedrooms: 3,
    bathrooms: 2,
    downPayment: 1_500_000,
    monthlyInstallment: 35_714,
    images: PROPERTY_A_IMAGES,
  },
  {
    id: "tagamoa-185",
    price: 5_500_000,
    area: 185,
    bedrooms: 3,
    bathrooms: 3,
    downPayment: 1_750_000,
    monthlyInstallment: 44_643,
    images: [],
  },
  {
    id: "rehab-145",
    price: 4_900_000,
    area: 145,
    bedrooms: 3,
    bathrooms: 2,
    downPayment: 1_450_000,
    monthlyInstallment: 35_938,
    images: [],
  },
];

const PROPERTY_COPY: Record<string, Record<Lang, PropertyCopy>> = {
  "tagamoa-160": {
    ar: {
      title: "شقة 160م — التجمع الخامس",
      location: "التجمع الخامس، القاهرة الجديدة",
      finishing: "تشطيب كامل",
      paymentMethod: "تقسيط على 7 سنوات",
    },
    en: {
      title: "160 sqm apartment — Fifth Settlement",
      location: "Fifth Settlement, New Cairo",
      finishing: "Fully finished",
      paymentMethod: "7-year installments",
    },
  },
  "tagamoa-185": {
    ar: {
      title: "شقة 185م — كمبوند في التجمع الخامس",
      location: "التجمع الخامس، القاهرة الجديدة",
      finishing: "تشطيب كامل",
      paymentMethod: "تقسيط على 7 سنوات",
    },
    en: {
      title: "185 sqm apartment — Compound in Fifth Settlement",
      location: "Fifth Settlement, New Cairo",
      finishing: "Fully finished",
      paymentMethod: "7-year installments",
    },
  },
  "rehab-145": {
    ar: {
      title: "شقة 145م — الرحاب",
      location: "مدينة الرحاب، القاهرة الجديدة",
      finishing: "تشطيب كامل",
      paymentMethod: "تقسيط على 8 سنوات",
    },
    en: {
      title: "145 sqm apartment — Rehab City",
      location: "Rehab City, New Cairo",
      finishing: "Fully finished",
      paymentMethod: "8-year installments",
    },
  },
};

function localize(base: PropertyBase, lang: Lang): DemoProperty {
  return {
    ...base,
    ...(PROPERTY_COPY[base.id]?.[lang] ?? PROPERTY_COPY[base.id]?.ar),
  };
}

/** Central demo inventory used by every scenario, card, gallery and comparison. */
export function getDemoProperties(lang: Lang = "ar"): DemoProperty[] {
  return PROPERTY_BASE.map((base) => localize(base, lang));
}

export function getDemoProperty(id: string, lang: Lang = "ar"): DemoProperty {
  const base = PROPERTY_BASE.find((property) => property.id === id);
  if (!base) {
    throw new Error(`Unknown demo property: ${id}`);
  }
  return localize(base, lang);
}
