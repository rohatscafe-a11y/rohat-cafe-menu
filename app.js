/* Rohat's Cafe · online menu behaviour */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const eur = n => "€" + n.toFixed(2);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const MENU = window.MENU, EXTRAS = window.EXTRAS, CAFE = window.CAFE;
  const byId = {};
  MENU.forEach(sec => sec.items.forEach(it => { byId[it.id] = it; it.section = sec.id; }));

  let hotSize = "r";

  /* ---------- Intro ---------- */
  const intro = $("#intro");
  if (sessionStorage.getItem("rohat-intro")) intro.remove();
  else {
    sessionStorage.setItem("rohat-intro", "1");
    intro.addEventListener("click", () => intro.classList.add("skip"));
    setTimeout(() => intro.remove(), 2600);
  }
  if (!document.getElementById("intro")) {
    // no intro: show hero immediately
    $$(".hero-logo,.strap,.hero-cta,.hint").forEach(el => el.style.animationDelay = "0s");
  }

  /* ---------- Edison pendants ---------- */
  const pend = $("#pendants");
  const bulbs = [
    { x: 24, len: 34 }, { x: 37, len: 62 }, { x: 50, len: 44 }, { x: 63, len: 70 }, { x: 76, len: 38 }
  ];
  bulbs.forEach((b, i) => {
    const el = document.createElement("button");
    el.type = "button";
    el.className = "bulb";
    el.setAttribute("aria-label", "Toggle light " + (i + 1));
    el.style.left = b.x + "%";
    el.style.setProperty("--len", b.len + "px");
    el.style.setProperty("--dur", (5 + i * 0.7) + "s");
    el.style.setProperty("--delay", (-i * 1.3) + "s");
    el.style.setProperty("--amp", (1.2 + (i % 3) * 0.6) + "deg");
    el.innerHTML = '<span class="wire"></span><span class="cap"></span><span class="glass"></span>';
    el.addEventListener("click", () => {
      el.classList.toggle("off");
      if (navigator.vibrate) navigator.vibrate(8);
      if ($$(".bulb.off").length === bulbs.length) {
        toast("Lights out? We're still open!");
        setTimeout(() => $$(".bulb").forEach((x, j) => setTimeout(() => x.classList.remove("off"), j * 140)), 900);
      }
    });
    pend.appendChild(el);
  });

  /* ---------- Render menu ---------- */
  const icon = (name, cls = "item-icon") => `<svg class="${cls}" aria-hidden="true"><use href="#i-${name}"/></svg>`;

  function priceOf(it, size) {
    if (it.prices.one != null) return it.prices.one;
    return it.prices[size || hotSize];
  }

  function itemHTML(it) {
    const p = priceOf(it);
    return `
    <li class="item${["breakfast", "sandwich", "dessert"].includes(it.section) ? " open" : ""}" data-id="${it.id}">
      <div class="item-row">
        <button class="item-main" type="button" aria-expanded="${["breakfast", "sandwich", "dessert"].includes(it.section)}">
          ${icon(it.icon)}
          <span class="item-name"><strong>${esc(it.name)}</strong>${it.note ? `<small>${esc(it.note)}</small>` : ""}${it.special ? `<small class="star" title="House speciality">✦</small>` : ""}</span>
          <span class="leader" aria-hidden="true"></span>
          <span class="price" data-price>${eur(p)}</span>
        </button>
        <button class="add" type="button" aria-label="Add ${esc(it.name)} to my list">${icon("plus", "ico")}</button>
      </div>
      <div class="item-more"><div><p>${esc(it.desc)}</p></div></div>
    </li>`;
  }

  function sectionHTML(sec) {
    let right = "";
    if (sec.sizes) {
      right = `<div class="size-toggle" data-size="${hotSize}" role="group" aria-label="Cup size">
        <span class="knob"></span>
        <button type="button" data-size-btn="s" aria-pressed="${hotSize === "s"}">${esc(sec.sizes.s)}</button>
        <button type="button" data-size-btn="r" aria-pressed="${hotSize === "r"}">${esc(sec.sizes.r)}</button>
      </div>`;
    } else if (sec.sizeLabel) {
      right = `<span class="size-note">${esc(sec.sizeLabel)}</span>`;
    }
    return `
    <section class="section reveal${["breakfast", "sandwich", "dessert"].includes(sec.id) ? " wide" : ""}" id="${sec.id}" data-title="${esc(sec.title)}">
      <div class="section-head">
        <div>${sec.kicker ? `<p class="kicker">${esc(sec.kicker)}</p>` : ""}<h2>${esc(sec.title)}</h2></div>
        ${right}
      </div>
      ${sec.id === "breakfast" && sec.coffeeSupplement != null ? `<p class="extras-note">All breakfasts include a cup of tea.<br><strong>Upgrade to any coffee +${eur(sec.coffeeSupplement)}</strong></p>` : ""}
      <ul class="items">${sec.items.map(itemHTML).join("")}</ul>
    </section>`;
  }

  function specialHTML() {
    const specials = Object.values(byId).filter(i => i.special);
    if (!specials.length) return "";
    return `
    <section class="section special wide reveal" id="turkish" data-title="Turkish">
      <p class="kicker">House specialities</p>
      <h2>A taste of <em>tradition</em></h2>
      <p class="special-intro">Slow-brewed and served the traditional way. Take a seat, slow down and stay a while.</p>
      <div class="special-grid">
        ${specials.map(it => `
          <article class="spec-card item" data-id="${it.id}">
            <div style="position:relative">${icon(it.icon)}<span class="steam" aria-hidden="true"><i></i><i></i><i></i></span></div>
            <div style="flex:1">
              <h3>${esc(it.name)}</h3>
              <p>${esc(it.desc)}</p>
              <div class="spec-foot">
                <span class="price">${eur(priceOf(it))}</span>
                <button class="add" type="button" aria-label="Add ${esc(it.name)} to my list">${icon("plus", "ico")}</button>
              </div>
            </div>
          </article>`).join("")}
      </div>
    </section>`;
  }

  function extrasHTML() {
    const cards = [
      [EXTRAS.milks[1].label, "+" + eur(EXTRAS.milks[1].price)],
      ["Almond or Soya Milk", "+" + eur(EXTRAS.milks[2].price)],
      [EXTRAS.milks[4].label, "+" + eur(EXTRAS.milks[4].price)],
      [EXTRAS.syrup.label + " (" + EXTRAS.syrup.flavours.join(", ") + ")", "+" + eur(EXTRAS.syrup.price)]
    ];
    return `
    <section class="section wide reveal" id="extras" data-title="Extras">
      <div class="section-head"><div><p class="kicker">Make it yours</p><h2>Extras</h2></div></div>
      <div class="extras-grid">${cards.map(([l, p]) => `<div class="extra"><strong>${esc(l)}</strong><span>${p}</span></div>`).join("")}</div>
      <p class="extras-note">Tap <b style="color:var(--gold)">+</b> on any drink to choose your milk and syrup.</p>
    </section>`;
  }

  function pastryHTML() {
    return `
    <section class="section wide reveal" id="pastries" data-title="Pastries">
      <div class="section-head"><div><p class="kicker">From the counter</p><h2>Pastries</h2></div></div>
      <div class="pastry">
        ${icon("croissant")}
        <p><strong>Freshly baked, every day</strong>Have a look in our cabinet or ask our team what's in today.</p>
      </div>
    </section>`;
  }

  const main = $("#menu");
  const [hot, single, iced, cold] = MENU;
  const breakfast = MENU.find(sec => sec.id === "breakfast");
  const sandwich = MENU.find(sec => sec.id === "sandwich");
  const dessert = MENU.find(sec => sec.id === "dessert");
  main.innerHTML = (breakfast ? sectionHTML(breakfast) : "") + (sandwich ? sectionHTML(sandwich) : "") + sectionHTML(hot) + sectionHTML(single) + specialHTML() + sectionHTML(iced) + sectionHTML(cold) + extrasHTML() + (dessert ? sectionHTML(dessert) : "") + pastryHTML();

  /* chips */
  const chipTargets = $$(".section", main).map(s => ({ id: s.id, title: s.dataset.title }));
  chipTargets.push({ id: "visit", title: "Visit us" });
  chipTargets.push({ id: "reviews", title: "Google Reviews" });
  chipTargets.push({ id: "location", title: "Find Us" });
  $("#chipsTrack").innerHTML = chipTargets.map(c => `<a class="chip" href="#${c.id}" data-chip="${c.id}">${esc(c.title)}</a>`).join("");

  /* ---------- Size toggle ---------- */
  main.addEventListener("click", e => {
    const sb = e.target.closest("[data-size-btn]");
    if (sb) {
      const size = sb.dataset.sizeBtn;
      if (size === hotSize) return;
      hotSize = size;
      const tog = sb.closest(".size-toggle");
      tog.dataset.size = size;
      $$("[data-size-btn]", tog).forEach(b => b.setAttribute("aria-pressed", b.dataset.sizeBtn === size));
      $$("#hot .item").forEach((li, i) => {
        const pr = $("[data-price]", li);
        pr.textContent = eur(priceOf(byId[li.dataset.id]));
        pr.classList.remove("flip"); void pr.offsetWidth;
        pr.style.animationDelay = (i * 40) + "ms";
        pr.classList.add("flip");
      });
      return;
    }
    const more = e.target.closest(".item-main");
    if (more) {
      const li = more.closest(".item");
      const open = li.classList.toggle("open");
      more.setAttribute("aria-expanded", open);
      return;
    }
    const add = e.target.closest(".add");
    if (add) {
      const it = byId[add.closest("[data-id]").dataset.id];
      add.classList.remove("pop"); void add.offsetWidth; add.classList.add("pop");
      if (hasOptions(it)) openSheet(it);
      else { addLine(it, {}, 1); toast(`${it.name} added`); }
    }
  });

  /* ---------- Scroll reveal & scrollspy ---------- */
  if ("IntersectionObserver" in window && !reduced) {
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    }), { threshold: 0.12 });
    $$(".reveal, .visit-photo").forEach(el => io.observe(el));
  } else $$(".reveal, .visit-photo").forEach(el => el.classList.add("in"));

  const chips = $$(".chip");
  const spy = new IntersectionObserver(es => {
    es.forEach(en => {
      if (!en.isIntersecting) return;
      chips.forEach(c => c.classList.toggle("active", c.dataset.chip === en.target.id));
      const active = chips.find(c => c.dataset.chip === en.target.id);
      if (active) {
        const track = $("#chipsTrack");
        track.scrollTo({ left: active.offsetLeft - track.clientWidth / 2 + active.clientWidth / 2, behavior: reduced ? "auto" : "smooth" });
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  chipTargets.forEach(c => { const el = document.getElementById(c.id); if (el) spy.observe(el); });

  /* ---------- Visit details ---------- */
  const vd = $("#visitDetails");
  const rows = [];
  if (CAFE.address) rows.push(`<li><svg class="ico"><use href="#i-pin"/></svg><span>${CAFE.mapsUrl ? `<a href="${esc(CAFE.mapsUrl)}" target="_blank" rel="noopener">${esc(CAFE.address)}</a>` : esc(CAFE.address)}</span></li>`);
  if (CAFE.hours && CAFE.hours.length) rows.push(`<li><svg class="ico"><use href="#i-clock"/></svg><span class="hours">${CAFE.hours.map(([d, h]) => `<span>${esc(d)}</span><span>${esc(h)}</span>`).join("")}</span></li>`);
  if (CAFE.phone) rows.push(`<li><svg class="ico"><use href="#i-phone"/></svg><a href="tel:${esc(CAFE.phone.replace(/\s/g, ""))}">${esc(CAFE.phone)}</a></li>`);
  if (CAFE.instagram) rows.push(`<li><svg class="ico"><use href="#i-insta"/></svg><a href="https://instagram.com/${esc(CAFE.instagram)}" target="_blank" rel="noopener">@${esc(CAFE.instagram)}</a></li>`);
  if (rows.length) vd.innerHTML = rows.join(""); else vd.remove();
  $("#year").textContent = new Date().getFullYear();

  /* ---------- My list ---------- */
  const STORE = "rohat-list-v1";
  let list = [];
  try { list = JSON.parse(localStorage.getItem(STORE)) || []; } catch (_) { list = []; }
  list = list.filter(l => byId[l.id]);

  const hasOptions = it => !!(it.prices.s != null || it.milk || it.syrup);

  function lineUnit(l) {
    const it = byId[l.id];
    let p = priceOf(it, l.size);
    if (l.milk) p += (EXTRAS.milks.find(m => m.id === l.milk) || { price: 0 }).price;
    if (l.syrup) p += EXTRAS.syrup.price;
    return Math.round(p * 100) / 100;
  }
  function lineDesc(l) {
    const it = byId[l.id], bits = [];
    if (l.size) bits.push(l.size === "s" ? "Small" : "Regular");
    if (l.milk && l.milk !== "dairy") bits.push((EXTRAS.milks.find(m => m.id === l.milk) || {}).label);
    if (l.syrup) bits.push(l.syrup === true ? "Syrup" : l.syrup + " syrup");
    return bits.join(" · ");
  }
  const keyOf = (id, o) => [id, o.size || "", o.milk || "", o.syrup === true ? 1 : (o.syrup || 0), 0].join("|");
  // Existing saved orders no longer offer the large upgrade.
  if (list.some(l => l.large)) {
    const updated = [];
    for (const { large, ...line } of list) {
      line.key = keyOf(line.id, line);
      const previous = updated.find(l => l.key === line.key);
      if (previous) previous.qty += line.qty; else updated.push(line);
    }
    list = updated;
    localStorage.setItem(STORE, JSON.stringify(list));
  }

  function addLine(it, opts, qty) {
    const k = keyOf(it.id, opts);
    const ex = list.find(l => l.key === k);
    if (ex) ex.qty += qty; else list.push({ key: k, id: it.id, ...opts, qty });
    save(true);
  }
  function save(bump) {
    localStorage.setItem(STORE, JSON.stringify(list));
    renderList();
    if (bump) { const c = $("#fabCount"); c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump"); }
  }
  const total = () => list.reduce((s, l) => s + lineUnit(l) * l.qty, 0);
  const count = () => list.reduce((s, l) => s + l.qty, 0);

  function renderList() {
    const n = count();
    $("#fabCount").textContent = n;
    $("#fabTotal").textContent = eur(total());
    $("#fab").classList.toggle("show", n > 0);
    $("#listTotal").textContent = eur(total());
    $("#listEmpty").hidden = n > 0;
    $("#drawerFoot").hidden = n === 0;
    $("#list").innerHTML = list.map(l => `
      <li data-key="${esc(l.key)}">
        <div class="li-main"><strong>${esc(byId[l.id].name)}</strong>${lineDesc(l) ? `<small>${esc(lineDesc(l))}</small>` : ""}</div>
        <div class="qty">
          <button type="button" class="icon-btn" data-q="-1" aria-label="One less"><svg class="ico"><use href="#i-minus"/></svg></button>
          <output>${l.qty}</output>
          <button type="button" class="icon-btn" data-q="1" aria-label="One more"><svg class="ico"><use href="#i-plus"/></svg></button>
        </div>
        <span class="li-price">${eur(lineUnit(l) * l.qty)}</span>
      </li>`).join("");
  }
  $("#list").addEventListener("click", e => {
    const b = e.target.closest("[data-q]"); if (!b) return;
    const k = b.closest("li").dataset.key, l = list.find(x => x.key === k);
    l.qty += +b.dataset.q;
    if (l.qty <= 0) list = list.filter(x => x !== l);
    save();
  });
  $("#clearList").addEventListener("click", () => { list = []; save(); toast("List cleared"); });

  /* ---------- Sheets ---------- */
  const scrim = $("#scrim");
  let openEl = null, lastFocus = null;
  function openPanel(el) {
    if (openEl) closePanel(true);
    lastFocus = document.activeElement;
    scrim.hidden = false; el.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => { scrim.classList.add("show"); el.classList.add("show"); }));
    document.body.classList.add("locked");
    openEl = el;
    setTimeout(() => { const f = $("button, input", el); f && f.focus({ preventScroll: true }); }, 60);
  }
  function closePanel(instant) {
    if (!openEl) return;
    const el = openEl; openEl = null;
    el.classList.remove("show"); scrim.classList.remove("show");
    const done = () => { el.hidden = true; if (!openEl) scrim.hidden = true; };
    instant ? done() : setTimeout(done, 400);
    document.body.classList.remove("locked");
    lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true });
  }
  scrim.addEventListener("click", () => closePanel());
  document.addEventListener("keydown", e => { if (e.key === "Escape") closePanel(); });
  $$("[data-close]").forEach(b => b.addEventListener("click", () => closePanel()));
  $$("[data-open-list]").forEach(b => b.addEventListener("click", () => { renderList(); openPanel($("#drawer")); }));

  // swipe down to close on mobile
  $$(".sheet, .drawer").forEach(el => {
    let y0 = null;
    el.addEventListener("touchstart", e => { if (el.scrollTop <= 0) y0 = e.touches[0].clientY; }, { passive: true });
    el.addEventListener("touchmove", e => {
      if (y0 == null) return; const dy = e.touches[0].clientY - y0;
      if (dy > 0) el.style.transform = `translateY(${dy}px)`;
    }, { passive: true });
    el.addEventListener("touchend", e => {
      if (y0 == null) return; const dy = e.changedTouches[0].clientY - y0; y0 = null; el.style.transform = "";
      if (dy > 90) closePanel();
    });
  });

  /* customise sheet */
  let cur = null, qty = 1;
  const form = $("#sheetForm");
  function opt(type, name, value, label, extra, checked) {
    return `<label class="opt"><input type="${type}" name="${name}" value="${esc(value)}" ${checked ? "checked" : ""}><span>${esc(label)}${extra ? `<em>${esc(extra)}</em>` : ""}</span></label>`;
  }
  function openSheet(it) {
    cur = it; qty = 1;
    $("#sheetTitle").textContent = it.name;
    $("#sheetDesc").textContent = it.desc;
    $("#sheetIcon").setAttribute("href", "#i-" + it.icon);
    let html = "";
    if (it.prices.s != null) {
      const sec = MENU.find(s => s.id === it.section);
      html += `<fieldset class="opt-group"><legend>Size</legend><div class="opts">
        ${opt("radio", "size", "s", sec.sizes.s, eur(it.prices.s), hotSize === "s")}
        ${opt("radio", "size", "r", sec.sizes.r, eur(it.prices.r), hotSize === "r")}
      </div></fieldset>`;
    }
    if (it.milk) {
      html += `<fieldset class="opt-group"><legend>Milk</legend><div class="opts">
        ${EXTRAS.milks.map((m, i) => opt("radio", "milk", m.id, m.label, m.price ? "+" + eur(m.price) : "", i === 0)).join("")}
      </div></fieldset>`;
    }
    if (it.syrup) {
      html += `<fieldset class="opt-group"><legend>Flavoured syrup</legend><div class="opts">
        ${opt("radio", "syrup", "", "No syrup", "", true)}
        ${EXTRAS.syrup.flavours.map(flavour => opt("radio", "syrup", flavour, flavour, "+" + eur(EXTRAS.syrup.price), false)).join("")}
      </div></fieldset>`;
    }
    form.innerHTML = html;
    syncSheet();
    openPanel($("#sheet"));
  }
  function readOpts() {
    const fd = new FormData(form), o = {};
    if (fd.get("size")) o.size = fd.get("size");
    if (fd.get("milk")) o.milk = fd.get("milk");
    if (fd.get("syrup")) o.syrup = fd.get("syrup");
    return o;
  }
  function syncSheet() {
    const o = readOpts();
    $("#qtyOut").textContent = qty;
    $("#sheetPrice").textContent = eur(lineUnit({ id: cur.id, ...o }) * qty);
  }
  form.addEventListener("change", syncSheet);
  $("#qtyMinus").addEventListener("click", () => { qty = Math.max(1, qty - 1); syncSheet(); });
  $("#qtyPlus").addEventListener("click", () => { qty = Math.min(20, qty + 1); syncSheet(); });
  $("#sheetAdd").addEventListener("click", () => {
    addLine(cur, readOpts(), qty);
    closePanel();
    toast(`${qty > 1 ? qty + " × " : ""}${cur.name} added`);
  });

  /* counter view */
  $("#showCounter").addEventListener("click", () => {
    $("#counterList").innerHTML = list.map(l => `<li><b>${l.qty}×</b><span>${esc(byId[l.id].name)}${lineDesc(l) ? `<small>${esc(lineDesc(l))}</small>` : ""}</span><em>${eur(lineUnit(l) * l.qty)}</em></li>`).join("");
    $("#counterTotal").textContent = eur(total());
    openPanel($("#counter"));
  });

  /* toast */
  let tt;
  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 1800);
  }

  renderList();
})();
