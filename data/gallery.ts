import type { LocalizedText } from "@/types/i18n";

export type GalleryCategory =
  | "coffee"
  | "bakery"
  | "interior"
  | "cakes"
  | "baristas"
  | "bread"
  | "desserts";

export interface GalleryItem {
  id: string;
  category: GalleryCategory;
  height: "short" | "medium" | "tall";
  label: LocalizedText;
}

export const galleryItems: GalleryItem[] = [
  { id: "g1", category: "interior", height: "tall", label: { en: "The dining room", ku: "ژووری دانیشتن", tr: "Oturma alanı" } },
  { id: "g2", category: "coffee", height: "medium", label: { en: "Pulling espresso", ku: "دروستکردنی ئێسپرێسۆ", tr: "Espresso hazırlama" } },
  { id: "g3", category: "bakery", height: "short", label: { en: "Fresh croissants", ku: "کرواسانی تازە", tr: "Taze kruvasanlar" } },
  { id: "g4", category: "cakes", height: "medium", label: { en: "Cake counter", ku: "شوێنی کێک", tr: "Pasta vitrini" } },
  { id: "g5", category: "baristas", height: "tall", label: { en: "Our barista at work", ku: "باریستاکەمان لەکاتی کارکردندا", tr: "Baristamız iş başında" } },
  { id: "g6", category: "bread", height: "short", label: { en: "Sourdough loaves", ku: "نانی ترشک", tr: "Ekşi mayalı somunlar" } },
  { id: "g7", category: "desserts", height: "medium", label: { en: "Plated desserts", ku: "شیرینی ئامادەکراو", tr: "Tabaklanmış tatlılar" } },
  { id: "g8", category: "interior", height: "medium", label: { en: "A quiet corner", ku: "گۆشەیەکی هێمن", tr: "Sakin bir köşe" } },
  { id: "g9", category: "coffee", height: "short", label: { en: "Latte art", ku: "هونەری لاتێ", tr: "Latte sanatı" } },
  { id: "g10", category: "bakery", height: "tall", label: { en: "The bakery case", ku: "دۆلابی نانەوایی", tr: "Fırın vitrini" } },
  { id: "g11", category: "cakes", height: "short", label: { en: "Slice of cake", ku: "پارچەیەک کێک", tr: "Bir dilim pasta" } },
  { id: "g12", category: "desserts", height: "tall", label: { en: "Sweet finish", ku: "کۆتاییەکی شیرین", tr: "Tatlı bir final" } },
];
