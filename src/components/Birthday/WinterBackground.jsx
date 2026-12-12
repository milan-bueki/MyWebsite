import { useEffect, useRef } from "react";

// Deterministic PRNG so stars/landscape are identical on every render (and pure).
function rng(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rand = rng(29);
const STARS = Array.from({ length: 90 }, () => ({
  x: rand() * 100,
  y: rand() * 62,
  size: rand() < 0.85 ? 1 + rand() * 1.2 : 2.2 + rand(),
  twinkle: rand() < 0.35,
  delay: (rand() * 8).toFixed(2),
  dur: (3 + rand() * 4).toFixed(2),
}));

// Low-poly mountain: body, jagged snow cap and a shaded right facet.
function mountain([x, y, hw], base) {
  const h = base - y;
  const lx = x - hw * 0.32;
  const rx = x + hw * 0.32;
  const sy = y + h * 0.32;
  const teeth = [];
  for (let i = 1; i < 6; i++) {
    teeth.push(`${(lx + ((rx - lx) * i) / 6).toFixed(1)} ${(sy + (i % 2 ? -h * 0.09 : h * 0.02)).toFixed(1)}`);
  }
  return {
    body: `M${x - hw} ${base} L${x} ${y} L${x + hw} ${base}Z`,
    snow: `M${x} ${y} L${lx} ${sy} L${teeth.join(" L")} L${rx} ${sy}Z`,
    shade: `M${x} ${y} L${x + hw} ${base} L${x + hw * 0.1} ${base}Z`,
  };
}

const FAR = [[80, 250, 190], [300, 215, 200], [520, 240, 180], [710, 165, 240], [930, 205, 210], [1150, 180, 220], [1370, 230, 190]].map((m) => mountain(m, 440));
const MID = [[40, 320, 170], [250, 300, 180], [610, 285, 170], [880, 265, 200], [1270, 290, 200]].map((m) => mountain(m, 450));

// [x, bottom, height]
const FAR_TREES = [[150, 420, 52], [190, 424, 64], [380, 418, 48], [420, 422, 60], [560, 425, 44], [640, 426, 58], [680, 424, 46], [820, 418, 50], [905, 416, 62], [1180, 420, 56], [1210, 424, 44], [1300, 418, 66], [1340, 420, 50]];
const NEAR_TREES = [[60, 492, 210], [150, 488, 150], [330, 486, 112], [468, 482, 84], [960, 478, 100], [1015, 484, 128], [1240, 484, 175], [1340, 494, 235], [1420, 488, 165]];

function Trees({ list, color }) {
  return list.map(([x, bottom, h]) => (
    <use key={`${x}-${h}`} href="#bd-fir" x={x - h * 0.21} y={bottom - h} width={h * 0.42} height={h} color={color} />
  ));
}

function Landscape() {
  return (
    <svg className="bday-land" viewBox="0 0 1440 600" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <symbol id="bd-fir" viewBox="0 0 40 100">
          <rect x="17.5" y="80" width="5" height="16" fill="#2A2320" />
          <path d="M20 2 L34 30 L6 30Z M20 20 L37 55 L3 55Z M20 42 L40 84 L0 84Z" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M20 2 L27 16 Q23 14 20 17 Q17 14 13 16Z M20 20 L28.5 37 Q24 34 20 38 Q16 34 11.5 37Z M20 42 L30 62 Q25 58 20 62 Q15 58 10 62Z" fill="#E0EDF5" />
          <path d="M6 30 Q13 27 20 30 Q27 27 34 30 Q27 33 20 31 Q13 33 6 30Z M3 55 Q11 51 20 55 Q29 51 37 55 Q28 58 20 56 Q12 58 3 55Z M0 84 Q10 80 20 84 Q30 80 40 84 Q30 87 20 85 Q10 87 0 84Z" fill="#D3E3EE" />
          <path d="M20 2 L34 30 L20 30Z M20 20 L37 55 L20 55Z M20 42 L40 84 L20 84Z" fill="#000" opacity="0.18" />
        </symbol>
        <linearGradient id="bd-haze" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#28465D" stopOpacity="0" />
          <stop offset="1" stopColor="#28465D" stopOpacity="0.55" />
        </linearGradient>
        <linearGradient id="bd-hill-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#B4CBDB" />
          <stop offset="1" stopColor="#8EA9BE" />
        </linearGradient>
        <linearGradient id="bd-hill-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E0EDF5" />
          <stop offset="1" stopColor="#BCD1E0" />
        </linearGradient>
        <radialGradient id="bd-window" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#F4E6CB" stopOpacity="0.6" />
          <stop offset="1" stopColor="#F4E6CB" stopOpacity="0" />
        </radialGradient>
      </defs>

      {FAR.map((m) => (
        <g key={m.body}>
          <path d={m.body} fill="#2D4D66" />
          <path d={m.snow} fill="#A9C2D4" />
          <path d={m.shade} fill="#0A1626" opacity="0.28" />
        </g>
      ))}
      <rect x="0" y="260" width="1440" height="200" fill="url(#bd-haze)" />
      {MID.map((m) => (
        <g key={m.body}>
          <path d={m.body} fill="#1F3A52" />
          <path d={m.snow} fill="#DCE9F2" />
          <path d={m.shade} fill="#0A1626" opacity="0.32" />
        </g>
      ))}

      <Trees list={FAR_TREES} color="#23435C" />
      <path d="M0 410 C200 380 380 392 560 400 C760 410 900 372 1100 384 C1260 394 1360 380 1440 388 L1440 600 L0 600Z" fill="url(#bd-hill-mid)" />

      {/* Tiny cabin with a warm window */}
      <g>
        <circle cx="1112" cy="378" r="26" fill="url(#bd-window)" />
        <rect x="1092" y="366" width="40" height="24" fill="#4A3934" />
        <rect x="1121" y="346" width="6" height="14" fill="#3B2C28" />
        <path d="M1086 368 L1112 348 L1138 368Z" fill="#3B2C28" />
        <path d="M1086 368 L1112 348 L1138 368 Q1112 360 1086 368Z" fill="#E0EDF5" />
        <rect x="1106" y="373" width="11" height="9" rx="1" fill="#F4E6CB" />
      </g>

      <Trees list={NEAR_TREES} color="#142B3E" />
      <path d="M0 470 C220 440 420 452 620 462 C820 472 1000 440 1200 448 C1320 452 1400 462 1440 466 L1440 600 L0 600Z" fill="url(#bd-hill-front)" />
      <path d="M0 545 C300 522 600 532 900 530 C1150 528 1300 522 1440 532 L1440 600 L0 600Z" fill="#EAF3F9" />
    </svg>
  );
}

function Aurora() {
  return (
    <div className="bday-aurora" aria-hidden="true">
      <div className="aurora-band aurora-band--1">
        <svg viewBox="0 0 1440 360" preserveAspectRatio="none">
          <defs>
            <linearGradient id="bd-aur1" x1="0" y1="300" x2="0" y2="40" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#9BE3C4" stopOpacity="0.85" />
              <stop offset="0.3" stopColor="#79C9AC" stopOpacity="0.55" />
              <stop offset="0.7" stopColor="#3E8FA0" stopOpacity="0.2" />
              <stop offset="1" stopColor="#6E5BA8" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M-100 300 C200 180 450 330 720 230 C980 140 1200 260 1540 170 L1540 40 C1200 130 980 10 720 100 C450 200 200 50 -100 170 Z" fill="url(#bd-aur1)" />
        </svg>
      </div>
      <div className="aurora-band aurora-band--2">
        <svg viewBox="0 0 1440 360" preserveAspectRatio="none">
          <defs>
            <linearGradient id="bd-aur2" x1="0" y1="220" x2="0" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#79C9AC" stopOpacity="0.6" />
              <stop offset="0.5" stopColor="#4FA3A5" stopOpacity="0.25" />
              <stop offset="1" stopColor="#7A68B8" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M-100 160 C250 230 500 120 800 170 C1050 210 1250 110 1540 150 L1540 10 C1250 -20 1050 80 800 40 C500 0 250 100 -100 30 Z" fill="url(#bd-aur2)" />
        </svg>
      </div>
    </div>
  );
}

function Snow() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let flakes = [];
    let raf = 0;

    const make = (y) => {
      const r = 0.6 + Math.random() * 1.9;
      return {
        x: Math.random() * w,
        y: y ?? Math.random() * h,
        r,
        v: 12 + r * 12, // px per second – slow, bigger flakes fall a bit faster
        sway: 8 + Math.random() * 18,
        ph: Math.random() * Math.PI * 2,
        a: 0.35 + Math.random() * 0.5,
      };
    };

    const draw = (t) => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#E0EDF5";
      for (const f of flakes) {
        ctx.globalAlpha = f.a;
        ctx.beginPath();
        ctx.arc(f.x + Math.sin(t / 1600 + f.ph) * f.sway, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const resize = () => {
      const widthChanged = window.innerWidth !== w;
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Mobile URL bars only change the height; don't reshuffle the snow for that.
      if (widthChanged) flakes = Array.from({ length: Math.round(Math.min(120, (w * h) / 9000)) }, () => make());
      if (reduce) draw(0);
    };

    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(now - last, 50) / 1000;
      last = now;
      for (const f of flakes) {
        f.y += f.v * dt;
        if (f.y > h + 5) Object.assign(f, make(-5));
      }
      draw(now);
      raf = requestAnimationFrame(tick);
    };

    resize();
    window.addEventListener("resize", resize);
    if (!reduce) raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} className="bday-snow" aria-hidden="true" />;
}

export default function WinterBackground() {
  return (
    <div className="bday-bg" aria-hidden="true">
      <div className="bday-stars">
        {STARS.map((s, i) => (
          <span
            key={i}
            className={s.twinkle ? "star star--twinkle" : "star"}
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: s.size,
              height: s.size,
              "--delay": `${s.delay}s`,
              "--dur": `${s.dur}s`,
            }}
          />
        ))}
      </div>
      <div className="bday-moon" />
      <Aurora />
      <Landscape />
      <Snow />
    </div>
  );
}
