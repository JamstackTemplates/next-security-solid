import type { SVGProps } from 'react';

type DecorProps = {
  className?: string;
  dark?: boolean;
};

/**
 * Stepped armored bulkhead seam transitioning between two contrasting page bands.
 * Top region matches `topFill`, bottom stepped steel plate matches `bottomFill`.
 * Pure geometry + scale ticks — zero business-specific text.
 */
export function PerimeterBulkheadEdge({
  topFill = 'var(--bg)',
  bottomFill = 'var(--contrast)',
  lineColor = 'var(--line-strong)',
  accentColor = 'var(--signal-on-dark)',
  className = '',
}: {
  topFill?: string;
  bottomFill?: string;
  lineColor?: string;
  accentColor?: string;
  className?: string;
}) {
  return (
    <div
      className={`decor-layer pointer-events-none relative w-full overflow-hidden leading-none select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 44"
        preserveAspectRatio="none"
        className="block h-[26px] w-full sm:h-[36px] lg:h-[44px]"
      >
        {/* Upper band ground */}
        <rect x="0" y="0" width="1440" height="44" fill={topFill} />

        {/* Stepped armored bulkhead polygon */}
        <path
          d="M0 16 L176 16 L198 30 L504 30 L526 10 L914 10 L936 30 L1242 30 L1264 16 L1440 16 L1440 44 L0 44 Z"
          fill={bottomFill}
        />

        {/* Primary structural bevel seam */}
        <path
          d="M0 16 L176 16 L198 30 L504 30 L526 10 L914 10 L936 30 L1242 30 L1264 16 L1440 16"
          fill="none"
          stroke={lineColor}
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />

        {/* Secondary recessed hairline parallel to seam */}
        <path
          d="M0 22 L172 22 L194 36 L508 36 L530 16 L910 16 L932 36 L1246 36 L1268 22 L1440 22"
          fill="none"
          stroke={lineColor}
          strokeOpacity="0.35"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />

        {/* Center optical calibration highlight bar */}
        <line
          x1="640"
          y1="10"
          x2="800"
          y2="10"
          stroke={accentColor}
          strokeWidth="3"
          vectorEffect="non-scaling-stroke"
        />

        {/* Precision ruler scale ticks along left & right flanges */}
        <path
          d="M48 16V8M72 16V11M96 16V11M120 16V8M144 16V11M1296 16V11M1320 16V8M1344 16V11M1368 16V11M1392 16V8"
          stroke={lineColor}
          strokeOpacity="0.65"
          strokeWidth="1.25"
          vectorEffect="non-scaling-stroke"
        />

        {/* Center recessed mounting nodes */}
        <rect x="536" y="21" width="8" height="4" fill={accentColor} fillOpacity="0.85" />
        <rect x="896" y="21" width="8" height="4" fill={accentColor} fillOpacity="0.85" />
      </svg>
    </div>
  );
}

/**
 * Machined aperture / optical-viewfinder notch border between bands.
 * Creates an angled recessed security bay transition with millimeter flange ticks.
 */
export function ApertureNotchEdge({
  topFill = 'var(--recessed)',
  bottomFill = 'var(--bg)',
  lineColor = 'var(--line-strong)',
  accentColor = 'var(--signal)',
  className = '',
}: {
  topFill?: string;
  bottomFill?: string;
  lineColor?: string;
  accentColor?: string;
  className?: string;
}) {
  return (
    <div
      className={`decor-layer pointer-events-none relative w-full overflow-hidden leading-none select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 36"
        preserveAspectRatio="none"
        className="block h-[22px] w-full sm:h-[30px] lg:h-[36px]"
      >
        <rect x="0" y="0" width="1440" height="36" fill={topFill} />

        {/* Beveled aperture bay cutout */}
        <path
          d="M0 10 L360 10 L382 26 L1058 26 L1080 10 L1440 10 L1440 36 L0 36 Z"
          fill={bottomFill}
        />

        {/* Structural outer lip */}
        <path
          d="M0 10 L360 10 L382 26 L1058 26 L1080 10 L1440 10"
          fill="none"
          stroke={lineColor}
          strokeWidth="1.75"
          vectorEffect="non-scaling-stroke"
        />

        {/* Dashed perimeter alignment centerline */}
        <line
          x1="420"
          y1="18"
          x2="1020"
          y2="18"
          stroke={lineColor}
          strokeOpacity="0.4"
          strokeWidth="1"
          strokeDasharray="6 6"
          vectorEffect="non-scaling-stroke"
        />

        {/* Center optical reticle pip */}
        <circle cx="720" cy="26" r="4" fill={bottomFill} stroke={accentColor} strokeWidth="2" />
        <circle cx="720" cy="26" r="1.5" fill={accentColor} />

        {/* Flange measurement ticks */}
        <path
          d="M120 10V4M160 10V6M200 10V4M240 10V6M280 10V4M1160 10V4M1200 10V6M1240 10V4M1280 10V6M1320 10V4"
          stroke={lineColor}
          strokeOpacity="0.55"
          strokeWidth="1.25"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}

/**
 * Punched steel rack-mount flange capping the dark console footer.
 * Works cleanly beneath any preceding band color without background mismatches.
 */
export function RackVentBorder({ className = '' }: { className?: string }) {
  return (
    <div
      className={`decor-layer pointer-events-none relative w-full overflow-hidden border-t-2 border-contrast-line bg-contrast leading-none select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 34"
        preserveAspectRatio="none"
        className="block h-[24px] w-full sm:h-[30px] lg:h-[34px]"
      >
        {/* Recessed upper rack bay channel */}
        <path
          d="M0 0 H1440 V12 L1392 12 L1374 26 L66 26 L48 12 L0 12 Z"
          fill="var(--contrast-surface)"
        />
        <path
          d="M0 12 L48 12 L66 26 L1374 26 L1392 12 L1440 12"
          fill="none"
          stroke="var(--contrast-line)"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />

        {/* Amber calibration stripe along top-left rack flange */}
        <line
          x1="74"
          y1="26"
          x2="260"
          y2="26"
          stroke="var(--signal-on-dark)"
          strokeWidth="2.5"
          vectorEffect="non-scaling-stroke"
        />

        {/* Machined horizontal rack ventilation slots */}
        {[580, 610, 640, 670, 700, 730, 760, 790, 820, 850].map(x => (
          <rect
            key={x}
            x={x}
            y="11"
            width="18"
            height="4.5"
            rx="1"
            fill="var(--contrast)"
            stroke="var(--contrast-line)"
            strokeWidth="0.9"
          />
        ))}

        {/* Left & right rack ear telemetry pips */}
        <rect x="86" y="10" width="12" height="6" fill="var(--contrast)" stroke="var(--contrast-line)" strokeWidth="1" />
        <circle cx="92" cy="13" r="1.8" fill="var(--signal-on-dark)" />
        <rect x="1342" y="10" width="12" height="6" fill="var(--contrast)" stroke="var(--contrast-line)" strokeWidth="1" />
        <circle cx="1348" cy="13" r="1.8" fill="var(--status-ok-on-dark)" />
      </svg>
    </div>
  );
}

/**
 * Large subtle optical-reticle + wide-angle FOV sweep backdrop for Hero & PageHead bands.
 * Sits behind content at low opacity with zero text so readability stays crisp.
 */
export function HeroOpticalBackdrop({ className = '' }: DecorProps) {
  return (
    <div
      className={`decor-layer pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 620"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        className="h-full w-full"
      >
        {/* Right-side oversized camera FOV sweep & concentric optical reticle */}
        <g stroke="var(--decor-stroke)" strokeWidth="1">
          <circle cx="1090" cy="300" r="260" strokeDasharray="6 8" />
          <circle cx="1090" cy="300" r="188" strokeOpacity="0.7" />
          <circle cx="1090" cy="300" r="118" strokeDasharray="2 6" />
          {/* Crosshair extension axes */}
          <line x1="770" y1="300" x2="1410" y2="300" strokeOpacity="0.45" />
          <line x1="1090" y1="10" x2="1090" y2="590" strokeOpacity="0.45" />
          {/* 45-degree FOV projection rays */}
          <line x1="1090" y1="300" x2="860" y2="70" stroke="var(--decor-accent)" strokeOpacity="0.55" strokeDasharray="5 5" />
          <line x1="1090" y1="300" x2="1320" y2="70" stroke="var(--decor-accent)" strokeOpacity="0.55" strokeDasharray="5 5" />
          <path d="M906 116 A260 260 0 0 1 1274 116" stroke="var(--decor-accent)" strokeWidth="1.5" strokeOpacity="0.6" />
        </g>

        {/* Left architectural drafting frame & calibration corner brackets */}
        <g stroke="var(--decor-stroke)" strokeWidth="1.25">
          {/* Top-left viewfinder bracket */}
          <path d="M28 54 V24 H58" />
          {/* Bottom-left viewfinder bracket */}
          <path d="M28 566 V596 H58" />
          {/* Top-right viewfinder bracket */}
          <path d="M1412 54 V24 H1382" />
          {/* Bottom-right viewfinder bracket */}
          <path d="M1412 566 V596 H1382" />

          {/* Vertical drafting ruler along far-left edge */}
          {[80, 120, 160, 200, 240, 280, 320, 360, 400, 440, 480, 520].map((y, idx) => (
            <line
              key={y}
              x1="14"
              y1={y}
              x2={idx % 2 === 0 ? 30 : 22}
              y2={y}
              strokeOpacity={idx % 2 === 0 ? '0.8' : '0.45'}
            />
          ))}

          {/* Subtle registration crosses */}
          <path d="M460 72H476M468 64V80" strokeOpacity="0.7" />
          <path d="M460 540H476M468 532V548" strokeOpacity="0.7" />
        </g>
      </svg>
    </div>
  );
}

/**
 * Orthogonal Cat6 conduit & alarm-bus trace backdrop for dark contrast and process bands.
 * 45-degree mitered signal traces and junction nodes with zero business text.
 */
export function ConduitTraceBackdrop({ dark = false, className = '' }: DecorProps) {
  const stroke = dark ? 'rgba(154, 168, 184, 0.13)' : 'var(--decor-stroke)';
  const accent = dark ? 'rgba(232, 146, 45, 0.28)' : 'var(--decor-accent)';
  return (
    <div
      className={`decor-layer pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 520"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        className="h-full w-full"
      >
        {/* Left conduit bus bundle */}
        <g stroke={stroke} strokeWidth="1.25">
          <path d="M0 96 H112 L152 136 H290" />
          <path d="M0 112 H102 L142 152 H240" />
          <path d="M0 404 H168 L208 364 H356" />
          <circle cx="290" cy="136" r="4" stroke={accent} strokeWidth="1.5" />
          <circle cx="240" cy="152" r="3" fill={stroke} />
          <circle cx="356" cy="364" r="4" stroke={accent} strokeWidth="1.5" />
        </g>

        {/* Right conduit bus bundle */}
        <g stroke={stroke} strokeWidth="1.25">
          <path d="M1440 120 H1290 L1246 164 H1090" />
          <path d="M1440 136 H1300 L1256 180 H1148" />
          <path d="M1440 428 H1260 L1212 380 H1040" />
          <path d="M1440 444 H1250 L1202 396 H1100" />
          <circle cx="1090" cy="164" r="4" stroke={accent} strokeWidth="1.5" />
          <circle cx="1040" cy="380" r="4" stroke={accent} strokeWidth="1.5" />
        </g>

        {/* Subtle geometric perimeter crosshairs */}
        <g stroke={stroke} strokeWidth="1">
          <path d="M712 44H728M720 36V52" />
          <path d="M712 476H728M720 468V484" />
          <rect x="24" y="24" width="12" height="12" />
          <rect x="1404" y="24" width="12" height="12" />
          <rect x="24" y="484" width="12" height="12" />
          <rect x="1404" y="484" width="12" height="12" />
        </g>
      </svg>
    </div>
  );
}

/**
 * Wide-angle PIR Fresnel & perimeter radar detection arc backdrop for recessed bands.
 */
export function RadarArcBackdrop({ align = 'right', className = '' }: { align?: 'left' | 'right'; className?: string }) {
  const cx = align === 'right' ? 1380 : 60;
  return (
    <div
      className={`decor-layer pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 540"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        className="h-full w-full"
      >
        <g stroke="var(--decor-stroke)" strokeWidth="1.2">
          <circle cx={cx} cy="270" r="160" strokeDasharray="4 6" />
          <circle cx={cx} cy="270" r="280" strokeOpacity="0.7" />
          <circle cx={cx} cy="270" r="400" strokeDasharray="8 8" strokeOpacity="0.6" />
          <circle cx={cx} cy="270" r="520" strokeOpacity="0.45" />
          {/* Radial PIR detection spokes */}
          {align === 'right' ? (
            <>
              <line x1={cx} y1="270" x2="920" y2="54" stroke="var(--decor-accent)" strokeOpacity="0.5" />
              <line x1={cx} y1="270" x2="880" y2="270" strokeOpacity="0.4" />
              <line x1={cx} y1="270" x2="920" y2="486" stroke="var(--decor-accent)" strokeOpacity="0.5" />
            </>
          ) : (
            <>
              <line x1={cx} y1="270" x2="520" y2="54" stroke="var(--decor-accent)" strokeOpacity="0.5" />
              <line x1={cx} y1="270" x2="560" y2="270" strokeOpacity="0.4" />
              <line x1={cx} y1="270" x2="520" y2="486" stroke="var(--decor-accent)" strokeOpacity="0.5" />
            </>
          )}
        </g>

        {/* Opposite side drafting crop marks */}
        <g stroke="var(--decor-stroke)" strokeWidth="1.25" strokeOpacity="0.75">
          <path d="M28 48 V24 H52" />
          <path d="M1412 48 V24 H1388" />
          <path d="M28 492 V516 H52" />
          <path d="M1412 492 V516 H1388" />
        </g>
      </svg>
    </div>
  );
}

/**
 * Architectural perimeter drafting frame & margin ticks for catalog / spec-plate bands.
 */
export function PerimeterWatermarkGrid({ className = '' }: DecorProps) {
  return (
    <div
      className={`decor-layer pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 720"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        className="h-full w-full"
      >
        <g stroke="var(--decor-stroke)" strokeWidth="1">
          {/* Outer architectural drafting border rails */}
          <line x1="22" y1="24" x2="22" y2="696" strokeOpacity="0.5" />
          <line x1="1418" y1="24" x2="1418" y2="696" strokeOpacity="0.5" />

          {/* Periodic graduation ticks along both vertical margins */}
          {[60, 120, 180, 240, 300, 360, 420, 480, 540, 600, 660].map((y, idx) => (
            <g key={y}>
              <line x1="14" y1={y} x2={idx % 2 === 0 ? 32 : 22} y2={y} strokeOpacity="0.7" />
              <line x1={idx % 2 === 0 ? 1408 : 1418} y1={y} x2="1426" y2={y} strokeOpacity="0.7" />
            </g>
          ))}

          {/* Diagonal subtle FOV framing wedges in far upper-right & lower-left corners */}
          <path d="M1418 24 L1210 24 L1418 210 Z" fill="var(--decor-accent)" fillOpacity="0.06" stroke="var(--decor-accent)" strokeOpacity="0.28" />
          <path d="M22 696 L230 696 L22 510 Z" fill="var(--decor-stroke)" fillOpacity="0.05" strokeOpacity="0.3" />
        </g>
      </svg>
    </div>
  );
}

/**
 * Full-viewport viewfinder & telemetry calibration frame for the 404 monitor console.
 */
export function MonitorTelemetryBackdrop({ className = '' }: DecorProps) {
  return (
    <div
      className={`decor-layer pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 680"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        className="h-full w-full"
      >
        <g stroke="var(--decor-stroke)" strokeWidth="1.25">
          {/* Large optical calibration rings behind the monitor */}
          <circle cx="720" cy="240" r="230" strokeDasharray="6 10" strokeOpacity="0.65" />
          <circle cx="720" cy="240" r="320" strokeOpacity="0.4" />
          <line x1="120" y1="240" x2="450" y2="240" strokeOpacity="0.45" />
          <line x1="990" y1="240" x2="1320" y2="240" strokeOpacity="0.45" />

          {/* Corner viewfinder brackets */}
          <path d="M40 88 V36 H92" stroke="var(--decor-accent)" strokeWidth="2" strokeOpacity="0.7" />
          <path d="M1400 88 V36 H1348" stroke="var(--decor-accent)" strokeWidth="2" strokeOpacity="0.7" />
          <path d="M40 592 V644 H92" stroke="var(--decor-accent)" strokeWidth="2" strokeOpacity="0.7" />
          <path d="M1400 592 V644 H1348" stroke="var(--decor-accent)" strokeWidth="2" strokeOpacity="0.7" />

          {/* Side elevation ticks */}
          {[140, 200, 260, 320, 380, 440, 500, 560].map(y => (
            <g key={y}>
              <line x1="40" y1={y} x2="54" y2={y} strokeOpacity="0.55" />
              <line x1="1386" y1={y} x2="1400" y2={y} strokeOpacity="0.55" />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}

/**
 * Compact machined slotted hex/Torx mounting bolt SVG for enclosure corners.
 */
export function MountingBolt({ className = 'h-3 w-3', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 12 12" fill="none" aria-hidden="true" className={className} {...props}>
      <circle cx="6" cy="6" r="4.8" fill="var(--recessed)" stroke="var(--line-strong)" strokeWidth="1.2" />
      <line x1="3.4" y1="3.4" x2="8.6" y2="8.6" stroke="var(--line-strong)" strokeWidth="1.2" />
    </svg>
  );
}
