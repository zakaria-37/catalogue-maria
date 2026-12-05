"""Détoure les photos produits du PDF et les pose sur fond blanc carré.
Usage: python cutout.py <pdfimg_dir> <out_dir> [pages...]"""
import sys, os, glob
from PIL import Image, ImageFilter
from rembg import remove, new_session

src, out = sys.argv[1], sys.argv[2]
pages = [int(p) for p in sys.argv[3:]] or list(range(2, 104))
os.makedirs(out, exist_ok=True)
session = new_session("isnet-general-use")
TOPCUT = {68: 0.5}
NO_WHITE = {68}          # produit sombre : retirer le marbre blanc      # pages où le logo reste : tout couper au-dessus
GOLD_FULL = {69}         # pages où retirer le doré sur toute la photo
NO_EDGE = {53, 54}       # pages où ignorer les morceaux touchant les bords (rideaux)

for p in pages:
    files = [f for f in glob.glob(os.path.join(src, f"p{p:03d}_*")) if f.endswith(".jpg")]
    if not files:
        print("no photo", p); continue
    im = Image.open(files[0]).convert("RGB")
    cut = remove(im, session=session, post_process_mask=True)  # RGBA
    alpha = cut.split()[-1]
    # nettoyer les petits résidus
    alpha = alpha.point(lambda a: 0 if a < 20 else a)
    # garder seulement le produit : le plus grand bloc dont le bas est dans la moitié basse
    import numpy as np
    from scipy import ndimage
    a = np.array(alpha)
    raw = a.copy()
    # retirer le logo doré du mur (partie haute de la photo)
    hsv = np.array(im.convert("HSV")).astype(int)
    H0 = a.shape[0]
    yy = np.arange(H0)[:, None]
    gold = (hsv[..., 0] >= 18) & (hsv[..., 0] <= 50) & (hsv[..., 1] > 50) & (hsv[..., 2] > 70) & (yy < H0 * (1.0 if p in GOLD_FULL else 0.5))
    gold = ndimage.binary_dilation(gold, iterations=4)
    a = np.where(gold, 0, a).astype(np.uint8)
    # si le logo du mur est détecté (grosse masse en haut), couper au "cou" le plus étroit entre logo et sac
    Hh, Ww = a.shape
    widths = (raw > 100).sum(axis=1)
    if widths[int(Hh * 0.03):int(Hh * 0.22)].max() > Ww * 0.1:
        plo, phi = int(Hh * 0.15), int(Hh * 0.45)
        peak = plo + int(np.argmax(widths[plo:phi]))
        hi = int(Hh * 0.6)
        if hi > peak + 5:
            seg = widths[peak:hi]
            neck = peak + int(np.argmin(seg))
            if seg.min() < widths[peak] * 0.85:
                a[:neck] = 0
    if p in NO_WHITE:
        a = np.where((hsv[..., 2] > 115), 0, a).astype(np.uint8)
    if p in TOPCUT:
        a[:int(a.shape[0] * TOPCUT[p])] = 0
    # couper les liaisons fines (crochet, anneau du logo) : érosion -> plus gros noyau en bas -> reconstruction
    k = max(6, int(a.shape[1] * 0.018))
    m = a > 60
    core = ndimage.binary_erosion(m, iterations=k)
    clab, cn = ndimage.label(core)
    if cn >= 1:
        csz = ndimage.sum(core, clab, range(1, cn + 1))
        cobj = ndimage.find_objects(clab)
        H1 = a.shape[0]
        ccands = [i for i in range(cn) if cobj[i][0].stop > H1 * 0.55] or list(range(cn))
        cmain = max(ccands, key=lambda i: csz[i])
        keepc = [i for i in ccands if i == cmain or (csz[i] > csz[cmain] * 0.08 and cobj[i][0].stop > cobj[cmain][0].start)]
        region = ndimage.binary_dilation(np.isin(clab, [i + 1 for i in keepc]), iterations=k + 4) & m
        # rattacher les fines parties du sac (bretelles, poignées) qui touchent la région, sous le haut du noyau principal
        top = max(0, cobj[cmain][0].start - int(H1 * 0.06))
        thin = m.copy(); thin[:top] = False
        tl, tn = ndimage.label(thin | region)
        ids = set(np.unique(tl[region])) - {0}
        region = np.isin(tl, list(ids)) & m
        a = np.where(region, a, 0).astype(np.uint8)
    lab, n = ndimage.label(ndimage.binary_closing(a > 60, iterations=3))
    if n > 1:
        H = a.shape[0]
        sizes = ndimage.sum(np.ones_like(a), lab, range(1, n + 1))
        objs = ndimage.find_objects(lab)
        Wd = a.shape[1]
        cands = [i for i in range(n) if objs[i][0].stop > H * 0.55 and not (p in NO_EDGE and (objs[i][1].start < Wd * 0.02 or objs[i][1].stop > Wd * 0.98))] or list(range(n))
        main = max(cands, key=lambda i: sizes[i])
        mtop = objs[main][0].start
        keep = {main + 1}
        # autres pièces du même produit (ex. trousses 2 pièces) : assez grosses et au même niveau
        for i in cands:
            if i != main and sizes[i] > sizes[main] * 0.08 and objs[i][0].stop > mtop:
                keep.add(i + 1)
        mask = np.isin(lab, list(keep))
        mask = ndimage.binary_dilation(mask, iterations=2)
        a = np.where(mask, a, 0).astype(np.uint8)
    alpha = Image.fromarray(a)
    cut.putalpha(alpha)
    bbox = alpha.getbbox()
    if not bbox:
        print("empty mask", p); continue
    cut = cut.crop(bbox)
    # canevas carré blanc avec marge
    side = int(max(cut.size) * 1.18)
    canvas = Image.new("RGB", (side, side), "white")
    # ombre douce au sol
    shadow = Image.new("L", (side, side), 0)
    sw, sh = int(cut.width * 0.8), max(8, int(cut.height * 0.05))
    from PIL import ImageDraw
    ox, oy = (side - cut.width) // 2, (side - cut.height) // 2
    ImageDraw.Draw(shadow).ellipse([ (side - sw)//2, oy + cut.height - sh//2, (side + sw)//2, oy + cut.height + sh//2 ], fill=60)
    shadow = shadow.filter(ImageFilter.GaussianBlur(max(4, sh)))
    canvas.paste(Image.new("RGB", (side, side), (0, 0, 0)), (0, 0), shadow)
    canvas.paste(cut, (ox, oy), cut)
    hd = canvas.resize((1080, 1080), Image.LANCZOS)
    hd.save(os.path.join(out, f"p{p:03d}-hd.webp"), "WEBP", quality=82, method=6)
    hd.resize((420, 420), Image.LANCZOS).save(os.path.join(out, f"p{p:03d}.webp"), "WEBP", quality=80, method=6)
    print("ok", p, flush=True)
