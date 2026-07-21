"use client";

import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useLocale } from "@/lib/i18n/LocaleContext";

export function SearchBar({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  const { t } = useLocale();

  return (
    <div className="relative">
      <Search className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={t.common.searchPlaceholder}
        aria-label={t.common.search}
        className="h-11 rounded-full border-border bg-card ps-10 pe-10 text-sm shadow-none"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label={t.common.clearAll}
          className="absolute end-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
        >
          <X className="size-4" />
        </button>
      )}
    </div>
  );
}
