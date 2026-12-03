import { business } from '../content/business';
import { site } from '../lib/site';
import { ConduitTraceBackdrop, RackVentBorder } from './artwork/bg-decorations';
import { ShieldReticleMark } from './artwork/brand-and-icons';
import { SiteLink } from './site-link';

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-contrast text-contrast-ink">
      <RackVentBorder />
      <ConduitTraceBackdrop dark />

      <div className="wrap relative z-10 py-12">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="inline-flex shrink-0 items-center justify-center border border-contrast-line bg-contrast-surface p-1.5">
                <ShieldReticleMark className="h-7 w-7 shrink-0" />
              </span>
              <p className="font-display text-2xl font-extrabold uppercase tracking-wide text-contrast-ink">
                {site.name}
              </p>
            </div>
            <p className="mt-3 max-w-sm text-sm text-contrast-muted">
              {site.description}
            </p>
            <div className="hazard-trim-on-dark mt-5 max-w-44" aria-hidden="true" />
          </div>

          <div className="md:col-span-3 md:border-l md:border-contrast-line md:pl-7">
            <p className="eyebrow-on-dark">Navigation</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li><SiteLink href="/" className="text-contrast-ink hover:text-signal-on-dark">Home</SiteLink></li>
              <li><SiteLink href="/packages/" className="text-contrast-ink hover:text-signal-on-dark">Packages</SiteLink></li>
              <li><SiteLink href="/systems/" className="text-contrast-ink hover:text-signal-on-dark">Systems</SiteLink></li>
              <li><SiteLink href="/contact/" className="text-contrast-ink hover:text-signal-on-dark">Site Assessment</SiteLink></li>
            </ul>
          </div>

          <div className="md:col-span-4 md:border-l md:border-contrast-line md:pl-7">
            <p className="eyebrow-on-dark">Direct Dispatch</p>
            <dl className="mt-3 space-y-2 text-sm text-contrast-muted">
              <div>
                <dt className="sr-only">Email</dt>
                <dd>
                  <a className="mono-label text-contrast-ink underline hover:text-signal-on-dark wrap-anywhere" href={`mailto:${business.email}`}>
                    {business.email}
                  </a>
                </dd>
              </div>
              {business.phone ? (
                <div>
                  <dt className="sr-only">Phone</dt>
                  <dd>
                    <a className="mono-label text-contrast-ink hover:text-signal-on-dark" href={`tel:${business.phone.replace(/[^\d+]/g, '')}`}>
                      {business.phone}
                    </a>
                  </dd>
                </div>
              ) : null}
              {business.address ? (
                <div>
                  <dt className="sr-only">Showroom address</dt>
                  <dd>{business.address}</dd>
                </div>
              ) : null}
            </dl>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-contrast-line pt-6 text-xs text-contrast-muted">
          <p>Survey times and written quotes are confirmed only when our team replies.</p>
          <span title="Made with love by jamstacks.net">
            with <span role="img" aria-label="love">❤️</span>{' '}
            <a className="text-contrast-ink no-underline hover:text-signal-on-dark hover:underline" href="https://jamstacks.net">
              jamstacks.net
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
