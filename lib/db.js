import { neon } from '@neondatabase/serverless';

/**
 * Pripojenie na Neon Postgres. Vytvára sa lenivo — bez DATABASE_URL vráti null
 * a API sa slušne ohlási ako nedostupné, zvyšok webu beží ďalej.
 */
let cached = null;
export function getSql() {
  if (cached) return cached;
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  cached = neon(url);
  return cached;
}

/** SHA-256 z IP a soli — samotná IP adresa sa nikde neukladá. */
export async function hashIp(ip) {
  const salt = process.env.IP_SALT || process.env.GUESTBOOK_SALT || 'strananek-portfolio';
  const bytes = new TextEncoder().encode(`${salt}:${ip}`);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/** Vercel posiela pôvodnú IP v x-forwarded-for; berieme prvú položku. */
export function clientIp(req) {
  const fwd = req.headers['x-forwarded-for'];
  if (fwd) return String(fwd).split(',')[0].trim();
  return String(req.headers['x-real-ip'] || 'unknown');
}

/** Telo požiadavky ako objekt (Vercel JSON parsuje sám, sendBeacon môže prísť ako text). */
export function body(req) {
  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch { b = {}; } }
  if (b && typeof b === 'object' && !Array.isArray(b)) return b;
  return {};
}
