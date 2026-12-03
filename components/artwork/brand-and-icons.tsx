import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

/** Geometric shield containing a four-tick optical reticle. Zero business text. */
export function ShieldReticleMark({ className = 'h-8 w-8', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className} {...props}>
      <path
        d="M18 2.5L31 7.2V17.4C31 25.1 25.4 30.8 18 33.5C10.6 30.8 5 25.1 5 17.4V7.2L18 2.5Z"
        fill="var(--accent)"
        stroke="var(--accent)"
        strokeWidth="1.5"
        strokeLinejoin="miter"
      />
      <path
        d="M18 5.2L28.5 9V17.3C28.5 23.6 24 28.2 18 30.6C12 28.2 7.5 23.6 7.5 17.3V9L18 5.2Z"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.28"
        strokeWidth="1"
      />
      <circle cx="18" cy="17.2" r="5.6" stroke="#FFFFFF" strokeWidth="1.75" />
      <circle cx="18" cy="17.2" r="1.8" fill="var(--signal-on-dark)" />
      <path
        d="M18 9.2V12.2M18 22.2V25.2M10 17.2H13M23 17.2H26"
        stroke="#FFFFFF"
        strokeWidth="1.75"
        strokeLinecap="square"
      />
    </svg>
  );
}

/** Full-width machined conduit busbar divider with stepped band seam, junction boxes, and scale ticks. */
export function ConduitRuleDivider({
  dark = false,
  topFill,
  bottomFill,
  className = '',
}: {
  dark?: boolean;
  topFill?: string;
  bottomFill?: string;
  className?: string;
}) {
  const stroke = dark ? 'var(--contrast-line)' : 'var(--line-strong)';
  const fill = dark ? 'var(--contrast-surface)' : 'var(--surface)';
  const accent = dark ? 'var(--signal-on-dark)' : 'var(--signal)';
  const statusOk = dark ? 'var(--status-ok-on-dark)' : 'var(--status-ok)';

  return (
    <div className={`decor-layer pointer-events-none relative w-full overflow-hidden leading-none select-none ${className}`} aria-hidden="true">
      <svg viewBox="0 0 1440 34" preserveAspectRatio="none" className="block h-[24px] w-full sm:h-[30px] lg:h-[34px]">
        {topFill ? <rect x="0" y="0" width="1440" height="17" fill={topFill} /> : null}
        {bottomFill ? <rect x="0" y="17" width="1440" height="17" fill={bottomFill} /> : null}

        {/* Parallel dual-conduit rails */}
        <line x1="0" y1="14" x2="1440" y2="14" stroke={stroke} strokeWidth="1.25" strokeOpacity="0.6" vectorEffect="non-scaling-stroke" />
        <line x1="0" y1="19" x2="1440" y2="19" stroke={stroke} strokeWidth="1.75" vectorEffect="non-scaling-stroke" />

        {/* Architectural ruler scale ticks along busbar */}
        <line x1="64" y1="17" x2="1376" y2="17" stroke={stroke} strokeWidth="5" strokeDasharray="1 59" strokeOpacity="0.65" />

        {/* Left terminal junction box */}
        <rect x="24" y="9" width="22" height="16" fill={fill} stroke={stroke} strokeWidth="1.5" />
        <line x1="30" y1="13" x2="40" y2="13" stroke={stroke} strokeWidth="1" />
        <circle cx="35" cy="20" r="2.2" fill={accent} />

        {/* Center primary distribution junction block with chamfered collar */}
        <path d="M674 6 H766 L776 17 L766 28 H674 L664 17 Z" fill={fill} stroke={stroke} strokeWidth="1.75" />
        <line x1="686" y1="17" x2="710" y2="17" stroke={stroke} strokeWidth="1.25" />
        <line x1="730" y1="17" x2="754" y2="17" stroke={stroke} strokeWidth="1.25" />
        <circle cx="720" cy="17" r="3" fill={accent} />

        {/* Right terminal junction box */}
        <rect x="1394" y="9" width="22" height="16" fill={fill} stroke={stroke} strokeWidth="1.5" />
        <line x1="1400" y1="13" x2="1410" y2="13" stroke={stroke} strokeWidth="1" />
        <circle cx="1405" cy="20" r="2.2" fill={statusOk} />
      </svg>
    </div>
  );
}

/** Custom 20x20 stroke-matched technical icons. */
export const SpecBadgeIcons = {
  Camera({ className = 'h-5 w-5', ...props }: IconProps) {
    return (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className} {...props}>
        <path d="M3 7.5H13.5L16.5 9.5V13L13.5 14.5H3V7.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="miter" />
        <circle cx="9.2" cy="11" r="2.1" stroke="currentColor" strokeWidth="1.5" />
        <path d="M5.5 7.5V5H10.5" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  },
  Alarm({ className = 'h-5 w-5', ...props }: IconProps) {
    return (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className} {...props}>
        <rect x="4" y="3.5" width="12" height="13" stroke="currentColor" strokeWidth="1.6" />
        <path d="M7 7.5H13M7 10.5H9.5M11 10.5H13M7 13.5H13" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="10" cy="1.8" r="1" fill="var(--signal)" />
      </svg>
    );
  },
  Intercom({ className = 'h-5 w-5', ...props }: IconProps) {
    return (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className} {...props}>
        <rect x="5" y="2.5" width="10" height="15" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="10" cy="6.8" r="1.8" stroke="currentColor" strokeWidth="1.5" />
        <path d="M7.5 11H12.5M7.5 13H12.5" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="10" cy="15.4" r="1" fill="var(--signal)" />
      </svg>
    );
  },
  Home({ className = 'h-5 w-5', ...props }: IconProps) {
    return (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className} {...props}>
        <path d="M2.5 9.2L10 3.2L17.5 9.2" stroke="currentColor" strokeWidth="1.6" />
        <path d="M4.5 8V16.8H15.5V8" stroke="currentColor" strokeWidth="1.6" />
        <rect x="8.2" y="11.4" width="3.6" height="5.4" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    );
  },
  Shop({ className = 'h-5 w-5', ...props }: IconProps) {
    return (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className} {...props}>
        <path d="M2.5 7.5L4 3.5H16L17.5 7.5H2.5Z" stroke="currentColor" strokeWidth="1.6" />
        <path d="M3.8 7.5V16.8H16.2V7.5" stroke="currentColor" strokeWidth="1.6" />
        <rect x="6" y="10" width="4.5" height="3.8" stroke="currentColor" strokeWidth="1.4" />
        <path d="M12.5 16.8V10H14.5" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    );
  },
  Check({ className = 'h-5 w-5', ...props }: IconProps) {
    return (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className} {...props}>
        <rect x="2.5" y="2.5" width="15" height="15" stroke="currentColor" strokeWidth="1.6" />
        <path d="M6.2 10.2L8.9 12.9L14 7.3" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    );
  },
};

/** 404 monitor console illustration with calibration bars, reticle, and disconnected lead. */
export function SignalLostArt({ className = 'w-full max-w-md' }: { className?: string }) {
  return (
    <svg viewBox="0 0 420 240" fill="none" role="img" aria-label="Security monitor showing no signal" className={className}>
      {/* Monitor chassis */}
      <rect x="24" y="16" width="372" height="186" fill="var(--contrast)" stroke="var(--line-strong)" strokeWidth="2" />
      <rect x="40" y="32" width="340" height="142" fill="#0B1117" stroke="var(--contrast-line)" strokeWidth="1.5" />
      {/* Corner rivets */}
      <circle cx="32" cy="24" r="2.2" fill="var(--contrast-line)" />
      <circle cx="388" cy="24" r="2.2" fill="var(--contrast-line)" />
      <circle cx="32" cy="194" r="2.2" fill="var(--contrast-line)" />
      <circle cx="388" cy="194" r="2.2" fill="var(--contrast-line)" />
      {/* Calibration bars */}
      <rect x="52" y="44" width="44" height="22" fill="#1E5288" fillOpacity="0.65" />
      <rect x="96" y="44" width="44" height="22" fill="#2D3B4D" />
      <rect x="140" y="44" width="44" height="22" fill="#E8922D" fillOpacity="0.6" />
      <rect x="184" y="44" width="44" height="22" fill="#1B6B43" fillOpacity="0.55" />
      <rect x="228" y="44" width="44" height="22" fill="#46515E" />
      <rect x="272" y="44" width="96" height="22" fill="#141C24" stroke="#2B3847" strokeWidth="1" />
      {/* Center reticle */}
      <circle cx="210" cy="112" r="28" stroke="#46596E" strokeWidth="1.25" strokeDasharray="4 4" />
      <circle cx="210" cy="112" r="14" stroke="#E8922D" strokeWidth="1.5" />
      <path d="M210 74V92M210 132V150M172 112H190M230 112H248" stroke="#9AA8B8" strokeWidth="1.25" />
      {/* Generic status readout */}
      <text x="210" y="164" textAnchor="middle" fill="#E8922D" fontFamily="IBM Plex Mono, monospace" fontSize="11" letterSpacing="1.6">
        NO SIGNAL · CH-00
      </text>
      {/* Disconnected RJ45 lead below chassis */}
      <path d="M168 202V226H196" stroke="var(--line-strong)" strokeWidth="2" />
      <rect x="196" y="219" width="16" height="14" fill="var(--surface)" stroke="var(--line-strong)" strokeWidth="1.5" />
      <path d="M252 202V226H226" stroke="var(--signal)" strokeWidth="2" strokeDasharray="4 3" />
      <rect x="216" y="221" width="10" height="10" fill="var(--signal)" />
    </svg>
  );
}
