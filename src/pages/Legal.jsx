import { COMPANY } from '../config.js';

const UPDATED = 'December 2026';
const Mail = () => <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>;

function Page({ title, children }) {
  return (
    <section className="section legal">
      <div className="container">
        <p><a href="#top">← Back to home</a></p>
        <h1>{title}</h1>
        <p className="muted">Last updated: {UPDATED}</p>
        {children}
      </div>
    </section>
  );
}

export function Privacy() {
  return (
    <Page title="Privacy Policy">
      <p>{COMPANY.name} ("we", "us") respects your privacy. This policy explains how we handle personal data
        when you use {COMPANY.domain}. It is written to align with the EU/UK GDPR, India's Digital Personal Data
        Protection Act 2023 (DPDP), and the California Consumer Privacy Act (CCPA/CPRA).</p>
      <h2>Data we collect</h2>
      <ul>
        <li>Information you choose to send us by email or via the contact form (name, email, company, message).</li>
        <li>Basic technical logs kept by our hosting provider (e.g. IP address, browser type) for security.</li>
      </ul>
      <p>We do not use analytics, advertising or tracking cookies, and we do not sell or share personal data.</p>
      <h2>Purpose and legal basis</h2>
      <p>We use your data only to respond to your enquiry and provide requested services, based on your consent
        and our legitimate interest in replying to business enquiries.</p>
      <h2>Retention</h2>
      <p>Enquiry data is kept for no longer than 24 months unless a business relationship requires longer.</p>
      <h2>Your rights</h2>
      <p>You may request access, correction, deletion, or withdrawal of consent, and you may lodge a complaint with
        your data protection authority. To exercise your rights, email <Mail />. We respond within 30 days.</p>
      <h2>Security</h2>
      <p>This site is served over HTTPS with strict security headers. Please do not send sensitive data such as
        passwords, payment card details or health information through this website.</p>
      <h2>Children</h2>
      <p>This website is intended for businesses and is not directed to children under 18.</p>
      <h2>Contact / Grievance Officer</h2>
      <p>Pramod, {COMPANY.name} — <Mail /></p>
    </Page>
  );
}

export function Terms() {
  return (
    <Page title="Terms of Use">
      <p>By using {COMPANY.domain} you agree to these terms.</p>
      <h2>Use of the website</h2>
      <p>Content is provided for general information only and does not constitute legal, financial, medical or
        other professional advice. You must not misuse the site, attempt to gain unauthorised access, or submit
        unlawful, abusive or malicious content.</p>
      <h2>Intellectual property</h2>
      <p>All content, logos and materials are owned by {COMPANY.name} unless stated otherwise.</p>
      <h2>Limitation of liability</h2>
      <p>The website is provided "as is" without warranties. To the extent permitted by law, {COMPANY.name} is not
        liable for any loss arising from use of this website.</p>
      <h2>Changes</h2>
      <p>We may update these terms at any time. Continued use means you accept the updated terms.</p>
      <h2>Contact</h2>
      <p><Mail /></p>
    </Page>
  );
}

export function Cookies() {
  return (
    <Page title="Cookie Policy">
      <p>This website does not use advertising, analytics or third-party tracking cookies.</p>
      <p>We store one essential item in your browser's local storage (<code>gsal-cookie-consent</code>) to
        remember your cookie choice. You can clear it at any time through your browser settings.</p>
    </Page>
  );
}

export function AiPolicy() {
  return (
    <Page title="Responsible AI Policy">
      <p>{COMPANY.name} designs Multi AI Agent solutions using the following principles, aligned with the
        NIST AI Risk Management Framework, ISO/IEC 42001 and the EU AI Act.</p>
      <ul>
        <li><strong>Human oversight:</strong> high-impact actions (e.g. credit, clinical or financial decisions) require human review.</li>
        <li><strong>Privacy & security:</strong> data minimisation, encryption, access control, PII/PHI redaction.</li>
        <li><strong>Safety guardrails:</strong> input/output filtering, prompt-injection defence, tool-use permissions and rate limits.</li>
        <li><strong>Transparency:</strong> users are told when they interact with AI; decisions are logged and explainable.</li>
        <li><strong>Fairness:</strong> testing for bias and harmful outcomes before and after deployment.</li>
        <li><strong>Accountability:</strong> audit trails, incident response and continuous monitoring.</li>
        <li><strong>Industry compliance:</strong> support for banking (RBI, PCI DSS, SOX), pharma (GxP, 21 CFR Part 11, HIPAA) and retail (consumer protection) requirements.</li>
      </ul>
      <p>Report concerns to <Mail />.</p>
    </Page>
  );
}

export function Accessibility() {
  return (
    <Page title="Accessibility Statement">
      <p>We aim to meet WCAG 2.1 Level AA. The site supports keyboard navigation, screen readers, a skip link,
        sufficient colour contrast and reduced-motion preferences.</p>
      <p>If you face any accessibility barrier, contact <Mail />.</p>
    </Page>
  );
}

export const LEGAL_PAGES = {
  privacy: Privacy,
  terms: Terms,
  cookies: Cookies,
  'ai-policy': AiPolicy,
  accessibility: Accessibility,
};
