/* La vie chez Stratygo : grand titre puis bandeau (le brief du matin), la journée en frise, la formation,
   les challenges en billets, l'équipe, Care by Stratygo, carte de fin. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'vie-chez-stratygo', fichier: 'vie-chez-stratygo', imagePartage: 'grok/vie-ouverture-1280.webp' };

export default (c) => {
  const C = c.donnees.contenu;
  return html`
<section class="ouv-vie" id="debut">
  <div class="conteneur ouv-vie-texte">
    <h1 data-anime="lettres">${c.t('vie.titre')}</h1>
    <div class="ouv-vie-bas">
      <p class="masque-ecran-bas">${c.t('vie.texte')}</p>
      <p class="ouv-actions">${c.lien('rejoindre', { classe: 'bouton', texte: c.t('vie.action'), attrs: 'data-action-principale' })} <span class="pastille" data-info-cle>${c.t('vie.info')}</span></p>
    </div>
  </div>
  ${c.media({ nom: 'grok/vie-ouverture', alt: c.s('vie.alt'), cadrage: '50% 55%', priorite: true, classe: 'ouv-vie-bandeau', sizes: '100vw', attrs: 'data-fx="zoom" data-fx-force="12" data-iris-centre' })}
</section>

<section class="frise conteneur" id="journee">
  <h2 data-anime="lignes">${c.t('vie.journeeTitre')}</h2>
  <div class="frise-piste" data-visuel>
    <span class="frise-trait" data-effet="frise" aria-hidden="true"></span>
    <ol class="frise-etapes">${C.vie_journee.map((e, i) => html`<li><span class="frise-point" data-effet="frise-point">${String(i + 1)}</span><h3>${e.titre}</h3><p>${e.texte}</p></li>`)}</ol>
  </div>
</section>

<section class="formation fond-blanc" id="formation">
  <div class="conteneur formation-grille">
    <div>
      <h2 data-anime="lignes">${c.t('vie.formationTitre')}</h2>
      <p data-anime>${c.t('vie.formationTexte')}</p>
    </div>
    ${c.media({ nom: 'equipe', alt: c.s('vie.equipeAlt'), cadrage: '51% 30%', classe: 'formation-media', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-anime="rideau"' })}
  </div>
</section>

<section class="challenges fond-sombre" id="challenges">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('vie.challengesTitre')}</h2>
    <p class="challenges-intro" data-anime>${c.t('vie.challengesTexte')}</p>
    <ul class="billets" data-visuel>${C.vie_challenges.map((n, i) => html`<li class="billet" data-effet="billets"><span class="billet-tag">${c.t('vie.billet')} · ${String(i + 1).padStart(2, '0')}</span><b>${n}</b></li>`)}</ul>
  </div>
</section>

<section class="care fond-blanc" id="care">
  <div class="conteneur care-grille">
    <div>
      <div class="care-coeur" aria-hidden="true"><svg viewBox="0 0 100 90"><defs><clipPath id="coeur-forme"><path d="M50 86C8 58 0 34 12 18 24 2 44 6 50 22 56 6 76 2 88 18 100 34 92 58 50 86Z"/></clipPath></defs><path d="M50 86C8 58 0 34 12 18 24 2 44 6 50 22 56 6 76 2 88 18 100 34 92 58 50 86Z" fill="none" stroke="#c8232c" stroke-width="4"/><g clip-path="url(#coeur-forme)"><rect class="coeur-plein" data-effet="coeur" x="0" y="0" width="100" height="90" fill="#c8232c"/></g></svg></div>
      <h2 data-anime="lignes">${c.t('vie.careTitre')}</h2>
      <p data-anime>${c.t('vie.careTexte')}</p>
      <div class="care-logo">${c.media({ nom: 'client-valentin-hauy', alt: 'Association Valentin Haüy', classe: 'logo-client', sizes: '160px' })}</div>
    </div>
    ${c.media({ nom: 'grok/metiers-caritatif', alt: c.s('vie.careAlt'), classe: 'care-media', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-fx="zoom"' })}
  </div>
</section>

<section class="fin-carte conteneur" id="suite">
  <div class="carte-suite">
    <h2 data-anime="lignes">${c.t('vie.finTitre')}</h2>
    ${c.lien('rejoindre', { classe: 'bouton', texte: c.t('vie.finLien') })}
  </div>
</section>
`;
};
