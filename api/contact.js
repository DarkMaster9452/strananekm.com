/**
 * POST /api/contact — formulár „lietadielko“.
 *
 * Správa príde Martinovi e-mailom cez Resend (RESEND_API_KEY). Ak je nastavená
 * aj DATABASE_URL, uloží sa navyše do tabuľky contact_messages ako záloha
 * a zároveň slúži na obmedzenie: jedna správa za 10 minút z jednej IP.
 *
 * Premenné prostredia:
 *   RESEND_API_KEY   povinné pre e-maily (resend.com → API Keys)
 *   CONTACT_TO       kam správy chodia, predvolene strananekm@gmail.com
 *   CONTACT_FROM     odosielateľ; bez overenej domény v Resende musí ostať
 *                    „onboarding@resend.dev“ a CONTACT_TO musí byť e-mail účtu v Resende
 *   DATABASE_URL     voliteľné (záloha + obmedzenie)
 */
import { getSql, hashIp, clientIp, body } from '../lib/db.js';

const RATE_LIMIT_MINUTES = 10;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Texty volieb z formulára — e-mail je vždy po slovensky, nech sa dobre číta.
const WHAT = ['nový web', 'e-shop', 'systém na mieru', 'redizajn', 'niečo iné'];
const BUDGET = ['do 500 €', '500 – 1 500 €', '1 500 € +', 'neviem'];
const WHEN = ['čo najskôr', 'do mesiaca', 'bez náhlenia'];

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const pickOf = (list, v) => (Number.isInteger(v) && v >= 0 && v < list.length ? list[v] : null);

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });

  const b = body(req);
  // Honeypot — skryté pole, ktoré človek nevyplní. Robotovi tvrdíme, že prešlo.
  if (typeof b.company === 'string' && b.company.trim() !== '') return res.status(201).json({ ok: true });

  const name = String(b.name ?? '').trim();
  const email = String(b.email ?? '').trim();
  const lang = b.lang === 'en' ? 'en' : 'sk';
  const what = pickOf(WHAT, b.what), budget = pickOf(BUDGET, b.budget), when = pickOf(WHEN, b.when);

  if (!name || name.length > 60) return res.status(400).json({ error: 'name' });
  if (!email || email.length > 120 || !EMAIL.test(email)) return res.status(400).json({ error: 'email' });
  if (!what || !budget || !when) return res.status(400).json({ error: 'fields' });

  const message = `Ahoj Martin, volám sa ${name} a potrebujem ${what}. Rozpočet mám ${budget} a chcem to ${when}. Ozvi sa mi na ${email}.`;

  const sql = getSql();
  const key = process.env.RESEND_API_KEY;
  if (!sql && !key) return res.status(503).json({ error: 'offline' });

  let stored = false;
  if (sql) {
    try {
      await sql`
        create table if not exists contact_messages (
          id bigserial primary key,
          name text not null, email text not null, message text not null,
          lang text not null default 'sk', ip_hash text not null,
          created_at timestamptz not null default now())`;
      const ipHash = await hashIp(clientIp(req));
      const recent = await sql`
        select 1 from contact_messages
        where ip_hash = ${ipHash}
          and created_at > now() - (${RATE_LIMIT_MINUTES} || ' minutes')::interval
        limit 1`;
      if (recent.length) return res.status(429).json({ error: 'rate' });
      await sql`
        insert into contact_messages (name, email, message, lang, ip_hash)
        values (${name.slice(0, 60)}, ${email}, ${message}, ${lang}, ${ipHash})`;
      stored = true;
    } catch (error) {
      // Databáza je len záloha — keď nejde, e-mail aj tak skúsime poslať.
      console.error('contact db failed:', error);
    }
  }

  let mailed = false;
  if (key) {
    const to = process.env.CONTACT_TO || 'strananekm@gmail.com';
    const from = process.env.CONTACT_FROM || 'Portfólio <onboarding@resend.dev>';
    const rows = [['Meno', name], ['E-mail', email], ['Potrebuje', what], ['Rozpočet', budget], ['Termín', when], ['Jazyk webu', lang.toUpperCase()]];
    const html = `<div style="font-family:system-ui,-apple-system,Segoe UI,sans-serif;max-width:560px;color:#0D0E12">
<p style="font-size:13px;color:#5B5F69;margin:0 0 6px">Nové lietadielko z strananekm.com ✈︎</p>
<p style="font-size:20px;line-height:1.5;margin:0 0 18px">${esc(message)}</p>
<table style="border-collapse:collapse;font-size:15px">${rows.map(([k, v]) => `<tr><td style="padding:4px 16px 4px 0;color:#5B5F69">${k}</td><td style="padding:4px 0"><b>${esc(v)}</b></td></tr>`).join('')}</table>
<p style="font-size:13px;color:#5B5F69;margin:18px 0 0">Stačí odpovedať na tento e-mail — odpoveď pôjde priamo na ${esc(email)}.</p></div>`;
    const send = (replyTo) => fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from, to: [to], ...(replyTo ? { reply_to: email } : {}),
        subject: `✈︎ ${name} — ${what}, ${budget}`,
        text: `${message}\n\n${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\nOdpovedz na tento e-mail a pôjde to priamo na ${email}.`,
        html,
      }),
    });
    try {
      let r = await send(true);
      // Resend občas odmietne zvláštnu adresu v reply_to — správa nesmie kvôli tomu zmiznúť.
      if (r.status === 422 || r.status === 400) {
        console.error('contact mail rejected with reply_to, retrying without it:', r.status, await r.text());
        r = await send(false);
      }
      if (!r.ok) throw new Error(`resend ${r.status}: ${await r.text()}`);
      mailed = true;
    } catch (error) {
      console.error('contact mail failed:', error);
    }
  }

  if (mailed || stored) return res.status(201).json({ ok: true });
  return res.status(500).json({ error: 'generic' });
}
