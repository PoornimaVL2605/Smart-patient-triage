import {
  ArrowRight,
  BrainCircuit,
  HeartPulse,
  ShieldCheck,
  Stethoscope,
  UserRound,
  UsersRound
} from "lucide-react";

export default function HomePage({ onOpenTriage }) {
  return (
    <div className="site-shell">
      <header className="site-nav">
        <a className="brand" href="#top" aria-label="Careline home">
          <span className="brand-mark"><HeartPulse size={21} /></span>
          <span>careline<span className="brand-dot">.</span></span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#how-it-works">How it works</a>
          <a href="#for-care-teams">For care teams</a>
          <a href="#safety">Safety</a>
        </nav>
        <button className="nav-action" onClick={onOpenTriage}>
          Open triage workspace <ArrowRight size={16} />
        </button>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> Intelligent care, closer to home</p>
            <h1>Clarity when every <em>minute</em> matters.</h1>
            <p className="hero-lede">Careline helps people and care teams turn symptoms and vital signs into a clear next step, with explainable AI built around human judgment.</p>
            <div className="hero-actions">
              <button className="primary-action" onClick={onOpenTriage}>Start a triage check <ArrowRight size={18} /></button>
              <a className="text-action" href="#how-it-works">See how it works <span>↘</span></a>
            </div>
            <div className="trust-row">
              <span><ShieldCheck size={16} /> Explainable by design</span>
              <span><ShieldCheck size={16} /> Private by default</span>
            </div>
          </div>

          <div className="hero-visual" aria-label="Careline monitoring preview">
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />
            <div className="patient-signal">
              <div className="signal-topline"><span className="live-dot" /> LIVE SIGNAL <span>now</span></div>
              <div className="pulse-line"><span /><span /><span /><span /><span /><span /><span /></div>
              <div className="signal-reading"><strong>72</strong><span>BPM<br /><small>steady</small></span></div>
            </div>
            <div className="visual-note note-top"><BrainCircuit size={17} /><span>AI-assisted<br /><strong>assessment</strong></span></div>
            <div className="visual-note note-bottom"><span className="note-icon"><Stethoscope size={17} /></span><span>Human care<br /><strong>stays central</strong></span></div>
          </div>
        </section>

        <section className="stats-strip" aria-label="Careline highlights">
          <div><strong>24/7</strong><span>Continuous monitoring</span></div>
          <div><strong>3-step</strong><span>Simple clinical intake</span></div>
          <div><strong>100%</strong><span>Explainable recommendations</span></div>
        </section>

        <section className="steps-section" id="how-it-works">
          <div className="section-heading"><p className="eyebrow">A calmer next step</p><h2>From uncertainty to action.</h2></div>
          <div className="step-grid">
            <article><span className="step-number">01</span><UserRound size={22} /><h3>Share what you know</h3><p>Capture symptoms, history, and vital signs in one focused intake.</p></article>
            <article><span className="step-number">02</span><BrainCircuit size={22} /><h3>Understand the signal</h3><p>See which factors shape the assessment, without a black box.</p></article>
            <article><span className="step-number">03</span><ShieldCheck size={22} /><h3>Choose the next step</h3><p>Get practical guidance and know when professional help is urgent.</p></article>
          </div>
        </section>

        <section className="team-section" id="for-care-teams">
          <div><p className="eyebrow">Built for the whole care circle</p><h2>Better context.<br /><em>Better conversations.</em></h2></div>
          <div className="team-copy"><p>Give patients a clearer starting point and give clinicians the context they need to respond with confidence.</p><button className="outline-action" onClick={onOpenTriage}>Explore the workspace <ArrowRight size={17} /></button></div>
        </section>

        <section className="safety-section" id="safety">
          <div className="safety-icon"><ShieldCheck size={25} /></div>
          <div><p className="eyebrow">A decision-support tool, not a diagnosis</p><h2>Technology should make care feel more human.</h2><p>Careline is designed to support conversations with qualified professionals. It never replaces emergency services or clinical judgment.</p></div>
          <UsersRound size={42} strokeWidth={1.2} />
        </section>
      </main>

      <footer className="site-footer"><span className="brand">careline<span className="brand-dot">.</span></span><span>Smart support for the moments that matter.</span><span>© 2026 Careline</span></footer>
    </div>
  );
}
