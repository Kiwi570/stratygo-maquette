# Stratygo · maquette v1

Maquette du futur site de Stratygo (force de vente en porte-à-porte), direction « La tournée ».
Adresse prévue : https://stratygo-maquette.vercel.app

## Pages
- Accueil : ouverture, **La tournée** (le commercial va de porte en porte : télécoms, énergie, domotique, caritatif), pourquoi nous rejoindre, la journée, trois postes, pour les marques, appel final.
- Rejoindre l'équipe : les trois postes et leurs missions, ce qui vous attend, le plan de carrière, la candidature en trois étapes (simulée), les questions.
- Nos métiers (pour les marques) : 83 000 ventes par an, les quatre métiers, la méthode, les références, la demande de partenariat (simulée).
- La vie chez Stratygo : la journée, la formation, les challenges, l'équipe, Care by Stratygo.
- Contact : coordonnées, plan schématique, formulaire (simulé).
- 404.

## À fournir par le client (à compléter)
- Mentions légales : raison sociale (STRATYGO SAS), capital, RCS Lille 797 453 339, SIRET 797 453 339 00054, adresse du siège (le site actuel indique Berlin, Villeneuve-d'Ascq et Paris : à clarifier), directeur de la publication.
- Hébergeur du site final : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (à vérifier au moment de la mise en ligne).
- Politique de confidentialité (formulaires de candidature, de partenariat et de contact).
- Téléphone : le 09 54 45 77 85 est repris du véhicule floqué (« N° Cristal ») ; à confirmer.
- Le contenu de l'ancienne page Formation (illisible : erreur du site) ; la page « La vie chez Stratygo » la reconstruit à partir de l'accueil (brief, café, tournée avec le manager).
- Le lien avec l'association Valentin Haüy (logo présent sur le site actuel) : à confirmer avant de la citer.
- Liste et villes des 13 agences, si le client veut une carte des agences.
- Photos réelles du terrain et de l'équipe (les scènes de terrain sont pour l'instant des illustrations générées).
- Visuels des challenges : ceux du site actuel reprennent des affiches de films et de séries (droits) ; seuls les noms sont repris, en texte.

## Retiré ou reformulé faute d'information
- Aucun montant de salaire ni de commission (le site actuel n'en donne pas) : « salaire attractif, commissions non plafonnées ».
- « Leader du secteur depuis 2019 » (télécoms) : non repris, à justifier si le client y tient.
- Avis Indeed : non repris.

## Crédits
- Illustrations générées (Grok) : chaque image porte la mention « Illustration générée », à garder sur le site final.
- Logo : vectorisé à partir du logo du site actuel.
- Polices : Zilla Slab et Inter Tight (licence libre SIL OFL).

## À la mise en ligne définitive
- Retirer : `noindex` (balise robots dans `source/gabarits/commun.mjs`, en-tête X-Robots-Tag dans `vercel.json`), formulaires simulés, mentions « à compléter ».
- Garder : la mention « Illustration générée ».

## Technique
Pages générées depuis `donnees/` par `node outils/generer.mjs` (ne pas modifier les .html à la main). Rue de la tournée : `node outils/rue.mjs`. Audit : `node _audit/audit.mjs`.
