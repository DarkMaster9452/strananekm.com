// Z public/index.html (slovenčina) a anglických textov v public/js/site.js vyrobí public/en.html,
// takže /en je skutočná anglická stránka s vlastným titulkom, popisom a canonical — vyhľadávače
// ju neberú ako duplikát slovenskej. Spúšťa sa na konci `npm run stamp`, nikdy ručne neupravuj en.html.
import { readFileSync, writeFileSync } from 'node:fs';
import vm from 'node:vm';

const root = new URL('../public/', import.meta.url);
const js = readFileSync(new URL('js/site.js', root), 'utf8');
const start = js.indexOf('const T = {');
const end = js.indexOf('\n  };', start) + 5;
const T = vm.runInNewContext(js.slice(start, end) + '\nT');
const en = T.en;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
let html = readFileSync(new URL('index.html', root), 'utf8');
const missing = new Set();

// 1) texty: <tag data-t="kľúč">…</tag> → anglický text (hľadáme zhodnú zatváraciu značku)
const OPEN = /<([a-z][a-z0-9]*)\b[^>]*?\sdata-t="([^"]+)"[^>]*>/g;
const matches = [...html.matchAll(OPEN)];
for (const m of matches.reverse()) {
  const [open, tag, key] = m;
  const v = en[key];
  if (typeof v !== 'string') { missing.add(key); continue; }
  const from = m.index + open.length;
  const re = new RegExp(`<(/?)${tag}\\b[^>]*>`, 'g');
  re.lastIndex = from;
  let depth = 1, close = -1, t;
  while ((t = re.exec(html))) {
    depth += t[1] ? -1 : 1;
    if (!depth) { close = t.index; break; }
  }
  if (close < 0) throw new Error(`Chýba zatváracia značka pre data-t="${key}"`);
  html = html.slice(0, from) + esc(v) + html.slice(close);
}

// 2) atribúty: data-t-aria → aria-label, data-t-ph → placeholder
const setAttr = (attr, dataAttr) => {
  html = html.replace(new RegExp(`<[a-z][a-z0-9]*\\b[^>]*?\\s${dataAttr}="([^"]+)"[^>]*>`, 'g'), (tag, key) => {
    const v = en[key];
    if (!v) { missing.add(key); return tag; }
    const has = new RegExp(`\\s${attr}="[^"]*"`);
    return has.test(tag) ? tag.replace(has, ` ${attr}="${esc(v)}"`) : tag.replace(/^<([a-z0-9]+)/i, `<$1 ${attr}="${esc(v)}"`);
  });
};
setAttr('aria-label', 'data-t-aria');
setAttr('placeholder', 'data-t-ph');

// 3) hlavička: jazyk, titulok, popis, canonical, Open Graph, Twitter
const DESC = 'I am Martin, an 18-year-old frontend & full-stack developer from Žilina, Slovakia. I design and build websites, e-shops and custom systems, from the first wireframe to deployment.';
const SHORT = 'Frontend & full-stack developer. Websites, e-shops and custom systems.';
const ALT = 'Martin Straňanek — websites that work and look good. Frontend & full-stack developer from Žilina, Slovakia.';
const meta = (re, to) => { if (!re.test(html)) throw new Error('Chýba v index.html: ' + re); html = html.replace(re, to); };
meta(/<html lang="sk">/, '<html lang="en">');
meta(/<title>.*?<\/title>/, `<title>${esc(en.title)}</title>`);
meta(/(<meta name="description" content=")[^"]*(")/, `$1${esc(DESC)}$2`);
meta(/(<link rel="canonical" href=")[^"]*(")/, '$1https://www.strananekm.com/en$2');
meta(/(<meta property="og:locale" content=")[^"]*(")/, '$1en_US$2');
meta(/(<meta property="og:title" content=")[^"]*(")/, '$1Martin Straňanek — portfolio$2');
meta(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(SHORT)}$2`);
meta(/(<meta property="og:url" content=")[^"]*(")/, '$1https://www.strananekm.com/en$2');
meta(/(<meta property="og:image:alt" content=")[^"]*(")/, `$1${esc(ALT)}$2`);
meta(/(<meta name="twitter:title" content=")[^"]*(")/, '$1Martin Straňanek — portfolio$2');
meta(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${esc(SHORT)}$2`);
meta(/("@type":"Person"[^]*?"description":")[^"]*(")/, `$1Frontend & full-stack developer from Žilina, Slovakia. Designs and builds websites, e-shops and custom systems.$2`);
// zvyšné pevné texty, ktoré nemajú kľúč v slovníku (alt, aria-label, názov levelu)
const fixed = [
  ['aria-label="Hlavná navigácia"', 'aria-label="Main navigation"'],
  ['aria-label="Predchádzajúca"', 'aria-label="Previous"'],
  ['aria-label="Ďalšia"', 'aria-label="Next"'],
  [' — náhľad webu"', ' — website preview"'],
  ['<b id="gLvName">Rozcvička</b>', `<b id="gLvName">${esc(en.levels[0])}</b>`],
];
for (const [a, b] of fixed) { if (!html.includes(a)) throw new Error('Chýba v index.html: ' + a); html = html.replaceAll(a, b); }
// životopis v angličtine
html = html.replaceAll('Martin-Stranianek-zivotopis.pdf', 'Martin-Stranianek-resume.pdf');

writeFileSync(new URL('en.html', root), html);
console.log('built: public/en.html' + (missing.size ? ' (bez prekladu: ' + [...missing].join(', ') + ')' : ''));
