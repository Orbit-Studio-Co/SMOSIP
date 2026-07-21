"use client";

import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { AnimatedInView } from "@/components/shared/animated-in-view";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { siteConfig } from "@/data/site-config";
import { InstagramIcon, FacebookIcon, TikTokIcon } from "@/components/icons/social";

export function ContactSection() {
  const { t } = useLocale();

  return (
    <section id="contact" className="scroll-mt-20 py-24 sm:py-28">
      <Container>
        <SectionHeading eyebrow={t.sections.contactEyebrow} title={t.sections.contactTitle} />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <AnimatedInView className="flex flex-col gap-5 rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8">
            <InfoRow icon={MapPin} label={t.contact.addressLabel} value={t.contact.address} />
            <InfoRow
              icon={Phone}
              label={t.contact.phoneLabel}
              value={siteConfig.phone}
              href={siteConfig.phoneHref}
            />
            <InfoRow
              icon={Mail}
              label={t.contact.emailLabel}
              value={siteConfig.email}
              href={siteConfig.emailHref}
            />
            <InfoRow
              icon={Clock}
              label={t.contact.hoursLabel}
              value={`${t.hours.weekdays} ${siteConfig.hours.weekdaysTime} · ${t.hours.weekend} ${siteConfig.hours.weekendTime}`}
            />

            <div className="mt-2 border-t border-border pt-5">
              <p className="mb-3 text-xs font-medium text-muted-foreground">
                {t.contact.followLabel}
              </p>
              <div className="flex items-center gap-3">
                <SocialIcon href={siteConfig.social.instagram} label="Instagram">
                  <InstagramIcon className="size-4" />
                </SocialIcon>
                <SocialIcon href={siteConfig.social.facebook} label="Facebook">
                  <FacebookIcon className="size-4" />
                </SocialIcon>
                <SocialIcon href={siteConfig.social.tiktok} label="TikTok">
                  <TikTokIcon className="size-4" />
                </SocialIcon>
              </div>
            </div>
          </AnimatedInView>

          <AnimatedInView
            delay={0.1}
            className="min-h-80 overflow-hidden rounded-3xl border border-border shadow-soft"
          >
            <iframe
              src={siteConfig.mapsEmbedUrl}
              title={t.contact.mapLabel}
              loading="lazy"
              className="h-full min-h-80 w-full grayscale-[15%]"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </AnimatedInView>
        </div>
      </Container>
    </section>
  );
}

function InfoRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof MapPin;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-start gap-3">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
        <Icon className="size-4" strokeWidth={1.75} />
      </span>
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-sm font-medium text-foreground">{value}</p>
      </div>
    </div>
  );

  if (href) {
    return (
      <a href={href} className="transition-opacity hover:opacity-75">
        {content}
      </a>
    );
  }
  return content;
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex size-9 items-center justify-center rounded-full border border-border text-foreground/70 transition-colors hover:border-accent hover:text-accent"
    >
      {children}
    </a>
  );
}
