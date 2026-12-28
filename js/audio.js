/* Suara tema Natal: lagu instrumental "We Wish You a Merry Christmas" (lagu rakyat, domain publik)
   dan bunyi lonceng pada tombol. Semua dibuat langsung oleh browser (Web Audio), tanpa berkas audio.
   Aktif 1 Desember s.d. 15 Januari; bisa dimatikan lewat tombol nada di bilah atas. */
(() => {
  "use strict";
  const now = new Date(), M = now.getMonth(), D = now.getDate();
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC || !(M === 11 || (M === 0 && D <= 15))) return;
  const KEY = "rr.sound";
  let on = true;
  try { on = localStorage.getItem(KEY) !== "off"; } catch (e) { /* abaikan */ }

  // melodi: [nada MIDI, panjang dalam ketukan]
  const SONG = [
    [62,1], [67,1],[67,.5],[69,.5],[67,.5],[66,.5], [64,1],[64,1],[64,1], [69,1],[69,.5],[71,.5],[69,.5],[67,.5], [66,1],[62,1],[62,1],
    [71,1],[71,.5],[72,.5],[71,.5],[69,.5], [67,1],[64,1],[62,.5],[62,.5], [64,1],[69,1],[66,1], [67,2],
    [62,1], [67,1],[67,1],[67,1], [66,2],[66,1], [67,1],[66,1],[64,1], [62,2],[69,1], [71,1],[69,1],[67,1], [74,1],[62,1],[62,.5],[62,.5],
    [64,1],[69,1],[66,1], [67,3]
  ];
  const BEAT = .4, REST = 2.5;
  let ctx = null, music = null, timer = 0, i = 0, at = 0, lastHover = 0;

  // satu nada bergaya kotak musik / lonceng
  function note(out, midi, t, len, vol) {
    const f = 440 * Math.pow(2, (midi - 69) / 12);
    [[1, 1], [2, .35], [3.01, .12]].forEach(([mul, a]) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "sine"; o.frequency.value = f * mul;
      g.gain.setValueAtTime(.0001, t);
      g.gain.exponentialRampToValueAtTime(vol * a, t + .012);
      g.gain.exponentialRampToValueAtTime(.0001, t + len);
      o.connect(g); g.connect(out); o.start(t); o.stop(t + len + .05);
    });
  }
  function schedule() {
    if (at < ctx.currentTime) at = ctx.currentTime + .1;
    while (at < ctx.currentTime + .8) {
      const [midi, beats] = SONG[i];
      note(music, midi + 12, at, Math.max(.45, beats * BEAT * 1.4), .05);
      at += beats * BEAT;
      if (++i >= SONG.length) { i = 0; at += REST; }
    }
  }
  function start() {
    if (!on) return;
    if (!ctx) ctx = new AC();
    if (ctx.state === "suspended") ctx.resume();
    if (timer) return;
    music = ctx.createGain(); music.connect(ctx.destination);
    i = 0; at = ctx.currentTime + .1;
    schedule(); timer = setInterval(schedule, 200);
  }
  function stop() {
    clearInterval(timer); timer = 0;
    if (music) { music.disconnect(); music = null; }
  }

  // tombol nyala/mati suara
  const btn = document.createElement("button");
  btn.type = "button"; btn.id = "soundBtn"; btn.className = "iconbtn";
  btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>';
  document.querySelector("#refreshBtn").before(btn);
  const paint = () => {
    btn.setAttribute("aria-pressed", String(on));
    btn.title = on ? "Matikan musik & suara Natal" : "Nyalakan musik & suara Natal";
    btn.setAttribute("aria-label", btn.title);
  };
  paint();
  btn.addEventListener("click", () => {
    if (on && !timer) return start();   // belum berbunyi: klik pertama membunyikan, bukan mematikan
    on = !on;
    try { localStorage.setItem(KEY, on ? "on" : "off"); } catch (e) { /* abaikan */ }
    paint();
    if (on) start(); else stop();
  });

  // browser baru mengizinkan suara setelah pengguna menyentuh halaman
  const TARGET = "button,a[href],summary,.cbx label,input[type=checkbox],input[type=submit]";
  const first = e => { if (!(e.target.closest && e.target.closest("#soundBtn"))) start(); };
  addEventListener("click", first, true);
  addEventListener("keydown", first, true);

  // lonceng kecil saat diarahkan, denting saat diklik
  const ready = e => on && ctx && ctx.state === "running" && e.target.closest && e.target.closest(TARGET);
  addEventListener("pointerover", e => {
    if (e.pointerType !== "mouse") return;
    const el = ready(e);
    if (!el || el.contains(e.relatedTarget) || Date.now() - lastHover < 90) return;
    lastHover = Date.now();
    note(ctx.destination, 100, ctx.currentTime, .18, .025);
  });
  addEventListener("click", e => {
    if (!ready(e)) return;
    note(ctx.destination, 88, ctx.currentTime, .3, .07);
    note(ctx.destination, 93, ctx.currentTime + .07, .4, .06);
  });

  document.addEventListener("visibilitychange", () => { if (ctx) ctx[document.hidden ? "suspend" : "resume"](); });
})();
