# Rapport d’audit

Projet : `stratygo-maquette` · 14/12/2026 15:45:05 · 11 min · 4 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /rejoindre,/metiers,/vie-chez-stratygo,/contact

## Résumé

- Statut : **15 échec(s)**
- Passe : `20261214-153434-rapide-cible` · version ?v=1
- Échecs : **15**
- À regarder : **28**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (24), films d’ouverture (8), films de transition (8), bords de l’écran (4), intro accélérable et passable (7), menu (1), clavier (4), liens et boutons (4), liens profonds (2), liens vers la page en cours (4), changements de hauteur (3), fluidité (8), défilement selon l’appareil (5), mouvement (8), effets du plan (21), souris immobile (1), vitesse (4), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261211-221616-rapide | rapide | toutes | toutes | 7 | 12 | 1 | échecs |
| **20261214-153434-rapide-cible** (celle-ci) | rapide | /rejoindre,/metiers,/vie-chez-stratygo,/contact | toutes | 15 | 28 | 1 | échecs |

## Échecs

### image de partage (5)

- **image de partage** — `contact.html` — fichier introuvable : /assets/partage/contact-fr.jpg
- **image de partage** — `index.html` — fichier introuvable : /assets/partage/accueil-fr.jpg
- **image de partage** — `metiers.html` — fichier introuvable : /assets/partage/metiers-fr.jpg
- **image de partage** — `rejoindre.html` — fichier introuvable : /assets/partage/rejoindre-fr.jpg
- **image de partage** — `vie-chez-stratygo.html` — fichier introuvable : /assets/partage/vie-chez-stratygo-fr.jpg

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/contact` — section#debut > div.ouv-contact-texte > p:nth-of-type(2) > a.bouton « Écrire un message » _(844×390 normal, 320×568 sansJs)_

### contraste insuffisant (4)

- **contraste insuffisant** — `/metiers` — div.conteneur.partenariat-grille > form.formulaire.carte-form > p.mention-donnees:nth-of-type(1) > span.a-completer « Politique de confidentialité · à compléter » — 1.55:1 (minimum 4.5:1) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/rejoindre` — article#commercial > p.poste-num:nth-of-type(1) « 1 » — 1.14:1 (minimum 3:1) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **contraste insuffisant** — `/rejoindre` — article#manager > p.poste-num:nth-of-type(1) « 2 » — 1.14:1 (minimum 3:1) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **contraste insuffisant** — `/rejoindre` — article#adv > p.poste-num:nth-of-type(1) « 3 » — 1.14:1 (minimum 3:1) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_

### accessibilité (axe) : color-contrast (1)

- **accessibilité (axe) : color-contrast** — `/metiers` — .mention-donnees > .a-completer — Elements must meet minimum color contrast ratio thresholds _(1366×768 normal, 390×844 normal)_

### texte coupé (3)

- **texte coupé** — `/rejoindre` — article#commercial > p.poste-num:nth-of-type(1) « 1 » — coupé par article#commercial « 1 Au cœur du terrain Commercial Vous rencontrez le » _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **texte coupé** — `/rejoindre` — article#manager > p.poste-num:nth-of-type(1) « 2 » — coupé par article#manager « 2 Accompagner votre équipe Manager Vous recrutez,  » _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **texte coupé** — `/rejoindre` — article#adv > p.poste-num:nth-of-type(1) « 3 » — coupé par article#adv « 3 Au cœur des ventes ADV Vous veillez à la qualité » _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_

### section sans effet au défilement (1)

- **section sans effet au défilement** — `/vie-chez-stratygo` — section#suite.fin-carte.conteneur — aucun élément data-effet (bibliothèque : data-anime="lignes|mots|lettres|cascade|rideau", data-fx ; ou petite animation du projet marquée data-effet) _(1366×768 normal, 390×844 normal)_

## À regarder

### « à compléter » visible (3)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `metiers.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `rejoindre.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### visuel provisoire encore en place (1)

- **visuel provisoire encore en place** — 10 image(s) : grok/accueil-ouverture, grok/rejoindre-ouverture, grok/metiers-ouverture, grok/vie-ouverture, grok/vie-tournee, grok/metiers-telecoms, grok/metiers-energie, grok/metiers-domotique… (poser les vraies images puis relancer produire.mjs)

### beauté des images (1)

- **beauté des images** — 10 image(s) sans note de beauté dans plan-images.json (« beaute » de 1 à 5, puis produire.mjs) : grok/accueil-ouverture, grok/rejoindre-ouverture, grok/metiers-ouverture, grok/vie-ouverture, grok/vie-tournee, grok/metiers-telecoms, grok/metiers-energie, grok/metiers-domotique…

### section sans visuel (12)

- **section sans visuel** — `/contact` — section#formulaire « Votre message Stratygo sur les réseaux LinkedIn Fa » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/metiers` — section#methode « Comment nous travaillons 1 Recruter Nos managers r » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/metiers` — section#partenariat « Confier une campagne Votre secteur, votre besoin : » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/metiers` — section#references « Ils nous confient leur terrain Accréditation Free  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/rejoindre` — section#postes « Les postes 1 Au cœur du terrain Commercial Vous re » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **section sans visuel** — `/rejoindre` — section#attend « Ce qui vous attend Salaire Un salaire attractif, e » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **section sans visuel** — `/rejoindre` — section#carriere « Un plan de carrière, marche après marche. 1 Commer » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/rejoindre` — section#candidature « Postuler en trois étapes Deux minutes, et votre ca » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **section sans visuel** — `/rejoindre` — section#faq « Vos questions Quel contrat ? Comment suis-je payé  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **section sans visuel** — `/vie-chez-stratygo` — section#journee « Une journée, en quatre temps 1 Le brief L'équipe s » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/vie-chez-stratygo` — section#challenges « Les challenges Toute l'année, des challenges et de » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/vie-chez-stratygo` — section#suite « Prochaine étape : postuler. Voir les postes » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/contact` — dl.coordonnees > div:nth-of-type(3) > dd > a « contact@stratygo.fr » _(320×568 sansJs)_

### texte de contenu sous 13 px (ordinateur) (9)

- **texte de contenu sous 13 px (ordinateur)** — `/metiers` — section#debut > figure.media.ouv-metiers-bandeau > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/metiers` — article#telecoms > figure.media.metier-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/metiers` — article#energie > figure.media.metier-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/metiers` — article#domotique > figure.media.metier-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/metiers` — article#caritatif > figure.media.metier-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/rejoindre` — section#debut > figure.media.ouv-rejoindre-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/vie-chez-stratygo` — section#debut > figure.media.ouv-vie-bandeau > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/vie-chez-stratygo` — section#formation > div.conteneur.formation-grille > figure.media.formation-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/vie-chez-stratygo` — section#care > div.conteneur.care-grille > figure.media.care-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/vie-chez-stratygo` — écran différent à la même position après rechargement (5.8 %), voir comparaisons/rechargement-vie-chez-stratygo-*.png _(1366×768)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 6 étape(s) notée(s), 3949 min de travail pour 55 min de budget, 3913 min d’attente de l’utilisateur.
- Journal : « aperçu de l'accueil en films (attente de la réponse notée à part) » 3913 min pour 5 prévues.
- Audit rapide : étapes lourdes sur /contact, /metiers, /rejoindre, /vie-chez-stratygo.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture /contact (1366×768) : 2210 ms depuis le premier octet
- Ouverture /metiers (1366×768) : 2289 ms depuis le premier octet
- film de l'ouverture /metiers 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /rejoindre (1366×768) : 2304 ms depuis le premier octet
- film de l'ouverture /rejoindre 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /vie-chez-stratygo (1366×768) : 2263 ms depuis le premier octet
- film de l'ouverture /vie-chez-stratygo 1366×768 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /contact (390×844) : 2220 ms depuis le premier octet
- Ouverture /metiers (390×844) : 2302 ms depuis le premier octet
- Ouverture /rejoindre (390×844) : 2269 ms depuis le premier octet
- film de l'ouverture /rejoindre 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /vie-chez-stratygo (390×844) : 2249 ms depuis le premier octet
- film de l'ouverture /vie-chez-stratygo 390×844 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- bords de l’écran /vie-chez-stratygo 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 266 images d’intro, 9 de voile et 93 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Changements de hauteur /contact : aucun effet ScrollTrigger, rien à recalculer.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /metiers : aucune section épinglée ou plein écran.
- Tient dans l'écran /rejoindre : aucune section épinglée ou plein écran.
- Tient dans l'écran /vie-chez-stratygo : aucune section épinglée ou plein écran.
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 128, tâche la plus longue 0 ms
- Fluidité /metiers 1366×768 (molette) : 0 % d'images lentes sur 287, tâche la plus longue 0 ms
- Fluidité /rejoindre 1366×768 (molette) : 0 % d'images lentes sur 235, tâche la plus longue 0 ms
- Fluidité /vie-chez-stratygo 1366×768 (molette) : 0 % d'images lentes sur 228, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1363, tâche la plus longue 0 ms
- Fluidité /metiers 390×844 (doigt) : 0 % d'images lentes sur 1347, tâche la plus longue 0 ms
- Fluidité /rejoindre 390×844 (doigt) : 0 % d'images lentes sur 1340, tâche la plus longue 0 ms
- Fluidité /vie-chez-stratygo 390×844 (doigt) : 0 % d'images lentes sur 1350, tâche la plus longue 0 ms
- mouvement /contact 1366×768 : 2 section(s) sur 2 bougent au défilement
- mouvement /metiers 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement /rejoindre 1366×768 : 6 section(s) sur 6 bougent au défilement
- mouvement /vie-chez-stratygo 1366×768 : 6 section(s) sur 7 bougent au défilement
- mouvement /contact 390×844 : 2 section(s) sur 2 bougent au défilement
- mouvement /metiers 390×844 : 5 section(s) sur 5 bougent au défilement
- mouvement /rejoindre 390×844 : 6 section(s) sur 6 bougent au défilement
- mouvement /vie-chez-stratygo 390×844 : 6 section(s) sur 7 bougent au défilement
- Vitesse /contact : 0.23 s de calcul au chargement (téléphone ralenti).
- Vitesse /metiers : 0.31 s de calcul au chargement (téléphone ralenti).
- Vitesse /rejoindre : 0.50 s de calcul au chargement (téléphone ralenti).
- Vitesse /vie-chez-stratygo : 0.64 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --seulement=fichiers,mesures,mouvement
```
