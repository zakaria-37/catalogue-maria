# Catalogue Maria Bag

Site statique (HTML/CSS/JS, sans base de données) en français et en arabe, avec la commande par WhatsApp.
Il est hébergé sur Render : https://catalogue-maria.onrender.com. Chaque `git push` sur `main` le redéploie automatiquement.

## Structure

```
index.html            → page catalogue (grille, filtres, recherche)
produit.html          → page produit (?ref=MB-3131) : vidéo, détails, bouton WhatsApp
qr.html               → QR codes à imprimer pour le stand (général + un par produit)
data/products.json    → LA liste des produits (le seul fichier à modifier pour le contenu)
assets/js/config.js   → numéro WhatsApp, adresse du site, textes FR/AR
assets/js/app.js      → logique du site
assets/css/style.css  → design noir et blanc
images/produits/      → photos sur fond blanc (miniature 420 px + version HD 1080 px)
videos/               → petites vidéos MP4 (optionnel, voir plus bas)
sw.js                 → cache hors ligne (réseau faible en foire)
```

## Ajouter un produit

1. Mettez les photos sur fond blanc dans `images/produits/` : `mb-xxxx.webp` (environ 420 px) et `mb-xxxx-hd.webp` (environ 1080 px).
2. Ajoutez une ligne dans `data/products.json` :

```json
{ "id": "mb-xxxx", "ref": "MB-XXXX", "model": 104, "category": "sac-a-dos",
  "name": { "fr": "Sac à dos PC", "ar": "حقيبة ظهر للحاسوب" },
  "color": { "fr": "Noir", "ar": "أسود" },
  "price": [1500],
  "image": "images/produits/mb-xxxx.webp", "imageHd": "images/produits/mb-xxxx-hd.webp",
  "video": "" }
```

- `id` doit être unique, en minuscules. Il sert d'adresse à la page : `produit.html?id=mb-xxxx`.
- `price` est le prix de gros en DA. Mettez `[]` pour afficher « Prix de gros sur demande », ou plusieurs prix pour un lot, par exemple `[120, 170]`.
- `category` peut valoir `sac-a-dos`, `cartable`, `sac-a-main`, `cabas`, `trousse`, `isotherme`, `voyage`, `sacoche` ou `secours`. Pour une nouvelle catégorie, ajoutez son nom dans `assets/js/config.js` (rubriques `cat`, `cats` et `categories`, en FR et en AR).
- `description` est facultative : `"description": { "fr": "…", "ar": "…" }`. Sans elle, un texte standard s'affiche.

3. Faites un commit puis un push : Render met le site en ligne en 1 à 2 minutes.

Vous pouvez aussi modifier `products.json` directement sur github.com, avec le bouton ✏️.

## Ajouter une vidéo

Remplissez le champ `video` du produit avec l'une de ces deux options :
- **YouTube** (conseillé, illimité et gratuit) : publiez la vidéo en mode « non répertorié », puis collez son lien, par exemple `https://youtu.be/XXXXXXXXXXX` ou `https://youtube.com/shorts/XXXXXXXXXXX`.
- **Fichier MP4** dans `videos/` : `"video": "videos/mb-3131.mp4"`. Limitez-vous à 15–30 s, 720p et **moins de 3 Mo** par vidéo. Ne mettez pas beaucoup de vidéos lourdes sur GitHub.

Pour compresser une vidéo avec ffmpeg :
```
ffmpeg -i original.mp4 -vf "scale=-2:720" -c:v libx264 -crf 28 -preset slow -an -movflags +faststart videos/mb-3131.mp4
```

## Le jour de la foire

- Imprimez `qr.html` : le grand QR code pour le stand, les petites étiquettes à côté des produits.
- Testez sur un téléphone en 4G, sans Wi-Fi.
- Le numéro WhatsApp se change dans `assets/js/config.js`.
