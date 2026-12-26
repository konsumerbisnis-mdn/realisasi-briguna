/* Tema musiman Natal & Tahun Baru: salju turun, tumpukan salju di kotak (bisa diusap jadi bola,
   2 bola jadi snowman), kembang api dan hiasan. Aktif 1 Desember s.d. 15 Januari; bisa dimatikan. */
(() => {
  "use strict";
  const now = new Date(), M = now.getMonth(), D = now.getDate();
  if (!(M === 11 || (M === 0 && D <= 15))) return;
  const YEAR = M === 11 ? now.getFullYear() + 1 : now.getFullYear();
  const root = document.documentElement, KEY = "rr.season";
  const get = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  const set = v => { try { localStorage.setItem(KEY, v); } catch (e) { /* abaikan */ } };
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = s => document.querySelector(s);
  const rnd = (a, b) => a + Math.random() * (b - a);
  let on = get() !== "off";

  /* ---------- hiasan (SVG) ---------- */
  const svg = (vb, body, cls) => `<svg class="${cls}" viewBox="${vb}" aria-hidden="true">${body}</svg>`;
  const TREE = svg("0 0 48 60", '<path fill="#1f8a4c" d="M24 4 10 22h7L6 36h9L3 50h42L33 36h9L31 22h7z"/><rect x="20" y="50" width="8" height="8" fill="#8a5a2b"/><path fill="#ffd54a" d="m24 0 2 4 4 .6-3 3 .8 4.4-3.8-2-3.8 2 .8-4.4-3-3 4-.6z"/><circle cx="18" cy="31" r="2.6" fill="#e53935"/><circle cx="30" cy="25" r="2.6" fill="#ffd54a"/><circle cx="27" cy="43" r="2.6" fill="#e53935"/><circle cx="14" cy="45" r="2.6" fill="#4fc3f7"/><circle cx="35" cy="45" r="2.6" fill="#ffd54a"/>', "xm xm-tree");
  const GIFT = svg("0 0 40 40", '<rect x="5" y="16" width="30" height="21" rx="2" fill="#e53935"/><rect x="3" y="11" width="34" height="8" rx="2" fill="#f4511e"/><rect x="17" y="11" width="6" height="26" fill="#ffd54a"/><path fill="none" stroke="#ffd54a" stroke-width="3" d="M20 11c-3-8-12-6-8 0M20 11c3-8 12-6 8 0"/>', "xm xm-gift");
  const BELL = svg("0 0 40 40", '<path fill="#ffca28" d="M20 6c-8 0-10 8-10 14 0 6-4 8-5 11h30c-1-3-5-5-5-11 0-6-2-14-10-14z"/><circle cx="20" cy="34" r="4" fill="#ffb300"/><path fill="#d32f2f" d="M20 7 11 2v9zM20 7l9-5v9z"/><circle cx="20" cy="7" r="3" fill="#e53935"/>', "xm xm-bell");
  const HAT = svg("0 0 40 32", '<path fill="#d32f2f" d="M5 26C9 10 20 2 30 6c5 2 6 8 6 13l-5-6c-2 6-2 9-1 13z"/><rect x="2" y="23" width="31" height="8" rx="4" fill="#fff" stroke="#c7d6ea"/><circle cx="35" cy="19" r="4.5" fill="#fff" stroke="#c7d6ea"/>', "xm-hat");
  const FLAKE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v20M3.3 7l17.4 10M20.7 7 3.3 17M9 3.5 12 6l3-2.5M9 20.5 12 18l3 2.5"/></svg>';
  const SNOWMAN = '<svg viewBox="0 0 70 112" aria-hidden="true"><g stroke="#6b4a2b" stroke-width="3" stroke-linecap="round"><path d="M14 66 2 52M5 56l-4-1M56 66l12-14M65 56l4-1"/></g><circle cx="35" cy="80" r="30" fill="#fff" stroke="#9fc0e6" stroke-width="2"/><circle cx="35" cy="37" r="21" fill="#fff" stroke="#9fc0e6" stroke-width="2"/><rect x="17" y="54" width="36" height="8" rx="4" fill="#d32f2f"/><path d="M42 58l8 18-9 2-5-17z" fill="#d32f2f"/><rect x="20" y="17" width="30" height="5" rx="2" fill="#222"/><rect x="25" y="2" width="20" height="17" rx="2" fill="#222"/><rect x="25" y="13" width="20" height="4" fill="#d32f2f"/><circle cx="28" cy="33" r="2.6" fill="#222"/><circle cx="42" cy="33" r="2.6" fill="#222"/><path d="M35 38l17 4-17 3z" fill="#fb8c00"/><path d="M27 48q8 5 16 0" fill="none" stroke="#222" stroke-width="2" stroke-linecap="round"/><g fill="#222"><circle cx="35" cy="72" r="3"/><circle cx="35" cy="84" r="3"/><circle cx="35" cy="96" r="3"/></g></svg>';

  /* ---------- kerangka ---------- */
  const cv = document.createElement("canvas"); cv.id = "snowCv"; cv.setAttribute("aria-hidden", "true");
  const layer = document.createElement("div"); layer.id = "snowLayer";
  document.body.append(cv, layer);
  const ctx = cv.getContext("2d");
  let W = 0, H = 0;
  const size = () => {
    const r = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight;
    cv.width = W * r; cv.height = H * r; ctx.setTransform(r, 0, 0, r, 0, 0);
  };
  size(); addEventListener("resize", size);

  // tombol nyala/mati
  const btn = document.createElement("button");
  btn.type = "button"; btn.id = "seasonBtn"; btn.className = "iconbtn"; btn.innerHTML = FLAKE;
  $("#refreshBtn").before(btn);

  // hiasan di bilah atas, kartu judul, dan logo
  const greet = document.createElement("button");
  greet.type = "button"; greet.className = "ny"; greet.title = "Klik untuk kembang api";
  greet.innerHTML = `<span class="ny-t">Selamat Natal &amp; Tahun Baru</span> <b>${YEAR}</b>`;
  $("#crumb").after(greet);
  const lights = document.createElement("span"); lights.className = "xm lights"; lights.setAttribute("aria-hidden", "true");
  lights.innerHTML = "<i></i>".repeat(60);
  $(".hero-top").append(lights);
  const deco = document.createElement("span"); deco.className = "xm deco"; deco.setAttribute("aria-hidden", "true");
  deco.innerHTML = BELL + GIFT + TREE;
  $(".phbar").append(deco);
  $(".brand").insertAdjacentHTML("beforeend", HAT);

  /* ---------- salju turun ---------- */
  const flakes = [];
  const newFlake = top => ({ x: rnd(0, W), y: top ? rnd(-20, H) : -8, r: rnd(1.2, 3.6), v: rnd(.35, 1.1), p: rnd(0, 6.3) });
  for (let i = 0, n = calm ? 0 : innerWidth < 861 ? 45 : 100; i < n; i++) flakes.push(newFlake(true));

  /* ---------- tumpukan salju di atas kotak ---------- */
  const STEP = 6, MAX = 13;
  const piles = new WeakMap();
  let boxes = [];
  const findBoxes = () => { boxes = [...document.querySelectorAll(".pagehead,.content .sec,.content .tile")]; };
  function pileOf(el, w) {
    const n = Math.max(2, Math.floor((w - 28) / STEP));
    let p = piles.get(el);
    if (!p || p.length !== n) {
      const ph = rnd(0, 9);
      p = Array.from({ length: n }, (_, i) => 5 + 2.5 * Math.sin(i / 5 + ph) + rnd(0, 2));
      piles.set(el, p);
    }
    return p;
  }
  const headH = () => { const h = $(".hero-top"); return h ? h.getBoundingClientRect().bottom : 0; };
  function drawPiles(top) {
    ctx.fillStyle = "#fff"; ctx.strokeStyle = "rgba(96,146,205,.65)"; ctx.lineWidth = 1.2;
    for (const el of boxes) {
      const r = el.getBoundingClientRect();
      if (!r.width || r.top < top + 4 || r.top > H) continue;
      const p = pileOf(el, r.width);
      // salju menumpuk pelan-pelan
      const k = 1 + Math.floor(Math.random() * (p.length - 2));
      if (p[k] < MAX) { p[k] += .5; p[k - 1] += .2; p[k + 1] += .2; }
      const x0 = r.left + 14;
      ctx.beginPath(); ctx.moveTo(x0, r.top + 2);
      for (let i = 0; i < p.length; i++) {
        const x = x0 + i * STEP, nx = x + STEP, h = Math.min(MAX, p[i]), nh = Math.min(MAX, p[i + 1] ?? 0);
        ctx.quadraticCurveTo(x, r.top - h, (x + nx) / 2, r.top - (h + nh) / 2);
      }
      ctx.lineTo(x0 + p.length * STEP, r.top + 2); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
  }

  /* ---------- usap salju jadi bola ---------- */
  const FULL = 420; // banyak salju untuk satu bola
  let hand = 0, hx = 0, hy = 0, lastX = null, lastY = null, puffs = [];
  const handR = () => 5 + 23 * Math.sqrt(Math.min(1, hand / FULL));
  function sweep(x, y) {
    if (!on) return;
    const dx = lastX === null ? 0 : x - lastX, dy = lastY === null ? 0 : y - lastY;
    lastX = hx = x; lastY = hy = y;
    const top = headH();
    for (const el of boxes) {
      const r = el.getBoundingClientRect();
      if (r.top < top + 4 || y < r.top - 26 || y > r.top + 12 || x < r.left || x > r.right) continue;
      const p = pileOf(el, r.width), c = Math.round((x - r.left - 14) / STEP);
      for (let i = c - 3; i <= c + 3; i++) {
        if (i < 0 || i >= p.length || p[i] < 1) continue;
        const take = p[i] * .7; p[i] -= take; hand += take;
        if (Math.random() < .35) puffs.push({ x: r.left + 14 + i * STEP, y: r.top - rnd(2, 10), vx: dx * .08 + rnd(-1, 1), vy: rnd(-2.2, -.4), r: rnd(1.5, 3), t: 40 });
      }
    }
    if (hand >= FULL) { hand = 0; addBall(x, y); }
  }
  addEventListener("pointermove", e => { if (e.pointerType !== "touch" && !e.buttons) sweep(e.clientX, e.clientY); }, { passive: true });
  addEventListener("touchmove", e => sweep(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
  addEventListener("touchend", () => { lastX = lastY = null; }, { passive: true });

  /* ---------- bola salju dan snowman ---------- */
  let things = [], hinted = false;
  const floor = () => { const n = $("#bnav"); return H - (n && getComputedStyle(n).display !== "none" ? n.offsetHeight : 0) - 6; };
  const place = t => { t.el.style.transform = `translate(${t.x}px,${t.y}px)`; };
  function hint(msg) {
    const h = document.createElement("div"); h.className = "snowhint"; h.textContent = msg;
    layer.append(h); setTimeout(() => h.remove(), 5000);
  }
  function make(type, x, y) {
    const w = type === "ball" ? 56 : 84, h = type === "ball" ? 56 : 134;
    const el = document.createElement("div"); el.className = "s" + type;
    el.title = type === "ball" ? "Geser ke bola lain untuk membuat snowman" : "Geser untuk memindahkan · klik dua kali untuk menghapus";
    if (type === "man") el.innerHTML = SNOWMAN;
    layer.append(el);
    const t = { type, el, w, h, x: Math.max(0, Math.min(W - w, x - w / 2)), y: y - h / 2, vy: 0, held: false };
    things.push(t); place(t);
    let ox = 0, oy = 0;
    el.addEventListener("pointerdown", e => { e.preventDefault(); t.held = true; t.vy = 0; ox = e.clientX - t.x; oy = e.clientY - t.y; el.setPointerCapture(e.pointerId); });
    el.addEventListener("pointermove", e => { if (t.held) { t.x = e.clientX - ox; t.y = e.clientY - oy; place(t); } });
    const drop = () => { if (!t.held) return; t.held = false; if (t.type === "ball") merge(t); };
    el.addEventListener("pointerup", drop); el.addEventListener("pointercancel", drop);
    el.addEventListener("dblclick", () => remove(t));
    return t;
  }
  function remove(t) { t.el.remove(); things = things.filter(o => o !== t); }
  function addBall(x, y) {
    const balls = things.filter(t => t.type === "ball");
    if (balls.length >= 5) remove(balls[0]);
    make("ball", x, y);
    if (!hinted) { hinted = true; hint(balls.length ? "Geser satu bola ke bola lainnya untuk membuat snowman ⛄" : "Bola salju jadi! Usap lagi untuk membuat bola kedua."); }
    else if (balls.length === 1) hint("Geser satu bola ke bola lainnya untuk membuat snowman ⛄");
  }
  function merge(a) {
    // ditaruh di atas atau menempel bola lain = ditumpuk
    const b = things.find(o => o !== a && o.type === "ball" && Math.abs(o.x - a.x) < 52 && a.y < o.y + 40);
    if (!b) return;
    const x = b.x + b.w / 2, y = b.y;
    remove(a); remove(b);
    const men = things.filter(t => t.type === "man");
    if (men.length >= 6) remove(men[0]);
    make("man", x, y);
    burst(x, Math.max(80, y - 80));
  }
  function fall() {
    const f = floor();
    for (const t of things) {
      if (t.held) continue;
      const g = f - t.h;
      if (t.y < g) { t.vy += .45; t.y = Math.min(g, t.y + t.vy); }
      else { t.y = g; t.vy = 0; }
      t.x = Math.max(0, Math.min(W - t.w, t.x));
      place(t);
    }
  }

  /* ---------- kembang api ---------- */
  let sparks = [], rockets = [], nextShot = 0;
  const COL = ["#ffd54a", "#ff6b6b", "#7ee8fa", "#b9f27c", "#ff9ff3", "#ffffff"];
  function burst(x, y, n = 34) {
    const c = COL[Math.floor(Math.random() * COL.length)];
    for (let i = 0; i < n; i++) {
      const a = i / n * 6.283, v = rnd(.8, 2.8);
      sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: rnd(30, 55), c: Math.random() < .25 ? "#fff" : c });
    }
  }
  function fireworks(time) {
    if (!calm && time > nextShot) {
      nextShot = time + rnd(1800, 3800);
      // meluncur di bilah atas dan kartu judul
      const el = Math.random() < .5 ? $(".hero-top") : $(".phbar"), r = el.getBoundingClientRect();
      if (r.bottom > 30 && r.width) rockets.push({ x: rnd(r.left + r.width * .3, r.right - 30), y: r.bottom, to: r.top + r.height * rnd(.25, .5) });
    }
    rockets = rockets.filter(k => {
      k.y -= 3.2;
      ctx.fillStyle = "#ffe9a8"; ctx.fillRect(k.x - 1, k.y, 2, 9);
      if (k.y > k.to) return true;
      burst(k.x, k.y, 26); return false;
    });
    sparks = sparks.filter(s => {
      s.x += s.vx; s.y += s.vy; s.vy += .035; s.vx *= .97; s.t--;
      ctx.globalAlpha = Math.max(0, Math.min(1, s.t / 30));
      ctx.fillStyle = s.c; ctx.strokeStyle = "rgba(0,40,100,.35)"; ctx.lineWidth = .6;
      ctx.beginPath(); ctx.arc(s.x, s.y, 2, 0, 6.3); ctx.fill(); ctx.stroke();
      ctx.globalAlpha = 1;
      return s.t > 0;
    });
  }
  greet.addEventListener("click", () => {
    for (let i = 0; i < 6; i++) setTimeout(() => burst(rnd(W * .15, W * .85), rnd(90, H * .45), 46), i * 220);
  });

  /* ---------- putaran gambar ---------- */
  let raf = 0, lastFind = 0;
  function frame(time) {
    raf = requestAnimationFrame(frame);
    if (time - lastFind > 500) { findBoxes(); lastFind = time; }
    ctx.clearRect(0, 0, W, H);
    drawPiles(headH());
    const dark = root.dataset.theme === "dark";
    ctx.fillStyle = dark ? "rgba(255,255,255,.85)" : "#fff";
    ctx.strokeStyle = "rgba(96,146,205,.6)"; ctx.lineWidth = .8;
    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      f.y += f.v; f.p += .012; f.x += Math.sin(f.p) * .35;
      if (f.y > H + 6) flakes[i] = newFlake(false);
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.3); ctx.fill(); if (!dark) ctx.stroke();
    }
    puffs = puffs.filter(s => {
      s.x += s.vx; s.y += s.vy; s.vy += .12; s.t--;
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.3); ctx.fill(); ctx.stroke();
      return s.t > 0;
    });
    if (hand > 8) { // bola yang sedang dikumpulkan mengikuti kursor
      const r = handR();
      ctx.fillStyle = "#fff"; ctx.strokeStyle = "rgba(96,146,205,.85)"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(hx + r * .6, hy + r + 8, r, 0, 6.3); ctx.fill(); ctx.stroke();
    }
    fireworks(time);
    fall();
  }

  function apply() {
    root.classList.toggle("xmas", on);
    btn.setAttribute("aria-pressed", on);
    btn.title = on ? "Matikan efek salju & hiasan" : "Nyalakan efek salju & hiasan";
    btn.setAttribute("aria-label", btn.title);
    cancelAnimationFrame(raf); raf = 0;
    if (on) { findBoxes(); raf = requestAnimationFrame(frame); }
    else { ctx.clearRect(0, 0, W, H); hand = 0; sparks = []; rockets = []; puffs = []; }
  }
  btn.addEventListener("click", () => { on = !on; set(on ? "on" : "off"); apply(); });
  apply();
})();
