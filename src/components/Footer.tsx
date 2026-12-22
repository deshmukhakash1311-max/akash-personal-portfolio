import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>
          © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
        </span>
        <div className="footer-links">
          <a href="#top">Back to top</a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
