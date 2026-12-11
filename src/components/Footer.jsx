import { COMPANY } from '../config.js';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>© {year} {COMPANY.name}. All rights reserved.</p>
        <nav aria-label="Legal">
          <a href="#/privacy">Privacy Policy</a>
          <a href="#/terms">Terms of Use</a>
          <a href="#/cookies">Cookie Policy</a>
          <a href="#/ai-policy">Responsible AI Policy</a>
          <a href="#/accessibility">Accessibility</a>
        </nav>
        <p><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></p>
      </div>
    </footer>
  );
}
