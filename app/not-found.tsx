import { MonitorTelemetryBackdrop, MountingBolt } from '../components/artwork/bg-decorations';
import { SignalLostArt } from '../components/artwork/brand-and-icons';
import { SiteLink } from '../components/site-link';

export default function NotFound() {
  return (
    <section className="blueprint-grid relative overflow-hidden bg-bg py-16 sm:py-24">
      <div className="scanline-overlay decor-layer pointer-events-none absolute inset-0" aria-hidden="true" />
      <MonitorTelemetryBackdrop />
      <div className="wrap relative z-10 flex flex-col items-center text-center">
        <div className="viewport-bezel w-full max-w-md bg-surface/95 p-3 sm:p-4">
          <div className="mb-2 flex items-center justify-between px-0.5" aria-hidden="true">
            <MountingBolt className="h-3 w-3" />
            <span className="led-pip-signal" />
            <MountingBolt className="h-3 w-3" />
          </div>
          <SignalLostArt className="w-full" />
        </div>

        <p className="eyebrow mt-8">Error 404 · Perimeter Monitor</p>
        <h1 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-tight text-ink sm:text-5xl">
          404 · Zone not found
        </h1>
        <p className="mt-4 max-w-md text-base text-muted">
          The page you requested is offline or has moved to another route. Return to the main perimeter overview, compare installed packages, or request a site assessment.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <SiteLink href="/" className="button">
            Back to Home
          </SiteLink>
          <SiteLink href="/packages/" className="button button-quiet">
            Compare packages
          </SiteLink>
          <SiteLink href="/contact/" className="button button-quiet">
            Request a site assessment
          </SiteLink>
        </div>
      </div>
    </section>
  );
}
