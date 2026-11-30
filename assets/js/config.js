/* ===== Réglages du catalogue — modifiez ici ===== */
window.CONFIG = {
  // Numéro WhatsApp du commercial, format international sans "+" ni "0" initial
  whatsapp: "213549691654",
  whatsappDisplay: "0549 69 16 54",
  // Adresse publique du catalogue (utilisée dans les messages WhatsApp et les QR codes)
  siteUrl: "https://catalogue-maria.onrender.com",
  email: "contact@mariabag.com",
  website: "https://mariabag.com",
  // Ordre d'affichage des catégories (filtres)
  categories: ["sac-a-dos", "cartable", "sac-a-main", "cabas", "trousse", "isotherme", "voyage", "sacoche", "secours"]
};

/* ===== Textes FR / AR ===== */
window.I18N = {
  fr: {
    dir: "ltr",
    switchTo: "العربية",
    eyebrow: "Fabricant de sacs à dos · Algérie",
    heroTitle: "Le catalogue<br>Maria Bag.",
    heroText: "20 ans d’expérience dans la fabrication de sacs à dos et les créations personnalisées. Touchez un modèle pour voir sa vidéo et commander sur WhatsApp.",
    wholesale: "Vente en gros et super gros uniquement.",
    search: "Rechercher une référence…",
    all: "Tous",
    cat: { "sac-a-dos": "Sac à dos", "cartable": "Cartable", "sacoche": "Sacoche", "sac-a-main": "Sac à main", "cabas": "Cabas", "trousse": "Trousse de toilette", "isotherme": "Sac isotherme", "voyage": "Sac de voyage", "secours": "Premiers secours" },
    cats: { "sac-a-dos": "Sacs à dos", "cartable": "Cartables", "sacoche": "Sacoches", "sac-a-main": "Sacs à main", "cabas": "Cabas", "trousse": "Trousses", "isotherme": "Isothermes", "voyage": "Voyage", "secours": "Premiers secours" },
    models: n => `${n} modèle${n > 1 ? "s" : ""}`,
    noResult: "Aucun modèle ne correspond à votre recherche.",
    price: "Prix de gros sur demande",
    priceLabel: "Prix de gros",
    currency: "DA",
    model: "Modèle",
    order: "Commander sur WhatsApp",
    ask: "Demander le prix",
    back: "← Retour au catalogue",
    color: "Couleur",
    reference: "Référence",
    category: "Catégorie",
    custom: "Personnalisation possible : gabarit, design et votre logo gravé sur le sac.",
    desc: c => `${c} fabriqué par Maria Bag, avec 20 ans de savoir-faire. Disponible en gros et super gros.`,
    playVideo: "Voir la vidéo",
    videoSoon: "Vidéo bientôt disponible",
    others: "Autres modèles",
    notFound: "Ce modèle est introuvable.",
    waMsg: (p, url) => `Bonjour Maria Bag, je suis intéressé(e) par le modèle ${p.ref} (${p.nameLabel} – ${p.colorLabel})${p.priceLabel ? ' à ' + p.priceLabel : ''}.\nQuantité souhaitée : \n${url}`,
    waGeneral: "Bonjour Maria Bag, je souhaite recevoir votre catalogue de gros.",
    contact: "Une question ? Un projet personnalisé ?",
    footer: "Vente en gros uniquement · El Harrach · El Eulma · Bab Ezzouar · El Hamiz"
  },
  ar: {
    dir: "rtl",
    switchTo: "Français",
    eyebrow: "مصنع حقائب الظهر · الجزائر",
    heroTitle: "كتالوج<br><span dir=\"ltr\">Maria Bag.</span>",
    heroText: "20 سنة من الخبرة في صناعة حقائب الظهر والتصاميم حسب الطلب. اضغط على أي موديل لمشاهدة الفيديو والطلب عبر واتساب.",
    wholesale: "البيع بالجملة ونصف الجملة فقط.",
    search: "ابحث عن مرجع…",
    all: "الكل",
    cat: { "sac-a-dos": "حقيبة ظهر", "cartable": "محفظة", "sacoche": "حقيبة كتف", "sac-a-main": "حقيبة يد", "cabas": "كاباس", "trousse": "حقيبة أدوات الزينة", "isotherme": "حقيبة حافظة للحرارة", "voyage": "حقيبة سفر", "secours": "إسعافات أولية" },
    cats: { "sac-a-dos": "حقائب الظهر", "cartable": "المحافظ", "sacoche": "حقائب الكتف", "sac-a-main": "حقائب اليد", "cabas": "كاباس", "trousse": "أدوات الزينة", "isotherme": "حافظة للحرارة", "voyage": "السفر", "secours": "إسعافات أولية" },
    models: n => `${n} موديل`,
    noResult: "لا يوجد موديل مطابق لبحثك.",
    price: "سعر الجملة عند الطلب",
    priceLabel: "سعر الجملة",
    currency: "دج",
    model: "موديل",
    order: "اطلب عبر واتساب",
    ask: "اطلب السعر",
    back: "→ العودة إلى الكتالوج",
    color: "اللون",
    reference: "المرجع",
    category: "الفئة",
    custom: "إمكانية التخصيص: المقاس، التصميم وطباعة شعارك على الحقيبة.",
    desc: c => `${c} من صنع Maria Bag بخبرة 20 سنة. متوفر بالجملة ونصف الجملة.`,
    playVideo: "شاهد الفيديو",
    videoSoon: "الفيديو قريبًا",
    others: "موديلات أخرى",
    notFound: "هذا الموديل غير موجود.",
    waMsg: (p, url) => `السلام عليكم Maria Bag، أنا مهتم بالموديل ${p.ref} (${p.nameLabel} – ${p.colorLabel})${p.priceLabel ? ' بسعر ' + p.priceLabel : ''}.\nالكمية المطلوبة: \n${url}`,
    waGeneral: "السلام عليكم Maria Bag، أريد الحصول على كتالوج الجملة.",
    contact: "سؤال؟ مشروع حسب الطلب؟",
    footer: "البيع بالجملة فقط · الحراش · العلمة · باب الزوار · الحميز"
  }
};
