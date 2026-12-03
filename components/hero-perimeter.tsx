import type { ReactNode } from 'react';
import { asset } from '../lib/paths';
import { HeroOpticalBackdrop, MountingBolt, PerimeterBulkheadEdge } from './artwork/bg-decorations';
import { SiteLink } from './site-link';

type ContentProps = { children: ReactNode };

export type HeroLegendItem = {
  tone: 'signal' | 'accent' | 'ok';
  label: string;
};

type HeroSectionProps = {
  children: ReactNode;
  visualAlt: string;
  visualCaption: string;
  legend: readonly HeroLegendItem[];
};

const heroLightSrc = asset('/hero-perimeter-light.webp');
const heroDarkSrc = asset('/hero-perimeter-dark.webp');

const legendDotClass: Record<HeroLegendItem['tone'], string> = {
  signal: 'bg-signal',
  accent: 'bg-accent-ink',
  ok: 'bg-status-ok',
};

function HeroSection({ children, visualAlt, visualCaption, legend }: HeroSectionProps) {
  return (
    <section className="blueprint-grid relative overflow-hidden bg-bg pt-5 sm:pt-12 lg:pt-16">
      <HeroOpticalBackdrop />
      <div className="wrap relative z-10 grid items-center gap-5 pb-8 sm:gap-6 sm:pb-12 lg:grid-cols-12 lg:gap-10 lg:pb-16">
        <div className="lg:col-span-6">{children}</div>
        <div className="lg:col-span-6">
          <figure className="viewport-bezel p-2.5 sm:p-3">
            {/* Top machined chassis fastener bar */}
            <div className="mb-2 flex items-center justify-between px-0.5" aria-hidden="true">
              <div className="flex items-center gap-2">
                <MountingBolt className="h-3 w-3" />
                <span className="led-pip-ok" />
                <span className="h-0.5 w-10 bg-line-strong" />
              </div>
              <div className="flex items-center gap-2">
                <span className="h-0.5 w-10 bg-line-strong" />
                <span className="led-pip-signal" />
                <MountingBolt className="h-3 w-3" />
              </div>
            </div>

            <div className="overflow-hidden border border-line bg-bg">
              <img
                src={heroLightSrc}
                alt={visualAlt}
                width={1264}
                height={848}
                fetchPriority="high"
                decoding="async"
                className="hero-art-light h-auto w-full"
              />
              <img
                src={heroDarkSrc}
                alt={visualAlt}
                width={1264}
                height={848}
                fetchPriority="high"
                decoding="async"
                className="hero-art-dark h-auto w-full"
              />
            </div>

            <figcaption className="mt-2.5 border-t border-line pt-2.5">
              <ul className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                {legend.map(item => (
                  <li key={item.label} className="mono-label inline-flex items-center gap-1.5 text-[0.7rem] font-semibold uppercase tracking-wider text-ink">
                    <span className={`h-2 w-2 shrink-0 rounded-full ${legendDotClass[item.tone]}`} aria-hidden="true" />
                    <span>{item.label}</span>
                  </li>
                ))}
              </ul>
              <p className="mono-label mt-1.5 text-xs text-muted">{visualCaption}</p>
            </figcaption>
          </figure>
        </div>
      </div>
      <PerimeterBulkheadEdge
        topFill="transparent"
        bottomFill="var(--contrast)"
        lineColor="var(--line-strong)"
        accentColor="var(--signal-on-dark)"
      />
    </section>
  );
}

function Eyebrow({ children }: ContentProps) {
  return <p className="eyebrow">{children}</p>;
}

function Heading({ children }: { children: string }) {
  return (
    <h1 className="mt-2 border-l-[3px] border-signal pl-3.5 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-ink sm:pl-4 sm:text-5xl lg:text-[3.75rem]">
      {children}
    </h1>
  );
}

function Introduction({ children }: { children: string }) {
  return (
    <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
      {children}
    </p>
  );
}

function Actions({ children }: ContentProps) {
  return <div className="mt-5 grid grid-cols-1 gap-2.5 sm:mt-6 sm:flex sm:flex-wrap sm:items-center sm:gap-3">{children}</div>;
}

function PrimaryAction({ children }: ContentProps) {
  return (
    <SiteLink href="/contact/" className="button w-full sm:w-auto">
      {children}
    </SiteLink>
  );
}

function SecondaryAction({ children }: ContentProps) {
  return (
    <SiteLink href="/packages/" className="button button-quiet w-full sm:w-auto">
      {children}
    </SiteLink>
  );
}

function SpecStrip({ children }: ContentProps) {
  return (
    <dl className="mt-5 grid grid-cols-3 gap-2 sm:mt-6 sm:gap-3">
      {children}
    </dl>
  );
}

function SpecItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-line bg-surface/90 px-2 py-2 shadow-[0_2px_0_rgba(18,24,32,0.06)] sm:px-3 sm:py-2.5">
      <div className="mb-1 h-0.5 w-6 bg-signal sm:mb-1.5" aria-hidden="true" />
      <dt className="mono-label text-[0.62rem] font-medium uppercase tracking-wider text-muted sm:text-[0.68rem]">{label}</dt>
      <dd className="mono-label mt-0.5 text-xs font-semibold whitespace-nowrap text-ink sm:text-sm">{value}</dd>
    </div>
  );
}

export const Hero = Object.assign(HeroSection, {
  Eyebrow,
  Heading,
  Introduction,
  Actions,
  PrimaryAction,
  SecondaryAction,
  SpecStrip,
  SpecItem,
});
