import { Link, useNavigate } from 'react-router-dom';
import { useDoctor } from '../context/DoctorContext';

export default function Dashboard() {
  const { doctor, signOut } = useDoctor();
  const navigate = useNavigate();

  const initials = doctor?.name
    .replace(/^Dr\.?\s*/i, '')
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <div className="page dashboard">
      <header className="dash-top">
        <Link to="/" className="brand">
          <span className="brand-mark">J</span>
          <span className="brand-name">Jano Health</span>
        </Link>
        <div className="dash-top__right">
          <div className="dash-doctor">
            <span className="dash-avatar">{initials}</span>
            <div className="dash-doctor__meta">
              <strong>{doctor?.name}</strong>
              <span>{doctor?.specialization} · {doctor?.hospital}</span>
            </div>
          </div>
          <button className="btn btn--ghost" onClick={() => { signOut(); navigate('/'); }}>
            Sign out
          </button>
        </div>
      </header>

      <main className="dash-body">
        <h1>Welcome back, {doctor?.name?.split(' ').slice(-1)}.</h1>
        <p className="dash-sub">What would you like to do today?</p>

        <div className="tile-grid">
          {/* The notepad / prescription tile — the heart of the demo. */}
          <button className="tile tile--primary" onClick={() => navigate('/notepad')}>
            <span className="tile__icon">📝</span>
            <span className="tile__title">Write a Prescription</span>
            <span className="tile__desc">
              Open the smart notepad — templates, dictation & AI.
            </span>
            <span className="tile__go">Open notepad →</span>
          </button>

          <div className="tile">
            <span className="tile__icon">👥</span>
            <span className="tile__title">Patients</span>
            <span className="tile__desc">Your patient list & history.</span>
            <span className="tile__soon">Coming soon</span>
          </div>

          <div className="tile">
            <span className="tile__icon">📅</span>
            <span className="tile__title">Appointments</span>
            <span className="tile__desc">Today's schedule at a glance.</span>
            <span className="tile__soon">Coming soon</span>
          </div>

          <div className="tile">
            <span className="tile__icon">📊</span>
            <span className="tile__title">Reports</span>
            <span className="tile__desc">Lab results & analytics.</span>
            <span className="tile__soon">Coming soon</span>
          </div>
        </div>
      </main>
    </div>
  );
}
