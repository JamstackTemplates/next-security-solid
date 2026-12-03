import type { Metadata } from 'next';
import {
  ApertureNotchEdge,
  ConduitTraceBackdrop,
  MountingBolt,
  PerimeterWatermarkGrid,
  RadarArcBackdrop,
} from '../../components/artwork/bg-decorations';
import { ConduitRuleDivider } from '../../components/artwork/brand-and-icons';
import { PackageSpecPlate } from '../../components/package-spec-plate';
import { PackagesCatalog } from '../../components/packages-catalog';
import { PageHead } from '../../components/page-head';
import { SiteLink } from '../../components/site-link';
import { addons, type SystemType } from '../../content/addons';
import { formatUsd, packages } from '../../content/packages';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: 'Packages & Pricing',
  description: 'Compare installed CCTV, smart alarm, video intercom, and combined security packages for homes and shops, plus optional hardware add-ons.',
  alternates: { canonical: absoluteUrl('/packages/') },
};

const SYSTEM_CHIP_LABEL: Record<SystemType, string> = {
  cctv: 'CCTV',
  alarm: 'Alarm',
  intercom: 'Intercom',
};

export default function PackagesPage() {
  void PackageSpecPlate;

  return (
    <>
      <PageHead eyebrow="Installed Packages & Hardware Schedule" title={'Transparent installed pricing with zero lock\u2011in'}>
        <p>
          You own the hardware outright; central monitoring is optional and month-to-month. Compare all eight residential and commercial packages below, then request a site assessment for a fixed written quote.
        </p>
      </PageHead>

      {/* Full catalog with client-side filters (all 8 packages render statically without JS) */}
      <section className="relative overflow-hidden bg-bg py-12 sm:py-16">
        <PerimeterWatermarkGrid />
        <div className="wrap relative z-10">
          <PackagesCatalog items={packages} />
        </div>
      </section>

      <ConduitRuleDivider topFill="var(--bg)" bottomFill="var(--recessed)" />

      {/* Optional Hardware & Upgrades parts schedule */}
      <section className="surface-recessed-grain relative overflow-hidden pt-10 pb-16 sm:pt-12 sm:pb-20">
        <RadarArcBackdrop align="right" />
        <div className="wrap relative z-10">
          <div className="max-w-3xl border-l-[3px] border-signal pl-4">
            <p className="eyebrow">Optional Hardware &amp; Upgrades</p>
            <h2 className="mt-1 font-display text-3xl font-extrabold uppercase tracking-tight text-ink sm:text-4xl">
              Add-on parts schedule
            </h2>
            <p className="mt-2 text-sm text-muted sm:text-base">
              Expand camera coverage, storage retention, perimeter sensors, or power resilience during installation or at a later service visit.
            </p>
          </div>

          <div className="spec-plate mt-8 overflow-hidden">
            <div className="hazard-trim-on-dark bg-contrast" aria-hidden="true" />

            {/* Desktop table header row */}
            <div className="hidden grid-cols-12 gap-4 bg-contrast px-5 py-3.5 text-contrast-ink md:grid" aria-hidden="true">
              <div className="mono-label col-span-1 text-xs font-semibold uppercase tracking-wider">Code</div>
              <div className="mono-label col-span-5 text-xs font-semibold uppercase tracking-wider">Hardware &amp; Specification</div>
              <div className="mono-label col-span-2 text-xs font-semibold uppercase tracking-wider">Compatible</div>
              <div className="mono-label col-span-2 text-xs font-semibold uppercase tracking-wider">Status</div>
              <div className="mono-label col-span-2 text-right text-xs font-semibold uppercase tracking-wider">Installed Price</div>
            </div>

            {/* Responsive industrial parts schedule rows (stacks cleanly on mobile, aligned columns on md+) */}
            <ul className="divide-y divide-line">
              {addons.map(addon => (
                <li
                  key={addon.id}
                  className="grid grid-cols-2 gap-x-4 gap-y-2.5 bg-surface px-4 py-4 transition-colors hover:bg-recessed/70 sm:px-5 md:grid-cols-12 md:items-start md:gap-4"
                >
                  <div className="col-span-1 self-center md:col-span-1 md:self-start">
                    <span className="mono-label whitespace-nowrap text-xs font-semibold text-signal">
                      {addon.code}
                    </span>
                  </div>

                  <div className="col-span-1 justify-self-end md:order-4 md:col-span-2 md:justify-self-start">
                    <span
                      className={`mono-label inline-flex items-center gap-1.5 px-2 py-0.5 text-[0.7rem] font-semibold uppercase tracking-wider ${
                        addon.available
                          ? 'bg-status-ok-soft text-status-ok'
                          : 'border border-line bg-recessed text-muted'
                      }`}
                    >
                      {addon.available ? <span className="h-1.5 w-1.5 rounded-full bg-status-ok" aria-hidden="true" /> : null}
                      {addon.available ? 'In stock' : 'Out of stock'}
                    </span>
                  </div>

                  <div className="col-span-2 md:order-2 md:col-span-5">
                    <p className="font-semibold text-ink">{addon.name}</p>
                    <p className="mt-1 text-xs text-muted">{addon.specNote}</p>
                  </div>

                  <div className="col-span-1 flex flex-wrap items-center gap-1.5 self-center md:order-3 md:col-span-2 md:self-start">
                    {addon.compatibleWith.map(sys => (
                      <span
                        key={sys}
                        className="mono-label border border-line-strong bg-recessed px-2 py-0.5 text-[0.7rem] font-medium uppercase text-ink"
                      >
                        {SYSTEM_CHIP_LABEL[sys]}
                      </span>
                    ))}
                  </div>

                  <div className="mono-label col-span-1 text-right md:order-5 md:col-span-2">
                    <span className="text-base font-semibold text-ink">{formatUsd(addon.installedPriceUsd)}</span>
                    <span className="block text-[0.72rem] text-muted">{addon.unit}</span>
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex items-center justify-between border-t border-line bg-recessed/65 px-4 py-2" aria-hidden="true">
              <MountingBolt className="h-3 w-3" />
              <span className="h-0.5 w-16 bg-line-strong/60" />
              <MountingBolt className="h-3 w-3" />
            </div>
          </div>
        </div>
      </section>

      <ApertureNotchEdge
        topFill="var(--recessed)"
        bottomFill="var(--accent)"
        lineColor="var(--line-strong)"
        accentColor="var(--signal-on-dark)"
      />

      {/* Full-bleed Armored Cobalt CTA Strip */}
      <section className="surface-armored-cobalt relative overflow-hidden py-12 text-on-accent">
        <ConduitTraceBackdrop dark />
        <div className="wrap relative z-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="eyebrow-on-dark">Site Assessment Enquiry</p>
            <h2 className="mt-1 font-display text-3xl font-extrabold uppercase tracking-tight text-on-accent sm:text-4xl">
              Not sure which camera count or zone plan fits your floor plan?
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-on-accent/90">
              Request a no-obligation on-site security assessment. We measure blind spots, check cable paths, and confirm a written fixed-price proposal within 24 hours.
            </p>
          </div>
          <SiteLink href="/contact/" className="button button-on-dark shrink-0">
            Request a site assessment
          </SiteLink>
        </div>
      </section>
    </>
  );
}
