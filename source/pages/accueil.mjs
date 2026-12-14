/* Accueil de Stratygo : ouverture, La tournée (le moment), pourquoi nous rejoindre, la journée, trois postes,
   pour les marques, appel final. */
import { html, brut } from '../../outils/gabarit.mjs';
import { L, PORTES, LOIN } from '../../outils/rue.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'grok/accueil-ouverture-1280.webp' };

const SOL = 860, PL = 96, PH = 204;
/* Pictogrammes dessinés dans l'embrasure de chaque porte (centre x, y = 760). */
const PICTOS = [
  (x) => `<path d="M${x - 30} ${742} a42 42 0 0 1 60 0 M${x - 19} ${756} a27 27 0 0 1 38 0 M${x - 8} ${770} a12 12 0 0 1 16 0" fill="none" stroke="#26282b" stroke-width="7" stroke-linecap="round"/><circle cx="${x}" cy="${786}" r="6" fill="#26282b"/>`,
  (x) => `<path d="M${x + 6} ${716} L${x - 22} ${766} H${x - 2} L${x - 10} ${806} L${x + 24} ${750} H${x + 2} Z" fill="#26282b"/>`,
  (x) => `<circle cx="${x}" cy="${762}" r="30" fill="none" stroke="#26282b" stroke-width="7"/><path d="M${x} ${762} L${x + 16} ${746}" stroke="#c8232c" stroke-width="7" stroke-linecap="round"/><circle cx="${x}" cy="${762}" r="6" fill="#26282b"/>`,
  (x) => `<path d="M${x} ${796} C${x - 44} ${768} ${x - 34} ${722} ${x} ${742} C${x + 34} ${722} ${x + 44} ${768} ${x} ${796} Z" fill="#c8232c"/>`,
];

const portes = (toc) => PORTES.map((d, i) => {
  const x = d - PL / 2, y = SOL - PH;
  return `<g class="porte" style="--o: var(--p${i + 1}, 0)"><path class="porte-lumiere" d="M${x} ${SOL} H${x + PL} L${x + PL + 70} ${SOL + 78} H${x - 70} Z" fill="#ffd27a"/><rect x="${x}" y="${y}" width="${PL}" height="${PH}" fill="#f4c46a"/><rect x="${x}" y="${SOL - 30}" width="${PL}" height="30" fill="#e9a94b"/>${PICTOS[i](d)}<g class="porte-battant"><rect x="${x}" y="${y}" width="${PL}" height="${PH}" fill="#c8232c"/><rect x="${x + 14}" y="${y + 18}" width="${PL - 28}" height="70" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="4"/><rect x="${x + 14}" y="${y + 104}" width="${PL - 28}" height="80" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="4"/><circle cx="${x + PL - 16}" cy="${SOL - 100}" r="6" fill="#f4d58a"/></g><g class="bulle" data-bulle="${i + 1}"><rect x="${d - 40}" y="${y - 150}" width="230" height="84" rx="42" fill="#ffffff" stroke="#26282b" stroke-width="5"/><path d="M${d + 10} ${y - 70} l-22 34 l40 -34z" fill="#ffffff" stroke="#26282b" stroke-width="5" stroke-linejoin="round"/><rect x="${d - 8}" y="${y - 72}" width="46" height="8" fill="#ffffff"/><text x="${d + 75}" y="${y - 94}" text-anchor="middle" font-family="Zilla Slab, Georgia, serif" font-weight="700" font-size="44" fill="#c8232c">${toc}</text></g></g>`;
}).join('');

/* Le commercial, de profil, en polo marron comme l'équipe : jambes et bras pivotent à la hanche et à l'épaule. */
const vendeur = `<svg class="vendeur" viewBox="0 0 120 230" aria-hidden="true">
<g class="v-corps">
<g class="v-jambe v-jambe--arriere"><rect x="50" y="128" width="17" height="80" rx="8" fill="#2c3440"/><rect x="48" y="200" width="30" height="13" rx="6" fill="#f2f2f0"/></g>
<g class="v-bras v-bras--arriere"><rect x="52" y="74" width="13" height="56" rx="6" fill="#6b4c39"/></g>
<rect x="40" y="66" width="40" height="70" rx="14" fill="#7a5a44"/>
<rect x="44" y="118" width="34" height="22" rx="6" fill="#2c3440"/>
<g class="v-jambe v-jambe--avant"><rect x="52" y="128" width="17" height="80" rx="8" fill="#343e4c"/><rect x="50" y="200" width="30" height="13" rx="6" fill="#ffffff"/></g>
<rect x="56" y="52" width="12" height="16" fill="#c68b6a"/>
<circle cx="62" cy="36" r="20" fill="#c68b6a"/>
<path d="M42 34 a20 20 0 0 1 38 -8 q-10 -4 -18 2 q-8 -2 -20 6z" fill="#2b2420"/>
<rect x="74" y="78" width="10" height="34" rx="2" fill="#26282b"/>
<g class="v-bras v-bras--avant"><rect x="58" y="72" width="14" height="56" rx="7" fill="#7a5a44"/><circle cx="65" cy="128" r="7" fill="#c68b6a"/></g>
</g></svg>`;

export default (c) => {
  const C = c.donnees.contenu;
  const etapes = C.accueil_tournee_etapes, chiffres = C.accueil_tournee_chiffres;
  return html`
<section class="hero ecran" id="debut">
  ${c.media({ nom: 'grok/accueil-ouverture', alt: c.s('pages.accueil.partageAlt'), cadrage: '62% 50%', cadrageMobile: '72% 50%', priorite: true, classe: 'hero-media', sizes: '100vw' })}
  <span class="hero-lumiere" data-effet="lumiere" aria-hidden="true"></span>
  <span class="hero-toc" data-iris-centre aria-hidden="true"><i></i><i></i></span>
  <div class="hero-texte conteneur">
    <p class="surtitre hero-sur">${c.t('accueil.hero.surtitre')}</p>
    <h1 class="hero-titre"><span class="hero-ligne">${c.t('accueil.hero.titre1')}</span> <span class="hero-ligne">${c.t('accueil.hero.titre2')}</span> <span class="hero-ligne">${c.t('accueil.hero.titre3')} <span class="mot-souligne">${c.t('accueil.hero.titreMot')}<svg viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true"><path class="souligne" d="M4 16 C 70 6, 150 22, 296 8" fill="none" stroke="#c8232c" stroke-width="7" stroke-linecap="round" pathLength="1"/></svg></span></span></h1>
    <p class="hero-intro masque-ecran-bas">${c.t('accueil.hero.texte')}</p>
    <p class="hero-actions">
      ${c.lien('rejoindre', { classe: 'bouton', texte: c.t('accueil.hero.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      ${c.lien('metiers', { classe: 'bouton bouton--clair', texte: c.t('accueil.hero.action2') })}
    </p>
    <p class="hero-info" data-info-cle>${c.t('accueil.hero.info')}</p>
  </div>
</section>

<section class="tournee" id="tournee" data-moment data-scene data-entete-cache data-masque-barre aria-labelledby="tournee-titre">
  <div class="tournee-cadre" data-collant>
    <div class="tournee-haut">
      <div class="tournee-tete">
        <h2 id="tournee-titre">${c.t('accueil.tournee.titre')}</h2>
        <p class="tournee-intro masque-ecran-bas">${c.t('accueil.tournee.intro')}</p>
        <div class="carnet" aria-hidden="true">
          <span class="carnet-titre">${c.t('accueil.tournee.carnet')}</span>
          <span class="carnet-etat" data-carnet-etat data-porte="${c.s('accueil.tournee.porte')}" data-sur="${c.s('accueil.tournee.sur')}" data-depart="${c.s('accueil.tournee.depart')}" data-fin="${c.s('accueil.tournee.fin')}">${c.t('accueil.tournee.depart')}</span>
          <span class="carnet-cases">${[1, 2, 3, 4].map((i) => html`<i data-case="${i}"></i>`)}</span>
        </div>
      </div>
      <div class="fiches">
        ${etapes.map((e, i) => html`<article class="fiche${i === 0 ? ' actif' : ''}" data-fiche="${i}">
          <p class="fiche-sur">${e.surtitre}</p>
          <h3>${e.titre}</h3>
          <p class="fiche-texte">${e.texte}</p>
          ${e.logo ? html`<div class="fiche-logo">${c.media({ nom: e.logo, alt: e.alt, classe: 'logo-client', sizes: '160px' })}</div>` : ''}
        </article>`)}
        <article class="fiche fiche--fin" data-fiche="${etapes.length}">
          <p class="fiche-sur">${c.t('accueil.tournee.retour.surtitre')}</p>
          <h3>${c.t('accueil.tournee.retour.titre')}</h3>
          <ul class="fiche-chiffres">${chiffres.map((n) => html`<li><b>${brut(n.nombre.replace(/\s/g, '&nbsp;'))}</b><span>${n.libelle}</span></li>`)}</ul>
          <p class="fiche-actions">${c.lien('rejoindre', { classe: 'bouton', texte: c.t('accueil.tournee.actionPoste') })} ${c.lien('metiers', { ancre: 'partenariat', classe: 'lien-fleche', texte: c.t('accueil.tournee.actionMarque') })}</p>
        </article>
      </div>
    </div>
    <div class="ciel" aria-hidden="true">${[1, 2, 3, 4].map((i) => html`<span class="nuage nuage--${i}"></span>`)}</div>
    <div class="rue-fenetre" aria-hidden="true">
      <img class="rue-loin" src="/assets/images/rue-loin.svg" alt="" width="${LOIN}" height="1000" loading="eager" decoding="async">
      <div class="rue" data-effet="tournee">
        <img src="/assets/images/rue.svg" alt="" width="${L}" height="1000" loading="eager" decoding="async">
        <svg class="rue-portes" viewBox="0 0 ${L} 1000" preserveAspectRatio="none">${brut(portes(c.s('accueil.tournee.toc').replace(/ ([!?:;])/g, '\u00a0$1')))}</svg>
        ${brut(vendeur)}
      </div>
    </div>
  </div>
</section>

<section class="pourquoi conteneur" id="pourquoi">
  <div class="section-tete">
    <h2 data-anime="lignes">${c.t('accueil.pourquoi.titre')}</h2>
    <p data-anime>${c.t('accueil.pourquoi.intro')}</p>
  </div>
  <ul class="atouts" data-anime="cascade">
    ${C.accueil_pourquoi_items.map((a) => html`<li class="atout atout--${a.effet}">
      <div class="atout-dessin">${brut(dessinAtout(a.effet, c.s('accueil.pourquoi.plafond')))}</div>
      <h3>${a.titre}</h3><p>${a.texte}</p>
    </li>`)}
  </ul>
</section>

<section class="journee fond-blanc" id="journee">
  <div class="conteneur journee-grille">
    ${c.media({ nom: 'equipe', alt: c.s('vie.equipeAlt'), cadrage: '51% 30%', classe: 'journee-media', sizes: '(max-width: 760px) 100vw, 55vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
    <div class="journee-texte">
      <p class="surtitre">${c.t('accueil.journee.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.journee.titre')}</h2>
      <p data-anime>${c.t('accueil.journee.texte')}</p>
      <figure class="devise">
        <div class="tasse" data-effet="cafe" aria-hidden="true"><i></i><i></i><i></i><svg viewBox="0 0 60 50"><path d="M6 10h38v20a16 16 0 0 1-16 16h-6A16 16 0 0 1 6 30z" fill="#c8232c"/><path d="M44 16h5a8 8 0 0 1 0 16h-5" fill="none" stroke="#c8232c" stroke-width="5"/></svg></div>
        <blockquote data-anime="mots">«&nbsp;${c.t('accueil.journee.citation')}&nbsp;»</blockquote>
        <figcaption>${c.t('accueil.journee.signature')}</figcaption>
      </figure>
      <p>${c.lien('vie-chez-stratygo', { classe: 'lien-fleche', texte: c.t('accueil.journee.lien') })}</p>
    </div>
  </div>
</section>

<section class="postes conteneur" id="postes">
  <div class="section-tete">
    <h2 data-anime="lignes">${c.t('accueil.postes.titre')}</h2>
    <p data-anime>${c.t('accueil.postes.intro')}</p>
  </div>
  <p class="postes-quiz">${c.lien('rejoindre', { ancre: 'quiz', classe: 'lien-fleche', texte: c.t('accueil.postes.quiz') })}</p>
  <ul class="badges">
    ${C.postes.map((p, i) => html`<li class="badge" style="--i:${i}">
      <span class="badge-cordon" aria-hidden="true"></span>
      <div class="badge-carte" data-effet="badges">
        <p class="badge-accroche">${p.accroche}</p>
        <h3>${p.titre}</h3>
        <p>${p.resume}</p>
        ${c.lien('rejoindre', { ancre: p.id, classe: 'lien-fleche', texte: c.t('accueil.postes.lien'), attrs: `aria-label="${c.s('accueil.postes.lien')} : ${p.titre}"` })}
      </div>
    </li>`)}
  </ul>
</section>

<section class="marques fond-sombre" id="marques">
  <div class="conteneur marques-grille">
    <div>
      <p class="surtitre">${c.t('accueil.marques.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.marques.titre')}</h2>
      <p data-anime>${c.t('accueil.marques.texte')}</p>
      <p data-anime>${c.lien('metiers', { ancre: 'partenariat', classe: 'bouton', texte: c.t('accueil.marques.action') })}</p>
    </div>
    <div class="carnet-logos">
      <p class="carnet-logos-titre">${c.t('accueil.marques.clients')}</p>
      <ul class="tampons">
        ${[['client-free', 'Free'], ['client-plenitude', 'Eni Plenitude'], ['client-tiko', 'Tiko'], ['client-valentin-hauy', 'Association Valentin Haüy']].map(([n, a], i) => html`<li style="--i:${i}" data-effet="tampons">${c.media({ nom: n, alt: a, classe: 'logo-client', sizes: '160px' })}</li>`)}
      </ul>
      <p class="carnet-logos-pied">${c.t('accueil.marques.accreditations')}</p>
    </div>
  </div>
</section>

<section class="appel" id="appel">
  <div class="conteneur appel-grille">
    <div>
      <h2 data-anime="lignes">${c.t('accueil.appel.titre')}</h2>
      <p data-anime>${c.t('accueil.appel.texte')}</p>
      <p class="appel-actions" data-anime>${c.lien('rejoindre', { ancre: 'candidature', classe: 'bouton', texte: c.t('accueil.appel.action'), attrs: 'data-survol="magnetique"' })} ${c.lien('contact', { classe: 'bouton bouton--contour', texte: c.t('accueil.appel.action2') })}</p>
    </div>
    <div class="appel-route" data-effet="voiture">
      ${c.media({ nom: 'vehicule', alt: c.s('accueil.appel.alt'), cadrage: '52% 60%', classe: 'appel-media', sizes: '(max-width: 760px) 100vw, 50vw' })}
    </div>
  </div>
</section>
`;
};

/* Petits dessins des atouts (animés dans site.js). */
function dessinAtout(effet, plafond) {
  if (effet === 'sans-plafond') return `<svg viewBox="0 0 160 120" aria-hidden="true"><path d="M20 30H140" stroke="#26282b" stroke-width="3" stroke-dasharray="6 6"/><g class="jauge" data-effet="sans-plafond"><rect x="56" y="10" width="48" height="104" rx="6" fill="#c8232c"/></g><rect x="40" y="112" width="80" height="6" rx="3" fill="#26282b"/></svg>`;
  if (effet === 'podium') return `<svg viewBox="0 0 160 120" aria-hidden="true"><rect x="20" y="78" width="40" height="36" fill="#cfd5d8"/><rect x="60" y="62" width="40" height="52" fill="#26282b"/><rect x="100" y="88" width="40" height="26" fill="#cfd5d8"/><g class="trophee" data-effet="podium"><path d="M66 18h28v14a14 14 0 0 1-28 0z" fill="#c8232c"/><path d="M66 22h-8a8 8 0 0 0 8 12M94 22h8a8 8 0 0 1-8 12" fill="none" stroke="#c8232c" stroke-width="4"/><rect x="76" y="44" width="8" height="10" fill="#c8232c"/><rect x="70" y="53" width="20" height="6" rx="2" fill="#c8232c"/></g></svg>`;
  if (effet === 'signature') return `<svg viewBox="0 0 160 120" aria-hidden="true"><rect x="22" y="10" width="116" height="100" rx="4" fill="#fff" stroke="#cfd5d8" stroke-width="2"/><path d="M36 30H124M36 42H110M36 54H118" stroke="#cfd5d8" stroke-width="4"/><text x="36" y="76" font-size="13" font-weight="700" fill="#26282b" font-family="Zilla Slab, Georgia, serif">CDI</text><path class="trait-signature" data-effet="signature" d="M40 98c8-14 14-14 12 0s8-18 16-10 4 12 12 2 10-8 14 0 10-4 22-6" fill="none" stroke="#c8232c" stroke-width="3" stroke-linecap="round" pathLength="1"/></svg>`;
  return `<svg viewBox="0 0 160 120" aria-hidden="true"><path class="marches" data-effet="escalier" d="M20 106H60V78H100V50H140V22" fill="none" stroke="#26282b" stroke-width="6" stroke-linejoin="round" pathLength="1"/><circle class="marche-point" cx="140" cy="22" r="8" fill="#c8232c"/></svg>`;
}
