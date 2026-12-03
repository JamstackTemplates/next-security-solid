/** Left-to-right CCTV PoE wiring and NVR local-storage topology schematic. */
export function CctvTopologySvg({ className = 'w-full' }: { className?: string }) {
  return (
    <svg viewBox="0 0 560 220" fill="none" role="img" aria-label="CCTV PoE Cat6 wiring topology from 4K cameras to local NVR and mobile viewer" className={className}>
      <rect x="1" y="1" width="558" height="218" fill="var(--surface)" stroke="var(--line-strong)" strokeWidth="1.75" />
      <rect x="1" y="1" width="558" height="26" fill="var(--contrast)" />
      <text x="16" y="18" fill="#ECF0F4" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="600" letterSpacing="1">
        TOPOLOGY 01 // 4K POE SURVEILLANCE &amp; LOCAL NVR
      </text>

      {/* Camera nodes (left) */}
      {['CAM-01 · IP67', 'CAM-02 · IP67', 'CAM-03 · IK10'].map((label, i) => {
        const y = 52 + i * 54;
        return (
          <g key={label}>
            <rect x="24" y={y} width="128" height="34" fill="var(--recessed)" stroke="var(--text)" strokeWidth="1.5" />
            <circle cx="38" cy={y + 17} r="4.5" fill="var(--signal)" />
            <text x="50" y={y + 20} fill="var(--text)" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="600">
              {label}
            </text>
            <path d={`M152 ${y + 17} H192 V123 H220`} stroke="var(--accent-ink)" strokeWidth="1.6" />
          </g>
        );
      })}

      <text x="184" y="46" textAnchor="middle" fill="var(--signal)" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fontWeight="600">
        POE CAT6
      </text>

      {/* Central NVR unit */}
      <rect x="220" y="74" width="136" height="98" fill="var(--contrast)" stroke="var(--line-strong)" strokeWidth="1.75" />
      <text x="288" y="100" textAnchor="middle" fill="#ECF0F4" fontFamily="IBM Plex Mono, monospace" fontSize="11" fontWeight="600">
        LOCAL NVR
      </text>
      <text x="288" y="118" textAnchor="middle" fill="#9AA8B8" fontFamily="IBM Plex Mono, monospace" fontSize="8.5">
        2–8 TB SURVEILLANCE
      </text>
      <rect x="236" y="132" width="104" height="24" fill="#18222E" stroke="#3FB67A" strokeWidth="1.2" />
      <text x="288" y="148" textAnchor="middle" fill="#3FB67A" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fontWeight="600">
        ENCRYPTED · NO FEE
      </text>

      {/* Output links (right) */}
      <path d="M356 100 H412" stroke="var(--text)" strokeWidth="1.6" />
      <path d="M356 146 H412" stroke="var(--signal)" strokeWidth="1.6" strokeDasharray="4 3" />

      <rect x="412" y="78" width="124" height="44" fill="var(--recessed)" stroke="var(--text)" strokeWidth="1.5" />
      <text x="474" y="98" textAnchor="middle" fill="var(--text)" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="600">
        HDMI MONITOR
      </text>
      <text x="474" y="112" textAnchor="middle" fill="var(--muted)" fontFamily="IBM Plex Mono, monospace" fontSize="8">
        LIVE 4K PLAYBACK
      </text>

      <rect x="412" y="132" width="124" height="44" fill="var(--recessed)" stroke="var(--signal)" strokeWidth="1.5" />
      <text x="474" y="152" textAnchor="middle" fill="var(--text)" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="600">
        MOBILE APP
      </text>
      <text x="474" y="166" textAnchor="middle" fill="var(--muted)" fontFamily="IBM Plex Mono, monospace" fontSize="8">
        DIRECT P2P VIEW
      </text>
    </svg>
  );
}

/** Dual-path Ethernet + 4G LTE alarm signaling schematic with battery failover. */
export function AlarmDualPathSvg({ className = 'w-full' }: { className?: string }) {
  return (
    <svg viewBox="0 0 560 220" fill="none" role="img" aria-label="Smart alarm dual-path Ethernet and 4G LTE failover schematic" className={className}>
      <rect x="1" y="1" width="558" height="218" fill="var(--surface)" stroke="var(--line-strong)" strokeWidth="1.75" />
      <rect x="1" y="1" width="558" height="26" fill="var(--contrast)" />
      <text x="16" y="18" fill="#ECF0F4" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="600" letterSpacing="1">
        TOPOLOGY 02 // DUAL-PATH ALARM &amp; 4G LTE FAILOVER
      </text>

      {/* Sensor Inputs */}
      {['PIR MOTION', 'REED CONTACTS', 'GLASS BREAK'].map((sensor, i) => {
        const y = 50 + i * 52;
        return (
          <g key={sensor}>
            <rect x="24" y={y} width="120" height="34" fill="var(--recessed)" stroke="var(--text)" strokeWidth="1.5" />
            <circle cx="38" cy={y + 17} r="4" fill="var(--status-ok)" />
            <text x="48" y={y + 20} fill="var(--text)" fontFamily="IBM Plex Mono, monospace" fontSize="9" fontWeight="600">
              {sensor}
            </text>
            <path d={`M144 ${y + 17} H182 V119 H208`} stroke="var(--text)" strokeWidth="1.5" />
          </g>
        );
      })}

      {/* Dual-Path Hub */}
      <rect x="208" y="64" width="136" height="114" fill="var(--contrast)" stroke="var(--line-strong)" strokeWidth="1.75" />
      <text x="276" y="90" textAnchor="middle" fill="#ECF0F4" fontFamily="IBM Plex Mono, monospace" fontSize="11" fontWeight="600">
        ALARM HUB
      </text>
      <text x="276" y="108" textAnchor="middle" fill="#9AA8B8" fontFamily="IBM Plex Mono, monospace" fontSize="8.5">
        24 HR INTERNAL BATTERY
      </text>
      <rect x="224" y="120" width="104" height="18" fill="#18222E" stroke="#3FB67A" strokeWidth="1.1" />
      <text x="276" y="132" textAnchor="middle" fill="#3FB67A" fontFamily="IBM Plex Mono, monospace" fontSize="8">
        PATH A: ETHERNET
      </text>
      <rect x="224" y="146" width="104" height="18" fill="#18222E" stroke="#E8922D" strokeWidth="1.1" />
      <text x="276" y="158" textAnchor="middle" fill="#E8922D" fontFamily="IBM Plex Mono, monospace" fontSize="8">
        PATH B: 4G LTE
      </text>

      {/* Dual path outputs */}
      <path d="M344 96 H414" stroke="var(--status-ok)" strokeWidth="1.75" />
      <path d="M344 152 H414" stroke="var(--signal)" strokeWidth="1.75" strokeDasharray="5 3" />
      <text x="379" y="88" textAnchor="middle" fill="var(--status-ok)" fontFamily="IBM Plex Mono, monospace" fontSize="8" fontWeight="600">
        PRIMARY
      </text>
      <text x="379" y="144" textAnchor="middle" fill="var(--signal)" fontFamily="IBM Plex Mono, monospace" fontSize="8" fontWeight="600">
        4G LTE
      </text>

      <rect x="414" y="72" width="122" height="48" fill="var(--recessed)" stroke="var(--text)" strokeWidth="1.5" />
      <text x="475" y="93" textAnchor="middle" fill="var(--text)" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="600">
        OWNER ALERTS
      </text>
      <text x="475" y="107" textAnchor="middle" fill="var(--muted)" fontFamily="IBM Plex Mono, monospace" fontSize="8">
        INSTANT PUSH ($0/MO)
      </text>

      <rect x="414" y="130" width="122" height="48" fill="var(--recessed)" stroke="var(--signal)" strokeWidth="1.5" />
      <text x="475" y="151" textAnchor="middle" fill="var(--text)" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="600">
        UL STATION
      </text>
      <text x="475" y="165" textAnchor="middle" fill="var(--muted)" fontFamily="IBM Plex Mono, monospace" fontSize="8">
        OPTIONAL MONTHLY
      </text>
    </svg>
  );
}

/** Wide intercom and electric door-strike wiring schematic. */
export function IntercomWiringSvg({ className = 'w-full' }: { className?: string }) {
  return (
    <svg viewBox="0 0 720 206" fill="none" role="img" aria-label="Video intercom wiring schematic connecting exterior call station, PoE switch, indoor monitor, electric door strike, and mobile forwarding" className={className}>
      <rect x="1" y="1" width="718" height="204" fill="var(--surface)" stroke="var(--line-strong)" strokeWidth="1.75" />
      <rect x="1" y="1" width="718" height="28" fill="var(--contrast)" />
      <text x="16" y="19" fill="#ECF0F4" fontFamily="IBM Plex Mono, monospace" fontSize="10.5" fontWeight="600" letterSpacing="0.9">
        TOPOLOGY 03 // VIDEO INTERCOM, DOOR STRIKE &amp; MOBILE FORWARDING
      </text>

      {/* Stage 1: Exterior Call Station */}
      <rect x="18" y="56" width="136" height="114" fill="var(--recessed)" stroke="var(--text)" strokeWidth="1.75" />
      <text x="86" y="88" textAnchor="middle" fill="var(--text)" fontFamily="IBM Plex Mono, monospace" fontSize="11.5" fontWeight="600">
        CALL STATION
      </text>
      <text x="86" y="108" textAnchor="middle" fill="var(--muted)" fontFamily="IBM Plex Mono, monospace" fontSize="9">
        1080P HDR · IP65
      </text>
      <rect x="34" y="126" width="104" height="24" fill="var(--contrast)" />
      <text x="86" y="142" textAnchor="middle" fill="#E8922D" fontFamily="IBM Plex Mono, monospace" fontSize="9" fontWeight="600">
        RFID + CALL
      </text>

      {/* Link 1 -> 2 */}
      <path d="M154 88 H208" stroke="var(--accent-ink)" strokeWidth="1.8" />
      <text x="181" y="78" textAnchor="middle" fill="var(--accent-ink)" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fontWeight="600">
        POE CAT6
      </text>

      {/* Link 1 -> Strike */}
      <path d="M154 142 H208" stroke="var(--signal)" strokeWidth="1.8" />
      <text x="181" y="160" textAnchor="middle" fill="var(--signal)" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fontWeight="600">
        12V RELAY
      </text>

      {/* Stage 2 Top: PoE Switch */}
      <rect x="208" y="56" width="128" height="50" fill="var(--contrast)" stroke="var(--line-strong)" strokeWidth="1.5" />
      <text x="272" y="78" textAnchor="middle" fill="#ECF0F4" fontFamily="IBM Plex Mono, monospace" fontSize="11" fontWeight="600">
        POE SWITCH
      </text>
      <text x="272" y="95" textAnchor="middle" fill="#9AA8B8" fontFamily="IBM Plex Mono, monospace" fontSize="8.5">
        POWER + VIDEO
      </text>

      {/* Stage 2 Bottom: Electric Strike */}
      <rect x="208" y="120" width="128" height="50" fill="var(--recessed)" stroke="var(--signal)" strokeWidth="1.6" />
      <text x="272" y="142" textAnchor="middle" fill="var(--text)" fontFamily="IBM Plex Mono, monospace" fontSize="11" fontWeight="600">
        DOOR STRIKE
      </text>
      <text x="272" y="159" textAnchor="middle" fill="var(--muted)" fontFamily="IBM Plex Mono, monospace" fontSize="8.5">
        FAIL-SECURE
      </text>

      {/* Link 2 -> 3 */}
      <path d="M336 81 H396" stroke="var(--accent-ink)" strokeWidth="1.8" />
      <text x="366" y="72" textAnchor="middle" fill="var(--accent-ink)" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fontWeight="600">
        CAT6 LAN
      </text>

      {/* Stage 3: Indoor Monitor */}
      <rect x="396" y="56" width="136" height="114" fill="var(--recessed)" stroke="var(--text)" strokeWidth="1.75" />
      <text x="464" y="88" textAnchor="middle" fill="var(--text)" fontFamily="IBM Plex Mono, monospace" fontSize="11.5" fontWeight="600">
        MONITOR
      </text>
      <text x="464" y="108" textAnchor="middle" fill="var(--muted)" fontFamily="IBM Plex Mono, monospace" fontSize="9">
        7&quot; TOUCHSCREEN
      </text>
      <rect x="412" y="126" width="104" height="24" fill="var(--accent)" />
      <text x="464" y="142" textAnchor="middle" fill="#FFFFFF" fontFamily="IBM Plex Mono, monospace" fontSize="9" fontWeight="600">
        1-TAP UNLOCK
      </text>

      {/* Link 3 -> 4 */}
      <path d="M532 113 H580" stroke="var(--status-ok)" strokeWidth="1.8" strokeDasharray="5 3" />
      <text x="556" y="102" textAnchor="middle" fill="var(--status-ok)" fontFamily="IBM Plex Mono, monospace" fontSize="8" fontWeight="600">
        P2P TLS
      </text>

      {/* Stage 4: Mobile App */}
      <rect x="580" y="56" width="122" height="114" fill="var(--contrast)" stroke="var(--status-ok)" strokeWidth="1.6" />
      <text x="641" y="92" textAnchor="middle" fill="#ECF0F4" fontFamily="IBM Plex Mono, monospace" fontSize="11.5" fontWeight="600">
        MOBILE APP
      </text>
      <text x="641" y="112" textAnchor="middle" fill="#9AA8B8" fontFamily="IBM Plex Mono, monospace" fontSize="9">
        LIVE VIDEO
      </text>
      <text x="641" y="138" textAnchor="middle" fill="#3FB67A" fontFamily="IBM Plex Mono, monospace" fontSize="9" fontWeight="600">
        REMOTE RELEASE
      </text>
    </svg>
  );
}
