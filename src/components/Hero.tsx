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

        <aside className="hero-visual" aria-label="Portrait and engineering focus">
          <div className="console-header">
            <div className="console-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <span>signal · systems · sound</span>
          </div>

          <div className="hero-portrait-frame">
            <img
              src="/akash-profile.jpg"
              alt="Portrait of Akash Deshmukh wearing headphones"
              className="hero-portrait-img"
              loading="eager"
              decoding="async"
            />
            <div className="hero-portrait-overlay" aria-hidden="true" />
            <svg
              className="hero-portrait-wave"
              viewBox="0 0 380 64"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="heroWaveLime" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#a3e635" stopOpacity="0.2" />
                  <stop offset="45%" stopColor="#a3e635" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.95" />
                </linearGradient>
              </defs>
              <path
                className="wave-pulse"
                d="M0 36 C24 36 32 16 54 16 C76 16 86 52 110 52 C132 52 140 22 166 22 C190 22 198 48 222 48 C246 48 256 12 284 12 C310 12 320 50 344 50 C360 50 370 36 380 36"
                stroke="url(#heroWaveLime)"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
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
