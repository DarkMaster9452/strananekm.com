/**
 * GET /api/flights — skutočné lietadlá okolo Žiliny pre mapu v hlavičke.
 *
 * Zdroj: otvorené API adsb.fi (bez kľúča, max. 1 dotaz/s). Odpoveď sa na CDN
 * drží 8 s, takže aj pri veľa návštevníkoch ide na adsb.fi nanajvýš pár dotazov
 * za minútu. Polohy sa premietajú do rovnakej projekcie ako /img/map.webp
 * (Web Mercator, šírka 1600 × výška 500, stred na Žiline) a vracajú sa v %.
 */
const ZLAT = 49.2231, ZLON = 18.7394;
const W = 1600, H = 500;
const LON0 = ZLON - 6, LON1 = ZLON + 6;

const mx = (lon) => (lon + 180) / 360;
const my = (lat) => {
  const s = Math.sin((Math.max(-85, Math.min(85, lat)) * Math.PI) / 180);
  return 0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI);
};
const X0 = mx(LON0), X1 = mx(LON1);
const SCALE = W / (X1 - X0);
const Y0 = my(48.86) - (0.5 * H) / SCALE;
const project = (lon, lat) => [((mx(lon) - X0) * SCALE) / W * 100, ((my(lat) - Y0) * SCALE) / H * 100];

const SRC = `https://opendata.adsb.fi/api/v2/lat/${ZLAT.toFixed(2)}/lon/${ZLON.toFixed(2)}/dist/250`;
const r2 = (n) => Math.round(n * 100) / 100;

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'method' });
  let data;
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 6000);
    const r = await fetch(SRC, { signal: ctrl.signal, headers: { accept: 'application/json' } });
    clearTimeout(timer);
    if (!r.ok) throw new Error(`upstream ${r.status}`);
    data = await r.json();
  } catch (error) {
    console.error('flights upstream failed:', error);
    res.setHeader('Cache-Control', 'public, s-maxage=5');
    return res.status(502).json({ error: 'upstream' });
  }

  let t = Number(data.now) || Date.now() / 1000;
  if (t > 1e12) t /= 1000; // pre istotu, keby API prešlo na milisekundy

  const planes = [];
  for (const a of data.aircraft || []) {
    if (a.lat == null || a.lon == null || a.gs == null || a.track == null) continue;
    if (typeof a.alt_baro !== 'number' || a.alt_baro < 1000) continue; // na zemi / pri zemi nie
    const [x, y] = project(a.lon, a.lat);
    if (x < -4 || x > 104 || y < -4 || y > 104) continue;
    // kam bude o 60 s pri súčasnom kurze a rýchlosti → rýchlosť v % mapy za sekundu
    const v = a.gs * 0.514444, tr = (a.track * Math.PI) / 180, dt = 60;
    const lat1 = a.lat + (v * Math.cos(tr) * dt) / 111320;
    const lon1 = a.lon + (v * Math.sin(tr) * dt) / (111320 * Math.cos((a.lat * Math.PI) / 180));
    const [x1, y1] = project(lon1, lat1);
    // poloha je stará `seen_pos` sekúnd — dopočítame ju na čas odpovede
    const age = Number(a.seen_pos) || 0;
    const vx = (x1 - x) / dt, vy = (y1 - y) / dt;
    planes.push({
      id: a.hex,
      x: r2(x + vx * age), y: r2(y + vy * age),
      vx: Math.round(vx * 1e5) / 1e5, vy: Math.round(vy * 1e5) / 1e5,
      hdg: Math.round(a.track),
      spd: Math.round(a.gs * 1.852),
      alt: Math.round((a.alt_baro * 0.3048) / 100) * 100,
      cs: (a.flight || '').trim() || a.r || a.hex,
      desc: a.desc || a.t || '',
      reg: a.r || '',
    });
  }

  res.setHeader('Cache-Control', 'public, s-maxage=8, stale-while-revalidate=20');
  return res.status(200).json({ t: Math.round(t), planes });
}
