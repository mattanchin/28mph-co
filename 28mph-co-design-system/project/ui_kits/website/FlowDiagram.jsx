// FlowDiagram.jsx — 28mph & Co. "Flow Method" diagram
// An SVG-based interactive process diagram. Grid backdrop, thin lines, 5 nodes on a routed
// path that bends along grid lines (like a route on a city map), with a traveling green dot
// that animates between the active stop and the next.
//
// Props:
//   active (number)        current step index, 0..4
//   onChange (i => void)   called when user clicks a node or a step button in the diagram
//   playing (bool)         when true, the dot auto-advances every N seconds
//   onAdvance (i => void)  called by the autoplay timer when it advances the dot
//
// The component is purely presentational; Pages.jsx owns the active state and content.

const FLOW_STEPS = [
  { label: 'Set the Destination', inputs: ['Leadership intent', 'Real vs. stated goal'],
    output: 'A shared destination' },
  { label: 'See the Grid',        inputs: ['Market landscape', 'Cultural signals', 'Internal dynamics'],
    output: 'A map of the terrain' },
  { label: 'Find the Friction',   inputs: ['Comms audit', 'Org signals', 'Narrative fractures'],
    output: 'An honest diagnosis' },
  { label: 'Design the Route',    inputs: ['Positioning', 'Narrative', 'Operating model'],
    output: 'An integrated roadmap' },
  { label: 'Get in Flow',         inputs: ['Fractional leadership', 'Retained advisory', 'Adaptive moments'],
    output: 'Momentum' },
];

// Diagram geometry — designed on a 1200×420 canvas.
// Nodes sit on a zig-zag route: 1↓ 2↓ 3↓ 4↑ 5 — gives the path a "drive through the grid" feel.
const FLOW_W = 1200, FLOW_H = 420;
const FLOW_NODES = [
  { x: 140,  y: 120 }, // 01
  { x: 360,  y: 240 }, // 02
  { x: 580,  y: 160 }, // 03
  { x: 820,  y: 280 }, // 04
  { x: 1060, y: 180 }, // 05
];

// Build a path from node i → node i+1 that routes along a grid (one vertical then one horizontal leg).
// Returns an SVG path string "M x0 y0 L ... L xN yN" plus an array of absolute points for dot animation.
const routeBetween = (a, b) => {
  // Midpoint split: go horizontal halfway, then vertical, then the rest horizontal.
  // This creates an L-elbow for short routes and a Z-elbow for longer ones.
  const midX = (a.x + b.x) / 2;
  return {
    d: `M ${a.x} ${a.y} L ${midX} ${a.y} L ${midX} ${b.y} L ${b.x} ${b.y}`,
    points: [a, { x: midX, y: a.y }, { x: midX, y: b.y }, b],
  };
};

const FLOW_ROUTES = FLOW_NODES.slice(0, -1).map((a, i) => routeBetween(a, FLOW_NODES[i + 1]));

// Total length of a polyline (for uniform dot travel).
const polylineLength = (pts) => {
  let L = 0;
  for (let i = 1; i < pts.length; i++) {
    L += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
  }
  return L;
};

// Position along a polyline at parameter t (0..1).
const polylineAt = (pts, t) => {
  const total = polylineLength(pts);
  if (total === 0) return pts[0];
  let target = t * total;
  for (let i = 1; i < pts.length; i++) {
    const seg = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
    if (target <= seg) {
      const k = seg === 0 ? 0 : target / seg;
      return {
        x: pts[i - 1].x + (pts[i].x - pts[i - 1].x) * k,
        y: pts[i - 1].y + (pts[i].y - pts[i - 1].y) * k,
      };
    }
    target -= seg;
  }
  return pts[pts.length - 1];
};

const FlowDiagram = ({ active = 0, onChange = () => {}, playing = false, onAdvance = () => {} }) => {
  const [hover, setHover] = React.useState(-1);
  // Dot progress 0..1 along the route from node `active` → `active+1`.
  // tRef holds the live value the RAF loop reads/writes; tState drives re-renders.
  const tRef = React.useRef(0);
  const [tState, setTState] = React.useState(0);
  const rafRef = React.useRef(0);
  const lastRef = React.useRef(0);

  // Reset dot to start of current segment whenever `active` changes.
  React.useEffect(() => { tRef.current = 0; setTState(0); lastRef.current = performance.now(); }, [active]);

  // Animation loop: when playing, move the dot from 0→1 over ~2.2s then advance to next step.
  React.useEffect(() => {
    if (!playing) { cancelAnimationFrame(rafRef.current); return; }
    const TICK_MS = 2200; // time to traverse one segment
    lastRef.current = performance.now();
    const tick = (now) => {
      const dt = (now - lastRef.current) / TICK_MS;
      lastRef.current = now;
      const next = tRef.current + dt;
      if (next >= 1) {
        // Clamp visual to 1 so the path is fully drawn on the frame the dot arrives.
        tRef.current = 1;
        setTState(1);
        // Advance on a microtask so we don't trigger a parent setState during render.
        const nextStep = (active + 1) % FLOW_NODES.length;
        queueMicrotask(() => onAdvance(nextStep));
        return; // stop this RAF; the active-change effect will re-init the loop
      }
      tRef.current = next;
      setTState(next);
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [playing, active, onAdvance]);

  const t = tState;

  // Current segment (undefined when active is last node — dot sits on the node).
  const seg = FLOW_ROUTES[active];
  const dotPos = seg ? polylineAt(seg.points, t) : FLOW_NODES[active];

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      <svg viewBox={`0 0 ${FLOW_W} ${FLOW_H}`} width="100%" style={{ display: 'block' }}>
        {/* ---- grid backdrop (Manhattan grid) ---- */}
        <defs>
          <pattern id="flow-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#FAFAFA" strokeOpacity="0.04" strokeWidth="1"/>
          </pattern>
          {/* One "avenue" line slightly brighter, running horizontally at y=220 */}
          <linearGradient id="flow-avenue" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#18B185" stopOpacity="0"/>
            <stop offset="50%" stopColor="#18B185" stopOpacity="0.14"/>
            <stop offset="100%" stopColor="#18B185" stopOpacity="0"/>
          </linearGradient>
        </defs>
        <rect x="0" y="0" width={FLOW_W} height={FLOW_H} fill="url(#flow-grid)"/>
        <line x1="0" y1="220" x2={FLOW_W} y2="220" stroke="url(#flow-avenue)" strokeWidth="1"/>

        {/* ---- inactive route (all segments, faint) ---- */}
        {FLOW_ROUTES.map((r, i) => (
          <path key={`r-${i}`} d={r.d} stroke="#2A2A2A" strokeWidth="1" fill="none"/>
        ))}
        {/* ---- active segment highlight (the portion already traversed + upcoming faintly green) ---- */}
        {seg && (
          <>
            <path d={seg.d} stroke="#18B185" strokeOpacity="0.25" strokeWidth="1.5" fill="none"/>
            {/* Drawn-in progress: a second path with strokeDasharray sized to the already-covered length */}
            <path d={seg.d}
              stroke="#18B185" strokeWidth="1.5" fill="none"
              strokeDasharray={`${t * polylineLength(seg.points)} ${polylineLength(seg.points)}`}
              style={{ transition: playing ? 'none' : 'stroke-dasharray 400ms ease' }}/>
          </>
        )}

        {/* ---- inputs: thin lines entering each node from above, 20px tall, with a tiny dash ---- */}
        {FLOW_NODES.map((n, i) => {
          const count = FLOW_STEPS[i].inputs.length;
          const spread = 48;
          return FLOW_STEPS[i].inputs.map((_, k) => {
            const offset = (k - (count - 1) / 2) * (spread / Math.max(count - 1, 1));
            const x = n.x + offset;
            const y1 = n.y - 56;
            const y2 = n.y - 18;
            const isActive = i === active || i === hover;
            return (
              <g key={`in-${i}-${k}`}>
                <line x1={x} y1={y1} x2={x} y2={y2}
                  stroke={isActive ? '#18B185' : '#2A2A2A'}
                  strokeOpacity={isActive ? 0.6 : 1}
                  strokeWidth="1"
                  style={{ transition: 'stroke 300ms ease, stroke-opacity 300ms ease' }}/>
                <circle cx={x} cy={y1 - 2} r="1.5"
                  fill={isActive ? '#18B185' : '#4A4A4A'}
                  style={{ transition: 'fill 300ms ease' }}/>
              </g>
            );
          });
        })}

        {/* ---- output ticks: one short line leaving each node downward ---- */}
        {FLOW_NODES.map((n, i) => {
          const isActive = i === active || i === hover;
          return (
            <g key={`out-${i}`}>
              <line x1={n.x} y1={n.y + 18} x2={n.x} y2={n.y + 52}
                stroke={isActive ? '#18B185' : '#2A2A2A'}
                strokeOpacity={isActive ? 0.6 : 1}
                strokeWidth="1"
                style={{ transition: 'stroke 300ms ease' }}/>
              <circle cx={n.x} cy={n.y + 54} r="1.5"
                fill={isActive ? '#18B185' : '#4A4A4A'}
                style={{ transition: 'fill 300ms ease' }}/>
            </g>
          );
        })}

        {/* ---- nodes (clickable) ---- */}
        {FLOW_NODES.map((n, i) => {
          const isActive = i === active;
          const isHover = i === hover;
          return (
            <g key={`n-${i}`} style={{ cursor: 'pointer' }}
              onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(-1)}
              onClick={() => onChange(i)}>
              {/* hit target */}
              <rect x={n.x - 26} y={n.y - 26} width="52" height="52" fill="transparent"/>
              {/* outer ring (active only) */}
              {isActive && (
                <circle cx={n.x} cy={n.y} r="16" fill="none" stroke="#18B185" strokeOpacity="0.35" strokeWidth="1"/>
              )}
              {/* cross-hair tick marks — makes each node feel like a map waypoint */}
              <line x1={n.x - 10} y1={n.y} x2={n.x - 5} y2={n.y}
                stroke={isActive || isHover ? '#FAFAFA' : '#4A4A4A'} strokeWidth="1"
                style={{ transition: 'stroke 300ms ease' }}/>
              <line x1={n.x + 5} y1={n.y} x2={n.x + 10} y2={n.y}
                stroke={isActive || isHover ? '#FAFAFA' : '#4A4A4A'} strokeWidth="1"
                style={{ transition: 'stroke 300ms ease' }}/>
              <line x1={n.x} y1={n.y - 10} x2={n.x} y2={n.y - 5}
                stroke={isActive || isHover ? '#FAFAFA' : '#4A4A4A'} strokeWidth="1"
                style={{ transition: 'stroke 300ms ease' }}/>
              <line x1={n.x} y1={n.y + 5} x2={n.x} y2={n.y + 10}
                stroke={isActive || isHover ? '#FAFAFA' : '#4A4A4A'} strokeWidth="1"
                style={{ transition: 'stroke 300ms ease' }}/>
              {/* center dot */}
              <circle cx={n.x} cy={n.y} r="3"
                fill={isActive ? '#18B185' : (isHover ? '#FAFAFA' : '#4A4A4A')}
                style={{ transition: 'fill 300ms ease' }}/>
              {/* Step number (mono) above the node */}
              <text x={n.x} y={n.y - 38} textAnchor="middle"
                fontFamily="'Maison Neue Mono', 'JetBrains Mono', monospace"
                fontSize="11" letterSpacing="0.12em"
                fill={isActive ? '#18B185' : '#4A4A4A'}
                style={{ transition: 'fill 300ms ease' }}>
                {String(i + 1).padStart(2, '0')}
              </text>
              {/* Step label (mono) below the output tick */}
              <text x={n.x} y={n.y + 78} textAnchor="middle"
                fontFamily="'Maison Neue Mono', 'JetBrains Mono', monospace"
                fontSize="11" letterSpacing="0.08em"
                fill={isActive ? '#FAFAFA' : (isHover ? '#FAFAFA' : '#999')}
                style={{ transition: 'fill 300ms ease' }}>
                {FLOW_STEPS[i].label}
              </text>
              {/* Output phrase, smaller, dimmer, below label */}
              <text x={n.x} y={n.y + 96} textAnchor="middle"
                fontFamily="'Maison Neue', Inter, sans-serif"
                fontSize="11" fontStyle="italic"
                fill={isActive ? '#18B185' : '#4A4A4A'}
                style={{ transition: 'fill 300ms ease' }}>
                → {FLOW_STEPS[i].output.toLowerCase()}
              </text>
            </g>
          );
        })}

        {/* ---- traveling dot (the 28mph) ---- */}
        <g style={{ transition: playing ? 'none' : 'transform 400ms ease' }}>
          <circle cx={dotPos.x} cy={dotPos.y} r="5" fill="#18B185"/>
          <circle cx={dotPos.x} cy={dotPos.y} r="11" fill="#18B185" fillOpacity="0.15"/>
        </g>
      </svg>
    </div>
  );
};

// Auxiliary: a small "legend" block to pair with the diagram — inputs symbol + output symbol + traveling dot explainer.
const FlowLegend = () => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32, marginTop: 40,
    paddingTop: 32, borderTop: '1px solid #1A1A1A' }}>
    {[
      { sym: (<svg width="32" height="24" viewBox="0 0 32 24"><line x1="16" y1="2" x2="16" y2="22" stroke="#4A4A4A" strokeWidth="1"/><circle cx="16" cy="2" r="1.5" fill="#4A4A4A"/></svg>),
        h: 'Inputs', b: 'What feeds each step — the material we work with.' },
      { sym: (<svg width="32" height="24" viewBox="0 0 32 24"><circle cx="16" cy="12" r="3" fill="#18B185"/><circle cx="16" cy="12" r="8" fill="#18B185" fillOpacity="0.15"/></svg>),
        h: 'The 28mph', b: 'The traveling dot — your engagement moving through the method.' },
      { sym: (<svg width="32" height="24" viewBox="0 0 32 24"><line x1="16" y1="2" x2="16" y2="22" stroke="#4A4A4A" strokeWidth="1"/><circle cx="16" cy="22" r="1.5" fill="#4A4A4A"/></svg>),
        h: 'Outputs', b: 'What each step produces — the deliverable that earns the next step.' },
    ].map((row, i) => (
      <div key={i} style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
        <div style={{ flexShrink: 0, paddingTop: 2 }}>{row.sym}</div>
        <div>
          <div style={{ fontFamily: "'Maison Neue Mono', 'JetBrains Mono', monospace", fontSize: 11,
            letterSpacing: '0.1em', color: '#FAFAFA', marginBottom: 6 }}>{row.h}</div>
          <div style={{ fontFamily: "'Maison Neue', Inter, sans-serif", fontSize: 13,
            lineHeight: 1.55, color: '#999' }}>{row.b}</div>
        </div>
      </div>
    ))}
  </div>
);

Object.assign(window, { FlowDiagram, FlowLegend, FLOW_STEPS });
