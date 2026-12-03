export const PROPERTY_TYPES = ['home', 'shop'] as const;
export type PropertyType = typeof PROPERTY_TYPES[number];

export const PACKAGE_CATEGORIES = ['cctv', 'alarm', 'intercom', 'bundle'] as const;
export type PackageCategory = typeof PACKAGE_CATEGORIES[number];

export const AVAILABILITY_STATES = ['available', 'popular', 'lead-time', 'unavailable'] as const;
export type AvailabilityState = typeof AVAILABILITY_STATES[number];

/**
 * Installed security package record.
 * Update prices (`installedPriceUsd`, `optionalMonitoringMonthlyUsd`), availability flags,
 * or `featured` selections here — both Home and `/packages/` read directly from this list.
 */
export interface SecurityPackage {
  /** Stable lowercase URL-safe identifier. */
  id: string;
  /** Monospace hardware SKU displayed on the spec plate header (e.g. PKG-H1). */
  code: string;
  /** Customer-facing package title. */
  name: string;
  /** Target property type (`home` or `shop`). */
  propertyType: PropertyType;
  /** Security layer (`cctv`, `alarm`, `intercom`, or `bundle`). */
  category: PackageCategory;
  /** Single-sentence plain-English description. */
  summary: string;
  /** Upfront installed price in whole US dollars (must be a positive integer). */
  installedPriceUsd: number;
  /** Optional monthly central monitoring rate in USD (`0` means self-monitored only). */
  optionalMonitoringMonthlyUsd: number;
  /** Itemized hardware manifest included in the installed price. */
  hardwareIncluded: readonly string[];
  /** Coverage scope and retention specification with units. */
  coverageSpec: string;
  /** Typical on-site commissioning duration. */
  installDuration: string;
  /** Hardware and workmanship warranty period in whole years. */
  warrantyYears: number;
  /** Highlighted in the Flagship Packages section on Home (keep at least one `home` and one `shop`). */
  featured: boolean;
  /** Current ordering/stock status. */
  availability: AvailabilityState;
  /** Optional status detail shown for `lead-time` or `unavailable` packages. */
  availabilityNote?: string;
}

export const packages: readonly SecurityPackage[] = [
  {
    id: 'home-cctv-4cam',
    code: 'PKG-H1',
    name: 'Home Perimeter 4-Cam CCTV',
    propertyType: 'home',
    category: 'cctv',
    summary: 'Four wired 4K color-night turret cameras recording locally to an encrypted NVR with zero mandatory cloud fees.',
    installedPriceUsd: 1690,
    optionalMonitoringMonthlyUsd: 0,
    hardwareIncluded: [
      '4 × 4K PoE Color-Night Turret Cameras (IP67)',
      '1 × 8-Channel NVR with 2 TB Surveillance Drive',
      'Concealed Cat6 Cabling & Weatherproof Junction Boxes',
      'Mobile & Desktop Viewing Setup (No Monthly Cloud Fee)',
    ],
    coverageSpec: '4 exterior angles · ~14 days 4K local NVR',
    installDuration: '4–5 hrs',
    warrantyYears: 3,
    featured: false,
    availability: 'popular',
  },
  {
    id: 'home-alarm-smart',
    code: 'PKG-H2',
    name: 'Home Smart Alarm Core',
    propertyType: 'home',
    category: 'alarm',
    summary: 'Dual-path Ethernet and 4G LTE alarm hub with pet-immune motion sensors, door contacts, and instant mobile alerts.',
    installedPriceUsd: 1190,
    optionalMonitoringMonthlyUsd: 34,
    hardwareIncluded: [
      '1 × Dual-Path Ethernet + 4G LTE Control Hub (24 hr Backup Battery)',
      '1 × Backlit PIN & RFID Wall Keypad',
      '3 × Pet-Immune PIR Motion Sensors (up to 55 lb)',
      '4 × Magnetic Door/Window Reed Contacts',
      '1 × Exterior Strobe Siren & Interior Sounder',
    ],
    coverageSpec: 'Up to 32 zones · 3–4 bedroom home',
    installDuration: '3–4 hrs',
    warrantyYears: 3,
    featured: false,
    availability: 'available',
  },
  {
    id: 'home-intercom-gate',
    code: 'PKG-H3',
    name: 'Home Video Intercom & Entry',
    propertyType: 'home',
    category: 'intercom',
    summary: 'Brushed-aluminum HDR video door station paired with an indoor PoE touchscreen and mobile remote latch release.',
    installedPriceUsd: 940,
    optionalMonitoringMonthlyUsd: 0,
    hardwareIncluded: [
      '1 × Brushed-Aluminum 1080p HDR Door/Gate Call Station (IP65, IK08)',
      '1 × 7-Inch PoE Indoor Touch Monitor',
      '1 × Electric Latch Relay Integration & Mobile Call Forwarding',
      '2 × Encrypted RFID Entry Fobs',
    ],
    coverageSpec: '1 front door or gate · mobile unlock',
    installDuration: '3 hrs',
    warrantyYears: 3,
    featured: false,
    availability: 'available',
  },
  {
    id: 'home-fortress-bundle',
    code: 'PKG-H4',
    name: 'Home Complete Perimeter Bundle',
    propertyType: 'home',
    category: 'bundle',
    summary: 'Unified 4K CCTV, dual-path smart alarm, and brushed-metal video intercom commissioned together in one tidy install.',
    installedPriceUsd: 3190,
    optionalMonitoringMonthlyUsd: 34,
    hardwareIncluded: [
      '4 × 4K PoE Color-Night Turret Cameras + 4 TB NVR',
      '1 × Dual-Path Smart Alarm Hub, Keypad, 3 PIR Sensors & 4 Door Contacts',
      '1 × Brushed-Aluminum 1080p Video Intercom + 7-Inch Indoor Monitor',
      'Unified Single-App Handover & Zone Labeling',
    ],
    coverageSpec: 'Full house perimeter, gate & interior',
    installDuration: '7–8 hrs',
    warrantyYears: 3,
    featured: true,
    availability: 'popular',
  },
  {
    id: 'shop-cctv-8cam',
    code: 'PKG-S1',
    name: 'Shopfront 8-Cam 4K CCTV',
    propertyType: 'shop',
    category: 'cctv',
    summary: 'Vandal-resistant 4K retail domes and POS turrets framed for till counters, entrances, stockrooms, and rear alleys.',
    installedPriceUsd: 2890,
    optionalMonitoringMonthlyUsd: 0,
    hardwareIncluded: [
      '6 × 4K Vandal-Resistant Dome Cameras (IK10) + 2 × POS Audio-Ready Turrets',
      '1 × 16-Channel NVR with 6 TB Surveillance Drive',
      'Dedicated Cash-Drawer & Entry Framing Calibration',
      'NDAA-Compliant Hardware & Tamper-Protected Conduit Runs',
    ],
    coverageSpec: 'Retail floor, till, stockroom & alley · ~30 days',
    installDuration: '7–8 hrs',
    warrantyYears: 3,
    featured: false,
    availability: 'popular',
  },
  {
    id: 'shop-alarm-commercial',
    code: 'PKG-S2',
    name: 'Shop Commercial Smart Alarm',
    propertyType: 'shop',
    category: 'alarm',
    summary: 'Dual-SIM commercial alarm panel with staff PIN audit logs, dual-tech motion detectors, glass-break sensors, and shutter contacts.',
    installedPriceUsd: 1590,
    optionalMonitoringMonthlyUsd: 45,
    hardwareIncluded: [
      '1 × Commercial Dual-Path Ethernet + Dual-SIM LTE Control Panel',
      '1 × Heavy-Duty Wall Keypad with Staff PIN Audit Log',
      '4 × Dual-Tech PIR + Microwave Motion Detectors',
      '2 × Acoustic Glass-Break Sensors & 2 × Roller-Shutter Contacts',
      '1 × Armored Exterior Siren Box & Silent Duress Button',
    ],
    coverageSpec: 'Up to 64 zones · staff PIN audit log',
    installDuration: '4–5 hrs',
    warrantyYears: 3,
    featured: false,
    availability: 'available',
  },
  {
    id: 'shop-intercom-delivery',
    code: 'PKG-S3',
    name: 'Shop Trade & Delivery Intercom',
    propertyType: 'shop',
    category: 'intercom',
    summary: 'IK10 stainless video intercom with PIN keypad, reception counter buzz-in monitor, and commercial electric door strike.',
    installedPriceUsd: 1280,
    optionalMonitoringMonthlyUsd: 0,
    hardwareIncluded: [
      '1 × Vandal-Resistant Stainless Video Intercom with PIN Keypad (IK10)',
      '1 × Countertop Reception Monitor with Instant Buzz-In Button',
      '1 × Commercial Electric Door Strike & Exit Request Button',
      '10 × Staff RFID Access Cards',
    ],
    coverageSpec: 'Rear delivery door or buzz-in storefront',
    installDuration: '4 hrs',
    warrantyYears: 3,
    featured: false,
    availability: 'lead-time',
    availabilityNote: '5-day hardware lead time',
  },
  {
    id: 'shop-shield-bundle',
    code: 'PKG-S4',
    name: 'Shop Complete Security Suite',
    propertyType: 'shop',
    category: 'bundle',
    summary: 'Full retail protection combining 4K vandal-resistant cameras, commercial dual-path alarm, trade intercom, and insurer handover documentation.',
    installedPriceUsd: 4890,
    optionalMonitoringMonthlyUsd: 45,
    hardwareIncluded: [
      '6 × 4K IK10 Shop Cameras + 16-Channel NVR (6 TB)',
      '1 × Commercial Dual-Path Alarm Panel, Keypad, 4 Dual-Tech PIRs & 2 Glass-Break Sensors',
      '1 × Stainless Trade Intercom + Electric Door Strike & Counter Monitor',
      'Commercial Insurance Installation Certificate & Staff Handover Pack',
    ],
    coverageSpec: 'Retail floor, till, stockroom & delivery access',
    installDuration: '10–12 hrs',
    warrantyYears: 3,
    featured: true,
    availability: 'popular',
  },
];

const URL_SAFE_ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const CODE_PATTERN = /^[A-Z0-9]+(?:-[A-Z0-9]+)*$/;

export function formatUsd(amount: number): string {
  return `$${amount.toLocaleString('en-US')}`;
}

export function validatePackages(items: readonly SecurityPackage[]): void {
  if (!items.length) throw new Error('packages: at least one package is required');
  const ids = new Set<string>();
  const codes = new Set<string>();
  let featuredHome = 0;
  let featuredShop = 0;

  for (const item of items) {
    const label = item.id || '(missing id)';
    if (!URL_SAFE_ID.test(item.id)) {
      throw new Error(`packages[${label}]: id must be lowercase and URL-safe`);
    }
    if (ids.has(item.id)) {
      throw new Error(`packages[${label}]: duplicate id`);
    }
    ids.add(item.id);

    if (!CODE_PATTERN.test(item.code)) {
      throw new Error(`packages[${label}]: code "${item.code}" must be uppercase alphanumeric with hyphens`);
    }
    if (codes.has(item.code)) {
      throw new Error(`packages[${label}]: duplicate code "${item.code}"`);
    }
    codes.add(item.code);

    if (!item.name.trim()) throw new Error(`packages[${label}]: name is required`);
    if (!item.summary.trim()) throw new Error(`packages[${label}]: summary is required`);
    if (!PROPERTY_TYPES.includes(item.propertyType)) {
      throw new Error(`packages[${label}]: invalid propertyType "${String(item.propertyType)}"`);
    }
    if (!PACKAGE_CATEGORIES.includes(item.category)) {
      throw new Error(`packages[${label}]: invalid category "${String(item.category)}"`);
    }
    if (!AVAILABILITY_STATES.includes(item.availability)) {
      throw new Error(`packages[${label}]: invalid availability "${String(item.availability)}"`);
    }
    if (!Number.isInteger(item.installedPriceUsd) || item.installedPriceUsd <= 0) {
      throw new Error(`packages[${label}]: installedPriceUsd must be a positive integer`);
    }
    if (!Number.isInteger(item.optionalMonitoringMonthlyUsd) || item.optionalMonitoringMonthlyUsd < 0) {
      throw new Error(`packages[${label}]: optionalMonitoringMonthlyUsd must be an integer >= 0`);
    }
    if (!Number.isInteger(item.warrantyYears) || item.warrantyYears < 1) {
      throw new Error(`packages[${label}]: warrantyYears must be an integer >= 1`);
    }
    if (!item.coverageSpec.trim()) throw new Error(`packages[${label}]: coverageSpec is required`);
    if (!item.installDuration.trim()) throw new Error(`packages[${label}]: installDuration is required`);
    if (!item.hardwareIncluded.length) {
      throw new Error(`packages[${label}]: hardwareIncluded must list at least one item`);
    }
    for (const [idx, hw] of item.hardwareIncluded.entries()) {
      if (!hw.trim()) throw new Error(`packages[${label}]: hardwareIncluded[${idx}] cannot be empty`);
    }

    if (item.featured && item.propertyType === 'home') featuredHome++;
    if (item.featured && item.propertyType === 'shop') featuredShop++;
  }

  if (featuredHome < 1) {
    throw new Error('packages: at least one home package must have featured: true');
  }
  if (featuredShop < 1) {
    throw new Error('packages: at least one shop package must have featured: true');
  }
}
