import { COMPANY } from '../config.js';
import ContactForm from '../components/ContactForm.jsx';

const SOLUTIONS = [
  { title: 'Multi AI Agent Systems', text: 'Teams of specialised AI agents that plan, reason, use tools and collaborate to automate complex, multi-step business workflows.' },
  { title: 'Agent Orchestration & Integration', text: 'Secure integration of agents with your core systems, data platforms, APIs and existing enterprise applications.' },
  { title: 'Human-in-the-Loop Controls', text: 'Approval gates, audit trails and escalation paths so people stay in control of important decisions.' },
  { title: 'Monitoring & Evaluation', text: 'Continuous quality, safety, cost and performance evaluation of every agent in production.' },
];

const INDUSTRIES = [
  { title: 'Banking & Financial Services', items: ['KYC / AML document review agents', 'Customer service and complaint triage', 'Credit and risk analysis assistants', 'Regulatory reporting automation'] },
  { title: 'Pharma & Life Sciences', items: ['Clinical and regulatory document drafting support', 'Pharmacovigilance case intake triage', 'Research literature summarisation', 'Quality and compliance (GxP) workflow support'] },
  { title: 'Retail & E-commerce', items: ['Shopping and customer support assistants', 'Demand forecasting and inventory agents', 'Product catalogue enrichment', 'Pricing and promotion analysis'] },
];

const CONSULTING = [
  ['AI Strategy & Roadmap', 'Identify high-value use cases and build a practical adoption roadmap.'],
  ['Proof of Concept', 'Rapidly prototype and validate AI agent solutions with your data.'],
  ['AI Governance & Risk', 'Responsible AI frameworks aligned to regulations and industry standards.'],
  ['Training & Enablement', 'Upskill your teams to build, operate and govern AI solutions.'],
];

export default function Home() {
  return (
    <>
      <section id="top" className="hero">
        <div className="container">
          <h1>{COMPANY.name}</h1>
          <p className="tagline">Multi AI Agent Solutions for Banking, Pharma &amp; Retail — and expert AI Consulting.</p>
          <p className="lead">
            {COMPANY.name} creates Multi AI Agent solutions for banking, pharma and retail, and provides AI
            consulting that helps organisations adopt AI safely, responsibly and with measurable business value.
          </p>
          <div className="hero-actions">
            <a className="btn" href="#contact">Talk to us</a>
            <a className="btn btn-outline" href="#services">Explore solutions</a>
          </div>
        </div>
      </section>

      <section id="services" className="section">
        <div className="container">
          <h2>What we do</h2>
          <div className="grid">
            {SOLUTIONS.map((s) => (
              <article key={s.title} className="card"><h3>{s.title}</h3><p>{s.text}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section id="industries" className="section alt">
        <div className="container">
          <h2>Industries we serve</h2>
          <div className="grid">
            {INDUSTRIES.map((i) => (
              <article key={i.title} className="card">
                <h3>{i.title}</h3>
                <ul>{i.items.map((x) => <li key={x}>{x}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="consulting" className="section">
        <div className="container">
          <h2>AI Consulting</h2>
          <div className="grid">
            {CONSULTING.map(([t, d]) => (
              <article key={t} className="card"><h3>{t}</h3><p>{d}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section id="responsible-ai" className="section alt">
        <div className="container">
          <h2>Responsible AI &amp; Guardrails</h2>
          <p>Every solution we deliver is built with guardrails by design:</p>
          <ul className="checklist">
            <li>Human oversight and approval for high-impact decisions</li>
            <li>Data privacy: data minimisation, encryption and role-based access</li>
            <li>Prompt-injection, jailbreak and harmful-content protection</li>
            <li>PII / PHI detection and redaction</li>
            <li>Full audit logs, explainability and continuous evaluation</li>
            <li>Alignment with GDPR, India DPDP Act 2023, HIPAA, PCI DSS, EU AI Act and NIST AI RMF where applicable</li>
          </ul>
          <p><a href="#/ai-policy">Read our Responsible AI Policy</a></p>
        </div>
      </section>

      <section id="contact" className="section">
        <div className="container contact">
          <div>
            <h2>Contact us</h2>
            <p>Tell us about your AI goals and we will get back to you.</p>
            <p><strong>Email:</strong> <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></p>
            <p><strong>Website:</strong> <a href={COMPANY.url}>{COMPANY.domain}</a></p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
