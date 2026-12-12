// Birthday pizza with two number candles ("2" and "9") that can be tapped to blow out.

const CX = 160;
const CY = 160;

// Wavy melted-cheese outline, computed once.
const CHEESE = (() => {
  const pts = [];
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2;
    const r = 1 + 0.035 * Math.sin(a * 7) + 0.02 * Math.sin(a * 13 + 1);
    pts.push(`${(CX + Math.cos(a) * 122 * r).toFixed(1)} ${(CY + Math.sin(a) * 45 * r).toFixed(1)}`);
  }
  return `M${pts.join(" L")}Z`;
})();

const PEPPERONI = [
  [92, 160], [150, 188], [215, 178], [252, 150], [70, 176], [255, 176], [200, 132], [118, 132], [110, 196],
];
const BASIL = [
  [60, 150, -20], [176, 170, 25], [232, 196, -10], [135, 168, 160], [262, 132, 15],
];
const OLIVES = [[96, 182], [190, 196], [240, 164], [80, 140], [168, 140]];

const CANDLES = [
  { label: "2", x: 108, paths: ["M2 12 C2 -1 24 -1 24 12 C24 24 2 34 2 48 L25 48"] },
  {
    label: "9",
    x: 184,
    paths: ["M2 13 A11 11 0 1 1 24 13 A11 11 0 1 1 2 13", "M24 13 L24 34 C24 46 14 50 4 46"],
  },
];

export default function Pizza({ t, lit, onBlow }) {
  const litCount = lit.filter(Boolean).length;

  return (
    <svg className="pizza" viewBox="0 44 320 200" role="group" aria-label={t.pizza}>
      <defs>
        <radialGradient id="pz-crust" cx="50%" cy="40%" r="60%">
          <stop offset="0.75" stopColor="#F1BC6E" />
          <stop offset="1" stopColor="#D58F48" />
        </radialGradient>
        <radialGradient id="pz-warm" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#FFD58A" stopOpacity="0.55" />
          <stop offset="1" stopColor="#FFD58A" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="pz-flame-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#FFE7A8" stopOpacity="0.75" />
          <stop offset="1" stopColor="#FFE7A8" stopOpacity="0" />
        </radialGradient>
        <filter id="pz-soft" x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>

      {/* Board on the snow */}
      <ellipse cx={CX} cy="194" rx="160" ry="20" fill="#101D30" opacity="0.3" filter="url(#pz-soft)" />
      <ellipse cx={CX} cy="178" rx="156" ry="62" fill="#6E4A31" />
      <ellipse cx={CX} cy="173" rx="156" ry="62" fill="#91623F" />
      <ellipse cx={CX} cy="173" rx="146" ry="57" fill="none" stroke="#7E5435" strokeWidth="1.2" opacity="0.6" />

      {/* Pizza */}
      <ellipse cx={CX} cy={CY + 8} rx="148" ry="58" fill="#B36A31" />
      <ellipse cx={CX} cy={CY} rx="148" ry="58" fill="url(#pz-crust)" />
      <ellipse cx={CX} cy={CY - 2} rx="140" ry="53" fill="none" stroke="#FFEBC2" strokeWidth="3" opacity="0.35" />
      <g fill="#BD7838" opacity="0.55">
        <ellipse cx="96" cy="211" rx="4" ry="1.8" />
        <ellipse cx="205" cy="212" rx="5" ry="2" />
        <ellipse cx="266" cy="198" rx="4" ry="1.8" />
        <ellipse cx="38" cy="184" rx="3" ry="1.6" />
      </g>
      <ellipse cx={CX} cy={CY} rx="132" ry="50" fill="#B93A26" />
      <path d={CHEESE} fill="#F6D387" strokeLinejoin="round" />
      <g fill="#FBE4A8" opacity="0.8">
        <ellipse cx="128" cy="150" rx="18" ry="5" />
        <ellipse cx="210" cy="160" rx="14" ry="4" />
        <ellipse cx="80" cy="190" rx="10" ry="3" />
      </g>
      <g stroke="#7A3A20" strokeWidth="1" opacity="0.18">
        <path d={`M${CX} ${CY} L${CX} ${CY - 50} M${CX} ${CY} L${CX} ${CY + 50}`} />
        <path d={`M${CX} ${CY} L${CX - 112} ${CY - 26} M${CX} ${CY} L${CX + 112} ${CY + 26}`} />
        <path d={`M${CX} ${CY} L${CX + 112} ${CY - 26} M${CX} ${CY} L${CX - 112} ${CY + 26}`} />
      </g>

      {PEPPERONI.map(([x, y]) => (
        <g key={`p${x}-${y}`}>
          <ellipse cx={x} cy={y + 1.2} rx="13" ry="6" fill="#86281F" />
          <ellipse cx={x} cy={y} rx="13" ry="6" fill="#B23A2D" />
          <ellipse cx={x - 1} cy={y - 0.6} rx="9.5" ry="4" fill="#C64A36" />
          <circle cx={x + 4} cy={y + 1} r="1" fill="#86281F" />
          <circle cx={x - 5} cy={y} r="0.9" fill="#86281F" />
        </g>
      ))}
      {OLIVES.map(([x, y]) => (
        <ellipse key={`o${x}`} cx={x} cy={y} rx="4.5" ry="2.4" fill="none" stroke="#2B2B33" strokeWidth="2.2" />
      ))}
      {BASIL.map(([x, y, r]) => (
        <g key={`b${x}`} transform={`translate(${x} ${y}) rotate(${r}) scale(1 0.7)`}>
          <path d="M0 0 C4 -6 13 -6 17 0 C13 5 4 5 0 0 Z" fill="#4E8B4A" />
          <path d="M1 0 L15 0" stroke="#3A6C37" strokeWidth="0.9" />
        </g>
      ))}

      {/* Warm light from the flames */}
      <ellipse
        className="pizza-glow"
        cx={CX}
        cy="132"
        rx="120"
        ry="52"
        fill="url(#pz-warm)"
        style={{ opacity: litCount / 2 }}
      />

      {CANDLES.map((c, i) => (
        <g key={c.label} transform={`translate(${c.x} 96)`}>
          <g
            className={`candle ${lit[i] ? "" : "is-out"}`}
            role="button"
            tabIndex={lit[i] ? 0 : -1}
            aria-label={lit[i] ? t.candleBlow(c.label) : t.candleOut(c.label)}
            aria-disabled={!lit[i]}
            onClick={() => onBlow(i)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onBlow(i);
              }
            }}
          >
            {/* Generous invisible tap target (≈50×90 px on a phone) */}
            <rect x="-20" y="-62" width="66" height="116" fill="transparent" />
            <ellipse cx="13" cy="50" rx="15" ry="3.5" fill="#5A2A14" opacity="0.25" />
            {c.paths.map((d) => (
              <g key={d} fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d={d} stroke="#CDB898" strokeWidth="10" />
                <path d={d} stroke="#FFF7EA" strokeWidth="7" />
                <path d={d} stroke="#79C9AC" strokeWidth="7" strokeDasharray="3 6" strokeLinecap="butt" />
              </g>
            ))}
            <path d="M13 -3 L13 -11" stroke="#3A2A20" strokeWidth="1.8" strokeLinecap="round" />
            <circle className="flame-glow" cx="13" cy="-23" r="22" fill="url(#pz-flame-glow)" />
            <g className="flame">
              <path d="M13 -36 C19.5 -25 21.5 -19 18.5 -13.5 C16.5 -10.5 9.5 -10.5 7.5 -13.5 C4.5 -19 6.5 -25 13 -36 Z" fill="#F6A93B" />
              <path d="M13 -27 C16 -21 17 -17.5 15.6 -14.6 C14.6 -13 11.4 -13 10.4 -14.6 C9 -17.5 10 -21 13 -27 Z" fill="#FFF1B8" />
            </g>
            {!lit[i] && (
              <g className="smoke" fill="none" stroke="#E0EDF5" strokeWidth="2.2" strokeLinecap="round">
                <path d="M13 -12 C9 -18 17 -22 13 -28 C9 -34 16 -38 13 -44" />
                <path d="M11 -12 C7 -19 15 -24 11 -30 C7 -36 14 -40 11 -46" />
                <path d="M15 -12 C19 -18 11 -23 15 -29 C19 -35 12 -39 15 -45" />
              </g>
            )}
          </g>
        </g>
      ))}
    </svg>
  );
}
