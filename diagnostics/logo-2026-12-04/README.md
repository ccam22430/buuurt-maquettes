# Recette du logo transparent — 4 décembre 2026

Branche `refonte/2026-12-04`. Le PNG commun `revue/assets/buuurt-logo-officiel.png` reprend le fichier Google Drive original sans transformation. Empreinte SHA-256 `5e95d603d5833674b073ce2ecd62e1edb2e7e564f733d6e2f12e1d6b91d60c74`, 741 283 octets, RGBA, 1774 × 887 px. Le canal alpha contient 885 464 pixels entièrement transparents. [Source du logo](https://drive.google.com/file/d/1mcXqyqOCTQiksDUGSAZMEIKw22ImTiIB/view)

La feuille commune `revue/buuurt-brand.css` applique les dimensions et la transparence à la seule marque BUUURT. Les logos importés par les commerçants et les visuels des annonces restent indépendants. Les archives, instantanés de recette et leurs manifestes sont préservés.

## Vérification Chromium à 390 × 844

21 pages de revue et 19 entrées du catalogue ont chargé le PNG commun aux proportions 2:1, sans fond ni bordure derrière l’image. Le contrôle vérifie l’absence de débordement horizontal sur les pages de revue. Les 20 pages de ce dépôt dotées d’une bascule ont été contrôlées dans les deux thèmes. Les autres pages ont été vérifiées dans leur thème existant. Toutes les hauteurs d’en-tête mesurées sont stables ou réduites par rapport à la branche avant correction.

[Fil clair](fil-logo-clair-390.png) · [Fil sombre](fil-logo-sombre-390.png) · [Résultats détaillés](resultats.jsonl)

Le lettrage noir reste peu contrasté sur le fond sombre, comme le montre la capture. L’illustration colorée reste visible. Le fichier officiel conserve ses pixels et reçoit le même traitement graphique dans les deux thèmes.

| Écran | En-tête avant, px | En-tête après, px |
| --- | ---: | ---: |
| `admin-inventaires-annonces.html` | 77.5 | 74 |
| `com-001.html` | 76 | 76 |
| `com-auth-001.html` | 87 | 87 |
| `com-auth-002.html` | 87 | 87 |
| `com-auth-003.html` | 87 | 87 |
| `com-ins-001.html` | 82 | 60 |
| `com-ins-002.html` | 60.5 | 60.5 |
| `com-ins-003.html` | 76 | 76 |
| `com-ins-004.html` | 76 | 76 |
| `com-ins-005.html` | 76 | 76 |
| `com-ordre-annonces.html` | 77.5 | 74 |
| `com-pub-002.html` | 81 | 66.5 |
| `com-pub-003.html` | 76 | 76 |
| `com-pub-apercu-001.html` | 82 | 60 |
| `com-pub-spon-001.html` | 92 | 83 |
| `creer-offre-preview.html` | 78 | 71 |
| `hab-fiche-001.html` | 87 | 87 |
| `hab-notif-001.html` | 71 | 71 |
| `hab-suivi-002.html` | 71 | 71 |
| `hab-suivi-003.html` | 71 | 71 |
| `hab-vit-001.html` | 82 | 70 |
## Rejouer

Servir le dépôt en HTTP, puis exécuter `BUUURT_URL=http://127.0.0.1:8766 python diagnostics/logo-2026-12-04/recette_logo.py` depuis sa racine avec Playwright, Chromium et Pillow. Les vérifications sont réalisées en émulation tactile.

La recette ci-dessus correspond à la première livraison mono-logo. Pour le code actuel, utiliser [la recette Light et Dark](../logo-dual-2026-12-04/README.md).
