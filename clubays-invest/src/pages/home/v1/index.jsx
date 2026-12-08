import { useEffect, useRef, useState } from 'react';

/* Clubays investor presentation. Poppins, hairlines, deep blue on white.
   React + Tailwind only. */

const N = '#0a2a5e';
const B = '#2b5fb3';
const PALE = '#f3f7ff';

const ecoCss = `
@keyframes eco-flow{to{stroke-dashoffset:-22}}
@keyframes eco-halo{0%{transform:scale(1);opacity:.4}75%,100%{transform:scale(1.32);opacity:0}}
.eco-flow{stroke-dasharray:5 6;animation:eco-flow 1.4s linear infinite}
.eco-halo{transform-box:fill-box;transform-origin:center;animation:eco-halo 5s ease-out infinite}
.eco-n{cursor:pointer;outline:none}
.eco-n .eco-s{transition:fill .35s,stroke .35s,stroke-width .35s}
.eco-n:hover .eco-s,.eco-n:focus-visible .eco-s{stroke:#2b5fb3;stroke-width:2}
.eco-ring{transition:opacity .4s}
@media (prefers-reduced-motion:reduce){.eco-flow{animation:none}.eco-halo{display:none}}
`;

const css = `
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@200;300;400;500&display=swap');
@keyframes v1-draw{to{stroke-dashoffset:0}}
@keyframes v1-in{to{opacity:1;transform:none;filter:none}}
@keyframes v1-pulse{0%{r:5;opacity:.9}12%{r:13;opacity:0}100%{r:13;opacity:0}}
@keyframes v1-pan{to{background-position:48px 48px}}
@keyframes v1-spin{to{transform:rotate(360deg)}}
@keyframes v1-cue{0%{transform:scaleY(0);transform-origin:top}50%{transform:scaleY(1);transform-origin:top}51%{transform:scaleY(1);transform-origin:bottom}100%{transform:scaleY(0);transform-origin:bottom}}
.v1-root ::selection{background:#2b5fb3;color:#fff}
.v1-root{-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
.v1-d{stroke-dasharray:1;stroke-dashoffset:1}
.on .v1-d{animation:v1-draw 1.6s cubic-bezier(.6,0,.2,1) var(--d,0s) forwards}
.v1-p{opacity:0;transform:translateY(6px)}
.on .v1-p{animation:v1-in .7s ease var(--d,0s) forwards}
.v1-w{display:inline-block;opacity:0;transform:translateY(.35em);filter:blur(8px);animation:v1-in 1.1s cubic-bezier(.2,.7,.2,1) forwards}
.v1-rv{opacity:0;transform:translateY(14px);transition:opacity 1s cubic-bezier(.2,.7,.2,1),transform 1s cubic-bezier(.2,.7,.2,1)}
.v1-rv.on{opacity:1;transform:none}
.v1-ring{transform-box:fill-box;transform-origin:center;animation:v1-spin 90s linear infinite}
.v1-cue{animation:v1-cue 2.6s cubic-bezier(.6,0,.2,1) infinite}
.v1-link{border-bottom:1px solid #2b5fb3;padding-bottom:4px;color:#2b5fb3;transition:opacity .3s}
.v1-link:hover{opacity:.65}
.v1-root :focus-visible{outline:1px solid #2b5fb3;outline-offset:3px;border-radius:4px}
@media (prefers-reduced-motion:reduce){
 .v1-d{stroke-dashoffset:0}.v1-p{opacity:1;transform:none}
 .on .v1-d,.on .v1-p,.v1-w{animation:none}.v1-w{opacity:1;transform:none;filter:none}
 .v1-rv{opacity:1;transform:none;transition:none}.v1-dot,.v1-pu,.v1-ring,.v1-cue{display:none}
 .v1-grid{animation:none!important}}
${ecoCss}`;

const hair = (c) => ({
  backgroundImage: `linear-gradient(${c} 1px,transparent 1px),linear-gradient(90deg,${c} 1px,transparent 1px)`,
  backgroundSize: '48px 48px',
});

/* ---------- primitives ---------- */

const Reveal = ({ className = '', children }) => {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return setOn(true);
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && (setOn(true), io.disconnect()),
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`v1-rv ${on ? 'on' : ''} ${className}`}>
      {typeof children === 'function' ? children(on) : children}
    </div>
  );
};

const useCount = (to, on, ms = 1500) => {
  const [v, s] = useState(0);
  useEffect(() => {
    if (!on) return;
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return s(to);
    let r, t0;
    const f = (t) => {
      t0 ??= t;
      const p = Math.min((t - t0) / ms, 1);
      s(Math.round(to * (1 - (1 - p) ** 3)));
      if (p < 1) r = requestAnimationFrame(f);
    };
    r = requestAnimationFrame(f);
    return () => cancelAnimationFrame(r);
  }, [on]);
  return v;
};

const Tag = ({ planned, children }) => (
  <span
    className={`inline-flex items-center rounded-full px-2.5 py-px text-[9px] font-normal leading-4 tracking-wide ${planned ? 'border border-dashed border-current' : 'bg-[#0a2a5e] text-white'}`}
  >
    {children ?? (planned ? 'Planned' : 'Built')}
  </span>
);

const H = ({ children }) => (
  <h2 className="max-w-[20ch] text-[30px] font-extralight leading-[1.12] tracking-[-0.02em] [text-wrap:balance] md:text-[50px]">
    {children}
  </h2>
);
const P = ({ children, className = '' }) => (
  <p
    className={`mt-6 max-w-[58ch] text-[13px] font-light leading-[1.9] opacity-80 ${className}`}
  >
    {children}
  </p>
);
const Rows = ({ items, planned }) => (
  <ul className="mt-4">
    {items.map((t) => (
      <li
        key={t}
        className="flex items-center justify-between gap-4 border-t border-[#0a2a5e]/15 py-3 text-[13px] font-light"
      >
        <span className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 shrink-0 rounded-full ${planned ? 'border border-dashed border-[#2b5fb3]' : 'bg-[#2b5fb3]'}`}
          />
          {t}
        </span>
        <Tag planned={planned} />
      </li>
    ))}
  </ul>
);

const Sec = ({ id, n, label, tone, children }) => (
  <section
    id={id}
    data-label={label}
    className={`px-6 py-32 md:px-[8vw] ${tone === 'pale' ? 'bg-[#f3f7ff]' : 'bg-white'}`}
    style={tone === 'pale' ? hair('rgba(10,42,94,.035)') : undefined}
  >
    <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-[150px_1fr]">
      <div className="pt-2 md:sticky md:top-24 md:self-start">
        <span className="block text-[26px] font-extralight leading-none text-[#2b5fb3]">
          {String(n).padStart(2, '0')}
        </span>
        <span className="mt-3 block h-px w-6 bg-[#2b5fb3]/50" />
        <span className="mt-3 block text-[11px] font-light opacity-60">
          {label}
        </span>
      </div>
      <Reveal>{children}</Reveal>
    </div>
  </section>
);

const Seg = ({ value, set, opts, label }) => (
  <div
    className="mt-8 inline-flex rounded-full border border-[#0a2a5e]/25 p-0.5"
    role="group"
    aria-label={label}
  >
    {opts.map(([k, l]) => (
      <button
        key={k}
        type="button"
        aria-pressed={value === k}
        onClick={() => set(k)}
        className={`rounded-full px-4 py-1.5 text-[11px] font-light transition-colors duration-300 ${value === k ? 'bg-[#0a2a5e] text-white' : 'hover:bg-[#0a2a5e]/5'}`}
      >
        {l}
      </button>
    ))}
  </div>
);

/* ---------- diagrams ---------- */

const Gap = () => {
  const xs = [170, 300, 430, 560, 690];
  const L = [
    'Expertise',
    'Infrastructure',
    'Deployment',
    'Maintenance',
    'Same problems, again',
  ];
  return (
    <svg
      viewBox="0 0 800 140"
      className="mt-12 w-full"
      role="img"
      aria-label="An idea, separated from a working experience by expertise, infrastructure, deployment and maintenance"
    >
      <path
        className="v1-d"
        pathLength="1"
        d="M34 52H766"
        stroke={N}
        strokeWidth="1"
        fill="none"
      />
      <circle cx="30" cy="52" r="5" fill={N} className="v1-p" />
      <circle
        cx="770"
        cy="52"
        r="5"
        fill="none"
        stroke={B}
        strokeWidth="1.5"
        className="v1-p"
        style={{ '--d': '2.6s' }}
      />
      <text x="30" y="88" fontSize="11" fontWeight="300" fill={N}>
        An idea
      </text>
      <text
        x="770"
        y="88"
        fontSize="11"
        fontWeight="300"
        textAnchor="end"
        fill={N}
      >
        A working experience
      </text>
      {xs.map((x, i) => (
        <g key={x} className="v1-p" style={{ '--d': `${0.5 + i * 0.4}s` }}>
          {/* fewer people continue past each step (illustrative) */}
          <g aria-hidden="true" fill={B}>
            {Array.from({ length: 5 - i }).map((_, k, a) => (
              <circle
                key={k}
                cx={x + (k - (a.length - 1) / 2) * 9}
                cy="22"
                r="2"
                opacity={0.55}
              />
            ))}
          </g>
          <rect
            x={x - 7}
            y="45"
            width="14"
            height="14"
            rx="4"
            fill="#fff"
            stroke={N}
          />
          <path d={`M${x - 3} 52H${x + 3}`} stroke={N} strokeWidth="1" />
          <text
            x={x}
            y="116"
            fontSize="10"
            fontWeight="300"
            textAnchor="middle"
            fill={N}
          >
            {L[i]}
          </text>
        </g>
      ))}
    </svg>
  );
};

const FLOW = [
  'React app',
  'Clubgate SDK',
  'Validate, approve',
  'Deploy',
  'Secure CDN',
  'clubays.com/@slug',
];
const Flow = () => (
  <div className="mt-10 overflow-x-auto">
    <svg
      viewBox="0 0 900 90"
      className="min-w-[640px] w-full"
      role="img"
      aria-label="React app, Clubgate SDK, validate and approve, deploy, secure CDN, Club URL"
    >
      <path
        className="v1-d"
        pathLength="1"
        d="M60 30H840"
        stroke={N}
        strokeWidth="1"
        fill="none"
      />
      {FLOW.map((f, i) => (
        <g key={f} className="v1-p" style={{ '--d': `${0.3 + i * 0.28}s` }}>
          <circle cx={60 + i * 156} cy="30" r="5" fill="#fff" stroke={N} />
          <circle
            className="v1-pu"
            cx={60 + i * 156}
            cy="30"
            r="5"
            fill="none"
            stroke={B}
            style={{ animation: `v1-pulse 6s ${i * 1.2}s infinite` }}
          />
          <text
            x={60 + i * 156}
            y="62"
            fontSize="11"
            fontWeight="300"
            textAnchor="middle"
            fill={N}
          >
            {f}
          </text>
        </g>
      ))}
      <circle className="v1-dot" r="3" fill={B}>
        <animateMotion dur="6s" repeatCount="indefinite" path="M60 30H840" />
      </circle>
    </svg>
  </div>
);

const Loop = ({ cx, cy, r, labels, d = 0 }) => {
  const pts = labels.map((l, i) => {
    const a = (i / labels.length) * Math.PI * 2 - Math.PI / 2;
    return {
      l,
      x: cx + r * Math.cos(a),
      y: cy + r * Math.sin(a),
      c: Math.cos(a),
    };
  });
  const path = `M${cx} ${cy - r}A${r} ${r} 0 1 1 ${cx - 0.01} ${cy - r}`;
  return (
    <g>
      <path
        className="v1-d"
        pathLength="1"
        d={path}
        fill="none"
        stroke={N}
        strokeWidth="1"
        style={{ '--d': `${d}s` }}
      />
      {pts.map((p, i) => (
        <g
          key={p.l}
          className="v1-p"
          style={{ '--d': `${d + 0.4 + i * 0.3}s` }}
        >
          <circle cx={p.x} cy={p.y} r="4" fill="#fff" stroke={N} />
          <text
            x={p.x + (p.c > 0.3 ? 12 : p.c < -0.3 ? -12 : 0)}
            y={p.y + (Math.abs(p.c) <= 0.3 ? (p.y < cy ? -12 : 20) : 4)}
            fontSize="10"
            fontWeight="300"
            fill={N}
            textAnchor={p.c > 0.3 ? 'start' : p.c < -0.3 ? 'end' : 'middle'}
          >
            {p.l}
          </text>
        </g>
      ))}
      <circle className="v1-dot" r="3" fill={B}>
        <animateMotion dur="8s" repeatCount="indefinite" path={path} />
      </circle>
    </g>
  );
};

const Loops = () => (
  <svg
    viewBox="0 0 800 300"
    className="mt-10 w-full"
    role="img"
    aria-label="Two possible reinforcing loops, not yet demonstrated"
  >
    <Loop
      cx={210}
      cy={150}
      r={85}
      labels={['People', 'Creators', 'Clubs', 'Audiences', 'More creation']}
    />
    <Loop
      cx={600}
      cy={150}
      r={85}
      d={0.6}
      labels={[
        'Useful creations',
        'Less work for creators',
        'More creations',
        'More reuse',
      ]}
    />
  </svg>
);

/* ---------- ecosystem ---------- */

const ECO = {
  clubays: [
    'Clubays — the main app',
    0,
    'Clubays is the central social app: the place where people discover, follow and experience both people and independently created Clubs. The intended feed brings together posts from people and activity/content from the Clubs someone follows. Today, the people/profile social layer exists; Club following and the unified Club feed are planned.',
  ],
  clubs: [
    'Clubs — individual expressions',
    0,
    'A Club is a miniapp: a creator’s own way of expressing an idea, vision, interest or service as a digital experience. Each can have its own identity, interface, purpose and destination. Clubs are not predefined categories or templates. The surrounding examples are illustrative; Mathesis is the live sample.',
  ],
  clubgate: [
    'Clubgate — creation and delivery technology',
    0,
    'Clubgate is the SDK and delivery foundation that lets developers build static React applications and deploy them as independent Clubs. The npm SDK, deployment flow and secure CDN delivery are built. A dedicated backend, processing engine and reusable server-side capabilities are planned.',
  ],
  cluster0: [
    'Cluster0 — commercial proving ground and initial user engine',
    0,
    'Cluster0 is the existing commercial SaaS for sports organisations. It has exposed the company to real users, operational workflows, customer requirements, deployment needs and commercial realities. Its customer relationships and organisational network can help test technologies in real settings and may become an early acquisition channel for creators, organisations and audiences. This is a strategic role—not a claim that Cluster0 is already integrated with Clubays or that its users have automatically become Clubays users.',
  ],
};

const Ecosystem = () => {
  const [sel, setSel] = useState('clubays');
  const [t, pl, detail] = ECO[sel];
  const pick = (id) => setSel(id);
  const bind = (id, label) => ({
    role: 'button',
    tabIndex: 0,
    'aria-label': `${label}: show details`,
    onClick: () => pick(id),
    onKeyDown: (e) =>
      (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), pick(id)),
  });

  const pw = (txt) => txt.length * 5.4 + 16;
  const pill = (x, y, txt, dashed) => (
    <g>
      <rect
        x={x}
        y={y}
        width={pw(txt)}
        height="16"
        rx="8"
        fill={dashed ? 'none' : N}
        stroke={dashed ? N : 'none'}
        strokeOpacity=".55"
        strokeDasharray={dashed ? '3 3' : undefined}
      />
      <text
        x={x + pw(txt) / 2}
        y={y + 11.3}
        textAnchor="middle"
        fontSize="9"
        fontWeight="400"
        fill={dashed ? N : '#fff'}
      >
        {txt}
      </text>
    </g>
  );

  /* each Club gets its own glyph: independent identities, no template */
  const glyph = (k, cx, cy) =>
    [
      <circle key="a" cx={cx} cy={cy} r="8" fill={N} />,
      <rect
        key="b"
        x={cx - 8}
        y={cy - 8}
        width="16"
        height="16"
        rx="4"
        fill="none"
        stroke={B}
        strokeWidth="1.5"
      />,
      <path
        key="c"
        d={`M${cx} ${cy - 10}L${cx + 9} ${cy}L${cx} ${cy + 10}L${cx - 9} ${cy}z`}
        fill="none"
        stroke={N}
        strokeWidth="1.3"
      />,
      <g key="d">
        <circle
          cx={cx}
          cy={cy}
          r="9"
          fill="none"
          stroke={B}
          strokeWidth="1.3"
        />
        <circle cx={cx} cy={cy} r="3" fill={B} />
      </g>,
    ][k];

  const card = (x, y, title, sub, live, k, delay) => {
    const on = sel === 'clubs';
    return (
      <g
        className="v1-p eco-n"
        style={{ '--d': `${delay}s` }}
        {...bind('clubs', title)}
      >
        <rect
          className="eco-s"
          x={x}
          y={y}
          width="240"
          height="70"
          rx="18"
          fill={on ? PALE : '#fff'}
          stroke={on ? B : N}
          strokeOpacity={live || on ? 1 : 0.4}
          strokeWidth={on ? 1.6 : 1}
          strokeDasharray={live ? undefined : '4 4'}
        />
        {glyph(k, x + 30, y + 35)}
        <text x={x + 54} y={y + 31} fontSize="13" fontWeight="400" fill={N}>
          {title}
        </text>
        <text
          x={x + 54}
          y={y + 51}
          fontSize="10"
          fontWeight="300"
          fill={N}
          opacity=".7"
        >
          {sub}
        </text>
        {pill(
          x + 240 - 14 - pw(live ? 'Live' : 'Example'),
          y + 12,
          live ? 'Live' : 'Example',
          !live
        )}
      </g>
    );
  };

  const panel = (x, y, id, title, lines, tag, delay) => {
    const on = sel === id;
    return (
      <g
        className="v1-p eco-n"
        style={{ '--d': `${delay}s` }}
        {...bind(id, title)}
      >
        <rect
          className="eco-s"
          x={x}
          y={y}
          width="420"
          height="100"
          rx="20"
          fill={on ? PALE : '#fff'}
          stroke={on ? B : N}
          strokeWidth={on ? 1.6 : 1}
        />
        <text x={x + 24} y={y + 36} fontSize="16" fontWeight="400" fill={N}>
          {title}
        </text>
        {pill(x + 420 - 24 - pw(tag), y + 21, tag, false)}
        <path
          d={`M${x + 24} ${y + 50}H${x + 396}`}
          stroke={N}
          strokeOpacity=".12"
        />
        {lines.map((line, i) => (
          <text
            key={line}
            x={x + 24}
            y={y + 70 + i * 17}
            fontSize="10"
            fontWeight="300"
            fill={N}
            opacity={i ? 0.7 : 1}
          >
            {line}
          </text>
        ))}
      </g>
    );
  };

  const halo = { paintOrder: 'stroke', stroke: '#fff', strokeWidth: 5 };

  return (
    <>
      <div className="mt-8 overflow-x-auto">
        <svg
          viewBox="0 0 1000 580"
          className="w-full min-w-[760px]"
          role="img"
          aria-label="Clubays is the central app. Independent Clubs orbit it and are intended to contribute content and activity to its feed. Clubgate builds and delivers the Clubs. Cluster0 is the commercial proving ground and potential initial user engine."
        >
          <defs>
            <radialGradient id="eco-hub" cx="35%" cy="28%" r="85%">
              <stop offset="0" stopColor="#1b52a6" />
              <stop offset=".6" stopColor={N} />
              <stop offset="1" stopColor="#071d42" />
            </radialGradient>
            <marker
              id="v1-feed-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M0 0L10 5L0 10z" fill={B} />
            </marker>
            <marker
              id="v1-base-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M0 0L10 5L0 10z" fill={N} />
            </marker>
          </defs>

          {/* orbit + hub rings, echoing the opening slide */}
          <g className="v1-p" style={{ '--d': '0s' }} fill="none">
            <ellipse
              cx="500"
              cy="230"
              rx="360"
              ry="150"
              stroke={N}
              strokeOpacity=".22"
              strokeDasharray="1 6"
              strokeLinecap="round"
            />
            <circle cx="500" cy="230" r="128" stroke={N} strokeOpacity=".07" />
            <circle cx="500" cy="230" r="112" stroke={B} strokeOpacity=".16" />
            <circle className="eco-halo" cx="500" cy="230" r="104" stroke={B} />
          </g>

          {/* Club to Clubays: planned feed, so dashed and flowing inward */}
          <g
            fill="none"
            stroke={B}
            strokeWidth="1.35"
            markerEnd="url(#v1-feed-arrow)"
          >
            <path className="eco-flow" d="M325 144C365 148 390 170 414 192" />
            <path className="eco-flow" d="M675 144C635 148 610 170 586 192" />
            <path className="eco-flow" d="M325 316C365 312 390 290 414 268" />
            <path className="eco-flow" d="M675 316C635 312 610 290 586 268" />
          </g>

          {/* Clubgate to Clubs: built, so solid */}
          <path
            className="v1-d"
            pathLength="1"
            d="M205 440V353"
            fill="none"
            stroke={N}
            strokeWidth="1.2"
            markerEnd="url(#v1-base-arrow)"
            style={{ '--d': '1s' }}
          />
          <text
            x="219"
            y="402"
            fontSize="10"
            fontWeight="300"
            fill={N}
            style={halo}
          >
            build · deploy · deliver Clubs
          </text>

          {/* Cluster0 to Clubays: strategic, so dashed */}
          <path
            d="M700 440C700 390 610 372 540 318"
            fill="none"
            stroke={N}
            strokeWidth="1.2"
            strokeDasharray="6 5"
            markerEnd="url(#v1-base-arrow)"
          />
          <text
            x="712"
            y="402"
            fontSize="10"
            fontWeight="300"
            fill={N}
            style={halo}
          >
            validate · learn · reach users
          </text>

          {card(
            85,
            109,
            'Mathesis',
            'Live sample · learning experience',
            true,
            0,
            0.2
          )}
          {card(
            675,
            109,
            'Example Club',
            'A creator’s own digital expression',
            false,
            1,
            0.35
          )}
          {card(
            85,
            281,
            'Example Club',
            'An idea shaped into a miniapp',
            false,
            2,
            0.5
          )}
          {card(
            675,
            281,
            'Example Club',
            'A different purpose, identity & UI',
            false,
            3,
            0.65
          )}

          {/* hero: Clubays */}
          <g
            className="v1-p eco-n"
            style={{ '--d': '0.3s' }}
            {...bind('clubays', 'Clubays main app')}
          >
            <circle
              className="eco-ring"
              cx="500"
              cy="230"
              r="104"
              fill="none"
              stroke={B}
              strokeWidth="1.6"
              opacity={sel === 'clubays' ? 1 : 0}
            />
            <circle cx="500" cy="230" r="96" fill="url(#eco-hub)" />
            <circle
              cx="500"
              cy="230"
              r="88"
              fill="none"
              stroke="#fff"
              strokeOpacity=".14"
            />
            <text
              x="500"
              y="224"
              textAnchor="middle"
              fontSize="26"
              fontWeight="300"
              fill="#fff"
            >
              Clubays
            </text>
            <text
              x="500"
              y="246"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="300"
              fill="#fff"
              opacity=".8"
            >
              The main app · social network
            </text>
            <path d="M458 262H542" stroke="#fff" strokeOpacity=".28" />
            <text
              x="500"
              y="282"
              textAnchor="middle"
              fontSize="10"
              fontWeight="300"
              fill="#fff"
              opacity=".9"
            >
              People + Clubs, one feed
            </text>
          </g>
          <text
            x="500"
            y="352"
            textAnchor="middle"
            fontSize="10"
            fontWeight="300"
            fill={N}
            opacity=".7"
            style={halo}
          >
            Following &amp; unified feed · planned
          </text>

          {panel(
            60,
            440,
            'clubgate',
            'Clubgate',
            [
              'SDK · static React apps · deployment · secure CDN',
              'Technology foundation for creating and delivering Clubs',
            ],
            'Built',
            0.8
          )}
          {panel(
            520,
            440,
            'cluster0',
            'Cluster0',
            [
              'Commercial SaaS · 9 paying sports organisations',
              'Real-world testing ground + potential initial user engine',
            ],
            'Live',
            0.95
          )}
          <text
            x="500"
            y="568"
            textAnchor="middle"
            fontSize="9"
            fontWeight="300"
            fill={N}
            opacity=".65"
          >
            Cluster0’s role as an early acquisition engine is strategic; there
            is no automatic user or data integration today.
          </text>
        </svg>
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] font-light opacity-70">
        <span className="flex items-center gap-2">
          <svg width="28" height="4" aria-hidden="true">
            <path d="M0 2H28" stroke={N} />
          </svg>
          Built today
        </span>
        <span className="flex items-center gap-2">
          <svg width="28" height="4" aria-hidden="true">
            <path d="M0 2H28" stroke={N} strokeDasharray="4 4" />
          </svg>
          Planned or strategic
        </span>
        <span className="opacity-70">Select any part for detail</span>
      </div>

      <div
        key={sel}
        className="mt-6 border-t border-[#0a2a5e]/15 pt-5"
        aria-live="polite"
        style={{ animation: 'v1-in .6s both', opacity: 0 }}
      >
        <h3 className="flex flex-wrap items-center gap-3 text-[15px] font-normal">
          {t} <Tag planned={!!pl} />
        </h3>
        <P className="!mt-2">{detail}</P>
      </div>
    </>
  );
};

/* ---------- other interactive pieces ---------- */

const CLUBS = [
  ['@mathesis', 'bg-white text-[#0a2a5e] border-[#0a2a5e]/40', 'font-light'],
  ['@hbo-plus', 'bg-[#0a2a5e] text-white border-[#0a2a5e]', 'font-serif'],
  ['@al-zabr', 'bg-[#eef4ff] text-[#2b5fb3] border-[#2b5fb3]/50', 'font-mono'],
];
const ClubPicker = () => {
  const [i, setI] = useState(0);
  const [n, cls, f] = CLUBS[i];
  return (
    <div className="mt-8">
      <Seg
        label="Example Clubs"
        value={n}
        set={(k) => setI(CLUBS.findIndex((c) => c[0] === k))}
        opts={CLUBS.map(([c]) => [c, c])}
      />
      <div
        className={`mt-4 overflow-hidden rounded-2xl border transition-all duration-700 ${cls}`}
      >
        <div
          className="flex items-center gap-4 border-b px-5 py-3"
          style={{
            borderColor: 'color-mix(in srgb, currentColor 18%, transparent)',
          }}
        >
          <span className="flex gap-1.5" aria-hidden="true">
            {[0, 1, 2].map((k) => (
              <i
                key={k}
                className="h-1.5 w-1.5 rounded-full bg-current opacity-30"
              />
            ))}
          </span>
          <span className="font-mono text-[11px] opacity-70">
            {n === '@mathesis'
              ? 'www.clubays.com/@mathesis'
              : `clubays.com/${n}`}
          </span>
        </div>
        <div className="min-h-[170px] px-7 pb-9 pt-8">
          <div
            key={n}
            className={`text-4xl ${f}`}
            style={{ animation: 'v1-in .7s both', opacity: 0 }}
          >
            {n.slice(1)}
          </div>
          <div className="mt-8 h-px w-24 bg-current opacity-25" />
          <div className="mt-3 h-px w-40 bg-current opacity-15" />
        </div>
      </div>
      <p className="mt-3 text-[11px] font-light opacity-55">
        Mathesis is the live sample Club. The other names are illustrative
        examples, not deployed products.
      </p>
    </div>
  );
};

const ARCH = {
  now: [
    'Clubgate SDK',
    'Static React applications',
    'Deployment flow',
    'Secure CDN delivery',
    'Individual Club URLs',
  ],
  next: [
    'Dedicated backend service',
    'Processing engine and middleware',
    'Reusable functions and hooks',
    'Data generation and access',
    'Secure isolation and permissions',
    'Cross-Club functionality reuse',
    'Remixing and forking',
  ],
};
const Arch = () => {
  const [v, setV] = useState('now');
  return (
    <>
      <Seg
        label="Architecture view"
        value={v}
        set={setV}
        opts={[
          ['now', 'Current'],
          ['next', 'Planned'],
          ['both', 'Both'],
        ]}
      />
      <div key={v} style={{ animation: 'v1-in .6s both', opacity: 0 }}>
        {v !== 'now' && <Rows items={ARCH.next} planned />}
        {v !== 'next' && <Rows items={ARCH.now} />}
      </div>
    </>
  );
};

const Stat = ({ on }) => {
  const n = useCount(9, on);
  return (
    <div className="mt-12 grid gap-10 sm:grid-cols-2">
      <div className="border-t border-[#0a2a5e]/20 pt-5">
        <div className="text-7xl font-extralight tabular-nums leading-none tracking-tight">
          {n}
        </div>
        <p className="mt-4 text-[12px] font-light opacity-70">
          paying sports organisations
        </p>
      </div>
      <div className="border-t border-[#0a2a5e]/20 pt-5">
        <div className="text-7xl font-extralight leading-none tracking-tight">
          ~₹1 lakh
        </div>
        <p className="mt-4 text-[12px] font-light opacity-70">
          total revenue in about nine months. Not ARR.
        </p>
      </div>
    </div>
  );
};

const RISKS = [
  [
    'Creator adoption and audience acquisition',
    'Validate with a small set of creators first. Measure active Clubs and follows.',
  ],
  [
    'Cold start',
    'Recruit and support an initial group of independent creators; test whether they can attract and retain audiences. Cluster0 organisations may become a future acquisition channel, but that remains unvalidated.',
  ],
  [
    'Security and isolation',
    'Build isolation and permissions into the backend before opening it up.',
  ],
  [
    'Infrastructure cost',
    'Track usage cost per Club and use it to shape paid tiers.',
  ],
  [
    'Moderation and governance',
    'Define policy before Club discovery and the unified feed launch.',
  ],
  ['Reuse permissions and compatibility', 'Make reuse opt-in and versioned.'],
  ['Competition', 'Focus on independent identity plus a unified social layer.'],
  [
    'Team and execution capacity',
    'Use this raise for key infrastructure and growth hires.',
  ],
];

const CODE = (
  <code>
    <span style={{ color: '#8fb4ff' }}>import</span>
    {' { clubgate, init } '}
    <span style={{ color: '#8fb4ff' }}>from</span>{' '}
    <span style={{ color: '#9fe0c0' }}>'@clubays/clubgate-sdk'</span>
    {';\n\n'}
    <span style={{ color: '#ffd28f' }}>init</span>
    {'({\n  hostOrigin: import.meta.env.VITE_HOST_ORIGIN\n});'}
  </code>
);

/* ---------- opening & closing ---------- */

const Q =
  'What if the power to create the digital world wasn’t limited to the people who build technology?';

const Opening = () => (
  <section
    id="c1"
    data-label="The question"
    className="relative flex min-h-screen items-center overflow-hidden bg-[#0a2a5e] px-6 text-white md:px-[8vw]"
  >
    <div
      className="v1-grid absolute inset-0"
      style={{
        ...hair('rgba(255,255,255,.06)'),
        animation: 'v1-pan 20s linear infinite',
      }}
      aria-hidden="true"
    />
    <div
      className="absolute inset-0"
      style={{
        background:
          'radial-gradient(60% 70% at 85% 50%, rgba(43,95,179,.35), transparent 70%)',
      }}
      aria-hidden="true"
    />
    <svg
      className="pointer-events-none absolute -right-40 top-1/2 h-[720px] w-[720px] -translate-y-1/2 opacity-50"
      viewBox="-100 -100 200 200"
      fill="none"
      stroke="#fff"
      strokeWidth=".25"
      aria-hidden="true"
    >
      <g className="on">
        {[90, 70, 50, 30].map((r, i) => (
          <circle
            key={r}
            className="v1-d"
            pathLength="1"
            r={r}
            style={{ '--d': `${0.5 + i * 0.5}s` }}
          />
        ))}
        <path
          className="v1-d v1-ring"
          pathLength="1"
          d="M-90 0H90M0 -90V90"
          style={{ '--d': '2.6s' }}
        />
      </g>
    </svg>
    <div className="relative mx-auto w-full max-w-5xl">
      <h1
        aria-label={Q}
        className="max-w-[17ch] text-[32px] font-extralight leading-[1.12] tracking-[-0.025em] sm:text-5xl lg:text-[70px]"
      >
        {Q.split(' ').map((w, i) => (
          <span
            key={i}
            aria-hidden="true"
            className="v1-w"
            style={{ animationDelay: `${0.5 + i * 0.16}s` }}
          >
            {w}&nbsp;
          </span>
        ))}
      </h1>
      <p
        className="v1-w mt-10 text-[12px] font-light opacity-70"
        style={{ animationDelay: '3.6s' }}
      >
        Clubays · Product and company overview
      </p>
    </div>
    <div
      className="absolute bottom-8 left-6 flex items-center gap-3 text-[10px] font-light opacity-60 md:left-[8vw]"
      aria-hidden="true"
    >
      <span className="relative h-8 w-px overflow-hidden bg-white/20">
        <span className="v1-cue absolute inset-0 bg-white" />
      </span>
      Scroll
    </div>
  </section>
);

const Closing = () => (
  <section
    id="c17"
    data-label="The raise"
    className="relative overflow-hidden bg-[#0a2a5e] px-6 py-32 text-white md:px-[8vw]"
  >
    <div
      className="absolute inset-0"
      style={hair('rgba(255,255,255,.05)')}
      aria-hidden="true"
    />
    <div
      className="absolute inset-0"
      style={{
        background:
          'radial-gradient(55% 60% at 15% 90%, rgba(43,95,179,.35), transparent 70%)',
      }}
      aria-hidden="true"
    />
    <div className="relative mx-auto max-w-5xl">
      <Reveal>
        <p className="text-[11px] font-light opacity-55">
          17 · The investment opportunity
        </p>
        <h2 className="mt-4 text-[30px] font-extralight tracking-[-0.02em] md:text-[50px]">
          Pre-seed. $500,000.
        </h2>
        <p className="mt-6 max-w-[56ch] text-[13px] font-light leading-[1.9] opacity-80">
          Preferred dilution objective: 3–4%. It is an objective, not a promise.
          The final figure depends on the negotiated financing structure.
        </p>
        <ul className="mt-8 max-w-xl">
          {[
            'Club following, discovery and unified feed',
            'Backend and processing infrastructure',
            'Reusable capabilities for Clubs',
            'Security and scalability',
            'Key engineering and growth hires',
            'Creator and audience validation',
          ].map((t) => (
            <li
              key={t}
              className="flex items-center gap-3 border-t border-white/20 py-3 text-[13px] font-light"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-white/70"
              />
              {t}
            </li>
          ))}
        </ul>
      </Reveal>
      <Reveal className="mt-28">
        {(on) => (
          <>
            <p className="max-w-[34ch] text-xl font-extralight leading-snug [text-wrap:balance] md:text-3xl">
              Don’t define what people can create. Give them the freedom and the
              means to create what they imagine.
            </p>
            <div
              className="mt-16 text-[clamp(56px,16vw,168px)] font-extralight leading-none tracking-tight"
              aria-label="clubays"
            >
              {'clubays'.split('').map((l, i) => (
                <span
                  key={i}
                  aria-hidden="true"
                  className={on ? 'v1-w' : 'inline-block opacity-0'}
                  style={{ animationDelay: `${i * 0.12}s` }}
                >
                  {l}
                </span>
              ))}
            </div>
            <p className="mt-6 text-[12px] font-light opacity-70">
              Gobinda Chandra · Founder · Clubays
            </p>
          </>
        )}
      </Reveal>
    </div>
  </section>
);

/* ---------- page ---------- */

export const V1 = () => {
  const root = useRef(null);
  const [prog, setProg] = useState(0);
  const [act, setAct] = useState(0);
  const [secs, setSecs] = useState([]);

  useEffect(() => {
    const el = root.current;
    const list = [...el.querySelectorAll('section')];
    setSecs(list.map((s) => [s.id, s.dataset.label]));
    const f = () => {
      setProg(el.scrollTop / (el.scrollHeight - el.clientHeight || 1));
      let c = 0;
      list.forEach(
        (s, i) => s.offsetTop - el.scrollTop < el.clientHeight * 0.5 && (c = i)
      );
      setAct(c);
    };
    f();
    el.addEventListener('scroll', f, { passive: true });
    return () => el.removeEventListener('scroll', f);
  }, []);

  const go = (id) =>
    root.current
      ?.querySelector(`#${id}`)
      ?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div
      ref={root}
      className="v1-root h-screen w-full overflow-y-auto scroll-smooth bg-white text-[#0a2a5e] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      style={{ fontFamily: 'Poppins, system-ui, sans-serif' }}
    >
      <style>{css}</style>
      <div
        className="pointer-events-none fixed left-0 top-0 z-30 h-px w-full origin-left bg-[#2b5fb3]"
        style={{ transform: `scaleX(${prog})` }}
      />
      <nav
        aria-label="Chapters"
        className="fixed right-4 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-2.5 md:flex"
      >
        {secs.map(([id, label], i) => (
          <button
            key={id}
            type="button"
            title={label}
            aria-label={label}
            aria-current={act === i}
            onClick={() => go(id)}
            className={`h-1.5 w-1.5 rounded-full border border-[#2b5fb3] transition-all duration-300 ${act === i ? 'scale-150 bg-[#2b5fb3]' : 'bg-white/80'}`}
          />
        ))}
      </nav>

      <Opening />

      <Sec id="c2" n={2} label="The problem">
        <H>An idea is not yet a working experience.</H>
        <Gap />
        <P>
          More people can publish than ever. Building a complete digital
          experience is another matter, and every step in that gap removes some
          of the people who had something to make. Each idea that stops there
          never reaches an audience.
        </P>
      </Sec>

      <Sec id="c3" n={3} label="The belief" tone="pale">
        <H>Don’t define what people can create.</H>
        <p className="mt-8 max-w-[24ch] text-2xl font-light leading-snug text-[#2b5fb3] md:text-[32px]">
          Give them the freedom and the means to create what they imagine.
        </p>
        <P>
          Clubays does not prescribe categories or formats. The creator decides
          what a creation is, what it does, how it looks and how people
          experience it.
        </P>
      </Sec>

      <Sec id="c4" n={4} label="Clubays">
        <H>A social network built to connect people with what they create.</H>
        <P>
          A Club is an independently created digital experience with its own
          identity, interface, purpose and destination. Each lives at its own
          address, and none is forced into a common template.
        </P>
        <ClubPicker />
      </Sec>

      <Sec id="c5" n={5} label="A Club in practice" tone="pale">
        <H>Not a template. An independent experience.</H>
        <P>
          Mathesis is the live sample Club built with the Clubgate SDK. It
          demonstrates the core idea: a developer can build a static React
          experience, deploy it through Clubgate and make it available at its
          own Club URL inside Clubays.
        </P>
        <div className="mt-10 grid gap-6 md:grid-cols-[1.2fr_.8fr]">
          <div className="flex flex-col rounded-2xl border border-[#0a2a5e]/20 bg-white p-6">
            <div className="flex items-center justify-between border-b border-[#0a2a5e]/10 pb-4 text-[11px] font-light">
              <span>Live sample Club</span>
              <Tag>Built</Tag>
            </div>
            <div className="mt-10 text-4xl font-extralight tracking-tight">
              Mathesis
            </div>
            <p className="mt-3 max-w-[34ch] text-[12px] font-light leading-6 opacity-70">
              An independently built Club experience, served at its own address.
            </p>
            <a
              href="https://www.clubays.com/@mathesis"
              target="_blank"
              rel="noreferrer"
              className="v1-link mt-auto inline-flex self-start text-[12px]"
            >
              Open the live Mathesis Club ↗
            </a>
          </div>
          <div className="rounded-2xl bg-[#0a2a5e] p-6 text-white">
            <p className="text-[11px] font-light opacity-60">
              What this proves
            </p>
            <ul className="mt-5 text-[12px] font-light leading-5">
              {[
                'A separate React application',
                'Clubgate SDK integration',
                'Deployment and CDN delivery',
                'Its own Club URL in Clubays',
              ].map((t, i) => (
                <li
                  key={t}
                  className="flex gap-4 border-t border-white/15 py-3"
                >
                  <span className="text-[#8fb4ff]">0{i + 1}</span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <P>
          Mathesis is an actual sample. Do not interpret the other example names
          as existing Clubs.
        </P>
      </Sec>

      <Sec id="c6" n={6} label="The network">
        <H>One account. A network of people and creations.</H>
        <P>
          Today, Clubays connects people through profiles and social content.
          The next step is to extend that social layer to independent Clubs, so
          people can discover and follow creations as well.
        </P>
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <Rows
            items={[
              'Profiles and identities',
              'Social content',
              'Content from people you follow',
            ]}
          />
          <Rows
            planned
            items={[
              'Following Clubs',
              'One feed with Club activity',
              'Suggested people, content, Clubs',
            ]}
          />
        </div>
      </Sec>

      <Sec id="c7" n={7} label="The ecosystem">
        <H>One social app. Many independent creations. A shared ecosystem.</H>
        <P>
          Clubays is the central app. Each Club is a miniapp through which its
          creator gives an idea, vision or purpose its own digital form. People
          can follow Clubs just as they follow people or organisations; the
          intended feed brings those creations into one social experience.
        </P>
        <div className="overflow-x-auto">
          <Ecosystem />
        </div>
      </Sec>

      <Sec id="c8" n={8} label="What works" tone="pale">
        <H>From a React app to a live Club.</H>
        <P>
          <Tag /> This flow runs today. A static React app becomes a Club at its
          own URL, delivered through a secure CDN.
        </P>
        <Flow />
        <div className="mt-8 overflow-hidden rounded-2xl border border-[#0a2a5e]/20 bg-[#071d42] text-white">
          <div className="flex items-center justify-between border-b border-white/15 px-5 py-3 text-[10px] font-light">
            <span className="flex items-center gap-3 opacity-70">
              <span className="flex gap-1.5" aria-hidden="true">
                {[0, 1, 2].map((k) => (
                  <i key={k} className="h-1.5 w-1.5 rounded-full bg-white/40" />
                ))}
              </span>
              Clubgate SDK · React integration
            </span>
            <span className="opacity-70">Built</span>
          </div>
          <pre className="overflow-x-auto p-5 text-[11px] leading-6">
            {CODE}
          </pre>
        </div>
        <div className="mt-6 flex flex-wrap gap-6 text-[12px]">
          <a
            className="v1-link"
            href="https://www.npmjs.com/package/@clubays/clubgate-sdk"
            target="_blank"
            rel="noreferrer"
          >
            SDK on npm ↗
          </a>
          <a
            className="v1-link"
            href="https://github.com/clubays/clubgate-apps"
            target="_blank"
            rel="noreferrer"
          >
            Open-source sample apps ↗
          </a>
          <a
            className="v1-link"
            href="https://www.clubays.com/@mathesis"
            target="_blank"
            rel="noreferrer"
          >
            Live Mathesis Club ↗
          </a>
        </div>
        <P>
          Current scope: static React applications. Shared backend functions,
          server-side processing and AI-assisted app building are not live
          features.
        </P>
      </Sec>

      <Sec id="c9" n={9} label="Cluster0">
        <H>A built product with paying customers.</H>
        <Reveal>{(on) => <Stat on={on} />}</Reveal>
        <P>
          Cluster0 is the company’s commercial proving ground and an important
          source of real-world learning. Building and selling it has tested
          product decisions, infrastructure, deployments, support and workflows
          with paying sports organisations. Its existing customer relationships
          can also help create an initial path to users and organisations as the
          wider ecosystem develops. That is a strategic acquisition opportunity,
          not an existing automatic integration: Cluster0 users are not yet
          Clubays users by default. No growth, retention or margin figures are
          claimed.
        </P>
      </Sec>

      <Sec id="c10" n={10} label="Architecture" tone="pale">
        <H>What exists today — and what comes next.</H>
        <Arch />
      </Sec>

      <Sec id="c11" n={11} label="Creation network">
        <H>Creations that build on creations.</H>
        <P>
          <Tag planned /> Not an existing feature.
        </P>
        <Rows
          planned
          items={[
            'Create a Club independently',
            'Build on existing creations and permitted functions',
            'Become the foundation for another creator',
          ]}
        />
        <P>
          The aim is lower barriers for each new creator, and a more useful
          ecosystem for everyone already in it.
        </P>
      </Sec>

      <Sec id="c12" n={12} label="Business model" tone="pale">
        <H>One revenue line. Several hypotheses.</H>
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <Rows items={['Cluster0 subscriptions']} />
          <Rows
            planned
            items={[
              'Creator and organisation subscriptions',
              'Infrastructure, storage, media delivery',
              'Backend processing and capabilities',
              'Transaction-related revenue',
              'Premium creator extensions',
            ]}
          />
        </div>
        <P>
          No prices, margins or forecasts are stated, because none are
          validated.
        </P>
      </Sec>

      <Sec id="c13" n={13} label="Defensibility">
        <H>Possible loops. Not yet proven.</H>
        <Loops />
        <P>
          Possible sources of strength: creator and audience relationships,
          accumulated creations, platform infrastructure, reusable functionality
          and distribution through one social network.{' '}
          <b className="font-normal">
            No network effect has been demonstrated.
          </b>{' '}
          To validate them: active creators, active Clubs, follows, retention,
          reuse, remixes and engagement.
        </P>
      </Sec>

      <Sec id="c14" n={14} label="Opportunity" tone="pale">
        <H>The market is who gets to create.</H>
        <P>
          If building a complete digital experience becomes reachable for a far
          wider population, the number of creators, and the audiences around
          them, could grow with it. No market-size figure is claimed.
        </P>
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <Rows
            items={[
              'Static apps delivered through a CDN at individual Club URLs',
            ]}
          />
          <Rows
            planned
            items={[
              'Infrastructure and economics that hold as the ecosystem grows, with each creator staying independent',
            ]}
          />
        </div>
      </Sec>

      <Sec id="c15" n={15} label="Risks">
        <H>What could go wrong.</H>
        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-[13px] font-light leading-6">
            <tbody>
              {RISKS.map(([r, a]) => (
                <tr
                  key={r}
                  className="border-t border-[#0a2a5e]/15 align-top transition-colors hover:bg-[#f3f7ff]"
                >
                  <td className="w-[38%] py-4 pl-1 pr-6 font-normal">{r}</td>
                  <td className="py-4 pr-1 opacity-85">{a}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Sec>

      <Sec id="c16" n={16} label="Founder" tone="pale">
        <H>Gobinda Chandra.</H>
        <P>
          A mathematics-trained founder with a research background and a
          systems-oriented approach to building technology. Qualified
          UGC-NET-JRF, GATE and WB-SET, cleared the NBHM written examination,
          and pursued research in Mathematics at the University of Hyderabad and
          IISER Thiruvananthapuram.
        </P>
        <P>
          Over 2.5 years building Clubays and roughly nine months
          commercialising Cluster0, independently turning ambitious ideas into
          working products and infrastructure with limited resources.
        </P>
        <P>
          The next stage requires strong people in infrastructure, growth,
          distribution and organisational leadership.
        </P>
      </Sec>

      <Closing />
    </div>
  );
};

export default V1;
