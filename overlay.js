/* Protractor Protector overlay. Built in a shadow DOM, so the page's styles can't change it and its styles can't
   leak into the page. Angles: the protractor is rotated by `rot` degrees (clockwise on screen); the arms are measured
   in the protractor's own frame, anticlockwise from 0 on the right, as on a real protractor. */
(() => {
if (window.__pp) return; // already set up on this page: the background just sends commands
const host = document.createElement("div"); host.id = "protractor-protector";
host.style.cssText = "position:fixed;inset:0;z-index:2147483646;pointer-events:none";
const root = host.attachShadow({ mode: "open" });
const R = 210, INK = { blue: "#1f4fd1", black: "#16181d", red: "#c0262d", green: "#167a3e", purple: "#6b2fb3" };
let S = { mode: "full", size: Math.min(innerWidth, innerHeight) * .62, rot: 0, opacity: .9, ink: "blue", prec: 1, arms: true, bearing: false, a: 0, b: 60, lock: false, pin: false, x: 0, y: 0, open: false };
const D = { mode: S.mode, size: S.size, opacity: S.opacity, ink: S.ink, prec: S.prec, arms: true, bearing: false };
root.innerHTML = `<style>
:host{all:initial}*{box-sizing:border-box;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
.pp{position:absolute;pointer-events:none;touch-action:none}.pp svg{width:100%;height:100%;overflow:visible;display:block}
.body{pointer-events:visiblePainted;cursor:move}.lock .body,.lock .h{pointer-events:none!important}
.h{pointer-events:all;cursor:grab}.h:focus-visible,.body:focus-visible{outline:none}.h:focus-visible circle,.body:focus-visible .rim{stroke:#f6c744;stroke-width:6}
.read{position:absolute;transform:translate(-50%,-50%);pointer-events:none;background:#16181d;color:#fff;font-weight:800;font-size:18px;padding:5px 11px;border-radius:999px;box-shadow:0 4px 14px rgba(0,0,0,.3);white-space:nowrap}
.read small{font-weight:600;opacity:.8;font-size:12px;margin-left:6px}
.bar{position:fixed;right:14px;top:14px;pointer-events:all;background:#fff;color:#16181d;border:1px solid #d5d9e2;border-radius:14px;box-shadow:0 8px 28px rgba(0,0,0,.2);padding:10px;display:grid;gap:8px;width:252px;font-size:13px}
.bar header{display:flex;align-items:center;gap:6px;font-weight:800;font-size:13.5px;cursor:move}.bar header span{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.bar header button{padding:4px 8px}
.bar button,.bar select,.bar input[type=number]{font:inherit;font-size:13px;border:1px solid #cdd2dc;background:#fff;color:#16181d;border-radius:9px;padding:6px 8px;cursor:pointer}
.bar button:hover{border-color:#1f4fd1}.bar button[aria-pressed=true]{background:#1f4fd1;border-color:#1f4fd1;color:#fff}.bar .pri{background:#1f4fd1;border-color:#1f4fd1;color:#fff;font-weight:700}
.row{display:flex;gap:6px;align-items:center;flex-wrap:wrap}.row>label{display:flex;gap:6px;align-items:center}.grow{flex:1}.seg{display:flex}.seg button{border-radius:0;flex:1}.seg button:first-child{border-radius:9px 0 0 9px}.seg button:last-child{border-radius:0 9px 9px 0}
.bar input[type=range]{flex:1}.bar :focus-visible{outline:3px solid #f6c744;outline-offset:1px}.hint{color:#5a6272;font-size:11.5px;line-height:1.35}
.min .more{display:none}.hint kbd{font:600 11px ui-monospace,monospace;border:1px solid #cdd2dc;border-bottom-width:2px;border-radius:4px;padding:0 4px}.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
@media (prefers-color-scheme:dark){.bar{background:#1b1e26;color:#edf0f6;border-color:#2d323e}.bar button,.bar select,.bar input[type=number]{background:#232733;color:#edf0f6;border-color:#3a4050}.hint{color:#a3abbb}}
</style>
<div class="pp" id="pp"><svg id="svg" viewBox="-250 -250 500 500" role="group" aria-label="Protractor"></svg></div>
<div class="read" id="read" aria-hidden="true"></div>
<div class="bar" id="bar" role="toolbar" aria-label="Protractor Protector">
  <header id="grab"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" aria-hidden="true" width="22" height="22" style="flex:none"> <rect x="4" y="4" width="120" height="120" rx="28" fill="#2453d6"/> <path d="M 15 90 A 49 49 0 0 1 113 90 Z" fill="#ffffff"/> <path d="M 43 90 A 21 21 0 0 1 85 90 Z" fill="#2453d6"/> <g stroke="#2453d6" stroke-width="3.2" stroke-linecap="round"> <line x1="19" y1="90" x2="27" y2="90"/><line x1="21.3" y1="77.3" x2="28.7" y2="79.3"/><line x1="28.1" y1="65.5" x2="33.9" y2="70.5"/><line x1="38.5" y1="56.6" x2="42.6" y2="63.2"/> <line x1="51.3" y1="51.9" x2="53.1" y2="59.4"/><line x1="64" y1="44" x2="64" y2="56"/><line x1="76.7" y1="51.9" x2="74.9" y2="59.4"/><line x1="89.5" y1="56.6" x2="85.4" y2="63.2"/> <line x1="99.9" y1="65.5" x2="94.1" y2="70.5"/><line x1="106.7" y1="77.3" x2="99.3" y2="79.3"/><line x1="109" y1="90" x2="101" y2="90"/> </g> <rect x="15" y="88" width="98" height="4" fill="#ffffff"/> <line x1="64" y1="90" x2="36" y2="49" stroke="#f6c744" stroke-width="7" stroke-linecap="round"/> <circle cx="64" cy="90" r="7" fill="#f6c744"/> </svg> <span>Protractor Protector</span><button id="min" aria-label="Collapse the toolbar" aria-expanded="true">–</button><button id="x" aria-label="Close the protractor">✕</button></header>
  <div class="seg" role="group" aria-label="Shape"><button id="mFull">Full 360°</button><button id="mHalf">Half 0–180°</button></div>
  <div class="row"><button id="rl" aria-label="Rotate 15 degrees anticlockwise">⟲ 15°</button><button id="rr" aria-label="Rotate 15 degrees clockwise">⟳ 15°</button><label>Turn <input type="number" id="rot" step="1" style="width:70px" aria-label="Rotation in degrees">°</label></div>
  <div class="row more"><button id="armsB" aria-pressed="true">Measuring arms</button><label>Precision <select id="prec" aria-label="Precision"><option value="1">1°</option><option value="0.5">0.5°</option><option value="0.1">0.1°</option></select></label></div>
  <div class="row more"><label><input type="checkbox" id="bearB"> Bearing mode (maps: 0° is north, clockwise)</label></div>
  <div class="row more"><label>Colour <select id="ink">${Object.keys(INK).map(k => `<option value="${k}">${k[0].toUpperCase() + k.slice(1)}</option>`).join("")}</select></label><label class="grow">See-through <input type="range" id="op" min="0.3" max="1" step="0.05" aria-label="Opacity"></label></div>
  <div class="row more"><button id="pinB" aria-pressed="false" title="Keep the centre on the same point of the page while you scroll or zoom, for example on Google Maps">Pin centre</button><button id="lockB" aria-pressed="false" title="Clicks go through to the page">Lock in place</button><button id="center">Centre</button><button id="resetB">Reset</button></div>
  <button class="pri" id="shotB">📷 Screenshot my measurement</button>
  <p class="hint more">Drag to move · corner ● to resize · top knob to rotate (Shift: 15° steps) · drag the yellow dots to measure. Keys: arrows move, [ ] rotate, + − resize, P pins the centre.</p>
  <p class="hint more"><b>Pin centre</b> keeps the middle of the protractor on the same point of the page while you scroll or zoom, so it stays on your reference point on a map. Dragging while pinned moves the pin.</p>
  <p class="hint more"><b>Bearing mode</b> relabels the dial for map work: 0° at the top (north), counting clockwise, readings shown as three figures (045°). Rotate the protractor so its N lines up with the map's north. Arm 1 is your reference line; the big reading is arm 2's bearing, with its back bearing.</p>
  <p class="hint more"><b>Address bar:</b> type <kbd>angle</kbd> then <kbd>half</kbd>, <kbd>45</kbd>, <kbd>rotate 30</kbd> or <kbd>shot</kbd>.</p>
  <p class="sr" id="live" aria-live="polite"></p>
</div>`;
const $ = s => root.getElementById(s), svg = $("svg"), pp = $("pp"), NS = "http://www.w3.org/2000/svg";
const pt = (a, r) => [Math.cos(a * Math.PI / 180) * r, -Math.sin(a * Math.PI / 180) * r]; // math angle → svg point
const norm = a => ((a % 360) + 360) % 360, snap = a => Math.round(a / S.prec) * S.prec, dec = () => S.prec < 1 ? 1 : 0;

/* ---------- drawing the protractor ---------- */
function draw() {
  const ink = INK[S.ink], half = S.mode === "half", top = half ? 180 : 359, parts = [];
  const shape = half ? `M ${-R} 0 A ${R} ${R} 0 0 1 ${R} 0 Z` : null;
  parts.push(half ? `<path class="rim" d="${shape}" fill="rgba(255,255,255,.72)" stroke="${ink}" stroke-width="2.5"/>` : `<circle class="rim" r="${R}" fill="rgba(255,255,255,.72)" stroke="${ink}" stroke-width="2.5"/>`);
  for (let a = 0; a <= top; a++) { const l = a % 10 === 0 ? 24 : a % 5 === 0 ? 15 : 8, [x1, y1] = pt(a, R), [x2, y2] = pt(a, R - l); parts.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${ink}" stroke-width="${a % 10 ? .9 : 1.6}"/>`); }
  for (let a = 0; a <= top; a += 10) {
    const [sx1, sy1] = pt(a, 44), [sx2, sy2] = pt(a, R - (half ? 78 : 58)); parts.push(`<line x1="${sx1}" y1="${sy1}" x2="${sx2}" y2="${sy2}" stroke="${ink}" stroke-opacity=".35" stroke-width=".8"/>`);
    const lab = (val, r, size, col) => { const [x, y] = pt(a, r); parts.push(`<text x="${x}" y="${y}" fill="${col}" font-size="${size}" font-weight="600" text-anchor="middle" dominant-baseline="central" transform="rotate(${90 - a} ${x} ${y})">${val}</text>`); };
    if (half) { lab(180 - a, R - 36, 15, ink); lab(a, R - 60, 12, "#c0262d"); } // outer: clockwise from the left; inner: anticlockwise from the right
    else if (S.bearing) lab(norm(90 - a), R - 38, 14, ink); // bearing scale: 0 at the top, clockwise
    else lab(a, R - 38, 14, ink);
  }
  if (S.bearing && !half) { // cardinal letters and a north arrow, so the dial reads like a compass
    for (const [a, t] of [[90, "N"], [0, "E"], [270, "S"], [180, "W"]]) { const [x, y] = pt(a, R - 72); parts.push(`<text x="${x}" y="${y}" fill="#c0262d" font-size="19" font-weight="800" text-anchor="middle" dominant-baseline="central">${t}</text>`); }
    parts.push(`<path d="M 0 ${-R + 4} L 7 ${-R + 24} L -7 ${-R + 24} Z" fill="#c0262d"/>`);
  }
  parts.push(half ? `<path d="M -44 0 A 44 44 0 0 1 44 0" fill="none" stroke="${ink}" stroke-width="1.6"/><line x1="${-R}" y1="0" x2="${R}" y2="0" stroke="${ink}" stroke-width="2"/>` : `<circle r="44" fill="none" stroke="${ink}" stroke-width="1.6"/><circle r="${R - 58}" fill="none" stroke="${ink}" stroke-opacity=".45" stroke-width="1"/>`);
  parts.push(`<line x1="-10" y1="0" x2="10" y2="0" stroke="${ink}" stroke-width="2"/><line x1="0" y1="-10" x2="0" y2="${half ? 0 : 10}" stroke="${ink}" stroke-width="2"/>`);
  let arms = "";
  if (S.arms) for (const k of ["a", "b"]) { const [x, y] = pt(S[k], R + 18), [hx, hy] = pt(S[k], R + 30);
    arms += `<line x1="0" y1="0" x2="${x}" y2="${y}" stroke="#f6c744" stroke-width="4" stroke-linecap="round"/><line x1="0" y1="0" x2="${x}" y2="${y}" stroke="#16181d" stroke-width="1" stroke-dasharray="4 4"/>
      <g class="h" data-arm="${k}" tabindex="0" role="slider" aria-label="Measuring arm ${k === "a" ? 1 : 2}" aria-valuemin="0" aria-valuemax="360" aria-valuenow="${S[k].toFixed(dec())}"><circle cx="${hx}" cy="${hy}" r="13" fill="#f6c744" stroke="#16181d" stroke-width="2"/></g>`; }
  svg.innerHTML = `<g id="rotg" transform="rotate(${S.rot})"><g class="body" id="body" tabindex="0" role="application" aria-label="Protractor: arrows move it, [ and ] rotate it, + and − resize it">${parts.join("")}</g>${arms}
    <g class="h" id="knob" tabindex="0" role="slider" aria-label="Rotate the protractor" aria-valuemin="-180" aria-valuemax="180" aria-valuenow="${S.rot}"><line x1="0" y1="${-R}" x2="0" y2="${-R - 26}" stroke="${ink}" stroke-width="2"/><circle cx="0" cy="${-R - 36}" r="12" fill="#fff" stroke="${ink}" stroke-width="3"/><path d="M -5 ${-R - 39} a 6 6 0 1 1 1 7" fill="none" stroke="${ink}" stroke-width="2"/></g>
    <g class="h" id="size" tabindex="0" role="slider" aria-label="Resize the protractor" aria-valuenow="${Math.round(S.size)}"><circle cx="${R * .74}" cy="${half ? 22 : R * .74}" r="11" fill="${ink}" stroke="#fff" stroke-width="2"/></g></g>`;
  place(); bind();
}
function place() { // the box is always square, centred on (x, y)
  pp.style.cssText = `left:${S.x - S.size / 2}px;top:${S.y - S.size / 2}px;width:${S.size}px;height:${S.size}px;opacity:${S.opacity}`;
  pp.classList.toggle("lock", S.lock); reading();
}
const bearingOf = k => norm(90 + S.rot - S[k]); // arm angle in the protractor frame → bearing: 0 north, clockwise, protractor rotation included
const pad3 = v => String(Math.round(v) % 360).padStart(3, "0");
function reading() {
  const r = $("read"); if (!S.arms) { r.style.display = "none"; return; } r.style.display = "";
  const d = norm(S.b - S.a), small = Math.min(d, 360 - d), f = v => v.toFixed(dec()) + "°";
  if (S.bearing) { const bb = bearingOf("b"); r.innerHTML = `${pad3(bb)}°<small>back ${pad3(bb + 180)}° · arm 1 ${pad3(bearingOf("a"))}°</small>`; }
  else r.innerHTML = S.mode === "half" ? f(small) : `${f(small)}<small>reflex ${f(360 - small)}</small>`;
  const k = S.size / 500; r.style.left = S.x + "px"; r.style.top = (S.y + (S.mode === "half" ? 34 * k + 22 : 90 * k)) + "px";
}
const say = t => { $("live").textContent = ""; setTimeout(() => $("live").textContent = t, 20); };
const centre = () => { const b = pp.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; };
const screenAngle = e => { const [cx, cy] = centre(); return Math.atan2(e.clientY - cy, e.clientX - cx) * 180 / Math.PI; }; // clockwise on screen

/* ---------- pin: keep the centre on the same point of the page ----------
   The centre is anchored to the page element underneath it, as fractions of that element's box.
   Each frame the anchor is re-read, so the centre follows the page when it scrolls, zooms or pans
   (map tiles move and scale the same way), and the protractor rescales with the page. If the
   anchored element is replaced, as map tiles are at a new zoom level, the anchor is re-taken from
   the current centre, so the pin survives the swap. */
let pinRef = null, pinFrac = [0, 0], pinW = 1, pinSize = 0, pinRAF = 0, dragging = false;
function pageElAt(x, y) { for (const el of document.elementsFromPoint(x, y)) { if (el !== host && !host.contains(el)) return el; } return document.body; }
function anchorPin() {
  pinRef = pageElAt(S.x, S.y);
  const r = pinRef.getBoundingClientRect();
  pinFrac = [r.width ? (S.x - r.left) / r.width : 0, r.height ? (S.y - r.top) / r.height : 0];
  pinW = r.width || 1; pinSize = S.size;
}
function pinStep() {
  if (!S.pin || !S.open) { pinRAF = 0; return; }
  if (!dragging) {
    if (!pinRef || !pinRef.isConnected) anchorPin();
    const r = pinRef.getBoundingClientRect();
    if (r.width > 0) {
      S.x = r.left + pinFrac[0] * r.width; S.y = r.top + pinFrac[1] * r.height;
      S.size = Math.max(180, Math.min(Math.max(innerWidth, innerHeight) * 1.4, pinSize * (r.width / pinW)));
      place();
    }
  }
  pinRAF = requestAnimationFrame(pinStep);
}
function setPin(on) {
  S.pin = on;
  if (on) { anchorPin(); if (!pinRAF) pinRAF = requestAnimationFrame(pinStep); }
  else if (pinRAF) { cancelAnimationFrame(pinRAF); pinRAF = 0; }
  syncBar(); say(on ? "Centre pinned to this point of the page" : "Centre unpinned");
}

/* ---------- dragging, rotating, resizing and measuring ---------- */
// the pointer is followed on the whole window, so redrawing (which replaces handles) never interrupts a drag
function drag(el, move, done) { el.onpointerdown = e => { if (S.lock) return; e.preventDefault(); e.stopPropagation(); dragging = true; const start = { x: e.clientX, y: e.clientY, sx: S.x, sy: S.y, size: S.size };
  const de = document.documentElement, us = de.style.userSelect; de.style.userSelect = "none"; getSelection()?.removeAllRanges(); // no stray text selection under the drag
  const mv = m => move(m, start), up = () => { removeEventListener("pointermove", mv); removeEventListener("pointerup", up); de.style.userSelect = us; dragging = false; if (S.pin) anchorPin(); save(); done?.(); };
  addEventListener("pointermove", mv); addEventListener("pointerup", up); }; }
function bind() {
  drag($("body"), (m, s) => { S.x = s.sx + m.clientX - s.x; S.y = s.sy + m.clientY - s.y; place(); });
  drag($("knob"), m => { let r = screenAngle(m) + 90; if (m.shiftKey) r = Math.round(r / 15) * 15; S.rot = Math.round(((r + 540) % 360) - 180); $("rotg").setAttribute("transform", `rotate(${S.rot})`); $("rot").value = S.rot; reading(); }, () => say(`Rotated to ${S.rot} degrees`));
  drag($("size"), m => { const [cx, cy] = centre(), dist = Math.hypot(m.clientX - cx, m.clientY - cy); S.size = Math.max(180, Math.min(Math.max(innerWidth, innerHeight) * 1.4, dist * 500 / (R * (S.mode === "half" ? .78 : 1.05)))); place(); });
  root.querySelectorAll("[data-arm]").forEach(h => { const k = h.dataset.arm;
    drag(h, m => { S[k] = norm(snap(-(screenAngle(m) - S.rot))); draw(); root.querySelector(`[data-arm="${k}"]`)?.focus(); }, () => say(`Angle ${$("read").textContent}`));
    h.onkeydown = e => { const step = S.prec * (e.shiftKey ? 10 : 1), dir = { ArrowUp: 1, ArrowRight: -1, ArrowDown: -1, ArrowLeft: 1 }[e.key]; if (!dir) return; e.preventDefault(); S[k] = norm(snap(S[k] + dir * step)); draw(); root.querySelector(`[data-arm="${k}"]`).focus(); say($("read").textContent); save(); }; });
  $("body").onkeydown = e => { const big = e.shiftKey ? 10 : 1; let hit = true;
    if (e.key === "ArrowLeft") S.x -= big; else if (e.key === "ArrowRight") S.x += big; else if (e.key === "ArrowUp") S.y -= big; else if (e.key === "ArrowDown") S.y += big;
    else if (e.key === "[") rotateBy(-(e.shiftKey ? 15 : 1)); else if (e.key === "]") rotateBy(e.shiftKey ? 15 : 1);
    else if (e.key === "+" || e.key === "=") S.size *= 1.05; else if (e.key === "-") S.size /= 1.05;
    else if (e.key === "p" || e.key === "P") setPin(!S.pin);
    else if (e.key === "b" || e.key === "B") setBearing(!S.bearing); else hit = false;
    if (hit) { e.preventDefault(); place(); if (S.pin && e.key !== "p" && e.key !== "P") anchorPin(); save(); } };
  $("knob").onkeydown = e => { const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (d) { e.preventDefault(); rotateBy(d * (e.shiftKey ? 15 : 1)); $("knob").focus(); } };
}
function rotateBy(d) { S.rot = Math.round(((S.rot + d + 540) % 360) - 180); draw(); $("rot").value = S.rot; say(`Rotated to ${S.rot} degrees`); save(); }

/* ---------- the toolbar ---------- */
function syncBar() { $("mFull").setAttribute("aria-pressed", String(S.mode === "full")); $("mHalf").setAttribute("aria-pressed", String(S.mode === "half")); $("rot").value = S.rot; $("prec").value = String(S.prec); $("ink").value = S.ink; $("op").value = S.opacity; $("armsB").setAttribute("aria-pressed", String(S.arms)); $("bearB").checked = S.bearing; $("lockB").setAttribute("aria-pressed", String(S.lock)); $("lockB").textContent = S.lock ? "Unlock" : "Lock in place"; $("pinB").setAttribute("aria-pressed", String(S.pin)); $("pinB").textContent = S.pin ? "Unpin centre" : "Pin centre"; }
function setMode(m) { S.mode = m; if (m === "half") { S.bearing = false; S.a = norm(S.a) > 180 ? 0 : S.a; S.b = norm(S.b) > 180 ? 60 : S.b; } draw(); syncBar(); save(); say(m === "half" ? "Half protractor, 0 to 180 degrees" : "Full protractor, 360 degrees"); }
function setBearing(on) {
  if (on && S.mode === "half") setMode("full"); // bearings need the full circle
  S.bearing = on;
  if (on) { S.arms = true; S.a = 90; S.b = 45; } // arm 1 to north, arm 2 to north-east: a worked example on the dial
  draw(); syncBar(); save();
  say(on ? "Bearing mode: 0 degrees is north, counting clockwise. Arm 2 bearing 045 degrees" : "Bearing mode off");
}
$("mFull").onclick = () => setMode("full"); $("mHalf").onclick = () => setMode("half");
$("rl").onclick = () => rotateBy(-15); $("rr").onclick = () => rotateBy(15); $("rot").onchange = () => { S.rot = 0; rotateBy(+$("rot").value || 0); };
$("armsB").onclick = () => { S.arms = !S.arms; draw(); syncBar(); save(); }; $("bearB").onchange = () => setBearing($("bearB").checked); $("prec").onchange = () => { S.prec = +$("prec").value; S.a = snap(S.a); S.b = snap(S.b); draw(); save(); };
$("ink").onchange = () => { S.ink = $("ink").value; draw(); save(); }; $("op").oninput = () => { S.opacity = +$("op").value; place(); save(); };
$("pinB").onclick = () => setPin(!S.pin);
$("lockB").onclick = () => { S.lock = !S.lock; place(); syncBar(); say(S.lock ? "Locked: clicks go through to the page" : "Unlocked"); };
$("center").onclick = () => { S.x = innerWidth / 2; S.y = innerHeight / 2; place(); if (S.pin) anchorPin(); };
$("resetB").onclick = () => { Object.assign(S, D, { rot: 0, a: 0, b: 60, lock: false, x: innerWidth / 2, y: innerHeight / 2 }); setPin(false); draw(); syncBar(); save(); };
$("min").onclick = () => { const b = $("bar"), m = !b.classList.contains("min"); b.classList.toggle("min", m); $("min").textContent = m ? "+" : "–"; $("min").setAttribute("aria-expanded", String(!m)); };
$("x").onclick = () => close();
{ const g = $("grab"), bar = $("bar"); g.onpointerdown = e => { if (e.target.closest("button")) return; const r = bar.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top; g.setPointerCapture(e.pointerId);
  g.onpointermove = m => { bar.style.left = Math.max(0, Math.min(innerWidth - r.width, m.clientX - dx)) + "px"; bar.style.top = Math.max(0, Math.min(innerHeight - 40, m.clientY - dy)) + "px"; bar.style.right = "auto"; }; g.onpointerup = () => g.onpointermove = null; }; }

/* ---------- screenshot: the page with the protractor and reading, without the toolbar ---------- */
async function shot() {
  const bar = $("bar"); bar.style.visibility = "hidden"; root.activeElement?.blur?.();
  await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  const d = norm(S.b - S.a), small = Math.min(d, 360 - d);
  const r = await chrome.runtime.sendMessage({ type: "shot", meta: { angle: S.arms ? small.toFixed(dec()) : null, reflex: S.arms && S.mode === "full" && !S.bearing ? (360 - small).toFixed(dec()) : null, bearing: S.arms && S.bearing ? pad3(bearingOf("b")) : null, backBearing: S.arms && S.bearing ? pad3(bearingOf("b") + 180) : null, mode: S.mode, rotation: S.rot } }).catch(e => ({ error: String(e) }));
  bar.style.visibility = ""; say(r?.error ? "The screenshot didn’t work: " + r.error : "Screenshot taken. It opened in a new tab.");
}
$("shotB").onclick = shot;

/* ---------- open, close, remember ---------- */
let saveT; const save = () => { clearTimeout(saveT); saveT = setTimeout(() => chrome.storage.local.set({ pp: { mode: S.mode, size: S.size, opacity: S.opacity, ink: S.ink, prec: S.prec, arms: S.arms, bearing: S.bearing } }), 300); };
function open() { if (!S.open) { document.documentElement.append(host); S.open = true; if (!S.x) { S.x = innerWidth / 2; S.y = innerHeight / 2; } } draw(); syncBar(); if (S.pin) { anchorPin(); if (!pinRAF) pinRAF = requestAnimationFrame(pinStep); } $("body").focus({ preventScroll: true }); }
function close() { host.remove(); S.open = false; if (pinRAF) { cancelAnimationFrame(pinRAF); pinRAF = 0; } }
chrome.runtime.onMessage.addListener(m => {
  if (m.cmd === "toggle") S.open ? close() : open();
  if (m.cmd === "show") open(); if (m.cmd === "close") close();
  if (m.cmd === "mode") { open(); setMode(m.arg); }
  if (m.cmd === "rotate") { open(); rotateBy(m.arg); }
  if (m.cmd === "angle") { open(); S.arms = true; S.b = norm(S.a + m.arg); if (S.mode === "half" && m.arg > 180) setMode("full"); draw(); syncBar(); say(`Arms set ${m.arg} degrees apart`); }
  if (m.cmd === "bearing") { open(); setBearing(true); }
  if (m.cmd === "shot") { open(); shot(); }
});
window.__pp = { S, open, close, setMode, rotateBy, draw }; // for testing
chrome.storage.local.get("pp").then(({ pp: saved }) => { if (saved) Object.assign(S, saved); if (S.open) { draw(); syncBar(); } });
})();
