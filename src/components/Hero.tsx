import { ArrowUpRight, Github, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Hero() {
  return (
    <section id="top" className="hero" aria-label="Introduction">
      <div className="container hero-grid">
        <div>
          <div className="hero-meta">
            <span className="status-dot" aria-hidden="true" />
            <MapPin size={13} aria-hidden="true" />
            <span>{PROFILE.location}</span>
            <span aria-hidden="true">·</span>
            <span>Software Engineer</span>
          </div>

          <h1 className="hero-name">{PROFILE.name}</h1>

          <p className="hero-headline">
            Building technology at the intersection of{' '}
            <span>engineering</span> and creativity.
          </p>

          <p className="hero-intro">{PROFILE.intro}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              Explore Projects
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <Github size={16} aria-hidden="true" />
              GitHub Profile
            </a>
          </div>

          <div className="hero-domains" aria-label="Focus areas">
            <span className="domain-chip">Data Engineering</span>
            <span className="domain-chip">Android &amp; Kotlin</span>
            <span className="domain-chip">C++ Audio DSP</span>
            <span className="domain-chip">Creative Tech</span>
          </div>
        </div>

        <aside className="hero-visual" aria-label="Engineering focus visual">
          <div className="console-header">
            <div className="console-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <span>signal · systems · sound</span>
          </div>

          <div className="hero-wave-box">
            <svg
              className="hero-wave-svg"
              viewBox="0 0 380 148"
              fill="none"
              role="img"
              aria-label="Abstract waveform and granular cloud illustration"
            >
              <defs>
                <linearGradient id="heroWaveLime" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#a3e635" stopOpacity="0.2" />
                  <stop offset="45%" stopColor="#a3e635" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.95" />
                </linearGradient>
                <linearGradient id="heroWaveFill" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
                </linearGradient>
              </defs>

              <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
                <line x1="0" y1="37" x2="380" y2="37" />
                <line x1="0" y1="74" x2="380" y2="74" />
                <line x1="0" y1="111" x2="380" y2="111" />
                <line x1="95" y1="0" x2="95" y2="148" />
                <line x1="190" y1="0" x2="190" y2="148" />
                <line x1="285" y1="0" x2="285" y2="148" />
              </g>

              <rect
                x="118"
                y="18"
                width="106"
                height="112"
                rx="10"
                fill="rgba(163,230,53,0.07)"
                stroke="rgba(163,230,53,0.35)"
                strokeDasharray="4 4"
              />

              <path
                d="M0 74 C22 74 28 32 48 32 C68 32 76 116 98 116 C118 116 124 44 146 44 C166 44 174 102 194 102 C214 102 222 22 246 22 C268 22 276 122 298 122 C318 122 328 54 350 54 C364 54 370 74 380 74 L380 148 L0 148 Z"
                fill="url(#heroWaveFill)"
              />

              <path
                className="wave-pulse"
                d="M0 74 C22 74 28 32 48 32 C68 32 76 116 98 116 C118 116 124 44 146 44 C166 44 174 102 194 102 C214 102 222 22 246 22 C268 22 276 122 298 122 C318 122 328 54 350 54 C364 54 370 74 380 74"
                stroke="url(#heroWaveLime)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              <circle cx="146" cy="44" r="3.5" fill="#a3e635" />
              <circle cx="171" cy="70" r="2.5" fill="#22d3ee" />
              <circle cx="194" cy="102" r="3.5" fill="#22d3ee" />
              <circle cx="158" cy="84" r="2" fill="#a3e635" fillOpacity="0.8" />
              <circle cx="208" cy="58" r="2" fill="#22d3ee" fillOpacity="0.8" />
            </svg>
          </div>

          <div className="console-grid">
            <div className="console-stat">
              <div className="console-stat-label">Data Stack</div>
              <div className="console-stat-value lime">Python · PySpark</div>
            </div>
            <div className="console-stat">
              <div className="console-stat-label">Mobile &amp; Native</div>
              <div className="console-stat-value cyan">Kotlin · C++</div>
            </div>
            <div className="console-stat">
              <div className="console-stat-label">Audio Craft</div>
              <div className="console-stat-value">Granular &amp; FM DSP</div>
            </div>
            <div className="console-stat">
              <div className="console-stat-label">Base</div>
              <div className="console-stat-value">Pune, India</div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
