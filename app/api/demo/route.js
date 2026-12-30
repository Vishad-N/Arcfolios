// Demo request: sends the two emails in blueprint C1 through Brevo.
// BREVO_API_KEY and DEMO_FROM (a sender verified in Brevo) turn it on. Without them it
// answers 503 and the form falls back to the visitor's email app. DEMO_TO overrides the team addresses.
const TEAM = 'info@soothsayeranalytics.com,eric@soothsayeranalytics.com';
const LIMITS = { first: 60, last: 60, email: 254, company: 120, job: 120, industry: 40, idea: 1000 };
const INDUSTRIES = ['Manufacturing', 'Automotive dealer group', 'Other'];

const reply = (status, ok = false) => Response.json({ ok }, { status });

// DEMO_FROM is "Name <address>" or just the address
function sender() {
  const [, name, email] = process.env.DEMO_FROM.match(/^\s*(.*?)\s*<(.+)>\s*$/) ?? [];
  return email ? { name: name || undefined, email } : { email: process.env.DEMO_FROM.trim() };
}

async function send(mail) {
  const res = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { 'api-key': process.env.BREVO_API_KEY ?? '', 'Content-Type': 'application/json' },
    body: JSON.stringify({ sender: sender(), ...mail }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Brevo answered ${res.status}: ${await res.text()}`);
}

export async function POST(request) {
  // only our own pages may post here
  if (URL.parse(request.headers.get('origin') ?? '')?.host !== request.headers.get('host')) return reply(403);

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object') return reply(400);
  if (body.hp_field) return reply(200, true); // hidden field, only bots fill it

  const d = {};
  for (const [key, max] of Object.entries(LIMITS)) {
    let value = String(body[key] ?? '').trim();
    if (key !== 'idea') value = value.replace(/\s+/g, ' ');
    if (value.length > max || (!value && key !== 'idea')) return reply(400);
    d[key] = value;
  }
  // the first name is repeated in an email to an address anyone can type, so no links in names
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(d.email) || !INDUSTRIES.includes(d.industry)
    || /:\/\/|www\./i.test(`${d.first} ${d.last}`)) return reply(400);

  if (!process.env.BREVO_API_KEY || !process.env.DEMO_FROM) return reply(503);

  const team = (process.env.DEMO_TO || TEAM).split(',').map(a => a.trim());
  const name = `${d.first} ${d.last}`;
  const submitted = new Date().toLocaleString('en-US', { timeZone: 'America/New_York', dateStyle: 'medium', timeStyle: 'short' });
  try {
    await send({
      to: team.map(email => ({ email })),
      replyTo: { email: d.email },
      subject: `New ArcFolios demo request: ${d.company}, ${name}`,
      textContent: [
        ['Name', name], ['Job title', d.job], ['Company', d.company], ['Email', d.email],
        ['Industry', d.industry], ['Idea shared', d.idea || 'Not provided'], ['Submitted', `${submitted} Eastern Time`],
      ].map(([k, v]) => `${k}: ${v}`).join('\n'),
    });
  } catch (error) {
    console.error('demo request not sent', error);
    return reply(502);
  }

  // the team has the request now, so a failed confirmation must not ask the visitor to send it again
  await send({
    to: [{ email: d.email }],
    replyTo: { email: team[0] }, // Brevo takes one reply address
    subject: 'Your ArcFolios demo request',
    textContent: `Hi ${d.first},

Thank you for your interest in ArcFolios. We have received your request, and a member of our team will be in touch soon to set up your demo.

If you shared an idea, we will use it in the walkthrough.

Best regards,
Gaurav Agrawal, Chief Executive Officer, gaurav@soothsayeranalytics.com
Eric Christopher, AI Strategy and Growth Lead, eric@soothsayeranalytics.com
ArcFolios, built by Soothsayer Analytics | ArcFolios.ai`,
  }).catch(error => console.error('demo confirmation not sent', error));

  return reply(200, true);
}
