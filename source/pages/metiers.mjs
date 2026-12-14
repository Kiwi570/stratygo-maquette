/* Nos métiers (pour les marques) : grand chiffre puis bandeau, les quatre métiers, la méthode, les références,
   la demande de partenariat, une bande de fin. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'metiers', fichier: 'metiers', imagePartage: 'grok/metiers-ouverture-1280.webp' };

export default (c) => {
  const C = c.donnees.contenu;
  return html`
<section class="ouv-metiers" id="debut">
  <div class="conteneur ouv-metiers-haut">
    <p class="metiers-chiffre" data-iris-centre><b data-effet="chiffre-roule">${brut(c.s('metiers.chiffre').replace(/\s/g, '&nbsp;'))}</b><span>${c.t('metiers.chiffreLibelle')}</span></p>
    <div class="ouv-metiers-texte">
      <p class="surtitre">${c.t('metiers.surtitre')}</p>
      <h1 data-anime="lignes">${c.t('metiers.titre')}</h1>
      <p class="masque-ecran-bas">${c.t('metiers.texte')}</p>
      <p class="ouv-actions"><a class="bouton" href="#partenariat" data-action-principale>${c.t('metiers.action')}</a> <span class="pastille" data-info-cle>${c.t('metiers.info')}</span></p>
    </div>
  </div>
  ${c.media({ nom: 'grok/metiers-ouverture', alt: c.s('metiers.alt'), cadrage: '50% 60%', priorite: true, classe: 'ouv-metiers-bandeau', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="12"' })}
</section>

<section class="metiers-liste conteneur" id="metiers">
  ${C.metiers_liste.map((m, i) => html`<article class="metier${i % 2 ? ' metier--inverse' : ''}" id="${m.id}">
    ${c.media({ nom: m.image, alt: m.alt, classe: 'metier-media', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-fx="parallaxe"' })}
    <div class="metier-texte">
      <p class="surtitre">${m.sous}</p>
      <h2 data-anime="lignes">${m.titre}</h2>
      <p data-anime>${m.texte}</p>
      <div class="metier-logo">${c.media({ nom: m.logo, alt: m.logoAlt, classe: 'logo-client', sizes: '160px' })}</div>
    </div>
  </article>`)}
</section>

<section class="methode fond-blanc" id="methode">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('metiers.methodeTitre')}</h2>
    <div class="methode-piste" data-visuel>
      <span class="methode-fil" data-effet="methode" aria-hidden="true"></span>
      <ol class="methode-etapes">
        ${C.metiers_methode.map((e, i) => html`<li><span class="methode-pastille" data-effet="methode-pastille">${String(i + 1)}</span><h3>${e.titre}</h3><p>${e.texte}</p></li>`)}
      </ol>
    </div>
  </div>
</section>

<section class="references conteneur" id="references">
  <h2 data-anime="lignes">${c.t('metiers.referencesTitre')}</h2>
  <ul class="references-logos" data-anime="cascade">
    ${[['client-free', 'Free'], ['client-plenitude', 'Eni Plenitude'], ['client-tiko', 'Tiko'], ['client-valentin-hauy', 'Association Valentin Haüy']].map(([n, a]) => html`<li>${c.media({ nom: n, alt: a, classe: 'logo-client', sizes: '160px' })}</li>`)}
  </ul>
  <div class="references-bas">
    <ul class="accreditations">${C.metiers_accreditations.map((a) => html`<li><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="none" stroke="#c8232c" stroke-width="3"/><path d="M12 21l6 6 11-13" fill="none" stroke="#c8232c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>${a.titre}</li>`)}</ul>
    <div class="membres"><p>${c.t('metiers.membres')}</p>
      <ul>${[['membre-orias', 'ORIAS'], ['membre-cncef', 'CNCEF']].map(([n, a]) => html`<li>${c.media({ nom: n, alt: a, classe: 'logo-client', sizes: '120px' })}</li>`)}</ul>
    </div>
  </div>
</section>

<section class="partenariat fond-sombre" id="partenariat">
  <div class="conteneur partenariat-grille">
    <div>
      <h2 data-anime="lignes">${c.t('metiers.partenariat.titre')}</h2>
      <p data-anime>${c.t('metiers.partenariat.intro')}</p>
      <p class="partenariat-tel" data-anime>${c.t('metiers.fin')}<br><a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a> · <a href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></p>
    </div>
    <form class="formulaire carte-form" data-formulaire action="#" novalidate>
      <div class="champ"><label for="p-entreprise">${c.t('metiers.partenariat.entreprise')}</label><input id="p-entreprise" name="entreprise" autocomplete="organization" required></div>
      <div class="champ"><label for="p-secteur">${c.t('metiers.partenariat.secteur')}</label>
        <select id="p-secteur" name="secteur">${Object.keys(c.donnees.contenu.metiers_liste ? { telecoms: 1, energie: 1, domotique: 1, caritatif: 1, autre: 1 } : {}).map((k) => html`<option value="${k}">${c.t(`metiers.partenariat.secteurs.${k}`)}</option>`)}</select></div>
      <div class="champs-2">
        <div class="champ"><label for="p-nom">${c.t('metiers.partenariat.nom')}</label><input id="p-nom" name="nom" autocomplete="name" required></div>
        <div class="champ"><label for="p-tel">${c.t('metiers.partenariat.tel')}</label><input id="p-tel" name="tel" type="tel" autocomplete="tel"></div>
      </div>
      <div class="champ"><label for="p-email">${c.t('metiers.partenariat.email')}</label><input id="p-email" name="email" type="email" autocomplete="email" required></div>
      <div class="champ"><label for="p-message">${c.t('metiers.partenariat.message')}</label><textarea id="p-message" name="message" rows="4" required></textarea></div>
      <p class="mention-donnees">${c.tb('metiers.partenariat.donnees')}</p>
      <button type="submit" class="bouton">${c.t('metiers.partenariat.envoyer')}</button>
      <p data-message-envoi role="status" tabindex="-1" hidden></p>
    </form>
  </div>
</section>
`;
};
