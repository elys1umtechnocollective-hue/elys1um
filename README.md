# Site Elysium Collective

Site statique d'une page : tout est dans `index.html`.

- Hébergement : Netlify, branché sur ce dépôt GitHub. Chaque modification poussée sur la branche `main` est publiée automatiquement en 1 minute environ.
- Modifier le site : demander à Claude dans le projet « Elysium system », qui modifie `index.html` et pousse la modification.
- Photos (section Fragments) : un dossier par soirée dans `images/`, avec une grande version et une miniature `-s` par photo.
- Page de liens pour la bio Instagram : `links/index.html`, en ligne sur `/links/`. Mettre à jour le lien Shotgun à chaque nouvel événement.
- Prochain événement : section `#agenda` de `index.html` et bouton de l’accueil, affiche dans `images/`. À mettre à jour en même temps que `/links/`.
- Page d’événement : un dossier par soirée dans `evenements/` (page et fichier agenda `.ics`). Pour une nouvelle date, dupliquer le dernier dossier, puis mettre à jour les liens de l’accueil et de `/links/`. La page affiche seule « Événement terminé » après l’heure `data-fin`.
- Événements passés : section `#passes` de `index.html`, le plus récent en premier. Y déplacer chaque soirée une fois terminée.
- Direction artistique : suit « Elysium / The Core Bible ». Le logo est `images/da/elysium-logo.svg` : ne jamais le recomposer au clavier ni remplacer son E par « Ξ ». Dans les textes, écrire « Elysium ».
