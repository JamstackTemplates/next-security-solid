import { formatUsd, type AvailabilityState, type PackageCategory, type SecurityPackage } from '../content/packages';
import { MountingBolt } from './artwork/bg-decorations';
import { SpecBadgeIcons } from './artwork/brand-and-icons';
import { SiteLink } from './site-link';

const CATEGORY_LABEL: Record<PackageCategory, string> = {
  cctv: 'CCTV',
  alarm: 'Smart Alarm',
  intercom: 'Intercom',
  bundle: 'Bundle',
};

const AVAILABILITY_LABEL: Record<AvailabilityState, string> = {
  popular: 'Popular',
  available: 'Available',
  'lead-time': 'Lead time',
  unavailable: 'Unavailable',
};

export function PackageSpecPlate({ pkg, compact = false }: { pkg: SecurityPackage; compact?: boolean }) {
  const isUnavailable = pkg.availability === 'unavailable';
  const isLeadTime = pkg.availability === 'lead-time';

  return (
    <article
      id={pkg.id}
      className={`spec-plate flex flex-col overflow-hidden ${pkg.featured ? 'spec-plate-chamfer' : ''}`}
    >
      {/* Riveted dark technical header strip */}
      <div
        className={`flex flex-wrap items-center justify-between gap-2 bg-contrast py-2.5 pl-3.5 text-contrast-ink sm:pl-4 ${
          pkg.featured ? 'pr-6 sm:pr-7' : 'pr-3.5 sm:pr-4'
        }`}
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="led-pip-signal" aria-hidden="true" />
          <span className="mono-label text-xs font-semibold tracking-wider text-contrast-ink">
            {pkg.code}
          </span>
          <span className="inline-flex items-center gap-1 border border-contrast-line bg-contrast-surface px-2 py-0.5 font-mono text-[0.7rem] uppercase tracking-wider text-contrast-muted">
            {pkg.propertyType === 'home' ? <SpecBadgeIcons.Home className="h-3.5 w-3.5" /> : <SpecBadgeIcons.Shop className="h-3.5 w-3.5" />}
            {pkg.propertyType === 'home' ? 'Home' : 'Shop'}
          </span>
          <span className="font-mono text-[0.7rem] uppercase tracking-wider text-contrast-muted">
            {CATEGORY_LABEL[pkg.category]}
          </span>
        </div>

        <span
          className={`mono-label px-2 py-0.5 text-[0.7rem] font-semibold uppercase tracking-wider ${
            isUnavailable
              ? 'border border-contrast-line bg-contrast-surface text-contrast-muted'
              : isLeadTime
                ? 'bg-signal-on-dark/20 text-signal-on-dark'
                : pkg.availability === 'popular'
                  ? 'bg-signal-on-dark text-contrast'
                  : 'bg-status-ok-on-dark/20 text-status-ok-on-dark'
          }`}
        >
          {AVAILABILITY_LABEL[pkg.availability]}
        </span>
      </div>

      {pkg.featured ? <div className="hazard-trim-on-dark bg-contrast" aria-hidden="true" /> : null}

      {/* Main body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-2xl font-bold uppercase leading-tight text-ink sm:text-[1.75rem]">
          {pkg.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{pkg.summary}</p>

        {/* Price readout bay */}
        <div className="mt-4 flex flex-wrap items-baseline justify-between gap-3 border border-line border-l-[3px] border-l-accent bg-recessed px-4 py-3">
          <div>
            <span className="mono-label text-2xl font-semibold text-ink sm:text-3xl">
              {formatUsd(pkg.installedPriceUsd)}
            </span>
            <span className="ml-2 font-mono text-xs uppercase tracking-wider text-muted">
              installed
            </span>
          </div>
          <div className="mono-label text-xs font-medium text-muted">
            {pkg.optionalMonitoringMonthlyUsd > 0
              ? `Optional monitoring: ${formatUsd(pkg.optionalMonitoringMonthlyUsd)}/mo`
              : 'Self-monitored · $0/mo'}
          </div>
        </div>

        {pkg.availabilityNote ? (
          <p className="mono-label mt-3 border-l-2 border-signal bg-signal-soft px-3 py-1.5 text-xs font-medium text-ink">
            {pkg.availabilityNote}
          </p>
        ) : null}

        {/* Coverage & commissioning metadata */}
        <dl className="mt-4 grid grid-cols-1 gap-2 border-b border-line pb-4 text-xs sm:grid-cols-3">
          <div className="sm:col-span-2">
            <dt className="mono-label uppercase tracking-wider text-muted">Coverage</dt>
            <dd className="mt-0.5 font-medium text-ink">{pkg.coverageSpec}</dd>
          </div>
          <div>
            <dt className="mono-label uppercase tracking-wider text-muted">Install &amp; Warranty</dt>
            <dd className="mono-label mt-0.5 font-medium text-ink">
              {pkg.installDuration} · {pkg.warrantyYears} yr
            </dd>
          </div>
        </dl>

        {/* Hardware manifest */}
        <div className="mt-4 flex-1">
          <p className="mono-label text-[0.72rem] font-semibold uppercase tracking-wider text-muted">
            Included hardware manifest
          </p>
          <ul className={`mt-2.5 space-y-2 text-sm text-ink ${compact ? '' : ''}`}>
            {pkg.hardwareIncluded.map(item => (
              <li key={item} className="flex items-start gap-2.5">
                <SpecBadgeIcons.Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-ink" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Footer CTA with slotted corner mounting bolts */}
        <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-4">
          <MountingBolt className="h-3.5 w-3.5 shrink-0" />
          <SiteLink
            href="/contact/"
            className={isUnavailable ? 'button button-quiet w-full sm:w-auto' : 'button w-full sm:w-auto'}
          >
            {isUnavailable ? 'Ask about availability' : 'Enquire about this package'}
          </SiteLink>
          <MountingBolt className="h-3.5 w-3.5 shrink-0" />
        </div>
      </div>
    </article>
  );
}
