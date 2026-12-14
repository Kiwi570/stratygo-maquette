# Rapport d’audit

Projet : `stratygo-maquette` · 14/12/2026 19:14:07 · 14 min · 6 page(s) · audit standard

## Résumé

- Statut : **4 échec(s)**
- Passe : `20261214-190014-standard` · version ?v=1
- Échecs : **4**
- À regarder : **17**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (66), balayage (5), films d’ouverture (8), films de transition (8), bords de l’écran (5), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (9), liens vers la page en cours (5), changements de hauteur (4), fluidité (8), défilement selon l’appareil (5), mouvement (8), effets du plan (20), souris immobile (2), vitesse (5), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261211-221616-rapide | rapide | toutes | toutes | 7 | 12 | 1 | échecs |
| 20261214-153434-rapide-cible | rapide | /rejoindre,/metiers,/vie-chez-stratygo,/contact | toutes | 15 | 28 | 1 | échecs |
| 20261214-154536-rapide-cible-partiel | rapide | /,/rejoindre,/metiers,/vie-chez-stratygo,/contact | fichiers, mesures, mouvement | 7 | 17 | 0 | échecs |
| **20261214-190014-standard** (celle-ci) | standard | toutes | toutes | 4 | 17 | 1 | échecs |

## Échecs

### textes qui se chevauchent (2)

- **textes qui se chevauchent** — `/` — article.fiche.fiche--fin:nth-of-type(6) > ul.fiche-chiffres > li:nth-of-type(1) > b « 380 » — avec article.fiche.fiche--fin:nth-of-type(6) > ul.fiche-chiffres > li:nth-of-type(2) > b « 13 » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/` — article.fiche.fiche--fin:nth-of-type(6) > ul.fiche-chiffres > li:nth-of-type(3) > span « arrondissements » — avec article.fiche.fiche--fin:nth-of-type(6) > ul.fiche-chiffres > li:nth-of-type(4) > span « ventes par an » _(1366×768 sansJs)_

### débordement horizontal (1)

- **débordement horizontal** — `/` — page large de 337 px — largeurs : 320 à 760 px (12 largeurs) _(balayage 320–1920 normal)_

### lien profond (1)

- **lien profond** — `/ → /metiers#partenariat` — section pas en haut de l'écran (3799 px) _(1366×768 lien profond)_

## À regarder

### « à compléter » visible (3)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `metiers.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `rejoindre.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (11)

- **section sans visuel** — `/` — section#postes « Trois façons d'entrer Trois postes, un CDI pour ch » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/` — section#marques « Pour les marques Vous cherchez une force de vente  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/` — section#tournee « La tournée Départ À l'agence Départ en équipe L'éq » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 sansJs)_
- **section sans visuel** — `/contact` — section#formulaire « Votre message Stratygo sur les réseaux LinkedIn Fa » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/metiers` — section#references « Ils nous confient leur terrain Accréditation Free  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **section sans visuel** — `/metiers` — section#partenariat « Confier une campagne Votre secteur, votre besoin : » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/rejoindre` — section#postes « Les postes Au cœur du terrain Commercial Vous renc » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/rejoindre` — section#attend « Ce qui vous attend Salaire Un salaire attractif, e » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/rejoindre` — section#candidature « Postuler en trois étapes Deux minutes, et votre ca » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/rejoindre` — section#faq « Vos questions Quel contrat ? Comment suis-je payé  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/vie-chez-stratygo` — section#suite « Prochaine étape : postuler. Voir les postes » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/contact` — dl.coordonnees > div:nth-of-type(3) > dd > a « contact@stratygo.fr » _(844×390 normal)_

### retour avant : changement brusque (2)

- **retour avant : changement brusque** — `/rejoindre` — à 70 ms (différence 37 %) (films/retour-avant-1366.png) _(1366×768 retour avant)_
- **retour avant : changement brusque** — `/rejoindre` — à 75 ms (différence 38 %) (films/retour-avant-390.png) _(390×844 retour avant)_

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
- Journal v1 : 8 étape(s) notée(s), 4155 min de travail pour 55 min de budget, 4101 min d’attente de l’utilisateur.
- Journal : « aperçu de l'accueil en films (attente de la réponse notée à part) » 3913 min pour 5 prévues.
- Audit standard : étapes lourdes sur /, /metiers, /rejoindre, /vie-chez-stratygo.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2787 ms depuis le premier octet
- film de l'ouverture / 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /metiers (1366×768) : 2317 ms depuis le premier octet
- film de l'ouverture /metiers 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /rejoindre (1366×768) : 2294 ms depuis le premier octet
- Ouverture /vie-chez-stratygo (1366×768) : 2260 ms depuis le premier octet
- Ouverture / (390×844) : 2669 ms depuis le premier octet
- Ouverture /metiers (390×844) : 2335 ms depuis le premier octet
- Ouverture /rejoindre (390×844) : 2274 ms depuis le premier octet
- Ouverture /vie-chez-stratygo (390×844) : 2268 ms depuis le premier octet
- bords de l’écran / 1920×1080 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 293 images d’intro, 9 de voile et 111 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /metiers : aucune section épinglée ou plein écran.
- Tient dans l'écran /rejoindre : aucune section épinglée ou plein écran.
- Tient dans l'écran /vie-chez-stratygo : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 387, tâche la plus longue 0 ms
- Fluidité /metiers 1366×768 (molette) : 0 % d'images lentes sur 290, tâche la plus longue 0 ms
- Fluidité /rejoindre 1366×768 (molette) : 0 % d'images lentes sur 241, tâche la plus longue 0 ms
- Fluidité /vie-chez-stratygo 1366×768 (molette) : 0 % d'images lentes sur 189, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1362, tâche la plus longue 0 ms
- Fluidité /metiers 390×844 (doigt) : 0 % d'images lentes sur 1349, tâche la plus longue 0 ms
- Fluidité /rejoindre 390×844 (doigt) : 0 % d'images lentes sur 1348, tâche la plus longue 0 ms
- Fluidité /vie-chez-stratygo 390×844 (doigt) : 0 % d'images lentes sur 1343, tâche la plus longue 0 ms
- mouvement / 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement /metiers 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement /rejoindre 1366×768 : 6 section(s) sur 6 bougent au défilement
- mouvement /vie-chez-stratygo 1366×768 : 6 section(s) sur 6 bougent au défilement
- mouvement / 390×844 : 7 section(s) sur 7 bougent au défilement
- mouvement /metiers 390×844 : 5 section(s) sur 5 bougent au défilement
- mouvement /rejoindre 390×844 : 6 section(s) sur 6 bougent au défilement
- mouvement /vie-chez-stratygo 390×844 : 6 section(s) sur 6 bougent au défilement
- Vitesse / : 0.48 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.25 s de calcul au chargement (téléphone ralenti).
- Vitesse /metiers : 0.33 s de calcul au chargement (téléphone ralenti).
- Vitesse /rejoindre : 0.35 s de calcul au chargement (téléphone ralenti).
- Vitesse /vie-chez-stratygo : 0.35 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --seulement=fichiers,mesures,parcours
```
