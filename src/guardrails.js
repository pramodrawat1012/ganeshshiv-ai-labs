// Client-side guardrails for user input on the website.
export const LIMITS = { name: 100, email: 254, company: 120, message: 2000, maxLinks: 2 };
export const RATE_LIMIT_MS = 60_000;

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[A-Za-z]{2,}$/;
const HTML_RE = /<[^>]*>|javascript:|data:text\/html|on\w+\s*=/i;
const URL_RE = /https?:\/\/|www\./gi;
const BLOCKED_TERMS = ['viagra', 'casino', 'crypto giveaway', 'loan approval guaranteed'];
// Detects likely sensitive data people should not send via a website form.
const SENSITIVE_PATTERNS = [
  { re: /\b(?:\d[ -]?){13,19}\b/, label: 'card or account numbers' },
  { re: /\b\d{3}-\d{2}-\d{4}\b/, label: 'SSN' },
  { re: /\b\d{4}\s?\d{4}\s?\d{4}\b/, label: 'Aadhaar numbers' },
  { re: /\b[A-Z]{5}\d{4}[A-Z]\b/, label: 'PAN numbers' },
  { re: /\b(password|passwd|otp|cvv|pin)\s*[:=]/i, label: 'passwords, OTP, CVV or PIN' },
];

export function sanitize(value) {
  return String(value ?? '')
    .normalize('NFKC')
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim();
}

export function validateContact(raw) {
  const data = {
    name: sanitize(raw.name),
    email: sanitize(raw.email),
    company: sanitize(raw.company),
    message: sanitize(raw.message),
  };
  const errors = {};

  if (raw.website) errors.form = 'Submission blocked.'; // honeypot field filled by bots

  if (!data.name) errors.name = 'Name is required.';
  else if (data.name.length > LIMITS.name) errors.name = `Name must be under ${LIMITS.name} characters.`;

  if (!data.email) errors.email = 'Email is required.';
  else if (data.email.length > LIMITS.email || !EMAIL_RE.test(data.email)) errors.email = 'Enter a valid email address.';

  if (data.company.length > LIMITS.company) errors.company = `Company must be under ${LIMITS.company} characters.`;

  if (!data.message) errors.message = 'Message is required.';
  else if (data.message.length < 10) errors.message = 'Message must be at least 10 characters.';
  else if (data.message.length > LIMITS.message) errors.message = `Message must be under ${LIMITS.message} characters.`;

  for (const key of ['name', 'company', 'message']) {
    if (!errors[key] && HTML_RE.test(data[key])) errors[key] = 'HTML or script content is not allowed.';
  }
  if (!errors.message && (data.message.match(URL_RE) || []).length > LIMITS.maxLinks) {
    errors.message = `Please include no more than ${LIMITS.maxLinks} links.`;
  }
  if (!errors.message) {
    const lower = data.message.toLowerCase();
    if (BLOCKED_TERMS.some((t) => lower.includes(t))) errors.message = 'Message contains blocked content.';
  }
  if (!errors.message) {
    const hit = SENSITIVE_PATTERNS.find((p) => p.re.test(data.message));
    if (hit) errors.message = `For your safety, do not share ${hit.label} here.`;
  }
  if (!raw.consent) errors.consent = 'Please accept the Privacy Policy to continue.';

  return { data, errors, valid: Object.keys(errors).length === 0 };
}

export function isRateLimited(lastSentAt, now = Date.now()) {
  return Boolean(lastSentAt) && now - lastSentAt < RATE_LIMIT_MS;
}

export function buildMailto(to, data) {
  const subject = `Website enquiry from ${data.name}${data.company ? ` (${data.company})` : ''}`;
  const body = `Name: ${data.name}\nEmail: ${data.email}\nCompany: ${data.company || '-'}\n\n${data.message}`;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
