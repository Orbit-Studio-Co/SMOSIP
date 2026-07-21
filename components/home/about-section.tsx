"use client";

import { Croissant, Coffee, Leaf, Sofa, Wifi, HeartHandshake, MapPin } from "lucide-react";
import { Container } from "@/components/shared/container";
import { AnimatedInView } from "@/components/shared/animated-in-view";
import { useLocale } from "@/lib/i18n/LocaleContext";

const ICONS = [Croissant, Coffee, Leaf, Sofa, Wifi, HeartHandshake, MapPin];

export function AboutSection() {
  const { t } = useLocale();

  return (
    <section id="about" className="scroll-mt-20 bg-card/60 py-24 sm:py-28">
      <Container>
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <AnimatedInView className="flex flex-col gap-5 lg:sticky lg:top-28">
            <span className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">
              {t.sections.aboutEyebrow}
            </span>
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              {t.sections.aboutTitle}
            </h2>
            <p className="text-pretty text-muted-foreground">{t.sections.aboutBody}</p>
          </AnimatedInView>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {t.about.items.map((item, i) => {
              const Icon = ICONS[i % ICONS.length];
              return (
                <AnimatedInView
                  key={item.title}
                  delay={i * 0.06}
                  className="flex flex-col gap-3 rounded-2xl border border-border bg-background p-5 shadow-soft"
                >
                  <span className="flex size-10 items-center justify-center rounded-full bg-accent-soft text-accent">
                    <Icon className="size-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="font-heading text-base font-semibold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.body}</p>
                </AnimatedInView>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
