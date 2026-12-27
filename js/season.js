/* Tema musiman Natal & Tahun Baru: salju turun, tumpukan salju di kotak (semua bisa
   dikerok), snowman mini yang berjalan dan berterima kasih, kembang api dan hiasan. Aktif 1 Desember s.d. 15 Januari; bisa dimatikan. */
(() => {
  "use strict";
  const now = new Date(), M = now.getMonth(), D = now.getDate();
  if (!(M === 11 || (M === 0 && D <= 15))) return;
  const YEAR = M === 11 ? now.getFullYear() + 1 : now.getFullYear();
  const root = document.documentElement, KEY = "rr.anim";
  const get = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  const set = v => { try { localStorage.setItem(KEY, v); } catch (e) { /* abaikan */ } };
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = s => document.querySelector(s);
  const rnd = (a, b) => a + Math.random() * (b - a);
  let on = get() === "on";   // animasi mati secara bawaan supaya ringan; hiasan diam tetap tampil

  /* ---------- hiasan (SVG) ---------- */
  const svg = (vb, body, cls) => `<svg class="${cls}" viewBox="${vb}" aria-hidden="true">${body}</svg>`;
  const TREE = svg("0 0 48 60", '<path fill="#1f8a4c" d="M24 4 10 22h7L6 36h9L3 50h42L33 36h9L31 22h7z"/><rect x="20" y="50" width="8" height="8" fill="#8a5a2b"/><path fill="#ffd54a" d="m24 0 2 4 4 .6-3 3 .8 4.4-3.8-2-3.8 2 .8-4.4-3-3 4-.6z"/><circle cx="18" cy="31" r="2.6" fill="#e53935"/><circle cx="30" cy="25" r="2.6" fill="#ffd54a"/><circle cx="27" cy="43" r="2.6" fill="#e53935"/><circle cx="14" cy="45" r="2.6" fill="#4fc3f7"/><circle cx="35" cy="45" r="2.6" fill="#ffd54a"/>', "xm xm-tree");
  const GIFT = svg("0 0 40 40", '<rect x="5" y="16" width="30" height="21" rx="2" fill="#e53935"/><rect x="3" y="11" width="34" height="8" rx="2" fill="#f4511e"/><rect x="17" y="11" width="6" height="26" fill="#ffd54a"/><path fill="none" stroke="#ffd54a" stroke-width="3" d="M20 11c-3-8-12-6-8 0M20 11c3-8 12-6 8 0"/>', "xm xm-gift");
  const BELL = svg("0 0 40 40", '<path fill="#ffca28" d="M20 6c-8 0-10 8-10 14 0 6-4 8-5 11h30c-1-3-5-5-5-11 0-6-2-14-10-14z"/><circle cx="20" cy="34" r="4" fill="#ffb300"/><path fill="#d32f2f" d="M20 7 11 2v9zM20 7l9-5v9z"/><circle cx="20" cy="7" r="3" fill="#e53935"/>', "xm xm-bell");
  const HAT = svg("0 0 40 32", '<path fill="#d32f2f" d="M5 26C9 10 20 2 30 6c5 2 6 8 6 13l-5-6c-2 6-2 9-1 13z"/><rect x="2" y="23" width="31" height="8" rx="4" fill="#fff" stroke="#c7d6ea"/><circle cx="35" cy="19" r="4.5" fill="#fff" stroke="#c7d6ea"/>', "xm-hat");
  const FLAKE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v20M3.3 7l17.4 10M20.7 7 3.3 17M9 3.5 12 6l3-2.5M9 20.5 12 18l3 2.5"/></svg>';
  const SNOWMAN = '<svg viewBox="0 0 48 60" aria-hidden="true"><g class="ft ft1"><ellipse cx="17" cy="56" rx="7" ry="3.5" fill="#2b3442"/></g><g class="ft ft2"><ellipse cx="31" cy="56" rx="7" ry="3.5" fill="#2b3442"/></g><path class="arm" d="M12 36 3 29M36 36l9-7" stroke="#6b4a2b" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="24" cy="42" r="13.5" fill="#fff" stroke="#8fb6e0" stroke-width="1.4"/><circle cx="24" cy="21" r="11" fill="#fff" stroke="#8fb6e0" stroke-width="1.4"/><rect x="14" y="29" width="20" height="5" rx="2.5" fill="#d32f2f"/><path d="M29 32l4 10-5 1-2-10z" fill="#d32f2f"/><path d="M13 14C15 3 27 0 33 6c2 2 4 5 4 9l-5-4v3z" fill="#d32f2f"/><rect x="12" y="11" width="23" height="5" rx="2.5" fill="#fff" stroke="#c7d6ea"/><circle cx="37" cy="16" r="3" fill="#fff" stroke="#c7d6ea"/><circle cx="21" cy="21" r="1.7" fill="#222"/><circle cx="29" cy="21" r="1.7" fill="#222"/><path d="M25 23.5 34 26l-9 1.5z" fill="#fb8c00"/><circle cx="24" cy="39" r="1.6" fill="#222"/><circle cx="24" cy="46" r="1.6" fill="#222"/></svg>';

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
  greet.type = "button"; greet.className = "ny";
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

  /* ---------- tumpukan salju di atas kotak ----------
     Tiap kotak punya kanvas sendiri pada koordinat halaman (bukan layar), sehingga browser
     menggulirnya bersamaan dengan kotaknya: tidak tertinggal saat halaman naik turun. */
  const STEP = 6, MAX = 13, LIFT = 16;
  const piles = new Map();
  let boxes = [];
  const findBoxes = () => { boxes = [...document.querySelectorAll(".pagehead,.content .sec,.content .tile")]; };
  function pileOf(el, w) {
    const n = Math.max(2, Math.floor((w - 28) / STEP));
    let q = piles.get(el);
    if (!q) {
      const c = document.createElement("canvas"); c.className = "pile"; c.setAttribute("aria-hidden", "true");
      document.body.append(c);
      q = { c, g: c.getContext("2d"), p: [], w: 0, x: null, y: null, dirty: true };
      piles.set(el, q);
    }
    if (q.p.length !== n) {
      const ph = rnd(0, 9);
      q.p = Array.from({ length: n }, (_, i) => 5 + 2.5 * Math.sin(i / 5 + ph) + rnd(0, 2));
      q.dirty = true;
    }
    return q;
  }
  const headH = () => { const h = $(".hero-top"); return h ? h.getBoundingClientRect().bottom : 0; };
  function paint(q) {
    const { g, p } = q;
    g.clearRect(0, 0, q.w, LIFT + 4);
    g.fillStyle = "#fff"; g.strokeStyle = "rgba(96,146,205,.65)"; g.lineWidth = 1.2;
    g.beginPath(); g.moveTo(14, LIFT + 2);
    for (let i = 0; i < p.length; i++) {
      const x = 14 + i * STEP, h = Math.min(MAX, p[i]), nh = Math.min(MAX, p[i + 1] ?? 0);
      g.quadraticCurveTo(x, LIFT - h, x + STEP / 2, LIFT - (h + nh) / 2);
    }
    g.lineTo(14 + p.length * STEP, LIFT + 2); g.closePath(); g.fill(); g.stroke();
    q.dirty = false;
  }
  let lastPaint = 0;
  function drawPiles(time) {
    const grow = time - lastPaint > 66; if (grow) lastPaint = time;
    for (const [el, q] of piles) if (!el.isConnected) { q.c.remove(); piles.delete(el); }
    for (const el of boxes) {
      if (!el.isConnected) continue;
      const r = el.getBoundingClientRect();
      if (!r.width) { const old = piles.get(el); if (old) old.c.hidden = true; continue; }
      const q = pileOf(el, r.width), w = Math.round(r.width);
      q.c.hidden = false;
      if (q.w !== w) {
        const k = Math.min(2, devicePixelRatio || 1); q.w = w;
        q.c.width = w * k; q.c.height = (LIFT + 4) * k; q.c.style.width = w + "px"; q.c.style.height = LIFT + 4 + "px";
        q.g.setTransform(k, 0, 0, k, 0, 0); q.dirty = true;
      }
      // posisi halaman hanya berubah bila tata letak berubah, tidak saat digulir
      const x = Math.round(r.left + scrollX), y = Math.round(r.top + scrollY - LIFT);
      if (q.x !== x || q.y !== y) { q.x = x; q.y = y; q.c.style.left = x + "px"; q.c.style.top = y + "px"; }
      if (grow) { // salju menumpuk pelan-pelan
        const p = q.p, k = 1 + Math.floor(Math.random() * Math.max(1, p.length - 2));
        if (p[k] < MAX) { p[k] += 2; p[k - 1] += .8; p[k + 1] += .8; q.dirty = true; }
      }
      if (q.dirty) paint(q);
    }
  }

  /* ---------- kerok salju: semua kotak ---------- */
  let puffs = [], lastX = null;
  function sweep(x, y) {
    if (!on) return;
    const dx = lastX === null ? 0 : x - lastX;
    lastX = x;
    const top = headH();
    for (const el of boxes) {
      const r = el.getBoundingClientRect();
      if (r.top < top + 4 || y < r.top - 26 || y > r.top + 12 || x < r.left || x > r.right) continue;
      const q = pileOf(el, r.width), p = q.p, c = Math.round((x - r.left - 14) / STEP);
      for (let i = c - 3; i <= c + 3; i++) {
        if (i < 0 || i >= p.length || p[i] < 1) continue;
        p[i] *= .25; q.dirty = true;
        if (Math.random() < .6) puffs.push({ x: r.left + 14 + i * STEP, y: r.top - rnd(2, 10), vx: dx * .1 + rnd(-1.2, 1.2), vy: rnd(-2.4, -.4), r: rnd(1.5, 3), t: 40 });
      }
    }
  }
  addEventListener("pointermove", e => { if (e.pointerType !== "touch") sweep(e.clientX, e.clientY); }, { passive: true });
  addEventListener("touchmove", e => sweep(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
  addEventListener("touchend", () => { lastX = null; }, { passive: true });

  /* ---------- snowman mini yang berjalan di bagian bawah ----------
     pointer-events none: tidak pernah menghalangi klik atau ketikan */
  const man = document.createElement("div"); man.className = "mini"; man.innerHTML = SNOWMAN; man.setAttribute("aria-hidden", "true");
  const say = document.createElement("div"); say.className = "say"; say.setAttribute("role", "status"); say.hidden = true;
  layer.append(man, say);
  let mx = rnd(120, 400), dir = 1, talkUntil = 0, lastT = 0;
  function walk(time) {
    const dt = Math.min(50, time - lastT || 16); lastT = time;
    const talking = time < talkUntil;
    if (!talking && !say.hidden) say.hidden = true;
    const m = $("#main").getBoundingClientRect(), min = Math.max(4, m.left + 8), max = Math.max(min, Math.min(W, m.right) - 54);
    if (!talking && !calm) mx += dir * dt * .035;
    if (mx >= max) { mx = max; dir = -1; } else if (mx <= min) { mx = min; dir = 1; }
    man.style.transform = `translateX(${mx}px)`;
    man.firstChild.style.transform = `scaleX(${dir})`;
    const a = document.activeElement;
    // memudar saat mengetik di HP, atau saat lewat di depan bilah simpan, agar tulisannya tetap terbaca
    const bar = $(".savebar"), box = man.getBoundingClientRect(), b = bar && bar.getBoundingClientRect();
    const covering = !!b && b.top < box.bottom - 8 && b.bottom > box.top + 8;
    man.classList.toggle("dim", !talking && (covering || (W < 861 && !!a && /^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName))));
    if (!say.hidden) {
      const w = say.offsetWidth, left = Math.max(8, Math.min(W - w - 8, mx + 20 - w / 2));
      say.style.transform = `translateX(${left}px)`;
      say.style.setProperty("--tail", Math.max(12, Math.min(w - 12, mx + 20 - left)) + "px");
    }
  }
  function speak(text) {
    say.textContent = text; say.hidden = false; talkUntil = performance.now() + 7000;
  }
  // ucapan setelah isian tersimpan; sekali untuk tiap keadaan agar tidak berulang saat mengetik
  const said = new Set(); let wait = 0;
  addEventListener("rr:saved", e => {
    clearTimeout(wait);
    if (!on) return;
    const d = e.detail, reached = !d.nihil && d.guidance > 0 && d.os >= d.guidance, key = d.key + "|" + reached;
    wait = setTimeout(() => {
      if (said.has(key)) return;
      said.add(key);
      if (reached) {
        speak(`Terima kasih! Selamat Hari Natal & Tahun Baru ${YEAR} 🎄`);
        const x = Math.max(60, Math.min(W - 60, mx + 20));
        burst(x, H - 220); setTimeout(() => burst(x + 50, H - 260), 300);
      } else speak("Terima kasih sudah mengisi 🙏");
    }, 2500);
  });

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
    if (!on) return;
    for (let i = 0; i < 6; i++) setTimeout(() => burst(rnd(W * .15, W * .85), rnd(90, H * .45), 46), i * 220);
  });

  /* ---------- putaran gambar ---------- */
  let raf = 0, lastFind = 0;
  function frame(time) {
    raf = requestAnimationFrame(frame);
    if (time - lastFind > 500) { findBoxes(); lastFind = time; }
    ctx.clearRect(0, 0, W, H);
    drawPiles(time);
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
    fireworks(time);
    walk(time);
  }

  function apply() {
    root.classList.add("xmas");
    root.classList.toggle("anim", on);
    greet.title = on ? "Klik untuk kembang api" : "";
    btn.setAttribute("aria-pressed", on);
    btn.title = on ? "Matikan animasi salju" : "Nyalakan animasi salju (lebih berat)";
    btn.setAttribute("aria-label", btn.title);
    cancelAnimationFrame(raf); raf = 0;
    if (on) { findBoxes(); raf = requestAnimationFrame(frame); }
    else { ctx.clearRect(0, 0, W, H); sparks = []; rockets = []; puffs = []; clearTimeout(wait); say.hidden = true; talkUntil = 0; }
  }
  btn.addEventListener("click", () => { on = !on; set(on ? "on" : "off"); apply(); });
  apply();
})();
