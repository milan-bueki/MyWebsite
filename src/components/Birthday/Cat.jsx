// The ginger cat that accompanies every scene. One SVG, so it looks identical everywhere.
// look="left" turns the head/eyes towards something on its left (the pizza),
// happy shows closed "smiling" eyes and a little hop.
export default function Cat({ label, look = "front", happy = false, className = "" }) {
  const classes = ["cat", look === "left" && "cat--left", happy && "cat--happy", className]
    .filter(Boolean)
    .join(" ");

  return (
    <svg
      className={classes}
      viewBox="0 0 200 240"
      role="img"
      aria-label={label}
    >
      <defs>
        <radialGradient id="cat-fur" cx="38%" cy="28%" r="80%">
          <stop offset="0" stopColor="#F4A75C" />
          <stop offset="1" stopColor="#D7762F" />
        </radialGradient>
        <linearGradient id="cat-white" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFBF5" />
          <stop offset="1" stopColor="#EADFD3" />
        </linearGradient>
        <linearGradient id="cat-scarf" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#56AE98" />
          <stop offset="1" stopColor="#2F7465" />
        </linearGradient>
        <radialGradient id="cat-iris" cx="45%" cy="40%" r="65%">
          <stop offset="0" stopColor="#E3D98A" />
          <stop offset="1" stopColor="#8DAF5B" />
        </radialGradient>
      </defs>

      <ellipse cx="100" cy="234" rx="66" ry="6" fill="#101D30" opacity="0.22" />

      <g className="cat-hop">
        {/* Tail: a thick stroke with a dashed darker stroke on top = stripes that follow the curve */}
        <g className="cat-tail">
          <path
            d="M132 222 C168 228 188 206 181 178 C177 160 163 152 156 162"
            fill="none"
            stroke="#DE8236"
            strokeWidth="15"
            strokeLinecap="round"
          />
          <path
            d="M132 222 C168 228 188 206 181 178 C177 160 163 152 156 162"
            fill="none"
            stroke="#B95F23"
            strokeWidth="15"
            strokeDasharray="4 10"
            pathLength="100"
            opacity="0.7"
          />
        </g>

        {/* Body + haunches */}
        <path
          d="M100 105 C62 105 48 160 52 200 C54 222 70 232 100 232 C130 232 146 222 148 200 C152 160 138 105 100 105 Z"
          fill="url(#cat-fur)"
        />
        <ellipse cx="64" cy="207" rx="24" ry="24" fill="#E3863A" />
        <ellipse cx="136" cy="207" rx="24" ry="24" fill="#DA7C33" />
        <g fill="none" stroke="#B95F23" strokeWidth="3.5" strokeLinecap="round" opacity="0.75">
          <path d="M47 196 q8 -6 16 -4" />
          <path d="M45 209 q8 -5 15 -3" />
          <path d="M153 196 q-8 -6 -16 -4" />
          <path d="M155 209 q-8 -5 -15 -3" />
          <path d="M58 150 q9 0 13 6" />
          <path d="M55 166 q9 0 13 6" />
          <path d="M142 150 q-9 0 -13 6" />
          <path d="M145 166 q-9 0 -13 6" />
        </g>
        <ellipse cx="50" cy="229" rx="13" ry="6.5" fill="#FFF8EE" />
        <ellipse cx="150" cy="229" rx="13" ry="6.5" fill="#FFF8EE" />

        {/* White belly and front legs */}
        <path
          d="M100 126 C79 126 73 165 75 195 C77 215 88 226 100 226 C112 226 123 215 125 195 C127 165 121 126 100 126 Z"
          fill="url(#cat-white)"
        />
        <g fill="url(#cat-white)" stroke="#DCCAB6" strokeWidth="1.2">
          <path d="M84 170 C80 190 80 214 82 228 L98 228 C99 212 99 190 97 170 Z" />
          <path d="M116 170 C120 190 120 214 118 228 L102 228 C101 212 101 190 103 170 Z" />
          <ellipse cx="90" cy="229" rx="10" ry="5.5" />
          <ellipse cx="110" cy="229" rx="10" ry="5.5" />
        </g>
        <path
          d="M87 232 v-3 M93 232 v-3 M107 232 v-3 M113 232 v-3"
          stroke="#CDBBA6"
          strokeWidth="1.1"
          strokeLinecap="round"
        />

        {/* Scarf (drawn before the head so the chin overlaps it) */}
        <path
          d="M60 110 C80 126 120 126 140 110 C145 117 145 128 140 134 C120 148 80 148 60 134 C55 128 55 117 60 110 Z"
          fill="url(#cat-scarf)"
        />
        <path
          d="M76 121 C75 129 75 137 77 143 M124 121 C125 129 125 137 123 143"
          stroke="#F4E6CB"
          strokeWidth="4"
          opacity="0.9"
          fill="none"
        />
        <g className="cat-scarf-end">
          <path
            d="M122 136 L140 133 C144 148 148 162 152 174 L132 179 C128 164 125 150 122 136 Z"
            fill="url(#cat-scarf)"
          />
          <path d="M124 149 L143 145 M127 162 L147 158" stroke="#F4E6CB" strokeWidth="3.5" />
          <path
            d="M135 178 v6 M140 177 v6 M145 176 v6 M150 175 v6"
            stroke="#2F7465"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </g>
        <path
          d="M118 124 C126 119 140 121 142 128 C144 137 136 142 126 141 C117 140 114 130 118 124 Z"
          fill="#3B8C7A"
        />

        {/* Head */}
        <g className="cat-head">
          <path d="M58 66 L62 16 L94 44 Z" fill="#E3863A" stroke="#E3863A" strokeWidth="8" strokeLinejoin="round" />
          <path d="M142 66 L138 16 L106 44 Z" fill="#DA7C33" stroke="#DA7C33" strokeWidth="8" strokeLinejoin="round" />
          <path d="M65 56 L67 30 L86 45 Z" fill="#F1AFA2" stroke="#F1AFA2" strokeWidth="3" strokeLinejoin="round" />
          <path d="M135 56 L133 30 L114 45 Z" fill="#F1AFA2" stroke="#F1AFA2" strokeWidth="3" strokeLinejoin="round" />

          <path
            d="M100 36 C132 36 150 56 152 80 C154 104 132 122 100 122 C68 122 46 104 48 80 C50 56 68 36 100 36 Z"
            fill="url(#cat-fur)"
          />
          <g stroke="#B95F23" strokeLinecap="round" fill="none" opacity="0.8">
            <path d="M100 40 L100 54" strokeWidth="3.5" />
            <path d="M89 42 Q92 48 92 55" strokeWidth="3.5" />
            <path d="M111 42 Q108 48 108 55" strokeWidth="3.5" />
            <path d="M49 82 L63 84 M50 92 L62 92" strokeWidth="3" />
            <path d="M151 82 L137 84 M150 92 L138 92" strokeWidth="3" />
          </g>

          {/* White blaze + muzzle */}
          <g fill="#FFF8EE">
            <path d="M100 66 C95 76 92 86 86 92 L114 92 C108 86 105 76 100 66 Z" />
            <ellipse cx="89" cy="100" rx="15" ry="11.5" />
            <ellipse cx="111" cy="100" rx="15" ry="11.5" />
            <ellipse cx="100" cy="111" rx="12" ry="8" />
          </g>
          <ellipse cx="68" cy="99" rx="6" ry="3.5" fill="#F3A39A" opacity="0.35" />
          <ellipse cx="132" cy="99" rx="6" ry="3.5" fill="#F3A39A" opacity="0.35" />

          {happy ? (
            <g fill="none" stroke="#3B2A1E" strokeWidth="3" strokeLinecap="round">
              <path d="M71 83 Q79 73 87 83" />
              <path d="M113 83 Q121 73 129 83" />
            </g>
          ) : (
            <g>
              {[79, 121].map((cx) => (
                <g className="cat-eye" key={cx}>
                  <ellipse cx={cx} cy="80" rx="8.5" ry="9.5" fill="url(#cat-iris)" stroke="#3B2A1E" strokeWidth="1.5" />
                  <g className="cat-pupil">
                    <ellipse cx={cx} cy="81" rx="3.2" ry="7" fill="#1B1F2A" />
                    <circle cx={cx + 2.5} cy="76.5" r="2.2" fill="#fff" />
                  </g>
                </g>
              ))}
            </g>
          )}

          <path d="M95 95 Q100 93 105 95 Q103 100 100 101 Q97 100 95 95 Z" fill="#E48F84" />
          <path
            d="M100 101 L100 104 M100 104 Q95 109 91 105 M100 104 Q105 109 109 105"
            stroke="#5A3A2C"
            strokeWidth="1.6"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M78 101 L52 97 M78 105 L53 107 M122 101 L148 97 M122 105 L147 107"
            stroke="#FFF8EE"
            strokeWidth="1.2"
            opacity="0.85"
            strokeLinecap="round"
          />
        </g>
      </g>
    </svg>
  );
}
