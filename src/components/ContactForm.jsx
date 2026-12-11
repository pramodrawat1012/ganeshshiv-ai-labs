import { useRef, useState } from 'react';
import { COMPANY } from '../config.js';
import { LIMITS, buildMailto, isRateLimited, validateContact } from '../guardrails.js';

const EMPTY = { name: '', email: '', company: '', message: '', website: '', consent: false };

export default function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const lastSent = useRef(0);

  const update = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (isRateLimited(lastSent.current)) {
      setStatus('Please wait a minute before sending another message.');
      return;
    }
    const { data, errors: errs, valid } = validateContact(form);
    setErrors(errs);
    if (!valid) {
      setStatus(errs.form || 'Please fix the highlighted fields.');
      return;
    }
    lastSent.current = Date.now();
    setStatus('Opening your email app to send the message…');
    window.location.href = buildMailto(COMPANY.email, data);
    setForm(EMPTY);
  };

  const field = (name, label, props = {}) => (
    <div className="field">
      <label htmlFor={`c-${name}`}>{label}</label>
      {props.as === 'textarea' ? (
        <textarea id={`c-${name}`} name={name} rows={5} value={form[name]} onChange={update}
          maxLength={LIMITS[name]} aria-invalid={!!errors[name]} aria-describedby={`e-${name}`} />
      ) : (
        <input id={`c-${name}`} name={name} type={props.type || 'text'} value={form[name]} onChange={update}
          maxLength={LIMITS[name]} autoComplete={props.autoComplete} aria-invalid={!!errors[name]}
          aria-describedby={`e-${name}`} />
      )}
      <span id={`e-${name}`} className="error" role="alert">{errors[name]}</span>
    </div>
  );

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate aria-label="Contact form">
      {field('name', 'Name *', { autoComplete: 'name' })}
      {field('email', 'Email *', { type: 'email', autoComplete: 'email' })}
      {field('company', 'Company', { autoComplete: 'organization' })}
      {field('message', 'How can we help? *', { as: 'textarea' })}
      <div className="hp" aria-hidden="true">
        <label htmlFor="c-website">Website</label>
        <input id="c-website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={update} />
      </div>
      <p className="note">Please do not share passwords, card/account numbers, patient or personal health data.</p>
      <div className="field checkbox">
        <input id="c-consent" name="consent" type="checkbox" checked={form.consent} onChange={update}
          aria-invalid={!!errors.consent} aria-describedby="e-consent" />
        <label htmlFor="c-consent">I agree to the <a href="#/privacy">Privacy Policy</a> and consent to be contacted about my enquiry. *</label>
        <span id="e-consent" className="error" role="alert">{errors.consent}</span>
      </div>
      <button type="submit" className="btn">Send message</button>
      <p className="status" role="status">{status}</p>
    </form>
  );
}
