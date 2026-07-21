"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { AnimatedInView } from "@/components/shared/animated-in-view";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { allMenuItems } from "@/data/menu";
import { MenuGrid } from "@/components/menu/menu-grid";

const featured = allMenuItems.filter((item) => item.badges?.includes("popular")).slice(0, 6);

export function MenuPreview() {
  const { t } = useLocale();

  return (
    <section className="py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow={t.sections.menuEyebrow}
          title={t.sections.menuTitle}
          subtitle={t.sections.menuSubtitle}
        />

        <div className="mt-12">
          <MenuGrid items={featured} />
        </div>

        <AnimatedInView className="mt-10 flex justify-center">
          <Button
            size="lg"
            variant="outline"
            className="h-12 gap-2 rounded-full px-7 text-base"
            render={<Link href="/menu" />}
            nativeButton={false}
          >
            {t.common.viewFullMenu}
            <ArrowRight className="size-4 rtl:rotate-180" />
          </Button>
        </AnimatedInView>
      </Container>
    </section>
  );
}
