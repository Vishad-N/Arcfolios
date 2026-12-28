'use client';

import { useState } from 'react';

const TO = 'info@soothsayeranalytics.com,eric@soothsayeranalytics.com';

// No backend: the request opens in the visitor's email app, laid out as in blueprint C1.
export default function DemoForm() {
  const [sent, setSent] = useState(false);

  const submit = e => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = k => String(d.get(k)).trim();
    const name = `${get('first')} ${get('last')}`;
    const submitted = new Date().toLocaleString('en-US', { timeZone: 'America/New_York', dateStyle: 'medium', timeStyle: 'short' });
    const body = [
      ['Name', name], ['Job title', get('job')], ['Company', get('company')], ['Email', get('email')],
      ['Industry', get('industry')], ['Idea shared', get('idea') || 'Not provided'], ['Submitted', `${submitted} Eastern Time`],
    ].map(([k, v]) => `${k}: ${v}`).join('\n');
    location.href = `mailto:${TO}?subject=${encodeURIComponent(`New ArcFolios demo request: ${get('company')}, ${name}`)}&body=${encodeURIComponent(body)}`;
    document.dispatchEvent(new Event('demo-submit'));
    setSent(true);
  };

  return (
    <>
      {sent && (
        <div className="form thanks" role="status">
          <p className="full big">Thank you. A member of our team will be in touch soon to set up your demo.</p>
          <p className="full small muted">Your request opened in your email app. Press send there so it reaches us, or email info@soothsayeranalytics.com.</p>
          <button type="button" className="btn btn-ghost full" onClick={() => setSent(false)}>Back to the form</button>
        </div>
      )}
      {/* kept in the page while hidden, so nothing typed is lost */}
      <form className="form" id="demo-form" onSubmit={submit} hidden={sent}>
        <label>First name<input name="first" autoComplete="given-name" required /></label>
        <label>Last name<input name="last" autoComplete="family-name" required /></label>
        <label>Work email<input name="email" type="email" autoComplete="email" required /></label>
        <label>Company<input name="company" autoComplete="organization" required /></label>
        <label>Job title<input name="job" autoComplete="organization-title" required /></label>
        <label>Industry
          <select name="industry" required defaultValue="">
            <option value="">Choose one</option>
            <option>Manufacturing</option>
            <option>Automotive dealer group</option>
            <option>Other</option>
          </select>
        </label>
        <label className="full">An idea you would like to see checked (optional)<textarea name="idea" rows={3} maxLength={1000} /></label>
        <button className="btn btn-primary full" type="submit">Book a demo</button>
        <p className="full small muted">Your email app opens with the request filled in. Send it to reach our team.</p>
        <noscript><p className="full small">Email info@soothsayeranalytics.com to book a demo.</p></noscript>
      </form>
    </>
  );
}
