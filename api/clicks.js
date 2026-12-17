/**
 * /api/clicks — spoločné počítadlo klikačky.
 *   GET  → { total }
 *   POST { n } → pripočíta n klikov (prehliadač ich posiela po dávkach) a vráti { total }
 *
 * Tabuľka sa vytvorí sama pri prvom dotaze. Jedna dávka môže mať najviac
 * MAX_BATCH klikov — v hre sa dá kliknúť nanajvýš ~9× za sekundu a dávka sa
 * posiela každých ~1,2 s, takže väčšie číslo by bolo podvádzanie.
 */
import { getSql, body } from '../lib/db.js';

const MAX_BATCH = 30;
let ready = null;

function ensureTable(sql) {
  if (!ready) {
    ready = (async () => {
      await sql`create table if not exists click_counter (id smallint primary key, total bigint not null default 0, updated_at timestamptz not null default now())`;
      await sql`insert into click_counter (id, total) values (1, 0) on conflict (id) do nothing`;
    })().catch((e) => { ready = null; throw e; });
  }
  return ready;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const sql = getSql();
  if (!sql) return res.status(503).json({ error: 'offline' });

  try {
    await ensureTable(sql);
    if (req.method === 'GET') {
      const [row] = await sql`select total from click_counter where id = 1`;
      return res.status(200).json({ total: Number(row?.total ?? 0) });
    }
    if (req.method === 'POST') {
      const n = Math.floor(Number(body(req).n));
      if (!Number.isFinite(n) || n < 1) return res.status(400).json({ error: 'n' });
      const add = Math.min(n, MAX_BATCH);
      const [row] = await sql`update click_counter set total = total + ${add}, updated_at = now() where id = 1 returning total`;
      return res.status(200).json({ total: Number(row?.total ?? 0) });
    }
    return res.status(405).json({ error: 'method' });
  } catch (error) {
    console.error('clicks failed:', error);
    return res.status(500).json({ error: 'generic' });
  }
}
