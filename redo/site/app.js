/* A single-page course reader. No framework, no build step for the script. State lives in localStorage under one key;
   every read and write is guarded. The form of a lesson page and of the video pages is the form of the site
   "AI Engineer from zero" (its look is in site/form.css). */
(function () {
  "use strict";
  const C = JSON.parse(document.getElementById("course").textContent);
  const L = C.lessons;
  const T = Object.fromEntries(C.tracks.map((t, i) => [t.id, Object.assign(t, { idx: i + 1 })]));
  // parts group related tracks (course.json "sections"); without them the tracks are one flat list
  const PARTS = (C.sections || []).map((p, i) => Object.assign(p, { idx: i + 1 }));
  const partOf = {};
  PARTS.forEach((p) => p.tracks.forEach((id) => { partOf[id] = p; }));
  const trackTag = (t) => (partOf[t.id] ? `Part ${partOf[t.id].idx} · ` : "") + `Track ${pad(t.idx)}`;
  const ORDER = C.order;
  // the films (one for each lesson, in course order), the films to watch first (course.json "core"; without it, all), and the old short videos
  const FILMS = C.films || [], CORE = (C.core || []).length ? FILMS.filter((v) => C.core.includes(v.lid)) : FILMS, MANIM = C.videos || [];
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = (n) => String(n).padStart(2, "0");

  /* ---------------- storage ---------------- */
  const KEY = JSON.parse(document.getElementById("course").textContent).key;
  const blank = () => ({ v: 1, theme: null, code: "both", done: {}, undone: {}, paceAt: "", quiz: {}, tquiz: {}, explain: {}, days: {}, pace: 5, open: {}, timer: null, seenSetup: false, vseen: {}, vstyle: "iso", folds: {} });
  let S = blank();
  try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) { /* private window or blocked storage */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage unavailable */ } };
  // The first visit after the redesign: take the finished lessons, the study days and the notes from the old site, one time.
  // The quiz scores stay behind, because the questions are new. The old record is not changed.
  (() => {
    const c = JSON.parse(document.getElementById("course").textContent), get = (k) => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } };
    let first = false; try { first = localStorage.getItem(KEY) === null; } catch (e) { return; }
    const old = first && c.oldKey ? get(c.oldKey) : null; if (!old) return;
    const id = (k) => ((old.scheme || 0) < 3 && (c.oldIds || {})[k]) || k;
    for (const [k, v] of Object.entries(old.log || {})) if (v && v.done) S.done[id(k)] = v.at || v.u || new Date().toISOString();
    for (const [d, n] of Object.entries(old.days || {})) S.days[d] = { l: +n || 0, r: 0 };
    for (let n = 1; n <= 99; n++) { const k = "d" + String(n).padStart(2, "0"), t = get("dfz-explain-" + k); if (typeof t === "string" && t) S.explain[k] = t; }
    save();
  })();

  /* ---------------- moving progress between devices ----------------
     Progress lives in this browser. The Plan page copies it out as text and imports it on another
     device; importing merges, so nothing done on either device is lost. */
  const SYNC = ["done", "undone", "quiz", "tquiz", "days", "explain", "pace", "paceAt"];
  const syncDoc = () => Object.fromEntries(SYNC.map((k) => [k, S[k]]));
  const later = (a, b) => (!a ? b : !b ? a : a > b ? a : b);
  function mergeInto(x) {
    if (!x || typeof x !== "object") return;
    const done = {}, undone = {};
    const ids = new Set([...Object.keys(S.done), ...Object.keys(S.undone || {}), ...Object.keys(x.done || {}), ...Object.keys(x.undone || {})]);
    for (const id of ids) {
      const d = later(S.done[id], (x.done || {})[id]), u = later((S.undone || {})[id], (x.undone || {})[id]);
      if (d && (!u || d > u)) done[id] = d;
      if (u) undone[id] = u;
    }
    S.done = done; S.undone = undone;
    for (const k of ["quiz", "tquiz"]) for (const [id, v] of Object.entries(x[k] || {})) S[k][id] = Math.max(S[k][id] || 0, +v || 0);
    for (const [d, e] of Object.entries(x.days || {})) { const cur = S.days[d] || { l: 0, r: 0 }; S.days[d] = { l: Math.max(cur.l || 0, e.l || 0), r: Math.max(cur.r || 0, e.r || 0) }; }
    for (const [id, t] of Object.entries(x.explain || {})) if (t && !S.explain[id]) S.explain[id] = t;
    if (x.pace && (x.paceAt || "") > (S.paceAt || "")) { S.pace = x.pace; S.paceAt = x.paceAt; }
  }

  /* ---------------- dates ---------------- */
  const DAY = 864e5;
  const dayNum = (d = new Date()) => Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / DAY);
  const today = () => dayNum();
  const ymdOf = (n) => new Date(n * DAY).toISOString().slice(0, 10);
  function logDay(kind, k = 1) {
    const d = ymdOf(today());
    const e = S.days[d] || { l: 0, r: 0 };
    e[kind] = (e[kind] || 0) + k;
    S.days[d] = e;
  }

  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

  /* ---------------- progress helpers ---------------- */
  const isDone = (id) => !!S.done[id];
  const nextUp = () => ORDER.find((id) => !S.done[id]) || null;
  const doneCount = () => ORDER.filter((id) => S.done[id]).length;
  const trackDone = (t) => t.lessons.filter((id) => S.done[id]).length;
  function setDone(id, on) {
    if (on && !S.done[id]) { S.done[id] = new Date().toISOString(); logDay("l"); save(); toast("Marked as done."); }
    else if (!on && S.done[id]) { delete S.done[id]; S.undone[id] = new Date().toISOString(); save(); toast("Marked as not done."); }
    if (L[route()]) { doneUI(id); sidebar(route()); } else render();
  }
  // the plan is counted in course weeks and days, never calendar dates: lesson k sits at
  // week floor(k / pace) + 1, day k % pace + 1, where pace is the study days per week
  const pace = () => S.pace || 5;
  const wd = (id) => { const k = ORDER.indexOf(id); return { w: Math.floor(k / pace()) + 1, d: (k % pace()) + 1 }; };
  const wdLabel = (id) => { const x = wd(id); if (!C.weeks) return `Lesson ${ORDER.indexOf(id) + 1} of ${ORDER.length}`; return `Week ${x.w} · Day ${x.d}`; };
  const wdShort = (id) => { const x = wd(id); if (!C.weeks) return `Lesson ${ORDER.indexOf(id) + 1}`; return `W${x.w} · D${x.d}`; };
  const totalWeeks = () => Math.ceil(ORDER.length / pace());
  function studiedLast7() {
    let n = 0; for (let d = today() - 6; d <= today(); d++) { const e = S.days[ymdOf(d)]; if (e && (e.l || e.r)) n++; }
    return n;
  }
  const cellState = (id) => (S.done[id] ? "done" : id === nextUp() ? "here" : "");

  /* ---------------- tiny UI helpers ---------------- */
  let toastTimer;
  function toast(msg) {
    let el = $(".toast"); if (!el) { el = document.createElement("div"); el.className = "toast"; el.setAttribute("role", "status"); document.body.appendChild(el); }
    el.textContent = msg; el.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => (el.hidden = true), 3200);
  }
  async function copyText(text, btn) {
    try { await navigator.clipboard.writeText(text); if (btn) { btn.classList.add("is-done"); setTimeout(() => btn.classList.remove("is-done"), 1400); } }
    catch (e) { toast("Copy is blocked here. Select the text and copy it by hand."); }
  }
  // the copy button is an icon: two sheets, and a check mark for a moment after a click
  const copyIcon = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g class="a"><rect x="5.5" y="5.5" width="8" height="8" rx="1.8"/><path d="M3.5 10.5 H3.3 A0.8 0.8 0 0 1 2.5 9.7 V3.3 A0.8 0.8 0 0 1 3.3 2.5 H9.7 A0.8 0.8 0 0 1 10.5 3.3 V3.5"/></g><path class="b" d="M3.5 8.5 L6.5 11.5 L12.5 4.5"/></svg>';
  const line = (d, w = 2.1, n = 16) => `<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const icon = {
    left: line('<path d="M15 6l-6 6 6 6"/>', 2.4), right: line('<path d="M9 6l6 6-6 6"/>', 2.4), down: line('<path d="M12 5v14M6 13l6 6 6-6"/>', 2.2), tick: line('<path d="M20 6 9 17l-5-5"/>', 3.6),
    chev: line('<path d="M6 9l6 6 6-6"/>', 2.4), openall: line('<path d="M7 15l5 5 5-5M7 9l5-5 5 5"/>', 2.4, 14), shutall: line('<path d="M7 20l5-5 5 5M7 4l5 5 5-5"/>', 2.4, 14), tfold: line('<path d="M13 6l6 6-6 6M5 6l6 6-6 6"/>', 2.4, 14),
    go: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7.500 5.300v13.400a.9.9 0 0 0 1.370.770l10.900-6.700a.9.9 0 0 0 0-1.540L8.870 4.530A.9.9 0 0 0 7.500 5.300z"/></svg>',
    vlist: '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 4.5 H12.5 M2.5 8.5 H12.5 M2.5 12.5 H7.5"/><path d="M11 10.8 V16 L15.4 13.4 Z" fill="currentColor"/></svg>',
    grid: '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 2h5v5H2zM9 2h5v5H9zM2 9h5v5H2zM9 9h5v5H9z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
    // the heads of the blocks of a lesson
    kpen: line('<path d="M12 20h9"/><path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"/>'),
    ktarget: line('<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>'), kask: line('<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>'),
    ktalk: line('<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/><path d="M8 12h.01M12 12h.01M16 12h.01"/>'), kwarn: line('<path d="m21.73 18-8-14a2 2 0 0 0-3.480 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.730-3"/><path d="M12 9v4M12 17h.01"/>'),
    kwork: line('<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect x="2" y="6" width="20" height="14" rx="2"/>'), kcmp: line('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M12 4v16M3 9.500h18"/>'),
    kmind: line('<path d="M9 18h6M10 22h4"/><path d="M15.1 14c.2-1 .7-1.700 1.400-2.500A4.700 4.700 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .2 2.200 1.500 3.500.7.7 1.200 1.500 1.400 2.500"/>'), klist: line('<path d="m3 17 2 2 4-4M3 7l2 2 4-4M13 6h8M13 12h8M13 18h8"/>'),
    kbook: line('<path d="M4 19.500v-15A2.500 2.500 0 0 1 6.500 2H20v20H6.500a2.500 2.500 0 0 1 0-5H20"/>'), kterm: line('<path d="m4 17 6-6-6-6M12 19h8"/>'), klink: line('<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>'),
    kpin: line('<path d="M12 22s7-6.200 7-12a7 7 0 0 0-14 0c0 5.800 7 12 7 12z"/><circle cx="12" cy="10" r="2.500"/>'),
    lplay: '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>',
    lpause: '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5.5v13M15 5.5v13" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/></svg>',
    road: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M8 1.5v13"/><rect x="5.6" y="3" width="4.8" height="3" rx="1" fill="currentColor" stroke="none"/><rect x="5.6" y="10" width="4.8" height="3" rx="1" fill="currentColor" stroke="none"/><path d="M1.5 4.5h2.6M11.9 4.5h2.6M1.5 11.5h2.6M11.9 11.5h2.6"/></svg>',
    map: '<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3.5 2.5 5.3v11.2L7 14.7l6 1.8 4.5-1.8V3.5L13 5.3z"/><path d="M7 3.5v11.2M13 5.3v11.2"/></svg>',
    films: '<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="4" width="15" height="12" rx="2.5"/><path d="M8.6 7.4v5.2l4.2-2.6z" fill="currentColor" stroke="none"/></svg>',
    cube: '<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2.6 16.8 6.4v7.2L10 17.4 3.2 13.6V6.4z"/><path d="M3.2 6.4 10 10.2l6.8-3.8M10 10.2v7.2"/></svg>',
    sheet: '<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3.5" width="14" height="13" rx="2"/><path d="M3 8h14M9 8v8.5"/></svg>',
    book: '<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4.2c0-.9.7-1.7 1.7-1.7H16v12H5.7c-.9 0-1.7.8-1.7 1.7z"/><path d="M4 16.2c0 .9.7 1.3 1.7 1.3H16"/><path d="M8 6.5h4.5"/></svg>',
    term: '<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="3.5" width="15" height="13" rx="2.2"/><path d="m6 8 2.6 2.2L6 12.4M10.6 12.6H14"/></svg>',
    info: '<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10" cy="10" r="7.5"/><path d="M10 9v4.8"/><circle cx="10" cy="6.4" r=".6" fill="currentColor"/></svg>',
    chart: '<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 16.5h13"/><path d="M6 13.5V9.5M10 13.5V5.5M14 13.5v-6"/></svg>',
    look: '<svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M3 6h7M14.5 6H17M3 14h2.5M10 14h7"/><circle cx="12.3" cy="6" r="2.2"/><circle cx="7.7" cy="14" r="2.2"/></svg>',
    close: '<svg width="15" height="15" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    pause: '<svg width="15" height="15" viewBox="0 0 20 20" aria-hidden="true"><path d="M7 4.5v11M13 4.5v11" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    play: '<svg width="15" height="15" viewBox="0 0 20 20" aria-hidden="true"><path d="M6.5 4.2v11.6L16 10z" fill="currentColor"/></svg>',
    toc: '<svg width="16" height="16" viewBox="0 0 20 20" aria-hidden="true"><path d="M3.5 5h13M3.5 10h13M3.5 15h8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    collapse: '<svg width="16" height="16" viewBox="0 0 20 20" aria-hidden="true"><path d="M8 5l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    search: '<svg width="17" height="17" viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12.6 12.6 17 17" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    video: '<svg width="14" height="14" viewBox="0 0 20 20" aria-hidden="true"><rect x="1.5" y="4.5" width="12" height="11" rx="2.2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M13.5 8.6 18.5 6v8l-5-2.6z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
    prev: '<svg width="16" height="16" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 4.5v11M15 5l-6.5 5 6.5 5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    next: '<svg width="16" height="16" viewBox="0 0 20 20" aria-hidden="true"><path d="M15 4.5v11M5 5l6.5 5L5 15" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    lesson: '<svg width="16" height="16" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 2.8h7l3.5 3.5v11H5zM8 9.5h4.5M8 12.8h4.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    check: '<svg width="15" height="15" viewBox="0 0 20 20" aria-hidden="true"><path d="M4.8 10.6 8.4 14.2 15.2 6.4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    unfold: '<svg width="16" height="16" viewBox="0 0 20 20" aria-hidden="true"><path d="M6 12.5l4 4 4-4M6 7.5l4-4 4 4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    fold: '<svg width="16" height="16" viewBox="0 0 20 20" aria-hidden="true"><path d="M6 16.5l4-4 4 4M6 3.5l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    lessons: '<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 5.6C8.4 4.4 5.9 3.9 2.8 4.1v11.2c3.1-.2 5.6.3 7.2 1.5 1.6-1.2 4.1-1.7 7.2-1.5V4.1c-3.1-.2-5.6.3-7.2 1.5z"/><path d="M10 5.6v11.2"/></svg>',
    sfold: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 6l-6 6 6 6M19 6l-6 6 6 6"/></svg>',
    sunfold: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
    menu: '<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    sun: '<svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="3.6" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M10 1.8v2.2M10 16v2.2M1.8 10H4M16 10h2.2M4.2 4.2l1.6 1.6M14.2 14.2l1.6 1.6M4.2 15.8l1.6-1.6M14.2 5.8l1.6-1.6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
    moon: '<svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true"><path d="M16.5 12.4A7 7 0 0 1 7.6 3.5a7 7 0 1 0 8.9 8.9z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
    timer: '<svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M10 7.5V11l2.4 1.6M8 2.2h4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
  };
  // the mark is the plan in miniature: a week done, one lesson more, and the saffron dot that is next
  const brandMark = '<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">' + [0, 1, 2].map((c) => [0, 1, 2].map((r) => `<circle cx="${4 + c * 6}" cy="${4 + r * 6}" r="${c === 1 && r === 1 ? 2.3 : 1.9}" fill="${c === 0 || (c === 1 && r === 0) ? "var(--ink)" : c === 1 && r === 1 ? "var(--accent)" : "var(--mark-off)"}"/>`).join("")).join("") + "</svg>";
  const hasFilm = (id) => FILMS.some((v) => v.lid === id);
  const vbadge = (id) => (hasFilm(id) ? `<span class="vbadge" title="Has a video" aria-label="has a video">${icon.video}</span>` : "");
  const cells = (ids, big) => `<span class="draft" aria-hidden="true">${ids.map((id) => `<i class="cell${big ? " lg" : ""} ${cellState(id)}"></i>`).join("")}</span>`;
  // the editor of IntelliJ IDEA in the theme Islands: build.py (isle) makes the same markup for the code in the text
  const TABS = { yaml: "YAML", html: "HTML", dockerfile: "Dockerfile", docker: "Dockerfile", json: "JSON", hcl: "Terraform", terraform: "Terraform", python: "Python", ini: "INI", toml: "TOML", bash: "Script", go: "Go", groovy: "Groovy", sql: "SQL", java: "Java", kotlin: "Kotlin", text: "Text" };
  const copyBtn = `<button class="copy" data-act="copy-code" aria-label="Copy code" title="Copy">${copyIcon}</button>`;
  const isle = (lang, code, name, below) => `<div class="codebox isle" data-lang="${esc(lang || "text")}"><div class="bar"><span class="nm">${esc(name || TABS[lang] || lang || "Text")}</span>${copyBtn}</div><pre><span class="ln" aria-hidden="true">${code.replace(/\n$/, "").split("\n").map((x, i) => i + 1).join("\n")}</span><code>${code}</code></pre>${below || ""}</div>`;
  const runBar = (c) => (c.run ? `<div class="run"><span class="ps1"></span><code>${esc(c.run)}</code><button class="copy" data-act="copy" data-text="${esc(c.run)}" aria-label="Copy command" title="Copy">${copyIcon}</button></div>` : "");
  const labOf = (lb) => { const p = String((lb.files || [])[0] || "").split("/"); return p[0] === "labs" && p[1] ? p[0] + "/" + p[1] : ""; };      // the folder of the lab: from its first file, because each lesson has its own lab
  // What the copy button gives. A pasted box runs all its lines, also when an early one failed. So the line that the rest needs (the folder, the practice cluster) stops the rest,
  // a box for a practice server runs only there (code.on: its host name), and a box that deletes something runs only in its folder (code.in: the name of the folder)
  // "source practice/env" too: when the practice AWS is not there, no command goes to the real account. kube: the context of the practice cluster
  function safePaste(cmds, on, inn, kube) {
    let n = 0; const L = cmds.map((t, i) => { const m = i < cmds.length - 1 && /^(source \S*practice\/env)(?: && (?:\\\n\s*)?([\s\S]+))?$/.exec(t.trim()); return m ? (n++, m[1] + " && {" + (m[2] ? "\n" + m[2] : "")) : t; }).map((t, i) => (i < cmds.length - 1 && /^(cd\s+[^\s;&|]+|kind create cluster[^;&|]*|(?:bash |\.\/)start\.sh)$/.test(t.trim()) ? (n++, t + " && {") : t)); const body = L.join("\n") + "\n}".repeat(n);
    const test = [on && `[ "$(hostname)" = ${on} ]`, inn && `[ "\${PWD##*/}" = ${inn} ]`, kube && `[ "$(kubectl config current-context)" = ${kube} ]`].filter(Boolean).join(" && "); if (!test) return body;
    return `if ${test}; then\n${body}\nelse echo "${[on && `This is not the server ${on}`, inn && `Open the folder ${inn} first`, kube && `Your cluster must be the practice one: kubectl config use-context ${kube}`].filter(Boolean).join(". ")}. Nothing ran."; fi`;
  }
  function codeBox(c, title) {
    if (!c) return "";
    if (c.lang === "md") return `<div class="prose">${c.html}</div>`;
    if (!/class="tl/.test(c.html)) return isle(c.lang, c.html, (c.file || "").split("/").pop() || title || c.title, runBar(c));
    return `<div class="codebox"${c.on ? ` data-on="${esc(c.on)}"` : ""}${c.in ? ` data-in="${esc(c.in)}"` : ""}${c.kube ? ` data-kube="${esc(c.kube)}"` : ""}><div class="bar"><span class="nm">${esc(c.on ? "On the server " + c.on : title || c.title || c.lang)}</span><span class="label">${esc(c.shell || "zsh")}</span>${copyBtn}</div>
      <pre><code>${c.html}</code></pre>${runBar(c)}</div>`;
  }

  // Java and Kotlin versions of one sample; html[data-pair] decides which shows
  const LANGS = { java: "Java", kotlin: "Kotlin" };
  const pairBar = () => `<div class="pairbar" role="group" aria-label="Code language">${[["java", "Java"], ["kotlin", "Kotlin"], ["both", "Both"]].map(([k, v]) => `<button data-act="lang" data-lang="${k}">${v}</button>`).join("")}</div>`;
  function codePair(c, title, side) {
    if (!c) return "";
    if (!c.alt || !LANGS[c.lang] || !LANGS[c.alt.lang]) return codeBox(c, title);
    const items = [c, c.alt].sort((a) => (a.lang === "java" ? -1 : 1));
    return `<div class="pair${side ? " cols2" : ""}">${pairBar()}${items.map((x) => `<div class="pi" data-lang="${x.lang}">${codeBox(x, x === c ? title || x.title : x.title || LANGS[x.lang])}</div>`).join("")}</div>`;
  }
  function prePair(a, b) {
    if (!b || !b.html || !LANGS[a.lang] || !LANGS[b.lang]) return !a.html ? "" : /class="tl/.test(a.html) || !a.lang || a.lang === "text" ? `<pre class="code"><code>${a.html}</code></pre>` : isle(a.lang, a.html);
    const items = [a, b].sort((x) => (x.lang === "java" ? -1 : 1));
    return `<div class="pair">${pairBar()}${items.map((x) => `<div class="pi" data-lang="${x.lang}"><span class="lg">${LANGS[x.lang]}</span><pre class="code"><code>${x.html}</code></pre></div>`).join("")}</div>`;
  }
  const setCodePref = (v) => { S.code = v; document.documentElement.setAttribute("data-pair", v); save(); };

  /* ---------------- frame ---------------- */
  const app = $("#app"), root = document.documentElement;
  // The course list is a column at the left (wide), or a drawer (narrow: mobileOpen). A closed list leaves the tab "Course".
  // "On this page" does the same at the right. Both are open at first, as on the model; in a window under 1240 px "On this page" is closed at
  // first. The choice of the reader stays (S.folds: true is closed). The style sheet reads both from <html>, so nothing is drawn again and a video plays on.
  let mobileOpen = false;
  const isDesk = () => matchMedia("(min-width: 981px)").matches;
  const shut = (k) => (S.folds || {})[k] ?? (k === "toc" && innerWidth < 1240);
  const setFold = (k) => { S.folds = Object.assign({}, S.folds, { [k]: !shut(k) }); save(); };
  const folds = () => { root.classList.toggle("nav-off", shut("nav")); root.classList.toggle("toc-off", shut("toc")); root.classList.toggle("nav-open", mobileOpen);
    $$('[data-act="menu"]').forEach((b) => b.setAttribute("aria-expanded", String(isDesk() ? !shut("nav") : mobileOpen))); };
  // the brand: its last word (or course.json "brandMark") on a highlighter swipe of the accent, as on the hero title
  const brandHtml = () => { const b = C.brand || "", k = C.brandMark && b.endsWith(C.brandMark) ? C.brandMark : (b.match(/\S+$/) || [""])[0];
    const head = b.slice(0, b.length - k.length); return k && head.trim() ? `${esc(head)}<i>${esc(k)}</i>` : esc(b); };
  // the pages that have no icon in the top bar: one quiet line at the end of each page
  const footLine = () => `<footer class="lfoot">${[["home", "Course map", "map"], ["plan", "Plan and progress"], ["sheets", "Cheat sheets"], ["glossary", "Glossary"], ...(C.setup ? [["setup", "Set up the labs"]] : []), ...((C.about || []).length ? [["home", "About", "about"]] : [])]
    .map(([go, t, sub]) => `<a href="#${go}" data-go="${go}"${sub ? ` data-sub="${sub}"` : ""}>${t}</a>`).join(" · ")} · <a href="#home" data-go="home">${brandHtml()}</a></footer>`;
  function frame() {
    const here = route().split("/")[0], noSide = here === "home", videos = here === "videos";   // the landing page has no course list
    const back = S.lastLesson && L[S.lastLesson] ? S.lastLesson : ORDER[0];
    const ic = (go, label, svg) => `<button data-go="${go}" class="iconbtn tip${here === go ? " on" : ""}" aria-label="${esc(label)}" data-tip="${esc(label)}"${here === go ? ' aria-current="page"' : ""}>${svg}</button>`;
    app.innerHTML = `
    <header class="top">
      <button class="brand" data-go="home" aria-label="${esc(C.brand)} home">${brandMark}<b>${brandHtml()}</b></button>
      <span class="spacer"></span>
      ${L[here] ? `<span class="lesson-at tnum">Lesson ${ORDER.indexOf(here) + 1} of ${ORDER.length}</span>` : videos ? `<span class="lesson-at">Videos</span>` : ""}
      ${videos || here === "sheets" || here === "glossary" ? ic(back, `Back to the lesson: ${L[back].title}`, icon.lessons) : ""}
      <button class="iconbtn tip" data-act="search" aria-label="Search the course" data-tip="Search (/)" aria-controls="gsearch-box" aria-expanded="false">${icon.search}</button>
      <div class="gsearch" id="gsearch-box"><span class="gs-ic">${icon.search}</span>
        <input id="gsearch" type="search" autocomplete="off" spellcheck="false" placeholder="Search everything" aria-label="Search lessons, labs, quizzes, cheat sheets and terms" aria-controls="gres" aria-expanded="false">
        <kbd class="gs-k hide-sm">/</kbd><div class="gres" id="gres" role="listbox" hidden></div></div>
      ${FILMS.length || MANIM.length ? ic("videos", "Core videos", icon.vlist) : ""}
      ${ic("sheets", "Cheat sheets", icon.sheet)}
      <button class="iconbtn tip" data-act="timer" aria-label="Focus timer" data-tip="Focus timer">${icon.timer}</button>
      <button class="iconbtn tip tip-end" data-act="style" aria-label="Style" data-tip="Style" aria-haspopup="dialog">${icon.look}</button>
    </header>
    <div class="layout${noSide ? " no-side" : ""}">${noSide ? "" : `<div class="scrim" data-act="close-menu"></div>
    <nav class="side" aria-label="Course contents" id="side"></nav>
    <button class="side-rail" data-act="menu" aria-label="Show the course list" aria-controls="side"><span>Course</span></button>`}
    <main class="main" id="main">${noSide ? "" : `<button class="side-row" data-act="menu" aria-controls="side"><span>Course contents</span>${icon.sunfold}</button>`}<div class="wrap" id="page"></div></main></div>
    <div id="timer-slot"></div>`;
    folds();
  }
  // The top bar goes away while the reader scrolls down. It comes back on a scroll up, or when the pointer or the focus gets to it.
  let lastY = 0;
  const bar = (show) => { const t = $(".top"); if (!t || show === !t.classList.contains("is-hidden")) return; t.classList.toggle("is-hidden", !show); root.style.setProperty("--hdr", show ? "56px" : "0px"); };
  addEventListener("scroll", () => {
    const y = scrollY, d = y - lastY, t = $(".top"); if (Math.abs(d) <= 3) return; lastY = y;
    if (y < 60 || d < 0) bar(true); else if (d > 6 && !(t && t.matches(".gs-open, :focus-within")) && !$(".o-style:not([hidden])")) bar(false);
  }, { passive: true });
  document.addEventListener("mousemove", (e) => { if (e.clientY < 70) bar(true); }, { passive: true });
  document.addEventListener("focusin", (e) => { if (e.target.closest && e.target.closest(".top")) bar(true); });

  const mmss = (t) => { t = Math.floor(t + 0.05); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`; };   // the same rule as the clock of the player
  /* ---------------- videos ----------------
     One film for each lesson, with one chapter for each part of the page. The player is site/player/player.js: the controls are in the picture.
     A site can also have short videos of an older version (Manim, content/videos/*.json): they show with the choice "Video style" of the Style menu. This course has none since 30 December 2026. */
  const manim = () => MANIM.length > 0 && S.vstyle === "manim";   // a reader can still have the old choice in the browser
  const films = new Set();   // the players of this page
  const stopFilms = () => { films.forEach((p) => p.stop()); films.clear(); film = null; };
  // the video of a frame: items as the player takes them. One sound at a time: the listener on "play" below stops the others
  function player(frame, items, o = {}) {
    frame.innerHTML = '<video controls preload="metadata" playsinline></video>';
    const pl = VideoPlayer.playlist(frame, items, Object.assign({ site: C.brand, scores: "scores/scores.json" }, o));
    films.add(pl); seenWatch(pl); return pl;
  }
  const itemOf = (v, name) => ({ slug: v.slug, src: v.src, poster: v.poster, vtt: v.vtt, voice: v.voice, mix: v.mix, name });
  document.addEventListener("play", (e) => { $$("video, audio").forEach((m) => { if (m !== e.target && !m.paused) m.pause(); }); }, true);

  // A video is watched when 90% of it played. A jump does not count. The video has 50 parts, and the parts that played stay in this
  // browser (S.vseen), so two visits add up. A watched video keeps only a 1. The reader can also set the mark, or take it back.
  const SEEN = 50, watched = (slug) => S.vseen[slug] === 1;
  function seenWatch(pl) {
    const v = pl.video; let was = -1;
    v.addEventListener("seeking", () => { was = -1; });
    v.addEventListener("timeupdate", () => {
      const slug = v._cv.slug, d = v.duration, t = v.currentTime, a = was; was = t;
      if (v.paused || a < 0 || t <= a || !(d > 0) || watched(slug)) return;
      const old = S.vseen[slug] || "0".repeat(SEEN), bits = [...old]; let n = 0;
      bits.forEach((b, k) => { const m = (k + 0.5) / SEEN * d; if (m > a && m <= t) bits[k] = "1"; if (bits[k] === "1") n++; });
      if (bits.join("") === old) return;
      S.vseen[slug] = n >= SEEN * 0.9 ? 1 : bits.join(""); save(); if (watched(slug)) watchUI();
    });
  }
  function setWatched(slug, on) { if (on) S.vseen[slug] = 1; else delete S.vseen[slug]; save(); watchUI(); }
  const watchBtn = (slug) => `<button class="donebtn watchbtn" type="button" data-watch="${esc(slug)}" aria-pressed="${watched(slug)}"><span class="donebtn__box" aria-hidden="true">${icon.tick}</span><span class="donebtn__t">${watched(slug) ? "Watched" : "Mark as watched"}</span></button>`;
  function watchUI() {
    $$("[data-watch]").forEach((b) => { const on = watched(b.dataset.watch), t = $(".donebtn__t", b); b.setAttribute("aria-pressed", String(on)); if (t) t.textContent = on ? "Watched" : "Mark as watched"; else b.title = on ? "Watched. Press to take the mark back" : "Mark as watched"; });
    const n = $("#vpSeen"); if (n && vp) n.textContent = seenLine(vp.list);
  }
  const seenLine = (vs) => `${vs.length} video${vs.length === 1 ? "" : "s"} · ${vs.filter((v) => watched(v.slug)).length} watched`;

  /* The film of a lesson. The one player stands under the lesson diagram and plays the full film. A press on the picture of a part
     moves the player into the part, and it plays only this chapter. At the end of the chapter it stops, and the part offers the next one. */
  const play = (label) => `<span class="still__go">${icon.go}${label}</span>`;
  const stillPic = (src) => `<span class="still__pic"><img src="${src}" width="1280" height="720" alt="" loading="lazy"></span>`;
  function filmBlock(l) {
    const f = l.film, P = f.parts || [], whole = `Watch the full video, ${mmss(f.secs)}`;
    return `<section class="cvid" id="film" aria-labelledby="film-h"><div class="group__head"><h2 class="group__title" id="film-h">Lesson video</h2><span class="group__meta">${P.length ? `${P.length} chapters, ` : ""}${mmss(f.secs)}</span></div>
      ${f.claim ? `<p class="cvid__claim">${f.claim}</p>` : ""}
      <div id="park" class="is-on"><div class="cvid__frame" id="film-frame"></div><button class="still" type="button" data-top="0" aria-label="${whole}">${stillPic(f.poster)}${play(whole)}</button></div>
      ${P.length ? `<ol class="chaps" aria-label="Chapters of the lesson video">${P.map((p, i) => `<li><button class="chap" type="button" data-top="${i}"><span class="no" aria-hidden="true">${i + 1}</span><span>${l.sections[i].h}</span><time>${mmss(p.t)}</time></button></li>`).join("")}</ol>` : ""}
      <div class="cvid__foot"><p class="whole">${P.length ? "Each chapter is also in its part below." : ""}</p>${watchBtn(f.slug)}</div></section>`;
  }
  function filmSlot(l, i) {
    const P = (l.film && l.film.parts) || [], p = P[i]; if (!p) return "";
    const len = mmss(p.end - p.t);
    return `<div class="slot" data-slot="${i}"><button class="still" type="button" data-ch="${i}" aria-label="Watch part ${i + 1}, ${plainText(l.sections[i].h)}, ${len}">${stillPic(p.still)}${play(`Watch this part, ${len}`)}</button>
      <div class="slot__foot"><button class="pbtn" type="button" data-ch="${i}">${icon.go}Play part ${i + 1} again</button>${P[i + 1] ? `<button class="pbtn" type="button" data-ch="${i + 1}" data-nextpart>${icon.go}Watch part ${i + 2}</button>` : ""}</div></div>`;
  }
  const plainText = (h) => esc(String(h).replace(/<[^>]+>/g, "")).replace(/&amp;(#?\w+;)/g, "&$1");
  let film = null;
  function filmMount(l) {
    const fr = $("#film-frame"); if (!fr) return;
    const P = l.film.parts || [], pl = player(fr, [itemOf(l.film, l.title)]), v = pl.video, home = fr.parentNode;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, view = (el) => el.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
    const mark = () => {   // the list marks the chapter that plays under the diagram. While a part has the player, the list has no mark
      const top = fr.parentNode === home && !fr.classList.contains("is-new"); let now = 0; P.forEach((p, i) => { if (v.currentTime >= p.t - 0.3) now = i; });
      $$(".chap").forEach((b, i) => { if (top && i === now) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); });
    };
    // the focus goes to the pause button. That button hides while the video loads, so look again for 3 seconds, as long as nothing else has the focus
    const focus = () => { let n = 0; const was = document.activeElement; (function f() {
      const a = document.activeElement; if (!fr.isConnected || (a !== was && a !== document.body && !fr.contains(a))) return;
      const b = $$('.yp__row [data-y="play"], .yp__mplay', fr).find((x) => x.offsetParent && getComputedStyle(x).visibility !== "hidden");
      if (b && a !== b && !(fr.contains(a) && a !== was)) b.focus({ preventScroll: true });
      if (n++ < 20) setTimeout(f, 150);
    })(); };
    const start = (i, key) => {   // the press starts the video at once; the jump waits until the browser knows the length
      const go = () => { v.currentTime = P.length ? P[i].t : 0; mark(); };
      if (v.readyState) go(); else v.addEventListener("loadedmetadata", go, { once: true });
      const p = v.play(); if (p && p.catch) p.catch(() => {});
      if (key) focus(); const r = fr.getBoundingClientRect(); if (r.top < 60 || r.bottom > innerHeight) view(fr);
    };
    const moveTo = (box) => {   // a part that lost the player shows its picture again
      if (fr.parentNode === box) return;
      $$(".slot.is-on, #park.is-on").forEach((x) => x.classList.remove("is-on"));
      v.pause(); box.insertBefore(fr, box.firstChild); box.classList.add("is-on");
    };
    film = {
      part(i, next, key) { const box = $(`[data-slot="${i}"]`); if (!box) return; moveTo(box); pl.part({ from: P[i].t, to: P[i].end }); start(i, key); if (next) view(document.getElementById("s" + i)); },
      full(i, key) { moveTo(home); pl.part(null); start(i, key); },
    };
    v.addEventListener("timeupdate", mark); v.addEventListener("play", mark);
    v.addEventListener("loadedmetadata", () => {   // the borders of the chapters on the line of the player
      const ln = $(".yp__line", fr); if (!ln || $(".yp__tick", ln)) return;
      P.slice(1).forEach((p) => { const t = document.createElement("i"); t.className = "yp__tick"; t.style.left = 100 * p.t / v.duration + "%"; ln.appendChild(t); });
    });
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-ch],[data-top],[data-watch],[data-vswap]"); if (!b) return;
    if (b.dataset.watch) setWatched(b.dataset.watch, !watched(b.dataset.watch));
    else if (b.dataset.vswap) { avSet("vstyle", b.dataset.vswap); const f = $("figure.vid, #film"); if (f) f.scrollIntoView({ block: "center" }); }
    else if (film && b.dataset.ch) film.part(+b.dataset.ch, b.hasAttribute("data-nextpart"), !e.detail);
    else if (film) film.full(+b.dataset.top, !e.detail);
  });

  // In the style Manim, a part shows its short video, and the film steps aside. A lesson with no film always shows them.
  const manimOf = (l) => (l.sections || []).filter((x) => x.video).length;
  const showFilm = (l) => !!l.film && !(manim() && manimOf(l));
  const secVid = (l, s) => (s.video && !showFilm(l) ? s.video : null);
  const vswap = (to, text) => `<p class="vswap"><button type="button" class="linkish" data-vswap="${to}">${text}</button></p>`;
  const videoFig = (v) => `<figure class="vid" data-slug="${esc(v.slug)}"><div class="cvid__frame"></div><figcaption><span class="vt">${v.title}</span><span class="vlen tnum">${mmss(v.secs)}</span></figcaption></figure>`;
  const manimMount = (l) => $$("figure.vid").forEach((fig) => { const v = l.sections.map((x) => x.video).find((x) => x && x.slug === fig.dataset.slug); if (v) player($(".cvid__frame", fig), [itemOf(v, $(".vt", fig).textContent)]); });

  function sidebar(cur) {
    const curTrack = L[cur] ? L[cur].track : cur.startsWith("track-") ? cur.slice(6) : null;
    const nx = nextUp();
    const nxTrack = nx ? L[nx].track : null;
    if (!$("#side")) return;
    let h = `<div class="side-head"><div class="side-title"><b>Course contents</b><small>${doneCount()} of ${ORDER.length} lessons done</small></div><div class="rail-btns">
      <button class="railbtn" data-act="nav-all" data-open="1" aria-label="Expand all" title="Expand all">${icon.openall}</button><button class="railbtn" data-act="nav-all" data-open="0" aria-label="Collapse all" title="Collapse all">${icon.shutall}</button>
      <button class="railbtn" data-act="menu" aria-label="Hide the course list" aria-controls="side" title="Hide">${icon.sfold}</button></div></div>
    <input class="field filter" id="lesson-filter" type="search" placeholder="Find a lesson" aria-label="Find a lesson" value="${esc(filterText)}">`;
    const hereTrack = curTrack || nxTrack;
    const partOpen = (p) => filterText ? true : S.open["part-" + p.id] ?? p.tracks.includes(hereTrack);
    for (const t of C.tracks) {
      const part = partOf[t.id];
      const hits = (tid) => T[tid].lessons.some((id) => L[id].title.toLowerCase().includes(filterText.toLowerCase()));
      if (part && part.tracks[0] === t.id && (!filterText || part.tracks.some(hits))) {
        const ids = part.tracks.flatMap((tid) => T[tid].lessons);
        const pOpen = partOpen(part);
        h += `<button class="partsec" data-act="toggle-part" data-id="${part.id}" aria-expanded="${pOpen}"><i class="chev" aria-hidden="true"></i><b>${part.idx} · ${esc(part.title)}</b><small class="tnum">${ids.length}</small></button>`;
      }
      if (part && !partOpen(part)) continue;
      const open = filterText ? true : S.open[t.id] ?? (t.id === curTrack || (!curTrack && t.id === nxTrack));
      const shown = t.lessons.filter((id) => !filterText || L[id].title.toLowerCase().includes(filterText.toLowerCase()));
      if (filterText && !shown.length) continue;
      h += `<div class="trk"><button class="trk-h" data-act="toggle-track" data-id="${t.id}" aria-expanded="${open}"><i class="chev" aria-hidden="true"></i><b>${esc(t.title)}</b><small class="tnum">${t.lessons.length}</small></button>
        ${open ? `<ul><li><button data-go="track-${t.id}" class="${cur === "track-" + t.id ? "on" : ""}"><span class="num" aria-hidden="true">•</span><span>Overview</span></button></li>
          ${shown.map((id) => `<li><button data-go="${id}" class="${cur === id ? "on" : ""}${S.done[id] ? " is-done" : ""}"${cur === id ? ' aria-current="page"' : ""}><span class="num tnum">${ORDER.indexOf(id) + 1}</span><span>${esc(L[id].title)}${S.done[id] ? '<span class="vh"> (done)</span>' : ""}</span></button></li>`).join("")}</ul>` : ""}
      </div>`;
    }
    h += `<p class="sidenote">Your progress stays in this browser. The page "Plan and progress" moves it to another device.</p>`;
    $("#side").innerHTML = h;
  }
  let filterText = "";

  /* ---------------- search across everything ---------------- */
  let IDX = null, idxLoading = null, gsel = 0, gres = [];
  const loadIndex = () => idxLoading || (idxLoading = fetch("search.json").then((r) => r.json()).then((d) => { IDX = d; d.forEach((e) => { e.lh = e.h.toLowerCase(); e.lx = e.x.toLowerCase(); }); return d; }).catch(() => { IDX = []; }));
  const KIND_W = { Lesson: 6, Track: 5, "Cheat sheet": 4, Lab: 3, "Worked example": 3, "Comparison": 3, "Key terms": 4, Quiz: 1, "Track quiz": 1, Drill: 2, "Go deeper": 2, "Explain it back": 1 };
  const reEsc = (w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  function mark(text, words) {
    let h = esc(text);
    words.slice().sort((x, y) => y.length - x.length).forEach((w) => { h = h.replace(new RegExp(`(${reEsc(esc(w))})`, "gi"), "\u0001$1\u0002"); });
    return h.replace(/\u0001/g, "<mark>").replace(/\u0002/g, "</mark>");
  }
  function searchAll(q) {
    const ql = q.toLowerCase().trim(), words = ql.split(/\s+/).filter(Boolean);
    if (!words.length || !IDX) return [];
    const out = [];
    for (const e of IDX) {
      if (!words.every((w) => e.lh.includes(w) || e.lx.includes(w))) continue;
      let sc = KIND_W[e.k] || 1;
      words.forEach((w) => { if (e.lh.includes(w)) sc += 12; sc += Math.min(6, e.lx.split(w).length - 1); });
      if (words.length > 1 && (e.lh.includes(ql) || e.lx.includes(ql))) sc += 20;
      if (e.lh.includes(ql)) sc += 15;
      out.push([sc, e]);
    }
    return out.sort((x, y) => y[0] - x[0]).slice(0, 40).map((x) => x[1]);
  }
  function snippet(e, words) {
    const ql = words.join(" ");
    let at = e.lx.indexOf(ql); if (at < 0) at = Math.min(...words.map((w) => e.lx.indexOf(w)).filter((i) => i >= 0).concat([0]));
    const from = Math.max(0, at - 60), text = e.x.slice(from, from + 190);
    return (from > 0 ? "… " : "") + mark(text, words) + (from + 190 < e.x.length ? " …" : "");
  }
  function gsRender() {
    const box = $("#gres"), inp = $("#gsearch"); if (!box || !inp) return;
    const q = inp.value.trim();
    if (!q) { box.hidden = true; inp.setAttribute("aria-expanded", "false"); return; }
    box.hidden = false; inp.setAttribute("aria-expanded", "true");
    if (!IDX) { box.innerHTML = `<div class="gs-empty">Loading the search index…</div>`; return; }
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    gres = searchAll(q); gsel = Math.min(gsel, Math.max(0, gres.length - 1));
    box.innerHTML = gres.length ? `<div class="gs-count">${gres.length === 40 ? "Top 40" : gres.length} result${gres.length === 1 ? "" : "s"} · ↑↓ to move, Enter to open</div>` + gres.map((e, i) => {
      const tr = L[e.r] ? T[L[e.r].track] : T[e.r.replace(/^(track-|sheets\/)/, "").split("/")[0]];
      const where = L[e.r] ? `${wdShort(e.r)} · ${tr ? esc(tr.title) : ""}` : (tr ? trackTag(tr) : "");
      return `<button class="gs-item ${i === gsel ? "on" : ""}" role="option" aria-selected="${i === gsel}" data-gs="${i}">
        <span class="gs-meta"><span class="gs-kind">${esc(e.k)}</span>${e.v ? `<span class="vbadge">${icon.video}</span>` : ""}<span class="gs-where">${where}</span></span>
        <span class="gs-h">${mark(e.h, words)}</span>${e.x ? `<span class="gs-x">${snippet(e, words)}</span>` : ""}</button>`;
    }).join("") : `<div class="gs-empty">Nothing matches “${esc(q)}”. Try fewer or shorter words.</div>`;
    const on = box.querySelector(".gs-item.on"); if (on) on.scrollIntoView({ block: "nearest" });
  }
  let pendingAnchor = null;
  function gsOpen(i) {
    const e = gres[i]; if (!e) return;
    pendingAnchor = e.a || null;
    const inp = $("#gsearch"); if (inp) { inp.value = ""; inp.blur(); }
    if (route() === e.r && L[e.r] && L[e.r].sections && pendingAnchor) { gsShow(false); jumpPending(); } else go(e.r);   // on the same page nothing is drawn again, so a video plays on
  }
  // a link to a block opens each closed fold around it first
  const unfold = (el) => { for (let d = el; d; d = d.parentElement) if (d.tagName === "DETAILS") d.open = true; };
  function jumpPending() {
    if (!pendingAnchor) return;
    const el = document.getElementById(pendingAnchor);
    if (!el) return;  // the lesson body is still loading; the next render tries again
    pendingAnchor = null;
    unfold(el); requestAnimationFrame(() => { el.scrollIntoView({ block: "start" }); el.classList.add("gs-flash"); setTimeout(() => el.classList.remove("gs-flash"), 1600); });
  }
  document.addEventListener("input", (ev) => { if (ev.target.id === "gsearch") { gsel = 0; if (!IDX) loadIndex().then(gsRender); gsRender(); } });
  document.addEventListener("focusin", (ev) => { if (ev.target.id === "gsearch") { loadIndex(); if (ev.target.value) gsRender(); } });
  document.addEventListener("keydown", (ev) => {
    const inp = $("#gsearch");
    if (ev.target === inp) {
      if (ev.key === "ArrowDown") { ev.preventDefault(); gsel = Math.min(gsel + 1, gres.length - 1); gsRender(); }
      else if (ev.key === "ArrowUp") { ev.preventDefault(); gsel = Math.max(gsel - 1, 0); gsRender(); }
      else if (ev.key === "Enter") { ev.preventDefault(); gsOpen(gsel); }
      else if (ev.key === "Escape") { inp.value = ""; gsRender(); inp.blur(); gsShow(false); }
      return;
    }
    if (ev.target.closest && ev.target.closest("input,textarea,select,[contenteditable]")) return;
    if ((ev.key === "/" && !ev.metaKey && !ev.ctrlKey) || (ev.key.toLowerCase() === "k" && (ev.metaKey || ev.ctrlKey))) { ev.preventDefault(); gsShow(true); }
  });
  function gsShow(on) {
    const top = $(".top"), inp = $("#gsearch"), b = $('[data-act="search"]'); if (!top || !inp) return;
    top.classList.toggle("gs-open", on); if (b) b.setAttribute("aria-expanded", String(on));
    if (on) inp.focus(); else { const box = $("#gres"); if (box) box.hidden = true; }
  }
  document.addEventListener("mousedown", (ev) => {
    const it = ev.target.closest && ev.target.closest("[data-gs]");
    if (it) { ev.preventDefault(); gsOpen(+it.dataset.gs); return; }
    if (!ev.target.closest || !ev.target.closest("#gsearch-box, [data-act=search]")) { const box = $("#gres"); if (box) box.hidden = true; gsShow(false); }
  });

  /* ---------------- router ---------------- */
  // the addresses of the old site: a part (#p7) is a track now, and the page of all commands is the cheat sheets
  const OLDGO = { commands: "sheets", library: "videos" };
  const route = () => { const r = location.hash.slice(1) || "home"; return /^p\d+$/.test(r) && T[r] ? "track-" + r : OLDGO[r] || r; };
  // ---------------- Listen to this lesson (as on AI Engineer from Zero) ----------------
  // The voice of the film alone, or a track of its own (content/listen/). One <audio> for the site, outside #app, so a new drawing
  // of the page does not stop it. It stops when the reader opens another page. Speed, place and "listened" stay in this browser.
  const LRATES = [[0.9, "Slow"], [1, "Medium"], [1.15, "Fast"]];
  let lsA = null, lsId = null;
  const clock = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
  function listenBlock(l) {
    const r = +S.lrate || 1;
    return `<div class="listen" id="listen"><button class="listen-play" id="lsPlay" aria-label="Play the lesson audio">${icon.lplay}</button>
      <div class="listen-what"><b>Listen to this lesson</b><small>Male voice · ${clock(l.listen.dur)}</small></div>
      <input class="listen-bar" id="lsBar" type="range" min="0" max="1000" value="0" aria-label="Position in the lesson audio">
      <span class="listen-time tnum" id="lsTime">0:00 / ${clock(l.listen.dur)}</span>
      <div class="seg listen-rate" role="group" aria-label="Speed">${LRATES.map(([v, n]) => `<button data-rate="${v}" aria-pressed="${v === r}">${n}</button>`).join("")}</div>
      <span class="listen-done" id="lsDone"${S.lheard && S.lheard[l.id] ? "" : " hidden"}>Listened</span></div>`;
  }
  function lsMount(l) {
    if (!l) { if (lsA && !lsA.paused) lsA.pause(); lsId = null; return; }
    if (!lsA) { lsA = document.createElement("audio"); lsA.preload = "none"; document.body.appendChild(lsA); }
    S.lpos = S.lpos || {};
    if (lsId !== l.id) {
      lsA.pause(); lsA.src = l.listen.src; lsId = l.id;
      const at = +S.lpos[l.id] || 0; if (at) lsA.addEventListener("loadedmetadata", () => { lsA.currentTime = at; }, { once: true });
    }
    const L0 = l.listen, play = $("#lsPlay"), bar = $("#lsBar"), time = $("#lsTime"), done = $("#lsDone");
    const rate = () => { lsA.defaultPlaybackRate = lsA.playbackRate = +S.lrate || 1; };
    const show = () => {
      if (!play.isConnected) return;
      const t = lsA.currentTime || +S.lpos[l.id] || 0, on = !lsA.paused;
      play.innerHTML = on ? icon.lpause : icon.lplay; play.setAttribute("aria-label", on ? "Pause the lesson audio" : "Play the lesson audio");
      bar.value = Math.round((t / L0.dur) * 1000); bar.style.setProperty("--p", `${(t / L0.dur) * 100}%`);
      time.textContent = `${clock(t)} / ${clock(L0.dur)}`;
    };
    rate(); show();
    lsA.ontimeupdate = () => {
      S.lpos[l.id] = Math.floor(lsA.currentTime);
      if (lsA.currentTime > 0.9 * L0.dur && !(S.lheard && S.lheard[l.id])) { S.lheard = S.lheard || {}; S.lheard[l.id] = 1; if (done.isConnected) done.hidden = false; }
      save(); show();
    };
    lsA.onplay = lsA.onpause = show;
    lsA.onended = () => { S.lpos[l.id] = 0; save(); show(); };
    play.onclick = () => {
      if (lsA.paused) {
        const sp = $('.jw-stage [data-k="play"][aria-label="Pause"]'); if (sp) sp.click();
        rate(); lsA.play().catch(() => {});
      } else lsA.pause();
    };
    bar.oninput = () => {
      const t = (bar.value / 1000) * L0.dur;
      if (lsA.readyState) lsA.currentTime = t;
      else { S.lpos[l.id] = Math.floor(t); lsA.addEventListener("loadedmetadata", () => { lsA.currentTime = t; }, { once: true }); }
      save(); show();
    };
    $$("#listen [data-rate]").forEach((b) => { b.onclick = () => { S.lrate = +b.dataset.rate; save(); rate(); $$("#listen [data-rate]").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); }; });
  }
  function keyMount(run) {
    const el = $("#keyfig");
    JWStage.mount(el, C.keyfig, { id: "key:" + run, parts: [], autoplay: run > 0, onEnd: () => setTimeout(() => { if ($("#keyfig") === el && el.isConnected) keyMount(run + 1); }, 2600) });
  }
  function render(keepScroll) {
    const cur = route();
    const onVideos = (FILMS.length || MANIM.length) && cur.split("/")[0] === "videos";
    const y = scrollY;
    if (L[cur] && S.lastLesson !== cur) { S.lastLesson = cur; save(); }
    stopFilms(); vp = null;
    frame();
    sidebar(cur);
    const page = $("#page");
    let html;
    if (L[cur]) html = lessonPage(L[cur]);
    else if (cur.startsWith("track-") && T[cur.slice(6)]) html = trackPage(T[cur.slice(6)]);
    else if (cur === "plan") html = planPage();
    else if (cur.split("/")[0] === "sheets") html = sheetsPage(cur);
    else if (cur === "glossary") html = glossaryPage();
    else if (cur === "setup" && C.setup) html = setupPage();
    else if (onVideos) html = videosPage(cur);
    else html = homePage();
    page.innerHTML = html + (L[cur] ? "" : footLine());
    fitTables(page);
    page.classList.toggle("is-lesson", !!L[cur] || cur.startsWith("sheets/"));
    page.classList.toggle("is-videos", !!onVideos);
    // the stage of a lesson keeps its step and its play state while the page is drawn again; each other page stops it
    if (window.JWStage) {
      const sg = $("#stage[data-stage]");
      if (sg && L[cur] && L[cur].stage) JWStage.mount(sg, L[cur].stage, { id: cur, parts: L[cur].sections.map((x) => x.h) });
      else if (C.keyfig && $("#keyfig")) keyMount(0);
      else JWStage.drop();
    }
    lsMount(L[cur] && L[cur].listen && $("#listen") ? L[cur] : null);
    $$(".sim[data-sim]").forEach((el) => simRender(el));
    if (onVideos) videosMount(); else if (L[cur] && L[cur].sections) { if (showFilm(L[cur])) filmMount(L[cur]); manimMount(L[cur]); }
    jumpPending();
    timerRender();
    if (L[cur] || cur.startsWith("sheets/")) watchToc();
    if (keepScroll) scrollTo(0, y);
    document.title = L[cur] ? `${L[cur].title} · ${C.brand}` : cur.startsWith("track-") && T[cur.slice(6)] ? `${T[cur.slice(6)].title} · ${C.brand}` : cur.split("/")[0] === "sheets" ? (T[cur.split("/")[1]] && T[cur.split("/")[1]].cheatsheet ? `${T[cur.split("/")[1]].title}: cheat sheet · ${C.brand}` : `Cheat sheets · ${C.brand}`) : onVideos ? `${vp.name} · ${C.brand}` : C.brand;
  }
  // An answer, a hint or a mark changes only its own block, so a video on the page plays on
  function repaint(ids) {
    const l = L[route()]; if (!l || !l.sections) return render(true);
    const box = document.createElement("template"); box.innerHTML = lessonPage(l);
    ids.forEach((id) => { const a = document.getElementById(id), b = box.content.getElementById(id); if (!a || !b) return; if (a.tagName === "DETAILS") b.open = a.open; a.replaceWith(b); });
    watchToc();
  }
  function doneUI(id) {
    const on = isDone(id);
    $$(`[data-act="toggle-done"][data-id="${id}"]`).forEach((b) => { b.setAttribute("aria-pressed", String(on)); $(".donebtn__t", b).textContent = on ? "Done" : "Mark as done"; });
  }
  addEventListener("hashchange", () => {
    mobileOpen = false; resetPageState();
    const r = route(), tid = L[r] ? L[r].track : r.startsWith("track-") ? r.slice(6) : null;
    if (tid && partOf[tid] && S.open["part-" + partOf[tid].id] === false) { delete S.open["part-" + partOf[tid].id]; save(); }
    render(); scrollTo(0, 0);
  });
  const go = (id) => { if (route() === id) { render(); scrollTo(0, 0); } else location.hash = id; };

  /* ---------------- the pages of the videos ----------------
     #videos opens the core list (the films to watch first), and #videos/lessons has all films. With the video style Manim there is a
     third list with the short videos of the old site. The player is at the left, and the playlist is beside it. A video that ends starts
     the next one, in the same <video>, so full screen stays. Each video has its own address (#videos/<list>/<video>, or #videos/<video>).
     Each list keeps its last video (S.vk), and each video keeps its place (S.vat). */
  const VLISTS = { core: ["Core videos", "Watch these videos first. Each one explains an idea that the later lessons need."],
    lessons: ["Lesson videos", "Each lesson has one video with chapters. The videos play in course order, and the page keeps your place."],
    manim: ["Manim videos", "These are the first short videos of the lessons. They play in course order, and the page keeps your place."] };
  const vlist = (k) => (k === "core" ? CORE : k === "lessons" ? FILMS : MANIM);
  const span = (t) => { const m = Math.max(1, Math.round(t / 60)); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${m % 60} min`; };
  let vp = null;   // { k: the list, name, list, i: the video, slug: the video that the address names, pl: the player }
  function videosPage(cur) {
    let [, k, slug] = cur.split("/");
    if (k === "concept") k = "core";          // the address of the page before this one
    if (k && !VLISTS[k]) { slug = k.replace(/^concept-/, ""); k = CORE.some((v) => v.slug === slug) ? "core" : FILMS.some((v) => v.slug === slug) ? "lessons" : MANIM.some((v) => v.slug === slug) ? "manim" : ""; }
    if (!k || !vlist(k).length) k = manim() && MANIM.length ? "manim" : CORE.length ? "core" : FILMS.length ? "lessons" : "manim";
    const list = vlist(k), [name, say] = VLISTS[k];
    vp = { k, name, list, i: -1, slug, pl: null };
    const tabs = ["core", "lessons", ...(manim() || k === "manim" ? ["manim"] : [])].filter((x) => vlist(x).length);
    const title = (v) => { const same = MANIM.filter((x) => x.lid === v.lid); return L[v.lid].title + (k === "manim" && same.length > 1 ? ` (${same.indexOf(v) + 1} of ${same.length})` : ""); };
    list.forEach((v) => { v.name = title(v); });
    const pic = (v, c) => `<span class="${c}"><img src="${v.poster}" alt="" width="1280" height="720" loading="lazy" decoding="async"><span class="cvid__len tnum">${mmss(v.secs)}</span></span>`;
    const says = (v) => (k === "manim" ? v.title : v.claim) || "";
    const tick = (v) => `<button class="cvp__tick" type="button" data-watch="${esc(v.slug)}" aria-pressed="${watched(v.slug)}" aria-label="Watched: ${esc(v.name)}">${line('<path d="M20 6 9 17l-5-5"/>', 3, 14)}</button>`;
    const rows = list.map((v, i) => { const t = T[L[v.lid].track], head = !i || L[list[i - 1].lid].track !== t.id ? `<li class="cvp__sec"><small>Track ${t.idx}</small>${esc(t.title)}</li>` : "";
      return `${head}<li class="cvp__cell"><button class="cvp__item" type="button" data-act="v-play" data-i="${i}">${pic(v, "cvp__sthumb")}<span class="cvp__t"><b>${esc(v.name)}</b><span>${says(v)}</span></span></button>${tick(v)}</li>`; }).join("");
    const cards = list.map((v, i) => `<div class="cvp__cell"><button class="cvp__card" type="button" data-act="v-play" data-i="${i}" aria-label="Play ${esc(v.name)}, ${mmss(v.secs)}">${pic(v, "cvp__thumb")}<span class="cvp__meta"><b>${esc(v.name)}</b><span>${says(v)}</span></span></button>${tick(v)}</div>`).join("");
    return `<header class="vp-head"><div class="vp-top"><h1>${name}</h1>${tabs.length > 1 ? `<nav class="seg vp-switch" aria-label="Which videos">${tabs.map((x) => `<a href="#videos/${x}"${x === k ? ' aria-current="page"' : ""}>${VLISTS[x][0]}</a>`).join("")}</nav>` : ""}</div><p>${say}</p></header>
      <section class="cvp" aria-label="${name}"><div class="cvp__box" id="vpBox"><div class="cvp__main"><div class="cvid__frame" id="vpFrame"></div>
        <div class="cvp__head"><h2 class="cvp__now" id="vpNow" aria-live="polite"></h2><span id="vpWatch"></span></div><p class="cvp__claim" id="vpClaim"></p><a class="cvp__lesson" id="vpLesson" href="#">Open the lesson</a></div>
      <aside class="cvp__pl" aria-label="Playlist"><div class="cvp__plhead"><b>Playlist</b><span class="cvp__tools"><small id="vpPos" class="tnum"></small><button class="cvp__back" type="button" data-act="v-grid" aria-label="Show all as pictures" title="Show all as pictures">${icon.grid}</button></span></div>
        <ol class="cvp__list" id="vpList">${rows}</ol>
        <div class="cvp__total"><div><span class="label">All ${name.toLowerCase().replace("manim", "Manim")}</span><small id="vpSeen"></small></div><b class="tnum">${span(list.reduce((n, v) => n + v.secs, 0))}</b></div></aside></div>
      <div class="cvp__grid" id="vpGrid" hidden>${cards}</div></section>`;
  }
  function videosMount() {
    const { k, list } = vp, last = (S.vk || {})[k], at = (f) => list.findIndex(f);
    let i = vp.slug ? at((v) => v.slug === vp.slug) : -1;
    if (i < 0) i = at((v) => v.slug === last && !watched(v.slug));
    if (i < 0) i = at((v) => !watched(v.slug));
    vp.pl = player($("#vpFrame"), list.map((v) => itemOf(v, v.name)), { start: Math.max(0, i), onChange: videoNow });
    const v = vp.pl.video; let kept = 0;
    const keep = () => { const slug = v._cv.slug; S.vat = S.vat || {}; if (v.ended || v.currentTime > v.duration - 5) delete S.vat[slug]; else if (v.currentTime > 5) S.vat[slug] = Math.floor(v.currentTime); save(); };
    v.addEventListener("timeupdate", () => { if (!v.paused && Date.now() - kept > 3000) { kept = Date.now(); keep(); } });
    v.addEventListener("pause", () => { if (v.currentTime > 0) keep(); });
    // the place of the last visit: when the video starts, and not before, so the poster shows
    v.addEventListener("play", () => { const t = (S.vat || {})[v._cv.slug]; if (t && v.currentTime < 1 && !v._swap) { const go = () => { v.currentTime = t; }; if (v.readyState) go(); else v.addEventListener("loadedmetadata", go, { once: true }); } });
    v.addEventListener("error", () => toast("This video did not load. Press it in the list to try again."));
    watchUI();
  }
  function videoNow(i) {   // the player opened video i of the list
    const v = vp.list[i]; vp.i = i;
    S.vk = Object.assign(S.vk || {}, { [vp.k]: v.slug }); save();
    $("#vpNow").textContent = v.name; $("#vpClaim").innerHTML = (vp.k === "manim" ? v.title : v.claim) || ""; $("#vpLesson").href = "#" + v.lid; $("#vpWatch").innerHTML = watchBtn(v.slug);
    $("#vpPos").textContent = `${i + 1} of ${vp.list.length}`;
    history.replaceState(history.state, "", `#videos/${vp.k}/${v.slug}`);
    $$("#vpList [data-i]").forEach((b) => {
      const on = +b.dataset.i === i; b.classList.toggle("is-now", on); if (!on) return b.removeAttribute("aria-current");
      b.setAttribute("aria-current", "true");   // the list scrolls, and the page does not
      const box = $("#vpList"), lr = box.getBoundingClientRect(), br = b.getBoundingClientRect(); if (br.top < lr.top + 40 || br.bottom > lr.bottom) box.scrollTop += br.top - lr.top - (lr.height - br.height) / 2;
    });
  }
  function videoGrid(on) { $("#vpBox").hidden = on; $("#vpGrid").hidden = !on; if (on) { vp.pl.video.pause(); const c = $(`#vpGrid [data-i="${vp.i}"]`); if (c) c.focus(); } }
  /* ---------------- home ---------------- */
  function homePage() {
    const nx = nextUp(), l = nx ? L[nx] : null, done = doneCount();
    const pct = Math.round((done / ORDER.length) * 100);
    const seen = FILMS.filter((v) => watched(v.slug)).length;
    const bar = (n, of) => `<span class="pbar"><i style="width:${of ? (n / of) * 100 : 0}%"></i></span>`;
    const lessonsIn = (p) => p.tracks.reduce((n, id) => n + T[id].lessons.length, 0);
    return `
    <section class="hero2">
      <div class="hero2-text">
        ${C.eyebrow ? `<span class="eyebrow">${esc(C.eyebrow)}</span>` : ""}
        <h1>${esc(C.brand).replace(/(\S+)$/, "<mark>$1</mark>")}</h1>
        <p class="hero2-lede">${esc(C.lede || C.tagline)}</p>
        <div class="hero2-cta">
          ${l ? `<button class="btn" data-go="${l.id}">${done ? "Continue" : "Start"}: ${esc(l.title)}</button>` : `<button class="btn" data-go="plan">Every lesson is done: see your progress</button>`}
          <button class="btn ghost" data-go="home" data-sub="map">See the course map</button>
          ${C.setup && !S.seenSetup ? `<button class="btn ghost" data-go="setup">Set up the labs</button>` : ""}
        </div>
        <p class="hero2-note">${ORDER.length} lessons in ${C.tracks.length} tracks.${C.note ? " " + esc(C.note) : ""} Progress stays in this browser.</p>
      </div>
      ${C.keyfig ? `<figure class="keyfig"><div id="keyfig" role="img" aria-label="${esc(C.keyfig.alt)}"></div>${C.keyCaption ? `<figcaption>${esc(C.keyCaption)}</figcaption>` : ""}</figure>`
        : ""}
    </section>

    <section class="prog">
      <div class="prog-main"><h2>Your progress</h2>
        <div class="prog-big"><b class="tnum">${pct}%</b><span>${done} of ${ORDER.length} lessons done</span></div>${bar(done, ORDER.length)}</div>
      <div class="prog-side">
        ${FILMS.length ? `<button class="prog-row" data-go="videos"><span>Videos watched</span><b class="tnum">${seen} of ${FILMS.length}</b></button>${bar(seen, FILMS.length)}` : ""}
        <button class="prog-row" data-go="plan"><span>Move progress to another device</span><b>›</b></button>
      </div>
    </section>

    <section class="how2"><h2>How a lesson works</h2>
      <p class="sub">Every lesson has the same parts, so you always know where you are.</p>
      <ol class="how2-cards">
        <li><span class="n">1</span><b>Diagram</b><span>One picture of the whole lesson, step by step, with a voice</span></li>
        <li><span class="n">2</span><b>Watch</b><span>One video with a chapter for each part of the page</span></li>
        <li><span class="n">3</span><b>Read</b><span>Short parts, each with real output from a real run</span></li>
        <li><span class="n">4</span><b>Practice</b><span>Try-it boxes, then a lab with tests</span></li>
        <li><span class="n">5</span><b>Check</b><span>A short quiz at the end of each lesson and each track</span></li>
      </ol>
    </section>

    <section class="cmap" id="map"><h2>The course map</h2>
      <p class="sub">The roadmap shows the tracks in course order. The lessons of a track are on its two sides. Select a lesson to open it, or a track to see its overview.</p>
      <div class="mv" data-view="${S.mapview === "list" ? "list" : "road"}">
      <div class="mv-bar"><div class="mv-seg" role="group" aria-label="View of the map">
        <button type="button" class="tip" data-act="mapview" data-v="road" aria-pressed="${S.mapview !== "list"}" aria-label="Roadmap" data-tip="Roadmap">${icon.road}</button>
        <button type="button" class="tip" data-act="mapview" data-v="list" aria-pressed="${S.mapview === "list"}" aria-label="List" data-tip="List">${icon.toc}</button></div>
        <span class="rm-parts">${(PARTS.length ? PARTS : []).map((p, i) => `<span class="rm-chip" style="--stg:${PART_TINT[i % PART_TINT.length]}">${esc(p.title)}</span>`).join("")}</span></div>
      <div class="mv-road">${roadmap()}</div>
      <div class="mv-list">
      ${(PARTS.length ? PARTS : [{ idx: 0, title: "All tracks", short: "", tracks: C.tracks.map((t) => t.id) }]).map((p) => `
      <div class="cmap-part">
        <div class="cmap-head"><h3>${esc(p.title)}</h3><span class="lmeta">${lessonsIn(p)} lessons</span>${p.short ? `<p>${esc(p.short)}</p>` : ""}</div>
        <div class="cmap-rows">${p.tracks.map((id) => T[id]).map((t) => `<button class="cmap-row" data-go="track-${t.id}">
          <span class="tn">${pad(t.idx)}</span><span class="tt"><b>${esc(t.title)}</b><span>${esc(t.short)}</span></span>
          <span class="tc">${trackDone(t) ? `${trackDone(t)} of ${t.lessons.length}` : `${t.lessons.length} lessons`}</span></button>`).join("")}</div>
      </div>`).join("")}
      </div></div>
    </section>
    ${aboutBlock()}`;
  }

  /* The roadmap, as on AI Engineer from Zero: one line from Start to the end, a node for each track in course order, and
     the lessons of a track on its two sides (the first half on the left). The colour of a node is the tint of its part.
     Marks: done, and the next lesson (the one accent of the drawing). */
  const PART_TINT = ["#d6ecd2", "#d5e4f5", "#e6ddf4", "#f7ddcc", "#f5eab9", "#dbe9e6", "#efdbe6"];
  function roadmap() {
    const nx = nextUp(), parts = PARTS.length ? PARTS : [{ title: "", tracks: C.tracks.map((t) => t.id) }];
    const hours = (lids) => { const m = lids.reduce((n, id) => n + (L[id].minutes || 0), 0); return m ? ` · about ${m < 90 ? `${m} min` : `${Math.round(m / 60)} h`}` : ""; };
    const les = (id) => `<li><button class="rm-les${S.done[id] ? " is-done" : ""}${id === nx ? " is-next" : ""}" data-go="${id}"><span class="rm-no">${ORDER.indexOf(id) + 1}</span><span class="rm-t">${esc(L[id].title)}${S.done[id] ? '<span class="vh"> (done)</span>' : id === nx ? '<span class="vh"> (next lesson)</span>' : ""}</span></button></li>`;
    let h = `<span class="rm-pill">Start</span>`;
    parts.forEach((p, pi) => {
      if (p.title && parts.length > 1) h += `<span class="rm-pill rm-pill--part">${esc(p.title)}</span>`;
      p.tracks.map((id) => T[id]).forEach((t) => {
        const ls = t.lessons, half = Math.ceil(ls.length / 2), d = ls.filter((id) => S.done[id]).length;
        h += `<section class="rm-row${d && d === ls.length ? " is-done" : ""}" style="--stg:${PART_TINT[pi % PART_TINT.length]}">
          <ol class="rm-side rm-l">${ls.slice(0, half).map(les).join("")}</ol>
          <button class="rm-node" data-go="track-${t.id}"><span class="rm-k">Track ${pad(t.idx)}</span><b>${esc(t.title)}</b><small>${ls.length} lessons${hours(ls)}</small>${d ? `<span class="rm-prog">${d} of ${ls.length} done</span>` : ""}</button>
          <ol class="rm-side rm-r">${ls.slice(half).map(les).join("")}</ol></section>`;
      });
    });
    return `<p class="rm-legend" aria-label="Marks of the roadmap"><span class="rm-key rm-key--done">Done</span><span class="rm-key rm-key--next">Next lesson</span></p>
      <div class="rm" role="group" aria-label="Roadmap of the course">${h}<span class="rm-pill">Done</span></div>`;
  }

  /* About this course, as on AI Engineer from Zero: a list of short entries, each a term and its text (course.json "about") */
  function aboutBlock() {
    const A = C.about || [];
    if (!A.length) return "";
    return `<section class="about2" id="about" aria-labelledby="about-h"><h2 id="about-h">About this course</h2>
      <dl class="about">${A.map(([t, d]) => `<dt>${esc(t)}</dt><dd>${d}</dd>`).join("")}</dl></section>`;
  }


  // one column per course week, one row per study day; each dot is a lesson
  function weekPlate() {
    const weeks = totalWeeks(), days = pace(), sx = 36, sy = 24, x0 = 46, y0 = 30;
    const W = x0 + (weeks - 1) * sx + 20, H = y0 + (days - 1) * sy + 14;
    const nx = nextUp();
    let g = "";
    for (let w = 0; w < weeks; w++) g += `<text class="wk" x="${x0 + w * sx}" y="12" text-anchor="middle">${w + 1}</text>`;
    for (let d = 0; d < days; d++) g += `<text class="wk" x="0" y="${y0 + d * sy + 4}">D${d + 1}</text>`;
    ORDER.forEach((id, k) => {
      const x = x0 + Math.floor(k / days) * sx, y = y0 + (k % days) * sy;
      const st = S.done[id] ? "done" : id === nx ? "next" : "later";
      const mark = st === "done" ? `<circle r="3.6" fill="var(--ink)"/>` : st === "next" ? `<circle r="7.4" fill="none" stroke="var(--accent)" stroke-width="1.3" class="pulse"/><circle r="3.2" fill="var(--accent)"/>` : `<circle r="2.8" fill="var(--mark-off)"/>`;
      g += `<g transform="translate(${x} ${y})" data-go="${id}" role="link" aria-label="${wdLabel(id)}: ${esc(L[id].title)}"><title>${wdLabel(id)}: ${esc(L[id].title)}</title><circle r="11" fill="transparent"/>${mark}</g>`;
    });
    return `<svg class="plate-svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Course plan: ${doneCount()} of ${ORDER.length} lessons done">${g}</svg>`;
  }

  /* ---------------- lesson ---------------- */
  let pageState = {};
  const resetPageState = () => { pageState = { quiz: {}, hints: {}, tab: {}, retry: {} }; };
  resetPageState();

  // The page of a lesson, top to bottom: the head, the lesson diagram (the stage), the lesson video, the parts (each one with its chapter of
  // the video, the text, the figure, the box to do and the question of the next part), the practice, the recap (folded) and the end card.
  // A record with no film, or with no "next", gives the same page without these blocks.
  const doneBtn = (id) => { const on = isDone(id); return `<button class="donebtn" type="button" data-act="toggle-done" data-id="${id}" aria-pressed="${on}"><span class="donebtn__box" aria-hidden="true">${icon.tick}</span><span class="donebtn__t">${on ? "Done" : "Mark as done"}</span></button>`; };
  const khead = (ic, title, small = "") => `<span class="khead__icon" aria-hidden="true">${ic}</span><span class="khead__title">${title}</span>${small ? `<small>${small}</small>` : ""}`;
  const block = (id, ic, title, body, small) => `<section class="block" id="${id}"><div class="khead">${khead(ic, title, small)}</div>${body}</section>`;
  const foldBlock = (id, ic, title, body, small) => `<details class="block fold" id="${id}"><summary class="khead">${khead(ic, title, small)}</summary>${body}</details>`;
  const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
  const tocHead = () => `<aside class="toc" aria-label="On this page"><button class="toc-rail" data-act="toc-toggle" aria-label="Show the contents of this page"><span>On this page</span></button>
      <div class="toc-body"><div class="toc-h"><b>On this page</b><div class="rail-btns"><button class="railbtn" data-act="toc-all" data-open="1" aria-label="Expand all" title="Expand all">${icon.openall}</button><button class="railbtn" data-act="toc-all" data-open="0" aria-label="Collapse all" title="Collapse all">${icon.shutall}</button><button class="railbtn toc-x" data-act="toc-toggle" aria-label="Hide the contents of this page" title="Hide">${icon.tfold}</button></div></div>`;
  function tocFold(li, open) { const b = $('[data-act="toc-fold"]', li); if (!b) return; li.classList.toggle("is-shut", !open); b.setAttribute("aria-expanded", String(open)); b.title = open ? "Hide the parts" : "Show the parts"; }

  function lessonPage(l) {
    const t = T[l.track];
    const i = ORDER.indexOf(l.id);
    const prev = i > 0 ? L[ORDER[i - 1]] : null, next = i < ORDER.length - 1 ? L[ORDER[i + 1]] : null;
    const arrow = (x, k, ic) => (x ? `<a class="lnav__btn" href="#${x.id}" rel="${k}" aria-label="${k === "prev" ? "Previous" : "Next"} lesson: ${esc(x.title)}" title="${esc(x.title)}">${ic}</a>` : `<span class="lnav__btn" aria-disabled="true">${ic}</span>`);
    const top = `<div class="head__top"><div class="crumb"><button data-go="track-${t.id}">Track ${t.idx} · ${esc(t.title)}</button> / Lesson ${i + 1}</div><span class="lnav">${arrow(prev, "prev", icon.left)}${arrow(next, "next", icon.right)}</span>${doneBtn(l.id)}</div><h1>${esc(l.title)}</h1>`;
    if (!l.ready) return `<div class="lgrid no-toc"><article class="pending"><header class="lhead">${top}<p class="lead">This lesson is not ready. It comes here, at the same address.</p></header>${pager(prev, next)}${footLine()}</article></div>`;
    const n = l.sections ? l.sections.length : 0;
    const head = `<header class="lhead">${top}<p class="tags">${[l.minutes ? `${l.minutes} min` : "", l.level || "", n ? plural(n, "part") : ""].filter(Boolean).map((x) => `<span>${x}</span>`).join("")}</p>
        ${l.lead ? `<p class="lead">${l.lead}</p>` : ""}<p class="goal">${l.goal}</p>${l.sections && l.listen ? listenBlock(l) : ""}</header>`;
    if (l.remote && !l.sections) {
      loadLesson(l);
      return `<div class="lgrid no-toc"><article>${head}<p class="label" role="status">${l.failed ? "The lesson did not load. Look at your connection, then load the page again." : "The lesson loads…"}</p></article></div>`;
    }
    // A block puts [id, label, number] in toc; group() closes a group and moves its blocks to contents
    let toc = [];
    const contents = [];
    const group = (id, title, meta, body, fold) => {
      if (!body) return "";
      contents.push({ id, title, items: toc }); toc = [];
      const hd = `<h2 class="group__title" id="${id}-h">${title}</h2><span class="group__meta">${meta.filter(Boolean).join(" · ")}</span>`;
      return fold ? `<details class="group group--fold" id="${id}"${S.recapOpen ? " open" : ""}><summary class="group__head">${hd}<span class="group__chev" aria-hidden="true"></span></summary><div class="group__body">${body}</div></details>`
        : `<section class="group" id="${id}" aria-labelledby="${id}-h"><div class="group__head">${hd}</div>${body}</section>`;
    };
    let h = "";

    // ---- the lesson diagram and the video
    let opening = "";
    if (l.stage && window.JWStage) { contents.push(["stage", "Lesson diagram"]); opening += `<div id="stage" data-stage="${l.id}"></div>`; }
    if (showFilm(l)) { contents.push(["film", "Lesson video", '<span class="tn-play">▶</span>']); opening += filmBlock(l); }
    else if (l.film) opening += vswap("iso", "Show the lesson video, with a chapter for each part");

    // ---- the lesson: what comes before it, then the parts
    if (l.opening) h += `<section class="lsec opening"><div class="prose">${l.opening}</div></section>`;
    if (l.warmup || (l.before && l.before.length)) {
      toc.push(["ready", "Before you start"]);
      const b = l.before || [];
      h += foldBlock("ready", icon.kpin, "Before you start", `${b.length ? `<ul class="before">${b.map((x) => `<li><button class="linkish" data-go="${x.id}">${esc(x.title)}</button><span>${x.idea}</span></li>`).join("")}</ul>` : ""}
        ${l.warmup ? `<p class="ksub">A guess, with no score</p>${mcqCard(l.warmup, "w:" + l.id, 0, { warm: true })}` : ""}`, [b.length ? plural(b.length, "idea") : "", l.warmup ? "1 guess" : ""].filter(Boolean).join(" · "));
    }
    const pic = Math.max(1, Math.min(n, l.analogy_part || 1)) - 1;
    l.sections.forEach((s, si) => {
      toc.push([`s${si}`, s.h, si + 1]);
      const [text, act] = splitNext(s.html), last = si === n - 1;
      const [say, ask, to] = last ? (l.lab ? ["Now do it yourself", l.lab.title, "lab"] : ["", "", ""]) : ["Next question", s.next, `s${si + 1}`];
      h += `<section class="lsec" id="s${si}"><h3 class="part__h"><span class="no" aria-hidden="true">${si + 1}</span><span>${s.h}</span></h3>
        ${!si && s.q ? `<p class="part__q">${s.q}</p>` : ""}
        ${showFilm(l) ? filmSlot(l, si) : ""}${secVid(l, s) ? videoFig(s.video) : ""}
        ${s.zoom ? zoomBox(s.zoom) : ""}
        <div class="prose">${text}</div>
        ${s.aside ? callout("aside", s.aside.title || "A question that you can have now", s.aside.html) : ""}
        ${s.uml ? figBlock(s.uml, si, "UML") : ""}
        ${s.figure ? figBlock(s.figure, si) : ""}
        ${s.sim ? `<div class="sim" data-sim="${l.id}-${si}"></div>` : ""}
        ${act ? `<div class="prose">${act}</div>` : ""}
        ${si === pic && l.analogy ? callout("analogy", "Picture it", l.analogy) : ""}
        ${s.try ? tryIt(s.try) : ""}
        ${s.refs && s.refs.length ? `<div class="refs">${s.refs.map((r) => `<a href="${esc(r.url)}" target="_blank" rel="noopener">${r.title}</a>`).join("")}</div>` : ""}
        ${ask ? `<button class="nextq" type="button" data-act="scroll" data-id="${to}"><small>${say}</small><b><span>${ask}</span></b><i>${icon.down}</i></button>` : ""}
      </section>`;
    });
    const lesson = group("g-lesson", "Lesson", [plural(n, "part")], h);

    // ---- the practice
    h = "";
    if (l.compare) {
      toc.push(["compare", "Comparison"]);
      if (l.compare.rows) h += block("compare", icon.kcmp, "Comparison", `<h3>${l.compare.title}</h3><div class="prose"><div class="tablewrap"><table><thead><tr>${l.compare.head.map((x) => `<th>${x}</th>`).join("")}</tr></thead><tbody>${l.compare.rows.map((r) => `<tr>${r.map((x) => `<td>${x}</td>`).join("")}</tr>`).join("")}</tbody></table></div>${l.compare.note}</div>`);
      else h += block("compare", icon.kcmp, "Java and Kotlin, side by side", `<h3>${l.compare.title}</h3>
        <div class="cmp">${codePair({ lang: "java", html: l.compare.java.html, title: l.compare.java.title, alt: { lang: "kotlin", html: l.compare.kotlin.html, title: l.compare.kotlin.title } }, l.compare.java.title, true)}
        <div class="prose">${l.compare.note}</div></div>`);
    }
    if (l.worked) {
      toc.push(["worked", "Worked example"]);
      h += block("worked", icon.kpen, "Worked example", `<h3>${l.worked.title}</h3><ol class="worked">
        ${l.worked.steps.map((s) => `<li><div class="prose">${s.say}</div>${s.code ? prePair({ lang: s.lang, html: s.code }, s.alt) : ""}</li>`).join("")}</ol>`);
    }
    if (l.mistake || l.world) {
      toc.push(["mistake", l.mistake ? "Common mistake" : "At work"]);
      h += `<section class="block" id="mistake">${l.mistake ? callout("mistake", "Common mistake", l.mistake, icon.kwarn) : ""}${l.world ? callout("world", "At work", l.world, icon.kwork) : ""}</section>`;
    }
    if (l.lab) {
      toc.push(["lab", "Your lab"]);
      const shown = pageState.hints[l.id] || 0;
      const lb = l.lab;
      h += block("lab", icon.ktarget, "Your lab", `<h3>${lb.title}</h3>
        ${lb.files.length ? `<div class="files">${lb.files.map((f) => `<span>${esc(f)}</span>`).join("")}</div>` : ""}
        ${lb.run ? codeBox({ html: lb.runHtml || esc(lb.run), lang: "bash", run: "", shell: lb.shell }, "Run it") : ""}
        <ol class="prose">${lb.steps.map((s) => `<li>${s}</li>`).join("")}</ol>
        ${lb.hints.slice(0, shown).map((x, k) => `<div class="hint"><span class="label">Hint ${k + 1}</span>${x}</div>`).join("")}
        ${shown < lb.hints.length ? `<div class="row"><button class="pbtn" data-act="hint" data-id="${l.id}">${shown ? "Show one more hint" : "Show a hint"}</button></div>` : ""}
        <p class="prose donewhen"><b>Done when:</b> ${lb.done}</p>`, `about ${lb.minutes} min${labOf(lb) ? " · " + esc(labOf(lb)) : ""}`);
    }
    if (l.drill) {
      toc.push(["drill", "From memory"]);
      h += block("drill", icon.kmind, "From memory", `<h3>${l.drill.title}</h3><div class="prose">${l.drill.prompt}</div>
        <details class="reveal"><summary>Show the answer</summary><div class="reveal-body">${codePair(l.drill.answer, "Answer")}</div></details>`, `${l.drill.minutes} min`);
    }
    if (l.explain) {
      toc.push(["explain", "Explain it back"]);
      h += block("explain", icon.ktalk, "Explain it back", `<div class="prose"><p>${l.explain.prompt}</p></div>
        <textarea class="field" id="explain-${l.id}" rows="4" data-explain="${l.id}" aria-label="Your explanation" placeholder="Write it in your own words. It stays in this browser.">${esc(S.explain[l.id] || "")}</textarea>
        <details class="reveal"><summary>Compare with a model answer</summary><div class="reveal-body"><div class="prose">${l.explain.answer}</div></div></details>`);
    }
    if (l.interview && l.interview.length) {
      toc.push(["interview", "In an interview"]);
      h += foldBlock("interview", icon.ktalk, "In an interview", `<div class="stack">${l.interview.map((x) => `<details class="reveal"><summary>${x.q}</summary><div class="reveal-body"><div class="prose">${x.a}</div></div></details>`).join("")}</div>`, plural(l.interview.length, "question"));
    }
    if (l.quiz.length) {
      toc.push(["quiz", "Assessment"]);
      h += foldBlock("quiz", icon.kask, "Assessment", `<p class="note">${Math.ceil(l.quiz.length * 0.8)} right answers mark the lesson as done.</p>${quizBlock(l.quiz, l.id, "lesson")}`, plural(l.quiz.length, "question"));
    }
    const practice = group("g-practice", "Practice", [l.worked ? "1 worked example" : "", l.lab ? "1 lab" : "", l.quiz.length ? plural(l.quiz.length, "question") : ""], h);

    // ---- the recap and the references, folded
    h = "";
    if (l.recap.length) { toc.push(["recap", "Recap"]); h += block("recap", icon.klist, "Recap", `<ul class="checks">${l.recap.map((r) => `<li>${icon.tick}<span>${r}</span></li>`).join("")}</ul>`); }
    if (l.terms.length) { toc.push(["terms", "Key terms"]); h += block("terms", icon.kbook, "Key terms", `<dl class="terms">${l.terms.map((x) => `<div><dt>${x.term}</dt><dd>${x.plain}</dd></div>`).join("")}</dl>`); }
    if (l.commands && l.commands.length) {
      toc.push(["commands", "Commands"]);
      h += block("commands", icon.kterm, "Commands of this lesson", `<div class="prose"><div class="tablewrap"><table><thead><tr><th>Command</th><th>What it does</th></tr></thead><tbody>${l.commands.map((x) => `<tr><td><code>${esc(x.cmd)}</code></td><td>${x.what}</td></tr>`).join("")}</tbody></table></div></div>`);
    }
    if (l.deeper || l.sources.length) {
      const name = !l.deeper ? "Sources" : l.sources.length ? "Go deeper and sources" : "Go deeper";
      toc.push(["deeper", name]);
      h += block("deeper", icon.klink, name, `${l.deeper ? `<div class="prose">${l.deeper.html}</div>` : ""}
        ${l.sources.length ? `<ul class="prose sources">${l.sources.map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${s.title}</a></li>`).join("")}</ul>` : ""}`);
    }
    const recap = group("g-recap", "Recap and references", [l.recap.length ? plural(l.recap.length, "recap point") : "", l.terms.length ? plural(l.terms.length, "term") : "", l.sources.length ? plural(l.sources.length, "source") : ""], h, true);

    // ---- the end: what comes next (the last part of the record says it), the end card, the pager
    const last = l.sections[n - 1] || {}, after = l.closing || (last.next ? `<p>${last.next}</p>` : "");
    const end = `${after ? `<div class="prose nextlesson">${after}</div>` : ""}
      <section class="endcard" aria-labelledby="end-h"><div><h2 class="group__title" id="end-h">End of the lesson</h2><p>When you finish this lesson, mark it as done. The course contents then show a check mark next to it.</p></div>${doneBtn(l.id)}</section>
      ${pager(prev, next)}${footLine()}`;
    const item = ([id, label, no]) => `<li data-toc="${id}"><button data-act="scroll" data-id="${id}"><span class="tn tnum">${no || "•"}</span><span>${label}</span></button></li>`;
    return `<div class="lgrid"><article>${head}${opening}${lesson}${practice}${recap}${end}</article>
      ${tocHead()}<ul>${contents.map((c) => (c.items ? `<li class="toc-g"><button class="toc-gh" data-act="scroll" data-id="${c.id}">${c.title}</button><button class="railbtn toc-tog" data-act="toc-fold" aria-expanded="true" aria-label="${c.title}" title="Hide the parts">${icon.chev}</button><ul>${c.items.map(item).join("")}</ul></li>` : item(c))).join("")}</ul></div></aside></div>`;
  }
  // the web build ships lesson bodies as separate files (lessons/<id>.json); the preview inlines them
  const loading = {};
  function loadLesson(l) {
    if (loading[l.id]) return;
    loading[l.id] = fetch(`lessons/${l.id}.json`).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then((b) => { Object.assign(l, b); if (route() === l.id) render(true); })
      .catch((e) => { if (l.sections) throw e; l.failed = true; delete loading[l.id]; if (route() === l.id) render(true); });
  }
  const figBlock = (f, si, tag) => (f.title
    ? `<figure class="fig2${tag ? " uml" : ""}"><div class="ft">${tag ? `<b>${tag}</b>` : ""}<span>${f.title}</span></div>${f.lead ? `<p class="fl">${f.lead}</p>` : ""}
        <div class="svg wide">${figTint(f.svg)}</div><div class="svg phone">${figTint(f.phone || f.svg)}</div>${f.legend ? `<ol class="o-legend">${f.legend.map((x) => `<li${x.on ? ' class="is-on"' : ""}><i>${x.n}</i>${x.text}</li>`).join("")}</ol>` : ""}<figcaption>${f.caption}</figcaption></figure>`
    : `<figure class="fig"><div class="svg">${f.svg}</div><figcaption>${f.caption}</figcaption></figure>`);
  // A picture that the reader goes into. Each stop has a view: the picture moves there, the names stay about the same size, and the text under it says what the thing is.
  // A press on a name or on a thing in the picture goes there. With "less motion" it changes at once.
  const zoomBox = (z) => `<figure class="fig2 zoom" data-at="0"><div class="ft"><span>${z.title}</span></div><p class="fl">${z.lead}</p>
        ${["wide", "phone"].map((k) => `<div class="svg ${k}" data-views='${esc(JSON.stringify(z[k].views))}'>${z[k].svg}</div>`).join("")}
        <div class="zstops" role="group" aria-label="Go to">${z.stops.map((q, i) => `<button data-act="zoom" data-k="${i}" data-z="${q.id}" aria-pressed="${!i}">${q.sign}<span>${q.name}</span></button>`).join("")}</div>
        <div class="zsay" aria-live="polite">${z.stops.map((q, i) => `<div${i ? " hidden" : ""}><p>${q.text}</p>${q.cmd ? `<div class="codebox"><pre><code>${q.cmd}</code></pre></div>` : ""}</div>`).join("")}</div>
        <figcaption>${z.caption}</figcaption></figure>`;
  function zoomTo(fig, k) {
    const all = [...fig.querySelectorAll(".zstops button")], id = all[k].dataset.z; fig.dataset.at = k;
    all.forEach((b, i) => b.setAttribute("aria-pressed", i === k)); fig.querySelectorAll(".zsay > div").forEach((d, i) => { d.hidden = i !== k; });
    fig.querySelectorAll(".svg").forEach((box) => {
      const svg = box.querySelector("svg"), views = JSON.parse(box.dataset.views), F = views.cluster, asp = F[2] / F[3];
      // the view with some space around it, in the shape of the frame
      let [x, y, w, h] = views[id]; const pad = id === "cluster" ? 0 : Math.max(w, h) * .07; x -= pad; y -= pad; w += 2 * pad; h += 2 * pad;
      const W = Math.min(F[2], Math.max(w, h * asp)), H = W / asp, inside = (q, a, b, len) => Math.min(Math.max(q, a), a + b - len), to = [inside(x + w / 2 - W / 2, F[0], F[2], W), inside(y + h / 2 - H / 2, F[1], F[3], H), W], from = svg.zv || [F[0], F[1], F[2]];
      const set = (v) => { svg.zv = v; svg.setAttribute("viewBox", [v[0], v[1], v[2], v[2] / asp].map((q) => q.toFixed(2)).join(" ")); svg.style.setProperty("--zs", Math.pow(v[2] / F[2], .62).toFixed(3)); };
      // the thing and what is in it stay strong, the rest gets paler
      const near = { cluster: "g", node: '[data-in~="n0"]', kubelet: '[data-z="kubelet"][data-in~="n0"], [data-z="node"][data-in~="n0"]', pod: '[data-in~="p0"]', container: '[data-in~="p0"]', plane: '[data-z="plane"]' }[id];
      svg.querySelectorAll("[data-z]").forEach((g) => { g.classList.toggle("is-off", !g.matches(near)); g.classList.toggle("is-at", id !== "cluster" && g.dataset.z === id && g.matches(near)); });
      cancelAnimationFrame(svg.zf);
      if (matchMedia("(prefers-reduced-motion: reduce)").matches || !box.offsetWidth) { set(to); return; }
      const t0 = performance.now(), ms = 1000, r = to[2] / from[2], fx = Math.abs(r - 1) < .001 ? null : [(to[0] - from[0] * r) / (1 - r), (to[1] - from[1] * r) / (1 - r)];
      const step = (t) => { const f = Math.min(1, (t - t0) / ms), e = f * f * f * (f * (6 * f - 15) + 10), w1 = from[2] * Math.pow(r, e), g = fx ? (w1 - from[2]) / (to[2] - from[2]) : e; set([from[0] + (to[0] - from[0]) * g, from[1] + (to[1] - from[1]) * g, w1]); if (f < 1) svg.zf = requestAnimationFrame(step); };
      svg.zf = requestAnimationFrame(step);
    });
  }
  // a part can end with one "Next action" line; it goes after the figure and before the box to do
  const splitNext = (html) => { const k = html.lastIndexOf('<p class="nextact">'); return k < 0 ? [html, ""] : [html.slice(0, k), html.slice(k)]; };
  const callout = (kind, title, html, ic = "") => `<aside class="call ${kind}"><span class="label">${ic}${title}</span><div class="prose">${html}</div></aside>`;
  // "You should see:" stands in the first line of the answer
  const seeIt = (html) => (/^\s*<p>/.test(html) ? html.replace(/<p>/, "<p><b>You should see:</b> ") : `<p><b>You should see:</b></p>${html}`);
  function tryIt(t) {
    return `<aside class="tryit"><div class="th"><span class="mins">Try it · ${t.minutes} min</span><b>${t.title}</b></div>
      <ol class="prose">${t.steps.map((s) => `<li>${s}</li>`).join("")}</ol>
      ${t.guard ? `<p class="guard">${t.guard}</p>` : ""}${t.code ? codePair(t.code) : ""}
      ${t.code && t.code.file ? `<span class="label">In the repo: ${esc(t.code.file)}${t.code.alt && t.code.alt.file ? ` and ${esc(t.code.alt.file)}` : ""}</span>` : ""}
      ${t.expect ? `<div class="expect"><div class="prose">${seeIt(t.expect)}</div></div>` : ""}</aside>`;
  }
  function pager(prev, next) {
    const card = (l, k, dir) => `<a class="pager__card pager__card--${k}" href="#${l.id}" rel="${k}"><span class="pager__dir">${dir}</span><span class="pager__title"><span class="pager__num tnum">${ORDER.indexOf(l.id) + 1}</span><span>${esc(l.title)}</span></span></a>`;
    return `<nav class="pager" aria-label="Previous and next lesson">${prev ? card(prev, "prev", `${icon.left}Previous lesson`) : '<span class="pager__gap"></span>'}${next ? card(next, "next", `Next lesson${icon.right}`) : '<span class="pager__gap"></span>'}</nav>`;
  }
  // the contents of the page mark the last block that starts above the reading line, under the top bar. The first block of
  // a group starts at the name of the group. At the end of the page the last block is marked, also when it is short.
  let tocMarks = [], tocFrame = 0;
  function watchToc() {
    tocMarks = $$(".toc [data-toc]").map((li) => ({ li, el: document.getElementById(li.dataset.toc) })).filter((m) => m.el);
    $$(".toc .toc-g").forEach((g) => { const m = tocMarks.find((x) => x.li === $("li", g)); if (m) m.el = document.getElementById($("[data-id]", g).dataset.id) || m.el; });
    tocSpy();
  }
  function tocSpy() {
    if (!tocFrame) tocFrame = requestAnimationFrame(() => {
      tocFrame = 0;
      const toc = $(".toc");
      if (!toc || !tocMarks.length) return;
      const line = Math.max(0, $(".top").getBoundingClientRect().bottom) + 64, end = scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      const seen = tocMarks.filter((m) => !m.el.closest("details:not([open]) > :not(summary)"));   // a block in a closed fold is not on the screen
      const above = seen.filter((m) => m.el.getBoundingClientRect().top <= line);
      const now = (end ? seen[seen.length - 1] : above.pop()) || tocMarks[0];
      if (now.li.classList.contains("on")) return;
      tocMarks.forEach((m) => { m.li.classList.toggle("on", m === now); $("button", m.li).setAttribute("aria-current", String(m === now)); });
      // when the contents are higher than the window, they follow the mark
      const box = toc.getBoundingClientRect(), r = now.li.getBoundingClientRect();
      if (r.top < box.top || r.bottom > box.bottom) toc.scrollTop += r.top - box.top - box.height / 2;
    });
  }
  // a side column shows its scroll bar only while it scrolls
  const barTimers = new WeakMap();
  document.addEventListener("scroll", (ev) => {
    const el = ev.target;
    if (el === document) return tocSpy();
    if (!el.matches(".side, .toc")) return;
    el.classList.add("is-scrolling"); clearTimeout(barTimers.get(el));
    barTimers.set(el, setTimeout(() => el.classList.remove("is-scrolling"), 900));
  }, { capture: true, passive: true });

  /* ---------------- quiz ---------------- */
  // key: lesson id, or "t:<track>" for a track quiz
  function mcqCard(q, key, qi, opt = {}) {
    const st = pageState.quiz[key] || (pageState.quiz[key] = {});
    const pick = st[qi];
    const answered = pick !== undefined;
    const src = q.from && L[q.from] ? `<span class="tag from">From: ${esc(L[q.from].title)}</span>` : "";
    const tags = src + (opt.lessonTag || "");
    return `<div class="qcard ${opt.num ? "numbered" : ""}" id="q-${esc(key)}-${qi}">
      <div class="qhead">${opt.num ? `<span class="qno" aria-label="Question ${qi + 1}">${qi + 1}</span>` : ""}<div class="q prose full">${q.q}${tags ? `<span class="qtags">${tags}</span>` : ""}</div></div>
      <div class="opts" role="radiogroup" aria-label="Answers">${q.options.map((o, k) => {
        const cls = answered ? (k === q.answer ? "right" : k === pick ? "wrong" : "fade") : "";
        const state = answered ? (k === q.answer ? (k === pick ? ", your answer, right" : ", the right answer") : k === pick ? ", your answer, wrong" : "") : "";
        return `<button class="opt ${cls}" role="radio" aria-checked="${k === pick}" data-act="answer" data-key="${esc(key)}" data-qi="${qi}" data-k="${k}" ${answered ? "disabled" : ""}><span class="ring" aria-hidden="true"></span><span class="ot">${o}<span class="sr">${state}</span></span></button>`;
      }).join("")}</div>
      ${answered ? `<div class="why"><b>${pick === q.answer ? (opt.warm ? "Good guess." : "Right.") : opt.warm ? "Not quite. The right answer is marked." : "Not this one. The right answer is marked."}</b> ${q.why}${opt.warm ? " Keep it in mind as you read." : ""}</div>` : ""}
    </div>`;
  }
  function quizBlock(qs, key, kind) {
    const st = pageState.quiz[key] || (pageState.quiz[key] = {});
    const retryKey = key + ":retry";
    const n = qs.length;
    const answered = qs.filter((_, i) => st[i] !== undefined).length;
    const right = qs.filter((q, i) => st[i] === q.answer).length;
    let h = `<div class="quiz">${qs.map((q, i) => mcqCard(q, key, i, { num: true })).join("")}`;
    if (answered === n) {
      const missed = qs.map((q, i) => (st[i] !== q.answer ? i : -1)).filter((i) => i >= 0);
      const need = Math.ceil(n * 0.8);
      h += `<div class="score"><div><span class="label">Score</span><div><b class="tnum">${right} / ${n}</b></div></div>
        <div class="note">${missed.length ? `Missed ${missed.length}. Try them once more below while the explanation is fresh.` : "All right. Clean."}${kind === "lesson" ? (right >= need ? " The lesson is marked done." : ` You need ${need} to mark the lesson done. Reread the sections behind the ones you missed, then retake it.`) : ""}</div>
        <button class="btn ghost sm" data-act="retake" data-key="${esc(key)}">Retake</button></div>`;
      if (missed.length) {
        const rs = pageState.quiz[retryKey] || (pageState.quiz[retryKey] = {});
        h += `<span class="label">Once more, the ones you missed</span>` + missed.map((i) => mcqCard(qs[i], retryKey, i, { num: true })).join("");
        void rs;
      }
    }
    return h + "</div>";
  }
  function onAnswer(key, qi, k) {
    const base = key.replace(/:retry$/, "");
    const st = pageState.quiz[key] || (pageState.quiz[key] = {});
    if (st[qi] !== undefined) return;
    st[qi] = k;
    const again = () => (key.startsWith("t:") ? render(true) : repaint([key.startsWith("w:") ? "ready" : "quiz"]));
    if (key.startsWith("w:") || key.endsWith(":retry")) return again();
    let qs, cardKey;
    if (key.startsWith("t:")) { qs = T[key.slice(2)].quiz; cardKey = key.slice(2); }
    else { qs = L[key].quiz; cardKey = key; }
    if (qs && qs.every((_, i) => st[i] !== undefined)) {
      const right = qs.filter((q, i) => st[i] === q.answer).length;
      if (key.startsWith("t:")) { S.tquiz[cardKey] = Math.max(S.tquiz[cardKey] || 0, right); }
      else {
        S.quiz[key] = Math.max(S.quiz[key] || 0, right);
        if (right >= Math.ceil(qs.length * 0.8) && !S.done[key]) { S.done[key] = new Date().toISOString(); logDay("l"); toast("Lesson done."); doneUI(key); sidebar(route()); }
      }
    }
    save();
    void base;
    again();
  }

  /* ---------------- interleaving simulator ---------------- */
  const sims = {};
  function simFind(id) { const [lid, si] = [id.slice(0, id.lastIndexOf("-")), +id.slice(id.lastIndexOf("-") + 1)]; return L[lid] && L[lid].sections[si] && L[lid].sections[si].sim; }
  function simReset(id) {
    const def = simFind(id);
    sims[id] = { vars: Object.assign({}, def.vars), locks: Object.fromEntries((def.locks || []).map((k) => [k, null])), th: def.threads.map(() => ({ pc: 0, regs: {}, done: false })), log: [] };
    return sims[id];
  }
  function simBlocked(def, st, ti) {
    const t = st.th[ti]; if (t.done) return null;
    const s = def.threads[ti].steps[t.pc];
    return s.op === "lock" && st.locks[s.lock] !== null && st.locks[s.lock] !== ti ? s.lock : null;
  }
  function simStep(id, ti) {
    const def = simFind(id); const st = sims[id] || simReset(id); const t = st.th[ti];
    if (t.done || simBlocked(def, st, ti)) return;
    const s = def.threads[ti].steps[t.pc];
    let note = "";
    switch (s.op) {
      case "read": t.regs[s.reg] = st.vars[s.var]; note = `${s.reg} = ${t.regs[s.reg]}`; break;
      case "add": t.regs[s.reg] = (t.regs[s.reg] || 0) + s.n; note = `${s.reg} = ${t.regs[s.reg]}`; break;
      case "write": st.vars[s.var] = t.regs[s.reg]; note = `${s.var} = ${st.vars[s.var]}`; break;
      case "set": st.vars[s.var] = s.n; note = `${s.var} = ${s.n}`; break;
      case "lock": st.locks[s.lock] = ti; note = `holds ${s.lock}`; break;
      case "unlock": if (st.locks[s.lock] === ti) st.locks[s.lock] = null; note = `released ${s.lock}`; break;
      case "check": if (st.vars[s.var] !== s.eq) { note = `${s.var} is ${st.vars[s.var]}, skip`; t.pc = def.threads[ti].steps.length - 1; } else note = "true"; break;
      default: break;
    }
    st.log.push(`${def.threads[ti].name}: ${s.code}${note ? `  → ${note}` : ""}`);
    t.pc++; if (t.pc >= def.threads[ti].steps.length) t.done = true;
  }
  function simRender(el) {
    const id = el.dataset.sim; const def = simFind(id); if (!def) return;
    const st = sims[id] || simReset(id);
    const all = st.th.every((t) => t.done);
    const dead = !all && st.th.every((t, i) => t.done || simBlocked(def, st, i));
    const goalHit = def.goal && all && st.vars[def.goal.var] === def.goal.eq;
    let msg = "", cls = "";
    if (dead) { msg = "Deadlock. Every thread that is still running waits for a lock another thread holds. Nothing can move."; cls = "dead"; }
    else if (goalHit) { msg = def.goal.say; cls = "win"; }
    else if (all) { msg = `Finished with ${Object.entries(st.vars).map(([k, v]) => `${k} = ${v}`).join(", ")}.${def.goal ? " Reset and try another order." : ""}`; }
    else msg = def.intro;
    el.innerHTML = `<div class="simh"><span class="label">Interactive · you are the scheduler</span><b>${esc(def.title)}</b></div>
      <div class="state"><span>shared:</span>${Object.entries(st.vars).map(([k, v]) => `<span>${esc(k)} = <b>${esc(v)}</b></span>`).join("")}
        ${Object.entries(st.locks).map(([k, v]) => `<span>${esc(k)}: <b>${v === null ? "free" : esc(def.threads[v].name)}</b></span>`).join("")}</div>
      <div class="threads">${def.threads.map((t, ti) => {
        const ts = st.th[ti]; const blk = simBlocked(def, st, ti);
        return `<div class="th"><div class="tname"><span>${esc(t.name)}</span>
          <button class="btn sm ${ts.done ? "ghost" : ""}" data-act="sim-step" data-id="${id}" data-ti="${ti}" ${ts.done || blk ? "disabled" : ""}>${ts.done ? "done" : blk ? `waits for ${esc(blk)}` : "Run next line"}</button></div>
          <ol>${t.steps.map((s, k) => `<li class="${k < ts.pc ? "ran" : k === ts.pc && !ts.done ? "next" : ""}">${esc(s.code)}</li>`).join("")}</ol>
          <div class="regs">${Object.keys(ts.regs).length ? "local: " + Object.entries(ts.regs).map(([k, v]) => `${esc(k)} = ${esc(v)}`).join(", ") : ""}</div></div>`;
      }).join("")}</div>
      <div class="msg ${cls}"><span>${esc(msg)}</span><button class="btn ghost sm" data-act="sim-reset" data-id="${id}">Reset</button></div>
      ${st.log.length ? `<div class="log">${st.log.map(esc).join("<br>")}</div>` : ""}`;
  }

  /* ---------------- track ---------------- */
  function trackPage(t) {
    const best = S.tquiz[t.id];
    return `<header class="lhead"><div class="crumb"><span class="label">${trackTag(t)} · ${t.lessons.length} lessons</span></div>
      <h1>${esc(t.title)}</h1><p class="goal">${esc(t.short)}</p>${cells(t.lessons, true)}</header>
      ${t.intro ? `<div class="prose intro">${t.intro}</div>` : ""}
      <section class="block flush"><span class="label">Lessons</span><div class="plan-list">
        ${t.lessons.map((id) => { const l = L[id]; return `<div class="pr"><span class="d">${wdShort(id)}</span><i class="cell ${cellState(id)}"></i><button data-go="${id}">${esc(l.title)}${vbadge(id)}${l.ready ? "" : ' <span class="label">not ready</span>'}</button><span class="label">${S.quiz[id] != null ? `quiz ${S.quiz[id]}/5` : ""}</span></div>`; }).join("")}
      </div></section>
      ${t.cheatsheet ? `<section class="block"><span class="label">Cheat sheet</span><h2>The track on one page</h2><div class="prose full">${t.cheatsheet}</div></section>` : ""}
      ${t.recap.length ? `<section class="block"><div class="recap"><span class="label">Remember from this track</span><ul class="prose">${t.recap.map((r) => `<li>${r}</li>`).join("")}</ul></div></section>` : ""}
      ${t.quiz.length ? `<section class="block"><span class="label">Track quiz · ${t.quiz.length} questions${best != null ? ` · best ${best}/${t.quiz.length}` : ""}</span><h2>Mix it all together</h2><p class="note">Take it when you finish the track, and again a week later.</p>${quizBlock(t.quiz, "t:" + t.id, "track")}</section>` : ""}`;
  }

  /* ---------------- plan ---------------- */
  function planPage() {
    const nx = nextUp();
    const weeks = totalWeeks();
    let grid = "";
    for (let w = 1; w <= weeks; w++) {
      const ids = ORDER.slice((w - 1) * pace(), w * pace());
      const cur = ids.includes(nx);
      grid += `<div class="wk ${cur ? "cur" : ""}"><span class="label">Week ${w}</span><span class="wkcells">${ids.map((id) => `<button class="cell lg ${cellState(id)}" data-go="${id}" title="${wdLabel(id)}: ${esc(L[id].title)}" aria-label="${wdLabel(id)}: ${esc(L[id].title)}"></button>`).join("")}</span></div>`;
    }
    const left = ORDER.length - doneCount();
    return `<header class="lhead"><span class="label">Plan and progress</span><h1>Your plan</h1>
      <p class="goal">The plan counts course weeks and days, not dates. Skip a day and nothing is "late": you pick up at the next lesson. Change how many days a week you study and the weeks rearrange around it.</p></header>
      <section class="kv">
        <div class="panel"><span class="label">Lessons done</span><div class="stat tnum">${doneCount()}<small>of ${ORDER.length}</small></div></div>
        <div class="panel"><span class="label">Current week</span><div class="stat tnum">${nx ? wd(nx).w : "Done"}<small>${nx ? `of ${weeks} · day ${wd(nx).d}` : ""}</small></div></div>
        <div class="panel"><span class="label">Still to go</span><div class="stat tnum">${Math.ceil(left / pace())}<small>weeks · ${left} lessons</small></div></div>
        <div class="panel"><span class="label">Studied</span><div class="stat tnum">${studiedLast7()}<small>of the last 7 days</small></div></div>
      </section>
      <section class="block flush"><div class="row between"><span class="label">${weeks} weeks · one row per week · one cell per study day</span>
        <label class="row" for="pace">Days a week <select class="field" id="pace" data-act="pace">${[3, 4, 5, 6, 7].map((n) => `<option value="${n}" ${pace() === n ? "selected" : ""}>${n}</option>`).join("")}</select></label></div>
        <div class="weeks">${grid}</div>
        <span class="note">Filled cells are done, the saffron cell is your next lesson. Studied ${studiedLast7()} of the last 7 days. Aim for most days, not every day: one missed day costs almost nothing.</span></section>
      <section class="block"><span class="label">Schedule</span><div class="plan-list">
        ${Array.from({ length: weeks }, (_, k) => k + 1).map((w) => `<div class="ptrack">Week ${w}</div>` + ORDER.slice((w - 1) * pace(), w * pace()).map((id) => `<div class="pr"><span class="d">Lesson ${ORDER.indexOf(id) + 1}</span><i class="cell ${cellState(id)}"></i><button data-go="${id}">${esc(L[id].title)} <span class="label gap">${esc(T[L[id].track].title)}</span></button><span class="label">${S.quiz[id] != null ? `quiz ${S.quiz[id]}/5` : ""}</span></div>`).join("")).join("")}
      </div></section>
      <section class="block"><span class="label">Move your progress</span><h2>Phone and laptop</h2>
        <p class="note">Progress lives in this browser. To move it, copy it here, then paste it on the other device and import. Importing merges: nothing you've done on either device is lost.</p>
        <textarea class="field" id="sync-box" rows="4" placeholder="Paste progress from another device here"></textarea>
        <div class="row"><button class="btn ghost sm" data-act="export">Copy my progress</button><button class="btn sm" data-act="import">Import pasted progress</button></div></section>`;
  }
  function importProgress(text) {
    let x; try { x = JSON.parse(text); } catch (e) { return toast("That isn't progress data. Copy it again from the other device."); }
    if (!x || typeof x !== "object" || !x.done) return toast("That isn't progress data. Copy it again from the other device.");
    mergeInto(x); save(); toast("Imported and merged."); render();
  }

  /* ---------------- reference pages ---------------- */
  // cheat sheets: a home with each sheet and its topics (#sheets), and one page for each track (#sheets/<track>, and
  // #sheets/<track>/<topic> to open it at a topic), with its contents on the right as on a lesson page
  const SHEETS = C.tracks.filter((t) => t.cheatsheet);
  const sheetTopics = (t) => [...t.cheatsheet.matchAll(/<h2 id="([^"]+)">(.*?)<\/h2>/g)].map((m) => [m[1], m[2]]);
  function sheetsPage(cur) {
    const [, tid, at] = cur.split("/");
    if (tid && T[tid] && T[tid].cheatsheet) { if (at) pendingAnchor = at; return sheetPage(T[tid]); }
    const groups = (PARTS.length ? PARTS : [{ title: "", tracks: C.tracks.map((t) => t.id) }]).map((p) => ({ p, ts: p.tracks.map((id) => T[id]).filter((t) => t.cheatsheet) })).filter((x) => x.ts.length);
    const card = (t) => `<div class="cs-card"><button class="cs-title" data-go="sheets/${t.id}"><span class="tn">${pad(t.idx)}</span><b>${esc(t.title)}</b></button>
      <ul>${sheetTopics(t).map(([id, h]) => `<li><button data-go="sheets/${t.id}/${id}">${h}</button></li>`).join("")}</ul></div>`;
    return `<header class="lhead"><span class="label">Reference</span><h1>Cheat sheets</h1><p class="goal">One sheet for each track. Open a sheet, or go straight to one topic. Come back to these when you need the answer, not the lesson.</p></header>
      ${SHEETS.length ? groups.map(({ p, ts }) => `<section class="cs-part">${p.title ? `<h2 class="label">${p.idx ? `Part ${p.idx} · ` : ""}${esc(p.title)}</h2>` : ""}<div class="cs-grid">${ts.map(card).join("")}</div></section>`).join("") : `<div class="empty">Cheat sheets appear here as tracks are written.</div>`}`;
  }
  function sheetPage(t) {
    const i = SHEETS.indexOf(t), prev = SHEETS[i - 1], next = SHEETS[i + 1], tops = sheetTopics(t);
    const pg = (x, cls, lab) => x ? `<button class="${cls}" data-go="sheets/${x.id}"><span class="label">${lab}</span><b>${esc(x.title)}</b></button>` : "<span></span>";
    return `<div class="lgrid"><article>
      <header class="lhead"><div class="crumb"><button data-go="sheets">Cheat sheets</button><button data-go="track-${t.id}">${trackTag(t)} · ${esc(t.title)}</button><span class="label">${tops.length} topic${tops.length === 1 ? "" : "s"}</span></div><h1>${esc(t.title)}</h1></header>
      <div class="prose full cs-body">${t.cheatsheet}</div>
      <nav class="pager">${pg(prev, "", "← Previous sheet")}${pg(next, "nx", "Next sheet →")}</nav></article>
      ${tocHead()}
        <ul>${tops.map(([id, h], k) => `<li data-toc="${id}"><button data-act="scroll" data-id="${id}"><span class="label">${pad(k + 1)}</span><span>${h}</span></button></li>`).join("")}</ul></div></aside></div>`;
  }
  function glossaryPage() {
    const all = [];
    for (const id of ORDER) if (L[id].ready) for (const t of L[id].terms) all.push({ t, id });
    all.sort((a, b) => a.t.term.replace(/<[^>]+>/g, "").localeCompare(b.t.term.replace(/<[^>]+>/g, ""), "en", { sensitivity: "base" }));
    const q = (pageState.gq || "").toLowerCase();
    const shown = all.filter((x) => !q || (x.t.term + " " + x.t.plain).replace(/<[^>]+>/g, "").toLowerCase().includes(q));
    return `<header class="lhead"><span class="label">Reference · ${all.length} terms</span><h1>Glossary</h1>
      <input class="field" id="gloss-filter" type="search" placeholder="Filter terms" aria-label="Filter terms" value="${esc(pageState.gq || "")}" style="max-width:420px"></header>
      <dl class="terms">${shown.map((x) => `<div><dt>${x.t.term}</dt><dd>${x.t.plain} <button class="tag go" data-go="${x.id}">${esc(L[x.id].title)}</button></dd></div>`).join("") || `<div class="mute">No term matches.</div>`}</dl>`;
  }
  function setupPage() {   // the text is content/setup.md of the course
    if (!S.seenSetup) { S.seenSetup = true; save(); }
    return `<header class="lhead"><span class="label">Before lesson one, one time</span><h1>Set up the labs</h1></header><div class="prose setup">${C.setup}
      <div class="row"><button class="btn" data-go="${ORDER[0]}">Start lesson one</button></div></div>`;
  }

  /* ---------------- focus timer: learn 20, practice 15 ---------------- */
  const PHASES = [["Learn", 20], ["Practice", 15]];
  const TOTAL = PHASES.reduce((a, b) => a + b[1], 0) * 60000;
  let tick;
  function elapsed() { const tm = S.timer; if (!tm) return 0; return Math.min(TOTAL, tm.acc + (tm.run ? Date.now() - tm.run : 0)); }
  /* a small floating pill you can drag anywhere; its place is remembered */
  function placeTimer(el, x, y) {
    const r = el.getBoundingClientRect(), m = 8;
    const nx = clamp(x, m, Math.max(m, innerWidth - r.width - m)), ny = clamp(y, m, Math.max(m, innerHeight - r.height - m));
    Object.assign(el.style, { left: nx + "px", top: ny + "px", right: "auto", bottom: "auto" });
    return [nx, ny];
  }
  function timerRender() {
    const slot = $("#timer-slot"); if (!slot) return;
    clearInterval(tick);
    if (!S.timer) { slot.innerHTML = ""; return; }
    if (!slot.querySelector(".timer")) {
      slot.innerHTML = `<div class="timer" role="timer" tabindex="0" aria-label="Focus timer. Drag, or use the arrow keys, to move it." title="Drag to move">
        <span class="grip" aria-hidden="true"></span>
        <span class="tph"><i class="dot"></i><span class="lbl"></span></span>
        <span class="big tnum"></span>
        <button class="ibtn tp" data-act="timer-pause"></button>
        <button class="ibtn" data-act="timer-stop" aria-label="Close the timer" title="Close">${icon.close}</button>
        <span class="tbar" style="grid-template-columns:${PHASES.map((p) => p[1] + "fr").join(" ")}">${PHASES.map(([n, m]) => `<i title="${n}, ${m} min"><b></b></i>`).join("")}</span></div>`;
    }
    const el = slot.querySelector(".timer");
    const draw = () => {
      const e = elapsed(); const left = Math.max(0, TOTAL - e);
      let acc = 0, cur = PHASES.length - 1;
      const fills = PHASES.map(([, m], i) => { const a0 = acc; acc += m * 60000; if (e >= a0 && e < acc) cur = i; return clamp((e - a0) / (m * 60000), 0, 1); });
      el.querySelector(".lbl").textContent = left ? PHASES[cur][0] : "Done";
      el.querySelector(".big").textContent = `${Math.floor(left / 60000)}:${pad(Math.floor((left % 60000) / 1000))}`;
      el.classList.toggle("paused", !!left && !S.timer.run);
      const pb = el.querySelector(".tp");
      pb.hidden = !left;
      pb.innerHTML = S.timer.run ? icon.pause : icon.play;
      pb.setAttribute("aria-label", S.timer.run ? "Pause the timer" : "Resume the timer"); pb.title = S.timer.run ? "Pause" : "Resume";
      el.querySelectorAll(".tbar b").forEach((b, i) => { b.style.width = Math.round(fills[i] * 100) + "%"; b.classList.toggle("cur", i === cur && !!left); });
      if (!left && S.timer.run) { S.timer.acc = TOTAL; S.timer.run = null; save(); }
    };
    draw();
    if (S.timerPos) placeTimer(el, S.timerPos.x, S.timerPos.y);
    if (S.timer.run) tick = setInterval(draw, 1000);
  }
  let tdrag = null;
  document.addEventListener("pointerdown", (ev) => {
    const t = ev.target.closest && ev.target.closest(".timer");
    if (!t || ev.target.closest("button") || ev.button > 0) return;
    const r = t.getBoundingClientRect();
    tdrag = { el: t, dx: ev.clientX - r.left, dy: ev.clientY - r.top, id: ev.pointerId };
    try { t.setPointerCapture(ev.pointerId); } catch (e) { /* not capturable */ }
    t.classList.add("dragging"); ev.preventDefault();
  });
  document.addEventListener("pointermove", (ev) => { if (tdrag && ev.pointerId === tdrag.id) placeTimer(tdrag.el, ev.clientX - tdrag.dx, ev.clientY - tdrag.dy); });
  const endTimerDrag = () => {
    if (!tdrag) return;
    tdrag.el.classList.remove("dragging");
    const r = tdrag.el.getBoundingClientRect(); S.timerPos = { x: Math.round(r.left), y: Math.round(r.top) }; save(); tdrag = null;
  };
  document.addEventListener("pointerup", endTimerDrag);
  document.addEventListener("pointercancel", endTimerDrag);
  document.addEventListener("keydown", (ev) => {
    const t = ev.target.classList && ev.target.classList.contains("timer") ? ev.target : null;
    if (!t || !["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home"].includes(ev.key)) return;
    ev.preventDefault();
    if (ev.key === "Home") { S.timerPos = null; save(); Object.assign(t.style, { left: "", top: "", right: "", bottom: "" }); return; }
    const r = t.getBoundingClientRect(), step = ev.shiftKey ? 80 : 20;
    const [x, y] = placeTimer(t, r.left + (ev.key === "ArrowLeft" ? -step : ev.key === "ArrowRight" ? step : 0), r.top + (ev.key === "ArrowUp" ? -step : ev.key === "ArrowDown" ? step : 0));
    S.timerPos = { x, y }; save();
  });
  // A table that is wider than its place (a phone, a large font) gets the classes fit1, fit2, fit3, one after the other, until it fits. form.css says what each one does.
  let fitFrame = 0, fitSeen = null;
  function fitTables(page) {
    let T = [...page.querySelectorAll(".tablewrap")]; T.forEach((t) => t.classList.remove("fit1", "fit2", "fit3"));
    for (const c of ["fit1", "fit2", "fit3"]) { T = T.filter((t) => t.scrollWidth > t.clientWidth + 1); T.forEach((t) => t.classList.add(c)); }
    if (fitSeen !== page && window.ResizeObserver) { fitSeen = page; new ResizeObserver(() => { cancelAnimationFrame(fitFrame); fitFrame = requestAnimationFrame(() => fitTables(page)); }).observe(page); }
  }
  addEventListener("resize", () => { const t = $(".timer"); if (t && S.timerPos) placeTimer(t, S.timerPos.x, S.timerPos.y); });

  /* ---------------- events ---------------- */
  document.addEventListener("click", (ev) => {
    const g = ev.target.closest("[data-go]");
    if (g) {
      if (g.tagName === "A" && (ev.metaKey || ev.ctrlKey || ev.shiftKey)) return;   // a new tab
      ev.preventDefault(); mobileOpen = false; go(g.dataset.go);
      // a link to a place on a page (the course map or About on the home page) scrolls to it after the page is drawn
      if (g.dataset.sub) requestAnimationFrame(() => { const el = document.getElementById(g.dataset.sub); if (el) el.scrollIntoView({ block: "start" }); });
      return;
    }
    const a = ev.target.closest("[data-act]");
    if (!a) return;
    const act = a.dataset.act, id = a.dataset.id;
    switch (act) {
      case "menu": if (isDesk()) setFold("nav"); else mobileOpen = !mobileOpen; folds(); { const f = $(isDesk() ? (shut("nav") ? ".side-rail" : '.side [data-act="menu"]') : mobileOpen ? '.side [data-act="menu"]' : ".side-row"); if (f) f.focus({ preventScroll: true }); } break;
      case "close-menu": mobileOpen = false; folds(); break;
      case "nav-all": PARTS.forEach((p) => { S.open["part-" + p.id] = a.dataset.open === "1"; }); C.tracks.forEach((t) => { S.open[t.id] = a.dataset.open === "1"; }); save(); sidebar(route()); break;
      case "mapview": S.mapview = a.dataset.v; save(); { const mv = $(".mv"); if (mv) mv.dataset.view = S.mapview; } $$('[data-act="mapview"]').forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.v === S.mapview))); break;
      case "search": ev.stopImmediatePropagation(); gsShow(!$(".top").classList.contains("gs-open")); break;
      case "style": ev.stopImmediatePropagation(); styleBtn.click(); break;   // the menu must not see this click as a click outside it
      case "toc-toggle": { setFold("toc"); folds(); const f = $(shut("toc") ? ".toc-rail" : ".toc-x"); if (f) f.focus({ preventScroll: true }); break; }
      case "toc-fold": tocFold(a.parentElement, a.parentElement.classList.contains("is-shut")); break;
      case "toc-all": $$(".toc .toc-g").forEach((g) => tocFold(g, a.dataset.open === "1")); break;
      case "toggle-part": { const open = a.getAttribute("aria-expanded") === "true"; S.open["part-" + id] = !open; save(); sidebar(route()); break; }
      case "toggle-track": { const el = a.closest(".trk"); const open = a.getAttribute("aria-expanded") === "true"; S.open[id] = !open; save(); sidebar(route()); void el; break; }
      case "toggle-done": setDone(id, !isDone(id)); break;
      case "hint": pageState.hints[id] = (pageState.hints[id] || 0) + 1; repaint(["lab"]); break;
      case "lang": { const top = a.getBoundingClientRect().top; setCodePref(a.dataset.lang); scrollBy(0, a.getBoundingClientRect().top - top); break; }
      case "answer": onAnswer(a.dataset.key, +a.dataset.qi, +a.dataset.k); break;
      case "retake": delete pageState.quiz[a.dataset.key]; delete pageState.quiz[a.dataset.key + ":retry"]; if (a.dataset.key.startsWith("t:")) render(true); else repaint(["quiz"]); break;
      case "scroll": { const el = document.getElementById(id); if (el) unfold(el); if (el) el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" }); break; }
      case "zoom": { const fig = a.closest(".zoom"); zoomTo(fig, [...fig.querySelectorAll(".zstops button")].findIndex((b) => b.dataset.z === a.dataset.z)); break; }
      case "copy": copyText(a.dataset.text, a); break;
      case "copy-code": { const pre = a.closest(".codebox").querySelector("pre"), cmds = [...pre.querySelectorAll(".tl.cmd")]; copyText(cmds.length ? safePaste(cmds.map((c) => c.textContent), a.closest(".codebox").dataset.on, a.closest(".codebox").dataset.in, a.closest(".codebox").dataset.kube) : pre.querySelector("code").textContent.replace(/\n$/, ""), a); break; }
      case "sim-step": simStep(id, +a.dataset.ti); simRender(a.closest(".sim")); break;
      case "sim-reset": simReset(id); simRender(a.closest(".sim")); break;
      case "export": copyText(JSON.stringify(syncDoc()), null).then(() => toast("Progress copied. Paste it on the other device.")); break;
      case "import": importProgress($("#sync-box").value); break;
      case "v-play": videoGrid(false); vp.pl.open(+a.dataset.i, true); if (innerWidth < 760 || a.closest("#vpGrid")) scrollTo({ top: 0 }); break;
      case "v-grid": videoGrid(true); break;
      case "timer": if (!S.timer) S.timer = { acc: 0, run: Date.now() }; save(); timerRender(); break;
      case "timer-pause": if (S.timer.run) { S.timer.acc += Date.now() - S.timer.run; S.timer.run = null; } else S.timer.run = Date.now(); save(); timerRender(); break;
      case "timer-stop": S.timer = null; save(); timerRender(); break;
      default: break;
    }
  });
  document.addEventListener("change", (ev) => {
    if (ev.target.id === "pace") { S.pace = +ev.target.value; S.paceAt = new Date().toISOString(); save(); render(true); }
  });
  let explainTimer;
  document.addEventListener("input", (ev) => {
    const t = ev.target;
    if (t.dataset && t.dataset.explain) { S.explain[t.dataset.explain] = t.value; clearTimeout(explainTimer); explainTimer = setTimeout(save, 400); }
    if (t.id === "lesson-filter") { filterText = t.value; sidebar(route()); const f = $("#lesson-filter"); f.focus(); f.setSelectionRange(f.value.length, f.value.length); }
    if (t.id === "gloss-filter") { pageState.gq = t.value; $("#page").innerHTML = glossaryPage(); const f = $("#gloss-filter"); f.focus(); f.setSelectionRange(f.value.length, f.value.length); }
  });
  addEventListener("keydown", (ev) => {
    if (ev.key === "Escape" && mobileOpen) { mobileOpen = false; folds(); const f = $(".side-row"); if (f) f.focus(); }
  });
  // the fold "Recap and references": the choice of the reader stays for each lesson. A fold that a link opens is not a choice
  document.addEventListener("click", (ev) => { const m = ev.target.closest && ev.target.closest("#g-recap > summary"); if (m) { S.recapOpen = !m.parentElement.open; save(); } });
  // The Style menu hangs from a button that the page does not draw again; the button in the top bar clicks it.
  const styleHost = document.createElement("div"), styleBtn = document.createElement("button");
  styleHost.id = "style-host"; styleBtn.type = "button"; styleBtn.setAttribute("aria-label", "Style"); styleBtn.tabIndex = -1;
  styleHost.appendChild(styleBtn); document.body.appendChild(styleHost);
  // The Audio and video block of the Style menu: the video style (the store of the course, S), and the background score and its level.
  // The score is the one of the player (its note button has all scores), so a change in one place shows in the other.
  const avRow = (h, key, label, opts, set) => h("div", { class: "o-style__line av-row", "data-av": key }, [h("span", { class: "o-style__lbl", text: label }), h("div", { class: "o-style__seg", role: "group", "aria-label": label }, opts.map(([k, w]) => {
    const b = h("button", { type: "button", text: w, "data-v": k }); b.addEventListener("click", () => set(k)); return b; }))]);
  // the slider is in dB, and the player counts from 0 to 1: the middle (0.5) is the level of the film
  const SDB = [-12, 9], toDb = (x) => Math.round(33.2 * Math.log10(x / 0.5)), fromDb = (d) => 0.5 * Math.pow(10, d / 33.2);
  const sdbName = (d) => (d === 0 ? "As mixed" : `${Math.abs(d)} dB ${d < 0 ? "softer" : "louder"}`);
  const avUI = () => {
    const now = { vstyle: manim() ? "manim" : "iso", score: VideoPlayer.score.on() ? "on" : "off" };
    $$("[data-av] button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.v === now[b.closest("[data-av]").dataset.av])));
    const inp = $(".av-level input"); if (!inp) return;
    const d = Math.max(SDB[0], Math.min(SDB[1], toDb(VideoPlayer.score.level()))); inp.value = d; $(".av-level output").textContent = sdbName(d);
    inp.style.setProperty("--p", `calc(9px + (100% - 18px) * ${((d - SDB[0]) / (SDB[1] - SDB[0])).toFixed(4)})`);
  };
  const avBlock = (h) => {
    const inp = h("input", { type: "range", min: SDB[0], max: SDB[1], step: 1, "aria-label": "Background score level" });
    inp.addEventListener("input", () => VideoPlayer.score.set(true, fromDb(+inp.value)));
    return [h("h3", { text: "Audio and video" }), ...(MANIM.length ? [avRow(h, "vstyle", "Video style", [["iso", "Concept"], ["manim", "Manim"]], (k) => avSet("vstyle", k))] : []),
      avRow(h, "score", "Score", [["on", "On"], ["off", "Off"]], (k) => VideoPlayer.score.set(k === "on")),
      h("label", { class: "o-style__row av-level" }, [h("span", { class: "o-style__lbl", text: "Score level" }), h("output"), inp]),
      h("p", { class: "o-style__note", text: "The score plays under the lesson videos. The note button of the player has more scores." + (MANIM.length ? " Manim shows the first short videos of each lesson." : "") })];
  };
  function avSet(key, v) {
    if (S[key] === v) return;
    S[key] = v; save(); avUI();
    if (route().split("/")[0] === "videos") go("videos/" + (v === "manim" ? "manim" : "core")); else render(true);
  }
  if (window.OriginStyle) OriginStyle.init({ button: styleBtn, bar: false, extra: avBlock });
  VideoPlayer.score.follow(avUI); avUI();
  document.documentElement.setAttribute("data-pair", S.code || "both");
  render();
  setTimeout(() => { const nx = nextUp(); if (nx && L[nx].remote && !L[nx].sections) loadLesson(L[nx]); }, 1200);
})();
