import type { ReactNode } from 'react';
import { HeroOpticalBackdrop, PerimeterBulkheadEdge } from './artwork/bg-decorations';

type PageHeadProps = {
  eyebrow: string;
  title: string;
  children?: ReactNode;
  footer?: ReactNode;
};

export function PageHead({ eyebrow, title, children, footer }: PageHeadProps) {
  return (
    <section className="blueprint-grid relative overflow-hidden bg-recessed/55 pt-10 sm:pt-14">
      <HeroOpticalBackdrop />
      <div className="wrap relative z-10 pb-8 sm:pb-10">
        <div className="border-l-[3px] border-signal pl-4 sm:pl-5">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-2 max-w-4xl text-balance font-display text-4xl font-extrabold uppercase leading-[0.98] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            {title}
          </h1>
        </div>
        {children ? (
          <div className="mt-4 max-w-3xl text-base text-muted sm:text-lg">
            {children}
          </div>
        ) : null}
        {footer ? <div className="mt-7">{footer}</div> : null}
      </div>
      <PerimeterBulkheadEdge topFill="transparent" bottomFill="var(--bg)" />
    </section>
  );
}
