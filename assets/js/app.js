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
        <button class="lang-btn" type="button" data-lang="${other}">${T.switchTo}</button>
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
        </div>
        <div class="card-body">
          <span class="card-cat">${esc(p.nameLabel)}</span>
          <span class="card-ref">${esc(p.ref)}</span>
          <span class="card-color">${esc(p.colorLabel)}</span>
          <span class="card-price">${p.priceLabel ? esc(p.priceLabel) : T.price}</span>
        </div>
      </a>`;
  }

  /* ---------- Ouverture vidéo (une fois par session) ---------- */
  function intro(force) {
    if (!force) {
      try { if (sessionStorage.getItem("mb-intro")) return; sessionStorage.setItem("mb-intro", "1"); } catch (e) {}
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    }
    const el = document.createElement("div");
    el.className = "intro";
    el.innerHTML = `<video src="videos/intro.mp4" poster="images/intro-poster.webp" muted playsinline autoplay preload="auto"></video>
      <button type="button" class="intro-sound" aria-label="Son">🔇</button>
      <div class="intro-bar"><span></span></div>
      <button type="button" class="intro-skip">${T.introSkip} →</button>`;
    document.body.appendChild(el); document.body.classList.add("intro-open");
    const v = $("video", el), bar = $(".intro-bar span", el), snd = $(".intro-sound", el);
    let done = false;
    const close = () => {
      if (done) return; done = true;
      el.classList.add("out"); document.body.classList.remove("intro-open");
      setTimeout(() => el.remove(), 600);
    };
    v.addEventListener("ended", close);
    v.addEventListener("error", close);
    v.addEventListener("timeupdate", () => { if (v.duration) bar.style.width = (100 * v.currentTime / v.duration) + "%"; });
    $(".intro-skip", el).addEventListener("click", close);
    snd.addEventListener("click", () => { v.muted = !v.muted; snd.textContent = v.muted ? "🔇" : "🔊"; v.play(); });
    const p = v.play(); if (p && p.catch) p.catch(() => {});
    setTimeout(() => { if (!done && v.currentTime === 0) close(); }, 6000);
    requestAnimationFrame(() => el.classList.add("in"));
  }

  async function catalogue() {
    intro();
    const hero = $(".hero > div");
    if (hero && !$(".intro-replay", hero)) {
      const b = document.createElement("button");
      b.type = "button"; b.className = "intro-replay"; b.textContent = "▶ " + T.introReplay;
      b.addEventListener("click", () => intro(true)); hero.appendChild(b);
    }
    $("#eyebrow").textContent = T.eyebrow;
    $("#hero-title").innerHTML = T.heroTitle;
    $("#hero-text").textContent = T.heroText;
    $("#wholesale").textContent = T.wholesale;
    const search = $("#search"); search.placeholder = T.search;

    const products = await loadProducts();
    const present = new Set(products.map(p => p.category));
    const cats = [...(C.categories || []).filter(c => present.has(c)), ...[...present].filter(c => !(C.categories || []).includes(c))];
    let active = params.get("cat") || "all";

    const filters = $("#filters");
    filters.innerHTML = [["all", T.all], ...cats.map(c => [c, T.cats[c] || c])]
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
        (active === "all" || p.category === active) &&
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
    return `<div class="media media-video"><video src="${esc(p.video)}" poster="${img}" autoplay muted loop playsinline preload="auto" disablepictureinpicture></video>
      <button class="sound" type="button" aria-label="Son" aria-pressed="false">${MUTED_ICON}</button></div>`;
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

    const vid = $(".media-video video");
    if (vid) {
      const btn = $(".media-video .sound");
      const tryPlay = () => { const pr = vid.play(); if (pr) pr.catch(() => {}); };
      tryPlay();
      vid.addEventListener("click", () => vid.paused ? tryPlay() : vid.pause());
      btn.addEventListener("click", () => {
        vid.muted = !vid.muted; btn.innerHTML = vid.muted ? MUTED_ICON : SOUND_ICON;
        btn.setAttribute("aria-pressed", String(!vid.muted)); tryPlay();
      });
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
