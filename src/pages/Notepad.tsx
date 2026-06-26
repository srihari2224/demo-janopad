import { Link } from 'react-router-dom';
import { JanoPad } from '@janohealth/janopad';
import '@janohealth/janopad/styles';
import { useDoctor } from '../context/DoctorContext';

export default function Notepad() {
  const { doctor } = useDoctor();

  return (
    <div className="page notepad-page">
      <header className="notepad-top">
        <Link to="/dashboard" className="notepad-back">← Dashboard</Link>
        <div className="notepad-title">
          <strong>New Prescription</strong>
          <span>{doctor?.name} · {doctor?.specialization}</span>
        </div>
        <span className="notepad-badge">powered by @janohealth/janopad</span>
      </header>

      <div className="notepad-surface">
        <JanoPad
          patientId="demo-patient"
          onSave={(draft) => console.log('[demo] prescription saved', draft)}
          onChange={(html) => console.log('[demo] length', html.length)}
          onAiAction={async (action, text) => {
            // Demo AI — echoes the action so the AI buttons are functional.
            // Replace with a real backend call in production.
            await new Promise((r) => setTimeout(r, 500));
            return `[${action}] ${text}`;
          }}
        />
      </div>
    </div>
  );
}
