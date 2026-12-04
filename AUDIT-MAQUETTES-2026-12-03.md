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

## Contrôle statique recette — lot 2 (3 décembre 2026)
Cinq destinations supplémentaires accessibles (10/20 contrôlées en présence HTML). Blob SHA :
- creer-offre-preview.html : 51c97f4640faf288140e419f6a994edaef5821fb
- com-pub-003.html : e48131a95a81003cad2414c7db78d21b89c0229f
- com-pub-002.html : 669a61d21dd686615745e7ba96adce7612dd7b03
- com-pub-apercu-001.html : af2659733197ce725bb7828f4582e4a46b56d223
- com-pub-spon-003.html : 90a00521a62f6df58228e5a47fc31a85d877a85d
Les quatre premières déclarent buuurt-theme.css/js et buuurt-shared-header.js ; offre, médias et aperçu déclarent aussi buuurt-mobile-review.css?v=1 ; com-pub-002 et 003 déclarent buuurt-review-tools.js.
SPON-003 déclare Leaflet 1.9.4 (CDN), polygon-clipping 0.15.7 (vendor), buuurt-radius.js?v=1, buuurt-extension-store.js?v=radius-1, buuurt-extension-copy.js?v=commercial-v1, buuurt-map-labels.js?v=orange-compact-marker-1, com-pub-spon-bike-view.js?v=symmetric-marker-hit-2, com-pub-spon-bike.js?v=select-all-yellow-1, com-pub-spon-geography.js?v=bike-1, com-pub-spon-draft.js, com-pub-spon-copy.js?v=typography, com-pub-spon-bike-model.js?v=portions-1, buuurt-shared-header.js?v=extension-1 ; CSS theme, map, territory, levels, bike, extension et mobile-review. Présence des références seulement, pas de preuve du rendu circulaire ni de résolution du défaut de clic. Les dépendances restent à ouvrir et comparer. Prochain cycle : extraire du sommaire les dix destinations restantes, contrôler par lots de cinq puis vérifier dépendances et navigation. Aucun archivage ni qualification indépendante.


## Contrôle statique recette — lot 3 (3 décembre 2026)
- com-pub-spon-001.html : 897b5236c6401bd18e5cda539da5a0c0add1537d ; dépendances : buuurt-theme.css, https://unpkg.com/leaflet@1.9.4/dist/leaflet.css, com-pub-spon-map.css?v=commercial-v1, com-pub-spon-territory.css?v=typography-2, https://unpkg.com/leaflet@1.9.4/dist/leaflet.js, com-pub-spon-geography.js?v=commercial-v1, com-pub-spon-draft.js, com-pub-spon-copy.js?v=typography, com-pub-spon-map.js?v=typography-2, buuurt-shared-header.js
- com-pub-spon-002.html : 302ab04d4e4a502d9641d84e33971e7403eb8d87 ; dépendances : buuurt-theme.css, https://unpkg.com/leaflet@1.9.4/dist/leaflet.css, com-pub-spon-map.css?v=commercial-v1, com-pub-spon-territory.css?v=typography-2, com-pub-spon-levels.css?v=1, https://unpkg.com/leaflet@1.9.4/dist/leaflet.js, com-pub-spon-geography.js?v=levels-1, com-pub-spon-draft.js, com-pub-spon-copy.js?v=typography, com-pub-spon-levels-model.js?v=1, com-pub-spon-levels.js?v=1, buuurt-shared-header.js
- com-pub-spon-commercial.html : 20f306871921b96058c2408b17056acf78dfa981 ; dépendances : buuurt-theme.css, com-pub-spon-map.css?v=levels-1, com-pub-spon-territory.css?v=typography-2, buuurt-commercial.css?v=1, buuurt-mobile-review.css?v=1, com-pub-spon-bike-model.js?v=2, buuurt-extension-store.js?v=1, buuurt-commercial.js?v=1, buuurt-commercial-copy.js?v=1, buuurt-commercial-geo.js?v=1, buuurt-commercial-admin.js?v=1, buuurt-shared-header.js?v=extension-1
- hab-suivi-001.html : f7187215177a2fd92362baf399fadd441dcdf832 ; dépendances : 
- hab-suivi-002.html : 9d8a55d481f26f773950910623720776f342b7d4 ; dépendances : buuurt-theme.css, buuurt-theme.js, buuurt-demo-account.js, buuurt-shared-header.js
Contrôle de présence et références déclarées uniquement. Prochain lot : hab-suivi-003, hab-fiche-001, hab-notif-001, com-pub-spon-requests, adm-geo-003. Aucun archivage ni qualification indépendante.


## Contrôle statique recette — lot 4 (3 décembre 2026)
- hab-suivi-003.html : a12a918166dbf87908bc2752df8a6d8dd8ed95f7 ; CSS/JS : buuurt-theme.css, buuurt-theme.js, buuurt-demo-account.js, buuurt-shared-header.js ; liens HTML : index.html, hab-suivi-002.html, hab-vit-001.html?lang=fr, hab-suivi-003.html, hab-fiche-001.html, hab-vit-001.html?lang=, hab-suivi-003.html?lang=, hab-fiche-001.html?lang=, hab-suivi-002.html?lang=
- hab-fiche-001.html : 1e00bef1fb77239ff3120bee55c7edc120e2b293 ; CSS/JS : buuurt-theme.css, buuurt-theme.js, buuurt-demo-account.js, buuurt-shared-header.js ; liens HTML : index.html, hab-suivi-001.html, hab-suivi-002.html, hab-suivi-003.html, hab-fiche-001.html, hab-vit-001.html?lang=
- hab-notif-001.html : adaad057acba81fe83839f626662af65d7f477dd ; CSS/JS : buuurt-theme.css, buuurt-theme.js, buuurt-demo-account.js, buuurt-shared-header.js ; liens HTML : index.html, hab-fiche-001.html, hab-suivi-001.html, hab-suivi-002.html, hab-suivi-003.html, hab-fiche-001.html?lang=
- com-pub-spon-requests.html : 76da2051546204482db591e4276711cd49ef3845 ; CSS/JS : buuurt-theme.css, https://unpkg.com/leaflet@1.9.4/dist/leaflet.css, com-pub-spon-map.css?v=commercial-v1, com-pub-spon-territory.css?v=typography-2, com-pub-spon-levels.css?v=1, com-pub-spon-bike.css?v=2, com-pub-spon-extension.css?v=3, buuurt-mobile-review.css?v=1, https://unpkg.com/leaflet@1.9.4/dist/leaflet.js, com-pub-spon-geography.js?v=bike-1, com-pub-spon-draft.js, com-pub-spon-copy.js?v=typography, com-pub-spon-bike-model.js?v=2, vendor/polygon-clipping-0.15.7.js, buuurt-radius.js?v=1, buuurt-extension-store.js?v=radius-1, buuurt-extension-copy.js?v=commercial-v1, com-pub-spon-bike-view.js?v=radius-1, com-pub-spon-requests.js?v=radius-1, buuurt-shared-header.js?v=extension-1 ; liens HTML : index.html, com-pub-002.html#fr-MER-PUB-002
- adm-geo-003.html : 47dc6d948bc1f56ae64f6f019b59cc27c56f19e3 ; CSS/JS : buuurt-theme.css, https://unpkg.com/leaflet@1.9.4/dist/leaflet.css, com-pub-spon-map.css?v=commercial-v1, com-pub-spon-territory.css?v=typography-2, com-pub-spon-levels.css?v=1, com-pub-spon-bike.css?v=2, https://unpkg.com/leaflet@1.9.4/dist/leaflet.js, com-pub-spon-geography.js?v=bike-1, com-pub-spon-draft.js, com-pub-spon-copy.js?v=typography, com-pub-spon-bike-model.js?v=portions-1, vendor/polygon-clipping-0.15.7.js, buuurt-radius.js?v=1, buuurt-extension-store.js?v=radius-1, buuurt-extension-copy.js?v=1, com-pub-spon-bike-view.js?v=radius-1, com-pub-spon-bike-admin.js?v=radius-1, buuurt-shared-header.js?v=extension-1 ; liens HTML : com-pub-spon-requests.html?role=admin, index.html, com-pub-002.html#fr-MER-PUB-002
Contrôle de présence et références statiques uniquement. Prochaine étape : vérifier les dépendances effectives et navigation des deux dépôts, en priorité SPON-003. Aucun archivage ni qualification indépendante.

## Contrôle des dépendances circulaires recette — 3 décembre 2026
Présence vérifiée via GitHub (branche par défaut, empreintes blob) :
- revue/buuurt-radius.js : 94dfdc167afe81bf579821cf81d0869847bf8d2e
- revue/com-pub-spon-bike-view.js : be0bc50055daf60521536efee2dc110096eec804
- revue/com-pub-spon-bike.js : 0a17eb1ded4c3676dbfd185394658b98bb8a9950
- revue/com-pub-spon-bike-model.js : 82379644afcd343b85b66665f3faa1078e997775
- revue/buuurt-map-labels.js : 16bb2b67b821d3ba28615d3331145a78eb2f964a
- revue/buuurt-extension-store.js : 14113439c75fce14150c57d8b916468e170eb955
- revue/buuurt-extension-copy.js : e69245e7cb98e5d2bf8439793aa8fc78a5dcb7f9
- revue/data/amsterdam-levels-areas.geojson : 51b7a1745047d300664ab72611e75a86f1f9d199
- revue/data/amsterdam-levels-wijken.geojson : e173c26364ec0bdf5f322c7acfcacf5e5637b587
- revue/data/amsterdam-radius-fixtures.json : b9d66ca95cadf1c84b631ce3110cb4f0b41f68e5
Le chargeur loadBikeData utilise bien data/ ; les trois ressources existent à cet emplacement. Les 404 obtenues en cherchant directement sous revue/ ne constituent donc pas des liens cassés. Le code confirme radiusCircle, radiusBands, configuration locale et repositionnement des marqueurs. Valeurs par défaut urban 1000/3000 m, rural 5000/10000 m : divergence potentielle avec les rayons 5/10 km évoqués dans les décisions ; ne pas modifier sans vérifier la spécification et les paramètres effectifs. Les données géographiques ont été contrôlées en présence, non en intégrité exhaustive. Aucun test navigateur ni VERITAS. Prochain lot : autres CSS/JS et vendor de SPON-003, puis comparaison des dépendances des deux dépôts. Aucun archivage ni modification applicative.

## Comparaison inter-dépôts — 4 décembre 2026
Lecture directe des branches par défaut :
| Ressource revue/ | Maquettes (blob) | Recette (blob) |
|---|---|---|
| buuurt-shared-header.js | 15665375d57378f8e272ad79bcaaf1d03ad97511 | dc5bc38752a9f4e7d740e794e081b15b2fc8d5ba |
| buuurt-theme.css | e068ca7b5a3c267300b9a020214ce44c40c9627f | identique |
| buuurt-theme.js | ad0efc4468788cf8866c3f74313bea94758bfd3e | identique |
| index.html | 2c51436684d863ffa64bb6a7cbf1d6ebf59be384 | 029c2a9430b1bf83179b603d5d66eafd288df540 |
| com-pub-spon-003.html | 404 à ce chemin | 90a00521a62f6df58228e5a47fc31a85d877a85d |
Le header recette ajoute le calcul des notifications non lues, les écouteurs storage et buuurt-notifications-change, une liste de liens dans la modale et markRead au clic. HTML identique ne signifie donc pas comportement identique. Conserver les deux versions : [maquettes](https://github.com/ccam22430/buuurt-maquettes/blob/HEAD/revue/buuurt-shared-header.js), [recette](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/buuurt-shared-header.js). Sommaires : 18 contre 20 destinations ; inscription 002–005 seulement référencées dans maquettes, six destinations sponsorisation/admin seulement dans recette (SPON-001/002/003, commercial, requests, ADM-GEO-003). Absence du chemin SPON-003 dans maquettes confirmée, sans conclure à l'absence de toute autre version ailleurs. [Carte recette](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-pub-spon-003.html). Aucun changement applicatif. Tests navigateur, inventaire exhaustif des archives, navigation et VERITAS restent ouverts. Les constats d'arbres Git du cycle précédent ne sont pas revérifiés dans ce cycle.

## Inventaire des pages hors sommaire — 4 décembre 2026

### buuurt-maquettes
Arbre d8f953e102102203d97b21b759d95ee71256618e, 382 entrées, troncature false. 25 pages HTML directement sous revue/ hors index. Aucun chemin contenant archive, obsolete ou legacy (recherche nominale, pas preuve d'absence d'archives historiques). Pages sans mention littérale dans index :
- [revue/com-001.html](https://github.com/ccam22430/buuurt-maquettes/blob/HEAD/revue/com-001.html) — blob 38421017d378e633405fe7d6a572c1a877add36a
- [revue/com-pub-001.html](https://github.com/ccam22430/buuurt-maquettes/blob/HEAD/revue/com-pub-001.html) — blob 6af0f037f39c8dff7381eadd8c6c41f43424df95
- [revue/com-pub-spon-001.html](https://github.com/ccam22430/buuurt-maquettes/blob/HEAD/revue/com-pub-spon-001.html) — blob fc572680b9537fc50271e17d3031fe938822fd9d
- [revue/creer-decouverte-preview.html](https://github.com/ccam22430/buuurt-maquettes/blob/HEAD/revue/creer-decouverte-preview.html) — blob eda85603af685cc95a7e10cf623b5278d4c1ae41
- [revue/creer-evenement-preview.html](https://github.com/ccam22430/buuurt-maquettes/blob/HEAD/revue/creer-evenement-preview.html) — blob 6cec92e5a5499eb5c3cb32d514ee0247983a595f
- [revue/creer-nouveaute-preview.html](https://github.com/ccam22430/buuurt-maquettes/blob/HEAD/revue/creer-nouveaute-preview.html) — blob e742023b8edb116f9c6acbb3c12846ec555a468a
- [revue/hab-vit-001-v3.html](https://github.com/ccam22430/buuurt-maquettes/blob/HEAD/revue/hab-vit-001-v3.html) — blob eaa621942885d23457aa126d18f523273a3d4425

### buuurt-recette
Arbre b4fe46626f77a97c7bac6df786f5722c0977150a, 2172 entrées, troncature false. 32 pages HTML directement sous revue/ hors index. Aucun chemin contenant archive, obsolete ou legacy (recherche nominale, pas preuve d'absence d'archives historiques). Pages sans mention littérale dans index :
- [revue/com-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-001.html) — blob 38421017d378e633405fe7d6a572c1a877add36a
- [revue/com-ins-002.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-ins-002.html) — blob b893e7b21012a441e98b99ef98b706a06e0f13ea
- [revue/com-ins-003.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-ins-003.html) — blob 48521edfff9d1b61ddf3cad3c75c2b875e491944
- [revue/com-ins-004.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-ins-004.html) — blob 4879ba729032bb5ebd59cfce97026e9e89658484
- [revue/com-ins-005.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-ins-005.html) — blob de0088664fc7de697928ceec3b2497fd62904556
- [revue/com-pub-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-pub-001.html) — blob 6af0f037f39c8dff7381eadd8c6c41f43424df95
- [revue/com-pub-spon-extension.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-pub-spon-extension.html) — blob 1088c3dbec4026a5b51bb705b587f2e749b3d775
- [revue/com-pub-spon-package.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-pub-spon-package.html) — blob f0745fa2f3765db2c8574fe5a603227544cb06eb
- [revue/creer-decouverte-preview.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/creer-decouverte-preview.html) — blob eda85603af685cc95a7e10cf623b5278d4c1ae41
- [revue/creer-evenement-preview.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/creer-evenement-preview.html) — blob 6cec92e5a5499eb5c3cb32d514ee0247983a595f
- [revue/creer-nouveaute-preview.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/creer-nouveaute-preview.html) — blob e742023b8edb116f9c6acbb3c12846ec555a468a
- [revue/hab-vit-001-v3.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/hab-vit-001-v3.html) — blob eaa621942885d23457aa126d18f523273a3d4425

Ces pages ne sont pas automatiquement obsolètes : conserver toutes les versions. Aucun déplacement sans preuve de remplacement validé. La recherche littérale ne constitue pas un test de navigation. Tests fonctionnels et VERITAS ouverts.
