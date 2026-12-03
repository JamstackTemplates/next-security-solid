import type { Metadata } from 'next';
import {
  ApertureNotchEdge,
  ConduitTraceBackdrop,
  MountingBolt,
  PerimeterWatermarkGrid,
  RadarArcBackdrop,
} from '../components/artwork/bg-decorations';
import { ConduitRuleDivider, SpecBadgeIcons } from '../components/artwork/brand-and-icons';
import { AlarmPanelDiagram, IntercomPlateDiagram, TurretCameraDiagram } from '../components/artwork/hardware-diagrams';
import { GoogleMap } from '../components/google-map';
import { Hero } from '../components/hero-perimeter';
import { PackageSpecPlate } from '../components/package-spec-plate';
import { ShowroomHours } from '../components/showroom-hours';
import { SiteLink } from '../components/site-link';
import { business, headline, introduction } from '../content/business';
import { packages } from '../content/packages';
import { mapDirectionsUrl } from '../lib/maps';
import { absoluteUrl } from '../lib/paths';
import { businessStructuredData, jsonLd } from '../lib/structured-data';

export const metadata: Metadata = {
  alternates: { canonical: absoluteUrl('/') },
};

export default function HomePage() {
  const hasContactDetails = Boolean(business.address || business.serviceArea || business.phone || business.hours.length);
  const featuredHome = packages.find(pkg => pkg.featured && pkg.propertyType === 'home');
  const featuredShop = packages.find(pkg => pkg.featured && pkg.propertyType === 'shop');
  const flagshipPackages = [featuredHome, featuredShop].filter(
    (pkg): pkg is NonNullable<typeof pkg> => Boolean(pkg),
  );

  return (
    <>
      {/* Band 1: Hero Perimeter Band (ends with stepped PerimeterBulkheadEdge into contrast band) */}
      <Hero
        visualAlt="Isometric architectural illustration of a home-and-shop perimeter protected by wired 4K PoE turret cameras, a brushed-metal video intercom, interior alarm motion sensors, and conduit routed to an on-site NVR panel"
        visualCaption="Wired 4K perimeter cameras, brushed-metal door intercom, entry motion sensors, and local NVR conduit."
        legend={[
          { tone: 'signal', label: '4K PoE CCTV' },
          { tone: 'accent', label: 'Wired NVR & Conduit' },
          { tone: 'ok', label: 'Intercom & Sensors' },
        ]}
      >
        <Hero.Eyebrow>Wired residential &amp; retail security</Hero.Eyebrow>
        <Hero.Heading>{headline}</Hero.Heading>
        <Hero.Introduction>{introduction}</Hero.Introduction>
        <Hero.Actions>
          <Hero.PrimaryAction>Request a site assessment</Hero.PrimaryAction>
          <Hero.SecondaryAction>Compare packages</Hero.SecondaryAction>
        </Hero.Actions>
        <Hero.SpecStrip>
          <Hero.SpecItem label="Ownership" value="100% Yours" />
          <Hero.SpecItem label="Cloud Fee" value="$0 Required" />
          <Hero.SpecItem label="Warranty" value="3-Year Parts" />
        </Hero.SpecStrip>
      </Hero>

      {/* Band 2: Three Core Security Layers (full-bleed dark control-room band) */}
      <section className="blueprint-grid-dark relative overflow-hidden bg-contrast py-14 text-contrast-ink sm:py-18">
        <ConduitTraceBackdrop dark />
        <div className="wrap relative z-10">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-contrast-line pb-6">
            <div>
              <p className="eyebrow-on-dark">Core Security Layers</p>
              <h2 className="mt-1 font-display text-3xl font-extrabold uppercase tracking-tight text-contrast-ink sm:text-4xl">
                Three physical layers, engineered to work together
              </h2>
            </div>
            <SiteLink
              href="/systems/"
              className="mono-label text-xs font-semibold uppercase tracking-wider text-signal-on-dark underline hover:text-contrast-ink"
            >
              Read full system architecture →
            </SiteLink>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            <article className="rack-bay flex flex-col border-t-[3px] border-t-signal-on-dark">
              <div className="flex items-center justify-between border-b border-contrast-line px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="led-pip-signal" aria-hidden="true" />
                  <span className="mono-label text-xs font-semibold uppercase tracking-wider text-signal-on-dark">
                    Layer 01 // CCTV Surveillance
                  </span>
                </div>
                <SpecBadgeIcons.Camera className="h-4 w-4 text-contrast-muted" />
              </div>
              <div className="flex flex-1 flex-col p-4">
                <div className="border border-contrast-line/80 bg-contrast p-1.5">
                  <TurretCameraDiagram />
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold uppercase text-contrast-ink">
                  4K PoE Cameras &amp; Local NVR
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-contrast-muted">
                  Power-over-Ethernet turret and vandal-resistant dome cameras record continuously to an encrypted on-site NVR. Large low-light sensors capture full-color night detail without monthly cloud subscriptions.
                </p>
                <p className="mono-label mt-4 border-t border-contrast-line pt-3 text-xs text-contrast-muted">
                  IP67 / IK10 · 14–45 DAYS LOCAL · FREE APP
                </p>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <SiteLink href="/systems/#cctv" className="inline-block text-sm font-semibold text-signal-on-dark underline">
                    Inspect CCTV topology
                  </SiteLink>
                  <MountingBolt className="h-3 w-3 opacity-60" />
                </div>
              </div>
            </article>

            <article className="rack-bay flex flex-col border-t-[3px] border-t-status-ok-on-dark">
              <div className="flex items-center justify-between border-b border-contrast-line px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="led-pip-ok" aria-hidden="true" />
                  <span className="mono-label text-xs font-semibold uppercase tracking-wider text-signal-on-dark">
                    Layer 02 // Smart Alarms
                  </span>
                </div>
                <SpecBadgeIcons.Alarm className="h-4 w-4 text-contrast-muted" />
              </div>
              <div className="flex flex-1 flex-col p-4">
                <div className="border border-contrast-line/80 bg-contrast p-1.5">
                  <AlarmPanelDiagram />
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold uppercase text-contrast-ink">
                  Dual-Path Ethernet &amp; 4G LTE Alarms
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-contrast-muted">
                  Pet-immune residential sensors, dual-tech commercial detectors, glass-break sensors, and roller-shutter contacts report over broadband with instant cellular failover and 24-hour backup battery power.
                </p>
                <p className="mono-label mt-4 border-t border-contrast-line pt-3 text-xs text-contrast-muted">
                  24H BATTERY · DUAL-PATH LTE · OPTIONAL UL
                </p>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <SiteLink href="/systems/#alarms" className="inline-block text-sm font-semibold text-signal-on-dark underline">
                    Inspect alarm architecture
                  </SiteLink>
                  <MountingBolt className="h-3 w-3 opacity-60" />
                </div>
              </div>
            </article>

            <article className="rack-bay flex flex-col border-t-[3px] border-t-accent-on-dark">
              <div className="flex items-center justify-between border-b border-contrast-line px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="led-pip-accent" aria-hidden="true" />
                  <span className="mono-label text-xs font-semibold uppercase tracking-wider text-signal-on-dark">
                    Layer 03 // Video Intercoms
                  </span>
                </div>
                <SpecBadgeIcons.Intercom className="h-4 w-4 text-contrast-muted" />
              </div>
              <div className="flex flex-1 flex-col p-4">
                <div className="border border-contrast-line/80 bg-contrast p-1.5">
                  <IntercomPlateDiagram />
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold uppercase text-contrast-ink">
                  Video Entry &amp; Electric Door Release
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-contrast-muted">
                  Brushed-aluminum and stainless outdoor call stations connect to indoor PoE monitors and your smartphone, letting you screen visitors or couriers and trigger electric door strikes with one tap.
                </p>
                <p className="mono-label mt-4 border-t border-contrast-line pt-3 text-xs text-contrast-muted">
                  1080P HDR · RFID ACCESS · REMOTE UNLOCK
                </p>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <SiteLink href="/systems/#intercoms" className="inline-block text-sm font-semibold text-signal-on-dark underline">
                    Inspect intercom wiring
                  </SiteLink>
                  <MountingBolt className="h-3 w-3 opacity-60" />
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <ConduitRuleDivider topFill="var(--contrast)" bottomFill="var(--recessed)" />

      {/* Band 3: Flagship Packages (recessed machined-grain band with architectural watermark) */}
      <section className="surface-recessed-grain relative overflow-hidden pt-10 pb-16 sm:pt-12 sm:pb-20">
        <PerimeterWatermarkGrid />
        <div className="wrap relative z-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="border-l-[3px] border-signal pl-4">
              <p className="eyebrow">Flagship Installed Suites</p>
              <h2 className="mt-1 font-display text-3xl font-extrabold uppercase tracking-tight text-ink sm:text-4xl">
                Complete perimeter bundles with transparent installed pricing
              </h2>
            </div>
            <SiteLink href="/packages/" className="button button-quiet">
              View all 8 packages &amp; add-ons
            </SiteLink>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {flagshipPackages.map(pkg => (
              <PackageSpecPlate key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      <ApertureNotchEdge topFill="var(--recessed)" bottomFill="var(--bg)" />

      {/* Band 4: Four-Step Commissioning Process (clean ground band with conduit busbar) */}
      <section className="relative overflow-hidden bg-bg py-12 sm:py-16">
        <ConduitTraceBackdrop />
        <div className="wrap relative z-10">
          <p className="eyebrow">Commissioning Standard</p>
          <h2 className="mt-1 font-display text-3xl font-extrabold uppercase tracking-tight text-ink sm:text-4xl">
            Four steps from site walk to clean handover
          </h2>

          <div className="relative mt-10">
            {/* Heavy-gauge horizontal conduit busbar behind steps on md+ */}
            <div
              className="pointer-events-none absolute top-9 right-10 left-10 hidden md:block"
              aria-hidden="true"
            >
              <div className="h-[3px] w-full bg-line-strong" />
              <div className="mt-1 h-px w-full border-t border-dashed border-line-strong opacity-60" />
            </div>

            <ol className="relative grid gap-6 md:grid-cols-4">
              <li className="spec-plate border-t-[3px] border-t-accent p-5">
                <div className="flex items-center justify-between border-b border-line pb-3">
                  <span className="font-display text-5xl font-extrabold leading-none text-signal">01</span>
                  <span className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-3 w-3 border-2 border-line-strong bg-signal" />
                    <MountingBolt className="h-3 w-3" />
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold uppercase text-ink">Site Survey</h3>
                <p className="mt-2 text-sm text-muted">
                  We walk every entrance, driveway, alley, and blind spot on site to measure mounting heights and lighting conditions.
                </p>
              </li>
              <li className="spec-plate border-t-[3px] border-t-accent p-5">
                <div className="flex items-center justify-between border-b border-line pb-3">
                  <span className="font-display text-5xl font-extrabold leading-none text-signal">02</span>
                  <span className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-3 w-3 border-2 border-line-strong bg-signal" />
                    <MountingBolt className="h-3 w-3" />
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold uppercase text-ink">Coverage Plan</h3>
                <p className="mt-2 text-sm text-muted">
                  You receive a written fixed-price proposal showing camera angles, sensor zones, cable routes, and optional monitoring rates.
                </p>
              </li>
              <li className="spec-plate border-t-[3px] border-t-accent p-5">
                <div className="flex items-center justify-between border-b border-line pb-3">
                  <span className="font-display text-5xl font-extrabold leading-none text-signal">03</span>
                  <span className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-3 w-3 border-2 border-line-strong bg-signal" />
                    <MountingBolt className="h-3 w-3" />
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold uppercase text-ink">Clean Cable Install</h3>
                <p className="mt-2 text-sm text-muted">
                  Technicians route Cat6 and alarm cabling inside wall cavities, soffits, or surface-matched conduit with weatherproof seals.
                </p>
              </li>
              <li className="spec-plate border-t-[3px] border-t-status-ok p-5">
                <div className="flex items-center justify-between border-b border-line pb-3">
                  <span className="font-display text-5xl font-extrabold leading-none text-status-ok">04</span>
                  <span className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="led-pip-ok" />
                    <MountingBolt className="h-3 w-3" />
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold uppercase text-ink">Handover &amp; Walkthrough</h3>
                <p className="mt-2 text-sm text-muted">
                  We label every zone, configure mobile viewing with your credentials, and verify every trigger together.
                </p>
              </li>
            </ol>
          </div>
        </div>
      </section>

      <ConduitRuleDivider topFill="var(--bg)" bottomFill="var(--recessed)" />

      {/* Band 5: Showroom, Service Area & Assessment Band (asymmetric 60/40 split on recessed ground) */}
      <section className="surface-recessed-grain relative overflow-hidden py-12 sm:py-16">
        <RadarArcBackdrop align="left" />
        <div className="wrap relative z-10 grid gap-8 lg:grid-cols-12">
          {hasContactDetails ? (
            <div className="spec-plate overflow-hidden lg:col-span-7">
              <div className="flex items-center justify-between bg-contrast px-6 py-2.5 text-contrast-ink">
                <div className="flex items-center gap-2">
                  <span className="led-pip-ok" aria-hidden="true" />
                  <span className="mono-label text-xs font-semibold uppercase tracking-wider text-contrast-ink">
                    {business.address ? 'Find us' : 'Contact details'}
                  </span>
                </div>
                <MountingBolt className="h-3 w-3 opacity-75" />
              </div>

              <div className="p-6 sm:p-7">
                <div className="flex items-start justify-between gap-3 border-b border-line pb-4">
                  <h2 className="font-display text-2xl font-extrabold uppercase text-ink sm:text-3xl">
                    {business.address ? 'Hardware showroom & dispatch desk' : 'Survey desk'}
                  </h2>
                  <span className="spec-rivet mt-1.5" aria-hidden="true" />
                </div>

                <div className={business.hours.length && (business.address || business.serviceArea || business.phone)
                  ? "mt-5 grid gap-6 md:grid-cols-2"
                  : "mt-5 grid gap-6"}>
                  {business.address || business.serviceArea || business.phone ? (
                    <div className="space-y-4 text-sm">
                      {business.address ? (
                        <div>
                          <p className="mono-label text-xs font-semibold uppercase tracking-wider text-muted">
                            Showroom address
                          </p>
                          <p className="mt-1 font-semibold text-ink">{business.address}</p>
                          {business.addressNote ? (
                            <p className="mt-1 text-muted">{business.addressNote}</p>
                          ) : null}
                          <a
                            href={mapDirectionsUrl(business.address)}
                            target="_blank"
                            rel="noreferrer"
                            className="text-link mt-2 inline-block text-xs font-semibold uppercase tracking-wider"
                          >
                            Get directions
                          </a>
                        </div>
                      ) : null}

                      {business.serviceArea ? (
                        <div>
                          <p className="mono-label text-xs font-semibold uppercase tracking-wider text-muted">
                            Installation coverage
                          </p>
                          <p className="mt-1 text-muted">{business.serviceArea}</p>
                        </div>
                      ) : null}

                      {business.phone ? (
                        <div>
                          <p className="mono-label text-xs font-semibold uppercase tracking-wider text-muted">
                            Survey desk phone
                          </p>
                          <p className="mt-1">
                            <a className="mono-label text-link font-semibold" href={`tel:${business.phone.replace(/[^\d+]/g, '')}`}>
                              {business.phone}
                            </a>
                          </p>
                        </div>
                      ) : null}
                    </div>
                  ) : null}

                  {business.hours.length ? (
                    <div>
                      <p className="mono-label mb-2 text-xs font-semibold uppercase tracking-wider text-muted">
                        {business.address ? 'Showroom hours' : 'Survey desk hours'}
                      </p>
                      <ShowroomHours hours={business.hours} compact />
                    </div>
                  ) : null}
                </div>

                {business.address ? (
                  <div className="viewport-bezel mt-6 overflow-hidden p-1">
                    <GoogleMap address={business.address} title="Showroom and dispatch workshop location" />
                  </div>
                ) : null}
              </div>
            </div>
          ) : null}

          {/* Armored-cobalt assessment CTA bulkhead */}
          <div className={`surface-armored-cobalt relative flex flex-col justify-between overflow-hidden border-2 border-accent text-on-accent shadow-[0_4px_0_rgba(12,20,30,0.22)] ${hasContactDetails ? 'lg:col-span-5' : 'lg:col-span-12'}`}>
            <div className="hazard-trim-on-dark" aria-hidden="true" />
            <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
              <div>
                <p className="eyebrow-on-dark">No-Obligation Survey</p>
                <h2 className="mt-2 font-display text-3xl font-extrabold uppercase leading-tight text-on-accent sm:text-4xl">
                  Plan your perimeter before buying hardware
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-on-accent/90 sm:text-base">
                  Tell us whether you are protecting a home or a retail shop, which entrances matter most, and when you would like a technician to visit. We reply to confirm your survey window and provide a written fixed-price quote.
                </p>
                <ul className="mt-6 space-y-2.5 border-t border-on-accent/25 pt-5 text-sm text-on-accent/95">
                  <li className="flex items-start gap-2.5">
                    <SpecBadgeIcons.Check className="mt-0.5 h-4 w-4 shrink-0 text-signal-on-dark" />
                    <span>45-minute on-site blind-spot and cable-route check</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <SpecBadgeIcons.Check className="mt-0.5 h-4 w-4 shrink-0 text-signal-on-dark" />
                    <span>Itemized hardware manifest with upfront installed pricing</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <SpecBadgeIcons.Check className="mt-0.5 h-4 w-4 shrink-0 text-signal-on-dark" />
                    <span>Zero mandatory monitoring contracts or cloud lock-in</span>
                  </li>
                </ul>

                <dl className="mt-6 grid grid-cols-3 gap-2 border border-on-accent/25 bg-contrast/35 p-3">
                  <div>
                    <dt className="mono-label text-[0.62rem] uppercase tracking-wider text-on-accent/75 sm:text-[0.65rem]">Walkthrough</dt>
                    <dd className="mono-label mt-0.5 whitespace-nowrap text-xs font-semibold text-on-accent sm:text-sm">45 min</dd>
                  </div>
                  <div className="border-l border-on-accent/20 pl-2.5">
                    <dt className="mono-label text-[0.62rem] uppercase tracking-wider text-on-accent/75 sm:text-[0.65rem]">Quote</dt>
                    <dd className="mono-label mt-0.5 whitespace-nowrap text-xs font-semibold text-on-accent sm:text-sm">24 hrs</dd>
                  </div>
                  <div className="border-l border-on-accent/20 pl-2.5">
                    <dt className="mono-label text-[0.62rem] uppercase tracking-wider text-on-accent/75 sm:text-[0.65rem]">Lock-in</dt>
                    <dd className="mono-label mt-0.5 whitespace-nowrap text-xs font-semibold text-on-accent sm:text-sm">$0 / mo</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 border-t border-on-accent/25 pt-5">
                <SiteLink href="/contact/" className="button button-on-dark w-full">
                  Request a site assessment
                </SiteLink>
                <p className="mt-3 text-center text-xs text-on-accent/85">
                  Or email{' '}
                  <a className="mono-label underline hover:text-signal-on-dark wrap-anywhere" href={`mailto:${business.email}`}>
                    {business.email}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(businessStructuredData()) }}
      />
    </>
  );
}
