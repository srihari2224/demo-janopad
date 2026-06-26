import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

/** A registered doctor. Persisted to localStorage so a refresh keeps you signed in. */
export interface Doctor {
  name: string;
  specialization: string;
  hospital: string;
  regNo: string;
}

interface DoctorContextValue {
  doctor: Doctor | null;
  register: (doctor: Doctor) => void;
  signOut: () => void;
}

const KEY = 'demo_janopad_doctor';
const DoctorContext = createContext<DoctorContextValue | null>(null);

export function DoctorProvider({ children }: { children: ReactNode }) {
  const [doctor, setDoctor] = useState<Doctor | null>(null);

  // Restore a registered doctor on first mount.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setDoctor(JSON.parse(raw));
    } catch {
      /* ignore */
    }
  }, []);

  const register = (d: Doctor) => {
    setDoctor(d);
    try {
      localStorage.setItem(KEY, JSON.stringify(d));
    } catch {
      /* ignore */
    }
  };

  const signOut = () => {
    setDoctor(null);
    try {
      localStorage.removeItem(KEY);
    } catch {
      /* ignore */
    }
  };

  return (
    <DoctorContext.Provider value={{ doctor, register, signOut }}>
      {children}
    </DoctorContext.Provider>
  );
}

export function useDoctor(): DoctorContextValue {
  const ctx = useContext(DoctorContext);
  if (!ctx) throw new Error('useDoctor must be used within a DoctorProvider');
  return ctx;
}
