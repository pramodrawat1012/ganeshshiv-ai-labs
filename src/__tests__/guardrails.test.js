import { buildMailto, isRateLimited, sanitize, validateContact, RATE_LIMIT_MS } from '../guardrails.js';

const ok = { name: 'Asha', email: 'asha@bank.com', company: 'Bank', message: 'We need an AI agent for KYC.', consent: true };

describe('guardrails', () => {
  it('accepts a valid enquiry', () => {
    expect(validateContact(ok).valid).toBe(true);
  });
  it('requires fields and consent', () => {
    const { errors } = validateContact({});
    expect(Object.keys(errors)).toEqual(expect.arrayContaining(['name', 'email', 'message', 'consent']));
  });
  it('rejects invalid email', () => {
    expect(validateContact({ ...ok, email: 'bad@' }).errors.email).toBeDefined();
  });
  it('blocks HTML / script injection', () => {
    expect(validateContact({ ...ok, message: 'hi <script>alert(1)</script>' }).errors.message).toMatch(/HTML/);
    expect(validateContact({ ...ok, name: '<img src=x onerror=1>' }).errors.name).toMatch(/HTML/);
  });
  it('blocks link spam and blocked terms', () => {
    expect(validateContact({ ...ok, message: 'http://a.com http://b.com http://c.com' }).errors.message).toMatch(/links/);
    expect(validateContact({ ...ok, message: 'Best casino offers for you' }).errors.message).toMatch(/blocked/);
  });
  it('blocks sensitive data such as card numbers and passwords', () => {
    expect(validateContact({ ...ok, message: 'My card 4111 1111 1111 1111 please' }).errors.message).toMatch(/do not share/);
    expect(validateContact({ ...ok, message: 'login password: hunter2 ok' }).errors.message).toMatch(/do not share/);
  });
  it('blocks honeypot submissions', () => {
    expect(validateContact({ ...ok, website: 'spam' }).valid).toBe(false);
  });
  it('enforces length limits', () => {
    expect(validateContact({ ...ok, message: 'a'.repeat(2001) }).errors.message).toMatch(/under/);
  });
  it('strips control characters', () => {
    expect(sanitize('  a\u0000b  ')).toBe('ab');
  });
  it('rate limits repeated sends', () => {
    const now = Date.now();
    expect(isRateLimited(now - 1000, now)).toBe(true);
    expect(isRateLimited(now - RATE_LIMIT_MS - 1, now)).toBe(false);
    expect(isRateLimited(0, now)).toBe(false);
  });
  it('encodes mailto safely', () => {
    const url = buildMailto('ganeshshivailabs@yahoo.com', { ...ok, message: 'a&b=c' });
    expect(url.startsWith('mailto:ganeshshivailabs@yahoo.com?subject=')).toBe(true);
    expect(url).toContain('a%26b%3Dc');
  });
});
