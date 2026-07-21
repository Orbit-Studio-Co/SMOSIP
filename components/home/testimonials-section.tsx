"use client";

import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { testimonials } from "@/data/testimonials";
import { TestimonialCard } from "./testimonial-card";

export function TestimonialsSection() {
  const { t } = useLocale();

  return (
    <section className="bg-card/60 py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow={t.sections.testimonialsEyebrow}
          title={t.sections.testimonialsTitle}
        />
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {testimonials.map((testimonial, i) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} delay={i * 0.08} />
          ))}
        </div>
      </Container>
    </section>
  );
}
