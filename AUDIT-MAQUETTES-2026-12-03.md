# Audit des maquettes — 3 décembre 2026

## Décision CIO validée le 3 décembre 2026
Conserver les deux versions de toute maquette concurrente dont la référence officielle reste incertaine. À chaque demande de page ou de travail sur cet écran, fournir les deux liens, signaler le doute et les différences connues, puis arbitrer avec le CIO au moment du travail concerné. Ne pas archiver les versions incertaines avant arbitrage. Ne jamais supprimer les anciennes pages. Archiver uniquement si un remplacement est explicitement validé ; retirer les archives de la bibliothèque principale et des parcours actifs. Une seule référence officielle par écran après arbitrage.

## Inventaire provisoire
Dépôts : ccam22430/buuurt-maquettes et ccam22430/buuurt-recette. Pour chaque chemin ci-dessous, conserver les deux fichiers et fournir les liens des deux dépôts lors des demandes.
- revue/com-ins-001.html à revue/com-ins-005.html : divergences inscription, progression, activités, coordonnées, médias.
- revue/hab-fiche-001.html : présentation commerçant.
- revue/com-auth-003.html : validation coordonnées et erreurs.
- revue/com-pub-002.html : choix publication, dépendances et navigation.
- revue/com-pub-spon-001.html : versions anciennes différentes ; carte circulaire COM-PUB-SPON-003 validée comme principe, présente dans recette ; ne pas réactiver les anciens visuels.
- creer-offre-preview.html, com-pub-003.html, com-pub-apercu-001.html : différence HTML limitée à une feuille CSS mobile dans recette ; dépendances à vérifier.
- hab-vit-001, hab-suivi-001/002/003, hab-notif-001, com-auth-001/002, creer-decouverte-preview, creer-evenement-preview : HTML identiques entre dépôts.
- Sommaires : 18 chemins HTML distincts dans maquettes, 20 dans recette.
Aucun archivage nouveau, aucun déploiement, aucune qualification indépendante effectués. Audit en cours.

## Contrôle statique recette — lot 1 (3 décembre 2026)
Sommaire `revue/index.html` relu : 20 destinations HTML distinctes. Les cinq premières sont accessibles ; empreintes blob et dépendances déclarées :

| Fichier sous revue/ | Blob SHA | CSS/JS déclarés |
|---|---|---|
| hab-vit-001.html | c17c500e96de8f915295fecce2b2692379b87202 | buuurt-theme.css, buuurt-demo-account.js, buuurt-theme.js, buuurt-review-tools.js, buuurt-shared-header.js |
| com-auth-001.html | a3988a965e2ed744a4305e226613d3c5fc7f9158 | buuurt-theme.css, buuurt-theme.js, buuurt-shared-header.js |
| com-auth-002.html | f96a751ece402e5f75cc7dea52b5103ff2b318bd | idem |
| com-auth-003.html | 2390aedf6c61ab22a1b5961a866ed6305b0442d7 | idem |
| com-ins-001.html | 15f0f5244e9837c10369d07244a1b8d1054e6267 | idem |

Contrôle de présence HTML uniquement ; existence, empreintes et comportement des dépendances non encore vérifiés. Prochain lot : creer-offre-preview.html, com-pub-003.html, com-pub-002.html, com-pub-apercu-001.html, com-pub-spon-003.html. Aucun archivage ni qualification VERITAS.
