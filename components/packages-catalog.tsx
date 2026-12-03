'use client';

import { useState } from 'react';
import type { PackageCategory, PropertyType, SecurityPackage } from '../content/packages';
import { MountingBolt } from './artwork/bg-decorations';
import { PackageSpecPlate } from './package-spec-plate';

type PropertyFilter = 'all' | PropertyType;
type CategoryFilter = 'all' | PackageCategory;

const PROPERTY_OPTIONS: { value: PropertyFilter; label: string }[] = [
  { value: 'all', label: 'All properties' },
  { value: 'home', label: 'Homes' },
  { value: 'shop', label: 'Shops' },
];

const CATEGORY_OPTIONS: { value: CategoryFilter; label: string }[] = [
  { value: 'all', label: 'All systems' },
  { value: 'cctv', label: 'CCTV' },
  { value: 'alarm', label: 'Smart Alarms' },
  { value: 'intercom', label: 'Intercoms' },
  { value: 'bundle', label: 'Bundles' },
];

export function PackagesCatalog({ items }: { items: readonly SecurityPackage[] }) {
  const [property, setProperty] = useState<PropertyFilter>('all');
  const [category, setCategory] = useState<CategoryFilter>('all');

  const filtered = items.filter(item => {
    if (property !== 'all' && item.propertyType !== property) return false;
    if (category !== 'all' && item.category !== category) return false;
    return true;
  });

  const hasFilters = property !== 'all' || category !== 'all';

  return (
    <div>
      {/* Bolted switchboard filter toolbar */}
      <div className="spec-plate mb-8 overflow-hidden">
        <div className="flex items-center justify-between bg-contrast px-4 py-2 text-contrast-ink">
          <div className="flex items-center gap-2">
            <span className="led-pip-ok" aria-hidden="true" />
            <span className="mono-label text-[0.7rem] font-semibold uppercase tracking-widest text-contrast-muted">
              Filter Hardware Schedule
            </span>
          </div>
          <MountingBolt className="h-3 w-3 opacity-75" />
        </div>

        <div className="p-4 sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <span className="mono-label text-xs font-semibold uppercase tracking-wider text-muted">
                Property
              </span>
              <div role="group" aria-label="Filter by property type" className="flex flex-wrap gap-1.5">
                {PROPERTY_OPTIONS.map(opt => (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={property === opt.value}
                    onClick={() => setProperty(opt.value)}
                    className={`inline-flex items-center gap-1.5 border px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider transition-colors ${
                      property === opt.value
                        ? 'border-accent bg-accent text-on-accent'
                        : 'border-line-strong bg-surface text-ink hover:bg-recessed'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${property === opt.value ? 'bg-signal-on-dark' : 'bg-line-strong'}`}
                      aria-hidden="true"
                    />
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="mono-label text-xs font-semibold uppercase tracking-wider text-muted">
                System
              </span>
              <div role="group" aria-label="Filter by system type" className="flex flex-wrap gap-1.5">
                {CATEGORY_OPTIONS.map(opt => (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={category === opt.value}
                    onClick={() => setCategory(opt.value)}
                    className={`inline-flex items-center gap-1.5 border px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider transition-colors ${
                      category === opt.value
                        ? 'border-accent bg-accent text-on-accent'
                        : 'border-line-strong bg-surface text-ink hover:bg-recessed'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${category === opt.value ? 'bg-signal-on-dark' : 'bg-line-strong'}`}
                      aria-hidden="true"
                    />
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3">
            <p className="mono-label text-xs text-muted" role="status" aria-live="polite">
              Showing {filtered.length} of {items.length} installed packages
            </p>
            {hasFilters ? (
              <button
                type="button"
                onClick={() => {
                  setProperty('all');
                  setCategory('all');
                }}
                className="mono-label text-xs font-semibold uppercase tracking-wider text-accent-ink underline"
              >
                Reset filters
              </button>
            ) : null}
          </div>
        </div>
      </div>

      {/* Spec plate grid */}
      {filtered.length > 0 ? (
        <div className="grid gap-6 lg:grid-cols-2">
          {filtered.map(pkg => (
            <PackageSpecPlate key={pkg.id} pkg={pkg} />
          ))}
        </div>
      ) : (
        <div className="spec-plate p-8 text-center">
          <p className="font-display text-2xl font-bold uppercase text-ink">
            No packages match this filter
          </p>
          <p className="mt-2 text-sm text-muted">
            Clear your property or system filters to inspect all installed packages.
          </p>
          <button
            type="button"
            onClick={() => {
              setProperty('all');
              setCategory('all');
            }}
            className="button mt-5"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
