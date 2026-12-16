import { random } from "./progress";
export function Landscape() {
  const rnd = random(102);
  return (
    <svg
      className="landscape"
      viewBox="0 0 760 280"
      preserveAspectRatio="xMaxYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sky" x2="95%" y2="50%">
          <stop stopColor="#0d245d" />
          <stop offset=".62" stopColor="#2057bd" />
          <stop offset="1" stopColor="#78bbfe" />
        </linearGradient>
        <linearGradient id="shade">
          <stop stopColor="#0b2052" />
          <stop offset=".38" stopColor="#102d72" stopOpacity=".93" />
          <stop offset=".7" stopColor="#0b2f80" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="snow" x2=".4" y2="1">
          <stop stopColor="#f0fcff" />
          <stop offset=".53" stopColor="#9cc8ff" />
          <stop offset="1" stopColor="#508cef" />
        </linearGradient>
        <linearGradient id="base" x2=".2" y2="1">
          <stop stopColor="#2253b4" />
          <stop offset="1" stopColor="#0d286b" />
        </linearGradient>
        <radialGradient id="glow">
          <stop stopColor="white" stopOpacity=".7" />
          <stop offset="1" stopColor="#e1faff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path fill="url(#sky)" d="M0 0h760v280H0z" />
      <circle cx="673" cy="106" r="151" fill="url(#glow)" />
      <circle cx="673" cy="106" r="46" fill="#e1f6ff" />
      {Array.from({ length: 50 }, (_, i) => (
        <circle
          key={i}
          cx={310 + rnd() * 450}
          cy={rnd() * 150}
          r={rnd() * 1.25}
          fill="white"
          opacity={rnd() * 0.8}
        />
      ))}
      <g fill="#e2f5ff" opacity=".5">
        <path d="M390 103l44-3 15-6 28-1 14 5 38 1 11 4zm227 9 31-4 23-5 29 1 13-7 29-1 18 2v14zM490 62l32-2 12-4 23 1 19 5z" />
      </g>
      <path
        fill="#84baf6"
        d="M250 145l108-27 56 21 29-17 12 3 26-14 40 14 53-11 38 14 24-4 35 14 52-28 37 10v160H250z"
      />
      <path
        fill="#518dea"
        d="M300 190l104-39 29 2 72-40 45 21 65 6 57 13 66-29 22 17v139H300z"
      />
      <path
        fill="#356dce"
        d="M315 216l115-46 17-17 14-9 13-1 31-30 30 29 40 24 99 24 86-47v137H315z"
      />
      <path
        fill="url(#snow)"
        d="M443 158l19-14 12-1 31-30 30 29-20-10-10-10-3 12-18 17 6-14-18 12-11 1z"
      />
      <path
        fill="url(#base)"
        d="M378 245l65-40 68-34 34-32 19-9 21-26 16-10 18-21 17 21 14 6 18 26 15 9 17 25 60 33v87H378z"
      />
      <path
        fill="#477fe0"
        d="M619 73l17 21 14 6 18 26 15 9 17 25 60 33v44l-74-43-19-23-21-9-24-42-9-2z"
      />
      <path
        fill="url(#snow)"
        d="M511 171l34-32 19-9 21-26 16-10 18-21 17 21 14 6 18 26 15 9 17 25-32-21-20-23-11-3 6 15-19-26-5-21-6 25-10 9 2 9-16 13 10-26-14 8-20 27-9-2z"
      />
      <path
        fill="#3671ce"
        d="M475 204l78-46 24-5 29-21-28 37-54 44zm144-87 16 31 16 16-8 9-14-18-11 2z"
      />
      <path stroke="#eff9ff" strokeWidth="2" d="M619 74V29" />
      <path
        fill="#5cf1df"
        d="M620 29q12-6 23 0t21-1l-5 10 5 9q-11 6-23 0t-21 0z"
      />
      <path
        fill="#153e94"
        d="M170 280L280 205l74-21 55 9 45-15 58 16 53 24 133-33 62-24v119H280z"
      />
      <path fill="#102e77" d="M180 280L322 240q125-37 214-15t224-35v90H322z" />
      <path fill="#091e50" d="M372 280l93-23 112 6 64-14 119-36v67z" />
      {Array.from({ length: 52 }, (_, i) => {
        const x = 644 + rnd() * 125,
          y = 256 - (x - 644) * 0.33,
          h = 12 + rnd() * 42;
        return (
          <path
            key={i}
            fill="#091e50"
            transform={`translate(${x},${y}) scale(${h / 50})`}
            d="M0-50l-6 17 3-1-6 12 4-1-7 15 6-1-8 14h28L6-9l6 1-7-15 4 1-6-12 3 1z"
          />
        );
      })}
      <path
        d="M462 288C480 247 608 252 594 225S514 208 535 183 616 172 600 149 601 106 619 76"
        fill="none"
        stroke="#d4eaff"
        strokeWidth="2.4"
        strokeDasharray="3 7"
        strokeLinecap="round"
      />
      {[
        [594, 225],
        [536, 182],
        [600, 149],
      ].map(([x, y]) => (
        <g key={y}>
          <circle cx={x} cy={y} r="11" fill="white" opacity=".22" />
          <circle
            cx={x}
            cy={y}
            r="5"
            stroke="white"
            strokeWidth="2.5"
            fill="#1e66d6"
          />
        </g>
      ))}
      <path fill="url(#shade)" d="M0 0h760v280H0z" />
    </svg>
  );
}
export function TrophyArt() {
  return (
    <svg className="trophy" viewBox="0 0 126 116" aria-hidden="true">
      <defs>
        <linearGradient id="gold">
          <stop stopColor="#ef9207" />
          <stop offset=".4" stopColor="#ffdc67" />
          <stop offset="1" stopColor="#ffa70c" />
        </linearGradient>
      </defs>
      <circle fill="#ffb01a" opacity=".11" cx="65" cy="56" r="43" />
      <g transform="rotate(10 65 56)">
        <path
          d="M43 32H24q1 27 25 28m39-28h18q-1 27-25 28"
          fill="none"
          stroke="#f59d0a"
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <path
          fill="url(#gold)"
          d="M39 25h52q-1 40-22 44v9l11 6H49l12-6v-9Q41 65 39 25"
        />
        <rect fill="#ffc034" x="35" y="21" width="60" height="7" rx="3" />
        <path
          fill="#fff5c3"
          d="M65 32l4 9 10 1-7 7 1 9-8-4-9 4 2-9-7-7 10-1z"
        />
        <rect fill="#182e55" x="46" y="83" width="38" height="12" rx="3" />
        <rect x="55" y="86" width="20" height="6" rx="1" fill="#ffc444" />
      </g>
      <path
        fill="#fcb023"
        d="M22 8l3 9 9 3-9 3-3 9-3-9-8-3 8-3zm80 59 3 7 7 3-7 2-3 8-2-8-8-2 8-3zM106 9l2 5 5 2-5 2-2 5-2-5-5-2 5-2zM13 68l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"
      />
    </svg>
  );
}
