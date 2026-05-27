// Candidate page for ONE role — the Step-4 output of the `job-brief-to-career-page`
// skill, generated from 00_input/job-brief.md. Re-run the skill on a new brief to
// produce the next role's page the same way.

const DO = [
  { t: 'Prep the desk each morning', d: 'Daily market summaries and pre-trade context the traders actually use.' },
  { t: 'Build small models & dashboards', d: 'Light analytical tools in spreadsheets and a bit of Python / SQL.' },
  { t: 'Watch the fundamentals', d: 'Weather, demand, outages, renewables — and flag what matters.' },
  { t: 'Rotate and grow', d: 'Move across desk functions over two years to build real range.' },
]

const LOOKING = [
  'Numerate and genuinely curious',
  'Comfortable with a fast pace',
  'A learner, not a “finance-bro”',
  'Some Python / SQL is a plus, not a must',
  'Clear, concise communicator',
  'Eligible to work in Germany',
]

const WHY = [
  { icon: '📈', t: 'Close to the market', d: 'Support real traders on real decisions from week one.' },
  { icon: '🧭', t: 'Built to learn', d: 'Rotations, a mentor, and feedback — not sink-or-swim.' },
  { icon: '🌱', t: 'Work that matters', d: 'Power markets sit at the centre of the energy transition.' },
]

export default function App() {
  return (
    <div className="page">
      <div className="demo-ribbon">
        ✦ Generated from a <b>6-line hiring brief</b> by the job-brief → career-page skill · re-runnable for any role · fictional company, no real data
      </div>

      <header className="nav">
        <div className="brand"><span className="brand-mark">◆</span> Helios&nbsp;Energy</div>
        <nav className="nav-links">
          <a href="#role">The role</a>
          <a href="#do">What you'll do</a>
          <a href="#fit">Who we want</a>
          <a href="#apply" className="nav-cta">Apply now</a>
        </nav>
      </header>

      <section className="hero">
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <span className="pill">Trading &amp; Markets</span>
          <span className="pill">Berlin · hybrid</span>
          <span className="pill">Graduate / entry level</span>
        </div>
        <h1>Graduate <em>Power Trading</em> Analyst</h1>
        <p className="hero-sub">
          Learn the power market where the trades actually happen. A two-year path on a live desk —
          real responsibility early, a mentor beside you, and the time to actually learn.
        </p>
        <div className="hero-actions">
          <a href="#apply" className="btn btn-primary">Apply for September 2027</a>
          <a href="#do" className="btn btn-ghost">What you'll do →</a>
        </div>
        <div className="hero-stats">
          <div><strong>Sep 2027</strong><span>start date</span></div>
          <div><strong>2 yrs</strong><span>rotational path</span></div>
          <div><strong>Berlin</strong><span>hybrid working</span></div>
          <div><strong>Power desk</strong><span>Trading &amp; Markets</span></div>
        </div>
      </section>

      <section className="why" id="role">
        <div className="section-head">
          <span className="eyebrow">The role</span>
          <h2>Support the power desk. Learn the market for real.</h2>
        </div>
        <p style={{ maxWidth: '70ch', fontSize: '1.2rem', color: 'var(--ink-soft)' }}>
          You'll sit with the Power desk in Trading &amp; Markets, helping traders stay ahead of a
          fast market while you build the foundations to trade it yourself. We hire for curiosity and
          numeracy — and teach you the rest over a structured two-year journey.
        </p>
      </section>

      <section id="do">
        <div className="section-head">
          <span className="eyebrow">What you'll do</span>
          <h2>Real work, from week one.</h2>
        </div>
        <div className="why-grid">
          {DO.map((x) => (
            <div className="why-card" key={x.t}>
              <h3>{x.t}</h3>
              <p>{x.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="why" id="fit">
        <div className="section-head">
          <span className="eyebrow">Who we're looking for</span>
          <h2>Curiosity over credentials.</h2>
        </div>
        <ul className="checklist">
          {LOOKING.map((x) => (
            <li key={x}><span className="check">✓</span>{x}</li>
          ))}
        </ul>
      </section>

      <section>
        <div className="section-head">
          <span className="eyebrow">Why this role</span>
          <h2>Not a generic scheme. One desk, learned properly.</h2>
        </div>
        <div className="track-grid track-grid-3">
          {WHY.map((x) => (
            <div className="track-card" key={x.t}>
              <span className="track-icon" aria-hidden="true">{x.icon}</span>
              <h3>{x.t}</h3>
              <p>{x.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="quote">
        <blockquote>
          &ldquo;I don't need a finance background on day one. I need someone curious who
          asks good questions. We'll teach the market.&rdquo;
        </blockquote>
        <cite>— Lead, Power Trading desk</cite>
      </section>

      <section className="apply" id="apply">
        <h2>Think this is you?</h2>
        <p>A short form and your CV — 15 minutes. We read every one.</p>
        <a href="#apply" className="btn btn-primary btn-lg">Apply for September 2027</a>
        <p className="apply-note">Berlin · hybrid · must be eligible to work in Germany</p>
      </section>

      <footer className="foot">
        <div className="foot-brand"><span className="brand-mark">◆</span> Helios&nbsp;Energy</div>
        <p className="foot-disc">
          Demo page for the SEFE HR Town Hall. This single-role page is the output of a reusable
          AI skill (<b>job-brief → career-page</b>) run on a 6-line hiring brief — point it at the
          next role and it produces the next page the same way. &ldquo;Helios Energy&rdquo; is
          fictional; no real company or candidate data is used. Pending human review before any real use.
        </p>
      </footer>
    </div>
  )
}
