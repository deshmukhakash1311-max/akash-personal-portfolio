import { ABOUT_PILLARS } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

export function About() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      className={`section reveal${isVisible ? ' is-visible' : ''}`}
      aria-labelledby="about-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">About Me</span>
          <h2 id="about-heading" className="section-title">
            Engineering systems with technical depth and creative intent.
          </h2>
        </div>

        <div className="about-grid">
          <div className="about-copy">
            <p>
              I am a software engineer focused on <strong>data engineering</strong> and{' '}
              <strong>software development</strong>—working with{' '}
              <strong>ETL</strong>, <strong>PySpark</strong>, <strong>Python</strong>, and{' '}
              <strong>SQL</strong> to design clean, dependable data workflows.
            </p>
            <p>
              Alongside data systems, I build <strong>Android applications</strong> using{' '}
              <strong>Kotlin</strong> and <strong>C++</strong>, with a deep interest in{' '}
              <strong>native audio processing and DSP</strong>. Combining low-level signal
              processing with expressive user interfaces is where engineering feels most
              tactile.
            </p>
            <p>
              Outside structured pipelines, I focus on{' '}
              <strong>independent software and product development</strong>—turning ideas
              in music technology, synthesis, quantitative research, and personal knowledge
              systems into working software.
            </p>
          </div>

          <div className="pillars-list">
            {ABOUT_PILLARS.map((pillar) => (
              <article key={pillar.index} className={`pillar-card ${pillar.accent}`}>
                <div className="pillar-top">
                  <span className="pillar-index">{pillar.index}</span>
                  <h3 className="pillar-title">{pillar.title}</h3>
                </div>
                <p className="pillar-desc">{pillar.description}</p>
                <div className="tag-row">
                  {pillar.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
