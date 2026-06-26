import { Link, useNavigate } from 'react-router-dom';
import { useDoctor } from '../context/DoctorContext';

export default function Home() {
  const { doctor } = useDoctor();
  const navigate = useNavigate();

  return (
    <div className="page home">
      <header className="home-nav">
        <div className="brand">
          <span className="brand-mark">J</span>
          <span className="brand-name">Jano Health</span>
        </div>
        <nav className="home-nav__links">
          <a href="#features">Features</a>
          <a href="#how">How it works</a>
          {doctor ? (
            <Link className="btn btn--solid" to="/dashboard">
              Go to Dashboard
            </Link>
          ) : (
            <Link className="btn btn--solid" to="/register">
              Doctor Sign in
            </Link>
          )}
        </nav>
      </header>

      <section className="hero">
        <div className="hero__text">
          <span className="pill">For clinicians</span>
          <h1>
            The modern workspace for
            <br />
            <span className="accent">doctors who write fast.</span>
          </h1>
          <p>
            Manage your practice, your patients, and your prescriptions in one
            calm place. When it's time to write, our smart notepad turns
            shorthand into a complete prescription in seconds.
          </p>
          <div className="hero__cta">
            <button
              className="btn btn--solid btn--lg"
              onClick={() => navigate(doctor ? '/dashboard' : '/register')}
            >
              {doctor ? 'Open your dashboard' : 'Register as a doctor'}
            </button>
            <Link className="btn btn--ghost btn--lg" to="/notepad">
              Try the notepad →
            </Link>
          </div>
        </div>

        <div className="hero__card">
          <div className="rx-preview">
            <div className="rx-preview__bar">
              <span className="dot dot--r" />
              <span className="dot dot--y" />
              <span className="dot dot--g" />
              <span className="rx-preview__title">Prescription · Mr. Ramesh K</span>
            </div>
            <div className="rx-preview__body">
              <p><strong>VITALS</strong></p>
              <p>BP <code>140/90</code> · Pulse <code>82</code> · SpO₂ <code>98%</code></p>
              <p><strong>Rx</strong></p>
              <p><span className="chip chip--rx">Iron Sucrose 200mg</span> IV</p>
              <p><span className="chip chip--dx">N18.5 CKD Stage 5</span></p>
              <p className="muted">Type <kbd>/</kbd> to insert · <kbd>@</kbd> to mention</p>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="features">
        <h2>Everything a clinic needs</h2>
        <div className="feature-grid">
          <div className="feature">
            <div className="feature__icon">🩺</div>
            <h3>Doctor profiles</h3>
            <p>Register once and your details flow into every prescription.</p>
          </div>
          <div className="feature">
            <div className="feature__icon">⚡</div>
            <h3>Smart notepad</h3>
            <p>Slash-command medicines, diagnoses, lab tests and templates.</p>
          </div>
          <div className="feature">
            <div className="feature__icon">🎙️</div>
            <h3>Voice dictation</h3>
            <p>Speak your notes — they transcribe straight into the page.</p>
          </div>
          <div className="feature">
            <div className="feature__icon">📋</div>
            <h3>Reusable templates</h3>
            <p>Build a template once, fill it in seconds every visit.</p>
          </div>
        </div>
      </section>

      <footer className="home-footer">
        <span>Jano Health — demo built on <code>@janohealth/janopad</code></span>
      </footer>
    </div>
  );
}
