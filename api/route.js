/**
 * GET /api/route?cs=RYR1234 — odkiaľ a kam letí lietadlo s daným volacím znakom.
 *
 * Zdroj: otvorené API adsbdb.com (bez kľúča). adsb.fi, z ktorého ide poloha lietadiel,
 * trasu nevracia, preto sa pýtame až pri kliknutí na konkrétne lietadlo. Trasa letu sa
 * počas dňa nemení, takže odpoveď sa na CDN drží hodiny a adsbdb dostane len pár dotazov.
 */
const CALLSIGN = /^[A-Z]{3}[0-9][A-Z0-9]{0,4}$/;

const airport = (a) => (a ? {
  iata: a.iata_code || '',
  icao: a.icao_code || '',
  city: a.municipality || '',
  name: a.name || '',
  country: a.country_iso_name || '',
} : null);

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'method' });
  const cs = String(req.query.cs || '').trim().toUpperCase();
  if (!CALLSIGN.test(cs)) return res.status(400).json({ error: 'callsign' });

  let r;
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 5000);
    r = await fetch(`https://api.adsbdb.com/v0/callsign/${cs}`, { signal: ctrl.signal, headers: { accept: 'application/json' } });
    clearTimeout(timer);
  } catch (error) {
    console.error('route upstream failed:', error);
    res.setHeader('Cache-Control', 'public, s-maxage=30');
    return res.status(502).json({ error: 'upstream' });
  }

  // 404 = adsbdb let nepozná (súkromné, vojenské, nový volací znak) — nemá zmysel pýtať sa znova hneď
  if (r.status === 404) {
    res.setHeader('Cache-Control', 'public, s-maxage=1800, stale-while-revalidate=3600');
    return res.status(200).json({ route: null });
  }
  if (!r.ok) {
    console.error('route upstream status:', r.status);
    res.setHeader('Cache-Control', 'public, s-maxage=30');
    return res.status(502).json({ error: 'upstream' });
  }

  let route = null;
  try {
    const f = (await r.json())?.response?.flightroute;
    if (f?.origin && f?.destination) {
      route = { from: airport(f.origin), to: airport(f.destination), airline: f.airline?.name || '' };
    }
  } catch (error) {
    console.error('route parse failed:', error);
  }

  res.setHeader('Cache-Control', 'public, s-maxage=21600, stale-while-revalidate=86400');
  return res.status(200).json({ route });
}
