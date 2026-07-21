"use client";

import { SearchX } from "lucide-react";
import { useLocale } from "@/lib/i18n/LocaleContext";

export function EmptyState() {
  const { t } = useLocale();

  return (
    <div className="flex flex-col items-center gap-3 rounded-3xl border border-dashed border-border py-20 text-center">
      <SearchX className="size-8 text-muted-foreground" strokeWidth={1.5} />
      <p className="font-heading text-lg font-semibold">{t.common.noResultsTitle}</p>
      <p className="max-w-sm text-sm text-muted-foreground">{t.common.noResultsBody}</p>
    </div>
  );
}
