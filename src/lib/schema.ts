import type { FaqItem } from '@/lib/locations';
import { SITE_URL } from '@/lib/site';

/**
 * JSON-LD builders for an independent fare calculator & regional info portal.
 * Does not declare a TaxiService or LocalBusiness at the operator's address.
 */

export function formatTelephone(raw: string): string {
  const digits = raw.replace(/\s/g, '');
  return digits.startsWith('0') ? `+49${digits.substring(1)}` : digits;
}

export function taxiServiceSchema({
  description,
}: {
  description: string;
  telephone?: string;
  areaServed?: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Cochem Taxi Preisrechner',
    applicationCategory: 'TravelApplication',
    operatingSystem: 'Web',
    isAccessibleForFree: true,
    description,
    url: SITE_URL,
  };
}

export function faqSchema(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function taxiRouteSchema({
  name,
  description,
  url,
}: {
  name: string;
  description: string;
  url: string;
  destination?: string;
  telephone?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name,
    description,
    url,
    isPartOf: {
      '@type': 'WebSite',
      name: 'Cochem Taxi Preisrechner',
      url: SITE_URL,
    },
  };
}
