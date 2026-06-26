import { Navigate, Route, Routes } from 'react-router-dom';
import { DoctorProvider, useDoctor } from './context/DoctorContext';
import Home from './pages/Home';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Notepad from './pages/Notepad';
import type { JSX } from 'react';

/** Guard: routes that require a registered doctor redirect to /register. */
function RequireDoctor({ children }: { children: JSX.Element }) {
  const { doctor } = useDoctor();
  return doctor ? children : <Navigate to="/register" replace />;
}

export default function App() {
  return (
    <DoctorProvider>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/dashboard"
          element={
            <RequireDoctor>
              <Dashboard />
            </RequireDoctor>
          }
        />
        <Route
          path="/notepad"
          element={
            <RequireDoctor>
              <Notepad />
            </RequireDoctor>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </DoctorProvider>
  );
}
