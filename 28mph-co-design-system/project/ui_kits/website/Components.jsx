// Components.jsx — 28mph & Co. website UI kit
// All components share a single file to keep imports simple.

// Wordmark renders the client's stoplight + "28 MPH" lockup as an inline SVG.
// `size` controls the HEIGHT of the lockup in px. `dark` swaps fill between white (on dark) and black (on light).
// The green light is fixed at #18B185 (brand green, from client artwork) regardless of mode.
const Wordmark = ({ size = 36, dark = true }) => {
  const fill = dark ? '#FAFAFA' : '#0F0F0F';
  const green = '#18B185';
  // Viewbox is 100 wide × 128 tall (stacked: stoplight on top, "28 / MPH" below).
  const w = size * (100 / 128);
  return (
    <svg width={w} height={size} viewBox="0 0 100 128" xmlns="http://www.w3.org/2000/svg" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
      {/* Stoplight housing */}
      <rect x="36" y="2" width="28" height="8" rx="1.5" fill={fill}/>
      <rect x="38" y="10" width="24" height="42" rx="4" fill={fill}/>
      <rect x="36" y="52" width="28" height="4" rx="1" fill={fill}/>
      <line x1="50" y1="0" x2="50" y2="2" stroke={fill} strokeWidth="2"/>
      {/* Lights: red (off), yellow (off), green (on) */}
      <circle cx="50" cy="18" r="3.2" fill={dark ? '#0F0F0F' : '#FAFAFA'}/>
      <circle cx="50" cy="30" r="3.2" fill={dark ? '#0F0F0F' : '#FAFAFA'}/>
      <circle cx="50" cy="42" r="4" fill={green}/>
      {/* "28" numerals */}
      <text x="50" y="100" textAnchor="middle" fontFamily="'Maison Neue', Inter, sans-serif" fontWeight="700" fontSize="48" letterSpacing="-0.04em" fill={fill}>28</text>
      {/* "MPH" label */}
      <text x="50" y="122" textAnchor="middle" fontFamily="'Maison Neue', Inter, sans-serif" fontWeight="500" fontSize="14" letterSpacing="0.18em" fill={fill}>MPH</text>
    </svg>
  );
};

const SectionLabel = ({ children, accent = false }) => (
  <div style={{ fontFamily: "'Maison Neue Mono', 'JetBrains Mono', monospace", fontSize: 13, letterSpacing: '0.1em',
    color: accent ? '#18B185' : '#4A4A4A', marginBottom: 24 }}>{children}</div>
);

const Nav = ({ active, onNavigate, scrolled }) => {
  const bg = scrolled ? 'rgba(15,15,15,0.85)' : 'transparent';
  const bd = scrolled ? '1px solid #1A1A1A' : '1px solid transparent';
  const links = ['About', 'Method', 'Services', 'Work'];
  return (
    <div style={{ position: 'sticky', top: 0, zIndex: 50, height: 72, display: 'flex',
      alignItems: 'center', padding: '0 64px', background: bg, backdropFilter: 'blur(16px)',
      borderBottom: bd, transition: 'background 300ms ease, border-color 300ms ease' }}>
      <a onClick={() => onNavigate('home')} style={{ cursor: 'pointer' }}><Wordmark size={22}/></a>
      <div style={{ marginLeft: 'auto', display: 'flex', gap: 32, alignItems: 'center',
        fontFamily: "'Maison Neue', Inter, sans-serif", fontSize: 14, fontWeight: 500 }}>
        {links.map(l => {
          const key = l.toLowerCase();
          const isActive = active === key;
          return (
            <a key={l} onClick={() => onNavigate(key)}
               style={{ cursor: 'pointer', color: isActive ? '#FAFAFA' : '#999', position: 'relative',
                 padding: '4px 0', textDecoration: 'none' }}>
              {l}
              {isActive && <span style={{ position: 'absolute', left: 0, right: 0, bottom: -6,
                height: 2, background: '#18B185' }}/>}
            </a>
          );
        })}
        <a onClick={() => onNavigate('contact')} style={{ cursor: 'pointer', marginLeft: 8,
          padding: '8px 20px', border: '1px solid #FAFAFA', borderRadius: 4, color: '#FAFAFA',
          fontSize: 14, fontWeight: 500, textDecoration: 'none' }}>Let's talk</a>
      </div>
    </div>
  );
};

const Button = ({ children, onClick, variant = 'primary', small = false }) => {
  const [hover, setHover] = React.useState(false);
  const base = { display: 'inline-flex', alignItems: 'center', gap: 8,
    padding: small ? '8px 20px' : '14px 28px', borderRadius: 4, fontFamily: "'Maison Neue', Inter, sans-serif",
    fontSize: small ? 14 : 16, fontWeight: 500, lineHeight: 1, cursor: 'pointer',
    border: '1px solid transparent', transition: 'all 150ms ease', whiteSpace: 'nowrap' };
  let style;
  if (variant === 'primary') {
    style = { ...base, background: hover ? '#14A078' : '#18B185', color: '#0F0F0F' };
  } else {
    style = { ...base, background: hover ? '#FAFAFA' : 'transparent',
      color: hover ? '#0F0F0F' : '#FAFAFA', borderColor: '#FAFAFA' };
  }
  return <a onClick={onClick} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} style={style}>{children}</a>;
};

// Hero with animated Manhattan grid
const Hero = ({ children, height = '100vh', animateGrid = true }) => (
  <section style={{ position: 'relative', minHeight: height, background: '#0F0F0F',
    overflow: 'hidden', display: 'flex', alignItems: 'center' }}>
    <div style={{ position: 'absolute', inset: 0,
      backgroundImage: `linear-gradient(to right, rgba(250,250,250,0.04) 1px, transparent 1px),
                        linear-gradient(to bottom, rgba(250,250,250,0.04) 1px, transparent 1px)`,
      backgroundSize: '80px 80px',
      animation: animateGrid ? 'gridDrift 20s linear infinite' : 'none' }}/>
    <div style={{ position: 'absolute', top: 0, bottom: 0, width: 1, left: '62%',
      background: 'rgba(24,177,133,0.25)', boxShadow: '0 0 20px rgba(24,177,133,0.15)',
      animation: animateGrid ? 'aveDrift 20s linear infinite' : 'none' }}/>
    <div style={{ position: 'relative', maxWidth: 1200, margin: '0 auto', padding: '0 64px',
      width: '100%' }}>{children}</div>
    <style>{`
      @keyframes gridDrift { from { background-position: 0 0; } to { background-position: -80px 0; } }
      @keyframes aveDrift { from { left: 100%; } to { left: -2%; } }
    `}</style>
  </section>
);

const ServiceCard = ({ icon: Ico, title, body }) => {
  const [hover, setHover] = React.useState(false);
  return (
    <div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{ background: '#1A1A1A', border: `1px solid ${hover ? '#18B185' : '#2A2A2A'}`,
        borderRadius: 8, padding: 40, transition: 'border-color 300ms ease' }}>
      <div style={{ color: '#FAFAFA', marginBottom: 24 }}><Ico size={24}/></div>
      <h3 style={{ fontFamily: "'Maison Neue', Inter, sans-serif", fontSize: 24, fontWeight: 500,
        letterSpacing: '-0.01em', color: '#FAFAFA', margin: '0 0 12px' }}>{title}</h3>
      <p style={{ fontFamily: "'Maison Neue', Inter, sans-serif", fontSize: 15, lineHeight: 1.6,
        color: '#999', margin: 0 }}>{body}</p>
    </div>
  );
};

const FlowMap = ({ activeStep = 0, steps }) => (
  <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between',
    alignItems: 'center', padding: '40px 10px 0' }}>
    <div style={{ position: 'absolute', left: 30, right: 30, top: 48, height: 1, background: '#2A2A2A' }}/>
    {steps.map((s, i) => {
      const active = i === activeStep;
      return (
        <div key={s} style={{ position: 'relative', zIndex: 1, display: 'flex',
          flexDirection: 'column', alignItems: 'center', gap: 16 }}>
          <span style={{ fontFamily: "'Maison Neue Mono', 'JetBrains Mono', monospace", fontSize: 11, color: '#4A4A4A',
            position: 'absolute', top: -24 }}>{String(i + 1).padStart(2, '0')}</span>
          <div style={{ width: 16, height: 16, borderRadius: '50%',
            background: active ? '#18B185' : '#0F0F0F',
            border: `1px solid ${active ? '#18B185' : '#2A2A2A'}`,
            boxShadow: active ? '0 0 0 4px rgba(24,177,133,0.15)' : 'none',
            transition: 'all 600ms ease' }}/>
          <div style={{ fontFamily: "'Maison Neue Mono', 'JetBrains Mono', monospace", fontSize: 11,
            letterSpacing: '0.08em', color: active ? '#FAFAFA' : '#4A4A4A' }}>{s}</div>
        </div>
      );
    })}
  </div>
);

const BeliefStatement = ({ children, dim = false }) => (
  <div style={{ fontFamily: "'Maison Neue', Inter, sans-serif", fontSize: 36, fontWeight: 500,
    lineHeight: 1.3, letterSpacing: '-0.02em', color: '#FAFAFA',
    opacity: dim ? 0.25 : 1, maxWidth: 900, margin: '0 auto 120px',
    transition: 'opacity 400ms ease' }}>{children}</div>
);

const Footer = ({ onNavigate }) => (
  <footer style={{ background: '#1A1A1A', borderTop: '1px solid #2A2A2A', padding: '80px 64px 32px' }}>
    <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid',
      gridTemplateColumns: '2fr 1fr 1fr', gap: 64 }}>
      <div>
        <Wordmark size={22}/>
        <div style={{ fontFamily: "'Maison Neue', Inter, sans-serif", fontWeight: 300, fontSize: 15,
          color: '#999', marginTop: 16 }}>Smarter moves. Strategic flow.</div>
      </div>
      <div>
        <div style={{ fontFamily: "'Maison Neue Mono', 'JetBrains Mono', monospace", fontSize: 11,
          letterSpacing: '0.1em', color: '#4A4A4A', marginBottom: 20 }}>NAVIGATE</div>
        {['About', 'Method', 'Services', 'Work', 'Contact'].map(l => (
          <a key={l} onClick={() => onNavigate(l.toLowerCase())} style={{ display: 'block',
            color: '#999', fontSize: 14, marginBottom: 10, cursor: 'pointer',
            textDecoration: 'none' }}>{l}</a>
        ))}
      </div>
      <div>
        <div style={{ fontFamily: "'Maison Neue Mono', 'JetBrains Mono', monospace", fontSize: 11,
          letterSpacing: '0.1em', color: '#4A4A4A', marginBottom: 20 }}>CONTACT</div>
        <a style={{ display: 'block', color: '#FAFAFA', fontSize: 14, marginBottom: 10 }}>hello@28mph.com</a>
        <a style={{ display: 'block', color: '#999', fontSize: 14, marginBottom: 10 }}>28mph.com</a>
        <a style={{ display: 'block', color: '#999', fontSize: 14 }}>LinkedIn</a>
      </div>
    </div>
    <div style={{ maxWidth: 1200, margin: '80px auto 0', paddingTop: 24,
      borderTop: '1px solid #2A2A2A', fontFamily: "'Maison Neue Mono', 'JetBrains Mono', monospace",
      fontSize: 12, color: '#4A4A4A' }}>© 2026 28MPH LLC. ALL RIGHTS RESERVED.</div>
  </footer>
);

Object.assign(window, { Wordmark, SectionLabel, Nav, Button, Hero, ServiceCard, FlowMap, BeliefStatement, Footer });
