"use client";

import { useState } from "react";
import { Coffee, Croissant, Sofa, CakeSlice, Users, Wheat, IceCreamBowl } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { AnimatedInView } from "@/components/shared/animated-in-view";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { galleryItems, type GalleryCategory, type GalleryItem } from "@/data/gallery";
import { cn } from "@/lib/utils";

const CATEGORY_ICON: Record<GalleryCategory, typeof Coffee> = {
  coffee: Coffee,
  bakery: Croissant,
  interior: Sofa,
  cakes: CakeSlice,
  baristas: Users,
  bread: Wheat,
  desserts: IceCreamBowl,
};

const HEIGHT_CLASS: Record<GalleryItem["height"], string> = {
  short: "h-44",
  medium: "h-56",
  tall: "h-72",
};

const GRADIENTS = [
  "linear-gradient(150deg, var(--accent-soft), var(--muted))",
  "linear-gradient(160deg, var(--muted), var(--accent-soft))",
];

export function MasonryGallery() {
  const { locale, t } = useLocale();
  const [active, setActive] = useState<GalleryItem | null>(null);

  return (
    <section id="gallery" className="scroll-mt-20 py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow={t.sections.galleryEyebrow}
          title={t.sections.galleryTitle}
          subtitle={t.sections.gallerySubtitle}
        />

        <AnimatedInView className="mt-12 columns-2 gap-4 sm:columns-3 [&>*]:mb-4">
          {galleryItems.map((item, i) => {
            const Icon = CATEGORY_ICON[item.category];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActive(item)}
                className={cn(
                  "group relative block w-full break-inside-avoid overflow-hidden rounded-2xl border border-border text-start shadow-soft transition-shadow hover:shadow-soft-lg",
                  HEIGHT_CLASS[item.height],
                )}
                style={{ backgroundImage: GRADIENTS[i % GRADIENTS.length] }}
              >
                <span className="absolute inset-0 flex items-center justify-center">
                  <Icon className="size-8 text-accent/60" strokeWidth={1.5} />
                </span>
                <span className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/60 to-transparent p-3 text-xs font-medium text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  {item.label[locale]}
                </span>
              </button>
            );
          })}
        </AnimatedInView>
      </Container>

      <Dialog open={!!active} onOpenChange={(open) => !open && setActive(null)}>
        <DialogContent className="sm:max-w-lg">
          {active && (
            <div className="flex flex-col gap-4">
              <div
                className="flex h-64 items-center justify-center rounded-2xl"
                style={{ backgroundImage: GRADIENTS[0] }}
              >
                {(() => {
                  const Icon = CATEGORY_ICON[active.category];
                  return <Icon className="size-12 text-accent/60" strokeWidth={1.5} />;
                })()}
              </div>
              <DialogTitle className="font-heading text-lg">{active.label[locale]}</DialogTitle>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
