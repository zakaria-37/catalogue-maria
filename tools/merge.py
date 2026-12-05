"""Copie les images détourées dans le site et écrit data/products.json.
Usage: python merge.py <site_dir>"""
import json, os, shutil, sys, glob
site = sys.argv[1]
here = os.path.dirname(os.path.abspath(__file__))
items = json.load(open(os.path.join(here, "products_pdf.json"), encoding="utf-8"))
pagemap = {int(k): v for k, v in json.load(open(os.path.join(here, "pagemap.json"))).items()}
dst = os.path.join(site, "images", "produits")

# anciens fichiers du site mariabag.com à conserver (modèles absents du PDF)
WEB_ONLY = [
    ("mb-1032", "MB-1032", "cartable", "Cartable", "محفظة", "Noir", "أسود", "mb-1032-noir"),
    ("mb-1016", "MB-1016", "sac-a-dos", "Sac à dos", "حقيبة ظهر", "Bleu foncé", "أزرق داكن", "mb-1016-bleu-fonce"),
    ("mb-335-1", "MB-335-1", "sacoche", "Sacoche", "حقيبة كتف", "Bleu", "أزرق", "mb-335-1-bleu"),
]
keep = set()
for pid, ref, cat, nfr, nar, cfr, car, old in WEB_ONLY:
    for suf in ("", "-hd"):
        src = os.path.join(dst, f"{old}{suf}.webp")
        if os.path.exists(src):
            os.replace(src, os.path.join(dst, f"{pid}{suf}.webp"))
        keep.add(f"{pid}{suf}.webp")
    items.append({"id": pid, "ref": ref, "model": 999, "category": cat, "name": {"fr": nfr, "ar": nar},
                  "color": {"fr": cfr, "ar": car}, "price": [], "image": f"images/produits/{pid}.webp",
                  "imageHd": f"images/produits/{pid}-hd.webp", "video": ""})

missing = []
for page, pid in pagemap.items():
    for suf in ("", "-hd"):
        src = os.path.join(here, "out", f"p{page:03d}{suf}.webp")
        if os.path.exists(src):
            shutil.copyfile(src, os.path.join(dst, f"{pid}{suf}.webp")); keep.add(f"{pid}{suf}.webp")
        else:
            missing.append((page, pid))

# supprimer les anciennes photos devenues inutiles
for f in glob.glob(os.path.join(dst, "*.webp")):
    if os.path.basename(f) not in keep:
        os.remove(f)

json.dump(items, open(os.path.join(site, "data", "products.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(len(items), "produits ;", len(keep), "images ; manquantes :", missing)
