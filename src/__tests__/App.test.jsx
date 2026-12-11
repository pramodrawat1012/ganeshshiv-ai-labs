import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { act } from 'react';
import App from '../App.jsx';

beforeEach(() => {
  localStorage.clear();
  window.location.hash = '';
});

describe('website', () => {
  it('shows company name and what the company does', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: 'GaneshShiv AI Labs' })).toBeInTheDocument();
    expect(screen.getAllByText(/Multi AI Agent/i).length).toBeGreaterThan(0);
    expect(screen.getByRole('heading', { name: /Banking/ })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Pharma/ })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Retail/ })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'AI Consulting' })).toBeInTheDocument();
  });

  it('shows the contact email', () => {
    render(<App />);
    const links = screen.getAllByRole('link', { name: 'ganeshshivailabs@yahoo.com' });
    expect(links[0]).toHaveAttribute('href', 'mailto:ganeshshivailabs@yahoo.com');
  });

  it('cookie banner can be dismissed and remembers choice', async () => {
    const user = userEvent.setup();
    const { unmount } = render(<App />);
    await user.click(screen.getByRole('button', { name: 'Accept' }));
    expect(screen.queryByRole('dialog', { name: 'Cookie notice' })).not.toBeInTheDocument();
    unmount();
    render(<App />);
    expect(screen.queryByRole('dialog', { name: 'Cookie notice' })).not.toBeInTheDocument();
  });

  it('contact form shows guardrail errors on bad input', async () => {
    const user = userEvent.setup();
    render(<App />);
    const form = screen.getByRole('form', { name: 'Contact form' });
    await user.type(within(form).getByLabelText(/Name/), 'Bob');
    await user.type(within(form).getByLabelText(/Email/), 'bob@x.com');
    await user.type(within(form).getByLabelText(/How can we help/), '<script>alert(1)</script>');
    await user.click(within(form).getByRole('button', { name: 'Send message' }));
    expect(within(form).getByText(/HTML or script/)).toBeInTheDocument();
    expect(within(form).getByText(/accept the Privacy Policy/)).toBeInTheDocument();
  });

  it('navigates to legal pages', async () => {
    render(<App />);
    for (const [hash, title] of [['#/privacy', 'Privacy Policy'], ['#/terms', 'Terms of Use'],
      ['#/cookies', 'Cookie Policy'], ['#/ai-policy', 'Responsible AI Policy'], ['#/accessibility', 'Accessibility Statement']]) {
      await act(async () => {
        window.location.hash = hash;
        window.dispatchEvent(new HashChangeEvent('hashchange'));
      });
      expect(screen.getByRole('heading', { level: 1, name: title })).toBeInTheDocument();
    }
  });
});
