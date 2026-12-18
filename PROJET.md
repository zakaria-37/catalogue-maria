# Catalogue Maria Bag : résumé du projet (pour reprendre dans une nouvelle session)

## Liens

- Site en ligne : https://catalogue-maria.onrender.com
- Code (GitHub) : https://github.com/zakaria-37/catalogue-maria (branche `main`)
- Hébergement : Render, site statique `catalogue-maria`. Chaque push sur `main` le redéploie en 1 à 2 minutes.
- Site de la marque (référence pour le style) : https://mariabag.com

## Le besoin

Maria Bag est un fabricant algérien de bagagerie (sacs à dos, cartables, cabas, trousses…). La vente se fait uniquement en gros.
Le catalogue en ligne sert pendant une foire de 9 jours. Les clients scannent un QR code, parcourent les modèles et regardent la vidéo d'un produit. Pour commander, ils écrivent au commercial sur WhatsApp.

- Style : noir et blanc, classique et élégant, logo Maria Bag.
- Langues : français et arabe (le site passe de gauche à droite en arabe).
- WhatsApp du commercial : 0549 69 16 54, réglé dans `assets/js/config.js`.
- Pas de base de données : tout le contenu est dans `data/products.json`.

## État actuel (5 décembre 2026)

> **Remise à zéro le 5 décembre :** le catalogue ne contient plus que les **26 produits** qui ont une vidéo de montage Maria Bag. Les 84 autres modèles du PDF et leurs photos ont été supprimés à la demande du client. Ils restent dans l'historique Git (commit `da189e5`) si besoin. Les paragraphes ci-dessous sur les 105 modèles décrivent l'état d'avant cette remise à zéro.

- **105 modèles** avec leur référence, leur prix de gros, une photo sur fond blanc (miniature de 420 px et version HD de 1080 px) et un nom en français et en arabe. Ils sont rangés en 9 catégories : sac-a-dos, cartable, sac-a-main, cabas, trousse, isotherme, voyage, sacoche, secours.
- 102 modèles viennent du PDF catalogue « cataaa (1).pdf ». Les 3 autres viennent de l'ancien site mariabag.com : MB-1032, MB-1016 et MB-335-1.
- **110 modèles** depuis le 5 décembre : 5 nouveaux ont été ajoutés (MB-345-2, MB-2032, MB-0419, MB-2401 et MB SPORT 2026 GM, ce dernier dans la catégorie voyage).
- **26 produits ont une vidéo de montage Maria Bag** (MP4 vertical 720p, de 0,6 à 4,2 Mo). Chaque fichier porte l'id du produit : `videos/<id>.mp4`. Les 6 anciennes vidéos ont été supprimées. L'intro noire du montage (logo, 2,8 s ; 4,3 s pour MB SPORT) est coupée dans les versions du site : la vidéo démarre directement sur le produit. Le lecteur est un cadre 9:16 arrondi, sans barre de contrôle, avec un bouton son ; un toucher sur la vidéo la met en pause.
  Ces 26 produits ont aussi une nouvelle photo (sur le fond d'origine du studio, non détourée), une couleur mise à jour et une description FR/AR.
  Liste : MB-341_2, MB-G515 (la vidéo affiche « J515 »), MB-345-2, MB-G518, MB-380, MB-379, MB-G514, MB-041, MB-2032, MB-027, MB-378, MB-2042, MB-2043, MB-324, MB-0419, MB-726 GM, MB-726 PM, MB-2455, MB-2029 (prix passé à 1 200 DA), MB-2401, MB-2467, MB-1228, MB-0626, MB-2021, MB-2033, MB SPORT 2026 GM, MB-391 en bleu marine et en kaki (id `mb-391-kaki`), ajoutés ensuite, puis MB-392 (bleu marine, 500 DA) et MB-392 B (noir, 400 DA), MB-392 N (noir, 350 DA) et IC0036-1 (noir aspect cuir, 350 DA) , MB-410 (noir, 250 DA), MB-411 (bleu marine, 350 DA) , MB-412 (bleu marine et noir verni, 350 DA), puis les sacs isothermes MB03 (bleu marine, 1000 DA) , MB04 (vert anis, 1000 DA), MB05 (chaud et froid, bleu marine, 1000 DA) et MB08 (thermique chaud et froid, vert anis, 1000 DA), puis le sac de voyage MB-2042-1 (noir, 1200 DA) et le sac de sport MB140 (noir, 1400 DA), puis MB SPORT GM 2026 (1300 DA), MB014 (1100 DA) et le sac à dos MB-1226 (1800 DA), MB1213 (1300 DA) et 2024 PM (1500 DA) : 46 fiches, puis suppression de l’ancien MB SPORT 2026 GM (2000 DA), puis MB-020 (trousse vieux rose, 450 DA), MB-026 (trousse vernie nude, 550 DA), MB-029 (trousse à carreaux, 550 DA), MB-475 (trousse dorée, 450 DA), MB-035 (trousse écru et noir, 450 DA), MB036 (trousse rose et noir, 450 DA) et MB-021 (trousse noire, 400 DA) et MB-332-1 (trousse noire, 300 DA), MB-392 kaki (500 DA) et la trousse médicale MB-078 (700 DA), puis MB025 (550 DA), MB024 (700 DA), MB047 (450 DA) et MB-322-1 (350 DA), MB-322-1 kaki (350 DA), MB-035 taupe (450 DA), MB023 (450 DA) et les sacoches ordinateur MB1033 (1400 DA), MB5957 (950 DA), MB337 et MB335 (850 DA) ; le sac cabas MB097 (850 DA) ; le sac femme MB096 (750 DA) ; le sac femme effet croco AD27 (2200 DA, clics de boutons + musique douce) ; les tote bags MB098, MB095 et MB094 (900 DA) ; la trousse MB377 (350 DA) ; le sac multifonction porte-costume MB2026-1 (2700 DA, vidéo musique seule) ; le set de 3 trousses MB-053-L3 (120/170/220 DA) ; les sacs à main MB091, MB087, MB085, MB090, MB092, MB089, MB084, MB086 (780 DA), MB103, MB101 et la pochette MB109 (800 DA) ; nouvelles vidéos et photos pour MB-378, MB-391 et MB-392 kaki  ; le sac de voyage 2024 GM (1700 DA) ; nouvelles photo et vidéo pour MB-726 PM ; le sac de sport MB-326 (750 DA) ; le sac femme Venise AD29 (bordeaux, 2200 DA, promo ; une seule photo et vidéo) ; le sac femme Monaco AD30 (2200 DA, promo ; photo et vidéo à venir) : 90 fiches au total.
- Chaque page produit affiche : « Ce modèle existe aussi en d'autres couleurs » (texte `otherColors` dans `assets/js/config.js`).
- La page produit montre la vidéo en format portrait. Elle démarre automatiquement, sans le son. Elle affiche aussi la référence, le prix et un bouton WhatsApp avec un message déjà rempli (référence, couleur, prix, lien du produit).
- `qr.html` est la page à imprimer pour le stand : un grand QR code vers le catalogue et une étiquette avec QR code par produit.
- Le site garde le catalogue en cache hors ligne (`sw.js`, version `mb-v70`), ce qui aide quand le réseau de la foire est faible.

## Points en attente

1. **Prix différents entre les vidéos et le catalogue** (le catalogue n'a pas été modifié) :
   - MB-1226 et MB-3131 : 2 200 DA dans la vidéo, 2 000 DA dans le catalogue.
   - Black Star : 950 DA dans la vidéo. Dans le catalogue, MB-337, MB-335 marron et MB-1230 sont à 850 DA.
   - MB-726 PM : la vidéo annonce 1 800 DA (prix du grand modèle), le catalogue affiche 1 500 DA.
   - MB-1016 : 1 000 DA dans la vidéo, « sur demande » dans le catalogue.
2. **Numéro WhatsApp** : le site utilise le 0549 69 16 54. Le PDF indique aussi le 0550 57 50 93. C'est au client de choisir.
3. **Sans prix**, donc affichés « Prix de gros sur demande » (choix du client) : MB-2029, MB-2020_1, MB-095, MB-078, MB-2468, MB-1032, MB-1016, MB-335-1.
4. Les photos de MB-1032, MB-1016 et MB-335-1 (venues de l'ancien site) ont encore un **fond noir**. Il faudrait les détourer en fond blanc comme les autres.
5. D'autres vidéos sont à venir : le client envoie un fichier MP4 et on l'associe aux références concernées.

## Méthodes de travail

### Ajouter une vidéo

ffmpeg n'est pas installé sur le PC. On utilise celui du paquet Python `imageio-ffmpeg` (`python -c "import imageio_ffmpeg;print(imageio_ffmpeg.get_ffmpeg_exe())"`).

```
ffmpeg -i "source.mp4" -vf "scale=720:-2" -c:v libx264 -crf 30 -preset slow -profile:v main -pix_fmt yuv420p -c:a aac -b:a 64k -ac 1 -movflags +faststart videos/nom.mp4
```

Utilisez `-crf 33` si le fichier dépasse 4 Mo. Ensuite, mettez `"video": "videos/nom.mp4"` dans les produits concernés de `data/products.json`, puis faites un commit et un push.
Pour reconnaître les modèles, faites une planche de miniatures de la vidéo (`-vf "fps=1/3,scale=180:-2,tile=6x2"`) et comparez-la aux photos de `images/produits/`. Les vidéos affichent souvent la référence et le prix à l'écran.

### Photos sur fond blanc (scripts dans `tools/`)

- `cutout.py <dossier_images_pdf> <dossier_sortie> [pages]` détoure les photos avec rembg (modèle `isnet-general-use`) et supprime le logo doré du mur. Il produit des WebP sur fond blanc, en 1080 px et en 420 px.
- `build_products.py <pages.json> <sortie.json>` lit le texte du PDF : références, prix, catégories, noms et couleurs en français et en arabe.
- `merge.py <dossier_site>` copie les images dans `images/produits/` et écrit `data/products.json`.

Les dépendances sont `pypdf`, `rembg`, `onnxruntime`, `pillow`, `numpy` et `scipy`. Lancez Python avec `-X utf8` sous Windows.

### Tester en local

```
python -m http.server 8765
```

Lancez-la depuis le dossier du projet, puis ouvrez http://localhost:8765. Pour forcer la mise à jour du cache chez les visiteurs après une grosse modification, changez `VERSION` dans `sw.js`.

Voir aussi `README.md` pour la structure des fichiers et le format d'un produit.

## Page d’accueil et ouverture

- Ouverture de 4 s à la première visite de chaque session : l’insigne Maria Bag se dessine, le nom apparaît, puis « Catalogue officiel ». Un toucher la passe. Code dans `index.html` (`#splash`) et `style.css`.
- Accueil structuré : en-tête (logo, Catalogue, langue) ; hero (titre, 2 boutons, chiffres clés, mosaïque de 4 produits) ; « Choisissez une gamme » (une tuile par catégorie, qui filtre le catalogue) ; catalogue (filtres, recherche, grille) ; bande noire « Commandez en 3 étapes » avec personnalisation, points de vente et WhatsApp ; pied de page.
- Textes FR/AR dans `config.js`. Les produits de la mosaïque se changent dans `app.js` (liste `pick`).

- Correction : les références 2021 et 2455 (sacs à dos, 1200 DA) étaient inversées ; photos, vidéos et descriptions échangées.

## Promotion foire (déc. 2026)
- Champ `"promo": true` dans `data/products.json` (32 modèles avec 2024 GM et MB-326 ; MB-G518 et MB-324 exclus).
- Badge « PROMO » sur la carte, filtre « Promos foire », encadré sur la fiche : -5 % de 50 à 99 pièces, -10 % dès 100 pièces, modèles combinables.
- Pour retirer la promo après la foire : supprimer les champs `promo` (le filtre disparaît tout seul).

## Vidéo automatique au scan du QR code (18 déc. 2026)
- Fiche ouverte par le scan du QR code (pas de page précédente du catalogue) ou avec `?qr=1` : la vidéo démarre seule, sans le son (règle des téléphones) ; un toucher sur la vidéo ou le haut-parleur active le son.
- Fiche ouverte depuis le catalogue : la vidéo reste au toucher de « ▶ ».
