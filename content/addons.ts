export const SYSTEM_TYPES = ['cctv', 'alarm', 'intercom'] as const;
export type SystemType = typeof SYSTEM_TYPES[number];

/**
 * Optional hardware add-on or capacity upgrade displayed on `/packages/`.
 * Update `installedPriceUsd` or set `available: false` when an item is temporarily out of stock.
 */
export interface HardwareAddon {
  /** Stable lowercase URL-safe identifier. */
  id: string;
  /** Monospace part code (e.g. OPT-01). */
  code: string;
  /** Component or upgrade title. */
  name: string;
  /** Compatible security layers (`cctv`, `alarm`, `intercom`). */
  compatibleWith: readonly SystemType[];
  /** Installed price in whole US dollars. */
  installedPriceUsd: number;
  /** Billing unit label (e.g. `per camera`, `upgrade`). */
  unit: string;
  /** Concise technical specification note. */
  specNote: string;
  /** Whether the hardware is currently orderable. */
  available: boolean;
}

export const addons: readonly HardwareAddon[] = [
  {
    id: 'addon-4k-turret',
    code: 'OPT-01',
    name: 'Additional 4K PoE Color-Night Turret Camera',
    compatibleWith: ['cctv'],
    installedPriceUsd: 320,
    unit: 'per camera',
    specNote: 'IP67 housing, 98 ft night range, Cat6 run included',
    available: true,
  },
  {
    id: 'addon-nvr-8tb',
    code: 'OPT-02',
    name: 'NVR Storage Upgrade to 8 TB Surveillance Drive',
    compatibleWith: ['cctv'],
    installedPriceUsd: 240,
    unit: 'upgrade',
    specNote: 'Extends 4–8 camera continuous retention to 30–45 days',
    available: true,
  },
  {
    id: 'addon-glass-break',
    code: 'OPT-03',
    name: 'Acoustic Glass-Break Detector',
    compatibleWith: ['alarm'],
    installedPriceUsd: 145,
    unit: 'per unit',
    specNote: '25 ft storefront window coverage tuned against street noise',
    available: true,
  },
  {
    id: 'addon-shutter-contact',
    code: 'OPT-04',
    name: 'Heavy-Duty Roller-Shutter Floor Contact',
    compatibleWith: ['alarm'],
    installedPriceUsd: 110,
    unit: 'per door',
    specNote: 'Armored aluminum cable whip for loading bays and garages',
    available: true,
  },
  {
    id: 'addon-second-monitor',
    code: 'OPT-05',
    name: 'Secondary 7-Inch Indoor Intercom Monitor',
    compatibleWith: ['intercom'],
    installedPriceUsd: 290,
    unit: 'per unit',
    specNote: 'Upstairs hallway or back-office call and unlock station',
    available: true,
  },
  {
    id: 'addon-ups-battery',
    code: 'OPT-06',
    name: 'Mini-UPS Backup for NVR & Router (600 VA)',
    compatibleWith: ['cctv', 'intercom'],
    installedPriceUsd: 185,
    unit: 'per unit',
    specNote: 'Keeps cameras, NVR, and intercom online through 45–60 min power cuts',
    available: true,
  },
];

const URL_SAFE_ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const CODE_PATTERN = /^[A-Z0-9]+(?:-[A-Z0-9]+)*$/;

export function validateAddons(items: readonly HardwareAddon[]): void {
  if (!items.length) throw new Error('addons: at least one add-on is required');
  const ids = new Set<string>();
  const codes = new Set<string>();

  for (const item of items) {
    const label = item.id || '(missing id)';
    if (!URL_SAFE_ID.test(item.id)) {
      throw new Error(`addons[${label}]: id must be lowercase and URL-safe`);
    }
    if (ids.has(item.id)) {
      throw new Error(`addons[${label}]: duplicate id`);
    }
    ids.add(item.id);

    if (!CODE_PATTERN.test(item.code)) {
      throw new Error(`addons[${label}]: code "${item.code}" must be uppercase alphanumeric with hyphens`);
    }
    if (codes.has(item.code)) {
      throw new Error(`addons[${label}]: duplicate code "${item.code}"`);
    }
    codes.add(item.code);

    if (!item.name.trim()) throw new Error(`addons[${label}]: name is required`);
    if (!item.unit.trim()) throw new Error(`addons[${label}]: unit is required`);
    if (!item.specNote.trim()) throw new Error(`addons[${label}]: specNote is required`);
    if (!Number.isInteger(item.installedPriceUsd) || item.installedPriceUsd <= 0) {
      throw new Error(`addons[${label}]: installedPriceUsd must be a positive integer`);
    }
    if (!item.compatibleWith.length) {
      throw new Error(`addons[${label}]: compatibleWith must include at least one system type`);
    }
    for (const system of item.compatibleWith) {
      if (!SYSTEM_TYPES.includes(system)) {
        throw new Error(`addons[${label}]: invalid compatibleWith reference "${String(system)}"`);
      }
    }
    if (typeof item.available !== 'boolean') {
      throw new Error(`addons[${label}]: available must be boolean`);
    }
  }
}
