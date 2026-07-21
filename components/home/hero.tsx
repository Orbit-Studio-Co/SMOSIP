"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { HeroIllustration } from "./hero-illustration";

export function Hero() {
  const { t } = useLocale();
  const shouldReduceMotion = useReducedMotion();

  const container: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: shouldReduceMotion ? 0 : 0.12 } },
  };
  const item: Variants = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section className="relative overflow-hidden bg-texture">
      <div
        className="pointer-events-none absolute -top-24 end-[-10%] h-[560px] w-[560px] rounded-full opacity-60 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--accent-soft), transparent 70%)" }}
      />
      <HeroIllustration className="pointer-events-none absolute end-0 top-1/2 hidden h-[420px] w-[420px] -translate-y-1/2 translate-x-1/4 text-accent/25 lg:block" />

      <Container className="relative flex min-h-[88vh] flex-col items-center justify-center py-28 text-center sm:py-32">
        <motion.div
          initial={shouldReduceMotion ? undefined : "hidden"}
          animate={shouldReduceMotion ? undefined : "visible"}
          variants={container}
          className="flex max-w-3xl flex-col items-center"
        >
          <motion.span
            variants={item}
            className="mb-6 rounded-full border border-border bg-card/80 px-4 py-1.5 text-xs font-medium tracking-[0.2em] text-accent uppercase shadow-soft"
          >
            {t.hero.eyebrow}
          </motion.span>

          <h1 className="font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-balance sm:text-6xl md:text-7xl">
            {t.hero.headline.map((line, i) => (
              <motion.span key={i} variants={item} className="block">
                {line}
              </motion.span>
            ))}
          </h1>

          <motion.p
            variants={item}
            className="mt-7 max-w-xl text-pretty text-base text-muted-foreground sm:text-lg"
          >
            {t.hero.subheadline}
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button
              size="lg"
              className="h-12 rounded-full px-8 text-base"
              render={<Link href="/menu" />}
              nativeButton={false}
            >
              {t.hero.ctaMenu}
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 rounded-full px-8 text-base"
              render={<Link href="/#contact" />}
              nativeButton={false}
            >
              {t.hero.ctaVisit}
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="absolute bottom-8 flex flex-col items-center gap-2 text-muted-foreground"
        >
          <span className="text-[11px] font-medium tracking-[0.2em] uppercase">
            {t.hero.scroll}
          </span>
          <ChevronDown className="size-4 animate-bounce" />
        </motion.div>
      </Container>
    </section>
  );
}
