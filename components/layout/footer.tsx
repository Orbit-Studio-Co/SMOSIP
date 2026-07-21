"use client";

import Link from "next/link";
import { InstagramIcon, FacebookIcon, TikTokIcon } from "@/components/icons/social";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { NAV_LINKS } from "./nav-links";
import { siteConfig } from "@/data/site-config";
import { LOCALES, LOCALE_LABELS, type Locale } from "@/types/i18n";
import { cn } from "@/lib/utils";

export function Footer() {
  const { t, locale, setLocale } = useLocale();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-2 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <span className="font-heading text-2xl font-semibold tracking-tight">
              SMOSIP
            </span>
            <p className="mt-3 max-w-[22ch] text-sm text-muted-foreground">
              {t.footer.tagline}
            </p>
            <div className="mt-5 flex items-center gap-3">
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

          <div>
            <h3 className="text-sm font-semibold text-foreground">{t.footer.quickLinks}</h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.key}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {t.nav[link.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">{t.footer.languages}</h3>
            <ul className="mt-4 space-y-2.5">
              {LOCALES.map((l: Locale) => (
                <li key={l}>
                  <button
                    type="button"
                    onClick={() => setLocale(l)}
                    className={cn(
                      "text-sm text-muted-foreground transition-colors hover:text-foreground",
                      l === locale && "font-medium text-foreground",
                    )}
                  >
                    {LOCALE_LABELS[l]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">{t.footer.hours}</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li className="flex justify-between gap-4">
                <span>{t.hours.weekdays}</span>
                <span>{siteConfig.hours.weekdaysTime}</span>
              </li>
              <li className="flex justify-between gap-4">
                <span>{t.hours.weekend}</span>
                <span>{siteConfig.hours.weekendTime}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {year} SMOSIP. {t.footer.rights}
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              {t.footer.privacy}
            </Link>
            <Link
              href="/terms"
              className="text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              {t.footer.terms}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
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
