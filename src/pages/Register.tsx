import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDoctor } from '../context/DoctorContext';

const SPECIALIZATIONS = [
  'Nephrology',
  'Cardiology',
  'General Medicine',
  'Pediatrics',
  'Orthopedics',
  'Dermatology',
  'Neurology',
];

export default function Register() {
  const { register } = useDoctor();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [specialization, setSpecialization] = useState(SPECIALIZATIONS[0]);
  const [hospital, setHospital] = useState('');
  const [regNo, setRegNo] = useState('');
  const [error, setError] = useState('');

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !hospital.trim() || !regNo.trim()) {
      setError('Please fill in your name, hospital and registration number.');
      return;
    }
    register({ name: name.trim(), specialization, hospital: hospital.trim(), regNo: regNo.trim() });
    navigate('/dashboard');
  };

  return (
    <div className="page auth">
      <Link to="/" className="auth__back">← Back home</Link>
      <div className="auth__card">
        <div className="brand brand--center">
          <span className="brand-mark">J</span>
          <span className="brand-name">Jano Health</span>
        </div>
        <h1>Doctor registration</h1>
        <p className="auth__sub">Set up your profile to start writing prescriptions.</p>

        <form onSubmit={onSubmit} className="form">
          <label className="field">
            <span>Full name</span>
            <input
              type="text"
              placeholder="Dr. Ramesh Kumar"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>

          <label className="field">
            <span>Specialization</span>
            <select value={specialization} onChange={(e) => setSpecialization(e.target.value)}>
              {SPECIALIZATIONS.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </label>

          <label className="field">
            <span>Hospital / Clinic</span>
            <input
              type="text"
              placeholder="Apollo Hospitals"
              value={hospital}
              onChange={(e) => setHospital(e.target.value)}
            />
          </label>

          <label className="field">
            <span>Medical registration no.</span>
            <input
              type="text"
              placeholder="MCI-123456"
              value={regNo}
              onChange={(e) => setRegNo(e.target.value)}
            />
          </label>

          {error && <div className="form__error">{error}</div>}

          <button type="submit" className="btn btn--solid btn--lg btn--block">
            Create profile
          </button>
        </form>
      </div>
    </div>
  );
}
