import { CREATIVE_INTERESTS } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

const PAD_LABELS = Array.from({ length: 16 }, (_, i) => String(i + 1).padStart(2, '0'));
const LIT_LIME = new Set([0, 3, 6, 10, 12]);
const LIT_CYAN = new Set([2, 5, 8, 15]);

export function CreativeInterests() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="creative"
      ref={ref}
      className={`section reveal${isVisible ? ' is-visible' : ''}`}
      aria-labelledby="creative-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Creative Interests</span>
          <h2 id="creative-heading" className="section-title">
            Sound design, hardware workflows &amp; sonic exploration.
          </h2>
          <p className="section-subtitle">
            Outside engineering pipelines, much of my curiosity lives in music
            hardware, sampling culture, and experimental synthesis.
          </p>
        </div>

        <div className="creative-layout">
          <aside className="sampler-panel" aria-label="Roland SP-404MKII inspired pad illustration">
            <div>
              <div className="sampler-top">
                <div>
                  <span className="sampler-label">Hardware Inspiration</span>
                  <h3 className="sampler-title">Roland SP-404MKII</h3>
                </div>
              </div>
              <p className="sampler-sub">
                Tactile sampling, resampling, performance effects, and hands-on beat
                sketching inform how I think about musical software interfaces.
              </p>
            </div>

            <div className="sampler-screen" aria-hidden="true">
              <span>BANK A · SAMPLE MODE</span>
              <span>DSP // READY</span>
            </div>

            <div className="pad-grid" aria-hidden="true">
              {PAD_LABELS.map((label, idx) => {
                const cls = LIT_LIME.has(idx)
                  ? 'pad lit-lime'
                  : LIT_CYAN.has(idx)
                  ? 'pad lit-cyan'
                  : 'pad';
                return (
                  <div key={label} className={cls}>
                    {label}
                  </div>
                );
              })}
            </div>
          </aside>

          <div className="creative-cards">
            {CREATIVE_INTERESTS.map((item) => (
              <article key={item.code} className={`creative-card ${item.accent}`}>
                <div className="creative-code">{item.code}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
