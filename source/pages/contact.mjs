/* Contact : ouverture scindée (coordonnées et plan schématique qui se dessine), formulaire prérempli par l'objet. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'equipe-1280.webp' };

const plan = `<svg class="plan-svg" viewBox="0 0 600 460" aria-hidden="true">
<rect width="600" height="460" fill="#e3e9eb"/>
<g fill="#d3dcdf"><rect x="30" y="30" width="170" height="120" rx="10"/><rect x="240" y="30" width="140" height="120" rx="10"/><rect x="420" y="30" width="150" height="120" rx="10"/><rect x="30" y="190" width="170" height="100" rx="10"/><rect x="420" y="190" width="150" height="100" rx="10"/><rect x="30" y="330" width="170" height="100" rx="10"/><rect x="240" y="330" width="140" height="100" rx="10"/><rect x="420" y="330" width="150" height="100" rx="10"/></g>
<rect x="240" y="190" width="140" height="100" rx="10" fill="#c9d8c4"/>
<g fill="none" stroke="#ffffff" stroke-linecap="round"><path class="plan-rue" pathLength="1" d="M0 170 H600" stroke-width="22"/><path class="plan-rue" pathLength="1" d="M0 310 H600" stroke-width="16"/><path class="plan-rue" pathLength="1" d="M220 0 V460" stroke-width="18"/><path class="plan-rue" pathLength="1" d="M400 0 V460" stroke-width="16"/></g>
<path class="plan-rue" pathLength="1" d="M60 460 C 160 380 260 300 310 236" fill="none" stroke="#c8232c" stroke-width="5" stroke-dasharray="1" stroke-linecap="round"/>
<g class="plan-epingle" data-effet="epingle"><path d="M310 236 c-26-30-40-52-40-72a40 40 0 0 1 80 0c0 20-14 42-40 72z" fill="#c8232c"/><circle cx="310" cy="164" r="15" fill="#fff"/></g>
</svg>`;

export default (c) => html`
<section class="ouv-contact" id="debut">
  <div class="ouv-contact-texte">
    <h1 data-anime="lignes">${c.t('contact.titre')}</h1>
    <p class="masque-ecran-bas">${c.t('contact.texte')}</p>
    <p><a class="bouton" href="#formulaire" data-action-principale>${c.t('contact.action')}</a></p>
    <dl class="coordonnees">
      <div><dt>${c.t('contact.emailTitre')}</dt><dd><a href="mailto:${c.site.contact.email}" data-info-cle>${c.site.contact.email}</a></dd></div>
      <div><dt>${c.t('contact.telTitre')}</dt><dd><a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></dd></div>
      <div><dt>${c.t('contact.adresseTitre')}</dt><dd>${c.site.contact.adresse}</dd></div>
    </dl>
  </div>
  <figure class="plan-contact" data-iris-centre data-visuel>
    ${brut(plan)}
    <figcaption>${c.t('contact.plan')}</figcaption>
  </figure>
</section>

<section class="contact-form fond-blanc" id="formulaire">
  <div class="conteneur contact-grille">
    <div>
      <h2 data-anime="lignes">${c.t('contact.formTitre')}</h2>
      <p class="reseaux-titre" data-anime>${c.t('contact.reseaux')}</p>
      <ul class="reseaux" data-anime="cascade">
        <li><a href="https://www.linkedin.com/company/stratygo" target="_blank" rel="noopener">LinkedIn</a></li>
        <li><a href="https://fr-fr.facebook.com/stratygofrance/" target="_blank" rel="noopener">Facebook</a></li>
        <li><a href="https://www.youtube.com/channel/UCHQpOAugjchxfbLU_p3wctw" target="_blank" rel="noopener">YouTube</a></li>
      </ul>
      ${c.media({ nom: 'vehicule', alt: c.s('accueil.appel.alt'), cadrage: '52% 60%', classe: 'contact-media', sizes: '(max-width: 860px) 100vw, 40vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}
      <p class="contact-appel"><a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}">${c.t('commun.appeler')} · ${c.site.contact.telephone}</a></p>
    </div>
    <form class="formulaire carte-form" data-formulaire action="#" novalidate>
      <div class="champ"><label for="f-objet">${c.t('contact.objet')}</label>
        <select id="f-objet" name="objet">${['candidature', 'partenariat', 'autre'].map((k) => html`<option value="${k}">${c.t(`contact.objets.${k}`)}</option>`)}</select></div>
      <div class="champs-2">
        <div class="champ"><label for="f-nom">${c.t('contact.nom')}</label><input id="f-nom" name="nom" autocomplete="name" required></div>
        <div class="champ"><label for="f-tel">${c.t('contact.tel')}</label><input id="f-tel" name="tel" type="tel" autocomplete="tel"></div>
      </div>
      <div class="champ"><label for="f-email">${c.t('contact.email')}</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
      <div class="champ"><label for="f-message">${c.t('contact.message')}</label><textarea id="f-message" name="message" rows="5" required></textarea></div>
      <p class="mention-donnees">${c.tb('contact.donnees')}</p>
      <button type="submit" class="bouton">${c.t('contact.envoyer')}</button>
      <p data-message-envoi role="status" tabindex="-1" hidden></p>
    </form>
  </div>
</section>
`;
