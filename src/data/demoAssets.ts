/**
 * Media assets for the interactive demo.
 *
 * The three photos below are frames cropped from the real Botify WhatsApp
 * screen recording (`Video Project 2.mp4`) and upscaled for display.
 * The demo has no property video, and the UI does not show one.
 */

import type { Lang } from "../lib/i18n";

export type DemoImageAsset = {
  src: string;
  alt: string;
  altEn: string;
  caption: string;
  captionEn: string;
  width: number;
  height: number;
};

export const PROPERTY_A_IMAGES: DemoImageAsset[] = [
  {
    src: "/demo/property-a/building.webp",
    alt: "واجهة المبنى الخارجية للوحدة",
    altEn: "Exterior facade of the building",
    caption: "واجهة المبنى",
    captionEn: "Building facade",
    width: 896,
    height: 488,
  },
  {
    src: "/demo/property-a/living-room.webp",
    alt: "الصالة الرئيسية في الوحدة",
    altEn: "Main living room of the unit",
    caption: "الصالة الرئيسية",
    captionEn: "Main living room",
    width: 896,
    height: 544,
  },
  {
    src: "/demo/property-a/entrance.webp",
    alt: "مدخل الوحدة من الداخل",
    altEn: "Interior entrance of the unit",
    caption: "مدخل الوحدة",
    captionEn: "Unit entrance",
    width: 896,
    height: 532,
  },
];

export function formatEGP(value: number, lang: Lang = "ar"): string {
  const number = value.toLocaleString("en-US");
  return lang === "en" ? `EGP ${number}` : `${number} جنيه`;
}
