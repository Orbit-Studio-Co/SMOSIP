"use client";

import { Star, Quote } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { AnimatedInView } from "@/components/shared/animated-in-view";
import { useLocale } from "@/lib/i18n/LocaleContext";
import type { Testimonial } from "@/data/testimonials";

export function TestimonialCard({ testimonial, delay = 0 }: { testimonial: Testimonial; delay?: number }) {
  const { locale } = useLocale();

  return (
    <AnimatedInView
      delay={delay}
      className="flex h-full flex-col gap-4 rounded-3xl border border-border bg-card p-6 shadow-soft"
    >
      <Quote className="size-6 text-accent/50" strokeWidth={1.5} />
      <div className="flex gap-0.5 text-accent">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} className="size-4 fill-accent text-accent" />
        ))}
      </div>
      <p className="flex-1 text-pretty text-sm text-foreground/90">
        {testimonial.quote[locale]}
      </p>
      <div className="flex items-center gap-3 pt-2">
        <Avatar className="size-9">
          <AvatarFallback className="bg-accent-soft text-xs font-semibold text-accent">
            {testimonial.initials}
          </AvatarFallback>
        </Avatar>
        <span className="text-sm font-medium">{testimonial.name}</span>
      </div>
    </AnimatedInView>
  );
}
