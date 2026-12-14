# Rapport d’audit

Projet : `stratygo-maquette` · 14/12/2026 15:47:53 · 2 min · 5 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /,/rejoindre,/metiers,/vie-chez-stratygo,/contact (étapes : fichiers, mesures, mouvement)

## Résumé

- Statut : **7 échec(s)**
- Passe : `20261214-154536-rapide-cible-partiel` · version ?v=1
- Échecs : **7**
- À regarder : **17**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (30), mouvement (10), effets du plan (21), souris immobile (2)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261211-221616-rapide | rapide | toutes | toutes | 7 | 12 | 1 | échecs |
| 20261214-153434-rapide-cible | rapide | /rejoindre,/metiers,/vie-chez-stratygo,/contact | toutes | 15 | 28 | 1 | échecs |
| **20261214-154536-rapide-cible-partiel** (celle-ci) | rapide | /,/rejoindre,/metiers,/vie-chez-stratygo,/contact | fichiers, mesures, mouvement | 7 | 17 | 0 | échecs |

## Échecs

### image de partage (5)

- **image de partage** — `contact.html` — fichier introuvable : /assets/partage/contact-fr.jpg
- **image de partage** — `index.html` — fichier introuvable : /assets/partage/accueil-fr.jpg
- **image de partage** — `metiers.html` — fichier introuvable : /assets/partage/metiers-fr.jpg
- **image de partage** — `rejoindre.html` — fichier introuvable : /assets/partage/rejoindre-fr.jpg
- **image de partage** — `vie-chez-stratygo.html` — fichier introuvable : /assets/partage/vie-chez-stratygo-fr.jpg

### texte coupé (2)

- **texte coupé** — `/` — section#debut > figure.media.hero-media > figcaption.mention-ia « Illustration générée » — coupé par section#debut « Illustration générée Force de vente en porte-à-por » _(1366×768 normal, 390×844 normal)_
- **texte coupé** — `/` — section#debut > figure.media.hero-media > figcaption.mention-ia « Illustration générée » — coupé par section#debut « Illustration générée Une porte, puis une autre. Pu » _(844×390 normal)_

## À regarder

### « à compléter » visible (3)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `metiers.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `rejoindre.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### visuel provisoire encore en place (1)

- **visuel provisoire encore en place** — 10 image(s) : grok/accueil-ouverture, grok/rejoindre-ouverture, grok/metiers-ouverture, grok/vie-ouverture, grok/vie-tournee, grok/metiers-telecoms, grok/metiers-energie, grok/metiers-domotique… (poser les vraies images puis relancer produire.mjs)

### beauté des images (1)

- **beauté des images** — 10 image(s) sans note de beauté dans plan-images.json (« beaute » de 1 à 5, puis produire.mjs) : grok/accueil-ouverture, grok/rejoindre-ouverture, grok/metiers-ouverture, grok/vie-ouverture, grok/vie-tournee, grok/metiers-telecoms, grok/metiers-energie, grok/metiers-domotique…

### section sans visuel (11)

- **section sans visuel** — `/` — section#postes « Trois façons d'entrer Trois postes, un CDI pour ch » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/` — section#marques « Pour les marques Vous cherchez une force de vente  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/` — section#tournee « La tournée Départ À l'agence Départ en équipe L'éq » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 sansJs)_
- **section sans visuel** — `/contact` — section#formulaire « Votre message Stratygo sur les réseaux LinkedIn Fa » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 390×844 sansJs, 844×390 normal, 320×568 sansJs, 1366×768 normal, 390×844 sansWebgl)_
- **section sans visuel** — `/metiers` — section#references « Ils nous confient leur terrain Accréditation Free  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/metiers` — section#partenariat « Confier une campagne Votre secteur, votre besoin : » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/rejoindre` — section#postes « Les postes Au cœur du terrain Commercial Vous renc » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/rejoindre` — section#attend « Ce qui vous attend Salaire Un salaire attractif, e » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/rejoindre` — section#candidature « Postuler en trois étapes Deux minutes, et votre ca » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/rejoindre` — section#faq « Vos questions Quel contrat ? Comment suis-je payé  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/vie-chez-stratygo` — section#suite « Prochaine étape : postuler. Voir les postes » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 844×390 normal, 1366×768 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/contact` — dl.coordonnees > div:nth-of-type(3) > dd > a « contact@stratygo.fr » _(844×390 normal)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 6 étape(s) notée(s), 3949 min de travail pour 55 min de budget, 3913 min d’attente de l’utilisateur.
- Journal : « aperçu de l'accueil en films (attente de la réponse notée à part) » 3913 min pour 5 prévues.
- Audit rapide : étapes lourdes sur /, /contact, /metiers, /rejoindre, /vie-chez-stratygo.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- mouvement / 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement /contact 1366×768 : 2 section(s) sur 2 bougent au défilement
- mouvement /metiers 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement /rejoindre 1366×768 : 6 section(s) sur 6 bougent au défilement
- mouvement /vie-chez-stratygo 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement / 390×844 : 7 section(s) sur 7 bougent au défilement
- mouvement /contact 390×844 : 2 section(s) sur 2 bougent au défilement
- mouvement /metiers 390×844 : 5 section(s) sur 5 bougent au défilement
- mouvement /rejoindre 390×844 : 6 section(s) sur 6 bougent au défilement
- mouvement /vie-chez-stratygo 390×844 : 7 section(s) sur 7 bougent au défilement

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --seulement=fichiers,mesures
```
