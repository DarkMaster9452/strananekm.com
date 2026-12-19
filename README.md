<div align="center">

# MS. ahoj :)

### Martin Straňanek — weby, ktoré fungujú aj vyzerajú.

Frontend & full-stack developer · Žilina, Slovensko · 18 rokov

**[strananekm.com](https://www.strananekm.com)** · **[English version](https://www.strananekm.com/en)** · **[Napíšte mi](mailto:strananekm@gmail.com)**

</div>

---

## Ahoj, som Martin.

Toto je zdrojový kód môjho portfólia. Mám 18, študujem posledný ročník na SPŠ IT
v Kysuckom Novom Meste a popri škole navrhujem a staviam weby aj vlastné produkty.
Keď práve neprogramujem, som na lyžiach alebo niekde objavujem svet.

Stránka nie je len vizitka. Nájdete na nej:

- **Živú mapu** s reálnymi lietadlami nad Žilinou. Prejdite myšou po lietadle a chyťte ho.
- **Vybranú prácu** — okná projektov, ktoré sa samy posúvajú, keď nad nimi prejdete myšou.
- **Klikačku**, ktorú hrajú všetci návštevníci naraz. Klikni. Ešte raz. A ešte.
- **Lietadielko** — kontaktný formulár poskladaný ako veta. Vyplníte medzery a správa mi priletí rovno do e-mailu.
- **Životopis** v PDF, slovensky aj anglicky. Stiahne sa cez motýľa.
- **SK / EN** prepínač a samostatnú anglickú stránku pre vyhľadávače.

Všetko je **čisté HTML, CSS a JavaScript. Bez frameworku, bez buildu.**
Nasadené na Verceli, dáta v Neone, e-maily cez Resend.

---

## Čo je pod kapotou

| | |
| --- | --- |
| **Frontend** | HTML · CSS · vanilla JS |
| **Backend** | tri malé Vercel Functions (Node 20+) |
| **Databáza** | Neon Postgres |
| **E-maily** | Resend |
| **Lietadlá** | [adsb.fi](https://adsb.fi) |
| **Mapa** | Natural Earth + AWS terrain, Web Mercator, stred Žilina |
| **Písma** | Bricolage Grotesque · Geist · Geist Mono |

## Štruktúra

```
public/                  všetko, čo sa servíruje (Vercel outputDirectory)
  index.html             celá stránka, slovenské texty priamo v HTML
  en.html                anglická verzia — generovaná, nikdy ju needituj ručne
  css/site.css           štýly a animácie
  js/site.js             jazyky, mapa, marquee, hra, formulár, životopis, galéria
  img/map.webp           reliéfna mapa
  img/work/              náhľady projektov (desktop + mobil *-m.webp)
  img/gridservis/        obrazovky programu do galérie
  cv/                    životopis v PDF (SK aj EN)
  data/flights-snapshot.json   záloha lietadiel, keď živé dáta nejdú
api/
  flights.js             GET   lietadlá z adsb.fi premietnuté do % mapy (CDN cache 8 s)
  clicks.js              GET/POST   spoločné počítadlo klikačky
  contact.js             POST  správa z formulára → e-mail + záloha v databáze
lib/db.js                pripojenie na Neon, hash IP
scripts/                 stamp-assets.mjs, build-en.mjs
vercel.json              /en, presmerovania starých adries, hlavičky
```

**Jazyky.** `/` je slovenčina, `/en` angličtina. Preklady sú v objekte `T` na začiatku
`site.js`, prvky s `data-t="kľúč"` sa pri prepnutí prepíšu. `npm run stamp` z nich
vyrobí `public/en.html` s vlastným titulkom, popisom a canonical, takže vyhľadávače
ju nepovažujú za duplikát slovenskej.

---

## Spustenie u seba

```bash
npm install
```

```bash
npx vercel dev
```

Stránka ide otvoriť aj cez ľubovoľný statický server nad `public/`. Bez API vtedy
mapa ukáže zálohu lietadiel a hra počíta len lokálne.

### Po zmene CSS, JS, obrázkov alebo PDF

```bash
npm run stamp
```

Pripíše k odkazom verziu podľa obsahu súboru (`site.css?v=…`), aby prehliadače
nepoužili starú kópiu z cache, a znovu vygeneruje `en.html`.

---

## Premenné prostredia

Vercel → Settings → Environment Variables. Vzor je v `.env.example`.

| premenná | načo |
| --- | --- |
| `RESEND_API_KEY` | e-maily z formulára (resend.com → API Keys) |
| `CONTACT_TO` | kam správy chodia, predvolene `strananekm@gmail.com`, netreba nastavovať |
| `CONTACT_FROM` | odosielateľ; bez overenej domény nechaj `Portfólio <onboarding@resend.dev>`, vtedy Resend doručí len na e-mail tvojho Resend účtu |
| `DATABASE_URL` | Neon Postgres: počítadlo klikačky, záloha správ a limit 1 správa / 10 min z jednej IP |
| `IP_SALT` | soľ na hash IP (stará `GUESTBOOK_SALT` funguje tiež) |

Tabuľky `click_counter` a `contact_messages` si API vytvorí samo pri prvom dotaze.
Bez `DATABASE_URL` hra beží len v prehliadači návštevníka, bez `RESEND_API_KEY`
sa správy iba ukladajú do databázy.

```sql
-- reset klikačky
update click_counter set total = 0 where id = 1;

-- správy z formulára
select created_at, name, email, message from contact_messages order by created_at desc;
```

---

## Lietadlá, ako to funguje

`api/flights.js` sa pýta otvoreného API adsb.fi (okruh 250 NM okolo Žiliny),
vyhodí lietadlá na zemi a pod 1000 ft a pre každé vráti polohu a rýchlosť v % mapy.
Prehliadač sa pýta každých 10 s, kým je mapa na obrazovke, a medzi dotazmi lietadlá
plynulo posúva po ich kurze. Keď živé dáta nejdú, nastúpi `flights-snapshot.json`.

---

<div align="center">

**Chcete viac než minimum? Zahrajte sa →** [strananekm.com](https://www.strananekm.com)

Radšej klasicky? Píšte na [strananekm@gmail.com](mailto:strananekm@gmail.com)

[GitHub](https://github.com/DarkMaster9452) · [Instagram](https://www.instagram.com/martin_strananek/)

© 2026 Martin Straňanek · Ručne navrhnuté a postavené na Slovensku.

</div>
