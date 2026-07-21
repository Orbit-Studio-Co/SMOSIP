import {
  Coffee,
  Snowflake,
  Leaf,
  CupSoda,
  Milk,
  Citrus,
  CakeSlice,
  Croissant,
  Wheat,
  EggFried,
  Salad,
  IceCreamBowl,
} from "lucide-react";
import type { Category } from "@/types/menu";

export const categories: Category[] = [
  {
    id: "coffee",
    group: "drinks",
    icon: Coffee,
    label: { en: "Coffee", ku: "قاوە", tr: "Kahve" },
  },
  {
    id: "iced-coffee",
    group: "drinks",
    icon: Snowflake,
    label: { en: "Iced Coffee", ku: "قاوەی سارد", tr: "Buzlu Kahve" },
  },
  {
    id: "tea",
    group: "drinks",
    icon: Leaf,
    label: { en: "Tea", ku: "چا", tr: "Çay" },
  },
  {
    id: "refreshers",
    group: "drinks",
    icon: CupSoda,
    label: { en: "Refreshers", ku: "خواردنەوەی ئارامبەخش", tr: "Ferahlatıcılar" },
  },
  {
    id: "milkshakes",
    group: "drinks",
    icon: Milk,
    label: { en: "Milkshakes", ku: "میلکشەیک", tr: "Milkshake" },
  },
  {
    id: "smoothies",
    group: "drinks",
    icon: Citrus,
    label: { en: "Smoothies", ku: "سمووزی", tr: "Smoothie" },
  },
  {
    id: "cakes",
    group: "dessentials",
    icon: CakeSlice,
    label: { en: "Cakes", ku: "کێک", tr: "Pastalar" },
  },
  {
    id: "bakery",
    group: "bakery",
    icon: Croissant,
    label: { en: "Bakery", ku: "نانەوایی", tr: "Fırın" },
  },
  {
    id: "artisan-bread",
    group: "bakery",
    icon: Wheat,
    label: { en: "Artisan Bread", ku: "نانی دەستکرد", tr: "El Yapımı Ekmek" },
  },
  {
    id: "breakfast",
    group: "bakery",
    icon: EggFried,
    label: { en: "Breakfast", ku: "نانی بەیانی", tr: "Kahvaltı" },
  },
  {
    id: "light-meals",
    group: "bakery",
    icon: Salad,
    label: { en: "Light Meals", ku: "خواردنی سووک", tr: "Hafif Yemekler" },
  },
  {
    id: "desserts",
    group: "dessentials",
    icon: IceCreamBowl,
    label: { en: "Desserts", ku: "شیرینی", tr: "Tatlılar" },
  },
];

export const categoryGroups: { id: "drinks" | "bakery" | "dessentials"; anchor: string }[] = [
  { id: "drinks", anchor: "drinks" },
  { id: "bakery", anchor: "bakery" },
  { id: "dessentials", anchor: "dessentials" },
];
