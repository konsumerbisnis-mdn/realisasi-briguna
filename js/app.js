/* Realisasi & Rencana Realisasi Briguna — website (GitHub Pages) + Google Apps Script */
(() => {
  "use strict";
  const C = window.APP_CONFIG || {};
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const nf = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 2 }), n0 = new Intl.NumberFormat("id-ID");
  const fm = v => (v ? nf.format(v) : "-");
  const PR = ["Karya", "Pra-Purna", "Purna"], JN = ["Baru", "Suplesi"], JG = ["4", "5", "6", "7", "BBAP", "-"];
  const SEGN = { rm: { t: "RM Briguna Ritel", o: "RM", s: "Ritel" }, mt: { t: "Mantri Briguna Mikro", o: "Mantri", s: "Mikro" } };
  const VIEWS = { inR: "Input Realisasi", inP: "Input Rencana Realisasi", rkR: "Rekap Realisasi", rkP: "Rekap Rencana Realisasi", gagal: "Rekap Alasan Gagal Realisasi" };
  const ICO = {
    home: '<svg viewBox="0 0 24 24"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
    rm: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>',
    mt: '<svg viewBox="0 0 24 24"><path d="M3 21h18M5 21V10l7-5 7 5v11"/><path d="M10 21v-5h4v5"/></svg>',
    db: '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></svg>',
    users: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.5 3-5.5 6.5-5.5s6.5 2 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.6c2 .7 3.5 2.4 3.5 5.4"/></svg>',
    gear: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
    lock: '<svg viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
    arrow: '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    chev: '<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',
    flag: '<svg viewBox="0 0 24 24"><path d="M5 21V4M5 4h11l-2 4 2 4H5"/></svg>',
    video: '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/></svg>',
    edit: '<svg viewBox="0 0 24 24"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>'
  };
  const DEF_CAP = {
    real: "Berikut disampaikan Realisasi Briguna {segmen} per {orang} posisi {tanggal} (update {jam} WIB).\nTotal realisasi {deb} debitur, OS nett Rp {os} juta ({capai} dari rencana Rp {rencana_os} juta).\nSudah mengisi {sudah} dari {jumlah} {orang} ({nihil} nihil).\nBelum mengisi: {belum_daftar}",
    renc: "Berikut disampaikan Rencana Realisasi Briguna {segmen} per {orang} untuk {tanggal} (update {jam} WIB).\nTotal rencana {deb} debitur, OS nett Rp {os} juta; guidance Rp {guidance} juta (gap Rp {gap_guidance} juta).\nSudah mengisi {sudah} dari {jumlah} {orang}.\nBelum mengisi: {belum_daftar}"
  };
  const ls = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} } };
  const ss = { get(k) { try { return sessionStorage.getItem(k); } catch { return null; } }, set(k, v) { try { v == null ? sessionStorage.removeItem(k) : sessionStorage.setItem(k, v); } catch {} } };
  const S = { route: "", seg: "rm", view: "inR", tgl: "", master: null, set: null, rows: {}, ovr: {}, today: "", who: ls.get("rr.who") || "",
    draft: null, dirty: false, capEdited: false, token: ss.get("rr.tok"), admUser: ss.get("rr.usr") || "", gseg: "rm", kseg: "rm", db: {}, dbF: null, note: "" };
  const isAdmin = () => !!S.token;
  // tamu hanya melihat menu input; rekap & lainnya khusus admin
  const viewKeys = () => Object.keys(VIEWS).filter(v => isAdmin() || /^in[RP]$/.test(v));
  const todayLocal = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  const jen = () => (S.view.endsWith("P") ? "P" : "R");
  // tanggal tiap jenis: pilihan admin di header > tanggal dari Pengaturan > hari ini
  const tglFor = j => (isAdmin() && S.ovr[j]) || ((S.set && S.set.tgl_input) || {})[j] || S.today || todayLocal();
  // tanggal yang ditampilkan: di halaman rekap admin bisa melihat tanggal lain tanpa mengubah tanggal utama
  const viewTgl = () => (/^rk/.test(S.view) && S.rkTgl) || tglFor(jen());
  const fmtT = t => { const [y, m, d] = t.split("-"); return new Date(+y, m - 1, +d).toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" }); };
  const fmtS = t => { const [y, m, d] = String(t).split("-"); return d ? `${+d}/${+m}/${y.slice(2)}` : t; };
  const jam = () => new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }).replace(":", ".");
  let tt = 0; const toast = (m, ms = 3200) => { const t = $("#toast"); t.textContent = m; t.hidden = false; clearTimeout(tt); tt = setTimeout(() => (t.hidden = true), ms); };
  const msgbar = m => { const b = $("#msgbar"); b.textContent = m || ""; b.hidden = !m; };

  /* ---------------- tema ---------------- */
  const curTheme = () => document.documentElement.dataset.theme || "light";
  function themeLabel() { const d = curTheme() === "dark"; $("#themeBtn span").textContent = d ? "Mode terang" : "Mode gelap"; }
  const toggleTheme = () => { const t = curTheme() === "dark" ? "light" : "dark"; document.documentElement.dataset.theme = t; ls.set("rr.theme", t); themeLabel(); };
  $("#themeBtn").onclick = toggleTheme; $("#themeBtn2").onclick = toggleTheme; themeLabel();

  /* ---------------- sidebar (PC) ---------------- */
  const setSide = hide => { $(".shell").classList.toggle("noside", hide); $("#sideBtn").setAttribute("aria-expanded", !hide); ls.set("rr.side", hide ? "0" : null); };
  $("#sideBtn").onclick = () => setSide(!$(".shell").classList.contains("noside"));
  setSide(ls.get("rr.side") === "0");
  const closeFly = () => $$(".snav .grp.fly").forEach(g => g.classList.remove("fly"));
  document.addEventListener("click", e => {
    const p = e.target.closest(".snav .parent");
    if (p && $(".shell").classList.contains("noside") && matchMedia("(min-width:861px)").matches) {
      e.preventDefault();
      const g = p.parentNode, was = g.classList.contains("fly");
      closeFly();
      if (!was) {
        g.classList.add("fly");
        const sub = g.querySelector(".sub"), r = p.getBoundingClientRect();
        sub.style.top = Math.max(8, Math.min(r.top, innerHeight - sub.offsetHeight - 8)) + "px"; sub.style.left = r.right + 10 + "px";
      }
    } else closeFly();
  });
  addEventListener("keydown", e => { if (e.key === "Escape") closeFly(); });

  /* ---------------- API ---------------- */
  async function api(action, data = {}, retry = true) {
    if (window.API_OVERRIDE) return window.API_OVERRIDE(action, { token: S.token || "", ...data });   // versi coba (artifact)
    if (!C.API_URL || /GANTI_DENGAN/.test(C.API_URL)) throw new Error("API_URL belum diisi di js/config.js.");
    const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), C.TIMEOUT_MS || 60000);
    let j;
    try {
      const r = await fetch(C.API_URL, { method: "POST", body: JSON.stringify({ action, kode: ls.get("rr.kode") || "", token: S.token || "", ...data }), signal: ctl.signal, redirect: "follow" });
      j = await r.json();
    } catch (e) { throw new Error(e.name === "AbortError" ? "Server terlalu lama merespons. Coba lagi." : "Tidak dapat terhubung ke server. Periksa internet."); }
    finally { clearTimeout(to); }
    if (!j.ok) {
      if (j.code === "KODE" && retry) { await askKode(j.error); return api(action, data, false); }
      if (j.code === "AUTH") { setToken(null, ""); drawNav(); }
      throw new Error(j.error || "Terjadi kesalahan.");
    }
    return j;
  }
  function askKode(why) {
    return new Promise(res => {
      const d = $("#kodeDlg"); $("#kodeErr").textContent = ls.get("rr.kode") ? why : ""; $("#kodeIn").value = "";
      $("#kodeF").onsubmit = e => { e.preventDefault(); ls.set("rr.kode", $("#kodeIn").value.trim()); d.close(); res(); };
      d.showModal(); setTimeout(() => $("#kodeIn").focus(), 50);
    });
  }
  const FRESH = 60000;   // data dianggap segar selama 1 menit
  async function ensureInit(force) {
    if (S.master && !force && Date.now() - (S.initAt || 0) < FRESH) return;
    let j;
    try { j = await (S.initP && !force ? S.initP : (S.initP = api("init").finally(() => (S.initP = null)))); }
    catch (e) { if (S.master && !force) return; throw e; }   // sedang offline: pakai data yang sudah ada
    S.initAt = Date.now();
    S.master = j.master; S.set = j.set || {}; S.note = j.note || "";
    S.today = j.today || todayLocal();
    S.tgl = viewTgl();
    if (!S.insList) fetch("instansi.json").then(r => r.json()).then(L => { S.insList = L; }).catch(() => {});
  }
  const RING = /^\[Ringkasan (\d+) debitur\] ?/;
  const jmlOf = r => { const m = RING.exec(r.n || ""); return m ? +m[1] : 1; };           // baris dari server
  const jmlD = r => Math.min(999, Math.max(1, Math.round(+r.jml || 1)));                   // baris di formulir
  // "On proses" dikirim sebagai isian tanpa debitur, ditandai di awal keterangan
  const PROSES = "[On Proses]";
  const kosong = D => D.nihil || D.proses;
  async function loadRows(force, tgl = S.tgl) {
    const seg = S.seg, k = seg + "|" + tgl;
    S.rowsAt = S.rowsAt || {};
    if (S.rows[k] && !force && Date.now() - (S.rowsAt[k] || 0) < FRESH) return S.rows[k];
    const j = await api("list", { tanggal: tgl, segmen: seg });
    const E = {};
    (j.rows || []).forEach(r => {
      const key = r.j + "|" + r.pid, e = E[key] || (E[key] = { nihil: false, ket: "", rows: [], by: r.by, at: r.at, snap: { k: r.k, u: r.u, n: r.nm, j: r.jg } });
      e.nihil = e.nihil || r.nh; e.ket = r.ku || e.ket;
      if (!r.nh && +r.os > 0) e.rows.push({ n: String(r.n || "").replace(RING, ""), jml: jmlOf(r), ins: r.ins || "", prod: r.prod, jn: r.jn, os: +r.os || 0, ket: r.ket || "", no: +r.no || 0 });
      if (String(r.at) > String(e.at || "")) { e.at = r.at; e.by = r.by; }
    });
    Object.values(E).forEach(e => { e.rows.sort((a, b) => a.no - b.no); e.proses = e.nihil && String(e.ket).startsWith(PROSES); if (e.proses) e.ket = String(e.ket).slice(PROSES.length).trim(); });
    S.rowsAt[k] = Date.now();
    return (S.rows[k] = E);
  }
  const people = (seg = S.seg) => (S.master ? S.master[seg].filter(p => p.a !== false) : []);
  const ent = (j, pid) => (S.rows[S.seg + "|" + S.tgl] || {})[j + "|" + pid];

  /* ---------------- navigasi ---------------- */
  function drawNav() {
    const r = S.route, seg = /^(rm|mt)/.test(r) ? r.slice(0, 2) : "";
    const link = (href, on, ic, label) => `<a href="#${href}" class="${on ? "on" : ""}" title="${label}"><span class="dot">${ICO[ic]}</span><span class="lbl">${label}</span></a>`;
    // menu yang punya sub-menu: saat sidebar diciutkan, sub-menunya muncul di samping ikon
    const group = (href, on, ic, label, items) => `<div class="grp ${on ? "open" : ""}"><a href="#${href}" class="parent ${on ? "on" : ""}" title="${label}"><span class="dot">${ICO[ic]}</span><span class="lbl">${label}</span><span class="chev">${ICO.chev}</span></a>
      <div class="sub"><b class="fh">${label}</b>${items.map(([hr, l]) => `<a href="#${hr}" class="${r === hr ? "on" : ""}">${l}</a>`).join("")}</div></div>`;
    const segItems = g => viewKeys().map(v => [g + "-" + v, VIEWS[v]]);
    let h = link("", !r, "home", "Beranda")
      + group("rm-inR", seg === "rm", "rm", "RM Briguna Ritel", segItems("rm"))
      + group("mt-inR", seg === "mt", "mt", "Mantri Briguna Mikro", segItems("mt"));
    if (isAdmin()) h += `<div class="h">ADMIN</div>`
      + group("db-rm-R", /^db-/.test(r), "db", "Database", DBM.map(([s, j, l]) => ["db-" + s + "-" + j, l.replace("DB ", "")]))
      + link("brispot", r === "brispot", "flag", "Brispot")
      + link("absen", r === "absen", "video", "Absensi Zoom")
      + link("kelola", r === "kelola", "users", "Kelola RM/Mantri")
      + link("atur", r === "atur", "gear", "Pengaturan");
    const av = $("#avatar"); av.href = isAdmin() ? "#adm" : "#login"; av.title = isAdmin() ? "Admin: " + S.admUser : "Masuk admin";
    av.innerHTML = isAdmin() ? esc((S.admUser || "AD").slice(0, 2).toUpperCase()) : ICO.rm;
    $("#snav").innerHTML = h;
    const ab = $("#admBtn"); ab.href = isAdmin() ? "#keluar" : "#login"; ab.title = isAdmin() ? "Keluar" : "Saya Admin"; ab.querySelector("span").textContent = isAdmin() ? "Keluar (" + S.admUser + ")" : "Saya Admin";
    $("#bnav").innerHTML = [["", "home", "Beranda"], ["rm-inR", "rm", "Ritel"], ["mt-inR", "mt", "Mikro"], [isAdmin() ? "adm" : "login", "lock", isAdmin() ? "Admin" : "Saya Admin"]]
      .map(([hr, ic, l]) => { const on = hr === "" ? !r : hr.slice(0, 2) === r.slice(0, 2) || (hr === "adm" && /^(adm|db|kelola|atur|brispot|absen)/.test(r)); return `<a href="#${hr}" class="${on ? "on" : ""}">${ICO[ic]}${l}</a>`; }).join("");
  }
  function hero({ kicker = "", h1 = "", sub = "", tabs = "", date = false, back = true }) {
    $("#kicker").textContent = kicker; $("#h1").textContent = h1; $("#sub").textContent = sub;
    $("#tabs").innerHTML = tabs; $("#tabs").hidden = !tabs; $("#dateL").hidden = !date; $("#tgl").disabled = !isAdmin(); $("#dateL").title = isAdmin() ? "" : "Tanggal hanya dapat diubah admin"; $("#backBtn").hidden = !back;
    $("#crumb").textContent = S.admUser && isAdmin() ? "Admin · " + S.admUser : "Briguna · RO Medan";
    if (date && S.tgl) $("#tgl").value = S.tgl;
    const trail = S.route ? ["Home", ...(/^(rm|mt)-/.test(S.route) ? [kicker] : S.route === "adm" || S.route === "login" ? [] : ["Admin"]), h1] : ["Home", "Beranda"];
    $("#bread").innerHTML = trail.map((t, i) => (i === 0 ? '<a href="#">Home</a>' : i === trail.length - 1 ? `<b>${esc(t)}</b>` : `<span>${esc(t)}</span>`)).join("<i>›</i>");
  }
  function route() {
    const h = location.hash.replace("#", "");
    if (h === "keluar") { logout(); return; }
    flush(); S.route = h; S.seq = (S.seq || 0) + 1; if (!/^(rm|mt)-in[RP]$/.test(h)) S.ovr = {}; if (!/^(rm|mt)-rk[RP]$/.test(h)) S.rkTgl = ""; msgbar(""); drawNav(); window.scrollTo(0, 0);
    if (!h) return viewHome();
    if (h === "login") return viewLogin();
    if (/^(adm|db-(rm|mt)-[RP]|kelola|atur|brispot|absen)$/.test(h)) { if (!isAdmin()) { location.hash = "login"; return; } return h === "adm" ? viewAdmHub() : h === "brispot" ? viewBrispot() : h === "absen" ? viewAbsen() : h === "kelola" ? viewKelola() : h === "atur" ? viewAtur() : viewDb(h.slice(3, 5), h.slice(6)); }
    const [seg, v] = h.split("-");
    if (seg !== "rm" && seg !== "mt") { location.hash = ""; return; }
    if (VIEWS[v] && !isAdmin() && !/^in[RP]$/.test(v)) { location.hash = seg + "-inR"; return; }
    S.seg = seg; S.view = VIEWS[v] ? v : "inR"; viewSeg();
  }
  window.addEventListener("hashchange", route);
  if (ls.get("rr.kode")) setTimeout(() => ensureInit().catch(() => {}), 0);   // data awal disiapkan sejak beranda
  // tanggal yang dipilih admin di header disimpan ke server dan berlaku untuk semua pengguna
  let dt = 0;
  $("#tgl").onchange = e => {
    const v = e.target.value, j = jen();
    clearTimeout(dt);
    if (!isAdmin() || !v || v < "2020-01-01") return;   // abaikan tahun yang belum selesai diketik
    dt = setTimeout(async () => {
      try {
        flush(); while (AS.busy) await new Promise(r => setTimeout(r, 200));
        await ensureInit();
        const cur = (S.set && S.set.tgl_input) || {};
        const res = await api("adminSet", { key: "tgl_input", value: { R: cur.R || "", P: cur.P || "", [j]: v } });
        S.set = res.set; delete S.ovr[j]; S.capEdited = false;
        toast(`Tanggal ${j === "R" ? "realisasi" : "rencana realisasi"} untuk semua pengguna: ${fmtS(v)}`);
      } catch (x) { toast(x.message); }
      route();
    }, 900);
  };
  // Refresh otomatis: tanggal/data baru dari admin diambil saat situs dibuka lagi, saat kembali ke tab,
  // dan berkala ketika pengguna sedang diam. Tidak perlu menekan tombol refresh.
  let lastAct = Date.now(), syncing = false;
  ["pointerdown", "keydown", "input", "touchstart", "wheel"].forEach(t => addEventListener(t, () => (lastAct = Date.now()), { passive: true, capture: true }));
  const sigOf = (set, today, master) => JSON.stringify([(set || {}).tgl_input || {}, today, (set || {}).guidance_default, (set || {}).guidance_person, (set || {}).cbm, master]);
  async function syncData() {
    if (syncing || document.hidden || !S.master) return;
    syncing = true;
    try {
      const j = await api("init"), before = sigOf(S.set, S.today, S.master), dates = (s, t) => JSON.stringify([(s || {}).tgl_input || {}, t]);
      const dateChanged = dates(S.set, S.today) !== dates(j.set, j.today), changed = before !== sigOf(j.set || {}, j.today, j.master);
      const input = /^(rm|mt)-in[RP]$/.test(S.route), view = !S.route || /^(rm|mt)-/.test(S.route);
      const typing = input && document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && $("#content").contains(document.activeElement) && Date.now() - lastAct < 30000;
      if (typing && !dateChanged) return;   // jangan ganggu yang sedang mengetik; coba lagi nanti
      if (dateChanged || view) { flush(); while (AS.busy) await new Promise(r => setTimeout(r, 200)); }
      S.set = j.set || {}; S.master = j.master; S.today = j.today || todayLocal(); S.note = j.note || ""; S.initAt = Date.now();
      // isian rekan lain juga diperbarui untuk halaman rekap dan input
      if (view && !typing && !AS.busy) {
        const k = S.seg + "|" + S.tgl, old = JSON.stringify(S.rows[k] || {});
        S.rows = {}; let rowsChanged = false;
        if (/^(rm|mt)-/.test(S.route) && !dateChanged) { await loadRows(true); rowsChanged = old !== JSON.stringify(S.rows[k] || {}); }
        if (dateChanged || changed || rowsChanged) { S.capEdited = false; const y = scrollY; route(); if (!dateChanged) setTimeout(() => scrollTo(0, y), 60); }
        if (dateChanged) toast("Tanggal input diperbarui.");
      }
    } catch {} finally { syncing = false; }
  }
  setInterval(() => { const idle = Date.now() - lastAct; if (idle > 60000 && Date.now() - (S.initAt || 0) > 120000) syncData(); }, 30000);
  const wake = () => { if (!document.hidden && Date.now() - (S.initAt || 0) > 10000) syncData(); };
  document.addEventListener("visibilitychange", wake);
  addEventListener("focus", wake); addEventListener("online", wake);
  addEventListener("pageshow", e => { if (e.persisted) { S.initAt = 0; syncData(); } });

  /* ---------------- refresh: ambil ulang data dari server tanpa memuat ulang halaman ---------------- */
  $("#refreshBtn").onclick = async e => {
    const b = e.currentTarget; if (b.disabled) return;
    b.disabled = true; b.classList.add("spin");
    try {
      flush(); while (AS.busy) await new Promise(r => setTimeout(r, 200));   // isian yang tertunda disimpan dulu
      await ensureInit(true);
      S.rows = {}; S.db = {}; S.capEdited = false; route(); toast("Data diperbarui.");
    } catch (x) { toast(x.message); }
    b.disabled = false; b.classList.remove("spin");
  };

  /* ---------------- beranda ---------------- */
  function viewHome() {
    const hr = new Date().getHours(), sal = hr < 11 ? "Selamat pagi" : hr < 15 ? "Selamat siang" : hr < 18 ? "Selamat sore" : "Selamat malam";
    hero({ kicker: "Briguna · RO Medan", h1: "Realisasi & Rencana Realisasi", sub: "Pilih segmen untuk mengisi atau melihat rekap.", back: false });
    document.title = "Realisasi Briguna RO Medan";
    const now = new Date(), left = Math.ceil((new Date(2027, 0, 1) - now) / 864e5);
    const nye = now.getFullYear() < 2027 ? `${left} hari menuju 2027` : "Selamat Tahun Baru 2027";
    $("#content").innerHTML = `<section class="nye"><div><h2>${nye}</h2><p>${sal}${isAdmin() ? ", " + esc(S.admUser) : ""}. Selamat Natal, semoga target tahun ini tercapai.</p>
        <div class="acts"><a class="pill pri" href="#rm-inR">Isi realisasi RM</a><a class="pill" href="#mt-inR">Isi realisasi Mantri</a></div></div><div class="fig" id="fig"></div></section>
      <div class="tiles">
        <a class="tile" href="#rm-inR">${ICO.rm}<b>RM Briguna Ritel</b><small>Karya · Pra-Purna · Purna</small><span class="go">${ICO.arrow}</span></a>
        <a class="tile mk" href="#mt-inR">${ICO.mt}<b>Mantri Briguna Mikro</b><small>per unit kerja</small><span class="go">${ICO.arrow}</span></a>
      </div>
      <div class="quick">${["rm", "mt"].map(s => viewKeys().map(v => `<a href="#${s}-${v}"><span class="sq">${ICO[s]}</span>${VIEWS[v]} · ${SEGN[s].s}</a>`).join("")).join("")}
      ${isAdmin() ? `${dbQuick()}<a href="#brispot"><span class="sq">${ICO.db}</span>Brispot</a><a href="#absen"><span class="sq">${ICO.users}</span>Absensi Zoom</a><a href="#kelola"><span class="sq">${ICO.users}</span>Kelola RM/Mantri</a><a href="#atur"><span class="sq">${ICO.gear}</span>Pengaturan</a>` : ""}</div>`;
    dispatchEvent(new CustomEvent("rr:home"));
  }

  /* ---------------- halaman segmen ---------------- */
  async function viewSeg() {
    const N = SEGN[S.seg], tabs = viewKeys().map(v => `<a href="#${S.seg}-${v}" class="${v === S.view ? "on" : ""}">${VIEWS[v]}</a>`).join("");
    hero({ kicker: N.t, h1: VIEWS[S.view], sub: S.tgl ? fmtT(S.tgl) : "", tabs, date: true });
    document.title = VIEWS[S.view] + " · " + N.t;
    const seq = S.seq;   // bila menu lain sudah diklik, hasil yang terlambat tidak boleh menimpa halaman
    const draw = () => { if (S.view.startsWith("in")) viewInput(); else if (S.view === "gagal") viewGagal(); else viewRekap(); };
    const setDate = () => { S.tgl = viewTgl(); $("#tgl").value = tglFor(jen()); $("#sub").textContent = fmtT(S.tgl); };
    // data yang sudah pernah dimuat ditampilkan langsung; versi terbaru diambil di belakang layar
    const cached = !!(S.master && S.rows[S.seg + "|" + viewTgl()]);
    if (cached) { setDate(); msgbar(S.note); draw(); }
    else $("#content").innerHTML = `<div class="sec"><p class="note">Memuat…</p></div>`;
    const sig = () => JSON.stringify([S.tgl, S.master && S.master[S.seg], S.rows[S.seg + "|" + S.tgl]]), before = cached ? sig() : "";
    try { await ensureInit(); if (seq !== S.seq) return; if (!cached || viewTgl() !== S.tgl) setDate(); await loadRows(); if (seq !== S.seq) return; msgbar(S.note); }
    catch (e) { if (seq !== S.seq) return; msgbar(e.message); if (!cached) $("#content").innerHTML = ""; return; }
    if (!cached) return draw();
    // jangan menimpa isian yang sedang diketik / belum tersimpan
    const a = document.activeElement, busy = S.dirty || AS.busy || (a && /INPUT|TEXTAREA|SELECT/.test(a.tagName) && $("#content").contains(a));
    if (sig() !== before && !(S.view.startsWith("in") && busy)) { const y = scrollY; draw(); scrollTo(0, y); }
  }

  /* ---------- input (tersimpan otomatis) ---------- */
  const blank = () => ({ n: "", jml: 1, ins: "", prod: "Karya", jn: "Baru", os: "", ket: "" });
  const curJ = () => (S.view === "inR" ? "R" : "P");
  const dKey = () => [S.seg, S.tgl, curJ(), S.who].join("|");
  const AS = { t: 0, busy: false, again: false, ver: 0, retry: 0 };   // status simpan otomatis
  S.drafts = {};                                                      // draf yang belum tersimpan, per orang/tanggal
  const JENIS = { P: { t: "Rencana Realisasi", d: "Debitur yang AKAN cair", v: "inP" }, R: { t: "Realisasi", d: "Debitur yang SUDAH cair", v: "inR" } };
  const pf = () => { if (!S.pf) { try { S.pf = JSON.parse(ls.get("rr.pick")) || {}; } catch { S.pf = {}; } } const f = S.pf[S.seg] || (S.pf[S.seg] = {}); f.k = f.k || []; f.u = f.u || []; return f; };
  const stHidden = () => ls.get("rr.stHide") === "1";
  function viewInput() {
    const mt = S.seg === "mt", j = curJ(), o = SEGN[S.seg].o;
    const msf = (k, label) => `<div class="msw">${label}<details class="ms" data-pf="${k}"><summary><b>Semua</b></summary><div class="mspop"><input type="search" class="msq" placeholder="cari" aria-label="Cari ${label}"><button type="button" class="pill sm" data-clear>Kosongkan (semua)</button><div class="mslist"></div></div></details></div>`;
    $("#content").innerHTML = `
      <nav class="jsw" id="jsw" aria-label="Pilih yang akan diisi">${["R", "P"].map(x => `<a href="#${S.seg}-${JENIS[x].v}" class="j${x}${x === j ? " on" : ""}" ${x === j ? 'aria-current="page"' : ""}>
        <span class="jt">Isi ${JENIS[x].t}</span><span class="jd">${JENIS[x].d}</span><span class="jg">${esc(fmtT(tglFor(x)))}</span>
        <span class="jf"><span class="jon">${x === j ? "✓ Sedang Anda isi" : "Klik untuk mengisi"}</span><span class="jst" data-jst="${x}"></span></span></a>`).join("")}</nav>
      <div class="prog" id="prog" aria-live="polite"></div>
      <div class="sec pick whopick${mt ? " mt" : ""}">
        <div class="msw">Nama ${o}<div class="cbx" id="cbx"><input id="who" type="search" role="combobox" aria-label="Nama ${o}" aria-expanded="false" aria-controls="whoList" autocomplete="off" placeholder="Ketik nama Anda…"><div class="cbl" id="whoList" role="listbox" hidden></div></div></div>
        ${msf("k", "Kanca")}${mt ? msf("u", "Unit") : ""}
        <label class="belum"><input type="checkbox" id="onlyBelum" ${pf().b ? "checked" : ""}><span>Tampilkan yang belum mengisi saja</span></label>
        <p class="whoinfo" id="whoInfo"></p><p class="needmsg">Klik kotak nama di atas, ketik, lalu pilih nama Anda untuk mulai mengisi.</p></div>
      <div class="sec j${j}" id="formSec"><div class="sech"><h2>Anda mengisi: ${JENIS[j].t.toUpperCase()}<small>${JENIS[j].d} · ${esc(fmtT(S.tgl))}</small></h2><span class="autohint"><svg viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg>Setiap perubahan tersimpan otomatis</span></div>
        ${j === "R" ? '<div class="plan" id="plan"></div>' : ""}
        <div class="flags"><label class="nihil"><input type="checkbox" id="nihil"><span>Nihil <small>tidak ada ${j === "R" ? "realisasi" : "rencana realisasi"}</small></span></label>
        <label class="nihil proses"><input type="checkbox" id="proses"><span>On proses <small>masih diproses, wajib isi keterangan</small></span></label></div>
        <div id="debs"></div>
        <button class="pill" id="add" type="button">+ Tambah debitur ${j === "R" ? "realisasi" : "rencana"}</button>
        <label class="fld">Keterangan umum <span id="ketReq"></span><textarea id="ket" rows="2" maxlength="280" placeholder="mis. debitur menunggu SK, jadwal akad mundur"></textarea></label>
        <div class="savebar"><span id="sum" class="sum"></span><div class="svst" id="svst" role="status" aria-live="polite"></div></div></div>
      <div class="sec" id="stSec"><div class="sech"><h2>Status pengisian</h2><span class="note" id="stInfo"></span><button class="pill sm pri" type="button" id="stTgl" aria-controls="status"></button></div><div id="status"></div></div>`;
    const showSt = () => { const h = stHidden(); $("#status").hidden = h; $("#stSec").classList.toggle("tutup", h); $("#stTgl").textContent = h ? "Tampilkan" : "Sembunyikan"; $("#stTgl").setAttribute("aria-expanded", String(!h)); };
    $("#stTgl").onclick = () => { ls.set("rr.stHide", stHidden() ? null : "1"); showSt(); };
    bindPick(); fillPick(); bindInput(); renderStatus(); showSt();
  }
  function fillPick() {
    const P = people().slice().sort((a, b) => a.n.localeCompare(b.n));
    S.picked = S.picked || {}; S.whoBy = S.whoBy || {};
    const guest = !isAdmin() && !S.picked[S.seg];   // tamu harus memilih namanya dulu; setelah itu tetap sama di semua menu input
    if (guest) S.who = "";
    else if (!isAdmin() && S.whoBy[S.seg]) S.who = S.whoBy[S.seg];
    else if (!P.some(p => p.id === S.who)) S.who = P[0] ? P[0].id : "";
    $("#who").classList.toggle("need", guest); $("#content").classList.toggle("nowho", guest);
    $("#who").value = whoName(); drawMs();
    loadDraft();
  }
  const whoName = () => { const p = people().find(x => x.id === S.who); return p ? p.n : ""; };
  // nama yang lolos filter Kanca / Unit (dan teks yang diketik)
  function pickList(q = "") {
    const f = pf(), words = q.toLowerCase().split(/\s+/).filter(Boolean);
    return people().filter(p => (!f.b || !ent(curJ(), p.id)) && (!f.k.length || f.k.includes(p.k)) && (!f.u.length || f.u.includes(p.u)) && words.every(w => `${p.n} ${p.k} ${p.u || ""}`.toLowerCase().includes(w)))
      .sort((a, b) => a.n.localeCompare(b.n));
  }
  function drawMs() {
    const f = pf(), uniq = L => [...new Set(L.filter(Boolean))].sort((a, b) => a.localeCompare(b));
    const kcs = uniq(people().map(p => p.k));
    f.k = f.k.filter(x => kcs.includes(x));
    const units = uniq(people().filter(p => !f.k.length || f.k.includes(p.k)).map(p => p.u));
    f.u = f.u.filter(x => units.includes(x));
    $$("details[data-pf]").forEach(d => {
      const k = d.dataset.pf, opts = k === "k" ? kcs : units, list = d.querySelector(".mslist"), sig = JSON.stringify([opts, f[k]]);
      d.querySelector("summary b").textContent = !f[k].length ? "Semua" : f[k].length === 1 ? f[k][0] : f[k].length + " dipilih";
      if (list.dataset.sig !== sig) { list.dataset.sig = sig; list.innerHTML = opts.map(v => `<label><input type="checkbox" value="${esc(v)}" ${f[k].includes(v) ? "checked" : ""}>${esc(v)}</label>`).join("") || '<p class="note">Belum ada pilihan.</p>'; }
      bsSearchMs(d);
    });
  }
  function choose(id) {
    flush(); S.who = id; S.picked[S.seg] = true; S.whoBy[S.seg] = id; remember();
    $("#who").classList.remove("need"); $("#content").classList.remove("nowho"); $("#who").value = whoName(); loadDraft();
  }
  function bindPick() {
    const inp = $("#who"), box = $("#whoList");
    let cur = -1;
    const opts = () => [...box.querySelectorAll("[data-id]")];
    const mark = i => { const L = opts(); if (!L.length) return; cur = (i + L.length) % L.length; L.forEach((b, n) => b.classList.toggle("on", n === cur)); L[cur].scrollIntoView({ block: "nearest" }); };
    const open = q => {
      const L = pickList(q), f = pf(); cur = -1;
      box.innerHTML = `<p class="note">${L.length} nama${f.b ? " belum mengisi" : ""}${f.k.length || f.u.length ? " (sesuai filter)" : ""}</p>` + (L.map(p => `<button type="button" role="option" tabindex="-1" data-id="${esc(p.id)}" aria-selected="${p.id === S.who}"><b>${esc(p.n)}</b><small>${esc([p.k, p.u].filter(Boolean).join(" · "))}</small></button>`).join("") || (f.b && !q ? '<p class="note">Semua sudah mengisi.</p>' : '<p class="note">Tidak ada nama yang cocok. Periksa ejaan atau filter.</p>'));
      box.hidden = false; inp.setAttribute("aria-expanded", "true");
    };
    const close = () => { box.hidden = true; inp.setAttribute("aria-expanded", "false"); inp.value = whoName(); };
    const pick = id => { choose(id); close(); inp.blur(); };
    inp.onfocus = () => { inp.select(); open(""); };
    inp.onclick = () => { if (box.hidden) open(""); };
    inp.oninput = () => open(inp.value);
    inp.onblur = close;
    inp.onkeydown = e => {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); if (box.hidden) open(""); mark(cur + (e.key === "ArrowDown" ? 1 : -1)); }
      else if (e.key === "Enter") { e.preventDefault(); const L = opts(), b = L[cur] || (L.length === 1 ? L[0] : null); if (b) pick(b.dataset.id); }
      else if (e.key === "Escape") { e.preventDefault(); close(); inp.blur(); }
    };
    box.onmousedown = e => e.preventDefault();   // daftar tidak tertutup saat digulir atau diklik
    box.onclick = e => { const b = e.target.closest("[data-id]"); if (b) pick(b.dataset.id); };
    $("#onlyBelum").onchange = e => { pf().b = e.target.checked; ls.set("rr.pick", JSON.stringify(S.pf)); if (e.target.checked) inp.focus(); };
    $$("details[data-pf]").forEach(d => {
      const k = d.dataset.pf, save = () => { ls.set("rr.pick", JSON.stringify(S.pf)); drawMs(); };
      d.querySelector(".msq").oninput = () => bsSearchMs(d);
      d.querySelector(".mslist").onchange = () => { pf()[k] = [...d.querySelectorAll(".mslist input:checked")].map(i => i.value); save(); };
      d.querySelector("[data-clear]").onclick = () => { pf()[k] = []; save(); };
    });
  }
  // status kedua jenis untuk orang yang dipilih, tampil di kartu pilihan
  async function jenisStatus() {
    for (const j of ["R", "P"]) {
      const el = $(`[data-jst="${j}"]`), who = S.who, seg = S.seg; if (!el) return;
      const paint = st => [el.closest("a"), j === curJ() ? $("#formSec") : null].forEach(x => { if (x) { x.classList.toggle("ya", st === "ya"); x.classList.toggle("tdk", st === "tdk"); } });
      el.textContent = ""; el.className = "jst"; paint("");
      if (!who) continue;
      const tgl = tglFor(j);
      if (!S.rows[seg + "|" + tgl]) { try { await loadRows(false, tgl); } catch { continue; } }
      if (who !== S.who || seg !== S.seg || !el.isConnected) return;
      const e = (S.rows[seg + "|" + tgl] || {})[j + "|" + who];
      el.textContent = !e ? "Belum diisi" : e.proses ? "Sudah diisi (On proses)" : e.nihil ? "Sudah diisi (Nihil)" : "Sudah diisi"; el.className = "jst " + (e ? "ya" : "tdk"); paint(e ? "ya" : "tdk");
    }
  }
  function whoInfo() {
    const p = people().find(x => x.id === S.who);
    $("#whoInfo").textContent = p ? [p.k, p.u, p.j && p.j !== "-" ? "JG " + p.j : ""].filter(Boolean).join(" · ") : "";
  }
  function loadDraft() {
    const e = ent(curJ(), S.who), pend = S.drafts[dKey()];
    S.draft = pend ? pend.d : e ? { nihil: e.nihil && !e.proses, proses: !!e.proses, ket: e.ket || "", rows: e.rows.map(r => ({ ...r })) } : { nihil: false, proses: false, ket: "", rows: [] };
    if (!kosong(S.draft) && !S.draft.rows.length) S.draft.rows.push(blank());
    S.dirty = !!pend; drawDraft(); whoInfo(); planInfo(); jenisStatus();
    if (pend) { const v = check(S.draft); setSt(v.err ? "invalid" : "pending", v.err); if (!v.err) queueSave(true); }
    else setSt(e ? "ok" : "empty", e ? `${e.at ? String(e.at).slice(11, 16) + " · " : ""}${e.by || ""}` : "");
  }
  function planInfo() {   // sekilas rencana realisasi orang ini pada tanggal yang sama (hanya di input realisasi)
    const el = $("#plan"); if (!el) return;
    const e = ent("P", S.who), rs = e && !e.nihil ? e.rows : [];
    el.innerHTML = `<b>Rencana realisasi ${esc(fmtS(S.tgl))}:</b> ` + (!e ? "belum diisi." : e.nihil ? `${e.proses ? "On proses" : "Nihil"}${e.ket ? " — " + esc(e.ket) : ""}` :
      `${rs.reduce((t, r) => t + jmlD(r), 0)} debitur · Rp ${nf.format(rs.reduce((t, r) => t + r.os, 0))} jt<ul>${rs.map(r => `<li>${jmlD(r) > 1 ? jmlD(r) + " debitur (ringkasan)" : esc(r.n || "(tanpa nama)")} · ${esc(r.prod)} ${esc(r.jn)} · Rp ${nf.format(r.os)} jt</li>`).join("")}</ul>`);
  }
  function drawDraft() {
    const D = S.draft, off = kosong(D) ? "disabled" : "";
    $("#nihil").checked = D.nihil; $("#proses").checked = !!D.proses; $("#ket").value = D.ket; $("#add").disabled = kosong(D);
    $("#ketReq").textContent = D.nihil ? "(wajib diisi karena Nihil)" : D.proses ? "(wajib diisi karena On proses)" : "";
    $("#debs").innerHTML = D.rows.map((r, i) => `<div class="deb ${kosong(D) ? "off" : ""}" data-i="${i}">
      <div class="no"><span>${i + 1}</span>${jmlD(r) > 1 ? `<b class="ring">Ringkasan ${jmlD(r)} debitur</b>` : ""}<div class="nobtn">${isAdmin() && jmlD(r) > 1 ? `<button class="del" type="button" data-split="${i}" ${off}>Rincikan</button>` : ""}<button class="del" type="button" data-del="${i}" ${off}>Hapus</button></div></div>
      ${isAdmin() ? `<label class="c-m">Jumlah debitur<input data-f="jml" type="number" inputmode="numeric" min="1" max="999" step="1" value="${jmlD(r)}" ${off}></label>` : ""}
      <label class="c-n">Nama debitur${jmlD(r) > 1 ? " (boleh kosong)" : ""}<input data-f="n" value="${esc(r.n)}" maxlength="60" ${off} autocomplete="off"></label>
      <label class="c-i">Instansi<input data-f="ins" list="insL" value="${esc(r.ins)}" maxlength="120" ${off} placeholder="ketik untuk mencari" autocomplete="off"></label>
      <label class="c-p">Produk<select data-f="prod" ${off}>${PR.map(p => `<option ${p === r.prod ? "selected" : ""}>${p}</option>`).join("")}</select></label>
      <label class="c-j">Baru / Suplesi<select data-f="jn" ${off}>${JN.map(p => `<option ${p === r.jn ? "selected" : ""}>${p}</option>`).join("")}</select></label>
      <label class="c-o">OS nett (Rp juta)<input data-f="os" type="number" inputmode="decimal" min="0" step="0.01" value="${esc(r.os)}" ${off}></label>
      <label class="c-k">Keterangan<input data-f="ket" value="${esc(r.ket)}" maxlength="200" ${off}></label></div>`).join("");
    sumDraft();
  }
  function sumDraft() { const D = S.draft, rs = kosong(D) ? [] : D.rows.filter(r => +r.os > 0); $("#sum").innerHTML = kosong(D) ? `<b>${D.proses ? "On proses" : "Nihil"}</b>` : `${rs.reduce((t, r) => t + jmlD(r), 0)} debitur · <b>Rp ${nf.format(rs.reduce((t, r) => t + +r.os, 0))} jt</b>`; }
  const remember = () => ls.set("rr.who", S.who);
  // validasi; baris yang benar-benar kosong diabaikan
  function check(D) {
    if (kosong(D)) return D.ket.trim() ? { rows: [] } : { err: `Isi keterangan umum agar ${D.proses ? "On proses" : "Nihil"} tersimpan.` };
    const rows = D.rows.filter(r => r.n.trim() || r.ins.trim() || String(r.os).trim() || (r.ket || "").trim());
    const bad = D.rows.findIndex(r => rows.includes(r) && !(+r.os > 0));
    if (bad >= 0) return { err: `Isi OS nett debitur ${bad + 1} agar tersimpan.` };
    return { rows };
  }
  function setSt(st, info = "") {
    const el = $("#svst"); if (!el) return;
    const M = { ok: ["ok", "✓ Tersimpan", info], saving: ["busy", "Menyimpan…", ""], pending: ["busy", "Menunggu disimpan…", ""], invalid: ["warn", "Belum tersimpan", info],
      fail: ["bad", "Gagal tersimpan", info], empty: ["", "Belum ada isian", "isian akan tersimpan otomatis"] }[st];
    el.className = "svst " + M[0];
    el.innerHTML = `<b>${M[1]}</b>${M[2] ? `<small>${esc(M[2])}</small>` : ""}${st === "fail" ? '<button class="pill sm" type="button" id="retry">Coba lagi</button>' : ""}`;
    if (st === "fail") $("#retry").onclick = () => queueSave(true);
  }
  function changed(fast) {
    S.dirty = true; AS.ver++;
    S.drafts[dKey()] = { d: S.draft };
    const v = check(S.draft);
    if (v.err) { clearTimeout(AS.t); setSt("invalid", v.err); return; }
    queueSave(fast);
  }
  function queueSave(fast) { clearTimeout(AS.t); setSt("pending"); AS.t = setTimeout(autoSave, fast ? 250 : 1500); }
  async function autoSave() {
    clearTimeout(AS.t);
    if (AS.busy) { AS.again = true; return; }
    const D = S.draft, v = check(D), j = curJ(), seg = S.seg, tgl = S.tgl, key = dKey(), p = people().find(x => x.id === S.who);
    if (!p || v.err) return;
    const prev = ent(j, p.id);
    const empty = kosong(D);
    if (!empty && !v.rows.length && !prev) { delete S.drafts[key]; S.dirty = false; setSt("empty"); return; }
    const ver = AS.ver; AS.busy = true; setSt("saving");
    const rows = v.rows.map(r => ({ n: (jmlD(r) > 1 ? `[Ringkasan ${jmlD(r)} debitur] ${r.n.trim()}` : r.n.trim()).slice(0, 80), ins: r.ins.trim(), prod: r.prod, jn: r.jn, os: +r.os, ket: (r.ket || "").trim() }));
    try {
      const res = await api("save", { tanggal: tgl, jenis: j, segmen: seg, pid: p.id, nihil: empty, keterangan: D.proses ? `${PROSES} ${D.ket.trim()}` : D.ket.trim(), oleh: p.n, rows });
      const E = S.rows[seg + "|" + tgl] || (S.rows[seg + "|" + tgl] = {}), at = (res && res.at) || "";
      if (!empty && !rows.length) delete E[j + "|" + p.id];
      else E[j + "|" + p.id] = { nihil: empty, proses: !!D.proses, ket: D.ket.trim(), rows: rows.map((r, i) => ({ ...r, jml: jmlOf(r), n: r.n.replace(RING, ""), no: i + 1 })), by: p.n, at, snap: { k: p.k, u: p.u, n: p.n, j: p.j } };
      S.db = {}; S.capEdited = false; AS.retry = 0;
      if (empty || rows.length) dispatchEvent(new CustomEvent("rr:saved", { detail: { key: [seg, j, tgl, p.id].join("|"), nihil: empty, os: rows.reduce((t, r) => t + r.os, 0), guidance: gd(p.id) } }));
      if (AS.ver === ver) delete S.drafts[key];
      if (key === dKey()) { if (AS.ver === ver) { S.dirty = false; setSt(rows.length || empty ? "ok" : "empty", rows.length || empty ? (at.slice(11, 16) + " · " + p.n) : ""); } renderStatus(); jenisStatus(); }
    } catch (e) {
      if (key === dKey()) setSt("fail", e.message);
      if (AS.retry++ < 2) AS.t = setTimeout(() => { if (key === dKey()) autoSave(); }, 4000);   // coba ulang otomatis
    }
    AS.busy = false;
    if (AS.again) { AS.again = false; if (S.dirty && key === dKey()) autoSave(); }
  }
  // sebelum pindah orang/tanggal/halaman: simpan yang tertunda sekarang juga
  function flush() { if (AS.t && S.dirty && document.getElementById("svst")) { clearTimeout(AS.t); AS.t = 0; autoSave(); } }
  // saran instansi diisi sesuai ketikan supaya HP tidak berat memuat ribuan pilihan
  function suggestIns(q) {
    const w = q.trim().toLowerCase(), L = [];
    if (w.length >= 2) for (const x of S.insList || []) { if (x.toLowerCase().includes(w)) { L.push(x); if (L.length === 30) break; } }
    $("#insL").innerHTML = L.map(x => `<option value="${esc(x)}">`).join("");
  }
  function bindInput() {
    $("#debs").addEventListener("focusin", e => { if (e.target.dataset.f === "ins") suggestIns(e.target.value); });
    $("#debs").addEventListener("input", e => { if (e.target.dataset.f === "ins") suggestIns(e.target.value); });
    $("#debs").addEventListener("input", e => { const f = e.target.dataset.f; if (!f) return; S.draft.rows[+e.target.closest(".deb").dataset.i][f] = e.target.value; sumDraft(); changed(e.target.tagName === "SELECT"); });
    $("#debs").addEventListener("click", e => {   // ringkasan 7 debitur -> 7 baris rincian (OS dibagi rata, bisa diubah)
      const b = e.target.closest("[data-split]"); if (!b) return;
      const i = +b.dataset.split, r = S.draft.rows[i], n = jmlD(r), each = Math.floor((+r.os / n) * 100) / 100;
      const rows = Array.from({ length: n }, (_, k) => ({ n: k ? "" : r.n, jml: 1, ins: r.ins, prod: r.prod, jn: r.jn, os: k === n - 1 ? Math.round((+r.os - each * (n - 1)) * 100) / 100 : each, ket: r.ket }));
      S.draft.rows.splice(i, 1, ...rows); drawDraft(); changed(true); toast(`${n} debitur dirinci. Lengkapi nama, instansi, dan OS masing-masing.`, 5000);
    });
    $("#debs").addEventListener("click", e => { const b = e.target.closest("[data-del]"); if (!b) return; S.draft.rows.splice(+b.dataset.del, 1); if (!S.draft.rows.length) S.draft.rows.push(blank()); drawDraft(); changed(true); });
    $("#add").onclick = () => { S.draft.rows.push(blank()); drawDraft(); const x = $$("#debs input[data-f=n]"); x[x.length - 1].focus(); };
    ["nihil", "proses"].forEach(k => ($("#" + k).onchange = e => {   // hanya salah satu yang bisa dicentang
      S.draft[k] = e.target.checked; if (e.target.checked) S.draft[k === "nihil" ? "proses" : "nihil"] = false;
      if (!kosong(S.draft) && !S.draft.rows.length) S.draft.rows.push(blank());
      drawDraft(); changed(true); if (e.target.checked) $("#ket").focus();
    }));
    $("#ket").oninput = e => { S.draft.ket = e.target.value; changed(); };
  }
  // tabel status pengisian: semua kolom bisa diurutkan dan difilter
  const ST_COLS = () => [["k", S.seg === "mt" ? "Kanca / Unit" : "Kanca"], ["n", "Nama " + SEGN[S.seg].o], ...(curJ() === "R" ? [["pd", "Rencana Deb"], ["po", "Rencana OS"], ["os", "Real OS"]] : [["os", "OS nett"]]), ["st", "Status"]];
  const stState = () => (S.stf = S.stf || {})[S.seg] || (S.stf[S.seg] = { by: "k", dir: 1, k: "", n: "", os: "", st: "" });
  function osMatch(os, q) {   // "85", ">100", "<=50", "=0"
    q = q.replace(/\s/g, "").replace(",", ".");
    if (!q) return true;
    if (os < 0) return false;
    const m = q.match(/^(>=|<=|>|<|=)(.*)$/);
    if (!m) return String(os).includes(q);
    const x = parseFloat(m[2]);
    if (isNaN(x)) return true;
    return { ">": os > x, "<": os < x, ">=": os >= x, "<=": os <= x, "=": os === x }[m[1]];
  }
  function renderStatus() {
    const j = curJ(), P = people(), box = $("#status"), F = stState();
    if (!box) return;
    const all = P.map(p => {
      const e = ent(j, p.id), pl = ent("P", p.id), rs = pl && !pl.nihil ? pl.rows : [];
      return { p, pd: !pl ? -1 : rs.reduce((t, r) => t + jmlD(r), 0), po: !pl ? -1 : Math.round(rs.reduce((t, r) => t + r.os, 0) * 100) / 100, k: S.seg === "mt" && p.u ? p.k + " / " + p.u : p.k, n: p.n, done: !!e, nihil: !!(e && e.nihil && !e.proses), proses: !!(e && e.proses), os: !e ? -1 : e.nihil ? 0 : Math.round(e.rows.reduce((t, r) => t + r.os, 0) * 100) / 100 };
    });
    if (!box.firstChild) {
      box.innerHTML = `<div class="scroll"><table class="st"><thead><tr>${ST_COLS().map(([c, l]) => `<th data-c="${c}"><button type="button" data-sort="${c}">${l}<i></i></button></th>`).join("")}</tr>
        <tr class="flt">${ST_COLS().slice(0, -1).map(([c, l]) => `<th><input type="search" data-flt="${c}" value="${esc(F[c] || "")}" placeholder="${c === "k" || c === "n" ? "cari" : "mis. >0"}" aria-label="Filter ${l}"></th>`).join("")}
        <th><select data-flt="st" aria-label="Filter status">${[["", "Semua"], ["sudah", "Sudah"], ["belum", "Belum"], ["nihil", "Nihil"], ["proses", "On proses"]].map(([v, l]) => `<option value="${v}" ${F.st === v ? "selected" : ""}>${l}</option>`).join("")}</select></th></tr></thead><tbody></tbody><tfoot></tfoot></table></div>`;
      box.onclick = e => {
        const so = e.target.closest("[data-sort]"), b = e.target.closest("[data-p]"), f = stState();
        if (so) { const c = so.dataset.sort; f.dir = f.by === c ? -f.dir : ["os", "pd", "po"].includes(c) ? -1 : 1; f.by = c; renderStatus(); }
        else if (b) { flush(); S.who = b.dataset.p; S.picked = S.picked || {}; S.whoBy = S.whoBy || {}; S.picked[S.seg] = true; S.whoBy[S.seg] = S.who; remember(); fillPick(); window.scrollTo({ top: 0, behavior: "smooth" }); }
      };
      box.oninput = e => { const c = e.target.dataset.flt; if (c) { stState()[c] = e.target.value; renderStatus(); } };
    }
    const has = (v, q) => v.toLowerCase().includes(q.trim().toLowerCase());
    const plan = curJ() === "R";
    const L = all.filter(r => has(r.k, F.k) && has(r.n, F.n) && osMatch(r.os, F.os || "") && (!plan || (osMatch(r.pd, F.pd || "") && osMatch(r.po, F.po || ""))) && (!F.st || (F.st === "sudah" ? r.done : F.st === "belum" ? !r.done : r[F.st])));
    const val = r => F.by === "st" ? (r.done ? (r.nihil ? 1 : 0) : 2) : r[F.by];
    L.sort((a, b) => { const x = val(a), y = val(b); return (typeof x === "number" ? x - y : x.localeCompare(y)) * F.dir || a.k.localeCompare(b.k) || a.n.localeCompare(b.n); });
    box.querySelector("tbody").innerHTML = L.map(r => `<tr><td>${esc(r.k)}</td><td><button type="button" class="nm" data-p="${esc(r.p.id)}">${esc(r.n)}</button></td>${plan ? `<td class="n">${r.pd < 0 ? "-" : n0.format(r.pd)}</td><td class="n">${r.po < 0 ? "-" : nf.format(r.po)}</td>` : ""}<td class="n">${r.done ? nf.format(r.os) : "-"}</td>
      <td><span class="stb ${r.done ? "ya" : "tdk"}">${r.done ? (r.proses ? "Sudah (On proses)" : r.nihil ? "Sudah (Nihil)" : "Sudah") : "Belum"}</span></td></tr>`).join("") || `<tr><td colspan="${ST_COLS().length}">Tidak ada data yang cocok.</td></tr>`;
    const tot = L.reduce((t, r) => t + (r.done ? r.os : 0), 0), sudah = L.filter(r => r.done).length;
    box.querySelector("tfoot").innerHTML = `<tr><td colspan="2">TOTAL${L.length < all.length ? " (sesuai filter)" : ""} · ${sudah} dari ${L.length} sudah mengisi</td>${plan ? `<td class="n"><b>${n0.format(L.reduce((t, r) => t + Math.max(0, r.pd), 0))}</b></td><td class="n"><b>Rp ${nf.format(L.reduce((t, r) => t + Math.max(0, r.po), 0))} jt</b></td>` : ""}<td class="n" colspan="2"><b>Rp ${nf.format(Math.round(tot / 10) / 100)} M</b><br><small>Rp ${nf.format(tot)} juta</small></td></tr>`;
    box.querySelectorAll("th[data-c]").forEach(th => { const on = th.dataset.c === F.by; th.setAttribute("aria-sort", on ? (F.dir > 0 ? "ascending" : "descending") : "none"); th.querySelector("i").textContent = on ? (F.dir > 0 ? " ▲" : " ▼") : " ↕"; });
    const done = all.filter(r => r.done).length;
    drawProg(done, P.length);
    $("#stInfo").textContent = `${done} dari ${P.length} ${SEGN[S.seg].o} sudah mengisi${L.length < all.length ? ` · tampil ${L.length}` : ""}`;
  }

  function drawProg(done, total) {
    const el = $("#prog"); if (!el) return;
    if (!el.firstChild) el.innerHTML = '<svg viewBox="0 0 64 64" aria-hidden="true"><circle class="trk" cx="32" cy="32" r="27"/><circle class="val" cx="32" cy="32" r="27" pathLength="100"/></svg><p><b></b><span></span></p>';
    const pct = total ? Math.round(done / total * 100) : 0, key = S.seg + curJ() + S.tgl;
    requestAnimationFrame(() => (el.querySelector(".val").style.strokeDashoffset = 100 - pct));
    el.querySelector("b").textContent = `${done} dari ${total} ${SEGN[S.seg].o} sudah mengisi`;
    el.querySelector("span").textContent = done >= total && total ? "Lengkap, semua sudah mengisi" : `${total - done} lagi untuk lengkap (${pct}%)`;
    el.classList.toggle("full", total > 0 && done >= total);
    if (el.dataset.key === key && +el.dataset.done < total && done >= total) dispatchEvent(new CustomEvent("rr:alldone"));
    el.dataset.key = key; el.dataset.done = done;
  }

  /* ---------- rekap ---------- */
  const gd = pid => { const s = S.set || {}, pp = s.guidance_person || {}, d = s.guidance_default || { rm: 315, mt: 200 }; return pp[pid] != null && pp[pid] !== "" ? +pp[pid] : +d[S.seg] || 0; };
  function roster() {   // orang aktif + yang sudah nonaktif tetapi punya isian di tanggal ini
    const E = S.rows[S.seg + "|" + S.tgl] || {}, ids = new Set(Object.keys(E).map(k => k.slice(2)));
    return S.master[S.seg].filter(p => p.a !== false || ids.has(p.id));
  }
  function agg(j) {
    const cb = new Set((S.set && S.set.cbm) || []);
    return roster().map(p => {
      const e = ent(j, p.id), sn = e && e.snap && e.snap.k ? e.snap : null, q = { ...p, k: sn ? sn.k : p.k, u: sn ? sn.u || p.u : p.u, j: sn ? sn.j || p.j : p.j };
      const a = { p: q, e, cb: cb.has(q.k), v: {}, td: 0, to: 0 };
      PR.forEach(pr => JN.forEach(x => (a.v[pr + x] = { d: 0, o: 0 })));
      (e && !e.nihil ? e.rows : []).forEach(r => { const c = a.v[r.prod + r.jn]; if (c) { const q = jmlD(r); c.d += q; c.o += r.os; a.td += q; a.to += r.os; } });
      return a;
    });
  }
  function rekapData() {
    const isR = S.view === "rkR", A = agg(isR ? "R" : "P");
    if (isR) { const Pm = Object.fromEntries(agg("P").map(x => [x.p.id, x])); A.forEach(a => { const r = Pm[a.p.id] || { td: 0, to: 0 }; a.x1 = r.td; a.x2 = r.to; a.g1 = a.td - r.td; a.g2 = a.to - r.to; }); }
    else A.forEach(a => { a.gd = gd(a.p.id); a.g2 = a.to - a.gd; });
    return A;
  }
  function tableHTML(A) {
    const isR = S.view === "rkR", rm = S.seg === "rm", ncol = isR ? 22 : 20;
    const cellG = v => `<td class="n tgt ${v < 0 ? "neg" : v > 0 ? "pos" : ""}">${v ? (v < 0 ? "(" + nf.format(-v) + ")" : nf.format(v)) : "-"}</td>`;
    const tail = isR ? `<th class="g-tot" colspan="2" rowspan="3">Total Realisasi</th><th class="g-tgt" colspan="2" rowspan="3">Rencana Realisasi</th><th class="g-tgt" colspan="2" rowspan="3">Gap thd Rencana Real</th>`
      : `<th class="g-tot" colspan="2" rowspan="3">Total Rencana Realisasi</th><th class="g-tgt" rowspan="4">Guidance (OS)</th><th class="g-tgt" rowspan="4">Gap thd Guidance</th>`;
    const G = ["g-k", "g-pp", "g-p"], du = c => `<th class="${c}">Deb</th><th class="${c}">OS</th>`;
    let h = `<table class="rk"><thead><tr><th rowspan="4">No</th><th rowspan="4">Kanca</th>${rm ? '<th rowspan="4" class="nm">Nama RM</th><th rowspan="4">JG RM</th>' : '<th rowspan="4">Unit</th><th rowspan="4" class="nm">Nama Mantri</th>'}<th class="g-title" colspan="12">${isR ? "REALISASI" : "RENCANA REALISASI"} ${esc(SEGN[S.seg].t.toUpperCase())} - ${esc(fmtT(S.tgl))}</th>${tail}</tr>
      <tr>${PR.map((p, i) => `<th class="${G[i]}" colspan="4">${p}</th>`).join("")}</tr>
      <tr>${G.map(c => `<th class="${c}" colspan="2">Baru</th><th class="${c}" colspan="2">Suplesi</th>`).join("")}</tr>
      <tr>${G.map(c => du(c).repeat(2)).join("")}${du("g-tot")}${isR ? du("g-tgt").repeat(2) : ""}</tr></thead><tbody>`;
    const prod = v => PR.map(p => JN.map(x => `<td class="n">${v[p + x].d || "-"}</td><td class="n">${fm(v[p + x].o)}</td>`).join("")).join("");
    const end = a => isR ? `<td class="n tgt">${a.x1 || "-"}</td><td class="n tgt">${fm(a.x2)}</td>${cellG(a.g1)}${cellG(a.g2)}` : `<td class="n tgt">${fm(a.gd)}</td>${cellG(a.g2)}`;
    const row = (a, i) => `<tr><td class="n">${i}</td><td>${esc(a.p.k)}</td>${rm ? "" : `<td>${esc(a.p.u)}</td>`}<td class="nm">${esc(a.p.n)}${a.e && a.e.nihil ? `<span class="tag" title="${esc(a.e.ket)}">${a.e.proses ? "On proses" : "Nihil"}</span>` : ""}${!a.e ? '<span class="tag b">belum isi</span>' : ""}</td>${rm ? `<td class="c">${esc(a.p.j)}</td>` : ""}${prod(a.v)}<td class="n tot">${a.td || "-"}</td><td class="n tot">${fm(a.to)}</td>${end(a)}</tr>`;
    const sum = (L, cls, lab) => {
      const t = { v: {}, td: 0, to: 0, x1: 0, x2: 0, g1: 0, g2: 0, gd: 0 }; PR.forEach(p => JN.forEach(x => (t.v[p + x] = { d: 0, o: 0 })));
      L.forEach(a => { PR.forEach(p => JN.forEach(x => { t.v[p + x].d += a.v[p + x].d; t.v[p + x].o += a.v[p + x].o; })); ["td", "to", "x1", "x2", "g1", "g2", "gd"].forEach(k => (t[k] += a[k] || 0)); });
      return `<tr class="${cls}"><td></td><td colspan="3" class="nm">${lab} · ${L.length} ${rm ? "RM" : "Mantri"}</td>${prod(t.v)}<td class="n tot">${t.td || "-"}</td><td class="n tot">${fm(t.to)}</td>${end(t)}</tr>`;
    };
    const srt = (a, b) => b.to - a.to || b.td - a.td || a.p.n.localeCompare(b.p.n);
    if (rm) { let i = 0; [["Cabang dengan CBM", A.filter(a => a.cb)], ["Cabang Non CBM", A.filter(a => !a.cb)]].forEach(([lab, L]) => { if (!L.length) return; L.sort(srt); h += `<tr class="grp"><td colspan="${ncol}">${lab}</td></tr>` + L.map(a => row(a, ++i)).join("") + sum(L, "sub", "Subtotal " + lab); }); }
    else h += A.slice().sort(srt).map((a, i) => row(a, i + 1)).join("");
    return h + sum(A, "all", "TOTAL RO MEDAN") + "</tbody></table>";
  }
  function stats(A) {
    const t = A.reduce((s, a) => { s.d += a.td; s.o += a.to; s.x1 += a.x1 || 0; s.x2 += a.x2 || 0; s.gd += a.gd || 0; return s; }, { d: 0, o: 0, x1: 0, x2: 0, gd: 0 });
    const done = A.filter(a => a.e), nih = A.filter(a => a.e && a.e.nihil && !a.e.proses), bel = A.filter(a => !a.e && a.p.a !== false);
    const top = A.filter(a => a.to > 0).sort((a, b) => b.to - a.to).slice(0, 3).map(a => `${a.p.n} (Rp ${nf.format(a.to)} jt)`).join(", ") || "-";
    return { t, map: { tanggal: fmtT(S.tgl), jam: jam(), segmen: SEGN[S.seg].s, orang: SEGN[S.seg].o, deb: n0.format(t.d), os: nf.format(t.o), rencana_deb: n0.format(t.x1), rencana_os: nf.format(t.x2),
      capai: t.x2 ? Math.round(t.o / t.x2 * 100) + "%" : "-", gap_os: nf.format(t.o - t.x2), guidance: nf.format(t.gd), gap_guidance: nf.format(t.o - t.gd), jumlah: A.filter(a => a.p.a !== false).length, sudah: done.length, belum: bel.length, nihil: nih.length,
      belum_daftar: bel.length ? bel.map(a => a.p.n + (S.seg === "mt" ? " (" + a.p.u + ")" : " (" + a.p.k.replace(/^KC /, "") + ")")).join(", ") : "nihil — semua sudah mengisi", top3: top } };
  }
  const capTpl = () => { const c = (S.set && S.set.caption) || {}, k = (S.view === "rkR" ? "real_" : "renc_") + S.seg; return c[k] || DEF_CAP[S.view === "rkR" ? "real" : "renc"]; };
  const fillCap = (tpl, m) => tpl.replace(/\{(\w+)\}/g, (x, k) => (m[k] !== undefined ? m[k] : x));
  // salin rekap per orang sebagai teks ber-tab, siap ditempel ke Excel (desimal koma)
  async function copyDb(A) {
    const mt = S.seg === "mt", P = ["Karya", "Purna", "Pra-Purna"];
    const num = v => String(Math.round(v * 100) / 100).replace(".", ",");
    const cell = v => String(v == null ? "" : v).replace(/[\t\r\n]+/g, " ").replace(/^[=+\-@]/, "'$&");
    const head = ["Kanca", ...(mt ? ["Unit", "Nama Mantri"] : ["Nama RM"]), ...[...P, "Total"].flatMap(p => [p + " Deb", p + " OS"]), S.view === "rkR" ? "TGL_realisasi" : "TGL_rencana"];
    const tgl = String(S.tgl).split("-").reverse().join("/");
    const rows = A.slice().sort((a, b) => a.p.k.localeCompare(b.p.k) || (mt ? String(a.p.u).localeCompare(String(b.p.u)) : 0) || a.p.n.localeCompare(b.p.n))
      .map(a => [cell(a.p.k), ...(mt ? [cell(a.p.u)] : []), cell(a.p.n), ...P.flatMap(p => [a.v[p + "Baru"].d + a.v[p + "Suplesi"].d, num(a.v[p + "Baru"].o + a.v[p + "Suplesi"].o)]), a.td, num(a.to), tgl]);
    const text = [head, ...rows].map(r => r.join("\t")).join("\n");
    try { await navigator.clipboard.writeText(text); }
    catch {
      const t = document.createElement("textarea"); t.value = text; document.body.appendChild(t); t.select();
      const ok = document.execCommand("copy"); t.remove();
      if (!ok) { toast("Gagal menyalin. Coba lagi."); return; }
    }
    toast(`Database ${rows.length} ${SEGN[S.seg].o} disalin — tempel di Excel.`, 4000);
  }
  let rkT = 0;
  function viewRekap() {
    const A = rekapData(), st = stats(A), isR = S.view === "rkR", N = SEGN[S.seg];
    const k = [["OS nett", "Rp " + nf.format(st.t.o) + " jt", 1], ["Debitur", n0.format(st.t.d)]];
    if (isR) k.push(["Rencana", "Rp " + nf.format(st.t.x2) + " jt"], ["Gap thd rencana", "Rp " + nf.format(st.t.o - st.t.x2) + " jt"]);
    else k.push(["Guidance", "Rp " + nf.format(st.t.gd) + " jt"], ["Gap thd guidance", "Rp " + nf.format(st.t.o - st.t.gd) + " jt"]);
    k.push(["Sudah mengisi", `${st.map.sudah} / ${st.map.jumlah} ${N.o}`]);
    const utama = tglFor(isR ? "R" : "P");
    $("#content").innerHTML = `<div class="sec"><div class="rkdate"><label>Tanggal rekap <input type="date" id="rkTgl" min="2020-01-01" value="${esc(S.tgl)}"></label>${
      S.tgl !== utama ? '<button class="pill" id="rkNow" type="button">Kembali ke tanggal utama</button>' : ""}<span>Hanya untuk melihat, tanggal utama (${esc(fmtS(utama))}) tidak berubah.</span></div><div class="kpis">${k.map(([l, v, h]) => `<div class="kpi ${h ? "hl" : ""}"><small>${l}</small><b>${esc(v)}</b></div>`).join("")}</div>
        <div class="acts"><button class="pill pri" id="share" type="button"><svg viewBox="0 0 24 24"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7L4 20z"/></svg>Bagikan ke WhatsApp</button>
        <button class="pill" id="jpg" type="button"><svg viewBox="0 0 24 24"><path d="M12 4v11M7 10l5 5 5-5M4 20h16"/></svg>Unduh JPG</button>
        <button class="pill" id="copy" type="button">Salin caption</button>${isAdmin() ? '<button class="pill" id="copyDb" type="button">Copy database</button>' : ""}<a class="pill" id="waLink" hidden target="_blank" rel="noopener">Buka WhatsApp</a></div>
        <label class="fld">Caption <span>${isAdmin() ? "(admin: bisa diedit sebelum dibagikan)" : ""}</span><textarea id="cap" rows="5" ${isAdmin() ? "" : "readonly"}></textarea></label></div>
      <div class="sec"><div class="scroll">${tableHTML(A)}</div><p class="note">Satuan Rp juta. ${isR ? "Diurutkan dari total OS realisasi terbesar. Gap = realisasi − rencana realisasi tanggal yang sama." : "Diurutkan dari total OS rencana terbesar. Gap = rencana − guidance."}</p></div>`;
    $("#cap").value = fillCap(capTpl(), st.map);
    const pickDate = v => { S.rkTgl = v === utama ? "" : v; S.capEdited = false; S.seq++; viewSeg(); };
    $("#rkTgl").onchange = e => {
      const v = e.target.value;
      clearTimeout(rkT);
      if (v >= "2020-01-01") rkT = setTimeout(() => { if (e.target.isConnected) pickDate(v); }, 700);   // tunggu selesai diketik
    };
    if ($("#rkNow")) $("#rkNow").onclick = () => pickDate(utama);
    $("#cap").oninput = () => (S.capEdited = true);
    $("#copy").onclick = async () => { try { await navigator.clipboard.writeText($("#cap").value); toast("Caption disalin."); } catch { $("#cap").select(); toast("Tekan lama lalu Salin."); } };
    if (isAdmin()) $("#copyDb").onclick = () => copyDb(A);
    $("#jpg").onclick = () => busy($("#jpg"), async () => { const { blob, name } = await makeJpg(); await dl(blob, name); toast("Gambar diunduh."); });
    $("#share").onclick = () => busy($("#share"), shareWa);
  }
  /* ---------- rekap alasan gagal realisasi (yang mengisi Nihil) ---------- */
  function gagalData() {
    const P = Object.fromEntries(agg("P").map(x => [x.p.id, x]));
    return agg("R").filter(a => a.e && a.e.nihil && !a.e.proses).map(a => ({ ...a, plan: P[a.p.id] }))
      .sort((a, b) => a.p.k.localeCompare(b.p.k) || String(a.p.u || "").localeCompare(String(b.p.u || "")) || a.p.n.localeCompare(b.p.n));
  }
  function gagalHTML(L) {
    const mt = S.seg === "mt";
    const row = (a, i) => { const r = a.plan, none = !r.e || r.e.nihil;
      return `<tr><td class="n">${i + 1}</td><td>${esc(a.p.k)}${mt && a.p.u ? " / " + esc(a.p.u) : ""}</td><td class="nm">${esc(a.p.n)}</td><td class="n tgt">${none ? "-" : r.td}</td><td class="n tgt">${none ? (r.e ? "Nihil" : "-") : fm(r.to)}</td><td class="why">${esc(a.e.ket || "-")}</td></tr>`; };
    const td = L.reduce((t, a) => t + a.plan.td, 0), to = L.reduce((t, a) => t + a.plan.to, 0);
    return `<table class="rk"><thead><tr><th rowspan="2">No</th><th rowspan="2">Kanca${mt ? "/Unit" : ""}</th><th rowspan="2" class="nm">Nama ${SEGN[S.seg].o}</th><th class="g-tgt" colspan="2">Rencana Real</th><th rowspan="2">Alasan/Keterangan</th></tr><tr><th class="g-tgt">Deb</th><th class="g-tgt">OS</th></tr></thead><tbody>${
      L.length ? L.map(row).join("") + `<tr class="all"><td></td><td colspan="2">TOTAL · ${L.length} ${SEGN[S.seg].o}</td><td class="n">${td || "-"}</td><td class="n">${fm(to)}</td><td></td></tr>` : `<tr><td colspan="6">Belum ada yang mengisi Nihil pada tanggal ini.</td></tr>`}</tbody></table>`;
  }
  function viewGagal() {
    const L = gagalData();
    $("#content").innerHTML = `<div class="sec"><div class="acts"><button class="pill" id="jpg" type="button"><svg viewBox="0 0 24 24"><path d="M12 4v11M7 10l5 5 5-5M4 20h16"/></svg>Unduh JPG</button></div>
      <div class="scroll">${gagalHTML(L)}</div><p class="note">Berisi ${SEGN[S.seg].o} yang mengisi Nihil pada Input Realisasi ${esc(fmtS(S.tgl))}. OS dalam Rp juta.</p></div>`;
    $("#jpg").onclick = () => busy($("#jpg"), async () => { const { blob, name } = await makeJpg(); await dl(blob, name); toast("Gambar diunduh."); });
  }

  let h2i = null;
  const loadH2I = () => h2i || (h2i = new Promise((res, rej) => { if (window.htmlToImage) return res(); const s = document.createElement("script"); s.src = C.H2I; s.onload = res; s.onerror = () => { h2i = null; rej(new Error("Pembuat gambar gagal dimuat. Periksa internet.")); }; document.head.appendChild(s); }));
  async function makeJpg() {
    await loadH2I();
    const A = rekapData(), host = $("#exportHost"), N = SEGN[S.seg], isR = S.view === "rkR";
    const gagal = S.view === "gagal";
    host.innerHTML = gagal ? `<div class="xp"><div class="bar"></div><h1>Alasan Gagal Realisasi ${esc(N.t)}</h1><p>${esc(fmtT(S.tgl))} · update ${esc(jam())} WIB · satuan Rp juta</p>${gagalHTML(gagalData())}</div>` : `<div class="xp"><div class="bar"></div><h1>${isR ? "Realisasi" : "Rencana Realisasi"} ${esc(N.t)}</h1><p>${esc(fmtT(S.tgl))} · update ${esc(jam())} WIB · satuan Rp juta</p>${tableHTML(A)}<div class="foot">${isR ? "Gap = realisasi − rencana realisasi." : "Gap = rencana − guidance."} Diurutkan dari total OS terbesar.</div></div>`;
    const node = host.firstElementChild, w = node.scrollWidth, h = node.scrollHeight;
    const pr = Math.max(0.6, Math.min(2, Math.sqrt(15e6 / (w * h))));
    const cv = await window.htmlToImage.toCanvas(node, { pixelRatio: pr, backgroundColor: "#ffffff", width: w, height: h, skipFonts: true });
    host.innerHTML = "";
    const blob = await new Promise((res, rej) => cv.toBlob(b => (b ? res(b) : rej(new Error("Gagal membuat gambar."))), "image/jpeg", 0.92));
    return { blob, name: `${gagal ? "alasan-gagal" : isR ? "realisasi" : "rencana-realisasi"}-${S.seg === "rm" ? "rm-ritel" : "mantri-mikro"}-${S.tgl}.jpg` };
  }
  async function dl(blob, name) {
    if (window.SAVE_OVERRIDE) return window.SAVE_OVERRIDE(blob, name);
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
  }
  async function busy(btn, fn) { const t = btn.innerHTML; btn.disabled = true; btn.textContent = "Menyiapkan…"; try { await fn(); } catch (e) { if (e.name !== "AbortError") toast(e.message || "Gagal."); } btn.disabled = false; btn.innerHTML = t; }
  async function shareWa() {
    const cap = $("#cap").value, { blob, name } = await makeJpg(), file = new File([blob], name, { type: "image/jpeg" });
    try { await navigator.clipboard.writeText(cap); } catch {}
    if (window.SHARE_MODE === "link") {
      await dl(blob, name); const a = $("#waLink"); a.href = "https://wa.me/?text=" + encodeURIComponent(cap); a.hidden = false;
      toast('Gambar diunduh & caption disalin. Klik "Buka WhatsApp" lalu lampirkan gambarnya.', 6000); return;
    }
    if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], text: cap }); toast("Caption juga sudah disalin — tempel bila tidak ikut terkirim.", 4500); }
    else { await dl(blob, name); window.open("https://wa.me/?text=" + encodeURIComponent(cap), "_blank", "noopener"); toast("Gambar diunduh & WhatsApp dibuka — lampirkan gambarnya di chat.", 5000); }
  }

  /* ---------------- admin: login / hub ---------------- */
  function setToken(t, u) { S.token = t; ss.set("rr.tok", t); S.admUser = u || ""; ss.set("rr.usr", u || null); }
  function viewLogin() {
    if (isAdmin()) { location.hash = "adm"; return; }
    hero({ kicker: "Admin", h1: "Saya Admin", sub: "Masuk untuk membuka menu khusus admin." });
    $("#content").innerHTML = `<form class="sec login" id="loginF" autocomplete="on"><h2>Masuk</h2>
      <label class="fld">User<input id="lgU" autocomplete="username" required></label>
      <label class="fld">Password<input id="lgP" type="password" autocomplete="current-password" required></label>
      <button class="pill pri" type="submit" style="width:100%">Masuk</button><p class="err" id="lgErr" role="alert"></p></form>`;
    setTimeout(() => $("#lgU").focus(), 50);
    $("#loginF").onsubmit = async e => {
      e.preventDefault(); const er = $("#lgErr"), b = e.target.querySelector("button"); er.textContent = ""; b.disabled = true; b.textContent = "Memeriksa…";
      try { const j = await api("login", { user: $("#lgU").value, password: $("#lgP").value }); setToken(j.token, j.user); S.master = null; toast("Masuk sebagai " + j.user); location.hash = ""; }
      catch (x) { er.textContent = x.message; b.disabled = false; b.textContent = "Masuk"; }
    };
  }
  async function logout() { try { await api("logout"); } catch {} setToken(null, ""); S.ovr = {}; S.bs = null; toast("Keluar dari mode admin."); location.hash = ""; }
  const dbQuick = () => `<a href="#db-rm-R"><span class="sq">${ICO.db}</span>Database</a>`;
  function viewAdmHub() {
    hero({ kicker: "Admin · " + S.admUser, h1: "Menu Admin", sub: "Menu tambahan khusus admin." });
    $("#content").innerHTML = `<div class="quick">${dbQuick()}<a href="#brispot"><span class="sq">${ICO.db}</span>Brispot</a><a href="#absen"><span class="sq">${ICO.users}</span>Absensi Zoom</a><a href="#kelola"><span class="sq">${ICO.users}</span>Kelola RM/Mantri</a><a href="#atur"><span class="sq">${ICO.gear}</span>Pengaturan</a><a href="#keluar"><span class="sq">${ICO.lock}</span>Keluar</a></div>`;
  }

  /* ---------------- admin: Brispot (nominatif Hot & Warm Leads) ---------------- */
  const BS_MAP = {
    "menunggu proses putusan kredit": ["MENUNGGU PUTUSAN", "HOT LEADS"],
    "prakarsa telah diputus & siap cair": ["APPROVED", "HOT LEADS"],
    "prakarsa dalam proses verifikasi pencairan": ["MENUNGGU PENCAIRAN", "HOT LEADS"],
    "prakarsa menunggu putusan pencairan": ["MENUNGGU PENCAIRAN", "HOT LEADS"],
    "putusan berhasil diverifikasi adk": ["MENUNGGU PENCAIRAN", "HOT LEADS"],
    "pencairan sukses": ["PENCAIRAN SUKSES", "PENCAIRAN SUKSES"],
    "sedang dalam proses prakarsa": ["PRAKARSA", "WARM LEADS"]
  };
  const BS_COLS = [["seg", "Segmen"], ["kc", "Kanca"], ["unit", "Unit Kerja"], ["rm", "Nama RM/Mantri"], ["nama", "Nama Debitur"], ["prod", "Produk"], ["jn", "Baru/Suplesi"], ["os", "OS (Rp jt)"], ["sk", "Status Kredit"], ["status", "STATUS"], ["remarks", "REMARKS"]];
  function parseCsv(text) {
    text = text.replace(/^﻿/, "");
    let d = "";
    const m = text.match(/^sep=(.)\r?\n/i);
    if (m) { d = m[1]; text = text.slice(m[0].length); }
    if (!d) { const h = text.split("\n")[0]; d = [";", ",", "\t"].sort((a, b) => h.split(b).length - h.split(a).length)[0]; }
    const R = []; let row = [], v = "", q = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (q) { if (c === '"') { if (text[i + 1] === '"') { v += '"'; i++; } else q = false; } else v += c; }
      else if (c === '"' && !v) q = true;
      else if (c === d) { row.push(v); v = ""; }
      else if (c === "\n") { row.push(v); R.push(row); row = []; v = ""; }
      else if (c !== "\r") v += c;
    }
    if (v || row.length) { row.push(v); R.push(row); }
    return R.filter(r => r.some(x => x.trim()));
  }
  const rupiah = s => +String(s || "").split(",")[0].replace(/\D/g, "") || 0;   // "Rp 1.500.000,-" -> 1500000
  function bsRead(text) {
    const R = parseCsv(text), H = (R.shift() || []).map(x => x.trim().toUpperCase());
    const need = ["REFNO", "KANTOR CABANG", "UNIT KERJA", "NAMA DEBITUR", "STATUS KREDIT", "NET OS", "PLAFON"];
    const miss = need.filter(n => !H.includes(n));
    if (miss.length) throw new Error("Ini bukan CSV Brispot. Kolom tidak ada: " + miss.join(", "));
    return R.map(r => {
      const g = n => String(r[H.indexOf(n)] || "").trim(), sk = g("STATUS KREDIT").replace(/\s+/g, " ");
      const [status, remarks] = BS_MAP[sk.toLowerCase()] || ["-", "-"], unit = g("UNIT KERJA"), os = Math.round((rupiah(g("NET OS")) || rupiah(g("PLAFON"))) / 1e5) / 10;
      return { ref: g("REFNO"), seg: /\bunit\b/i.test(unit) ? "Mikro" : "Ritel", kc: g("KANTOR CABANG"), unit, rm: g("NAMA PEMRAKARSA"), nama: g("NAMA DEBITUR"),
        prod: g("PRODUK"), jn: g("JENIS NASABAH"), ins: [g("MITRA KERJA SAMA"), g("GOLONGAN INSTANSI")].find(x => x && x !== "-") || "", os, os0: os, pl: Math.round((rupiah(g("PLAFON")) || rupiah(g("NET OS"))) / 1e5) / 10, cair: (g("TANGGAL PENCAIRAN").match(/^\d{4}-\d{2}-\d{2}/) || [""])[0], sk, status, remarks };
    }).filter(r => r.ref);
  }
  // nominatif bersama: disimpan di server sebagai larik ringkas, dibuka admin lain tanpa unggah ulang
  const bsPack = rows => JSON.stringify(rows.map(r => [r.ref, r.seg, r.kc, r.unit, r.rm, r.nama, r.prod, r.jn, r.ins, r.os0, r.cair, r.sk, r.pl]));
  const bsUnpack = txt => JSON.parse(txt).map(([ref, seg, kc, unit, rm, nama, prod, jn, ins, os0, cair, sk, pl]) => {
    const [status, remarks] = BS_MAP[sk.toLowerCase()] || ["-", "-"];
    return { ref, seg, kc, unit, rm, nama, prod, jn, ins, os: os0, os0, pl: pl == null ? os0 : pl, cair, sk, status, remarks };
  });
  async function bsCsvLoad() {   // true bila nominatif diganti oleh data server
    const B = bsState(), j = await api("brispotCsvGet", { infoOnly: B.rows.length > 0 });
    const at = j.info && j.info.at;
    if (!at || at === B.at) return false;
    if (B.rows.length && !j.data) { const k = await api("brispotCsvGet"); j.data = k.data; }
    if (!j.data) return false;
    B.rows = bsUnpack(j.data); B.at = at; B.file = j.info.file || "Brispot"; B.who = j.info.oleh || ""; B.lim = 200;
    return true;
  }
  const bsLocal = () => { try { return JSON.parse(ls.get("rr.bs") || "{}"); } catch { return {}; } };
  const bsState = () => S.bs || (S.bs = { rows: [], fill: {}, file: "", f: { rem: ["HOT LEADS", "WARM LEADS"], seg: [], kc: [], unit: [], rm: [], q: "" }, by: "remarks", dir: 1, lim: 200, offline: false, mode: "nom", tgl: "", chain: Promise.resolve(), hide: (ls.get("rr.bshide") || "").split(",").filter(Boolean) });
  async function bsLoadFill() {
    const B = bsState(), local = bsLocal();
    try {
      const j = await api("brispotList");
      B.fill = {}; (j.rows || []).forEach(x => (B.fill[x.ref] = { jadi: x.jadi, tgl: x.tgl, ket: x.ket, os: x.os === "" || x.os == null || isNaN(x.os) ? "" : +x.os }));
      B.offline = false;
      for (const ref of Object.keys(local)) {   // susulkan isian yang dulu hanya tersimpan di browser
        if (!B.fill[ref]) { await api("brispotSave", { ref, ...local[ref] }); B.fill[ref] = local[ref]; }
        delete local[ref]; ls.set("rr.bs", Object.keys(local).length ? JSON.stringify(local) : null);
      }
    } catch (e) {
      if (!/Aksi tidak dikenal/.test(e.message)) throw e;
      B.offline = true; B.fill = local;
    }
  }
  // OS yang berlaku = hasil edit admin bila ada, selain itu OS dari CSV
  function bsApply() { const B = bsState(); B.rows.forEach(r => { const o = (B.fill[r.ref] || {}).os; r.os = o === "" || o == null || isNaN(o) ? r.os0 : +o; }); }
  function bsSave(ref, el) {
    const B = bsState(), v = { ...B.fill[ref] };
    const mark = (cls, t) => { if (el.isConnected) { el.className = "bsst " + cls; el.textContent = t; } };
    mark("", "Menyimpan…");
    B.chain = B.chain.then(async () => {
      if (B.offline) { ls.set("rr.bs", JSON.stringify({ ...bsLocal(), [ref]: v })); mark("warn", "Di browser ini"); return; }
      try {
        const res = await api("brispotSave", { ref, ...v });
        if (v.os !== "" && v.os != null && res.v !== 2) mark("warn", "Update Apps Script");   // server lama belum menyimpan OS
        else mark("ok", "✓ Tersimpan");
      }
      catch (e) { mark("bad", "Gagal, ubah lagi"); toast(e.message); }
    });
  }
  /* xlsx:mulai */
  // file .xlsx sederhana (zip tanpa kompresi). cols: [{t, w, type: "text"|"num"|"date"}]
  function xlsxBlob(cols, rows, sheet) {
    const enc = new TextEncoder();
    const x = v => String(v == null ? "" : v).replace(/[^\t\n\r -퟿-�]/g, "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    const ref = i => (i >= 26 ? String.fromCharCode(64 + Math.floor(i / 26)) : "") + String.fromCharCode(65 + (i % 26));
    const txt = (r, v, st) => `<c r="${r}" t="inlineStr" s="${st}"><is><t xml:space="preserve">${x(v)}</t></is></c>`;
    const cell = (c, v, r) => {
      if (v === "" || v == null) return "";
      if (c.type === "int") return `<c r="${r}" s="4"><v>${+v}</v></c>`;
      if (c.type === "num") return `<c r="${r}" s="3"><v>${+v}</v></c>`;
      if (c.type === "date" && /^\d{4}-\d{2}-\d{2}$/.test(v)) { const [y, m, d] = v.split("-"); return `<c r="${r}" s="2"><v>${Date.UTC(y, m - 1, d) / 864e5 + 25569}</v></c>`; }
      return txt(r, v, 0);
    };
    const data = [`<row r="1">${cols.map((c, i) => txt(ref(i) + 1, c.t, 1)).join("")}</row>`]
      .concat(rows.map((row, n) => `<row r="${n + 2}">${cols.map((c, i) => cell(c, row[i], ref(i) + (n + 2))).join("")}</row>`)).join("");
    const ns = "http://schemas.openxmlformats.org", head = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
    const font = b => `<font>${b}<sz val="11"/><name val="Aptos Display"/></font>`;
    const xf = (num, f) => `<xf numFmtId="${num}" fontId="${f}" fillId="0" borderId="0" xfId="0" applyNumberFormat="1" applyFont="1"${num ? ' applyAlignment="1"><alignment horizontal="center"/></xf>' : "/>"}`;
    const files = {
      "[Content_Types].xml": `<Types xmlns="${ns}/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>`,
      "_rels/.rels": `<Relationships xmlns="${ns}/package/2006/relationships"><Relationship Id="rId1" Type="${ns}/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`,
      "xl/workbook.xml": `<workbook xmlns="${ns}/spreadsheetml/2006/main" xmlns:r="${ns}/officeDocument/2006/relationships"><sheets><sheet name="${x(sheet)}" sheetId="1" r:id="rId1"/></sheets></workbook>`,
      "xl/_rels/workbook.xml.rels": `<Relationships xmlns="${ns}/package/2006/relationships"><Relationship Id="rId1" Type="${ns}/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="${ns}/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`,
      "xl/styles.xml": `<styleSheet xmlns="${ns}/spreadsheetml/2006/main"><fonts count="2">${font("")}${font("<b/>")}</fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="5">${xf(0, 0)}${xf(0, 1)}${xf(14, 0)}${xf(4, 0)}<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment horizontal="center"/></xf></cellXfs></styleSheet>`,
      "xl/worksheets/sheet1.xml": `<worksheet xmlns="${ns}/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" state="frozen"/></sheetView></sheetViews><cols>${cols.map((c, i) => `<col min="${i + 1}" max="${i + 1}" width="${c.w}" customWidth="1"/>`).join("")}</cols><sheetData>${data}</sheetData><autoFilter ref="A1:${ref(cols.length - 1)}${rows.length + 1}"/></worksheet>`
    };
    const T = new Uint32Array(256).map((_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n; });
    const crc = b => { let c = -1; for (let i = 0; i < b.length; i++) c = T[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0; };
    const le = list => { const out = []; list.forEach(([v, n]) => { for (let i = 0; i < n; i++) out.push((v >>> (8 * i)) & 255); }); return new Uint8Array(out); };
    const parts = [], dir = []; let off = 0;
    Object.entries(files).forEach(([name, body]) => {
      const n = enc.encode(name), d = enc.encode(head + body);
      const meta = [[20, 2], [0x800, 2], [0, 2], [0, 2], [33, 2], [crc(d), 4], [d.length, 4], [d.length, 4], [n.length, 2], [0, 2]];
      parts.push(le([[0x04034b50, 4], ...meta]), n, d);
      dir.push(le([[0x02014b50, 4], [20, 2], ...meta, [0, 2], [0, 2], [0, 2], [0, 4], [off, 4]]), n);
      off += 30 + n.length + d.length;
    });
    const size = dir.reduce((t, b) => t + b.length, 0), count = dir.length / 2;
    return new Blob([...parts, ...dir, le([[0x06054b50, 4], [0, 2], [0, 2], [count, 2], [count, 2], [size, 4], [off, 4], [0, 2]])], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
  }
  /* xlsx:selesai */
  const BS_MS = [["rem", "Remarks", "remarks"], ["seg", "Segmen", "seg"], ["kc", "Kanca", "kc"], ["unit", "Unit Kerja (Mikro)", "unit"], ["rm", "Nama RM/Mantri", "rm"]];
  // baris yang lolos filter; skip = filter yang diabaikan (untuk menyusun isi dropdown-nya sendiri)
  function bsFilter(skip) {
    const B = bsState(), F = B.f, q = F.q.trim().toLowerCase();
    const use = BS_MS.filter(([k]) => k !== skip && F[k].length);
    return B.rows.filter(r => use.every(([k, , c]) => F[k].includes(r[c])) && (!q || [r.nama, r.rm, r.unit, r.ref].join(" ").toLowerCase().includes(q)));
  }
  function bsSorted() {
    const B = bsState();
    return bsFilter().sort((a, b) => (B.by === "os" ? a.os - b.os : String(a[B.by]).localeCompare(String(b[B.by]))) * B.dir || a.kc.localeCompare(b.kc) || b.os - a.os);
  }
  // isi dropdown pilih-banyak mengikuti filter di atasnya (mis. Kanca mempersempit Unit dan nama)
  function bsDrawMs() {
    const F = bsState().f;
    BS_MS.forEach(([k, label, c], i) => {
      const d = $("#ms_" + k); if (!d) return;
      const above = BS_MS.slice(0, i).filter(([u]) => F[u].length);
      const src = bsState().rows.filter(r => above.every(([u, , uc]) => F[u].includes(r[uc])) && (k !== "unit" || r.seg === "Mikro"));
      const fixed = k === "rem" ? ["HOT LEADS", "WARM LEADS", "PENCAIRAN SUKSES", "-"] : k === "seg" ? ["Ritel", "Mikro"] : null;
      const opts = fixed || [...new Set([...src.map(r => r[c]).filter(Boolean), ...F[k]])].sort((a, b) => a.localeCompare(b));
      const name = v => (v === "-" ? "Status lain (ditolak dll.)" : v);
      d.querySelector("summary b").textContent = !F[k].length ? "Semua" : F[k].length === 1 ? name(F[k][0]) : F[k].length + " dipilih";
      const list = d.querySelector(".mslist"), sig = JSON.stringify([opts, F[k]]);
      if (list.dataset.sig === sig) return;
      list.dataset.sig = sig;
      list.innerHTML = opts.map(v => `<label><input type="checkbox" value="${esc(v)}" ${F[k].includes(v) ? "checked" : ""}>${esc(name(v))}</label>`).join("") || '<p class="note">Belum ada pilihan.</p>';
      bsSearchMs(d);
    });
  }
  function bsSearchMs(d) {
    const s = d.querySelector(".msq"), q = s ? s.value.trim().toLowerCase() : "";
    d.querySelectorAll(".mslist label").forEach(l => (l.hidden = !!q && !l.textContent.toLowerCase().includes(q)));
  }
  document.addEventListener("click", e => { $$("details.ms[open]").forEach(d => { if (!d.contains(e.target)) d.open = false; }); });
  async function bsExcel() {
    const B = bsState(); bsApply();
    const L = bsSorted();
    if (!L.length) { toast("Tidak ada data untuk diunduh."); return; }
    const W = { seg: 10, kc: 24, unit: 34, rm: 30, nama: 32, prod: 20, jn: 14, os: 13, sk: 40, status: 22, remarks: 20 };
    const cols = [{ t: "No", w: 6, type: "int" }, { t: "REFNO", w: 16 }, ...BS_COLS.map(([c, t]) => ({ t, w: W[c], type: c === "os" ? "num" : "text" })), { t: "OS asli CSV (Rp jt)", w: 18, type: "num" }, { t: "Jadi Realisasi", w: 15 }, { t: "TGL Realisasi", w: 15, type: "date" }, { t: "Keterangan", w: 40 }];
    const rows = L.map((r, i) => { const v = B.fill[r.ref] || {}; return [String(i + 1), r.ref, ...BS_COLS.map(([c]) => r[c]), r.os0, v.jadi || "", v.tgl || "", v.ket || ""]; });
    await dl(xlsxBlob(cols, rows, "Brispot"), `brispot-${todayLocal()}.xlsx`);
    toast(`${n0.format(L.length)} baris diunduh.`);
  }
  const BS_MODES = [["nom", "Nominatif"], ["rm-rm", "Rekap Ritel per RM"], ["rm-kc", "Rekap Ritel per Kanca"], ["mt-mt", "Rekap Mikro per Mantri"], ["mt-unit", "Rekap Mikro per Unit"]];
  const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const fmtD = t => { const [y, m, d] = t.split("-"); return d + "-" + MON[m - 1] + "-" + y.slice(2); };
  function bsShowMode() {
    const B = bsState(), nom = B.mode === "nom";
    ["#bsNomF", "#bsNom2"].forEach(i => ($(i).hidden = !nom));
    $("#bsRek").hidden = nom;
    $$(".bsmode [data-mode]").forEach(b => b.classList.toggle("pri", b.dataset.mode === B.mode));
    B.capEdited = false;
    if (!nom) bsRekap();
  }
  async function bsPlan(seg, tgl) {   // rencana realisasi dari input di situs, per orang
    const j = await api("list", { tanggal: tgl, segmen: seg }), m = {};
    (j.rows || []).forEach(r => { if (r.j === "P" && !r.nh && +r.os > 0) { const a = m[r.pid] || (m[r.pid] = { d: 0, o: 0 }); a.d += jmlOf(r); a.o += +r.os; } });
    return m;
  }
  const BR_KEYS = ["pd", "po", "wd", "wo", "h1d", "h1o", "h2d", "h2o", "h3d", "h3o", "sd", "sp", "so", "gd"];
  const brZero = () => Object.fromEntries(BR_KEYS.map(k => [k, 0]));
  function brAdd(a, r, tgl) {   // masukkan satu baris CSV ke kolom yang sesuai; true bila terhitung
    if (r.status === "PRAKARSA") { a.wd++; a.wo += r.pl; }
    else if (r.status === "MENUNGGU PUTUSAN") { a.h1d++; a.h1o += r.pl; }
    else if (r.status === "APPROVED") { a.h2d++; a.h2o += r.pl; }
    else if (r.status === "MENUNGGU PENCAIRAN") { a.h3d++; a.h3o += r.pl; }
    else if (r.remarks === "PENCAIRAN SUKSES" && r.cair === tgl) { a.sd++; a.sp += r.pl; a.so += r.os; }
    else return false;
    return true;
  }
  // cocokkan nama pemrakarsa di CSV dengan daftar RM/Mantri aktif (nama di CSV kadang terpotong 30 huruf)
  function bsFinder(people) {
    const norm = x => String(x || "").toUpperCase().replace(/[^A-Z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
    const byName = new Map(people.map(p => [norm(p.n), p]));
    return nm => {
      const n = norm(nm); if (byName.has(n)) return byName.get(n);
      const c = n.length >= 25 ? people.filter(p => norm(p.n).startsWith(n)) : [];
      return c.length === 1 ? c[0] : null;
    };
  }
  // sumber rekap: "modifikasi" (bawaan) mengikuti isian Y/N dan OS yang diubah; "mentah" persis dari CSV
  const brRaw = () => ls.get("rr.brsrc") === "raw";
  function brRow(r) {   // null = tidak dihitung
    if (brRaw()) return { ...r, os: r.os0 };
    if ((bsState().fill[r.ref] || {}).jadi === "N") return null;
    return r.os !== r.os0 && r.remarks !== "PENCAIRAN SUKSES" ? { ...r, pl: r.os } : r;   // OS yang diubah menggantikan plafon Warm/Hot
  }
  function brCompute(seg, gr, tgl, plan) {
    const people = S.master[seg].filter(p => p.a !== false), st = S.set || {}, pp = st.guidance_person || {}, dd = st.guidance_default || { rm: 315, mt: 200 };
    const acc = {}, find = bsFinder(people);
    people.forEach(p => { const a = brZero(), pl = plan[p.id] || { d: 0, o: 0 }; a.pd = pl.d; a.po = pl.o; a.gd = pp[p.id] != null && pp[p.id] !== "" ? +pp[p.id] : +dd[seg] || 0; acc[p.id] = a; });
    const un = brZero(), unNames = new Set(), segL = seg === "rm" ? "Ritel" : "Mikro";
    B_rows().filter(r => r.seg === segL).forEach(r => { const x = brRow(r), p = x && find(r.rm); if (x && brAdd(p ? acc[p.id] : un, x, tgl) && !p) unNames.add(r.rm); });
    const sum = (t, a) => { BR_KEYS.forEach(k => (t[k] += a[k])); return t; };
    let rows;
    if (gr === "rm" || gr === "mt") rows = people.map(p => ({ k: p.k, u: p.u, n: p.n, ...acc[p.id] }));
    else {
      const G = new Map();
      people.forEach(p => { const key = gr === "kc" ? p.k : p.k + "\u0001" + p.u; if (!G.has(key)) G.set(key, { k: p.k, u: p.u, ...brZero() }); sum(G.get(key), acc[p.id]); });
      rows = [...G.values()];
    }
    const hot = a => a.h1o + a.h2o + a.h3o;
    rows.sort((a, b) => b.so - a.so || hot(b) - hot(a) || b.wo - a.wo || b.po - a.po || a.k.localeCompare(b.k) || String(a.n || a.u).localeCompare(String(b.n || b.u)));
    const tot = brZero(); rows.forEach(a => sum(tot, a));
    const unUsed = BR_KEYS.some(k => k !== "gd" && un[k]);
    if (unUsed) sum(tot, un);
    return { rows, tot, un: unUsed ? un : null, unNames: [...unNames] };
  }
  const B_rows = () => bsState().rows;
  function brHTML(seg, gr, d, tgl) {
    const person = gr === "rm" || gr === "mt";
    const lab = person ? (seg === "rm" ? ["k", "n"] : ["k", "u", "n"]) : gr === "kc" ? ["k"] : ["k", "u"];
    const LN = { k: "Kantor Cabang", u: "Unit", n: seg === "rm" ? "Nama RM" : "Nama Mantri" };
    const nf1 = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 1 }), c = v => (v ? nf1.format(v) : "-"), g = v => `<td class="n tgt ${v < 0 ? "neg" : ""}">${Math.abs(v) < 0.05 ? "-" : v < 0 ? "(" + nf1.format(-v) + ")" : nf1.format(v)}</td>`;
    const pair = (a, b, cls = "") => `<td class="n ${cls}">${c(a)}</td><td class="n ${cls}">${c(b)}</td>`;
    const hotd = a => a.h1d + a.h2d + a.h3d, hoto = a => a.h1o + a.h2o + a.h3o;
    const body = (a, n, lbl) => `<tr${n === "" ? ' class="all"' : ""}><td class="n">${n}</td>${lbl}${pair(a.pd, a.po)}${pair(a.wd, a.wo, "w")}${pair(a.h1d, a.h1o, "hx")}${pair(a.h2d, a.h2o, "hx")}${pair(a.h3d, a.h3o, "hx")}${pair(hotd(a), hoto(a), "ht")}<td class="n tgt">${c(a.gd)}</td>${g(hoto(a) - a.gd)}<td class="n sk">${c(a.sd)}</td><td class="n sk">${c(a.sp)}</td><td class="n sk">${c(a.so)}</td>${g(a.so - a.po)}</tr>`;
    const lbl = a => lab.map(k => `<td class="${k === "n" ? "nm" : ""}">${esc(a[k] || "")}</td>`).join("");
    const du = (cl, x = "Plaf.") => `<th class="${cl}">Deb</th><th class="${cl}">${x}</th>`;
    let h = `<table class="rk brt"><thead><tr><th rowspan="3">No</th>${lab.map(k => `<th rowspan="3" class="${k === "n" ? "nm" : ""}">${LN[k]}</th>`).join("")}<th class="g-tot" colspan="2" rowspan="2">Rencana Realisasi<br>${fmtD(tgl)}</th><th class="g-warm" colspan="2">WARM LEADS</th><th class="g-hot" colspan="8">Hot Leads</th><th class="g-tot" colspan="2">Target Disburse</th><th class="g-sk" colspan="3" rowspan="2">Pencairan Sukses</th><th class="g-tot gw" rowspan="3">Gap Rencana Real vs Pencairan Sukses</th></tr>
      <tr><th class="g-k" colspan="2">Prakarsa</th><th class="g-k" colspan="2">Menunggu putusan</th><th class="g-k" colspan="2">Approved</th><th class="g-k" colspan="2">Menunggu Pencairan</th><th class="g-k" colspan="2">TOTAL</th><th class="g-k gw" rowspan="2">Guidance</th><th class="g-k gw" rowspan="2">Gap Hot Leads thd Guidance</th></tr>
      <tr>${du("g-tot", "Net")}${du("g-k")}${du("g-k")}${du("g-k")}${du("g-k")}${du("g-k")}${du("g-sk")}<th class="g-sk">Net</th></tr></thead><tbody>`;
    h += d.rows.map((a, i) => body(a, i + 1, lbl(a))).join("");
    if (d.un) h += body(d.un, "", `<td colspan="${lab.length}" class="nm">Tidak terpetakan</td>`).replace(' class="all"', "");
    h += body(d.tot, "", `<td colspan="${lab.length}" class="nm">TOTAL RO MEDAN</td>`);
    return `<div class="brwrap">${h}</tbody></table></div>`;
  }
  async function bsRekap() {
    const B = bsState(), [seg, gr] = B.mode.split("-"), host = $("#brT");
    if (!host) return;
    bsApply();
    if (!B.rows.length) { host.innerHTML = '<p class="note">Unggah CSV Brispot dulu.</p>'; $("#brNote").textContent = ""; return; }
    host.innerHTML = '<p class="note">Memuat…</p>';
    let plan;
    try { await ensureInit(); B.tgl = B.tgl || (S.set.tgl_input || {}).P || S.today || todayLocal(); $("#brTgl").value = B.tgl; plan = await bsPlan(seg, B.tgl); msgbar(""); }
    catch (e) { if (host.isConnected) { msgbar(e.message); host.innerHTML = ""; } return; }
    if (!host.isConnected) return;
    B.plan = plan;
    const d = brCompute(seg, gr, B.tgl, plan);
    host.innerHTML = brFrame(seg, gr, d, B.tgl);
    if (!B.capEdited) $("#brCap").value = brCaption(seg, gr);
    const seen = B.rows.filter(r => r.seg === (seg === "rm" ? "Ritel" : "Mikro"));
    $("#brNote").textContent = `Satuan Rp juta. Rencana = Net OS dari input situs tanggal ${fmtD(B.tgl)}. Warm/Hot Leads = plafon. Pencairan Sukses: hanya yang tanggal pencairannya ${fmtD(B.tgl)} (Plaf. dan Net OS). Gap Hot Leads = total Hot (plafon) − guidance; Gap Rencana = Net Sukses − Rencana.`
      + (brRaw() ? " Sumber: data mentah CSV; isian Jadi Realisasi dan OS yang diubah diabaikan."
        : ` Sumber: data modifikasi; ${n0.format(seen.filter(r => (B.fill[r.ref] || {}).jadi === "N").length)} debitur bertanda N tidak dihitung, ${n0.format(seen.filter(r => r.os !== r.os0).length)} debitur memakai OS yang diubah (juga menggantikan plafon Warm/Hot).`)
      + (d.un ? ` Tidak terpetakan: pemrakarsa di CSV yang tidak ada di daftar aktif (${d.unNames.join(", ")}).` : "");
  }
  const BR_GR = { rm: "RM", kc: "Kanca", mt: "Mantri", unit: "Unit" };
  function brCaption(seg, gr) {
    const n = new Date(), tg = n.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }), jm = n.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }).replace(".", ":");
    return `Berikut disampaikan Brispot Briguna ${seg === "rm" ? "Ritel" : "Mikro"} per ${BR_GR[gr]} posisi ${tg} Brispot (Update ${jm} WIB). Terima Kasih`;
  }
  const brFrame = (seg, gr, d, tgl) => `<div class="xp brx"><div class="bar"></div><h1>Rekap Leads Brispot Briguna ${seg === "rm" ? "Ritel" : "Mikro"} per ${BR_GR[gr]} · RO Medan</h1><p>Posisi tanggal: ${esc(fmtT(todayLocal()))} · Pukul: ${esc(jam())} WIB · satuan Rp juta · ${brRaw() ? "data mentah CSV" : "data modifikasi"}</p>${brHTML(seg, gr, d, tgl)}</div>`;
  async function brMakeJpg() {
    const B = bsState(), [seg, gr] = B.mode.split("-");
    if (!B.rows.length || !B.plan) throw new Error("Tabel belum siap.");
    await loadH2I();
    const host = $("#exportHost"), d = brCompute(seg, gr, B.tgl, B.plan);
    host.innerHTML = brFrame(seg, gr, d, B.tgl);
    const node = host.firstElementChild, w = node.scrollWidth, h = node.scrollHeight;
    const pr = Math.max(1, Math.min(3, Math.sqrt(26e6 / (w * h))));   // resolusi tinggi (HD)
    const cv = await window.htmlToImage.toCanvas(node, { pixelRatio: pr, backgroundColor: "#ffffff", width: w, height: h, skipFonts: true });
    host.innerHTML = "";
    const blob = await new Promise((res, rej) => cv.toBlob(b => (b ? res(b) : rej(new Error("Gagal membuat gambar."))), "image/jpeg", 0.95));
    return { blob, name: `brispot-rekap-${B.mode}-${B.tgl}.jpg` };
  }
  async function brJpg() { const { blob, name } = await brMakeJpg(); await dl(blob, name); toast("Gambar diunduh."); }
  async function brShare() {
    const cap = $("#brCap").value, { blob, name } = await brMakeJpg(), file = new File([blob], name, { type: "image/jpeg" });
    try { await navigator.clipboard.writeText(cap); } catch {}
    if (window.SHARE_MODE === "link") {
      await dl(blob, name); const a = $("#brWa"); a.href = "https://wa.me/?text=" + encodeURIComponent(cap); a.hidden = false;
      toast('Gambar diunduh & caption disalin. Klik "Buka WhatsApp" lalu lampirkan gambarnya.', 6000); return;
    }
    if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], text: cap }); toast("Caption juga sudah disalin — tempel bila tidak ikut terkirim.", 4500); }
    else { await dl(blob, name); window.open("https://wa.me/?text=" + encodeURIComponent(cap), "_blank", "noopener"); toast("Gambar diunduh & WhatsApp dibuka — lampirkan gambarnya di chat.", 5000); }
  }
  /* ---- jadikan rencana realisasi: debitur ber-TGL Realisasi masuk ke Rencana Realisasi RM/Mantri terkait ---- */
  const bsProd = p => (/pra/i.test(p) ? "Pra-Purna" : /purna/i.test(p) ? "Purna" : "Karya");
  async function bsPlanPrepare(ref) {
    const B = bsState(); bsApply();
    if (!B.rows.length) { toast("Unggah CSV Brispot dulu."); return; }
    await ensureInit();
    const L = B.rows.filter(r => { const f = B.fill[r.ref] || {}; return r.ref === ref && /^\d{4}-\d{2}-\d{2}$/.test(f.tgl || "") && f.jadi !== "N" && r.os > 0; });
    const finder = { rm: bsFinder(S.master.rm.filter(p => p.a !== false)), mt: bsFinder(S.master.mt.filter(p => p.a !== false)) };
    const groups = new Map(), unmapped = new Set(); let nUn = 0;
    L.forEach(r => {
      const seg = r.seg === "Ritel" ? "rm" : "mt", p = finder[seg](r.rm);
      if (!p) { unmapped.add(r.rm); nUn++; return; }
      const f = B.fill[r.ref], key = seg + "|" + p.id + "|" + f.tgl;
      if (!groups.has(key)) groups.set(key, { seg, p, tgl: f.tgl, items: [] });
      groups.get(key).items.push({ ref: r.ref, n: r.nama.slice(0, 80), ins: r.ins.slice(0, 120), prod: bsProd(r.prod), jn: r.jn === "Suplesi" ? "Suplesi" : "Baru", os: r.os, ket: ("Brispot " + r.ref + (f.ket ? " · " + f.ket : "")).slice(0, 200) });
    });
    const have = {};   // rencana yang sudah ada per segmen dan tanggal
    for (const g of groups.values()) {
      const k = g.seg + "|" + g.tgl;
      if (!have[k]) { const j = await api("list", { tanggal: g.tgl, segmen: g.seg }), m = {}; (j.rows || []).forEach(r => { if (r.j === "P") (m[r.pid] = m[r.pid] || []).push(r); }); have[k] = m; }
      const ex = (have[k][g.p.id] || []).slice().sort((a, b) => (+a.no || 0) - (+b.no || 0)), real = ex.filter(r => !r.nh && +r.os > 0);
      g.old = real.map(r => ({ n: r.n || "", ins: r.ins || "", prod: r.prod, jn: r.jn, os: +r.os, ket: r.ket || "" }));
      g.ku = ex.length && !ex.some(r => r.nh) ? (ex[0].ku || "") : "";
      g.nihil = ex.some(r => r.nh);
      g.add = g.items.filter(it => !real.some(r => String(r.ket || "").includes(it.ref)));
      g.dup = g.items.length - g.add.length;
    }
    const J = [...groups.values()].sort((a, b) => a.tgl.localeCompare(b.tgl) || a.p.n.localeCompare(b.p.n));
    B.job = J.filter(g => g.add.length);
    const nAdd = B.job.reduce((t, g) => t + g.add.length, 0), nDup = J.reduce((t, g) => t + g.dup, 0), osAdd = B.job.reduce((t, g) => t + g.add.reduce((s2, i) => s2 + i.os, 0), 0);
    const tg = [...new Set(B.job.map(g => fmtD(g.tgl)))].join(", ");
    const dlg = $("#dlg");
    $("#dlgBody").innerHTML = '<div class="bsplan" id="bsPlanBox"></div>';
    const box = $("#bsPlanBox");
    box.onclick = e => {
      if (e.target.id === "bsPlanNo") { B.job = null; dlg.close(); }
      else if (e.target.id === "bsPlanYes") busy(e.target, bsPlanRun);
    };
    box.innerHTML = !L.length ? `<p><b>Tidak ada baris yang bisa dijadikan rencana.</b> Isi TGL Realisasi pada debitur (dan jangan tandai Jadi Realisasi = N) dulu, dan pastikan OS lebih dari 0.</p><button class="pill" type="button" id="bsPlanNo">Tutup</button>`
      : `<p><b>${n0.format(nAdd)} debitur (Rp ${nf.format(osAdd)} jt)</b> akan ditambahkan ke Rencana Realisasi ${B.job.length} RM/Mantri${tg ? ` untuk tanggal ${esc(tg)}` : ""}.</p>
        <ul><li>Debitur: ${esc(L[0].nama)}. Mengikuti TGL Realisasi yang diisi.</li>
        <li>Rencana yang sudah ada tidak dihapus. ${n0.format(nDup)} debitur yang sudah pernah dimasukkan dilewati.</li>
        ${J.some(g => g.add.length && g.nihil) ? "<li>RM/Mantri yang tadinya mengisi Nihil di tanggal itu berubah menjadi punya rencana.</li>" : ""}
        ${nUn ? `<li>${n0.format(nUn)} debitur dilewati karena pemrakarsanya tidak ada di daftar aktif: ${esc([...unmapped].join(", "))}.</li>` : ""}</ul>
        ${nAdd ? '<button class="pill pri" type="button" id="bsPlanYes">Ya, jadikan rencana</button> ' : ""}<button class="pill" type="button" id="bsPlanNo">${nAdd ? "Batal" : "Tutup"}</button>`;
    if (!dlg.open) dlg.showModal();
  }
  async function bsPlanRun() {
    const B = bsState(), box = $("#bsPlanBox"), J = B.job || []; let ok = 0, fail = [];
    for (let i = 0; i < J.length; i++) {
      const g = J[i]; box.querySelector("p").textContent = `Menyimpan ${i + 1} dari ${J.length}…`;
      const rows = [...g.old, ...g.add.map(({ n, ins, prod, jn, os, ket }) => ({ n, ins, prod, jn, os, ket }))];
      try { await api("save", { tanggal: g.tgl, jenis: "P", segmen: g.seg, pid: g.p.id, nihil: false, keterangan: g.ku, oleh: "Brispot · " + S.admUser, rows }); ok += g.add.length; }
      catch (e) { fail.push(`${g.p.n} (${fmtD(g.tgl)}): ${e.message}`); }
    }
    S.rows = {}; S.db = {}; B.job = null;
    box.innerHTML = `<p><b>${n0.format(ok)} debitur masuk ke Rencana Realisasi.</b>${fail.length ? ` Gagal: ${esc(fail.join("; "))}` : ""}</p><button class="pill" type="button" id="bsPlanNo">Tutup</button>`;
    toast(fail.length ? "Sebagian gagal, lihat keterangan." : `${n0.format(ok)} debitur dijadikan rencana.`, 4000);
  }
  async function viewBrispot() {
    hero({ kicker: "Admin · " + S.admUser, h1: "Brispot", sub: "Nominatif Hot Leads dan Warm Leads dari CSV monitoring prakarsa." });
    document.title = "Brispot";
    const B = bsState();
    $("#content").innerHTML = `<div class="sec"><label class="fld">Unggah CSV Brispot<input type="file" id="bsFile" accept=".csv,text/csv"></label>
        <p class="note" id="bsInfo"></p><p class="bswarn" id="bsWarn" hidden></p>
        <div class="acts bsmode">${BS_MODES.map(([m, l]) => `<button type="button" class="pill ${B.mode === m ? "pri" : ""}" data-mode="${m}">${l}</button>`).join("")}</div>
        <div id="bsNomF"><div class="filters">${BS_MS.map(([k, l]) => `<div class="msw"><span>${l}</span><details class="ms" id="ms_${k}"><summary><b></b></summary><div class="mspop">
          ${k === "rem" || k === "seg" ? "" : '<input type="search" class="msq" placeholder="cari" aria-label="Cari pilihan">'}<button type="button" class="pill sm" data-clear="${k}">Kosongkan (semua)</button><div class="mslist"></div></div></details></div>`).join("")}
        <label>Cari<input type="search" id="bsQ" value="${esc(B.f.q)}" placeholder="debitur, nama, unit, REFNO"></label></div>
        <div class="acts"><button class="pill pri" type="button" id="bsXls">Unduh Excel</button></div></div></div>
      <div class="sec" id="bsNom2"><details class="bscols"><summary>Tampilkan / sembunyikan kolom</summary><div id="bsCols">${BS_COLS.filter(([c]) => c !== "nama").map(([c, l]) => `<label><input type="checkbox" value="${c}" ${B.hide.includes(c) ? "" : "checked"}>${l}</label>`).join("")}</div></details><div class="scroll" id="bsT"></div></div>
      <div class="sec" id="bsRek" hidden><div class="acts" id="brSrc"><button type="button" class="pill" data-src="mod">Pakai data modifikasi</button><button type="button" class="pill" data-src="raw">Pakai data mentah</button></div><div class="filters"><label>Tanggal rencana &amp; pencairan<input type="date" id="brTgl"></label></div>
        <div class="acts"><button class="pill pri" type="button" id="brShare"><svg viewBox="0 0 24 24"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7L4 20z"/></svg>Bagikan ke WhatsApp</button><button class="pill" type="button" id="brJpg">Unduh JPG</button><button class="pill" type="button" id="brCopy">Salin caption</button><a class="pill" id="brWa" hidden target="_blank" rel="noopener">Buka WhatsApp</a></div>
        <label class="fld">Caption <span>(bisa diedit sebelum dibagikan)</span><textarea id="brCap" rows="3"></textarea></label><p class="note" id="brNote"></p><div class="scroll" id="brT"></div></div>`;
    const set = (k, v) => { B.f[k] = v; B.lim = 200; bsDraw(); };
    BS_MS.forEach(([k]) => {
      const d = $("#ms_" + k);
      d.onchange = e => { if (e.target.type !== "checkbox") return; set(k, e.target.checked ? [...B.f[k], e.target.value] : B.f[k].filter(v => v !== e.target.value)); };
      d.oninput = e => { if (e.target.classList.contains("msq")) bsSearchMs(d); };
      d.querySelector("[data-clear]").onclick = () => set(k, []);
    });
    $("#bsXls").onclick = () => busy($("#bsXls"), bsExcel);
    $(".bsmode").onclick = e => { const b = e.target.closest("[data-mode]"); if (b) { B.mode = b.dataset.mode; bsShowMode(); } };
    $("#brTgl").onchange = e => { if (e.target.value && e.target.value >= "2020-01-01") { B.tgl = e.target.value; bsRekap(); } };
    $("#brJpg").onclick = () => busy($("#brJpg"), brJpg);
    const paintSrc = () => document.querySelectorAll("#brSrc [data-src]").forEach(b => { const on = (b.dataset.src === "raw") === brRaw(); b.classList.toggle("pri", on); b.setAttribute("aria-pressed", String(on)); });
    $("#brSrc").onclick = e => { const b = e.target.closest("[data-src]"); if (b) { ls.set("rr.brsrc", b.dataset.src === "raw" ? "raw" : null); paintSrc(); bsRekap(); } };
    paintSrc();
    $("#brShare").onclick = () => busy($("#brShare"), brShare);
    $("#brCap").oninput = () => (B.capEdited = true);
    $("#brCopy").onclick = async () => { try { await navigator.clipboard.writeText($("#brCap").value); toast("Caption disalin."); } catch { $("#brCap").select(); toast("Tekan lama lalu Salin."); } };
    $("#bsCols").onchange = () => { B.hide = [...document.querySelectorAll("#bsCols input")].filter(x => !x.checked).map(x => x.value); ls.set("rr.bshide", B.hide.join(",") || null); bsDraw(); };
    $("#bsQ").oninput = e => set("q", e.target.value);
    $("#bsFile").onchange = async e => {
      const f = e.target.files[0]; if (!f) return;
      try {
        const rows = bsRead(await f.text());
        if (B.at && !confirm(`Nominatif bersama saat ini: ${B.file} (diunggah ${B.at}${B.who ? " oleh " + B.who : ""}).\nGanti dengan ${f.name}? Isian (Jadi Realisasi, TGL, Keterangan, OS) per REFNO tetap tersimpan.`)) { e.target.value = ""; return; }
        await bsLoadFill(); B.rows = rows; B.file = f.name; B.lim = 200; msgbar(""); bsDraw();
        try {
          const j = await api("brispotCsvSave", { file: f.name, n: rows.length, data: bsPack(rows) });
          B.at = j.info.at; B.who = j.info.oleh; bsDraw();
          toast(`${n0.format(rows.length)} baris dibaca dan dibagikan ke admin lain.`, 4000);
        } catch (x) {
          if (/Aksi tidak dikenal/.test(x.message)) msgbar("Nominatif hanya tampil di browser ini. Pasang Code.gs terbaru di Apps Script agar bisa dibuka admin lain.");
          else msgbar("Gagal membagikan nominatif: " + x.message);
        }
      } catch (x) { msgbar(x.message); }
      e.target.value = "";
      bsShowMode();
    };
    $("#bsT").onclick = e => {
      const pl = e.target.closest("[data-plan]");
      if (pl) { busy(pl, async () => { await B.chain; await bsPlanPrepare(pl.dataset.plan); }); return; }
      const so = e.target.closest("[data-sort]");
      if (so) { const c = so.dataset.sort; B.dir = B.by === c ? -B.dir : c === "os" ? -1 : 1; B.by = c; bsDraw(); }
      else if (e.target.id === "bsMore") { B.lim += 200; bsDraw(); }
    };
    $("#bsT").onchange = e => {
      const k = e.target.dataset.k; if (!k) return;
      let v = e.target.value;
      if (k === "tgl" && v && v < "2020-01-01") return;   // tahun belum selesai diketik
      const tr = e.target.closest("tr"), ref = tr.dataset.ref;
      if (k === "os") {
        v = v.trim() === "" ? "" : Math.round(parseFloat(v) * 10) / 10;
        const row = B.rows.find(r => r.ref === ref);
        if (v !== "" && !(v >= 0)) { e.target.value = row.os; return; }
        B.fill[ref] = { jadi: "", tgl: "", ket: "", os: "", ...B.fill[ref], os: v };
        bsApply(); e.target.value = row.os; e.target.classList.toggle("edit", row.os !== row.os0); bsInfo(bsSorted());
      } else B.fill[ref] = { jadi: "", tgl: "", ket: "", os: "", ...B.fill[ref], [k]: v };
      B.lastEdit = Date.now();
      bsSave(ref, tr.querySelector(".bsst"));
    };
    bsDraw(); bsShowMode();
    const seq = S.seq;
    try {
      await ensureInit();
      try { await bsCsvLoad(); } catch (e) { if (!/Aksi tidak dikenal/.test(e.message)) throw e; }
      if (seq !== S.seq) return;
      if (B.rows.length) await bsLoadFill();
      if (seq !== S.seq) return;
      bsDraw(); bsShowMode();
    } catch (e) { if (seq !== S.seq) return; msgbar(e.message); }
    clearInterval(B.poll);   // admin lain bekerja bersamaan: ambil perubahan mereka tiap 20 detik
    B.poll = setInterval(async () => {
      if (!/^#brispot/.test(location.hash) || !isAdmin() || !$("#bsT")) { clearInterval(B.poll); return; }
      const a = document.activeElement;
      if (document.hidden || (a && $("#bsT").contains(a) && /INPUT|SELECT|TEXTAREA/.test(a.tagName)) || Date.now() - (B.lastEdit || 0) < 8000) return;
      try {
        const before = JSON.stringify(B.fill), changed = await bsCsvLoad();
        if (B.rows.length) await bsLoadFill();
        if (changed || before !== JSON.stringify(B.fill)) { bsDraw(); bsShowMode(); }
      } catch (e) {}
    }, 20000);
  }
  function bsInfo(L) {
    const B = bsState();
    const sum = t => { const x = L.filter(r => r.remarks === t); return `${t}: ${n0.format(x.length)} debitur, Rp ${new Intl.NumberFormat("id-ID", { maximumFractionDigits: 1 }).format(x.reduce((s, r) => s + r.os, 0))} jt`; };
    const lain = B.rows.filter(r => r.remarks === "-").length;
    $("#bsInfo").textContent = `${B.file}${B.at ? ` (diunggah ${B.at}${B.who ? " oleh " + B.who : ""})` : ""} · tampil ${n0.format(L.length)} dari ${n0.format(B.rows.length)} baris · ${sum("HOT LEADS")} · ${sum("WARM LEADS")}${lain ? ` · ${n0.format(lain)} baris status lain (ditolak dll.) tampil bila "Status lain" dipilih` : ""}`;
  }
  function bsDraw() {
    const B = bsState(), box = $("#bsT");
    if (!box) return;
    bsDrawMs();
    $("#bsWarn").hidden = !B.offline;
    $("#bsWarn").textContent = B.offline ? "Apps Script belum diperbarui: isian hanya tersimpan di browser ini, belum di Google Sheet." : "";
    if (!B.rows.length) { $("#bsInfo").textContent = "Belum ada nominatif. Unggah CSV Brispot; hasilnya tersimpan di server sehingga admin lain bisa membukanya tanpa unggah ulang."; box.innerHTML = '<p class="note">Unggah CSV untuk menampilkan nominatif.</p>'; return; }
    bsApply();
    const L = bsSorted();
    bsInfo(L);
    const show = L.slice(0, B.lim), cols = BS_COLS.filter(([c]) => !B.hide.includes(c));
    box.innerHTML = `<table class="ls bs"><thead><tr><th>No</th>${cols.map(([c, l]) => `<th class="${c === "nama" ? "pin" : ""}"><button type="button" data-sort="${c}">${l}${B.by === c ? (B.dir > 0 ? " ▲" : " ▼") : ""}</button></th>`).join("")}<th>Jadi Realisasi</th><th>TGL Realisasi</th><th>Keterangan</th><th>Rencana realisasi</th><th></th></tr></thead><tbody>${show.map((r, i) => {
      const v = B.fill[r.ref] || {};
      return `<tr data-ref="${esc(r.ref)}"><td class="n">${i + 1}</td>${cols.map(([c]) => c === "os" ? `<td class="n"><input type="number" class="osin ${r.os !== r.os0 ? "edit" : ""}" data-k="os" step="0.01" min="0" value="${r.os}" aria-label="OS (Rp juta)" title="OS asli CSV: ${nf.format(r.os0)} jt. Kosongkan untuk mengembalikan."></td>` : `<td class="${c === "nama" ? "pin" : ""}">${esc(r[c])}</td>`).join("")}
        <td><select data-k="jadi" aria-label="Jadi realisasi">${["", "Y", "N"].map(o => `<option value="${o}" ${(v.jadi || "") === o ? "selected" : ""}>${o || "-"}</option>`).join("")}</select></td>
        <td><input type="date" data-k="tgl" value="${esc(v.tgl || "")}" aria-label="Tanggal realisasi"></td>
        <td><input type="text" data-k="ket" value="${esc(v.ket || "")}" maxlength="200" aria-label="Keterangan"></td><td><button type="button" class="pill sm" data-plan="${esc(r.ref)}">Jadikan rencana</button></td><td><small class="bsst"></small></td></tr>`; }).join("") || `<tr><td colspan="${cols.length + 6}">Tidak ada data yang cocok.</td></tr>`}</tbody></table>
      ${L.length > show.length ? `<p><button class="pill" type="button" id="bsMore">Tampilkan ${n0.format(Math.min(200, L.length - show.length))} baris lagi</button></p>` : ""}`;
  }

  /* ---------------- admin: DB realisasi / rencana per segmen ---------------- */
  const DBM = [["rm", "R", "DB Realisasi Ritel"], ["rm", "P", "DB Rencana Realisasi Ritel"], ["mt", "R", "DB Realisasi Mikro"], ["mt", "P", "DB Rencana Realisasi Mikro"]];
  async function viewDb(seg, j) {
    const L = DBM.find(x => x[0] === seg && x[1] === j)[2], mt = seg === "mt";
    hero({ kicker: "Admin · " + SEGN[seg].t, h1: L, sub: "Seluruh isian per debitur, langsung dari Google Sheet.", tabs: DBM.map(([s, jj, l]) => `<a href="#db-${s}-${jj}" class="${s === seg && jj === j ? "on" : ""}">${l.replace("DB ", "")}</a>`).join("") });
    document.title = L;
    const t = todayLocal();
    S.dbF = S.dbF || { dari: t.slice(0, 8) + "01", sampai: t, kc: "", q: "" };
    const F = S.dbF; F.seg = seg; F.j = j; S.dbLim = 300;
    $("#content").innerHTML = `<div class="sec"><div class="filters">
        <label>Dari<input type="date" id="fD" value="${F.dari}"></label><label>Sampai<input type="date" id="fS" value="${F.sampai}"></label>
        <label>Kanca<select id="fK"><option value="">Semua kanca</option></select></label>
        <label>Cari<input type="search" id="fQ" value="${esc(F.q)}" placeholder="nama ${mt ? "mantri, unit" : "RM"}, debitur, instansi"></label></div>
        <div class="acts"><button class="pill pri" id="fGo" type="button">Tampilkan</button><button class="pill" id="fCsv" type="button">Unduh CSV (Excel)</button></div>
        <p class="note" id="dbInfo"></p></div>
      <div class="sec"><div class="scroll" id="dbT"><p class="note">Memuat…</p></div></div>`;
    $("#fGo").onclick = () => { F.dari = $("#fD").value; F.sampai = $("#fS").value; S.db = {}; loadDb(); };
    $("#fK").onchange = e => { F.kc = e.target.value; drawDb(); };
    let qt = 0; $("#fQ").oninput = e => { clearTimeout(qt); qt = setTimeout(() => { F.q = e.target.value; drawDb(); }, 250); };
    $("#fCsv").onclick = () => busy($("#fCsv"), csvDb);
    const seq = S.seq;
    try { await ensureInit(); } catch (e) { if (seq === S.seq) msgbar(e.message); return; }
    if (seq === S.seq) loadDb();
  }
  const dbKey = () => { const F = S.dbF; return [F.seg, F.j, F.dari, F.sampai].join("|"); };
  async function loadDb() {
    const F = S.dbF, k = dbKey();
    if (!F.dari || !F.sampai || F.dari > F.sampai) { msgbar("Rentang tanggal tidak valid."); return; }
    $("#dbT").innerHTML = '<p class="note">Memuat…</p>';
    const seq = S.seq;
    try { if (!S.db[k]) S.db[k] = (await api("dbList", { jenis: F.j, segmen: F.seg, dari: F.dari, sampai: F.sampai })).rows || []; if (seq !== S.seq) return; msgbar(""); }
    catch (e) { if (seq !== S.seq) return; msgbar(e.message); $("#dbT").innerHTML = ""; return; }
    if (k === dbKey()) drawDb();
  }
  function dbRows() {
    const F = S.dbF, R = S.db[dbKey()] || [], q = F.q.trim().toLowerCase();
    return R.filter(r => r.seg === F.seg && (!F.kc || r.k === F.kc) && (!q || [r.nm, r.n, r.ins, r.k, r.u, r.ket, r.ku].join(" ").toLowerCase().includes(q)))
      .sort((a, b) => (b.tgl > a.tgl ? 1 : b.tgl < a.tgl ? -1 : 0) || a.k.localeCompare(b.k) || String(a.u).localeCompare(String(b.u)) || a.nm.localeCompare(b.nm) || (a.no || 0) - (b.no || 0));
  }
  function drawDb() {
    const F = S.dbF, mt = F.seg === "mt", all = S.db[dbKey()] || [], kcs = [...new Set(all.map(r => r.k))].sort();
    $("#fK").innerHTML = `<option value="">Semua kanca</option>` + kcs.map(k => `<option ${k === F.kc ? "selected" : ""}>${esc(k)}</option>`).join("");
    const R = dbRows(), tot = R.reduce((t, r) => t + (+r.os || 0), 0), deb = R.filter(r => !r.nh).length, show = R.slice(0, S.dbLim);
    $("#dbInfo").textContent = `${n0.format(R.length)} baris · ${n0.format(deb)} debitur · OS nett Rp ${nf.format(tot)} juta · ${n0.format(new Set(R.map(r => r.tgl + r.pid)).size)} isian ${mt ? "Mantri" : "RM"}`;
    $("#dbT").innerHTML = R.length ? `<table class="ls"><thead><tr><th>Tanggal</th><th>Kanca</th>${mt ? "<th>Unit</th><th>Mantri</th>" : "<th>RM</th><th>JG</th>"}<th>Debitur</th><th>Instansi</th><th>Produk</th><th>B/S</th><th class="n">OS (jt)</th><th>Keterangan</th><th>Diinput</th><th></th></tr></thead><tbody>${show.map(r => `<tr>
      <td>${fmtS(r.tgl)}</td><td>${esc(r.k)}</td>${mt ? `<td>${esc(r.u)}</td><td>${esc(r.nm)}</td>` : `<td>${esc(r.nm)}</td><td>${esc(r.jg)}</td>`}
      <td>${r.nh ? `<span class="badge nh">${String(r.ku).startsWith(PROSES) ? "On proses" : "Nihil"}</span>` : esc(r.n || "–")}</td><td>${esc(r.ins || "")}</td><td>${esc(r.prod || "")}</td><td>${esc(r.jn || "")}</td><td class="n">${r.nh ? "" : fm(+r.os)}</td>
      <td>${esc([r.ket, r.ku].filter(Boolean).join(" · "))}</td><td><small class="note">${esc(String(r.at).slice(5, 16))}</small></td>
      <td><button class="pill sm" data-open="${esc(r.tgl + "|" + r.pid)}">Buka</button></td></tr>`).join("")}</tbody></table>
      ${R.length > show.length ? `<p><button class="pill" id="dbMore">Tampilkan ${n0.format(Math.min(300, R.length - show.length))} baris lagi</button></p>` : ""}` : '<p class="note">Tidak ada data pada rentang ini.</p>';
    const m = $("#dbMore"); if (m) m.onclick = () => { S.dbLim += 300; drawDb(); };
    $("#dbT").onclick = e => { const b = e.target.closest("[data-open]"); if (!b) return; const [tgl, pid] = b.dataset.open.split("|"), p = S.master[F.seg].find(x => x.id === pid);
      S.ovr[F.j] = S.tgl = tgl; if (p) { S.who = p.id; } location.hash = F.seg + "-" + (F.j === "R" ? "inR" : "inP"); };
  }
  async function csvDb() {
    const F = S.dbF, R = dbRows(), H = ["tanggal", "jenis", "segmen", "kanca", "unit", "nama", "jg", "nihil", "keterangan_umum", "no", "nama_debitur", "instansi", "produk", "baru_suplesi", "os_nett_juta", "keterangan_debitur", "diinput_oleh", "waktu_input"];
    const q = v => { const s = typeof v === "number" ? String(v).replace(".", ",") : String(v ?? ""); return /[";\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
    const lines = [H.join(";")].concat(R.map(r => [r.tgl, F.j === "R" ? "Realisasi" : "Rencana Realisasi", F.seg === "rm" ? "Ritel" : "Mikro", r.k, r.u, r.nm, r.jg, r.nh ? "Ya" : "Tidak", r.ku, r.no, r.n, r.ins, r.prod, r.jn, r.nh ? "" : +r.os, r.ket, r.by, r.at].map(q).join(";")));
    await dl(new Blob(["﻿" + lines.join("\n")], { type: "text/csv" }), `db-${F.j === "R" ? "realisasi" : "rencana-realisasi"}-${F.seg === "rm" ? "ritel" : "mikro"}-${F.dari}-sd-${F.sampai}.csv`);
    toast("CSV diunduh — bisa dibuka di Excel.");
  }

  /* ---------------- admin: absensi Zoom ---------------- */
  const AB_ST = ["Belum Hadir", "Hadir", "Izin"];
  const ukey = k => String(k || "").toUpperCase().replace(/\s+/g, " ").trim().replace(/^KC /, "");
  const UKER = Object.fromEntries(Object.entries({
    "Medan Putri Hijau": 53, "Sibolga": 85, "Tarutung": 99, "Pematang Siantar": 113, "Padang Sidempuan": 135, "Kabanjahe": 144, "Tanjung Balai": 154, "Gunung Sitoli": 176,
    "Sidikalang": 194, "RO Medan": 201, "Rantau Prapat": 228, "Binjai": 238, "Lubuk Pakam": 266, "Tebing Tinggi": 283, "Balige": 314, "Kisaran": 323, "Medan Iskandar Muda": 336,
    "Medan Sisingamangaraja": 367, "Medan Gatot Subroto": 404, "Medan Thamrin": 633, "Perdagangan": 636, "Panyabungan": 637, "Stabat": 638, "Sibuhuan": 1097, "Kota Pinang": 2062
  }).map(([k, v]) => [ukey(k), v]));
  const abState = () => S.ab || (S.ab = { tgl: todayLocal(), seg: { rm: true, mt: true }, by: "uker", dir: 1, q: "", st: "", data: {}, offline: false, edited: false, chain: Promise.resolve(), pend: 0 });
  const abLocal = () => { try { return JSON.parse(ls.get("rr.absen") || "{}"); } catch { return {}; } };
  async function abLoad() {
    const A = abState(), tgl = A.tgl;
    try {
      const j = await api("absenList", { tanggal: tgl }), m = {};
      (j.rows || []).forEach(r => (m[r.pid] = r.status));
      A.data[tgl] = m; A.offline = false;
    } catch (e) {
      if (!/Aksi tidak dikenal/.test(e.message)) throw e;
      A.offline = true; A.data[tgl] = abLocal()[tgl] || {};
    }
  }
  function abSave(pid, status) {
    const A = abState(), tgl = A.tgl;
    (A.data[tgl] = A.data[tgl] || {})[pid] = status;
    A.pend++;
    A.chain = A.chain.then(async () => {
      try {
        if (A.offline) { const l = abLocal(); (l[tgl] = l[tgl] || {})[pid] = status; ls.set("rr.absen", JSON.stringify(l)); }
        else await api("absenSave", { tanggal: tgl, pid, status });
      } catch (e) { toast("Gagal menyimpan absensi: " + e.message); }
      A.pend--;
    });
  }
  const abStatus = pid => { const A = abState(); return (A.data[A.tgl] || {})[pid] || "Belum Hadir"; };
  function abRows() {   // orang aktif pada segmen yang dicentang
    const A = abState();
    return ["rm", "mt"].filter(g => A.seg[g]).flatMap(g => people(g).map(p => ({ id: p.id, g, seg: SEGN[g].s, k: p.k, kode: UKER[ukey(p.k)] || 0, u: g === "mt" ? p.u || "" : "", n: p.n, st: abStatus(p.id) })));
  }
  const abUker = (a, b) => a.k.localeCompare(b.k) || a.u.localeCompare(b.u) || a.n.localeCompare(b.n);
  function abCaption() {
    const A = abState(), L = abRows().filter(r => r.st === "Belum Hadir").sort(abUker);
    const list = g => L.filter(r => r.g === g).map((r, i) => `${i + 1}. ${r.n} (${r.u ? r.u + ", " : ""}${r.k})`).join("\n");
    const parts = ["rm", "mt"].filter(g => A.seg[g]).map(g => `*${SEGN[g].t}* (${L.filter(r => r.g === g).length} orang)\n${list(g) || "- semua sudah hadir / izin"}`);
    return `Daftar RM/Mantri yang *Belum Hadir* dalam Zoom/Video Conference/Teams\n${fmtT(A.tgl)} (update ${jam()} WIB)\n\n${parts.join("\n\n")}\n\nMohon segera bergabung. Terima kasih.`;
  }
  function abDraw() {
    const A = abState(), box = $("#abT");
    if (!box) return;
    const all = abRows(), q = A.q.trim().toLowerCase();
    const L = all.filter(r => (!A.st || r.st === A.st) && (!q || [r.n, r.k, r.u, r.kode].join(" ").toLowerCase().includes(q)));
    const key = { uker: null, n: r => r.n, st: r => r.st, seg: r => r.seg }[A.by];
    L.sort((a, b) => (A.by === "kode" ? (a.kode || 9e9) - (b.kode || 9e9) : key ? key(a).localeCompare(key(b)) : abUker(a, b)) * A.dir || abUker(a, b));
    const th = (c, l) => `<th aria-sort="${A.by === c ? (A.dir > 0 ? "ascending" : "descending") : "none"}"><button type="button" data-sort="${c}">${l}<i>${A.by === c ? (A.dir > 0 ? " ▲" : " ▼") : " ↕"}</i></button></th>`;
    box.innerHTML = `<table class="st"><thead><tr><th>No</th>${th("seg", "Segmen")}${th("kode", "Kode Uker")}${th("uker", "Kanca / Unit")}${th("n", "Nama RM/Mantri")}${th("st", "Kehadiran")}</tr></thead><tbody>${L.map((r, i) => `<tr><td class="n">${i + 1}</td><td>${r.seg}</td><td class="n">${r.kode || "-"}</td><td>${esc(r.k)}${r.u ? "<br><small>" + esc(r.u) + "</small>" : ""}</td><td>${esc(r.n)}</td>
      <td><select class="abs s${AB_ST.indexOf(r.st)}" data-pid="${esc(r.id)}" aria-label="Kehadiran ${esc(r.n)}">${AB_ST.map(v => `<option ${v === r.st ? "selected" : ""}>${v}</option>`).join("")}</select></td></tr>`).join("") || '<tr><td colspan="6">Tidak ada data yang cocok.</td></tr>'}</tbody></table>`;
    const c = v => all.filter(r => r.st === v).length;
    $("#abInfo").textContent = `${all.length} orang · Hadir ${c("Hadir")} · Belum Hadir ${c("Belum Hadir")} · Izin ${c("Izin")}`;
    $("#abWarn").hidden = !A.offline;
    if (!A.edited) $("#abCap").value = abCaption();
  }
  async function viewAbsen() {
    hero({ kicker: "Admin · " + S.admUser, h1: "Absensi Zoom", sub: "Kehadiran RM dan Mantri pada Zoom/Video Conference/Teams." });
    document.title = "Absensi Zoom";
    $("#content").innerHTML = '<div class="sec"><p class="note">Memuat…</p></div>';
    const seq = S.seq, A = abState();
    try { await ensureInit(); await abLoad(); } catch (e) { if (seq === S.seq) { msgbar(e.message); $("#content").innerHTML = ""; } return; }
    if (seq !== S.seq) return;
    msgbar("");
    $("#content").innerHTML = `<div class="sec"><div class="filters"><label>Tanggal<input type="date" id="abTgl" value="${A.tgl}"></label>
        <label>Cari<input type="search" id="abQ" value="${esc(A.q)}" placeholder="nama, kanca, unit, kode uker"></label>
        <label>Kehadiran<select id="abS"><option value="">Semua</option>${AB_ST.map(v => `<option ${v === A.st ? "selected" : ""}>${v}</option>`).join("")}</select></label></div>
        <div class="abseg"><label><input type="checkbox" value="rm" ${A.seg.rm ? "checked" : ""}>Ritel (RM)</label><label><input type="checkbox" value="mt" ${A.seg.mt ? "checked" : ""}>Mikro (Mantri)</label></div>
        <p class="note" id="abInfo"></p><p class="bswarn" id="abWarn" hidden>Apps Script belum diperbarui: absensi hanya tersimpan di browser ini.</p></div>
      <div class="sec"><h2>Caption: Belum Hadir</h2><textarea id="abCap" rows="10" aria-label="Caption daftar belum hadir"></textarea>
        <div class="acts"><button class="pill pri" type="button" id="abWa">Bagikan ke WhatsApp</button><button class="pill" type="button" id="abCopy">Salin caption</button><button class="pill" type="button" id="abRe">Buat ulang caption</button></div></div>
      <div class="sec"><div class="scroll" id="abT"></div></div>`;
    $("#abTgl").onchange = async e => {
      const v = e.target.value; if (!v || v < "2020-01-01") return;
      A.tgl = v; A.edited = false;
      try { await abLoad(); abDraw(); } catch (x) { msgbar(x.message); }
    };
    $("#abQ").oninput = e => { A.q = e.target.value; abDraw(); };
    $("#abS").onchange = e => { A.st = e.target.value; abDraw(); };
    $(".abseg").onchange = e => {
      A.seg[e.target.value] = e.target.checked;
      if (!A.seg.rm && !A.seg.mt) { A.seg[e.target.value] = true; e.target.checked = true; toast("Pilih minimal satu: Ritel atau Mikro."); return; }
      A.edited = false; abDraw();
    };
    $("#abT").onclick = e => { const b = e.target.closest("[data-sort]"); if (!b) return; const c = b.dataset.sort; A.dir = A.by === c ? -A.dir : 1; A.by = c; abDraw(); };
    $("#abT").onchange = e => { const pid = e.target.dataset.pid; if (!pid) return; abSave(pid, e.target.value); abDraw(); };
    $("#abCap").oninput = () => (A.edited = true);
    $("#abRe").onclick = () => { A.edited = false; abDraw(); toast("Caption dibuat ulang."); };
    $("#abCopy").onclick = async () => { try { await navigator.clipboard.writeText($("#abCap").value); toast("Caption disalin."); } catch { $("#abCap").select(); toast("Tekan lama lalu Salin."); } };
    $("#abWa").onclick = () => { const t = $("#abCap").value; try { navigator.clipboard.writeText(t).catch(() => {}); } catch {} window.open("https://wa.me/?text=" + encodeURIComponent(t), "_blank", "noopener"); };
    abDraw();
    clearInterval(A.poll);   // admin lain mengisi bersamaan: ambil perubahan mereka tiap 20 detik
    A.poll = setInterval(async () => {
      if (S.route !== "absen" || !isAdmin() || !$("#abT")) { clearInterval(A.poll); return; }
      if (document.hidden || A.pend || A.offline || (document.activeElement && document.activeElement.classList.contains("abs"))) return;
      try { const before = JSON.stringify(A.data[A.tgl]); await abLoad(); if (S.route === "absen" && before !== JSON.stringify(A.data[A.tgl])) abDraw(); } catch {}
    }, 20000);
  }

  /* ---------------- admin: kelola RM / Mantri ---------------- */
  async function viewKelola() {
    hero({ kicker: "Admin", h1: "Kelola RM/Mantri", sub: "Tambah, mutasi cabang/unit, ubah JG, atau nonaktifkan." });
    document.title = "Kelola RM/Mantri";
    $("#content").innerHTML = '<div class="sec"><p class="note">Memuat…</p></div>';
    const seq = S.seq;
    try { await ensureInit(); } catch (e) { if (seq === S.seq) msgbar(e.message); return; }
    if (seq !== S.seq) return;
    const mt = S.kseg === "mt", o = SEGN[S.kseg].o;
    $("#content").innerHTML = `<div class="sec"><div class="sech"><div class="segsw"><button type="button" data-ks="rm" aria-pressed="${!mt}">RM Ritel</button><button type="button" data-ks="mt" aria-pressed="${mt}">Mantri Mikro</button></div>
        <button class="pill pri" id="kAdd" type="button">+ Tambah ${o}</button></div>
        <div class="filters"><label>Cari<input type="search" id="kQ" placeholder="nama, kanca${mt ? ", unit" : ""}"></label><label>Status<select id="kS"><option value="1">Aktif</option><option value="0">Nonaktif</option><option value="">Semua</option></select></label></div>
        <p class="note">Mutasi: ubah kanca${mt ? "/unit" : ""} lewat tombol Ubah — isian lama tetap tercatat dengan kanca saat itu. Orang yang keluar cukup dinonaktifkan; datanya tetap tersimpan.</p>
        <div class="scroll" id="kT"></div></div>`;
    $$("[data-ks]").forEach(b => (b.onclick = () => { S.kseg = b.dataset.ks; viewKelola(); }));
    $("#kAdd").onclick = () => editPerson(null);
    $("#kQ").oninput = drawKelola; $("#kS").onchange = drawKelola; drawKelola();
  }
  function drawKelola() {
    const mt = S.kseg === "mt", q = ($("#kQ").value || "").toLowerCase(), st = $("#kS").value;
    const L = S.master[S.kseg].filter(p => (st === "" || (st === "1") === (p.a !== false)) && (!q || [p.n, p.k, p.u].join(" ").toLowerCase().includes(q))).sort((a, b) => a.k.localeCompare(b.k) || (a.u || "").localeCompare(b.u || "") || a.n.localeCompare(b.n));
    $("#kT").innerHTML = `<p class="note">${L.length} ${SEGN[S.kseg].o}</p><table class="ls"><thead><tr><th>Nama</th><th>Kanca</th>${mt ? "<th>Unit</th>" : "<th>JG</th>"}<th>Status</th><th></th></tr></thead><tbody>${L.map(p => `<tr class="${p.a === false ? "off" : ""}"><td><b>${esc(p.n)}</b></td><td>${esc(p.k)}</td><td>${esc(mt ? p.u : p.j)}</td>
      <td>${p.a === false ? '<span class="badge">Nonaktif</span>' : '<span class="badge ok">Aktif</span>'}</td><td><button class="pill sm" data-ed="${esc(p.id)}">${ICO.edit}Ubah</button></td></tr>`).join("")}</tbody></table>`;
    $("#kT").onclick = e => { const b = e.target.closest("[data-ed]"); if (b) editPerson(S.master[S.kseg].find(p => p.id === b.dataset.ed)); };
  }
  function editPerson(p) {
    const mt = S.kseg === "mt", o = SEGN[S.kseg].o, all = [...S.master.rm, ...S.master.mt], kcs = [...new Set(all.map(x => x.k))].sort(), units = [...new Set(S.master.mt.map(x => x.u))].sort();
    const d = $("#dlg");
    $("#dlgBody").innerHTML = `<form id="pF"><h2>${p ? "Ubah " + o : "Tambah " + o}</h2>
      <label class="fld">Nama<input id="pN" value="${esc(p ? p.n : "")}" maxlength="80" required></label>
      <label class="fld">Kantor cabang<input id="pK" list="kcL" value="${esc(p ? p.k : "")}" maxlength="80" required placeholder="mis. KC Binjai"></label><datalist id="kcL">${kcs.map(k => `<option value="${esc(k)}">`).join("")}</datalist>
      ${mt ? `<label class="fld">Unit<input id="pU" list="unL" value="${esc(p ? p.u : "")}" maxlength="80" required placeholder="mis. Unit Pujimulio"></label><datalist id="unL">${units.map(k => `<option value="${esc(k)}">`).join("")}</datalist>`
        : `<label class="fld">JG<select id="pJ">${JG.map(j => `<option ${p && String(p.j) === j ? "selected" : ""}>${j}</option>`).join("")}</select></label>`}
      ${p ? `<label class="nihil"><input type="checkbox" id="pA" ${p.a === false ? "" : "checked"}><span>Aktif <small>— hilangkan centang bila ${o} keluar / tidak lagi mengisi</small></span></label>` : ""}
      <p class="err" id="pErr"></p><div class="dlgacts"><button class="pill" type="button" id="pX">Batal</button><button class="pill pri" type="submit">Simpan</button></div></form>`;
    d.showModal();
    $("#pX").onclick = () => d.close();
    $("#pF").onsubmit = async e => {
      e.preventDefault(); const b = e.target.querySelector("[type=submit]"), err = $("#pErr");
      const item = { id: p ? p.id : "", n: $("#pN").value.trim(), k: $("#pK").value.trim(), u: mt ? $("#pU").value.trim() : "", j: mt ? "" : $("#pJ").value, a: p ? $("#pA").checked : true };
      if (!item.n || !item.k || (mt && !item.u)) { err.textContent = "Nama, kanca" + (mt ? " dan unit" : "") + " wajib diisi."; return; }
      b.disabled = true; b.textContent = "Menyimpan…";
      try { const j = await api("masterSave", { segmen: S.kseg, item }); S.master = j.master; S.rows = {}; d.close(); toast(o + " " + item.n + " tersimpan."); drawKelola(); }
      catch (x) { err.textContent = x.message; b.disabled = false; b.textContent = "Simpan"; }
    };
  }

  /* ---------------- admin: pengaturan ---------------- */
  async function viewAtur() {
    hero({ kicker: "Admin", h1: "Pengaturan", sub: "Tanggal input, guidance, kanca dengan CBM, template caption, kode akses, password." });
    document.title = "Pengaturan";
    $("#content").innerHTML = '<div class="sec"><p class="note">Memuat…</p></div>';
    const seq = S.seq;
    try { await ensureInit(true); } catch (e) { if (seq === S.seq) msgbar(e.message); return; }
    if (seq !== S.seq) return;
    const s = S.set || {}, gdef = s.guidance_default || { rm: 315, mt: 200 }, cb = new Set(s.cbm || []), kcs = [...new Set(people("rm").map(p => p.k))].sort(), cap = s.caption || {};
    const CL = { real_rm: "Rekap Realisasi · RM Ritel", renc_rm: "Rekap Rencana · RM Ritel", real_mt: "Rekap Realisasi · Mantri Mikro", renc_mt: "Rekap Rencana · Mantri Mikro" };
    S.gp = { ...(s.guidance_person || {}) };
    const ti = s.tgl_input || {};
    $("#content").innerHTML = `
      <div class="sec"><h2>Tanggal input</h2><p class="note">Tanggal yang tampil untuk semua pengguna (bisa juga diganti dari kolom tanggal di atas halaman). Kosongkan agar otomatis mengikuti hari ini.</p>
        <div class="grid2"><label class="fld">Tanggal realisasi<input type="date" id="tR" value="${esc(ti.R || "")}"></label><label class="fld">Tanggal rencana realisasi<input type="date" id="tP" value="${esc(ti.P || "")}"></label></div>
        <button class="pill pri" id="tSave" type="button">Simpan tanggal</button> <span class="note" id="tMsg"></span></div>
      <div class="sec"><h2>Guidance (Rp juta)</h2><p class="note">Guidance bawaan berlaku untuk semua orang; isi per orang bila berbeda (kosong = pakai bawaan).</p>
        <div class="grid2"><label class="fld">Bawaan RM Ritel<input type="number" id="gRm" min="0" step="1" inputmode="decimal" value="${gdef.rm}"></label><label class="fld">Bawaan Mantri Mikro<input type="number" id="gMt" min="0" step="1" inputmode="decimal" value="${gdef.mt}"></label></div>
        <div class="segsw"><button type="button" data-gs="rm">RM Ritel</button><button type="button" data-gs="mt">Mantri Mikro</button></div>
        <input type="search" id="gQ" placeholder="Cari nama / kanca" style="margin-bottom:8px">
        <div class="glist scroll" id="gList"></div><button class="pill pri" id="gSave" type="button">Simpan guidance</button> <span class="note" id="gMsg"></span></div>
      <div class="sec"><h2>Kanca dengan CBM</h2><p class="note">Di rekap RM, kanca yang dicentang tampil di atas garis pemisah (CBM), sisanya di bawah (Non CBM).</p>
        <div class="cbm">${kcs.map(k => `<label><input type="checkbox" value="${esc(k)}" ${cb.has(k) ? "checked" : ""}>${esc(k)}</label>`).join("")}</div>
        <button class="pill pri" id="cSave" type="button">Simpan daftar CBM</button> <span class="note" id="cMsg"></span></div>
      <div class="sec"><h2>Template caption</h2><p class="note">Kata kunci: <code>{tanggal}</code> <code>{jam}</code> <code>{deb}</code> <code>{os}</code> <code>{rencana_deb}</code> <code>{rencana_os}</code> <code>{capai}</code> <code>{gap_os}</code> <code>{guidance}</code> <code>{gap_guidance}</code> <code>{jumlah}</code> <code>{sudah}</code> <code>{belum}</code> <code>{nihil}</code> <code>{belum_daftar}</code> <code>{top3}</code></p>
        <div class="caps">${Object.keys(CL).map(k => `<label class="fld">${CL[k]}<textarea data-cap="${k}" rows="6">${esc(cap[k] || defCap(k))}</textarea></label>`).join("")}</div>
        <button class="pill pri" id="capSave" type="button">Simpan template</button> <button class="pill" id="capDef" type="button">Kembalikan bawaan</button> <span class="note" id="capMsg"></span></div>
      <div class="sec grid2"><div><h2>Kode akses tim</h2><p class="note">Bila diisi, RM/Mantri memasukkan kode ini sekali per perangkat. Kosongkan untuk menonaktifkan. Saat ini: <b>${s.kode_aktif ? "aktif" : "tidak aktif"}</b>.</p>
          <label class="fld">Kode baru<input id="kode" autocomplete="off" placeholder="mis. ritelmdn2026"></label><button class="pill pri" id="kSave" type="button">Simpan kode</button> <span class="note" id="kMsg"></span></div>
        <div><h2>Ganti password admin</h2><label class="fld">Password lama<input id="pwL" type="password" autocomplete="current-password"></label><label class="fld">Password baru (min. 8 karakter)<input id="pwB" type="password" autocomplete="new-password"></label>
          <button class="pill pri" id="pwSave" type="button">Ganti password</button> <span class="note" id="pwMsg"></span></div></div>`;
    drawG();
    $("#tSave").onclick = async () => {
      const v = { R: $("#tR").value, P: $("#tP").value }, m = $("#tMsg");
      await admSave("tgl_input", v, m);
      const got = (S.set && S.set.tgl_input) || {};
      if (m.textContent.startsWith("Tersimpan") && ((got.R || "") !== v.R || (got.P || "") !== v.P)) m.textContent = "Server belum menyimpan tanggal ini — Apps Script perlu diperbarui.";
      else S.ovr = {};
    };
    $("#gList").addEventListener("input", e => { const k = e.target.dataset.gp; if (!k) return; const v = e.target.value; if (v === "") delete S.gp[k]; else S.gp[k] = +v; });
    $("#gQ").oninput = drawG; $$("[data-gs]").forEach(b => (b.onclick = () => { S.gseg = b.dataset.gs; drawG(); }));
    $("#gSave").onclick = async () => { await admSave("guidance_default", { rm: +$("#gRm").value || 0, mt: +$("#gMt").value || 0 }, $("#gMsg")); await admSave("guidance_person", S.gp, $("#gMsg")); };
    $("#cSave").onclick = () => admSave("cbm", $$(".cbm input:checked").map(x => x.value), $("#cMsg"));
    $("#capSave").onclick = () => { const o = {}; $$("[data-cap]").forEach(t => (o[t.dataset.cap] = t.value)); admSave("caption", o, $("#capMsg")); };
    $("#capDef").onclick = () => $$("[data-cap]").forEach(t => (t.value = defCap(t.dataset.cap)));
    $("#kSave").onclick = async () => { const v = $("#kode").value.trim(); await admSave("kode_akses", v, $("#kMsg"), v ? "Kode akses aktif — bagikan ke RM/Mantri." : "Kode akses dinonaktifkan."); if (v) ls.set("rr.kode", v); $("#kode").value = ""; };
    $("#pwSave").onclick = async () => { const m = $("#pwMsg"); m.textContent = "Menyimpan…"; try { await api("adminPwd", { lama: $("#pwL").value, baru: $("#pwB").value }); m.textContent = "Password diganti ✓"; $("#pwL").value = $("#pwB").value = ""; } catch (e) { m.textContent = e.message; } };
  }
  const defCap = k => fillCap(DEF_CAP[k.startsWith("real") ? "real" : "renc"], { segmen: k.endsWith("rm") ? "Ritel" : "Mikro", orang: k.endsWith("rm") ? "RM" : "Mantri" });
  function drawG() {
    const q = $("#gQ").value.trim().toLowerCase(), P = people(S.gseg).filter(p => !q || (p.n + " " + p.k + " " + (p.u || "")).toLowerCase().includes(q));
    $$("[data-gs]").forEach(b => b.setAttribute("aria-pressed", b.dataset.gs === S.gseg));
    $("#gList").innerHTML = `<table class="ls">${P.map(p => `<tr><td>${esc(p.n)}<br><small class="note">${esc(p.k)}${p.u ? " · " + esc(p.u) : ""}</small></td><td class="n"><input type="number" min="0" step="1" inputmode="decimal" data-gp="${esc(p.id)}" value="${S.gp[p.id] ?? ""}" placeholder="bawaan"></td></tr>`).join("")}</table>`;
  }
  async function admSave(key, value, el, ok = "Tersimpan ✓") { el.textContent = "Menyimpan…"; try { const j = await api("adminSet", { key, value }); S.set = j.set; el.textContent = ok; } catch (e) { el.textContent = e.message; } }

  window.addEventListener("beforeunload", e => { if (S.dirty || AS.busy) { flush(); e.preventDefault(); e.returnValue = ""; } });
  route();
})();
