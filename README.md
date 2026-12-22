# website-miro
Site mirolagueux.com : HTML, CSS et JavaScript sans compilation. Un envoi sur `main` déclenche la mise en ligne par Cloudflare.

- `index.html`, `offre.html`, `demos.html` : le texte français est dans ces fichiers.
- `script.js` : textes anglais (objet `EN`), langue, mise en situation de l'accueil, page Démos.
- `styles.css` : couleurs et grille en haut du fichier (`--bleu`, `--croix`).
- `exemples/` : démos hébergées sur le site. La démo Cadenassage est intégrée par lien public.
- L'en-tête, la section Contact et le pied de page sont identiques dans les trois pages.
- Après un changement à `styles.css` ou `script.js`, augmenter le `?v=` dans les trois pages.
