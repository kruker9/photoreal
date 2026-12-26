# PhotoReal Engine

Un moteur de rendu photoréaliste à la première personne pour le navigateur, au-dessus de [three.js](https://threejs.org). Tu décris un lieu, le moteur l'éclaire, à toute heure du jour, en temps réel.

[English](README.md) · La documentation détaillée est en anglais, dans [docs](docs/getting-started.md).

![Un hangar à bateaux abandonné à 19 h 12 : les vitraux colorent le sol, la porte ouverte encadre un clocher noyé](docs/images/slipway.jpg)

| | |
|---|---|
| ![Coucher de soleil sur le lac, reflété dans l'eau](docs/images/lake-sunset.jpg) | ![Un vitrail vu à un mètre](docs/images/stained-glass.jpg) |
| ![Six fenêtres à vitraux et leur lumière sur le sol](docs/images/windows.jpg) | ![Pavés mouillés, rails et pierre de taille qui descendent dans l'eau](docs/images/cobbles.jpg) |

*La cale aux vitraux, un lieu du jeu AfterDusk, capturé dans le navigateur. La lumière est calculée en direct.*

## Ce qu'il fait

- **Lumière indirecte en temps réel.** Une grille de sondes lance des rayons sur la carte graphique et se rallume à chaque image, sur plusieurs rebonds. Rien n'est calculé d'avance : le soleil bouge, une porte s'ouvre, un mur est percé, et la lumière suit.
- **Toutes les heures du jour.** `engine.hour` règle d'un coup le soleil, la lune, le ciel, les ombres, la brume et les couleurs.
- **Matières scannées.** 31 surfaces photographiées et une bibliothèque de recettes, avec usure, humidité, poussière et flaques. Une nouvelle recette s'écrit en quelques lignes de GLSL.
- **Eau et reflets**, **image de photographe**, **joueur avec un corps et une lampe torche**, **sons synthétisés**.

Le moteur ne connaît rien du jeu : règles, histoire, interface et multijoueur restent de ton côté.

## Essayer

```sh
git clone https://github.com/kruker9/photoreal
cd photoreal
npm install
npm run dev
```

**Room** est le plus petit lieu complet. **Sundial** est un petit jeu où l'on déplace le soleil.

## Limites de la version 0.1

Un seul lieu à la fois, 8 lumières ponctuelles au plus et sans ombre propre, pas de physique au-delà des collisions du joueur, pas de personnages animés autres que le joueur, pas d'éditeur. Vérifié dans Chrome sur ordinateur, pas sur téléphone.

## Licence

Copyright © 2026 Rayan Desfossez. Le code est sous [licence GPL, version 3 ou ultérieure](LICENSE) : un jeu distribué avec le moteur doit publier son code sous la même licence. Pour d'autres conditions, ouvre une issue. Les scans et le personnage viennent de sources CC0, listées dans [CREDITS.md](CREDITS.md).
