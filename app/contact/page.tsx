import type { Metadata } from 'next';
import {
  ConduitTraceBackdrop,
  MountingBolt,
  PerimeterBulkheadEdge,
  PerimeterWatermarkGrid,
} from '../../components/artwork/bg-decorations';
import { SpecBadgeIcons } from '../../components/artwork/brand-and-icons';
import { CopyEmail } from '../../components/copy-email';
import { GoogleMap } from '../../components/google-map';
import { JamstacksSupportForm } from '../../components/jamstacks-support-form';
import { PageHead } from '../../components/page-head';
import { ShowroomHours } from '../../components/showroom-hours';
import { business } from '../../content/business';
import { mapDirectionsUrl } from '../../lib/maps';
import { absoluteUrl } from '../../lib/paths';
import { site } from '../../lib/site';

export const metadata: Metadata = {
  title: 'Site Assessment',
  description: business.enquiries.introduction,
  alternates: { canonical: absoluteUrl('/contact/') },
};

export default function ContactPage() {
  const hosted = Boolean(site.jamstacksSite && site.jamstacksEmbedUrl);

  return (
    <>
      <PageHead eyebrow="Site Assessment Enquiry" title={business.enquiries.title}>
        <p>{business.enquiries.introduction}</p>
      </PageHead>

      {/* Assessment Intake Grid (60/40 split) */}
      <section className="relative overflow-hidden bg-bg py-12 sm:py-16">
        <PerimeterWatermarkGrid />
        <div className="wrap relative z-10 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left 60%: Checklist + Hosted Form (or Email Fallback) */}
          <div className="space-y-6 lg:col-span-7">
            <div className="spec-plate border-t-[3px] border-t-signal p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <p className="eyebrow">Assessment Checklist</p>
                <MountingBolt className="h-3.5 w-3.5" />
              </div>
              <h2 className="mt-1 font-display text-2xl font-bold uppercase text-ink">
                What to include in your message
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-muted">
                {business.enquiries.usefulToInclude.map(tip => (
                  <li key={tip} className="flex items-start gap-2.5">
                    <SpecBadgeIcons.Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-ink" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="spec-plate overflow-hidden border-t-[3px] border-t-accent" aria-label="Enquiry form">
              <div className="p-5 sm:p-7">
                <div className="flex items-center justify-between gap-2">
                  <p className="eyebrow">Send Your Enquiry</p>
                  <MountingBolt className="h-3.5 w-3.5" />
                </div>
                <h2 className="mt-1 font-display text-2xl font-bold uppercase text-ink">
                  Site-assessment request form
                </h2>
                <p className="mt-2 mb-5 text-sm text-muted">
                  Submissions are enquiries only — no appointment, installation date, or order is confirmed until our dispatch team replies.
                </p>

                {hosted ? (
                  <JamstacksSupportForm
                    siteId={site.jamstacksSite}
                    embedUrl={site.jamstacksEmbedUrl}
                    email={business.email}
                  />
                ) : (
                  <div className="viewport-bezel bg-recessed p-5">
                    <h3 className="font-display text-xl font-bold uppercase text-ink">
                      Email our survey desk directly
                    </h3>
                    <p className="mt-2 text-sm text-muted">
                      The hosted enquiry form is not connected on this preview. Send your property details directly to{' '}
                      <a className="mono-label text-link font-semibold wrap-anywhere" href={`mailto:${business.email}`}>
                        {business.email}
                      </a>{' '}
                      and our team will reply to arrange a survey window.
                    </p>
                    <div className="mt-4">
                      <a href={`mailto:${business.email}`} className="button w-full sm:w-auto">
                        Email survey desk directly
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="spec-plate border-t-[3px] border-t-status-ok p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <p className="eyebrow">Commissioning Guarantee</p>
                <MountingBolt className="h-3.5 w-3.5" />
              </div>
              <h2 className="mt-1 font-display text-2xl font-bold uppercase text-ink">
                How every site-assessment enquiry is handled
              </h2>
              <dl className="mt-4 grid gap-4 border-t border-line pt-4 sm:grid-cols-3">
                <div>
                  <dt className="mono-label text-xs font-semibold uppercase tracking-wider text-signal">Fixed Quote</dt>
                  <dd className="mt-1 text-sm text-muted">Written itemized total before any cable is pulled or drill bit touches a wall.</dd>
                </div>
                <div>
                  <dt className="mono-label text-xs font-semibold uppercase tracking-wider text-signal">100% Ownership</dt>
                  <dd className="mt-1 text-sm text-muted">Local NVR storage and alarm credentials belong to you with zero mandatory lock-in.</dd>
                </div>
                <div>
                  <dt className="mono-label text-xs font-semibold uppercase tracking-wider text-signal">Direct Dispatch</dt>
                  <dd className="mt-1 text-sm text-muted">Your enquiry goes straight to our commissioning technicians — never resold to third parties.</dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Right 40%: Riveted Direct Contact & Showroom Plate */}
          <aside aria-label="Direct contact details" className="spec-plate overflow-hidden lg:col-span-5">
            <div className="flex items-center justify-between bg-contrast px-5 py-3 text-contrast-ink">
              <span className="mono-label text-xs font-semibold uppercase tracking-wider">
                {business.address ? 'Direct Dispatch & Showroom' : 'Direct Dispatch'}
              </span>
              <span className="led-pip-signal" aria-hidden="true" />
            </div>
            <div className="hazard-trim-on-dark bg-contrast" aria-hidden="true" />

            <div className="space-y-6 p-5 sm:p-6">
              <div>
                <p className="mono-label text-xs font-semibold uppercase tracking-wider text-muted">
                  Public enquiry email
                </p>
                <p className="mt-1">
                  <a className="mono-label text-link text-sm font-semibold wrap-anywhere sm:text-base" href={`mailto:${business.email}`}>
                    {business.email}
                  </a>
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <CopyEmail email={business.email} />
                </div>
              </div>

              {business.phone ? (
                <div className="border-t border-line pt-5">
                  <p className="mono-label text-xs font-semibold uppercase tracking-wider text-muted">
                    Survey desk phone
                  </p>
                  <p className="mt-1">
                    <a className="mono-label text-link text-base font-semibold" href={`tel:${business.phone.replace(/[^\d+]/g, '')}`}>
                      {business.phone}
                    </a>
                  </p>
                </div>
              ) : null}

              {business.address ? (
                <div className="border-t border-line pt-5">
                  <p className="eyebrow">Find us</p>
                  <p className="mt-1 text-sm font-semibold text-ink">{business.address}</p>
                  {business.addressNote ? (
                    <p className="mt-1 text-xs text-muted">{business.addressNote}</p>
                  ) : null}
                  <a
                    href={mapDirectionsUrl(business.address)}
                    target="_blank"
                    rel="noreferrer"
                    className="text-link mt-2 inline-block text-xs font-semibold uppercase tracking-wider"
                  >
                    Open directions
                  </a>
                </div>
              ) : null}

              {business.serviceArea ? (
                <div className="border-t border-line pt-5">
                  <p className="mono-label text-xs font-semibold uppercase tracking-wider text-muted">
                    Service area
                  </p>
                  <p className="mt-1 text-sm text-muted">{business.serviceArea}</p>
                </div>
              ) : null}

              {business.hours.length ? (
                <div className="border-t border-line pt-5">
                  <p className="mono-label mb-2 text-xs font-semibold uppercase tracking-wider text-muted">
                    {business.address ? 'Showroom & survey desk hours' : 'Survey desk hours'}
                  </p>
                  <ShowroomHours hours={business.hours} />
                </div>
              ) : null}

              {business.address ? (
                <div className="viewport-bezel overflow-hidden p-1">
                  <GoogleMap address={business.address} title="Showroom and dispatch workshop map" />
                </div>
              ) : null}
            </div>
          </aside>
        </div>
      </section>

      <PerimeterBulkheadEdge
        topFill="var(--bg)"
        bottomFill="var(--contrast)"
        lineColor="var(--line-strong)"
        accentColor="var(--signal-on-dark)"
      />

      {/* 45-Minute Site Assessment Briefing (dark contrast console band) */}
      <section className="blueprint-grid-dark relative overflow-hidden bg-contrast py-14 text-contrast-ink">
        <ConduitTraceBackdrop dark />
        <div className="wrap relative z-10">
          <p className="eyebrow-on-dark">On-Site Process</p>
          <h2 className="mt-1 font-display text-3xl font-extrabold uppercase tracking-tight text-contrast-ink sm:text-4xl">
            What happens during a 45-minute site assessment
          </h2>

          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            <li className="rack-bay border-t-[3px] border-t-signal-on-dark p-5">
              <div className="flex items-center justify-between border-b border-contrast-line pb-3">
                <span className="font-display text-4xl font-extrabold leading-none text-signal-on-dark">01</span>
                <MountingBolt className="h-3 w-3 opacity-60" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold uppercase text-contrast-ink">
                Blind-Spot Walkthrough
              </h3>
              <p className="mt-2 text-sm text-contrast-muted">
                We inspect driveways, porches, retail doorways, stockrooms, and rear delivery alleys to map camera fields of view and entry sensors.
              </p>
            </li>
            <li className="rack-bay border-t-[3px] border-t-accent-on-dark p-5">
              <div className="flex items-center justify-between border-b border-contrast-line pb-3">
                <span className="font-display text-4xl font-extrabold leading-none text-signal-on-dark">02</span>
                <MountingBolt className="h-3 w-3 opacity-60" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold uppercase text-contrast-ink">
                Cable-Route Check
              </h3>
              <p className="mt-2 text-sm text-contrast-muted">
                We confirm attic, soffit, wall-cavity, or surface-conduit routes and check where your NVR, alarm hub, and router will sit cleanly.
              </p>
            </li>
            <li className="rack-bay border-t-[3px] border-t-status-ok-on-dark p-5">
              <div className="flex items-center justify-between border-b border-contrast-line pb-3">
                <span className="font-display text-4xl font-extrabold leading-none text-status-ok-on-dark">03</span>
                <span className="led-pip-ok" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold uppercase text-contrast-ink">
                Written Fixed-Price Proposal
              </h3>
              <p className="mt-2 text-sm text-contrast-muted">
                Within 24 hours we email an itemized hardware manifest, fixed installed total, and optional monitoring breakdown with zero sales pressure.
              </p>
            </li>
          </ol>
        </div>
      </section>
    </>
  );
}
