# website-miro
Site mirolagueux.com : HTML, CSS et JavaScript sans compilation. Un envoi sur `main` déclenche la mise en ligne par Cloudflare.

- `index.html` (Accueil), `offre.html` (Services et tarifs), `demos.html` (Démos), `a-propos.html` (À propos) : le texte français est dans ces fichiers.
- `script.js` : textes anglais (objet `EN`), langue, tracé du parcours, page Démos.
- `styles.css` : couleurs en haut du fichier.
- `exemples/` : démos hébergées sur le site. Cadenassage : `exemples/cadenassage/` (français) et `exemples/lockout/` (anglais, attribut `data-en` dans `demos.html`). Pour mettre à jour, remplacer le dossier par un nouvel export HTML.
- L'en-tête, la section Contact et le pied de page sont identiques dans toutes les pages.
- Après un changement à `styles.css` ou `script.js`, augmenter le `?v=` dans toutes les pages.
- Référencement : `robots.txt`, `sitemap.xml` (ajouter chaque nouvelle page) et `_headers` (garde `exemples/` hors des moteurs de recherche). Titres et descriptions : français dans chaque HTML, anglais dans `script.js` (`*.meta.title`, `*.meta.desc`). Les données structurées (`ld+json`) reprennent les services de `offre.html`.
- Les liens internes sont sans `.html` (`/offre`), comme les adresses servies par Cloudflare.
