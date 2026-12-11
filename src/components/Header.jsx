import { useState } from 'react';
import { COMPANY } from '../config.js';

const LINKS = [
  ['#services', 'Solutions'],
  ['#industries', 'Industries'],
  ['#consulting', 'Consulting'],
  ['#responsible-ai', 'Responsible AI'],
  ['#contact', 'Contact'],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#top" className="brand" aria-label={`${COMPANY.name} home`}>
          <span className="logo" aria-hidden="true">GS</span>
          {COMPANY.name}
        </a>
        <button
          className="menu-btn"
          aria-expanded={open}
          aria-controls="primary-nav"
          aria-label="Toggle navigation"
          onClick={() => setOpen((o) => !o)}
        >
          ☰
        </button>
        <nav id="primary-nav" aria-label="Primary" className={open ? 'nav open' : 'nav'}>
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}
