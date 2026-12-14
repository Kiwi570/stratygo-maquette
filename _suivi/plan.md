# Plans · Stratygo · direction A « La tournée »

Palette : fond #EDF1F2 (ciel du Nord) · cartes #FFFFFF · bande #26282B · accent #C8232C (blanc dessus 5,6:1) · brique #9E3B26 (dessin seulement) · texte #1F2124, doux #4F565C.
Polices : Zilla Slab 600/700 (titres unis, très grands, sans mot en couleur) · Inter Tight 400/600 (texte).
Voile : « rideau » ? non (deux des trois dernières) → **glisse** habillé : panneau ciel qui monte, porte rouge stylisée au centre (le monogramme S). Objet d'ouverture : la porte sur la photo d'ouverture (accueil), le badge (rejoindre), le grand chiffre (métiers), la tasse (vie), l'épingle du plan (contact).

## Plan du site (v1)
| Page | Ouverture | Sections |
|---|---|---|
| Accueil `/` | plein cadre photo (commercial de dos qui sonne), titre à gauche, chiffres en bas | 1 ouverture · 2 chiffres · 3 **La tournée** (moment, remplace « Nos métiers ») · 4 Pourquoi nous rejoindre · 5 La journée (vraie photo équipe + citation) · 6 Trois postes · 7 Pour les marques · 8 Care by Stratygo · 9 grand appel final (véhicule) |
| Rejoindre l'équipe `/rejoindre` | scindée : photo badge à gauche, titre « Trois postes. Un CDI pour chacun. » et trois onglets à droite | postes détaillés (onglets) · ce qui vous attend (liste + panneau) · plan de carrière (escalier tracé) · candidature en 3 étapes (simulée) · questions fréquentes · appel court |
| Nos métiers `/metiers` | grand chiffre « 83 000 » ventes par an, puis bandeau rue au crépuscule | quatre métiers (photo et texte alternés) · notre méthode (5 étapes tracées) · ils nous confient leur terrain (logos, accréditations, membres) · demande de partenariat (2 étapes) · carte de fin « 380 vendeurs » |
| La vie chez Stratygo `/vie-chez-stratygo` | grand titre puis bandeau (brief du matin, café) | la journée (frise brief → café → tournée) · la formation (manager, intégration) · les challenges (billets) · l'équipe (vraie photo, citation) · Care by Stratygo · carte de fin « Prochaine étape » |
| Contact `/contact` | scindée : titre + coordonnées à gauche, plan schématique animé à droite | formulaire (objet : candidature, partenariat, autre ; prérempli) · accès et réseaux |
| 404 | image porte close | « Personne n'a ouvert. » + liens |

## Le moment : La tournée (accueil, section 3, `data-moment`)
Phrase : Le visiteur fait marcher le commercial de porte en porte dans une rue de maisons de briques dessinée en code. Il comprend les quatre métiers et pour qui Stratygo frappe (la fibre Free, le gaz et l'électricité Eni Plenitude, le thermostat connecté Tiko, la collecte de dons pour l'association Valentin Haüy), puis, au retour à l'agence, 380 vendeurs, 13 agences, 76 arrondissements, 83 000 ventes par an. Il peut ensuite choisir son poste ou confier une campagne.
- Famille : le trajet · forme : scène au défilement · ~3,5 écrans · remplace « Nos métiers ».
- Ordinateur : cadre collant 100svh ; la rue (SVG, deux plans : façades + trottoir) glisse vers la gauche ; le commercial (silhouette en polo marron) marche au centre, jambes animées selon la vitesse ; à chaque porte : la porte s'ouvre (battant en perspective), une fiche monte au-dessus (métier, partenaire, une phrase) ; carnet de tournée en haut à droite : « Porte 1 sur 4 » + quatre cases qui se cochent ; départ : l'agence « Brief et café » ; arrivée : l'agence, les quatre chiffres.
- Téléphone : même scène, rue plus haute (dessin en `slice`), une porte par écran, fiche en haut.
- Sans JavaScript : quatre fiches en liste + la rue en image fixe.

## Plan d'animation
Intro (≈2 s) : 0 s fond ciel, monogramme S au centre ; 0,4 s la flèche rouge du S se trace ; 0,9 s « stratygo » apparaît, le panneau glisse vers la porte de la photo (versObjet) ; 1,4 s s'ouvre en cercle sur la porte ; 1,6 s les lignes du titre montent ; 2 s boutons et chiffres. Une action accélère, deux la passent.
Boucle du premier écran : la photo respire (échelle 1 → 1,04, 9 s) et un halo « toc » part de la sonnette toutes les 4 s.

Accueil, section par section :
1. Ouverture : titre en lignes, boucle halo `toc-toc`.
2. Chiffres : compteurs (`compteurs`), soulignés rouges qui se tracent.
3. La tournée : le moment.
4. Pourquoi nous rejoindre : cascade + 4 petites animations : `sans-plafond` (jauge qui crève le haut de sa carte), `podium` (trophée qui monte), `signature` (la signature du CDI s'écrit), `escalier` (trois marches qui se tracent).
5. La journée : photo équipe en parallaxe, `cafe` (vapeur en boucle), citation mot à mot.
6. Trois postes : `badges` (trois badges qui descendent au bout de leur cordon et se balancent).
7. Pour les marques : `tampons` (logos qui se posent comme des tampons sur un carnet).
8. Care : `coeur` (le cœur se remplit au défilement).
9. Appel final : `voiture` (la photo du véhicule arrive en glissant et freine).

Pages intérieures : ouvertures `badge` (rejoindre), `chiffre-roule` (métiers), `tasses` (vie), `epingle` (contact) ; puis `onglets-postes`, `escalier-carriere`, `etapes-candidature`, `methode` (trait qui relie les 5 étapes), `billets` (les billets des challenges se retournent), `frise-journee`, `plan-trace`.
Voile : glisse (ciel + porte rouge au centre).
