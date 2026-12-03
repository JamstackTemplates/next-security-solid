export const FAQ_TOPICS = ['cctv', 'alarm', 'intercom', 'installation'] as const;
export type FaqTopic = typeof FAQ_TOPICS[number];

/** Technical FAQ entry rendered on `/systems/` using native `<details>` disclosures. */
export interface FaqItem {
  /** Stable lowercase URL-safe identifier. */
  id: string;
  /** Topic tag for technical grouping. */
  topic: FaqTopic;
  /** Plain-English question. */
  question: string;
  /** Plain-English answer. */
  answer: string;
}

export const faqItems: readonly FaqItem[] = [
  {
    id: 'faq-monthly-fees',
    topic: 'installation',
    question: 'Are monthly monitoring or cloud fees mandatory?',
    answer: 'No. All CCTV footage records locally to your encrypted NVR with free mobile viewing, and smart alarms send instant push alerts at zero monthly cost. Optional 24/7 UL-listed central station monitoring can be added or cancelled month to month.',
  },
  {
    id: 'faq-power-internet',
    topic: 'alarm',
    question: 'What happens if the power or internet goes out?',
    answer: 'Every smart alarm hub includes a 24-hour internal backup battery and dual-path 4G LTE failover so alerts continue even if broadband or mains power is cut. Adding the 600 VA Mini-UPS keeps PoE cameras and intercoms recording during short outages.',
  },
  {
    id: 'faq-cabling-finish',
    topic: 'installation',
    question: 'Will cables be visible inside my home or shop?',
    answer: 'Residential cables are routed through attics, wall cavities, and soffits wherever framing allows. In brick, concrete, or commercial ceilings, cables run inside painted steel or PVC conduit matched to the surface.',
  },
  {
    id: 'faq-night-vision',
    topic: 'cctv',
    question: 'How clear is night footage without blinding floodlights?',
    answer: 'Our 4K color-night turrets use large F1.0 low-light sensors that capture full-color detail under ordinary street or porch lighting, switching automatically to warm supplemental LED or infrared in pitch darkness.',
  },
  {
    id: 'faq-intercom-phone',
    topic: 'intercom',
    question: 'Can I answer the intercom and unlock the door from my phone?',
    answer: 'Yes. When a visitor or courier presses the call button, the indoor monitor chimes and your smartphone receives a live video call with a one-tap door-release button.',
  },
  {
    id: 'faq-shop-insurance',
    topic: 'installation',
    question: 'Do you provide installation documentation for commercial insurance?',
    answer: 'Every commercial package includes a signed commissioning sheet listing camera zones, sensor coverage, NVR retention settings, and hardware serial numbers for your insurer.',
  },
];

const URL_SAFE_ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function validateFaq(items: readonly FaqItem[]): void {
  if (!items.length) throw new Error('faq: at least one FAQ item is required');
  const ids = new Set<string>();
  for (const item of items) {
    const label = item.id || '(missing id)';
    if (!URL_SAFE_ID.test(item.id)) {
      throw new Error(`faq[${label}]: id must be lowercase and URL-safe`);
    }
    if (ids.has(item.id)) {
      throw new Error(`faq[${label}]: duplicate id`);
    }
    ids.add(item.id);
    if (!FAQ_TOPICS.includes(item.topic)) {
      throw new Error(`faq[${label}]: invalid topic "${String(item.topic)}"`);
    }
    if (!item.question.trim()) throw new Error(`faq[${label}]: question is required`);
    if (!item.answer.trim()) throw new Error(`faq[${label}]: answer is required`);
  }
}
