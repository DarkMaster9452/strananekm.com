# Portfólio — Martin Straňanek

Jednostránkové portfólio: živá mapa s lietadlami nad Žilinou, vybraná práca,
spoločná klikačka a formulár „lietadielko“, ktorý posiela e-maily.
**Čisté HTML, CSS a JavaScript — bez frameworku a bez buildu.** Nasadené na Verceli.

**Live:** https://www.strananekm.com · anglicky: https://www.strananekm.com/en

---

## Štruktúra

```
public/                 všetko, čo sa servíruje (Vercel outputDirectory)
  index.html            celá stránka; slovenské texty sú priamo v HTML
  css/site.css          štýly a animácie
  js/site.js            jazyky SK/EN, mapa, marquee, hra, formulár, životopis, galéria
  img/map.webp          reliéfna mapa (Natural Earth + AWS terrain), Web Mercator, stred Žilina
  img/work/             náhľady projektov (desktop + mobil *-m.webp)
  img/gridservis/       obrazovky programu do galérie
  cv/                   životopis v PDF (SK aj EN) — sťahuje ho motýľ
  data/flights-snapshot.json   záloha lietadiel, keď živé dáta nejdú
api/
  flights.js            GET  — lietadlá z adsb.fi premietnuté do % mapy (CDN cache 8 s)
  clicks.js             GET/POST — spoločné počítadlo klikačky v Neone
  contact.js            POST — správa z formulára → e-mail cez Resend (+ záloha v Neone)
lib/db.js               pripojenie na Neon, hash IP
vercel.json             /en → index.html, presmerovania starých adries, hlavičky
```

Jazyk: `/` je slovenčina, `/en` angličtina (ten istý `index.html`, jazyk vyberie
`js/site.js` podľa cesty). Všetky preklady sú v objekte `T` na začiatku `site.js`;
prvky so `data-t="kľúč"` sa pri prepnutí prepíšu.

## Premenné prostredia (Vercel → Settings → Environment Variables)

| premenná | načo |
| --- | --- |
| `RESEND_API_KEY` | e-maily z formulára (resend.com → API Keys) |
| `CONTACT_TO` | kam správy chodia — predvolene `strananekm@gmail.com`, netreba nastavovať |
| `CONTACT_FROM` | odosielateľ; bez overenej domény v Resende nechaj `Portfólio <onboarding@resend.dev>` — vtedy Resend doručí len na e-mail tvojho Resend účtu |
| `DATABASE_URL` | Neon Postgres — počítadlo klikačky + záloha správ a limit 1 správa / 10 min z jednej IP |
| `IP_SALT` | soľ na hash IP (stará `GUESTBOOK_SALT` funguje tiež) |

Tabuľky `click_counter` a `contact_messages` si API vytvoria samy pri prvom dotaze.
Bez `DATABASE_URL` hra beží len v prehliadači návštevníka; bez `RESEND_API_KEY`
sa správy iba ukladajú do databázy.

Reset klikačky: `update click_counter set total = 0 where id = 1;`
Správy: `select created_at, name, email, message from contact_messages order by created_at desc;`

## Lokálne spustenie

```bash
npm install
npx vercel dev
```

Stránka sama osebe ide otvoriť aj cez ľubovoľný statický server nad `public/`
(bez API: mapa vtedy ukáže zálohu lietadiel a hra počíta len lokálne).

## Po zmene CSS, JS, obrázkov alebo PDF

```bash
npm run stamp
```

Skript pripíše k odkazom v `index.html` (a k PDF v `site.js`) verziu podľa obsahu
súboru (`site.css?v=…`). Zmenený súbor tak dostane novú adresu a prehliadače
nepoužijú starú kópiu z cache.

## Lietadlá

`api/flights.js` sa pýta otvoreného API [adsb.fi](https://adsb.fi) (okruh 250 NM
okolo Žiliny), vyhodí lietadlá na zemi a pod 1000 ft a pre každé vráti polohu
a rýchlosť v % mapy. Prehliadač sa pýta každých 10 s, kým je mapa na obrazovke,
a medzi dotazmi lietadlá plynulo posúva po ich kurze.
