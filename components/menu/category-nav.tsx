"use client";

import { cn } from "@/lib/utils";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { useScrollSpy } from "@/lib/hooks/use-scroll-spy";
import { categories } from "@/data/categories";

export function CategoryNav() {
  const { locale } = useLocale();
  const ids = categories.map((c) => c.id);
  const activeId = useScrollSpy(ids);

  return (
    <div className="sticky top-16 z-30 -mx-5 glass border-b border-border/80 px-5 py-3 sm:-mx-8 sm:px-8">
      <div className="scrollbar-none flex gap-2 overflow-x-auto">
        {categories.map((category) => {
          const Icon = category.icon;
          const active = category.id === activeId;
          return (
            <a
              key={category.id}
              href={`#${category.id}`}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(category.id)?.scrollIntoView({ behavior: "smooth" });
              }}
              className={cn(
                "flex shrink-0 items-center gap-1.5 rounded-full border border-border px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-colors",
                active
                  ? "border-accent bg-accent text-accent-foreground"
                  : "text-foreground/70 hover:border-accent/50 hover:text-foreground",
              )}
            >
              <Icon className="size-3.5" strokeWidth={1.75} />
              {category.label[locale]}
            </a>
          );
        })}
      </div>
    </div>
  );
}
