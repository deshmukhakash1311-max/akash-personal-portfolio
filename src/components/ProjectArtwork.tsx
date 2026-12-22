import type { ProjectArtworkKey } from '../data/portfolio';

interface ProjectArtworkProps {
  kind: ProjectArtworkKey;
}

export function ProjectArtwork({ kind }: ProjectArtworkProps) {
  switch (kind) {
    case 'sculptr':
      return (
        <svg viewBox="0 0 400 250" fill="none" aria-hidden="true">
          <rect width="400" height="250" fill="#090d11" />
          <defs>
            <radialGradient id="sculptrGlow" cx="50%" cy="42%" r="60%">
              <stop offset="0%" stopColor="#a3e635" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#090d11" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="250" fill="url(#sculptrGlow)" />
          <g stroke="rgba(255,255,255,0.06)">
            <path d="M0 62H400M0 125H400M0 188H400" />
            <path d="M80 0V250M160 0V250M240 0V250M320 0V250" />
          </g>
          {/* Sampler Waveform */}
          <path
            d="M36 96 C58 96 64 52 84 52 C104 52 110 132 132 132 C152 132 160 40 184 40 C206 40 214 142 238 142 C258 142 268 68 292 68 C312 68 320 116 340 116 C352 116 358 96 364 96"
            stroke="#a3e635"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <rect
            x="148"
            y="28"
            width="104"
            height="120"
            rx="10"
            fill="rgba(163,230,53,0.07)"
            stroke="#a3e635"
            strokeOpacity="0.45"
            strokeDasharray="5 4"
          />
          {/* Tactile Pad Matrix */}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect
              key={i}
              x={54 + i * 50}
              y="174"
              width="38"
              height="38"
              rx="7"
              fill={i === 1 || i === 3 ? 'rgba(163,230,53,0.22)' : 'rgba(255,255,255,0.04)'}
              stroke={i === 1 || i === 3 ? '#a3e635' : 'rgba(255,255,255,0.16)'}
              strokeWidth="1.2"
            />
          ))}
        </svg>
      );

    case 'grainwave':
      return (
        <svg viewBox="0 0 400 250" fill="none" aria-hidden="true">
          <rect width="400" height="250" fill="#080c10" />
          <defs>
            <radialGradient id="grainGlow" cx="52%" cy="50%" r="58%">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#080c10" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="250" fill="url(#grainGlow)" />
          <g stroke="rgba(255,255,255,0.06)">
            <line x1="0" y1="125" x2="400" y2="125" />
            <line x1="200" y1="0" x2="200" y2="250" />
          </g>
          {/* Granular Envelopes */}
          <path
            d="M42 150 Q92 48 142 150"
            stroke="#22d3ee"
            strokeWidth="2"
            fill="rgba(34,211,238,0.08)"
          />
          <path
            d="M96 150 Q176 28 256 150"
            stroke="#a3e635"
            strokeWidth="2.2"
            fill="rgba(163,230,53,0.07)"
          />
          <path
            d="M178 150 Q256 54 334 150"
            stroke="#22d3ee"
            strokeWidth="2"
            fill="rgba(34,211,238,0.07)"
          />
          {/* Floating Grain Cloud Particles */}
          {[
            [116, 108, 4, '#22d3ee'],
            [144, 78, 3, '#a3e635'],
            [168, 96, 5, '#22d3ee'],
            [194, 62, 3.5, '#a3e635'],
            [218, 102, 4.5, '#22d3ee'],
            [248, 84, 3, '#a3e635'],
            [274, 118, 4, '#22d3ee'],
            [184, 134, 2.5, '#a3e635'],
            [232, 132, 3, '#22d3ee'],
          ].map(([cx, cy, r, fill], idx) => (
            <circle
              key={idx}
              cx={cx as number}
              cy={cy as number}
              r={r as number}
              fill={fill as string}
              fillOpacity="0.9"
            />
          ))}
          <rect
            x="56"
            y="182"
            width="288"
            height="14"
            rx="7"
            fill="rgba(255,255,255,0.04)"
            stroke="rgba(255,255,255,0.1)"
          />
          <rect x="132" y="182" width="118" height="14" rx="7" fill="rgba(34,211,238,0.35)" />
        </svg>
      );

    case 'quantforge':
      return (
        <svg viewBox="0 0 400 250" fill="none" aria-hidden="true">
          <rect width="400" height="250" fill="#090c0f" />
          <defs>
            <linearGradient id="quantFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#a3e635" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#a3e635" stopOpacity="0" />
            </linearGradient>
          </defs>
          <g stroke="rgba(255,255,255,0.055)">
            <path d="M0 55H400M0 105H400M0 155H400M0 205H400" />
            <path d="M66 0V250M133 0V250M200 0V250M266 0V250M333 0V250" />
          </g>
          {/* Candlesticks */}
          {[
            [56, 152, 186, 26, '#22d3ee'],
            [92, 134, 174, 30, '#a3e635'],
            [128, 120, 162, 24, '#a3e635'],
            [164, 138, 182, 26, '#22d3ee'],
            [200, 98, 156, 40, '#a3e635'],
            [236, 86, 138, 32, '#a3e635'],
            [272, 92, 144, 30, '#22d3ee'],
            [308, 62, 122, 42, '#a3e635'],
            [344, 48, 102, 34, '#a3e635'],
          ].map(([x, y, wickEnd, h, color], i) => (
            <g key={i}>
              <line
                x1={(x as number) + 7}
                y1={(y as number) - 12}
                x2={(x as number) + 7}
                y2={wickEnd as number}
                stroke={color as string}
                strokeOpacity="0.65"
                strokeWidth="1.5"
              />
              <rect
                x={x as number}
                y={y as number}
                width="14"
                height={h as number}
                rx="2.5"
                fill={color as string}
                fillOpacity="0.82"
              />
            </g>
          ))}
          <path
            d="M40 184 L100 156 L140 144 L176 158 L212 118 L248 106 L284 114 L320 78 L368 58 L368 250 L40 250 Z"
            fill="url(#quantFill)"
          />
          <path
            d="M40 184 L100 156 L140 144 L176 158 L212 118 L248 106 L284 114 L320 78 L368 58"
            stroke="#a3e635"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'smrti':
      return (
        <svg viewBox="0 0 400 250" fill="none" aria-hidden="true">
          <rect width="400" height="250" fill="#080c10" />
          <defs>
            <radialGradient id="smrtiGlow" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#080c10" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="250" fill="url(#smrtiGlow)" />
          {/* Knowledge graph edges */}
          <g stroke="rgba(255,255,255,0.16)" strokeWidth="1.4">
            <line x1="200" y1="125" x2="108" y2="74" />
            <line x1="200" y1="125" x2="294" y2="70" />
            <line x1="200" y1="125" x2="112" y2="182" />
            <line x1="200" y1="125" x2="292" y2="180" />
            <line x1="200" y1="125" x2="200" y2="48" />
            <line x1="108" y1="74" x2="200" y2="48" />
            <line x1="294" y1="70" x2="342" y2="128" />
            <line x1="292" y1="180" x2="342" y2="128" />
            <line x1="108" y1="74" x2="62" y2="128" />
            <line x1="112" y1="182" x2="62" y2="128" />
          </g>
          {/* Graph nodes */}
          <circle cx="200" cy="125" r="24" fill="rgba(34,211,238,0.16)" stroke="#22d3ee" strokeWidth="2" />
          <circle cx="200" cy="125" r="7" fill="#22d3ee" />
          {[
            [108, 74, 11, '#a3e635'],
            [294, 70, 10, '#22d3ee'],
            [112, 182, 10, '#22d3ee'],
            [292, 180, 12, '#a3e635'],
            [200, 48, 8, '#a3e635'],
            [62, 128, 7, '#a3e635'],
            [342, 128, 7, '#22d3ee'],
          ].map(([cx, cy, r, color], idx) => (
            <g key={idx}>
              <circle
                cx={cx as number}
                cy={cy as number}
                r={r as number}
                fill="#0d131a"
                stroke={color as string}
                strokeWidth="1.8"
              />
              <circle cx={cx as number} cy={cy as number} r="3" fill={color as string} />
            </g>
          ))}
        </svg>
      );

    case 'neontracker':
      return (
        <svg viewBox="0 0 400 250" fill="none" aria-hidden="true">
          <rect width="400" height="250" fill="#090c10" />
          {/* Step sequencer / tracker matrix */}
          {[0, 1, 2, 3, 4].map((row) =>
            [0, 1, 2, 3, 4, 5, 6, 7].map((col) => {
              const isLime =
                (row === 0 && (col === 0 || col === 3 || col === 6)) ||
                (row === 2 && (col === 1 || col === 5)) ||
                (row === 4 && (col === 0 || col === 4 || col === 7));
              const isCyan =
                (row === 1 && (col === 2 || col === 4 || col === 7)) ||
                (row === 3 && (col === 0 || col === 3 || col === 5));
              return (
                <rect
                  key={`${row}-${col}`}
                  x={42 + col * 41}
                  y={42 + row * 34}
                  width="31"
                  height="24"
                  rx="5"
                  fill={
                    isLime
                      ? 'rgba(163,230,53,0.72)'
                      : isCyan
                      ? 'rgba(34,211,238,0.62)'
                      : 'rgba(255,255,255,0.04)'
                  }
                  stroke={
                    isLime
                      ? '#a3e635'
                      : isCyan
                      ? '#22d3ee'
                      : 'rgba(255,255,255,0.08)'
                  }
                  strokeWidth="1"
                />
              );
            })
          )}
          {/* Playhead column highlight */}
          <rect
            x="162"
            y="30"
            width="37"
            height="190"
            rx="8"
            stroke="#a3e635"
            strokeOpacity="0.65"
            strokeWidth="1.6"
            fill="rgba(163,230,53,0.05)"
          />
        </svg>
      );

    case 'f6':
      return (
        <svg viewBox="0 0 400 250" fill="none" aria-hidden="true">
          <rect width="400" height="250" fill="#080b0f" />
          <defs>
            <linearGradient id="fmWave" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="50%" stopColor="#a3e635" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
          </defs>
          <g stroke="rgba(255,255,255,0.06)">
            <path d="M0 125H400" />
            <path d="M100 0V250M200 0V250M300 0V250" />
          </g>
          {/* FM modulated harmonic wave */}
          <path
            d="M20 125 C34 40 44 210 58 125 C72 28 84 222 98 125 C110 58 120 192 132 125 C142 36 154 214 166 125 C180 78 192 172 204 125 C216 26 226 224 238 125 C252 62 264 188 278 125 C292 40 304 210 318 125 C332 70 344 180 358 125 C368 96 374 154 382 125"
            stroke="url(#fmWave)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Operator Nodes */}
          {[
            [86, 48, 'OP1', '#a3e635'],
            [156, 48, 'OP2', '#22d3ee'],
            [244, 48, 'OP3', '#22d3ee'],
            [314, 48, 'OP4', '#a3e635'],
          ].map(([x, y, label, color]) => (
            <g key={label as string}>
              <rect
                x={(x as number) - 24}
                y={(y as number) - 14}
                width="48"
                height="28"
                rx="7"
                fill="#0d1318"
                stroke={color as string}
                strokeOpacity="0.65"
              />
              <text
                x={x as number}
                y={(y as number) + 4}
                textAnchor="middle"
                fill={color as string}
                fontSize="10"
                fontFamily="ui-monospace, monospace"
              >
                {label as string}
              </text>
            </g>
          ))}
        </svg>
      );
  }
}
