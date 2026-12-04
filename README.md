# Portfolio — Tsilavo Mahasahy RAKOTOBE

Portfolio et CV en ligne d’un administrateur réseau & système (FR / EN). Site statique : HTML5, CSS3, JavaScript ES modules et données JSON, sans dépendance ni base de données.

- Contenu : `data/*.json` (français) et `data/en/*.json` (anglais).
- CV PDF : `assets/documents/cv.pdf` et `cv-en.pdf`, générés depuis `cv.html` (voir plus bas).

## Démarrage local

Dans le dossier du projet, lancer `python -m http.server 8000` (ou `py -m http.server 8000` sur Windows), puis ouvrir http://localhost:8000. Ne pas ouvrir directement index.html en file://, les modules et fetch JSON nécessitent HTTP.

## Personnalisation

Modifier les six fichiers `data/*.json`. Remplacer `assets/images/portrait.svg`, `assets/documents/cv.pdf` et les liens dans index.html. Mettre à jour aussi les métadonnées HTML, l'introduction de secours et le titre. Le fournisseur de données est isolé dans assets/js/providers/json-provider.js ; un fournisseur Supabase pourra implémenter get(resource) plus tard.

## Hébergement

GitHub : créer un dépôt public, pousser sur main, puis Settings > Pages > Source > GitHub Actions. Le workflow inclus publie le site. Cloudflare Pages : connecter le dépôt, sélectionner main, framework None, aucune commande de build, dossier de sortie `.`. Les chemins relatifs supportent les URL de dépôt GitHub Pages. Les URL de secours sont distinctes, aucun basculement automatique. `_headers` est spécifique à Cloudflare Pages. HTTPS dépend des plateformes.

La démonstration bloque l'indexation volontairement via robots.txt ; avant publication réelle, autoriser les robots, ajouter URL canonique, sitemap.xml et métadonnées Open Graph avec l'adresse réelle. Aucune donnée privée dans un dépôt public. Le CV PDF est à maintenir séparément des JSON.

## Régénérer le CV PDF

Le CV est généré à partir de `cv.html` (mêmes données `data/*.json` que le site). Lancer le serveur local, puis :

`"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --headless --virtual-time-budget=5000 --no-pdf-header-footer --print-to-pdf="assets\documents\cv.pdf" http://localhost:8000/cv.html`

Version anglaise (données dans `data/en/`) : même commande avec `--print-to-pdf="assets\documents\cv-en.pdf" "http://localhost:8000/cv.html?lang=en"`.

Ou ouvrir http://localhost:8000/cv.html dans le navigateur, Ctrl + P, « Enregistrer au format PDF », sans en-têtes ni pieds de page.
