# Musiques de bibliothèque

Depuis le 13/11/2026, un post peut porter un morceau lo-fi de **Mixkit** (mixkit.co/free-stock-music) au lieu d'une piste composée par `outils/musique.mjs`. TanPib trouvait la piste composée du Reel d'ouverture de la bêta « vraiment BOF » et a demandé une bibliothèque en ligne.

## La licence

« Mixkit Stock Music Free License », lue sur mixkit.co/license le 13/11/2026 :

- **autorisé** : les posts vidéo sur les réseaux sociaux, les publicités en ligne, les vidéos YouTube, les podcasts, en usage commercial ou non, gratuitement, sans crédit à afficher ;
- **interdit** : les CD et DVD, la télévision et la radio, les jeux vidéo ; remixer un morceau ou l'intégrer à une piste uniquement musicale ; le revendiquer ou l'enregistrer auprès d'un service de gestion de droits ;
- en cas de réclamation de droits sur une plateforme : transmettre le détail à team@mixkit.co.

Conséquence pour ce dépôt, qui est public : **le fichier audio n'y entre jamais**. Il est téléchargé dans `musiques/` (ignoré par git) et ne sort que mixé dans une vidéo.

## S'en servir

```sh
sh outils/piste.sh 767                      # télécharge musiques/mixkit-767.mp3 et affiche son chemin
sh outils/accroche.sh <vidéo sans accroche> <entrée> "$(sh outils/piste.sh 767)" videos/<date>-<slug>.mp4
sh outils/accroche.sh <vidéo sans accroche> <entrée> "$(sh outils/piste.sh 763)@31.75" videos/<date>-<slug>.mp4   # à partir de 31,75 s
sh outils/mixer.sh <vidéo> "$(sh outils/piste.sh 135)" <sortie.mp4>   # remixe une vidéo déjà montée
```

Le numéro est celui de l'adresse du morceau sur Mixkit. Le mixage reste le même que pour nos pistes : environ −18 LUFS, fondu d'entrée et de sortie.

## Avis de TanPib

Jusqu'au 21/12/2026, chaque morceau a été choisi d'après des mesures (tempo, volume, part de grave), sans être écouté par TanPib. Le 21/12, il a demandé à choisir lui-même. La page « Choix des musiques » (https://claude.ai/artifact/7RGQTZGoHr9UAVnr18q21b) propose un extrait de 20 s de chacun des 219 morceaux téléchargés. L'extrait part du début conseillé, et tous les extraits sont au même volume. Les morceaux des prochains posts sont en tête de liste. Il classe chaque morceau dans la collection `pistes` (doc = numéro Mixkit), avec la `note` `adore`, `ok` ou `non` et une `remarque`.

Ce que chaque note entraîne :

- `adore` : le morceau est préféré pour les nouveaux Reels.
- `ok` : il reste utilisable, plutôt pour les stories et les diaporamas.
- `non` : il est remplacé dans chaque post à venir qui l'utilise, en commençant par les plus proches. Cela vaut pour la vidéo, la story, le diaporama TikTok, les médias du calendrier et les posts Metricool déjà programmés. Il n'est plus jamais choisi.

**Un style par famille de posts** (TanPib, 21/12/2026 : « des propals plutôt orientées fonction du type de post… qu'on puisse associer un style musical à un type de post »). L'onglet « Par type de post » de la page regroupe les 40 types de `TYPES.md` en 9 familles. Chaque famille a un style décrit et 6 morceaux proposés :

| Famille | Types | Style proposé |
|---|---|---|
| Les chiffres | 2, 4, 32, 33, 34, 35, 36, 39 | lo-fi hip-hop régulier, sérieux sans être froid |
| Les jeux | 3, 6, 8, 14, 27, 30, 37 | groove joueur, un peu de tension, plus rythmé |
| Les récits | 13, 19, 20, 22, 23, 31, 38 | jazz lo-fi nocturne et chaud, contemplatif |
| Les explications | 1, 5, 17, 18, 21, 25 | chill posé et clair, très régulier |
| Le classeur | 7, 24, 26, 40 | doux, rêveur, mélodique |
| La marque BoostZ | 9, 10, 11, 12 | propre, lumineux, optimiste, presque sans grain |
| L'humour | 28 | léger, malicieux, sautillant |
| L'actu | 15, 29 | tonique, ça avance |
| Les fêtes | 16 | le morceau de la fête (Noël : clochettes et jazz doux) |

Ses choix vont dans la collection `styles` (doc = famille) : `etat` vaut `oui` ou `non`, `retenues` liste les numéros Mixkit retenus pour ce style, et `remarque` donne ce qu'il voudrait entendre à la place. Quand un style a des morceaux retenus, chaque post de ses types prend l'un d'eux, en alternant pour ne pas répéter le même morceau deux posts de suite. Un style `non` reçoit 6 nouvelles propositions d'après sa remarque.

La tâche « avis, programmation et production » lit ces notes et ces styles, et les reporte ci-dessous.

| N° | Avis | Remarque | Le |
|---|---|---|---|
| 27 | J'adore |  | 21/12/2026 |
| 135 | J'adore |  | 21/12/2026 |
| 443 | J'adore |  | 21/12/2026 |
| 737 | J'adore |  | 21/12/2026 |
| 741 | J'adore |  | 21/12/2026 |
| 766 | J'adore |  | 21/12/2026 |
| 97 | Ça passe |  | 21/12/2026 |
| 103 | Ça passe |  | 21/12/2026 |
| 104 | Ça passe |  | 21/12/2026 |
| 149 | Ça passe |  | 21/12/2026 |
| 150 | Ça passe |  | 21/12/2026 |
| 257 | Ça passe |  | 21/12/2026 |
| 282 | Ça passe |  | 21/12/2026 |
| 427 | Ça passe |  | 21/12/2026 |
| 503 | Ça passe |  | 21/12/2026 |
| 739 | Ça passe |  | 21/12/2026 |
| 746 | Ça passe |  | 21/12/2026 |
| 751 | Ça passe |  | 21/12/2026 |
| 763 | Ça passe |  | 21/12/2026 |
| 786 | Ça passe |  | 21/12/2026 |
| 985 | Ça passe |  | 21/12/2026 |
| 1009 | Ça passe |  | 21/12/2026 |
| 100 | Non |  | 21/12/2026 |
| 101 | Non |  | 21/12/2026 |
| 102 | Non |  | 21/12/2026 |
| 159 | Non |  | 21/12/2026 |
| 175 | Non |  | 21/12/2026 |
| 234 | Non |  | 21/12/2026 |
| 735 | Non |  | 21/12/2026 |
| 738 | Non |  | 21/12/2026 |
| 740 | Non |  | 21/12/2026 |
| 743 | Non |  | 21/12/2026 |
| 744 | Non |  | 21/12/2026 |
| 750 | Non |  | 21/12/2026 |
| 754 | Non |  | 21/12/2026 |
| 755 | Non |  | 21/12/2026 |
| 765 | Non |  | 21/12/2026 |
| 788 | Non |  | 21/12/2026 |
| 1023 | Non |  | 21/12/2026 |

## Les morceaux

Tempo et entrée de la batterie mesurés sur le fichier (analyse du 13/11/2026), ambiance d'après les étiquettes de Mixkit.

| N° | Titre | Auteur | Tempo | Début conseillé | Ambiance | Utilisé dans |
|---|---|---|---|---|---|---|
| 767 | Lo-Fi 05 | Lily J | 85 BPM | 0 s | détendu, positif | essai A du Reel du 14/11, non retenu ; story du radar des scellés du 25/11 ; story du 06/12 (Un mois après n° 1), à partir de 24 s ; story du 19/12 à 18 h (Lexique n° 2) |
| 763 | Lo-Fi 01 | Lily J | 75 BPM | 31,75 s (la basse entre à 32 s) | détendu, chaleureux | essai B du Reel du 14/11, non retenu ; Reel et story du 09/12 (Plus cher ou moins cher ? Dragon Ball) ; story du 31/12 (agenda de janvier), à partir de 31,75 s |
| 135 | Sleepy Cat | Alejandro Magaña (A. M.) | 67,5 BPM | 0 s | posé, mélodique | **Reel et story du 14/11** (ouverture de la bêta), choisi par TanPib le 13/11 parmi trois essais ; story du 27/12 à 18 h (guide des scellés Magic) |
| 764 | Lo-Fi 02 | Lily J | 82 BPM | 23 s (la batterie entre à 23,5 s) | détendu, un peu décalé | Reel et story du 19/12 (Même carte, trois langues), à partir de 23 s |
| 97 | Dim The Lights | Ahjay Stelino | 70 BPM | 0 s | détendu, insistant | Reel et story du 21/11 (OP18 et Icons) ; story du 21/12 à 18 h (Mythe ou réalité, Yu-Gi-Oh!) ; ~~Reel et story du 19/03/2027 à 18 h (Fonction à la loupe : la cote par langue, Pokémon), choisi au contrôle du 17/12~~ : post refait en version appli le 18/12, avec la n° 225 |
| 282 | Sweet September | Arulo | 76 BPM | 11 s | calme, hip-hop doux | story du 01/12 (cotes qui bougent n° 2) ; story du 22/12 (L’histoire du Black Lotus), à partir de 11 s |
| 766 | Lo-Fi 04 | Lily J | à mesurer | 45 s (43 s d’introduction) | détendu | story du 29/12 (Les raretés, Yu-Gi-Oh!), à partir de 45 s |
| 738 | Hip Hop 02 | Lily J | 65 BPM (mesuré) | 0 s | hip-hop doux, régulier | Reel et story du 22/12 à 18 h (1 chance sur 288, One Piece) ; Reel et story du 27/03/2027 à 18 h (Le quiz Lorcana), choisi au contrôle du 17/12 |
| 1009 | Slow Walk | Michael Ramir C. | 89 BPM (mesuré) | 20 s (le morceau s'installe vers 20 s) | calme, posé | story du 25/12 à 18 h (Tu préfères ? n° 1) |
| 739 | Hip Hop 03 | Lily J | 63 BPM (mesuré) | 10 s | hip-hop doux, sombre | story du 28/12 (Le radar des scellés n° 2, One Piece) |
| 740 | Hip Hop 04 | Lily J | non mesuré | 0 s (plein dès le début) | hip-hop doux | Reel et story du 29/12 à 18 h (Choisis ton combattant, Dragon Ball) |
| 737 | Hip Hop 01 | Lily J | non mesuré | 5 s (le rythme entre vers 5 s) | hip-hop doux | Reel et story du 26/12 à 18 h (Plus cher ou moins cher ? n° 2, Warcraft), à partir de 5 s |
| 503 | Christmas Jazz | Diego Nava | non mesuré | 0 s (plein dès 1 s) | Noël, magique, clochettes et contrebasse (pas lo-fi, morceau de fête doux) | Reel et story du 23/12 à 18 h (Le classeur à thème, page Noël) |
| 985 | Christmas Lullaby | Michael Ramir C. | non mesuré | 5 s (les 5 premières secondes sont presque muettes) | Noël, berceuse, clochettes et clavier (pas lo-fi, doux) | Reel et story du 25/12 (Joyeux Noël de la part de BoostZ), à partir de 5 s |
| 101 | Smooth Grooves | Ahjay Stelino | non mesuré | 0 s (plein dès le début) | hip-hop doux, posé | Reel et story du 06/01 à 18 h (Choisis ton combattant, Alliance ou Horde, Warcraft) |
| 104 | These Nights | Ahjay Stelino | non mesuré | 0 s (plein dès le début) | chillout, nocturne | Reel et story du 07/01 à 18 h (Erreurs d’impression, Summer Magic) |
| 750 | Relaxation 04 | Lily J | non mesuré | 0 s | chillout, détendu | story du 08/01 (Lexique n° 3, Yu-Gi-Oh!) |
| 27 | Serene Moments | Ahjay Stelino | non mesuré | 0 s | chillout, serein | story du 11/01 (guide des scellés Magic, partie 2 : les decks Commander) |
| 150 | A Blue Day | Alejandro Magaña (A. M.) | non mesuré | 0 s | chillout, calme | story du 06/01 (Mythe ou réalité, Dragon Ball) |
| 257 | Eyes in the Puddle | Arulo | non mesuré | 10 s (les 10 premières secondes sont très douces) | hip-hop doux | story du 13/01 (L’histoire du Soldat du Lustre Noir en acier), à partir de 10 s |
| 765 | Lo-Fi 03 | Lily J | non mesuré | 0 s (plein dès le début) | détendu, lo-fi | story du 02/01 à 18 h (Analyse de carte, One Piece : Saint Shamrock dorée) |
| 746 | titre non relevé (série Lily J, entre Hip Hop 04 n° 740 et Relaxation 04 n° 750) | Lily J (d'après la série, à confirmer sur mixkit.co) | lent, environ 59 BPM (mesuré) | 20 s (le morceau s'étoffe vers 20 s) | lo-fi sombre et doux (spectre grave, mesuré ; le master le plus doux des quatre, −15,7 LUFS contre −10 pour 100, 102 et 103) | Reel et story du 11/01 à 18 h (Plus cher ou moins cher ? n° 3, Star Wars Unlimited), à partir de 20 s |
| 102 | titre non relevé (entre Smooth Grooves n° 101 et These Nights n° 104) | non relevé | environ 66-68 BPM (mesuré, contrôle du 16/12) | 0 s (plein dès le début) | sombre et grave (61 % de l'énergie sous 250 Hz sur les 7 premières secondes), régulier, rien d'agressif (mesuré, pas écouté) | story du 01/01 à 18 h (Le mur des prix, One Piece OP-18) |
| 103 | titre non relevé (entre Smooth Grooves n° 101 et These Nights n° 104) | non relevé | lent, environ 53 BPM (ou 106 en double temps, mesuré le 16/12) | **4,5 s : les 4,5 premières secondes sont muettes** (mesuré le 16/12 : la story du 03/01 était muette jusqu'à 4,5 s, refaite à partir de 4,5 s) | doux, médium (mesuré, pas écouté) | story du 03/01 (Le mur des prix, Yu-Gi-Oh! Glorious Victors), à partir de 4,5 s |
| 100 | titre non relevé (avant Smooth Grooves n° 101) | non relevé | environ 65 BPM (ou 99, mesuré le 16/12) | 0 s (plein dès le début) | régulier, un peu plus clair que les autres, même profil que Smooth Grooves n° 101 (mesuré, pas écouté) | story du 16/01 (Analyse de carte, Lorcana : Ariel enchantée) |
| 443 | titre non relevé | non relevé | environ 78 BPM (mesuré) | 0 s | très doux et sombre (spectre grave, mesuré, pas écouté) | Reel et story du 02/01 (Le classeur à thème, page Glace) |
| 744 | titre non relevé (série Lily J, Hip Hop 01 à 04 = 737 à 740) | Lily J (d'après la série, à confirmer sur mixkit.co) | lent, environ 62 BPM (mesuré) | 0 s | hip-hop doux et lent (mesuré, pas écouté) | Reel et story du 04/01 à 18 h (L'histoire d'une carte : la Tortue de monte, Warcraft) |
| 741 | titre non relevé (série Lily J, Hip Hop 01 à 04 = 737 à 740) | Lily J (d'après la série, à confirmer sur mixkit.co) | environ 99 BPM (mesuré) | 0 s | hip-hop doux (mesuré, pas écouté) | story du 09/01 (Classeur panoramique n° 1, Star Wars Unlimited) |
| 234 | titre non relevé | non relevé | environ 70 BPM (mesuré) | 0 s | doux, feutré (mesuré, pas écouté) | story du 09/01 à 18 h (Zoom sur Samwise Didier, Warcraft) |
| 723 | Other World | non relevé | lent, environ 53 BPM (ou 106, mesuré le 16/12) | 9 s (les 9 premières secondes sont très douces) | chillout, planant (étiquette « chill » de Mixkit ; spectre très grave, mesuré, pas écouté) | Reel et story du 22/01 à 18 h (L'histoire d'une carte : l'Anneau Unique 1 sur 1, Magic), à partir de 9 s |
| 105 | See Line Funk | non relevé | environ 100 BPM (mesuré) | 0 s (plein dès le début) | chillout funky, régulier (étiquette « chill » de Mixkit, mesuré, pas écouté) | Reel et story du 29/01 à 18 h (Les types de collectionneurs : le chasseur de japonaises, le gradeur compulsif, le joueur, le nostalgique) |
| 988 | Day Dreamin' with U | non relevé | environ 84 BPM (mesuré) | 0 s | chillout très doux (master à −21 LUFS, le plus doux, mesuré, pas écouté) | story du 22/01 (Édito : « Collectionner, ce n'est pas spéculer. ») |
| 640 | Smooth Jazz | non relevé | environ 67 BPM (mesuré) | 9 s (le morceau s'installe vers 9 s) | jazz doux et grave (étiquette « chill » de Mixkit, mesuré, pas écouté) | story du 26/01 à 18 h (Zoom sur Nicholas Kole, Lorcana), à partir de 9 s |
| 747 | titre non relevé (série Lily J, avant Relaxation 04 n° 750) | Lily J (d'après la série, à confirmer sur mixkit.co) | non mesuré | 0 s (plein dès le début) | chillout, détendu (d'après la série « Relaxation », mesuré, pas écouté) | Reel et story du 24/01 à 18 h (Le quiz Pokémon n° 1) |
| 748 | titre non relevé (série Lily J, avant Relaxation 04 n° 750) | Lily J (d'après la série, à confirmer sur mixkit.co) | non mesuré | 0 s | chillout, détendu (master à −13,8 LUFS, plus doux que la moyenne ; mesuré, pas écouté) | ~~story du 25/01 à 18 h (Fonction à la loupe : ta collection Yu-Gi-Oh!)~~ : post refait le 18/12 en version appli (« ton profil de collectionneur », n° 195) |
| 749 | titre non relevé (série Lily J, entre Relaxation n° 747-748 et Relaxation 04 n° 750) | Lily J (d'après la série, à confirmer sur mixkit.co) | non mesuré | 0 s | doux et posé (−13,4 LUFS, aigus très bas : mesuré le 16/12, pas écouté) | Reel et story du 23/01 à 18 h (Zoom mystère n° 6, Lorcana : Elsa, Esprit de l'hiver) |
| 752 | titre non relevé (série Lily J, après Relaxation 04 n° 750) | Lily J (d'après la série, à confirmer sur mixkit.co) | non mesuré | 0 s | doux (−12,1 LUFS, mesuré le 16/12, pas écouté) | Reel et story du 31/01 à 18 h (Zoom mystère n° 7, Yu-Gi-Oh! : Magicien Sombre) |
| 751 | titre non relevé (série Lily J, après Relaxation 04 n° 750) | Lily J (d'après la série, à confirmer sur mixkit.co) | non mesuré | 0 s | doux, grave (−12,2 LUFS, mesuré le 16/12, pas écouté) | story du 24/01 (Le détail caché n° 2, One Piece : les bulles des Manga Rare) |
| 175 | Digital Clouds | Alejandro Magaña (A. M.) | non mesuré | 0 s | chillout, doux (mesuré, pas écouté) | Reel et story du 18/01 à 18 h (Choisis ton leader, One Piece) |
| 400 | C.B.P.D | Arulo | non mesuré | 0 s (le rythme s'installe vers 2 s) | hip-hop doux (mesuré, pas écouté ; préféré au n° 281 « Complicated », qui crêtait à 0 dB après mixage) | Reel et story du 30/01 (Choisis ta couleur, Magic) |
| 427 | New York | Arulo | non mesuré | 0 s | chillout (mesuré, pas écouté) | story du 20/01 à 18 h (Mythe ou réalité, la 1re édition, Pokémon) |
| 480 | Curiosity | Diego Nava | non mesuré | 0 s | chillout, curieux (mesuré, pas écouté) | story du 21/01 à 18 h (Lexique n° 4, Warcraft) |
| 152 | titre non relevé | non relevé | non mesuré | 0 s | doux (−13,1 LUFS sur les 30 premières secondes, mesuré le 16/12, pas écouté) | story du 28/01 à 18 h (Une carte, deux époques n° 1 : Luke Skywalker, Star Wars Unlimited) |
| 757 | titre non relevé (série Lily J d'après le numéro, à confirmer sur mixkit.co) | non relevé | environ 57 BPM (ou 114, mesuré le 16/12) | 0 s | doux, assez grave (−13,6 LUFS, 38 % de l'énergie sous 250 Hz ; mesuré, pas écouté) | ~~Reel et story du 02/02 à 18 h (Fonction à la loupe : ta collection Star Wars Unlimited)~~ : post refait le 18/12 en version appli (« la bonne impression », n° 179) |
| 758 | titre non relevé (série Lily J d'après le numéro, à confirmer sur mixkit.co) | non relevé | environ 75 BPM (mesuré le 16/12) | 0 s | doux, aigus et graves discrets (−12,5 LUFS, 14 % de l'énergie sous 250 Hz ; mesuré, pas écouté) | story du 02/02 (L'histoire d'une carte : la Fusée-de-néant X-51, Warcraft) |
| 759 | titre non relevé (série Lily J d'après le numéro, à confirmer sur mixkit.co) | non relevé | environ 71 BPM (mesuré le 16/12) | 0 s | très doux (−18,3 LUFS, le plus calme de la série ; mesuré, pas écouté) | Reel et story du 04/02 à 18 h (Yu-Gi-Oh! a 28 ans) |
| 761 | titre non relevé (série Lily J d'après le numéro, à confirmer sur mixkit.co) | non relevé | environ 86 BPM (mesuré le 16/12) | 0 s | doux, régulier (40 % de l'énergie sous 250 Hz ; mesuré, pas écouté) | story du 07/02 à 18 h (Classeur panoramique n° 2 : la Horde et l'Alliance, Warcraft) |
| 754 | titre non relevé (série Lily J d'après le numéro, à confirmer sur mixkit.co) | non relevé | non mesuré | 0 s | doux, peu d'aigus (−14 LUFS sur les 30 premières secondes, mesuré le 16/12, pas écouté) | story du 10/01 à 18 h (Protège ta collection, Yu-Gi-Oh!) |
| 755 | titre non relevé (série Lily J d'après le numéro, à confirmer sur mixkit.co) | non relevé | non mesuré | 0 s | doux, assez grave (−10,9 dB de moyenne, aigus très bas, mesuré le 16/12, pas écouté) | story du 12/01 (Pub BoostZ « Jeudi, tu pourras… ») |
| 772 | titre non relevé (série Lily J d'après le numéro, à confirmer sur mixkit.co) | non relevé | environ 67 BPM (mesuré le 16/12) | 0 s | doux (−10 LUFS sur 40 s, 30 % de l'énergie sous 250 Hz ; mesuré, pas écouté) | Reel et story du 08/02 à 18 h (Le quiz Magic) |
| 773 | titre non relevé (série Lily J d'après le numéro, à confirmer sur mixkit.co) | non relevé | environ 62 BPM (mesuré le 16/12) | 0 s | doux (−12,4 LUFS, 32 % de l'énergie sous 250 Hz ; mesuré, pas écouté) | story du 09/02 à 18 h (Le détail caché n° 3, Dragon Ball) |
| 109 | titre non relevé (FL Studio, 2018 d'après ses étiquettes) | non relevé | environ 70 BPM (mesuré le 16/12) | 0 s | léger et doux (−15,7 LUFS, 27 % de l'énergie sous 250 Hz ; mesuré, pas écouté) | Reel et story du 11/02 (Le classeur à thème, page Saint-Valentin) |
| 762 | titre non relevé (série Lily J d'après le numéro, à confirmer sur mixkit.co) | non relevé | environ 63 BPM (mesuré le 16/12) | 0 s | grave et sombre (−13,2 LUFS, 58 % de l'énergie sous 250 Hz ; mesuré, pas écouté) | Reel et story du 12/02 à 18 h (Zoom mystère n° 8, Dark Vador) |
| 743 | titre non relevé (série Lily J, Hip Hop 01 à 04 = 737 à 740) | Lily J (d'après la série, à confirmer sur mixkit.co) | non mesuré | 0 s | doux (−13,8 LUFS sur les 30 premières secondes, mesuré le 16/12, pas écouté) | story du 17/12 à 20 h 30 (Annonce d'extension : Yu-Gi-Oh! Pride and Soul, actu) |
| 760 | titre non relevé (série Lily J d'après le numéro, à confirmer sur mixkit.co) | non relevé | non mesuré | 0 s (plein dès le début) | doux (−17,1 LUFS sur les 30 premières secondes, mesuré le 16/12, pas écouté) | story du 17/12 à 13 h (Annonce : Star Wars arrive dans Magic, actu) |
| 742 | titre non relevé (série Lily J, Hip Hop 01 à 04 = 737 à 740) | Lily J (d'après la série, à confirmer sur mixkit.co) | non mesuré | 0 s | hip-hop doux (−11,8 LUFS sur les 30 premières secondes, mesuré le 16/12, pas écouté) | Reel et story du 21/02 (Choisis ton starter, Pokémon) |
| 745 | titre non relevé (série Lily J, Hip Hop 01 à 04 = 737 à 740) | Lily J (d'après la série, à confirmer sur mixkit.co) | non mesuré | 0 s | doux (−11,8 LUFS sur les 30 premières secondes, mesuré le 16/12, pas écouté) | story du 23/02 (Classeur panoramique n° 3 : les héros de Fusion World, Dragon Ball) |
| 753 | titre non relevé (série Lily J d'après le numéro, à confirmer sur mixkit.co) | non relevé | non mesuré | 0 s | doux (−10,1 LUFS sur les 30 premières secondes, mesuré le 16/12, pas écouté) | ~~story du 24/02 (Fonction à la loupe : ta collection Warcraft)~~ : post remplacé le 18/12 par « les missions du jour » (n° 226) |
| 770 | titre non relevé | non relevé | non mesuré | 0 s | doux, grave (−19,8 LUFS sur les 40 premières secondes, mesuré le 16/12, pas écouté) | Reel et story du 23/02/2027 à 18 h (Repère la contrefaçon : les signes d'une vraie enchantée, Lorcana) |
| 439 | titre non relevé | non relevé | non mesuré | 0 s (plein dès le début, mesuré) | chillout (liste « chill » de Mixkit, mesuré, pas écouté) | Reel et story du 25/02/2027 à 18 h (Le quiz Warcraft) |
| 1023 | titre non relevé | non relevé | non mesuré | 2 s (les 2 premières secondes sont très douces, mesuré) | chillout (liste « chill » de Mixkit, mesuré, pas écouté) | Reel et story du 26/02/2027 (Zoom mystère n° 9, le Black Lotus), à partir de 2 s |
| 183 | titre non relevé | non relevé | non mesuré | 4 s (presque muet avant 3 s, mesuré) | chillout (liste « chill » de Mixkit, mesuré, pas écouté) | Reel et story du 27/02/2027 (Thème : le Pokémon Day), à partir de 4 s |
| 331 | titre non relevé | non relevé | non mesuré | 0 s | chillout (liste « chill » de Mixkit, mesuré, pas écouté) | Reel et story du 28/02/2027 à 18 h (L'histoire d'une carte : Éxodia l'Interdit) |
| 769 | titre non relevé (série Lily J d'après le numéro, à confirmer sur mixkit.co) | non relevé | non mesuré | 0 s | très doux (−16,2 LUFS sur les 40 premières secondes, mesuré le 16/12, pas écouté) | Reel et story du 14/02/2027 (Thème : la Saint-Valentin, les duos des cartes) |
| 107 | titre non relevé | non relevé | non mesuré | 0 s | doux (−13,2 LUFS sur les 40 premières secondes, mesuré le 16/12, pas écouté) | story du 15/02/2027 à 18 h (Zoom sur Ken Sugimori, Pokémon) |
| 645 | titre non relevé | non relevé | non mesuré | 2,2 s (la piste s’ouvre sur 2,19 s de silence : à 0 s, le Reel et la story commençaient muets ; corrigé au contrôle qualité du 16/12) | doux (−13,1 LUFS sur les 40 premières secondes, mesuré le 16/12, pas écouté ; préféré au n° 771, qui crêtait à 0 dB après mixage) | Reel et story du 17/02/2027 (L'histoire d'une carte : le Luffy Gear 5 manga, One Piece) |
| 485 | titre non relevé | non relevé | non mesuré | 0 s | doux (−11,7 LUFS sur les 40 premières secondes, mesuré le 16/12, pas écouté) | Reel et story du 18/02/2027 à 18 h (Pub BoostZ : regarde sa cote avant d'ouvrir) |
| 774 | titre non relevé (série Lily J d'après le numéro, à confirmer sur mixkit.co) | non relevé | non mesuré | 0 s | doux (−17 LUFS sur les 40 premières secondes, mesuré le 16/12, pas écouté) | ~~Reel et story du 05/03/2027 à 18 h (Fonction à la loupe : ta collection Dragon Ball Masters)~~ : post remplacé le 18/12 par « l'aide dans l'appli » (n° 219) |
| 776 | titre non relevé (série Lily J d'après le numéro, à confirmer sur mixkit.co) | non relevé | non mesuré | 0 s | très doux (−15,3 LUFS sur les 40 premières secondes, mesuré le 16/12, pas écouté) | Reel et story du 08/03/2027 (Thème : Star Wars Unlimited a 3 ans) |
| 777 | titre non relevé (série Lily J d'après le numéro, à confirmer sur mixkit.co) | non relevé | non mesuré | 0 s | doux (−13,6 LUFS sur les 40 premières secondes, mesuré le 16/12, pas écouté) | story du 01/03/2027 à 18 h (Le détail caché n° 4, Warcraft) |
| 111 | titre non relevé | non relevé | non mesuré | 0 s | doux (−17 LUFS sur les 40 premières secondes, mesuré le 16/12, pas écouté) | story du 02/03/2027 à 18 h (Classeur panoramique n° 4 : les terrains de base d'Alayna Danner, Magic) |
| 756 | titre non relevé (série Lily J d'après le numéro, à confirmer sur mixkit.co) | non relevé | non mesuré | 0 s (plein dès le début, mesuré) | doux (−11,3 dB de moyenne sur les 40 premières secondes, mesuré le 16/12, pas écouté) | Reel et story du 24/02/2027 à 18 h (Erreurs d'impression, One Piece : l'Ace « Wanted » au mauvais texte) |
| 771 | titre non relevé (série Lily J d'après le numéro, à confirmer sur mixkit.co) | non relevé | non mesuré | 0 s (plein dès le début, mesuré) | doux (−13,8 dB de moyenne sur les 40 premières secondes, mesuré le 16/12, pas écouté) | story du 11/02/2027 à 18 h (Protège ta collection : les pochettes) |
| 151 | titre non relevé | non relevé | non mesuré | 0 s (plein dès le début, mesuré) | doux (−15,3 dB de moyenne sur les 40 premières secondes, mesuré le 16/12, pas écouté) | story du 22/02/2027 à 18 h (Lexique n° 5, Pokémon) |
| 116 | titre non relevé | non relevé | non mesuré | 0 s (plein dès le début, mesuré) | doux (−14,2 LUFS sur les 40 premières secondes, mesuré le 16/12, pas écouté) | Reel et story du 07/03/2027 à 18 h (Le classeur à thème, page Le sport) |
| 115 | titre non relevé | non relevé | non mesuré | 0 s (plein dès le début, mesuré) | doux (−15,1 LUFS sur les 40 premières secondes, mesuré le 16/12, pas écouté) | Reel et story du 09/03/2027 à 18 h (Zoom mystère n° 10, le Dragon Ailé de Râ) |
| 118 | titre non relevé | non relevé | non mesuré | 1 s (0,6 s de silence au début, mesuré) | doux (−13,3 LUFS sur les 40 premières secondes, mesuré le 16/12, pas écouté) | Reel et story du 10/03/2027 (Le quiz Star Wars Unlimited), à partir de 1 s |
| 117 | titre non relevé | non relevé | non mesuré | 1 s (0,95 s de silence au début, mesuré) | très doux (−19,1 LUFS sur les 40 premières secondes, mesuré le 16/12, pas écouté) | Reel et story du 13/03/2027 à 18 h (L'histoire d'une carte : le Shichifukujin Dragon, Magic), à partir de 1 s |
| 121 | titre non relevé | non relevé | non mesuré | 0 s (plein dès le début, mesuré) | doux (−12,6 LUFS sur les 40 premières secondes, mesuré le 16/12, pas écouté) | Reel et story du 11/03/2027 à 18 h (Les types de collectionneurs : au salon TCG) |
| 122 | titre non relevé | non relevé | non mesuré | 0 s (plein dès le début, mesuré) | doux (−10,2 LUFS sur les 40 premières secondes, mesuré le 16/12, pas écouté) | story du 10/03/2027 à 18 h (Le guide des scellés : Pokémon japonais) |
| 124 | titre non relevé | non relevé | non mesuré | 0 s (plein dès le début, mesuré) | doux (−9,9 LUFS sur les 40 premières secondes, mesuré le 16/12, pas écouté) | story du 08/03/2027 à 18 h (Lexique n° 6, les cartes loot, Warcraft) |
| 129 | titre non relevé | non relevé | non mesuré | 0 s (plein dès le début, mesuré) | doux (−11,4 LUFS sur les 40 premières secondes, mesuré le 17/12, pas écouté) | ~~Reel et story du 19/03/2027 à 18 h~~ : retiré au contrôle du 17/12 (pulsation house régulière vers 120 BPM, mesurée : pas lo-fi), remplacé par le n° 97 |
| 127 | titre non relevé | non relevé | non mesuré | 1,1 s (1 s de silence au début, mesuré) | très doux (−18,1 LUFS sur les 40 premières secondes, mesuré le 17/12, pas écouté) | Reel et story du 23/03/2027 à 18 h (Zoom mystère n° 11, Pokémon : le Tortank du set de base), à partir de 1,1 s |
| 131 | titre non relevé | non relevé | non mesuré | 0 s (plein dès le début, mesuré) | doux (−10,1 LUFS sur les 40 premières secondes, mesuré le 17/12, pas écouté) | story du 25/03/2027 à 18 h (Pub BoostZ : les 8 TCG dans une seule appli) |
| 130 | titre non relevé | non relevé | non mesuré | 0 s (plein dès le début, mesuré) | doux (−10,2 LUFS sur les 40 premières secondes, mesuré le 17/12, pas écouté) | ~~Reel et story du 27/03/2027 à 18 h~~ : retiré au contrôle du 17/12 (très probablement « Tech House vibes », Alejandro Magaña ; pulsation house vers 122 BPM, mesurée : pas lo-fi), remplacé par le n° 738 |
| 132 | titre non relevé | non relevé | non mesuré | 0 s (plein dès le début, mesuré) | doux (−9,2 LUFS sur les 40 premières secondes, mesuré le 17/12, pas écouté) | Reel et story du 17/03/2027 à 18 h (Erreurs d’impression : les erreurs reconnues par Pokémon) |
| 133 | titre non relevé | non relevé | non mesuré | 0 s (plein dès le début, mesuré) | doux (−9,7 LUFS sur les 40 premières secondes, mesuré le 17/12, pas écouté) | story du 19/03/2027 (Édito : « Ta collection mérite mieux qu’un tableur. ») |
| 136 | titre non relevé | non relevé | non mesuré | 0 s (plein dès le début, mesuré) | doux (−9,7 LUFS sur les 40 premières secondes, mesuré le 17/12, pas écouté) | story du 22/03/2027 (Le détail caché n° 5 : les Mickey cachés, Lorcana) |
| 137 | titre non relevé | non relevé | non mesuré | 0 s (plein dès le début, mesuré) | doux (−7,5 LUFS sur les 40 premières secondes, mesuré le 17/12, pas écouté) | story du 24/03/2027 à 18 h (Classeur panoramique : l’équipage du Chapeau de paille, One Piece) |
| 138 | titre non relevé | non relevé | non mesuré | 0 s (plein dès le début, mesuré) | doux (−12,8 LUFS sur les 40 premières secondes, mesuré le 17/12, pas écouté) | Reel et story du 01/04/2027 (Thème : 1er avril, les cartes-blagues officielles) |
| 139 | titre non relevé | non relevé | non mesuré | 0 s (plein dès le début, mesuré) | doux (−13,9 LUFS sur les 40 premières secondes, mesuré le 17/12, pas écouté) | Reel et story du 03/04/2027 à 18 h (Zoom mystère n° 12, Star Wars Unlimited) |
| 140 | titre non relevé | non relevé | non mesuré | 0 s (plein dès le début, mesuré) | doux (−10,7 LUFS sur les 40 premières secondes, mesuré le 17/12, pas écouté) | story du 01/04/2027 à 18 h (guide des scellés Dragon Ball Fusion World) |
| 141 | titre non relevé | non relevé | non mesuré | 0 s (plein dès le début, mesuré) | doux (−9,1 LUFS sur les 40 premières secondes, mesuré le 17/12, pas écouté) | story du 02/04/2027 à 18 h (Mythe ou réalité : peser les boosters, Pokémon) |
| 646 | Groovy Jazz (liste « chill » de Mixkit) | non relevé | non mesuré | 2,2 s (2,19 s de silence au début, mesuré le 17/12) | jazz doux (−13,1 LUFS sur les 40 premières secondes, mesuré le 17/12, pas écouté) | Reel et story du 22/03/2027 à 18 h (Repère la contrefaçon : la fausse Luffy manga repérée par CGC, One Piece), à partir de 2,2 s |
| 699 | Pop 07 (liste « chill » de Mixkit) | non relevé | non mesuré | 0,5 s (0,42 s de silence au début, mesuré le 17/12) | pop douce et claire (−9,6 LUFS sur les 40 premières secondes, mesuré le 17/12, pas écouté) | Reel et story du 28/03/2027 (Thème : Pâques, la chasse aux œufs dans les cartes), à partir de 0,5 s |
| 685 | R&B vibes 1 (liste « chill » de Mixkit) | non relevé | non mesuré | 0 s (plein dès le début, mesuré) | R&B doux (−15,9 LUFS sur les 40 premières secondes, mesuré le 17/12, pas écouté) | story du 29/03/2027 à 18 h (Une carte, deux époques n° 2 : le Dragon Blanc aux Yeux Bleus, Yu-Gi-Oh!) |
| 475 | Majestic (liste « chill » de Mixkit) | non relevé | non mesuré | 0 s (plein dès le début, mesuré) | ample et posé (−13,4 LUFS sur les 40 premières secondes, mesuré le 17/12, pas écouté) | Reel et story du 31/03/2027 à 18 h (L'histoire d'une carte : les cartes loot, Warcraft) |
| 147 | titre non relevé | non relevé | non mesuré | 0 s (plein dès le début, mesuré) | doux (−15,4 dB de moyenne sur les 40 premières secondes, mesuré le 17/12, pas écouté) | Reel et story du 14/04/2027 à 18 h (Choisis ton combattant : les évolutions d’Évoli, Pokémon) |
| 153 | titre non relevé | non relevé | non mesuré | 0 s (plein dès le début, mesuré) | doux (−13 dB de moyenne sur les 40 premières secondes, mesuré le 17/12, pas écouté) | Reel et story du 16/04/2027 à 18 h (Zoom mystère n° 13, Warcraft) |
| 156 | titre non relevé | non relevé | non mesuré | 0 s (plein dès le début, mesuré) | doux (−16,6 dB de moyenne sur les 40 premières secondes, mesuré le 17/12, pas écouté) | Reel et story du 18/04/2027 à 18 h (Le classeur à thème, page Les gourmandises) |
| 149 | titre non relevé | non relevé | non mesuré | 0 s (plein dès le début, mesuré) | doux (−11,3 dB de moyenne sur les 40 premières secondes, mesuré le 17/12, pas écouté) | story du 19/04/2027 (Fonction à la loupe : 10 alertes de prix, Dragon Ball) ; libérée le 18/12, le post refait en version appli a pris la n° 160 |
| 170 | titre non relevé | non relevé | non mesuré | 0 s (plein dès le début, mesuré) | doux, groove posé, environ 76 BPM (66 % de l'énergie sous 250 Hz, −15,1 dB de moyenne sur 40 s ; mesuré le 17/12, pas écouté) | Reel et story du 05/04/2027 à 18 h (Les types de collectionneurs : les jeux arrêtés, Warcraft) |
| 172 | titre non relevé | non relevé | non mesuré | 0 s (plein dès le début, mesuré) | très doux et aérien (13 % de l'énergie sous 250 Hz, −22,2 dB de moyenne sur 40 s ; mesuré le 17/12, pas écouté) | Reel et story du 07/04/2027 à 18 h (Le classeur à thème, page Les papillons) |
| 173 | titre non relevé | non relevé | non mesuré | 0 s (plein dès le début, mesuré) | doux, lent, environ 60 BPM (74 % de l'énergie sous 250 Hz, −14,4 dB de moyenne sur 40 s ; mesuré le 17/12, pas écouté) | Reel et story du 09/04/2027 à 18 h (Erreurs d'impression : les fautes de texte Yu-Gi-Oh!) |
| 171 | titre non relevé | non relevé | non mesuré | 0 s (plein dès le début, mesuré) | doux, grave, environ 62 BPM (78 % de l'énergie sous 250 Hz, −13 dB de moyenne sur 40 s ; mesuré le 17/12, pas écouté) | Reel et story du 11/04/2027 à 18 h (Le quiz Yu-Gi-Oh!) |
| 144 | titre non relevé | non relevé | environ 68 BPM (mesuré) | 0 s (pas de silence au début) | non écoutée | Reel et story du 28/04/2027 à 18 h (Zoom mystère n° 14, Lorcana) |
| 114 | titre non relevé | non relevé | environ 70 BPM (mesuré) | 0 s (pas de silence au début) | non écoutée | Reel et story du 10/05/2027 (Zoom mystère n° 15, Warcraft) |
| 145 | titre non relevé | non relevé | environ 65 BPM (mesuré) | 0 s (pas de silence au début) | non écoutée | Reel et story du 19/04/2027 à 18 h (L’histoire du Power Nine, Magic) |
| 142 | titre non relevé | non relevé | non mesuré | 0 s (pas de silence au début, mesuré) | régulier (−9,7 LUFS sur les 40 premières secondes, LRA 1,9 ; mesuré le 17/12, pas écouté) | Reel et story du 27/04/2027 (Choisis ton invocation, Yu-Gi-Oh!) |
| 143 | titre non relevé | non relevé | non mesuré | 0 s (pas de silence au début, mesuré) | régulier (−10,0 LUFS sur les 40 premières secondes ; mesuré le 17/12, pas écouté) | Reel et story du 07/05/2027 à 18 h (Choisis ta classe, Warcraft) |
| 146 | titre non relevé | non relevé | non mesuré | 0 s (pas de silence au début, mesuré) | régulier (−9,6 LUFS sur les 40 premières secondes ; mesuré le 17/12, pas écouté) | Reel et story du 12/05/2027 à 18 h (Choisis ta princesse, Lorcana) |
| 148 | titre non relevé | non relevé | non mesuré | 0 s (pas de silence au début, mesuré) | doux, nuancé (−18,5 LUFS sur les 40 premières secondes, LRA 7,6 ; mesuré le 17/12, pas écouté) | Reel et story du 22/04/2027 à 18 h (Les types de collectionneurs : l’ouvreur en live, le fan d’un seul Pokémon, le gardien du toploader, le chineur) |
| 154 | titre non relevé | non relevé | environ 63 BPM (mesuré) | 0 s (pas de silence au début) | non écoutée | Reel et story du 09/05/2027 à 18 h (Le classeur à thème, page Le désert) |
| 157 | titre non relevé | non relevé | environ 70 BPM (mesuré le 17/12) | 0 s (pas de silence au début) | non écoutée, lente | Reel et story du 29/04/2027 à 18 h (Fonction à la loupe : la progression par extension, Pokémon) ; libérée le 18/12, le Reel refait en version appli a pris la n° 159 |
| 164 | titre non relevé | non relevé | environ 81 BPM (mesuré le 17/12) | 0 s (pas de silence au début) | non écoutée | Reel et story du 25/04/2027 à 18 h (Pub BoostZ : avant d’échanger, regarde la cote des deux côtés) |
| 166 | titre non relevé | non relevé | environ 68 BPM (mesuré le 17/12) | 0 s (pas de silence au début) | non écoutée | story du 09/05/2027 (Fonction à la loupe : l’alerte de prix, Yu-Gi-Oh!) ; libérée le 18/12, le post refait en version appli (30/08/2027) a pris la n° 167 |
| 159 | titre non relevé | non relevé | non mesuré | 0 s (pas de silence au début, mesuré le 18/12) | doux (−13,4 dB de moyenne sur les 40 premières secondes ; mesuré, pas écouté) | Reel et story du 29/04/2027 à 18 h (Fonction à la loupe : la progression par extension, version appli) |
| 160 | titre non relevé | non relevé | non mesuré | 0 s (pas de silence au début, mesuré le 18/12) | doux (−12,3 dB de moyenne sur les 40 premières secondes ; mesuré, pas écouté) | story du 19/04/2027 (Fonction à la loupe : 10 alertes de prix, version appli) |
| 167 | titre non relevé | non relevé | non mesuré | 0 s (pas de silence au début, mesuré le 18/12) | doux (−12,6 dB de moyenne sur les 40 premières secondes ; mesuré, pas écouté) | story du 30/08/2027 (Fonction à la loupe : l’alerte de prix, version appli) |
| 165 | titre non relevé | non relevé | environ 81 BPM (mesuré le 17/12) | 0 s (pas de silence au début) | non écoutée | story du 04/05/2027 à 18 h (Protège ta collection : toploaders, étuis magnétiques, semi-rigides) |
| 174 | titre non relevé | non relevé | environ 86 BPM (mesuré le 17/12) | 0 s (plein dès le début, mesuré) | doux, grave (−13,9 dB de moyenne sur 40 s, 83 % de l'énergie sous 250 Hz ; mesuré, pas écouté) | Reel et story du 30/04/2027 à 18 h (Erreurs d'impression : les doubles impressions) |
| 181 | titre non relevé | non relevé | environ 62 BPM (mesuré le 17/12) | 0 s (plein dès le début, mesuré) | doux, posé (−13,5 dB de moyenne sur 40 s, 70 % de l'énergie sous 250 Hz ; mesuré, pas écouté) | Reel et story du 08/05/2027 à 18 h (Erreurs d'impression : les cartes sans foil) |
| 185 | titre non relevé | non relevé | environ 123 BPM (ou 62, mesuré le 17/12) | 0 s (plein dès le début, mesuré) | clair, léger (23 % de l'énergie sous 250 Hz ; mesuré, pas écouté) | Reel et story du 01/05/2027 à 18 h (Le quiz Dragon Ball) |
| 182 | titre non relevé | non relevé | environ 76 BPM (mesuré le 17/12) | 0 s (plein dès le début, mesuré) | doux et aérien (−14,6 dB de moyenne sur 40 s, 28 % de l'énergie sous 250 Hz ; mesuré, pas écouté) | story du 10/05/2027 à 18 h (Édito : « La meilleure carte, c'est celle que tu aimes. ») |
| 479 | titre non relevé | non relevé | lent, environ 54 BPM (mesuré le 17/12) | 0 s (plein dès le début, mesuré) | doux, médium (35 % de l'énergie sous 250 Hz, même profil que Sleepy Cat n° 135 ; mesuré, pas écouté) | story du 24/04/2027 (Classeur panoramique, les légendaires de Johto) |
| 662 | titre non relevé | non relevé | environ 60 BPM (mesuré le 17/12) | 2 s (les 2 premières secondes sont muettes, mesuré) | doux et grave (50 % de l'énergie sous 250 Hz ; mesuré, pas écouté) | story du 27/04/2027 à 18 h (Lexique n° 7, One Piece), à partir de 2 s |
| 192 | titre non relevé | non relevé | environ 63 BPM (mesuré le 17/12) | 0 s (plein dès le début, mesuré) | doux (38 % de l'énergie sous 250 Hz ; mesuré, pas écouté) | story du 12/05/2027 (Lexique n° 8, les vieilles cartes Pokémon) |
| 194 | titre non relevé | non relevé | lent, environ 55 BPM (mesuré le 17/12) | 0 s (plein dès le début, mesuré) | sombre et grave (52 % de l'énergie sous 250 Hz ; mesuré, pas écouté) | story du 28/04/2027 (Le détail caché n° 6, Yu-Gi-Oh!) |
| 176 | titre non relevé | non relevé | non mesuré | 0 s (pas de silence au début, mesuré le 17/12) | doux et grave (−13,1 LUFS sur les 40 premières secondes, environ 80 % de l'énergie sous 250 Hz ; mesuré, pas écouté) | story du 18/12 à 20 h 30 (L'histoire d'une carte, actu : le Smogo du concours Pokémon Snap) |
| 186 | titre non relevé | non relevé | non mesuré | 0 s (pas de silence au début, mesuré le 18/12) | doux (−14 dB de moyenne sur les 40 premières secondes, mesuré le 18/12, pas écouté) | Reel et story du 13/05/2027 à 18 h (Le quiz des 8 TCG) |
| 190 | titre non relevé | non relevé | non mesuré | 0 s (pas de silence au début, mesuré le 18/12) | doux (−16,9 dB de moyenne sur les 40 premières secondes, mesuré le 18/12, pas écouté) | Reel et story du 27/05/2027 à 18 h (Le quiz Star Wars Unlimited n° 2) |
| 188 | titre non relevé | non relevé | non mesuré | 0 s (pas de silence au début, mesuré le 18/12) | très doux (−24 dB de moyenne sur les 40 premières secondes, mesuré le 18/12, pas écouté) | story du 16/05/2027 (Devine la note : le Pikachu du set de base) |
| 191 | titre non relevé | non relevé | non mesuré | 0 s (pas de silence au début, mesuré le 18/12) | doux (−18,8 dB de moyenne sur les 40 premières secondes, mesuré le 18/12, pas écouté) | story du 02/06/2027 à 18 h (Mythe ou réalité : le JCC World of Warcraft et Blizzard) |
| 197 | titre non relevé | non relevé | non mesuré | 0 s (pas de silence au début, mesuré) | doux, grave (−13,6 LUFS sur les 40 premières secondes, LRA 5,0, aigus bas ; mesuré le 18/12, pas écouté) | Reel et story du 17/05/2027 à 18 h (Le classeur à thème, page Les chevaliers) |
| 202 | titre non relevé | non relevé | non mesuré | 0 s (pas de silence au début, mesuré) | très doux et sombre (−17,3 LUFS sur les 40 premières secondes, aigus très bas ; mesuré le 18/12, pas écouté) | Reel et story du 25/05/2027 (Le classeur à thème, page La mer) |
| 169 | titre non relevé | non relevé | environ 57 BPM (mesuré le 18/12) | 0 s (pas de silence au début, mesuré) | doux, grave (aigus bas ; mesuré le 18/12, pas écouté) | Reel et story du 20/05/2027 à 18 h (Zoom mystère n° 16, Yu-Gi-Oh! : Jinzo) |
| 163 | titre non relevé | non relevé | environ 57 BPM (mesuré le 18/12) | 0 s (pas de silence au début, mesuré) | doux (mesuré le 18/12, pas écouté) | Reel et story du 02/06/2027 (Zoom mystère n° 17, Star Wars Unlimited : Grogu) |
| 158 | titre non relevé | non relevé | environ 60 BPM (mesuré le 18/12) | 0 s (pas de silence au début, mesuré) | doux (mesuré le 18/12, pas écouté) | Reel et story du 31/05/2027 à 18 h (Choisis ton oiseau légendaire, Pokémon) |
| 180 | titre non relevé | non relevé | environ 63 BPM (mesuré le 18/12) | 0 s (pas de silence au début, mesuré) | doux (mesuré le 18/12, pas écouté) | Reel et story du 28/05/2027 (L'histoire d'une carte : le Shanks OP01-120, One Piece) |
| 199 | titre non relevé | non relevé | non mesuré | 0 s (pas de silence au début, mesuré) | doux, régulier (−12,5 LUFS sur les 40 premières secondes, LRA 3,1 ; mesuré le 18/12, pas écouté) | Reel et story du 30/05/2027 (Thème : la fête des mères) |
| 200 | titre non relevé | non relevé | non mesuré | 0 s (pas de silence au début, mesuré) | doux, régulier (−12,4 LUFS sur les 40 premières secondes, LRA 4,0 ; mesuré le 18/12, pas écouté) | Reel et story du 19/05/2027 à 18 h (Choisis ta guilde de Ravnica, Magic) |
| 207 | titre non relevé | non relevé | non mesuré | 0 s (pas de silence au début, mesuré) | doux (−15,6 LUFS sur les 40 premières secondes ; mesuré le 18/12, pas écouté) | Reel et story du 24/05/2027 (Erreurs d’impression : la Collectors’ Edition de 1993, Magic) |
| 205 | titre non relevé | non relevé | non mesuré | 0 s (pas de silence au début, mesuré) | doux (−18,4 LUFS sur les 40 premières secondes ; mesuré le 18/12, pas écouté) | story du 15/05/2027 à 18 h (Le détail caché n° 7 : les Dragon Balls des Dragons maléfiques, Dragon Ball) |
| 206 | titre non relevé | non relevé | non mesuré | 0 s (pas de silence au début, mesuré) | doux (−17,5 LUFS sur les 40 premières secondes ; mesuré le 18/12, pas écouté) | story du 01/06/2027 à 18 h (Le détail caché n° 8 : les illustrations spéciales de 151, Pokémon) |
| 220 | titre non relevé | non relevé | non mesuré | 0 s (pas de silence au début, mesuré) | doux (−15,9 LUFS sur les 40 premières secondes ; mesuré le 18/12, pas écouté) | story du 28/05/2027 à 18 h (Protège ta collection : ranger ses scellés) |
| 161 | titre non relevé | non relevé | non mesuré | 0 s (pas de silence au début, mesuré le 18/12) | doux (−11,3 LUFS sur les 40 premières secondes ; mesuré, pas écouté) | Reel et story du 16/05/2027 à 18 h (Les types de collectionneurs : en tournoi) |
| 196 | titre non relevé | non relevé | non mesuré | 0 s (pas de silence au début, mesuré le 18/12) | doux (−14,7 LUFS sur les 40 premières secondes ; mesuré, pas écouté) | Reel et story du 18/05/2027 à 18 h (Pub BoostZ : même les jeux arrêtés ont leur place, Warcraft) |
| 178 | titre non relevé | non relevé | non mesuré | 0 s (pas de silence au début, mesuré le 18/12) | doux (−17,2 LUFS sur les 40 premières secondes ; mesuré, pas écouté) | Reel et story du 22/05/2027 à 18 h (Fonction à la loupe : les Boosties) |
| 168 | titre non relevé | non relevé | non mesuré | 0 s (pas de silence au début, mesuré le 18/12) | doux (−11,3 LUFS sur les 40 premières secondes ; mesuré, pas écouté) | Reel et story du 29/05/2027 à 18 h (Les types de collectionneurs : à la maison) |
| 218 | titre non relevé | non relevé | non mesuré | 0 s (pas de silence au début, mesuré le 18/12) | doux (−14,9 dB de moyenne sur les 40 premières secondes ; mesuré, pas écouté) | Reel et story du 16/08/2027 à 18 h (Fonction à la loupe : le Marché) |
| 222 | titre non relevé | non relevé | non mesuré | 0 s (pas de silence au début, mesuré le 18/12) | doux (−20,2 dB de moyenne sur les 40 premières secondes ; mesuré, pas écouté) | story du 07/09/2027 à 18 h (Fonction à la loupe : la communauté) |
| 224 | titre non relevé | non relevé | non mesuré | 0 s (pas de silence au début, mesuré le 18/12) | doux (−18,6 dB de moyenne sur les 40 premières secondes ; mesuré, pas écouté) | story du 22/09/2027 (Fonction à la loupe : sous le capot) |
| 113 | titre non relevé | non relevé | environ 61 BPM (mesuré le 18/12) | 0 s (plein dès le début, mesuré) | doux (−10,9 LUFS sur les 40 premières secondes, 33 % de l’énergie sous 250 Hz ; mesuré, pas écouté) | Reel et story du 16/07/2027 à 18 h (Fonction à la loupe : le scan à l’appareil photo) |
| 112 | titre non relevé | non relevé | environ 63 BPM (mesuré le 18/12) | 1,5 s (1,47 s de silence au début, mesuré) | doux (−9,3 LUFS sur les 40 premières secondes, 27 % de l’énergie sous 250 Hz ; mesuré, pas écouté) | story du 18/06/2027 (Fonction à la loupe : la vitrine), à partir de 1,5 s |
| 125 | titre non relevé | non relevé | environ 63 BPM (mesuré le 18/12) | 0 s (plein dès le début, mesuré) | doux (−10 LUFS sur les 40 premières secondes, 32 % de l’énergie sous 250 Hz ; mesuré, pas écouté) | story du 10/08/2027 (Fonction à la loupe : combien vaut ta collection) |
| 219 | titre non relevé | non relevé | environ 70 BPM (mesuré le 18/12) | 0 s (pas de silence au début, mesuré) | doux, posé | Reel et story du 05/03/2027 à 18 h (Fonction à la loupe : l'aide dans l'appli) |
| 225 | titre non relevé | non relevé | environ 81 BPM (mesuré le 18/12) | 0 s (pas de silence au début, mesuré) | doux | Reel et story du 19/03/2027 à 18 h (Fonction à la loupe : la cote par langue, version appli), à la place de la n° 97 |
| 226 | titre non relevé | non relevé | environ 78 BPM (mesuré le 18/12) | 0 s (pas de silence au début, mesuré) | doux | story du 24/02/2027 (Fonction à la loupe : les missions du jour) |
| 179 | titre non relevé | non relevé | environ 76 BPM (mesuré le 18/12) | 0 s (pas de silence au début, mesuré) | doux | Reel et story du 02/02/2027 à 18 h (Fonction à la loupe : la bonne impression, version appli) |
| 184 | titre non relevé | non relevé | environ 78 BPM (mesuré le 18/12) | 0 s (pas de silence au début, mesuré) | doux | Reel et story du 13/02/2027 (Fonction à la loupe : l'échange, version appli) |
| 195 | titre non relevé | non relevé | environ 60 BPM (mesuré le 18/12) | 1 s (une seconde de silence au début, mesuré) | lent, doux | story du 25/01/2027 à 18 h (Fonction à la loupe : ton profil de collectionneur) |
| 232 | titre non relevé | non relevé | non mesuré | 0 s (pas de silence au début, mesuré le 20/12) | doux (−17,5 LUFS sur les 40 premières secondes ; mesuré, pas écouté) | story du 11/06/2027 (Mythe ou réalité, les Manga Rare, One Piece) |
| 228 | titre non relevé | non relevé | non mesuré | 0 s (pas de silence au début, mesuré le 20/12) | doux (−15,7 LUFS sur les 40 premières secondes ; mesuré, pas écouté) | Reel et story du 11/06/2027 à 18 h (Zoom mystère n° 18, Lorcana) |
| 229 | titre non relevé | non relevé | non mesuré | 0 s (pas de silence au début, mesuré le 20/12) | doux (−13,4 LUFS sur les 40 premières secondes ; mesuré, pas écouté) | Reel et story du 12/06/2027 à 18 h (Choisis ta race, Warcraft) |
| 231 | titre non relevé | non relevé | non mesuré | 0 s (pas de silence au début, mesuré le 20/12) | doux (−15,4 LUFS sur les 40 premières secondes ; mesuré, pas écouté) | Reel et story du 13/06/2027 à 18 h (Le quiz Pokémon n° 2) |
| 768 | titre non relevé (série Lily J, après Lo-Fi 05 n° 767) | Lily J (d'après la série, à confirmer sur mixkit.co) | environ 72 BPM (mesuré le 20/12) | 0 s (plein dès le début) | doux, lo-fi, master très bas (−19 LUFS, mesuré, pas écouté) | Reel et story du 16/06/2027 à 18 h (Erreurs d'impression : le Pikachu aux joues rouges) |
| 221 | titre non relevé | non relevé | environ 92 BPM (mesuré le 20/12) | 0 s | doux, feutré, très grave (mesuré, pas écouté) | Reel et story du 17/06/2027 à 18 h (L'histoire des Carddass Dragon Ball) |
| 28 | Sitting Under the Trees | Ahjay Stelino | environ 53 BPM (mesuré le 21/12) | 0 s (pas de silence au début, mesuré) | chillout (genre Mixkit), doux (mesuré, pas écouté) | Reel et story du 27/06/2027 à 18 h (Le classeur à thème, page Le jardin) |
| 240 | In The Past | Arulo | non mesuré | 0 s (pas de silence au début, mesuré le 21/12) | chillout (genre Mixkit), nostalgique d'après le titre (mesuré, pas écouté) | Reel et story du 26/06/2027 (L'histoire d'une carte, le Dracaufeu 1re édition) |
| 430 | Take it Easy | Arulo | environ 99 BPM (mesuré le 21/12) | 0 s (pas de silence au début, mesuré) | chillout (genre Mixkit), doux (mesuré, pas écouté) | Reel et story du 28/06/2027 à 18 h (Pub BoostZ, ton classeur dans BoostZ) |
| 965 | Lovey Dovey | Michael Ramir C. | environ 81 BPM (mesuré le 21/12) | 0 s (pas de silence au début, mesuré) | chillout (genre Mixkit), très doux (−20,8 dB de moyenne, mesuré, pas écouté) | Reel et story du 29/06/2027 à 18 h (Fonction à la loupe, la wishlist) |
| 193 | titre non relevé | non relevé | non mesuré | 0 s (pas de silence au début, mesuré le 21/12) | chillout (liste Mixkit, −17,5 dB de moyenne sur 40 s ; mesuré, pas écouté) | Reel et story du 08/07/2027 (Le classeur à thème, page La plage) |
| 198 | titre non relevé | non relevé | non mesuré | 0 s (pas de silence au début, mesuré le 21/12) | chillout, plein (−13,9 dB de moyenne sur 40 s ; mesuré, pas écouté) | Reel et story du 06/07/2027 à 18 h (Le quiz Dragon Ball n° 2, Son Goku) |
| 223 | titre non relevé | non relevé | non mesuré | 0 s (pas de silence au début, mesuré le 21/12) | chillout (−16,6 dB de moyenne sur 40 s ; mesuré, pas écouté) | diaporama TikTok et story du 06/07/2027 (Le détail caché n° 9, les pavillons pirates, Lorcana) |
| 177 | titre non relevé | non relevé | non mesuré | 0,6 s (0,55 s de silence au début, mesuré le 21/12) | chillout (−18,4 dB de moyenne sur 40 s ; mesuré, pas écouté) | diaporama TikTok et story du 07/07/2027 (Guide des produits scellés, Star Wars Unlimited partie 2), à partir de 0,6 s |
| 203 | titre non relevé | non relevé | lent, environ 59 BPM (mesuré le 20/12) | 0 s | posé, doux (mesuré, pas écouté) | Reel et story du 18/06/2027 à 18 h (Repère la contrefaçon : les faux coffrets Pokémon) |
| 204 | titre non relevé | non relevé | environ 81 BPM (mesuré le 20/12) | 0 s | léger, régulier (mesuré, pas écouté) | Reel et story du 20/06/2027 à 18 h (Les types de collectionneurs : vendre ou pas) |
| 126 | titre non relevé | non relevé | environ 92 BPM (mesuré le 20/12) | 0 s | doux, plus clair que la moyenne (−9,9 LUFS sur 40 s, 64 % de l'énergie sous 250 Hz ; mesuré, pas écouté) | Reel et story du 03/06/2027 à 18 h (Fonction à la loupe : la pré-estimation recto verso) |
| 778 | titre non relevé (série Lily J d'après le numéro, à confirmer sur mixkit.co) | non relevé | environ 60 BPM (mesuré le 20/12) | 0 s | très doux, nocturne (−21,4 LUFS sur 40 s, master très calme ; mesuré, pas écouté) | Reel et story du 08/06/2027 à 18 h (Le classeur à thème, page La nuit étoilée) |
| 735 | titre non relevé (série Lily J d'après le numéro, à confirmer sur mixkit.co) | non relevé | environ 108 BPM (mesuré le 20/12) | 0 s | doux, grave (−9,8 LUFS sur 40 s, 82 % de l'énergie sous 250 Hz ; mesuré, pas écouté) | Reel et story du 09/06/2027 à 18 h (Les types de collectionneurs, le soir d'une sortie) |
| 128 | titre non relevé | non relevé | environ 65 BPM (mesuré le 20/12) | **5 s : les 4,4 premières secondes sont presque muettes** (mesuré le 20/12) | doux, sans aigus (−11,8 LUFS sur 40 s ; mesuré, pas écouté) | story du 03/06/2027 (L'histoire de l'Elsa enchantée, Lorcana), à partir de 5 s |
| 784 | titre non relevé | non relevé | non mesuré | 0 s (pas de silence au début, mesuré le 21/12) | doux (−18,8 LUFS sur les 40 premières secondes ; mesuré, pas écouté) | Reel et story du 02/07/2027 à 18 h (L’histoire d’une carte : le premier Dark Vador de Star Wars Unlimited) |
| 786 | titre non relevé | non relevé | non mesuré | 0 s (pas de silence au début, mesuré le 21/12) | plus présent (−11,1 LUFS sur les 40 premières secondes ; mesuré, pas écouté) | Reel et story du 04/07/2027 à 18 h (Zoom mystère n° 20, Magic : Avacyn, ange de l’espoir ; d’abord prévue pour le Luffy manga One Piece, remplacé le 21/12) |
| 119 | titre non relevé | non relevé | non mesuré | 0 s (pas de silence au début, mesuré le 21/12) | non écouté (−9,0 LUFS sur les 40 premières secondes, mesuré) | story et diaporama TikTok du 30/06/2027 à 18 h (Les raretés, saison 2 : les traitements de Magic) |
| 120 | titre non relevé | non relevé | non mesuré | 0 s (pas de silence au début, mesuré le 21/12) | non écouté (−9,8 LUFS sur les 40 premières secondes, mesuré) | story et diaporama TikTok du 01/07/2027 (Protège ta collection : tes cartes en vacances) |
| 201 | titre non relevé | non relevé | environ 60 BPM (mesuré le 21/12) | 0 s (pas de silence au début, mesuré) | posé (−17,4 dB RMS, 39 % de l'énergie sous 250 Hz ; mesuré, pas écouté) | Reel et story du 25/06/2027 à 18 h (Zoom mystère n° 19, le Faucon Millenium, Star Wars Unlimited) |
| 227 | titre non relevé | non relevé | environ 92 BPM (mesuré le 21/12) | 0 s (pas de silence au début, mesuré) | rythmé, doux (−15,2 dB RMS, 36 % de l'énergie sous 250 Hz ; mesuré, pas écouté) | Reel et story du 24/06/2027 (Choisis ta couleur, One Piece) |
| 233 | titre non relevé | non relevé | environ 76 BPM (mesuré le 21/12) | 0 s (pas de silence au début, mesuré) | doux (−20,6 dB RMS, 32 % de l'énergie sous 250 Hz ; mesuré, pas écouté) | Reel et story du 22/06/2027 à 18 h (Fonction à la loupe : le partage d'une carte) |
| 389 | titre non relevé | non relevé | environ 60 BPM (mesuré le 21/12) | 0 s (pas de silence au début, mesuré) | posé, grave (−16,2 dB RMS, 49 % de l'énergie sous 250 Hz ; mesuré, pas écouté) | story et diaporama TikTok du 23/06/2027 à 18 h (Mythe ou réalité : les scellés prennent-ils toujours de la valeur ?) |
| 779 | titre non relevé | non relevé | non mesuré | 0 s (pas de silence au début, mesuré le 21/12) | présent (−12,0 LUFS sur les 40 premières secondes ; mesuré, pas écouté) | Reel et story du 18/07/2027 (Le classeur à thème, page Le ciel) |
| 780 | titre non relevé | non relevé | non mesuré | 0 s (pas de silence au début, mesuré le 21/12) | doux (−14,7 LUFS sur les 40 premières secondes ; mesuré, pas écouté) | story et diaporama TikTok du 16/07/2027 (Les raretés, saison 2 : l’ère Méga-Évolution, Pokémon) |
| 781 | titre non relevé | non relevé | non mesuré | 0 s (pas de silence au début, mesuré le 21/12) | doux (−15,8 LUFS sur les 40 premières secondes ; mesuré, pas écouté) | story et diaporama TikTok du 21/07/2027 (Zoom sur un artiste : Akira Toriyama) |
| 782 | titre non relevé | non relevé | non mesuré | 0 s (pas de silence au début, mesuré le 21/12) | très doux (−18,4 LUFS sur les 40 premières secondes ; mesuré, pas écouté) | story et diaporama TikTok du 22/07/2027 (Le détail caché n° 10, Évolutions Prismatiques) |
| 108 | titre non relevé | non relevé | non mesuré | 0 s (pas de silence au début, mesuré le 21/12) | présent (−8,9 dB de moyenne sur les 40 premières secondes ; mesuré, pas écouté) | Reel et story du 10/07/2027 (Choisis ton combattant : ton TCG de l'été) |
| 123 | titre non relevé | non relevé | non mesuré | 0 s (pas de silence au début, mesuré le 21/12) | présent (−7,8 dB de moyenne sur les 40 premières secondes ; mesuré, pas écouté) | Reel et story du 12/07/2027 (Les types de collectionneurs : en vacances) |
| 155 | titre non relevé | non relevé | non mesuré | 0 s (pas de silence au début, mesuré le 21/12) | doux (−12,2 dB de moyenne sur les 40 premières secondes ; mesuré, pas écouté) | story et diaporama TikTok du 09/07/2027 (Zoom sur un artiste, Magic) |
| 162 | titre non relevé | non relevé | non mesuré | 0 s (pas de silence au début, mesuré le 21/12) | présent (−7,4 dB de moyenne sur les 40 premières secondes ; mesuré, pas écouté) | story et diaporama TikTok du 14/07/2027 (Fonction à la loupe : les news) |

Pistes composées par `outils/musique.mjs` (pas de morceau Mixkit) : `enquetelor` (90 BPM, F Dm Bb C, boîte à musique en arpèges, balais, mélodie d'enquête écrite, plus douce) pour le Reel et la story du 05/01 à 18 h (Zoom mystère n° 4, Lorcana, Winnie l'Ourson) ; `enqueteobiwan` (88 BPM, Gm Eb Cm D, guitare pincée, balais, mélodie d'enquête écrite) pour le Reel et la story du 16/01 à 18 h (Zoom mystère n° 5, Star Wars Unlimited, Obi-Wan Kenobi) ; `enquetedb` (102 BPM, Dm Bb Gm A, pizzicato, kit « bounce », mélodie d'enquête écrite, plus vive) pour le Reel et la story du 20/12 à 18 h (Zoom mystère n° 2, Dragon Ball) ; `enqueteswu` (84 BPM, Em C Am B, piano feutré, accords tenus, kit « halftime », mélodie d'enquête écrite, plus lente) pour le Reel et la story du 30/12 à 18 h (Zoom mystère n° 3, Star Wars Unlimited) ; `analyselorcana` (78 BPM, F Am Dm Bb en arpèges, boîte à musique, balais) pour la story du 23/12 (Analyse de carte, Lorcana) ; `typesnoel` (94 BPM, C Am F G, mélodie de clochettes écrite, propre, sans effet lo-fi) pour le Reel et la story du 24/12 à 18 h (Les types de collectionneurs, Noël) ; `negishi` (88 BPM, Rhodes, kit « bounce ») pour la story du 26/12 (Zoom sur Shigenori Negishi) ; `alerte` (78 BPM, vibraphone, balais) pour le Reel et la story du 28/12 à 18 h (L'alerte de prix) ; `quinzaine` (96 BPM, Eb Bb Cm Ab en arpèges, vibraphone, kit « pop », propre, sans effet lo-fi, de la même famille que `moisrestant`, `compte` et `veille` du compte à rebours) pour le Reel et la story du 31/12 à 18 h (Lancement J-14).

Pistes composées ajoutées le 16/12/2026 : `typestri` (98 BPM, F Dm Bb C en accords brisés, pizzicato sur une mélodie écrite qui sautille, balais, propre, sans effet lo-fi) pour le Reel et la story du 12/01 à 18 h (Les types de collectionneurs : le trieur par numéro, le multi-TCG, le revendeur, le garde-tout) ; `collection8` (84 BPM, Cmaj9 Am9 Fmaj9 G13 en arpèges, Rhodes, kit boom-bap, lo-fi doux) pour la story du 14/01 à 18 h (Fonction à la loupe : la collection des 8 jeux) ; `disponible` (102 BPM, C Em F G gratté au ukulélé, mélodie de glockenspiel écrite, kit « pop », propre, de la famille de `lancement` et du compte à rebours) pour le Reel et la story du 15/01 à 18 h (Pub BoostZ « disponible »).

Écartés : Lo-Fi 03 (jazz à cuivres, ambiance « sensuelle »), Lo-Fi 04 pour un Reel (43 s d'introduction ; une story de 7 s le prend à partir de 45 s).

Pixabay, l'autre grande bibliothèque gratuite, refuse les téléchargements depuis le conteneur (403). Incompetech et Free Music Archive sont accessibles, mais leurs morceaux demandent un crédit affiché (CC BY) ou ont une licence à vérifier un par un.
