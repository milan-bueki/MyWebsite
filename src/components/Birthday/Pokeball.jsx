// Optional easter egg: a little ball half-buried in the snow that pops open when tapped.
export default function Pokeball({ t, open, onOpen }) {
  return (
    <button
      type="button"
      className={`pokeball ${open ? "is-open" : ""}`}
      onClick={onOpen}
      aria-label={open ? t.ballOpen : t.ballHidden}
    >
      <svg viewBox="0 0 60 60" aria-hidden="true">
        <circle className="pb-light" cx="30" cy="30" r="16" fill="#FFF3C4" />
        <g className="pb-burst" fill="#F4E6CB">
          <path d="M14 6 l1.6 4 4 1.6 -4 1.6 -1.6 4 -1.6 -4 -4 -1.6 4 -1.6z" />
          <path d="M44 2 l1.3 3.2 3.2 1.3 -3.2 1.3 -1.3 3.2 -1.3 -3.2 -3.2 -1.3 3.2 -1.3z" />
          <path d="M30 -6 l1.8 4.4 4.4 1.8 -4.4 1.8 -1.8 4.4 -1.8 -4.4 -4.4 -1.8 4.4 -1.8z" />
        </g>
        <g className="pb-wobble">
          <path d="M6 30 A24 24 0 0 0 54 30 Z" fill="#F5F7FA" stroke="#22252E" strokeWidth="2.5" />
          <g className="pb-top">
            <path d="M6 30 A24 24 0 0 1 54 30 Z" fill="#E04B3F" stroke="#22252E" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M14 22 A17 17 0 0 1 26 12" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.45" />
          </g>
          <path d="M6 30 H54" stroke="#22252E" strokeWidth="4" />
          <circle cx="30" cy="30" r="6.5" fill="#F5F7FA" stroke="#22252E" strokeWidth="3" />
          <circle cx="30" cy="30" r="2.5" fill="none" stroke="#C9CED6" strokeWidth="1.2" />
        </g>
        {/* Snow drift covering the lower part */}
        <path d="M-4 52 C8 39 20 43 30 46 C40 42 52 40 64 52 C50 58 10 58 -4 52 Z" fill="#EAF3F9" />
        <path d="M-2 50 C8 39 20 43 30 46 C40 42 52 40 62 50" fill="none" stroke="#C3D6E4" strokeWidth="1.2" />
      </svg>
    </button>
  );
}
