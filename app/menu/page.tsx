import type { Metadata } from "next";
import { MenuExperience } from "@/components/menu/menu-experience";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Browse the full SMOSIP menu — coffee, iced coffee, tea, refreshers, milkshakes, smoothies, cakes, bakery, artisan bread, breakfast, light meals, and desserts.",
};

export default function MenuPage() {
  return <MenuExperience />;
}
