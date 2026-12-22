import { ArrowUpRight, Github } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';
import { ProjectArtwork } from './ProjectArtwork';

export function Projects() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="projects"
      ref={ref}
      className={`section reveal${isVisible ? ' is-visible' : ''}`}
      aria-labelledby="projects-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow cyan">Selected Projects</span>
          <h2 id="projects-heading" className="section-title">
            Software, instruments &amp; research builds.
          </h2>
          <p className="section-subtitle">
            A collection of projects spanning Android musical instruments, native audio
            DSP, quantitative research, knowledge systems, and creative tools.
          </p>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className={`project-card ${project.accent}`}
            >
              <div className="project-art">
                <ProjectArtwork kind={project.id} />
              </div>

              <div className="project-body">
                <span className="project-category">{project.category}</span>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>

                <div className="project-footer">
                  <div className="tag-row">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="project-link-row">
                    <a
                      href={project.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                      aria-label={`${project.title} — ${project.linkLabel}`}
                    >
                      <Github size={15} aria-hidden="true" />
                      <span>{project.linkLabel}</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                    <span
                      className={`repo-badge${project.isDirectRepo ? '' : ' profile'}`}
                    >
                      {project.isDirectRepo ? 'Direct Repo' : 'Profile'}
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
