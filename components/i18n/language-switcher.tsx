"use client";

import { Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { LOCALES, LOCALE_LABELS, LOCALE_SHORT } from "@/types/i18n";
import { cn } from "@/lib/utils";

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useLocale();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="sm"
            aria-label={t.common.filters}
            className="gap-1.5 rounded-full px-3 text-foreground/80 hover:text-foreground"
          />
        }
      >
        <Globe className="size-[16px]" />
        <span className="text-xs font-medium tracking-wide">{LOCALE_SHORT[locale]}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-36">
        {LOCALES.map((l) => (
          <DropdownMenuItem
            key={l}
            onClick={() => setLocale(l)}
            className={cn("justify-between", l === locale && "font-medium")}
          >
            {LOCALE_LABELS[l]}
            {l === locale && <span className="text-accent">•</span>}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
