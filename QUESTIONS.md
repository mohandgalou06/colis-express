# Partie 1 · Questions de compréhension

Chaque membre répond **seul** à **ses** questions, dans le fichier `reponses/<prenom-nom>.md`
(exemple : `reponses/samuel-charbit.md`), sur une branche `docs/reponses-<prenom>`.
La pull request est relue par un autre membre du groupe.

Répondez avec vos mots. Quand une question dit « sans exécuter », lisez le code et
donnez votre réponse **avant** de vérifier dans le terminal, puis indiquez si vous aviez raison.

## Personne A

**A1.** Lisez `src/tarifs.js`. D'après le commentaire de la fonction, combien **devrait** coûter
l'envoi du colis `CX-1007` (10.0 kg, express) ? Sans exécuter : que renvoie **réellement**
`calculerPrix` pour ce colis ? Vérifiez ensuite.

**A2.** Que fait réellement la fonction `getColisLivres` de `src/stock.js` ? Son nom est-il adapté ?
Proposez un meilleur nom. Dans quel(s) fichier(s) est-elle utilisée ?

**A3.** Sans exécuter : après l'appel `genererRapport(colis, "2026-12-04", ENTREPOT)` dans `main.js`,
le tableau `colis` est-il dans le même ordre qu'avant ? Quel colis se retrouve en première position ?
Pourquoi est-ce dangereux, en particulier dans une application React ?

## Personne B

**B1.** Expliquez ce que fait `compterParStatut` (`src/stock.js`). Citez au moins trois mauvaises
pratiques qu'elle contient, puis proposez une version corrigée (dans votre fichier de réponses,
pas dans le code : la correction se fera en partie 2).

**B2.** Lancez `npm start`. La recherche du colis `CX-1015` affiche `undefined`, alors que ce colis
existe bien dans `data/colis.js`. Trouvez dans le code la cause exacte de ce bug et expliquez-la
(sans le corriger : la correction se fera en partie 2).

**B3.** Sans exécuter : que renvoie `poidsTotal(filtrerParStatut(colis, "retour"))` ? Vérifiez ensuite.
Si le résultat vous surprend, expliquez-le.

## Personne C

**C1.** Listez toutes les **responsabilités** de la fonction `genererRapport` (`src/rapport.js`) :
au moins cinq choses différentes qu'elle fait. Proposez un découpage en petites fonctions
(nom et rôle de chacune), en réutilisant ce qui existe déjà dans `src/stock.js` et `src/tarifs.js`.

**C2.** Sans exécuter : que renvoie `joursEnStock(trouverColis(colis, "CX-1010"), "2026-12-04")` ?
Vérifiez ensuite. Si le résultat n'est pas celui que vous attendiez, expliquez pourquoi.

**C3.** Trouvez dans le projet au moins un commentaire **faux** (qui ne dit pas ce que fait le code)
et au moins un morceau de **code mort** (inutile ou jamais exécuté). Pourquoi est-ce gênant
pour une équipe ?

