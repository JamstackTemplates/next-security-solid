/** Technical elevation of a PoE turret camera on an armored wall junction box. */
export function TurretCameraDiagram({ className = 'w-full' }: { className?: string }) {
  return (
    <svg viewBox="0 0 280 156" fill="none" role="img" aria-label="Technical diagram of a wired 4K PoE turret camera" className={className}>
      <rect x="1" y="1" width="278" height="154" fill="#111821" stroke="#2D3B4D" strokeWidth="1.5" />
      {/* Subtle blueprint grid */}
      <path d="M0 39H280M0 78H280M0 117H280M70 0V156M140 0V156M210 0V156" stroke="#2D3B4D" strokeOpacity="0.35" strokeWidth="0.75" />
      {/* Wall mounting surface */}
      <rect x="26" y="24" width="14" height="108" fill="#1E2A38" stroke="#56697F" strokeWidth="1.5" />
      {/* Armored junction box */}
      <rect x="40" y="42" width="38" height="72" fill="#18222E" stroke="#9AA8B8" strokeWidth="1.75" />
      <circle cx="48" cy="50" r="2" fill="#E8922D" />
      <circle cx="48" cy="106" r="2" fill="#E8922D" />
      {/* Weatherproof cable gland */}
      <rect x="52" y="114" width="14" height="14" fill="#18222E" stroke="#9AA8B8" strokeWidth="1.4" />
      <line x1="59" y1="128" x2="59" y2="146" stroke="#E8922D" strokeWidth="2" />
      {/* Turret housing */}
      <path d="M78 52H112C132 52 146 64 146 78C146 92 132 104 112 104H78V52Z" fill="#233142" stroke="#ECF0F4" strokeWidth="1.75" />
      {/* Optical lens face */}
      <circle cx="116" cy="78" r="18" fill="#0B1117" stroke="#9AA8B8" strokeWidth="1.5" />
      <circle cx="116" cy="78" r="9.5" fill="#1E5288" stroke="#ECF0F4" strokeWidth="1.25" />
      <circle cx="116" cy="78" r="3.5" fill="#E8922D" />
      {/* FOV projection lines */}
      <path d="M134 64 L256 26 M134 92 L256 130" stroke="#E8922D" strokeWidth="1.25" strokeDasharray="5 4" />
      <path d="M236 36 A96 96 0 0 1 236 120" stroke="#E8922D" strokeWidth="1.25" strokeOpacity="0.6" />
      {/* Technical callout */}
      <rect x="170" y="65" width="90" height="24" fill="#0D1218" stroke="#E8922D" strokeWidth="1.2" />
      <text x="215" y="81" textAnchor="middle" fill="#ECF0F4" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="600">
        4K · IP67
      </text>
    </svg>
  );
}

/** Dual-path alarm control hub, backlit keypad, PIR arc, and magnetic contact detail. */
export function AlarmPanelDiagram({ className = 'w-full' }: { className?: string }) {
  return (
    <svg viewBox="0 0 280 156" fill="none" role="img" aria-label="Technical diagram of a dual-path smart alarm hub and keypad" className={className}>
      <rect x="1" y="1" width="278" height="154" fill="#111821" stroke="#2D3B4D" strokeWidth="1.5" />
      <path d="M0 39H280M0 78H280M0 117H280M70 0V156M140 0V156M210 0V156" stroke="#2D3B4D" strokeOpacity="0.35" strokeWidth="0.75" />
      {/* Control hub chassis */}
      <rect x="26" y="28" width="94" height="100" fill="#18222E" stroke="#ECF0F4" strokeWidth="1.75" />
      <rect x="36" y="38" width="74" height="22" fill="#0B1117" stroke="#46596E" strokeWidth="1.2" />
      <text x="73" y="53" textAnchor="middle" fill="#3FB67A" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="600">
        ETH + 4G LTE
      </text>
      {/* Zone LEDs Z1..Z4 */}
      {['Z1', 'Z2', 'Z3', 'Z4'].map((z, i) => (
        <g key={z}>
          <circle cx={44 + i * 19} cy="78" r="3.5" fill={i === 3 ? '#E8922D' : '#3FB67A'} />
          <text x={44 + i * 19} y="93" textAnchor="middle" fill="#9AA8B8" fontFamily="IBM Plex Mono, monospace" fontSize="8.5">
            {z}
          </text>
        </g>
      ))}
      {/* Battery bar */}
      <rect x="36" y="106" width="74" height="12" fill="#0B1117" stroke="#46596E" strokeWidth="1" />
      <rect x="38" y="108" width="56" height="8" fill="#1E5288" />
      {/* Backlit wall keypad */}
      <rect x="144" y="20" width="60" height="82" fill="#233142" stroke="#ECF0F4" strokeWidth="1.6" />
      <rect x="152" y="28" width="44" height="14" fill="#0B1117" stroke="#9AA8B8" strokeWidth="1" />
      {[0, 1, 2].map(row =>
        [0, 1, 2].map(col => (
          <rect key={`${row}-${col}`} x={154 + col * 14} y={50 + row * 14} width="10" height="9" fill="#111821" stroke="#9AA8B8" strokeWidth="1" />
        ))
      )}
      {/* PIR motion arc + magnetic contact */}
      <path d="M222 24 A34 34 0 0 1 256 58" stroke="#E8922D" strokeWidth="1.5" strokeDasharray="3 3" />
      <path d="M222 36 A22 22 0 0 1 244 58" stroke="#E8922D" strokeWidth="1.2" />
      <rect x="224" y="72" width="12" height="30" fill="#18222E" stroke="#ECF0F4" strokeWidth="1.4" />
      <rect x="240" y="78" width="8" height="18" fill="#E8922D" />
      {/* Console status callout box (clear of keypad & magnetic contact) */}
      <rect x="144" y="114" width="112" height="22" fill="#0D1218" stroke="#3FB67A" strokeWidth="1.2" />
      <text x="200" y="128.5" textAnchor="middle" fill="#ECF0F4" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fontWeight="600">
        24H BACKUP · PIR
      </text>
    </svg>
  );
}

/** Brushed-metal video intercom faceplate with lens, speaker grille, call ring, and strike link. */
export function IntercomPlateDiagram({ className = 'w-full' }: { className?: string }) {
  return (
    <svg viewBox="0 0 280 156" fill="none" role="img" aria-label="Technical diagram of a brushed-metal video intercom faceplate" className={className}>
      <rect x="1" y="1" width="278" height="154" fill="#111821" stroke="#2D3B4D" strokeWidth="1.5" />
      <path d="M0 39H280M0 78H280M0 117H280M70 0V156M140 0V156M210 0V156" stroke="#2D3B4D" strokeOpacity="0.35" strokeWidth="0.75" />
      {/* Brushed metal faceplate */}
      <rect x="38" y="18" width="76" height="120" fill="#233142" stroke="#ECF0F4" strokeWidth="1.75" />
      {/* Corner security screws */}
      <circle cx="45" cy="25" r="1.8" fill="#9AA8B8" />
      <circle cx="107" cy="25" r="1.8" fill="#9AA8B8" />
      <circle cx="45" cy="131" r="1.8" fill="#9AA8B8" />
      <circle cx="107" cy="131" r="1.8" fill="#9AA8B8" />
      {/* Camera aperture */}
      <circle cx="76" cy="44" r="12" fill="#0B1117" stroke="#9AA8B8" strokeWidth="1.4" />
      <circle cx="76" cy="44" r="5" fill="#1E5288" stroke="#ECF0F4" strokeWidth="1.1" />
      {/* Speaker grille slots */}
      <path d="M56 66H96M56 72H96M56 78H96" stroke="#9AA8B8" strokeWidth="1.6" />
      {/* Call button ring */}
      <circle cx="76" cy="108" r="13" fill="#111821" stroke="#E8922D" strokeWidth="2" />
      <circle cx="76" cy="108" r="5" fill="#E8922D" />
      {/* Wiring link to electric door strike */}
      <path d="M114 54H166M114 108H166" stroke="#9AA8B8" strokeWidth="1.5" />
      <rect x="166" y="34" width="84" height="38" fill="#18222E" stroke="#ECF0F4" strokeWidth="1.5" />
      <text x="208" y="57" textAnchor="middle" fill="#ECF0F4" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="600">
        POE MONITOR
      </text>
      <rect x="166" y="88" width="84" height="38" fill="#18222E" stroke="#E8922D" strokeWidth="1.5" />
      <text x="208" y="111" textAnchor="middle" fill="#E8922D" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="600">
        DOOR STRIKE
      </text>
    </svg>
  );
}
