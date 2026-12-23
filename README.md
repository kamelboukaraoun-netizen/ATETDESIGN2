# ATETDESIGN2

Nouvelle version du site [ATET Design](https://atetdesignalgerie.com/), cuisines équipées sur mesure en Algérie.

Site statique, sans installation ni compilation.

- `index.html` : textes et structure
- `assets/style.css` : apparence
- `assets/app.js` : numéro WhatsApp, teintes, photos du salon, formulaire
- `assets/img/` : images d'ambiance générées par IA, à remplacer par vos réalisations

## Voir le site en local

    python3 -m http.server 8000

Puis ouvrir http://localhost:8000.

## Publier

Avec GitHub Pages : Settings > Pages > Deploy from a branch > `main` > `/ (root)`.

Les photos du salon sont chargées depuis l'hébergement du site actuel. Copiez-les dans
`assets/img/` et adaptez `BASE` dans `assets/app.js` avant de fermer cet hébergement.
