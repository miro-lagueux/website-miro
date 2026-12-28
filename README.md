# website-miro
Site mirolagueux.com : HTML, CSS et JavaScript sans compilation. Un envoi sur `main` déclenche la mise en ligne par Cloudflare.

- `index.html` (Accueil), `offre.html` (Services et tarifs), `demos.html` (Démos), `a-propos.html` (À propos) : le texte français est dans ces fichiers.
- `en/` : la version anglaise, en vraies pages : `en/index.html`, `en/services.html`, `en/demos.html`, `en/about.html`. Tout changement de texte en français se fait aussi dans la page anglaise correspondante.
- `script.js` : menu, tracé du parcours, page Démos. Aucun texte à traduire.
- `styles.css` : couleurs en haut du fichier.
- `exemples/` : démos hébergées sur le site. Cadenassage : `exemples/cadenassage/` (français) et `exemples/lockout/` (anglais, utilisé par `en/demos.html`). Pour mettre à jour, remplacer le dossier par un nouvel export HTML.
- L'en-tête, la section Contact et le pied de page sont identiques dans toutes les pages.
- Après un changement à `styles.css` ou `script.js`, augmenter le `?v=` dans toutes les pages.
- Référencement : `robots.txt`, `sitemap.xml` (ajouter chaque nouvelle page) et `_headers` (garde `exemples/` hors des moteurs de recherche). Titres, descriptions et données structurées (`ld+json`) sont dans chaque page HTML. Chaque page pointe vers sa version dans l'autre langue (`hreflang`), aussi dans `sitemap.xml`.
- Les liens internes sont sans `.html` (`/offre`), comme les adresses servies par Cloudflare.
- `wrangler.jsonc` : configuration de publication Cloudflare (le bloc `previews` permet l'aperçu des PR). `.assetsignore` : fichiers du dépôt à ne pas publier.
