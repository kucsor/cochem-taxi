"use client";

import Link from "next/link";
import { Calculator, Info, MapPin, ExternalLink, Heart, Compass, Cookie } from "lucide-react";
import { trackEvent } from "@/lib/tracking";
import { Reveal } from "@/components/ui/reveal";
import { useConsent } from "@/components/consent-provider";
import { routes } from "@/lib/routes";
import { activitiesPath, pricesPath } from "@/lib/site";
import type { Locale } from "@/i18n-config";

type Dictionary = {
  companyName: string;
  openingHoursTitle: string;
  openingHoursContent: string;
  copyright: string;
  legalLink: string;
  impressumLink?: string;
  datenschutzLink?: string;
  tagline: string;
  quickContact: string;
  callTaxi: string;
  phoneOnly: string;
  rights: string;
  exploreTitle: string;
  pricesLink: string;
  cookieSettings: string;
};

export function Footer({ dict, lang }: { dict: Dictionary; lang: string }) {
  const currentYear = new Date().getFullYear();
  const { reset } = useConsent();

  return (
    <footer className="w-full mt-20 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <Reveal
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12"
          duration={0.6}
        >
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center glow-gold-subtle">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <span className="font-bold text-lg text-white">{dict.companyName}</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {dict.tagline || "Your reliable partner for trips in, around and from Cochem. Whatever your destination, we are here for you."}
            </p>
          </div>

          {/* Independent Portal Notice */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <Info className="w-5 h-5 text-primary" />
              <h3 className="font-semibold text-white">{dict.openingHoursTitle}</h3>
            </div>
            <div className="glass-card p-4 rounded-xl">
              <p className="text-muted-foreground text-sm whitespace-pre-line">
                {dict.openingHoursContent}
              </p>
            </div>
          </div>

          {/* Calculator Shortcut */}
          <div className="space-y-4">
            <h3 className="font-semibold text-white">{dict.quickContact}</h3>
            <Link
              href={`/${lang}/rechner`}
              className="flex items-center gap-3 p-4 rounded-xl glass-card hover:bg-primary/10 transition-colors group hover:scale-105 active:scale-95 duration-200"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <Calculator className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">{dict.callTaxi}</div>
                <div className="text-sm font-semibold text-white">{dict.pricesLink}</div>
              </div>
            </Link>
            <p className="text-sm text-muted-foreground">{dict.phoneOnly}</p>
          </div>

          {/* Transfers & tours - internal links so these pages get crawled */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <Compass className="w-5 h-5 text-primary" />
              <h3 className="font-semibold text-white">{dict.exploreTitle}</h3>
            </div>
            <ul className="space-y-2">
              {routes.map((route) => (
                <li key={route.slug}>
                  <Link
                    href={`/${lang}/transfer/${route.slug}`}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {`Cochem - ${route.destination[lang as Locale] ?? route.destination.de}`}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={activitiesPath(lang as Locale)}
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {dict.exploreTitle}
                </Link>
              </li>
              <li>
                <Link
                  href={pricesPath(lang as Locale)}
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {dict.pricesLink}
                </Link>
              </li>
            </ul>
          </div>
        </Reveal>

        {/* Bottom Bar */}
        <Reveal
          className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4"
          duration={0.6}
          delay={0.2}
        >
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>© {currentYear} {dict.companyName}</span>
            <span className="hidden md:inline">•</span>
            <span className="hidden md:inline">{dict.rights || "All rights reserved"}</span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={`/${lang}/legal#impressum`}
              data-analytics-manual
              onClick={() => trackEvent('view_legal', {source: 'footer', target: 'legal-notice'})}
              className="flex items-center gap-1 text-sm text-muted-foreground hover:text-white transition-colors p-3 min-h-[44px]"
            >
              {dict.impressumLink || "Impressum"}
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href={`/${lang}/legal#datenschutz`}
              data-analytics-manual
              onClick={() => trackEvent('view_legal', {source: 'footer', target: 'legal-notice'})}
              className="flex items-center gap-1 text-sm text-muted-foreground hover:text-white transition-colors p-3 min-h-[44px]"
            >
              {dict.datenschutzLink || "Datenschutz"}
              <ExternalLink className="w-3 h-3" />
            </a>
            {/* Lets a visitor change their mind - the banner only appears while
                the choice is unset, so without this "essential only" was final. */}
            <button
              onClick={reset}
              className="flex items-center gap-1 text-sm text-muted-foreground hover:text-white transition-colors p-3 min-h-[44px]"
            >
              <Cookie className="w-3.5 h-3.5" />
              {dict.cookieSettings}
            </button>
          </div>

          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" />
            <span>in Cochem</span>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
