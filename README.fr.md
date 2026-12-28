# PhotoReal Engine

Un moteur de jeu photoréaliste à la première personne pour le web, au-dessus de [three.js](https://threejs.org). Tu décris un lieu, le moteur l'éclaire, à toute heure du jour, en temps réel.

[Site](https://photorealengine.com) · [English](README.md) · La documentation détaillée est en anglais, dans [docs](docs/getting-started.md).

![Une piscine abandonnée au couchant : le soleil entre par de hautes fenêtres cintrées, traverse la poussière et éclaire une enseigne peinte, PhotoReal Engine](docs/images/pool-sign-sunset-4k.webp)

De midi à minuit, dans deux lieux du jeu AfterDusk, tous deux construits avec le moteur. Chaque image vient du jeu lui-même, et la lumière est calculée en direct.

**La cale aux vitraux.** Le soleil traverse un mur de vitraux, puis des lanternes de papier partent à la dérive sur le lac.

![Une cale à bateaux le soir : le soleil à travers de hauts vitraux pose des taches arc-en-ciel sur le sol poussiéreux, une barque bleue attend au fond](docs/images/boathouse-evening-sun-4k.webp)

| | |
|---|---|
| ![La brune : des rails descendent dans l'eau, les portes s'ouvrent sur le lac et son clocher noyé](docs/images/boathouse-afterglow-4k.webp) | ![La nuit : la lune à travers les vitraux, une lanterne sur le quai, de petites lumières sur le lac](docs/images/boathouse-moonlight-4k.webp) |
| ![L'heure bleue sur le lac, au pied des montagnes : une lanterne pend à son poteau, d'autres dérivent vers un clocher noyé](docs/images/boathouse-lake-4k.webp) | ![Une lanterne faite d'une partition flotte sur une eau noire où se reflètent les vitraux](docs/images/boathouse-song-lantern-4k.webp) |

**La piscine abandonnée.** [Entre dedans depuis ton navigateur](https://photorealengine.com) : allume les lanternes, déplace le soleil.

| | |
|---|---|
| ![La même vue de nuit : la lune par les fenêtres, l'enseigne éclairée par une seule lampe](docs/images/pool-sign-night-4k.webp) | ![Une lanterne tempête sur le carrelage cassé du grand bain](docs/images/pool-lantern-4k.webp) |
| ![La lumière qui bouge sous l'eau verte](docs/images/pool-green-water-4k.webp) | ![Le bord du bassin à la lueur d'une lanterne](docs/images/pool-edge-night-4k.webp) |

## Ce qu'il fait

- **Lumière indirecte en temps réel.** Une grille de sondes lance des rayons sur la carte graphique et se rallume à chaque image, sur plusieurs rebonds. Rien n'est calculé d'avance : le soleil bouge, une porte s'ouvre, un mur est percé, et la lumière suit.
- **Rayons RTX.** Dans l'application pour ordinateur, les cœurs de calcul dédiés de la carte graphique trouvent la lumière de chaque pixel : ce qu'une fenêtre étale sur un sol, l'ombre sous une table, ce que reflète un sol humide, l'ombre exacte d'une lanterne. Sans carte de ce type, ou si elle ne suit pas, le moteur éclaire la scène avec ses sondes, de lui-même. [Explications](docs/ray-tracing.md), en anglais.
- **Toutes les heures du jour.** `engine.hour` règle d'un coup le soleil, la lune, le ciel, les ombres, la brume et les couleurs. La nuit a ses étoiles, ses ombres bleu marine et des lampes qui gardent leur couleur.
- **Lanternes, bougies et poêles.** `level.lamps` les déclare : ils s'allument à leur heure, vacillent et projettent des ombres douces, celle de leur propre corps comprise.
- **Matières scannées.** 31 surfaces photographiées et une bibliothèque de recettes, avec usure, humidité, poussière et flaques. Une nouvelle recette s'écrit en quelques lignes de GLSL.
- **Objets scannés.** Une commande transforme des modèles `.glb` et `.gltf` en objets de votre lieu, avec des versions légères pour le lointain, jugées à l'image : aucune poignée ne disparaît. [Explications](docs/objects.md), en anglais.
- **Eau et reflets.** Houle, éclats nets, miroirs pour l'eau et les sols mouillés, lumière qui danse sur les murs, objets qui flottent, dérivent et s'entrechoquent.
- **Une image de photographe.** Un préréglage développe n'importe quel lieu comme une bonne photo, de l'aube à la nuit : une salle et ce que montre sa porte gardent chacune leur exposition, comme pour l'œil. Puis exposition locale, balance des blancs automatique, rayons dans la poussière, étalonnage, grain. `engine.photograph()` prend une photo 4K sans bruit.
- **Un joueur avec un corps** et une lampe torche, et des **sons synthétisés**, sans aucun fichier audio.
- **Sur ordinateur.** Une commande ouvre le jeu fini dans sa propre fenêtre, une autre fabrique l'application Windows, sans rien à installer pour le joueur. [Explications](docs/desktop.md), en anglais.
- **Des attentes courtes.** Les programmes d'un jeu fini sont compilés d'avance, les textures légères arrivent d'abord, et la lumière se pose pendant que le reste charge.

Le moteur ne connaît rien du jeu : ses règles, son histoire et son interface restent de ton côté.

## Où il va

PhotoReal Engine doit devenir un moteur de jeu complet, pas seulement un moteur de rendu. Tout ce qui précède existe aujourd'hui. Ce qui suit est prévu, et rien n'en est encore dans le moteur :

- **Un cœur sans image**, qu'un serveur de jeu peut aussi utiliser : temps fixe, entités, une seule façon de se déplacer et de se heurter pour le joueur et le serveur.
- **Le multijoueur** : un serveur qui décide, et des joueurs qui restent d'accord avec lui.
- **Une physique générale**, au-delà des collisions du joueur et des objets qui flottent.
- **Des personnages** autres que le joueur.
- **De grands mondes**, chargés autour du joueur à mesure qu'il avance.

Le [journal des versions](CHANGELOG.md), en anglais, dit quand chacun arrive.

## Essayer

```sh
git clone https://github.com/kruker9/photoreal
cd photoreal
npm install
npm run desktop
```

Il faut Node 22.12 ou plus récent. Les exemples s'ouvrent dans l'application pour ordinateur : c'est là que le moteur s'essaie, se mesure et se teste. `npm run dev` les montre plutôt dans un navigateur, et suit les changements du code au fil de l'écriture.

**Room** est le plus petit lieu complet. **Storeroom** y ajoute des objets scannés. **Sundial** est un petit jeu où l'on déplace le soleil. **Embed** montre une scène dans une page web ordinaire, chargée au clic : [explications](docs/web-page.md), en anglais.

## Fabriquer l'application

Dans le dossier de ton jeu :

```sh
npm install --save-dev electron @electron/packager
npx vite build
npx photoreal-desktop run dist     # l'essayer
npx photoreal-desktop build dist   # fabriquer l'application Windows, dans desktop/
```

Le dossier créé dans `desktop/` est complet : copie-le sur n'importe quel ordinateur sous Windows et lance le jeu.

## Avec ou sans carte RTX

Rien à choisir, rien à installer. Au démarrage, l'application demande à la carte graphique si elle sait lancer des rayons :

| Le joueur a | Ce qui éclaire la scène |
|---|---|
| une carte avec des cœurs de ray tracing (NVIDIA RTX, AMD Radeon RX 6000 ou plus récente, Intel Arc) | des rayons pour chaque pixel, par-dessus la lumière des sondes |
| la même carte, trop lente pour ce jeu | les sondes, après quelques secondes de réglage automatique |
| une autre carte | les sondes |
| un navigateur | les sondes : une page web n'a pas accès à ces cœurs |

Les sondes sont la lumière indirecte que le moteur a toujours eue : un jeu reste beau partout, et rien ne s'écrit deux fois dans un lieu. Le programme qui lance les rayons est livré avec le paquet de chaque [version](https://github.com/kruker9/photoreal/releases) ; `npm run native` le construit depuis sa source, dans [native/](native).

## Limites actuelles

Un seul lieu à la fois, 8 lumières ponctuelles au plus, pas de physique au-delà des collisions du joueur, pas de personnages animés autres que le joueur, pas d'éditeur. Vérifié dans l'application sous Windows et dans Chrome, pas sur téléphone.

## Licence

Copyright © 2026 Rayan Desfossez. Le code est sous [licence GPL, version 3 ou ultérieure](LICENSE) : un jeu distribué avec le moteur doit publier son code sous la même licence. Pour d'autres conditions, ouvre une issue. Les scans et le personnage viennent de sources CC0, listées dans [CREDITS.md](CREDITS.md).
