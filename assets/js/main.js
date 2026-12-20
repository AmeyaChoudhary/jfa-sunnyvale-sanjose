/* ============================================================
   Shared site behavior. Officers should not need to edit this
   file: everything editable lives in assets/js/data.js.
   ============================================================ */
(function(){
"use strict";
const D = window.JFA || {};
const RM = matchMedia("(prefers-reduced-motion: reduce)");

/* ---------- page fade in ---------- */
addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("ready");
});

/* ---------- pause all animation on hidden tabs ---------- */
document.addEventListener("visibilitychange", () => {
  document.body.classList.toggle("paused", document.hidden);
});

/* ---------- nav ---------- */
const nav = document.querySelector(".nav");
const toggle = document.querySelector(".nav-toggle");
if (toggle) {
  toggle.addEventListener("click", () => {
    const open = document.body.classList.toggle("menu-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  document.querySelectorAll(".menu a").forEach(a =>
    a.addEventListener("click", () => document.body.classList.remove("menu-open")));
}
/* On the homepage the nav starts transparent over the hero and
   switches to paper once the hero is passed. Subpages ship with
   .on-paper already set in their HTML. */
if (nav && nav.dataset.navWatch === "hero") {
  const hero = document.querySelector(".hero");
  const applyNav = () => {
    const staticHero = document.querySelector(".hero-static");
    const staticShown = staticHero && getComputedStyle(staticHero).display !== "none";
    const limit = staticShown
      ? (staticHero ? staticHero.offsetHeight - 80 : 400)
      : (hero ? hero.offsetHeight - innerHeight * 0.6 : 400);
    let last = null;
    const onScroll = () => {
      const on = scrollY > limit;
      if (on !== last) { last = on; nav.classList.toggle("on-paper", on); }
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  };
  applyNav();
}

/* ---------- wire configurable links ---------- */
function wireLinks(){
  document.querySelectorAll("[data-link]").forEach(el => {
    const key = el.dataset.link;
    const url = (D.links || {})[key] || "";
    if (url) {
      el.setAttribute("href", url);
      if (/^https?:/.test(url)) { el.target = "_blank"; el.rel = "noopener"; }
      return;
    }
    const fallback = el.dataset.fallback;
    if (fallback) { el.setAttribute("href", fallback); return; }
    /* honest coming-soon state, never a dead link */
    el.classList.add("is-soon");
    el.setAttribute("aria-disabled", "true");
    el.removeAttribute("href");
    el.addEventListener("click", e => e.preventDefault());
    if (el.dataset.soon !== "quiet") {
      const note = document.createElement("span");
      note.className = "soon-note";
      note.textContent = el.dataset.soon || "Link coming soon";
      el.insertAdjacentElement("afterend", note);
    }
  });
}

/* ---------- reveal engine ---------- */
let revealIO = null;
function initReveal(){
  const targets = document.querySelectorAll(".rv,.rv-group");
  if (RM.matches) { targets.forEach(t => t.classList.add("in","done")); return; }
  revealIO = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target;
      el.classList.add("in");
      revealIO.unobserve(el);
      /* retire stagger delays after the entrance finishes */
      setTimeout(() => el.classList.add("done"), 1400);
    });
  }, { threshold: 0.18, rootMargin: "0px 0px -6% 0px" });
  targets.forEach(t => revealIO.observe(t));
}

/* ---------- dust (dark bands, whisper level) ---------- */
function initDust(){
  if (RM.matches) return;
  document.querySelectorAll(".dust").forEach(host => {
    for (let i = 0; i < 12; i++) {
      const m = document.createElement("i");
      m.style.setProperty("--dt", (8 + Math.random() * 84) + "%");
      m.style.setProperty("--dl", (4 + Math.random() * 92) + "%");
      m.style.setProperty("--dd", (13 + Math.random() * 14).toFixed(1) + "s");
      m.style.setProperty("--ds", (-Math.random() * 20).toFixed(1) + "s");
      host.appendChild(m);
    }
  });
}

/* ---------- officers ---------- */
function renderOfficerStrip(){
  const host = document.getElementById("officer-strip");
  if (!host || !D.officers) return;
  host.innerHTML = D.officers.map(o => `
    <a class="off rv-item" href="team.html">
      <span class="off-photo"><img src="${o.photo}" alt="Portrait of ${o.name}" loading="lazy"></span>
      <b>${o.name}</b>
      <span>${o.role}</span>
    </a>`).join("");
}
function renderProfiles(){
  const host = document.getElementById("profiles");
  if (!host || !D.officers) return;
  host.innerHTML = D.officers.map((o, i) => `
    <article class="profile rv">
      <div class="profile-photo" data-n="OFFICER ${String(i+1).padStart(2,"0")}">
        <img src="${o.photo}" alt="Portrait of ${o.name}">
      </div>
      <div>
        <h2>${o.name}</h2>
        <p class="role">${o.role}</p>
        <p class="school">${o.grade} · ${o.school}</p>
        <p class="bio">${o.bio}</p>
      </div>
    </article>`).join("");
}

/* ---------- articles ---------- */
function fmtDate(iso){
  if (!iso) return "";
  const d = new Date(iso + "T12:00:00Z");
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
}
function articleCard(a){
  const tag = a.spotlight ? `<span class="spotlight-flag">Spotlight</span>` : "";
  const inner = `
    <span class="cat">${a.category || "Article"}</span>
    <span>
      <h3>${a.title}${tag}</h3>
      <p>${a.excerpt || ""}</p>
    </span>
    <span class="meta">${a.author || ""}${a.date ? " · " + fmtDate(a.date) : ""}</span>`;
  return a.url
    ? `<a class="article-card rv-item" href="${a.url}" target="_blank" rel="noopener">${inner}</a>`
    : `<div class="article-card rv-item">${inner}</div>`;
}
function renderArticles(){
  const list = document.getElementById("article-list");
  const empty = document.getElementById("articles-empty");
  const items = (D.articles || []).slice();
  if (!list) return;
  if (!items.length) { if (empty) empty.hidden = false; list.hidden = true; return; }
  if (empty) empty.hidden = true;
  list.hidden = false;
  items.sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  items.sort((a, b) => (b.spotlight === true) - (a.spotlight === true));
  const cap = Number(list.dataset.limit || 0);
  list.innerHTML = (cap ? items.slice(0, cap) : items).map(articleCard).join("");
}

/* ---------- events ---------- */
const TYPE_LABEL = { session: "Courtwatching", workshop: "Workshop", deadline: "Deadline" };
function renderEvents(){
  const list = document.getElementById("event-list");
  const empty = document.getElementById("events-empty");
  if (!list) return;
  const today = new Date(); today.setHours(0,0,0,0);
  const items = (D.events || []).slice().sort((a,b) => (a.date||"").localeCompare(b.date||""));
  const upcoming = items.filter(e => new Date((e.date||"1970-01-01") + "T23:59:59") >= today);
  if (!upcoming.length) { if (empty) empty.hidden = false; list.hidden = true; return; }
  if (empty) empty.hidden = true;
  list.hidden = false;
  list.innerHTML = upcoming.map(e => `
    <div class="event-row rv-item">
      <time datetime="${e.date}">${fmtDate(e.date)}</time>
      <span class="event-chip" data-type="${e.type||"session"}">${TYPE_LABEL[e.type] || e.type || "Event"}</span>
      <span><h3>${e.title}</h3>${e.note ? `<p class="note">${e.note}</p>` : ""}</span>
      <span class="meta docket-line">${[e.time, e.location].filter(Boolean).join(" · ")}</span>
    </div>`).join("");
}
function renderCalendar(){
  const slot = document.getElementById("calendar-slot");
  if (!slot) return;
  if (D.calendarEmbedUrl) {
    slot.innerHTML = `<div class="cal-embed"><iframe src="${D.calendarEmbedUrl}" title="Chapter calendar" loading="lazy"></iframe></div>`;
  }
}

/* ---------- photo wells ---------- */
/* Each photo is either a filename string or { src, alt, caption }. */
function renderPhotos(id, photos, placeholder){
  const host = document.getElementById(id);
  if (!host) return;
  if (photos && photos.length) {
    const esc = t => String(t || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
    host.classList.toggle("feature", photos.length >= 5);
    host.innerHTML = photos.map(p => {
      const ph = typeof p === "string" ? { src: p } : p;
      return `<figure class="shot">
        <img src="${esc(ph.src)}" alt="${esc(ph.alt)}" loading="lazy">
        ${ph.caption ? `<figcaption>${esc(ph.caption)}</figcaption>` : ""}
      </figure>`;
    }).join("");
  } else {
    host.innerHTML = `<div class="ph">${placeholder}</div><div class="ph">${placeholder}</div><div class="ph">${placeholder}</div>`;
  }
}

/* ---------- film (click to load, never autoplay on arrival) ---------- */
function initFilm(){
  const frame = document.getElementById("film-frame");
  if (!frame || !D.video) return;
  const id = D.video.youtubeId;
  const img = frame.querySelector("img");
  if (img) {
    img.src = `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
    img.onerror = () => { img.onerror = null; img.src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`; };
  }
  const btn = frame.querySelector(".film-play");
  if (btn) btn.addEventListener("click", () => {
    const f = document.createElement("iframe");
    f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
    f.title = D.video.title || "Video";
    f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    f.allowFullscreen = true;
    frame.append(f);
    btn.remove();
  });
}

/* ---------- press and hold: take a seat ---------- */
function initSeat(){
  const seat = document.querySelector(".seat");
  if (!seat) return;
  const btn = seat.querySelector(".seat-btn");
  const svg = seat.querySelector("svg");
  if (!btn || !svg) return;
  /* measure stroke lengths once */
  svg.querySelectorAll(".bench-line").forEach(p => {
    p.style.setProperty("--len", Math.ceil(p.getTotalLength()) + 1);
  });
  let hold = 0, raf = null, dir = -1, done = false;
  const setHold = v => {
    hold = Math.max(0, Math.min(1, v));
    svg.style.setProperty("--hold", hold.toFixed(3));
  };
  const finish = () => {
    if (done) return;
    done = true;
    setHold(1);
    seat.classList.add("done");
    btn.setAttribute("aria-pressed", "true");
  };
  if (RM.matches) { finish(); return; }
  let lastT = 0;
  const tick = t => {
    const dt = Math.min(50, t - (lastT || t)); lastT = t;
    setHold(hold + dir * dt / (dir > 0 ? 1400 : 700));
    if (hold >= 1) { finish(); raf = null; lastT = 0; return; }
    if (hold <= 0 && dir < 0) { raf = null; lastT = 0; return; }
    raf = requestAnimationFrame(tick);
  };
  const start = e => {
    if (done) return;
    if (e.type === "keydown" && e.repeat) return;
    dir = 1; lastT = 0;
    if (raf === null) raf = requestAnimationFrame(tick);
  };
  const stop = () => {
    if (done) return;
    dir = -1; lastT = 0;
    if (raf === null && hold > 0) raf = requestAnimationFrame(tick);
  };
  btn.addEventListener("pointerdown", e => {
    e.preventDefault();
    try { btn.setPointerCapture(e.pointerId); } catch (err) {}
    start(e);
  });
  btn.addEventListener("pointerup", stop);
  btn.addEventListener("pointercancel", stop);
  btn.addEventListener("keydown", e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); start(e); } });
  btn.addEventListener("keyup", e => { if (e.key === " " || e.key === "Enter") stop(); });
  btn.addEventListener("contextmenu", e => e.preventDefault());
}

/* ---------- reduced motion, honored live in both directions ---------- */
RM.addEventListener("change", e => {
  if (e.matches) {
    document.querySelectorAll(".rv,.rv-group").forEach(t => t.classList.add("in","done","rm-pin"));
    const seat = document.querySelector(".seat");
    if (seat && !seat.classList.contains("done")) {
      seat.classList.add("done","rm-pin");
      const svg = seat.querySelector("svg");
      if (svg) svg.style.setProperty("--hold","1");
    }
  } else {
    /* hand pinned elements back to their drives */
    document.querySelectorAll(".rm-pin").forEach(el => {
      el.classList.remove("rm-pin");
      const r = el.getBoundingClientRect();
      const onScreen = r.top < innerHeight && r.bottom > 0;
      if (!onScreen && !el.classList.contains("seat")) {
        el.classList.remove("in","done");
        if (revealIO) revealIO.observe(el);
      }
      if (el.classList.contains("seat")) {
        el.classList.remove("done");
        const svg = el.querySelector("svg");
        if (svg) svg.style.setProperty("--hold","0");
        initSeat();
      }
    });
    initDust();
  }
});

/* ---------- footer year ---------- */
function stampYear(){
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
}

/* ---------- boot ---------- */
addEventListener("DOMContentLoaded", () => {
  wireLinks();
  renderOfficerStrip();
  renderProfiles();
  renderArticles();
  renderEvents();
  renderCalendar();
  renderPhotos("workshop-photos", D.work && D.work.workshopPhotos, "Workshop photographs are being added by the officers");
  renderPhotos("past-event-photos", D.work && D.work.pastEventPhotos, "Event photographs will appear here");
  initFilm();
  initSeat();
  initDust();
  initReveal();
  stampYear();
});
})();
