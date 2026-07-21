"use client";

import { Heart } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { useFavorites } from "@/lib/hooks/use-favorites";
import { useLocale } from "@/lib/i18n/LocaleContext";

export function FavoriteButton({
  slug,
  name,
  className,
}: {
  slug: string;
  name: string;
  className?: string;
}) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { t } = useLocale();
  const active = isFavorite(slug);

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        const added = toggleFavorite(slug);
        toast(added ? t.common.savedToFavorites : t.common.removedFromFavorites, {
          description: name,
        });
      }}
      aria-pressed={active}
      aria-label={active ? t.common.saved : t.common.save}
      className={cn(
        "flex size-9 items-center justify-center rounded-full border border-border bg-background/80 backdrop-blur transition-colors hover:border-accent",
        active && "border-accent text-accent",
        className,
      )}
    >
      <Heart className={cn("size-4 transition-all", active && "fill-accent text-accent")} />
    </button>
  );
}
