import { ArrowUpRight, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

export function Contact() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="contact"
      ref={ref}
      className={`section reveal${isVisible ? ' is-visible' : ''}`}
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <div className="contact-panel">
          <div className="contact-copy">
            <span className="section-eyebrow">Contact</span>
            <h2 id="contact-heading">Let&apos;s connect and build something thoughtful.</h2>
            <p>
              Follow ongoing work on GitHub across data engineering, Android, audio DSP,
              and independent software experiments. LinkedIn and direct email links can
              be added here once finalized.
            </p>
            <div className="contact-location">
              <MapPin size={15} aria-hidden="true" />
              <span>{PROFILE.location}</span>
            </div>
          </div>

          <div className="contact-links">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card"
            >
              <div className="contact-card-left">
                <div className="contact-icon" aria-hidden="true">
                  <Github size={19} />
                </div>
                <div>
                  <div className="contact-label">GitHub</div>
                  <div className="contact-value">{PROFILE.githubHandle}</div>
                </div>
              </div>
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>

            <div className="contact-card placeholder" aria-label="LinkedIn placeholder">
              <div className="contact-card-left">
                <div className="contact-icon" aria-hidden="true">
                  <Linkedin size={19} />
                </div>
                <div>
                  <div className="contact-label">LinkedIn</div>
                  <div className="contact-value">Add LinkedIn profile URL</div>
                </div>
              </div>
              <span className="contact-status">Placeholder</span>
            </div>

            <div className="contact-card placeholder" aria-label="Email placeholder">
              <div className="contact-card-left">
                <div className="contact-icon" aria-hidden="true">
                  <Mail size={19} />
                </div>
                <div>
                  <div className="contact-label">Email</div>
                  <div className="contact-value">Add direct email address</div>
                </div>
              </div>
              <span className="contact-status">Placeholder</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
