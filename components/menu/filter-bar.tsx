"use client";

import { SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { formatPrice } from "@/lib/utils/format-price";
import { categories } from "@/data/categories";
import type { CategoryId } from "@/types/menu";

export interface MenuFilterState {
  categoryId: CategoryId | "all";
  priceRange: [number, number];
  vegetarianOnly: boolean;
  bestSellers: boolean;
  newItems: boolean;
}

export function FilterBar({
  filters,
  setFilters,
  bounds,
  isActive,
  onClearAll,
}: {
  filters: MenuFilterState;
  setFilters: (updater: (prev: MenuFilterState) => MenuFilterState) => void;
  bounds: [number, number];
  isActive: boolean;
  onClearAll: () => void;
}) {
  const { locale, t } = useLocale();
  const [min, max] = bounds;

  return (
    <div className="flex flex-col gap-4 rounded-3xl border border-border bg-card p-4 sm:p-5">
      <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
        <SlidersHorizontal className="size-4" />
        {t.common.filters}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-medium text-muted-foreground">{t.common.category}</span>
          <Select
            value={filters.categoryId}
            onValueChange={(value) =>
              setFilters((prev) => ({ ...prev, categoryId: value as CategoryId | "all" }))
            }
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder={t.common.allCategories} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t.common.allCategories}</SelectItem>
              {categories.map((c) => (
                <SelectItem key={c.id} value={c.id}>
                  {c.label[locale]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-1.5 sm:col-span-2 lg:col-span-2">
          <span className="text-xs font-medium text-muted-foreground">
            {t.common.price}: {formatPrice(filters.priceRange[0])} – {formatPrice(filters.priceRange[1])}
          </span>
          <Slider
            min={min}
            max={max}
            step={500}
            value={filters.priceRange}
            onValueChange={(value) => {
              if (Array.isArray(value)) {
                setFilters((prev) => ({ ...prev, priceRange: [value[0], value[1]] }));
              }
            }}
            className="py-2.5"
          />
        </div>

        <div className="flex items-center justify-between gap-2 sm:col-span-2 lg:col-span-1">
          <label htmlFor="vegetarian-only" className="text-xs font-medium text-muted-foreground">
            {t.common.vegetarianOnly}
          </label>
          <Switch
            id="vegetarian-only"
            checked={filters.vegetarianOnly}
            onCheckedChange={(checked: boolean) =>
              setFilters((prev) => ({ ...prev, vegetarianOnly: checked }))
            }
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <ToggleChip
          active={filters.bestSellers}
          label={t.common.bestSellers}
          onClick={() => setFilters((prev) => ({ ...prev, bestSellers: !prev.bestSellers }))}
        />
        <ToggleChip
          active={filters.newItems}
          label={t.common.newItems}
          onClick={() => setFilters((prev) => ({ ...prev, newItems: !prev.newItems }))}
        />
        {isActive && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearAll}
            className="ms-auto gap-1 rounded-full text-muted-foreground hover:text-foreground"
          >
            <X className="size-3.5" />
            {t.common.clearAll}
          </Button>
        )}
      </div>
    </div>
  );
}

function ToggleChip({
  active,
  label,
  onClick,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={
        active
          ? "rounded-full border border-accent bg-accent px-3.5 py-1.5 text-sm font-medium text-accent-foreground transition-colors"
          : "rounded-full border border-border px-3.5 py-1.5 text-sm font-medium text-foreground/70 transition-colors hover:border-accent/50 hover:text-foreground"
      }
    >
      {label}
    </button>
  );
}
