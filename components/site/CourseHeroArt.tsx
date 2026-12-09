import type { CSSProperties, ReactNode } from "react";

// Animated hero illustration for each course page: every scene acts out
// its own art. Pure SVG + CSS (pages.css, "Course hero art"), same
// line-art language as the home page's Orbit of Arts. Stops moving for
// prefers-reduced-motion and settles on its finished frame.

const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

function Karate() {
  return (
    <>
      <ellipse cx="190" cy="318" rx="80" ry="10" className="ch-shadow" />
      <g className="ch-k-impact">
        <path d="M300 172 L306 184 M318 176 L310 188 M322 196 L309 196 M316 214 L306 204 M298 214 L302 202" className="ch-line ch-gold" />
      </g>
      <circle cx="166" cy="110" r="17" className="ch-head" />
      <path d="M170 128 L184 214" className="ch-limb" />
      <path d="M175 148 L142 172 L156 196" className="ch-limb" />
      <g className="ch-k-punch">
        <path d="M175 148 L236 144" className="ch-limb" />
      </g>
      <path d="M184 214 L158 308" className="ch-limb" />
      <g className="ch-k-kick">
        <path d="M184 214 L284 194" className="ch-limb" />
      </g>
      <path d="M162 204 L202 199" className="ch-belt" />
      <path d="M198 201 L212 222 M196 203 L204 226" className="ch-line ch-red ch-k-belt" />
    </>
  );
}

function Silambam() {
  return (
    <>
      <ellipse cx="200" cy="320" rx="78" ry="10" className="ch-shadow" />
      <circle cx="200" cy="192" r="112" className="ch-trail" />
      <circle cx="200" cy="192" r="92" className="ch-trail ch-trail--inner" />
      <circle cx="200" cy="138" r="17" className="ch-head" />
      <path d="M200 156 L200 240" className="ch-limb" />
      <path d="M200 172 L172 196 L200 192 M200 172 L228 196 L200 192" className="ch-limb" />
      <path d="M200 240 L156 312 M200 240 L244 312" className="ch-limb" />
      <g className="ch-s-spin">
        <path d="M86 192 L314 192" className="ch-staff" />
        <path d="M86 192 L102 192 M298 192 L314 192" className="ch-staff-band" />
      </g>
      {[[96, 120], [304, 120], [96, 264], [304, 264]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3" className="ch-spark" style={d(i * 0.3)} />
      ))}
    </>
  );
}

function Yoga() {
  return (
    <>
      <circle cx="200" cy="150" r="58" className="ch-y-sun" />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx="200" cy="205" r="84" className="ch-ripple" style={d(i * 1.3)} />
      ))}
      <g className="ch-y-breathe">
        <circle cx="200" cy="124" r="16" className="ch-head" />
        <path d="M200 142 L200 212" className="ch-limb" />
        <path d="M200 160 Q170 176 162 216 M200 160 Q230 176 238 216" className="ch-limb" />
        <circle cx="160" cy="220" r="6" className="ch-fill-gold" />
        <circle cx="240" cy="220" r="6" className="ch-fill-gold" />
        <path d="M136 236 Q200 204 264 236 Q200 258 136 236 Z" className="ch-solid" />
      </g>
      {[150, 166, 182, 198].map((y, i) => (
        <circle key={y} cx="200" cy={y} r="4" className="ch-chakra" style={{ ...d(i * 0.45), fill: ["#a78bfa", "#2bbbaa", "#f5c518", "#e0559a"][i] }} />
      ))}
      <g className="ch-float">
        <path d="M160 296 Q170 276 180 296 Q170 300 160 296 Z M190 296 Q200 270 210 296 Q200 302 190 296 Z M220 296 Q230 276 240 296 Q230 300 220 296 Z" className="ch-lotus" />
      </g>
    </>
  );
}

function Bharatanatyam() {
  return (
    <>
      <path d="M78 330 V172 Q200 46 322 172 V330" className="ch-arch" />
      <path d="M100 330 V184 M300 330 V184" className="ch-arch ch-arch--thin" />
      {[96, 304].map((x) => (
        <g key={x}>
          <path d={`M${x - 14} 318 Q${x} 330 ${x + 14} 318 Z`} className="ch-fill-gold" />
          <ellipse cx={x} cy="306" rx="6" ry="12" className="ch-flame" />
        </g>
      ))}
      <ellipse cx="200" cy="322" rx="64" ry="9" className="ch-shadow" />
      <g className="ch-b-sway">
        <circle cx="200" cy="118" r="15" className="ch-head" />
        <circle cx="200" cy="104" r="5" className="ch-fill-gold" />
        <path d="M200 134 L200 200" className="ch-limb" />
        <g className="ch-b-arm">
          <path d="M200 152 L152 152 L140 120" className="ch-limb" />
          <circle cx="139" cy="114" r="6" className="ch-fill-gold" />
        </g>
        <path d="M200 152 L248 152 L262 184" className="ch-limb" />
        <path d="M180 198 L220 198 L248 252 L152 252 Z" className="ch-skirt" />
        <path d="M188 200 L172 250 M200 200 L200 250 M212 200 L228 250" className="ch-line ch-gold" />
        <path d="M184 252 L158 282 L168 314 M216 252 L242 282 L232 314" className="ch-limb" />
        <circle cx="168" cy="316" r="4" className="ch-spark" />
        <circle cx="232" cy="316" r="4" className="ch-spark" style={d(0.4)} />
      </g>
    </>
  );
}

function WesternDance() {
  return (
    <>
      <g className="ch-beam">
        <path d="M60 24 L150 330 L240 330 Z" className="ch-beam-fill" />
      </g>
      <g className="ch-beam ch-beam--r">
        <path d="M340 24 L160 330 L250 330 Z" className="ch-beam-fill" />
      </g>
      <g className="ch-disco">
        <circle cx="200" cy="58" r="22" className="ch-solid" />
        <path d="M178 58 H222 M200 36 V80 M184 44 Q200 58 184 72 M216 44 Q200 58 216 72" className="ch-line ch-ink" />
      </g>
      <path d="M200 20 V36" className="ch-line" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={95 + i * 43} y="300" width="40" height="22" rx="3" className="ch-tile" style={{ ...d(i * 0.35), fill: ["#e0559a", "#2bbbaa", "#f5c518", "#8b5cf6", "#e0364f"][i] }} />
      ))}
      <g className="ch-w-jump">
        <circle cx="206" cy="128" r="15" className="ch-head" />
        <path d="M204 145 L198 220" className="ch-limb" />
        <g className="ch-w-arms">
          <path d="M202 162 L160 122 M202 162 L248 148 L262 116" className="ch-limb" />
        </g>
        <path d="M198 220 L168 258 L180 290 M198 220 L236 248 L252 284" className="ch-limb" />
      </g>
      {["♪", "♫", "♪"].map((n, i) => (
        <text key={i} x={[110, 290, 300][i]} y={[200, 170, 250][i]} className="ch-note" style={d(i * 0.9)}>{n}</text>
      ))}
    </>
  );
}

function Drawing() {
  return (
    <>
      <path d="M148 330 L188 112 M252 330 L212 112 M200 112 V336" className="ch-line ch-wood" />
      <rect x="104" y="118" width="192" height="146" rx="5" className="ch-canvas" />
      <circle cx="252" cy="156" r="17" pathLength={100} className="ch-draw ch-gold-thick" style={d(0)} />
      <path d="M116 238 L162 184 L192 214 L224 172 L284 238" pathLength={100} className="ch-draw ch-teal-thick" style={d(0.6)} />
      <path d="M116 250 Q156 236 196 250 T284 250" pathLength={100} className="ch-draw ch-blue-thick" style={d(1.3)} />
      <path d="M136 232 V212 M126 222 Q136 196 146 222" pathLength={100} className="ch-draw ch-green-thick" style={d(1.9)} />
      <g className="ch-brush">
        <path d="M0 0 L26 -30" className="ch-line ch-wood" style={{ strokeWidth: 6 }} />
        <path d="M0 0 L-6 7" className="ch-line ch-pink" style={{ strokeWidth: 8 }} />
      </g>
      <ellipse cx="104" cy="318" rx="40" ry="22" className="ch-palette" />
      {["#e0364f", "#f5c518", "#2bbbaa", "#8b5cf6"].map((c, i) => (
        <circle key={c} cx={84 + i * 14} cy={i % 2 ? 314 : 324} r="5" style={{ fill: c }} />
      ))}
    </>
  );
}

function Abacus() {
  return (
    <>
      <g className="ch-eq">
        {["12", "+", "7", "=", "19"].map((t, i) => (
          <text key={i} x={118 + i * 40} y="118" className="ch-pop ch-eq-text" style={{ ...d(i * 0.45), fill: i === 4 ? "#f5c518" : undefined }}>{t}</text>
        ))}
      </g>
      <rect x="78" y="146" width="244" height="160" rx="10" className="ch-frame" />
      {[178, 214, 250, 286].map((y, r) => (
        <g key={y}>
          <path d={`M82 ${y} H318`} className="ch-line ch-wood" style={{ strokeWidth: 2.5 }} />
          <g className="ch-bead-row" style={{ ...d(r * 0.5), ["--slide" as string]: `${[96, 64, 120, 80][r]}px` }}>
            {[0, 1, 2, 3, 4].map((b) => (
              <circle key={b} cx={98 + b * 22} cy={y} r="10" className="ch-bead" style={{ fill: ["#e0364f", "#f5c518", "#2bbbaa", "#8b5cf6"][r] }} />
            ))}
          </g>
        </g>
      ))}
      <path d="M78 306 L64 334 M322 306 L336 334" className="ch-line ch-wood" />
    </>
  );
}

function SpokenEnglish() {
  return (
    <>
      <g className="ch-pop" style={d(0)}>
        <path d="M70 92 H218 Q232 92 232 106 V146 Q232 160 218 160 H112 L92 178 V160 H84 Q70 160 70 146 V106 Q70 92 84 92 Z" className="ch-bubble" />
        <text x="151" y="136" className="ch-say">Hello!</text>
      </g>
      <g className="ch-pop" style={d(1)}>
        <path d="M168 182 H316 Q330 182 330 196 V236 Q330 250 316 250 H308 V268 L288 250 H182 Q168 250 168 236 V196 Q168 182 182 182 Z" className="ch-bubble ch-bubble--teal" />
        <text x="249" y="226" className="ch-say ch-say--sm">How are you?</text>
      </g>
      {["a", "p", "p", "l", "e"].map((l, i) => (
        <text key={i} x={104 + i * 30} y="314" className="ch-pop ch-phonic" style={d(2 + i * 0.35)}>{l}</text>
      ))}
      <g className="ch-pop" style={d(3.9)}>
        <circle cx="282" cy="302" r="18" style={{ fill: "#e0364f" }} />
        <path d="M282 284 Q286 272 294 270" className="ch-line ch-green" />
      </g>
      {["A", "B", "C"].map((l, i) => (
        <text key={l} x={[60, 344, 340][i]} y={[230, 104, 300][i]} className="ch-float-letter" style={d(i * 0.8)}>{l}</text>
      ))}
    </>
  );
}

function Hindi() {
  return (
    <>
      <g className="ch-pop" style={d(0)}>
        <path d="M120 54 H280 Q294 54 294 68 V100 Q294 114 280 114 H214 L200 130 L186 114 H120 Q106 114 106 100 V68 Q106 54 120 54 Z" className="ch-bubble" />
        <text x="200" y="96" className="ch-deva ch-deva--sm">नमस्ते</text>
      </g>
      <rect x="88" y="142" width="224" height="168" rx="8" className="ch-slate" />
      <rect x="88" y="142" width="224" height="168" rx="8" className="ch-slate-frame" />
      {["अ", "आ", "इ", "ई"].map((l, i) => (
        <text key={l} x={[150, 250, 150, 250][i]} y={[214, 214, 288, 288][i]} className="ch-pop ch-deva" style={d(0.8 + i * 0.6)}>{l}</text>
      ))}
      <path d="M300 318 L330 288" className="ch-line" style={{ strokeWidth: 6 }} />
    </>
  );
}

function Music() {
  const whites = Array.from({ length: 9 }, (_, i) => 74 + i * 28);
  const melody = [2, 4, 6, 4, 7, 5, 3];
  return (
    <>
      {Array.from({ length: 9 }, (_, i) => (
        <rect key={i} x={84 + i * 26} y="120" width="16" height="90" rx="4" className="ch-eqbar" style={{ ...d(i * 0.15), fill: i % 3 === 0 ? "#e0559a" : i % 3 === 1 ? "#2bbbaa" : "#f5c518" }} />
      ))}
      {whites.map((x) => (
        <rect key={x} x={x} y="226" width="26" height="86" rx="3" className="ch-key" />
      ))}
      {melody.map((k, i) => (
        <rect key={i} x={whites[k] + 2} y="270" width="22" height="40" rx="3" className="ch-keypress" style={d(i * 0.45)} />
      ))}
      {[0, 1, 3, 4, 5, 7].map((i) => (
        <rect key={i} x={74 + i * 28 + 18} y="226" width="16" height="52" rx="2" className="ch-blackkey" />
      ))}
      {["♪", "♫", "♪", "♬"].map((n, i) => (
        <text key={i} x={110 + i * 60} y="214" className="ch-note" style={d(i * 0.7)}>{n}</text>
      ))}
    </>
  );
}

function Singing() {
  return (
    <>
      <ellipse cx="200" cy="170" rx="120" ry="120" className="ch-glow" />
      {[56, 82, 108].map((r, i) => (
        <g key={r}>
          <path d={`M${200 - r} ${150 - r * 0.7} Q${200 - r - r * 0.35} 150 ${200 - r} ${150 + r * 0.7}`} className="ch-wave" style={d(i * 0.3)} />
          <path d={`M${200 + r} ${150 - r * 0.7} Q${200 + r + r * 0.35} 150 ${200 + r} ${150 + r * 0.7}`} className="ch-wave" style={d(i * 0.3)} />
        </g>
      ))}
      <rect x="178" y="96" width="44" height="76" rx="22" className="ch-solid" />
      <path d="M182 120 H218 M182 136 H218 M182 152 H218" className="ch-line ch-ink" style={{ strokeWidth: 2 }} />
      <path d="M164 160 Q164 200 200 200 Q236 200 236 160" className="ch-line" style={{ strokeWidth: 6 }} />
      <path d="M200 200 V300 M164 304 H236" className="ch-line" style={{ strokeWidth: 7 }} />
      {["♪", "♫", "♪"].map((n, i) => (
        <text key={i} x={[120, 268, 290][i]} y={[250, 236, 290][i]} className="ch-note" style={d(i * 0.8)}>{n}</text>
      ))}
    </>
  );
}

function Handwriting() {
  return (
    <>
      <rect x="66" y="96" width="268" height="220" rx="8" className="ch-canvas" />
      {[150, 186, 222, 258, 294].map((y) => (
        <path key={y} d={`M66 ${y} H334`} className="ch-ruled" />
      ))}
      <path d="M100 96 V316" className="ch-margin" />
      {["Aa", "Bb", "Cc"].map((t, i) => (
        <text key={t} x={142 + i * 62} y="178" className="ch-pop ch-print" style={d(i * 0.4)}>{t}</text>
      ))}
      <path
        d="M118 248 c8 -34 20 -58 25 -34 c3 15 -12 34 -8 38 c4 4 12 -17 18 -17 c7 0 5 17 12 17 c9 0 15 -46 21 -46 c5 0 0 46 7 46 c9 0 15 -46 21 -46 c5 0 0 46 7 46 c7 0 9 -19 19 -19 c10 0 10 19 0 19 c-10 0 -8 -19 2 -19 c9 0 14 9 23 3 c8 -6 14 -6 22 2"
        pathLength={100}
        className="ch-draw ch-ink-thick"
        style={d(1.2)}
      />
      <g className="ch-pencil">
        <path d="M0 0 L34 -34" className="ch-line ch-gold" style={{ strokeWidth: 9 }} />
        <path d="M0 0 L-5 5" className="ch-line ch-ink" style={{ strokeWidth: 6 }} />
        <path d="M30 -30 L36 -36" className="ch-line ch-pink" style={{ strokeWidth: 9 }} />
      </g>
    </>
  );
}

const SCENES: Record<string, () => ReactNode> = {
  "karate-classes-in-mannivakkam": Karate,
  "silambam-classes-in-mannivakkam": Silambam,
  "yoga-classes-in-mannivakkam": Yoga,
  "bharatanatyam-classes-in-mannivakkam": Bharatanatyam,
  "western-dance-classes-in-mannivakkam": WesternDance,
  "drawing-classes-in-mannivakkam": Drawing,
  "abacus-classes-in-mannivakkam": Abacus,
  "spoken-english-classes-in-mannivakkam": SpokenEnglish,
  "hindi-classes-in-mannivakkam": Hindi,
  "music-classes-in-mannivakkam": Music,
  "singing-classes-in-mannivakkam": Singing,
  "handwriting-classes-in-mannivakkam": Handwriting,
};

export function hasCourseHeroArt(slug: string) {
  return slug in SCENES;
}

export default function CourseHeroArt({ slug, name }: { slug: string; name: string }) {
  const Scene = SCENES[slug];
  if (!Scene) return null;
  return (
    <div className="course-hero__art">
      <svg viewBox="34 22 332 332" className="ch-art" role="img" aria-label={`Animated illustration of ${name} at Dragon Ryu Arts Academy`}>
        <circle cx="200" cy="188" r="164" className="ch-stage" />
        <circle cx="200" cy="188" r="176" className="ch-ring" />
        <Scene />
      </svg>
    </div>
  );
}
