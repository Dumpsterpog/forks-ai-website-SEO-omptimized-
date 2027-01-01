"use client";

// The home page's hero. The curved ring of cards is from "Orbit Hero" by
// @floodesign on 21st.dev (MIT licence); the rest was redrawn on 30 Dec 2026
// after two reports on what makes a hero look machine-made. So: words on the
// left and the picture on the right, not one centred stack; one plain sans, no
// italic and no serif; no badge over the headline; one ring that turns,
// slowly. The brain is a page of an anatomy atlas, not a sign
// for "AI": coloured and named by its parts, and a part lights up when pointed at.
//
// It has four subjects that take turns: medicine first, then engineering,
// chemistry and history, so nobody thinks FORKSAI is only for doctors. The other
// three pictures were modelled by FORKSAI in code (the caffeine from its real
// 3D geometry). They change every three seconds, and the words on the cards fade
// over to the new subject. Pointing at the picture holds it, and choosing a
// subject stays on it. The jet engine turns: its fan, compressor and turbine are
// twelve small pictures of one blade's step, played in a loop (Spin, below).
// lib/heroPace.js keeps all of this light on a slow device.
//
// The brain is rendered from BodyParts3D (© The Database Center for Life
// Science, CC BY 4.0), credited in SiteFooter. The colours, names and
// the map that finds the part under the pointer all come from that model. Font: DM Sans, the app's own (SIL OFL, licence
// in public/fonts). Flags: country-flag-icons (MIT).
//
// From 900px wide it is one 1440 by 730 design that scales with the width (--u
// is one of its pixels). Under that the words flow as on any page and only the
// ring scales.

import { useEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import { checkDevice, pace, watchFrame } from "@/lib/heroPace";

const tick = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6.4l2.4 2.4 4.6-5.2"/></svg>';
const quiz = (q, ...o) => ["Quiz", `<b>${q}</b><span class="ho-opts">${o.map((x) => (x[0] === "*" ? `<u class="ho-ok">${tick}${x.slice(1)}</u>` : `<u>${x}</u>`)).join("")}</span>`];
const card = (q, a) => ["Flashcard", `<b>${q}</b><p>${a}</p>`];
const big = (q, a) => ["Flashcard", `<b>${q}</b><p class="ho-big">${a}</p>`];
const board = (t, svg) => ["Miso's board", `<b class="ho-math">${t}</b>${svg}`, "dark"];
const exam = (t, n, clock) => ["Practice exam", `<b>${t}</b><p>${n}</p><span class="ho-clock">${clock}</span>`];
const notes = (t, l, mark) => ["Notes", `<b>${t}</b><p>${l}<br><mark>${mark}</mark></p>`];
const again = (t) => ["Review", `<b>${t}</b><p>Forgotten twice, so it<br>comes back tomorrow.</p>`];

// Where a part's name can stand, and the end of the line that points at it.
const SPOTS = { tl: [474, 480], tr: [962, 470], bl: [494, 890], br: [790, 890] };

// A subject: its picture in /public/hero (`file`, each part lit as
// `file-part.webp`, and `file-map.png`, small and grey, to find the part under
// the pointer), its parts [id, name, what it does, spot, dot x, y, grey in the
// map] in the scene's own units, and its cards in the order of PANELS. Kept to
// what reads at a glance while the ring turns.
const SUBJECTS = [
  { name: "Medicine", file: "brain", base: "brain-atlas", parts: [
    ["frontal", "Frontal lobe", "Plans and moves", "tr", 877, 525, 40],
    ["parietal", "Parietal lobe", "Senses touch", "tl", 541, 562, 80],
    ["temporal", "Temporal lobe", "Hears and remembers", "br", 712, 790, 120],
    ["cerebellum", "Cerebellum", "Keeps balance", "bl", 566, 814, 200],
  ], cards: [card("Foot drop: which nerve?", "The common fibular nerve."), quiz("Chambers in a heart", "2", "3", "*4"), again("Brachial plexus"), big("The longest bone?", "The femur"),
    board("CO = HR × SV", '<svg class="ho-ecg" viewBox="0 0 200 30" fill="none" stroke="#CCFF00" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 20h22c4 0 4-6 8-6s4 6 8 6h6l3 4 6-22 6 26 3-8h8c5 0 6-9 11-9s6 9 11 9h22c4 0 4-6 8-6s4 6 8 6h6l3 4 6-22 6 26 3-8h8c5 0 6-9 11-9s6 9 11 9h6"/></svg>'), exam("USMLE Step 1", "Question 14 of 40", "38:20"), notes("Beta blockers", "Slow the heart rate.", "Take care in asthma.")] },
  { name: "Engineering", file: "jet", parts: [
    ["fan", "Fan", "Pulls the air in", "tl", 560, 560, 40],
    ["compressor", "Compressor", "Squeezes it", "bl", 668, 690, 80],
    ["combustor", "Combustor", "Burns the fuel", "br", 822, 668, 120],
    ["turbine", "Turbine", "Drives the fan", "tr", 905, 560, 160],
  ], cards: [card("Unit of stress?", "The pascal, or N/m²."), quiz("Which is stiffer?", "*Steel", "Aluminium"), again("Fourier series"), big("Derivative of sin x?", "cos x"),
    board("V = IR", '<svg class="ho-ecg" viewBox="0 0 200 30" fill="none" stroke="#CCFF00" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 16h52l5-9 9 18 9-18 9 18 9-18 9 18 9-18 5 9h72"/></svg>'), exam("Fluids final", "Question 6 of 20", "24:15"), notes("Bernoulli", "Faster flow means", "lower pressure.")] },
  { name: "Chemistry", file: "caffeine", parts: [
    ["nitrogen", "Nitrogen", "Makes three bonds", "tl", 659, 593, 80],
    ["oxygen", "Oxygen", "Makes two bonds", "tr", 943, 607, 120],
    ["hydrogen", "Hydrogen", "Makes one bond", "bl", 530, 774, 160],
    ["carbon", "Carbon", "Makes four bonds", "br", 747, 745, 40],
  ], cards: [card("What molecule is this?", "Caffeine, from your coffee."), quiz("Protons in carbon", "5", "*6", "7"), again("Periodic trends"), big("Symbol for gold?", "Au"),
    board("PV = nRT", '<svg class="ho-ecg" viewBox="0 0 200 30" fill="none" stroke="#CCFF00" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2v24h184M14 4c10 14 40 19 172 20M34 4c14 9 50 14 152 15"/></svg>'), exam("Organic final", "Question 9 of 25", "41:10"), notes("Le Chatelier", "Push a balance and it", "shifts to push back.")] },
  { name: "History", file: "temple", parts: [
    ["pediment", "Pediment", "Crowns the front", "tl", 640, 545, 40],
    ["frieze", "Frieze", "Tells the stories", "tr", 850, 578, 80],
    ["columns", "Columns", "Carry the roof", "br", 778, 715, 120],
    ["steps", "Steps", "Raise the temple", "bl", 560, 790, 160],
  ], cards: [card("First Roman emperor?", "Augustus, from 27 BC."), quiz("Berlin Wall fell in", "1987", "*1989", "1991"), again("French Revolution"), big("Who wrote The Prince?", "Machiavelli"),
    board("1914 to 1918", '<svg class="ho-ecg" viewBox="0 0 200 30" fill="none" stroke="#CCFF00" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15h192M4 9v12M52 11v8M100 11v8M148 11v8M196 9v12"/></svg>'), exam("World history", "Question 2 of 8", "52:30"), notes("Magna Carta", "Sealed in 1215.", "The king obeys the law.")] },
];
const STAY_MS = 3000; // how long a subject stays

// Next to the four: how many more there are. Studyportals, the largest course
// directory, says it lists "270K+ programmes" (studyportals.com, read 30 Dec
// 2026). Nobody has counted every course in the world, so this is a floor.
const MORE_COURSES = "270,000";

// The engine's turning parts, as one sheet of frames that is laid over the
// still picture. `box` is where the sheet's frames sit on it, in hundredths.
const SPIN = { src: "/hero/jet-spin.webp", frames: 12, across: 4, w: 779, h: 503, box: [2.627, 12.055, 94.322, 75.262], ms: 1000 / 24 };
// While it plays, the few still blade tips that stand against the page are cut
// out of the picture behind it, or they would show between the moving ones.
const SPIN_CUT = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAk4AAAHdAQMAAADRjWTGAAAABlBMVEUAAAAAAAClZ7nPAAAAAnRSTlP/AOW3MEoAAAINSURBVHja7doxbtRAFMbxb2Yt4W5dpnRBkZITkFVEyRWQOAIHQMI3w3ACToCcPoWzIMUE40eRJcLQMV/hoP+vc/PpzfObsbVeCQAAAAAAAAAA4NF4Y0s6m3+7yEVRT7Mt6jLZFrjEM1NVKcVLU1SllE3r20eEqapmdVUU1a7iiqIOks49vYqIeGupKq0DSqLyQ15xVCVJ6hxRtaTobBO6hGWBjWwj2q4Dy7fjuSsq6YWtqsiOqINWM1pyOIckRUrlVf2KMAzpLiIi5rC1Pck3V46o6tT8xlDVnTQoP4x7SdSt1Gg+jVdR1Dx2aqSlKm9z0kVExLy4zj5T1C4i4ls45mrRV9eDPvraNuT77xFfLL1SiojbxbIHY5HkiVInTaaT4YOk+bWlWc/fRUyjparP0jDVlqhrqU2eXk2SjpXtQK58Z/tgiurv39gcUYP0yRQ1dn/17F/dvFf/yhOlj7qabU/l/WgbhuPILxsAAAAAAAAAgMcl9ZLpQ2FubVFV4/tGX2/nc/8fRXmipm1WNf3vbR99VQ2+qnpbw59ok3ews0U1B9vS9r472BjbPmzxDhqjWmNVvo1z4avq/l9FO0fUj+MW237wRWVflO9f7qc7mLcVlXx7MHxRafH1arZFZd/71TL6qhpsUdUmz/a6t0VNvpXtBAAAAAAAAAAAAAAAAAAAAAAAAAAAAADANvwEJVeButGEgEwAAAAASUVORK5CYII=";

// [angle, arc, y, height]: four above and three below, with gaps wide enough
// that most of the picture shows at any moment.
const PANELS = [[-24, 38, -24, 88], [66, 38, -18, 96], [156, 38, -21, 94], [246, 38, -26, 88], [32, 38, 88, 92], [152, 38, 88, 88], [272, 38, 88, 94]];

const R = 339;
// Degrees: a panel bends because it is cut into strips this wide. On a phone the
// cards are half the size, so wider strips look the same and are half the work.
const STRIP = 3.4, STRIP_SMALL = 6.4;

function fill(subject, i, W, H) {
  const [label, html, tone] = SUBJECTS[subject].cards[i];
  return `<div class="ho-pn${tone ? ` ho-${tone}` : ""}" style="width:${W}px;height:${H}px"><div class="ho-ct"><small>${label}</small>${html}</div></div>`;
}

// Where the reader's eye is, measured from the middle of the ring, and the
// ring's tilt. Both must match .ho-stage, .ho-ring and .ho-tilt below.
const EYE = [907 - 729, 708 - 640, 1980], TILT_X = 15.7, TILT_Z = -2.8;

// Turns only while it is on screen, and not at all for reduced motion.
// `want` is the subject to show, and `sync` puts it on the cards.
function buildRing(spin, root, seconds, want) {
  const strip = checkDevice() || root.clientWidth < 900 ? STRIP_SMALL : STRIP;
  const rad = Math.PI / 180, strips = [], panels = [];
  let target = want.current;
  const cx = Math.cos(TILT_X * rad), sx = Math.sin(TILT_X * rad), cz = Math.cos(TILT_Z * rad), sz = Math.sin(TILT_Z * rad);
  spin.replaceChildren(...PANELS.map(([phi, arc, y, H], k) => {
    const n = Math.ceil(arc / strip), d = arc / n, W = R * arc * rad, slice = W / n, chord = 2 * R * Math.sin((d * rad) / 2) + 1.2;
    const panel = { shown: target, faces: [], html: (n) => fill(n, k, W.toFixed(1), H) };
    panels.push(panel);
    const el = document.createElement("div");
    el.className = "ho-pnl";
    for (let i = 0; i < n; i++) {
      const at = phi - arc / 2 + d * (i + 0.5), st = document.createElement("div");
      st.className = "ho-st";
      st.style.cssText = `width:${chord.toFixed(2)}px;height:${H}px;left:${(-chord / 2).toFixed(2)}px;top:${y - H / 2}px;transform:rotateY(${at.toFixed(3)}deg) translateZ(${(R * Math.cos((d * rad) / 2)).toFixed(2)}px)`;
      st.innerHTML = `<div style="position:absolute;top:0;left:${(-(i * slice) - (chord - slice) / 2).toFixed(2)}px">${panel.html(target)}</div>`;
      const piece = { st, at, y, back: null };
      strips.push(piece); panel.faces.push(st.firstChild);
      el.appendChild(st);
    }
    return el;
  }));
  // A card is one solid thing all the way round: each strip shows its blank
  // back until the moment it turns to face the reader, then its words.
  const place = (a) => {
    spin.style.transform = `rotateY(${a.toFixed(2)}deg)`;
    for (const p of strips) {
      const t = (p.at + a) * rad, nx = Math.sin(t), nz = Math.cos(t);
      // The way the strip faces, and where it is, after the tilt.
      const Nx = cz * nx, ny = sz * nx, Ny = cx * ny - sx * nz, Nz = sx * ny + cx * nz;
      const px = cz * R * nx - sz * p.y, qy = sz * R * nx + cz * p.y, py = cx * qy - sx * R * nz, pz = sx * qy + cx * R * nz;
      const back = Nx * (EYE[0] - px) + Ny * (EYE[1] - py) + Nz * (EYE[2] - pz) < 0;
      if (back !== p.back) { p.back = back; p.st.classList.toggle("ho-bk", back); }
    }
  };
  const deal = (p) => {
    if (p.shown === target) return;
    p.shown = target;
    const html = p.html(target);
    for (const f of p.faces) f.innerHTML = html;
  };
  let fade = 0;
  const sync = () => {
    target = want.current;
    clearTimeout(fade);
    spin.classList.add("ho-swap");
    // One card a refresh, so the change is never one long piece of work; where
    // refreshes are slow, the rest at once, so the cards are never blank for long.
    const next = (i, from) => requestAnimationFrame(() => {
      if (i < panels.length) {
        if (performance.now() - from > 120) { panels.forEach(deal); next(panels.length, from); } else { deal(panels[i]); next(i + 1, from); }
      } else spin.classList.remove("ho-swap");
    });
    fade = setTimeout(() => next(0, performance.now()), 200);
  };
  place(0);
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return { sync, stop() {} };
  // The ring moves about a pixel in a thirtieth of a second, so drawing it more
  // often than that shows nothing and costs battery.
  let raf = 0, angle = 0, last = 0, drawn = 0;
  const tick = (now) => {
    if (pace.level > 1) return;
    raf = requestAnimationFrame(tick);
    if (last) watchFrame(now - last);
    last = now;
    const gap = now - drawn;
    if (gap < (pace.level ? 64 : 31)) return;
    angle = (angle + (Math.min(gap, 100) / 1000) * (360 / seconds)) % 360;
    drawn = now;
    place(angle);
  };
  const seen = new IntersectionObserver(([e]) => {
    cancelAnimationFrame(raf);
    last = 0;
    if (e.isIntersecting) raf = requestAnimationFrame(tick);
  });
  seen.observe(root);
  return { sync, stop() { seen.disconnect(); cancelAnimationFrame(raf); clearTimeout(fade); } };
}

// The engine turning. It plays only while its slide is the one showing and on
// screen, stops on its first frame (the still picture) when a part is lit, and
// on a slow device does nothing at all, not even the download.
function Spin({ play, hold }) {
  const ref = useRef(null), held = useRef(hold);
  useEffect(() => { held.current = hold; }, [hold]);
  useEffect(() => {
    if (!play || checkDevice() || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const c = ref.current, x = c.getContext("2d"), img = new Image();
    let raf = 0, last = 0, f = 0, gone = false, cut = false;
    const draw = () => {
      x.clearRect(0, 0, SPIN.w, SPIN.h);
      x.drawImage(img, (f % SPIN.across) * SPIN.w, Math.floor(f / SPIN.across) * SPIN.h, SPIN.w, SPIN.h, 0, 0, SPIN.w, SPIN.h);
    };
    const tick = (now) => {
      if (pace.level && !f) return;
      raf = requestAnimationFrame(tick);
      if (now - last < SPIN.ms - 2 || (held.current && !f)) return;
      last = now;
      f = (f + 1) % SPIN.frames;
      if (!cut) { cut = true; c.parentNode.classList.add("ho-cut"); }
      draw();
    };
    const seen = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) raf = requestAnimationFrame(tick); });
    img.src = SPIN.src;
    img.decode().then(() => { if (!gone) seen.observe(c); }).catch(() => {});
    return () => { gone = true; seen.disconnect(); cancelAnimationFrame(raf); };
  }, [play]);
  const [l, t, w, h] = SPIN.box;
  return <canvas ref={ref} className="ho-turn" width={SPIN.w} height={SPIN.h} style={{ left: `${l}%`, top: `${t}%`, width: `${w}%`, height: `${h}%` }} />;
}

const MAP_W = 142, MAP_H = 115;

const FLAGS = ["gb", "us", "de", "in", "pl"];

export default function HeroOrbit({ institutions, countries, onStart, onSample }) {
  const root = useRef(null), spin = useRef(null), ring = useRef(null);
  const maps = useRef({}); // subject: the map's pixels, or false while it loads
  const last = useRef(null); // where the pointer was, for a first touch that comes before the map
  const lift = useRef(0);
  const inView = useRef(true);
  const [subject, setSubject] = useState(0);
  const [part, setPart] = useState(null);
  const [lit, setLit] = useState(false); // the lit parts load a moment after the page
  const [rest, setRest] = useState(false); // the other pictures, later still
  const [held, setHeld] = useState(false); // someone is pointing at the picture
  const [picked, setPicked] = useState(false); // someone chose a subject: stop taking turns
  const want = useRef(0);
  const now = SUBJECTS[subject];

  useEffect(() => {
    const built = buildRing(spin.current, root.current, 90, want);
    ring.current = built;
    const seen = new IntersectionObserver(([e]) => { inView.current = e.isIntersecting; });
    seen.observe(root.current);
    const a = setTimeout(() => setLit(true), 2000), b = setTimeout(() => setRest(true), 700);
    checkDevice();
    return () => { built.stop(); clearTimeout(lift.current); seen.disconnect(); clearTimeout(a); clearTimeout(b); };
  }, []);

  const go = (n) => {
    if (n === want.current) return;
    want.current = n;
    last.current = null;
    setPart(null); setRest(true); setSubject(n);
    ring.current?.sync();
  };
  // The subjects take turns while nobody is pointing at the picture
  // and the hero is on screen.
  useEffect(() => {
    if (held || picked || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    let t = 0;
    const wait = (ms) => { t = setTimeout(() => (document.hidden || !inView.current ? wait(1500) : go((want.current + 1) % SUBJECTS.length)), ms); };
    wait(STAY_MS);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subject, held, picked]);

  const find = () => {
    const at = last.current, map = maps.current[want.current];
    if (!map || !at) return;
    const [x, y] = [Math.floor(at[0] * MAP_W), Math.floor(at[1] * MAP_H)];
    const v = x < 0 || y < 0 || x >= MAP_W || y >= MAP_H ? 0 : map[(y * MAP_W + x) * 4];
    setPart(SUBJECTS[want.current].parts.find((p) => Math.abs(p[6] - v) < 8)?.[0] || null);
  };
  const wake = () => {
    const n = want.current;
    if (maps.current[n] !== undefined) return;
    maps.current[n] = false;
    setLit(true);
    const img = new Image();
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = MAP_W; c.height = MAP_H;
      const x = c.getContext("2d", { willReadFrequently: true });
      x.drawImage(img, 0, 0, MAP_W, MAP_H);
      maps.current[n] = x.getImageData(0, 0, MAP_W, MAP_H).data;
      if (n === want.current) find();
    };
    img.src = `/hero/${SUBJECTS[n].file}-map.png`;
  };
  // A mouse holds the picture until it leaves. A finger holds it for a while: a
  // touch is often only the start of a scroll.
  const hold = (e) => {
    setHeld(true);
    clearTimeout(lift.current);
    if (e.pointerType === "touch") lift.current = setTimeout(() => setHeld(false), 5000);
  };
  const point = (e) => {
    hold(e);
    wake();
    const b = e.currentTarget.getBoundingClientRect();
    last.current = [(e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height];
    find();
  };
  const light = (id) => (e) => { hold(e); wake(); setPart(id); };
  // A finger lifting is not leaving: the part it touched stays lit.
  const leave = (e) => { if (e.pointerType === "touch") return; last.current = null; setPart(null); setHeld(false); };

  // The headline waits for its own font rather than changing shape on screen.
  preload("/fonts/dm-sans.woff2", { as: "font", type: "font/woff2", crossOrigin: "anonymous" });

  return (
    <section ref={root} className="ho">
      <style>{CSS}</style>
      <div className="ho-in">
        <div className="ho-words">
          <h1 className="ho-h1">Learn anything, <span>and remember it.</span></h1>
          <p className="ho-sub">Upload a lecture and get flashcards made from it. Miso, your AI tutor, teaches you the ones you get wrong.</p>
          <div className="ho-btns">
            <button type="button" className="ho-btn ho-go" onClick={onStart}>Start studying free</button>
            <button type="button" className="ho-btn ho-watch" onClick={onSample}>See Miso teach</button>
          </div>
        </div>

        <div className="ho-scene" aria-hidden="true"><div className="ho-stage"><div className="ho-world">
          <div className="ho-pic" onPointerEnter={point} onPointerMove={point} onPointerDown={point} onPointerLeave={leave}>
            {SUBJECTS.map((x, n) => (n === 0 || rest) && (
              <div key={x.file} className={`ho-obj${n === subject ? " ho-obj-on" : ""}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/hero/${x.base || x.file}.webp`} alt="" width={1180} height={954} draggable={false} fetchPriority={n === 0 ? "high" : "low"} />
                {x.file === "jet" && <Spin play={n === subject} hold={Boolean(part)} />}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {lit && n === subject && x.parts.map(([id]) => <img key={id} className={`ho-lit${part === id ? " ho-lit-on" : ""}`} src={`/hero/${x.file}-${id}.webp`} alt="" width={1180} height={954} draggable={false} />)}
              </div>
            ))}
          </div>
          <div className="ho-parts" key={subject}>
            <svg viewBox="0 0 1440 940">{now.parts.map(([id, , , at, x, y]) => <g key={id} className={part === id ? "ho-on" : ""}><path d={`M${x} ${y}L${SPOTS[at].join(" ")}`} /><circle cx={x} cy={y} r="4.5" /></g>)}</svg>
            {now.parts.map(([id, title, does, at]) => <span key={id} className={`ho-${at}${part === id ? " ho-on" : ""}`} onPointerEnter={light(id)} onPointerDown={light(id)} onPointerLeave={leave}><b>{title}</b><i>{does}</i></span>)}
          </div>
          <div className="ho-ring"><div className="ho-tilt"><div className="ho-spin" ref={spin} /></div></div>
        </div></div></div>

        <div className="ho-row">
          {SUBJECTS.map((x, n) => <button key={x.name} type="button" className="ho-tab" aria-pressed={n === subject} onClick={() => { setPicked(true); go(n); }}>{x.name}</button>)}
          <span className="ho-more">+ {MORE_COURSES} more courses</span>
        </div>

        <div className="ho-trust">
          <span className="ho-flags" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {FLAGS.map((f) => <img key={f} src={`/hero/flag-${f}.svg`} alt="" width={32} height={32} />)}
          </span>
          <p>Students at {institutions} institutions in {countries} countries,<br /> from medicine to engineering to history.</p>
        </div>
        <p className="ho-voice">
          Miso&apos;s voice, powered by
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/cartesia.webp" alt="Cartesia" width={420} height={60} />
        </p>
      </div>
    </section>
  );
}

const px = (n) => `calc(var(--u) * ${n})`;

const CSS = `
@font-face { font-family: "DM Sans"; font-weight: 100 1000; font-display: swap; src: url(/fonts/dm-sans.woff2) format("woff2"); }
.ho { container-type: inline-size; position: relative; font-family: "DM Sans", system-ui, sans-serif; color: #121212; -webkit-font-smoothing: antialiased; }
.ho-in { --u: calc(100cqw / 1440); position: relative; height: ${px(730)}; margin-top: max(0px, 64px - ${px(64)}); overflow: hidden; }
.ho-words { position: absolute; left: ${px(76)}; top: ${px(158)}; width: ${px(620)}; z-index: 3; }
.ho-h1 { margin: 0; font-weight: 700; font-size: ${px(75)}; line-height: 1.04; letter-spacing: -.028em; color: #121212; } .ho-h1 span { display: block; }
.ho-sub { max-width: ${px(530)}; margin: ${px(24)} 0 0; font-size: ${px(19)}; line-height: 1.42; letter-spacing: -.005em; color: #1C2618; }
.ho-btns { display: flex; gap: ${px(12)}; margin-top: ${px(28)}; }
.ho-btn { height: ${px(52)}; padding: 0 ${px(24)}; border: 0; border-radius: ${px(12)}; font: 600 ${px(16.5)}/1 "DM Sans", sans-serif; letter-spacing: -.005em; cursor: pointer; transition: background .2s; }
.ho-go { background: #141414; color: #fff; } .ho-go:hover { background: #3A3A36; }
.ho-watch { background: #FDFCFA; color: #141414; } .ho-watch:hover { background: #E9E7E0; }
.ho-btn:focus-visible, .ho-tab:focus-visible { outline: 2px solid #141414; outline-offset: 3px; }
.ho-row { position: absolute; right: ${px(68)}; bottom: ${px(8)}; z-index: 3; display: flex; gap: 4px; }
.ho-tab { display: inline-flex; align-items: center; gap: 6px; height: 34px; padding: 0 12px; border: 0; border-radius: 9px; background: transparent; color: #1C2618; font: 600 14px/1 "DM Sans", sans-serif; cursor: pointer; transition: background .2s; } .ho-tab:hover { background: rgba(253,252,250,.6); } .ho-tab[aria-pressed="true"] { background: #FDFCFA; color: #121212; } .ho-more { display: inline-flex; align-items: center; height: 34px; padding: 0 0 0 12px; color: #1C2618; font: 500 14px/1 "DM Sans", sans-serif; white-space: nowrap; }

.ho-scene { position: absolute; left: 0; top: 0; width: 100%; height: 100%; pointer-events: none; }
.ho-stage { position: absolute; left: ${px(270)}; top: ${px(-330)}; width: 1440px; height: 940px; transform-origin: 0 0; transform: scale(calc(tan(atan2(100cqw, 1440px)) * 1.08)); perspective: 1980px; perspective-origin: 907px 708px; }
.ho-world { position: absolute; inset: 0; transform-style: preserve-3d; }
.ho-pic { position: absolute; left: 470px; top: 446px; width: 512px; height: 414px; transform: translateZ(0); pointer-events: auto; touch-action: manipulation; }
.ho-obj { position: absolute; inset: 0; opacity: 0; transition: opacity .35s .2s; } .ho-obj-on { opacity: 1; transition: opacity .35s .1s; } .ho-obj img { position: absolute; left: 0; top: 0; width: 100%; height: 100%; max-width: none; user-select: none; } .ho-obj .ho-turn { position: absolute; } .ho-cut > img:first-child { -webkit-mask: url(${SPIN_CUT}) 0 0 / 100% 100%; mask: url(${SPIN_CUT}) 0 0 / 100% 100%; } .ho-lit { opacity: 0; transition: opacity .16s; } .ho-lit-on { opacity: 1; }
.ho-ring { position: absolute; left: 729px; top: 640px; width: 0; height: 0; transform-style: preserve-3d; }
.ho-tilt { position: absolute; transform-style: preserve-3d; transform: rotateX(15.7deg) rotateZ(-2.8deg); }
.ho-spin, .ho-pnl { position: absolute; left: 0; top: 0; transform-style: preserve-3d; }
.ho-parts { animation: ho-in .3s .3s both; position: absolute; inset: 0; transform: translateZ(1px); font-size: 14.5px; color: #141414; }
@keyframes ho-in { from { opacity: 0; } to { opacity: 1; } }
.ho-parts svg { position: absolute; left: 0; top: 0; width: 1440px; height: 940px; } .ho-parts path { stroke: #141414; stroke-width: 1.3; } .ho-parts circle { fill: #141414; stroke: #FDFCFA; stroke-width: 1.8; } .ho-parts .ho-on path { stroke-width: 2.4; }
.ho-parts span { position: absolute; margin: -5px -9px; padding: 5px 9px; border-radius: 8px; white-space: nowrap; pointer-events: auto; transition: background .16s; } .ho-parts span.ho-on { background: #FDFCFA; }
.ho-parts b { display: block; font-weight: 700; line-height: 18px; } .ho-parts i { display: block; font-style: normal; font-size: 12.5px; line-height: 16px; color: #26331F; }
.ho-tr { left: 969px; top: 452px; } .ho-tl { right: 973px; top: 446px; text-align: right; } .ho-br { left: 797px; top: 882px; } .ho-bl { right: 953px; top: 882px; text-align: right; }
.ho-st { position: absolute; overflow: hidden; }
.ho-pn { position: absolute; left: 0; top: 0; border-radius: 15px; overflow: hidden; background: linear-gradient(100deg, #F4F4F2, #FDFDFC 42%, #EBEBE8); box-shadow: inset 0 0 0 1px #fff, inset 0 -14px 24px rgba(0,0,0,.03); color: #161616; }
.ho-dark { background: #191919; box-shadow: inset 0 0 0 1px #2E2E2E; color: #fff; }
.ho-bk .ho-pn { background: #E3E2DD; box-shadow: inset 0 0 0 1px #F3F2EE; } .ho-bk .ho-dark { background: #C6C5BF; } .ho-bk .ho-ct { visibility: hidden; }
.ho-swap .ho-ct { opacity: 0; }
.ho-ct { transition: opacity .2s; position: absolute; inset: 0; box-sizing: border-box; padding: 11px 17px; text-align: left; }
.ho-pn small { display: block; font-size: 10.5px; line-height: 13px; letter-spacing: -.005em; color: #77756F; } .ho-dark small { color: #A5A39D; }
.ho-pn b { display: block; margin-top: 4px; font-size: 17px; font-weight: 600; letter-spacing: -.015em; line-height: 20px; white-space: nowrap; }
.ho-pn p { margin: 4px 0 0; font-size: 13px; line-height: 16.5px; letter-spacing: -.012em; white-space: nowrap; color: #5E5C57; }
.ho-pn mark { margin: 0 -3px; padding: 0 3px; border-radius: 3px; background: #DDFB6A; color: #161616; }
.ho-pn .ho-big { margin-top: 3px; font-size: 23px; line-height: 26px; color: #161616; }
.ho-pn .ho-math { margin: 5px 0 0; font-size: 23px; line-height: 27px; } .ho-ecg { display: block; width: 100%; margin-top: 5px; }
.ho-pn u { text-decoration: none; } .ho-opts { display: flex; gap: 6px; margin-top: 9px; } .ho-opts u { height: 24px; padding: 0 10px; display: inline-flex; align-items: center; gap: 4px; border-radius: 12px; background: #E9E8E4; font-size: 12.5px; font-weight: 500; letter-spacing: -.01em; } .ho-opts .ho-ok { background: #161616; color: #fff; } .ho-ok svg { width: 11px; height: 11px; color: #CCFF00; }
.ho-pn .ho-clock { position: absolute; right: 17px; top: 27px; font-size: 25px; font-weight: 500; letter-spacing: -.045em; }

.ho-trust { position: absolute; left: ${px(76)}; top: ${px(530)}; z-index: 2; display: flex; align-items: center; gap: ${px(16)}; font-size: ${px(14.5)}; line-height: 1.4; color: #1C2618; } .ho-trust p { margin: 0; }
.ho-flags { display: flex; flex-shrink: 0; padding-right: ${px(8)}; } .ho-flags img { width: ${px(30)}; height: ${px(30)}; margin-right: ${px(-8)}; border-radius: 50%; object-fit: cover; box-shadow: 0 0 0 ${px(2)} #FDFCFA; }
.ho-voice { position: absolute; left: ${px(76)}; top: ${px(604)}; z-index: 2; display: flex; align-items: center; gap: ${px(9)}; margin: 0; font-size: ${px(14.5)}; line-height: 1.4; color: #1C2618; } .ho-voice img { width: auto; height: ${px(17)}; }

@container (max-width: 1099px) { .ho-sub { font-size: max(${px(19)}, 14.5px); } .ho-trust, .ho-voice { font-size: max(${px(14.5)}, 12px); } }
@container (max-width: 899px) {
  .ho-in { --u: 1px; height: auto; margin-top: 0; padding: 96px 20px 40px; }
  .ho-words { position: static; width: auto; } .ho-h1 { font-size: clamp(33px, 11cqw, 84px); }
  .ho-sub { max-width: 520px; margin-top: 18px; font-size: 17.5px; }
  .ho-btns { max-width: 420px; flex-direction: column; gap: 10px; margin-top: 24px; } .ho-btn { height: 54px; font-size: 17px; }
  .ho-scene { position: relative; height: calc(100cqw * .7); margin: 26px -20px 0; width: 100cqw; }
  .ho-stage { left: 0; top: 0; transform: scale(tan(atan2(100cqw, 780px))) translate(-339px, -404px); }
  .ho-parts { font-size: 22px; } .ho-parts b { line-height: 28px; } .ho-parts i { display: none; font-size: 20px; line-height: 24px; } .ho-parts .ho-on i { display: block; } .ho-parts span.ho-on { z-index: 2; } .ho-tr { left: 938px; top: 436px; } .ho-tl { right: 962px; top: 446px; } .ho-bl { right: 950px; top: 892px; }
  .ho-trust { position: static; margin-top: 18px; flex-direction: column; align-items: flex-start; gap: 12px; font-size: 15px; } .ho-trust br { display: none; }
  .ho-voice { position: static; margin-top: 16px; gap: 8px; font-size: 15px; } .ho-voice img { height: 18px; }
  .ho-row { position: static; margin: 10px -9px 0; gap: 0; } .ho-tab { padding: 0 9px; height: 38px; } .ho-row { flex-wrap: wrap; } .ho-more { padding: 0 9px; height: 30px; }
}
@media (prefers-reduced-motion: reduce) { .ho-obj, .ho-parts { transition: none; animation: none; } }
`;
