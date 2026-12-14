/* Rejoindre l'équipe : ouverture scindée (badge), les postes, ce qui vous attend, le plan de carrière,
   la candidature en trois étapes (simulée), les questions. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'rejoindre', fichier: 'rejoindre', imagePartage: 'grok/vie-tournee-1280.webp' };

export default (c) => {
  const C = c.donnees.contenu;
  return html`
<section class="ouv-rejoindre" id="debut">
  ${c.media({ nom: 'grok/vie-tournee', alt: c.s('rejoindre.alt'), cadrage: '50% 50%', priorite: true, classe: 'ouv-rejoindre-media', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-fx="zoom" data-fx-force="10" data-iris-centre' })}
  <div class="ouv-rejoindre-texte">
    <p class="surtitre">${c.t('rejoindre.surtitre')}</p>
    <h1 data-anime="lignes"><span class="ligne-bloc">${c.t('rejoindre.titre1')}</span> <span class="ligne-bloc">${c.t('rejoindre.titre2')}</span></h1>
    <p class="masque-ecran-bas">${c.t('rejoindre.texte')}</p>
    <p class="ouv-actions"><a class="bouton" href="#candidature" data-action-principale data-survol="magnetique">${c.t('rejoindre.action')}</a> <span class="pastille" data-info-cle>${c.t('rejoindre.info')}</span></p>
    <ul class="puces-postes" data-anime="cascade">${C.postes.map((p) => html`<li><a href="#${p.id}">${p.titre}</a></li>`)}</ul>
  </div>
</section>

<section class="postes-detail conteneur" id="postes">
  <h2 data-anime="lignes">${c.t('rejoindre.postesTitre')}</h2>
  <div class="postes-grille">
    ${C.postes.map((p, i) => html`<article class="poste" id="${p.id}" data-num="${String(i + 1)}">
      <p class="surtitre">${p.accroche}</p>
      <h3>${p.titre}</h3>
      <p class="poste-resume">${p.resume}</p>
      <h4>${c.t('rejoindre.missions')}</h4>
      <ul class="poste-missions" data-anime="cascade">${p.missions.map((m) => html`<li>${m}</li>`)}</ul>
      ${c.lien('rejoindre', { ancre: 'candidature', params: `poste=${p.id}`, classe: 'lien-fleche', texte: c.t('rejoindre.postulerPoste'), attrs: `aria-label="${c.s('rejoindre.postulerPoste')} : ${p.titre}"` })}
    </article>`)}
  </div>
</section>

<section class="quiz fond-blanc" id="quiz">
  <div class="conteneur quiz-grille">
    <div class="quiz-tete">
      <h2 data-anime="lignes">${c.t('rejoindre.quiz.titre')}</h2>
      <p data-anime>${c.t('rejoindre.quiz.intro')}</p>
      <ol class="quiz-points" aria-hidden="true">${C.rejoindre_quiz.map((q, i) => html`<li data-quiz-point="${i}"${i === 0 ? ' class="courant"' : ''}></li>`)}</ol>
    </div>
    <div class="quiz-scene" data-quiz>
      ${C.rejoindre_quiz.map((q, i) => html`<fieldset class="quiz-question" data-quiz-question="${i}"${i ? ' hidden' : ''}>
        <legend><span class="quiz-num">${c.t('rejoindre.quiz.question')} ${String(i + 1)} ${c.t('rejoindre.quiz.sur')}</span>${q.q}</legend>
        <div class="quiz-reponses">${q.r.map((r) => html`<button type="button" class="quiz-reponse" data-poste="${r.p}">${r.t}</button>`)}</div>
      </fieldset>`)}
      <div class="quiz-resultat" data-quiz-resultat hidden tabindex="-1" aria-live="polite">
        <span class="badge-cordon" aria-hidden="true"></span>
        <div class="quiz-badge" data-effet="quiz-badge">
          <p class="quiz-num">${c.t('rejoindre.quiz.resultat')}</p>
          ${C.postes.map((p) => html`<div class="quiz-poste" data-quiz-poste="${p.id}" hidden><p class="badge-accroche">${p.accroche}</p><h3>${p.titre}</h3><p>${p.resume}</p></div>`)}
          <p class="quiz-egalite" data-quiz-egalite hidden>${c.t('rejoindre.quiz.egalite')}</p>
          <p class="quiz-actions"><a class="bouton" href="#candidature" data-quiz-postuler>${c.t('rejoindre.quiz.postuler')}</a> <button type="button" class="bouton bouton--contour" data-quiz-recommencer>${c.t('rejoindre.quiz.recommencer')}</button></p>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="attend fond-sombre" id="attend">
  <div class="conteneur attend-grille">
    <h2 data-anime="lignes">${c.t('rejoindre.attendTitre')}</h2>
    <ol class="attend-liste" data-anime="cascade">
      ${C.accueil_pourquoi_items.map((a) => html`<li><h3>${a.titre}</h3><p>${a.texte}</p></li>`)}
    </ol>
  </div>
</section>

<section class="carriere conteneur" id="carriere">
  <h2 data-anime="lignes">${c.t('rejoindre.carriereTitre')}</h2>
  <div class="carriere-scene" data-visuel>
    <svg class="carriere-svg" viewBox="0 0 900 300" preserveAspectRatio="none" aria-hidden="true"><path class="carriere-trace" data-effet="escalier-carriere" d="M0 290 H300 V196 H600 V102 H900" fill="none" stroke="#c8232c" stroke-width="6" pathLength="1"/></svg>
    <ol class="carriere-marches">
      ${C.rejoindre_carriere.map((m, i) => html`<li class="carriere-marche" data-effet="marche" style="--i:${i}"><span class="carriere-num">${String(i + 1)}</span><h3>${m.titre}</h3><p>${m.texte}</p></li>`)}
    </ol>
  </div>
</section>

<section class="candidature fond-blanc" id="candidature">
  <div class="conteneur candidature-grille">
    <div>
      <h2 data-anime="lignes">${c.t('rejoindre.candidature.titre')}</h2>
      <p data-anime>${c.t('rejoindre.candidature.intro')}</p>
      <ol class="etapes-barre" aria-hidden="true">${C.rejoindre_candidature_etapes.map((e, i) => html`<li data-etape-repere="${i}"${i === 0 ? ' class="courante"' : ''}><span>${String(i + 1)}</span>${e}</li>`)}</ol>
      <form class="formulaire etapes-form" data-formulaire data-etapes action="#" novalidate>
        <fieldset data-etape="0">
          <legend>${C.rejoindre_candidature_etapes[0]}</legend>
          <div class="choix-postes" role="radiogroup" aria-label="${c.s('rejoindre.candidature.poste')}">
            ${C.postes.map((p, i) => html`<label class="choix"><input type="radio" name="poste" value="${p.id}"${i === 0 ? ' checked' : ''}><span><b>${p.titre}</b>${p.accroche}</span></label>`)}
          </div>
          <p class="etapes-actions"><button type="button" class="bouton" data-suivant>${c.t('rejoindre.candidature.suivant')}</button></p>
        </fieldset>
        <fieldset data-etape="1" hidden>
          <legend>${C.rejoindre_candidature_etapes[1]}</legend>
          <div class="champ"><label for="c-ville">${c.t('rejoindre.candidature.ville')}</label><input id="c-ville" name="ville" autocomplete="address-level2" required></div>
          <div class="champ"><label for="c-dispo">${c.t('rejoindre.candidature.dispo')}</label><input id="c-dispo" name="dispo" type="date" required></div>
          <div class="champ"><label for="c-permis">${c.t('rejoindre.candidature.permis')}</label><select id="c-permis" name="permis"><option value="oui">${c.t('rejoindre.candidature.permisOui')}</option><option value="non">${c.t('rejoindre.candidature.permisNon')}</option></select></div>
          <p class="etapes-actions"><button type="button" class="bouton bouton--contour" data-precedent>${c.t('rejoindre.candidature.precedent')}</button> <button type="button" class="bouton" data-suivant>${c.t('rejoindre.candidature.suivant')}</button></p>
        </fieldset>
        <fieldset data-etape="2" hidden>
          <legend>${C.rejoindre_candidature_etapes[2]}</legend>
          <div class="champs-2">
            <div class="champ"><label for="c-prenom">${c.t('rejoindre.candidature.prenom')}</label><input id="c-prenom" name="prenom" autocomplete="given-name" required></div>
            <div class="champ"><label for="c-nom">${c.t('rejoindre.candidature.nom')}</label><input id="c-nom" name="nom" autocomplete="family-name" required></div>
          </div>
          <div class="champ"><label for="c-email">${c.t('rejoindre.candidature.email')}</label><input id="c-email" name="email" type="email" autocomplete="email" required></div>
          <div class="champ"><label for="c-tel">${c.t('rejoindre.candidature.tel')}</label><input id="c-tel" name="tel" type="tel" autocomplete="tel" required></div>
          <div class="champ"><label for="c-message">${c.t('rejoindre.candidature.message')}</label><textarea id="c-message" name="message" rows="3"></textarea></div>
          <p class="mention-donnees">${c.tb('rejoindre.candidature.donnees')}</p>
          <p class="etapes-actions"><button type="button" class="bouton bouton--contour" data-precedent>${c.t('rejoindre.candidature.precedent')}</button> <button type="submit" class="bouton">${c.t('rejoindre.candidature.envoyer')}</button></p>
        </fieldset>
        <p data-message-envoi role="status" tabindex="-1" hidden></p>
      </form>
    </div>
    <aside class="recap" aria-live="polite">
      <p class="recap-titre">${c.t('rejoindre.candidature.recap')}</p>
      <dl>
        <dt>${C.rejoindre_candidature_etapes[0]}</dt><dd data-recap="poste">${C.postes[0].titre}</dd>
        <dt>${c.t('rejoindre.candidature.ville')}</dt><dd data-recap="ville">·</dd>
        <dt>${c.t('rejoindre.candidature.dispo')}</dt><dd data-recap="dispo">·</dd>
      </dl>
    </aside>
  </div>
</section>

<section class="faq conteneur" id="faq">
  <h2 data-anime="lignes">${c.t('rejoindre.faqTitre')}</h2>
  <div class="faq-liste" data-anime="cascade">
    ${C.rejoindre_faq.map((q) => html`<details class="faq-item"><summary>${q.q}</summary><p>${q.r}</p></details>`)}
  </div>
  <p class="bande-fin">${c.t('rejoindre.fin')} ${c.lien('contact', { params: 'objet=candidature', classe: 'lien-fleche', texte: c.t('rejoindre.finLien') })}</p>
</section>
`;
};
