'use client';

import { useState } from 'react';

const TO = 'info@soothsayeranalytics.com,eric@soothsayeranalytics.com';

// The request goes to /api/demo, which sends the two emails in blueprint C1. Until email is set up there
// (503), it opens in the visitor's own email app instead.
export default function DemoForm() {
  const [state, setState] = useState(/** @type {'idle' | 'sending' | 'sent' | 'mail' | 'error'} */ ('idle'));
  const done = state === 'sent' || state === 'mail';

  const openMail = d => {
    const get = k => String(d.get(k)).trim();
    const name = `${get('first')} ${get('last')}`;
    const submitted = new Date().toLocaleString('en-US', { timeZone: 'America/New_York', dateStyle: 'medium', timeStyle: 'short' });
    const body = [
      ['Name', name], ['Job title', get('job')], ['Company', get('company')], ['Email', get('email')],
      ['Industry', get('industry')], ['Idea shared', get('idea') || 'Not provided'], ['Submitted', `${submitted} Eastern Time`],
    ].map(([k, v]) => `${k}: ${v}`).join('\n');
    location.href = `mailto:${TO}?subject=${encodeURIComponent(`New ArcFolios demo request: ${get('company')}, ${name}`)}&body=${encodeURIComponent(body)}`;
  };

  const submit = async e => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    setState('sending');
    let status = 0;
    try {
      const res = await fetch('/api/demo', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(d)) });
      status = res.status;
    } catch {} // offline: handled as an error below
    if (status === 503) openMail(d);
    else if (status !== 200) return setState('error');
    document.dispatchEvent(new Event('demo-submit'));
    setState(status === 200 ? 'sent' : 'mail');
  };

  return (
    <>
      {done && (
        <div className="form thanks" role="status">
          <p className="full big">Thank you. A member of our team will be in touch soon to set up your demo.</p>
          {state === 'mail' && <p className="full small muted">Your request opened in your email app. Press send there so it reaches us, or email info@soothsayeranalytics.com.</p>}
          <button type="button" className="btn btn-ghost full" onClick={() => setState('idle')}>Back to the form</button>
        </div>
      )}
      {/* kept in the page while hidden, so nothing typed is lost */}
      <form className="form" id="demo-form" onSubmit={submit} hidden={done}>
        <label>First name<input name="first" maxLength={60} autoComplete="given-name" required /></label>
        <label>Last name<input name="last" maxLength={60} autoComplete="family-name" required /></label>
        <label>Work email<input name="email" maxLength={254} type="email" autoComplete="email" required /></label>
        <label>Company<input name="company" maxLength={120} autoComplete="organization" required /></label>
        <label>Job title<input name="job" maxLength={120} autoComplete="organization-title" required /></label>
        <label>Industry
          <select name="industry" required defaultValue="">
            <option value="">Choose one</option>
            <option>Manufacturing</option>
            <option>Automotive dealer group</option>
            <option>Other</option>
          </select>
        </label>
        <label className="full">An idea you would like to see checked (optional)<textarea name="idea" rows={3} maxLength={1000} /></label>
        {/* left empty by people, filled by bots */}
        <input name="hp_field" tabIndex={-1} autoComplete="off" aria-hidden="true" hidden />
        <button className="btn btn-primary full" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Book a demo'}</button>
        {state === 'error' && <p className="full small" role="alert">We could not send your request. Please try again, or email <a href="mailto:info@soothsayeranalytics.com">info@soothsayeranalytics.com</a>.</p>}
        <noscript><p className="full small">Email info@soothsayeranalytics.com to book a demo.</p></noscript>
      </form>
    </>
  );
}
