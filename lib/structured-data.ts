import { business } from '../content/business.ts';
import { packages } from '../content/packages.ts';
import { absoluteUrl } from './paths.ts';
import { site } from './site.ts';

/**
 * Schema.org JSON-LD for a physical security systems installer (`HomeAndConstructionBusiness`),
 * deriving its business name from `site.config.json` and its `OfferCatalog` from `content/packages.ts`.
 */
export function businessStructuredData() {
  const url = absoluteUrl('/');
  const packagesUrl = absoluteUrl('/packages/');
  const openingHoursSpecification = business.hours
    .filter(entry => entry.opens && entry.closes)
    .map(entry => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: `https://schema.org/${entry.day}`,
      opens: entry.opens,
      closes: entry.closes,
    }));

  return {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    name: site.name,
    description: site.description,
    email: business.email,
    ...(business.phone ? { telephone: business.phone } : {}),
    ...(business.address ? { address: business.address } : {}),
    ...(business.serviceArea ? { areaServed: business.serviceArea } : {}),
    ...(url ? { url } : {}),
    ...(openingHoursSpecification.length ? { openingHoursSpecification } : {}),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Installed Security Packages',
      itemListElement: packages.map(pkg => ({
        '@type': 'Offer',
        sku: pkg.code,
        price: pkg.installedPriceUsd,
        priceCurrency: 'USD',
        availability: pkg.availability === 'unavailable'
          ? 'https://schema.org/OutOfStock'
          : 'https://schema.org/InStock',
        ...(packagesUrl ? { url: `${packagesUrl}#${pkg.id}` } : {}),
        itemOffered: {
          '@type': 'Service',
          name: pkg.name,
          description: pkg.summary,
        },
      })),
    },
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
