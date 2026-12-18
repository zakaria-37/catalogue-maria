(function () {
  "use strict";
  const C = window.CONFIG, I = window.I18N;

  /* ---------- Langue ---------- */
  const params = new URLSearchParams(location.search);
  let lang = params.get("lang") || localStorage.getItem("mb-lang") || "fr";
  if (!I[lang]) lang = "fr";
  localStorage.setItem("mb-lang", lang);
  const T = I[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = T.dir;

  const $ = (s, el = document) => el.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const waLink = text => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(text)}`;
  const productUrl = p => `${C.siteUrl}/produit.html?id=${encodeURIComponent(p.id)}`;
  const fmt = n => n.toLocaleString("fr-FR").replace(/ |\s/g, " ");
  const priceText = p => (p.price && p.price.length) ? p.price.map(fmt).join(" / ") + " " + T.currency : "";
  const enrich = p => ({
    ...p,
    catLabel: T.cat[p.category] || p.category,
    nameLabel: (p.name && (p.name[lang] || p.name.fr)) || T.cat[p.category] || p.category,
    colorLabel: p.color[lang] || p.color.fr,
    priceLabel: priceText(p)
  });

  const WA_ICON = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.4-1.5-.9-.8-1.5-1.8-1.6-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4c-1-1.6-1.5-3.4-1.5-5.2 0-5.4 4.4-9.8 9.8-9.8 2.6 0 5.1 1 6.9 2.9 1.8 1.8 2.9 4.3 2.9 6.9 0 5.4-4.4 9.8-9.8 9.8zm8.3-18.1C18.1 1.5 15.1.2 12 .2 5.5.2.2 5.5.2 12c0 2.1.5 4.1 1.6 5.9L.1 24l6.3-1.6c1.7.9 3.7 1.4 5.6 1.4 6.5 0 11.8-5.3 11.8-11.8 0-3.2-1.2-6.1-3.5-8.3z"/></svg>';

  /* ---------- En-tête / pied de page communs ---------- */
  function shell() {
    const other = lang === "fr" ? "ar" : "fr";
    $("#header").innerHTML = `
      <div class="wrap header-inner">
        <a href="index.html" class="logo" aria-label="Maria Bag"><img src="images/logo.svg" alt="Maria Bag"></a>
        <nav class="header-nav">
          ${$("#catalogue") ? `<a href="#catalogue" class="nav-link">${T.navCatalogue}</a>` : `<a href="index.html#catalogue" class="nav-link">${T.navCatalogue}</a>`}
          <button class="lang-btn" type="button" data-lang="${other}">${T.switchTo}</button>
        </nav>
      </div>`;
    $(".lang-btn").addEventListener("click", e => {
      localStorage.setItem("mb-lang", e.currentTarget.dataset.lang);
      const p = new URLSearchParams(location.search); p.delete("lang");
      location.search = p.toString();
    });
    $("#footer").innerHTML = `
      <div class="wrap footer-inner">
        <div>
          <p class="footer-title">${T.contact}</p>
          <a class="footer-wa" href="${waLink(T.waGeneral)}" target="_blank" rel="noopener">${WA_ICON}<span dir="ltr">${C.whatsappDisplay}</span></a>
          <p class="muted"><a href="mailto:${C.email}">${C.email}</a> · <a href="${C.website}" target="_blank" rel="noopener">mariabag.com</a></p>
        </div>
        <p class="muted small">${T.footer}<br>© ${new Date().getFullYear()} Maria Bag</p>
      </div>`;
    const fab = document.createElement("a");
    fab.className = "wa-fab"; fab.href = waLink(T.waGeneral); fab.target = "_blank"; fab.rel = "noopener";
    fab.setAttribute("aria-label", "WhatsApp"); fab.innerHTML = WA_ICON;
    if (!$(".product-page")) document.body.appendChild(fab);
  }

  async function loadProducts() {
    const r = await fetch("data/products.json", { cache: "no-cache" });
    return (await r.json()).map(enrich);
  }

  /* ---------- Page catalogue ---------- */
  function card(p) {
    return `
      <a class="card" href="produit.html?id=${encodeURIComponent(p.id)}">
        <div class="card-img">
          <img src="${esc(p.image)}" alt="${esc(p.nameLabel)} ${esc(p.ref)}" loading="lazy" width="420" height="420">
          ${p.video ? '<span class="badge-video" aria-hidden="true">▶</span>' : ""}
          ${p.promo ? `<span class="badge-promo">${T.promoBadge}</span>` : ""}
        </div>
        <div class="card-body">
          <span class="card-cat">${esc(p.nameLabel)}</span>
          <span class="card-ref">${esc(p.ref)}</span>
          <span class="card-color">${esc(p.colorLabel)}</span>
          <span class="card-price">${p.priceLabel ? esc(p.priceLabel) : T.price}</span>
          ${p.promo ? `<span class="card-promo">${T.promoShort}</span>` : ""}
        </div>
      </a>`;
  }

  /* ---------- Ouverture : insigne animé (4 s) ---------- */
  function splash() {
    const el = $("#splash"); if (!el) return;
    document.body.classList.add("splash-on");
    const close = () => { el.classList.add("out"); document.body.classList.remove("splash-on"); setTimeout(() => el.remove(), 700); };
    const t = setTimeout(close, 3500);
    el.addEventListener("click", () => { clearTimeout(t); close(); });
  }

  async function catalogue() {
    splash();
    $("#eyebrow").textContent = T.eyebrow;
    $("#hero-title").innerHTML = T.heroTitle;
    $("#hero-text").textContent = T.heroText;
    $("#cta-cat").textContent = T.ctaCatalogue;
    const ctaWa = $("#cta-wa"); ctaWa.href = waLink(T.waGeneral); ctaWa.innerHTML = WA_ICON + `<span>${T.ctaWa}</span>`;
    $("#col-eyebrow").textContent = T.colEyebrow; $("#col-title").textContent = T.colTitle;
    $("#cat-eyebrow").textContent = T.catEyebrow; $("#cat-title").textContent = T.catTitle;
    $("#how-eyebrow").textContent = T.howEyebrow; $("#how-title").textContent = T.howTitle;
    $("#steps").innerHTML = T.steps.map(([h, d], i) => `<li><span class="step-n">0${i + 1}</span><h3>${h}</h3><p>${d}</p></li>`).join("");
    $("#extras").innerHTML = `
      <div class="extra"><h3>${T.customTitle}</h3><p>${T.custom}</p></div>
      <div class="extra"><h3>${T.shopsTitle}</h3><p>${T.shops}</p><p class="muted small">${T.wholesale}</p></div>
      <a class="extra extra-wa" href="${waLink(T.waGeneral)}" target="_blank" rel="noopener">${WA_ICON}<span><strong>${T.ctaWa}</strong><span dir="ltr">${C.whatsappDisplay}</span></span></a>`;
    const search = $("#search"); search.placeholder = T.search;

    const products = await loadProducts();
    $("#stats").innerHTML = T.stats(products.length).map(([v, l]) => `<li><strong>${v}</strong><span>${l}</span></li>`).join("");
    const byId = Object.fromEntries(products.map(p => [p.id, p]));
    const pick = ["mb-341-2", "mb-324", "mb-2042", "mb-412"].map(i => byId[i]).filter(Boolean);
    $("#hero-visual").innerHTML = pick.map((p, i) =>
      `<a class="hv hv-${i}" href="produit.html?id=${encodeURIComponent(p.id)}"><img src="${esc(i === 0 ? p.imageHd : p.image)}" alt="${esc(p.ref)}"${i ? ' loading="lazy"' : ""}><span>${esc(p.ref)}</span></a>`).join("");

    const present = new Set(products.map(p => p.category));
    const cats = [...(C.categories || []).filter(c => present.has(c)), ...[...present].filter(c => !(C.categories || []).includes(c))];
    let active = params.get("cat") || "all";

    $("#cat-tiles").innerHTML = cats.map(c => {
      const list = products.filter(p => p.category === c), p = list[0];
      return `<button type="button" class="tile" data-cat="${c}">
        <span class="tile-img"><img src="${esc(p.image)}" alt="" loading="lazy"></span>
        <span class="tile-body"><strong>${T.cats[c] || c}</strong><span>${T.models(list.length)}</span><span class="tile-go">${T.see} →</span></span>
      </button>`;
    }).join("");
    $("#cat-tiles").addEventListener("click", e => {
      const b = e.target.closest(".tile"); if (!b) return;
      active = b.dataset.cat; render();
      $("#catalogue").scrollIntoView({ behavior: "smooth" });
    });

    const filters = $("#filters");
    const hasPromo = products.some(p => p.promo);
    filters.innerHTML = [["all", T.all], ...(hasPromo ? [["promo", T.promoChip]] : []), ...cats.map(c => [c, T.cats[c] || c])]
      .map(([k, l]) => `<button type="button" class="chip" data-cat="${k}">${l}</button>`).join("");
    filters.addEventListener("click", e => {
      const b = e.target.closest(".chip"); if (!b) return;
      active = b.dataset.cat; render();
    });
    search.addEventListener("input", render);

    function render() {
      filters.querySelectorAll(".chip").forEach(b => b.classList.toggle("is-active", b.dataset.cat === active));
      const q = search.value.trim().toLowerCase().replace(/\s+/g, "");
      const list = products.filter(p =>
        (active === "all" || (active === "promo" ? p.promo : p.category === active)) &&
        (!q || (p.ref + p.nameLabel + p.catLabel + p.colorLabel + p.color.fr + (p.name ? p.name.fr : "")).toLowerCase().replace(/\s+/g, "").includes(q)));
      $("#count").textContent = T.models(list.length);
      $("#grid").innerHTML = list.length ? list.map(card).join("") : `<p class="empty">${T.noResult}</p>`;
    }
    render();
  }

  /* ---------- Page produit ---------- */
  function youtubeId(url) {
    const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
    return m && m[1];
  }

  const MUTED_ICON = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>';
  const SOUND_ICON = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>';

  function mediaHtml(p) {
    const img = esc(p.imageHd || p.image);
    if (!p.video) {
      return `<div class="media"><img src="${img}" alt="${esc(p.ref)}"><span class="media-note">${T.videoSoon}</span></div>`;
    }
    const yt = youtubeId(p.video);
    if (yt) {
      return `<div class="media media-yt" data-yt="${yt}"><img src="${img}" alt="${esc(p.ref)}">
        <button class="play" type="button" aria-label="${T.playVideo}"><span>▶</span>${T.playVideo}</button></div>`;
    }
    // Rien n'est téléchargé tant que le client ne touche pas « ▶ » (économie de données en foire)
    return `<div class="media media-video media-tap" data-src="${esc(p.video)}"><img class="poster" src="${img}" alt="${esc(p.ref)}">
      <button class="play" type="button" aria-label="${T.playVideo}"><span>▶</span>${T.playVideo}</button></div>`;
  }

  async function product() {
    const id = String(params.get("id") || "").toLowerCase();
    const ref = String(params.get("ref") || "").toLowerCase();
    const products = await loadProducts();
    const p = products.find(x => id ? x.id === id : x.ref.toLowerCase() === ref);
    const root = $("#product");
    if (!p) {
      root.innerHTML = `<p class="empty">${T.notFound}</p><a class="back" href="index.html">${T.back}</a>`;
      return;
    }
    document.title = `${p.ref} – ${p.nameLabel} | Maria Bag`;
    const desc = (p.description && p.description[lang]) || T.desc(p.catLabel);
    const order = waLink(T.waMsg(p, productUrl(p)));

    root.innerHTML = `
      <a class="back" href="index.html">${T.back}</a>
      <div class="product">
        ${mediaHtml(p)}
        <div class="info">
          <span class="eyebrow">${esc(p.nameLabel)}</span>
          <h1 class="ref">${esc(p.ref)}</h1>
          <p class="lead">${esc(desc)}</p>
          <dl class="specs">
            <div><dt>${T.reference}</dt><dd>${esc(p.ref)}</dd></div>
            <div><dt>${T.category}</dt><dd>${esc(p.catLabel)}</dd></div>
            <div><dt>${T.color}</dt><dd>${esc(p.colorLabel)}</dd></div>
            ${p.model && p.model < 900 ? `<div><dt>${T.model}</dt><dd>${p.model}</dd></div>` : ""}
          </dl>
          <p class="other-colors">${T.otherColors}</p>
          ${p.promo ? `<div class="promo-box"><span class="promo-tag">${T.promoBadge}</span><strong>${T.promoTitle}</strong><ul>${T.promoRules.map(r => `<li>${r}</li>`).join("")}</ul><p>${T.promoMix}</p></div>` : ""}
          ${p.priceLabel
            ? `<p class="price"><span class="price-label">${T.priceLabel}</span><span class="price-value" dir="ltr">${esc(p.priceLabel)}</span></p>`
            : `<p class="price">${T.price}</p>`}
          <a class="btn-wa" href="${order}" target="_blank" rel="noopener">${WA_ICON}<span>${T.order}</span></a>
          <p class="muted small">${T.custom}</p>
          <p class="muted small">${T.wholesale}</p>
        </div>
      </div>
      <section class="others">
        <h2>${T.others}</h2>
        <div class="grid grid-small">${products.filter(x => x.id !== p.id && x.category === p.category).slice(0, 8).map(card).join("")}</div>
      </section>
      <a class="btn-wa sticky-wa" href="${order}" target="_blank" rel="noopener">${WA_ICON}<span>${T.order}</span></a>`;

    const box = $(".media-tap");
    const startVideo = (auto) => {
      if (!box || !box.classList.contains("media-tap")) return;
      box.classList.remove("media-tap");
      box.innerHTML = `<video loop playsinline preload="auto" disablepictureinpicture${auto ? " muted autoplay" : ""}></video>
        <button class="sound" type="button" aria-label="Son" aria-pressed="true">${SOUND_ICON}</button>`;
      const vid = $("video", box), btn = $(".sound", box);
      const setSound = on => { vid.muted = !on; btn.innerHTML = on ? SOUND_ICON : MUTED_ICON; btn.setAttribute("aria-pressed", String(on)); };
      const tryPlay = () => { const pr = vid.play(); if (pr) pr.catch(() => {}); };
      vid.src = box.dataset.src;
      if (auto) {
        // ouverture par le QR code : les téléphones n'autorisent le démarrage seul que sans le son
        setSound(false); tryPlay();
      } else {
        // lancé dans le geste du client : le son est permis ; sinon on relance sans le son
        vid.play().catch(() => { setSound(false); tryPlay(); });
      }
      vid.addEventListener("click", () => {
        if (vid.muted && auto) { setSound(true); tryPlay(); auto = false; } else if (vid.paused) tryPlay(); else vid.pause();
      });
      btn.addEventListener("click", e => { e.stopPropagation(); setSound(vid.muted); tryPlay(); });
    };
    if (box) {
      box.addEventListener("click", () => startVideo(false), { once: true });
      // Démarrage automatique seulement quand la fiche est ouverte par le scan du QR code
      // (pas de page précédente du catalogue), ou avec ?qr=1 dans l'adresse.
      let fromSite = false;
      try { fromSite = !!document.referrer && new URL(document.referrer).host === location.host; } catch (e) {}
      if (!fromSite || params.get("qr") === "1") startVideo(true);
    }
    const yt = $(".media-yt");
    if (yt) yt.addEventListener("click", () => {
      yt.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${yt.dataset.yt}?autoplay=1&mute=1&loop=1&playlist=${yt.dataset.yt}&playsinline=1&rel=0&modestbranding=1" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="${esc(p.ref)}"></iframe>`;
    }, { once: true });
    window.scrollTo(0, 0);
  }

  /* ---------- Démarrage ---------- */
  shell();
  const page = document.body.dataset.page;
  if (page === "catalogue") catalogue();
  if (page === "product") product();

  if ("serviceWorker" in navigator && location.protocol === "https:") {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
})();
