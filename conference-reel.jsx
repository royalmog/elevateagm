const G = '#7cbd42', N = '#06202f', N2 = '#0f2d40', W = '#fff', OW = '#f4f1ea';
const H = "'Big Shoulders Display', sans-serif", B = "'Barlow Semi Condensed', sans-serif";
const abs = { position: 'absolute' };
const rnd = (i, k) => { const x = Math.sin(i * 91.7 + k * 12.9) * 43758.5453; return x - Math.floor(x); };
const ALPHA = 'ABCDEFGHJKLMNPRSTUVWXYZ', DIG = '0123456789';

function useMotion() {
  const { T, CUES, authoredTotal } = useComposition();
  const tw = (ease) => (a, b, s, e) => animate({ from: a, to: b, start: s, end: e, ease })(T);
  return {
    T, C: CUES, END: authoredTotal,
    enter: tw(Easing.easeOutExpo),
    draw: tw(Easing.easeInOutCubic),
    pop: tw(Easing.easeOutBack),
    keys: (t, v) => interpolate(t, v, Easing.easeInOutCubic)(T),
  };
}

function JerseyNumber({ text, size, fill = 1, style }) {
  const base = { ...abs, inset: 0, fontFamily: H, fontWeight: 900, fontSize: size, lineHeight: 1, whiteSpace: 'nowrap', textAlign: 'center' };
  const cut = `inset(${(1 - fill) * 100}% 0 0 0)`;
  return (
    <div style={{ position: 'relative', height: size, ...style }}>
      <div style={{ ...base, color: W, transform: `translate(${size * 0.018}px, ${size * 0.018}px)`, clipPath: cut }}>{text}</div>
      <div style={{ ...base, color: 'transparent', WebkitTextStroke: `${size * 0.012}px ${G}` }}>{text}</div>
      <div style={{ ...base, color: G, clipPath: cut }}>{text}</div>
    </div>
  );
}

function Backdrop({ m, grid }) {
  const { T, END } = m;
  const off = ((T / END) * 90) % 90;
  return (
    <>
      <div style={{ ...abs, inset: 0, background: N }} />
      {grid && <div style={{ ...abs, inset: 0, backgroundImage: 'radial-gradient(rgba(255,255,255,.07) 1.6px, transparent 2px)', backgroundSize: '18px 18px', backgroundPosition: `${off}px ${off * 0.6}px` }} />}
      <div style={{ ...abs, inset: 0, background: 'radial-gradient(ellipse at 50% 45%, transparent 45%, rgba(0,0,0,.45) 100%)' }} />
    </>
  );
}

function Stripe({ m }) {
  const { C, enter, draw, keys, END } = m;
  const t = [0, C.Number - 0.35, C.Number + 0.45, C.Playbook - 0.25, C.Playbook + 0.35, C.Playbook + 0.36, C.Jersey - 0.05, C.Jersey + 0.55, C.Fuel - 0.3, C.Fuel + 0.4];
  const x = keys(t, [0, 0, 0, 0, 2800, -2800, -2800, 0, 0, 0]);
  const y = keys(t, [540, 540, 960, 960, 960, 1010, 1010, 1010, 1010, 960]);
  const r = keys(t, [-10, -10, 0, 0, 0, -4, -4, -4, -4, 0]);
  const sx = enter(0, 1, 0.15, 0.85);
  const op = draw(1, 0, END - 1.0, END - 0.3);
  const label = 'THE WHOLE TEAM.';
  const shown = Math.round(draw(0, label.length, 1.35, 2.2));
  const labelOp = draw(1, 0, C.Number - 0.6, C.Number - 0.2);
  return (
    <div style={{ ...abs, left: 960 - 1500 + x, top: y - 60, width: 3000, height: 120, transform: `rotate(${r}deg)`, opacity: op }}>
      <div style={{ ...abs, inset: 0, transformOrigin: '0 50%', transform: `scaleX(${sx})`, display: 'flex', flexDirection: 'column' }}>
        <div style={{ height: 26, background: W }} />
        <div style={{ height: 68, background: G, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontFamily: H, fontWeight: 900, fontSize: 54, letterSpacing: '.32em', color: N, opacity: labelOp, whiteSpace: 'pre' }}>{label.slice(0, shown).padEnd(label.length, ' ')}</span>
        </div>
        <div style={{ height: 26, background: W }} />
      </div>
    </div>
  );
}

function Open({ m }) {
  const { C, enter, pop, draw, T } = m;
  const out = draw(0, 1, C.Number - 0.55, C.Number + 0.05);
  const word = (txt, at, dir, top) => (
    <div style={{ ...abs, left: 0, right: 0, top, textAlign: 'center', fontFamily: H, fontWeight: 900, fontSize: 360, lineHeight: 0.82, color: W, letterSpacing: '-.01em',
      opacity: enter(0, 1, at, at + 0.25) * (1 - out),
      transform: `translateY(${pop(dir * 140, 0, at, at + 0.55) + dir * out * 320}px) scale(${pop(1.35, 1, at, at + 0.55) + (T - at) * 0.012})` }}>{txt}</div>
  );
  return (
    <>
      {word('ONE', 0.55, -1, 120)}
      {word('DAY.', 0.85, 1, 660)}
    </>
  );
}

function NumberScene({ m }) {
  const { C, enter, pop, draw, T } = m;
  const n = C.Number, s = C.Scoreboard;
  const flip = draw(0, 90, s - 0.45, s + 0.1);
  const push = 1 + (T - n) * 0.012;
  const letters = 'REALTY'.split('');
  return (
    <div style={{ ...abs, inset: 0, perspective: 1600, opacity: enter(0, 1, n - 0.15, n + 0.2) * (flip < 89 ? 1 : 0) }}>
      <div style={{ ...abs, left: 0, right: 0, top: 70, display: 'flex', justifyContent: 'center', gap: 34, transform: `translateY(${draw(0, -260, s - 0.5, s)}px)` }}>
        {letters.map((l, i) => (
          <span key={i} style={{ fontFamily: H, fontWeight: 900, fontSize: 130, color: W, lineHeight: 1, opacity: enter(0, 1, n + 0.35 + i * 0.06, n + 0.6 + i * 0.06), transform: `translateY(${pop(70, 0, n + 0.35 + i * 0.06, n + 0.8 + i * 0.06)}px)` }}>{l}</span>
        ))}
      </div>
      <div style={{ ...abs, left: 0, right: 0, top: 190, transform: `rotateY(${flip}deg) scale(${pop(2.4, 1, n - 0.1, n + 0.6) * push}) rotate(${pop(-9, 0, n - 0.1, n + 0.7)}deg)` }}>
        <JerseyNumber text="2%" size={640} fill={draw(0, 1, n + 0.7, n + 1.8)} />
      </div>
      <div style={{ ...abs, left: 120, top: 845, fontFamily: B, fontWeight: 700, fontSize: 40, letterSpacing: '.3em', color: W, opacity: enter(0, 1, n + 1.4, n + 1.9) * (1 - draw(0, 1, s - 0.5, s - 0.2)), transform: `translateX(${enter(-60, 0, n + 1.4, n + 2)}px)` }}>CONFERENCE 2027</div>
      <div style={{ ...abs, right: 120, top: 845, fontFamily: B, fontWeight: 700, fontSize: 40, letterSpacing: '.3em', color: G, opacity: enter(0, 1, n + 1.6, n + 2.1) * (1 - draw(0, 1, s - 0.5, s - 0.2)), transform: `translateX(${enter(60, 0, n + 1.6, n + 2.2)}px)` }}>CALGARY</div>
    </div>
  );
}

function FlapTile({ m, value, w, at, i }) {
  const { T, pop, enter } = m;
  const settled = T >= at + 0.7;
  const tick = Math.floor(T * 24);
  const shown = settled ? value : value.split('').map((ch, k) => {
    const set = /\d/.test(ch) ? DIG : ALPHA;
    return set[Math.floor(rnd(tick + k, i) * set.length)];
  }).join('');
  return (
    <div style={{ position: 'relative', width: w, height: 360, borderRadius: 18, background: N2, boxShadow: 'inset 0 -10px 0 rgba(0,0,0,.25), 0 30px 60px rgba(0,0,0,.35)', transformOrigin: '50% 0', transform: `rotateX(${pop(-100, 0, at, at + 0.6)}deg)`, opacity: enter(0, 1, at, at + 0.15), display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
      <span style={{ fontFamily: H, fontWeight: 900, fontSize: 230, lineHeight: 1, color: W, fontVariantNumeric: 'tabular-nums' }}>{shown}</span>
      <div style={{ ...abs, left: 0, right: 0, top: 177, height: 6, background: N }} />
    </div>
  );
}

function Scoreboard({ m }) {
  const { C, enter, draw, T } = m;
  const s = C.Scoreboard, p = C.Playbook;
  const vis = T > s - 0.4 && T < p + 0.6;
  const tiles = [{ v: 'FRI', w: 330 }, { v: 'JAN', w: 360 }, { v: '15', w: 300 }, { v: '2027', w: 500 }];
  const mins = Math.round(draw(0, 510, s + 1.0, s + 2.0));
  const clock = `${Math.floor(mins / 60)}:${String(mins % 60).padStart(2, '0')}`;
  const venue = 'CALGARY REAL ESTATE BOARD';
  const vShown = Math.round(draw(0, venue.length, s + 2.0, s + 2.9));
  return (
    <div style={{ ...abs, inset: 0, display: vis ? 'block' : 'none', transform: `scale(${1 + (T - s) * 0.01})`, opacity: 1 - draw(0, 1, p + 0.15, p + 0.4) }}>
      <div style={{ ...abs, left: 0, right: 0, top: 110, textAlign: 'center', fontFamily: B, fontWeight: 700, fontSize: 42, letterSpacing: '.45em', color: G, opacity: enter(0, 1, s + 0.05, s + 0.4) }}>GAME DAY</div>
      <div style={{ ...abs, left: 0, right: 0, top: 190, display: 'flex', justifyContent: 'center', gap: 24, perspective: 1400 }}>
        {tiles.map((t, i) => <FlapTile key={i} m={m} i={i} value={t.v} w={t.w} at={s + 0.1 + i * 0.16} />)}
      </div>
      <div style={{ ...abs, left: 0, right: 0, top: 590, display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 36, fontFamily: H, fontWeight: 900, fontSize: 130, lineHeight: 1, color: G, opacity: enter(0, 1, s + 0.9, s + 1.1) }}>
        <span style={{ fontVariantNumeric: 'tabular-nums' }}>{clock}<span style={{ fontSize: 70 }}>AM</span></span>
        <span style={{ color: W, opacity: enter(0, 1, s + 2.0, s + 2.3), transform: `translateX(${enter(-40, 0, s + 2.0, s + 2.5)}px)`, display: 'inline-block' }}>→</span>
        <span style={{ opacity: enter(0, 1, s + 2.1, s + 2.4), transform: `translateX(${enter(-60, 0, s + 2.1, s + 2.7)}px)`, display: 'inline-block' }}>4:00<span style={{ fontSize: 70 }}>PM</span></span>
      </div>
      <div style={{ ...abs, left: 0, right: 0, top: 760, textAlign: 'center', fontFamily: B, fontWeight: 700, fontSize: 50, letterSpacing: '.24em', color: W, whiteSpace: 'pre' }}>{venue.slice(0, vShown).padEnd(venue.length, ' ')}</div>
      <div style={{ ...abs, left: 0, right: 0, top: 838, textAlign: 'center', fontFamily: B, fontWeight: 600, fontSize: 34, letterSpacing: '.2em', color: OW, opacity: enter(0, 1, s + 2.9, s + 3.3) }}>300 MANNING ROAD NE · CALGARY</div>
    </div>
  );
}

function Playbook({ m }) {
  const { C, enter, draw, T } = m;
  const p = C.Playbook, j = C.Jersey;
  const a = draw(0, 1, p - 0.2, p + 0.4), b = draw(0, 1, j - 0.4, j + 0.2);
  const xr = -40 + a * 180, xl = -40 + b * 180;
  const rows = ['AI TOOLS', 'MARKETING', 'REFERRALS', 'TOP PRODUCERS'];
  const slot = 1.05, first = p + 0.7;
  if (a <= 0 || b >= 1) return null;
  return (
    <div style={{ ...abs, inset: 0, background: G, clipPath: `polygon(${xl}% 0, ${xr}% 0, ${xr - 25}% 100%, ${xl - 25}% 100%)` }}>
      <div style={{ ...abs, inset: 0, backgroundImage: 'repeating-linear-gradient(135deg, rgba(6,32,47,.07) 0 3px, transparent 3px 34px)' }} />
      <div style={{ ...abs, left: 120, top: 70, fontFamily: B, fontWeight: 700, fontSize: 42, letterSpacing: '.4em', color: N, opacity: enter(0, 1, p + 0.3, p + 0.6) }}>THE PLAYBOOK</div>
      <div style={{ ...abs, left: -200, right: -200, top: 150, transform: `rotate(-4deg) scale(${1.02 + (T - p) * 0.01})` }}>
        {rows.map((r, i) => {
          const dir = i % 2 ? 1 : -1;
          const x = dir * (T - p) * 110 - 600 + (i % 2) * 300;
          const on = enter(0, 1, first + i * slot, first + i * slot + 0.25) * (1 - enter(0, 1, first + (i + 1) * slot, first + (i + 1) * slot + 0.25) * (i < rows.length - 1 ? 1 : 0));
          const line = Array(6).fill(r).join('  ·  ');
          const base = { position: 'absolute', left: 0, top: 0, whiteSpace: 'nowrap', fontFamily: H, fontWeight: 900, fontSize: 200, lineHeight: 1, transform: `translateX(${x}px)` };
          return (
            <div key={i} style={{ position: 'relative', height: 205, opacity: enter(0, 1, p + 0.25 + i * 0.08, p + 0.5 + i * 0.08), transform: `translateY(${enter(90, 0, p + 0.25 + i * 0.08, p + 0.8 + i * 0.08)}px)` }}>
              <div style={{ ...base, color: 'transparent', WebkitTextStroke: `3px ${N}`, opacity: 0.55 }}>{line}</div>
              <div style={{ ...base, color: N, opacity: on }}>{line}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Jersey({ m }) {
  const { C, enter, pop, draw, T } = m;
  const j = C.Jersey, f = C.Fuel;
  const vis = T > j - 0.5 && T < f + 0.5;
  const out = draw(0, 1, f - 0.35, f + 0.15);
  const nums = ['00', '07', '11', '23', '33', '44', '88', '2%'];
  const roll = draw(0, nums.length - 1, j + 0.3, j + 1.9);
  const H_ = 640;
  return (
    <div style={{ ...abs, inset: 0, display: vis ? 'block' : 'none' }}>
      <div style={{ ...abs, left: 1040, top: 190, width: 780, height: H_, overflow: 'hidden', opacity: enter(0, 1, j + 0.1, j + 0.35) * (1 - out), transform: `scale(${pop(0.7, 1, j + 0.1, j + 0.7) - out * 0.15 + (T - j) * 0.01})` }}>
        <div style={{ transform: `translateY(${-roll * H_}px)` }}>
          {nums.map((n, i) => <div key={i} style={{ height: H_, display: 'flex', alignItems: 'center' }}><JerseyNumber text={n} size={620} style={{ width: '100%' }} /></div>)}
        </div>
      </div>
      {['JERSEY', 'DAY'].map((w, i) => (
        <div key={w} style={{ ...abs, left: 120, top: 120 + i * 235, fontFamily: H, fontWeight: 900, fontSize: 270, lineHeight: 0.86, color: W, opacity: enter(0, 1, j + 0.25 + i * 0.12, j + 0.5 + i * 0.12) * (1 - out), transform: `translateX(${enter(-220, 0, j + 0.25 + i * 0.12, j + 0.9 + i * 0.12) - out * 200}px)` }}>{w}</div>
      ))}
      <div style={{ ...abs, left: 120, top: 800, fontFamily: H, fontWeight: 900, fontSize: 96, lineHeight: 1, color: G, opacity: enter(0, 1, j + 1.0, j + 1.3) * (1 - out), transform: `translateY(${pop(40, 0, j + 1.0, j + 1.5)}px)` }}>WEAR YOUR TEAM.</div>
      <div style={{ ...abs, left: 120, top: 915, fontFamily: B, fontWeight: 700, fontSize: 40, letterSpacing: '.24em', color: W, opacity: enter(0, 1, j + 1.5, j + 1.9) * (1 - out) }}>JERSEY + JEANS · BEST JERSEY WINS</div>
    </div>
  );
}

function Check({ p }) {
  return (
    <svg width="84" height="84" viewBox="0 0 24 24" fill="none" stroke={G} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - Math.min(1, p * 1.6)} />
      <path d="M7.5 12.5l3 3 6-6.5" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - Math.max(0, p * 2.5 - 1.5)} />
    </svg>
  );
}

function Fuel({ m }) {
  const { C, enter, pop, draw, T } = m;
  const f = C.Fuel, c = C.Close;
  const vis = T > f - 0.4 && T < c + 0.4;
  const out = draw(0, 1, c - 0.35, c + 0.1);
  const items = [
    { k: 'MORNING', t: 'BREAKFAST', s: 'COFFEE ALL DAY' },
    { k: 'MIDDAY', t: 'LUNCH', s: '+ JERSEY VOTING' },
    { k: 'EVENING', t: 'DINNER', s: "AT HY'S STEAKHOUSE" },
  ];
  return (
    <div style={{ ...abs, inset: 0, display: vis ? 'block' : 'none', transform: `scale(${1 + (T - f) * 0.01})` }}>
      <div style={{ ...abs, left: 140, top: 190, fontFamily: B, fontWeight: 700, fontSize: 42, letterSpacing: '.4em', color: G, opacity: enter(0, 1, f + 0.1, f + 0.4) * (1 - out) }}>ALL INCLUDED</div>
      {items.map((it, i) => {
        const at = f + 0.3 + i * 0.32;
        return (
          <div key={i} style={{ ...abs, left: 140 + i * 580, top: 330, width: 540, display: 'flex', flexDirection: 'column', gap: 18, opacity: enter(0, 1, at, at + 0.25) * (1 - out), transform: `translateY(${pop(120, 0, at, at + 0.7) + out * 120}px)` }}>
            <Check p={draw(0, 1, at + 0.3, at + 1.1)} />
            <div style={{ fontFamily: B, fontWeight: 700, fontSize: 34, letterSpacing: '.3em', color: G, marginTop: 14 }}>{it.k}</div>
            <div style={{ fontFamily: H, fontWeight: 900, fontSize: 124, lineHeight: 0.9, color: W }}>{it.t}</div>
            <div style={{ fontFamily: B, fontWeight: 600, fontSize: 38, letterSpacing: '.12em', color: OW }}>{it.s}</div>
          </div>
        );
      })}
    </div>
  );
}

function Close({ m }) {
  const { C, enter, pop, draw, T, END } = m;
  const c = C.Close;
  const vis = T > c - 0.2;
  const fade = 1 - draw(0, 1, END - 0.9, END - 0.2);
  const ls = enter(0.3, 0.02, c + 0.5, c + 1.4);
  return (
    <div style={{ ...abs, inset: 0, display: vis ? 'block' : 'none', opacity: fade }}>
      <div style={{ ...abs, left: 960 - 125, top: 90, width: 250, height: 223, opacity: enter(0, 1, c + 0.15, c + 0.35), transform: `scale(${pop(0.4, 1, c + 0.15, c + 0.75)}) rotate(${pop(-14, 0, c + 0.15, c + 0.8)}deg)` }}>
        <img src="logo-2pct-white.png" alt="" style={{ width: '100%', height: '100%', display: 'block' }} />
      </div>
      <div style={{ ...abs, left: 0, right: 0, top: 360, textAlign: 'center', fontFamily: H, fontWeight: 900, fontSize: 150, lineHeight: 1, color: W, letterSpacing: `${ls}em`, opacity: enter(0, 1, c + 0.5, c + 0.9) }}>2% REALTY CONFERENCE</div>
      <div style={{ ...abs, left: 0, right: 0, top: 545, textAlign: 'center', fontFamily: B, fontWeight: 700, fontSize: 50, letterSpacing: '.26em', color: G, opacity: enter(0, 1, c + 0.95, c + 1.3), transform: `translateY(${enter(30, 0, c + 0.95, c + 1.5)}px)` }}>FRI · JAN 15 · 2027 · CALGARY</div>
      <div style={{ ...abs, left: 0, right: 0, top: 660, display: 'flex', justifyContent: 'center' }}>
        <div style={{ background: G, color: N, borderRadius: 12, padding: '18px 54px', fontFamily: H, fontWeight: 900, fontSize: 78, lineHeight: 1, letterSpacing: '.04em', opacity: enter(0, 1, c + 1.4, c + 1.6), transform: `scale(${pop(0.6, 1, c + 1.4, c + 2.0) * (1 + Math.max(0, Math.sin((T - c - 2.2) * 5)) * 0.03 * (T > c + 2.2 ? 1 : 0))})`, boxShadow: '0 20px 50px rgba(124,189,66,.35)' }}>REGISTER · $149 CAD</div>
      </div>
    </div>
  );
}

function Piece({ grid }) {
  const m = useMotion();
  const { time } = useComposition();
  return (
    <div data-screen-label={`t=${Math.floor(time)}s`} style={{ ...abs, inset: 0, overflow: 'hidden', background: N }}>
      <Backdrop m={m} grid={grid} />
      <Stripe m={m} />
      <Open m={m} />
      <NumberScene m={m} />
      <Scoreboard m={m} />
      <Jersey m={m} />
      <Fuel m={m} />
      <Close m={m} />
      <Playbook m={m} />
    </div>
  );
}

function ConferenceReel() {
  const [t, setTweak] = useTweaks(window.TWEAK_DEFAULTS || { motionEditor: true, grid: true });
  return (
    <>
      <CompositionStage width={1920} height={1080} scenes={window.OM_SCENES} playback={window.OM_PLAYBACK} bg={N}>
        <Piece grid={t.grid} />
      </CompositionStage>
      <TweaksPanel>
        <TweakSection label="Video" />
        <TweakToggle label="Motion editor" value={t.motionEditor} onChange={(v) => setTweak('motionEditor', v)} />
        <TweakToggle label="Dot grid" value={t.grid} onChange={(v) => setTweak('grid', v)} />
      </TweaksPanel>
    </>
  );
}

window.ConferenceReel = ConferenceReel;
