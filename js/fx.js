/* Efek & suara: bunyi tombol (tanpa lagu), riak klik, kembang api/confetti seperlunya,
   ucapan setelah tersimpan, dan Mode Lite untuk perangkat ringan. */
(() => {
  "use strict";
  const root = document.documentElement, $ = s => document.querySelector(s);
  const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const set = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* abaikan */ } };
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let lite = get("rr.lite") ? get("rr.lite") === "on" : calm || (navigator.deviceMemory || 8) <= 2;
  let sound = get("rr.sound") !== "off";

  /* ---------- tombol & hiasan ---------- */
  const tools = document.createElement("span"); tools.className = "tools";
  const mk = (id, path) => { const b = document.createElement("button"); b.type = "button"; b.id = id; b.className = "iconbtn"; b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${path}</svg>`; tools.append(b); return b; };
  const liteBtn = mk("liteBtn", '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>');
  const soundBtn = mk("soundBtn", '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/>');
  $("#refreshBtn").before(tools);
  const greet = document.createElement("button");
  greet.type = "button"; greet.className = "ny"; greet.textContent = "2027"; greet.title = "Nyalakan kembang api";
  $("#crumb").after(greet);
  const lights = document.createElement("span"); lights.className = "lights"; lights.setAttribute("aria-hidden", "true");
  lights.innerHTML = "<i></i>".repeat(70);
  $(".phbar").append(lights);

  function paint() {
    root.classList.toggle("lite", lite);
    liteBtn.setAttribute("aria-pressed", lite); liteBtn.title = lite ? "Mode lite aktif, klik untuk tampilan penuh" : "Aktifkan mode lite (lebih ringan)";
    soundBtn.setAttribute("aria-pressed", sound); soundBtn.title = sound ? "Matikan suara tombol" : "Nyalakan suara tombol";
    [liteBtn, soundBtn].forEach(b => b.setAttribute("aria-label", b.title));
  }
  liteBtn.onclick = () => { lite = !lite; set("rr.lite", lite ? "on" : "off"); if (lite) stop(); paint(); dispatchEvent(new CustomEvent("rr:lite")); };
  soundBtn.onclick = () => { sound = !sound; set("rr.sound", sound ? "on" : "off"); paint(); if (sound) tone(880, 0, .15, .06); };
  paint();

  /* ---------- suara (dibuat browser, tanpa berkas) ---------- */
  const AC = window.AudioContext || window.webkitAudioContext;
  let ctx = null, lastHover = 0;
  function tone(freq, delay, len, vol) {
    if (!sound || !ctx || ctx.state !== "running") return;
    const t = ctx.currentTime + delay, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "sine"; o.frequency.value = freq;
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + len);
    o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + len + .05);
  }
  // browser baru mengizinkan suara setelah pengguna menyentuh halaman
  const wake = () => { if (!AC || !sound) return; if (!ctx) ctx = new AC(); if (ctx.state === "suspended") ctx.resume(); };
  addEventListener("pointerdown", wake, true); addEventListener("keydown", wake, true);
  const TARGET = "button,a[href],summary,.cbx input,label.nihil,label.belum,input[type=checkbox],input[type=submit]";
  addEventListener("pointerover", e => {
    const el = e.pointerType === "mouse" && e.target.closest && e.target.closest(TARGET);
    if (!el || el.contains(e.relatedTarget) || Date.now() - lastHover < 90) return;
    lastHover = Date.now(); tone(2100, 0, .09, .018);
  });
  addEventListener("click", e => {
    const el = e.target.closest && e.target.closest(TARGET);
    if (!el) return;
    setTimeout(() => { tone(1319, 0, .16, .05); tone(1760, .06, .22, .045); }, 0);
    const b = e.target.closest(".pill,.iconbtn,.tile,.quick a,.tabs a,.jsw a");
    if (b && !lite && e.clientX) {
      const r = b.getBoundingClientRect(), s = document.createElement("span");
      if (getComputedStyle(b).position === "static") b.style.position = "relative";
      b.style.overflow = "hidden"; s.className = "ripple"; s.style.left = e.clientX - r.left + "px"; s.style.top = e.clientY - r.top + "px";
      b.append(s); setTimeout(() => s.remove(), 550);
    }
  });

  /* ---------- kembang api: kanvas hanya ada selama percikan masih terbang ---------- */
  let cv = null, g = null, parts = [], raf = 0;
  const COL = ["#e9bd5b", "#fff3d6", "#d9364c", "#2f9d6e", "#7f97ff"];
  function stop() { cancelAnimationFrame(raf); raf = 0; parts = []; if (cv) cv.remove(); cv = null; }
  function frame() {
    g.clearRect(0, 0, innerWidth, innerHeight);
    parts = parts.filter(p => {
      p.x += p.vx; p.y += p.vy; p.vy += .07; p.vx *= .985; p.t--;
      g.globalAlpha = Math.min(1, p.t / 30); g.fillStyle = p.c; g.fillRect(p.x, p.y, p.s, p.s * 1.6);
      return p.t > 0;
    });
    if (parts.length) raf = requestAnimationFrame(frame); else stop();
  }
  function burst(x, y, n = 40) {
    if (lite || calm || document.hidden) return;
    if (!cv) {
      cv = document.createElement("canvas"); cv.id = "fxCv"; cv.setAttribute("aria-hidden", "true"); document.body.append(cv);
      const r = Math.min(2, devicePixelRatio || 1); cv.width = innerWidth * r; cv.height = innerHeight * r; g = cv.getContext("2d"); g.scale(r, r);
    }
    for (let i = 0; i < n; i++) {
      const a = i / n * 6.283 + Math.random() * .3, v = 1.5 + Math.random() * 4.5;
      parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 2, t: 40 + Math.random() * 35, s: 3 + Math.random() * 2, c: COL[i % COL.length] });
    }
    if (!raf) raf = requestAnimationFrame(frame);
  }
  const show = n => { for (let i = 0; i < n; i++) setTimeout(() => { burst(innerWidth * (.15 + Math.random() * .7), innerHeight * (.15 + Math.random() * .35), 46); tone(520 + i * 90, 0, .3, .03); }, i * 260); };
  greet.onclick = () => show(5);
  addEventListener("rr:alldone", () => show(6));

  /* ---------- setelah isian tersimpan ---------- */
  const said = new Set(); let wait = 0;
  addEventListener("rr:saved", e => {
    clearTimeout(wait);
    const d = e.detail, reached = !d.nihil && d.guidance > 0 && d.os >= d.guidance, key = d.key + "|" + reached;
    wait = setTimeout(() => {
      if (said.has(key)) return;
      said.add(key);
      const el = $("#svst"), r = el && el.getBoundingClientRect();
      if (r) burst(r.left + r.width / 2, r.top, reached ? 70 : 30);
      [784, 988, 1175].forEach((f, i) => tone(f, i * .09, .35, .05));
      const t = $("#toast");
      t.textContent = reached ? "Guidance tercapai. Terima kasih, selamat Tahun Baru 2027" : "Terima kasih sudah mengisi";
      t.hidden = false; setTimeout(() => (t.hidden = true), 3500);
    }, 900);
  });
})();
