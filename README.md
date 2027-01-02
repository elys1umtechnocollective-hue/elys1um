# Site Elysium Collective

Site statique sans build : accueil dans `index.html`, une page par soirée dans `evenements/`.

- Hébergement : Netlify, branché sur ce dépôt GitHub. Chaque modification poussée sur la branche `main` est publiée automatiquement en 1 minute environ.
- Modifier le site : demander à Claude dans le projet « Elysium system », qui modifie `index.html` et pousse la modification.
- Photos : un dossier par soirée dans `images/`, avec une grande version et une miniature `-s` par photo, affichées sur la page de la soirée.
- Page de liens pour la bio Instagram : `links/index.html`, en ligne sur `/links/`. Mettre à jour le lien Shotgun à chaque nouvel événement.
- Prochain événement : section `#agenda` de `index.html` et bouton de l’accueil, affiche dans `images/`. À mettre à jour en même temps que `/links/`.
- Page d’événement : un dossier par soirée dans `evenements/` (page et fichier agenda `.ics`). Pour une nouvelle date, dupliquer le dernier dossier, puis mettre à jour les liens de l’accueil et de `/links/`. La page affiche seule « Événement terminé » après l’heure `data-fin`.
- Événements passés : cartes de la section `#passes` de `index.html`, la plus récente en premier. Chaque soirée a sa page dans `evenements/`, qui partage `evenements/soiree.css` et `evenements/soiree.js`. Après une soirée : dupliquer une de ces pages, ajouter la carte sur l’accueil et le lien dans « Les autres portails » des autres pages.
- Direction artistique : suit « Elysium / The Core Bible ». Le logo est `images/da/elysium-logo.svg` : ne jamais le recomposer au clavier ni remplacer son E par « Ξ ». Dans les textes, écrire « Elysium ».
