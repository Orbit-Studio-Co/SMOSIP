import type { Dictionary } from "@/lib/i18n/dictionary";

export interface NavLink {
  key: keyof Dictionary["nav"];
  href: string;
}

export const NAV_LINKS: NavLink[] = [
  { key: "home", href: "/" },
  { key: "menu", href: "/menu" },
  { key: "bakery", href: "/menu#bakery" },
  { key: "drinks", href: "/menu#drinks" },
  { key: "dessentials", href: "/menu#dessentials" },
  { key: "about", href: "/#about" },
  { key: "contact", href: "/#contact" },
];
