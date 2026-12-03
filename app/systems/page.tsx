import type { Metadata } from 'next';
import {
  ApertureNotchEdge,
  ConduitTraceBackdrop,
  MountingBolt,
  PerimeterWatermarkGrid,
  RadarArcBackdrop,
} from '../../components/artwork/bg-decorations';
import { ConduitRuleDivider, SpecBadgeIcons } from '../../components/artwork/brand-and-icons';
import { AlarmDualPathSvg, CctvTopologySvg, IntercomWiringSvg } from '../../components/artwork/system-topologies';
import { PageHead } from '../../components/page-head';
import { SiteLink } from '../../components/site-link';
import { faqItems } from '../../content/faq';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: 'Security Systems Guide',
  description: 'Plain-English engineering guide covering wired PoE CCTV, dual-path smart alarms, video intercom entry control, and technical FAQ.',
  alternates: { canonical: absoluteUrl('/systems/') },
};

export default function SystemsPage() {
  return (
    <>
      <PageHead
        eyebrow="System Architecture & Technical Guide"
        title="How each security layer is wired and commissioned"
        footer={
          <nav aria-label="System sections" className="flex flex-wrap gap-2">
            <a href="#cctv" className="button button-quiet min-h-9 px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider">
              01 · CCTV
            </a>
            <a href="#alarms" className="button button-quiet min-h-9 px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider">
              02 · Smart Alarms
            </a>
            <a href="#intercoms" className="button button-quiet min-h-9 px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider">
              03 · Intercoms
            </a>
            <a href="#faq" className="button button-quiet min-h-9 px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider">
              04 · Technical FAQ
            </a>
          </nav>
        }
      >
        <p>
          Understand how wired cameras, dual-path alarm panels, and video intercoms behave in everyday use — including night vision, power outages, cabling finish, and local ownership — before scheduling a site walk.
        </p>
      </PageHead>

      {/* Section 1: CCTV Architecture (60/40 split) */}
      <section id="cctv" className="relative overflow-hidden bg-bg py-14 sm:py-18">
        <ConduitTraceBackdrop />
        <div className="wrap relative z-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="viewport-bezel p-2 sm:p-2.5 lg:col-span-7">
            <CctvTopologySvg />
          </div>
          <div className="lg:col-span-5">
            <p className="eyebrow">01 // CCTV Surveillance</p>
            <h2 className="mt-1 text-balance font-display text-3xl font-extrabold uppercase tracking-tight text-ink sm:text-4xl">
              Wired PoE cameras with encrypted local recording
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Every exterior camera runs over a single concealed Cat6 Power-over-Ethernet cable back to a dedicated local NVR. Unlike battery Wi-Fi cameras, PoE turrets never drop off congested wireless networks or miss motion clips between sleep cycles.
            </p>
            <ul className="mt-5 space-y-3 border-t border-line pt-4 text-sm text-ink">
              <li className="flex items-start gap-2.5">
                <SpecBadgeIcons.Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-ink" />
                <span>Large F1.0 color-night sensors capture crisp license plates and faces under normal porch or street light.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <SpecBadgeIcons.Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-ink" />
                <span>IP67 weather-sealed aluminum housings and IK10 vandal domes withstand rain, freezing winters, and tampering.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <SpecBadgeIcons.Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-ink" />
                <span>Configurable privacy masks black out neighboring windows while keeping your property boundary sharp.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <ConduitRuleDivider topFill="var(--bg)" bottomFill="var(--recessed)" />

      {/* Section 2: Smart Alarm Architecture (reversed 40/60 split on recessed band) */}
      <section id="alarms" className="surface-recessed-grain relative overflow-hidden pt-10 pb-16 sm:pt-12 sm:pb-20">
        <RadarArcBackdrop align="left" />
        <div className="wrap relative z-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="order-2 lg:order-1 lg:col-span-5">
            <p className="eyebrow">02 // Smart Alarms</p>
            <h2 className="mt-1 text-balance font-display text-3xl font-extrabold uppercase tracking-tight text-ink sm:text-4xl">
              Dual-path Ethernet and 4G LTE failover
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              The control hub connects to your router over Ethernet and automatically switches to cellular 4G LTE if broadband goes down or a line is cut. A 24-hour internal battery keeps sensors armed and sirens active through mains outages.
            </p>
            <ul className="mt-5 space-y-3 border-t border-line pt-4 text-sm text-ink">
              <li className="flex items-start gap-2.5">
                <SpecBadgeIcons.Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-ink" />
                <span>Pet-immune PIR detectors ignore pets up to 55 lb in homes; commercial sites use dual-tech PIR plus microwave sensors.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <SpecBadgeIcons.Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-ink" />
                <span>Armored roller-shutter floor contacts, magnetic reed switches, and acoustic glass-break detectors guard every perimeter opening.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <SpecBadgeIcons.Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-ink" />
                <span>Self-monitor via instant smartphone push alerts at $0/month, or enable month-to-month UL central station monitoring anytime.</span>
              </li>
            </ul>
          </div>
          <div className="viewport-bezel order-1 p-2 sm:p-2.5 lg:order-2 lg:col-span-7">
            <AlarmDualPathSvg />
          </div>
        </div>
      </section>

      <ApertureNotchEdge topFill="var(--recessed)" bottomFill="var(--bg)" />

      {/* Section 3: Intercom & Entry Control (full-width stacked schematic plate) */}
      <section id="intercoms" className="relative overflow-hidden bg-bg py-12 sm:py-16">
        <ConduitTraceBackdrop />
        <div className="wrap relative z-10">
          <div className="max-w-3xl border-l-[3px] border-signal pl-4">
            <p className="eyebrow">03 // Video Intercom &amp; Entry Control</p>
            <h2 className="mt-1 text-balance font-display text-3xl font-extrabold uppercase tracking-tight text-ink sm:text-4xl">
              Screen every visitor and release doors from wall or phone
            </h2>
          </div>

          <div className="viewport-bezel mt-7 p-2 sm:p-3">
            <IntercomWiringSvg />
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="spec-plate border-t-[3px] border-t-accent p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="mono-label text-xs font-semibold uppercase tracking-wider text-signal">Outdoor Station</p>
                <MountingBolt className="h-3 w-3" />
              </div>
              <h3 className="mt-2 font-display text-xl font-bold uppercase text-ink">Brushed Metal &amp; HDR Optics</h3>
              <p className="mt-2 text-sm text-muted">
                Weatherproof IP65 aluminum or IK10 stainless steel faceplates resist glare and rain while wide-dynamic-range lenses keep backlit visitors clearly visible.
              </p>
            </div>
            <div className="spec-plate border-t-[3px] border-t-signal p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="mono-label text-xs font-semibold uppercase tracking-wider text-signal">Access Control</p>
                <MountingBolt className="h-3 w-3" />
              </div>
              <h3 className="mt-2 font-display text-xl font-bold uppercase text-ink">Electric Strike &amp; RFID Fobs</h3>
              <p className="mt-2 text-sm text-muted">
                Direct 12V fail-secure latch relay wiring integrates with residential front gates or commercial trade doors, paired with encrypted RFID fobs or staff PIN codes.
              </p>
            </div>
            <div className="spec-plate border-t-[3px] border-t-status-ok p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="mono-label text-xs font-semibold uppercase tracking-wider text-signal">Dual Answering</p>
                <MountingBolt className="h-3 w-3" />
              </div>
              <h3 className="mt-2 font-display text-xl font-bold uppercase text-ink">Indoor Monitor &amp; Mobile App</h3>
              <p className="mt-2 text-sm text-muted">
                Answer calls on a dedicated 7-inch countertop or wall touchscreen, or take forwarded video calls on your smartphone to buzz in couriers while away.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ConduitRuleDivider topFill="var(--bg)" bottomFill="var(--recessed)" />

      {/* Section 4: Technical FAQ (native <details>/<summary> on recessed band) */}
      <section id="faq" className="surface-recessed-grain relative overflow-hidden pt-10 pb-16 sm:pt-12 sm:pb-20" aria-labelledby="faq-heading">
        <PerimeterWatermarkGrid />
        <div className="wrap relative z-10">
          <div className="mx-auto max-w-3xl">
            <div className="border-l-[3px] border-signal pl-4">
              <p className="eyebrow">04 // Technical FAQ</p>
              <h2 id="faq-heading" className="mt-1 font-display text-3xl font-extrabold uppercase tracking-tight text-ink sm:text-4xl">
                Common engineering &amp; installation questions
              </h2>
            </div>

            <div className="mt-8 space-y-3">
              {faqItems.map((item, idx) => (
                <details key={item.id} className="faq-item spec-plate group">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-recessed/50">
                    <div className="flex items-baseline gap-3">
                      <span className="mono-label text-xs font-semibold text-signal">
                        {`Q0${idx + 1}`}
                      </span>
                      <span className="font-display text-xl font-bold uppercase leading-snug text-ink">
                        {item.question}
                      </span>
                    </div>
                    <span className="mono-label shrink-0 border border-line-strong bg-recessed px-2.5 py-0.5 text-sm font-semibold text-ink" aria-hidden="true">
                      <span className="faq-plus">+</span>
                      <span className="faq-minus">−</span>
                    </span>
                  </summary>
                  <div className="border-t border-line bg-recessed/35 px-5 py-4 text-sm leading-relaxed text-muted">
                    {item.answer}
                  </div>
                </details>
              ))}
            </div>

            <div className="spec-plate mt-10 flex flex-col gap-4 border-t-[3px] border-t-accent p-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm font-medium text-ink">
                Ready to see exact installed prices for your home or shop?
              </p>
              <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row sm:items-center">
                <SiteLink href="/packages/" className="button button-quiet w-full sm:w-auto">
                  Compare packages
                </SiteLink>
                <SiteLink href="/contact/" className="button w-full sm:w-auto">
                  Request a site assessment
                </SiteLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
