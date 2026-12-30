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


## Inventaire HTML tous répertoires — 4 décembre 2026
Arbres Git récursifs non tronqués, mêmes SHA que le cycle précédent. Inventaire par chemin et empreinte, y compris les copies de recette hors revue/. Ces copies ne sont pas assimilées à des archives validées. Les liens HEAD sont mobiles ; les empreintes fixent les versions observées.

### buuurt-maquettes — 27 HTML, arbre d8f953e102102203d97b21b759d95ee71256618e
- [BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html](https://github.com/ccam22430/buuurt-maquettes/blob/HEAD/BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html) — 589d2d58aaae601d10e964af2701fbcb777839a8
- [revue/com-001.html](https://github.com/ccam22430/buuurt-maquettes/blob/HEAD/revue/com-001.html) — 38421017d378e633405fe7d6a572c1a877add36a
- [revue/com-auth-001.html](https://github.com/ccam22430/buuurt-maquettes/blob/HEAD/revue/com-auth-001.html) — a3988a965e2ed744a4305e226613d3c5fc7f9158
- [revue/com-auth-002.html](https://github.com/ccam22430/buuurt-maquettes/blob/HEAD/revue/com-auth-002.html) — f96a751ece402e5f75cc7dea52b5103ff2b318bd
- [revue/com-auth-003.html](https://github.com/ccam22430/buuurt-maquettes/blob/HEAD/revue/com-auth-003.html) — 75521334fcf6ba4051ef9e11a60ff7a01eaa9588
- [revue/com-ins-001.html](https://github.com/ccam22430/buuurt-maquettes/blob/HEAD/revue/com-ins-001.html) — 2b48e8986eba32be22bafcb247a9a1be256bc49c
- [revue/com-ins-002.html](https://github.com/ccam22430/buuurt-maquettes/blob/HEAD/revue/com-ins-002.html) — 2c125b7edb8bcb1fce6741a64943af6e34b16fe8
- [revue/com-ins-003.html](https://github.com/ccam22430/buuurt-maquettes/blob/HEAD/revue/com-ins-003.html) — a5bda2c41133a946865f5a3c25263141c31b5d09
- [revue/com-ins-004.html](https://github.com/ccam22430/buuurt-maquettes/blob/HEAD/revue/com-ins-004.html) — 86cb1bf4caf5f383daad2995dbcbd8d997b7ca74
- [revue/com-ins-005.html](https://github.com/ccam22430/buuurt-maquettes/blob/HEAD/revue/com-ins-005.html) — 8e52c0473afb572888c06613002092ef8744961d
- [revue/com-pub-001.html](https://github.com/ccam22430/buuurt-maquettes/blob/HEAD/revue/com-pub-001.html) — 6af0f037f39c8dff7381eadd8c6c41f43424df95
- [revue/com-pub-002.html](https://github.com/ccam22430/buuurt-maquettes/blob/HEAD/revue/com-pub-002.html) — dc42f1e1233e9111bd3850a0a466e32eeb8c10b2
- [revue/com-pub-003.html](https://github.com/ccam22430/buuurt-maquettes/blob/HEAD/revue/com-pub-003.html) — 5c318e0b8c0328e61d9790018ecf18c6b9fe3fc8
- [revue/com-pub-apercu-001.html](https://github.com/ccam22430/buuurt-maquettes/blob/HEAD/revue/com-pub-apercu-001.html) — 9837ffee3f819589b6b71a248b1f552592ef6b7d
- [revue/com-pub-spon-001.html](https://github.com/ccam22430/buuurt-maquettes/blob/HEAD/revue/com-pub-spon-001.html) — fc572680b9537fc50271e17d3031fe938822fd9d
- [revue/creer-decouverte-preview.html](https://github.com/ccam22430/buuurt-maquettes/blob/HEAD/revue/creer-decouverte-preview.html) — eda85603af685cc95a7e10cf623b5278d4c1ae41
- [revue/creer-evenement-preview.html](https://github.com/ccam22430/buuurt-maquettes/blob/HEAD/revue/creer-evenement-preview.html) — 6cec92e5a5499eb5c3cb32d514ee0247983a595f
- [revue/creer-nouveaute-preview.html](https://github.com/ccam22430/buuurt-maquettes/blob/HEAD/revue/creer-nouveaute-preview.html) — e742023b8edb116f9c6acbb3c12846ec555a468a
- [revue/creer-offre-preview.html](https://github.com/ccam22430/buuurt-maquettes/blob/HEAD/revue/creer-offre-preview.html) — 3539e067ad4116e6b951b9147f4a597803585f7d
- [revue/hab-fiche-001.html](https://github.com/ccam22430/buuurt-maquettes/blob/HEAD/revue/hab-fiche-001.html) — 25db79e3cdaecdea7e41f2a4e45204cb61475179
- [revue/hab-notif-001.html](https://github.com/ccam22430/buuurt-maquettes/blob/HEAD/revue/hab-notif-001.html) — adaad057acba81fe83839f626662af65d7f477dd
- [revue/hab-suivi-001.html](https://github.com/ccam22430/buuurt-maquettes/blob/HEAD/revue/hab-suivi-001.html) — f7187215177a2fd92362baf399fadd441dcdf832
- [revue/hab-suivi-002.html](https://github.com/ccam22430/buuurt-maquettes/blob/HEAD/revue/hab-suivi-002.html) — 9d8a55d481f26f773950910623720776f342b7d4
- [revue/hab-suivi-003.html](https://github.com/ccam22430/buuurt-maquettes/blob/HEAD/revue/hab-suivi-003.html) — a12a918166dbf87908bc2752df8a6d8dd8ed95f7
- [revue/hab-vit-001-v3.html](https://github.com/ccam22430/buuurt-maquettes/blob/HEAD/revue/hab-vit-001-v3.html) — eaa621942885d23457aa126d18f523273a3d4425
- [revue/hab-vit-001.html](https://github.com/ccam22430/buuurt-maquettes/blob/HEAD/revue/hab-vit-001.html) — c17c500e96de8f915295fecce2b2692379b87202
- [revue/index.html](https://github.com/ccam22430/buuurt-maquettes/blob/HEAD/revue/index.html) — 2c51436684d863ffa64bb6a7cbf1d6ebf59be384

### buuurt-recette — 99 HTML, arbre b4fe46626f77a97c7bac6df786f5722c0977150a
- [BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html) — 589d2d58aaae601d10e964af2701fbcb777839a8
- [com-ins-001-v2/index.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/com-ins-001-v2/index.html) — d4f3a17e252097cbd0b4bb10d974c24c2d9bd9d4
- [com-ins-001-v2/revue/com-ins-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/com-ins-001-v2/revue/com-ins-001.html) — c84ae5747f85d720593ac34d67b52f6f1a690058
- [com-ins-001-v2/revue/com-ins-002.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/com-ins-001-v2/revue/com-ins-002.html) — 3bcedfb0c7194ce876a74ad074230aadfef5c524
- [com-ins-001-v2/revue/com-ins-003.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/com-ins-001-v2/revue/com-ins-003.html) — 9d389c709d252d26a4eef31b425aaf5fb85a5265
- [com-ins-001-v2/revue/com-ins-004.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/com-ins-001-v2/revue/com-ins-004.html) — b9a135cc6ca5a2c48dc87bc7f763ef6d4a24c6f2
- [com-ins-001-v2/revue/com-ins-005.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/com-ins-001-v2/revue/com-ins-005.html) — a192c95a99f042e1c080deafa1ea207275946802
- [google-qual-003/index.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/google-qual-003/index.html) — d4f3a17e252097cbd0b4bb10d974c24c2d9bd9d4
- [google-qual-003/revue/com-ins-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/google-qual-003/revue/com-ins-001.html) — 9e990f9e369df6c6f014238011de2dcd1ecf0a0d
- [google-qual-003/revue/com-ins-002.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/google-qual-003/revue/com-ins-002.html) — a191e4bc777817ca3a340d2e936cd77b972f37d4
- [google-qual-003/revue/com-ins-003.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/google-qual-003/revue/com-ins-003.html) — d6f15ecc3c9ae9a95b64ebf0041250b0c2f5465f
- [google-qual-003/revue/com-ins-004.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/google-qual-003/revue/com-ins-004.html) — 131358bc9d60230632bfbc5fb03087ca64b94297
- [google-qual-003/revue/com-ins-005.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/google-qual-003/revue/com-ins-005.html) — eb295723b29f751a156e59ce845a85ab4bc14889
- [gov-2026-001/BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html) — 589d2d58aaae601d10e964af2701fbcb777839a8
- [gov-2026-001/revue/adm-geo-003.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/adm-geo-003.html) — 47dc6d948bc1f56ae64f6f019b59cc27c56f19e3
- [gov-2026-001/revue/com-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-001.html) — 38421017d378e633405fe7d6a572c1a877add36a
- [gov-2026-001/revue/com-auth-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-auth-001.html) — a3988a965e2ed744a4305e226613d3c5fc7f9158
- [gov-2026-001/revue/com-auth-002.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-auth-002.html) — f96a751ece402e5f75cc7dea52b5103ff2b318bd
- [gov-2026-001/revue/com-auth-003.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-auth-003.html) — 75521334fcf6ba4051ef9e11a60ff7a01eaa9588
- [gov-2026-001/revue/com-ins-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-ins-001.html) — 969a5c2906432160c415ee0f4dc65b517e34e75e
- [gov-2026-001/revue/com-ins-002.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-ins-002.html) — 8ddb5c6cb2353c88ecefabb4b8a20977bc2201b3
- [gov-2026-001/revue/com-ins-003.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-ins-003.html) — a9bd19abf8f009fab90851e471521323bda23f93
- [gov-2026-001/revue/com-ins-004.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-ins-004.html) — 5cc8f58516b09bc1b8fa3d3380c6d81673fbf97d
- [gov-2026-001/revue/com-ins-005.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-ins-005.html) — 87f0b244db8a1eda6e53961ee6fa4753409c9d76
- [gov-2026-001/revue/com-pub-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-pub-001.html) — 6af0f037f39c8dff7381eadd8c6c41f43424df95
- [gov-2026-001/revue/com-pub-002.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-pub-002.html) — dc42f1e1233e9111bd3850a0a466e32eeb8c10b2
- [gov-2026-001/revue/com-pub-003.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-pub-003.html) — adc3d4db6937f5d75bde7707144cbd28ae0eae6f
- [gov-2026-001/revue/com-pub-apercu-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-pub-apercu-001.html) — 9837ffee3f819589b6b71a248b1f552592ef6b7d
- [gov-2026-001/revue/com-pub-spon-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-pub-spon-001.html) — fc572680b9537fc50271e17d3031fe938822fd9d
- [gov-2026-001/revue/com-pub-spon-002.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-pub-spon-002.html) — 302ab04d4e4a502d9641d84e33971e7403eb8d87
- [gov-2026-001/revue/com-pub-spon-003.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-pub-spon-003.html) — d1658c4580935bcfb63df2aa6f6094992ec6f6fe
- [gov-2026-001/revue/com-pub-spon-commercial.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-pub-spon-commercial.html) — 20f306871921b96058c2408b17056acf78dfa981
- [gov-2026-001/revue/com-pub-spon-extension.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-pub-spon-extension.html) — 1088c3dbec4026a5b51bb705b587f2e749b3d775
- [gov-2026-001/revue/com-pub-spon-package.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-pub-spon-package.html) — f0745fa2f3765db2c8574fe5a603227544cb06eb
- [gov-2026-001/revue/com-pub-spon-requests.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-pub-spon-requests.html) — 76da2051546204482db591e4276711cd49ef3845
- [gov-2026-001/revue/creer-decouverte-preview.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/creer-decouverte-preview.html) — eda85603af685cc95a7e10cf623b5278d4c1ae41
- [gov-2026-001/revue/creer-evenement-preview.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/creer-evenement-preview.html) — 6cec92e5a5499eb5c3cb32d514ee0247983a595f
- [gov-2026-001/revue/creer-nouveaute-preview.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/creer-nouveaute-preview.html) — e742023b8edb116f9c6acbb3c12846ec555a468a
- [gov-2026-001/revue/creer-offre-preview.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/creer-offre-preview.html) — b288985cd79cb6f76f056b93341a5913d96e0fa0
- [gov-2026-001/revue/hab-fiche-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/hab-fiche-001.html) — 2ca2838251deaa528d30b81a84801f4d031dc352
- [gov-2026-001/revue/hab-notif-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/hab-notif-001.html) — adaad057acba81fe83839f626662af65d7f477dd
- [gov-2026-001/revue/hab-suivi-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/hab-suivi-001.html) — f7187215177a2fd92362baf399fadd441dcdf832
- [gov-2026-001/revue/hab-suivi-002.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/hab-suivi-002.html) — 9d8a55d481f26f773950910623720776f342b7d4
- [gov-2026-001/revue/hab-suivi-003.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/hab-suivi-003.html) — a12a918166dbf87908bc2752df8a6d8dd8ed95f7
- [gov-2026-001/revue/hab-vit-001-v3.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/hab-vit-001-v3.html) — eaa621942885d23457aa126d18f523273a3d4425
- [gov-2026-001/revue/hab-vit-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/hab-vit-001.html) — c17c500e96de8f915295fecce2b2692379b87202
- [gov-2026-001/revue/index.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/index.html) — 2c51436684d863ffa64bb6a7cbf1d6ebf59be384
- [index.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/index.html) — 871c2db6b57b05c19caaaa7b31d5cbee4815d6c1
- [p0-inscription/index.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/p0-inscription/index.html) — d4f3a17e252097cbd0b4bb10d974c24c2d9bd9d4
- [p0-inscription/revue/com-ins-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/p0-inscription/revue/com-ins-001.html) — c84ae5747f85d720593ac34d67b52f6f1a690058
- [p0-inscription/revue/com-ins-002.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/p0-inscription/revue/com-ins-002.html) — 3bcedfb0c7194ce876a74ad074230aadfef5c524
- [p0-inscription/revue/com-ins-003.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/p0-inscription/revue/com-ins-003.html) — 0f2e09f3690f0d79d2c1cd772d1178f0665a8d2e
- [p0-inscription/revue/com-ins-004.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/p0-inscription/revue/com-ins-004.html) — b9a135cc6ca5a2c48dc87bc7f763ef6d4a24c6f2
- [p0-inscription/revue/com-ins-005.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/p0-inscription/revue/com-ins-005.html) — a192c95a99f042e1c080deafa1ea207275946802
- [registration-ux-003/index.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/registration-ux-003/index.html) — d4f3a17e252097cbd0b4bb10d974c24c2d9bd9d4
- [registration-ux-003/revue/com-ins-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/registration-ux-003/revue/com-ins-001.html) — 1bffb01ed0f075398db584e3c946ebe90199c065
- [registration-ux-003/revue/com-ins-002.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/registration-ux-003/revue/com-ins-002.html) — e3fa5598cff87b44be10215a18af4c2c1df67265
- [registration-ux-003/revue/com-ins-003.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/registration-ux-003/revue/com-ins-003.html) — bdd8e89aa018e79df2c27922ee13ed8f1dd372c6
- [registration-ux-003/revue/com-ins-004.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/registration-ux-003/revue/com-ins-004.html) — 472a7497f7b21a847b4071260816f763077e987c
- [registration-ux-003/revue/com-ins-005.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/registration-ux-003/revue/com-ins-005.html) — 36bf7d778bd181709c5a39bd1c836b51124f923f
- [revue/adm-geo-003.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/adm-geo-003.html) — 47dc6d948bc1f56ae64f6f019b59cc27c56f19e3
- [revue/com-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-001.html) — 38421017d378e633405fe7d6a572c1a877add36a
- [revue/com-auth-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-auth-001.html) — a3988a965e2ed744a4305e226613d3c5fc7f9158
- [revue/com-auth-002.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-auth-002.html) — f96a751ece402e5f75cc7dea52b5103ff2b318bd
- [revue/com-auth-003.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-auth-003.html) — 2390aedf6c61ab22a1b5961a866ed6305b0442d7
- [revue/com-ins-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-ins-001.html) — 15f0f5244e9837c10369d07244a1b8d1054e6267
- [revue/com-ins-002.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-ins-002.html) — b893e7b21012a441e98b99ef98b706a06e0f13ea
- [revue/com-ins-003.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-ins-003.html) — 48521edfff9d1b61ddf3cad3c75c2b875e491944
- [revue/com-ins-004.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-ins-004.html) — 4879ba729032bb5ebd59cfce97026e9e89658484
- [revue/com-ins-005.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-ins-005.html) — de0088664fc7de697928ceec3b2497fd62904556
- [revue/com-pub-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-pub-001.html) — 6af0f037f39c8dff7381eadd8c6c41f43424df95
- [revue/com-pub-002.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-pub-002.html) — 669a61d21dd686615745e7ba96adce7612dd7b03
- [revue/com-pub-003.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-pub-003.html) — e48131a95a81003cad2414c7db78d21b89c0229f
- [revue/com-pub-apercu-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-pub-apercu-001.html) — af2659733197ce725bb7828f4582e4a46b56d223
- [revue/com-pub-spon-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-pub-spon-001.html) — 897b5236c6401bd18e5cda539da5a0c0add1537d
- [revue/com-pub-spon-002.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-pub-spon-002.html) — 302ab04d4e4a502d9641d84e33971e7403eb8d87
- [revue/com-pub-spon-003.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-pub-spon-003.html) — 90a00521a62f6df58228e5a47fc31a85d877a85d
- [revue/com-pub-spon-commercial.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-pub-spon-commercial.html) — 20f306871921b96058c2408b17056acf78dfa981
- [revue/com-pub-spon-extension.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-pub-spon-extension.html) — 1088c3dbec4026a5b51bb705b587f2e749b3d775
- [revue/com-pub-spon-package.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-pub-spon-package.html) — f0745fa2f3765db2c8574fe5a603227544cb06eb
- [revue/com-pub-spon-requests.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-pub-spon-requests.html) — 76da2051546204482db591e4276711cd49ef3845
- [revue/creer-decouverte-preview.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/creer-decouverte-preview.html) — eda85603af685cc95a7e10cf623b5278d4c1ae41
- [revue/creer-evenement-preview.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/creer-evenement-preview.html) — 6cec92e5a5499eb5c3cb32d514ee0247983a595f
- [revue/creer-nouveaute-preview.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/creer-nouveaute-preview.html) — e742023b8edb116f9c6acbb3c12846ec555a468a
- [revue/creer-offre-preview.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/creer-offre-preview.html) — 51c97f4640faf288140e419f6a994edaef5821fb
- [revue/hab-fiche-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/hab-fiche-001.html) — 1e00bef1fb77239ff3120bee55c7edc120e2b293
- [revue/hab-notif-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/hab-notif-001.html) — adaad057acba81fe83839f626662af65d7f477dd
- [revue/hab-suivi-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/hab-suivi-001.html) — f7187215177a2fd92362baf399fadd441dcdf832
- [revue/hab-suivi-002.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/hab-suivi-002.html) — 9d8a55d481f26f773950910623720776f342b7d4
- [revue/hab-suivi-003.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/hab-suivi-003.html) — a12a918166dbf87908bc2752df8a6d8dd8ed95f7
- [revue/hab-vit-001-v3.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/hab-vit-001-v3.html) — eaa621942885d23457aa126d18f523273a3d4425
- [revue/hab-vit-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/hab-vit-001.html) — c17c500e96de8f915295fecce2b2692379b87202
- [revue/index.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/index.html) — 029c2a9430b1bf83179b603d5d66eafd288df540
- [uxi-ins-001/index.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/uxi-ins-001/index.html) — d4f3a17e252097cbd0b4bb10d974c24c2d9bd9d4
- [uxi-ins-001/revue/com-ins-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/uxi-ins-001/revue/com-ins-001.html) — ef8e8028825123e48eeba92f3a70d10890aafba7
- [uxi-ins-001/revue/com-ins-002.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/uxi-ins-001/revue/com-ins-002.html) — 27b13bdfd9d5b2570386f480cd30197eb1a9d364
- [uxi-ins-001/revue/com-ins-003.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/uxi-ins-001/revue/com-ins-003.html) — ebc196a096036e3b6c2ae14386090d27337a43fc
- [uxi-ins-001/revue/com-ins-004.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/uxi-ins-001/revue/com-ins-004.html) — 8a6547564be4322089f1e9750b7c08cc9fcf4c83
- [uxi-ins-001/revue/com-ins-005.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/uxi-ins-001/revue/com-ins-005.html) — 2effc674657e0022518ff8c8b32f34461076ac34

Correction de périmètre : la recette contient des copies distinctes sous gov-2026-001, com-ins-001-v2, google-qual-003, p0-inscription, registration-ux-003 et uxi-ins-001. SPON-003 existe également sous gov-2026-001/revue avec une empreinte différente. Conserver ces copies ; leur statut fonctionnel et leurs différences détaillées restent à établir. Aucun déplacement. Prochain contrôle : résolution statique des liens et dépendances par répertoire, puis tests navigateur et VERITAS.


## Comparaison statique SPON-003 / GOV — 4 décembre 2026
- [Version revue](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-pub-spon-003.html), blob 90a00521a62f6df58228e5a47fc31a85d877a85d (11 694 caractères).
- [Version GOV](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-pub-spon-003.html), blob d1658c4580935bcfb63df2aa6f6094992ec6f6fe (11 074 caractères).
Différence ligne à ligne des sources récupérées : revue ajoute le bouton select-all-yellow (initialement masqué et désactivé), son CSS et les versions de scripts select-all-yellow-1, symmetric-marker-hit-2 et orange-compact-marker-1. GOV charge quatre scripts supplémentaires merchant-activity-catalog.js, merchant-registration-location.js, merchant-confirmed-profile.js, merchant-sponsored-profile.js ; utilise registered-1-radius-1, white-selection-points-1 et registered-1-legend-orange-1. Retour GOV conditionnel : registered présent => creer-offre-preview.html avec registered et resume=1 ; sinon com-pub-002.html. Retour revue toujours com-pub-002.html, sans propagation registered/resume. Les deux conservent ad, fixture, v, lang et fragment linguistique ; même dialogue tarifaire à partir de 15 €. Risque de régression de reprise du parcours inscrit si remplacement de GOV par revue sans intégration. Ce constat est statique, pas une preuve de dysfonctionnement réel. Conserver les deux ; arbitrage reporté à la revue de cet écran, sans changement de fonctionnalité ni archivage. Les paramètres v ne prouvent pas à eux seuls le contenu des dépendances. Tests navigateur, vérification des scripts et VERITAS restent ouverts.


## Navigation statique — inscription revue/GOV — 4 décembre 2026
Extraction des attributs HTML href/src littéraux ciblant des pages HTML, sans exécution JavaScript. Les destinations dynamiques, existence des cibles hors inventaire et comportement tactile ne sont pas qualifiés.
- gov-2026-001/revue/com-ins-001.html — 969a5c2906432160c415ee0f4dc65b517e34e75e ; destinations : com-001.html#nl-MER-001 ; com-001.html#en-MER-001 ; com-001.html#fr-MER-001
- gov-2026-001/revue/com-ins-002.html — 8ddb5c6cb2353c88ecefabb4b8a20977bc2201b3 ; destinations : index.html ; com-ins-001.html#fr-MER-REG-001 ; com-ins-003.html#fr-MER-REG-003 ; com-ins-001.html#nl-MER-REG-001 ; com-ins-003.html#nl-MER-REG-003 ; com-ins-001.html#en-MER-REG-001 ; com-ins-003.html#en-MER-REG-003 ; com-pub-003.html? ; com-ins-004.html#
- gov-2026-001/revue/com-ins-003.html — a9bd19abf8f009fab90851e471521323bda23f93 ; destinations : com-ins-002.html#nl-MER-REG-002 ; com-ins-002.html#en-MER-REG-002 ; com-ins-002.html#fr-MER-REG-002 ; com-ins-004.html
- gov-2026-001/revue/com-ins-004.html — 5cc8f58516b09bc1b8fa3d3380c6d81673fbf97d ; destinations : com-ins-003.html#nl-MER-REG-003 ; com-ins-002.html?edit=media#nl-MER-REG-002 ; com-ins-001.html?edit=identity#nl-MER-REG-001 ; com-ins-003.html?edit=description#nl-MER-REG-003 ; com-ins-001.html?edit=location#nl-MER-REG-001 ; com-ins-003.html?edit=hours#nl-MER-REG-003 ; com-ins-003.html?edit=contact#nl-MER-REG-003 ; com-ins-005.html#nl-MER-REG-005 ; com-ins-003.html#en-MER-REG-003 ; com-ins-002.html?edit=media#en-MER-REG-002 ; com-ins-001.html?edit=identity#en-MER-REG-001 ; com-ins-003.html?edit=description#en-MER-REG-003 ; com-ins-001.html?edit=location#en-MER-REG-001 ; com-ins-003.html?edit=hours#en-MER-REG-003 ; com-ins-003.html?edit=contact#en-MER-REG-003 ; com-ins-005.html#en-MER-REG-005 ; com-ins-003.html#fr-MER-REG-003 ; com-ins-002.html?edit=media#fr-MER-REG-002 ; com-ins-001.html?edit=identity#fr-MER-REG-001 ; com-ins-003.html?edit=description#fr-MER-REG-003 ; com-ins-001.html?edit=location#fr-MER-REG-001 ; com-ins-003.html?edit=hours#fr-MER-REG-003 ; com-ins-003.html?edit=contact#fr-MER-REG-003 ; com-ins-005.html#fr-MER-REG-005 ; hab-fiche-001.html?registration-preview=
- gov-2026-001/revue/com-ins-005.html — 87f0b244db8a1eda6e53961ee6fa4753409c9d76 ; destinations : com-pub-001.html#nl-MER-PUB-001 ; ../BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html#MER-002 ; ../BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html#MER-003 ; com-pub-001.html#fr-MER-PUB-001 ; ../BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html#COM-002 ; ../BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html#COM-003 ; creer-offre-preview.html?lang= ; com-ins-005.html? ; com-ins-004.html
- revue/com-ins-001.html — 15f0f5244e9837c10369d07244a1b8d1054e6267 ; destinations : com-001.html#nl-MER-001 ; com-001.html#en-MER-001 ; com-001.html#fr-MER-001
- revue/com-ins-002.html — b893e7b21012a441e98b99ef98b706a06e0f13ea ; destinations : index.html ; com-ins-001.html#fr-MER-REG-001 ; com-ins-003.html#fr-MER-REG-003 ; com-ins-001.html#nl-MER-REG-001 ; com-ins-003.html#nl-MER-REG-003 ; com-ins-001.html#en-MER-REG-001 ; com-ins-003.html#en-MER-REG-003 ; com-ins-004.html#
- revue/com-ins-003.html — 48521edfff9d1b61ddf3cad3c75c2b875e491944 ; destinations : com-ins-002.html#nl-MER-REG-002 ; com-ins-002.html#en-MER-REG-002 ; com-ins-002.html#fr-MER-REG-002 ; com-ins-004.html#
- revue/com-ins-004.html — 4879ba729032bb5ebd59cfce97026e9e89658484 ; destinations : com-ins-003.html#nl-MER-REG-003 ; com-ins-002.html?edit=media#nl-MER-REG-002 ; com-ins-001.html?edit=identity#nl-MER-REG-001 ; com-ins-003.html?edit=description#nl-MER-REG-003 ; com-ins-001.html?edit=location#nl-MER-REG-001 ; com-ins-003.html?edit=hours#nl-MER-REG-003 ; com-ins-003.html?edit=contact#nl-MER-REG-003 ; com-ins-005.html#nl-MER-REG-005 ; com-ins-003.html#en-MER-REG-003 ; com-ins-002.html?edit=media#en-MER-REG-002 ; com-ins-001.html?edit=identity#en-MER-REG-001 ; com-ins-003.html?edit=description#en-MER-REG-003 ; com-ins-001.html?edit=location#en-MER-REG-001 ; com-ins-003.html?edit=hours#en-MER-REG-003 ; com-ins-003.html?edit=contact#en-MER-REG-003 ; com-ins-005.html#en-MER-REG-005 ; com-ins-003.html#fr-MER-REG-003 ; com-ins-002.html?edit=media#fr-MER-REG-002 ; com-ins-001.html?edit=identity#fr-MER-REG-001 ; com-ins-003.html?edit=description#fr-MER-REG-003 ; com-ins-001.html?edit=location#fr-MER-REG-001 ; com-ins-003.html?edit=hours#fr-MER-REG-003 ; com-ins-003.html?edit=contact#fr-MER-REG-003 ; com-ins-005.html#fr-MER-REG-005
- revue/com-ins-005.html — de0088664fc7de697928ceec3b2497fd62904556 ; destinations : com-pub-001.html#nl-MER-PUB-001 ; ../BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html#MER-002 ; ../BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html#MER-003 ; com-pub-001.html#fr-MER-PUB-001 ; ../BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html#COM-002 ; ../BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html#COM-003
Aucun arbitrage ni changement applicatif. Poursuivre la résolution des destinations et les contrôles dynamiques.


## Résolution des références locales — inscription revue/GOV — 4 décembre 2026
Arbre recette b4fe46626f77a97c7bac6df786f5722c0977150a, tronqué : false. Contrôle des attributs HTML href/src littéraux entre guillemets ; résolution relative au dossier source, sans requête ni fragment. Exclusions : URL externes, ancres seules, données et expressions dynamiques. Présence Git uniquement, pas de test HTTP ni navigateur.
- gov-2026-001/revue/com-ins-001.html (969a5c2906432160c415ee0f4dc65b517e34e75e) : 21 références présentes ; 0 non résolues.
- gov-2026-001/revue/com-ins-002.html (8ddb5c6cb2353c88ecefabb4b8a20977bc2201b3) : 23 références présentes ; 0 non résolues.
- gov-2026-001/revue/com-ins-003.html (a9bd19abf8f009fab90851e471521323bda23f93) : 23 références présentes ; 0 non résolues.
- gov-2026-001/revue/com-ins-004.html (5cc8f58516b09bc1b8fa3d3380c6d81673fbf97d) : 41 références présentes ; 0 non résolues.
- gov-2026-001/revue/com-ins-005.html (87f0b244db8a1eda6e53961ee6fa4753409c9d76) : 21 références présentes ; 0 non résolues.
- revue/com-ins-001.html (15f0f5244e9837c10369d07244a1b8d1054e6267) : 6 références présentes ; 0 non résolues.
- revue/com-ins-002.html (b893e7b21012a441e98b99ef98b706a06e0f13ea) : 12 références présentes ; 0 non résolues.
- revue/com-ins-003.html (48521edfff9d1b61ddf3cad3c75c2b875e491944) : 6 références présentes ; 0 non résolues.
- revue/com-ins-004.html (4879ba729032bb5ebd59cfce97026e9e89658484) : 28 références présentes ; 0 non résolues.
- revue/com-ins-005.html (de0088664fc7de697928ceec3b2497fd62904556) : 8 références présentes ; 0 non résolues.
Les références non résolues sont des candidats à vérifier, pas des régressions confirmées. Aucun changement applicatif. Contrôles des fragments, scripts, autres pages et VERITAS restent ouverts.


## Matrice de duplications recette — 4 décembre 2026
Regroupement par nom de fichier des empreintes déjà consignées dans l'inventaire exhaustif. Identité de blob = contenu identique, mais pas nécessairement comportement identique (dépendances relatives). Empreinte différente = divergence de contenu, pas preuve de divergence fonctionnelle. Aucun statut de remplacement déduit. Toutes les copies conservées.
- BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html : 2 chemins, 1 empreintes distinctes. [BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html) (589d2d58aaae601d10e964af2701fbcb777839a8) ; [gov-2026-001/BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html) (589d2d58aaae601d10e964af2701fbcb777839a8)
- index.html : 8 chemins, 4 empreintes distinctes. [com-ins-001-v2/index.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/com-ins-001-v2/index.html) (d4f3a17e252097cbd0b4bb10d974c24c2d9bd9d4) ; [google-qual-003/index.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/google-qual-003/index.html) (d4f3a17e252097cbd0b4bb10d974c24c2d9bd9d4) ; [gov-2026-001/revue/index.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/index.html) (2c51436684d863ffa64bb6a7cbf1d6ebf59be384) ; [index.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/index.html) (871c2db6b57b05c19caaaa7b31d5cbee4815d6c1) ; [p0-inscription/index.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/p0-inscription/index.html) (d4f3a17e252097cbd0b4bb10d974c24c2d9bd9d4) ; [registration-ux-003/index.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/registration-ux-003/index.html) (d4f3a17e252097cbd0b4bb10d974c24c2d9bd9d4) ; [revue/index.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/index.html) (029c2a9430b1bf83179b603d5d66eafd288df540) ; [uxi-ins-001/index.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/uxi-ins-001/index.html) (d4f3a17e252097cbd0b4bb10d974c24c2d9bd9d4)
- com-ins-001.html : 7 chemins, 6 empreintes distinctes. [com-ins-001-v2/revue/com-ins-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/com-ins-001-v2/revue/com-ins-001.html) (c84ae5747f85d720593ac34d67b52f6f1a690058) ; [google-qual-003/revue/com-ins-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/google-qual-003/revue/com-ins-001.html) (9e990f9e369df6c6f014238011de2dcd1ecf0a0d) ; [gov-2026-001/revue/com-ins-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-ins-001.html) (969a5c2906432160c415ee0f4dc65b517e34e75e) ; [p0-inscription/revue/com-ins-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/p0-inscription/revue/com-ins-001.html) (c84ae5747f85d720593ac34d67b52f6f1a690058) ; [registration-ux-003/revue/com-ins-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/registration-ux-003/revue/com-ins-001.html) (1bffb01ed0f075398db584e3c946ebe90199c065) ; [revue/com-ins-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-ins-001.html) (15f0f5244e9837c10369d07244a1b8d1054e6267) ; [uxi-ins-001/revue/com-ins-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/uxi-ins-001/revue/com-ins-001.html) (ef8e8028825123e48eeba92f3a70d10890aafba7)
- com-ins-002.html : 7 chemins, 6 empreintes distinctes. [com-ins-001-v2/revue/com-ins-002.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/com-ins-001-v2/revue/com-ins-002.html) (3bcedfb0c7194ce876a74ad074230aadfef5c524) ; [google-qual-003/revue/com-ins-002.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/google-qual-003/revue/com-ins-002.html) (a191e4bc777817ca3a340d2e936cd77b972f37d4) ; [gov-2026-001/revue/com-ins-002.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-ins-002.html) (8ddb5c6cb2353c88ecefabb4b8a20977bc2201b3) ; [p0-inscription/revue/com-ins-002.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/p0-inscription/revue/com-ins-002.html) (3bcedfb0c7194ce876a74ad074230aadfef5c524) ; [registration-ux-003/revue/com-ins-002.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/registration-ux-003/revue/com-ins-002.html) (e3fa5598cff87b44be10215a18af4c2c1df67265) ; [revue/com-ins-002.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-ins-002.html) (b893e7b21012a441e98b99ef98b706a06e0f13ea) ; [uxi-ins-001/revue/com-ins-002.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/uxi-ins-001/revue/com-ins-002.html) (27b13bdfd9d5b2570386f480cd30197eb1a9d364)
- com-ins-003.html : 7 chemins, 7 empreintes distinctes. [com-ins-001-v2/revue/com-ins-003.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/com-ins-001-v2/revue/com-ins-003.html) (9d389c709d252d26a4eef31b425aaf5fb85a5265) ; [google-qual-003/revue/com-ins-003.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/google-qual-003/revue/com-ins-003.html) (d6f15ecc3c9ae9a95b64ebf0041250b0c2f5465f) ; [gov-2026-001/revue/com-ins-003.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-ins-003.html) (a9bd19abf8f009fab90851e471521323bda23f93) ; [p0-inscription/revue/com-ins-003.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/p0-inscription/revue/com-ins-003.html) (0f2e09f3690f0d79d2c1cd772d1178f0665a8d2e) ; [registration-ux-003/revue/com-ins-003.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/registration-ux-003/revue/com-ins-003.html) (bdd8e89aa018e79df2c27922ee13ed8f1dd372c6) ; [revue/com-ins-003.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-ins-003.html) (48521edfff9d1b61ddf3cad3c75c2b875e491944) ; [uxi-ins-001/revue/com-ins-003.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/uxi-ins-001/revue/com-ins-003.html) (ebc196a096036e3b6c2ae14386090d27337a43fc)
- com-ins-004.html : 7 chemins, 6 empreintes distinctes. [com-ins-001-v2/revue/com-ins-004.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/com-ins-001-v2/revue/com-ins-004.html) (b9a135cc6ca5a2c48dc87bc7f763ef6d4a24c6f2) ; [google-qual-003/revue/com-ins-004.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/google-qual-003/revue/com-ins-004.html) (131358bc9d60230632bfbc5fb03087ca64b94297) ; [gov-2026-001/revue/com-ins-004.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-ins-004.html) (5cc8f58516b09bc1b8fa3d3380c6d81673fbf97d) ; [p0-inscription/revue/com-ins-004.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/p0-inscription/revue/com-ins-004.html) (b9a135cc6ca5a2c48dc87bc7f763ef6d4a24c6f2) ; [registration-ux-003/revue/com-ins-004.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/registration-ux-003/revue/com-ins-004.html) (472a7497f7b21a847b4071260816f763077e987c) ; [revue/com-ins-004.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-ins-004.html) (4879ba729032bb5ebd59cfce97026e9e89658484) ; [uxi-ins-001/revue/com-ins-004.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/uxi-ins-001/revue/com-ins-004.html) (8a6547564be4322089f1e9750b7c08cc9fcf4c83)
- com-ins-005.html : 7 chemins, 6 empreintes distinctes. [com-ins-001-v2/revue/com-ins-005.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/com-ins-001-v2/revue/com-ins-005.html) (a192c95a99f042e1c080deafa1ea207275946802) ; [google-qual-003/revue/com-ins-005.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/google-qual-003/revue/com-ins-005.html) (eb295723b29f751a156e59ce845a85ab4bc14889) ; [gov-2026-001/revue/com-ins-005.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-ins-005.html) (87f0b244db8a1eda6e53961ee6fa4753409c9d76) ; [p0-inscription/revue/com-ins-005.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/p0-inscription/revue/com-ins-005.html) (a192c95a99f042e1c080deafa1ea207275946802) ; [registration-ux-003/revue/com-ins-005.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/registration-ux-003/revue/com-ins-005.html) (36bf7d778bd181709c5a39bd1c836b51124f923f) ; [revue/com-ins-005.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-ins-005.html) (de0088664fc7de697928ceec3b2497fd62904556) ; [uxi-ins-001/revue/com-ins-005.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/uxi-ins-001/revue/com-ins-005.html) (2effc674657e0022518ff8c8b32f34461076ac34)
- adm-geo-003.html : 2 chemins, 1 empreintes distinctes. [gov-2026-001/revue/adm-geo-003.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/adm-geo-003.html) (47dc6d948bc1f56ae64f6f019b59cc27c56f19e3) ; [revue/adm-geo-003.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/adm-geo-003.html) (47dc6d948bc1f56ae64f6f019b59cc27c56f19e3)
- com-001.html : 2 chemins, 1 empreintes distinctes. [gov-2026-001/revue/com-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-001.html) (38421017d378e633405fe7d6a572c1a877add36a) ; [revue/com-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-001.html) (38421017d378e633405fe7d6a572c1a877add36a)
- com-auth-001.html : 2 chemins, 1 empreintes distinctes. [gov-2026-001/revue/com-auth-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-auth-001.html) (a3988a965e2ed744a4305e226613d3c5fc7f9158) ; [revue/com-auth-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-auth-001.html) (a3988a965e2ed744a4305e226613d3c5fc7f9158)
- com-auth-002.html : 2 chemins, 1 empreintes distinctes. [gov-2026-001/revue/com-auth-002.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-auth-002.html) (f96a751ece402e5f75cc7dea52b5103ff2b318bd) ; [revue/com-auth-002.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-auth-002.html) (f96a751ece402e5f75cc7dea52b5103ff2b318bd)
- com-auth-003.html : 2 chemins, 2 empreintes distinctes. [gov-2026-001/revue/com-auth-003.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-auth-003.html) (75521334fcf6ba4051ef9e11a60ff7a01eaa9588) ; [revue/com-auth-003.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-auth-003.html) (2390aedf6c61ab22a1b5961a866ed6305b0442d7)
- com-pub-001.html : 2 chemins, 1 empreintes distinctes. [gov-2026-001/revue/com-pub-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-pub-001.html) (6af0f037f39c8dff7381eadd8c6c41f43424df95) ; [revue/com-pub-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-pub-001.html) (6af0f037f39c8dff7381eadd8c6c41f43424df95)
- com-pub-002.html : 2 chemins, 2 empreintes distinctes. [gov-2026-001/revue/com-pub-002.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-pub-002.html) (dc42f1e1233e9111bd3850a0a466e32eeb8c10b2) ; [revue/com-pub-002.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-pub-002.html) (669a61d21dd686615745e7ba96adce7612dd7b03)
- com-pub-003.html : 2 chemins, 2 empreintes distinctes. [gov-2026-001/revue/com-pub-003.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-pub-003.html) (adc3d4db6937f5d75bde7707144cbd28ae0eae6f) ; [revue/com-pub-003.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-pub-003.html) (e48131a95a81003cad2414c7db78d21b89c0229f)
- com-pub-apercu-001.html : 2 chemins, 2 empreintes distinctes. [gov-2026-001/revue/com-pub-apercu-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-pub-apercu-001.html) (9837ffee3f819589b6b71a248b1f552592ef6b7d) ; [revue/com-pub-apercu-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-pub-apercu-001.html) (af2659733197ce725bb7828f4582e4a46b56d223)
- com-pub-spon-001.html : 2 chemins, 2 empreintes distinctes. [gov-2026-001/revue/com-pub-spon-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-pub-spon-001.html) (fc572680b9537fc50271e17d3031fe938822fd9d) ; [revue/com-pub-spon-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-pub-spon-001.html) (897b5236c6401bd18e5cda539da5a0c0add1537d)
- com-pub-spon-002.html : 2 chemins, 1 empreintes distinctes. [gov-2026-001/revue/com-pub-spon-002.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-pub-spon-002.html) (302ab04d4e4a502d9641d84e33971e7403eb8d87) ; [revue/com-pub-spon-002.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-pub-spon-002.html) (302ab04d4e4a502d9641d84e33971e7403eb8d87)
- com-pub-spon-003.html : 2 chemins, 2 empreintes distinctes. [gov-2026-001/revue/com-pub-spon-003.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-pub-spon-003.html) (d1658c4580935bcfb63df2aa6f6094992ec6f6fe) ; [revue/com-pub-spon-003.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-pub-spon-003.html) (90a00521a62f6df58228e5a47fc31a85d877a85d)
- com-pub-spon-commercial.html : 2 chemins, 1 empreintes distinctes. [gov-2026-001/revue/com-pub-spon-commercial.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-pub-spon-commercial.html) (20f306871921b96058c2408b17056acf78dfa981) ; [revue/com-pub-spon-commercial.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-pub-spon-commercial.html) (20f306871921b96058c2408b17056acf78dfa981)
- com-pub-spon-extension.html : 2 chemins, 1 empreintes distinctes. [gov-2026-001/revue/com-pub-spon-extension.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-pub-spon-extension.html) (1088c3dbec4026a5b51bb705b587f2e749b3d775) ; [revue/com-pub-spon-extension.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-pub-spon-extension.html) (1088c3dbec4026a5b51bb705b587f2e749b3d775)
- com-pub-spon-package.html : 2 chemins, 1 empreintes distinctes. [gov-2026-001/revue/com-pub-spon-package.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-pub-spon-package.html) (f0745fa2f3765db2c8574fe5a603227544cb06eb) ; [revue/com-pub-spon-package.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-pub-spon-package.html) (f0745fa2f3765db2c8574fe5a603227544cb06eb)
- com-pub-spon-requests.html : 2 chemins, 1 empreintes distinctes. [gov-2026-001/revue/com-pub-spon-requests.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-pub-spon-requests.html) (76da2051546204482db591e4276711cd49ef3845) ; [revue/com-pub-spon-requests.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-pub-spon-requests.html) (76da2051546204482db591e4276711cd49ef3845)
- creer-decouverte-preview.html : 2 chemins, 1 empreintes distinctes. [gov-2026-001/revue/creer-decouverte-preview.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/creer-decouverte-preview.html) (eda85603af685cc95a7e10cf623b5278d4c1ae41) ; [revue/creer-decouverte-preview.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/creer-decouverte-preview.html) (eda85603af685cc95a7e10cf623b5278d4c1ae41)
- creer-evenement-preview.html : 2 chemins, 1 empreintes distinctes. [gov-2026-001/revue/creer-evenement-preview.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/creer-evenement-preview.html) (6cec92e5a5499eb5c3cb32d514ee0247983a595f) ; [revue/creer-evenement-preview.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/creer-evenement-preview.html) (6cec92e5a5499eb5c3cb32d514ee0247983a595f)
- creer-nouveaute-preview.html : 2 chemins, 1 empreintes distinctes. [gov-2026-001/revue/creer-nouveaute-preview.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/creer-nouveaute-preview.html) (e742023b8edb116f9c6acbb3c12846ec555a468a) ; [revue/creer-nouveaute-preview.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/creer-nouveaute-preview.html) (e742023b8edb116f9c6acbb3c12846ec555a468a)
- creer-offre-preview.html : 2 chemins, 2 empreintes distinctes. [gov-2026-001/revue/creer-offre-preview.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/creer-offre-preview.html) (b288985cd79cb6f76f056b93341a5913d96e0fa0) ; [revue/creer-offre-preview.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/creer-offre-preview.html) (51c97f4640faf288140e419f6a994edaef5821fb)
- hab-fiche-001.html : 2 chemins, 2 empreintes distinctes. [gov-2026-001/revue/hab-fiche-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/hab-fiche-001.html) (2ca2838251deaa528d30b81a84801f4d031dc352) ; [revue/hab-fiche-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/hab-fiche-001.html) (1e00bef1fb77239ff3120bee55c7edc120e2b293)
- hab-notif-001.html : 2 chemins, 1 empreintes distinctes. [gov-2026-001/revue/hab-notif-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/hab-notif-001.html) (adaad057acba81fe83839f626662af65d7f477dd) ; [revue/hab-notif-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/hab-notif-001.html) (adaad057acba81fe83839f626662af65d7f477dd)
- hab-suivi-001.html : 2 chemins, 1 empreintes distinctes. [gov-2026-001/revue/hab-suivi-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/hab-suivi-001.html) (f7187215177a2fd92362baf399fadd441dcdf832) ; [revue/hab-suivi-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/hab-suivi-001.html) (f7187215177a2fd92362baf399fadd441dcdf832)
- hab-suivi-002.html : 2 chemins, 1 empreintes distinctes. [gov-2026-001/revue/hab-suivi-002.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/hab-suivi-002.html) (9d8a55d481f26f773950910623720776f342b7d4) ; [revue/hab-suivi-002.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/hab-suivi-002.html) (9d8a55d481f26f773950910623720776f342b7d4)
- hab-suivi-003.html : 2 chemins, 1 empreintes distinctes. [gov-2026-001/revue/hab-suivi-003.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/hab-suivi-003.html) (a12a918166dbf87908bc2752df8a6d8dd8ed95f7) ; [revue/hab-suivi-003.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/hab-suivi-003.html) (a12a918166dbf87908bc2752df8a6d8dd8ed95f7)
- hab-vit-001-v3.html : 2 chemins, 1 empreintes distinctes. [gov-2026-001/revue/hab-vit-001-v3.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/hab-vit-001-v3.html) (eaa621942885d23457aa126d18f523273a3d4425) ; [revue/hab-vit-001-v3.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/hab-vit-001-v3.html) (eaa621942885d23457aa126d18f523273a3d4425)
- hab-vit-001.html : 2 chemins, 1 empreintes distinctes. [gov-2026-001/revue/hab-vit-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/hab-vit-001.html) (c17c500e96de8f915295fecce2b2692379b87202) ; [revue/hab-vit-001.html](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/hab-vit-001.html) (c17c500e96de8f915295fecce2b2692379b87202)
Limite : matrice dérivée de l'inventaire précédent, non relecture des sources ni validation historique. Comparaisons fonctionnelles et dépendances restent ouvertes.

## COM-PUB-SPON-003 — empreintes des dépendances cartographiques (5 décembre 2026)
Lecture directe GitHub de 14 fichiers du dépôt recette, branche par défaut, sous revue/ et gov-2026-001/revue/. Sept paires présentes, trois identiques et quatre divergentes au niveau blob.

| Ressource | SHA revue | SHA GOV |
|---|---|---|
| buuurt-radius.js | 94dfdc167afe81bf579821cf81d0869847bf8d2e | 94dfdc167afe81bf579821cf81d0869847bf8d2e |
| buuurt-extension-store.js | 14113439c75fce14150c57d8b916468e170eb955 | a8bb2fbbc30de77ba93742b7c63ef214d9a0427b |
| buuurt-extension-copy.js | e69245e7cb98e5d2bf8439793aa8fc78a5dcb7f9 | e69245e7cb98e5d2bf8439793aa8fc78a5dcb7f9 |
| buuurt-map-labels.js | 16bb2b67b821d3ba28615d3331145a78eb2f964a | f3b35f076170da8d8bb3aafefde41ea206671fb8 |
| com-pub-spon-bike-view.js | be0bc50055daf60521536efee2dc110096eec804 | a3f8abdcd2c6fd33cab890f130c3d324849c9ba2 |
| com-pub-spon-bike.js | 0a17eb1ded4c3676dbfd185394658b98bb8a9950 | 3c6c84f01184730a460618e0bbd07df76250cb8b |
| com-pub-spon-geography.js | ea3eea089272d66d4016fe732901243bffe58c12 | ea3eea089272d66d4016fe732901243bffe58c12 |

Les différences de contenu sont confirmées pour extension-store, map-labels, bike-view et bike. Ne pas substituer isolément ces scripts : leurs contrats et effets restent à comparer. Les trois autres paires sont identiques au niveau blob. Limites : lecture de la première ligne et métadonnées SHA, pas de test dynamique ni comparaison sémantique complète ; autres dépendances à contrôler. Aucune qualification VERITAS, aucun archivage ni modification applicative. Prochain lot : autres ressources déclarées puis comparaison sémantique des quatre scripts divergents.

## COM-PUB-SPON-003 — dépendances complémentaires (5 décembre 2026)
Contrôle direct GitHub, première ligne et empreinte blob, branche par défaut du dépôt recette. Aucun test dynamique.

| Ressource | SHA revue | SHA GOV |
|---|---|---|
| com-pub-spon-draft.js | 8d5fea5b458585d86b5969374abb6b9ad5a224bf | 8d5fea5b458585d86b5969374abb6b9ad5a224bf |
| com-pub-spon-copy.js | 7118e6bab24b8acf03137a49a301782c31cd7914 | 7118e6bab24b8acf03137a49a301782c31cd7914 |
| com-pub-spon-bike-model.js | 82379644afcd343b85b66665f3faa1078e997775 | 82379644afcd343b85b66665f3faa1078e997775 |
| com-pub-spon-bike.css | 9f30291d9fae440a859c4ab8a2a4b179ddbce1d8 | 2c4a79c596cad8196bbb9c15d0f5b3b762f9a904 |
| com-pub-spon-extension.css | 35a45cd946060137d7b7a301ea8952751549e394 | 35a45cd946060137d7b7a301ea8952751549e394 |
| buuurt-mobile-review.css | 9d77e807fe5a3d1e95d434d34e99b06cb24568ea | 9d77e807fe5a3d1e95d434d34e99b06cb24568ea |

Les deux HTML déclarent respectivement 25 et 29 références distinctes ; GOV ajoute merchant-activity-catalog.js, merchant-registration-location.js, merchant-confirmed-profile.js et merchant-sponsored-profile.js. Conserver les deux ensembles. Prochain lot : CSS restantes, vendor, scripts merchant, liens et données ; aucune qualification ni archivage.

## COM-PUB-SPON-003 — contrôle systématique des références HTML et données (5 décembre 2026)
Arbre recette `b4fe46626f77a97c7bac6df786f5722c0977150a`, non tronqué. HTML revue `90a00521a62f6df58228e5a47fc31a85d877a85d`, GOV `d1658c4580935bcfb63df2aa6f6094992ec6f6fe`. Extraction href/src littéraux, sans paramètres ni fragments pour la résolution locale. Les empreintes proviennent de l'arbre Git, pas d'un test de chargement.

| Chemin relatif | Revue | GOV |
|---|---|---|
| buuurt-theme.css | e068ca7b5a3c267300b9a020214ce44c40c9627f | e068ca7b5a3c267300b9a020214ce44c40c9627f |
| com-pub-spon-map.css | 8de537a4aa174f2726d94309ba56054aae5f37aa | 8de537a4aa174f2726d94309ba56054aae5f37aa |
| com-pub-spon-territory.css | 9b412a32ff97bdee1ae765fee904c29fc83cd18d | 9b412a32ff97bdee1ae765fee904c29fc83cd18d |
| com-pub-spon-levels.css | 16dc8c6716ac28b837442aced06967ff5a73cab8 | 16dc8c6716ac28b837442aced06967ff5a73cab8 |
| com-pub-spon-bike.css | 9f30291d9fae440a859c4ab8a2a4b179ddbce1d8 | 2c4a79c596cad8196bbb9c15d0f5b3b762f9a904 |
| com-pub-spon-extension.css | 35a45cd946060137d7b7a301ea8952751549e394 | 35a45cd946060137d7b7a301ea8952751549e394 |
| buuurt-mobile-review.css | 9d77e807fe5a3d1e95d434d34e99b06cb24568ea | 9d77e807fe5a3d1e95d434d34e99b06cb24568ea |
| data/buuurt-sponsor-logo.jpg | 42216217b63341ad6dc8078e0fa21254d91e1844 | 42216217b63341ad6dc8078e0fa21254d91e1844 |
| com-pub-spon-requests.html | 76da2051546204482db591e4276711cd49ef3845 | 76da2051546204482db591e4276711cd49ef3845 |
| index.html | 029c2a9430b1bf83179b603d5d66eafd288df540 | 2c51436684d863ffa64bb6a7cbf1d6ebf59be384 |
| com-pub-002.html | 669a61d21dd686615745e7ba96adce7612dd7b03 | dc42f1e1233e9111bd3850a0a466e32eeb8c10b2 |
| com-pub-spon-geography.js | ea3eea089272d66d4016fe732901243bffe58c12 | ea3eea089272d66d4016fe732901243bffe58c12 |
| com-pub-spon-draft.js | 8d5fea5b458585d86b5969374abb6b9ad5a224bf | 8d5fea5b458585d86b5969374abb6b9ad5a224bf |
| com-pub-spon-copy.js | 7118e6bab24b8acf03137a49a301782c31cd7914 | 7118e6bab24b8acf03137a49a301782c31cd7914 |
| com-pub-spon-bike-model.js | 82379644afcd343b85b66665f3faa1078e997775 | 82379644afcd343b85b66665f3faa1078e997775 |
| vendor/polygon-clipping-0.15.7.js | f3a6f7dde586ea0a44fa95ae223ca8fb3ca1e604 | f3a6f7dde586ea0a44fa95ae223ca8fb3ca1e604 |
| buuurt-radius.js | 94dfdc167afe81bf579821cf81d0869847bf8d2e | 94dfdc167afe81bf579821cf81d0869847bf8d2e |
| buuurt-extension-store.js | 14113439c75fce14150c57d8b916468e170eb955 | a8bb2fbbc30de77ba93742b7c63ef214d9a0427b |
| buuurt-extension-copy.js | e69245e7cb98e5d2bf8439793aa8fc78a5dcb7f9 | e69245e7cb98e5d2bf8439793aa8fc78a5dcb7f9 |
| buuurt-map-labels.js | 16bb2b67b821d3ba28615d3331145a78eb2f964a | f3b35f076170da8d8bb3aafefde41ea206671fb8 |
| com-pub-spon-bike-view.js | be0bc50055daf60521536efee2dc110096eec804 | a3f8abdcd2c6fd33cab890f130c3d324849c9ba2 |
| com-pub-spon-bike.js | 0a17eb1ded4c3676dbfd185394658b98bb8a9950 | 3c6c84f01184730a460618e0bbd07df76250cb8b |
| buuurt-shared-header.js | dc5bc38752a9f4e7d740e794e081b15b2fc8d5ba | 15665375d57378f8e272ad79bcaaf1d03ad97511 |
| merchant-activity-catalog.js | absent | ea623e7be2e76772dba72bd62de22d0c3fde8f94 |
| merchant-registration-location.js | absent | 3d7388808059f2fd45df2521e929ad0feb30fcb4 |
| merchant-confirmed-profile.js | absent | 6e083bace5a0c72027d47a748a7257447946545b |
| merchant-sponsored-profile.js | absent | 9a870ef995e6d946bac6bfc8a51bf6b659945f75 |

Références externes revue : https://unpkg.com/leaflet@1.9.4/dist/leaflet.css, https://unpkg.com/leaflet@1.9.4/dist/leaflet.js ; GOV : https://unpkg.com/leaflet@1.9.4/dist/leaflet.css, https://unpkg.com/leaflet@1.9.4/dist/leaflet.js. Disponibilité CDN non testée.

Données présentes sous revue/data/ : 28 ; identiques dans GOV : 28. Inventaire :

- data/amsterdam-bike-times.json — 51f8feec5404954cd892bf37c083726976657881 — 51f8feec5404954cd892bf37c083726976657881
- data/amsterdam-cbs-2025-neighbors.json — 2088c09e01d9694456bfa770e1ce6221b2d00926 — 2088c09e01d9694456bfa770e1ce6221b2d00926
- data/amsterdam-cbs-2025.geojson — e8711c65eaad31d280e2389068eee55b0fa945b9 — e8711c65eaad31d280e2389068eee55b0fa945b9
- data/amsterdam-commercial-v1-neighbors.json — 4d2ce4dd37865e9e7091c4d9c489edd04e61f03f — 4d2ce4dd37865e9e7091c4d9c489edd04e61f03f
- data/amsterdam-commercial-v1-water.geojson — 4b4c109154fd30e22c7efb185657037ae694543b — 4b4c109154fd30e22c7efb185657037ae694543b
- data/amsterdam-commercial-v1.geojson — 7852ddd50ad4fab1999447b810597b7a4d13df9c — 7852ddd50ad4fab1999447b810597b7a4d13df9c
- data/amsterdam-extension-evidence.json — 4ee1812e786e3980fd84ef13b4aface6401f043b — 4ee1812e786e3980fd84ef13b4aface6401f043b
- data/amsterdam-isochrone-display-border.json — fa20d905204aaec21afc84fe9639280752b64b0d — fa20d905204aaec21afc84fe9639280752b64b0d
- data/amsterdam-isochrone-display-canal.json — fc7a4a429479fbc22ab04f5bff59ab939336766e — fc7a4a429479fbc22ab04f5bff59ab939336766e
- data/amsterdam-isochrone-display-dolores.json — df3e40dff6adb56e9fbfb304a9c34d677a523ff4 — df3e40dff6adb56e9fbfb304a9c34d677a523ff4
- data/amsterdam-isochrone-display-junction.json — 1d13b42d72e7c79a484750105e5b6402ee273211 — 1d13b42d72e7c79a484750105e5b6402ee273211
- data/amsterdam-isochrone-display-pilot.json — c6b21fd5d6dc5be6b512b71db569e73ae57707f2 — c6b21fd5d6dc5be6b512b71db569e73ae57707f2
- data/amsterdam-levels-areas.geojson — 51b7a1745047d300664ab72611e75a86f1f9d199 — 51b7a1745047d300664ab72611e75a86f1f9d199
- data/amsterdam-levels-wijken.geojson — e173c26364ec0bdf5f322c7acfcacf5e5637b587 — e173c26364ec0bdf5f322c7acfcacf5e5637b587
- data/amsterdam-map-context.json — 034451c3e8f1850f8b08478da859ca39f62f3198 — 034451c3e8f1850f8b08478da859ca39f62f3198
- data/amsterdam-network-zones-border.json — 830b73c581f946ccd7c77ae13dfdb5bccf497d76 — 830b73c581f946ccd7c77ae13dfdb5bccf497d76
- data/amsterdam-network-zones-canal.json — edda7e6516d6c38ba80fcd2ad013b7a245cb6292 — edda7e6516d6c38ba80fcd2ad013b7a245cb6292
- data/amsterdam-network-zones-dolores.json — d78adada77a6212ff7013c511e29c4a70df7274f — d78adada77a6212ff7013c511e29c4a70df7274f
- data/amsterdam-network-zones-junction.json — 3e9f47a68837f47884b5078b8e69dd3a73c7faf0 — 3e9f47a68837f47884b5078b8e69dd3a73c7faf0
- data/amsterdam-network-zones-pilot.json — 46ebd8fdafb7294992537660251c0aa2e2933ee8 — 46ebd8fdafb7294992537660251c0aa2e2933ee8
- data/amsterdam-radius-fixtures.json — b9d66ca95cadf1c84b631ce3110cb4f0b41f68e5 — b9d66ca95cadf1c84b631ce3110cb4f0b41f68e5
- data/amsterdam-stadsdelen-2009-neighbors.json — 278774fe47d1a8eac6d28a11e319d4806590a5af — 278774fe47d1a8eac6d28a11e319d4806590a5af
- data/amsterdam-stadsdelen-2009.geojson — e78dfffe607bc69970b3de50abbce49ce72d0949 — e78dfffe607bc69970b3de50abbce49ce72d0949
- data/buuurt-sponsor-logo.jpg — 42216217b63341ad6dc8078e0fa21254d91e1844 — 42216217b63341ad6dc8078e0fa21254d91e1844
- data/fonts/Nunito-Latin-400-800.woff2 — 3e909a160091c0488e98f6668efc541114892859 — 3e909a160091c0488e98f6668efc541114892859
- data/fonts/Nunito-OFL.txt — c8210f08ca3cece05b4f7baa428afe8e1abe3293 — c8210f08ca3cece05b4f7baa428afe8e1abe3293
- data/graft-cbs-2025-neighbors.json — bc810c48a168bfe53093594aca780999ef9c3e7e — bc810c48a168bfe53093594aca780999ef9c3e7e
- data/graft-cbs-2025.geojson — cd8888fc818739f59dd57574738705078009b0b1 — cd8888fc818739f59dd57574738705078009b0b1

Les absences dans une variante ne constituent pas une anomalie si la ressource n'y est pas déclarée. Liens générés par JavaScript, ancres, intégrité géographique et tests navigateur restent à vérifier. Aucun archivage ni qualification VERITAS.

## COM-PUB-SPON-003 — navigation et divergence fonctionnelle statique (5 décembre 2026)
Lecture directe des deux variantes recette, empreintes conformes au tableau précédent. [Choix revue](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-pub-002.html#L292-L299) : le clic sponsorisé construit une URL vers com-pub-spon-003.html, conserve les paramètres, retire etape, fixe lang et appelle location.assign. [Choix GOV](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-pub-002.html#L251-L330) : le clic sponsorisé masque le choix et affiche le formulaire intégré ; son bouton appelle merchantEmailPanel.allow puis affiche un message de résultat. Le parcours sponsorisé GOV ne rejoint donc pas la carte par ce gestionnaire. GOV ajoute également une condition merchantEmailReview.canPublish pour la confirmation gratuite et ne reprend pas le gestionnaire de retour de confirmation de revue. Ne pas fusionner automatiquement : risque de perdre la protection e-mail ou le parcours cartographique. Arbitrage différé à la revue de cet écran.

Les deux cartes comportent les liens demandes, sommaire et retour vers com-pub-002.html#fr-MER-PUB-002 (ancre présente dans les deux cibles). Les scripts bike.js construisent les destinations extension (lignes 23 et 52 dans les deux) et forfait (revue 318–327, GOV 288–297). Les pages extension et forfait ont des liens de retour vers la carte (ligne 20, forfait initialement masqué). Les deux sommaires ont des empreintes différentes ; référence littérale à la carte constatée dans revue, absente de GOV. Liens vers les cartes : [revue](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-pub-spon-003.html), [GOV](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-pub-spon-003.html). Limite : analyse statique des gestionnaires, pas de test navigateur ni de preuve de validation CIO de la divergence. Conserver intégralement les variantes ; aucune correction ni archive. Qualification VERITAS non réalisée.


## COM-PUB-SPON-003 — comparaison sémantique statique des scripts (5 décembre 2026)
Lecture intégrale directe de cinq paires, empreintes conformes à la matrice précédente. Comparaison des lignes distinctes et interprétation des changements, sans exécution.
- [extension-store revue](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/buuurt-extension-store.js) / [GOV](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/buuurt-extension-store.js) : GOV ajoute la récupération du profil inscrit via registeredSponsorProfile et substitue son identité/adresse/catégorie lorsque la fixture correspond.
- [map-labels revue](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/buuurt-map-labels.js) / [GOV](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/buuurt-map-labels.js) : revue arrondit les centres projetés au pixel et recherche dans les portions ; GOV ajoute un repli sur l'emprise du territoire entier. Risque de débordement visuel à tester.
- [bike-view revue](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-pub-spon-bike-view.js) / [GOV](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-pub-spon-bike-view.js) : revue limite les contrôles de sélection aux catégories direct/extended, distingue orange, privilégie les glyphes compacts et gère le zoom en cours ; GOV accepte toute catégorie hors home pour le contrôle et choisit le centre visible le plus proche dans le cas compact. Effets tactiles et sélection effective à tester.
- [bike revue](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-pub-spon-bike.js) / [GOV](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-pub-spon-bike.js) : revue comporte sélection/désélection globale des jaunes, persistance et libellés FR/NL/EN ; GOV ne reprend pas ce gestionnaire, ajoute le profil inscrit, bloque certaines actions si profil demandé et traite le profil absent. Ne pas substituer : risque de perte de sélection globale ou des garde-fous du profil.
- [shared-header revue](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/buuurt-shared-header.js) / [GOV](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/buuurt-shared-header.js) : revue actualise le compteur de notifications sur événements storage et buuurt-notifications-change, affiche des liens et marque les éléments lus ; GOV présente un dialogue de synthèse sans ces mécanismes.
Conserver les deux ensembles et différer les arbitrages aux écrans concernés. Limite : comparaison statique par ensembles de lignes, ne détecte pas toutes les permutations ou répétitions ; aucune validation historique ni test navigateur. Prochain lot : CSS divergente, HTML de la carte et contrats des quatre scripts merchant propres à GOV. Aucun changement applicatif, archive ni qualification VERITAS.

## COM-PUB-SPON-003 — HTML, CSS et contrats merchant (5 décembre 2026)
Relecture directe des huit fichiers, SHA conformes aux matrices précédentes. [HTML revue](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-pub-spon-003.html#L39-L65) : contrôle select-all-yellow initialement masqué et désactivé ; [HTML GOV](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-pub-spon-003.html#L86) : retour conditionnel vers creer-offre-preview.html avec registered et resume=1, sinon com-pub-002.html. Revue revient toujours vers com-pub-002.html (L114). Vérifier l'ancre de retour du parcours inscrit et la conservation du brouillon en navigateur.
[CSS revue](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-pub-spon-bike.css#L76-L114) / [GOV](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-pub-spon-bike.css#L76-L107) : revue masque les contrôles pendant le zoom et colore les points extended non sélectionnés en orange ; ces règles ne figurent pas dans GOV. Ne pas substituer indépendamment des scripts.
Les quatre contrats GOV spécifiques :
- [merchant-activity-catalog](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/merchant-activity-catalog.js) : catalogue, recherche, migration legacy, validation et titre localisé.
- [merchant-registration-location](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/merchant-registration-location.js) : requête PDOK avec délai 4500 ms, correspondance exacte de l'adresse, coordonnées et couches locales areas/wijken ; dépend de geometryPosition. En cas d'échec des couches, conserve le résultat PDOK sans territoire garanti.
- [merchant-confirmed-profile](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/merchant-confirmed-profile.js) : confirmation conditionnée par basicValid et aboutChecks ; stockage sessionStorage séparé demo, identifiant crypto.randomUUID. Pas de preuve de persistance serveur.
- [merchant-sponsored-profile](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/merchant-sponsored-profile.js) : modes draft/demo, signature adresse BAG, commune 0363, wijk et coordonnées finies exigés ; centre Leaflet inversant longitude/latitude ; achat et capacité explicitement non raccordés. Aucun appel PDOK effectué pendant l'audit.
Les deux HTML affichent « À partir de 15 € » dans le dialogue de tarification (revue L114, GOV L86). Conformité tarifaire historique non démontrée : conserver et reporter à la revue de l'écran, sans changement de prix. Aucun arbitrage ni archive. Limites : lecture statique, aucune validation navigateur, aucune qualification VERITAS. Prochain lot : résolution de geometryPosition, ancre du retour inscrit, dépendances transitives et validations historiques.

## COM-PUB-SPON-003 — retour inscrit et ancres trilingues (5 décembre 2026)
Lecture directe du code recette : [carte GOV](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-pub-spon-003.html#L86), blob d1658c4580935bcfb63df2aa6f6094992ec6f6fe. Le gestionnaire sync construit le retour vers creer-offre-preview.html si registered est présent, transmet registered, resume=1, ad/fixture/v si présents et lang, puis impose le fragment lang-MER-PUB-002 dans tous les cas. Extraction des attributs id littéraux : les trois ancres fr/nl/en-MER-PUB-002 existent dans [choix GOV](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-pub-002.html) (dc42f1e1233e9111bd3850a0a466e32eeb8c10b2) et [choix revue](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-pub-002.html) (669a61d21dd686615745e7ba96adce7612dd7b03). Aucune de ces trois ancres littérales dans [aperçu GOV](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/creer-offre-preview.html#L17-L18) (b288985cd79cb6f76f056b93341a5913d96e0fa0). Anomalie statique de fragment pour le retour inscrit ; ne démontre pas une impossibilité de charger la page. L'aperçu restaure les champs du brouillon depuis sessionStorage si resume=1. Tester restauration et position de défilement dans les trois langues avant correction. La fonction geometryPosition est définie dans com-pub-spon-geography.js L40 (ea3eea089272d66d4016fe732901243bffe58c12), chargé avant merchant-registration-location.js (3d7388808059f2fd45df2521e929ad0feb30fcb4), qui l'appelle L47 et charge les couches locales L39. Cohérence statique de l'ordre de chargement, pas de test PDOK ni navigateur. Aucun arbitrage, correction ou archivage ; VERITAS non réalisé. Prochain lot : validations historiques et dépendances transitives restantes.


## COM-PUB-SPON-003 — dépendances transitives et preuve historique ciblée (5 décembre 2026)
Lecture directe de quinze fichiers recette (six communs revue, quatre paires divergentes et un script GOV), empreintes conformes à la matrice. [radius](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/buuurt-radius.js#L121) charge data/amsterdam-radius-fixtures.json ; [bike-view revue](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-pub-spon-bike-view.js#L103) et [GOV](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-pub-spon-bike-view.js#L103) chargent areas, wijken, radius-fixtures et map-context (L358 revue/L346 GOV). Ces quatre fichiers figurent dans les 28 données identiques recensées. Les URL Amsterdam/Kadaster/CBS sont des liens d'attribution, non des appels fetch dans ces scripts. [theme](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/buuurt-theme.css#L1) importe Google Fonts : dépendance externe supplémentaire, disponibilité non testée. [registration GOV](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/merchant-registration-location.js#L7) utilise PDOK et les couches locales ; aucun appel externe exécuté. Extraction statique ciblée des références fetch, JSON, GeoJSON, URL ; ne garantit pas la résolution de toutes les références calculées.
Recherche historique COM-PUB-SPON-003 : trois commits récupérés directement. [c34b6a9](https://github.com/ccam22430/buuurt-recette/commit/c34b6a95ebd1370ce87b55cad1318976341f4944) introduit le ciblage géodésique et 17 fichiers ; [732e30b](https://github.com/ccam22430/buuurt-recette/commit/732e30b2d2adfe97dc67c1fcdf2ba3ecda6e1b46) applique le cadre mobile-first ; [a7cd20e](https://github.com/ccam22430/buuurt-recette/commit/a7cd20e404aa0f22e9795cb8e1aa337c77f20976) porte explicitement la mention « Qualification comparative VERITAS R1 acceptée par le CIO le 3 décembre 2026. Recette uniquement. Issue #2 maintenue ouverte jusqu'à validation visuelle. » Cette mention historique est une preuve documentaire de portée limitée, pas une nouvelle vérification indépendante ni une validation visuelle. Rechercher l'issue #2 et le rapport R1, rapprocher leurs périmètres des blobs actuels. Conserver GOV et revue. Aucun changement applicatif, archive, déploiement ou qualification nouvelle.


## COM-PUB-SPON-003 — rapprochement historique rectifié (6 décembre 2026)
Douze lectures directes GitHub : quatre fichiers au commit historique a7cd20e404aa0f22e9795cb8e1aa337c77f20976, quatre dans revue et quatre dans gov-2026-001/revue (branche par défaut). Empreintes de blobs :
| Fichier | Historique | Revue | GOV |
|---|---|---|---|
| com-pub-spon-003.html | 55aad7d10c0242cf99c9921aa9a09a56db3993e1 | 90a00521a62f6df58228e5a47fc31a85d877a85d | d1658c4580935bcfb63df2aa6f6094992ec6f6fe |
| com-pub-spon-bike.js | 60024360c8f2d2f016e4254091b298e261e26d5e | 0a17eb1ded4c3676dbfd185394658b98bb8a9950 | 3c6c84f01184730a460618e0bbd07df76250cb8b |
| com-pub-spon-bike.css | 9f30291d9fae440a859c4ab8a2a4b179ddbce1d8 | 9f30291d9fae440a859c4ab8a2a4b179ddbce1d8 | 2c4a79c596cad8196bbb9c15d0f5b3b762f9a904 |
| buuurt-map-labels.js | 16bb2b67b821d3ba28615d3331145a78eb2f964a | 16bb2b67b821d3ba28615d3331145a78eb2f964a | f3b35f076170da8d8bb3aafefde41ea206671fb8 |

Deux fichiers identiques sur quatre en revue, zéro en GOV. Rectifie le décompte intermédiaire de trois fichiers identiques. La décision historique [issue #2](https://github.com/ccam22430/buuurt-recette/issues/2#issuecomment-7372944042), signalée par les cycles précédents, reste limitée à la qualification comparative R1 en recette ; le rapport détaillé et la validation visuelle ne sont pas établis par cette comparaison. [Historique](https://github.com/ccam22430/buuurt-recette/tree/a7cd20e404aa0f22e9795cb8e1aa337c77f20976/revue), [revue](https://github.com/ccam22430/buuurt-recette/blob/HEAD/revue/com-pub-spon-003.html), [GOV](https://github.com/ccam22430/buuurt-recette/blob/HEAD/gov-2026-001/revue/com-pub-spon-003.html). Conserver les deux variantes ; aucune extension automatique de la qualification historique. Aucun test dynamique, archivage ou changement applicatif. Prochain lot : rapport R1 et synthèse des critères de clôture restant à satisfaire.


## COM-PUB-SPON-003 — référence consolidée CIO (6 décembre 2026)
Les cycles précédents ont identifié la décision COM-PUB-SPON-003-CONSOLIDATION-001 du 3 décembre dans le [journal](https://docs.google.com/document/d/1AH-6qeSii2yRIrzjoLTLLVs1NCn9gG2I6sNm8V1zZIw/edit) et le [registre documentaire](https://docs.google.com/document/d/1-OrRCNleErwlFKmjWPyJJBq1BlgYKdmrVQlRX8feAVs/edit), rapportant 369/369 tests VERITAS et sept contrôles CIO. Ces documents n'ont pas été relus dans ce cycle. Lecture directe du [commit consolidé b4fe466](https://github.com/ccam22430/buuurt-recette/commit/b4fe46626f77a97c7bac6df786f5722c0977150a) : un fichier modifié, revue/com-pub-spon-003.html. Quatre blobs lus à ce commit :
- HTML : 90a00521a62f6df58228e5a47fc31a85d877a85d
- bike.js : 0a17eb1ded4c3676dbfd185394658b98bb8a9950
- bike.css : 9f30291d9fae440a859c4ab8a2a4b179ddbce1d8
- map-labels.js : 16bb2b67b821d3ba28615d3331145a78eb2f964a
Les quatre correspondent exactement aux blobs revue consignés dans la section précédente ; aucun ne correspond aux blobs GOV de cette même matrice. La référence consolidée prévaut pour ces quatre fichiers sur R1. Cela ne démontre ni l'identité de toutes les dépendances ni une nouvelle qualification indépendante. Conserver GOV en raison des divergences de parcours et protections documentées. Prochain lot : comparer l'ensemble des dépendances à la référence consolidée, vérifier la disponibilité des preuves de tests, consolider les critères de clôture. Aucun archivage ni changement applicatif.


## COM-PUB-SPON-003 — identité de la référence consolidée et de main (6 décembre 2026)
Métadonnées GitHub : branche par défaut recette `main`. Comparaison directe [b4fe466…main](https://github.com/ccam22430/buuurt-recette/compare/b4fe46626f77a97c7bac6df786f5722c0977150a...main) : status identical, ahead_by=0, behind_by=0, total_commits=0, files=[], merge_base=b4fe46626f77a97c7bac6df786f5722c0977150a. L'identité des commits implique l'identité de leurs arbres complets, donc des dépendances et 28 données déjà inventoriées au commit consolidé, sans nouvelle lecture individuelle nécessaire. Cette preuve ne couvre pas les ressources externes ni le comportement navigateur. Les divergences internes revue/GOV restent présentes et conservées. Aucun archivage ni changement applicatif. Reste à vérifier les preuves détaillées de tests et les critères globaux de clôture ; qualification indépendante actuelle non acquise.


## COM-PUB-SPON-003 — preuves historiques et limites de récupération (6 décembre 2026)
Lecture directe des commentaires de l’issue #2 : [revue R1](https://github.com/ccam22430/buuurt-recette/issues/2#issuecomment-7359549421) : archive COM-PUB-SPON-003-HIT-TEST-002-R1.zip, 72 685 033 octets, SHA-256 déclaré 55be420df43c768e9587dfa81c0ad9d978b61e492ce1c2adf3815eee22c10410 ; 2347 fichiers du manifeste contrôlés selon le rapport, deux cas mobiles documentés, trois captures de détail intégrées inutilisables. [Dérogation CIO](https://github.com/ccam22430/buuurt-recette/issues/2#issuecomment-7372412511) : Node 24.22.3 et Playwright 1.62.1 autorisés ponctuellement, Chromium 156.0.8078.79 et Leaflet 1.9.4 inchangés. [Revue CTO](https://github.com/ccam22430/buuurt-recette/issues/2#issuecomment-7372862121) : deux cas 390×844 PASS rapportés, preuves originales du rejeu non inspectées. [Décision CIO](https://github.com/ccam22430/buuurt-recette/issues/2#issuecomment-7372944042) : intégration recette autorisée, arbre identique au commit qualifié, issue ouverte jusqu’à validation visuelle. Recherche Drive directe VERITAS et COM-PUB-SPON-003 : documents de gouvernance trouvés, aucune archive R1 ni rapport brut des 369 tests retourné. Cela ne prouve pas leur inexistence. Les cycles précédents rapportent également zéro workflow push/pull_request/workflow_dispatch associé à b4fe466 et aucun chemin de test/rapport/preuve/VERITAS/qualification/Playwright dans son arbre de 2172 entrées non tronqué ; ces deux contrôles ne sont pas rejoués dans ce cycle. Aucune nouvelle qualification indépendante, aucun test dynamique ni archivage. Prochaine étape : rechercher les preuves par nom exact et examiner les critères globaux de clôture ; conserver les variantes.


## Reprise des preuves — 12 décembre 2026
Recherche directe Google Drive par filtre de nom `trashed = false and (name contains 'HIT-TEST-002' or name contains '369' or name contains 'COM-PUB-SPON-003')` : zéro résultat retourné. Ce contrôle complète les recherches thématiques du 6 décembre ; il ne démontre pas l'inexistence des archives ni ne couvre les fichiers non accessibles ou nommés autrement. Les cycles intermédiaires rapportent zéro artefact Actions disponible et l'identité des branches main avec les références d8f953e102102203d97b21b759d95ee71256618e (maquettes) et b4fe46626f77a97c7bac6df786f5722c0977150a (recette) ; ces résultats historiques ne sont pas rejoués ici. Aucun test dynamique ni contrôle indépendant VERITAS effectué. Conserver toutes les variantes ; aucune archive nouvelle. Audit ouvert. Prochaine étape : établir la matrice finale des critères de clôture et rechercher un moyen autorisé de rejouer les tests sans déploiement ni frais.


## Matrice de clôture — 12 décembre 2026

Synthèse des preuves du registre relu à l'empreinte ccc1b4ef9bfcffdc85a9406515170e5e0d209980. Cette matrice ne constitue pas un nouveau test.

| Critère | État | Preuve / reste à faire |
|---|---|---|
| Inventaire HTML tous répertoires | Documenté | 27 maquettes et 99 recette ; arbres non tronqués et références figées dans les sections du 4 décembre. |
| Versions concurrentes | Documenté, arbitrages différés | Matrices de blobs et différences ; conserver toutes les copies incertaines, présenter les liens lors de la revue de chaque écran. |
| Validations | Partiel | Décision de consolidation SPON-003 retrouvée ; ne pas extrapoler aux autres variantes. Preuves brutes R1 et 369 tests non récupérées. |
| Sommaires | Partiel | 18 et 20 destinations ; pages hors sommaire recensées ; leur statut actif ou historique ne doit pas être déduit de leur seule absence. |
| Liens et navigation | Partiel | Lots recette et inscription GOV/revue, retour inscrit SPON-003 avec fragment absent de l'aperçu ; contrôle systématique restant sur les autres pages et variantes. |
| Dépendances | Partiel | Matrices cartographiques et inscription ; résolution exhaustive des références locales et calculées restante. |
| Archives | Conservation appliquée | Aucun remplacement supplémentaire explicitement validé établi ; aucun déplacement ni suppression autorisé sur cette seule base. |
| COM-PUB-SPON-003 | Référence consolidée identifiée | Recette b4fe466, variante GOV conservée ; tests historiques rapportés, comportement actuel non rejoué. |
| Tests dynamiques | Non réalisés | Exécution locale isolée requise, sans déploiement, sans achat, sans workflow payant. |
| VERITAS indépendant | Non réalisé | Rapport indépendant portant sur les références effectivement auditées requis ; auto-relecture exclue. |

Décision technique de reprise : ne plus répéter les recherches d'archives identiques ni la seule lecture du registre en l'absence de changement. Prioriser la résolution statique des références sur les pages non couvertes, puis la possibilité de rejeu local et le contrôle indépendant. Audit non terminé ; qualification non acquise. Aucun arbitrage fonctionnel, changement applicatif, archivage ou coût.


## Contrôle statique — lot habitants maquettes (13 décembre 2026)
Référence figée `d8f953e102102203d97b21b759d95ee71256618e`. Extraction des valeurs href/src/poster/action entre guillemets, dédoublonnage par page, résolution relative contre l'arbre Git. Résultats (références candidates locales / anomalies brutes) :
| Page revue | Blob | Locales | Anomalies brutes |
|---|---|---:|---|
| hab-fiche-001.html | 25db79e3cdaecdea7e41f2a4e45204cb61475179 | 18 | wa, call, route, mer-pub-003- |
| hab-notif-001.html | adaad057acba81fe83839f626662af65d7f477dd | 10 | aucune |
| hab-suivi-001.html | f7187215177a2fd92362baf399fadd441dcdf832 | 1 | aucune |
| hab-suivi-002.html | 9d8a55d481f26f773950910623720776f342b7d4 | 10 | aucune |
| hab-suivi-003.html | a12a918166dbf87908bc2752df8a6d8dd8ed95f7 | 13 | aucune |
Relecture des quatre anomalies : wa/call/route sont des attributs data-action, faux positifs ; mer-pub-003- est un préfixe calculé par JavaScript avec shop/tools/paint. Présence des chemins calculés dans l'arbre : revue/mer-pub-003-paint.jpg, revue/mer-pub-003-shop.jpg, revue/mer-pub-003-tools.jpg. Limites : extraction lexicale, pas de validation des fragments, événements, CSS transitives ni navigateur. Aucun changement applicatif. Prochain lot : autres pages habitants et aperçus commerçants ; ne pas répéter ces cinq lectures. VERITAS non réalisé.


## Contrôle statique — vitrines et aperçus (13 décembre 2026)
Référence figée d8f953e102102203d97b21b759d95ee71256618e, arbre non tronqué. Extraction lexicale des attributs href/src/poster/action entre guillemets, hors data-action, dédoublonnage par page et résolution relative dans l'arbre. Les références externes, fragments seuls et URL calculées ne sont pas validés par ce contrôle.
| Page revue | Blob | Références locales candidates | Cibles non résolues brutes |
|---|---|---:|---|
| hab-vit-001.html | c17c500e96de8f915295fecce2b2692379b87202 | 6 | aucune |
| hab-vit-001-v3.html | eaa621942885d23457aa126d18f523273a3d4425 | 6 | aucune |
| creer-offre-preview.html | 3539e067ad4116e6b951b9147f4a597803585f7d | 6 | aucune |
| creer-decouverte-preview.html | eda85603af685cc95a7e10cf623b5278d4c1ae41 | 1 | aucune |
| creer-evenement-preview.html | 6cec92e5a5499eb5c3cb32d514ee0247983a595f | 1 | aucune |
| creer-nouveaute-preview.html | e742023b8edb116f9c6acbb3c12846ec555a468a | 1 | aucune |
Les cibles non résolues brutes nécessitent une relecture contextuelle avant classement comme défaut. Aucun test navigateur, contrôle transitif ou VERITAS indépendant. Aucun changement applicatif ni archivage. Prochain lot : écrans commerçants restants et relecture des anomalies brutes.


## Contrôle ciblé COM-001 — 13 décembre 2026
Référence figée d8f953e102102203d97b21b759d95ee71256618e. COM-001 blob 38421017d378e633405fe7d6a572c1a877add36a : cinq références littérales hors fragments seuls, trois destinations linguistiques vers com-ins-001.html et deux ressources theme. Lecture directe des trois cibles : com-ins-001.html 2b48e8986eba32be22bafcb247a9a1be256bc49c, buuurt-theme.css e068ca7b5a3c267300b9a020214ce44c40c9627f, buuurt-theme.js ad0efc4468788cf8866c3f74313bea94758bfd3e. Ancres littérales : nl-MER-REG-001 présente; en-MER-REG-001 présente; fr-MER-REG-001 présente. Contrôle de présence uniquement, sans exécution des événements ni dépendances transitives. Prochain lot : COM-AUTH-001 à 003 et COM-INS-001, puis autres écrans. Aucun changement applicatif ni qualification VERITAS.


## Contrôle statique — authentification et inscription initiale (14 décembre 2026)
Référence figée d8f953e102102203d97b21b759d95ee71256618e. Quatre HTML relus : COM-AUTH-001 a3988a965e2ed744a4305e226613d3c5fc7f9158 (6 références), COM-AUTH-002 f96a751ece402e5f75cc7dea52b5103ff2b318bd (6), COM-AUTH-003 75521334fcf6ba4051ef9e11a60ff7a01eaa9588 (13), COM-INS-001 2b48e8986eba32be22bafcb247a9a1be256bc49c (20). Total 45 occurrences dédoublonnées par page, hors URL externes, data et fragments seuls. Le préfixe calculé com-auth- reste documenté par le cycle précédent comme choix 002/003 ; les deux cibles sont présentes. Les ressources theme sont déjà attestées dans COM-001. Les cibles index (2c51436684d863ffa64bb6a7cbf1d6ebf59be384), header (15665375d57378f8e272ad79bcaaf1d03ad97511), hab-vit-001 (c17c500e96de8f915295fecce2b2692379b87202) et com-001 (38421017d378e633405fe7d6a572c1a877add36a) ont été relues directement ; les trois ancres nl/en/fr-MER-001 existent dans COM-001.
Présence des quinze ressources supplémentaires vérifiée directement à la même référence (lecture première ligne et empreinte blob) :
- merchant-contact.css dd656e43c66a603e47c39f176e0e37cb648fb6af
- merchant-contact.js abc0609601dac2b94c5c1d174b023589cffaea40
- merchant-email-review.js 29a4e699c719552d52972bd545c648fb43d9878e
- merchant-email-panel.js 19f5149df6ea4ab6464d9ba37f90f097b79cab9b
- merchant-auth-review.js 36bf9abd836580682a10cf285a8cdb1cb8c4e5f0
- merchant-form-feedback.css a8f6eb368e0c72d00de95035fc638fa52c93949a
- merchant-form-feedback.js 43d050918c45f3be57bc8326f31d1cd2cb04f09f
- merchant-registration-progress.css ea99f12d789e64aa9ffd7c0ada52b487de5f74a7
- merchant-activity-field.css 4ccc7bb09f5502b87e225dcd7eb75e80ec118e67
- merchant-activity-catalog.js ea623e7be2e76772dba72bd62de22d0c3fde8f94
- com-pub-spon-geography.js ea3eea089272d66d4016fe732901243bffe58c12
- merchant-registration-location.js cd39ac85ad987131b5aaa0ef5a5135d185141835
- merchant-activity-field.js bbfbca7fd52c9b2ea9a2e21895da6c2ee7e16d33
- vendor/libphonenumber-max-1.13.17.js 9e391e16ed7a9be8e40e7180ef9963a5e33da6d5
- merchant-registration-progress.js eb89bf22959e0da93ffba76d342cd2d3b57f11a9
Toutes les destinations locales littérales de ce lot sont attestées en présence, sans garantie de comportement, de paramètres calculés ou de dépendances transitives. Ne plus répéter ce lot pour la présence. Reprendre COM-INS-002 à 005 puis COM-PUB restants. Aucun changement fonctionnel, archivage, déploiement, frais ou contrôle indépendant VERITAS.


## Contrôle statique — inscription 002 à 005 (14 décembre 2026)
Référence figée d8f953e102102203d97b21b759d95ee71256618e. Blobs COM-INS-002 2c125b7edb8bcb1fce6741a64943af6e34b16fe8, 003 a5bda2c41133a946865f5a3c25263141c31b5d09, 004 86cb1bf4caf5f383daad2995dbcbd8d997b7ca74, 005 8e52c0473afb572888c06613002092ef8744961d. Le cycle précédent rapporte 93 références locales résolues dans l'arbre (20/20/37/16), sans cible fichier manquante ; ce résultat de présence n'a pas été rejoué intégralement ici. Nouveau contrôle direct : 51 href littéraux distincts par page avec fragment non vide, comparaison des fragments aux attributs id/name littéraux des sept HTML cibles lus. 45 correspondent, six ne correspondent pas, tous depuis COM-INS-005 : com-pub-001.html#nl-MER-PUB-001 et #fr-MER-PUB-001 (blob cible 6af0f037f39c8dff7381eadd8c6c41f43424df95), bibliothèque visuelle racine #MER-002, #MER-003, #COM-002, #COM-003 (blob 589d2d58aaae601d10e964af2701fbcb777839a8). Anomalies statiques à confirmer en contexte JS avant correction ; aucune modification des destinations autorisée sur cette seule preuve. Les paramètres edit=media/identity/description/location/hours/contact et registration-preview, fragments calculés, dépendances transitives et comportement navigateur restent à vérifier. Prochain lot : examiner la gestion JS des six fragments, puis COM-PUB restants. Aucun changement applicatif, archivage, déploiement, frais ni qualification indépendante VERITAS.


## Résolution contextuelle COM-INS-005 — 14 décembre 2026
Référence figée d8f953e102102203d97b21b759d95ee71256618e. Relecture directe des blobs 8e52c0473afb572888c06613002092ef8744961d (source), 6af0f037f39c8dff7381eadd8c6c41f43424df95 (publication), 589d2d58aaae601d10e964af2701fbcb777839a8 (bibliothèque) et 3539e067ad4116e6b951b9147f4a597803585f7d (aperçu offre). Les six fragments sans id littéral sont pris en charge par JS : COM-PUB-001 extrait les deux premières lettres du fragment ou le paramètre lang, puis redirige vers creer-offre-preview.html avec lang et v=universal-3 ; la bibliothèque recherche le fragment dans pages.en/pages.fr, et les couples MER-002/COM-002 et MER-003/COM-003 existent dans le tableau. Aucun des six fragments ne constitue donc une destination statiquement absente. Anomalie distincte : le bouton anglais Create a post dans COM-INS-005 pointe vers #nl-MER-PUB-001, ce qui sélectionne explicitement nl dans le redirecteur, comme le bouton néerlandais ; le français pointe vers fr. À inscrire en revue de navigation linguistique, sans correction fonctionnelle prématurée. La bibliothèque normalise le fragment vers p.en ; la langue réelle du contenu et les événements navigateur restent à tester. Contrôle statique contextuel uniquement, pas de rejeu navigateur ni VERITAS. Prochain lot : COM-PUB restants et dépendances transitives. Aucun archivage, déploiement, frais ni modification applicative.


## Contrôle statique — publication maquettes (14 décembre 2026)
Référence figée d8f953e102102203d97b21b759d95ee71256618e. Cinq HTML relus, extraction des attributs littéraux href/src/poster/action, dédoublonnage par page et résolution relative dans l'arbre Git :
| Page | Blob | Références locales | Cibles absentes |
|---|---|---:|---:|
| com-pub-001.html | 6af0f037f39c8dff7381eadd8c6c41f43424df95 | 1 | 0 |
| com-pub-002.html | dc42f1e1233e9111bd3850a0a466e32eeb8c10b2 | 17 | 0 |
| com-pub-003.html | 5c318e0b8c0328e61d9790018ecf18c6b9fe3fc8 | 8 | 0 |
| com-pub-apercu-001.html | 9837ffee3f819589b6b71a248b1f552592ef6b7d | 11 | 0 |
| com-pub-spon-001.html | fc572680b9537fc50271e17d3031fe938822fd9d | 4 | 0 |
Total 41 références locales, aucune cible fichier absente. 19 références avec fragment : sept ancres littérales vers COM-PUB-002/003 vérifiées ; six fragments vers COM-PUB-001 pris en charge par le redirecteur déjà examiné ; trois vers la bibliothèque MER-003 déjà documentés ; trois vers HAB-VIT-001 #publication-gratuite pris en charge par renderRoute lorsque exemple=publication-gratuite, avec défilement et focus de l'annonce 3 (blob c17c500e96de8f915295fecce2b2692379b87202). Huit dépendances JS/CSS directes distinctes relues : theme CSS/JS, merchant-contact CSS/JS, merchant-email-review JS, merchant-email-panel JS, review-tools JS, shared-header JS. Extraction lexicale secondaire : theme JS référence shared-header JS déjà présent ; theme CSS référence Google Fonts ; SPON-001 charge Leaflet 1.9.4 CSS/JS depuis unpkg. Aucune disponibilité externe ni exécution navigateur attestée. Les URL calculées, imports non littéraux et événements restent hors de cette preuve. Aucun changement applicatif, archivage, déploiement, frais ni VERITAS indépendant. Prochain lot : rapprocher la couverture des 27 HTML de l'arbre, puis compléter les pages recette et variantes non couvertes ; ne pas répéter les contrôles de présence ci-dessus.


## Sommaires et couverture maquettes — 15 décembre 2026
Arbre non tronqué relu à d8f953e102102203d97b21b759d95ee71256618e : 27 HTML, dont 25 écrans revue déjà couverts à des profondeurs variables et deux sommaires relus directement dans ce cycle. [Index revue](https://github.com/ccam22430/buuurt-maquettes/blob/d8f953e102102203d97b21b759d95ee71256618e/revue/index.html), blob 2c51436684d863ffa64bb6a7cbf1d6ebf59be384 : 22 href locaux distincts (18 fichiers HTML distincts et un MD, avec variantes de paramètres), aucune cible fichier absente. [Bibliothèque racine](https://github.com/ccam22430/buuurt-maquettes/blob/d8f953e102102203d97b21b759d95ee71256618e/BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html), blob 589d2d58aaae601d10e964af2701fbcb777839a8 : les deux ressources theme existent ; BUUURT_EMBEDDED_LOGO est remplacé par le logo embarqué, pas un fichier absent. Le menu est construit par pages et show(), avec iframe srcdoc pour les écrans embarqués et src vers revue/hab-vit-001.html pour USR-FAV-001, USR-STO-001 et USR-LOC-001. Les chaînes de liens historiques échappées dans les modèles embarqués (HAB-MAN-001.html, HAB-LOC-001.html, HAB-MAN-002.html, HAB-AUT-001.html, HAB-MAN-003.html, COM-004.html, COM-006.html) nécessitent vérification de leur activation réelle et de leur destination ; ne pas assimiler ces chaînes à des fichiers existants ni corriger sans contexte. Les liens data-screen-link des écrans d'accueil sont interceptés par le parent. Couverture de lecture des 27 HTML établie par rapprochement des lots antérieurs et de ce lot, sans prétendre à une couverture exhaustive des événements ou dépendances transitives. Prochain lot : recette, par groupes de blobs uniques et variantes, puis tests dynamiques et VERITAS. Aucun changement applicatif, archivage, déploiement ou frais.


## Recette — résolution statique par blob, lot du 15 décembre 2026
Référence b4fe46626f77a97c7bac6df786f5722c0977150a, arbre récursif non tronqué. Lecture directe de huit blobs avec concordance SHA ; extraction lexicale href/src/poster/action entre guillemets, résolution relative pour chaque copie. Aucune cible fichier absente parmi les références candidates suivantes :
- LOT-REC-STATIC d4f3a17e252097cbd0b4bb10d974c24c2d9bd9d4 : index.html dans com-ins-001-v2, google-qual-003, p0-inscription, registration-ux-003, uxi-ins-001 (3 références par copie).
- LOT-REC-STATIC 47dc6d948bc1f56ae64f6f019b59cc27c56f19e3 : adm-geo-003.html (20).
- LOT-REC-STATIC 6af0f037f39c8dff7381eadd8c6c41f43424df95 : com-pub-001.html (1).
- LOT-REC-STATIC 302ab04d4e4a502d9641d84e33971e7403eb8d87 : com-pub-spon-002.html (13).
- LOT-REC-STATIC d1658c4580935bcfb63df2aa6f6094992ec6f6fe : com-pub-spon-003.html (27), uniquement gov-2026-001/revue/.
- LOT-REC-STATIC 20f306871921b96058c2408b17056acf78dfa981 : com-pub-spon-commercial.html (15).
- LOT-REC-STATIC 1088c3dbec4026a5b51bb705b587f2e749b3d775 : com-pub-spon-extension.html (18).
- LOT-REC-STATIC f0745fa2f3765db2c8574fe5a603227544cb06eb : com-pub-spon-package.html (22).
Les six écrans hors index et hors SPON-003 ont chacun été contrôlés sous revue/ et gov-2026-001/revue/. Total 18 chemins, huit blobs. Contrôle de présence seulement : fragments, JS calculé, CSS transitif, ressources externes et comportement non validés. Sélection technique des petits blobs pour limiter les appels. Prochain lot : huit premiers blobs HTML de moins de 30000 octets non marqués LOT-REC-STATIC dans l'ordre de l'arbre figé, puis variantes volumineuses. Aucun changement applicatif, archivage, déploiement, frais ni VERITAS indépendant.


## Recette — résolution statique par blob, lot suivant du 15 décembre 2026
Référence b4fe46626f77a97c7bac6df786f5722c0977150a, arbre récursif non tronqué. Lecture directe avec concordance SHA, extraction lexicale des attributs href/src/poster/action entre guillemets, exclusion des URL externes et fragments seuls, résolution relative pour chaque copie (racine du dépôt pour chemins absolus). Résultats :
- LOT-REC-STATIC 76da2051546204482db591e4276711cd49ef3845 : gov-2026-001/revue/com-pub-spon-requests.html (21 candidates ; 0 cible absente) ; revue/com-pub-spon-requests.html (21 candidates ; 0 cible absente).
- LOT-REC-STATIC eda85603af685cc95a7e10cf623b5278d4c1ae41 : gov-2026-001/revue/creer-decouverte-preview.html (1 candidates ; 0 cible absente) ; revue/creer-decouverte-preview.html (1 candidates ; 0 cible absente).
- LOT-REC-STATIC 6cec92e5a5499eb5c3cb32d514ee0247983a595f : gov-2026-001/revue/creer-evenement-preview.html (1 candidates ; 0 cible absente) ; revue/creer-evenement-preview.html (1 candidates ; 0 cible absente).
- LOT-REC-STATIC f7187215177a2fd92362baf399fadd441dcdf832 : gov-2026-001/revue/hab-suivi-001.html (1 candidates ; 0 cible absente) ; revue/hab-suivi-001.html (1 candidates ; 0 cible absente).
- LOT-REC-STATIC 871c2db6b57b05c19caaaa7b31d5cbee4815d6c1 : index.html (1 candidates ; 0 cible absente).
- LOT-REC-STATIC 897b5236c6401bd18e5cda539da5a0c0add1537d : revue/com-pub-spon-001.html (11 candidates ; 0 cible absente).
- LOT-REC-STATIC 90a00521a62f6df58228e5a47fc31a85d877a85d : revue/com-pub-spon-003.html (23 candidates ; 0 cible absente).
Les anomalies brutes éventuelles exigent une relecture contextuelle ; fragments, URL calculées, CSS transitif et comportement navigateur non validés. Prochain lot : . Aucun changement applicatif, archivage, déploiement, frais ni VERITAS indépendant.


## Recette — lot statique complémentaire du 15 décembre 2026
Référence b4fe46626f77a97c7bac6df786f5722c0977150a, arbre non tronqué, lecture directe avec concordance SHA et contrôle de longueur contre taille Git. Extraction lexicale href/src/poster/action entre guillemets, hors data-attributs, URL externes et fragments seuls ; résolution relative par copie. Résultats :
- LOT-REC-STATIC 2c51436684d863ffa64bb6a7cbf1d6ebf59be384 : gov-2026-001/revue/index.html (22 candidates ; 0 non résolues : aucune).
- LOT-REC-STATIC 029c2a9430b1bf83179b603d5d66eafd288df540 : revue/index.html (33 candidates ; 0 non résolues : aucune).
- LOT-REC-STATIC e742023b8edb116f9c6acbb3c12846ec555a468a : gov-2026-001/revue/creer-nouveaute-preview.html (2 candidates ; 0 non résolues : aucune) ; revue/creer-nouveaute-preview.html (2 candidates ; 0 non résolues : aucune).
- LOT-REC-STATIC a3988a965e2ed744a4305e226613d3c5fc7f9158 : gov-2026-001/revue/com-auth-001.html (6 candidates ; 1 non résolues : com-auth-) ; revue/com-auth-001.html (6 candidates ; 1 non résolues : com-auth-).
Limites : contrôle de présence uniquement, fragments, URL calculées, dépendances transitives et navigateur non validés. Aucune erreur de lecture. Prochain lot précis : gov-2026-001/revue/com-auth-002.html (f96a751ece402e5f75cc7dea52b5103ff2b318bd); revue/com-auth-003.html (2390aedf6c61ab22a1b5961a866ed6305b0442d7); gov-2026-001/revue/com-auth-003.html (75521334fcf6ba4051ef9e11a60ff7a01eaa9588); gov-2026-001/revue/hab-notif-001.html (adaad057acba81fe83839f626662af65d7f477dd). Couverture cumulée 19/71 blobs. Aucun changement applicatif, archivage, déploiement, frais ni VERITAS indépendant.


## Recette — lot statique complémentaire du 15 décembre 2026 (suite)
Référence b4fe46626f77a97c7bac6df786f5722c0977150a, arbre récursif non tronqué. Lecture directe avec concordance SHA et longueur UTF-8 contre taille Git. Extraction lexicale href/src/poster/action entre guillemets, hors data-attributs, URL externes et fragments seuls ; résolution relative par copie.
- LOT-REC-STATIC f96a751ece402e5f75cc7dea52b5103ff2b318bd : gov-2026-001/revue/com-auth-002.html (5 candidates ; non résolues : aucune) ; revue/com-auth-002.html (5 candidates ; non résolues : aucune).
- LOT-REC-STATIC 2390aedf6c61ab22a1b5961a866ed6305b0442d7 : revue/com-auth-003.html (5 candidates ; non résolues : aucune).
- LOT-REC-STATIC 75521334fcf6ba4051ef9e11a60ff7a01eaa9588 : gov-2026-001/revue/com-auth-003.html (12 candidates ; non résolues : aucune).
- LOT-REC-STATIC adaad057acba81fe83839f626662af65d7f477dd : gov-2026-001/revue/hab-notif-001.html (9 candidates ; non résolues : aucune) ; revue/hab-notif-001.html (9 candidates ; non résolues : aucune).
Limites : présence uniquement ; fragments, URL calculées, dépendances transitives et navigateur non validés. Erreurs de lecture : aucune. Couverture cumulée 23/71 blobs. Prochain lot précis : revue/com-ins-005.html (de0088664fc7de697928ceec3b2497fd62904556); revue/com-001.html (38421017d378e633405fe7d6a572c1a877add36a); revue/hab-fiche-001.html (1e00bef1fb77239ff3120bee55c7edc120e2b293); revue/hab-suivi-003.html (a12a918166dbf87908bc2752df8a6d8dd8ed95f7). Aucun changement applicatif, archivage, déploiement, frais ni VERITAS indépendant.


## Recette — lot statique complémentaire du 15 décembre 2026 (soir)
Référence b4fe46626f77a97c7bac6df786f5722c0977150a, arbre non tronqué. Lecture directe avec concordance SHA et longueur UTF-8 contre taille Git. Extraction lexicale href/src/poster/action entre guillemets, hors data-attributs, URL externes et fragments seuls ; résolution relative par copie.
- LOT-REC-STATIC de0088664fc7de697928ceec3b2497fd62904556 : revue/com-ins-005.html (8 candidates ; non résolues : aucune). (273616 octets)
- LOT-REC-STATIC 38421017d378e633405fe7d6a572c1a877add36a : gov-2026-001/revue/com-001.html (5 candidates ; non résolues : aucune) ; revue/com-001.html (5 candidates ; non résolues : aucune). (274319 octets)
- LOT-REC-STATIC 1e00bef1fb77239ff3120bee55c7edc120e2b293 : revue/hab-fiche-001.html (12 candidates ; non résolues : mer-pub-003-). (274671 octets)
- LOT-REC-STATIC a12a918166dbf87908bc2752df8a6d8dd8ed95f7 : gov-2026-001/revue/hab-suivi-003.html (13 candidates ; non résolues : aucune) ; revue/hab-suivi-003.html (13 candidates ; non résolues : aucune). (275139 octets)
Limites : présence uniquement ; fragments, URL calculées, dépendances transitives et navigateur non validés. Erreurs de lecture : []. Couverture cumulée 27/71 blobs. Prochain lot précis : gov-2026-001/revue/com-ins-005.html (87f0b244db8a1eda6e53961ee6fa4753409c9d76); google-qual-003/revue/com-ins-005.html (eb295723b29f751a156e59ce845a85ab4bc14889); uxi-ins-001/revue/com-ins-005.html (2effc674657e0022518ff8c8b32f34461076ac34); p0-inscription/revue/com-ins-005.html (a192c95a99f042e1c080deafa1ea207275946802). Aucun changement applicatif, archivage, déploiement, frais ni VERITAS indépendant.


## Recette — lot statique complémentaire du 15 décembre 2026 (21 h)
Référence b4fe46626f77a97c7bac6df786f5722c0977150a, arbre récursif non tronqué, 71 blobs HTML distincts. Le lot précédent est retrouvé dans le registre de branche (blob f931bcc79f6e0604ff650564d1f2b89ba88305c7), confirmant sa persistance. Lecture directe avec concordance SHA et longueur UTF-8 contre taille Git. Extraction lexicale href/src/poster/action entre guillemets, hors data-attributs, URL externes et fragments seuls ; résolution relative par copie.
- LOT-REC-STATIC 87f0b244db8a1eda6e53961ee6fa4753409c9d76 : gov-2026-001/revue/com-ins-005.html (21 candidates ; non résolues : aucune). (275206 octets)
- LOT-REC-STATIC eb295723b29f751a156e59ce845a85ab4bc14889 : google-qual-003/revue/com-ins-005.html (22 candidates ; non résolues : com-pub-001.html#nl-MER-PUB-001, ../BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html#MER-002, ../BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html#MER-003, com-pub-001.html#fr-MER-PUB-001, ../BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html#COM-002, ../BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html#COM-003, creer-offre-preview.html?lang=). (275754 octets)
- LOT-REC-STATIC 2effc674657e0022518ff8c8b32f34461076ac34 : uxi-ins-001/revue/com-ins-005.html (23 candidates ; non résolues : com-pub-001.html#nl-MER-PUB-001, ../BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html#MER-002, ../BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html#MER-003, com-pub-001.html#fr-MER-PUB-001, ../BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html#COM-002, ../BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html#COM-003, creer-offre-preview.html?lang=). (275839 octets)
- LOT-REC-STATIC a192c95a99f042e1c080deafa1ea207275946802 : com-ins-001-v2/revue/com-ins-005.html (23 candidates ; non résolues : com-pub-001.html#nl-MER-PUB-001, ../BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html#MER-002, ../BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html#MER-003, com-pub-001.html#fr-MER-PUB-001, ../BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html#COM-002, ../BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html#COM-003, creer-offre-preview.html?lang=) ; p0-inscription/revue/com-ins-005.html (23 candidates ; non résolues : com-pub-001.html#nl-MER-PUB-001, ../BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html#MER-002, ../BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html#MER-003, com-pub-001.html#fr-MER-PUB-001, ../BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html#COM-002, ../BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html#COM-003, creer-offre-preview.html?lang=). (275872 octets)
Limites : présence uniquement ; fragments, URL calculées, dépendances transitives et navigateur non validés. Erreurs de lecture : []. Couverture cumulée 31/71 blobs. Prochain lot précis : registration-ux-003/revue/com-ins-005.html (36bf7d778bd181709c5a39bd1c836b51124f923f); gov-2026-001/revue/com-pub-spon-001.html (fc572680b9537fc50271e17d3031fe938822fd9d); gov-2026-001/revue/hab-fiche-001.html (2ca2838251deaa528d30b81a84801f4d031dc352); gov-2026-001/revue/hab-suivi-002.html (9d8a55d481f26f773950910623720776f342b7d4). Aucun changement applicatif, archivage, déploiement, frais ni VERITAS indépendant.


## Recette — lot statique complémentaire du 15 décembre 2026 (22 h)
Référence b4fe46626f77a97c7bac6df786f5722c0977150a, arbre non tronqué. Lecture directe avec concordance SHA et longueur UTF-8 contre taille Git. Extraction lexicale href/src/poster/action entre guillemets, hors data-attributs, URL externes et fragments seuls ; résolution relative par copie.
- LOT-REC-STATIC 36bf7d778bd181709c5a39bd1c836b51124f923f : registration-ux-003/revue/com-ins-005.html (20 candidates ; non résolues : com-pub-001.html#nl-MER-PUB-001, ../BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html#MER-002, ../BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html#MER-003, com-pub-001.html#fr-MER-PUB-001, ../BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html#COM-002, ../BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html#COM-003). (275900 octets)
- LOT-REC-STATIC fc572680b9537fc50271e17d3031fe938822fd9d : gov-2026-001/revue/com-pub-spon-001.html (4 candidates ; non résolues : aucune). (276316 octets)
- LOT-REC-STATIC 2ca2838251deaa528d30b81a84801f4d031dc352 : gov-2026-001/revue/hab-fiche-001.html (22 candidates ; non résolues : mer-pub-003-). (276363 octets)
- LOT-REC-STATIC 9d8a55d481f26f773950910623720776f342b7d4 : gov-2026-001/revue/hab-suivi-002.html (9 candidates ; non résolues : aucune) ; revue/hab-suivi-002.html (9 candidates ; non résolues : aucune). (276787 octets)
Couverture cumulée 35/71 blobs. Limites : présence uniquement ; fragments, URL calculées, dépendances transitives et navigateur non validés. Prochain lot précis : revue/creer-offre-preview.html (51c97f4640faf288140e419f6a994edaef5821fb); gov-2026-001/revue/com-ins-001.html (969a5c2906432160c415ee0f4dc65b517e34e75e); revue/com-ins-004.html (4879ba729032bb5ebd59cfce97026e9e89658484); google-qual-003/revue/com-ins-001.html (9e990f9e369df6c6f014238011de2dcd1ecf0a0d). Aucun changement applicatif, archivage, déploiement, frais ni VERITAS indépendant.


## Recette — lot statique complémentaire du 15 décembre 2026 (soir, suite)
Référence b4fe46626f77a97c7bac6df786f5722c0977150a, arbre non tronqué. Lecture directe avec concordance SHA et longueur UTF-8 contre taille Git. Extraction lexicale href/src/poster/action entre guillemets, hors data-attributs, URL externes et fragments seuls ; résolution relative par copie.
- LOT-REC-STATIC 51c97f4640faf288140e419f6a994edaef5821fb : revue/creer-offre-preview.html (9 candidates ; non résolues : aucune). (283069 octets)
- LOT-REC-STATIC 969a5c2906432160c415ee0f4dc65b517e34e75e : gov-2026-001/revue/com-ins-001.html (21 candidates ; non résolues : aucune). (283203 octets)
- LOT-REC-STATIC 4879ba729032bb5ebd59cfce97026e9e89658484 : revue/com-ins-004.html (28 candidates ; non résolues : aucune). (284510 octets)
- LOT-REC-STATIC 9e990f9e369df6c6f014238011de2dcd1ecf0a0d : google-qual-003/revue/com-ins-001.html (21 candidates ; non résolues : aucune). (284674 octets)
Couverture cumulée 39/71 blobs. Erreurs de lecture : []. Limites : présence uniquement ; fragments, URL calculées, dépendances transitives et navigateur non validés. Prochain lot précis : gov-2026-001/revue/creer-offre-preview.html (b288985cd79cb6f76f056b93341a5913d96e0fa0); uxi-ins-001/revue/com-ins-001.html (ef8e8028825123e48eeba92f3a70d10890aafba7); gov-2026-001/revue/com-ins-004.html (5cc8f58516b09bc1b8fa3d3380c6d81673fbf97d); google-qual-003/revue/com-ins-004.html (131358bc9d60230632bfbc5fb03087ca64b94297). Aucun changement applicatif, archivage, déploiement, frais ni VERITAS indépendant.


## Recette — lot statique complémentaire du 15 décembre 2026 (23 h)
Référence b4fe46626f77a97c7bac6df786f5722c0977150a, arbre récursif non tronqué (71 blobs HTML). Lecture directe, concordance SHA et taille UTF-8. Extraction lexicale href/src/poster/action entre guillemets, hors data-attributs, URL externes et fragments seuls ; résolution relative par copie.
- LOT-REC-STATIC b288985cd79cb6f76f056b93341a5913d96e0fa0 : gov-2026-001/revue/creer-offre-preview.html (9 candidates ; non résolues : aucune). (284687 octets)
- LOT-REC-STATIC ef8e8028825123e48eeba92f3a70d10890aafba7 : uxi-ins-001/revue/com-ins-001.html (24 candidates ; non résolues : aucune). (284759 octets)
- LOT-REC-STATIC 5cc8f58516b09bc1b8fa3d3380c6d81673fbf97d : gov-2026-001/revue/com-ins-004.html (41 candidates ; non résolues : aucune). (285402 octets)
- LOT-REC-STATIC 131358bc9d60230632bfbc5fb03087ca64b94297 : google-qual-003/revue/com-ins-004.html (43 candidates ; non résolues : hab-fiche-001.html?registration-preview=). (286121 octets)
Couverture cumulée 43/71 blobs. Erreurs de lecture : []. Limites : présence uniquement ; fragments, URL calculées, dépendances transitives et navigateur non validés. Prochain lot précis : uxi-ins-001/revue/com-ins-004.html (8a6547564be4322089f1e9750b7c08cc9fcf4c83); com-ins-001-v2/revue/com-ins-004.html (b9a135cc6ca5a2c48dc87bc7f763ef6d4a24c6f2); registration-ux-003/revue/com-ins-004.html (472a7497f7b21a847b4071260816f763077e987c); com-ins-001-v2/revue/com-ins-001.html (c84ae5747f85d720593ac34d67b52f6f1a690058). Aucun changement applicatif, archivage, déploiement, frais ni VERITAS indépendant.


## Recette — lot statique complémentaire du 16 décembre 2026
Référence b4fe46626f77a97c7bac6df786f5722c0977150a, arbre non tronqué. Lecture directe, concordance SHA et taille UTF-8. Extraction lexicale href/src/poster/action entre guillemets, hors data-attributs, URL externes et fragments seuls ; résolution relative par copie, retrait des paramètres et fragments pour vérifier la présence du fichier.
- LOT-REC-STATIC 8a6547564be4322089f1e9750b7c08cc9fcf4c83 : uxi-ins-001/revue/com-ins-004.html (44 candidates ; non résolues : hab-fiche-001.html?registration-preview=). (286206 octets)
- LOT-REC-STATIC b9a135cc6ca5a2c48dc87bc7f763ef6d4a24c6f2 : com-ins-001-v2/revue/com-ins-004.html (44 candidates ; non résolues : hab-fiche-001.html?registration-preview=) ; p0-inscription/revue/com-ins-004.html (44 candidates ; non résolues : hab-fiche-001.html?registration-preview=). (286239 octets)
- LOT-REC-STATIC 472a7497f7b21a847b4071260816f763077e987c : registration-ux-003/revue/com-ins-004.html (44 candidates ; non résolues : hab-fiche-001.html?registration-preview=). (286267 octets)
- LOT-REC-STATIC c84ae5747f85d720593ac34d67b52f6f1a690058 : com-ins-001-v2/revue/com-ins-001.html (24 candidates ; non résolues : aucune) ; p0-inscription/revue/com-ins-001.html (24 candidates ; non résolues : aucune). (287423 octets)
Couverture cumulée 47/71 blobs. Limites : présence uniquement ; fragments, URL calculées, dépendances transitives et navigateur non validés. Prochain lot précis : registration-ux-003/revue/com-ins-001.html (1bffb01ed0f075398db584e3c946ebe90199c065); gov-2026-001/revue/com-ins-003.html (a9bd19abf8f009fab90851e471521323bda23f93); google-qual-003/revue/com-ins-003.html (d6f15ecc3c9ae9a95b64ebf0041250b0c2f5465f); uxi-ins-001/revue/com-ins-003.html (ebc196a096036e3b6c2ae14386090d27337a43fc). Aucun changement applicatif, archivage, déploiement, frais ni VERITAS indépendant.


## Recette — lot statique complémentaire du 16 décembre 2026 (02 h)
Référence b4fe46626f77a97c7bac6df786f5722c0977150a, arbre non tronqué. Lecture directe, concordance SHA et taille UTF-8 ; extraction lexicale href/src/poster/action entre guillemets, hors data-attributs, URL externes et fragments seuls ; résolution relative par copie, retrait des paramètres et fragments.
- LOT-REC-STATIC 1bffb01ed0f075398db584e3c946ebe90199c065 : registration-ux-003/revue/com-ins-001.html (24 candidates ; non résolues : aucune). (287451 octets)
- LOT-REC-STATIC a9bd19abf8f009fab90851e471521323bda23f93 : gov-2026-001/revue/com-ins-003.html (23 candidates ; non résolues : aucune). (287996 octets)
Couverture cumulée 49/71 blobs. Erreurs : []. Limites : présence uniquement, fragments, URL calculées, dépendances transitives et navigateur non validés. Lot réduit à deux blobs pour réserver la consolidation. Prochain lot précis : google-qual-003/revue/com-ins-003.html (d6f15ecc3c9ae9a95b64ebf0041250b0c2f5465f); uxi-ins-001/revue/com-ins-003.html (ebc196a096036e3b6c2ae14386090d27337a43fc); com-ins-001-v2/revue/com-ins-003.html (9d389c709d252d26a4eef31b425aaf5fb85a5265); p0-inscription/revue/com-ins-003.html (0f2e09f3690f0d79d2c1cd772d1178f0665a8d2e). Aucun changement applicatif, archivage, déploiement, frais ni VERITAS indépendant.


## Recette — lot statique complémentaire du 16 décembre 2026 (03 h)
Référence b4fe46626f77a97c7bac6df786f5722c0977150a, arbre non tronqué. Lecture directe, concordance SHA et taille UTF-8 ; extraction lexicale href/src/poster/action entre guillemets, hors data-attributs, URL externes et fragments seuls ; résolution relative par copie, retrait des paramètres et fragments.
- LOT-REC-STATIC d6f15ecc3c9ae9a95b64ebf0041250b0c2f5465f : google-qual-003/revue/com-ins-003.html (25 candidates ; non résolues : aucune). (290771 octets)
- LOT-REC-STATIC ebc196a096036e3b6c2ae14386090d27337a43fc : uxi-ins-001/revue/com-ins-003.html (26 candidates ; non résolues : aucune). (290856 octets)
Couverture cumulée 51/71 blobs. Erreurs : []. Limites : présence uniquement, fragments, URL calculées, dépendances transitives et navigateur non validés. Lot réduit à deux blobs pour réserver la consolidation. Prochain lot précis : com-ins-001-v2/revue/com-ins-003.html (9d389c709d252d26a4eef31b425aaf5fb85a5265); p0-inscription/revue/com-ins-003.html (0f2e09f3690f0d79d2c1cd772d1178f0665a8d2e); registration-ux-003/revue/com-ins-003.html (bdd8e89aa018e79df2c27922ee13ed8f1dd372c6); revue/com-ins-003.html (48521edfff9d1b61ddf3cad3c75c2b875e491944). Aucun changement applicatif, archivage, déploiement, frais ni VERITAS indépendant.


## Recette — lot statique complémentaire du 16 décembre 2026 (12 h)
Référence b4fe46626f77a97c7bac6df786f5722c0977150a, arbre récursif non tronqué (2172 entrées). Lecture directe, SHA et taille UTF-8 concordants. Extraction lexicale href/src/poster/action entre guillemets, résolution relative par copie, retrait des paramètres et fragments.
- LOT-REC-STATIC 9d389c709d252d26a4eef31b425aaf5fb85a5265 : com-ins-001-v2/revue/com-ins-003.html (26 candidates ; non résolues : aucune). (290934 octets)
Références candidates : "buuurt-theme.css", "merchant-registration-progress.css?v=1", "merchant-activity-catalog.js?v=1", "merchant-contact.css?v=2", "vendor/libphonenumber-max-1.13.17.js", "merchant-contact.js?v=contact-1", "merchant-email-review.js?v=contact-1", "merchant-email-panel.js?v=contact-1", "merchant-phone-field.js?v=2", "merchant-hours.js?v=2", "merchant-registration-progress.js?v=10", "merchant-form-feedback.css?v=1", "merchant-form-feedback.js?v=1", "merchant-introduction.css?v=1", "merchant-grouped-hours.css?v=1", "merchant-grouped-hours.js?v=1", "merchant-registration-uxi.css", "merchant-discovery-places-fixture.js", "com-ins-002.html#nl-MER-REG-002", "com-ins-002.html#en-MER-REG-002", "com-ins-002.html#fr-MER-REG-002", "merchant-media.js?v=3", "merchant-introduction.js?v=1", "merchant-recipe-contact.js", "com-ins-004.html", "buuurt-theme.js".
Couverture cumulée 52/71 blobs. Limites : présence uniquement, fragments, URL calculées, dépendances transitives et navigateur non validés. Lot réduit à un blob pour garantir la consolidation. Prochain lot précis : p0-inscription/revue/com-ins-003.html (0f2e09f3690f0d79d2c1cd772d1178f0665a8d2e), puis registration-ux-003/revue/com-ins-003.html (bdd8e89aa018e79df2c27922ee13ed8f1dd372c6). Aucun changement applicatif, archivage, déploiement, frais ni VERITAS indépendant.


## Recette — lot statique complémentaire du 16 décembre 2026 (17 h)
Référence b4fe46626f77a97c7bac6df786f5722c0977150a, arbre non tronqué (2172 entrées). Lecture directe par chemin, SHA et taille UTF-8 concordants. Extraction lexicale href/src/poster/action entre guillemets, hors data-attributs, URL externes et fragments seuls ; résolution relative par copie, retrait des paramètres et fragments.
- LOT-REC-STATIC 0f2e09f3690f0d79d2c1cd772d1178f0665a8d2e : p0-inscription/revue/com-ins-003.html (26 candidates ; non résolues : aucune). (292200 octets)
Références candidates : ["buuurt-theme.css","merchant-registration-progress.css?v=1","merchant-activity-catalog.js?v=1","merchant-contact.css?v=2","vendor/libphonenumber-max-1.13.17.js","merchant-contact.js?v=contact-1","merchant-email-review.js?v=contact-1","merchant-email-panel.js?v=contact-1","merchant-phone-field.js?v=2","merchant-hours.js?v=2","merchant-registration-progress.js?v=10","merchant-form-feedback.css?v=1","merchant-form-feedback.js?v=1","merchant-introduction.css?v=1","merchant-grouped-hours.css?v=1","merchant-grouped-hours.js?v=1","merchant-registration-uxi.css","merchant-discovery-places-fixture.js","com-ins-002.html#nl-MER-REG-002","com-ins-002.html#en-MER-REG-002","com-ins-002.html#fr-MER-REG-002","merchant-media.js?v=3","merchant-introduction.js?v=1","merchant-recipe-contact.js","com-ins-004.html","buuurt-theme.js"].
- LOT-REC-STATIC bdd8e89aa018e79df2c27922ee13ed8f1dd372c6 : registration-ux-003/revue/com-ins-003.html (26 candidates ; non résolues : aucune). (292387 octets)
Références candidates : ["buuurt-theme.css","merchant-registration-progress.css?v=1","merchant-activity-catalog.js?v=1","merchant-contact.css?v=2","vendor/libphonenumber-max-1.13.17.js","merchant-contact.js?v=contact-1","merchant-email-review.js?v=contact-1","merchant-email-panel.js?v=contact-1","merchant-phone-field.js?v=2","merchant-hours.js?v=2","merchant-registration-progress.js?v=10","merchant-form-feedback.css?v=1","merchant-form-feedback.js?v=1","merchant-introduction.css?v=1","merchant-grouped-hours.css?v=1","merchant-grouped-hours.js?v=1","merchant-registration-uxi.css","merchant-discovery-places-fixture.js","com-ins-002.html#nl-MER-REG-002","com-ins-002.html#en-MER-REG-002","com-ins-002.html#fr-MER-REG-002","merchant-media.js?v=3","merchant-introduction.js?v=1","merchant-recipe-contact.js","com-ins-004.html","buuurt-theme.js"].
Couverture cumulée 54/71 blobs. Limites : présence uniquement ; fragments, URL calculées, dépendances transitives et navigateur non validés. Prochain lot précis : revue/com-ins-003.html (48521edfff9d1b61ddf3cad3c75c2b875e491944); BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html (589d2d58aaae601d10e964af2701fbcb777839a8). Aucun changement applicatif, archivage, déploiement, frais ni VERITAS indépendant.


# ADDENDUM — 16/12/2026 — FIN DE LECTURE STATIQUE DES BLOBS RECETTE

## 1. Couverture vérifiée

Référence examinée : dépôt `ccam22430/buuurt-recette`, branche `main`, commit de référence `b4fe46626f77a97c7bac6df786f5722c0977150a`.

Le Git Tree contient 2 172 entrées, dont 99 chemins HTML correspondant à 71 blobs HTML uniques. Les 17 blobs restants après le précédent état 54/71 ont été lus intégralement via le connecteur GitHub. Pour chacun, le SHA retourné et la taille UTF-8 calculée correspondent exactement au blob et à la taille du Git Tree. Couverture de lecture statique : **71/71 blobs uniques**.

Le fichier `BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html` existe également sous `gov-2026-001/` avec le même SHA : il s’agit d’un doublon de contenu, compté une seule fois dans les 71 blobs uniques.

| Fichier | SHA du blob | Octets |
|---|---|---:|
| `revue/com-ins-003.html` | `48521edfff9d1b61ddf3cad3c75c2b875e491944` | 294 566 |
| `BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html` | `589d2d58aaae601d10e964af2701fbcb777839a8` | 493 841 |
| `p0-inscription/revue/com-ins-002.html` | `3bcedfb0c7194ce876a74ad074230aadfef5c524` | 1 045 806 |
| `google-qual-003/revue/com-ins-002.html` | `a191e4bc777817ca3a340d2e936cd77b972f37d4` | 1 045 688 |
| `gov-2026-001/revue/com-ins-002.html` | `8ddb5c6cb2353c88ecefabb4b8a20977bc2201b3` | 1 045 131 |
| `gov-2026-001/revue/com-pub-002.html` | `dc42f1e1233e9111bd3850a0a466e32eeb8c10b2` | 803 728 |
| `gov-2026-001/revue/com-pub-003.html` | `adc3d4db6937f5d75bde7707144cbd28ae0eae6f` | 316 677 |
| `gov-2026-001/revue/com-pub-apercu-001.html` | `9837ffee3f819589b6b71a248b1f552592ef6b7d` | 388 727 |
| `revue/hab-vit-001-v3.html` | `eaa621942885d23457aa126d18f523273a3d4425` | 561 234 |
| `revue/hab-vit-001.html` | `c17c500e96de8f915295fecce2b2692379b87202` | 575 503 |
| `registration-ux-003/revue/com-ins-002.html` | `e3fa5598cff87b44be10215a18af4c2c1df67265` | 1 045 834 |
| `revue/com-ins-001.html` | `15f0f5244e9837c10369d07244a1b8d1054e6267` | 304 549 |
| `revue/com-ins-002.html` | `b893e7b21012a441e98b99ef98b706a06e0f13ea` | 1 044 021 |
| `revue/com-pub-002.html` | `669a61d21dd686615745e7ba96adce7612dd7b03` | 803 660 |
| `revue/com-pub-003.html` | `e48131a95a81003cad2414c7db78d21b89c0229f` | 313 361 |
| `revue/com-pub-apercu-001.html` | `af2659733197ce725bb7828f4582e4a46b56d223` | 388 786 |
| `uxi-ins-001/revue/com-ins-002.html` | `27b13bdfd9d5b2570386f480cd30197eb1a9d364` | 1 045 773 |

## 2. Liens, fragments et dépendances transitives vérifiés

### 2.1 `revue/com-ins-003.html`

Les neuf destinations uniques extraites des attributs HTML ont été contrôlées. Les feuilles CSS/JS, les pages `com-ins-002` et `com-ins-004`, les trois fragments internes et les trois fragments linguistiques vers `com-ins-002` existent. La navigation calculée vers `com-ins-004.html#<lang>-MER-REG-004` correspond aux identifiants présents dans la page cible. `buuurt-theme.js` charge dynamiquement `buuurt-shared-header.js`, présent dans le dépôt. La feuille de thème appelle Google Fonts : dépendance externe identifiée.

### 2.2 Bibliothèque visuelle des 20 écrans

Les 20 entrées de la bibliothèque ont été extraites. Le logo placeholder est remplacé par une image embarquée ; les actions `data-screen-link` de la page d’accueil sont reliées à des codes d’écran existants. Les routes de prévisualisation vers `revue/hab-vit-001.html` avec `lang`, `examples=1`, `view=nearby` et le fragment `#favoris` sont reconnues par la page cible. Le lien vers `revue/com-pub-002.html#fr-MER-PUB-002` et son fragment sont valides. Les scripts et la feuille de thème référencés existent ; le chargement du bandeau commun est transitif via `buuurt-theme.js`.

Six liens de fichiers actifs dans les écrans intégrés pointent vers des chemins absents du dépôt `buuurt-recette/main` :
- écran `USR-LOC-002` → `HAB-MAN-001.html` ;
- écran `USR-SEL-001` → `HAB-MAN-002.html` ;
- écran `USR-SEL-002` → `HAB-AUT-001.html` et `HAB-MAN-003.html` ;
- écran `MER-003` → `COM-004.html` ;
- écran `MER-005` → `COM-006.html`.

Deux références supplémentaires `HAB-MAN-001.html` et `HAB-LOC-001.html` figurent dans le HTML source de `USR-WEB-001`, mais cette page est remplacée au rendu par `welcomeMarkup`, qui utilise des actions `data-screen-link` valides vers `USR-SEL-001` et `USR-LOC-001`. Ces deux références sont donc des résidus de source, pas des liens actifs dans le rendu actuel.

La bibliothèque charge actuellement `hab-vit-001.html`, alors qu’un fichier `hab-vit-001-v3.html` distinct existe. Aucun statut de version canonique n’est indiqué dans la bibliothèque : risque de divergence à arbitrer avant correction.

La page `hab-vit-001.html` génère un lien vers `hab-fiche-001.html?post=…#fidelite`. Le fichier cible existe, mais ne lit que le paramètre `lang` et ne contient ni traitement du paramètre `post`, ni fragment ou gestionnaire `fidelite`. Le chemin ouvre une page, mais ne prouve pas la transmission du commerce sélectionné ni l’accès direct à la fidélité. Le parcours de suivi `hab-suivi-002.html?suivre=…` est, lui, reconnu par la page cible. La version `hab-vit-001-v3.html` a également un parcours de suivi vers cette page.

### 2.3 Copies de `com-ins-002.html` — P0, Google, Registration UX et UXI

Les scripts et feuilles de style référencés statiquement dans les quatre copies existent dans leurs dossiers respectifs. Les fragments internes `nl/en/fr-MER-REG-002` et les fragments vers les pages `com-ins-001` et `com-ins-003` ont été contrôlés ; les identifiants linguistiques cibles existent. Le logo utilise `../index.html`, qui existe.

Deux routes calculées restent toutefois cassées dans chacune des quatre copies :
1. le sélecteur de média construit `com-pub-003.html?profile-media=…&demo=1&profile-edit=1#<lang>-MER-PUB-003`, mais aucun `com-pub-003.html` n’existe dans les dossiers P0, Google, Registration UX et UXI ;
2. le lien du menu officiel créé par JavaScript utilise `index.html`, absent du sous-dossier `revue` de ces quatre copies, même si un `index.html` existe au niveau parent.

Le fichier compatible qui traite effectivement `profile-media`, `demo` et `profile-edit` se trouve dans `gov-2026-001/revue/com-pub-003.html`. Le `revue/com-pub-003.html` à la racine existe, mais ne prend pas en charge `profile-media` ; il ne constitue donc pas un remplacement fonctionnel équivalent. La copie `gov-2026-001/revue/com-ins-002.html` dispose des deux cibles dans son propre dossier ; les paramètres et fragments du parcours sont pris en charge.

### 2.4 Autres pages commerce et offre

Les routes locales extraites des versions racine et GOV de `com-pub-002`, `com-pub-003` et `com-pub-apercu-001` ont des fichiers cibles présents. Les fragments linguistiques `MER-PUB-002` et `MER-PUB-003` existent. Les routes de retour vers `creer-offre-preview.html` et de prévisualisation vers `com-pub-apercu-001.html` sont présentes ; la page de création lit `resume` et `lang`. La page racine `com-pub-002` possède aussi une route vers `com-pub-spon-003.html`, présente dans le dépôt. La version GOV de `com-pub-003` gère les paramètres de média du profil ; la version racine ne les gère pas.

### 2.5 Dépendances externes identifiées

- PDOK Locatieserver : recherche d’adresse / géocodage ;
- Google Maps : liens de localisation ou d’itinéraire ;
- Google Fonts : typographie via la feuille de thème.

Aucun secret ou identifiant privé n’a été nécessaire pour ces contrôles. Les dépendances locales examinées, dont `buuurt-theme.js`, `buuurt-shared-header.js`, `buuurt-review-tools.js`, `merchant-media.js` et `merchant-profile-visuals.js`, existent dans les emplacements référencés.

## 3. Verdict de cette passe

**PASS — inventaire et lecture statique des 71/71 blobs uniques.**  
**FAIL — intégrité des liens et routes sur certains prototypes**, selon les anomalies détaillées ci-dessus.  
**NON VÉRIFIABLE — comportement navigateur réel, accessibilité, mobile, performance, sécurité en exécution et non-régression.**

Aucun test réel dans un navigateur n’a été exécuté dans cette passe. Aucune revue indépendante VERITAS n’a été invoquée ni reçue ; une seconde analyse réalisée par le même assistant ne constitue pas une preuve indépendante. GATEKEEPER n’a pas rendu de verdict d’autorisation de clôture. Les instructions et fiches provisoires de ces rôles ne sont pas assimilées à une qualification opérationnelle.

La lecture statique est complète, mais **l’audit global des maquettes n’est pas clôturé** au regard de la gouvernance : QA réelle en navigateur, contrôle UXI/QA distinct, non-régression, revue indépendante VERITAS et clôture GATEKEEPER restent requis avant remise CIO. Aucune modification de maquette ou de code produit, aucun déploiement, achat ou changement fonctionnel n’a été effectué. Cet addendum ne corrige aucun lien ; il enregistre les preuves et les anomalies.



# ADDENDUM 2 — 16/12/2026 — CORRECTIONS CIBLÉES ET TESTS DE LOGIQUE

## 4. Branche de correction isolée

Les corrections ont été effectuées uniquement dans `ccam22430/buuurt-recette`, branche `audit/fix-qa-2026-12-16`, créée depuis `main` au commit `b4fe46626f77a97c7bac6df786f5722c0977150a`. À la fin de cette passe, la branche est en avance de 11 commits, sans retard sur `main`. Huit chemins sont modifiés. Aucun commit n’a été fusionné dans `main`, aucun déploiement n’a été déclenché.

HEAD de la branche de correction : `b5cd0e27986a55bde26ebcdb7af3acdd6727a5f6`.

## 5. Corrections effectuées

### 5.1 Bibliothèque visuelle des 20 écrans

Les liens HTML fictifs pointant vers des fichiers inexistants ont été remplacés par des routes d’écran internes `data-screen-link`, avec une délégation d’événement dans le parent de l’iframe. Les transitions couvrent notamment USR-SEL-001 → USR-SEL-002, USR-SEL-002 → USR-AUT-001 / USR-SEL-003, USR-LOC-002 → USR-SEL-001, MER-003 → MER-004 et MER-005 → MER-006. Les références de source restantes pour l’écran d’accueil ont également été alignées.

La liste des 20 écrans a été extraite et les 12 liens internes présents dans les écrans ont été testés par simulation du gestionnaire parent : 12/12 ont appelé le bon écran cible. Chaque cible est présente dans la liste des 20 écrans. Ce test valide la logique de routage simulée, pas le comportement dans un navigateur réel.

### 5.2 Parcours média des copies d’inscription commerçant

Cinq chemins de recette (quatre contenus distincts, P0 et COM-INS-001-V2 étant identiques avant correction) ont été corrigés :
- `p0-inscription/revue/com-ins-002.html` ;
- `com-ins-001-v2/revue/com-ins-002.html` ;
- `google-qual-003/revue/com-ins-002.html` ;
- `registration-ux-003/revue/com-ins-002.html` ;
- `uxi-ins-001/revue/com-ins-002.html`.

Les liens dynamiques d’édition du média de profil pointent maintenant vers `../../gov-2026-001/revue/com-pub-003.html`, qui accepte `profile-media`, `demo` et `profile-edit`, et contient les fragments NL/EN/FR `MER-PUB-003`. Les chemins de menu créés dynamiquement ont été corrigés de `index.html` vers `../index.html`. Pour les cinq copies, les cibles de média et d’accueil existent ; les anciens chemins relatifs défectueux ne sont plus présents. Les feuilles CSS et scripts locaux référencés dans ces pages ont tous été retrouvés dans le Git Tree.

### 5.3 Parcours fidélité habitant

Le lien généré par `hab-vit-001.html` transmet `post=0..2` et le fragment `#fidelite` à `hab-fiche-001.html`. Les deux versions de la fiche (racine et `gov-2026-001`) ignorent maintenant plus ce contexte : une section fidélité conditionnelle s’affiche pour les trois identifiants de démonstration, défile jusqu’à la carte et propose l’activation. Les textes sont localisés en FR/NL/EN et l’état est partagé avec la clé de session déjà utilisée par le fil habitant : `buuurt-vitrine-demo-loyalty-hardware`. Aucun parcours ou état réel de production n’est créé ; il s’agit de la maquette de démonstration existante.

Tests unitaires simulés du bloc fidélité : FR/NL/EN affichent le bon texte, la section est visible pour `post=0` et `#fidelite`, l’activation enregistre l’état de session et masque le bouton ; un identifiant hors plage laisse la section masquée. Ces tests sont des simulations DOM minimales, pas des tests navigateur.

## 6. Vérifications exécutées après correction

- Syntaxe JavaScript des scripts inline des 8 fichiers modifiés : aucune erreur de parsing.
- Bibliothèque visuelle : 20 écrans, 12 liens internes, 12/12 simulations de navigation réussies ; aucune ancienne route active vers un fichier écran inexistant.
- Cinq copies `com-ins-002` : cibles de média et de menu existantes ; ressources CSS/JS statiques locales présentes ; paramètres et fragments compatibles avec la page cible.
- Deux fiches `hab-fiche-001` : ancres, lecture du paramètre `post`, gestion de `#fidelite`, textes trilingues et persistance de session vérifiés par tests unitaires simulés.
- Comparaison Git : 11 commits d’avance sur `main`, 0 commit de retard, 8 fichiers modifiés.

## 7. Limites et verdict actualisé

**PASS — corrections ciblées et contrôles statiques/unitaires simulés ci-dessus.**  
**NON VÉRIFIABLE — navigation complète dans un navigateur réel, rendu responsive sur appareils, accessibilité en situation réelle, performance, réseau et non-régression globale.**

Le connecteur navigateur ne disposait pas d’un contexte navigateur d’origine dans cette session. Chromium local est présent dans l’environnement, mais les sources GitHub ne sont pas accessibles depuis le conteneur local (résolution réseau indisponible) ; les pages modifiées n’ont donc pas pu être servies à Chromium/Playwright. Aucun test visuel ou navigateur réel n’est déclaré.

VERITAS et GATEKEEPER disposent de fiches de qualification provisoires, mais aucun agent indépendant avec exécution séparée n’a été invoqué ni n’a rendu de verdict. Les simulations effectuées par le même assistant ne constituent pas une revue indépendante.

**Statut global : PASS WITH RESERVATIONS pour les corrections statiques et tests de logique réalisés ; NON VÉRIFIABLE pour la qualification navigateur et l’indépendance. Audit global non clôturé.** La branche de correction reste isolée ; aucune fusion dans `main`, aucun déploiement et aucune modification de décision métier validée. Les étapes restantes sont les tests navigateur réels, la revue UXI/QA distincte, la non-régression complète, puis les revues indépendantes VERITAS et GATEKEEPER.


## 18 décembre 2026 — contrôle complémentaire de non-régression statique par copie

Branche recette `audit/fix-qa-2026-12-16`. Lecture directe des deux bibliothèques visuelles : racine `BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html` SHA `a392b8db94d31b11c86f4959ffcecd5779d16352` ; copie `gov-2026-001/BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html` SHA `589d2d58aaae601d10e964af2701fbcb777839a8` (inchangée depuis référence auditée). Extraction des href échappés dans le HTML sérialisé : la racine utilise notamment les routes internes USR-SEL-001, USR-SEL-002, USR-AUT-001, USR-SEL-003 ; GOV conserve les anciennes destinations. Sept lectures directes des cibles relatives GOV retournent HTTP 404 : `gov-2026-001/HAB-MAN-001.html`, `HAB-LOC-001.html`, `HAB-MAN-002.html`, `HAB-AUT-001.html`, `HAB-MAN-003.html`, `COM-004.html`, `COM-006.html` (toutes sous gov-2026-001/). Les résidus de source de l'accueil ne sont pas assimilés à des liens actifs. La correction racine ne couvre donc pas la copie GOV. Conserver les deux versions ; ne pas propager automatiquement une correction dans une copie historique sans établir son statut. [Racine](https://github.com/ccam22430/buuurt-recette/blob/audit/fix-qa-2026-12-16/BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html) ; [GOV](https://github.com/ccam22430/buuurt-recette/blob/audit/fix-qa-2026-12-16/gov-2026-001/BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html). Prochain lot : vérifier les chemins relatifs des deux copies du fil habitant vers les fiches fidélité corrigées, paramètres et identifiants de démonstration ; puis consolider les écarts par copie. Aucun test navigateur, VERITAS, changement applicatif, archivage ou déploiement. Audit global ouvert.

## 18 décembre 2026 — non-régression statique fidélité par copie

Référence recette : branche audit/fix-qa-2026-12-16. Lecture directe des deux fils `revue/hab-vit-001.html` et `gov-2026-001/revue/hab-vit-001.html`, blob commun c17c500e96de8f915295fecce2b2692379b87202. Lignes 264–278 : lien fidélité limité au commerce Doe-het-zelf ; données construites avec id=i, commerce de démonstration pour i<3. Lignes 359–376 : résolution de #fiche-N-fidelite vers hab-fiche-001.html?lang=…&post=N#fidelite, relative au dossier de chaque copie. Les deux cibles ont été lues : `revue/hab-fiche-001.html` SHA 4101a8507435a6b85d838de286701f0c0c1bbe41 et `gov-2026-001/revue/hab-fiche-001.html` SHA 4514899259975c68c7a92dee8ccac991a825e093. Lignes 4–6 : acceptation exclusive des identifiants 0,1,2 avec #fidelite ; lignes 12–21 : lecture/écriture de la même clé sessionStorage buuurt-vitrine-demo-loyalty-hardware que le fil (265–298). PASS statique pour les deux chemins et le contrat de paramètres/état. Limite : persistance effective dans le navigateur et rendu non testés.

Version alternative `revue/hab-vit-001-v3.html` SHA eaa621942885d23457aa126d18f523273a3d4425 : lignes 357–382, traitement du fragment fiche dans le panneau local plutôt que redirection vers la fiche séparée ; même clé de session (263–296). Divergence de navigation, conserver les versions sans arbitrage. [Fil racine](https://github.com/ccam22430/buuurt-recette/blob/audit/fix-qa-2026-12-16/revue/hab-vit-001.html) ; [V3](https://github.com/ccam22430/buuurt-recette/blob/audit/fix-qa-2026-12-16/revue/hab-vit-001-v3.html).

Prochain lot : vérifier la non-régression statique des routes de retour et de suivi hab-suivi-002.html dans les deux copies et V3, puis consolider les écarts par copie. Aucun changement applicatif, frais, archivage, déploiement, test navigateur ou VERITAS indépendant. Audit global ouvert.


## 18 décembre 2026 — non-régression statique suivi et retour habitant

Branche recette audit/fix-qa-2026-12-16. Lecture directe des trois fils : revue/hab-vit-001.html et gov-2026-001/revue/hab-vit-001.html (blob commun c17c500e96de8f915295fecce2b2692379b87202), revue/hab-vit-001-v3.html (eaa621942885d23457aa126d18f523273a3d4425). Lignes 170–174 des trois : les six identifiants de publication 0–5 correspondent à hardware (0–2), bakery, fietsen-de-pijp, vintage-sanne. Les deux cibles relatives revue/hab-suivi-002.html et gov-2026-001/revue/hab-suivi-002.html existent, blob commun 9d8a55d481f26f773950910623720776f342b7d4. Lignes 105–118 : les quatre clés sont présentes dans shopdata ; validation de la clé, suppression du paramètre suivre par replaceState, appel de require au DOMContentLoaded, ajout idempotent au tableau follows et écriture sessionStorage buuurt-demo-follow. Dépendance buuurt-demo-account.js présente dans les deux dossiers, blob commun 680c8f3045072edae14673cb2aa3bd434b4db812, lignes 16–46 : fonction require exportée et interception des actions de suivi. PASS statique du contrat de suivi, sans preuve de comportement navigateur.

Écarts constatés : les trois fils n'envoient pas lang dans le lien suivre ; les deux annuaires ont FR sélectionné par défaut et les liens Accueil/Fil QR imposent hab-vit-001.html?lang=fr (105,192). Le bouton Retour ajouté ligne 192 n'utilise history.back que si le référent de même origine commence par /buuurt-maquettes/revue/ et diffère de la page actuelle, avec historique >1 ; sinon il renvoie vers hab-vit-001.html avec la langue du sélecteur. Ce prédicat ne couvre pas un hébergement sous /buuurt-recette/revue/ ni sous /buuurt-maquettes/gov-2026-001/revue/ ; le fallback de V3 renvoie au fil standard, pas V3. Risque de perte de version, langue et contexte ; dépend de l'URL d'hébergement et de l'historique réel. Les retours depuis détail de publication (racine/GOV 399–418, V3 398–417) utilisent la fiche relative avec lang et history.back conditionnel, sinon effacement du fragment ou historique selon returnFocus. Les deux fiches existent (preuves du lot précédent). Aucune correction sans arbitrage des versions.

Autre écart à examiner : les liens de profil de chaque commerce de l'annuaire (ligne 180) pointent tous vers hab-fiche-001.html sans identifiant. Les scripts de bandeau commun existent mais divergent : revue/buuurt-shared-header.js dc5bc38752a9f4e7d740e794e081b15b2fc8d5ba, gov-2026-001/revue/buuurt-shared-header.js 15665375d57378f8e272ad79bcaaf1d03ad97511. Conserver les copies. [Annuaire racine](https://github.com/ccam22430/buuurt-recette/blob/audit/fix-qa-2026-12-16/revue/hab-suivi-002.html) ; [annuaire GOV](https://github.com/ccam22430/buuurt-recette/blob/audit/fix-qa-2026-12-16/gov-2026-001/revue/hab-suivi-002.html) ; [V3](https://github.com/ccam22430/buuurt-recette/blob/audit/fix-qa-2026-12-16/revue/hab-vit-001-v3.html).

Prochain lot précis : revue/hab-suivi-003.html et gov-2026-001/revue/hab-suivi-003.html, vérifier contrat sessionStorage buuurt-demo-follow/buuurt-demo-alert, identifiants commerce, liens profil et retour, puis comparer les deux scripts de bandeau commun si nécessaire. Aucun changement applicatif, archivage, déploiement, frais, test navigateur ni VERITAS indépendant. Audit global ouvert.


## 18 décembre 2026 — suivi enregistré et divergence du bandeau commun

Branche recette audit/fix-qa-2026-12-16. Lecture directe de revue/hab-suivi-003.html et gov-2026-001/revue/hab-suivi-003.html : blob commun a12a918166dbf87908bc2752df8a6d8dd8ed95f7. Lignes 119–125 : huit clés commerce, dont hardware, bakery, vintage-sanne, fietsen-de-pijp déjà vérifiées dans les fils ; lecture et écriture des clés sessionStorage buuurt-demo-follow et buuurt-demo-alert. Ligne 127 : filtrage des commerces suivis, lien profil identique hab-fiche-001.html sans identifiant ni langue. Ligne 143 : retrait du suivi retire également les alertes ; activation de la cloche ajoute le suivi si absent. Lignes 108–110 : navigation avec lang vers fil standard, suivis et fiche ; retour vers V3 non garanti. Les cibles relatives fil et fiche des deux copies ont été établies dans les lots précédents. PASS statique du contrat de stockage et des identifiants ; réserve navigation profil/version. [Racine](https://github.com/ccam22430/buuurt-recette/blob/audit/fix-qa-2026-12-16/revue/hab-suivi-003.html) ; [GOV](https://github.com/ccam22430/buuurt-recette/blob/audit/fix-qa-2026-12-16/gov-2026-001/revue/hab-suivi-003.html).

Lecture intégrale des deux scripts buuurt-shared-header.js : racine dc5bc38752a9f4e7d740e794e081b15b2fc8d5ba, GOV 15665375d57378f8e272ad79bcaaf1d03ad97511. Divergence fonctionnelle confirmée : racine consulte window.buuurtReviewNotifications(), recalcule le badge et son état hidden, écoute buuurt-notifications-change et storage, construit une liste de liens item.href/item.label avec item.markRead() au clic. GOV conserve le compteur initial et un dialogue textuel de démonstration sans liste ni marquage lu. Les deux remplacent la cloche existante et conservent le select de langue. Risque de divergence du parcours notifications selon copie et disponibilité du fournisseur global ; aucun verdict de version canonique. [Script racine](https://github.com/ccam22430/buuurt-recette/blob/audit/fix-qa-2026-12-16/revue/buuurt-shared-header.js) ; [script GOV](https://github.com/ccam22430/buuurt-recette/blob/audit/fix-qa-2026-12-16/gov-2026-001/revue/buuurt-shared-header.js).

Prochain lot précis : revue/buuurt-theme.js et gov-2026-001/revue/buuurt-theme.js, identifier le chargement du bandeau et le fournisseur buuurtReviewNotifications, vérifier le contrat href/label/unread/markRead et les chemins relatifs des dépendances. Conserver les deux versions. Aucun test navigateur, revue indépendante VERITAS, modification applicative, archivage, déploiement ou frais. Audit global ouvert.


## 19 décembre 2026 — consolidation des dépendances de bandeau

Branche recette `audit/fix-qa-2026-12-16`. Lecture intégrale confirmée des deux copies `revue/buuurt-theme.js` et `gov-2026-001/revue/buuurt-theme.js`, blob commun `ad0efc4468788cf8866c3f74313bea94758bfd3e`. Ligne 53 : insertion de `script.src='buuurt-shared-header.js'` si aucun script correspondant et si un en-tête compatible existe ; déclenchement au DOMContentLoaded ou immédiatement. Résolution relative au document (sous réserve de base URL), non au fichier JS : les deux copies peuvent charger les bandeaux divergents déjà inventoriés. Aucun fournisseur buuurtReviewNotifications défini dans ces thèmes. Lecture intégrale des deux `revue/buuurt-review-tools.js` et `gov-2026-001/revue/buuurt-review-tools.js`, blob commun `f729d45bf8ca185687510b537e29cbb3c03f9b09` : aucune occurrence de buuurtReviewNotifications. [Thème racine](https://github.com/ccam22430/buuurt-recette/blob/audit/fix-qa-2026-12-16/revue/buuurt-theme.js) ; [thème GOV](https://github.com/ccam22430/buuurt-recette/blob/audit/fix-qa-2026-12-16/gov-2026-001/revue/buuurt-theme.js). Fournisseur non identifié ; ne pas conclure à son absence globale. Prochain lot : inventorier les scripts restants dans revue et GOV sur la branche auditée, rechercher la définition exacte du fournisseur et vérifier son contrat ; exclure les quatre fichiers ci-dessus déjà contrôlés. Aucun test navigateur, VERITAS indépendant, modification applicative, archivage, déploiement ou frais. Audit global ouvert.


## 19 décembre 2026 — fournisseur de notifications commerciales identifié

Branche recette `audit/fix-qa-2026-12-16`. Lecture intégrale de huit fichiers sur dix chemins sondés. Fournisseur exact trouvé dans `revue/buuurt-commercial-admin.js` et `gov-2026-001/revue/buuurt-commercial-admin.js`, blob commun `d344e64e43dcc1e56d38aea6e31ba703ca7eeb6b`. Lignes 245–270 : installation conditionnelle (administration avec acteur), lecture commercialRead(localStorage), alertes stratégie avec view=strategy, lang et fragment alert-<timestamp> ; côté non-admin, événements extended/reimbursement/refunded/credit des commandes du commerce courant, URL view=tracking et order. Contrat id/label/href/unread/markRead compatible statiquement avec le bandeau racine ; état lu par clé commercialKey + ':notice:' + id, écriture 'read', événement buuurt-notifications-change à installation. Lignes 4–10 : URL du panneau courant, langue NL par défaut, fixture dolores par défaut, commerce dérivé de extensionActor. Appels installation lignes 82,405,424,434. Le bandeau GOV statique ne consomme pas ce contrat malgré fournisseur identique. Ne pas assimiler notifications commerciales à notifications habitantes ; disponibilité globale sur autres pages non démontrée. [Racine](https://github.com/ccam22430/buuurt-recette/blob/audit/fix-qa-2026-12-16/revue/buuurt-commercial-admin.js) ; [GOV](https://github.com/ccam22430/buuurt-recette/blob/audit/fix-qa-2026-12-16/gov-2026-001/revue/buuurt-commercial-admin.js).

Autres lectures intégrales sans occurrence du fournisseur ni de l'événement : revue/buuurt-extension-store.js 14113439c75fce14150c57d8b916468e170eb955 ; gov-2026-001/revue/buuurt-extension-store.js a8bb2fbbc30de77ba93742b7c63ef214d9a0427b (versions distinctes conservées) ; buuurt-commercial.js dans les deux dossiers e10aed65ce0d2bc7e4430bdf00fd27a074285788 ; gov-2026-001/revue/merchant-email-review.js 29a4e699c719552d52972bd545c648fb43d9878e ; gov-2026-001/revue/merchant-auth-review.js 36bf9abd836580682a10cf285a8cdb1cb8c4e5f0. Les deux derniers chemins équivalents sous revue/ retournent HTTP 404 ; absence à ces chemins seulement, pas anomalie de dépendance démontrée.

Prochain lot précis : identifier les pages HTML chargeant buuurt-commercial-admin.js dans le registre/inventaire, lire leurs deux copies et vérifier ordre de chargement, cibles view/order/alert, dépendances locales et conservation du contexte fixture/lang. Puis comparer les deux extension-store.js si nécessaire. Inventaire exhaustif des scripts non revendiqué par ce sondage. Aucun test navigateur, VERITAS indépendant, modification applicative, archivage, déploiement ou frais. Audit global ouvert.


## 19 décembre 2026 — intégration du fournisseur dans le panneau commercial

Branche recette audit/fix-qa-2026-12-16. Lecture intégrale des deux com-pub-spon-commercial.html (revue/ et gov-2026-001/revue/), blob commun 20f306871921b96058c2408b17056acf78dfa981. Ordre synchrone déclaré : bike-model, extension-store, commercial, commercial-copy, commercial-geo, commercial-admin, shared-header. Les deux copies de commercial-copy.js (préfixe buuurt-) existent, SHA 8cb2a775e13a20ec560c0b4ccd2aeb54242b7fd1 ; commercial-geo.js SHA 5b4b408ac0f3b22d116c078079103b5bd9a5d484. Les autres scripts ont été contrôlés précédemment. Contrôle de présence et empreinte par chemin des deux copies : data/amsterdam-levels-wijken.geojson e173c26364ec0bdf5f322c7acfcacf5e5637b587 ; buuurt-commercial.css 063e3182dd5639471fac5012566db17cbf61a10c ; buuurt-mobile-review.css 9d77e807fe5a3d1e95d434d34e99b06cb24568ea ; data/buuurt-sponsor-logo.jpg 42216217b63341ad6dc8078e0fa21254d91e1844. Pas de validation du rendu de ces ressources.

Les liens relatifs index.html existent (racine 029c2a9430b1bf83179b603d5d66eafd288df540 ; GOV 2c51436684d863ffa64bb6a7cbf1d6ebf59be384), ainsi que com-pub-002.html#fr-MER-PUB-002 (ancre présente, racine 669a61d21dd686615745e7ba96adce7612dd7b03 ; GOV dc42f1e1233e9111bd3850a0a466e32eeb8c10b2). Menu et retour par défaut ne transmettent pas explicitement lang/fixture. Script commercial-admin (blob déjà établi) : lignes 245–270, notification construit une URL depuis panelURL, conserve les paramètres initiaux, fixe view=strategy et lang courant pour admin, fragment alert-at correspondant à l'id créé ligne 294 ; tracking fixe view et order, mais ne fixe pas lang courant (risque après changement de langue sans navigation). Filtre des commandes ligne 182 : hors held, commerce courant et order si fourni côté non-admin. Fixture conservée si présente dans URL, sinon dolores. Lignes 371–374 : navigation des onglets conserve URL et fixe lang. Lignes 379–383 : retour personnalisé accepté uniquement même origine et suffixe /revue/com-pub-spon-package.html, sans contrôle explicite du préfixe de copie. Lignes 405–434 : fournisseur installé après lecture asynchrone du GeoJSON ou connexion admin ; événement de changement permet au bandeau racine de réagir, mais GOV reste statique. Échec fetch affiche erreur ; disponibilité effective non testée. PASS statique partiel, réserves langue/retour et divergence de bandeau ; aucun arbitrage. [Racine](https://github.com/ccam22430/buuurt-recette/blob/audit/fix-qa-2026-12-16/revue/com-pub-spon-commercial.html) ; [GOV](https://github.com/ccam22430/buuurt-recette/blob/audit/fix-qa-2026-12-16/gov-2026-001/revue/com-pub-spon-commercial.html).

Prochain lot précis : comparer revue/buuurt-extension-store.js et gov-2026-001/revue/buuurt-extension-store.js (empreintes distinctes déjà établies), contrats extensionActor, clés de stockage et fixtures consommées par le panneau commercial ; puis vérifier les liens entrants depuis les deux com-pub-spon-package.html. Aucun test navigateur, VERITAS indépendant, modification applicative, archivage, déploiement ou frais. Audit global ouvert.


## 19 décembre 2026 — divergence des acteurs d'extension et entrée package

Branche recette audit/fix-qa-2026-12-16. Comparaison intégrale des scripts revue/buuurt-extension-store.js (14113439c75fce14150c57d8b916468e170eb955) et gov-2026-001/revue/buuurt-extension-store.js (a8bb2fbbc30de77ba93742b7c63ef214d9a0427b). Différence limitée à trois lignes ajoutées dans extensionActor (GOV 11–13) : lecture globalThis.registeredSponsorProfile?.data ; si fixture correspond, retourne shop et merchant égaux à fixture, nom/adresse/catégorie du profil et rôle merchant. Racine ne reconnaît que dolores et pilot (lignes 4–12) ; GOV conserve ces fixtures en fallback. Même clé extensionKey buuurt-review:extension-requests:v1 (ligne 3), même clé session admin buuurt-review:bike-admin-demo (racine 15, GOV 18), même construction de scope fixture/ad. Risque de divergence d'identité et d'accès aux demandes/commandes entre copies pour un commerce inscrit ; existence et initialisation du profil global non encore établies. Ne pas qualifier ce mécanisme de sécurité production. [Racine](https://github.com/ccam22430/buuurt-recette/blob/audit/fix-qa-2026-12-16/revue/buuurt-extension-store.js) ; [GOV](https://github.com/ccam22430/buuurt-recette/blob/audit/fix-qa-2026-12-16/gov-2026-001/revue/buuurt-extension-store.js).

Lecture des deux com-pub-spon-package.html, blob commun f0745fa2f3765db2c8574fe5a603227544cb06eb : ligne 71 charge extension-store local avant extension-copy, commercial, commercial-copy, commercial-budget et package.js. Les deux package.js existent, blob commun 43cf8f0ccce2f0170c98e6484c8497793c695019 ; ligne 40 transmet extensionActor(bikeFixture), langue courante et extensionAd(url) à installExtensionBell. Aucun littéral commercial.html ni registeredSponsorProfile dans ces deux HTML et deux package.js. Ne pas conclure à l'absence de lien dynamique. Les premiers sondages sur le mauvais dépôt maquettes ont retourné 404 ref ; corrigés en utilisant recette, sans incidence sur les preuves. Prochain lot précis : revue/buuurt-commercial-budget.js et gov-2026-001/revue/buuurt-commercial-budget.js, puis les deux buuurt-extension-copy.js, rechercher construction des liens vers panneau commercial et propagation fixture/lang/ad/return ; identifier ensuite l'initialisation de registeredSponsorProfile dans GOV. Conserver les versions. Aucun test navigateur, VERITAS indépendant, modification applicative, archivage, déploiement ou frais. Audit global ouvert.


## 19 décembre 2026 — navigation budget et demandes d’extension

Branche recette audit/fix-qa-2026-12-16. Lecture intégrale des quatre scripts dans revue/ et gov-2026-001/revue/ : buuurt-commercial-budget.js, blob commun 496efbc3e9b3c589b8866e6cfedbfe4b301ea242 (151 lignes) ; buuurt-extension-copy.js, blob commun e69245e7cb98e5d2bf8439793aa8fc78a5dcb7f9 (91 lignes). Budget : lignes 68–75 retour depuis URL courante, suppression conditionnelle step ou demo/draft/campaign, langue courante ; 115–117 validation via step et quote ; 135–139 destination relative com-pub-spon-commercial.html avec lang, fixture, order=bikeId et return=location.href. Pas de transmission explicite ad dans cette URL de suivi ; cible présente dans chaque copie (preuve antérieure). Même script mais extensionActor divergent selon copie (lot précédent), donc équivalence comportementale non démontrée. Extension-copy : 54–60 destination relative com-pub-spon-requests.html avec lang, role=admin ou fixture, request et ad conditionnels ; 85 lien de notification construit depuis actor.fixture et record.ad ou ad. Aucun paramètre return explicite dans ce constructeur. Les deux cibles revue/com-pub-spon-requests.html et gov-2026-001/revue/com-pub-spon-requests.html ont été lues, blob commun 76da2051546204482db591e4276711cd49ef3845 ; ligne 65 charge extension-store puis extension-copy locaux. PASS statique de présence des destinations et construction des paramètres, réception effective des demandes et contexte retour non encore vérifiés. Aucune occurrence registeredSponsorProfile dans les quatre scripts examinés. [Budget racine](https://github.com/ccam22430/buuurt-recette/blob/audit/fix-qa-2026-12-16/revue/buuurt-commercial-budget.js) ; [budget GOV](https://github.com/ccam22430/buuurt-recette/blob/audit/fix-qa-2026-12-16/gov-2026-001/revue/buuurt-commercial-budget.js).

Prochain lot précis : extraire la liste complète des scripts de la ligne 65 des deux com-pub-spon-requests.html, contrôler le script de réception request/fixture/role/ad/lang dans chaque copie, puis rechercher l’initialisation registeredSponsorProfile dans les scripts GOV d’inscription et de sponsoring. Six chemins lus, trois blobs distincts ; ne pas les compter comme six nouveaux HTML. Aucun test navigateur, VERITAS indépendant, modification applicative, archivage, déploiement ou frais. Audit global ouvert.


## 19 décembre 2026 — réception des demandes d’extension

Branche recette audit/fix-qa-2026-12-16. Ligne 65 du HTML commun 76da2051546204482db591e4276711cd49ef3845 : ordre geography, draft, copy, bike-model, vendor/polygon-clipping-0.15.7.js, buuurt-radius, extension-store, extension-copy, bike-view, requests, shared-header. Lecture intégrale nouvelle des deux com-pub-spon-requests.js sous revue/ et gov-2026-001/revue/, blob commun 07c92efaf2f1414c246e7c785ca0383528534c76 (238 lignes utiles). Lignes 3–13 : réception role=admin, fixture (fallback dolores), request, ad via extensionAd ; acteur via extensionAdmin(sessionStorage) ou extensionActor. 24–26 et 193–200 : filtre propriétaire hors admin, sélection par identifiant, erreur si absent. 40 : lien détail avec langue courante et ad du contexte, pas nécessairement ad du record. 117–123 : retour carte avec langue, fixture du record et ad du record ou contexte ; visibilité conditionnée à autorisation et statut accepté. 182–189 : retour détail vers liste, liste vers adm-geo-003.html ou com-pub-spon-003.html, langue et ad conservés, fixture côté commerçant ; pas de retour personnalisé. 216–236 : modification sous geoReviewLock, révision par nombre d’événements, notification et actualisation storage. 235 : gestion langue déléguée à bikeLanguageChange ; initialisation lang à vérifier dans bike-model. Réserve : lignes 88–90 exigent un profil cartographique mapData.times.profiles[record.fixture], sinon erreur ; compatibilité commerçants inscrits non démontrée. L’identité des scripts ne garantit pas l’équivalence des dépendances divergentes. Contrôle de présence des destinations par lecture ligne 1 : revue/com-pub-spon-003.html 90a00521a62f6df58228e5a47fc31a85d877a85d ; gov-2026-001/revue/com-pub-spon-003.html d1658c4580935bcfb63df2aa6f6094992ec6f6fe ; adm-geo-003.html dans les deux copies 47dc6d948bc1f56ae64f6f019b59cc27c56f19e3. Pas de nouveau contrôle intégral HTML revendiqué. Recherche GitHub registeredSponsorProfile sur branche par défaut sans résultat ; ne prouve rien sur branche auditée. [Script racine](https://github.com/ccam22430/buuurt-recette/blob/audit/fix-qa-2026-12-16/revue/com-pub-spon-requests.js) ; [script GOV](https://github.com/ccam22430/buuurt-recette/blob/audit/fix-qa-2026-12-16/gov-2026-001/revue/com-pub-spon-requests.js).

Prochain lot précis : lire les deux com-pub-spon-bike-model.js pour initialisation lang, puis les scripts GOV merchant-auth-review.js et merchant-email-review.js uniquement si nécessaire pour tracer registeredSponsorProfile (déjà lus pour un autre contrat). Prioriser ensuite les HTML distincts non traités selon inventaire. Aucun test navigateur, VERITAS indépendant, modification applicative, archivage, déploiement ou frais. Audit global ouvert.


## 19 décembre 2026 — initialisation du profil sponsor inscrit et langue

Branche recette audit/fix-qa-2026-12-16. Lecture intégrale des deux com-pub-spon-bike-model.js, blob commun 82379644afcd343b85b66665f3faa1078e997775 (89 lignes) : seuils 5/10 minutes, validation 1–20 et local < standard, configuration et campagnes en stockage, aucune initialisation linguistique ni registeredSponsorProfile. La langue est initialisée dans com-pub-spon-bike-view.js (racine be0bc50055daf60521536efee2dc110096eec804 ; GOV a3f8abdcd2c6fd33cab890f130c3d324849c9ba2), lignes 77–94 dans les deux copies : lang URL si clé bikeText valide, sinon nl ; changement met à jour le paramètre. Versions distinctes conservées, comparaison exhaustive restante. GOV com-pub-spon-003.html (d1658c4580935bcfb63df2aa6f6094992ec6f6fe), ligne 86 charge merchant-activity-catalog, merchant-registration-location, merchant-confirmed-profile, merchant-sponsored-profile avant extension-store. Lecture intégrale des deux nouveaux scripts GOV : merchant-confirmed-profile.js 6e083bace5a0c72027d47a748a7257447946545b, lignes 7–14, sessionStorage buuurt-confirmed-profile[-demo], confirmation conditionnée aux validations basic/about, identifiant UUID conservé ; merchant-sponsored-profile.js 9a870ef995e6d946bac6bfc8a51bf6b659945f75, lignes 3–22, initialise window.registeredSponsorProfile uniquement avec registered=draft/demo et snapshot confirmé, adresse BAG concordante, municipalité 0363, wijk et coordonnées valides ; fixture registered-<id>, centre inversé lon/lat vers lat/lon, partners vide. Les scripts merchant-auth-review.js et merchant-email-review.js (empreintes déjà consignées) ne définissent pas ce global. Anomalie statique de continuité : GOV com-pub-spon-requests.html (76da2051546204482db591e4276711cd49ef3845), ligne 65, ne charge aucun des quatre scripts d'inscription précités ; extension-store ne peut donc pas reconnaître un profil inscrit via ce mécanisme dans ce document autonome, sauf autre initialisation non démontrée. Le lien extension-copy déjà contrôlé ne transmet pas registered. Risque d'identité et de carte non disponible, à tester ; aucun verdict fonctionnel définitif. [Carte GOV](https://github.com/ccam22430/buuurt-recette/blob/audit/fix-qa-2026-12-16/gov-2026-001/revue/com-pub-spon-003.html) ; [profil sponsor](https://github.com/ccam22430/buuurt-recette/blob/audit/fix-qa-2026-12-16/gov-2026-001/revue/merchant-sponsored-profile.js).

Prochain lot précis : comparer revue/com-pub-spon-bike-view.js et gov-2026-001/revue/com-pub-spon-bike-view.js, notamment centre, sélection et rayon ; vérifier l'injection du profil dans GOV com-pub-spon-bike.js, puis reprendre les HTML uniques non traités selon inventaire. Aucun nouveau HTML intégralement qualifié par ce lot. Aucun test navigateur, VERITAS indépendant, modification applicative, archivage, déploiement ou frais. Audit global ouvert.


## 20 décembre 2026 — comparaison statique carte circulaire

Branche recette audit/fix-qa-2026-12-16. Lecture intégrale et comparaison textuelle des scripts revue/com-pub-spon-bike-view.js (be0bc50055daf60521536efee2dc110096eec804, 567 lignes) et gov-2026-001/revue/com-pub-spon-bike-view.js (a3f8abdcd2c6fd33cab890f130c3d324849c9ba2, 545 lignes). Centre, rayon local et recentrage identiques aux lignes 124–144. Divergences : racine 258 limite les contrôles à direct/extended, GOV 258 à tout sauf home ; racine 262 classe spécifique extension ; racine 271–297 priorité aux glyphes compacts visibles et rayon de frappe, GOV 269–285 proximité du centre ; racine 384–394 et 544–549 suspend les mises à jour pendant zoom, GOV 529 simple updateDetail ; GOV 415 transmet la géométrie territory absente racine 430. Risque de différences tactiles et de sélection, sans test navigateur. Lecture GOV com-pub-spon-bike.js (3c6c84f01184730a460618e0bbd07df76250cb8b, 323 lignes) : 220–229 contrôle profil demandé, injecte registered.profile dans bikeData.times.profiles et sélectionne fixture ; 45 bloque demande extension, 156 et 287 bloquent poursuite si registered demandé. Ce constat ne valide pas le parcours inscrit. [Vue racine](https://github.com/ccam22430/buuurt-recette/blob/audit/fix-qa-2026-12-16/revue/com-pub-spon-bike-view.js) ; [vue GOV](https://github.com/ccam22430/buuurt-recette/blob/audit/fix-qa-2026-12-16/gov-2026-001/revue/com-pub-spon-bike-view.js). Conserver les deux versions. Aucun nouveau HTML qualifié par ce lot. Prochain lot : reprendre les HTML des variantes inscription en distinguant les preuves de présence et de contenu ; priorité HTML. Aucun changement applicatif, archivage, déploiement, frais, test navigateur ou VERITAS indépendant.


## 23 décembre 2026 — reprise des variantes inscription 002

Référence recette figée b4fe46626f77a97c7bac6df786f5722c0977150a, arbre récursif non tronqué, 99 HTML / 71 blobs distincts. Lecture intégrale par blob, concordance SHA et taille UTF-8 ; extraction lexicale href/src/poster/action entre guillemets, hors data-attributs, URL externes et fragments seuls. Résolution par chemin de copie dans l'arbre.

- LOT-REC-STATIC 3bcedfb0c7194ce876a74ad074230aadfef5c524 : com-ins-001-v2/revue/com-ins-002.html (26 candidates ; non résolues : com-pub-003.html?, index.html).
  - Cibles présentes : buuurt-theme.css → com-ins-001-v2/revue/buuurt-theme.css (e068ca7b5a3c267300b9a020214ce44c40c9627f) ; merchant-registration-progress.css?v=1 → com-ins-001-v2/revue/merchant-registration-progress.css (ea99f12d789e64aa9ffd7c0ada52b487de5f74a7) ; merchant-activity-catalog.js?v=1 → com-ins-001-v2/revue/merchant-activity-catalog.js (ea623e7be2e76772dba72bd62de22d0c3fde8f94) ; merchant-contact.css?v=1 → com-ins-001-v2/revue/merchant-contact.css (dd656e43c66a603e47c39f176e0e37cb648fb6af) ; vendor/libphonenumber-max-1.13.17.js → com-ins-001-v2/revue/vendor/libphonenumber-max-1.13.17.js (9e391e16ed7a9be8e40e7180ef9963a5e33da6d5) ; merchant-contact.js?v=contact-1 → com-ins-001-v2/revue/merchant-contact.js (abc0609601dac2b94c5c1d174b023589cffaea40) ; merchant-email-review.js?v=contact-1 → com-ins-001-v2/revue/merchant-email-review.js (29a4e699c719552d52972bd545c648fb43d9878e) ; merchant-email-panel.js?v=contact-1 → com-ins-001-v2/revue/merchant-email-panel.js (19f5149df6ea4ab6464d9ba37f90f097b79cab9b) ; merchant-hours.js?v=1 → com-ins-001-v2/revue/merchant-hours.js (6aec4ff22ce81fd82094ea9d874751ce15458080) ; merchant-registration-progress.js?v=10 → com-ins-001-v2/revue/merchant-registration-progress.js (70ae2677d0b8d3485e46df41e40dc19f584b3635) ; merchant-registration-uxi.css → com-ins-001-v2/revue/merchant-registration-uxi.css (05b9c69d7a50d44af84277c2a28fd5bde3c2c112) ; merchant-discovery-places-fixture.js → com-ins-001-v2/revue/merchant-discovery-places-fixture.js (64f779d86ddd4023ec0dedc0e02854478d03852e) ; ../index.html → com-ins-001-v2/index.html (d4f3a17e252097cbd0b4bb10d974c24c2d9bd9d4) ; com-ins-001.html#fr-MER-REG-001 → com-ins-001-v2/revue/com-ins-001.html (c84ae5747f85d720593ac34d67b52f6f1a690058) ; com-ins-003.html#fr-MER-REG-003 → com-ins-001-v2/revue/com-ins-003.html (9d389c709d252d26a4eef31b425aaf5fb85a5265) ; com-ins-001.html#nl-MER-REG-001 → com-ins-001-v2/revue/com-ins-001.html (c84ae5747f85d720593ac34d67b52f6f1a690058) ; com-ins-003.html#nl-MER-REG-003 → com-ins-001-v2/revue/com-ins-003.html (9d389c709d252d26a4eef31b425aaf5fb85a5265) ; com-ins-001.html#en-MER-REG-001 → com-ins-001-v2/revue/com-ins-001.html (c84ae5747f85d720593ac34d67b52f6f1a690058) ; com-ins-003.html#en-MER-REG-003 → com-ins-001-v2/revue/com-ins-003.html (9d389c709d252d26a4eef31b425aaf5fb85a5265) ; merchant-media.js?v=3 → com-ins-001-v2/revue/merchant-media.js (5914c83011205f001b64e263922947aed2713c52) ; merchant-profile-visuals.js?v=1 → com-ins-001-v2/revue/merchant-profile-visuals.js (c32f8661a3e25de8395c9307eebfb7b206d45aff) ; com-ins-004.html# → com-ins-001-v2/revue/com-ins-004.html (b9a135cc6ca5a2c48dc87bc7f763ef6d4a24c6f2) ; buuurt-theme.js → com-ins-001-v2/revue/buuurt-theme.js (ad0efc4468788cf8866c3f74313bea94758bfd3e) ; buuurt-shared-header.js → com-ins-001-v2/revue/buuurt-shared-header.js (15665375d57378f8e272ad79bcaaf1d03ad97511)
p0-inscription/revue/com-ins-002.html (26 candidates ; non résolues : com-pub-003.html?, index.html).
  - Cibles présentes : buuurt-theme.css → p0-inscription/revue/buuurt-theme.css (e068ca7b5a3c267300b9a020214ce44c40c9627f) ; merchant-registration-progress.css?v=1 → p0-inscription/revue/merchant-registration-progress.css (ea99f12d789e64aa9ffd7c0ada52b487de5f74a7) ; merchant-activity-catalog.js?v=1 → p0-inscription/revue/merchant-activity-catalog.js (ea623e7be2e76772dba72bd62de22d0c3fde8f94) ; merchant-contact.css?v=1 → p0-inscription/revue/merchant-contact.css (dd656e43c66a603e47c39f176e0e37cb648fb6af) ; vendor/libphonenumber-max-1.13.17.js → p0-inscription/revue/vendor/libphonenumber-max-1.13.17.js (9e391e16ed7a9be8e40e7180ef9963a5e33da6d5) ; merchant-contact.js?v=contact-1 → p0-inscription/revue/merchant-contact.js (abc0609601dac2b94c5c1d174b023589cffaea40) ; merchant-email-review.js?v=contact-1 → p0-inscription/revue/merchant-email-review.js (29a4e699c719552d52972bd545c648fb43d9878e) ; merchant-email-panel.js?v=contact-1 → p0-inscription/revue/merchant-email-panel.js (6349b33654b8aada92330a353c241eed2c98f3f1) ; merchant-hours.js?v=1 → p0-inscription/revue/merchant-hours.js (6aec4ff22ce81fd82094ea9d874751ce15458080) ; merchant-registration-progress.js?v=10 → p0-inscription/revue/merchant-registration-progress.js (b8dd82101124545ea1ff8b803c01f6d9edf9b049) ; merchant-registration-uxi.css → p0-inscription/revue/merchant-registration-uxi.css (05b9c69d7a50d44af84277c2a28fd5bde3c2c112) ; merchant-discovery-places-fixture.js → p0-inscription/revue/merchant-discovery-places-fixture.js (44aa2ad3c7425bc5af96ac8f48cc4657ff2cb9f9) ; ../index.html → p0-inscription/index.html (d4f3a17e252097cbd0b4bb10d974c24c2d9bd9d4) ; com-ins-001.html#fr-MER-REG-001 → p0-inscription/revue/com-ins-001.html (c84ae5747f85d720593ac34d67b52f6f1a690058) ; com-ins-003.html#fr-MER-REG-003 → p0-inscription/revue/com-ins-003.html (0f2e09f3690f0d79d2c1cd772d1178f0665a8d2e) ; com-ins-001.html#nl-MER-REG-001 → p0-inscription/revue/com-ins-001.html (c84ae5747f85d720593ac34d67b52f6f1a690058) ; com-ins-003.html#nl-MER-REG-003 → p0-inscription/revue/com-ins-003.html (0f2e09f3690f0d79d2c1cd772d1178f0665a8d2e) ; com-ins-001.html#en-MER-REG-001 → p0-inscription/revue/com-ins-001.html (c84ae5747f85d720593ac34d67b52f6f1a690058) ; com-ins-003.html#en-MER-REG-003 → p0-inscription/revue/com-ins-003.html (0f2e09f3690f0d79d2c1cd772d1178f0665a8d2e) ; merchant-media.js?v=3 → p0-inscription/revue/merchant-media.js (5914c83011205f001b64e263922947aed2713c52) ; merchant-profile-visuals.js?v=1 → p0-inscription/revue/merchant-profile-visuals.js (df199dfe5cc855a62b6eb245ab912709bc4f68e0) ; com-ins-004.html# → p0-inscription/revue/com-ins-004.html (b9a135cc6ca5a2c48dc87bc7f763ef6d4a24c6f2) ; buuurt-theme.js → p0-inscription/revue/buuurt-theme.js (ad0efc4468788cf8866c3f74313bea94758bfd3e) ; buuurt-shared-header.js → p0-inscription/revue/buuurt-shared-header.js (15665375d57378f8e272ad79bcaaf1d03ad97511) (1045806 octets).

- LOT-REC-STATIC a191e4bc777817ca3a340d2e936cd77b972f37d4 : google-qual-003/revue/com-ins-002.html (25 candidates ; non résolues : com-pub-003.html?, index.html).
  - Cibles présentes : buuurt-theme.css → google-qual-003/revue/buuurt-theme.css (e068ca7b5a3c267300b9a020214ce44c40c9627f) ; merchant-registration-progress.css?v=1 → google-qual-003/revue/merchant-registration-progress.css (ea99f12d789e64aa9ffd7c0ada52b487de5f74a7) ; merchant-activity-catalog.js?v=1 → google-qual-003/revue/merchant-activity-catalog.js (ea623e7be2e76772dba72bd62de22d0c3fde8f94) ; merchant-contact.css?v=1 → google-qual-003/revue/merchant-contact.css (dd656e43c66a603e47c39f176e0e37cb648fb6af) ; vendor/libphonenumber-max-1.13.17.js → google-qual-003/revue/vendor/libphonenumber-max-1.13.17.js (9e391e16ed7a9be8e40e7180ef9963a5e33da6d5) ; merchant-contact.js?v=contact-1 → google-qual-003/revue/merchant-contact.js (abc0609601dac2b94c5c1d174b023589cffaea40) ; merchant-email-review.js?v=contact-1 → google-qual-003/revue/merchant-email-review.js (29a4e699c719552d52972bd545c648fb43d9878e) ; merchant-email-panel.js?v=contact-1 → google-qual-003/revue/merchant-email-panel.js (19f5149df6ea4ab6464d9ba37f90f097b79cab9b) ; merchant-hours.js?v=1 → google-qual-003/revue/merchant-hours.js (6aec4ff22ce81fd82094ea9d874751ce15458080) ; merchant-registration-progress.js?v=10 → google-qual-003/revue/merchant-registration-progress.js (70ae2677d0b8d3485e46df41e40dc19f584b3635) ; merchant-discovery-places-fixture.js → google-qual-003/revue/merchant-discovery-places-fixture.js (fdd67645f795904130f827f25411c71e53afa977) ; ../index.html → google-qual-003/index.html (d4f3a17e252097cbd0b4bb10d974c24c2d9bd9d4) ; com-ins-001.html#fr-MER-REG-001 → google-qual-003/revue/com-ins-001.html (9e990f9e369df6c6f014238011de2dcd1ecf0a0d) ; com-ins-003.html#fr-MER-REG-003 → google-qual-003/revue/com-ins-003.html (d6f15ecc3c9ae9a95b64ebf0041250b0c2f5465f) ; com-ins-001.html#nl-MER-REG-001 → google-qual-003/revue/com-ins-001.html (9e990f9e369df6c6f014238011de2dcd1ecf0a0d) ; com-ins-003.html#nl-MER-REG-003 → google-qual-003/revue/com-ins-003.html (d6f15ecc3c9ae9a95b64ebf0041250b0c2f5465f) ; com-ins-001.html#en-MER-REG-001 → google-qual-003/revue/com-ins-001.html (9e990f9e369df6c6f014238011de2dcd1ecf0a0d) ; com-ins-003.html#en-MER-REG-003 → google-qual-003/revue/com-ins-003.html (d6f15ecc3c9ae9a95b64ebf0041250b0c2f5465f) ; merchant-media.js?v=3 → google-qual-003/revue/merchant-media.js (5914c83011205f001b64e263922947aed2713c52) ; merchant-profile-visuals.js?v=1 → google-qual-003/revue/merchant-profile-visuals.js (c32f8661a3e25de8395c9307eebfb7b206d45aff) ; com-ins-004.html# → google-qual-003/revue/com-ins-004.html (131358bc9d60230632bfbc5fb03087ca64b94297) ; buuurt-theme.js → google-qual-003/revue/buuurt-theme.js (ad0efc4468788cf8866c3f74313bea94758bfd3e) ; buuurt-shared-header.js → google-qual-003/revue/buuurt-shared-header.js (15665375d57378f8e272ad79bcaaf1d03ad97511) (1045688 octets).

Couverture cumulée 56/71 blobs au stade présence. Limites : fragments, références calculées, dépendances transitives et comportement non validés ; candidats lexicaux potentiellement issus de chaînes JS. Prochain lot précis : gov-2026-001/revue/com-ins-002.html (8ddb5c6cb2353c88ecefabb4b8a20977bc2201b3) ; registration-ux-003/revue/com-ins-002.html (e3fa5598cff87b44be10215a18af4c2c1df67265). Aucun changement applicatif, archivage, déploiement, frais ni VERITAS indépendant.


## 24 décembre 2026 — variantes inscription 002, suite

Arbre recette figé b4fe46626f77a97c7bac6df786f5722c0977150a non tronqué. Lecture intégrale par SHA de blob et taille UTF-8 concordante, résolution lexicale href/src/poster/action par copie. Lecture par chemin sur branche corrective non concordante avec le SHA figé : ne pas confondre les versions.

- LOT-REC-STATIC 8ddb5c6cb2353c88ecefabb4b8a20977bc2201b3 (1045131 octets)
  - gov-2026-001/revue/com-ins-002.html : 23 candidats ; présents : buuurt-theme.css → gov-2026-001/revue/buuurt-theme.css (e068ca7b5a3c267300b9a020214ce44c40c9627f) ; merchant-registration-progress.css?v=1 → gov-2026-001/revue/merchant-registration-progress.css (ea99f12d789e64aa9ffd7c0ada52b487de5f74a7) ; merchant-activity-catalog.js?v=1 → gov-2026-001/revue/merchant-activity-catalog.js (ea623e7be2e76772dba72bd62de22d0c3fde8f94) ; merchant-contact.css?v=1 → gov-2026-001/revue/merchant-contact.css (dd656e43c66a603e47c39f176e0e37cb648fb6af) ; vendor/libphonenumber-max-1.13.17.js → gov-2026-001/revue/vendor/libphonenumber-max-1.13.17.js (9e391e16ed7a9be8e40e7180ef9963a5e33da6d5) ; merchant-contact.js?v=contact-1 → gov-2026-001/revue/merchant-contact.js (abc0609601dac2b94c5c1d174b023589cffaea40) ; merchant-email-review.js?v=contact-1 → gov-2026-001/revue/merchant-email-review.js (29a4e699c719552d52972bd545c648fb43d9878e) ; merchant-email-panel.js?v=contact-1 → gov-2026-001/revue/merchant-email-panel.js (19f5149df6ea4ab6464d9ba37f90f097b79cab9b) ; merchant-hours.js?v=1 → gov-2026-001/revue/merchant-hours.js (d3ccd6e80488128dfda137f0c00f3ced7adcdaec) ; merchant-registration-progress.js?v=10 → gov-2026-001/revue/merchant-registration-progress.js (70ae2677d0b8d3485e46df41e40dc19f584b3635) ; index.html → gov-2026-001/revue/index.html (2c51436684d863ffa64bb6a7cbf1d6ebf59be384) ; com-ins-001.html#fr-MER-REG-001 → gov-2026-001/revue/com-ins-001.html (969a5c2906432160c415ee0f4dc65b517e34e75e) ; com-ins-003.html#fr-MER-REG-003 → gov-2026-001/revue/com-ins-003.html (a9bd19abf8f009fab90851e471521323bda23f93) ; com-ins-001.html#nl-MER-REG-001 → gov-2026-001/revue/com-ins-001.html (969a5c2906432160c415ee0f4dc65b517e34e75e) ; com-ins-003.html#nl-MER-REG-003 → gov-2026-001/revue/com-ins-003.html (a9bd19abf8f009fab90851e471521323bda23f93) ; com-ins-001.html#en-MER-REG-001 → gov-2026-001/revue/com-ins-001.html (969a5c2906432160c415ee0f4dc65b517e34e75e) ; com-ins-003.html#en-MER-REG-003 → gov-2026-001/revue/com-ins-003.html (a9bd19abf8f009fab90851e471521323bda23f93) ; merchant-media.js?v=3 → gov-2026-001/revue/merchant-media.js (5914c83011205f001b64e263922947aed2713c52) ; merchant-profile-visuals.js?v=1 → gov-2026-001/revue/merchant-profile-visuals.js (c32f8661a3e25de8395c9307eebfb7b206d45aff) ; com-pub-003.html? → gov-2026-001/revue/com-pub-003.html (adc3d4db6937f5d75bde7707144cbd28ae0eae6f) ; com-ins-004.html# → gov-2026-001/revue/com-ins-004.html (5cc8f58516b09bc1b8fa3d3380c6d81673fbf97d) ; buuurt-theme.js → gov-2026-001/revue/buuurt-theme.js (ad0efc4468788cf8866c3f74313bea94758bfd3e) ; buuurt-shared-header.js → gov-2026-001/revue/buuurt-shared-header.js (15665375d57378f8e272ad79bcaaf1d03ad97511) ; non résolus : aucun.
- LOT-REC-STATIC e3fa5598cff87b44be10215a18af4c2c1df67265 (1045834 octets)
  - registration-ux-003/revue/com-ins-002.html : 26 candidats ; présents : buuurt-theme.css → registration-ux-003/revue/buuurt-theme.css (e068ca7b5a3c267300b9a020214ce44c40c9627f) ; merchant-registration-progress.css?v=1 → registration-ux-003/revue/merchant-registration-progress.css (ea99f12d789e64aa9ffd7c0ada52b487de5f74a7) ; merchant-activity-catalog.js?v=1 → registration-ux-003/revue/merchant-activity-catalog.js (4b76a785be95db79255e5dc9d5c924719b97224d) ; merchant-contact.css?v=1 → registration-ux-003/revue/merchant-contact.css (dd656e43c66a603e47c39f176e0e37cb648fb6af) ; vendor/libphonenumber-max-1.13.17.js → registration-ux-003/revue/vendor/libphonenumber-max-1.13.17.js (9e391e16ed7a9be8e40e7180ef9963a5e33da6d5) ; merchant-contact.js?v=contact-1 → registration-ux-003/revue/merchant-contact.js (abc0609601dac2b94c5c1d174b023589cffaea40) ; merchant-email-review.js?v=contact-1 → registration-ux-003/revue/merchant-email-review.js (29a4e699c719552d52972bd545c648fb43d9878e) ; merchant-email-panel.js?v=contact-1 → registration-ux-003/revue/merchant-email-panel.js (6349b33654b8aada92330a353c241eed2c98f3f1) ; merchant-hours.js?v=1 → registration-ux-003/revue/merchant-hours.js (6aec4ff22ce81fd82094ea9d874751ce15458080) ; merchant-registration-progress.js?v=10 → registration-ux-003/revue/merchant-registration-progress.js (b8dd82101124545ea1ff8b803c01f6d9edf9b049) ; merchant-registration-uxi.css → registration-ux-003/revue/merchant-registration-uxi.css (05b9c69d7a50d44af84277c2a28fd5bde3c2c112) ; merchant-discovery-places-fixture.js → registration-ux-003/revue/merchant-discovery-places-fixture.js (7451e7f79b6a8aa5f7c0ee1e2964289753693893) ; ../index.html → registration-ux-003/index.html (d4f3a17e252097cbd0b4bb10d974c24c2d9bd9d4) ; com-ins-001.html#fr-MER-REG-001 → registration-ux-003/revue/com-ins-001.html (1bffb01ed0f075398db584e3c946ebe90199c065) ; com-ins-003.html#fr-MER-REG-003 → registration-ux-003/revue/com-ins-003.html (bdd8e89aa018e79df2c27922ee13ed8f1dd372c6) ; com-ins-001.html#nl-MER-REG-001 → registration-ux-003/revue/com-ins-001.html (1bffb01ed0f075398db584e3c946ebe90199c065) ; com-ins-003.html#nl-MER-REG-003 → registration-ux-003/revue/com-ins-003.html (bdd8e89aa018e79df2c27922ee13ed8f1dd372c6) ; com-ins-001.html#en-MER-REG-001 → registration-ux-003/revue/com-ins-001.html (1bffb01ed0f075398db584e3c946ebe90199c065) ; com-ins-003.html#en-MER-REG-003 → registration-ux-003/revue/com-ins-003.html (bdd8e89aa018e79df2c27922ee13ed8f1dd372c6) ; merchant-media.js?v=3 → registration-ux-003/revue/merchant-media.js (5914c83011205f001b64e263922947aed2713c52) ; merchant-profile-visuals.js?v=1 → registration-ux-003/revue/merchant-profile-visuals.js (d3aa3d0e8fdae2b84e3dd9069deb291d22052563) ; com-ins-004.html# → registration-ux-003/revue/com-ins-004.html (472a7497f7b21a847b4071260816f763077e987c) ; buuurt-theme.js → registration-ux-003/revue/buuurt-theme.js (ad0efc4468788cf8866c3f74313bea94758bfd3e) ; buuurt-shared-header.js → registration-ux-003/revue/buuurt-shared-header.js (15665375d57378f8e272ad79bcaaf1d03ad97511) ; non résolus : com-pub-003.html? → registration-ux-003/revue/com-pub-003.html ; index.html → registration-ux-003/revue/index.html.

Couverture historique de présence : 58/71 selon la convention du lot précédent. Limites : références lexicales potentiellement dans JS, fragments, chemins dynamiques, transitivité et comportement non validés. Prochain lot : sélectionner les variantes inscription 003 non encore contrôlées parmi com-ins-001-v2/revue/com-ins-003.html (9d389c709d252d26a4eef31b425aaf5fb85a5265) ; google-qual-003/revue/com-ins-003.html (d6f15ecc3c9ae9a95b64ebf0041250b0c2f5465f) ; gov-2026-001/revue/com-ins-003.html (a9bd19abf8f009fab90851e471521323bda23f93) ; p0-inscription/revue/com-ins-003.html (0f2e09f3690f0d79d2c1cd772d1178f0665a8d2e) ; registration-ux-003/revue/com-ins-003.html (bdd8e89aa018e79df2c27922ee13ed8f1dd372c6) ; revue/com-ins-003.html (48521edfff9d1b61ddf3cad3c75c2b875e491944) ; uxi-ins-001/revue/com-ins-003.html (ebc196a096036e3b6c2ae14386090d27337a43fc). Aucun changement applicatif, archivage, déploiement, frais ni VERITAS indépendant.


## 25 décembre 2026 — variantes inscription 003

Arbre figé b4fe46626f77a97c7bac6df786f5722c0977150a, non tronqué. Lecture par blob, taille UTF-8 concordante, références lexicales entre guillemets, résolution par copie. 
- LOT-REC-STATIC 48521edfff9d1b61ddf3cad3c75c2b875e491944 (294566 octets)
  - revue/com-ins-003.html : 6 candidats.
    - buuurt-theme.css → revue/buuurt-theme.css : e068ca7b5a3c267300b9a020214ce44c40c9627f
    - com-ins-002.html#nl-MER-REG-002 → revue/com-ins-002.html : b893e7b21012a441e98b99ef98b706a06e0f13ea
    - com-ins-002.html#en-MER-REG-002 → revue/com-ins-002.html : b893e7b21012a441e98b99ef98b706a06e0f13ea
    - com-ins-002.html#fr-MER-REG-002 → revue/com-ins-002.html : b893e7b21012a441e98b99ef98b706a06e0f13ea
    - com-ins-004.html# → revue/com-ins-004.html : 4879ba729032bb5ebd59cfce97026e9e89658484
    - buuurt-theme.js → revue/buuurt-theme.js : ad0efc4468788cf8866c3f74313bea94758bfd3e

Nouveaux blobs contrôlés : 1. Couverture historique de présence : 59/71 sous réserve de réconciliation du décompte historique. Limites : fragments, références dynamiques, transitivité, comportement et VERITAS non vérifiés. Prochain lot : . Aucun changement applicatif, archivage, déploiement ni frais.


## 25 décembre 2026 — contrôle lexical inscription, suite

Arbre figé b4fe46626f77a97c7bac6df786f5722c0977150a, non tronqué. Sélection par absence de marqueur LOT-REC-STATIC ; 59 marqueurs distincts concordent avec les 71 blobs inventoriés. Contrôle de présence uniquement.

- LOT-REC-STATIC 15f0f5244e9837c10369d07244a1b8d1054e6267 (304549 octets, lecture par SHA et taille concordante)
  - revue/com-ins-001.html : 6 candidats.
    - buuurt-theme.css → revue/buuurt-theme.css : e068ca7b5a3c267300b9a020214ce44c40c9627f
    - com-001.html#nl-MER-001 → revue/com-001.html : 38421017d378e633405fe7d6a572c1a877add36a
    - com-001.html#en-MER-001 → revue/com-001.html : 38421017d378e633405fe7d6a572c1a877add36a
    - com-001.html#fr-MER-001 → revue/com-001.html : 38421017d378e633405fe7d6a572c1a877add36a
    - buuurt-theme.js → revue/buuurt-theme.js : ad0efc4468788cf8866c3f74313bea94758bfd3e
    - buuurt-shared-header.js → revue/buuurt-shared-header.js : dc5bc38752a9f4e7d740e794e081b15b2fc8d5ba

- LOT-REC-STATIC b893e7b21012a441e98b99ef98b706a06e0f13ea (1044021 octets, lecture par SHA et taille concordante)
  - revue/com-ins-002.html : 12 candidats.
    - buuurt-theme.css → revue/buuurt-theme.css : e068ca7b5a3c267300b9a020214ce44c40c9627f
    - index.html → revue/index.html : 029c2a9430b1bf83179b603d5d66eafd288df540
    - com-ins-001.html#fr-MER-REG-001 → revue/com-ins-001.html : 15f0f5244e9837c10369d07244a1b8d1054e6267
    - com-ins-003.html#fr-MER-REG-003 → revue/com-ins-003.html : 48521edfff9d1b61ddf3cad3c75c2b875e491944
    - com-ins-001.html#nl-MER-REG-001 → revue/com-ins-001.html : 15f0f5244e9837c10369d07244a1b8d1054e6267
    - com-ins-003.html#nl-MER-REG-003 → revue/com-ins-003.html : 48521edfff9d1b61ddf3cad3c75c2b875e491944
    - com-ins-001.html#en-MER-REG-001 → revue/com-ins-001.html : 15f0f5244e9837c10369d07244a1b8d1054e6267
    - com-ins-003.html#en-MER-REG-003 → revue/com-ins-003.html : 48521edfff9d1b61ddf3cad3c75c2b875e491944
    - merchant-media.js → revue/merchant-media.js : 99e7f92754d0a28fa0c33a8506bc6630280d81eb
    - com-ins-004.html# → revue/com-ins-004.html : 4879ba729032bb5ebd59cfce97026e9e89658484
    - buuurt-theme.js → revue/buuurt-theme.js : ad0efc4468788cf8866c3f74313bea94758bfd3e
    - buuurt-shared-header.js → revue/buuurt-shared-header.js : dc5bc38752a9f4e7d740e794e081b15b2fc8d5ba

Couverture marqueurs distincts : 61/71. Limites : extraction lexicale, fragments, références dynamiques, transitivité et comportement non validés ; VERITAS indépendant absent. Prochain lot précis : 589d2d58aaae601d10e964af2701fbcb777839a8 (BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html, gov-2026-001/BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html) ; dc42f1e1233e9111bd3850a0a466e32eeb8c10b2 (gov-2026-001/revue/com-pub-002.html). Aucun changement applicatif, archivage, déploiement ni frais.


## 25 décembre 2026 — contrôle lexical bibliothèque et publication

Arbre figé b4fe46626f77a97c7bac6df786f5722c0977150a non tronqué ; résolution des références littérales par chemin de copie. 

- LOT-REC-STATIC 589d2d58aaae601d10e964af2701fbcb777839a8 (493841 octets, taille concordante)
  - BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html : 5 références littérales hors data.
    - revue/buuurt-theme.css → revue/buuurt-theme.css : e068ca7b5a3c267300b9a020214ce44c40c9627f
    - BUUURT_EMBEDDED_LOGO → BUUURT_EMBEDDED_LOGO : NON RÉSOLU
    - revue/hab-vit-001.html?lang= → revue/hab-vit-001.html : c17c500e96de8f915295fecce2b2692379b87202
    - revue/buuurt-theme.js?v=3d7670b → revue/buuurt-theme.js : ad0efc4468788cf8866c3f74313bea94758bfd3e
  - gov-2026-001/BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html : 5 références littérales hors data.
    - revue/buuurt-theme.css → gov-2026-001/revue/buuurt-theme.css : e068ca7b5a3c267300b9a020214ce44c40c9627f
    - BUUURT_EMBEDDED_LOGO → gov-2026-001/BUUURT_EMBEDDED_LOGO : NON RÉSOLU
    - revue/hab-vit-001.html?lang= → gov-2026-001/revue/hab-vit-001.html : c17c500e96de8f915295fecce2b2692379b87202
    - revue/buuurt-theme.js?v=3d7670b → gov-2026-001/revue/buuurt-theme.js : ad0efc4468788cf8866c3f74313bea94758bfd3e


- LOT-REC-STATIC dc42f1e1233e9111bd3850a0a466e32eeb8c10b2 (803728 octets, taille concordante)
  - gov-2026-001/revue/com-pub-002.html : 21 références littérales hors data.
    - buuurt-theme.css → gov-2026-001/revue/buuurt-theme.css : e068ca7b5a3c267300b9a020214ce44c40c9627f
    - merchant-contact.css?v=1 → gov-2026-001/revue/merchant-contact.css : dd656e43c66a603e47c39f176e0e37cb648fb6af
    - merchant-contact.js?v=contact-1 → gov-2026-001/revue/merchant-contact.js : abc0609601dac2b94c5c1d174b023589cffaea40
    - merchant-email-review.js?v=contact-1 → gov-2026-001/revue/merchant-email-review.js : 29a4e699c719552d52972bd545c648fb43d9878e
    - merchant-email-panel.js?v=contact-1 → gov-2026-001/revue/merchant-email-panel.js : 19f5149df6ea4ab6464d9ba37f90f097b79cab9b
    - com-pub-001.html#fr-MER-PUB-001 → gov-2026-001/revue/com-pub-001.html : 6af0f037f39c8dff7381eadd8c6c41f43424df95
    - ../BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html?lang=fr#MER-003 → gov-2026-001/BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html : 589d2d58aaae601d10e964af2701fbcb777839a8
    - hab-vit-001.html?lang=fr&amp;exemple=publication-gratuite#publication-gratuite → gov-2026-001/revue/hab-vit-001.html : c17c500e96de8f915295fecce2b2692379b87202
    - com-pub-001.html#nl-MER-PUB-001 → gov-2026-001/revue/com-pub-001.html : 6af0f037f39c8dff7381eadd8c6c41f43424df95
    - ../BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html?lang=nl#MER-003 → gov-2026-001/BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html : 589d2d58aaae601d10e964af2701fbcb777839a8
    - hab-vit-001.html?lang=nl&amp;exemple=publication-gratuite#publication-gratuite → gov-2026-001/revue/hab-vit-001.html : c17c500e96de8f915295fecce2b2692379b87202
    - com-pub-001.html#en-MER-PUB-001 → gov-2026-001/revue/com-pub-001.html : 6af0f037f39c8dff7381eadd8c6c41f43424df95
    - ../BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html?lang=en#MER-003 → gov-2026-001/BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html : 589d2d58aaae601d10e964af2701fbcb777839a8
    - hab-vit-001.html?lang=en&amp;exemple=publication-gratuite#publication-gratuite → gov-2026-001/revue/hab-vit-001.html : c17c500e96de8f915295fecce2b2692379b87202
    - buuurt-theme.js → gov-2026-001/revue/buuurt-theme.js : ad0efc4468788cf8866c3f74313bea94758bfd3e
    - buuurt-review-tools.js → gov-2026-001/revue/buuurt-review-tools.js : f729d45bf8ca185687510b537e29cbb3c03f9b09
    - buuurt-shared-header.js → gov-2026-001/revue/buuurt-shared-header.js : 15665375d57378f8e272ad79bcaaf1d03ad97511

Couverture marqueurs distincts : 63/71. Limites : extraction lexicale (pas un parseur HTML), fragments, data URI, références calculées, transitivité, rendu et VERITAS non vérifiés. Prochain lot : adc3d4db6937f5d75bde7707144cbd28ae0eae6f (gov-2026-001/revue/com-pub-003.html) ; 9837ffee3f819589b6b71a248b1f552592ef6b7d (gov-2026-001/revue/com-pub-apercu-001.html). Aucun changement applicatif, archivage, déploiement ni frais.


## 25 décembre 2026 — contrôle lexical publication, suite

Arbre figé b4fe46626f77a97c7bac6df786f5722c0977150a ; troncature false.

- LOT-REC-STATIC adc3d4db6937f5d75bde7707144cbd28ae0eae6f (316677 octets, taille concordante)
  - gov-2026-001/revue/com-pub-003.html : 16 références lexicales hors data.
    - buuurt-theme.css → gov-2026-001/revue/buuurt-theme.css : e068ca7b5a3c267300b9a020214ce44c40c9627f
    - #nl-MER-PUB-003 : externe ou fragment, non testé.
    - #en-MER-PUB-003 : externe ou fragment, non testé.
    - #fr-MER-PUB-003 : externe ou fragment, non testé.
    - com-pub-001.html#fr-MER-PUB-001 → gov-2026-001/revue/com-pub-001.html : 6af0f037f39c8dff7381eadd8c6c41f43424df95
    - mer-pub-003-shop.jpg → gov-2026-001/revue/mer-pub-003-shop.jpg : 34c83e6267188c987c414b29da9fa952f5aa119c
    - com-pub-001.html#nl-MER-PUB-001 → gov-2026-001/revue/com-pub-001.html : 6af0f037f39c8dff7381eadd8c6c41f43424df95
    - com-pub-001.html#en-MER-PUB-001 → gov-2026-001/revue/com-pub-001.html : 6af0f037f39c8dff7381eadd8c6c41f43424df95
    - merchant-activity-catalog.js?v=1 → gov-2026-001/revue/merchant-activity-catalog.js : ea623e7be2e76772dba72bd62de22d0c3fde8f94
    - merchant-media.js?v=3 → gov-2026-001/revue/merchant-media.js : 5914c83011205f001b64e263922947aed2713c52
    - merchant-profile-visuals.js?v=1 → gov-2026-001/revue/merchant-profile-visuals.js : c32f8661a3e25de8395c9307eebfb7b206d45aff
    - creer-offre-preview.html?v=universal-3&resume=1&lang= → gov-2026-001/revue/creer-offre-preview.html : b288985cd79cb6f76f056b93341a5913d96e0fa0
    - com-pub-apercu-001.html?v=universal-3&from=photo → gov-2026-001/revue/com-pub-apercu-001.html : 9837ffee3f819589b6b71a248b1f552592ef6b7d
    - buuurt-theme.js → gov-2026-001/revue/buuurt-theme.js : ad0efc4468788cf8866c3f74313bea94758bfd3e
    - buuurt-review-tools.js → gov-2026-001/revue/buuurt-review-tools.js : f729d45bf8ca185687510b537e29cbb3c03f9b09
    - buuurt-shared-header.js → gov-2026-001/revue/buuurt-shared-header.js : 15665375d57378f8e272ad79bcaaf1d03ad97511

- LOT-REC-STATIC 9837ffee3f819589b6b71a248b1f552592ef6b7d (388727 octets, taille concordante)
  - gov-2026-001/revue/com-pub-apercu-001.html : 15 références lexicales hors data.
    - buuurt-theme.css → gov-2026-001/revue/buuurt-theme.css : e068ca7b5a3c267300b9a020214ce44c40c9627f
    - #nl-MER-PUB-PRV-001 : externe ou fragment, non testé.
    - #en-MER-PUB-PRV-001 : externe ou fragment, non testé.
    - #fr-COM-PUB-APE-001 : externe ou fragment, non testé.
    - index.html → gov-2026-001/revue/index.html : 2c51436684d863ffa64bb6a7cbf1d6ebf59be384
    - com-pub-003.html?v=universal-3&amp;from=offer#fr-MER-PUB-003 → gov-2026-001/revue/com-pub-003.html : adc3d4db6937f5d75bde7707144cbd28ae0eae6f
    - mer-pub-003-shop.jpg → gov-2026-001/revue/mer-pub-003-shop.jpg : 34c83e6267188c987c414b29da9fa952f5aa119c
    - com-pub-002.html?from=photo#fr-MER-PUB-002 → gov-2026-001/revue/com-pub-002.html : dc42f1e1233e9111bd3850a0a466e32eeb8c10b2
    - com-pub-003.html?v=universal-3&amp;from=offer#nl-MER-PUB-003 → gov-2026-001/revue/com-pub-003.html : adc3d4db6937f5d75bde7707144cbd28ae0eae6f
    - com-pub-002.html?from=photo#nl-MER-PUB-002 → gov-2026-001/revue/com-pub-002.html : dc42f1e1233e9111bd3850a0a466e32eeb8c10b2
    - com-pub-003.html?v=universal-3&amp;from=offer#en-MER-PUB-003 → gov-2026-001/revue/com-pub-003.html : adc3d4db6937f5d75bde7707144cbd28ae0eae6f
    - com-pub-002.html?from=photo#en-MER-PUB-002 → gov-2026-001/revue/com-pub-002.html : dc42f1e1233e9111bd3850a0a466e32eeb8c10b2
    - com-pub-003.html?v=universal-3&from=offer# → gov-2026-001/revue/com-pub-003.html : adc3d4db6937f5d75bde7707144cbd28ae0eae6f
    - buuurt-theme.js → gov-2026-001/revue/buuurt-theme.js : ad0efc4468788cf8866c3f74313bea94758bfd3e
    - buuurt-shared-header.js → gov-2026-001/revue/buuurt-shared-header.js : 15665375d57378f8e272ad79bcaaf1d03ad97511

Couverture marqueurs distincts : 65/71. Limites : extraction lexicale, fragments, références dynamiques, transitivité, comportement et VERITAS non vérifiés. Prochain lot : eaa621942885d23457aa126d18f523273a3d4425 (gov-2026-001/revue/hab-vit-001-v3.html, revue/hab-vit-001-v3.html) ; c17c500e96de8f915295fecce2b2692379b87202 (gov-2026-001/revue/hab-vit-001.html, revue/hab-vit-001.html). Aucun changement applicatif, archivage, déploiement ni frais.


## 26 décembre 2026 — contrôle lexical recette, suite

Arbre figé b4fe46626f77a97c7bac6df786f5722c0977150a non tronqué. Résolution lexicale par copie, sans exécution.

- LOT-REC-STATIC eaa621942885d23457aa126d18f523273a3d4425 (561234 octets, taille concordante)
  - gov-2026-001/revue/hab-vit-001-v3.html : 11 candidats distincts.
    - buuurt-theme.css → gov-2026-001/revue/buuurt-theme.css : e068ca7b5a3c267300b9a020214ce44c40c9627f
    - #favoris : externe ou fragment, non testé.
    - buuurt-demo-account.js → gov-2026-001/revue/buuurt-demo-account.js : 680c8f3045072edae14673cb2aa3bd434b4db812
    - hab-suivi-002.html?suivre= → gov-2026-001/revue/hab-suivi-002.html : 9d8a55d481f26f773950910623720776f342b7d4
    - #commerce- : externe ou fragment, non testé.
    - #fiche- : externe ou fragment, non testé.
    - # : externe ou fragment, non testé.
    - #annonce- : externe ou fragment, non testé.
    - buuurt-theme.js → gov-2026-001/revue/buuurt-theme.js : ad0efc4468788cf8866c3f74313bea94758bfd3e
    - buuurt-review-tools.js → gov-2026-001/revue/buuurt-review-tools.js : f729d45bf8ca185687510b537e29cbb3c03f9b09
    - buuurt-shared-header.js → gov-2026-001/revue/buuurt-shared-header.js : 15665375d57378f8e272ad79bcaaf1d03ad97511
  - revue/hab-vit-001-v3.html : 11 candidats distincts.
    - buuurt-theme.css → revue/buuurt-theme.css : e068ca7b5a3c267300b9a020214ce44c40c9627f
    - #favoris : externe ou fragment, non testé.
    - buuurt-demo-account.js → revue/buuurt-demo-account.js : 680c8f3045072edae14673cb2aa3bd434b4db812
    - hab-suivi-002.html?suivre= → revue/hab-suivi-002.html : 9d8a55d481f26f773950910623720776f342b7d4
    - #commerce- : externe ou fragment, non testé.
    - #fiche- : externe ou fragment, non testé.
    - # : externe ou fragment, non testé.
    - #annonce- : externe ou fragment, non testé.
    - buuurt-theme.js → revue/buuurt-theme.js : ad0efc4468788cf8866c3f74313bea94758bfd3e
    - buuurt-review-tools.js → revue/buuurt-review-tools.js : f729d45bf8ca185687510b537e29cbb3c03f9b09
    - buuurt-shared-header.js → revue/buuurt-shared-header.js : dc5bc38752a9f4e7d740e794e081b15b2fc8d5ba

- LOT-REC-STATIC c17c500e96de8f915295fecce2b2692379b87202 (575503 octets, taille concordante)
  - gov-2026-001/revue/hab-vit-001.html : 11 candidats distincts.
    - buuurt-theme.css → gov-2026-001/revue/buuurt-theme.css : e068ca7b5a3c267300b9a020214ce44c40c9627f
    - #favoris : externe ou fragment, non testé.
    - buuurt-demo-account.js → gov-2026-001/revue/buuurt-demo-account.js : 680c8f3045072edae14673cb2aa3bd434b4db812
    - hab-suivi-002.html?suivre= → gov-2026-001/revue/hab-suivi-002.html : 9d8a55d481f26f773950910623720776f342b7d4
    - #commerce- : externe ou fragment, non testé.
    - #fiche- : externe ou fragment, non testé.
    - # : externe ou fragment, non testé.
    - #annonce- : externe ou fragment, non testé.
    - buuurt-theme.js → gov-2026-001/revue/buuurt-theme.js : ad0efc4468788cf8866c3f74313bea94758bfd3e
    - buuurt-review-tools.js → gov-2026-001/revue/buuurt-review-tools.js : f729d45bf8ca185687510b537e29cbb3c03f9b09
    - buuurt-shared-header.js → gov-2026-001/revue/buuurt-shared-header.js : 15665375d57378f8e272ad79bcaaf1d03ad97511
  - revue/hab-vit-001.html : 11 candidats distincts.
    - buuurt-theme.css → revue/buuurt-theme.css : e068ca7b5a3c267300b9a020214ce44c40c9627f
    - #favoris : externe ou fragment, non testé.
    - buuurt-demo-account.js → revue/buuurt-demo-account.js : 680c8f3045072edae14673cb2aa3bd434b4db812
    - hab-suivi-002.html?suivre= → revue/hab-suivi-002.html : 9d8a55d481f26f773950910623720776f342b7d4
    - #commerce- : externe ou fragment, non testé.
    - #fiche- : externe ou fragment, non testé.
    - # : externe ou fragment, non testé.
    - #annonce- : externe ou fragment, non testé.
    - buuurt-theme.js → revue/buuurt-theme.js : ad0efc4468788cf8866c3f74313bea94758bfd3e
    - buuurt-review-tools.js → revue/buuurt-review-tools.js : f729d45bf8ca185687510b537e29cbb3c03f9b09
    - buuurt-shared-header.js → revue/buuurt-shared-header.js : dc5bc38752a9f4e7d740e794e081b15b2fc8d5ba

Couverture marqueurs distincts : 67/71. Limites : extraction lexicale, fragments, références calculées, transitivité, rendu et VERITAS non vérifiés. Prochain lot : 669a61d21dd686615745e7ba96adce7612dd7b03 (revue/com-pub-002.html) ; e48131a95a81003cad2414c7db78d21b89c0229f (revue/com-pub-003.html). Aucun changement applicatif, archivage, déploiement ni frais.


## 27 décembre 2026 — contrôle lexical recette, suite

Arbre figé b4fe46626f77a97c7bac6df786f5722c0977150a, non tronqué. Résolution lexicale par copie.

- LOT-REC-STATIC 669a61d21dd686615745e7ba96adce7612dd7b03 (803660 octets, taille concordante)
  - revue/com-pub-002.html : 20 candidats.
    - buuurt-theme.css → revue/buuurt-theme.css : e068ca7b5a3c267300b9a020214ce44c40c9627f
    - #fr-MER-PUB-002 : fragment/externe/non testé.
    - #nl-MER-PUB-002 : fragment/externe/non testé.
    - #en-MER-PUB-002 : fragment/externe/non testé.
    - com-pub-001.html#fr-MER-PUB-001 → revue/com-pub-001.html : 6af0f037f39c8dff7381eadd8c6c41f43424df95
    - com-pub-002.html#fr-MER-PUB-002 → revue/com-pub-002.html : 669a61d21dd686615745e7ba96adce7612dd7b03
    - ../BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html?lang=fr#MER-003 → BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html : 589d2d58aaae601d10e964af2701fbcb777839a8
    - hab-vit-001.html?lang=fr&amp;exemple=publication-gratuite#publication-gratuite → revue/hab-vit-001.html : c17c500e96de8f915295fecce2b2692379b87202
    - # : fragment/externe/non testé.
    - com-pub-001.html#nl-MER-PUB-001 → revue/com-pub-001.html : 6af0f037f39c8dff7381eadd8c6c41f43424df95
    - com-pub-002.html#nl-MER-PUB-002 → revue/com-pub-002.html : 669a61d21dd686615745e7ba96adce7612dd7b03
    - ../BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html?lang=nl#MER-003 → BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html : 589d2d58aaae601d10e964af2701fbcb777839a8
    - hab-vit-001.html?lang=nl&amp;exemple=publication-gratuite#publication-gratuite → revue/hab-vit-001.html : c17c500e96de8f915295fecce2b2692379b87202
    - com-pub-001.html#en-MER-PUB-001 → revue/com-pub-001.html : 6af0f037f39c8dff7381eadd8c6c41f43424df95
    - com-pub-002.html#en-MER-PUB-002 → revue/com-pub-002.html : 669a61d21dd686615745e7ba96adce7612dd7b03
    - ../BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html?lang=en#MER-003 → BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html : 589d2d58aaae601d10e964af2701fbcb777839a8
    - hab-vit-001.html?lang=en&amp;exemple=publication-gratuite#publication-gratuite → revue/hab-vit-001.html : c17c500e96de8f915295fecce2b2692379b87202
    - buuurt-theme.js → revue/buuurt-theme.js : ad0efc4468788cf8866c3f74313bea94758bfd3e
    - buuurt-review-tools.js → revue/buuurt-review-tools.js : f729d45bf8ca185687510b537e29cbb3c03f9b09
    - buuurt-shared-header.js → revue/buuurt-shared-header.js : dc5bc38752a9f4e7d740e794e081b15b2fc8d5ba

- LOT-REC-STATIC e48131a95a81003cad2414c7db78d21b89c0229f (313361 octets, taille concordante)
  - revue/com-pub-003.html : 14 candidats.
    - buuurt-theme.css → revue/buuurt-theme.css : e068ca7b5a3c267300b9a020214ce44c40c9627f
    - buuurt-mobile-review.css?v=1 → revue/buuurt-mobile-review.css : 9d77e807fe5a3d1e95d434d34e99b06cb24568ea
    - #nl-MER-PUB-003 : fragment/externe/non testé.
    - #en-MER-PUB-003 : fragment/externe/non testé.
    - #fr-MER-PUB-003 : fragment/externe/non testé.
    - com-pub-001.html#fr-MER-PUB-001 → revue/com-pub-001.html : 6af0f037f39c8dff7381eadd8c6c41f43424df95
    - mer-pub-003-shop.jpg → revue/mer-pub-003-shop.jpg : 34c83e6267188c987c414b29da9fa952f5aa119c
    - com-pub-001.html#nl-MER-PUB-001 → revue/com-pub-001.html : 6af0f037f39c8dff7381eadd8c6c41f43424df95
    - com-pub-001.html#en-MER-PUB-001 → revue/com-pub-001.html : 6af0f037f39c8dff7381eadd8c6c41f43424df95
    - creer-offre-preview.html?v=universal-3&resume=1&lang= → revue/creer-offre-preview.html : 51c97f4640faf288140e419f6a994edaef5821fb
    - com-pub-apercu-001.html?v=universal-3&from=photo → revue/com-pub-apercu-001.html : af2659733197ce725bb7828f4582e4a46b56d223
    - buuurt-theme.js → revue/buuurt-theme.js : ad0efc4468788cf8866c3f74313bea94758bfd3e
    - buuurt-review-tools.js → revue/buuurt-review-tools.js : f729d45bf8ca185687510b537e29cbb3c03f9b09
    - buuurt-shared-header.js → revue/buuurt-shared-header.js : dc5bc38752a9f4e7d740e794e081b15b2fc8d5ba

Couverture marqueurs distincts : 69/71. Limites : extraction lexicale, fragments, références calculées, transitivité, rendu et VERITAS non vérifiés. Prochain lot : af2659733197ce725bb7828f4582e4a46b56d223 (revue/com-pub-apercu-001.html) ; 27b13bdfd9d5b2570386f480cd30197eb1a9d364 (uxi-ins-001/revue/com-ins-002.html). Aucun changement applicatif, archivage, déploiement ni frais.


## 27 décembre 2026 — derniers blobs recette, contrôle lexical

Arbre figé b4fe46626f77a97c7bac6df786f5722c0977150a, non tronqué. Résolution par copie.

- LOT-REC-STATIC af2659733197ce725bb7828f4582e4a46b56d223 (388786 octets, taille concordante)
  - revue/com-pub-apercu-001.html : 16 candidats.
    - buuurt-theme.css → revue/buuurt-theme.css : e068ca7b5a3c267300b9a020214ce44c40c9627f
    - buuurt-mobile-review.css?v=1 → revue/buuurt-mobile-review.css : 9d77e807fe5a3d1e95d434d34e99b06cb24568ea
    - #nl-MER-PUB-PRV-001 : fragment/externe non testé.
    - #en-MER-PUB-PRV-001 : fragment/externe non testé.
    - #fr-COM-PUB-APE-001 : fragment/externe non testé.
    - index.html → revue/index.html : 029c2a9430b1bf83179b603d5d66eafd288df540
    - com-pub-003.html?v=universal-3&amp;from=offer#fr-MER-PUB-003 → revue/com-pub-003.html : e48131a95a81003cad2414c7db78d21b89c0229f
    - mer-pub-003-shop.jpg → revue/mer-pub-003-shop.jpg : 34c83e6267188c987c414b29da9fa952f5aa119c
    - com-pub-002.html?from=photo#fr-MER-PUB-002 → revue/com-pub-002.html : 669a61d21dd686615745e7ba96adce7612dd7b03
    - com-pub-003.html?v=universal-3&amp;from=offer#nl-MER-PUB-003 → revue/com-pub-003.html : e48131a95a81003cad2414c7db78d21b89c0229f
    - com-pub-002.html?from=photo#nl-MER-PUB-002 → revue/com-pub-002.html : 669a61d21dd686615745e7ba96adce7612dd7b03
    - com-pub-003.html?v=universal-3&amp;from=offer#en-MER-PUB-003 → revue/com-pub-003.html : e48131a95a81003cad2414c7db78d21b89c0229f
    - com-pub-002.html?from=photo#en-MER-PUB-002 → revue/com-pub-002.html : 669a61d21dd686615745e7ba96adce7612dd7b03
    - com-pub-003.html?v=universal-3&from=offer# → revue/com-pub-003.html : e48131a95a81003cad2414c7db78d21b89c0229f
    - buuurt-theme.js → revue/buuurt-theme.js : ad0efc4468788cf8866c3f74313bea94758bfd3e
    - buuurt-shared-header.js → revue/buuurt-shared-header.js : dc5bc38752a9f4e7d740e794e081b15b2fc8d5ba

- LOT-REC-STATIC 27b13bdfd9d5b2570386f480cd30197eb1a9d364 (1045773 octets, taille concordante)
  - uxi-ins-001/revue/com-ins-002.html : 29 candidats.
    - buuurt-theme.css → uxi-ins-001/revue/buuurt-theme.css : e068ca7b5a3c267300b9a020214ce44c40c9627f
    - merchant-registration-progress.css?v=1 → uxi-ins-001/revue/merchant-registration-progress.css : ea99f12d789e64aa9ffd7c0ada52b487de5f74a7
    - merchant-activity-catalog.js?v=1 → uxi-ins-001/revue/merchant-activity-catalog.js : ea623e7be2e76772dba72bd62de22d0c3fde8f94
    - merchant-contact.css?v=1 → uxi-ins-001/revue/merchant-contact.css : dd656e43c66a603e47c39f176e0e37cb648fb6af
    - vendor/libphonenumber-max-1.13.17.js → uxi-ins-001/revue/vendor/libphonenumber-max-1.13.17.js : 9e391e16ed7a9be8e40e7180ef9963a5e33da6d5
    - merchant-contact.js?v=contact-1 → uxi-ins-001/revue/merchant-contact.js : abc0609601dac2b94c5c1d174b023589cffaea40
    - merchant-email-review.js?v=contact-1 → uxi-ins-001/revue/merchant-email-review.js : 29a4e699c719552d52972bd545c648fb43d9878e
    - merchant-email-panel.js?v=contact-1 → uxi-ins-001/revue/merchant-email-panel.js : 19f5149df6ea4ab6464d9ba37f90f097b79cab9b
    - merchant-hours.js?v=1 → uxi-ins-001/revue/merchant-hours.js : 6aec4ff22ce81fd82094ea9d874751ce15458080
    - merchant-registration-progress.js?v=10 → uxi-ins-001/revue/merchant-registration-progress.js : 70ae2677d0b8d3485e46df41e40dc19f584b3635
    - merchant-registration-uxi.css → uxi-ins-001/revue/merchant-registration-uxi.css : fe5cc59ccfdbca25c69943b5c2094195f5ad5d83
    - merchant-discovery-places-fixture.js → uxi-ins-001/revue/merchant-discovery-places-fixture.js : fdd67645f795904130f827f25411c71e53afa977
    - #nl-MER-REG-002 : fragment/externe non testé.
    - #en-MER-REG-002 : fragment/externe non testé.
    - #fr-MER-REG-002 : fragment/externe non testé.
    - ../index.html → uxi-ins-001/index.html : d4f3a17e252097cbd0b4bb10d974c24c2d9bd9d4
    - com-ins-001.html#fr-MER-REG-001 → uxi-ins-001/revue/com-ins-001.html : ef8e8028825123e48eeba92f3a70d10890aafba7
    - com-ins-003.html#fr-MER-REG-003 → uxi-ins-001/revue/com-ins-003.html : ebc196a096036e3b6c2ae14386090d27337a43fc
    - com-ins-001.html#nl-MER-REG-001 → uxi-ins-001/revue/com-ins-001.html : ef8e8028825123e48eeba92f3a70d10890aafba7
    - com-ins-003.html#nl-MER-REG-003 → uxi-ins-001/revue/com-ins-003.html : ebc196a096036e3b6c2ae14386090d27337a43fc
    - com-ins-001.html#en-MER-REG-001 → uxi-ins-001/revue/com-ins-001.html : ef8e8028825123e48eeba92f3a70d10890aafba7
    - com-ins-003.html#en-MER-REG-003 → uxi-ins-001/revue/com-ins-003.html : ebc196a096036e3b6c2ae14386090d27337a43fc
    - merchant-media.js?v=3 → uxi-ins-001/revue/merchant-media.js : 5914c83011205f001b64e263922947aed2713c52
    - merchant-profile-visuals.js?v=1 → uxi-ins-001/revue/merchant-profile-visuals.js : c32f8661a3e25de8395c9307eebfb7b206d45aff
    - com-pub-003.html? → uxi-ins-001/revue/com-pub-003.html : NON RÉSOLU
    - com-ins-004.html# → uxi-ins-001/revue/com-ins-004.html : 8a6547564be4322089f1e9750b7c08cc9fcf4c83
    - buuurt-theme.js → uxi-ins-001/revue/buuurt-theme.js : ad0efc4468788cf8866c3f74313bea94758bfd3e
    - buuurt-shared-header.js → uxi-ins-001/revue/buuurt-shared-header.js : 15665375d57378f8e272ad79bcaaf1d03ad97511
    - index.html → uxi-ins-001/revue/index.html : NON RÉSOLU

Couverture marqueurs distincts : 71/71. Limites : extraction lexicale, fragments, références calculées, transitivité, rendu et VERITAS non vérifiés. Prochain lot : consolidation des références NON RÉSOLU et comparaison des dépendances divergentes, priorité COM-PUB-SPON-003 ; distinguer faux positifs et anomalies réelles. Aucun changement applicatif, archivage, déploiement ni frais.


## 28 décembre 2026 — qualification des références lexicales non résolues

Registre parent 9e377816247beab2d94f94bbbefeadfcb35d1b6c. 71/71 marqueurs LOT-REC-STATIC distincts recomptés ; couverture lexicale historique complète, non équivalente à un audit statique exhaustif.

- Bibliothèque, blob 589d2d58aaae601d10e964af2701fbcb777839a8 : lecture directe du blob recette. BUUURT_EMBEDDED_LOGO est un jeton de substitution dans les chaînes HTML ; code observé : `for (const page of pages) page.html=page.html.replace("BUUURT_EMBEDDED_LOGO",embeddedLogo);` et `.replaceAll("BUUURT_EMBEDDED_LOGO",embeddedLogo)` dans la construction du document d'accueil. Les deux alertes de chemin (racine et gov-2026-001) sont des faux positifs de résolution de fichier ; exhaustivité des substitutions et rendu non testés.
- UXI inscription, blob 27b13bdfd9d5b2570386f480cd30197eb1a9d364 : lecture directe. Le code crée un lien media-picker avec `link.href="com-pub-003.html?"+params+"#"+screen.lang+"-MER-PUB-003"` et un lien de dialogue hamburger avec `a.href='index.html'`. Les deux cibles relatives sous uxi-ins-001/revue/ retournent HTTP 404 via lecture GitHub de la branche par défaut, corroborant l'inventaire figé. Le lien logo distinct ../index.html est valide en présence : uxi-ins-001/index.html, blob d4f3a17e252097cbd0b4bb10d974c24c2d9bd9d4. Deux anomalies statiques de navigation confirmées ; activation effective non testée. Conserver la variante, ne pas corriger avant arbitrage du périmètre UXI. Liens : https://github.com/ccam22430/buuurt-recette/blob/HEAD/uxi-ins-001/revue/com-ins-002.html et https://github.com/ccam22430/buuurt-maquettes/blob/HEAD/revue/com-ins-002.html (variante historique, différences fonctionnelles à arbitrer).

Prochain lot précis : COM-PUB-SPON-003, blob 90a00521a62f6df58228e5a47fc31a85d877a85d ; examiner les appels et dépendances divergentes buuurt-shared-header.js (15665375d57378f8e272ad79bcaaf1d03ad97511 / dc5bc38752a9f4e7d740e794e081b15b2fc8d5ba), com-pub-spon-bike.js et com-pub-spon-bike-view.js pour identifier les risques de navigation et de sélection circulaire non encore consolidés. Ne pas répéter les contrôles de présence. Audit comportemental et VERITAS ouverts. Aucun changement applicatif, archivage, déploiement ni frais.


## 28 décembre 2026 — COM-PUB-SPON-003, divergences de comportement statique

Lecture directe du blob HTML recette 90a00521a62f6df58228e5a47fc31a85d877a85d : scripts bike-model, polygon-clipping, buuurt-radius, extension-store, map-labels, bike-view (symmetric-marker-hit-2), bike (select-all-yellow-1), shared-header. Retour construit avec conservation des paramètres ad, fixture, v et langue/fragments. Leaflet 1.9.4 externe avec SRI ; disponibilité non testée.

Lectures des quatre dépendances au ref figé b4fe46626f77a97c7bac6df786f5722c0977150a :
- revue/com-pub-spon-bike.js 0a17eb1ded4c3676dbfd185394658b98bb8a9950 : toggleAllYellow, bouton select-all-yellow, sélection éligible, garde bikeLocked et persistance avant navigation.
- gov-2026-001/revue/com-pub-spon-bike.js 3c6c84f01184730a460618e0bbd07df76250cb8b : absence du mécanisme select-all-yellow dans les lignes inspectées ; garde supplémentaire registeredSponsorProfile.requested avant navigation. Divergence fonctionnelle à arbitrer, pas une régression démontrée.
- revue/com-pub-spon-bike-view.js be0bc50055daf60521536efee2dc110096eec804 : hit-test par rayon du marqueur (taille CSS/2 ou 12), priorité marqueur compact puis distance ; catégorie extended avec classe spécifique.
- gov-2026-001/revue/com-pub-spon-bike-view.js a3f8abdcd2c6fd33cab890f130c3d324849c9ba2 : branche is-selection-point et choix par distance ; géométrie territory passée au placement des labels. Divergence de sélection circulaire, test comportemental requis (chevauchement, zoom, bord du cercle, sélection/désélection, orange/jaune, persistance et navigation).
- shared-header blobs 15665375d57378f8e272ad79bcaaf1d03ad97511 et dc5bc38752a9f4e7d740e794e081b15b2fc8d5ba lus ; le second construit notamment des liens via item.href, différence à approfondir.

Conserver les variantes : https://github.com/ccam22430/buuurt-recette/blob/b4fe46626f77a97c7bac6df786f5722c0977150a/revue/com-pub-spon-bike-view.js et https://github.com/ccam22430/buuurt-recette/blob/b4fe46626f77a97c7bac6df786f5722c0977150a/gov-2026-001/revue/com-pub-spon-bike-view.js . Aucun arbitrage ni correction. Couverture lexicale 71/71 inchangée ; audit statique approfondi non clos, comportement et VERITAS non vérifiés.

Prochain lot précis : comparer intégralement les deux shared-header par lignes différentes, puis buuurt-radius.js et com-pub-spon-bike-model.js dans revue/ et gov-2026-001/revue/ au ref figé ; vérifier la compatibilité des IDs et gardes avec chaque HTML. Aucun frais ni déploiement.


## 28 décembre 2026 — COM-PUB-SPON-003, modèles communs et en-tête

Ref recette figé b4fe46626f77a97c7bac6df786f5722c0977150a ; parent registre ef9d86d00333cd79d537bdc3afc8b68a7d59cbea. Six lectures de fichiers par chemin et comparaison intégrale des ensembles de lignes, puis lecture des deux HTML et modèles. Pas de test exécuté.

- gov-2026-001/revue/buuurt-shared-header.js (15665375d57378f8e272ad79bcaaf1d03ad97511, 65 lignes) contre revue/buuurt-shared-header.js (dc5bc38752a9f4e7d740e794e081b15b2fc8d5ba, 76 lignes) : la seconde version recalcule le compteur via window.buuurtReviewNotifications(), écoute buuurt-notifications-change et storage, crée des liens item.href et appelle item.markRead(). La première affiche seulement le compteur de démonstration. Risque conditionnel de contrat fournisseur (fonction, href, markRead) et résolution relative des liens ; pas de panne démontrée. Conserver les deux : https://github.com/ccam22430/buuurt-recette/blob/b4fe46626f77a97c7bac6df786f5722c0977150a/gov-2026-001/revue/buuurt-shared-header.js et https://github.com/ccam22430/buuurt-recette/blob/b4fe46626f77a97c7bac6df786f5722c0977150a/revue/buuurt-shared-header.js .
- buuurt-radius.js, dans les deux répertoires : SHA identique 94dfdc167afe81bf579821cf81d0869847bf8d2e (187 lignes). radiusCircle construit un anneau géodésique fermé ; radiusBands utilise polygonClipping.intersection/difference pour home/direct/extended. loadRadiusFixtures charge data/amsterdam-radius-fixtures.json relativement au document. Garde de configuration review-admin/geo-admin, stockage local ; aucune garantie serveur. Pas de divergence de code, mais données relatives à comparer.
- com-pub-spon-bike-model.js dans les deux répertoires : SHA identique 82379644afcd343b85b66665f3faa1078e997775 (89 lignes). Seuils entiers 1–20, local < standard, défaut 5/10 ; sélection dédupliquée et limitée aux bandes direct/extended ; campagne existante retournée sans réécriture, garde de sélection non vide. Validation ID par regex 36 caractères hex/tirets, non validation UUID stricte : limite de fixture, pas correction autorisée. Tests de bornes et stockage restant.
- HTML revue/com-pub-spon-003.html 90a00521a62f6df58228e5a47fc31a85d877a85d et gov-2026-001/revue/com-pub-spon-003.html d1658c4580935bcfb63df2aa6f6094992ec6f6fe : IDs communs campaign-map, campaign-lock, district-list, territory-required, continue, extension-dialog, menu/lang/bell ; select-all-yellow présent uniquement dans revue, cohérent avec divergence JS précédente. GOV charge en plus merchant-activity-catalog.js, merchant-registration-location.js, merchant-confirmed-profile.js et merchant-sponsored-profile.js ; versions extension-store, map-labels, bike-view et bike différentes. Les deux chargent polygon-clipping avant radius. Compatibilité complète des gardes non démontrée. Liens : https://github.com/ccam22430/buuurt-recette/blob/b4fe46626f77a97c7bac6df786f5722c0977150a/revue/com-pub-spon-003.html et https://github.com/ccam22430/buuurt-recette/blob/b4fe46626f77a97c7bac6df786f5722c0977150a/gov-2026-001/revue/com-pub-spon-003.html .

Prochain lot précis : comparer revue/ et gov-2026-001/revue/ pour data/amsterdam-radius-fixtures.json, buuurt-extension-store.js et buuurt-map-labels.js ; relever fournisseurs de buuurtReviewNotifications dans les scripts de chaque copie et leurs cibles relatives. Couverture lexicale 71/71 inchangée ; audit statique approfondi, comportement et VERITAS ouverts. Aucun arbitrage, changement applicatif, archivage, déploiement ni frais.


## 28 décembre 2026 — COM-PUB-SPON-003, données, labels et notifications

Ref recette figé b4fe46626f77a97c7bac6df786f5722c0977150a ; parent registre 4cc7c96630a4e69a576df222530c4ca9894c4f5d. Lectures GitHub par chemin, comparaison des ensembles de lignes et inspection des contrats, sans exécution navigateur.

- revue/data/amsterdam-radius-fixtures.json et gov-2026-001/revue/data/amsterdam-radius-fixtures.json : même SHA b9d66ca95cadf1c84b631ce3110cb4f0b41f68e5 ; version geodesic-v1, profil dolores et coordonnées présentes. Pas de divergence de données entre copies ; validité géométrique exhaustive non testée.
- buuurt-extension-store.js : revue 14113439c75fce14150c57d8b916468e170eb955 (102 lignes), GOV a8bb2fbbc30de77ba93742b7c63ef214d9a0427b (105 lignes). GOV ajoute dans extensionActor la prise en compte de globalThis.registeredSponsorProfile?.data si fixture concordante, avec identité shop/merchant issue de fixture. Fournisseur GOV merchant-sponsored-profile.js 9a870ef995e6d946bac6bfc8a51bf6b659945f75 définit window.registeredSponsorProfile et est chargé avant extension-store ; absent (404) dans revue mais non référencé par son HTML : pas de dépendance manquante démontrée. Risque conditionnel de changement de périmètre des demandes persistées, à tester. Conserver https://github.com/ccam22430/buuurt-recette/blob/b4fe46626f77a97c7bac6df786f5722c0977150a/revue/buuurt-extension-store.js et https://github.com/ccam22430/buuurt-recette/blob/b4fe46626f77a97c7bac6df786f5722c0977150a/gov-2026-001/revue/buuurt-extension-store.js .
- buuurt-map-labels.js : revue 16bb2b67b821d3ba28615d3331145a78eb2f964a (207 lignes), GOV f3b35f076170da8d8bb3aafefde41ea206671fb8 (205 lignes). Revue arrondit le centre projeté du marqueur au pixel et limite les candidats aux portions jaune/orange ; GOV ajoute un fallback de placement sur territory complet. Risque de débordement visuel de la portion ou différence de hit-test ; non démontré en rendu. Conserver https://github.com/ccam22430/buuurt-recette/blob/b4fe46626f77a97c7bac6df786f5722c0977150a/revue/buuurt-map-labels.js et https://github.com/ccam22430/buuurt-recette/blob/b4fe46626f77a97c7bac6df786f5722c0977150a/gov-2026-001/revue/buuurt-map-labels.js .
- Fournisseur notifications identifié dans les deux copies : buuurt-extension-copy.js SHA commun e69245e7cb98e5d2bf8439793aa8fc78a5dcb7f9. installExtensionBell expose window.buuurtReviewNotifications, retourne label/href/unread/markRead et émet buuurt-notifications-change ; sans acteur retourne []. extensionLink construit new URL("com-pub-spon-requests.html", location.href) avec lang, role ou fixture, request et ad. Cible lue avec succès dans les deux répertoires, SHA commun 76da2051546204482db591e4276711cd49ef3845. Contrat statique compatible avec shared-header revue ; GOV conserve son compteur de démonstration. Pas de panne de chemin démontrée. Activation effective, stockage et événements non testés.

Prochain lot précis : inspecter les appels installExtensionBell dans les deux com-pub-spon-bike.js et comparer le traitement des paramètres et gardes dans com-pub-spon-requests.html (76da2051546204482db591e4276711cd49ef3845), puis ses scripts directs divergents par copie ; contrôler les retours vers COM-PUB-SPON-003. Couverture lexicale 71/71 inchangée, audit statique approfondi non clos, comportement et VERITAS ouverts. Aucun arbitrage, changement applicatif, archivage, déploiement ni frais.


## 29 décembre 2026 — COM-PUB-SPON-003, circuit des demandes d'extension

Ref recette figé b4fe46626f77a97c7bac6df786f5722c0977150a ; parent registre cad024a79ab485ce707e6998a9d5c65026f98091. Contrôle statique réel par lecture GitHub, sans navigateur.

- revue/com-pub-spon-bike.js (0a17eb1ded4c3676dbfd185394658b98bb8a9950), ligne 268, et gov-2026-001/revue/com-pub-spon-bike.js (3c6c84f01184730a460618e0bbd07df76250cb8b), ligne 238 : installExtensionBell(extensionActor(bikeFixture), () => bikeLanguage.value, currentAd) dans les deux. GOV privilégie registered?.fixture à la ligne 228, contre bikeLocked?.fixture à la ligne 258 de revue. Les deux conservent fixture, lang, ad lors de la navigation vers extension ; v=geo-auto-1. Divergence d'identité conditionnelle, pas de panne démontrée.
- HTML revue/com-pub-spon-requests.html (76da2051546204482db591e4276711cd49ef3845, commun selon preuve précédente), ligne 65 : scripts geography, draft, copy, bike-model, polygon-clipping, radius, extension-store, extension-copy, bike-view, requests, shared-header. Quatre dépendances nouvellement comparées par lecture dans les deux chemins : com-pub-spon-geography.js ea3eea089272d66d4016fe732901243bffe58c12 ; com-pub-spon-draft.js 8d5fea5b458585d86b5969374abb6b9ad5a224bf ; com-pub-spon-copy.js 7118e6bab24b8acf03137a49a301782c31cd7914 ; com-pub-spon-requests.js 07c92efaf2f1414c246e7c785ca0383528534c76. Identité des blobs pour chaque paire. Les divergences extension-store, bike-view et shared-header déjà consignées restent pertinentes.
- requests.js lignes 3–26 : role=admin, fixture par défaut dolores, request ID, acteur via extensionAdmin(sessionStorage) ou extensionActor, filtrage propriétaire pour non-admin. Lignes 117–120 : retour carte avec lang, fixture du record, ad ; lignes 182–197 : retour détail vers liste, retour liste vers carte ou adm-geo-003.html ; record absent/inaccessible masqué et message invalid si acteur présent. Les deux cibles adm-geo-003.html lues au ref figé : SHA commun 47dc6d948bc1f56ae64f6f019b59cc27c56f19e3. Les cibles carte sont déjà établies dans les deux copies. Pas de rupture de chemin démontrée pour ces retours.
- Limite/anomalie potentielle : les retours carte ne transmettent pas explicitement campaign, v ni fragment ; vérifier si restauration du contexte est nécessaire et effective. Lignes 204–208 : bouton de connexion admin écrit directement bikeAdmin.id en sessionStorage ; garde de démonstration, pas authentification de production. Lignes 213–231 : modification via geoReviewLock et extensionChange, revision=displayed.events.length, exception générique invalid ; concurrence et autorisation non testées. Ne pas assimiler à une faille de production démontrée.
- Liens des variantes à conserver : https://github.com/ccam22430/buuurt-recette/blob/b4fe46626f77a97c7bac6df786f5722c0977150a/revue/com-pub-spon-bike.js et https://github.com/ccam22430/buuurt-recette/blob/b4fe46626f77a97c7bac6df786f5722c0977150a/gov-2026-001/revue/com-pub-spon-bike.js .

Prochain lot précis : inspecter adm-geo-003.html (47dc6d948bc1f56ae64f6f019b59cc27c56f19e3), identifier ses scripts directs, comparer leurs SHA par copie et contrôler le contrat de retour admin, puis consolider la matrice des tests comportementaux COM-PUB-SPON-003. Couverture lexicale 71/71 inchangée ; audit statique approfondi, comportement et VERITAS ouverts. Aucun arbitrage, changement applicatif, archivage, déploiement ni frais.


## 29 décembre 2026 — retour administration et matrice comportementale

Parent registre 3f27bbd2099ec78375e5047d833e55326c4b0fae ; ref recette b4fe46626f77a97c7bac6df786f5722c0977150a. Lecture réelle adm-geo-003.html SHA 47dc6d948bc1f56ae64f6f019b59cc27c56f19e3. Scripts directs : Leaflet externe 1.9.4 avec SRI ; geography, draft, copy, bike-model, polygon-clipping, radius, extension-store, extension-copy, bike-view, bike-admin, shared-header. Les paires déjà comparées sont réutilisées, sans nouveau contrôle de présence. Nouvelles lectures par copie : vendor/polygon-clipping-0.15.7.js SHA commun f3a6f7dde586ea0a44fa95ae223ca8fb3ca1e604 ; com-pub-spon-bike-admin.js SHA commun c61139e351803a776541fac12c408278b7a12217. Lignes 12, 67–72, 89–92, 129 : sessionActor vérifie bikeAdminKey, openAdmin installe la cloche extensionAdmin(sessionStorage), construit extensionLink(null, langue, {admin:true}), affiche espace admin ; bouton démo initialise sessionStorage, restauration si sessionActor. Garde de démonstration, pas authentification réelle. Retour depuis requests déjà établi au lot précédent. Les liens index.html et com-pub-002.html existent dans les deux copies mais divergent : index revue 029c2a9430b1bf83179b603d5d66eafd288df540 / GOV 2c51436684d863ffa64bb6a7cbf1d6ebf59be384 ; publication revue 669a61d21dd686615745e7ba96adce7612dd7b03 / GOV dc42f1e1233e9111bd3850a0a466e32eeb8c10b2. Conserver les deux, aucune rupture de présence démontrée.

Matrice comportementale à exécuter sur chaque copie (NON EXÉCUTÉE) : B01 sélection au centre/bord/hors cercle ; B02 chevauchement marqueurs et zoom ; B03 jaune/orange et sélection globale si présente ; B04 verrouillage, déduplication et restauration campagne ; B05 bornes rayons et géométrie des bandes ; B06 demande extension, acteur/fixture, révision et persistance ; B07 cloche, lien détail et lecture ; B08 retour admin/liste/carte et conservation langue, ad, fixture, campaign, v, fragment ; B09 session démo et refus sans acteur ; B10 chargement dépendances externes, affichage mobile et erreurs console. Critères : comportement conforme aux décisions validées, absence de rupture navigation et de perte de contexte requise ; divergences non arbitrées à conserver. VERITAS indépendant requis.

Prochain lot précis : comparer les deux index.html (SHA ci-dessus) par extraction des liens, IDs, titres et différences de sommaire, puis vérifier les cibles divergentes par copie. Couverture lexicale 71/71 inchangée ; audit statique approfondi non clos. Aucun changement applicatif, archivage, déploiement ni frais.


## 30 décembre 2026 — cohérence des sommaires et ancres divergentes

Parent registre 3a4c87aeb81e5f334147a9c3d9f7e09a624dc330 ; ref recette b4fe46626f77a97c7bac6df786f5722c0977150a. Extraction réelle des href/src, titres et IDs des deux index : revue/index.html 029c2a9430b1bf83179b603d5d66eafd288df540 ; gov-2026-001/revue/index.html 2c51436684d863ffa64bb6a7cbf1d6ebf59be384. Aucun ID littéral dans les index. GOV ajoute cinq liens demo=1 vers inscription 001–005 ; revue ajoute 13 liens sponsorisation/admin (six destinations distinctes). Le titre de section revue indique « référence active », GOV ne le fait pas. Ce constat ne constitue pas validation de remplacement.

Contrôle nouveau des cinq ancres françaises GOV par lecture directe (présence exacte id) :
- gov-2026-001/revue/com-ins-001.html 969a5c2906432160c415ee0f4dc65b517e34e75e : fr-MER-REG-001 présent ligne 14.
- gov-2026-001/revue/com-ins-002.html 8ddb5c6cb2353c88ecefabb4b8a20977bc2201b3 : fr-MER-REG-002 présent ligne 14.
- gov-2026-001/revue/com-ins-003.html a9bd19abf8f009fab90851e471521323bda23f93 : fr-MER-REG-003 présent ligne 14.
- gov-2026-001/revue/com-ins-004.html 5cc8f58516b09bc1b8fa3d3380c6d81673fbf97d : fr-MER-REG-004 présent ligne 14.
- gov-2026-001/revue/com-ins-005.html 87f0b244db8a1eda6e53961ee6fa4753409c9d76 : fr-MER-REG-005 présent ligne 14.

Cibles sponsorisation revue relues pour correspondance sémantique titre/destination : com-pub-spon-001.html 897b5236c6401bd18e5cda539da5a0c0add1537d (Territoire de diffusion), com-pub-spon-002.html 302ab04d4e4a502d9641d84e33971e7403eb8d87 (Expérimentation Amsterdam), com-pub-spon-003.html 90a00521a62f6df58228e5a47fc31a85d877a85d (Ciblage par rayon), com-pub-spon-commercial.html 20f306871921b96058c2408b17056acf78dfa981 (Commercial review), com-pub-spon-requests.html 76da2051546204482db591e4276711cd49ef3845 (Demande d’extension), adm-geo-003.html 47dc6d948bc1f56ae64f6f019b59cc27c56f19e3 (Paramètres géographiques). Les titres correspondent aux familles de destination ; aucune rupture d'ancre démontrée dans le lot GOV. Les paramètres demo, view, fixture, role et ad ne sont pas qualifiés en exécution. Les deux index renvoient à VALIDATIONS-COM-PUB-2026-11-23.md sur main maquettes (lien mobile).

Conserver les sommaires : https://github.com/ccam22430/buuurt-recette/blob/b4fe46626f77a97c7bac6df786f5722c0977150a/revue/index.html et https://github.com/ccam22430/buuurt-recette/blob/b4fe46626f77a97c7bac6df786f5722c0977150a/gov-2026-001/revue/index.html .

Prochain lot précis : contrôler le traitement demo=1 et les transitions inscription 001→005 dans les cinq blobs GOV ci-dessus, notamment les cibles calculées et les ancres NL/EN, puis comparer avec les variantes revue sans répéter la présence. Couverture lexicale historique 71/71 ; audit statique approfondi, comportement et VERITAS ouverts. Aucun arbitrage, archivage, changement applicatif, déploiement ni frais.


## 30 décembre 2026 — transitions inscription GOV / revue, mode démonstration

Parent registre 5262ddc6b22a8e10679fe16fd3a47686231f3751 ; ref recette b4fe46626f77a97c7bac6df786f5722c0977150a. Lecture effective des dix HTML (cinq paires distinctes), extraction des IDs et des transitions, inspection du fournisseur de progression. Contrôle nouveau de navigation, pas de simple présence. Les quinze ancres NL/EN/FR de chaque famille sont présentes (MER-REG-001 à 005).

| Écran | gov-2026-001/revue/ blob | revue/ blob | Différence statique |
|---|---|---|---|
| com-ins-001.html | 969a5c2906432160c415ee0f4dc65b517e34e75e | 15f0f5244e9837c10369d07244a1b8d1054e6267 | GOV lignes 222–224 propage demo=1 vers 002 ou 004 en édition ; revue 124–126 utilise dataset.next sans propagation explicite |
| com-ins-002.html | 8ddb5c6cb2353c88ecefabb4b8a20977bc2201b3 | b893e7b21012a441e98b99ef98b706a06e0f13ea | GOV 65–90 ajoute sélecteur médias vers com-pub-003 avec profile-media, demo, profile-edit ; retour édition vers 004 ; revue 39 retour édition sans paramètre |
| com-ins-003.html | a9bd19abf8f009fab90851e471521323bda23f93 | 48521edfff9d1b61ddf3cad3c75c2b875e491944 | GOV 83–94 attend sauvegarde introduction et propage demo vers 004 ; revue 197 transition sans demo explicite |
| com-ins-004.html | 5cc8f58516b09bc1b8fa3d3380c6d81673fbf97d | 4879ba729032bb5ebd59cfce97026e9e89658484 | GOV 65–97 privilégie saisies existantes et visibilité email ; 128–136 aperçu public et édition introduction ; revue 65–69 utilise fixtures si demo |
| com-ins-005.html | 87f0b244db8a1eda6e53961ee6fa4753409c9d76 | de0088664fc7de697928ceec3b2497fd62904556 | GOV 24–37 réécrit création, édition et dashboard si profil confirmé ; revue ne présente pas cette réécriture dans le code inspecté |

Fournisseur GOV merchant-registration-progress.js SHA 70ae2677d0b8d3485e46df41e40dc19f584b3635 : lignes 4–10 sépare clés demo ; 82–84 garde accès hors demo ; 152–156 réécrit les liens relatifs inscription avec demo=1 à DOMContentLoaded ; 161–178 intercepte transitions étape 2 et confirmation étape 4, attend médias, valide visuels, mark et confirm avant navigation. Ceci explique la propagation indirecte 002→003 et 004→005 : ne pas déclarer ces liens cassés sur la seule absence de query dans HTML. merchant-confirmed-profile.js SHA 6e083bace5a0c72027d47a748a7257447946545b, lignes 7–16 : profil stocké en sessionStorage, clé demo distincte. Recherche exploratoire merchant-registration.js 404 ; ce nom n'est pas le fournisseur déclaré, pas une dépendance cassée démontrée.

Anomalies/limites à qualifier : GOV 005 lien HTML de création EN pointe initialement vers ancre NL (ligne 20) ; réécriture conditionnée à profil confirmé, donc risque de langue incorrecte en fallback. La propagation demo des liens calculés dépend de leur ordre de création par rapport à DOMContentLoaded ; les liens statiques et retour édition 002 sont couverts par la réécriture si présents à cet instant. Vérifier en navigateur parcours demo et normal, édition, restauration, absence de profil et isolation des clés. Aucun test comportemental effectué. Conserver les dix versions ; liens par écran : https://github.com/ccam22430/buuurt-recette/blob/b4fe46626f77a97c7bac6df786f5722c0977150a/gov-2026-001/revue/com-ins-001.html et https://github.com/ccam22430/buuurt-recette/blob/b4fe46626f77a97c7bac6df786f5722c0977150a/revue/com-ins-001.html ; mêmes chemins avec suffixes 002, 003, 004, 005 pour les autres paires. Aucun arbitrage ni correction.

Prochain lot précis : vérifier la destination calculée GOV com-pub-003.html (ancres NL/EN/FR MER-PUB-003, traitement profile-media/profile-edit/demo, retour vers 002/004), puis les cibles calculées GOV 005 creer-offre-preview.html et les ancres de fallback dans la bibliothèque parente. Couverture lexicale historique 71/71 inchangée ; audit statique approfondi non clos, comportement et VERITAS ouverts. Aucun changement applicatif, archivage, déploiement ni frais.


## 30 décembre 2026 — destinations calculées inscription / publication GOV

Parent registre 05f7ffda25c9551a6964b8fc04c59954a9e62761 ; ref recette b4fe46626f77a97c7bac6df786f5722c0977150a. Contrôles nouveaux par lecture GitHub, sans navigateur.

- gov-2026-001/revue/com-pub-003.html SHA adc3d4db6937f5d75bde7707144cbd28ae0eae6f : ancres FR/NL/EN MER-PUB-003 présentes lignes 59/77/95. Lignes 115–124 : profile-media accepte logo/cover, demo=1 conservé, profile-edit=1 converti en edit=media ; retour calculé vers com-ins-002.html avec ancre de langue (pas directement 004). Lignes 572–589 : attend merchantProfileVisuals.set ou merchantMedia.remove avant retour ; erreur interceptée, navigation non effectuée dans catch. Retour indirect 002→004 déjà consigné. Isolation réelle des médias demo et persistance à tester.
- gov-2026-001/revue/creer-offre-preview.html SHA b288985cd79cb6f76f056b93341a5913d96e0fa0 : lignes 20–26, registered=draft/demo et profil confirmé conditionnent branche sponsor vers com-pub-spon-003.html avec registered/lang/ad ; branche ordinaire vers com-pub-003.html avec from=offer et ancre langue. Lignes 29–48, bouton sponsor ajouté conditionnellement après DOMContentLoaded. La branche ordinaire ne propage pas explicitement registered : risque de perte de contexte à vérifier, pas panne démontrée.
- gov-2026-001/revue/com-ins-005.html SHA 87f0b244db8a1eda6e53961ee6fa4753409c9d76 : lignes 24–45, réécriture conditionnée au profil confirmé. merchant-confirmed-profile.js SHA 6e083bace5a0c72027d47a748a7257447946545b définit merchantConfirmedProfile mais pas merchantRegistration ; vérifier fournisseur transitif de merchantRegistration.demo avant de conclure à une erreur JS.
- gov-2026-001/BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html SHA 589d2d58aaae601d10e964af2701fbcb777839a8 : COM-002 et COM-003 présents comme codes FR des pages, non simples IDs DOM. Ligne 103 résout location.hash par p.en OU p.fr ; ligne 102 normalise vers code EN. Les deux fallbacks de 005 sont donc statiquement résolubles ; rendu non testé.

Prochain lot précis : inspecter les scripts effectivement chargés par GOV com-ins-005.html pour établir le fournisseur merchantRegistration.demo (y compris chargements indirects), puis merchant-profile-visuals.js et merchant-media.js dans GOV et revue pour comparer isolation demo, clés et retour. Conserver toutes variantes. Couverture lexicale historique 71/71 inchangée ; audit statique approfondi, comportement et VERITAS ouverts. Aucun arbitrage, archivage, changement applicatif, déploiement ni frais.


## 30 décembre 2026 — fournisseur de progression et isolation des médias

Parent registre beb9aa65ab7492014ac3687b1aa6dc95530c4b31 ; ref recette b4fe46626f77a97c7bac6df786f5722c0977150a. Contrôles statiques nouveaux par lecture GitHub.
- GOV com-ins-005.html 87f0b244db8a1eda6e53961ee6fa4753409c9d76 charge merchant-registration-progress.js?v=10 dans head (ligne 14), avant script inline ligne 25. Fournisseur SHA 70ae2677d0b8d3485e46df41e40dc19f584b3635 : ligne 3 affecte window.merchantRegistration, ligne 6 calcule demo depuis URL, ligne 200 expose demo. Contrat statique établi ; risque de fournisseur absent levé sous réserve d'exécution sans exception.
- GOV merchant-profile-visuals.js c32f8661a3e25de8395c9307eebfb7b206d45aff : lignes 13–15 lecture draft avec suffixe -demo ; 26–31 décodage et fallback ; 41–49 préparation média et validation des résultats. Même chemin revue renvoie 404 ; absence de référence dans les HTML revue non encore vérifiée, ne pas qualifier de lien cassé.
- merchant-media.js revue 99e7f92754d0a28fa0c33a8506bc6630280d81eb contre GOV 5914c83011205f001b64e263922947aed2713c52 : revue utilise uniquement buuurt-media-draft-id (3–6) ; GOV distingue buuurt-media-demo-id et draft-id (4–7) selon inscription, publication profile-media ou fiche registration-preview. GOV construit clé draftId():kind (29), expose set avec préparation (47) ; les deux utilisent IndexedDB buuurt-mockup-media v1. Isolation statique renforcée GOV, pas de preuve comportementale ni de régression démontrée. Conserver https://github.com/ccam22430/buuurt-recette/blob/b4fe46626f77a97c7bac6df786f5722c0977150a/revue/merchant-media.js et https://github.com/ccam22430/buuurt-recette/blob/b4fe46626f77a97c7bac6df786f5722c0977150a/gov-2026-001/revue/merchant-media.js .

Prochain lot précis : inspecter les scripts directs de revue/com-ins-002.html (b893e7b21012a441e98b99ef98b706a06e0f13ea), revue/com-ins-004.html (4879ba729032bb5ebd59cfce97026e9e89658484) et revue/com-pub-003.html pour établir leurs fournisseurs médias et vérifier absence de référence à merchant-profile-visuals.js ; puis comparer les deux hab-fiche-001.html et le paramètre registration-preview. Couverture lexicale historique 71/71 inchangée ; audit statique approfondi, comportement et VERITAS ouverts. Aucun changement applicatif, archivage, déploiement ni frais.
