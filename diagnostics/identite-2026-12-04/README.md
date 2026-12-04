# Consolidation graphique BUUURT V1 — 4 décembre 2026

Les deux logos validés restent identiques à la livraison précédente. La palette provient du mode RGB de pixels opaques ou quasi opaques, avec un alpha supérieur à 230, dans chacune des zones graphiques du fichier Light officiel.

| Famille | Couleur du logo | Zone source |
| --- | --- | --- |
| Rose | `#FA0259` | Soulignement et traits dynamiques |
| Bleu | `#006CDA` | Traits au-dessus des maisons |
| Vert | `#6BC101` | Arbre |
| Jaune | `#FCCF01` | Façades jaunes |
| Turquoise | `#00C6D5` | Façade turquoise |

Le [motif extrait](../../revue/assets/buuurt-motif.png) utilise un recadrage de 320 × 379 px à partir de la coordonnée (1417, 346) de l’image originale de 1774 × 887 px. Une marge transparente masque la partie de la ponctuation qui entrait dans le recadrage. Les pixels visibles conservés ont été comparés à la source. Aucune ressource graphique n’a été générée.

## Travaux livrés

- `revue/buuurt-identite.css` centralise les couleurs de référence, les variantes de contraste, le focus, les états sélectionnés, les actions secondaires, les notifications, le motif et la ligne multicolore.
- `revue/buuurt-refonte.css` et `buuurt-compact-post.js` portent les accents du fil, les pictogrammes de type, les favoris, Détails et l’accent jaune du jeu. Les annonces sponsorisées conservent leurs libellés, dimensions et règles.
- La bibliothèque, ses entrées embarquées et le catalogue de revue utilisent les surfaces, accents et thèmes communs. Les onglets du tableau de bord ont été rendus lisibles en Dark. Le lien existant « Créer une annonce » cible désormais l’écran MER-004 de la bibliothèque.
- La branche `recette/refonte-2026-12-04` applique les mêmes ressources et le même thème aux vues de recette, y compris les écrans historiques encore présentés au catalogue actif. L’autre version du fil y conserve ses règles propres. Les couleurs de géographie et de statut commercial restent locales.
- Aucun écran autonome Tirelire ou BUUURTI n’a été recensé dans les deux branches actives. Les écrans financiers et d’administration existants continuent d’utiliser leurs règles métier.

## Mesures et non-régression

Comparaison avant/après de la largeur de document, de la hauteur d’en-tête et de quartier, de la hauteur des six annonces, de la taille des photos et du nombre de cartes entièrement visibles. Mesures identiques à 320 × 740, 390 × 844 et 1440 × 900. Le fil montre trois annonces complètes à 390 × 844 et ses photographies restent à 90 × 90 px. Cibles tactiles de 44 px ou plus pour les cœurs, Détails et filtres.

Les couleurs de texte et d’accent vérifiées sur les fonds neutres ont un contraste mesuré de 5,99:1 ou plus. Les bordures de contrôle atteignent 3,71:1 en Light et 4,12:1 en Dark. Les huit contrôles axe-core 4.10.3 sur fil, QR normal, QR jeu et fiche commerce n’ont signalé aucune violation pour les règles WCAG testées. Ce contrôle automatisé ne remplace pas un audit complet WCAG 2.2 AA.

Les suites existantes ont rejoué les filtres, favoris, préférences, fiches, inventaires sponsorisés, jeux, glisser-déposer tactile émulé, réouverture QR NL/EN/FR et conservation d’état. Les 48 pages de revue et 39 entrées de bibliothèque ont été ouvertes à 390 × 844. Les outils de carte ont été revérifiés dans le dépôt de recette. Le service de calcul piéton réel reste bloqué par le proxy Cloud. La carte et le repli restent disponibles. Aucun appareil physique n’a été utilisé.

[Mesures, contrastes et audit](resultats-identite.jsonl) · [P0](resultats-p0.txt) · [QR](resultats-qr.jsonl) · [Suivis](resultats-suivis.txt) · [Écrans et catalogue](resultats-ecrans.jsonl) · [Portée de l’audit dans recette](https://github.com/ccam22430/buuurt-recette/tree/recette/refonte-2026-12-04/diagnostics/identite-2026-12-04)

## Captures Chromium

| Scénario | Light | Dark |
| --- | --- | --- |
| Fil | [PNG](fil-light.png) | [PNG](fil-dark.png) |
| Pop-up normal | [PNG](qr-normal-light.png) | [PNG](qr-normal-dark.png) |
| Pop-up avec jeu | [PNG](qr-jeu-light.png) | [PNG](qr-jeu-dark.png) |
| Fiche commerce | [PNG](fiche-commerce-light.png) | [PNG](fiche-commerce-dark.png) |
| Tableau de bord | [PNG](tableau-de-bord-light.png) | [PNG](tableau-de-bord-dark.png) |

[Comparatif du fil](comparatif-fil.png) · [Comparatif du pop-up](comparatif-qr-normal.png)

Le [script de recette](recette_identite.py) utilise Playwright Python avec Chromium et Pillow. Indiquer l’URL racine servie en HTTP dans `BUUURT_URL`. Indiquer le chemin local d’axe-core 4.10.3 dans `AXE_SCRIPT` pour activer le contrôle automatisé.

## Revue indépendante

Captures, mesures et journaux sont disponibles pour UXI, STRATOS, VERITAS et GATEKEEPER. Le contrôle visuel par le CIO et les vérifications indépendantes restent ouverts.
