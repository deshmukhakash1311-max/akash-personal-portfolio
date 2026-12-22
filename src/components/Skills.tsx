import { AudioWaveform, Cpu, Database, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

const CATEGORY_ICONS = {
  data: Database,
  app: Cpu,
  tools: Wrench,
  creative: AudioWaveform,
} as const;

export function Skills() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="skills"
      ref={ref}
      className={`section reveal${isVisible ? ' is-visible' : ''}`}
      aria-labelledby="skills-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow cyan">Technical Stack</span>
          <h2 id="skills-heading" className="section-title">
            Tools and disciplines I work with.
          </h2>
          <p className="section-subtitle">
            Organized across data engineering, native application development, tooling,
            and creative audio technology.
          </p>
        </div>

        <div className="skills-grid">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id as keyof typeof CATEGORY_ICONS];
            return (
              <article
                key={category.id}
                className={`skill-card ${category.accent}`}
              >
                <div className="skill-card-header">
                  <div className="skill-icon" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3>{category.title}</h3>
                    <p className="skill-subtitle">{category.subtitle}</p>
                  </div>
                </div>

                <div className="skill-pills">
                  {category.items.map((item) => (
                    <span key={item} className="skill-pill">
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
