import { DarkModeToggle } from 'jamstacks';
import { site } from '../lib/site';
import { ShieldReticleMark } from './artwork/brand-and-icons';
import { SiteLink } from './site-link';

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-line-strong bg-surface/95 shadow-[0_2px_0_rgba(18,24,32,0.06)] backdrop-blur-xs">
      <div className="header-rail" aria-hidden="true" />
      <div className="wrap flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5 py-2.5">
        <SiteLink
          href="/"
          className="group flex min-w-0 max-w-[calc(100%-3.5rem)] items-center gap-2.5 no-underline sm:max-w-md"
        >
          <span className="inline-flex shrink-0 items-center justify-center border border-line-strong bg-recessed p-1">
            <ShieldReticleMark className="h-7 w-7 shrink-0" />
          </span>
          <span className="font-display text-xl font-extrabold uppercase leading-tight tracking-wide text-ink group-hover:text-accent-ink sm:text-2xl">
            {site.name}
          </span>
        </SiteLink>

        <div className="flex items-center gap-2 sm:order-last">
          <DarkModeToggle />
        </div>

        <nav
          aria-label="Main"
          className="flex w-full flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-2.5 text-sm font-semibold sm:w-auto sm:border-t-0 sm:pt-0 sm:ml-auto"
        >
          <SiteLink
            href="/"
            markCurrent="page"
            className="text-ink hover:text-accent-ink aria-[current=page]:text-accent-ink aria-[current=page]:decoration-signal aria-[current=page]:underline-offset-6"
          >
            Home
          </SiteLink>
          <SiteLink
            href="/packages/"
            markCurrent="page"
            className="text-ink hover:text-accent-ink aria-[current=page]:text-accent-ink aria-[current=page]:decoration-signal aria-[current=page]:underline-offset-6"
          >
            Packages
          </SiteLink>
          <SiteLink
            href="/systems/"
            markCurrent="page"
            className="text-ink hover:text-accent-ink aria-[current=page]:text-accent-ink aria-[current=page]:decoration-signal aria-[current=page]:underline-offset-6"
          >
            Systems
          </SiteLink>
          <SiteLink
            href="/contact/"
            markCurrent="page"
            className="button ml-auto min-h-9 px-3.5 py-1.5 text-sm aria-[current=page]:ring-2 aria-[current=page]:ring-signal aria-[current=page]:ring-offset-2 aria-[current=page]:ring-offset-surface sm:ml-1"
          >
            Site Assessment
          </SiteLink>
        </nav>
      </div>
    </header>
  );
}
