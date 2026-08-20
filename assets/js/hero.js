/* ============================================================
   The hero scrub engine (homepage only).
   Scroll walks the visitor into the courtroom: progress through
   the pinned hero drives the film's time. Phones, portrait
   tablets, and reduced-motion visitors get the designed static
   hero instead (the five gates below, kept live).
   ============================================================ */
(function(){
"use strict";
const hero = document.querySelector(".hero");
if (!hero) return;

const stage = hero.querySelector(".hero-stage");
const video = hero.querySelector("video");
const posterLayer = hero.querySelector(".hero-poster");
const ring = hero.querySelector(".hero-ring circle");
const ringWrap = hero.querySelector(".hero-ring");
const bands = [...hero.querySelectorAll(".band")].map(el => ({
  el,
  a: parseFloat(el.dataset.a),
  b: parseFloat(el.dataset.b),
  op: -1,
  k: -1,
  ks2: -1,
  ks3: -1,
  staged: el.classList.contains("staged"),
}));

const VIDEO_URL = "assets/video/hero-scrub.mp4";
const VIDEO_BYTES = 3876559; /* fallback when Content-Length is missing */
const POSTER_URL = "assets/img/hero-poster.jpg";

/* ---------- geometry ---------- */
let heroH = 0, vh = 0;
function measure(){
  heroH = hero.offsetHeight;
  vh = innerHeight;
}
function heroProgress(){
  const top = hero.getBoundingClientRect().top;
  const range = heroH - vh;
  if (range <= 0) return 0;
  return Math.min(1, Math.max(0, -top / range));
}

/* ---------- helpers ---------- */
const smoothstep = (p, e0, e1) => {
  const t = Math.min(1, Math.max(0, (p - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

/* ---------- captions (delta-gated writes) ---------- */
let loadK = 0;            /* band one's one-time settle ramp */
let loadKDone = false;
let movedOn = false;

function updateCaptions(p){
  if ((p > 0.02) !== movedOn) {
    movedOn = p > 0.02;
    hero.classList.toggle("moved", movedOn);
  }
  for (const band of bands) {
    const { a, b } = band;
    const f = Math.min(0.035, (b - a) / 3);
    let op = smoothstep(p, a, a + f) * (1 - smoothstep(p, b - f, b));
    if (band === bands[0]) op = 1 - smoothstep(p, b - f, b);              /* opens settled */
    if (band === bands[bands.length - 1]) op = smoothstep(p, a, a + f);   /* ends settled */
    const ramp = Math.min(0.05, (b - a) * 0.35);
    let k = clamp((p - a) / ramp, 0, 1);
    if (band === bands[0]) k = Math.max(k, loadK);
    op = Math.round(op * 250) / 250;
    k = Math.round(k * 125) / 125;
    if (op !== band.op) { band.op = op; band.el.style.opacity = op; }
    if (k !== band.k) { band.k = k; band.el.style.setProperty("--k", k); }
    if (band.staged) {
      const ks2 = Math.round(clamp((k - 0.6) * 3.4, 0, 1) * 125) / 125;
      const ks3 = Math.round(clamp((k - 0.76) * 4.4, 0, 1) * 125) / 125;
      if (ks2 !== band.ks2) { band.ks2 = ks2; band.el.style.setProperty("--ks2", ks2); }
      if (ks3 !== band.ks3) { band.ks3 = ks3; band.el.style.setProperty("--ks3", ks3); }
    }
  }
}

/* ---------- gated seeks (deadlock-safe) ---------- */
let seekBusy = false;
let pendingTime = null;
function requestSeek(t){
  if (!video || !video.duration) return;
  t = clamp(t, 0, Math.max(0, video.duration - 0.05));
  if (seekBusy) { pendingTime = t; return; }
  seekBusy = true;
  video.currentTime = t;
}
if (video) {
  video.addEventListener("seeked", () => {
    seekBusy = false;
    if (pendingTime !== null) { const t = pendingTime; pendingTime = null; requestSeek(t); }
  });
  video.addEventListener("error", () => { seekBusy = false; pendingTime = null; failVideo(); });
}

/* ---------- the drive loop (rests when converged) ---------- */
let target = 0, shown = 0, rafId = null, lastTick = 0, rampStart = 0;
let heroOnScreen = true;
function tick(now){
  const dt = Math.min(100, now - (lastTick || now));
  lastTick = now;
  const k = 0.19;
  shown += (target - shown) * (1 - Math.pow(1 - k, dt / 16.667));
  /* band one's one-time load ramp rides the same loop.
     Time-based, so a tab opened in the background settles
     correctly when it first becomes visible. */
  let settling = false;
  if (!loadKDone) {
    if (!rampStart) rampStart = now;
    loadK = Math.min(1, (now - rampStart) / 1100);
    if (loadK >= 1) loadKDone = true; else settling = true;
  }
  if (Math.abs(target - shown) < 0.0005 && !settling) {
    shown = target;
    rafId = null;
    lastTick = 0;
  } else {
    rafId = requestAnimationFrame(tick);
  }
  if (video && video.duration) requestSeek(shown * video.duration);
  updateCaptions(shown);
}
function kick(){
  if (rafId === null && heroOnScreen) rafId = requestAnimationFrame(tick);
}
function onScroll(){
  target = heroProgress();
  kick();
}

new IntersectionObserver(entries => {
  heroOnScreen = entries[0].isIntersecting;
  if (heroOnScreen) kick();
}, { threshold: 0 }).observe(hero);

/* a tab restored from the background resumes its drives */
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && scrubOn) { target = heroProgress(); kick(); }
});

/* ---------- video loading: poster first, then streamed blob ---------- */
let started = false, videoFailed = false, inited = false;
function initHeroOnce(){
  if (inited) return;
  inited = true;
  measure();
  posterLayer.style.backgroundImage = `url('${POSTER_URL}')`;
  const img = new Image();
  img.onload = startBlobFetch;
  img.onerror = startBlobFetch;
  img.src = POSTER_URL;
  setTimeout(startBlobFetch, 4000);
}
function startBlobFetch(){
  if (started) return;
  started = true;
  loadHeroBlob().catch(failVideo);
}
async function loadHeroBlob(){
  const ctrl = new AbortController();
  let watchdog = setTimeout(() => ctrl.abort(), 20000);
  const res = await fetch(VIDEO_URL, { priority: "low", signal: ctrl.signal });
  if (!res.ok) throw new Error("video fetch " + res.status);
  const total = Number(res.headers.get("Content-Length")) || VIDEO_BYTES;
  const reader = res.body.getReader();
  const chunks = [];
  let got = 0, lastRing = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    clearTimeout(watchdog);
    watchdog = setTimeout(() => ctrl.abort(), 20000);
    chunks.push(value);
    got += value.length;
    const frac = Math.min(1, got / total);
    const now = performance.now();
    if (ring && (now - lastRing > 100 || frac === 1)) {
      lastRing = now;
      ring.style.strokeDashoffset = Math.round(126 * (1 - frac));
    }
  }
  clearTimeout(watchdog);
  if (ring) ring.style.strokeDashoffset = 0;
  video.src = URL.createObjectURL(new Blob(chunks, { type: "video/mp4" }));
  video.load();
  video.addEventListener("canplay", () => {
    requestSeek(heroProgress() * video.duration);
    hero.classList.add("video-ready");
  }, { once: true });
}
function failVideo(){
  if (videoFailed) return;
  videoFailed = true;
  hero.classList.remove("video-ready");
  if (video) video.style.display = "none";
  if (ringWrap) ringWrap.style.display = "none";
  /* the poster carries the full journey; captions still play */
}

/* ---------- the five gates, live in CSS AND JS ---------- */
const GATES = [
  "(max-width: 720px)",
  "(orientation: portrait) and (max-width: 1024px)",
  "(orientation: portrait) and (pointer: coarse)",
  "(orientation: landscape) and (pointer: coarse) and (max-height: 560px)",
  "(prefers-reduced-motion: reduce)"
];
let scrubOn = false;
function enableScrub(){
  if (scrubOn) return;
  scrubOn = true;
  initHeroOnce();
  measure();
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onResize);
  bands.forEach(b => { b.op = -1; b.k = -1; b.ks2 = -1; b.ks3 = -1; });
  target = heroProgress();
  shown = target;
  updateCaptions(shown);
  kick();
}
function disableScrub(){
  if (!scrubOn) return;
  scrubOn = false;
  removeEventListener("scroll", onScroll);
  removeEventListener("resize", onResize);
  if (rafId !== null) { cancelAnimationFrame(rafId); rafId = null; }
}
function onResize(){ measure(); onScroll(); }
function applyHeroMode(){
  if (GATES.some(q => matchMedia(q).matches)) disableScrub();
  else enableScrub();
}
const MQLS = GATES.map(q => matchMedia(q));
MQLS.forEach(m => m.addEventListener("change", applyHeroMode));
applyHeroMode();
})();
