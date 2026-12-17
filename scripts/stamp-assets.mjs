// Pripíše k odkazom na CSS, JS, obrázky a PDF verziu podľa obsahu súboru (?v=hash).
// Prehliadač tak po zmene súboru dostane novú adresu a nepoužije starú kópiu z cache.
// Spusti po každej zmene v public/:  npm run stamp
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const root = new URL('../public/', import.meta.url);
const hash = (p) => createHash('sha1').update(readFileSync(new URL(p.slice(1), root))).digest('hex').slice(0, 8);
const ASSET = /(["'(])(\/(?:css|js|img|cv)\/[^"'()?#\s]+\.(?:css|js|webp|png|svg|pdf))(?:\?v=[0-9a-f]+)?/g;

// 1) index.html — všetky odkazy na lokálne súbory
const htmlUrl = new URL('index.html', root);
let html = readFileSync(htmlUrl, 'utf8');
html = html.replace(ASSET, (_, q, p) => `${q}${p}?v=${hash(p)}`);

// 2) site.js — verzie PDF životopisov (cesta sa skladá v kóde)
const jsUrl = new URL('js/site.js', root);
let js = readFileSync(jsUrl, 'utf8');
const cvV = createHash('sha1')
  .update(readFileSync(new URL('cv/Martin-Stranianek-zivotopis.pdf', root)))
  .update(readFileSync(new URL('cv/Martin-Stranianek-resume.pdf', root)))
  .digest('hex').slice(0, 8);
js = js.replace(/const CV_V = '[0-9a-f]*';/, `const CV_V = '${cvV}';`);
writeFileSync(jsUrl, js);

// site.js sa zmenil až teraz, takže jeho hash v HTML prepočítame na konci
html = html.replace(/(\/js\/site\.js)\?v=[0-9a-f]+/, (_, p) => `${p}?v=${hash(p)}`);
writeFileSync(htmlUrl, html);
console.log('stamped: html refs + CV_V', cvV);
