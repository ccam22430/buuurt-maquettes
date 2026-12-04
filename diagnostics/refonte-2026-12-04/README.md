# Refonte BUUURT V1 et recette du 4 décembre 2026

Branche `refonte/2026-12-04`, récupérée à `ccc7698` puis travaillée sur place. Les commits `373a8b8` et `ccc7698` sont les bases examinées. La recette initiale en Chromium à 390 × 844 mesurait des cartes de 391 à 418 px malgré les règles compactes. Le sélecteur commun `.nearby` recevait plusieurs mises en page incompatibles. Les nouvelles cartes ont leurs propres styles et constituent un composant commun au fil, au QR, aux favoris et aux fiches.

| Lot | Fichiers principaux | État |
| --- | --- | --- |
| Fil universel | `revue/hab-vit-001.html`, `buuurt-compact-post.js`, `buuurt-posts-data.js`, `buuurt-refonte.css` | Codé et vérifié en émulation. Trois cartes intégrales à 390 × 844, une quatrième partiellement visible, dix familles du catalogue commerçant, priorité du commerce scanné, trois filtres, détails, compte et favoris. |
| QR et ordre commerçant | `revue/com-ordre-annonces.html`, `com-ordre-annonces.js`, `buuurt-scan.js`, `hab-vit-001.html` | Codé et vérifié en émulation. Génération d’un QR à URL stable par commerce, déplacement avec événements tactiles Chromium et persistance après rechargement. L’ordre mémorisé s’applique au QR. Le décodage logiciel de l’image vérifie la même URL pour le matériel en NL et EN et une autre URL pour la boulangerie. Chaque URL ouvre l’identité attendue. Le scan physique du code reste à tester. |
| Jeu | `revue/buuurt-scan.js` | Scénarios locaux pour jeu absent, commerce non participant, campagne active, étape accomplie et campagne terminée. La progression ne bloque pas la consultation. |
| Fiche commerce et annonce | `revue/hab-fiche-001.html`, `hab-fiche-refonte.js`, `hab-vit-001.html` | Fiche avec et sans galerie, horaires, description, détail, navigation et thème vérifiés. Les actions Appeler et WhatsApp restent simulées pour l’exemple matériel. Le site web s’affiche seulement lorsqu’une URL est fournie. |
| Inventaires | `revue/admin-inventaires-annonces.html`, `admin-inventaires-annonces.js`, `buuurt-scan.js` | Deux sélections indépendantes désactivées par défaut. Exclusion des mêmes familles dans les candidats démo, au plus deux publicités dans le QR et budget d’affichages partagé avec le fil et la fiche annonce lorsqu’il est configuré. Réglage local Super Admin. Les familles et listes de proximité des fixtures ne constituent pas une qualification commerciale de commerces réels. |
| Itinéraire | `revue/buuurt-route.js`, `revue/vendor/leaflet-1.9.4/` | Carte OSM et recherche PDOK vérifiées en direct. Origine scannée, saisie manuelle, consentement et position GPS émulée vérifiés. Géométrie et distance du trajet vérifiées avec réponse de test. Calcul réel bloqué dans cet environnement. |
| Autres maquettes | `revue/buuurt-revue-surfaces.css`, `buuurt-refonte-theme.js`, `buuurt-review-language.js`, bibliothèque et écrans existants | Thème partagé. Le contrôle automatisé couvre l’ouverture de 21 routes, les redirections, les liens HTML visibles, la largeur et la bascule. Vérifications métier ciblées supplémentaires sur la copie des horaires, leur persistance, la navigation des photos à l’aperçu puis à la publication, la conservation du mode de publication en anglais et le contrôle de l’e-mail de démonstration. La recette métier exhaustive reste ouverte. |
| Sponsorisation | `revue/com-pub-spon-003.html` et interfaces connexes dans le dépôt de recette | Géométries conservées, codé et recetté sur [la branche isolée](https://github.com/ccam22430/buuurt-recette/tree/recette/refonte-2026-12-04). Validation visuelle réservée au CIO. |

## Itinéraire et données

Les commerces de la maquette ont des libellés de rue de démonstration. La carte place les rues sur leurs centroïdes issus de PDOK BAG/NWB. Les adresses de porte vérifiées restent nécessaires pour une distance jusqu’à une entrée réelle. Le service FOSSGIS `routing.openstreetmap.de/routed-foot` a été interrogé et a renvoyé un refus HTTP 403 lors du sondage. Le navigateur a confirmé le repli sans distance calculée, avec carte et navigation piétonne externe. Le rendu d’une ligne de trajet et de la valeur renvoyée a été testé avec une réponse Playwright injectée. OpenStreetMap et PDOK étaient accessibles dans cette exécution. Le contexte de test Chromium accepte le certificat d’intermédiation réseau de l’environnement pour les ressources externes. Le code de la maquette utilise HTTPS normal.

## Comparaison des fiches et catalogue actif

- [Fiche avant refonte dans maquettes](https://github.com/ccam22430/buuurt-maquettes/blob/ccc769881284a33e9e4100d8977da4d52bdda94c/revue/hab-fiche-001.html) et [fiche dans recette](https://github.com/ccam22430/buuurt-recette/blob/b4fe466/revue/hab-fiche-001.html). Le premier exemplaire contient en plus le module d’introduction commerçant relié à l’inscription. Le header recette a aussi un fournisseur de notifications non lues en propre. La refonte part de maquettes et conserve le module d’introduction, le suivi, les alertes, le contact simulé et le partage. La branche de recette conserve sa fiche et ses dépendances.
- L’adresse de démonstration de la fiche bricolage divergeait de la rue du fil. La nouvelle maquette utilise Jan Evertsenstraat sur les deux surfaces et affiche son caractère indicatif dans la carte.
- Les entrées « QR caisse » ont quitté le catalogue actif. Les fragments `HAB-CAI-001` et `USR-POS-001` restent des alias du QR unique. Le prototype historique intégré et les anciens fichiers sont conservés.
- L’ancienne création « Nouveauté » reste dans `revue/creer-nouveaute-archive.html`. Son ancienne URL conduit à la création « Découverte » documentée dans `TERMINOLOGIE-CATEGORIES-2026-11-23.md`.
- Registre de référence consulté sur [la branche d’audit indépendante](https://github.com/ccam22430/buuurt-maquettes/blob/a8d264a7ff6cecf03c7d82bbc14501cc4487a190/AUDIT-MAQUETTES-2026-12-03.md). Le dernier inventaire des pages hors sommaire a aussi été relu. Les autres versions concurrentes et l’historique restent disponibles jusqu’à arbitrage.

## Preuves et exécution

[Résultats P0](resultats-p0.txt) · [Résultats des ouvertures P1](resultats-surfaces.jsonl) · [Fil clair](fil-clair-nl-390.png) · [Fil sombre](fil-sombre-nl-390.png) · [QR sponsorisé](qr-sponsor-nl-390.png) · [Fiche commerce](fiche-commerce-en-390.png) · [Carte piétonne](carte-pietonne-en-390.png).

Les tests ont utilisé Chromium avec Playwright à 390 × 844. Le fil et la fiche ont aussi été ouverts à 320, 768 et 1440 px. Aucun appareil physique n’a été utilisé. Démarrer un serveur local à la racine du dépôt et exécuter les scripts avec Chromium et Playwright Python disponibles.

```sh
BUUURT_URL=http://127.0.0.1:8765/revue python diagnostics/refonte-2026-12-04/recette_mobile.py
BUUURT_URL=http://127.0.0.1:8765/revue python diagnostics/refonte-2026-12-04/recette_surfaces.py
```

## Validations restantes

Recette exhaustive des écrans P1, calcul piéton de bout en bout avec service joignable, lecture du QR et utilisation tactile sur appareil physique, arbitrages entre versions concurrentes, validation visuelle CIO de la carte. Le tableau de bord commerçant et le parcours habitant du catalogue embarqué ont reçu le thème commun. Aucun parcours autonome pour les statistiques ou BUUURTI n’a été vérifié dans les dépôts examinés. Le mode clair a été choisi comme état initial de revue. Les contrôles techniques du présent dossier sont en attente des vérifications indépendantes UXI, VERITAS, GATEKEEPER et MEMORIA.

## Logo officiel transparent

[Décision du 4 décembre et recette graphique](../logo-2026-12-04/README.md).

## Reprise des parcours habitant

La recette a reproduit une erreur de navigation. Le lien de Bakery De Pijp ouvrait la fiche Doe-het-zelf. L’annuaire et la liste des suivis transmettent maintenant l’identifiant du commerce à la fiche commune et conservent la langue et le contexte de scan lorsqu’il est présent. Les fiches renseignées réutilisent leurs annonces. Quand données et visuels facultatifs manquent, la fiche affiche les éléments disponibles.

Vérifié en Chromium à 390 × 844 par `recette_suivis.py`. Les huit fiches ouvrent sur le commerce attendu. Le test couvre aussi le lien depuis les suivis, la connexion de démonstration, l’activation d’une alerte hebdomadaire, sa persistance et le désabonnement. [Résultats de la reprise](resultats-suivis.txt)

Le sondage de l’itinéraire a ensuite testé les hôtes FOSSGIS OSRM et Valhalla avec des coordonnées de rues de démonstration. Dans les deux cas, le proxy de l’environnement refuse le tunnel HTTPS avec un code 403. La recherche d’adresse PDOK reste joignable. Le calcul d’un itinéraire réel reste à vérifier dans un environnement autorisé à joindre un service piéton.

## Réouverture du commerce et logos par thème

HAB-VIT-001 ne crée plus de contexte QR en ouvrant le fil ordinaire. Une entrée explicite avec un commerce reconnu incrémente le compteur local de la maquette et transforme l’URL en contexte de consultation. Une réouverture ou un rechargement de cette URL n’enregistre aucun scan supplémentaire. Le compteur est stocké dans la session de démonstration.

L’inventaire du pop-up est réservé une fois pour ce scan. Les publicités autorisées restent accessibles lors de la réouverture sans nouvelle réservation sur le plafond commun. La désactivation de l’inventaire prend effet lors de la réouverture. Le jeu, l’ordre commerçant, les annonces actives et les paramètres de retour conservent leur état. Les textes NL, EN et FR ont été contrôlés.

[Résultats du QR](resultats-reouverture-qr.jsonl) · [Pop-up rouvert à 390 × 844](qr-rouvert-nl-390.png) · [Recette Light et Dark](../logo-dual-2026-12-04/README.md)

La non-régression P0 a aussi vérifié le fil, les fiches, l’ordre tactile et les parcours d’itinéraire après la correction. La fermeture immédiate du dialogue d’itinéraire pouvait laisser une animation Leaflet accéder à la carte détruite. Le cadrage automatique est désormais immédiat. Le service de calcul piéton réel reste inaccessible depuis le Cloud. [Non-régression P0](resultats-non-regression-logo-qr.txt)

## Consolidation graphique Light/Dark

[Recette de la signature graphique et preuves de non-régression](../identite-2026-12-04/README.md).
