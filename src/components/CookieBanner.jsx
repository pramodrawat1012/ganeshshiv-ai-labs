import { useState } from 'react';

export const CONSENT_KEY = 'gsal-cookie-consent';

function readConsent() {
  try { return localStorage.getItem(CONSENT_KEY); } catch { return 'unavailable'; }
}

export default function CookieBanner() {
  const [consent, setConsent] = useState(readConsent);
  if (consent) return null;

  const save = (value) => {
    try { localStorage.setItem(CONSENT_KEY, value); } catch { /* storage blocked */ }
    setConsent(value);
  };

  return (
    <div className="cookie-banner" role="dialog" aria-live="polite" aria-label="Cookie notice">
      <p>
        We use only essential browser storage to remember this choice. We do not use tracking or
        advertising cookies. See our <a href="#/cookies">Cookie Policy</a>.
      </p>
      <div className="cookie-actions">
        <button className="btn" onClick={() => save('accepted')}>Accept</button>
        <button className="btn btn-outline" onClick={() => save('rejected')}>Reject non-essential</button>
      </div>
    </div>
  );
}
