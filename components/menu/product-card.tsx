"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { ProductMedia } from "./product-media";
import { FavoriteButton } from "./favorite-button";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { formatPrice } from "@/lib/utils/format-price";
import type { MenuItem } from "@/types/menu";

export function ProductCard({ item }: { item: MenuItem }) {
  const { locale, t } = useLocale();

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-shadow hover:shadow-soft-lg"
    >
      <div className="relative">
        <ProductMedia
          item={item}
          className="flex h-36 w-full items-center justify-center transition-transform duration-500 ease-out group-hover:scale-[1.03] sm:h-40"
        />
        <FavoriteButton
          slug={item.slug}
          name={item.name[locale]}
          className="absolute end-3 top-3"
        />
        {item.badges && item.badges.length > 0 && (
          <div className="absolute start-3 top-3 flex flex-wrap gap-1.5">
            {item.badges.map((badge) => (
              <Badge
                key={badge}
                className="rounded-full border-0 bg-background/85 text-[11px] font-medium text-foreground backdrop-blur"
              >
                {badge === "popular"
                  ? t.common.popular
                  : badge === "vegetarian"
                    ? t.common.vegetarian
                    : t.common.newBadge}
              </Badge>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-heading text-base font-semibold leading-snug text-balance">
            {item.name[locale]}
          </h3>
        </div>
        <p className="line-clamp-2 flex-1 text-sm text-muted-foreground">
          {item.description[locale]}
        </p>
        <p className="mt-2 text-sm font-semibold text-accent">{formatPrice(item.price)}</p>
      </div>
    </motion.article>
  );
}
