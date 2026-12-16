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

## Les morceaux

Tempo et entrée de la batterie mesurés sur le fichier (analyse du 13/11/2026), ambiance d'après les étiquettes de Mixkit.

| N° | Titre | Auteur | Tempo | Début conseillé | Ambiance | Utilisé dans |
|---|---|---|---|---|---|---|
| 767 | Lo-Fi 05 | Lily J | 85 BPM | 0 s | détendu, positif | essai A du Reel du 14/11, non retenu ; story du radar des scellés du 25/11 ; story du 06/12 (Un mois après n° 1), à partir de 24 s ; story du 19/12 à 18 h (Lexique n° 2) |
| 763 | Lo-Fi 01 | Lily J | 75 BPM | 31,75 s (la basse entre à 32 s) | détendu, chaleureux | essai B du Reel du 14/11, non retenu ; Reel et story du 09/12 (Plus cher ou moins cher ? Dragon Ball) ; story du 31/12 (agenda de janvier), à partir de 31,75 s |
| 135 | Sleepy Cat | Alejandro Magaña (A. M.) | 67,5 BPM | 0 s | posé, mélodique | **Reel et story du 14/11** (ouverture de la bêta), choisi par TanPib le 13/11 parmi trois essais ; story du 27/12 à 18 h (guide des scellés Magic) |
| 764 | Lo-Fi 02 | Lily J | 82 BPM | 23 s (la batterie entre à 23,5 s) | détendu, un peu décalé | Reel et story du 19/12 (Même carte, trois langues), à partir de 23 s |
| 97 | Dim The Lights | Ahjay Stelino | 70 BPM | 0 s | détendu, insistant | Reel et story du 21/11 (OP18 et Icons) ; story du 21/12 à 18 h (Mythe ou réalité, Yu-Gi-Oh!) |
| 282 | Sweet September | Arulo | 76 BPM | 11 s | calme, hip-hop doux | story du 01/12 (cotes qui bougent n° 2) ; story du 22/12 (L’histoire du Black Lotus), à partir de 11 s |
| 766 | Lo-Fi 04 | Lily J | à mesurer | 45 s (43 s d’introduction) | détendu | story du 29/12 (Les raretés, Yu-Gi-Oh!), à partir de 45 s |
| 738 | Hip Hop 02 | Lily J | 65 BPM (mesuré) | 0 s | hip-hop doux, régulier | Reel et story du 22/12 à 18 h (1 chance sur 288, One Piece) |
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
| 748 | titre non relevé (série Lily J, avant Relaxation 04 n° 750) | Lily J (d'après la série, à confirmer sur mixkit.co) | non mesuré | 0 s | chillout, détendu (master à −13,8 LUFS, plus doux que la moyenne ; mesuré, pas écouté) | story du 25/01 à 18 h (Fonction à la loupe : ta collection Yu-Gi-Oh!) |
| 749 | titre non relevé (série Lily J, entre Relaxation n° 747-748 et Relaxation 04 n° 750) | Lily J (d'après la série, à confirmer sur mixkit.co) | non mesuré | 0 s | doux et posé (−13,4 LUFS, aigus très bas : mesuré le 16/12, pas écouté) | Reel et story du 23/01 à 18 h (Zoom mystère n° 6, Lorcana : Elsa, Esprit de l'hiver) |
| 752 | titre non relevé (série Lily J, après Relaxation 04 n° 750) | Lily J (d'après la série, à confirmer sur mixkit.co) | non mesuré | 0 s | doux (−12,1 LUFS, mesuré le 16/12, pas écouté) | Reel et story du 31/01 à 18 h (Zoom mystère n° 7, Yu-Gi-Oh! : Magicien Sombre) |
| 751 | titre non relevé (série Lily J, après Relaxation 04 n° 750) | Lily J (d'après la série, à confirmer sur mixkit.co) | non mesuré | 0 s | doux, grave (−12,2 LUFS, mesuré le 16/12, pas écouté) | story du 24/01 (Le détail caché n° 2, One Piece : les bulles des Manga Rare) |
| 175 | Digital Clouds | Alejandro Magaña (A. M.) | non mesuré | 0 s | chillout, doux (mesuré, pas écouté) | Reel et story du 18/01 à 18 h (Choisis ton leader, One Piece) |
| 400 | C.B.P.D | Arulo | non mesuré | 0 s (le rythme s'installe vers 2 s) | hip-hop doux (mesuré, pas écouté ; préféré au n° 281 « Complicated », qui crêtait à 0 dB après mixage) | Reel et story du 30/01 (Choisis ta couleur, Magic) |
| 427 | New York | Arulo | non mesuré | 0 s | chillout (mesuré, pas écouté) | story du 20/01 à 18 h (Mythe ou réalité, la 1re édition, Pokémon) |
| 480 | Curiosity | Diego Nava | non mesuré | 0 s | chillout, curieux (mesuré, pas écouté) | story du 21/01 à 18 h (Lexique n° 4, Warcraft) |
| 152 | titre non relevé | non relevé | non mesuré | 0 s | doux (−13,1 LUFS sur les 30 premières secondes, mesuré le 16/12, pas écouté) | story du 28/01 à 18 h (Une carte, deux époques n° 1 : Luke Skywalker, Star Wars Unlimited) |
| 757 | titre non relevé (série Lily J d'après le numéro, à confirmer sur mixkit.co) | non relevé | environ 57 BPM (ou 114, mesuré le 16/12) | 0 s | doux, assez grave (−13,6 LUFS, 38 % de l'énergie sous 250 Hz ; mesuré, pas écouté) | Reel et story du 02/02 à 18 h (Fonction à la loupe : ta collection Star Wars Unlimited) |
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
| 753 | titre non relevé (série Lily J d'après le numéro, à confirmer sur mixkit.co) | non relevé | non mesuré | 0 s | doux (−10,1 LUFS sur les 30 premières secondes, mesuré le 16/12, pas écouté) | story du 24/02 (Fonction à la loupe : ta collection Warcraft) |
| 770 | titre non relevé | non relevé | non mesuré | 0 s | doux, grave (−19,8 LUFS sur les 40 premières secondes, mesuré le 16/12, pas écouté) | Reel et story du 23/02/2027 à 18 h (Repère la contrefaçon : les signes d'une vraie enchantée, Lorcana) |
| 439 | titre non relevé | non relevé | non mesuré | 0 s (plein dès le début, mesuré) | chillout (liste « chill » de Mixkit, mesuré, pas écouté) | Reel et story du 25/02/2027 à 18 h (Le quiz Warcraft) |
| 1023 | titre non relevé | non relevé | non mesuré | 2 s (les 2 premières secondes sont très douces, mesuré) | chillout (liste « chill » de Mixkit, mesuré, pas écouté) | Reel et story du 26/02/2027 (Zoom mystère n° 9, le Black Lotus), à partir de 2 s |
| 183 | titre non relevé | non relevé | non mesuré | 4 s (presque muet avant 3 s, mesuré) | chillout (liste « chill » de Mixkit, mesuré, pas écouté) | Reel et story du 27/02/2027 (Thème : le Pokémon Day), à partir de 4 s |
| 331 | titre non relevé | non relevé | non mesuré | 0 s | chillout (liste « chill » de Mixkit, mesuré, pas écouté) | Reel et story du 28/02/2027 à 18 h (L'histoire d'une carte : Éxodia l'Interdit) |
| 769 | titre non relevé (série Lily J d'après le numéro, à confirmer sur mixkit.co) | non relevé | non mesuré | 0 s | très doux (−16,2 LUFS sur les 40 premières secondes, mesuré le 16/12, pas écouté) | Reel et story du 14/02/2027 (Thème : la Saint-Valentin, les duos des cartes) |
| 107 | titre non relevé | non relevé | non mesuré | 0 s | doux (−13,2 LUFS sur les 40 premières secondes, mesuré le 16/12, pas écouté) | story du 15/02/2027 à 18 h (Zoom sur Ken Sugimori, Pokémon) |
| 645 | titre non relevé | non relevé | non mesuré | 2,2 s (la piste s’ouvre sur 2,19 s de silence : à 0 s, le Reel et la story commençaient muets ; corrigé au contrôle qualité du 16/12) | doux (−13,1 LUFS sur les 40 premières secondes, mesuré le 16/12, pas écouté ; préféré au n° 771, qui crêtait à 0 dB après mixage) | Reel et story du 17/02/2027 (L'histoire d'une carte : le Luffy Gear 5 manga, One Piece) |
| 485 | titre non relevé | non relevé | non mesuré | 0 s | doux (−11,7 LUFS sur les 40 premières secondes, mesuré le 16/12, pas écouté) | Reel et story du 18/02/2027 à 18 h (Pub BoostZ : regarde sa cote avant d'ouvrir) |

Pistes composées par `outils/musique.mjs` (pas de morceau Mixkit) : `enquetelor` (90 BPM, F Dm Bb C, boîte à musique en arpèges, balais, mélodie d'enquête écrite, plus douce) pour le Reel et la story du 05/01 à 18 h (Zoom mystère n° 4, Lorcana, Winnie l'Ourson) ; `enqueteobiwan` (88 BPM, Gm Eb Cm D, guitare pincée, balais, mélodie d'enquête écrite) pour le Reel et la story du 16/01 à 18 h (Zoom mystère n° 5, Star Wars Unlimited, Obi-Wan Kenobi) ; `enquetedb` (102 BPM, Dm Bb Gm A, pizzicato, kit « bounce », mélodie d'enquête écrite, plus vive) pour le Reel et la story du 20/12 à 18 h (Zoom mystère n° 2, Dragon Ball) ; `enqueteswu` (84 BPM, Em C Am B, piano feutré, accords tenus, kit « halftime », mélodie d'enquête écrite, plus lente) pour le Reel et la story du 30/12 à 18 h (Zoom mystère n° 3, Star Wars Unlimited) ; `analyselorcana` (78 BPM, F Am Dm Bb en arpèges, boîte à musique, balais) pour la story du 23/12 (Analyse de carte, Lorcana) ; `typesnoel` (94 BPM, C Am F G, mélodie de clochettes écrite, propre, sans effet lo-fi) pour le Reel et la story du 24/12 à 18 h (Les types de collectionneurs, Noël) ; `negishi` (88 BPM, Rhodes, kit « bounce ») pour la story du 26/12 (Zoom sur Shigenori Negishi) ; `alerte` (78 BPM, vibraphone, balais) pour le Reel et la story du 28/12 à 18 h (L'alerte de prix) ; `quinzaine` (96 BPM, Eb Bb Cm Ab en arpèges, vibraphone, kit « pop », propre, sans effet lo-fi, de la même famille que `moisrestant`, `compte` et `veille` du compte à rebours) pour le Reel et la story du 31/12 à 18 h (Lancement J-14).

Pistes composées ajoutées le 16/12/2026 : `typestri` (98 BPM, F Dm Bb C en accords brisés, pizzicato sur une mélodie écrite qui sautille, balais, propre, sans effet lo-fi) pour le Reel et la story du 12/01 à 18 h (Les types de collectionneurs : le trieur par numéro, le multi-TCG, le revendeur, le garde-tout) ; `collection8` (84 BPM, Cmaj9 Am9 Fmaj9 G13 en arpèges, Rhodes, kit boom-bap, lo-fi doux) pour la story du 14/01 à 18 h (Fonction à la loupe : la collection des 8 jeux) ; `disponible` (102 BPM, C Em F G gratté au ukulélé, mélodie de glockenspiel écrite, kit « pop », propre, de la famille de `lancement` et du compte à rebours) pour le Reel et la story du 15/01 à 18 h (Pub BoostZ « disponible »).

Écartés : Lo-Fi 03 (jazz à cuivres, ambiance « sensuelle »), Lo-Fi 04 pour un Reel (43 s d'introduction ; une story de 7 s le prend à partir de 45 s).

Pixabay, l'autre grande bibliothèque gratuite, refuse les téléchargements depuis le conteneur (403). Incompetech et Free Music Archive sont accessibles, mais leurs morceaux demandent un crédit affiché (CC BY) ou ont une licence à vérifier un par un.
