/* ============================================================
 *  OUR LITTLE ARCHIVES — app.js
 *  GSAP   : koreografi (buka buku, transisi seragam web & mobile)
 *  Motion : fisika spring ringan pada stiker & tombol
 *  Canvas : hujan kelopak tunggal berkinerja tinggi untuk finale buket
 *
 *  Prinsip anti-kotak-putih: semua animasi stiker jalan di <img> itu sendiri.
 *  Tidak ada ancestor stiker yang diberi transform/opacity/filter/z-index.
 * ============================================================ */
import { BOOK_CONFIG } from "./scenes-data.js";

const MOTION_URL = "https://cdn.jsdelivr.net/npm/motion@11.11.13/+esm";

/* ---------- Cadangan aman bila GSAP CDN gagal dimuat ---------- */
const hasGsap = Boolean(window.gsap);
const gsapFallback = {
  set(targets, vars = {}) {
    const list = Array.isArray(targets) ? targets : [targets];
    list.flat().forEach((el) => {
      if (!el || !el.style) return;
      if (vars.opacity !== undefined) el.style.opacity = String(vars.opacity);
    });
  },
  to(targets, vars = {}) {
    this.set(targets, vars);
    if (typeof vars.onComplete === "function") vars.onComplete();
  },
  from(_targets, _vars = {}) {},
  fromTo(targets, _fromVars, toVars = {}) {
    this.to(targets, toVars);
  },
  killTweensOf() {},
  delayedCall(_sec, fn) {
    if (typeof fn === "function") fn();
  },
  timeline(opts = {}) {
    const chain = {
      to(t, v) {
        gsapFallback.to(t, v);
        return chain;
      },
      fromTo(t, f, v) {
        gsapFallback.fromTo(t, f, v);
        return chain;
      },
      set(t, v) {
        gsapFallback.set(t, v);
        return chain;
      },
      kill() {},
      isActive() {
        return false;
      },
      progress() {},
    };
    if (typeof opts.onComplete === "function") {
      queueMicrotask(opts.onComplete);
    }
    return chain;
  },
  ticker: {
    add() {},
    remove() {},
  },
  utils: {
    random(min, max) {
      return min + Math.random() * (max - min);
    },
  },
};

const gsap = window.gsap || gsapFallback;

/* ---------- Motion (dengan cadangan GSAP bila CDN gagal) ---------- */
let animate;
let spring;
try {
  ({ animate, spring } = await import(MOTION_URL));
} catch (err) {
  console.warn("[archives] Motion gagal dimuat, memakai cadangan.", err);
}

const $ = (id) => document.getElementById(id);

if (typeof animate !== "function") {
  const KEY = { rotate: "rotation" };
  animate = (el, props, o = {}) => {
    const from = {};
    const to = {};
    let hasFrom = false;
    for (const [k0, v] of Object.entries(props)) {
      const k = KEY[k0] || k0;
      if (Array.isArray(v)) {
        from[k] = v[0];
        to[k] = v[v.length - 1];
        hasFrom = true;
      } else {
        to[k] = v;
      }
    }
    const vars = {
      ...to,
      duration: o.type ? 0.45 : (o.duration ?? 0.32),
      delay: o.delay ?? 0,
      ease: o.type ? "back.out(1.4)" : "power2.out",
      repeat: o.repeat === Infinity ? -1 : 0,
      yoyo: o.repeatType === "reverse",
      overwrite: "auto",
    };
    return hasFrom ? gsap.fromTo(el, from, vars) : gsap.to(el, vars);
  };
  spring = "spring";
}

const springOpts = (stiffness = 280, damping = 20, extra = {}) => ({
  type: spring,
  stiffness,
  damping,
  ...extra,
});

/* ---------- Utilitas ---------- */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const mqMobile = window.matchMedia("(max-width: 900px)");
const canHover = window.matchMedia("(hover: hover)");
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const idle = window.requestIdleCallback
  ? (fn) => window.requestIdleCallback(fn, { timeout: 1200 })
  : (fn) => setTimeout(fn, 250);

/* ---------- Referensi DOM ---------- */
const coverStage = $("coverStage");
const bookStage = $("bookStage");
const openBookTrigger = $("openBookTrigger");
const coverEyebrow = $("coverEyebrow");
const coverImg = $("coverImg");
const coverInside = $("coverInside");
const tapHint = $("tapHint");

const backToCoverBtn = $("backToCoverBtn");
const chapterDrawerBtn = $("chapterDrawerBtn");
const closeDrawerBtn = $("closeDrawerBtn");
const chapterDrawer = $("chapterDrawer");
const drawerBackdrop = $("drawerBackdrop");
const chapterList = $("chapterList");
const pageIndicator = $("pageIndicator");
const progressFill = $("progressFill");

const swipeArea = $("swipeArea");
const bookSpread = $("bookSpread");
const stickerStage = $("stickerStage");
const sceneImage = $("sceneImage");
const accentSticker = $("accentSticker");
const graduationBanner = $("graduationBanner");
const sceneCaption = $("sceneCaption");
const storyScroll = $("storyScroll");
const storyTapArea = $("storyTapArea");
const sceneChapter = $("sceneChapter");
const sceneTitle = $("sceneTitle");
const sceneText = $("sceneText");
const letterClosing = $("letterClosing");
const openBouquetBtn = $("openBouquetBtn");
const storyHint = $("storyHint");

const prevBtn = $("prevBtn");
const nextBtn = $("nextBtn");
const nextLabel = $("nextLabel");

const bouquetFinale = $("bouquetFinale");
const finaleBouquetBtn = $("finaleBouquetBtn");
const finaleBouquetImg = $("finaleBouquetImg");
const finaleCard = $("finaleCard");
const closeFinaleBtn = $("closeFinaleBtn");
const replayPetalsBtn = $("replayPetalsBtn");

const musicToggle = $("musicToggle");
const cassetteIcon = $("cassetteIcon");
const musicStatus = $("musicStatus");
const bgmAudio = $("bgmAudio");

const scenes = BOOK_CONFIG.scenes;
let currentIndex = 0;
let renderToken = 0;
let storyTimer = 0;
let storyDone = true;
let opening = false;
let finaleOpen = false;
let floatTimer = 0;

/* ============================================================
 *  1. RESIZE OBSERVER (skala tipografi & stiker desktop)
 * ============================================================ */
if ("ResizeObserver" in window) {
  new ResizeObserver(([entry]) => {
    const w = entry.contentRect.width;
    if (w > 0) bookSpread.style.setProperty("--u", `${w / 100}px`);
  }).observe(bookSpread);
}

/* ============================================================
 *  2. MOTION — interaksi tactile (spring)
 * ============================================================ */
const baseRot = (el) => Number(el.dataset.tilt || 0);

function tactile(
  listenEl,
  targets,
  { scale = 1.05, rot = 0, press = 0.95 } = {},
) {
  if (!listenEl) return;
  const list = () =>
    (Array.isArray(targets) ? targets : [targets]).filter(Boolean);
  let inside = false;

  const spring_ = (s, r, stiff = 290, damp = 20) => {
    list().forEach((t) => {
      animate(t, { scale: s, rotate: baseRot(t) + r }, springOpts(stiff, damp));
    });
  };
  const restScale = () => (inside ? scale : 1);
  const restRot = () => (inside ? rot : 0);

  listenEl.addEventListener("pointerenter", (e) => {
    if (e.pointerType === "touch" || listenEl.disabled) return;
    inside = true;
    spring_(scale, rot, 260, 18);
  });
  listenEl.addEventListener("pointerleave", () => {
    inside = false;
    if (listenEl.disabled) return;
    spring_(1, 0, 250, 22);
  });
  listenEl.addEventListener("pointerdown", () => {
    if (listenEl.disabled) return;
    spring_(press, -rot * 0.5, 480, 24);
  });
  const release = () => {
    if (listenEl.disabled) return;
    spring_(restScale(), restRot(), 320, 15);
  };
  listenEl.addEventListener("pointerup", release);
  listenEl.addEventListener("pointercancel", release);
}

function popIn(
  el,
  {
    fromScale = 0.9,
    y = 10,
    rotFrom = 0,
    rotTo = 0,
    delay = 0,
    stiff = 240,
    damp = 20,
  } = {},
) {
  el.dataset.tilt = String(rotTo);
  animate(el, { opacity: [0, 1] }, { duration: 0.22, delay });
  animate(
    el,
    { scale: [fromScale, 1], y: [y, 0], rotate: [rotFrom, rotTo] },
    springOpts(stiff, damp, { delay }),
  );
}

function popOut(el, { scale = 0.94, rot = 0 } = {}) {
  animate(el, { opacity: 0 }, { duration: 0.13 });
  animate(el, { scale, rotate: rot }, { duration: 0.14, ease: "easeIn" });
}

/* Percikan kelopak bunga ringan saat stiker atau buket diketuk */
const PETAL_COLORS = ["#f2cfd5", "#e8a8b4", "#f9e3dc", "#e5b880"];
function burstPetals(x, y, count = 7) {
  if (reduceMotion.matches || !hasGsap) return;
  for (let i = 0; i < count; i++) {
    const s = document.createElement("span");
    s.className = "burst";
    s.style.background = PETAL_COLORS[i % PETAL_COLORS.length];
    document.body.appendChild(s);
    gsap.set(s, {
      x,
      y,
      xPercent: -50,
      yPercent: -50,
      scale: gsap.utils.random(0.75, 1.3),
      rotation: gsap.utils.random(0, 180),
    });
    gsap.to(s, {
      x: x + gsap.utils.random(-85, 85),
      y: y - gsap.utils.random(50, 120),
      rotation: gsap.utils.random(-120, 120),
      opacity: 0,
      duration: gsap.utils.random(0.7, 1.05),
      ease: "power2.out",
      onComplete: () => s.remove(),
    });
  }
}

/* ============================================================
 *  3. AUDIO
 * ============================================================ */
let isMusicPlaying = false;
let musicUnavailable = false;
let autoMusicTried = false;
let sway = null;

function renderMusicUI() {
  musicToggle.setAttribute("aria-pressed", String(isMusicPlaying));
  musicToggle.classList.toggle("is-unavailable", musicUnavailable);
  musicStatus.textContent = musicUnavailable
    ? "Belum ada musik"
    : isMusicPlaying
      ? "Jeda"
      : "Putar musik";
  musicToggle.title = musicUnavailable
    ? "Tambahkan file assets/audio/bgm.mp3"
    : "Our Playlist";
}

function setSway(on) {
  if (reduceMotion.matches) return;
  if (on) {
    if (!sway) {
      sway = animate(
        cassetteIcon,
        { rotate: [-4, 4] },
        {
          duration: 1.2,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
        },
      );
    } else if (typeof sway.play === "function") {
      sway.play();
    }
  } else if (sway && typeof sway.pause === "function") {
    sway.pause();
  }
}

async function playMusic() {
  if (musicUnavailable) return;
  if (!bgmAudio.getAttribute("src")) {
    bgmAudio.src = BOOK_CONFIG.musicFile;
    bgmAudio.volume = 0.45;
  }
  try {
    await bgmAudio.play();
    isMusicPlaying = true;
    setSway(true);
  } catch (err) {
    isMusicPlaying = false;
    if (err && err.name !== "NotAllowedError" && err.name !== "AbortError") {
      musicUnavailable = true;
    }
  }
  renderMusicUI();
}

function pauseMusic() {
  bgmAudio.pause();
  isMusicPlaying = false;
  setSway(false);
  renderMusicUI();
}

bgmAudio.addEventListener("error", () => {
  musicUnavailable = true;
  isMusicPlaying = false;
  setSway(false);
  renderMusicUI();
});

musicToggle.addEventListener("click", () => {
  autoMusicTried = true;
  if (isMusicPlaying) pauseMusic();
  else playMusic();
});

/* ============================================================
 *  4. CONFETTI (hanya di Epilog) & KELOPAK BUNGA RINGAN (pre-rendered sprite)
 * ============================================================ */
const confetti = (() => {
  const canvas = $("confettiCanvas");
  const ctx = canvas.getContext("2d");
  const COLORS = [
    "#f2cfd5",
    "#e8a6b3",
    "#fde8ec",
    "#e6be7a",
    "#d4a25e",
    "#fff3dc",
    "#dce6d4",
  ];
  const LIFE = 4.5;
  let pieces = [];
  let running = false;
  let clock = 0;
  let W = 0;
  let H = 0;

  function fit() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function tick(_time, deltaTime) {
    const dt = Math.min(deltaTime, 50) / 1000;
    clock += dt;
    ctx.clearRect(0, 0, W, H);
    let alive = 0;
    for (const p of pieces) {
      if (clock < p.delay) {
        alive++;
        continue;
      }
      const age = clock - p.delay;
      p.y += p.vy * dt;
      p.x += (p.vx + Math.sin(age * p.sway + p.phase) * 24) * dt;
      p.rot += p.vr * dt;
      if (p.y > H + 20 || age > LIFE) continue;
      alive++;
      const fade = Math.min(1, (LIFE - age) / 1.1);
      ctx.globalAlpha = Math.max(0, fade);
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }
    ctx.globalAlpha = 1;
    if (!alive) stop();
  }

  function start() {
    if (reduceMotion.matches || !hasGsap) return;
    stop();
    fit();
    const r = gsap.utils.random;
    pieces = Array.from({ length: 55 }, () => ({
      x: r(0, W),
      y: r(-30, -10),
      w: r(6, 10),
      h: r(4, 7),
      vx: r(-24, 24),
      vy: r(120, 210),
      rot: r(0, 6.28),
      vr: r(-3.5, 3.5),
      sway: r(1.5, 3.0),
      phase: r(0, 6.28),
      delay: r(0, 1.5),
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    }));
    clock = 0;
    running = true;
    canvas.classList.add("is-live");
    gsap.ticker.add(tick);
  }

  function stop() {
    if (!running) return;
    running = false;
    gsap.ticker.remove(tick);
    ctx.clearRect(0, 0, W, H);
    canvas.classList.remove("is-live");
    pieces = [];
  }

  window.addEventListener("resize", () => running && fit());
  return { start, stop };
})();

/* Hujan kelopak ultra-ringan: memakai sprite offscreen agar 60fps tanpa lag */
const petalRain = (() => {
  const canvas = $("petalCanvas");
  const ctx = canvas.getContext("2d");
  const COLORS = [
    "rgba(242, 198, 207, 0.92)",
    "rgba(232, 165, 178, 0.88)",
    "rgba(250, 224, 214, 0.92)",
    "rgba(220, 176, 122, 0.78)",
  ];

  // Pre-render 4 kelopak ke offscreen canvas sekali saja
  const sprites = COLORS.map((color) => {
    const c = document.createElement("canvas");
    c.width = 24;
    c.height = 30;
    const g = c.getContext("2d");
    g.fillStyle = color;
    g.translate(12, 15);
    g.beginPath();
    g.moveTo(0, -12);
    g.bezierCurveTo(9, -4, 9, 8, 0, 12);
    g.bezierCurveTo(-9, 8, -9, -4, 0, -12);
    g.fill();
    return c;
  });

  let petals = [];
  let running = false;
  let W = 0;
  let H = 0;
  let rafId = 0;
  let lastT = 0;

  function fit() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function makePetal(spawnTop = true) {
    return {
      x: Math.random() * W,
      y: spawnTop ? -24 - Math.random() * H * 0.3 : Math.random() * H,
      scale: 0.65 + Math.random() * 0.65,
      vx: (Math.random() - 0.5) * 24,
      vy: 48 + Math.random() * 54,
      swayAmp: 16 + Math.random() * 20,
      swayFreq: 1.1 + Math.random() * 1.2,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 1.6,
      phase: Math.random() * Math.PI * 2,
      sprite: sprites[Math.floor(Math.random() * sprites.length)],
      t: Math.random() * 10,
    };
  }

  function frame(now) {
    if (!running) return;
    const dt = Math.min(now - lastT, 50) / 1000;
    lastT = now;
    ctx.clearRect(0, 0, W, H);

    for (let i = 0; i < petals.length; i++) {
      const p = petals[i];
      p.t += dt;
      p.y += p.vy * dt;
      p.x += (p.vx + Math.sin(p.t * p.swayFreq + p.phase) * p.swayAmp) * dt;
      p.rot += p.vr * dt;

      if (p.y > H + 26) {
        petals[i] = makePetal(true);
        continue;
      }

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      const sz = 24 * p.scale;
      const sh = 30 * p.scale;
      ctx.drawImage(p.sprite, -sz / 2, -sh / 2, sz, sh);
      ctx.restore();
    }

    rafId = requestAnimationFrame(frame);
  }

  function start() {
    if (reduceMotion.matches) return;
    fit();
    if (!petals.length) {
      petals = Array.from({ length: 28 }, () => makePetal(false));
    }
    if (!running) {
      running = true;
      lastT = performance.now();
      rafId = requestAnimationFrame(frame);
    }
  }

  function pulse() {
    if (reduceMotion.matches) return;
    fit();
    for (let i = 0; i < 12; i++) {
      const p = makePetal(true);
      p.y = -12 - Math.random() * 120;
      p.vy += 32;
      petals.push(p);
    }
    if (petals.length > 44) petals.length = 44;
    if (!running) start();
  }

  function stop() {
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
    ctx.clearRect(0, 0, W, H);
    petals = [];
  }

  window.addEventListener("resize", () => running && fit());
  return { start, pulse, stop };
})();

/* ============================================================
 *  5. TEKS BERCERITA — animasi mengetik halus berbasis CSS compositor
 * ============================================================ */
function buildStoryWords(rawText, instant = false) {
  const frag = document.createDocumentFragment();
  const paragraphs = rawText
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  const totalWords = paragraphs.reduce(
    (sum, p) => sum + p.split(/\s+/).length,
    0,
  );
  const stepMs = Math.min(26, 1750 / Math.max(totalWords, 1));
  let wordIndex = 0;

  paragraphs.forEach((para) => {
    const p = document.createElement("p");
    para.split(/\s+/).forEach((w, i, arr) => {
      const span = document.createElement("span");
      span.className = "story-word";
      span.textContent = w;
      span.style.setProperty("--d", `${Math.round(90 + wordIndex * stepMs)}ms`);
      wordIndex++;
      p.appendChild(span);
      if (i < arr.length - 1) p.appendChild(document.createTextNode(" "));
    });
    frag.appendChild(p);
  });

  sceneText.classList.toggle("is-revealed", instant);
  sceneText.replaceChildren(frag);
  return Math.round(90 + wordIndex * stepMs + 420);
}

const scroller = () => (mqMobile.matches ? swipeArea : storyScroll);

function updateScrollHint() {
  if (!storyDone) return;
  const el = scroller();
  const overflow = el.scrollHeight > el.clientHeight + 8 && el.scrollTop < 20;
  storyHint.textContent = overflow
    ? "Gulir ke bawah untuk membaca lanjutannya"
    : "";
}

function onStoryDone() {
  if (storyDone) return;
  storyDone = true;
  sceneText.classList.add("is-revealed");
  updateScrollHint();
}

function completeStory() {
  clearTimeout(storyTimer);
  onStoryDone();
}

storyTapArea.addEventListener("click", completeStory);

[swipeArea, storyScroll].forEach((el) =>
  el.addEventListener(
    "scroll",
    () => {
      if (el.scrollTop > 20 && storyDone && storyHint.textContent) {
        storyHint.textContent = "";
      }
    },
    { passive: true },
  ),
);

/* ============================================================
 *  6. RENDER SCENE — transisi identik & halus di desktop maupun mobile
 * ============================================================ */
const decodedCache = new Map();

function preloadImage(src) {
  if (!src) return Promise.resolve();
  if (decodedCache.has(src)) return decodedCache.get(src);
  const promise = new Promise((resolve) => {
    const im = new Image();
    im.decoding = "async";
    im.src = src;
    if (typeof im.decode === "function") {
      im.decode().then(resolve).catch(resolve);
    } else {
      im.onload = resolve;
      im.onerror = resolve;
    }
  });
  decodedCache.set(src, promise);
  return promise;
}

async function applyImage(img, src) {
  if (!src) return;
  if (img.getAttribute("src") === src) return;
  await Promise.race([preloadImage(src), wait(220)]);
  img.src = src;
}

function tiltFor(i) {
  return (((i * 37) % 7) - 3) * 0.6;
}

function syncHash(index) {
  const targetHash = `#bab-${index + 1}`;
  if (window.location.hash !== targetHash) {
    history.replaceState(null, "", targetHash);
  }
}

async function renderScene(index, dir = "none") {
  const data = scenes[index];
  if (!data) return;
  const token = ++renderToken;
  const d = dir === "next" ? 1 : dir === "prev" ? -1 : 0;
  const instant = reduceMotion.matches || !hasGsap;

  clearTimeout(storyTimer);
  confetti.stop();
  gsap.killTweensOf([storyTapArea, sceneChapter, sceneTitle]);

  const mainReady = applyImage(sceneImage, data.image);
  const accentReady = data.accent
    ? applyImage(accentSticker, data.accent)
    : Promise.resolve();

  /* --- EXIT (seragam vertikal + fade di web & mobile) --- */
  if (d !== 0 && !instant) {
    gsap.to(storyTapArea, {
      opacity: 0,
      y: -6,
      duration: 0.14,
      ease: "power2.in",
    });
    popOut(sceneImage, { scale: 0.95, rot: baseRot(sceneImage) - d * 2 });
    if (!accentSticker.hidden) popOut(accentSticker, { scale: 0.82 });
    await Promise.all([wait(140), mainReady, accentReady]);
    if (token !== renderToken) return;
  } else {
    await Promise.all([mainReady, accentReady]);
    if (token !== renderToken) return;
  }

  /* --- SWAP KONTEN --- */
  sceneChapter.textContent = data.chapter;
  sceneTitle.textContent = data.title;
  sceneCaption.textContent = data.caption || "";
  const totalRevealMs = buildStoryWords(data.text, instant);
  storyHint.textContent = instant ? "" : "Ketuk teks untuk mempercepat";

  bookSpread.classList.remove("layout-center", "layout-split", "layout-letter");
  if (data.layout) bookSpread.classList.add(`layout-${data.layout}`);

  const isLast = index === scenes.length - 1;
  pageIndicator.textContent = `${String(index + 1).padStart(2, "0")} / ${scenes.length}`;
  gsap.to(progressFill, {
    scaleX: (index + 1) / scenes.length,
    duration: instant ? 0 : 0.32,
    ease: "power2.out",
    overwrite: true,
  });

  prevBtn.disabled = index === 0;
  nextLabel.textContent = isLast ? "Terima Buket" : "Selanjutnya";
  letterClosing.hidden = !isLast;

  chapterList.querySelectorAll(".chapter-chip").forEach((chip, i) => {
    chip.classList.toggle("active", i === index);
    if (i === index) chip.setAttribute("aria-current", "true");
    else chip.removeAttribute("aria-current");
  });

  sceneImage.alt = data.caption || data.title;
  accentSticker.hidden = !data.accent;
  graduationBanner.hidden = !data.graduationGreeting;
  if (data.graduationGreeting) {
    graduationBanner.textContent = data.graduationGreeting;
  }

  storyScroll.scrollTop = 0;
  swipeArea.scrollTop = 0;
  requestAnimationFrame(updateScrollHint);

  for (const offset of [1, -1, 2]) {
    const neighbor = scenes[index + offset];
    if (neighbor) {
      preloadImage(neighbor.image);
      if (neighbor.accent) preloadImage(neighbor.accent);
    }
  }

  syncHash(index);

  /* --- ENTER (seragam, 60fps GPU-composited) --- */
  const tilt = tiltFor(index);
  storyDone = false;

  if (instant) {
    gsap.set([storyTapArea, sceneChapter, sceneTitle], {
      opacity: 1,
      clearProps: "transform",
    });
    sceneImage.dataset.tilt = String(tilt);
    onStoryDone();
  } else {
    popIn(sceneImage, {
      fromScale: 0.93,
      y: 8,
      rotFrom: tilt - d * 3,
      rotTo: tilt,
      stiff: 220,
      damp: 22,
    });
    if (data.accent) {
      popIn(accentSticker, {
        fromScale: 0.72,
        y: 6,
        rotFrom: -10,
        rotTo: -tilt * 2.5 + 3,
        delay: 0.06,
        stiff: 240,
        damp: 19,
      });
    }
    if (data.graduationGreeting) {
      animate(
        graduationBanner,
        { opacity: [0, 1], y: [-6, 0] },
        { duration: 0.28, delay: 0.05 },
      );
    }

    gsap.fromTo(
      storyTapArea,
      { opacity: 0, y: 8 },
      {
        opacity: 1,
        y: 0,
        duration: 0.34,
        ease: "power3.out",
        clearProps: "transform,opacity",
      },
    );

    gsap.fromTo(
      [sceneChapter, sceneTitle],
      { opacity: 0, y: 5 },
      {
        opacity: 1,
        y: 0,
        duration: 0.3,
        stagger: 0.04,
        ease: "power2.out",
        clearProps: "transform,opacity",
      },
    );

    storyTimer = setTimeout(() => {
      if (token === renderToken) onStoryDone();
    }, totalRevealMs);
  }

  if (data.confetti) {
    gsap.delayedCall(
      instant ? 0 : 0.32,
      () => token === renderToken && confetti.start(),
    );
  }
}

/* ============================================================
 *  7. FINALE: BUKET BUNGA KELULUSAN LAYAR PENUH (ZERO-LAG)
 * ============================================================ */
function openBouquetFinale() {
  if (finaleOpen) return;
  finaleOpen = true;
  closeDrawer();
  confetti.stop(); // hanya jalankan 1 canvas (#petalCanvas) agar 60fps mulus
  clearTimeout(floatTimer);
  gsap.killTweensOf([bouquetFinale, finaleBouquetImg, finaleCard]);
  finaleBouquetImg.classList.remove("is-floating");

  bouquetFinale.hidden = false;

  const startVisuals = () => {
    if (!finaleOpen) return;
    petalRain.start();

    if (reduceMotion.matches || !hasGsap) {
      closeFinaleBtn.focus();
      return;
    }

    gsap.fromTo(
      bouquetFinale,
      { opacity: 0 },
      { opacity: 1, duration: 0.32, ease: "power2.out", clearProps: "opacity" },
    );

    gsap.fromTo(
      finaleBouquetImg,
      { opacity: 0, y: 72, scale: 0.78, rotation: -3 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        rotation: 0,
        duration: 0.72,
        delay: 0.04,
        ease: "back.out(1.35)",
        clearProps: "transform,opacity",
      },
    );

    gsap.fromTo(
      finaleCard,
      { opacity: 0, y: 18 },
      {
        opacity: 1,
        y: 0,
        duration: 0.42,
        delay: 0.22,
        ease: "power3.out",
        clearProps: "transform,opacity",
      },
    );

    floatTimer = setTimeout(() => {
      if (finaleOpen) finaleBouquetImg.classList.add("is-floating");
    }, 780);

    setTimeout(() => closeFinaleBtn.focus(), 100);
  };

  // Pastikan gambar buket sudah ter-decode sebelum animasi dimulai agar nol stutter
  preloadImage("assets/images/bouquet-finale.webp").then(startVisuals);
}

function closeBouquetFinale() {
  if (!finaleOpen) return;
  finaleOpen = false;
  clearTimeout(floatTimer);
  gsap.killTweensOf([bouquetFinale, finaleBouquetImg, finaleCard]);
  finaleBouquetImg.classList.remove("is-floating");
  petalRain.stop();

  const finish = () => {
    bouquetFinale.hidden = true;
    gsap.set([bouquetFinale, finaleBouquetImg, finaleCard], {
      clearProps: "all",
    });
    nextBtn.focus();
  };

  if (reduceMotion.matches || !hasGsap) return finish();

  gsap.to(bouquetFinale, {
    opacity: 0,
    duration: 0.22,
    ease: "power2.in",
    onComplete: finish,
  });
}

openBouquetBtn.addEventListener("click", openBouquetFinale);
closeFinaleBtn.addEventListener("click", closeBouquetFinale);
replayPetalsBtn.addEventListener("click", () => {
  petalRain.pulse();
  const r = finaleBouquetImg.getBoundingClientRect();
  burstPetals(r.left + r.width / 2, r.top + r.height * 0.35, 10);
});
finaleBouquetBtn.addEventListener("click", (e) => {
  animate(finaleBouquetImg, { scale: [1, 1.045, 1] }, springOpts(300, 16));
  petalRain.pulse();
  const r = finaleBouquetBtn.getBoundingClientRect();
  const cx = e.clientX || r.left + r.width / 2;
  const cy = e.clientY || r.top + r.height * 0.4;
  burstPetals(cx, cy, 10);
});

/* ============================================================
 *  8. NAVIGASI, LACI BAB, SWIPE, KEYBOARD
 * ============================================================ */
function goTo(index, dir) {
  if (index < 0 || index >= scenes.length || index === currentIndex) return;
  const direction = dir || (index > currentIndex ? "next" : "prev");
  currentIndex = index;
  renderScene(currentIndex, direction);
}

const goNext = () => {
  if (currentIndex === scenes.length - 1) {
    openBouquetFinale();
    return;
  }
  goTo(currentIndex + 1, "next");
};

const goPrev = () => goTo(currentIndex - 1, "prev");

nextBtn.addEventListener("click", goNext);
prevBtn.addEventListener("click", goPrev);

// Daftar bab
scenes.forEach((sc, idx) => {
  const chip = document.createElement("button");
  chip.type = "button";
  chip.className = "chapter-chip";
  const num = document.createElement("span");
  num.className = "chip-num";
  num.textContent = String(sc.id).padStart(2, "0");
  const box = document.createElement("span");
  const title = document.createElement("span");
  title.className = "chip-title";
  title.textContent = sc.title;
  const chap = document.createElement("span");
  chap.className = "chip-chapter";
  chap.textContent = sc.chapter;
  box.append(title, chap);
  chip.append(num, box);
  chip.addEventListener("click", () => {
    closeDrawer();
    goTo(idx);
  });
  chapterList.appendChild(chip);
});

let drawerOpen = false;
function openDrawer() {
  if (drawerOpen) return;
  drawerOpen = true;
  gsap.killTweensOf([chapterDrawer, drawerBackdrop]);
  drawerBackdrop.hidden = false;
  chapterDrawer.hidden = false;
  chapterDrawerBtn.setAttribute("aria-expanded", "true");

  const active = chapterList.querySelector(".chapter-chip.active");
  if (active) active.scrollIntoView({ block: "center" });

  if (reduceMotion.matches || !hasGsap) {
    (active || closeDrawerBtn).focus();
    return;
  }

  gsap.fromTo(
    drawerBackdrop,
    { opacity: 0 },
    { opacity: 1, duration: 0.2, clearProps: "opacity" },
  );
  gsap.fromTo(
    chapterDrawer,
    { opacity: 0, y: -10, scale: 0.98 },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.24,
      ease: "power3.out",
      clearProps: "transform,opacity",
    },
  );
  setTimeout(() => (active || closeDrawerBtn).focus(), 50);
}

function closeDrawer({ restoreFocus = false } = {}) {
  if (!drawerOpen) return;
  drawerOpen = false;
  chapterDrawerBtn.setAttribute("aria-expanded", "false");
  gsap.killTweensOf([chapterDrawer, drawerBackdrop]);
  const finish = () => {
    chapterDrawer.hidden = true;
    drawerBackdrop.hidden = true;
    gsap.set([chapterDrawer, drawerBackdrop], { clearProps: "all" });
    if (restoreFocus) chapterDrawerBtn.focus();
  };
  if (reduceMotion.matches || !hasGsap) return finish();
  gsap.to(chapterDrawer, {
    opacity: 0,
    y: -6,
    duration: 0.15,
    ease: "power2.in",
    onComplete: finish,
  });
  gsap.to(drawerBackdrop, { opacity: 0, duration: 0.15 });
}

chapterDrawerBtn.addEventListener("click", () =>
  drawerOpen ? closeDrawer({ restoreFocus: true }) : openDrawer(),
);
closeDrawerBtn.addEventListener("click", () =>
  closeDrawer({ restoreFocus: true }),
);
drawerBackdrop.addEventListener("click", () =>
  closeDrawer({ restoreFocus: true }),
);

document.addEventListener("keydown", (e) => {
  if (finaleOpen) {
    if (e.key === "Escape") closeBouquetFinale();
    return;
  }
  if (bookStage.classList.contains("hidden")) return;
  if (e.key === "Escape") closeDrawer({ restoreFocus: true });
  else if (e.key === "ArrowRight" && !drawerOpen) goNext();
  else if (e.key === "ArrowLeft" && !drawerOpen) goPrev();
});

// Swipe: hanya gerak horizontal dominan agar tidak bentrok dengan scroll vertikal
let touchStart = null;
swipeArea.addEventListener(
  "touchstart",
  (e) => {
    const t = e.changedTouches[0];
    touchStart = { x: t.screenX, y: t.screenY, t: performance.now() };
  },
  { passive: true },
);
swipeArea.addEventListener(
  "touchend",
  (e) => {
    if (!touchStart || drawerOpen || finaleOpen) return;
    const t = e.changedTouches[0];
    const dx = touchStart.x - t.screenX;
    const dy = touchStart.y - t.screenY;
    const fast = performance.now() - touchStart.t < 800;
    touchStart = null;
    if (fast && Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      if (dx > 0) goNext();
      else goPrev();
    }
  },
  { passive: true },
);

/* ============================================================
 *  9. STAGE 0 -> BUKU: transisi buka buku mulus tanpa jeda
 * ============================================================ */
function showBook(startIndex = 0) {
  coverStage.classList.add("hidden");
  coverStage.classList.remove("active");
  bookStage.classList.remove("hidden");
  bookStage.classList.add("active");
  gsap.set([coverImg, coverInside, coverEyebrow, tapHint], {
    clearProps: "all",
  });

  currentIndex = startIndex;

  if (!reduceMotion.matches && hasGsap) {
    gsap.fromTo(
      bookStage,
      { opacity: 0 },
      { opacity: 1, duration: 0.28, ease: "power2.out", clearProps: "opacity" },
    );
  }
  renderScene(startIndex, "none");
  opening = false;
  idle(() => {
    preloadImage("assets/images/bouquet-finale.webp");
  });
}

function openBook() {
  if (opening) return;
  opening = true;
  if (!autoMusicTried) {
    autoMusicTried = true;
    playMusic();
  }
  if (reduceMotion.matches || !hasGsap) return showBook(0);

  gsap
    .timeline({ onComplete: () => showBook(0) })
    .to(
      [coverEyebrow, tapHint],
      { opacity: 0, y: 6, duration: 0.2, ease: "power2.in" },
      0,
    )
    .set(coverInside, { opacity: 1 }, 0.04)
    .to(
      coverImg,
      {
        rotationY: -108,
        transformPerspective: 1600,
        transformOrigin: "left center",
        duration: 0.78,
        ease: "power3.inOut",
      },
      0.05,
    )
    .fromTo(
      coverInside,
      { scale: 1 },
      { scale: 1.04, duration: 0.78, ease: "power2.inOut" },
      0.05,
    )
    .to(coverImg, { opacity: 0, duration: 0.16 }, "-=0.18");
}

openBookTrigger.addEventListener("click", openBook);

openBookTrigger.addEventListener("pointerenter", (e) => {
  if (
    opening ||
    e.pointerType === "touch" ||
    !canHover.matches ||
    reduceMotion.matches ||
    !hasGsap
  )
    return;
  gsap.to(coverImg, {
    rotationY: -7,
    transformPerspective: 1600,
    transformOrigin: "left center",
    duration: 0.42,
    ease: "power2.out",
    overwrite: "auto",
  });
});
openBookTrigger.addEventListener("pointerleave", () => {
  if (opening || !hasGsap) return;
  gsap.to(coverImg, {
    rotationY: 0,
    duration: 0.42,
    ease: "power2.out",
    overwrite: "auto",
  });
});

backToCoverBtn.addEventListener("click", () => {
  clearTimeout(storyTimer);
  renderToken++;
  confetti.stop();
  closeDrawer();
  closeBouquetFinale();
  history.replaceState(null, "", window.location.pathname + window.location.search);
  bookStage.classList.add("hidden");
  bookStage.classList.remove("active");
  coverStage.classList.remove("hidden");
  coverStage.classList.add("active");
  coverIntro();
});

/* ============================================================
 *  10. INTRO COVER & INTERAKSI
 * ============================================================ */
function coverIntro() {
  if (reduceMotion.matches || !hasGsap) return;
  gsap.from(coverImg, {
    opacity: 0,
    y: 16,
    rotation: -1.5,
    duration: 0.55,
    ease: "power3.out",
    clearProps: "transform,opacity",
  });
  gsap.from([coverEyebrow, tapHint], {
    opacity: 0,
    y: 6,
    duration: 0.4,
    delay: 0.15,
    stagger: 0.08,
    clearProps: "transform,opacity",
  });
}

// Spring tactile
tactile(stickerStage, [sceneImage, accentSticker], {
  scale: 1.04,
  rot: 1.5,
  press: 0.95,
});
[
  prevBtn,
  nextBtn,
  musicToggle,
  backToCoverBtn,
  chapterDrawerBtn,
  openBouquetBtn,
  closeFinaleBtn,
  replayPetalsBtn,
].forEach((b) => tactile(b, b, { scale: 1.03, press: 0.96 }));

stickerStage.addEventListener("click", (e) => {
  const r = stickerStage.getBoundingClientRect();
  burstPetals(
    e.clientX || r.left + r.width / 2,
    e.clientY || r.top + r.height / 2,
    7,
  );
});

renderMusicUI();

// Bila URL memiliki #bab-N, langsung buka ke halaman tersebut (tahan refresh)
const hashMatch = window.location.hash.match(/^#bab-(\d+)$/);
if (hashMatch) {
  const idx = Number(hashMatch[1]) - 1;
  if (idx >= 0 && idx < scenes.length) {
    preloadImage("assets/images/scapbook.webp").then(() => showBook(idx));
  } else {
    coverIntro();
  }
} else {
  coverIntro();
}
