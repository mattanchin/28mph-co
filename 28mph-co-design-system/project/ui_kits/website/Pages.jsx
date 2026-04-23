// Pages.jsx — page compositions for the website UI kit
// Uses globals from Components.jsx and Icons.jsx

const Section = ({ children, bg = '#0F0F0F', py = 160 }) => (
  <section style={{ background: bg, padding: `${py}px 64px` }}>
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>{children}</div>
  </section>
);

const HomePage = ({ onNavigate }) => (
  <>
    <Hero height="100vh">
      <SectionLabel>28mph & Co.</SectionLabel>
      <h1 style={{ fontFamily: "'Maison Neue', Inter, sans-serif", fontSize: 88, fontWeight: 700,
        letterSpacing: '-0.015em', fontKerning: 'normal', lineHeight: 1.02, color: '#FAFAFA', margin: '0 0 32px' }}>
        Smarter moves.<br/>Strategic flow.
      </h1>
      <p style={{ fontFamily: "'Maison Neue', Inter, sans-serif", fontSize: 18, lineHeight: 1.65,
        color: '#999', maxWidth: 540, margin: '0 0 48px' }}>
        A strategy-first advisory firm that helps leadership teams see the full picture, find the path others miss, and move through complexity without the chaos.
      </p>
      <Button onClick={() => onNavigate('contact')}>Find your 28mph →</Button>
      <div style={{ position: 'absolute', bottom: 40, left: '50%', transform: 'translateX(-50%)',
        fontFamily: "'Maison Neue Mono', 'JetBrains Mono', monospace", fontSize: 12, letterSpacing: '0.1em',
        color: '#4A4A4A' }}>↓ THE STORY BEHIND THE NAME</div>
    </Hero>

    <Section>
      <div style={{ maxWidth: 800 }}>
        <SectionLabel accent>The idea</SectionLabel>
        <p style={{ fontFamily: "'Maison Neue', Inter, sans-serif", fontSize: 34, fontWeight: 700,
          lineHeight: 1.3, letterSpacing: '-0.02em', color: '#FAFAFA', margin: '0 0 32px' }}>
          In Manhattan, 28mph is the exact speed to hit every green light. Not the fastest. The smartest. It works because you understand the system — not because you push harder.
        </p>
        <p style={{ fontFamily: "'Maison Neue', Inter, sans-serif", fontSize: 18, lineHeight: 1.65,
          color: '#999', margin: '0 0 24px' }}>
          Most organizations do the opposite. They gun it between every red light, brake hard, and repeat — burning energy, fraying teams, and often ending up somewhere they didn't intend.
        </p>
        <p style={{ fontFamily: "'Maison Neue', Inter, sans-serif", fontSize: 18, lineHeight: 1.65,
          color: '#999', margin: 0 }}>
          The better approach: zoom out first. See the whole grid. Then move — with intention, with clarity, and without the stopping and starting.
        </p>
      </div>
    </Section>

    <Section>
      <SectionLabel accent>What we do</SectionLabel>
      <h2 style={{ fontFamily: "'Maison Neue', Inter, sans-serif", fontSize: 52, fontWeight: 700,
        letterSpacing: '-0.02em', color: '#FAFAFA', margin: '0 0 24px' }}>Strategy that connects everything.</h2>
      <p style={{ fontFamily: "'Maison Neue', Inter, sans-serif", fontSize: 18, lineHeight: 1.65,
        color: '#999', maxWidth: 560, margin: '0 0 64px' }}>
        We work across the disciplines that most firms keep in separate lanes: strategy, brand, communications, reputation, and organizational alignment. We treat them as one system — because they are.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 24 }}>
        <ServiceCard icon={IconCompass} title="Strategy & Positioning"
          body="Clarify where you are, where you're going, and why it matters to the people you most need to reach."/>
        <ServiceCard icon={IconLayers} title="Narrative & Brand"
          body="Build the story that aligns your internal reality with your external expression — and actually moves people."/>
        <ServiceCard icon={IconBroadcast} title="Communications & Visibility"
          body="Shape how you're seen. Elevate leaders. Navigate high-stakes moments with precision and calm."/>
        <ServiceCard icon={IconRoute} title="Systems & Activation"
          body="Turn strategy into traction — with the infrastructure, team orchestration, and fractional leadership to carry it forward."/>
      </div>
      <a onClick={() => onNavigate('method')} style={{ display: 'inline-block', marginTop: 48,
        color: '#18B185', fontSize: 14, cursor: 'pointer' }}>See how it all connects →</a>
    </Section>

    <Section bg="#0F0F0F">
      <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 96 }}>
        <div>
          <SectionLabel accent>How we work</SectionLabel>
          <h2 style={{ fontFamily: "'Maison Neue', Inter, sans-serif", fontSize: 52, fontWeight: 700,
            letterSpacing: '-0.02em', color: '#FAFAFA', margin: '0 0 24px' }}>Five steps. One principle.</h2>
          <p style={{ fontFamily: "'Maison Neue', Inter, sans-serif", fontSize: 18, lineHeight: 1.65,
            color: '#999', margin: '0 0 32px' }}>
            You don't need to go faster. You need to see more. The 28mph Flow Method is our structured approach to finding the clearest path forward — from destination to flow — without the detours.
          </p>
          <a onClick={() => onNavigate('method')} style={{ color: '#18B185', fontSize: 14, cursor: 'pointer' }}>Explore the Method →</a>
        </div>
        <div>
          {['Set the Destination', 'See the Grid', 'Find the Friction', 'Design the Route', 'Get in Flow'].map((s, i) => (
            <div key={s} style={{ display: 'flex', gap: 24, padding: '16px 0',
              borderBottom: i < 4 ? '1px solid #1A1A1A' : 'none' }}>
              <span style={{ fontFamily: "'Maison Neue Mono', 'JetBrains Mono', monospace", fontSize: 14,
                color: '#2A2A2A' }}>{String(i + 1).padStart(2, '0')}</span>
              <span style={{ fontFamily: "'Maison Neue', Inter, sans-serif", fontSize: 17,
                color: '#999' }}>{s}</span>
            </div>
          ))}
        </div>
      </div>
    </Section>

    <Section bg="#111">
      <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'left' }}>
        <SectionLabel accent>The 28mph edge</SectionLabel>
        <h2 style={{ fontFamily: "'Maison Neue', Inter, sans-serif", fontSize: 48, fontWeight: 700,
          letterSpacing: '-0.02em', color: '#FAFAFA', margin: '0 0 24px', lineHeight: 1.1 }}>
          We've built AI into the work. In a way that actually matters.
        </h2>
        <p style={{ fontFamily: "'Maison Neue', Inter, sans-serif", fontSize: 18, lineHeight: 1.65,
          color: '#999' }}>
          Not as a feature. As infrastructure. AI powers our landscape analysis, our diagnostics, our scenario modeling, and our narrative iteration — compressing what used to take weeks into days.
        </p>
      </div>
    </Section>

    <Section>
      <div style={{ maxWidth: 600, margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{ fontFamily: "'Maison Neue', Inter, sans-serif", fontSize: 72, fontWeight: 700,
          letterSpacing: '-0.015em', fontKerning: 'normal', color: '#FAFAFA', margin: '0 0 24px', lineHeight: 1.05 }}>
          Let's find your 28mph.
        </h2>
        <p style={{ fontFamily: "'Maison Neue', Inter, sans-serif", fontSize: 18, lineHeight: 1.65,
          color: '#999', margin: '0 0 40px' }}>
          If any of this resonates — and especially if your situation doesn't fit neatly into a category — let's talk.
        </p>
        <Button onClick={() => onNavigate('contact')}>Get in touch →</Button>
        <div style={{ fontFamily: "'Maison Neue', Inter, sans-serif", fontSize: 14, color: '#4A4A4A',
          marginTop: 24 }}>hello@28mph.com</div>
      </div>
    </Section>
  </>
);

const AboutPage = () => {
  const [scrollY, setScrollY] = React.useState(0);
  React.useEffect(() => {
    const h = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);
  const beliefs = [
    'Strategy and communications are one system. Treating them separately is why most initiatives underperform.',
    'The stated problem is rarely the real problem. We help find the one that actually matters.',
    'Progress doesn\u2019t require chaos. Flow is a choice — one that requires zooming out first.',
    'AI changes what\u2019s possible. We\u2019ve built it into our methodology in a way that reflects that.',
  ];
  return (
    <>
      <Hero height="70vh" animateGrid={false}>
        <h1 style={{ fontFamily: "'Maison Neue', Inter, sans-serif", fontSize: 80, fontWeight: 700,
          letterSpacing: '-0.015em', fontKerning: 'normal', lineHeight: 1.02, color: '#FAFAFA', margin: '0 0 32px' }}>
          We see the grid.<br/>Then we move.
        </h1>
        <p style={{ fontFamily: "'Maison Neue', Inter, sans-serif", fontSize: 18, lineHeight: 1.65,
          color: '#999', maxWidth: 560 }}>
          28mph & Co. is a strategy-first advisory firm. We help leadership teams navigate complexity, build clarity, and create momentum — by understanding the system they're in and finding the path through it.
        </p>
      </Hero>
      <Section py={120}>
        <SectionLabel accent>What we believe</SectionLabel>
        <div style={{ marginTop: 80 }}>
          {beliefs.map((b, i) => (
            <BeliefStatement key={i} dim={scrollY < i * 150}>{b}</BeliefStatement>
          ))}
        </div>
      </Section>
    </>
  );
};

const MethodPage = () => {
  const [active, setActive] = React.useState(0);
  const [playing, setPlaying] = React.useState(true);
  const stepData = [
    { label: 'Set the Destination', head: 'The stated goal is almost never the real goal.',
      body: 'We start by finding what actually matters — not what\u2019s loudest, but what would constitute genuine success.',
      outcome: 'A defined destination that leadership has co-authored and is committed to.' },
    { label: 'See the Grid', head: 'You can\u2019t navigate what you can\u2019t see.',
      body: 'Before any strategy is designed, the full terrain needs to be mapped. We zoom out together.',
      outcome: 'A shared view of the full environment — the map that makes every subsequent step more accurate.' },
    { label: 'Find the Friction', head: 'Progress usually slows for reasons that aren\u2019t obvious.',
      body: 'With the destination clear and the landscape visible, we go looking for what\u2019s in the way. Not the stated obstacles — the real ones.',
      outcome: 'An honest diagnosis \u2014 prioritized by what will actually move the needle.' },
    { label: 'Design the Route', head: 'Strategy is only useful if it\u2019s integrated.',
      body: 'Co-creating the positioning, narrative, communications architecture, and operational design that will get you to the destination.',
      outcome: 'An integrated roadmap specific enough to act on, coherent enough to hold up under pressure.' },
    { label: 'Get in Flow', head: 'The work doesn\u2019t end when the deck does.',
      body: 'We stay in it. Whether fractional leadership, retained advisory, or showing up for specific moments as they emerge.',
      outcome: 'Traction. Momentum. A clearer path that stays clear as conditions change.' },
  ];
  const handleSelect = (i) => { setPlaying(false); setActive(i); };
  return (
    <>
      <Hero height="60vh" animateGrid={false}>
        <h1 style={{ fontFamily: "'Maison Neue', Inter, sans-serif", fontSize: 72, fontWeight: 700,
          letterSpacing: '-0.015em', lineHeight: 1.05, color: '#FAFAFA', margin: '0 0 32px' }}>
          The 28mph<br/>Flow Method&trade;
        </h1>
        <p style={{ fontFamily: "'Maison Neue', Inter, sans-serif", fontSize: 18, lineHeight: 1.65,
          color: '#999', maxWidth: 560 }}>
          A five-step process for moving through complexity with clarity. Not a framework we impose — a process we move through together.
        </p>
      </Hero>
      <Section py={120}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
          <SectionLabel accent>THE METHOD — FIVE STEPS, ONE PRINCIPLE</SectionLabel>
          <button onClick={() => setPlaying((p) => !p)}
            style={{ background: 'transparent', border: '1px solid #2A2A2A', borderRadius: 4,
              color: playing ? '#18B185' : '#999', fontFamily: "'Maison Neue Mono', 'JetBrains Mono', monospace",
              fontSize: 11, letterSpacing: '0.1em', padding: '6px 14px', cursor: 'pointer',
              transition: 'color 200ms ease' }}>
            {playing ? '\u25A0 PAUSE' : '\u25B6 PLAY'}
          </button>
        </div>
        <div style={{ padding: '16px 0 32px' }}>
          <FlowDiagram active={active} onChange={handleSelect}
            playing={playing} onAdvance={setActive}/>
        </div>
        <FlowLegend/>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 96, alignItems: 'start',
          marginTop: 120 }}>
          <div style={{ fontFamily: "'Maison Neue Mono', 'JetBrains Mono', monospace", fontSize: 200, fontWeight: 400,
            color: '#1A1A1A', lineHeight: 1 }}>{String(active + 1).padStart(2, '0')}</div>
          <div>
            <div style={{ fontFamily: "'Maison Neue Mono', 'JetBrains Mono', monospace", fontSize: 13,
              letterSpacing: '0.1em', color: '#18B185', marginBottom: 24 }}>
              {stepData[active].label}
            </div>
            <h2 style={{ fontFamily: "'Maison Neue', Inter, sans-serif", fontSize: 40, fontWeight: 700,
              lineHeight: 1.15, letterSpacing: '-0.015em', color: '#FAFAFA', margin: '0 0 32px' }}>
              {stepData[active].head}
            </h2>
            <p style={{ fontFamily: "'Maison Neue', Inter, sans-serif", fontSize: 18, lineHeight: 1.65,
              color: '#999', maxWidth: 620 }}>{stepData[active].body}</p>
            <div style={{ marginTop: 48, padding: 24, background: '#1A1A1A',
              borderLeft: '2px solid #18B185' }}>
              <div style={{ fontFamily: "'Maison Neue Mono', 'JetBrains Mono', monospace", fontSize: 11,
                letterSpacing: '0.1em', color: '#18B185', marginBottom: 10 }}>WHAT YOU GET:</div>
              <div style={{ fontFamily: "'Maison Neue', Inter, sans-serif", fontSize: 16, color: '#FAFAFA',
                lineHeight: 1.55 }}>{stepData[active].outcome}</div>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
};

const ServicesPage = () => {
  const services = [
    { tag: 'STRATEGY & POSITIONING', head: 'Where do you actually stand? Where should you go?',
      body: 'Most positioning work starts with "how do we want to be seen?" We start further back: "what is actually true about this organization?"',
      bullets: ['Market and competitive landscape', 'Positioning & differentiation', 'Strategic narrative', 'Leadership alignment'] },
    { tag: 'NARRATIVE & BRAND', head: 'The story has to be true before it can be compelling.',
      body: 'Brand strategy starts with strategy. A visual identity built on an unclear foundation is expensive decoration.',
      bullets: ['Brand architecture', 'Messaging platform', 'Brand voice', 'Visual identity direction'] },
    { tag: 'COMMUNICATIONS & VISIBILITY', head: 'The right story, to the right audience, at the right moment.',
      body: 'Communications is not a department. It\u2019s a function that crosses everything — strategic and reactive.',
      bullets: ['Communications strategy', 'Executive visibility', 'Media strategy', 'Reputation & crisis'] },
    { tag: 'SYSTEMS & ACTIVATION', head: 'Strategy is only as good as what you do with it.',
      body: 'The most sophisticated strategy produces nothing if it doesn\u2019t move. This is where the work becomes operational.',
      bullets: ['Fractional leadership', 'Team orchestration', 'Content systems', 'Measurement frameworks'] },
  ];
  return (
    <>
      <Hero height="60vh" animateGrid={false}>
        <h1 style={{ fontFamily: "'Maison Neue', Inter, sans-serif", fontSize: 72, fontWeight: 700,
          letterSpacing: '-0.015em', fontKerning: 'normal', lineHeight: 1.05, color: '#FAFAFA', margin: '0 0 32px' }}>
          The full spectrum,<br/>from strategy to flow.
        </h1>
      </Hero>
      {services.map((s, i) => (
        <Section key={s.tag} bg={i % 2 === 0 ? '#0F0F0F' : '#111'} py={120}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 96 }}>
            <div>
              <SectionLabel accent>{s.tag}</SectionLabel>
              <h2 style={{ fontFamily: "'Maison Neue', Inter, sans-serif", fontSize: 36, fontWeight: 700,
                lineHeight: 1.2, letterSpacing: '-0.02em', color: '#FAFAFA', margin: '0 0 24px' }}>{s.head}</h2>
              <p style={{ fontFamily: "'Maison Neue', Inter, sans-serif", fontSize: 17, lineHeight: 1.65,
                color: '#999', margin: 0 }}>{s.body}</p>
            </div>
            <div>
              <div style={{ fontFamily: "'Maison Neue Mono', 'JetBrains Mono', monospace", fontSize: 11,
                letterSpacing: '0.1em', color: '#4A4A4A', marginBottom: 20 }}>WHAT THIS INCLUDES</div>
              {s.bullets.map(b => (
                <div key={b} style={{ padding: '10px 0', borderBottom: '1px solid #1A1A1A',
                  fontFamily: "'Maison Neue', Inter, sans-serif", fontSize: 15, color: '#999' }}>
                  <span style={{ color: '#18B185', marginRight: 12 }}>—</span>{b}
                </div>
              ))}
            </div>
          </div>
        </Section>
      ))}
    </>
  );
};

const ContactPage = () => {
  const [focus, setFocus] = React.useState('');
  const [sent, setSent] = React.useState(false);
  const input = (name, type = 'text') => ({
    onFocus: () => setFocus(name),
    onBlur: () => setFocus(''),
    style: { background: '#1A1A1A', border: `1px solid ${focus === name ? '#18B185' : '#2A2A2A'}`,
      borderRadius: 4, padding: '14px 16px', color: '#FAFAFA', fontFamily: "'Maison Neue', Inter, sans-serif",
      fontSize: 15, transition: 'border-color 150ms ease', width: '100%', boxSizing: 'border-box' },
  });
  return (
    <Section bg="#0F0F0F" py={120}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 96 }}>
        <div>
          <h1 style={{ fontFamily: "'Maison Neue', Inter, sans-serif", fontSize: 64, fontWeight: 700,
            letterSpacing: '-0.015em', fontKerning: 'normal', lineHeight: 1.05, color: '#FAFAFA', margin: '0 0 24px' }}>
            Let's find your 28mph.
          </h1>
          <p style={{ fontFamily: "'Maison Neue', Inter, sans-serif", fontSize: 18, lineHeight: 1.65,
            color: '#999', marginBottom: 40 }}>
            Tell us where you're trying to go. We'll tell you what we see.
          </p>
          <div style={{ fontFamily: "'Maison Neue Mono', 'JetBrains Mono', monospace", fontSize: 11,
            letterSpacing: '0.1em', color: '#4A4A4A', marginBottom: 8 }}>OR DIRECTLY</div>
          <a style={{ color: '#FAFAFA', fontSize: 16 }}>hello@28mph.com</a>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {sent ? (
            <div style={{ padding: 24, background: '#1A1A1A', borderLeft: '2px solid #18B185',
              fontFamily: "'Maison Neue', Inter, sans-serif", fontSize: 16, color: '#FAFAFA' }}>
              Got it. We'll be in touch.
            </div>
          ) : (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div>
                  <div style={{ fontFamily: "'Maison Neue Mono', 'JetBrains Mono', monospace", fontSize: 11,
                    letterSpacing: '0.1em', color: '#999', marginBottom: 8 }}>NAME</div>
                  <input {...input('name')}/>
                </div>
                <div>
                  <div style={{ fontFamily: "'Maison Neue Mono', 'JetBrains Mono', monospace", fontSize: 11,
                    letterSpacing: '0.1em', color: '#999', marginBottom: 8 }}>COMPANY</div>
                  <input {...input('company')}/>
                </div>
              </div>
              <div>
                <div style={{ fontFamily: "'Maison Neue Mono', 'JetBrains Mono', monospace", fontSize: 11,
                  letterSpacing: '0.1em', color: '#999', marginBottom: 8 }}>EMAIL</div>
                <input {...input('email', 'email')}/>
              </div>
              <div>
                <div style={{ fontFamily: "'Maison Neue Mono', 'JetBrains Mono', monospace", fontSize: 11,
                  letterSpacing: '0.1em', color: '#999', marginBottom: 8 }}>WHAT ARE YOU WORKING ON?</div>
                <textarea {...input('msg')} style={{ ...input('msg').style, minHeight: 140,
                  resize: 'vertical', fontFamily: "'Maison Neue', Inter, sans-serif" }}/>
              </div>
              <Button onClick={() => setSent(true)}>Start the conversation →</Button>
            </>
          )}
        </div>
      </div>
    </Section>
  );
};

Object.assign(window, { HomePage, AboutPage, MethodPage, ServicesPage, ContactPage });
