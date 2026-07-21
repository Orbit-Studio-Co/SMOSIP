import type { LucideIcon } from "lucide-react";
import type { LocalizedText } from "./i18n";

export type Badge = "popular" | "vegetarian" | "new";

export type CategoryId =
  | "coffee"
  | "iced-coffee"
  | "tea"
  | "refreshers"
  | "milkshakes"
  | "smoothies"
  | "cakes"
  | "bakery"
  | "artisan-bread"
  | "breakfast"
  | "light-meals"
  | "desserts";

export type CategoryGroup = "drinks" | "bakery" | "dessentials";

export interface MenuItem {
  slug: string;
  categoryId: CategoryId;
  name: LocalizedText;
  description: LocalizedText;
  price: number;
  image?: string;
  badges?: Badge[];
}

export interface Category {
  id: CategoryId;
  group: CategoryGroup;
  label: LocalizedText;
  icon: LucideIcon;
}
