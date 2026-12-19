/* Martin Straňanek — portfólio. Čistý JavaScript, bez frameworku. */
(() => {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ================= texty ================= */
  const T = {
    sk: {
      title: 'Martin Straňanek — weby, ktoré fungujú aj vyzerajú',
      navWork: 'Práce', navGame: 'Hra', navContact: 'Kontakt', navCv: 'Životopis', copyMail: 'Skopírovať e-mail', copied: 'E-mail skopírovaný', where: 'Žilina', loc: 'Žilina, Slovensko', here: 'Tu som', mapCredit: 'Mapa: Natural Earth · lety:',
      available: 'Prijímam projekty', role: 'Frontend & full-stack developer',
      bioHi: 'Ahoj', bio1: ', som Martin. Mám 18, študujem posledný ročník na SPŠ IT v Kysuckom Novom Meste a popri škole navrhujem a staviam weby aj', bioHl: 'vlastné produkty', bio2: '. Keď práve neprogramujem, som na lyžiach alebo niekde objavujem svet.',
      ctaWrite: 'Napíšte mi', funQ: 'Chcete viac než minimum?', funCta: 'Zahrajte sa', stack: 'Stack a nástroje',
      workTitle: 'Vybraná práca', workSub: 'Prejdite myšou po okne — web sa sám posunie.', screens: 'Obrazovky programu', openSite: 'Otvoriť web', hoverHint: '↳ podržte myš na okne',
      p1tag: 'Vlastný produkt', p2tag: 'Klient', p4tag: 'Koncept',
      p1line: 'Program, ktorý vedie celý autoservis — od zákazky po faktúru. Aj s webom, predajom cez Stripe a licenciami.',
      p2line: 'Web firmy na výkopy a demolácie v Rajeckej doline. Služby, postup v štyroch krokoch a kontakt na jeden klik.',
      p3line: 'Objednávky pre dve pizzerie pod jednou značkou — customizér so živou cenou, košík s kupónmi, checkout a plný admin s rolami pre zamestnancov.',
      p4line: 'Rozhranie streamovacej platformy na úrovni veľkých hráčov — cinematický hero a plynulé prehliadanie.',
      gameTitle: 'Klikni. Ešte raz. A\u00a0ešte.', gAll: 'Kliky za celý čas · všetci', gLevel: 'Level', gBtn: 'KLIK', gBtnLabel: 'Klikni a získaj body', gToNext: 'do ďalšieho levelu', newLevel: 'Nový level: ', streak: 'séria ',
      ctTitle: 'Napíšte mi', f1: 'Ahoj Martin, volám sa', f2: 'a potrebujem', f3: '. Rozpočet mám', f4: 'a chcem to', f5: '. Ozvi sa mi na',
      fNamePh: 'vaše meno', fEmailPh: 'vas@email.sk', fSend: 'Poslať lietadielko', thanksTitle: 'Lietadielko letí!', again: 'Napísať znova', prog: 'vyplnené',
      thanks: (n) => 'Vďaka' + (n ? ', ' + n : '') + '! Martin dostal tvoju správu a ozve sa do 24 hodín.',
      errRate: 'Pred chvíľou ste už jedno lietadielko poslali. Skúste to o pár minút, alebo napíšte priamo na e-mail.',
      errEmail: 'Tento e-mail nevyzerá správne — skontrolujte ho, prosím.',
      errGeneric: 'Lietadielko sa nepodarilo poslať. Napíšte mi priamo na strananekm@gmail.com.',
      orMail: 'Radšej klasicky? Píšte na', made: 'Ručne navrhnuté a postavené na Slovensku.',
      cvPdf: 'Stiahnuť PDF', giftHint: 'chyť ma', cvFloatLabel: 'Motýľ — stiahne a otvorí životopis v PDF', close: 'Zavrieť',
      cvProfile: 'Profil', age: '18 rokov', cvEdu: 'Vzdelanie', cvEduSchool: 'Stredná priemyselná škola informačných technológií', cvEduPlace: 'Kysucké Nové Mesto', cvEduNote: 'Maturita 2027 · študujem posledný ročník', cvHob: 'Čo ma baví',
      cvCerts: 'Certifikáty', cvServices: 'Čo robím', cvSkills: 'Zručnosti', cvProjects: 'Vybrané projekty',
      cvProfileText: 'Spájam dizajn a inžinierstvo do produktov, ktoré vyzerajú draho, načítajú sa rýchlo a nerozbijú sa. Robím od prvého wireframu po posledný deploy. Okrem kódu ma baví dizajn, animácie, lyžovanie a objavovanie sveta.',
      cvHobList: ['Dizajn a typografia', 'Animácie a mikrointerakcie', 'Budovanie vlastných produktov', 'Lyžovanie', 'Objavovanie sveta'],
      steps: ['01 Ozvete sa', '02 Dohodneme rozsah', '03 Dizajn a vývoj', '04 Spustenie'],
      what: ['nový web', 'e-shop', 'systém na mieru', 'redizajn', 'niečo iné'], budget: ['do 500 €', '500 – 1 500 €', '1 500 € +', 'neviem'], when: ['čo najskôr', 'do mesiaca', 'bez náhlenia'],
      levels: ['Rozcvička', 'Prvé kliky', 'Rozbehnutí', 'Zahriati', 'Klikacia partia', 'V tempe', 'Nezastaviteľní', 'Turbo prsty', 'Ohnivé ruky', 'Klikostroj', 'Bez prestávky', 'Rekordéri', 'Hviezdna partia', 'Legendy', 'Nesmrteľní', 'Mýtické prsty', 'Klik-kozmonauti', 'Nadzvuková rýchlosť', 'Polmilióny', 'Martin ďakuje'],
      services: [['Web dizajn', 'Od nápadu po hotový layout. Typografia, farby, rytmus a systém, ktorý drží pohromade na každej stránke.'], ['Vývoj', 'Čistý, rýchly a udržateľný kód. Frontend, ktorý presne sadne dizajnu, aj backend, ktorý ho poháňa.'], ['Animácie & interakcie', 'Pohyb, ktorý má zmysel. Mikrointerakcie a prechody, čo web oživia bez toho, aby zdržiavali.']],
      skillH: ['Jazyky', 'Frontend', 'Štýlovanie & pohyb', 'Backend & API', 'Databázy', 'Nástroje & nasadenie'],
      cvProj: [
        ['GridServis', 'Produkt, dizajn, vývoj a predaj', 'Program pre Windows, ktorý vedie celý autoservis — zákazky, zákazníkov, sklad dielov, cenník prác, doklady aj štatistiky. Popri programe som postavil aj web, predaj cez Stripe a vydávanie licencií.'],
        ['Pyro & Polomárik', 'Dizajn + full-stack vývoj', 'Objednávková platforma pre dve pizzerie pod jednou značkou. Výber podniku, filtrovateľné menu, customizér pizze so živým prepočtom ceny, košík s kupónmi a kompletný checkout. Plnohodnotná administrácia s rolami a prístupmi pre zamestnancov.'],
        ['DRAVIO s.r.o.', 'Dizajn + vývoj · klientsky web', 'Web firmy na výkopové a demolačné práce v Rajeckej doline. Prehľad služieb, jasný postup objednávky, realizácie a kontakt s bezplatnou obhliadkou.'],
        ['Vantra', 'Dizajn + vývoj · koncept', 'Koncept streamovacej platformy — rozhranie pre filmy a seriály s cinematickým heroom, trending rebríčkami, hodnoteniami a prehliadaním podľa kategórií.'],
      ],
      gal: ['Prehľad dielne', 'Zoznam zákaziek s filtrami podľa stavu', 'Detail zákazky — vozidlo, VIN, stav km', 'Práce a cena — úkony a diely zo skladu', 'Kartotéka zákazníkov', 'Sklad dielov s maržou', 'Štatistiky tržieb', 'Nastavenia dielne'],
      fLive: (n) => n + ' lietadiel nad nami · naživo',
      fOld: (n, hm) => n + ' skutočných lietadiel · poloha z ' + hm + ', dopočítaná',
      fLoad: 'Načítavam lietadlá…',
      cvFile: 'Martin-Stranianek-zivotopis.pdf',
    },
    en: {
      title: 'Martin Straňanek — websites that work and look the part',
      navWork: 'Work', navGame: 'Play', navContact: 'Contact', navCv: 'Résumé', copyMail: 'Copy e-mail', copied: 'E-mail copied', where: 'Žilina', loc: 'Žilina, Slovakia', here: 'I’m here', mapCredit: 'Map: Natural Earth · flights:',
      available: 'Taking on projects', role: 'Frontend & full-stack developer',
      bioHi: 'Hi', bio1: ', I’m Martin. I’m 18, in my final year at SPŠ IT in Kysucké Nové Mesto, and alongside school I design and build websites and', bioHl: 'my own products', bio2: '. When I’m not coding, I’m on skis or out exploring the world.',
      ctaWrite: 'Message me', funQ: 'Want more than the minimum?', funCta: 'Come play', stack: 'Stack and tools',
      workTitle: 'Selected work', workSub: 'Hover a window — the site scrolls itself.', screens: 'App screens', openSite: 'Open site', hoverHint: '↳ hover the window',
      p1tag: 'Own product', p2tag: 'Client', p4tag: 'Concept',
      p1line: 'A program that runs a whole car workshop — from job to invoice. With the website, Stripe checkout and licensing too.',
      p2line: 'A site for an excavation and demolition company in the Rajec valley. Services, a four-step process and contact one tap away.',
      p3line: 'Ordering for two pizzerias under one brand — a customizer with live pricing, a cart with coupons, checkout and a full admin with staff roles.',
      p4line: 'A streaming platform interface on par with the big players — a cinematic hero and smooth browsing.',
      gameTitle: 'Click. Again. And\u00a0again.', gAll: 'All-time clicks · everyone', gLevel: 'Level', gBtn: 'CLICK', gBtnLabel: 'Click to score points', gToNext: 'to next level', newLevel: 'New level: ', streak: 'streak ',
      ctTitle: 'Message me', f1: 'Hi Martin, my name is', f2: 'and I need', f3: '. My budget is', f4: 'and I want it', f5: '. Reach me at',
      fNamePh: 'your name', fEmailPh: 'you@email.com', fSend: 'Send the paper plane', thanksTitle: 'Plane’s in the air!', again: 'Write again', prog: 'filled in',
      thanks: (n) => 'Thanks' + (n ? ', ' + n : '') + '! Martin got your message and will reply within 24 hours.',
      errRate: 'You sent a plane a moment ago. Try again in a few minutes, or just email me.',
      errEmail: 'That email doesn’t look right — please check it.',
      errGeneric: 'The plane didn’t make it. Email me directly at strananekm@gmail.com.',
      orMail: 'Prefer plain email? Write to', made: 'Designed and built by hand in Slovakia.',
      cvPdf: 'Download PDF', giftHint: 'catch me', cvFloatLabel: 'Butterfly — downloads and opens the résumé as PDF', close: 'Close',
      cvProfile: 'Profile', age: '18 years old', cvEdu: 'Education', cvEduSchool: 'Secondary Technical School of Information Technology (SPŠ IT)', cvEduPlace: 'Kysucké Nové Mesto, Slovakia', cvEduNote: 'Graduating 2027 · final year', cvHob: 'What I enjoy',
      cvCerts: 'Certificates', cvServices: 'What I do', cvSkills: 'Skills', cvProjects: 'Selected projects',
      cvProfileText: 'I combine design and engineering into products that look expensive, load fast and don’t break. I work from the first wireframe to the final deploy. Beyond code I’m into design, animation, skiing and exploring the world.',
      cvHobList: ['Design and typography', 'Animation and micro-interactions', 'Building my own products', 'Skiing', 'Exploring the world'],
      steps: ['01 You get in touch', '02 We agree the scope', '03 Design and build', '04 Launch'],
      what: ['a new website', 'an online shop', 'a custom system', 'a redesign', 'something else'], budget: ['under €500', '€500 – 1,500', '€1,500 +', 'not sure'], when: ['ASAP', 'within a month', 'no rush'],
      levels: ['Warm-up', 'First clicks', 'Rolling', 'Warmed up', 'Click crew', 'In the groove', 'Unstoppable', 'Turbo fingers', 'Fire hands', 'Click machine', 'Non-stop', 'Record breakers', 'Star crew', 'Legends', 'Immortals', 'Mythic fingers', 'Click astronauts', 'Supersonic', 'Half a million', 'Martin says thanks'],
      services: [['Web design', 'From idea to finished layout. Typography, colour, rhythm and a system that holds together on every page.'], ['Development', 'Clean, fast, maintainable code. A frontend that fits the design precisely, and a backend that powers it.'], ['Animation & interaction', 'Motion with a purpose. Micro-interactions and transitions that bring a site to life without slowing it down.']],
      skillH: ['Languages', 'Frontend', 'Styling & motion', 'Backend & APIs', 'Databases', 'Tools & deployment'],
      cvProj: [
        ['GridServis', 'Product, design, build and sales', 'A Windows program that runs a whole car workshop — jobs, customers, parts stock, labour pricing, documents and stats. Around the program I built the website, Stripe checkout and the licensing that issues the keys.'],
        ['Pyro & Polomárik', 'Design + full-stack build', 'A multi-restaurant pizza ordering platform for two venues under one roof. Restaurant picker, filterable menu, a pizza customizer with live pricing, a cart with coupons and a full checkout. A complete admin panel with roles and permissions for staff.'],
        ['DRAVIO s.r.o.', 'Design + build · client work', 'A website for an excavation and demolition company in the Rajec valley. Services, a clear booking flow, past jobs and contact details with a free site visit.'],
        ['Vantra', 'Design + build · concept', 'A streaming platform concept — a movie & TV interface with a cinematic hero, trending rails, ratings and category browsing.'],
      ],
      gal: ['Workshop overview', 'Job list with status filters', 'Job detail — vehicle, VIN, mileage', 'Labour and price — tasks and parts from stock', 'Customer cards', 'Parts stock with margin', 'Revenue stats', 'Workshop settings'],
      fLive: (n) => n + ' aircraft overhead · live',
      fOld: (n, hm) => n + ' real aircraft · positions from ' + hm + ', projected',
      fLoad: 'Loading aircraft…',
      cvFile: 'Martin-Stranianek-resume.pdf',
    },
  };
  const SKILLS = ['TypeScript · JavaScript · HTML · CSS', 'React · Next.js', 'Tailwind CSS · shadcn/ui · Framer Motion', 'Node.js · Express · Auth.js · Prisma', 'Neon · PostgreSQL', 'Vercel · Git · Figma'];
  // Overiteľné certifikáty z Claude Academy (Anthropic): [názov, overovací kód]
  // [názov, vydavateľ, dátum {sk, en}, overovací odkaz alebo null]
  const CERTS = [
    ['Claude Code in action', 'Claude Academy (Anthropic)', { sk: '12/2026', en: 'Dec 2026' }, 'https://academy.claude.com/verify/00ff632dac3173ee490a3272d6311582'],
    ['Introduction to Claude Cowork', 'Claude Academy (Anthropic)', { sk: '08/2026', en: 'Aug 2026' }, 'https://academy.claude.com/verify/f12a4434bd083cd7885dcbda446e364b'],
    ['CCNA: Switching, Routing, and Wireless Essentials', 'Cisco Networking Academy', { sk: '01/2025', en: 'Jan 2025' }, 'https://www.credly.com/badges/1c4078bb-51ce-44c5-89d0-552ab8a4c92a/public_url'],
    ['IT Essentials', 'Cisco Networking Academy', { sk: '04/2024', en: 'Apr 2024' }, null],
  ];
  const GAL = ['prehlad', 'zakazky', 'zakazka-udaje', 'zakazka-prace', 'zakaznici', 'sklad', 'statistiky', 'nastavenia'];
  // Popisky mapy: [sk, en, x %, y %] — pozície sedia na /img/map.webp (Web Mercator, stred Žilina).
  const MAPC = [['Slovensko', 'Slovakia', 57.17, 59.7], ['Česko', 'Czechia', 23.84, 19.78], ['Rakúsko', 'Austria', 18.84, 94.5], ['Maďarsko', 'Hungary', 59.67, 94.5], ['Ukrajina', 'Ukraine', 88.84, 70.57]];
  const MAPT = [['Bratislava', 'Bratislava', 36.4, 78.63], ['Viedeň', 'Vienna', 30.29, 76.25], ['Košice', 'Košice', 71.01, 55.81], ['Brno', 'Brno', 32.23, 36.37], ['Ostrava', 'Ostrava', 46.03, 10.67], ['Olomouc', 'Olomouc', 37.6, 20.04], ['Banská Bystrica', 'Banská Bystrica', 53.39, 55.01], ['Poprad', 'Poprad', 62.99, 41.82], ['Nitra', 'Nitra', 44.54, 72.3], ['Trenčín', 'Trenčín', 44.21, 48.6], ['Prešov', 'Prešov', 70.83, 44.38], ['Miškovec', 'Miskolc', 66.99, 80.43], ['Győr', 'Győr', 40.92, 96.98], ['Užhorod', 'Uzhhorod', 79.57, 59.67], ['Martin', 'Martin', 51.53, 41.61], ['Linz', 'Linz', 12.89, 72.3]];

  let lang = location.pathname.replace(/\/+$/, '') === '/en' ? 'en' : 'sk';
  let L = T[lang];
  const fmt = (n) => Math.round(n).toLocaleString(lang === 'sk' ? 'sk-SK' : 'en-GB');
  const hm = (d) => d.toLocaleTimeString('sk-SK', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Bratislava' });
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const CV_V = '938286cf'; // doplní npm run stamp — nová verzia PDF = nová adresa, žiadna stará kópia z cache
  const cvUrl = () => '/cv/' + L.cvFile + (CV_V ? '?v=' + CV_V : '');

  /* ================= jazyk ================= */
  const renders = [];
  function applyLang() {
    L = T[lang];
    document.documentElement.lang = lang;
    document.title = L.title;
    $$('[data-t]').forEach((el) => { const v = L[el.dataset.t]; if (typeof v === 'string') el.textContent = v; });
    $$('[data-t-aria]').forEach((el) => { const v = L[el.dataset.tAria]; if (v) el.setAttribute('aria-label', v); });
    $$('[data-t-ph]').forEach((el) => { const v = L[el.dataset.tPh]; if (v) el.placeholder = v; });
    $('.lang').dataset.lang = lang;
    $$('[data-lang-btn]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.langBtn === lang)));
    const bf = $('#bfly'); bf.href = cvUrl(); bf.setAttribute('download', L.cvFile);
    $$('[data-cv-link]').forEach((a) => { a.href = cvUrl(); });
    renders.forEach((fn) => fn());
  }
  $$('[data-lang-btn]').forEach((b) => b.addEventListener('click', () => {
    if (lang === b.dataset.langBtn) return;
    lang = b.dataset.langBtn;
    history.replaceState(null, '', (lang === 'en' ? '/en' : '/') + location.hash);
    applyLang();
  }));

  /* ================= hodiny ================= */
  const clock = $('#clock');
  const tickClock = () => { clock.textContent = hm(new Date()); };
  tickClock(); setInterval(tickClock, 15000);
  $('#year').textContent = new Date().getFullYear();

  /* ================= mapa: popisky ================= */
  renders.push(() => {
    const i = lang === 'sk' ? 0 : 1;
    $('#mapLabels').innerHTML =
      MAPC.map((c) => `<span class="mlab mono" style="left:${c[2]}%;top:${c[3]}%">${esc(c[i])}</span>`).join('') +
      MAPT.map((c) => `<span class="mcity" style="left:${c[2]}%;top:${c[3]}%"><span>${esc(c[i])}</span></span>`).join('');
  });

  /* ================= mapa: lietadlá =================
     /api/flights vracia polohu v % mapy a rýchlosť v %/s. Medzi dotazmi (každých ~10 s)
     každé lietadlo letí ďalej po svojom kurze, takže pohyb je plynulý. */
  const planesEl = $('#planes'), mapEl = $('#map'), tip = $('#tip');
  const planes = new Map(); // id -> {el, x, y, vx, vy, t0, ox, oy, ...}
  let mapBox = { w: 1, h: 1 }, feed = null, hovered = null, live = false, mapVisible = true;
  const PLANE_SVG = '<svg class="pw" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path class="body" d="M12 3 19 20 12 16.5 5 20Z" stroke="#3A3E48" stroke-width="1.6" stroke-linejoin="round"/><path d="M12 3V16.5" stroke="#3A3E48" stroke-width="1.2" opacity=".5"/></svg>';

  new ResizeObserver(() => { const r = planesEl.getBoundingClientRect(); mapBox = { w: r.width || 1, h: r.height || 1 }; }).observe(planesEl);

  function showTip(p) {
    hovered = p; p.el.classList.add('on');
    $('#tipCs').textContent = p.cs;
    $('#tipDs').textContent = [p.desc, p.reg].filter(Boolean).join(' · ');
    $('#tipNm').textContent = fmt(p.alt) + ' m · ' + fmt(p.spd) + ' km/h · ' + Math.round(p.hdg) + '°';
    const rt = $('#tipRt'); rt.hidden = true; rt.textContent = '';
    tip.hidden = false;
    loadRoute(p.cs).then((r) => {
      if (!r || hovered !== p) return;
      const part = (a) => [a.iata || a.icao, a.city].filter(Boolean).join(' ');
      rt.textContent = part(r.from) + ' → ' + part(r.to);
      rt.hidden = false;
    });
  }
  // Trasa letu (odkiaľ → kam) sa dotiahne až po kliknutí na lietadlo a zapamätá si.
  const routes = new Map();
  function loadRoute(cs) {
    if (!/^[A-Z]{3}[0-9][A-Z0-9]{0,4}$/.test(cs)) return Promise.resolve(null); // bez čísla letu (súkromné, vojenské) trasa nie je
    if (!routes.has(cs)) {
      routes.set(cs, fetch('/api/route?cs=' + encodeURIComponent(cs))
        .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
        .then((d) => (d && d.route && d.route.from && d.route.to ? d.route : null))
        .catch(() => { routes.delete(cs); return null; }));
    }
    return routes.get(cs);
  }
  function hideTip() { if (hovered) hovered.el.classList.remove('on'); hovered = null; tip.hidden = true; }

  function setPlanes(list, t, isLive) {
    const now = Date.now() / 1000, seen = new Set();
    list.forEach((f, i) => {
      seen.add(f.id);
      let p = planes.get(f.id);
      if (!p) {
        const el = document.createElement('span');
        el.className = 'pl';
        el.innerHTML = `<span><span class="trail"></span>${PLANE_SVG}</span>`;
        el.querySelector('.pw').style.animationDelay = (-(i % 13) * 0.2).toFixed(1) + 's';
        planesEl.appendChild(el);
        p = { el, ox: 0, oy: 0 };
        el.addEventListener('mouseenter', () => showTip(p));
        el.addEventListener('mouseleave', hideTip);
        el.addEventListener('click', () => (hovered === p ? hideTip() : showTip(p)));
        planes.set(f.id, p);
      } else {
        // plynulé dorovnanie: zachovať, kde lietadlo práve je, a rozdiel nechať doznieť
        const cx = p.x + p.vx * (now - p.t0) + p.ox, cy = p.y + p.vy * (now - p.t0) + p.oy;
        const nx = f.x + f.vx * (now - t), ny = f.y + f.vy * (now - t);
        p.ox = cx - nx; p.oy = cy - ny;
      }
      Object.assign(p, f, { t0: t });
      const inner = p.el.firstChild;
      inner.style.transform = `rotate(${f.hdg}deg)`;
      inner.firstChild.style.height = Math.round(Math.min(18, f.spd / 55)) + 'px';
    });
    planes.forEach((p, id) => { if (!seen.has(id)) { if (hovered === p) hideTip(); p.el.remove(); planes.delete(id); } });
    live = isLive;
    updateFline();
  }

  function updateFline() {
    const n = planes.size;
    $('#fdot').classList.toggle('off', !live);
    if (!feed) { $('#fline').textContent = L.fLoad; return; }
    $('#fline').textContent = live ? L.fLive(n) : L.fOld(n, hm(new Date(feed.t * 1000)));
  }
  renders.push(updateFline);

  let last = performance.now();
  function frame(ts) {
    const dt = Math.min(0.1, (ts - last) / 1000); last = ts;
    const now = Date.now() / 1000, k = Math.exp(-dt * 1.2);
    if (mapVisible) planes.forEach((p) => {
      p.ox *= k; p.oy *= k;
      let x = p.x + p.vx * (now - p.t0) + p.ox, y = p.y + p.vy * (now - p.t0) + p.oy;
      if (!live && feed) {
        // starý záznam: lietadlá prelietajú stále dookola, aby mapa nikdy neostala prázdna
        const span = feed.span || 2400, e = ((now - p.t0) % span + span) % span;
        x = p.x + p.vx * e; y = p.y + p.vy * e;
      }
      const off = x < -3 || x > 103 || y < -3 || y > 103;
      p.el.style.visibility = off ? 'hidden' : '';
      if (!off) p.el.style.transform = `translate3d(${(x / 100 * mapBox.w).toFixed(1)}px,${(y / 100 * mapBox.h).toFixed(1)}px,0)`;
    });
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  async function loadFlights() {
    if (document.hidden || !mapVisible) return;
    try {
      const r = await fetch('/api/flights', { cache: 'no-store' });
      if (!r.ok) throw new Error(r.status);
      const d = await r.json();
      if (!Array.isArray(d.planes)) throw new Error('bad');
      feed = d; setPlanes(d.planes, d.t, true);
    } catch (e) {
      if (!feed || !live) await loadSnapshot();
    }
  }
  async function loadSnapshot() {
    if (feed) return;
    try {
      const d = await (await fetch('/data/flights-snapshot.json')).json();
      feed = d; setPlanes(d.planes, d.t, false);
    } catch (e) { /* bez lietadiel — mapa ostane statická */ }
  }
  new IntersectionObserver((es) => { mapVisible = es[0].isIntersecting; if (mapVisible) loadFlights(); }).observe(mapEl);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) loadFlights(); });
  setInterval(loadFlights, 10000);

  /* ================= motýľ → životopis ================= */
  // Klik stiahne PDF (atribút download) a zároveň ho otvorí v novej karte.
  $('#bfly').addEventListener('click', () => { try { window.open(cvUrl(), '_blank', 'noopener'); } catch (e) { /* stiahnutie aj tak prebehne */ } });

  /* ================= stack marquee ================= */
  const track = $('#track'), stackEl = $('#stack');
  let mx = 0, mv = 0.55, mTarget = reduced ? 0 : 0.55;
  stackEl.addEventListener('mouseenter', () => { mTarget = 0; });
  stackEl.addEventListener('mouseleave', () => { mTarget = reduced ? 0 : 0.55; });
  (function marquee() {
    mv += (mTarget - mv) * 0.035; mx -= mv;
    const half = track.scrollWidth / 2;
    if (half && -mx >= half) mx += half;
    track.style.transform = `translate3d(${mx}px,0,0)`;
    requestAnimationFrame(marquee);
  })();

  /* ================= náhľady Pyro & Vantra =================
     Kurzor sa najprv preklikne cez úvodné obrazovky (výber pizzerie / profil Admin + PIN 1111),
     potom sa celý web posunie. Na desktope pri hoveri okna, na dotykových zariadeniach keď je okno vidno.
     Pozície sú v % obrázku 1440×900, z ktorého sú screenshoty. */
  const FLOWS = {
    pyro: [['move', 32.4, 78.2], ['click'], ['hide', 1], ['scroll']],
    vantra: [['move', 71.9, 42.1], ['click'], ['hide', 1], ['wait', 300], ['move', 70.35, 50.1],
      ['click'], ['dot', 0], ['click'], ['dot', 1], ['click'], ['dot', 2], ['click'], ['dot', 3], ['wait', 350], ['hide', 2], ['scroll']],
  };
  $$('.flow').forEach((f) => {
    const steps = FLOWS[f.dataset.flow];
    if (!steps) return;
    const cur = $('.cur', f), dots = $$('.pdots i', f), sts = $$('.st', f);
    let run = 0;
    const sleep = (ms, id) => new Promise((ok, no) => setTimeout(() => (id === run ? ok() : no()), ms));
    const reset = () => {
      run++;
      f.classList.add('rst');
      f.classList.remove('on', 'scroll');
      sts.forEach((s) => s.classList.remove('gone'));
      dots.forEach((d) => d.classList.remove('f'));
      cur.style.left = cur.style.top = '';
      void f.offsetWidth;
      f.classList.remove('rst');
    };
    const tap = () => {
      const r = document.createElement('span');
      r.className = 'rip';
      r.style.left = cur.style.left; r.style.top = cur.style.top;
      f.appendChild(r);
      r.addEventListener('animationend', () => r.remove());
    };
    const play = async () => {
      reset();
      const id = run;
      f.classList.add('on');
      try {
        await sleep(300, id);
        for (const [k, a, b] of steps) {
          if (k === 'move') { cur.style.left = a + '%'; cur.style.top = b + '%'; await sleep(950, id); }
          else if (k === 'click') { cur.classList.add('press'); tap(); await sleep(130, id); cur.classList.remove('press'); await sleep(170, id); }
          else if (k === 'dot') { dots[a].classList.add('f'); await sleep(110, id); }
          else if (k === 'hide') { $(`.st[data-st="${a}"]`, f).classList.add('gone'); await sleep(500, id); }
          else if (k === 'wait') await sleep(a, id);
          else if (k === 'scroll') { f.classList.remove('on'); f.classList.add('scroll'); }
        }
      } catch { /* prerušené — myš odišla */ }
    };
    if (matchMedia('(hover: hover)').matches) {
      const proj = f.closest('.proj');
      proj.addEventListener('mouseenter', play);
      proj.addEventListener('mouseleave', reset);
    } else {
      new IntersectionObserver(([e]) => (e.isIntersecting ? play() : reset()), { threshold: 0.6 }).observe(f);
    }
  });

  /* ================= modaly ================= */
  let lastFocus = null;
  function openModal(m) { lastFocus = document.activeElement; m.hidden = false; document.body.style.overflow = 'hidden'; const f = m.querySelector('[data-close]'); if (f) f.focus(); }
  function closeModal(m) { m.hidden = true; document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); }
  $$('.modal').forEach((m) => {
    m.addEventListener('click', (e) => { if (e.target === m || e.target.closest('[data-close]')) closeModal(m); });
  });
  document.addEventListener('keydown', (e) => {
    const open = $$('.modal').find((m) => !m.hidden);
    if (!open) return;
    if (e.key === 'Escape') closeModal(open);
    if (open.id === 'gal' && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) galGo(e.key === 'ArrowLeft' ? -1 : 1);
  });

  /* ---- životopis ---- */
  const cv = $('#cv');
  $$('[data-open-cv]').forEach((b) => b.addEventListener('click', () => openModal(cv)));
  // E-mail sa nekliká cez mailto: (otváral by systémový dialóg na výber aplikácie), ale kopíruje sa do schránky.
  let ctT;
  $$('[data-copy-mail]').forEach((b) => b.addEventListener('click', async () => {
    const addr = b.dataset.copyMail;
    try { await navigator.clipboard.writeText(addr); }
    catch (e) {
      const ta = document.createElement('textarea'); ta.value = addr; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (_) {} ta.remove();
    }
    const t = $('#copyToast'); t.textContent = T[lang].copied + ' · ' + addr; t.hidden = false;
    clearTimeout(ctT); ctT = setTimeout(() => { t.hidden = true; }, 2200);
  }));

  renders.push(() => {
    $('#cvHob').innerHTML = L.cvHobList.map((h) => `<span>${esc(h)}</span>`).join('');
    $('#cvCerts').innerHTML = CERTS.map(([t, by, d, url]) => {
      const inner = `<b>${esc(t)}</b><span class="mono">${esc(by)} · ${esc(d[lang])}</span>`;
      return url ? `<a href="${url}" target="_blank" rel="noopener">${inner}<span class="ok mono">✓ ${lang === 'sk' ? 'overiť' : 'verify'} ↗</span></a>` : `<div>${inner}</div>`;
    }).join('');
    $('#cvServices').innerHTML = L.services.map(([h, p]) => `<p><b>${esc(h)}</b> — ${esc(p)}</p>`).join('');
    $('#cvSkills').innerHTML = L.skillH.map((h, i) => `<p><b>${esc(h)}:</b> <span class="mono">${esc(SKILLS[i])}</span></p>`).join('');
    $('#cvProjects').innerHTML = L.cvProj.map(([t, r, s]) => `<div><p class="t">${esc(t)} <span class="mono">· ${esc(r)} · 2026</span></p><p class="s">${esc(s)}</p></div>`).join('');
  });

  /* ---- galéria GridServis ---- */
  const gal = $('#gal');
  let gi = 0;
  function galShow() { $('#galImg').src = '/img/gridservis/' + GAL[gi] + '.webp'; $('#galImg').alt = L.gal[gi]; $('#galCap').textContent = L.gal[gi]; }
  function galGo(d) { gi = (gi + d + GAL.length) % GAL.length; galShow(); }
  $$('[data-open-gal]').forEach((b) => b.addEventListener('click', () => { gi = 0; galShow(); openModal(gal); }));
  $$('[data-gal]').forEach((b) => b.addEventListener('click', () => galGo(+b.dataset.gal)));
  renders.push(() => { if (!gal.hidden) galShow(); });

  /* ================= klikačka =================
     Počítadlo je spoločné pre všetkých: kliky sa zbierajú a po dávkach posielajú na /api/clicks.
     Bez databázy (napr. lokálne) hra beží ďalej len v tomto prehliadači. */
  const TH = [0, 100, 250, 500, 1000, 2000, 3500, 5000, 7500, 10000, 15000, 25000, 40000, 60000, 100000, 150000, 250000, 400000, 500000, 750000, 1000000];
  const COLORS = ['#C6F432', '#FFFFFF', '#FF4D1F', '#8FA0FF'];
  const gBtn = $('#gBtn'), gSec = $('#hra');
  let server = 0, pending = 0, inflight = 0, online = true, shown = -1, combo = 0, lastHit = 0, lastTap = 0;
  const localTotal = () => { try { return +localStorage.getItem('ms-clicks-v2') || 0; } catch (e) { return 0; } };
  const total = () => (online ? server + inflight + pending : localTotal());
  const levelOf = (n) => { let lv = 0; while (lv < TH.length - 2 && n >= TH[lv + 1]) lv++; return lv; };

  function renderGame() {
    const n = total(), lv = levelOf(n), lo = TH[lv], hi = TH[lv + 1];
    $('#gTotal').textContent = fmt(n);
    $('#gLvNum').textContent = lv + 1;
    $('#gLvName').textContent = L.levels[lv];
    $('#gNext').textContent = fmt(Math.max(0, hi - n)) + ' ' + L.gToNext;
    $('#gFill').style.width = Math.max(0, Math.min(100, ((n - lo) / (hi - lo)) * 100)) + '%';
    if (shown >= 0 && n > shown) {
      const crossed = TH.findIndex((t, i) => i > 0 && i < L.levels.length && shown < t && n >= t);
      if (crossed > 0) celebrate(L.newLevel + L.levels[crossed]);
    }
    shown = n;
  }
  renders.push(() => { shown = -1; renderGame(); });

  function particle(cls, x, y, extra) {
    const s = document.createElement('span');
    s.className = 'prt ' + cls;
    s.style.left = x; s.style.top = y;
    Object.assign(s.style, extra);
    gBtn.appendChild(s);
    setTimeout(() => s.remove(), 950);
    return s;
  }
  let toastT, shakeT;
  function celebrate(text) {
    pokeStars(1, true);
    const t = $('#gToast'); t.textContent = text; t.hidden = false;
    t.classList.remove('pop'); void t.offsetWidth; t.classList.add('pop');
    clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; }, 2400);
    gSec.classList.remove('shake'); void gSec.offsetWidth; gSec.classList.add('shake');
    clearTimeout(shakeT); shakeT = setTimeout(() => gSec.classList.remove('shake'), 460);
    for (let k = 0; k < 28; k++) {
      const a = Math.random() * Math.PI * 2, d = 120 + Math.random() * 160, sz = 8 + Math.random() * 8;
      particle('sp', '50%', '50%', { width: sz + 'px', height: sz + 'px', background: COLORS[k % 4], '--dx': Math.cos(a) * d + 'px', '--dy': Math.sin(a) * d + 'px' });
    }
  }

  gBtn.addEventListener('pointerdown', (e) => { lastTap = Date.now(); hit(e); });
  gBtn.addEventListener('click', (e) => { if (Date.now() - lastTap > 400) hit(e); }); // klávesnica (Enter/medzerník)
  function hit(e) {
    const now = Date.now();
    if (now - lastHit < 110) return; // tlačidlo sa nedá „zasypať“ — max. ~9 klikov za sekundu
    combo = now - lastHit < 450 ? combo + 1 : 1;
    lastHit = now;
    const r = gBtn.getBoundingClientRect();
    const x = e && e.clientX ? e.clientX - r.left : r.width / 2, y = e && e.clientY ? e.clientY - r.top : r.height / 2;
    if (online) pending++;
    try { localStorage.setItem('ms-clicks-v2', String(localTotal() + 1)); } catch (err) {}
    particle('fl', x + 'px', y + 'px', {}).textContent = '+1';
    {
      const n = combo >= 10 ? 9 : 6;
      for (let k = 0; k < n; k++) {
        const a = (Math.PI * 2 * k) / n + Math.random() * 0.5, d = 50 + Math.random() * 60, sz = 6 + Math.random() * 6;
        particle('sp', x + 'px', y + 'px', { width: sz + 'px', height: sz + 'px', background: COLORS[k % 4], '--dx': Math.cos(a) * d + 'px', '--dy': Math.sin(a) * d + 'px' });
      }
    }
    gBtn.classList.add('press'); setTimeout(() => gBtn.classList.remove('press'), 90);
    const st = $('#gStreak');
    if (combo >= 10) { st.textContent = L.streak + combo; if (st.hidden) { st.hidden = false; } } else st.hidden = true;
    pokeStars(0.22);
    tickTotal();
    renderGame();
    scheduleFlush();
  }
  setInterval(() => { if (combo && Date.now() - lastHit > 900) { combo = 0; $('#gStreak').hidden = true; } }, 200);

  let flushT = null;
  function scheduleFlush() { if (!flushT) flushT = setTimeout(flush, 1200); }
  async function flush() {
    flushT = null;
    if (!online || !pending || inflight) { if (pending && online) scheduleFlush(); return; }
    inflight = pending; pending = 0;
    try {
      const r = await fetch('/api/clicks', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ n: inflight }), keepalive: true });
      if (!r.ok) throw new Error(r.status);
      const d = await r.json();
      server = Math.max(server + inflight, +d.total || 0);
    } catch (e) {
      pending += inflight; // skúsime znova pri ďalšej dávke
    }
    inflight = 0;
    renderGame();
    if (pending) scheduleFlush();
  }
  async function pull() {
    if (document.hidden) return;
    try {
      const r = await fetch('/api/clicks', { cache: 'no-store' });
      if (!r.ok) throw new Error(r.status);
      const d = await r.json();
      server = Math.max(server, +d.total || 0);
      online = true;
    } catch (e) {
      if (shown < 0) online = false; // API nie je — hra pobeží len lokálne
    }
    renderGame();
  }
  let gameVisible = false;
  new IntersectionObserver((es) => { gameVisible = es[0].isIntersecting; if (gameVisible) pull(); }).observe(gSec);
  setInterval(() => { if (gameVisible) pull(); }, 15000);
  addEventListener('pagehide', () => {
    if (online && pending && navigator.sendBeacon) navigator.sendBeacon('/api/clicks', new Blob([JSON.stringify({ n: pending })], { type: 'application/json' }));
  });

  /* ---- hviezdy v pozadí hry: málo, nenápadné, jemne blikajú a pomaly plávajú; klik ich na chvíľu rozsvieti ---- */
  const sCv = $('#gStars'), sCtx = sCv.getContext('2d');
  let stars = [], sW = 0, sH = 0, starBoost = 0, shoot = null, nextShoot = 0, starsOn = false, sLast = 0, sRaf = 0;
  function seedStars() {
    const r = gSec.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
    sW = r.width; sH = r.height;
    sCv.width = Math.round(sW * dpr); sCv.height = Math.round(sH * dpr);
    sCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(70, Math.max(26, (sW * sH) / 26000)));
    stars = Array.from({ length: n }, () => {
      const q = Math.random();
      return { x: Math.random() * sW, y: Math.random() * sH, z: 0.3 + Math.random() * 0.7, r: 0.4 + Math.random() * 1.1,
        ph: Math.random() * 6.28, sp: 0.25 + Math.random() * 0.7, c: q < 0.1 ? '198,244,50' : q < 0.32 ? '143,160,255' : '255,255,255' };
    });
    drawStars(0, true);
  }
  function drawStars(dt, still) {
    sCtx.clearRect(0, 0, sW, sH);
    const t = performance.now() / 1000;
    for (const s of stars) {
      if (!still) { s.x -= s.z * 5 * dt; s.y -= s.z * 1.6 * dt; if (s.x < -2) s.x = sW + 2; if (s.y < -2) s.y = sH + 2; }
      const tw = still ? 0.8 : 0.55 + 0.45 * Math.sin(t * s.sp * 2 + s.ph);
      const a = Math.min(1, (0.22 + 0.42 * s.z) * tw * (1 + starBoost * 1.3));
      sCtx.fillStyle = `rgba(${s.c},${a.toFixed(3)})`;
      sCtx.beginPath(); sCtx.arc(s.x, s.y, s.r * (1 + starBoost * 0.25), 0, 6.283); sCtx.fill();
    }
    if (shoot) {
      shoot.life -= dt;
      if (shoot.life <= 0) shoot = null;
      else {
        shoot.x += shoot.vx * dt; shoot.y += shoot.vy * dt;
        const k = Math.max(0, shoot.life / shoot.max), g = sCtx.createLinearGradient(shoot.x, shoot.y, shoot.x - shoot.vx * 0.16, shoot.y - shoot.vy * 0.16);
        g.addColorStop(0, `rgba(255,255,255,${(0.75 * k).toFixed(3)})`); g.addColorStop(1, 'rgba(255,255,255,0)');
        sCtx.strokeStyle = g; sCtx.lineWidth = 1.4; sCtx.beginPath();
        sCtx.moveTo(shoot.x, shoot.y); sCtx.lineTo(shoot.x - shoot.vx * 0.16, shoot.y - shoot.vy * 0.16); sCtx.stroke();
      }
    }
  }
  function launchShoot() {
    shoot = { x: sW * (0.45 + Math.random() * 0.5), y: sH * (0.05 + Math.random() * 0.3), vx: -(340 + Math.random() * 120), vy: 150 + Math.random() * 70, life: 0.9, max: 0.9 };
  }
  function starLoop(ts) {
    sRaf = 0;
    if (!starsOn || document.hidden) return;
    const dt = Math.min(0.1, (ts - sLast) / 1000); sLast = ts;
    starBoost = Math.max(0, starBoost - dt * 1.6);
    nextShoot -= dt;
    if (nextShoot <= 0) { if (!shoot) launchShoot(); nextShoot = 13 + Math.random() * 10; }
    drawStars(dt, false);
    sRaf = requestAnimationFrame(starLoop);
  }
  function startStars() { if (!sRaf && starsOn) { sLast = performance.now(); sRaf = requestAnimationFrame(starLoop); } }
  function pokeStars(amount, big) { starBoost = Math.min(1, starBoost + amount); if (big && !shoot) launchShoot(); }
  function tickTotal() {
    const el = $('#gTotal'); el.classList.remove('tick'); void el.offsetWidth; el.classList.add('tick');
  }
  new ResizeObserver(seedStars).observe(gSec);
  new IntersectionObserver((es) => { starsOn = es[0].isIntersecting; startStars(); }).observe(gSec);
  document.addEventListener('visibilitychange', startStars);

  /* ================= kontakt ================= */
  const form = $('#form'), fName = $('#fName'), fEmail = $('#fEmail'), send = $('#fSend'), err = $('#fErr');
  const pick = { what: '', budget: '', when: '' };
  let flying = false;
  function chips(box, key) {
    $(box).innerHTML = L[key].map((label, i) =>
      `<button type="button" class="chip" data-k="${key}" data-i="${i}" aria-pressed="${pick[key] === String(i)}">${esc(label)}</button>`).join('');
  }
  renders.push(() => {
    chips('#cWhat', 'what'); chips('#cBudget', 'budget'); chips('#cWhen', 'when');
    $('#steps').innerHTML = L.steps.map((s) => `<li>${esc(s)}</li>`).join('');
    updateForm();
  });
  form.addEventListener('click', (e) => {
    const c = e.target.closest('.chip'); if (!c) return;
    pick[c.dataset.k] = c.dataset.i;
    $$(`.chip[data-k="${c.dataset.k}"]`).forEach((b) => b.setAttribute('aria-pressed', String(b === c)));
    updateForm();
  });
  const emailOk = () => /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(fEmail.value.trim());
  function filled() { return [fName.value.trim(), pick.what, pick.budget, pick.when, emailOk()].filter(Boolean).length; }
  function updateForm() {
    const n = filled(), ready = n === 5 && !flying;
    $('#pDone').style.width = (n / 5 * 100) + '%';
    $('#pPlane').style.left = (n / 5 * 100) + '%';
    $('#pCnt').textContent = n + '/5 ' + L.prog;
    send.classList.toggle('off', !ready);
    send.setAttribute('aria-disabled', String(!ready));
  }
  fName.addEventListener('input', updateForm);
  fEmail.addEventListener('input', updateForm);
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (filled() !== 5 || flying) { if (fName.value.trim() && !emailOk()) { err.textContent = L.errEmail; err.hidden = false; } return; }
    err.hidden = true; flying = true; updateForm();
    const plane = $('#pPlane'); plane.classList.add('away');
    const started = Date.now();
    let res = 'generic';
    try {
      const r = await fetch('/api/contact', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: fName.value.trim(), email: fEmail.value.trim(), what: +pick.what, budget: +pick.budget, when: +pick.when, lang, company: $('#fHp').value }),
      });
      const d = await r.json().catch(() => ({}));
      res = r.ok ? 'ok' : d.error || 'generic';
    } catch (e2) { res = 'generic'; }
    await new Promise((ok) => setTimeout(ok, Math.max(0, 1000 - (Date.now() - started))));
    flying = false; plane.classList.remove('away');
    if (res === 'ok') {
      $('#thanksText').textContent = L.thanks(fName.value.trim());
      form.hidden = true; $('#thanks').hidden = false;
    } else {
      err.textContent = res === 'rate' ? L.errRate : res === 'email' ? L.errEmail : L.errGeneric;
      err.hidden = false;
    }
    updateForm();
  });
  $('#again').addEventListener('click', () => {
    fName.value = ''; fEmail.value = ''; pick.what = pick.budget = pick.when = '';
    $$('.chip').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    $('#thanks').hidden = true; form.hidden = false; updateForm();
  });

  /* ================= štart ================= */
  applyLang();
  pull();
})();
