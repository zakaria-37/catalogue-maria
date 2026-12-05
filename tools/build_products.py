"""Construit data/products.json à partir du texte du PDF (pages.json).
Usage: python build_products.py <pages.json> <out products.json>"""
import json, re, sys, unicodedata

pages = json.load(open(sys.argv[1], encoding="utf-8"))

def fix_accents(t):
    X = "�"
    t = re.sub(rf"(?i)(sac) {X} (dos|main)", r"\1 à \2", t)
    t = t.replace(f"{X} confirmer", "à confirmer")
    t = t.replace(f" {X} ", " · ")
    t = re.sub(rf"(?i)(pi|bandouli){X}(ces|re)", r"\1è\2", t)
    t = t.replace(f"{X}cru", "écru").replace(f"R{X}f{X}rence", "Référence").replace(f"MOD{X}LE", "MODÈLE")
    return t.replace(X, "é")

for pg in pages:
    pg["text"] = fix_accents(pg["text"])

COLOR_PHRASE = {
    "noir / liseré bordeaux": "أسود / حواف عنابية",
    "rose transparent (motif chat)": "وردي شفاف (رسمة قطة)",
    "multicolore (bleu marine / noir / gris)": "متعدد الألوان (أزرق داكن / أسود / رمادي)",
    "rose poudré (vernis)": "وردي فاتح (لامع)",
    "rose imprimé fleuri": "وردي بنقوش زهرية",
    "rose imprimé floral": "وردي بنقوش زهرية",
    "blanc multicolore": "أبيض متعدد الألوان",
}
COLOR_WORD = {
    "noir": "أسود", "bleu marine": "أزرق داكن", "gris foncé": "رمادي داكن", "gris": "رمادي",
    "bordeaux": "عنابي", "rose": "وردي", "blanc": "أبيض", "vert fluo": "أخضر فسفوري", "camel": "جملي",
    "écru": "كريمي", "marron": "بني", "beige": "بيج", "doré": "ذهبي", "rouge": "أحمر",
    "bleu pétrole": "أزرق بترولي", "bleu chiné": "أزرق مبرقش", "rose imprimé": "وردي مطبوع",
    "bordeaux imprimé": "عنابي مطبوع", "damier marron": "مربعات بنية", "rose transparent": "وردي شفاف",
    "rayé rose": "مخطط وردي", "rayé noir": "مخطط أسود", "marron foncé": "بني داكن", "bleu": "أزرق",
}

def color_ar(c):
    k = c.lower().strip()
    if k in COLOR_PHRASE: return COLOR_PHRASE[k]
    parts = [p.strip() for p in k.split("/")]
    return " / ".join(COLOR_WORD.get(p, p) for p in parts)

CATS = [  # (motif dans le nom, catégorie)
    (r"premiers secours", "secours"),
    (r"isotherme", "isotherme"),
    (r"trousse|sac de toilette", "trousse"),
    (r"sac de voyage", "voyage"),
    (r"sac (à|a) main", "sac-a-main"),
    (r"sacoche", "sacoche"),
    (r"cartable", "cartable"),
    (r"sac (à|a) dos", "sac-a-dos"),
    (r"cabb?as?|tote bag", "cabas"),
]
CAT_AR = {"secours": "حقيبة إسعافات أولية", "isotherme": "حقيبة حافظة للحرارة", "trousse": "حقيبة أدوات الزينة",
          "voyage": "حقيبة سفر", "sac-a-main": "حقيبة يد", "sacoche": "حقيبة كتف", "cartable": "محفظة",
          "sac-a-dos": "حقيبة ظهر", "cabas": "حقيبة تسوق (كاباس)"}
QUAL_AR = [  # qualificatifs du nom -> arabe
    (r"classique", "كلاسيكية"),
    (r"\bpc\b", "للحاسوب"), (r"grand logo", "بشعار كبير"), (r"grand mod[eè]le|\bgm\b", "حجم كبير"),
    (r"petite? mod[eè]le", "حجم صغير"), (r"moyenne mod[eè]le", "حجم متوسط"), (r"(\d+)\s*(pi[eè]ces|pcs)", r"\1 قطع"),
    (r"homme", "للرجال"), (r"femme", "للنساء"), (r"voyage", "للسفر") , (r"poche avant zipp", "بجيب أمامي بسحاب"),
    (r"transparente", "شفافة"), (r"extention|extension", "قابلة للتوسيع"),
    (r"cabbas", "كاباس"),
]

def name_fr(n):
    n = re.sub(r"\s+", " ", n.replace("•", "·")).strip()
    n = n.lower()
    n = n.replace("modele", "modèle").replace("petite modèle", "petit modèle").replace("cabbas", "cabas").replace("cabba ", "cabas ")
    n = n.replace("moyenne modèle", "moyen modèle").replace("pieces", "pièces").replace("extention", "extensible").replace("pcs", "pièces").replace("sac a ", "sac à ")
    n = re.sub(r"\bpc\b", "PC", n)
    return n[0].upper() + n[1:]

def name_ar(n, cat):
    base = CAT_AR[cat]
    low = n.lower()
    quals = []
    for pat, ar in QUAL_AR:
        m = re.search(pat, low)
        if m:
            q = m.expand(ar) if "\\1" in ar else ar
            if q not in quals and not (cat == "voyage" and q == "للسفر") and not (cat == "cabas" and q == "كاباس"):
                quals.append(q)
    return " ".join([base] + quals)

def norm_ref(r):
    r = r.strip().upper()
    r = re.sub(r"^MB-\s*", "", r)
    r = re.sub(r"^(\d+)\s+(\d+)$", r"\1\2", r)          # "31 31" -> "3131"
    r = re.sub(r"^(\d+)(PM|GM|MM)$", r"\1 \2", r)        # "2024PM" -> "2024 PM"
    return "MB-" + re.sub(r"\s+", " ", r)

SUSPECT = []
def parse_price(txt, ref):
    t = txt.replace(" ", " ").replace("\xa0", " ")
    nums = [int(x.replace(" ", "")) for x in re.findall(r"\d[\d ]*\d|\d", t)]
    if not nums: return []
    if len(nums) == 1 and nums[0] < 200:
        SUSPECT.append((ref, txt.strip())); return []
    return nums

def slug(s):
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")

items, seen = [], {}
for pg in pages[1:-1]:
    t = pg["text"]
    lines = [l.strip() for l in t.split("\n") if l.strip()]
    model = int(re.sub(r"\D", "", lines[0]))
    nm = lines[1]
    ref = norm_ref(re.search(r"R.f.rence\s*(.+)", t).group(1))
    pm = re.search(r"Prix de gros\s*(.*)", t).group(1)
    color = re.search(r"Coloris\s*(.+)", t).group(1).strip()
    if not re.search(r"\d", pm):  # prix éventuellement après le coloris (ex. modèle 41)
        tail = re.search(r"Coloris.*\n(.+DA)", t)
        pm = tail.group(1) if tail else pm
    low = nm.lower()
    cat = next(c for pat, c in CATS if re.search(pat, low))
    pid = slug(ref)
    if pid in seen: pid = f"{pid}-m{model}"
    seen[pid] = 1
    items.append({
        "id": pid, "ref": ref, "model": model, "category": cat,
        "name": {"fr": name_fr(nm), "ar": name_ar(nm, cat)},
        "color": {"fr": color[0].upper() + color[1:], "ar": color_ar(color)},
        "price": parse_price(pm, ref),
        "image": f"images/produits/{pid}.webp", "imageHd": f"images/produits/{pid}-hd.webp",
        "page": pg["page"], "video": ""
    })

items.sort(key=lambda x: x["model"])
# table page -> id pour copier les images
json.dump({it["page"]: it["id"] for it in items}, open("pagemap.json", "w"))
for it in items:
    it.pop("page")
json.dump(items, open(sys.argv[2], "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(len(items), "produits")
print("prix suspects :", SUSPECT)
print("sans prix :", [i["ref"] for i in items if not i["price"]])
for i in items[:5] + items[20:24]: print(i["model"], i["ref"], i["category"], i["name"], i["color"], i["price"])
