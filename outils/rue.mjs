/* Dessine la rue de la tournée (assets/images/rue.svg) : façades de briques, fenêtres, toits, trottoir, agence au départ,
   véhicule à l'arrivée. Dessin fixe, affiché en image ; les quatre portes qui s'ouvrent sont dans la page (SVG en ligne,
   même viewBox). Usage : node outils/rue.mjs */
import { writeFileSync } from 'node:fs';

export const L = 5600, H = 1000, SOL = 860;
export const PORTES = [1250, 2250, 3250, 4250];
const PORTE_L = 96, PORTE_H = 204;

let graine = 7;
const alea = () => ((graine = (graine * 16807) % 2147483647) / 2147483647);
const choix = (t) => t[Math.floor(alea() * t.length)];
const BRIQUES = ['#9e3b26', '#a8452d', '#8f3a27', '#b04e33', '#97412b'];
const PORTES_COUL = ['#26282b', '#2f4b3f', '#344a66', '#5a3b2e', '#26282b'];
const r = (n) => Math.round(n * 10) / 10;

const maisons = [];
/* Agence de départ : 120 → 640. Maisons de 660 à 4860, les portes de la tournée au centre de leur maison. */
let x = 660;
const speciales = PORTES.map((d) => ({ x: d - 150, w: 300 }));
while (x < 4860) {
  const sp = speciales.find((s) => Math.abs(s.x - x) < 1 || (x > s.x - 240 && x < s.x));
  if (sp && Math.abs(sp.x - x) < 1) {
    maisons.push({ x, w: sp.w, h: 560 + Math.round(alea() * 50), coul: choix(BRIQUES), speciale: true });
    x += sp.w; continue;
  }
  const prochaine = speciales.find((s) => s.x >= x);
  let w = 230 + Math.round(alea() * 70);
  if (prochaine && x + w > prochaine.x) w = prochaine.x - x;
  if (w < 150) { if (maisons.length) maisons[maisons.length - 1].w += w; x += w; continue; }
  maisons.push({ x, w, h: 520 + Math.round(alea() * 110), coul: choix(BRIQUES), speciale: false });
  x += w;
}

const parts = [];
parts.push(`<defs>
<pattern id="br" width="44" height="22" patternUnits="userSpaceOnUse"><path d="M0 21.5H44M22 0V11M0 11H44M44 11V22M0 11V22" stroke="#000" stroke-opacity=".13" stroke-width="2" fill="none"/></pattern>
<linearGradient id="vitre" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe8eb"/><stop offset="1" stop-color="#b9c8ce"/></linearGradient>
</defs>`);

function fenetre(fx, fy, fw, fh) {
  return `<rect x="${r(fx - 6)}" y="${r(fy - 6)}" width="${r(fw + 12)}" height="${r(fh + 12)}" fill="#e9e2d6"/><rect x="${r(fx)}" y="${r(fy)}" width="${r(fw)}" height="${r(fh)}" fill="url(#vitre)"/><path d="M${r(fx + fw / 2)} ${r(fy)}V${r(fy + fh)}M${r(fx)} ${r(fy + fh * .42)}H${r(fx + fw)}" stroke="#e9e2d6" stroke-width="5"/><rect x="${r(fx - 10)}" y="${r(fy + fh + 4)}" width="${r(fw + 20)}" height="9" fill="#d8cfc1"/>`;
}

for (const m of maisons) {
  const haut = SOL - m.h;
  /* Toit d'ardoise, cheminée, corniche. */
  parts.push(`<path d="M${m.x - 4} ${haut} L${m.x + 26} ${haut - 74} H${m.x + m.w - 26} L${m.x + m.w + 4} ${haut} Z" fill="#3a3f45"/>`);
  if (alea() > .35) { const cx = m.x + 40 + alea() * (m.w - 110); parts.push(`<rect x="${r(cx)}" y="${haut - 118}" width="34" height="70" fill="${m.coul}"/><rect x="${r(cx - 4)}" y="${haut - 124}" width="42" height="10" fill="#d8cfc1"/>`); }
  parts.push(`<rect x="${m.x}" y="${haut}" width="${m.w}" height="${m.h}" fill="${m.coul}"/><rect x="${m.x}" y="${haut}" width="${m.w}" height="${m.h}" fill="url(#br)"/>`);
  parts.push(`<rect x="${m.x}" y="${haut}" width="${m.w}" height="14" fill="#d8cfc1"/><rect x="${m.x}" y="${SOL - 260}" width="${m.w}" height="10" fill="#d8cfc1" fill-opacity=".7"/>`);
  parts.push(`<path d="M${m.x} ${haut}V${SOL}" stroke="#000" stroke-opacity=".18" stroke-width="3"/>`);
  /* Étage : deux fenêtres. */
  const fw = Math.min(70, m.w * .24), fh = 110;
  const etage = haut + 70;
  parts.push(fenetre(m.x + m.w * .26 - fw / 2, etage, fw, fh), fenetre(m.x + m.w * .74 - fw / 2, etage, fw, fh));
  if (m.h > 600) parts.push(fenetre(m.x + m.w / 2 - fw / 2, etage - 0, 0, 0).replace(/.*/, ''));
  /* Rez-de-chaussée : porte et fenêtre. */
  const dx = m.speciale ? m.x + m.w / 2 - PORTE_L / 2 : (alea() > .5 ? m.x + 30 : m.x + m.w - 30 - PORTE_L);
  const wx = dx < m.x + m.w / 2 ? m.x + m.w - 30 - 96 : m.x + 30;
  if (!m.speciale) parts.push(fenetre(wx, SOL - 220, 96, 120));
  else { parts.push(fenetre(m.x + 18, SOL - 220, 54, 120), fenetre(m.x + m.w - 72, SOL - 220, 54, 120)); }
  /* Encadrement de porte, imposte, marche. */
  parts.push(`<rect x="${r(dx - 12)}" y="${SOL - PORTE_H - 46}" width="${PORTE_L + 24}" height="${PORTE_H + 46}" fill="#e2d8c9"/>`);
  parts.push(`<path d="M${r(dx)} ${SOL - PORTE_H - 4} a${PORTE_L / 2} 34 0 0 1 ${PORTE_L} 0 Z" fill="url(#vitre)"/>`);
  if (m.speciale) parts.push(`<rect x="${r(dx)}" y="${SOL - PORTE_H}" width="${PORTE_L}" height="${PORTE_H}" fill="#3a2a22"/>`);
  else parts.push(`<rect x="${r(dx)}" y="${SOL - PORTE_H}" width="${PORTE_L}" height="${PORTE_H}" fill="${choix(PORTES_COUL)}"/><rect x="${r(dx + 14)}" y="${SOL - PORTE_H + 18}" width="${PORTE_L - 28}" height="70" fill="none" stroke="#fff" stroke-opacity=".14" stroke-width="4"/><rect x="${r(dx + 14)}" y="${SOL - PORTE_H + 104}" width="${PORTE_L - 28}" height="80" fill="none" stroke="#fff" stroke-opacity=".14" stroke-width="4"/><circle cx="${r(dx + PORTE_L - 16)}" cy="${SOL - 100}" r="5" fill="#c9a86a"/>`);
  parts.push(`<rect x="${r(dx - 16)}" y="${SOL}" width="${PORTE_L + 32}" height="12" fill="#cfc6b8"/>`);
}

/* Agence de départ : vitrine, bandeau rouge, enseigne. */
{
  const ax = 120, aw = 520, ah = 600, haut = SOL - ah;
  parts.push(`<path d="M${ax - 4} ${haut} L${ax + 26} ${haut - 70} H${ax + aw - 26} L${ax + aw + 4} ${haut} Z" fill="#3a3f45"/>`);
  parts.push(`<rect x="${ax}" y="${haut}" width="${aw}" height="${ah}" fill="#a8452d"/><rect x="${ax}" y="${haut}" width="${aw}" height="${ah}" fill="url(#br)"/>`);
  parts.push(fenetre(ax + 90, haut + 70, 90, 120), fenetre(ax + aw - 180, haut + 70, 90, 120));
  parts.push(`<rect x="${ax}" y="${SOL - 330}" width="${aw}" height="330" fill="#26282b"/>`);
  parts.push(`<rect x="${ax + 24}" y="${SOL - 300}" width="${aw - 48}" height="64" fill="#c8232c"/>`);
  parts.push(`<text x="${ax + aw / 2}" y="${SOL - 256}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="34" letter-spacing="6" fill="#fff">STRATYGO · AGENCE</text>`);
  parts.push(`<rect x="${ax + 24}" y="${SOL - 220}" width="${aw - 170}" height="220" fill="url(#vitre)"/><rect x="${ax + aw - 130}" y="${SOL - 220}" width="106" height="220" fill="#3b3f44"/><path d="M${ax + 24 + (aw - 170) / 2} ${SOL - 220}V${SOL}" stroke="#26282b" stroke-width="6"/>`);
  /* Table du brief, deux tasses, vues à travers la vitrine. */
  parts.push(`<rect x="${ax + 70}" y="${SOL - 92}" width="220" height="10" fill="#26282b"/><path d="M${ax + 90} ${SOL - 82}V${SOL}M${ax + 270} ${SOL - 82}V${SOL}" stroke="#26282b" stroke-width="8"/><rect x="${ax + 130}" y="${SOL - 116}" width="20" height="24" rx="3" fill="#fff"/><rect x="${ax + 200}" y="${SOL - 116}" width="20" height="24" rx="3" fill="#fff"/>`);
}

/* Trottoir, bordure, chaussée. */
parts.push(`<rect x="0" y="${SOL}" width="${L}" height="80" fill="#c9cfd2"/><path d="M0 ${SOL + 40}H${L}" stroke="#b9c0c4" stroke-width="2" stroke-dasharray="2 118"/>`);
parts.push(`<rect x="0" y="${SOL + 80}" width="${L}" height="12" fill="#e6eaeb"/><rect x="0" y="${SOL + 92}" width="${L}" height="${H - SOL - 92}" fill="#8f989d"/>`);

/* Réverbères et arbres. */
let n = 0;
for (let lx = 760; lx < 4900; lx += 500) {
  if (PORTES.some((d) => Math.abs(d - lx) < 200)) continue;
  if (n++ % 2 === 0) parts.push(`<rect x="${lx}" y="${SOL - 420}" width="10" height="440" fill="#3a3f45"/><path d="M${lx + 5} ${SOL - 420} q30 -30 70 -10" stroke="#3a3f45" stroke-width="8" fill="none"/><rect x="${lx + 62}" y="${SOL - 436}" width="34" height="18" rx="4" fill="#3a3f45"/><rect x="${lx + 66}" y="${SOL - 418}" width="26" height="8" fill="#f4d58a"/>`);
  else parts.push(`<rect x="${lx - 6}" y="${SOL - 220}" width="14" height="240" fill="#5b4636"/><circle cx="${lx}" cy="${SOL - 290}" r="92" fill="#6f8a63"/><circle cx="${lx - 54}" cy="${SOL - 250}" r="62" fill="#62805a"/><circle cx="${lx + 56}" cy="${SOL - 246}" r="58" fill="#7a9670"/>`);
}

/* Véhicule floqué à l'arrivée (fin de tournée). */
{
  const vx = 4980, vy = SOL + 96;
  parts.push(`<g transform="translate(${vx} ${vy - 190})">
<path d="M10 150 V80 Q12 40 60 34 L170 26 Q230 22 300 60 L380 92 Q420 98 424 130 V150 Z" fill="#f4f5f5" stroke="#cfd5d8" stroke-width="3"/>
<path d="M78 46 L170 38 V86 H66 Z M182 37 L260 40 Q290 50 318 80 H182 Z" fill="#9fb2ba"/>
<rect x="60" y="100" width="300" height="22" fill="#c8232c"/>
<circle cx="96" cy="152" r="34" fill="#26282b"/><circle cx="96" cy="152" r="14" fill="#c9cfd2"/><circle cx="340" cy="152" r="34" fill="#26282b"/><circle cx="340" cy="152" r="14" fill="#c9cfd2"/>
</g>`);
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${L} ${H}" width="${L}" height="${H}">${parts.join('')}</svg>`;
writeFileSync(new URL('../assets/images/rue.svg', import.meta.url), svg);

/* Plan lointain : toits et immeubles plus hauts, pâles (perspective atmosphérique), qui défilent moins vite que la rue. */
export const LOIN = 4200;
const loin = [];
graine = 31;
for (let lx = 0; lx < LOIN;) {
  const w = 160 + Math.round(alea() * 220), h = 640 + Math.round(alea() * 150), haut = SOL - h;
  const ton = choix(['#d2dadd', '#cbd4d8', '#d8dfe1', '#c6cfd3']);
  if (alea() > .55) loin.push(`<path d="M${lx} ${haut + 40} L${lx + w / 2} ${haut - 30} L${lx + w} ${haut + 40} Z" fill="#bcc6cb"/>`);
  else loin.push(`<rect x="${lx}" y="${haut + 22}" width="${w}" height="18" fill="#bcc6cb"/>`);
  loin.push(`<rect x="${lx}" y="${haut + 40}" width="${w}" height="${h}" fill="${ton}"/>`);
  for (let fy = haut + 80; fy < SOL - 240; fy += 70) for (let fx = lx + 20; fx < lx + w - 40; fx += 48) if (alea() > .35) loin.push(`<rect x="${fx}" y="${fy}" width="22" height="34" fill="#e4eaec"/>`);
  if (alea() > .7) { const ax = lx + w + 30; loin.push(`<circle cx="${ax}" cy="${SOL - 330}" r="80" fill="#b9c7bd"/><circle cx="${ax + 60}" cy="${SOL - 290}" r="60" fill="#c3d0c6"/>`); lx += 120; }
  lx += w + Math.round(alea() * 18);
}
const svgLoin = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${LOIN} ${H}" width="${LOIN}" height="${H}">${loin.join('')}</svg>`;
writeFileSync(new URL('../assets/images/rue-loin.svg', import.meta.url), svgLoin);
if (process.argv[1] && process.argv[1].endsWith('rue.mjs')) console.log(`rue.svg : ${maisons.length} maisons, ${(svg.length / 1024).toFixed(0)} Ko ; rue-loin.svg ${(svgLoin.length / 1024).toFixed(0)} Ko`);
