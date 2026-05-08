// Vercel serverless function — POST /api/contact
//
// Sends the contact form payload to the firm via Resend.
//
// Required env var:
//   RESEND_API_KEY  — get from https://resend.com (Settings → API Keys)
//
// Optional env vars:
//   CONTACT_EMAIL   — recipient (default: hello@28mph.com)
//   CONTACT_FROM    — sender    (default: onboarding@resend.dev)
//                     Once your domain is verified in Resend, switch to e.g.
//                     'noreply@28mph.com' so emails come from the brand.

const RESEND_ENDPOINT = 'https://api.resend.com/emails';

const escapeHtml = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const isEmail = (s) =>
  typeof s === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s) && s.length <= 254;

export default async function handler(req, res) {
  // CORS / method gate
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Body may arrive as object (Vercel auto-parses JSON) or string
  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  body = body || {};

  const name     = (body.name     || '').toString().trim().slice(0, 200);
  const company  = (body.company  || '').toString().trim().slice(0, 200);
  const email    = (body.email    || '').toString().trim().slice(0, 254);
  const message  = (body.message  || '').toString().trim().slice(0, 5000);
  const referral = (body.referral || '').toString().trim().slice(0, 200);
  // Honeypot — bots fill any field they see; real users won't see this hidden field
  const website  = (body.website  || '').toString().trim();

  if (website) {
    // Pretend success so spam bots don't probe further
    return res.status(200).json({ ok: true });
  }
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required.' });
  }
  if (!isEmail(email)) {
    return res.status(400).json({ error: 'That email address looks invalid.' });
  }

  const apiKey  = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_EMAIL || 'hello@28mph.com';
  const fromAddr = process.env.CONTACT_FROM || 'onboarding@resend.dev';

  if (!apiKey) {
    console.error('[contact] RESEND_API_KEY env var is not set');
    return res.status(503).json({
      error: 'Email service is not configured. Please email hello@28mph.com directly.',
    });
  }

  const subject = `New inquiry — ${name}${company ? ` (${company})` : ''}`;
  const text = [
    `Name:     ${name}`,
    `Company:  ${company || '—'}`,
    `Email:    ${email}`,
    `Referral: ${referral || '—'}`,
    '',
    'Message:',
    message,
    '',
    '— Sent via 28mph.com contact form',
  ].join('\n');

  const html = `
    <div style="font-family:-apple-system,Segoe UI,Helvetica,Arial,sans-serif;color:#0F0F0F;max-width:560px;line-height:1.55">
      <p style="font-size:13px;letter-spacing:0.1em;text-transform:uppercase;color:#666;margin:0 0 16px">
        28MPH &amp; Co. — new inquiry
      </p>
      <table cellpadding="0" cellspacing="0" style="border-collapse:collapse;width:100%;margin-bottom:24px">
        <tr><td style="padding:6px 12px 6px 0;color:#666;font-size:13px;width:90px">Name</td><td style="padding:6px 0;font-size:14px"><strong>${escapeHtml(name)}</strong></td></tr>
        <tr><td style="padding:6px 12px 6px 0;color:#666;font-size:13px">Company</td><td style="padding:6px 0;font-size:14px">${escapeHtml(company) || '<span style="color:#999">—</span>'}</td></tr>
        <tr><td style="padding:6px 12px 6px 0;color:#666;font-size:13px">Email</td><td style="padding:6px 0;font-size:14px"><a href="mailto:${escapeHtml(email)}" style="color:#18B185;text-decoration:none">${escapeHtml(email)}</a></td></tr>
        <tr><td style="padding:6px 12px 6px 0;color:#666;font-size:13px">Referral</td><td style="padding:6px 0;font-size:14px">${escapeHtml(referral) || '<span style="color:#999">—</span>'}</td></tr>
      </table>
      <div style="border-left:2px solid #18B185;padding:4px 0 4px 16px;font-size:14px;white-space:pre-wrap">${escapeHtml(message)}</div>
      <p style="margin-top:32px;font-size:12px;color:#999">Reply directly — this email's reply-to is set to ${escapeHtml(email)}.</p>
    </div>
  `;

  try {
    const resp = await fetch(RESEND_ENDPOINT, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type':  'application/json',
      },
      body: JSON.stringify({
        from: fromAddr,
        to: [toEmail],
        reply_to: email,
        subject,
        text,
        html,
      }),
    });

    if (!resp.ok) {
      const detail = await resp.text();
      console.error('[contact] Resend error', resp.status, detail);
      return res.status(502).json({
        error: 'We hit a snag sending your message. Please email hello@28mph.com directly.',
      });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('[contact] fetch failed', err);
    return res.status(500).json({
      error: 'Network error. Please email hello@28mph.com directly.',
    });
  }
}
