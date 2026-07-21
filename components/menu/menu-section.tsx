"use client";

import type { Category, MenuItem } from "@/types/menu";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { AnimatedInView } from "@/components/shared/animated-in-view";
import { MenuGrid } from "./menu-grid";

export function MenuSection({ category, items }: { category: Category; items: MenuItem[] }) {
  const { locale } = useLocale();
  const Icon = category.icon;

  if (items.length === 0) return null;

  return (
    <section id={category.id} className="scroll-mt-36 py-10">
      <AnimatedInView className="mb-6 flex items-center gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
          <Icon className="size-5" strokeWidth={1.75} />
        </span>
        <h3 className="font-heading text-2xl font-semibold tracking-tight">
          {category.label[locale]}
        </h3>
      </AnimatedInView>
      <MenuGrid items={items} />
    </section>
  );
}
