import { parseOpeningHours, validateHours, type OpeningHours } from '../lib/hours.ts';

/**
 * Shared business details read across pages, metadata, and structured data.
 * The public business name itself lives in `site.config.json` (`name`).
 * Leave optional fields (`phone`, `address`, `serviceArea`, `hours`) blank/empty to hide them cleanly.
 */
export interface Business {
  /** Public contact address, never a private notification destination. */
  email: string;
  /** Public phone number; blank hides phone links across the site. */
  phone: string;
  /** Showroom and dispatch street address; blank hides the "Find us" address and map. */
  address: string;
  /** Short directional note for the showroom block; blank omits the note. */
  addressNote: string;
  /** Geographic coverage summary; blank omits service area rows. */
  serviceArea: string;
  /** Same-day showroom and survey-desk schedule (no overnight intervals). Empty hides hours. */
  hours: readonly OpeningHours[];
  /** Contact page copy; the hosted form supports name, email and message only. */
  enquiries: {
    /** Contact page heading. */
    title: string;
    /** Plain-English enquiry-only notice (no confirmed booking or order promises). */
    introduction: string;
    /** Guidance for the message field, not extra form inputs. */
    usefulToInclude: readonly string[];
  };
}

export const headline: string = "CCTV, smart alarms, and intercoms built for homes and shops.";
export const introduction: string = "Wired 4K cameras, dual-path alarms, and video door entry installed with clear upfront pricing and no mandatory monitoring lock-in.";
export const publicEmail: string = "assessments@bastionguard.example";
export const publicPhone: string = "(412) 555-0194";
export const mapAddress: string = "1212 Smallman Street, Pittsburgh, PA 15222, US";
export const serviceArea: string = "Greater Pittsburgh and Allegheny County residential neighbourhoods and retail corridors within 30 miles";
export const openingSchedule: string = "Mo 08:00–18:00; Tu 08:00–18:00; We 08:00–18:00; Th 08:00–18:00; Fr 08:00–18:00; Sa 09:00–14:00";

export const business: Business = {
  email: publicEmail,
  phone: publicPhone,
  address: mapAddress,
  addressNote: 'Visit the hardware showroom and dispatch counter to inspect camera housings, keypads, and intercom faceplates in person.',
  serviceArea,
  hours: parseOpeningHours(openingSchedule),
  enquiries: {
    title: 'Request a site assessment',
    introduction: 'Send a site-assessment enquiry for your home or shop. Submitting this form does not book an appointment, confirm an installation date, or constitute a binding order; survey times and written quotes are confirmed only when our team replies.',
    usefulToInclude: [
      'Whether the property is a home or a shop (and approximate number of entrances or floors)',
      'Which systems or packages interest you (CCTV, smart alarm, video intercom, or a combined bundle)',
      'Any specific blind spots, delivery doors, or existing wiring to inspect',
      'Your neighbourhood or postcode and preferred assessment window',
    ],
  },
};

export function validateBusiness(data: Business): void {
  if (!data.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
    throw new Error('business.email: valid public email address is required');
  }
  if (!data.enquiries.title.trim()) {
    throw new Error('business.enquiries.title: required');
  }
  if (!data.enquiries.introduction.trim()) {
    throw new Error('business.enquiries.introduction: required');
  }
  if (!data.enquiries.usefulToInclude.length) {
    throw new Error('business.enquiries.usefulToInclude: include at least one checklist item');
  }
  for (const [index, tip] of data.enquiries.usefulToInclude.entries()) {
    if (!tip.trim()) {
      throw new Error(`business.enquiries.usefulToInclude[${index}]: cannot be empty`);
    }
  }
  if (data.hours.length > 0) {
    validateHours(data.hours);
  }
}
