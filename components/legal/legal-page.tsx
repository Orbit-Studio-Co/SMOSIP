"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/shared/container";
import { useLocale } from "@/lib/i18n/LocaleContext";

export function LegalPage({ variant }: { variant: "privacy" | "terms" }) {
  const { t } = useLocale();
  const title = variant === "privacy" ? t.legal.privacyTitle : t.legal.termsTitle;
  const body = variant === "privacy" ? t.legal.privacyBody : t.legal.termsBody;

  return (
    <Container className="max-w-2xl py-20 sm:py-28">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4 rtl:rotate-180" />
        {t.legal.backHome}
      </Link>
      <h1 className="mt-6 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h1>
      <p className="mt-6 text-pretty leading-relaxed text-muted-foreground">{body}</p>
    </Container>
  );
}
