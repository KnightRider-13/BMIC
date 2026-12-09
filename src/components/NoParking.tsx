/*
 * The 404 page's animation: a car looks for parking at Jumu'ah. Every bay is
 * taken (one by a scooter, one reserved for the imam), so at the masjid it turns
 * round and drives off. One SVG, animated with CSS; it loops.
 */

/** Seconds for the whole story, before it starts again. */
const END = 14;
/** Where the lanes meet the ground, in the picture's units (2400 x 320). */
const FAR = 232;
const NEAR = 304;
/** The parking bays along the far side. */
const BAY = 225;
const FIRST_BAY = 150;
const WHEEL = 15;

/** Where the car is (its left end) and which way it faces, over time. */
const path: { t: number; x: number; face: 1 | -1 }[] = [
  { t: 0, x: -320, face: 1 },
  { t: 2.2, x: 612, face: 1 }, // the scooter's bay
  { t: 3.6, x: 612, face: 1 },
  { t: 5.4, x: 1287, face: 1 }, // the imam's bay
  { t: 6.8, x: 1287, face: 1 },
  { t: 8.2, x: 1960, face: 1 }, // the end of the row, at the masjid
  { t: 8.6, x: 1985, face: 1 },
  { t: 9.3, x: 1910, face: 1 }, // backing up
  { t: 9.9, x: 1940, face: -1 }, // round
  { t: 12.6, x: -320, face: -1 },
  { t: END, x: -320, face: -1 },
];

/** When it waits with its indicator on, hoping. */
const waits: [number, number][] = [
  [2.2, 3.6],
  [5.4, 6.8],
];

const pct = (t: number) => `${+((t / END) * 100).toFixed(3)}%`;

function keyframes() {
  const move = path.map((k) => `${pct(k.t)}{transform:translateX(${k.x}px)}`).join("");
  const turn = path.map((k) => `${pct(k.t)}{transform:scaleX(${k.face})}`).join("");

  // The wheels turn as far as the car goes, backwards when it reverses.
  let distance = 0;
  const spin = path
    .map((k, i) => {
      if (i) distance += (k.x - path[i - 1].x) * path[i - 1].face;
      return `${pct(k.t)}{transform:rotate(${+((distance / WHEEL) * (180 / Math.PI)).toFixed(1)}deg)}`;
    })
    .join("");

  // The indicator blinks while it waits; the question mark shows.
  const blink: string[] = [`0%{opacity:0}`];
  const ask: string[] = [`0%{opacity:0}`];
  for (const [from, to] of waits) {
    for (let t = from; t < to; t += 0.4) {
      blink.push(`${pct(t)}{opacity:1}`, `${pct(Math.min(t + 0.2, to))}{opacity:0}`);
    }
    ask.push(
      `${pct(from - 0.01)}{opacity:0;transform:translateY(6px)}`,
      `${pct(from + 0.3)}{opacity:1;transform:none}`,
      `${pct(to - 0.2)}{opacity:1;transform:none}`,
      `${pct(to)}{opacity:0;transform:translateY(-6px)}`,
    );
  }

  return `
    @keyframes np-move{${move}}
    @keyframes np-turn{${turn}}
    @keyframes np-spin{${spin}}
    @keyframes np-blink{${blink.join("")}}
    @keyframes np-ask{${ask.join("")}}
    .np-move{transform:translateX(612px);animation:np-move ${END}s ease-in-out infinite}
    .np-turn{transform-box:fill-box;transform-origin:center;animation:np-turn ${END}s ease-in-out infinite}
    .np-wheel{transform-box:fill-box;transform-origin:center;animation:np-spin ${END}s ease-in-out infinite}
    .np-light{opacity:0;animation:np-blink ${END}s step-end infinite}
    .np-ask{opacity:0;transform-box:fill-box;transform-origin:center;animation:np-ask ${END}s ease-in-out infinite}
    @media (prefers-reduced-motion:reduce){
      .np-move,.np-turn,.np-wheel,.np-light,.np-ask{animation:none}
      .np-light,.np-ask{opacity:1}
    }
  `;
}

const css = keyframes();

/** A car from the side, facing right, standing on y = 0, 200 long. */
/** A saloon car from the side, facing right (long bonnet at the front, short boot at the back), on y = 0, 200 long. */
const body =
  "M2 -26 L2 -38 Q2 -46 12 -47 L44 -49 Q52 -50 57 -57 L64 -68 Q69 -76 78 -76 L108 -76 Q115 -76 120 -71 L138 -52 Q166 -50 186 -46 Q198 -44 198 -33 L198 -26 Q198 -20 192 -20 L177 -20 A19 19 0 0 0 139 -20 L60 -20 A19 19 0 0 0 22 -20 L8 -20 Q2 -20 2 -26 Z";
const windows = "M58 -55 L66 -67 Q69 -72 76 -72 L93 -72 L93 -55 Z M99 -72 L108 -72 Q112 -72 115 -69 L130 -55 L99 -55 Z";
/** Where the wheels are, under their arches. */
const wheels = [41, 158];

/** The parked cars, drawn in faint lines. */
function ParkedCar({ x }: { x: number }) {
  return (
    <g transform={`translate(${x + 32} ${FAR}) scale(0.8)`} className="np-line">
      <path d={body} fill="var(--color-cream-100)" />
      <path d={windows} fill="none" />
      <path d="M96 -53 L96 -24" />
      {wheels.map((cx) => (
        <circle key={cx} cx={cx} cy={-15} r={WHEEL} fill="var(--color-cream-100)" />
      ))}
    </g>
  );
}

function Scooter({ x }: { x: number }) {
  return (
    <g transform={`translate(${x + 70} ${FAR})`} className="np-line">
      <circle cx="14" cy="-9" r="9" fill="var(--color-cream-100)" />
      <circle cx="76" cy="-9" r="9" fill="var(--color-cream-100)" />
      <path d="M14 -9 L30 -24 L60 -24 L76 -9 M30 -24 L34 -36 L56 -36 M62 -24 L70 -50 L80 -52" fill="none" />
    </g>
  );
}

/** A cone, and a sign keeping the bay for the imam. */
function Reserved({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} ${FAR})`}>
      <path d="M48 0 L80 0 L68 -40 L60 -40 Z" fill="var(--color-flag-red)" fillOpacity="0.55" className="np-line" />
      <path d="M53 -14 L75 -14" stroke="#fff" strokeWidth="4" />
      <path d="M150 0 L150 -56" className="np-line" />
      <rect x="104" y="-96" width="92" height="42" rx="5" fill="#fff" className="np-line" />
      <text x="150" y="-80" textAnchor="middle" className="np-sign-small">
        RESERVED
      </text>
      <text x="150" y="-62" textAnchor="middle" className="np-sign">
        IMAM
      </text>
    </g>
  );
}

/** Bosmont's minaret with its flag, at the end of the row. */
function Minaret() {
  return (
    <g transform="translate(2262 0)" className="np-line">
      <path d="M8 232 L8 92 M48 232 L48 92" fill="none" />
      <path d="M-2 92 L58 92 L58 80 L-2 80 Z" fill="var(--color-cream-100)" />
      <path d="M8 80 L8 56 Q28 26 48 56 L48 80" fill="var(--color-cream-100)" />
      <path d="M28 34 L28 18" fill="none" />
      {/* The tall windows down the tower */}
      {[148, 178, 208].flatMap((y) =>
        [17, 35].map((x) => <rect key={`${x} ${y}`} x={x} y={y} width="4" height="18" rx="2" fill="none" />),
      )}
      {/* The flag, hanging from the balcony */}
      <g stroke="none">
        <rect x="12" y="94" width="10" height="44" fill="var(--color-ink)" fillOpacity="0.55" />
        <rect x="22" y="94" width="10" height="44" fill="#fff" />
        <rect x="32" y="94" width="10" height="44" fill="var(--color-flag-green)" fillOpacity="0.6" />
        <path d="M12 94 L42 94 L27 112 Z" fill="var(--color-flag-red)" fillOpacity="0.7" />
      </g>
    </g>
  );
}

/** The car that can't find a bay. */
function Car() {
  return (
    <g className="np-move">
      <g transform={`translate(0 ${NEAR})`}>
        <g className="np-turn">
          <path d={body} fill="var(--color-flag-red)" stroke="var(--color-ink)" strokeWidth="3" strokeLinejoin="round" />
          <path d={windows} fill="var(--color-cream-50)" stroke="var(--color-ink)" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M96 -53 L96 -24 M80 -46 L87 -46 M106 -46 L113 -46" stroke="var(--color-ink)" strokeWidth="2.5" strokeLinecap="round" />
          {/* The wing mirror */}
          <path d="M126 -57 L135 -57 L133 -51 L128 -51 Z" fill="var(--color-flag-red)" stroke="var(--color-ink)" strokeWidth="2" strokeLinejoin="round" />
          <rect x="189" y="-42" width="9" height="7" rx="2" fill="var(--color-gold-300)" stroke="var(--color-ink)" strokeWidth="1.5" />
          <rect x="2" y="-44" width="7" height="9" rx="2" fill="#8e0d14" />
          <circle cx="182" cy="-36" r="4" fill="#ffb020" className="np-light" />
          <circle cx="13" cy="-36" r="4" fill="#ffb020" className="np-light" />
          {wheels.map((cx) => (
            <g key={cx} transform={`translate(${cx} -15)`}>
              <g className="np-wheel">
                <circle r={WHEEL} fill="var(--color-ink)" />
                <circle r="6" fill="var(--color-cream-50)" />
                <path d="M0 -6 L0 6 M-6 0 L6 0" stroke="var(--color-ink)" strokeWidth="2" />
              </g>
            </g>
          ))}
          {/* Is that a space? */}
          <g className="np-ask">
            <circle cx="44" cy="-112" r="20" fill="#fff" stroke="var(--color-ink)" strokeWidth="2.5" />
            <circle cx="56" cy="-88" r="5" fill="#fff" stroke="var(--color-ink)" strokeWidth="2" />
            <text x="44" y="-103" textAnchor="middle" className="np-q">
              ?
            </text>
          </g>
        </g>
      </g>
    </g>
  );
}

const contents = ["car", "car", "scooter", "car", "car", "reserved", "car", "car", "car"] as const;

export function NoParking({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 2400 320" aria-hidden="true" className={className}>
      <style>{`
        .np-line{fill-opacity:1;stroke:var(--color-forest-900);stroke-opacity:.35;stroke-width:3;stroke-linejoin:round;stroke-linecap:round}
        .np-sign-small{font:700 11px var(--font-inter),sans-serif;letter-spacing:.12em;fill:var(--color-forest-900);fill-opacity:.6}
        .np-sign{font:800 17px var(--font-inter),sans-serif;letter-spacing:.08em;fill:var(--color-flag-red)}
        .np-q{font:800 26px var(--font-inter),sans-serif;fill:var(--color-ink)}
        ${css}
      `}</style>

      {/* The car park: the far row of bays, then the lane the car drives along. */}
      <path d={`M0 ${FAR} L2400 ${FAR}`} className="np-line" />
      {contents.map((_, i) => (
        <path
          key={i}
          d={`M${FIRST_BAY + i * BAY} ${FAR - 2} L${FIRST_BAY + i * BAY - 18} ${FAR + 22}`}
          className="np-line"
        />
      ))}
      <path d={`M${FIRST_BAY + contents.length * BAY} ${FAR - 2} L${FIRST_BAY + contents.length * BAY - 18} ${FAR + 22}`} className="np-line" />
      <path d={`M0 ${(FAR + NEAR) / 2 + 6} L2400 ${(FAR + NEAR) / 2 + 6}`} className="np-line" strokeDasharray="34 26" />
      <path d={`M0 ${NEAR} L2400 ${NEAR}`} className="np-line" />

      <Minaret />
      {contents.map((thing, i) => {
        const x = FIRST_BAY + i * BAY;
        if (thing === "scooter") return <Scooter key={i} x={x} />;
        if (thing === "reserved") return <Reserved key={i} x={x} />;
        return <ParkedCar key={i} x={x} />;
      })}

      <Car />
    </svg>
  );
}
