"use client";

import { useMemo, useState } from "react";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { allMenuItems } from "@/data/menu";
import { categories } from "@/data/categories";
import type { CategoryGroup } from "@/types/menu";
import { SearchBar } from "./search-bar";
import { FilterBar, type MenuFilterState } from "./filter-bar";
import { CategoryNav } from "./category-nav";
import { MenuSection } from "./menu-section";
import { EmptyState } from "./empty-state";

const GROUP_ORDER: CategoryGroup[] = ["drinks", "bakery", "dessentials"];

function getPriceBounds(): [number, number] {
  const prices = allMenuItems.map((i) => i.price);
  return [Math.min(...prices), Math.max(...prices)];
}

const BOUNDS = getPriceBounds();

export function MenuExperience() {
  const { locale, t } = useLocale();
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState<MenuFilterState>({
    categoryId: "all",
    priceRange: BOUNDS,
    vegetarianOnly: false,
    bestSellers: false,
    newItems: false,
  });

  const isActive =
    search !== "" ||
    filters.categoryId !== "all" ||
    filters.vegetarianOnly ||
    filters.bestSellers ||
    filters.newItems ||
    filters.priceRange[0] !== BOUNDS[0] ||
    filters.priceRange[1] !== BOUNDS[1];

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();
    return allMenuItems.filter((item) => {
      if (filters.categoryId !== "all" && item.categoryId !== filters.categoryId) return false;
      if (item.price < filters.priceRange[0] || item.price > filters.priceRange[1]) return false;
      if (filters.vegetarianOnly && !item.badges?.includes("vegetarian")) return false;
      if (filters.bestSellers && !item.badges?.includes("popular")) return false;
      if (filters.newItems && !item.badges?.includes("new")) return false;
      if (query) {
        const haystack = `${item.name[locale]} ${item.description[locale]}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });
  }, [search, filters, locale]);

  const handleClearAll = () => {
    setSearch("");
    setFilters({
      categoryId: "all",
      priceRange: BOUNDS,
      vegetarianOnly: false,
      bestSellers: false,
      newItems: false,
    });
  };

  return (
    <div className="pb-24">
      <Container className="pt-14 sm:pt-20">
        <SectionHeading
          eyebrow={t.sections.menuEyebrow}
          title={t.sections.menuTitle}
          subtitle={t.sections.menuSubtitle}
        />

        <div className="mx-auto mt-10 flex max-w-2xl flex-col gap-4">
          <SearchBar value={search} onChange={setSearch} />
          <FilterBar
            filters={filters}
            setFilters={setFilters}
            bounds={BOUNDS}
            isActive={isActive}
            onClearAll={handleClearAll}
          />
        </div>
      </Container>

      <Container className="mt-10">
        <CategoryNav />
        {filteredItems.length === 0 ? (
          <div className="pt-10">
            <EmptyState />
          </div>
        ) : (
          GROUP_ORDER.map((group) => {
            const groupCategories = categories.filter((c) => c.group === group);
            const groupCount = filteredItems.filter((i) =>
              groupCategories.some((c) => c.id === i.categoryId),
            ).length;
            if (groupCount === 0) return null;

            return (
              <div key={group} id={group} className="scroll-mt-36">
                {groupCategories.map((category) => (
                  <MenuSection
                    key={category.id}
                    category={category}
                    items={filteredItems.filter((i) => i.categoryId === category.id)}
                  />
                ))}
              </div>
            );
          })
        )}
      </Container>
    </div>
  );
}
